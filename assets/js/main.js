/* ============================================
   QOQO NAILS — Main JavaScript
   "Soft Precision" Interactions
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // === SPLASH SCREEN → VIDEO → WEBSITE ===
    const splash = document.getElementById('splash');
    const splashClick = document.getElementById('splash-click');
    const videoIntro = document.getElementById('video-intro');
    const introVideo = document.getElementById('intro-video');
    const videoSkip = document.getElementById('video-skip');

    // Hide navbar during splash
    document.body.classList.add('main-hidden');
    const navbar2 = document.querySelector('.navbar');
    if (navbar2) navbar2.style.display = 'none';

    let websiteShown = false;

    const showWebsite = () => {
        if (websiteShown) return;
        websiteShown = true;
        videoIntro?.classList.add('hidden');
        splash?.classList.add('hidden');
        document.body.classList.remove('main-hidden');
        if (navbar2) navbar2.style.display = '';
        // Re-init scroll reveals after body overflow is restored
        initScrollReveal();
        // Start cinematic hero animation
        startHeroAnimation();
    };

    // === HERO CINEMATIC ANIMATION ===
    function typeText(el, text, speed = 80) {
        return new Promise(resolve => {
            el.textContent = '';
            el.classList.add('typing');
            let i = 0;
            const timer = setInterval(() => {
                el.textContent += text[i];
                i++;
                if (i >= text.length) {
                    clearInterval(timer);
                    el.classList.remove('typing');
                    el.classList.add('done');
                    resolve();
                }
            }, speed);
        });
    }

    // Preload voice audio
    const heroVoice = new Audio('assets/audio/ich-uebernehme.m4a');
    heroVoice.preload = 'auto';

    async function startHeroAnimation() {
        const line1 = document.getElementById('hero-line1');
        const logo = document.getElementById('hero-logo');
        const line2 = document.getElementById('hero-line2');
        const delayed = document.querySelectorAll('.hero-delayed');

        if (!line1 || !logo || !line2) return;

        // Step 1: Typewriter "Deine Nägel flüstern"
        await typeText(line1, 'Deine Nägel flüstern', 80);

        // Step 2: Logo slams in
        await new Promise(r => setTimeout(r, 300));
        logo.classList.add('slam');

        // Step 3: Pause 1 second
        await new Promise(r => setTimeout(r, 1000));

        // Step 4: Voice + Typewriter "Ich übernehme." simultaneously
        heroVoice.play().catch(() => {});
        await typeText(line2, 'Ich übernehme.', 90);

        // Step 5: Show subtitle + buttons
        await new Promise(r => setTimeout(r, 400));
        delayed.forEach((el, i) => {
            setTimeout(() => el.classList.add('show'), i * 200);
        });
    }

    // Click splash → play video
    splashClick?.addEventListener('click', () => {
        splash.classList.add('hidden');
        videoIntro?.classList.add('active');

        if (introVideo) {
            introVideo.play().catch(() => {
                // Video not found or can't play → go straight to website
                showWebsite();
            });
        } else {
            showWebsite();
        }
    });

    // Video ended → show website
    introVideo?.addEventListener('ended', showWebsite);

    // Skip button
    videoSkip?.addEventListener('click', (e) => {
        e.stopPropagation();
        introVideo?.pause();
        showWebsite();
    });

    // === NAVBAR SCROLL ===
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;

    const handleScroll = () => {
        const currentScroll = window.scrollY;
        if (currentScroll > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        lastScroll = currentScroll;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    // === MOBILE MENU ===
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const mobileNav = document.querySelector('.mobile-nav');

    mobileBtn?.addEventListener('click', () => {
        mobileBtn.classList.toggle('active');
        mobileNav.classList.toggle('active');
        document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
    });

    // Close mobile menu on link click
    mobileNav?.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileBtn.classList.remove('active');
            mobileNav.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // === SMOOTH SCROLL ===
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                const navHeight = navbar.offsetHeight;
                const targetPos = target.getBoundingClientRect().top + window.scrollY - navHeight;
                window.scrollTo({ top: targetPos, behavior: 'smooth' });
            }
        });
    });

    // === SCROLL REVEAL ANIMATIONS ===
    let revealObserver;

    function initScrollReveal() {
        // Disconnect previous observer if it exists
        if (revealObserver) revealObserver.disconnect();

        revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        document.querySelectorAll('.reveal:not(.visible), .reveal-left:not(.visible), .reveal-right:not(.visible)')
            .forEach(el => revealObserver.observe(el));
    }

    // Also add scroll-based fallback for browsers where observer may lag
    // Includes elements already scrolled past (rect.bottom < 0)
    window.addEventListener('scroll', () => {
        document.querySelectorAll('.reveal:not(.visible), .reveal-left:not(.visible), .reveal-right:not(.visible)')
            .forEach(el => {
                const rect = el.getBoundingClientRect();
                if (rect.top < window.innerHeight - 50) {
                    el.classList.add('visible');
                }
            });
    }, { passive: true });

    // === CUSTOM CURSOR (Desktop only) ===
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

    if (!isTouchDevice) {
        const dot = document.querySelector('.cursor-dot');
        const ring = document.querySelector('.cursor-ring');

        if (dot && ring) {
            let mouseX = 0, mouseY = 0;
            let ringX = 0, ringY = 0;

            document.addEventListener('mousemove', (e) => {
                mouseX = e.clientX;
                mouseY = e.clientY;
                dot.style.left = mouseX - 4 + 'px';
                dot.style.top = mouseY - 4 + 'px';
            });

            // Smooth ring follow
            const animateRing = () => {
                ringX += (mouseX - ringX) * 0.15;
                ringY += (mouseY - ringY) * 0.15;
                ring.style.left = ringX - 20 + 'px';
                ring.style.top = ringY - 20 + 'px';
                requestAnimationFrame(animateRing);
            };
            animateRing();

            // Hover effect on interactive elements
            const hoverTargets = document.querySelectorAll('a, button, .service-card, .gallery-item, .testimonial-card');
            hoverTargets.forEach(el => {
                el.addEventListener('mouseenter', () => ring.classList.add('hover'));
                el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
            });
        }
    }

    // === ACTIVE NAV LINK ON SCROLL ===
    const sections = document.querySelectorAll('section[id]');

    const navHighlight = () => {
        const scrollPos = window.scrollY + 200;
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`);

            if (navLink) {
                if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                    navLink.style.color = 'var(--rose-gold)';
                } else {
                    navLink.style.color = '';
                }
            }
        });
    };

    window.addEventListener('scroll', navHighlight, { passive: true });

    // === PARALLAX on Hero Orbs (Desktop) ===
    if (!isTouchDevice) {
        const orbs = document.querySelectorAll('.hero-orb');
        window.addEventListener('scroll', () => {
            const scrolled = window.scrollY;
            orbs.forEach((orb, i) => {
                const speed = (i + 1) * 0.03;
                orb.style.transform = `translateY(${scrolled * speed}px)`;
            });
        }, { passive: true });
    }

    // === COUNTER ANIMATION for About Badge ===
    const counterEl = document.querySelector('.about-badge-number');
    if (counterEl) {
        let counted = false;
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !counted) {
                    counted = true;
                    const target = parseInt(counterEl.textContent);
                    let current = 0;
                    const increment = target / 40;
                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= target) {
                            counterEl.textContent = target + '+';
                            clearInterval(timer);
                        } else {
                            counterEl.textContent = Math.floor(current) + '+';
                        }
                    }, 40);
                }
            });
        }, { threshold: 0.5 });
        counterObserver.observe(counterEl);
    }

    // === TESTIMONIAL AUTO-ROTATE (optional) ===
    // Simple opacity-based rotation if multiple cards
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    if (testimonialCards.length > 1) {
        // Cards are always visible in grid, no rotation needed
    }

    // === FORM SUBMISSION (Contact) ===
    const form = document.querySelector('.contact-form form');
    form?.addEventListener('submit', (e) => {
        e.preventDefault();
        // Simple validation feedback
        const btn = form.querySelector('.btn');
        const originalText = btn.textContent;
        btn.textContent = 'Gesendet ✓';
        btn.style.background = 'var(--sage)';
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.background = '';
            form.reset();
        }, 3000);
    });

    // === YEAR in Footer ===
    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

});
