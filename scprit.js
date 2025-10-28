// === CONFIG ===
const CONFIG = {
    galaxyParticles: 15000,
    constellationStars: 100,
    scrollProgress: true,
    lazyLoad: true,
    formspree: true,
    enableAudio: false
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
    }, 2000);
});

// === GSAP REGISTRATION ===
if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
}

// === DARK MODE TOGGLE ===
const themeToggle = $('.theme-toggle');
let isDark = localStorage.getItem('theme') !== 'light';

function setTheme(dark) {
    document.body.classList.toggle('light-mode', !dark);
    themeToggle.innerHTML = dark ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
    localStorage.setItem('theme', dark ? 'dark' : 'light');
    
    // Update Three.js scene colors if needed
    if (window.updateThreeScene) {
        window.updateThreeScene(dark);
    }
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        isDark = !isDark;
        setTheme(isDark);
    });
    setTheme(isDark);
}

// === HAMBURGER MENU ===
const hamburger = $('.hamburger');
const navList = $('.nav-list');

if (hamburger && navList) {
    hamburger.addEventListener('click', () => {
        navList.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
}

// === SCROLL PROGRESS ===
if (CONFIG.scrollProgress) {
    const progress = $('.scroll-progress');
    if (progress) {
        window.addEventListener('scroll', debounce(() => {
            const scroll = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
            progress.style.width = `${scroll}%`;
        }, 10));
    }
}

// === HEADER SCROLL EFFECT ===
const header = $('.header');
if (header) {
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 50);
    });
}

// === SMOOTH SCROLL FOR NAV LINKS ===
$$('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href && href.startsWith('#')) {
            e.preventDefault();
            const target = $(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
                navList?.classList.remove('active');
                hamburger?.classList.remove('active');
            }
        }
    });
});

// === INTERSECTION OBSERVER FOR SECTIONS ===
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // Update active nav
            const id = entry.target.getAttribute('id');
            if (id) {
                $$('.nav-link').forEach(l => l.classList.remove('active'));
                const activeLink = $(`.nav-link[href="#${id}"]`);
                if (activeLink) activeLink.classList.add('active');
            }
        }
    });
}, { threshold: 0.2 });

$$('.section').forEach(section => observer.observe(section));

// === LAZY LOAD IMAGES ===
if (CONFIG.lazyLoad) {
    const lazyImages = $$('img.lazy');
    const imageObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    obs.unobserve(img);
                }
            }
        });
    });
    lazyImages.forEach(img => imageObserver.observe(img));
}

// === CUSTOM CURSOR ===
const cursor = $('.cursor');
const cursorDot = $('.cursor-dot');
const cursorOutline = $('.cursor-outline');

if (cursor && cursorDot && cursorOutline) {
    let mouseX = 0, mouseY = 0;
    let dotX = 0, dotY = 0;
    let outlineX = 0, outlineY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animateCursor() {
        dotX += (mouseX - dotX) * 0.8;
        dotY += (mouseY - dotY) * 0.8;
        outlineX += (mouseX - outlineX) * 0.15;
        outlineY += (mouseY - outlineY) * 0.15;

        cursorDot.style.left = `${dotX}px`;
        cursorDot.style.top = `${dotY}px`;
        cursorOutline.style.left = `${outlineX}px`;
        cursorOutline.style.top = `${outlineY}px`;

        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    $$('a, button, .member-card, .btn-primary, input, textarea').forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });
}

