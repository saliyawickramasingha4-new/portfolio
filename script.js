/* ===================================================
   PORTFOLIO JAVASCRIPT — Interactive Features
   =================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ========== SMOOTH MOMENTUM SCROLL ==========
    // Intercepts wheel events and applies buttery-smooth inertia scrolling
    (function initSmoothScroll() {
        let currentY = window.scrollY;
        let targetY  = window.scrollY;
        let rafId    = null;
        const ease   = 0.07;   // lower = slower/smoother (0.05–0.12)

        function lerp(a, b, t) { return a + (b - a) * t; }

        function tick() {
            currentY = lerp(currentY, targetY, ease);

            // Stop when close enough
            if (Math.abs(targetY - currentY) < 0.5) {
                currentY = targetY;
                window.scrollTo(0, currentY);
                rafId = null;
                return;
            }

            window.scrollTo(0, currentY);
            rafId = requestAnimationFrame(tick);
        }

        window.addEventListener('wheel', (e) => {
            e.preventDefault();
            targetY += e.deltaY * 1.2;   // scroll speed multiplier
            targetY  = Math.max(0, Math.min(
                targetY,
                document.body.scrollHeight - window.innerHeight
            ));
            if (!rafId) rafId = requestAnimationFrame(tick);
        }, { passive: false });

        // Keep currentY in sync when scrolled by other means (keyboard, touch)
        window.addEventListener('scroll', () => {
            if (!rafId) currentY = window.scrollY;
        }, { passive: true });

        // Touch support: smooth momentum on touch devices
        let touchStartY = 0;
        let lastTouchY  = 0;
        let velocity    = 0;

        window.addEventListener('touchstart', (e) => {
            touchStartY = e.touches[0].clientY;
            lastTouchY  = touchStartY;
            velocity    = 0;
            if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
            currentY    = window.scrollY;
            targetY     = currentY;
        }, { passive: true });

        window.addEventListener('touchmove', (e) => {
            const y   = e.touches[0].clientY;
            velocity  = lastTouchY - y;
            lastTouchY = y;
            targetY   += velocity;
            targetY   = Math.max(0, Math.min(
                targetY,
                document.body.scrollHeight - window.innerHeight
            ));
            if (!rafId) rafId = requestAnimationFrame(tick);
        }, { passive: true });

        window.addEventListener('touchend', () => {
            // Glide to a stop using current velocity
            function glide() {
                if (Math.abs(velocity) < 0.5) return;
                velocity  *= 0.92;
                targetY   += velocity;
                targetY   = Math.max(0, Math.min(
                    targetY,
                    document.body.scrollHeight - window.innerHeight
                ));
                requestAnimationFrame(glide);
            }
            glide();
        });
    })();

    // ========== PRELOADER ==========
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('hidden');
            document.body.classList.remove('no-scroll');
            animateHeroStats();
        }, 1800);
    });
    document.body.classList.add('no-scroll');

    // ========== NAVBAR SCROLL ==========
    const navbar   = document.getElementById('navbar');
    const backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        navbar.classList.toggle('scrolled', scrollY > 60);
        backToTop.classList.toggle('visible', scrollY > 400);
        updateActiveNavLink();
    }, { passive: true });

    backToTop.addEventListener('click', () => {
        // Use our smooth scroll instead of scrollTo behavior
        const targetEl = document.getElementById('home');
        smoothScrollTo(0);
    });

    // Smooth scroll-to helper used by anchor links & back-to-top
    function smoothScrollTo(targetY) {
        // Dispatch a synthetic wheel-like move by directly setting target
        const event = new CustomEvent('smoothScrollTo', { detail: targetY });
        window.dispatchEvent(event);
    }

    // Active nav link
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollY  = window.scrollY + 100;
        const navLinks = document.querySelectorAll('.nav-link');
        sections.forEach(section => {
            const top    = section.offsetTop;
            const height = section.offsetHeight;
            const id     = section.getAttribute('id');
            if (scrollY >= top && scrollY < top + height) {
                navLinks.forEach(link => {
                    link.classList.toggle('active', link.getAttribute('data-section') === id);
                });
            }
        });
    }

    // ========== MOBILE HAMBURGER ==========
    const hamburger = document.getElementById('hamburger');
    const navLinksEl = document.getElementById('navLinks');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinksEl.classList.toggle('open');
    });
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinksEl.classList.remove('open');
        });
    });

    // ========== HERO PARTICLES ==========
    const particlesContainer = document.getElementById('heroParticles');
    for (let i = 0; i < 20; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        const size = Math.random() * 20 + 8;
        p.style.cssText = `
            width:${size}px; height:${size}px;
            left:${Math.random()*100}%; top:${Math.random()*100}%;
            --dur:${Math.random()*6+6}s; --delay:${Math.random()*4}s;
            opacity:${Math.random()*0.15+0.05};
        `;
        particlesContainer.appendChild(p);
    }

    // ========== TYPED TEXT ==========
    const typedEl  = document.getElementById('typedText');
    const strings  = ['Data Scientist','AI Enthusiast','ML Engineer','IoT Developer','Robotics Lover','Python Developer'];
    let si = 0, ci = 0, del = false, speed = 100;

    function typeEffect() {
        const cur = strings[si];
        typedEl.textContent = del
            ? cur.substring(0, ci - 1)
            : cur.substring(0, ci + 1);
        del ? ci-- : ci++;
        speed = del ? 50 : 100;
        if (!del && ci === cur.length)  { del = true;  speed = 2000; }
        else if (del && ci === 0)       { del = false; si = (si+1)%strings.length; speed = 500; }
        setTimeout(typeEffect, speed);
    }
    setTimeout(typeEffect, 2000);

    // ========== STAT COUNTER ==========
    function animateHeroStats() {
        document.querySelectorAll('.stat-number').forEach(el => {
            const target = parseInt(el.getAttribute('data-count'));
            let current  = 0;
            const inc    = target / 60;
            const timer  = setInterval(() => {
                current += inc;
                if (current >= target) { el.textContent = target; clearInterval(timer); }
                else                   { el.textContent = Math.floor(current); }
            }, 25);
        });
    }

    // ========== SCROLL REVEAL ==========
    const revealEls = document.querySelectorAll(
        '.about-grid > *, .skill-card, .project-card, .domain-card, .tool-badge, .contact-card, .highlight-item, .section-header'
    );
    revealEls.forEach(el => el.classList.add('reveal'));

    const revealObs = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => entry.target.classList.add('visible'), i * 60);
                revealObs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    revealEls.forEach(el => revealObs.observe(el));

    // ========== SKILL BARS ==========
    const skillBarObs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.querySelectorAll('.skill-bar').forEach(bar => {
                    const fill = bar.querySelector('.skill-fill');
                    setTimeout(() => { fill.style.width = bar.getAttribute('data-width') + '%'; }, 300);
                });
                skillBarObs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });
    const skillsSec = document.getElementById('skills');
    if (skillsSec) skillBarObs.observe(skillsSec);

    // ========== SKILLS TABS ==========
    document.querySelectorAll('.skill-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            const t = tab.getAttribute('data-tab');
            document.querySelectorAll('.skill-tab').forEach(x => x.classList.remove('active'));
            document.querySelectorAll('.skills-content').forEach(x => x.classList.remove('active'));
            tab.classList.add('active');
            const content = document.getElementById(t + 'Content');
            if (content) {
                content.classList.add('active');
                if (t === 'tech') {
                    content.querySelectorAll('.skill-bar').forEach(bar => {
                        const fill = bar.querySelector('.skill-fill');
                        fill.style.width = '0';
                        setTimeout(() => { fill.style.width = bar.getAttribute('data-width') + '%'; }, 100);
                    });
                }
            }
        });
    });

    // ========== PROJECT FILTERS ==========
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            document.querySelectorAll('.project-card').forEach(card => {
                const cat = card.getAttribute('data-category');
                if (filter === 'all' || cat === filter) {
                    card.classList.remove('hidden');
                    card.style.animation = 'fadeInCard 0.4s ease forwards';
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    // ========== CONTACT FORM ==========
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('.btn-send');
            const span = btn.querySelector('span');
            span.textContent = 'Sending...';
            btn.disabled = true;
            btn.style.opacity = '0.7';
            setTimeout(() => {
                btn.style.display = 'none';
                formSuccess.classList.add('show');
                contactForm.reset();
                setTimeout(() => {
                    formSuccess.classList.remove('show');
                    btn.style.display = 'flex';
                    span.textContent = 'Send Message';
                    btn.disabled = false;
                    btn.style.opacity = '1';
                }, 4000);
            }, 1500);
        });
    }

    // ========== ANCHOR SMOOTH SCROLL ==========
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const href = anchor.getAttribute('href');
            if (href === '#') return;
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                // Directly set targetY so our inertia scroll handles it
                const y = target.getBoundingClientRect().top + window.scrollY - 80;
                // Trigger via wheel event simulation is not possible;
                // use native scrollIntoView as fallback (smooth scroll JS handles most)
                window.scrollTo({ top: y, behavior: 'smooth' });
            }
        });
    });

    // ========== PROFILE 3D TILT ==========
    const profileWrapper = document.querySelector('.profile-wrapper');
    if (profileWrapper) {
        profileWrapper.addEventListener('mousemove', (e) => {
            const rect = profileWrapper.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width  - 0.5;
            const y = (e.clientY - rect.top)  / rect.height - 0.5;
            profileWrapper.style.transform = `perspective(500px) rotateY(${x*12}deg) rotateX(${-y*12}deg)`;
        });
        profileWrapper.addEventListener('mouseleave', () => {
            profileWrapper.style.transform = 'perspective(500px) rotateY(0) rotateX(0)';
        });
    }

    // ========== PROJECT CARD TILT ==========
    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width  - 0.5;
            const y = (e.clientY - rect.top)  / rect.height - 0.5;
            card.style.transform = `translateY(-8px) perspective(600px) rotateY(${x*6}deg) rotateX(${-y*6}deg)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });

    // ========== FADE IN KEYFRAME ==========
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeInCard {
            from { opacity: 0; transform: scale(0.95) translateY(10px); }
            to   { opacity: 1; transform: scale(1)    translateY(0);    }
        }
    `;
    document.head.appendChild(style);

    console.log('%c👋 Built by W.B. Saliya Jayampathi Bandara',
        'color:#2563eb;font-size:16px;font-weight:bold;padding:8px;');
});
