document.addEventListener('DOMContentLoaded', () => {
    // Initialize all components
    initNavbar();
    initTypingEffect();
    initScrollProgress();
    initNeuralCanvas();
    initHeroShowcase();
    initCardSpotlight();
    initScrollAnimations();
    initSmoothScroll();
    initActiveNavLink();
    initThemeToggle();
    initBackToTop();
    initStatsCounter();
    initProjectFilters();
});

/* ========================================
   NAVBAR FUNCTIONALITY
   ======================================== */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    // Scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile toggle
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
    });

    // Close menu on link click
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
        });
    });
}

/* ========================================
   TYPING EFFECT
   ======================================== */
function initTypingEffect() {
    const typedText = document.getElementById('typedText');
    const roles = [
        'Full-Stack Software Developer',
        'Mobile App Engineer',
        'Applied AI Builder',
        'Backend & Systems Developer',
        'Product-Focused Engineer'
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        const currentRole = roles[roleIndex];

        if (isDeleting) {
            typedText.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            typedText.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }

        if (!isDeleting && charIndex === currentRole.length) {
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typingSpeed = 500;
        }

        setTimeout(type, typingSpeed);
    }

    type();
}

/* ========================================
   SCROLL PROGRESS BAR
   ======================================== */
function initScrollProgress() {
    const progressBar = document.getElementById('scrollProgress');
    if (!progressBar) return;

    const updateProgress = () => {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const pct = maxScroll > 0 ? Math.min(100, (window.scrollY / maxScroll) * 100) : 0;
        progressBar.style.width = `${pct}%`;
    };

    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
}

/* ========================================
   INTERACTIVE NEURAL CANVAS
   ======================================== */
function initNeuralCanvas() {
    const canvas = document.getElementById('neuralCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mouse = { x: null, y: null, radius: 140 };
    let nodes = [];
    let width = 0;
    let height = 0;

    function createNodes() {
        const count = width < 768 ? 22 : 42;
        nodes = Array.from({ length: count }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.42,
            vy: (Math.random() - 0.5) * 0.42,
            r: Math.random() * 1.6 + 1.1
        }));
    }

    function resize() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        createNodes();
    }

    function drawFrame() {
        ctx.clearRect(0, 0, width, height);
        const isLight = document.body.classList.contains('light-theme');
        const dotColor = isLight ? 'rgba(79, 70, 229, 0.38)' : 'rgba(129, 140, 248, 0.42)';
        const lineRgb = isLight ? '79, 70, 229' : '129, 140, 248';
        const linkDist = width < 768 ? 105 : 130;

        for (let i = 0; i < nodes.length; i++) {
            const n = nodes[i];
            if (!prefersReducedMotion) {
                n.x += n.vx;
                n.y += n.vy;

                if (n.x < 0 || n.x > width) n.vx *= -1;
                if (n.y < 0 || n.y > height) n.vy *= -1;

                if (mouse.x !== null && mouse.y !== null) {
                    const dx = mouse.x - n.x;
                    const dy = mouse.y - n.y;
                    const dist = Math.hypot(dx, dy);
                    if (dist < mouse.radius && dist > 0) {
                        const pull = (mouse.radius - dist) / mouse.radius * 0.015;
                        n.x += dx * pull;
                        n.y += dy * pull;
                    }
                }
            }

            ctx.beginPath();
            ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
            ctx.fillStyle = dotColor;
            ctx.fill();

            for (let j = i + 1; j < nodes.length; j++) {
                const m = nodes[j];
                const dist = Math.hypot(n.x - m.x, n.y - m.y);
                if (dist < linkDist) {
                    const alpha = (1 - dist / linkDist) * (isLight ? 0.14 : 0.18);
                    ctx.beginPath();
                    ctx.moveTo(n.x, n.y);
                    ctx.lineTo(m.x, m.y);
                    ctx.strokeStyle = `rgba(${lineRgb}, ${alpha.toFixed(3)})`;
                    ctx.lineWidth = 1;
                    ctx.stroke();
                }
            }
        }
    }

    function animate() {
        drawFrame();
        if (!prefersReducedMotion) {
            requestAnimationFrame(animate);
        }
    }

    window.addEventListener('resize', () => {
        resize();
        if (prefersReducedMotion) drawFrame();
    });

    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    }, { passive: true });

    window.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
    });

    resize();
    animate();
}

/* ========================================
   INTERACTIVE HERO SHOWCASE SWITCHER
   ======================================== */
function initHeroShowcase() {
    const showcase = document.getElementById('heroShowcase');
    if (!showcase) return;

    const tabs = Array.from(showcase.querySelectorAll('.showcase-tab'));
    const panes = Array.from(showcase.querySelectorAll('.showcase-pane'));
    if (!tabs.length || !panes.length) return;

    let currentIndex = 0;
    let isPaused = false;

    function activate(tabKey) {
        tabs.forEach((tab, idx) => {
            const isMatch = tab.dataset.tab === tabKey;
            tab.classList.toggle('active', isMatch);
            tab.setAttribute('aria-selected', String(isMatch));
            if (isMatch) currentIndex = idx;
        });

        panes.forEach(pane => {
            pane.classList.toggle('active', pane.dataset.pane === tabKey);
        });
    }

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            activate(tab.dataset.tab);
            isPaused = true;
        });
    });

    showcase.addEventListener('mouseenter', () => { isPaused = true; });
    showcase.addEventListener('mouseleave', () => { isPaused = false; });

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion) {
        setInterval(() => {
            if (isPaused) return;
            currentIndex = (currentIndex + 1) % tabs.length;
            activate(tabs[currentIndex].dataset.tab);
        }, 5000);
    }
}

