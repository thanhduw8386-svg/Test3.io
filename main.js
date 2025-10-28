// === CONFIG ===
const CONFIG = {
  particlesCount: 100,
  enableCursor: true,
  enableAnimations: true
};

// === UTILS ===
const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

const debounce = (func, wait) => {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(this, args), wait);
  };
};

// === LOADING SCREEN ===
window.addEventListener('load', () => {
  setTimeout(() => {
    $('.loading-screen').classList.add('hidden');
  }, 1500);
});

// === GSAP REGISTRATION ===
if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// === DARK MODE ===
const modeToggle = $('#mode-toggle');
const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
let isDark = localStorage.getItem('theme') === 'dark' || (!localStorage.getItem('theme') && prefersDark);

function setTheme(dark) {
  document.body.classList.toggle('dark', dark);
  if (modeToggle) {
    modeToggle.innerHTML = dark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
  }
  localStorage.setItem('theme', dark ? 'dark' : 'light');
}

if (modeToggle) {
  setTheme(isDark);
  modeToggle.addEventListener('click', () => {
    isDark = !isDark;
    setTheme(isDark);
  });
}

// === CUSTOM CURSOR ===
if (CONFIG.enableCursor && window.innerWidth > 768) {
  const cursor = $('.custom-cursor');
  const cursorDot = $('.cursor-dot');
  const cursorRing = $('.cursor-ring');
  
  if (cursor && cursorDot && cursorRing) {
    let mouseX = 0, mouseY = 0;
    let dotX = 0, dotY = 0;
    let ringX = 0, ringY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    function animateCursor() {
      dotX += (mouseX - dotX) * 0.8;
      dotY += (mouseY - dotY) * 0.8;
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;

      cursorDot.style.left = `${dotX}px`;
      cursorDot.style.top = `${dotY}px`;
      cursorRing.style.left = `${ringX}px`;
      cursorRing.style.top = `${ringY}px`;

      requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Hover effects
    $$('a, button, .card, .skill-card, .project-card, .hobby-item').forEach(el => {
      el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });
  }
}

// === SCROLL PROGRESS ===
const progressBar = $('.scroll-progress-bar');
if (progressBar) {
  window.addEventListener('scroll', debounce(() => {
    const scrolled = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    progressBar.style.width = `${scrolled}%`;
  }, 10));
}

// === NAVBAR SCROLL ===
const navbar = $('#navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
      navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.2)';
    } else {
      navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
  });
}

// === SMOOTH SCROLL ===
$$('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#' && href !== '#top') {
      e.preventDefault();
      const target = $(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  });
});

// === TYPING EFFECT ===
const typingEl = $('.typing-text');
if (typingEl) {
  const text = 'Thành Dư';
  typingEl.textContent = '';
  let i = 0;
  
  setTimeout(() => {
    function type() {
      if (i < text.length) {
        typingEl.textContent += text.charAt(i);
        i++;
        setTimeout(type, 150);
      } else {
        // Remove blinking cursor after typing
        setTimeout(() => {
          typingEl.style.borderRight = 'none';
        }, 500);
      }
    }
    type();
  }, 1000);
}