// === THREE.JS 3D GALAXY SCENE ===
if (typeof THREE !== 'undefined') {
    const canvas = $('#three-canvas');
    if (canvas) {
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
        
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

        // Galaxy parameters
        const parameters = {
            count: CONFIG.galaxyParticles,
            size: 0.01,
            radius: 5,
            branches: 3,
            spin: 1,
            randomness: 0.2,
            randomnessPower: 3,
            insideColor: '#64c8ff',
            outsideColor: '#5ce1e6'
        };

        let geometry = null;
        let material = null;
        let points = null;

        const generateGalaxy = () => {
            if (points !== null) {
                geometry.dispose();
                material.dispose();
                scene.remove(points);
            }

            geometry = new THREE.BufferGeometry();
            const positions = new Float32Array(parameters.count * 3);
            const colors = new Float32Array(parameters.count * 3);

            const colorInside = new THREE.Color(parameters.insideColor);
            const colorOutside = new THREE.Color(parameters.outsideColor);

            for (let i = 0; i < parameters.count; i++) {
                const i3 = i * 3;

                const radius = Math.random() * parameters.radius;
                const branchAngle = (i % parameters.branches) / parameters.branches * Math.PI * 2;
                const spinAngle = radius * parameters.spin;

                const randomX = Math.pow(Math.random(), parameters.randomnessPower) * (Math.random() < 0.5 ? 1 : -1) * parameters.randomness * radius;
                const randomY = Math.pow(Math.random(), parameters.randomnessPower) * (Math.random() < 0.5 ? 1 : -1) * parameters.randomness * radius;
                const randomZ = Math.pow(Math.random(), parameters.randomnessPower) * (Math.random() < 0.5 ? 1 : -1) * parameters.randomness * radius;

                positions[i3] = Math.cos(branchAngle + spinAngle) * radius + randomX;
                positions[i3 + 1] = randomY;
                positions[i3 + 2] = Math.sin(branchAngle + spinAngle) * radius + randomZ;

                const mixedColor = colorInside.clone();
                mixedColor.lerp(colorOutside, radius / parameters.radius);

                colors[i3] = mixedColor.r;
                colors[i3 + 1] = mixedColor.g;
                colors[i3 + 2] = mixedColor.b;
            }

            geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
            geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

            material = new THREE.PointsMaterial({
                size: parameters.size,
                sizeAttenuation: true,
                depthWrite: false,
                blending: THREE.AdditiveBlending,
                vertexColors: true,
                transparent: true,
                opacity: 0.8
            });

            points = new THREE.Points(geometry, material);
            scene.add(points);
        };

        generateGalaxy();

        camera.position.z = 3;
        camera.position.y = 1;

        // Mouse parallax
        let mouseX = 0;
        let mouseY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = (e.clientX / window.innerWidth) * 2 - 1;
            mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
        });

        // Animation
        const clock = new THREE.Clock();

        const animate = () => {
            const elapsedTime = clock.getElapsedTime();

            // Rotate galaxy
            if (points) {
                points.rotation.y = elapsedTime * 0.05;
                points.rotation.x = Math.sin(elapsedTime * 0.1) * 0.1;
                
                // Mouse parallax
                points.rotation.y += mouseX * 0.02;
                points.rotation.x += mouseY * 0.02;
            }

            renderer.render(scene, camera);
            requestAnimationFrame(animate);
        };

        animate();

        // Handle resize
        window.addEventListener('resize', debounce(() => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        }, 200));

        // Theme update function
        window.updateThreeScene = (dark) => {
            parameters.insideColor = dark ? '#64c8ff' : '#4a90e2';
            parameters.outsideColor = dark ? '#5ce1e6' : '#3a7bd5';
            generateGalaxy();
        };
    }
}