/* ========================================
   CURSOR SPOTLIGHT & MAGNETIC CTA
   ======================================== */
function initCardSpotlight() {
    const cards = document.querySelectorAll(
        '.project-card, .skill-category, .service-card, .cert-card, .timeline-content, .stat-item'
    );

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            card.style.setProperty('--mx', `${x}%`);
            card.style.setProperty('--my', `${y}%`);
        });
    });

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    document.querySelectorAll('.hero-cta .btn').forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const offsetX = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
            const offsetY = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
            btn.style.transform = `translate(${offsetX.toFixed(1)}px, ${offsetY.toFixed(1)}px)`;
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = '';
        });
    });
}

/* ========================================
   SCROLL ANIMATIONS
   ======================================== */
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Add staggered delay for grid children
                const parent = entry.target.parentElement;
                if (parent && (parent.classList.contains('projects-grid') ||
                    parent.classList.contains('skills-grid') ||
                    parent.classList.contains('services-grid') ||
                    parent.classList.contains('certs-grid') ||
                    parent.classList.contains('achievements-grid'))) {
                    const siblings = Array.from(parent.children);
                    const i = siblings.indexOf(entry.target);
                    entry.target.style.transitionDelay = `${i * 0.08}s`;
                }
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements
    const animateElements = document.querySelectorAll(
        '.project-card, .skill-category, .timeline-item, .service-card, ' +
        '.cert-card, .achievement-card, .about-content, ' +
        '.contact-content, .hero-content, .hero-showcase, .section-title'
    );

    animateElements.forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });
}

/* ========================================
   SMOOTH SCROLL
   ======================================== */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

/* ========================================
   ACTIVE NAV LINK ON SCROLL
   ======================================== */
function initActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

/* ========================================
   THEME TOGGLE
   ======================================== */
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const icon = themeToggle.querySelector('i');

    // Check saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-theme');
        icon.className = 'fas fa-sun';
    }

    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
        const isLight = document.body.classList.contains('light-theme');
        icon.className = isLight ? 'fas fa-sun' : 'fas fa-moon';
        localStorage.setItem('theme', isLight ? 'light' : 'dark');
    });
}

/* ========================================
   BACK TO TOP BUTTON
   ======================================== */
function initBackToTop() {
    const backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/* ========================================
   ANIMATED STATS COUNTER
   ======================================== */
function initStatsCounter() {
    const statNumbers = document.querySelectorAll('.stat-number, .highlight-number');
    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const text = target.textContent;
                const number = parseInt(text);
                const suffix = text.replace(/[0-9]/g, '');

                if (!isNaN(number)) {
                    animateCounter(target, number, suffix);
                }
                observer.unobserve(target);
            }
        });
    }, observerOptions);

    statNumbers.forEach(stat => observer.observe(stat));
}

function animateCounter(element, target, suffix) {
    let current = 0;
    const increment = target / 40;
    const duration = 1500;
    const stepTime = duration / 40;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + suffix;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + suffix;
        }
    }, stepTime);
}

/* ========================================
   PROJECT FILTERS
   ======================================== */
function initProjectFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;

            projectCards.forEach((card, index) => {
                const categories = (card.dataset.category || '').split(/\s+/);

                if (filter === 'all' || categories.includes(filter)) {
                    card.style.transitionDelay = `${index * 0.05}s`;
                    card.classList.remove('hidden');
                    card.classList.add('animate-in');
                } else {
                    card.style.transitionDelay = '0s';
                    card.classList.add('hidden');
                    card.classList.remove('animate-in');
                }
            });
        });
    });
}

/* ========================================
   ADDITIONAL EFFECTS
   ======================================== */

// Parallax effect for hero badge
document.addEventListener('mousemove', (e) => {
    const badge = document.querySelector('.hero-badge');
    if (badge) {
        const x = (e.clientX / window.innerWidth - 0.5) * 20;
        const y = (e.clientY / window.innerHeight - 0.5) * 20;
        badge.style.transform = `translate(${x}px, ${y}px)`;
    }
});

// Tilt effect on project cards
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

// Skill tags hover ripple
document.querySelectorAll('.skill-tag').forEach(tag => {
    tag.addEventListener('mouseenter', function () {
        this.style.transform = 'translateY(-2px) scale(1.05)';
    });
    tag.addEventListener('mouseleave', function () {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Console easter egg
console.log('%c💻 Jay Thakkar Portfolio', 'font-size: 20px; font-weight: bold; color: #818cf8;');
console.log('%cBuilding software, mobile apps & practical AI — let\'s connect!', 'font-size: 14px; color: #38bdf8;');
console.log('%c📧 coderjt25@gmail.com', 'font-size: 12px; color: #94a3b8;');
