// ===================================
// WAIT FOR DOM TO LOAD - Đợi DOM tải xong
// ===================================
document.addEventListener('DOMContentLoaded', function() {
    
    // ===================================
    // NAVBAR FUNCTIONALITY - Chức năng navbar
    // ===================================
    
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Sticky navbar với scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Toggle mobile menu - Hiệu ứng mở/đóng menu trên mobile
    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        
        // Animation cho hamburger icon
        const spans = hamburger.querySelectorAll('span');
        if (navMenu.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translateY(10px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translateY(-10px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
    
    // Smooth scroll cho navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Đóng mobile menu khi click
            navMenu.classList.remove('active');
            const spans = hamburger.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
            
            // Scroll mượt đến section
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // ===================================
    // SCROLL REVEAL ANIMATION - Animation khi scroll đến các phần tử
    // ===================================
    
    function revealOnScroll() {
        const reveals = document.querySelectorAll('.info-item, .timeline-item, .card, .cert-item, .activity-item, .project-card, .contact-item');
        
        reveals.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('reveal', 'active');
            }
        });
    }
    
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Gọi ngay khi load trang
    
    // ===================================
    // PROGRESS BARS ANIMATION - Animation cho thanh tiến độ
    // ===================================
    
    function animateProgressBars() {
        const progressBars = document.querySelectorAll('.progress-fill');
        
        progressBars.forEach(bar => {
            const barTop = bar.getBoundingClientRect().top;
            const barVisible = 150;
            
            // Khi thanh progress xuất hiện trong viewport
            if (barTop < window.innerHeight - barVisible && !bar.classList.contains('animated')) {
                const progress = bar.getAttribute('data-progress');
                
                // Animation với setTimeout để tạo hiệu ứng trễ
                setTimeout(() => {
                    bar.style.width = progress + '%';
                    bar.classList.add('animated');
                }, 200);
            }
        });
    }
    
    window.addEventListener('scroll', animateProgressBars);
    animateProgressBars(); // Gọi ngay khi load trang
    
    // ===================================
    // TYPING EFFECT - Hiệu ứng đánh máy cho banner subtitle
    // ===================================
    
    const subtitle = document.querySelector('.banner-subtitle');
    if (subtitle) {
        const text = subtitle.textContent;
        subtitle.textContent = '';
        let index = 0;
        
        function typeWriter() {
            if (index < text.length) {
                subtitle.textContent += text.charAt(index);
                index++;
                setTimeout(typeWriter, 100);
            }
        }
        
        // Bắt đầu typing sau 1 giây
        setTimeout(typeWriter, 1000);
    }
    
    // ===================================
    // PARALLAX EFFECT - Hiệu ứng parallax cho banner
    // ===================================
    
    const banner = document.querySelector('.banner');
    if (banner) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const parallax = banner.querySelector('.banner-content');
            
            if (parallax) {
                // Transform dựa trên vị trí scroll
                const yPos = scrolled * 0.5;
                parallax.style.transform = `translateY(${yPos}px)`;
            }
        });
    }
    
    // ===================================
    // ACTIVE NAVIGATION LINK - Highlight nav link theo section hiện tại
    // ===================================
    
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('.section, .banner');
        const scrollPos = window.pageYOffset || document.documentElement.scrollTop;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionBottom = sectionTop + section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionBottom) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveNavLink);
    
    // ===================================
    // CARD HOVER 3D EFFECT - Hiệu ứng 3D khi hover card
    // ===================================
    
    const cards = document.querySelectorAll('.project-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            // Transform 3D effect
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });
        
        card.addEventListener('mouseleave', function() {
            // Reset transform khi không hover
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
    
    // ===================================
    // SMOOTH SCROLL TO TOP - Nút scroll lên đầu trang
    // ===================================
    
    // Tạo nút scroll to top
    const scrollTopBtn = document.createElement('div');
    scrollTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
    scrollTopBtn.className = 'scroll-top-btn';
    scrollTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #667eea, #764ba2);
        color: white;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 20px;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 999;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
    `;
    document.body.appendChild(scrollTopBtn);
    
    // Show/hide nút scroll to top
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollTopBtn.style.opacity = '1';
            scrollTopBtn.style.visibility = 'visible';
        } else {
            scrollTopBtn.style.opacity = '0';
            scrollTopBtn.style.visibility = 'hidden';
        }
    });
    
    // Click để scroll lên đầu
    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Hover effect cho scroll top button
    scrollTopBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1) translateY(-5px)';
    });
    
    scrollTopBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1) translateY(0)';
    });
    
    // ===================================
    // COUNTER ANIMATION - Animation đếm số (có thể dùng cho stats)
    // ===================================
    
    function animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);
        
        const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(start);
            }
        }, 16);
    }
    
    // ===================================
    // LAZY LOADING IMAGES - Lazy load cho hình ảnh
    // ===================================
    
    const images = document.querySelectorAll('img');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => {
        imageObserver.observe(img);
    });
    
    // ===================================
    // CURSOR TRAIL EFFECT - Hiệu ứng vệt chuột (optional)
    // ===================================
    
    function createCursorTrail() {
        const trail = document.createElement('div');
        trail.className = 'cursor-trail';
        trail.style.cssText = `
            position: fixed;
            width: 10px;
            height: 10px;
            background: rgba(102, 126, 234, 0.5);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            transition: all 0.3s ease;
        `;
        return trail;
    }
    
    const trails = [];
    for (let i = 0; i < 5; i++) {
        trails.push(createCursorTrail());
        document.body.appendChild(trails[i]);
    }
    
    let mouseX = 0, mouseY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    // Animate cursor trails
    function animateTrails() {
        let x = mouseX;
        let y = mouseY;
        
        trails.forEach((trail, index) => {
            trail.style.left = x + 'px';
            trail.style.top = y + 'px';
            trail.style.transform = `scale(${(trails.length - index) / trails.length})`;
            
            const nextTrail = trails[index + 1] || trails[0];
            x += (parseInt(nextTrail.style.left) - x) * 0.3;
            y += (parseInt(nextTrail.style.top) - y) * 0.3;
        });
        
        requestAnimationFrame(animateTrails);
    }
    
    animateTrails();
    
    // ===================================
    // CONSOLE LOG - Thông báo cho developer
    // ===================================
    
    console.log('%c🎨 Welcome to My Portfolio!', 'color: #667eea; font-size: 20px; font-weight: bold;');
    console.log('%cDesigned with ❤️ using HTML, CSS & JavaScript', 'color: #764ba2; font-size: 14px;');
    
    // ===================================
    // THEME TOGGLE (DARK MODE) - Có thể bật/tắt dark mode
    // ===================================
    
    // Tạo nút toggle theme
    const themeToggle = document.createElement('div');
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    themeToggle.className = 'theme-toggle';
    themeToggle.style.cssText = `
        position: fixed;
        bottom: 100px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: #fff;
        color: #333;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 20px;
        cursor: pointer;
        transition: all 0.3s ease;
        z-index: 999;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
    `;
    document.body.appendChild(themeToggle);
    
    // Toggle dark mode
    let isDark = false;
    themeToggle.addEventListener('click', function() {
        isDark = !isDark;
        
        if (isDark) {
            document.body.style.filter = 'invert(1) hue-rotate(180deg)';
            document.querySelectorAll('img').forEach(img => {
                img.style.filter = 'invert(1) hue-rotate(180deg)';
            });
            this.innerHTML = '<i class="fas fa-sun"></i>';
        } else {
            document.body.style.filter = 'none';
            document.querySelectorAll('img').forEach(img => {
                img.style.filter = 'none';
            });
            this.innerHTML = '<i class="fas fa-moon"></i>';
        }
    });
    
    themeToggle.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1) rotate(20deg)';
    });
    
    themeToggle.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1) rotate(0)';
    });
    
});

// ===================================
// PAGE LOAD ANIMATION - Animation khi trang load xong
// ===================================

window.addEventListener('load', function() {
    // Fade in toàn bộ trang
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});