// === CONSTELLATION CANVAS ===
const constellationCanvas = $('#constellation-canvas');
if (constellationCanvas) {
    const ctx = constellationCanvas.getContext('2d');
    let stars = [];
    let mouse = { x: 0, y: 0 };

    function resizeCanvas() {
        constellationCanvas.width = window.innerWidth;
        constellationCanvas.height = window.innerHeight;
        initStars();
    }

    class Star {
        constructor() {
            this.x = Math.random() * constellationCanvas.width;
            this.y = Math.random() * constellationCanvas.height;
            this.vx = (Math.random() - 0.5) * 0.5;
            this.vy = (Math.random() - 0.5) * 0.5;
            this.radius = Math.random() * 1.5 + 0.5;
            this.opacity = Math.random() * 0.5 + 0.5;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            if (this.x < 0 || this.x > constellationCanvas.width) this.vx *= -1;
            if (this.y < 0 || this.y > constellationCanvas.height) this.vy *= -1;

            // Mouse interaction
            const dx = mouse.x - this.x;
            const dy = mouse.y - this.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            
            if (dist < 150) {
                const force = (150 - dist) / 150;
                this.vx -= (dx / dist) * force * 0.2;
                this.vy -= (dy / dist) * force * 0.2;
            }

            // Damping
            this.vx *= 0.99;
            this.vy *= 0.99;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(100, 200, 255, ${this.opacity})`;
            ctx.fill();
        }
    }

    function initStars() {
        stars = [];
        for (let i = 0; i < CONFIG.constellationStars; i++) {
            stars.push(new Star());
        }
    }

    function drawConnections() {
        for (let i = 0; i < stars.length; i++) {
            for (let j = i + 1; j < stars.length; j++) {
                const dx = stars[i].x - stars[j].x;
                const dy = stars[i].y - stars[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < 150) {
                    ctx.beginPath();
                    ctx.moveTo(stars[i].x, stars[i].y);
                    ctx.lineTo(stars[j].x, stars[j].y);
                    ctx.strokeStyle = `rgba(100, 200, 255, ${(1 - dist / 150) * 0.2})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }
    }

    function animateConstellation() {
        ctx.clearRect(0, 0, constellationCanvas.width, constellationCanvas.height);
        
        drawConnections();
        stars.forEach(star => {
            star.update();
            star.draw();
        });

        requestAnimationFrame(animateConstellation);
    }

    resizeCanvas();
    animateConstellation();

    window.addEventListener('resize', debounce(resizeCanvas, 200));

    document.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });
}

// === GSAP ANIMATIONS ===
if (typeof gsap !== 'undefined') {
    // Animate title words
    gsap.from('.title-word', {
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.section-title',
            start: 'top 80%'
        }
    });

    // Animate member cards
    gsap.from('.member-card', {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.members-grid',
            start: 'top 70%'
        }
    });

    // Parallax effect for sections
    $$('.section').forEach(section => {
        gsap.to(section, {
            y: -50,
            ease: 'none',
            scrollTrigger: {
                trigger: section,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true
            }
        });
    });
}

// === 3D TILT EFFECT FOR CARDS ===
$$('[data-tilt]').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    });
});

// === FORM SUBMISSION ===
if (CONFIG.formspree) {
    const form = $('.contact-form');
    const status = $('.form-status');

    if (form && status) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const button = form.querySelector('.btn-submit');
            const originalText = button.querySelector('.btn-text').textContent;
            
            button.disabled = true;
            button.querySelector('.btn-text').textContent = 'Đang gửi...';

            try {
                const formAction = form.getAttribute('action');
                if (!formAction || formAction === 'https://formspree.io/f/YOUR_FORM_ID') {
                    throw new Error('Formspree action not configured');
                }

                const res = await fetch(formAction, {
                    method: 'POST',
                    body: new FormData(form),
                    headers: { 'Accept': 'application/json' }
                });

                if (res.ok) {
                    status.textContent = '✅ Gửi thành công! Chúng tôi sẽ phản hồi sớm.';
                    status.style.color = '#34c759';
                    form.reset();
                    
                    // Reset all input labels
                    $$('.input-group label').forEach(label => {
                        label.style.top = '18px';
                        label.style.fontSize = '1.05rem';
                        label.style.color = 'rgba(224, 242, 255, 0.6)';
                    });
                } else {
                    throw new Error();
                }
            } catch (error) {
                status.textContent = '❌ Lỗi gửi tin nhắn. Vui lòng thử lại.';
                status.style.color = '#ff3b30';
            } finally {
                button.disabled = false;
                button.querySelector('.btn-text').textContent = originalText;
            }
        });
    }
}

// === TYPING EFFECT FOR HERO TEXT ===
const typeEffect = $('.type-effect');
if (typeEffect) {
    const text = typeEffect.textContent;
    typeEffect.textContent = '';
    let i = 0;
    
    setTimeout(() => {
        const type = () => {
            if (i < text.length) {
                typeEffect.textContent += text.charAt(i);
                i++;
                setTimeout(type, 50);
            }
        };
        type();
    }, 1500);
}

// === PERFORMANCE OPTIMIZATION ===
// Reduce animations on low-end devices
if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) {
    CONFIG.galaxyParticles = 5000;
    CONFIG.constellationStars = 50;
    console.log('Reduced particle count for better performance');
}

console.log('🌌 BEYONDER Team - Enhanced version loaded successfully!');
