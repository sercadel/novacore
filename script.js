/**
 * ============================================================
 * NOVACORE - Main JavaScript
 * Dynamic scroll effects, animations, counters, and interactions
 * ============================================================
 */

document.addEventListener('DOMContentLoaded', function() {

    // ============================================================
    // 1. PROGRESS BAR
    // ============================================================
    const progressBar = document.getElementById('progress-bar');

    window.addEventListener('scroll', function() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (scrollTop / docHeight) * 100;
        progressBar.style.width = progress + '%';
    });

    // ============================================================
    // 2. NAVBAR SCROLL EFFECT
    // ============================================================
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', function() {
        if (window.scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ============================================================
    // 3. MOBILE MENU TOGGLE
    // ============================================================
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    menuToggle.addEventListener('click', function() {
        navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => navLinks.classList.remove('open'));
    });

    // ============================================================
    // 4. BACK TO TOP BUTTON
    // ============================================================
    const backBtn = document.getElementById('back-to-top');

    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            backBtn.classList.add('visible');
        } else {
            backBtn.classList.remove('visible');
        }
    });

    backBtn.addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ============================================================
    // 5. SCROLL ANIMATIONS (Intersection Observer)
    // ============================================================
    const hiddenElements = document.querySelectorAll(
        '.tech-card, .research-card, .team-card, .testimonial-card'
    );

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const delay = parseInt(el.getAttribute('data-delay')) || 0;

                setTimeout(() => {
                    el.classList.add('visible');
                }, delay);

                observer.unobserve(el);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px'
    });

    hiddenElements.forEach(el => observer.observe(el));

    // ============================================================
    // 6. ANIMATED COUNTERS
    // ============================================================
    const statNumbers = document.querySelectorAll('.stat-number');

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.getAttribute('data-count'));
                const duration = 2000;
                const step = Math.max(1, Math.floor(target / 60));
                let current = 0;

                const interval = setInterval(() => {
                    current += step;
                    if (current >= target) {
                        el.textContent = target;
                        clearInterval(interval);
                    } else {
                        el.textContent = current;
                    }
                }, duration / 60);

                counterObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(el => counterObserver.observe(el));

    // ============================================================
    // 7. PARALLAX EFFECT ON HERO
    // ============================================================
    const hero = document.getElementById('hero');

    window.addEventListener('scroll', function() {
        const scrollY = window.scrollY;
        if (scrollY < window.innerHeight) {
            hero.style.backgroundPositionY = scrollY * 0.3 + 'px';
        }
    });

    // ============================================================
    // 8. CONTACT FORM HANDLING
    // ============================================================
    const contactForm = document.getElementById('contactForm');

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const btn = contactForm.querySelector('.btn-primary');
        const originalHTML = btn.innerHTML;

        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        btn.disabled = true;

        setTimeout(() => {
            const t = window.currentLang ? translations[window.currentLang] : translations.es;
            btn.innerHTML = '<i class="fas fa-check"></i> ' + (t['contact.success'] || '¡Mensaje enviado!');
            btn.style.background = 'linear-gradient(135deg, #00e676, #00c853)';

            setTimeout(() => {
                btn.innerHTML = originalHTML;
                btn.style.background = '';
                btn.disabled = false;
                contactForm.reset();
            }, 3000);
        }, 2000);
    });

    // ============================================================
    // 9. SECTION TITLE ANIMATIONS
    // ============================================================
    const sections = document.querySelectorAll('section');

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const title = entry.target.querySelector('.section-title');
                if (title) {
                    title.style.opacity = '1';
                    title.style.transform = 'translateY(0)';
                }
            }
        });
    }, { threshold: 0.2 });

    sections.forEach(section => {
        const title = section.querySelector('.section-title');
        if (title) {
            title.style.opacity = '0';
            title.style.transform = 'translateY(30px)';
            title.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            sectionObserver.observe(section);
        }
    });

    // ============================================================
    // 10. LANGUAGE SYSTEM
    // ============================================================
    let currentLang = 'es';

    function applyTranslations(lang) {
        const t = translations[lang];
        if (!t) return;

        // Update HTML lang attribute
        document.getElementById('html-lang').setAttribute('lang', lang);

        // Update page title
        const titleEl = document.getElementById('page-title');
        if (titleEl && t['page-title']) {
            titleEl.textContent = t['page-title'];
        }

        // Translate all elements with data-i18n
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (t[key]) {
                el.textContent = t[key];
            }
        });

        // Translate placeholders
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (t[key]) {
                el.placeholder = t[key];
            }
        });

        // Translate select options
        document.querySelectorAll('select option[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (t[key]) {
                el.textContent = t[key];
            }
        });

        // Update active language buttons
        document.querySelectorAll('.lang-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.lang === lang);
        });

        // Save preference
        localStorage.setItem('novacore-lang', lang);
        currentLang = lang;
        window.currentLang = lang;
    }

    // Language button event listeners
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const lang = this.dataset.lang;
            applyTranslations(lang);
        });
    });

    // Load saved language or detect browser language
    const savedLang = localStorage.getItem('novacore-lang');
    if (savedLang && translations[savedLang]) {
        applyTranslations(savedLang);
    } else {
        const browserLang = navigator.language.split('-')[0];
        if (translations[browserLang]) {
            applyTranslations(browserLang);
        } else {
            applyTranslations('es'); // Default to Spanish
        }
    }
});