// === PARTICLES BACKGROUND ===
const particlesCanvas = $('#particles-bg');
if (particlesCanvas) {
  const ctx = particlesCanvas.getContext('2d');
  let particles = [];
  let mouse = { x: 0, y: 0 };

  function resizeCanvas() {
    particlesCanvas.width = window.innerWidth;
    particlesCanvas.height = document.documentElement.scrollHeight;
    initParticles();
  }

  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * particlesCanvas.width;
      this.y = Math.random() * particlesCanvas.height;
      this.size = Math.random() * 2 + 1;
      this.speedX = Math.random() * 0.5 - 0.25;
      this.speedY = Math.random() * 0.5 - 0.25;
      this.opacity = Math.random() * 0.5 + 0.3;
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      // Mouse interaction
      const dx = mouse.x - this.x;
      const dy = mouse.y - this.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      
      if (dist < 100) {
        const force = (100 - dist) / 100;
        this.speedX -= (dx / dist) * force * 0.1;
        this.speedY -= (dy / dist) * force * 0.1;
      }

      // Damping
      this.speedX *= 0.99;
      this.speedY *= 0.99;

      // Boundaries
      if (this.x < 0 || this.x > particlesCanvas.width) this.speedX *= -1;
      if (this.y < 0 || this.y > particlesCanvas.height) this.speedY *= -1;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = isDark 
        ? `rgba(160, 176, 255, ${this.opacity})`
        : `rgba(102, 126, 234, ${this.opacity})`;
      ctx.fill();
    }
  }

  function initParticles() {
    particles = [];
    for (let i = 0; i < CONFIG.particlesCount; i++) {
      particles.push(new Particle());
    }
  }

  function animate() {
    ctx.clearRect(0, 0, particlesCanvas.width, particlesCanvas.height);
    
    particles.forEach(p => {
      p.update();
      p.draw();
    });

    // Draw connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = isDark
            ? `rgba(160, 176, 255, ${(1 - dist / 120) * 0.2})`
            : `rgba(102, 126, 234, ${(1 - dist / 120) * 0.2})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animate);
  }

  resizeCanvas();
  animate();

  window.addEventListener('resize', debounce(resizeCanvas, 200));
  document.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY + window.scrollY;
  });
}

// === REVEAL ON SCROLL ===
const revealElements = $$('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    }
  });
}, { threshold: 0.1 });

revealElements.forEach(el => revealObserver.observe(el));

// === SKILL BARS ANIMATION ===
const skillFills = $$('.skill-fill');
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fill = entry.target;
      const width = fill.dataset.width;
      setTimeout(() => {
        fill.style.width = `${width}%`;
      }, 200);
      skillObserver.unobserve(fill);
    }
  });
}, { threshold: 0.5 });

skillFills.forEach(fill => skillObserver.observe(fill));

// === 3D TILT EFFECT ===
$$('[data-tilt]').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 15;
    const rotateY = (centerX - x) / 15;
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  });
  
  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
  });
});

// === BACK TO TOP BUTTON ===
const backToTop = $('.back-to-top');
if (backToTop) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backToTop.classList.add('show');
    } else {
      backToTop.classList.remove('show');
    }
  });

  backToTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// === GSAP ANIMATIONS ===
if (typeof gsap !== 'undefined' && CONFIG.enableAnimations) {
  // Hero animations
  gsap.from('.profile-avatar', {
    scale: 0,
    rotation: 360,
    duration: 1,
    ease: 'back.out(1.7)',
    delay: 0.5
  });

  // Stagger cards
  gsap.from('.card', {
    y: 80,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.container',
      start: 'top 70%'
    }
  });

  // Timeline items
  gsap.from('.timeline-item', {
    x: -50,
    opacity: 0,
    duration: 0.8,
    stagger: 0.3,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.timeline',
      start: 'top 70%'
    }
  });

  // Project cards
  gsap.from('.project-card', {
    scale: 0.8,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2,
    ease: 'back.out(1.2)',
    scrollTrigger: {
      trigger: '.projects-grid',
      start: 'top 70%'
    }
  });

  // Skill cards
  gsap.from('.skill-card', {
    y: 60,
    opacity: 0,
    duration: 0.8,
    stagger: 0.15,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.skills-grid',
      start: 'top 70%'
    }
  });

  // Contact buttons
  gsap.from('.contact-btn', {
    scale: 0,
    rotation: 180,
    duration: 0.6,
    stagger: 0.1,
    ease: 'back.out(2)',
    scrollTrigger: {
      trigger: '.contact-links',
      start: 'top 80%'
    }
  });
}

// === MOBILE MENU ===
const mobileToggle = $('.mobile-toggle');
const navLinks = $('.nav-links');

if (mobileToggle && navLinks) {
  mobileToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    mobileToggle.classList.toggle('active');
  });

  // Close menu when clicking a link
  $$('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      mobileToggle.classList.remove('active');
    });
  });
}

// === ACTIVE NAV LINK ===
const sections = $$('section[id]');
const navLinksArray = $$('.nav-link');

window.addEventListener('scroll', debounce(() => {
  let current = '';
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    
    if (window.scrollY >= sectionTop - 100) {
      current = section.getAttribute('id');
    }
  });

  navLinksArray.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}, 100));

// === PERFORMANCE OPTIMIZATION ===
if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) {
  CONFIG.particlesCount = 50;
  CONFIG.enableAnimations = false;
  console.log('Reduced effects for better performance');
}

console.log('✨ Portfolio loaded successfully!');
