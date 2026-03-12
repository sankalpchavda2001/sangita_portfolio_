document.addEventListener("DOMContentLoaded", () => {

    // =============================================
    // 1. LENIS (Smooth Scrolling)
    // =============================================
    const lenis = new Lenis({
        duration: 1.6,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        mouseMultiplier: 0.9,
        smoothTouch: false,
        touchMultiplier: 2,
        infinite: false,
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    gsap.registerPlugin(ScrollTrigger);
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);


    // =============================================
    // 2. NAV SCROLL CLASS
    // =============================================
    const nav = document.getElementById('main-nav');
    lenis.on('scroll', ({ scroll }) => {
        if (scroll > 50) {
            nav?.classList.add('scrolled');
        } else {
            nav?.classList.remove('scrolled');
        }
    });


    // =============================================
    // 3. HERO TEXT SPLIT ANIMATION â€” Word-by-word reveal
    // =============================================
    const splitTexts = document.querySelectorAll('.split-text');
    splitTexts.forEach(el => {
        const text = el.innerText;
        el.innerHTML = '';
        el.style.opacity = 1;
        el.style.transform = 'translateY(0)';

        const words = text.trim().split(/\s+/);
        words.forEach((word, i) => {
            const wordWrap = document.createElement('span');
            wordWrap.style.cssText = 'display:inline-block; overflow:hidden; vertical-align:top; padding-bottom:0.08em;';

            const inner = document.createElement('span');
            inner.style.cssText = 'display:inline-block; transform:translateY(115%); opacity:0;';
            inner.className = 'word-inner';
            inner.innerHTML = word + (i < words.length - 1 ? '&nbsp;' : '');

            wordWrap.appendChild(inner);
            el.appendChild(wordWrap);
        });
    });


    // =============================================
    // 4. HERO INTRO TIMELINE â€” Cinematic entrance
    // =============================================
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

    // Animate page load: slight dark overlay fade out for a cinematic opening
    gsap.set('body', { opacity: 0 });
    tl.to('body', { opacity: 1, duration: 0.5, ease: 'power2.inOut' });

    tl.to('.word-inner', {
        y: '0%',
        opacity: 1,
        duration: 1.5,
        stagger: { each: 0.04, ease: "power2.out" },
    }, "-=0.2");

    tl.to('.hero .fade-up', {
        y: 0,
        opacity: 1,
        duration: 1.1,
        stagger: 0.15,
        ease: "power4.out"
    }, "-=1.1");

    tl.fromTo('.hero-visual',
        { x: 60, opacity: 0, scale: 0.97 },
        { x: 0, opacity: 1, scale: 1, duration: 1.6, ease: "expo.out" },
        "-=1.2"
    );

    tl.fromTo('.hero-floating-tag',
        { opacity: 0, y: 16, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 0.8, stagger: 0.15, ease: "back.out(1.6)" },
        "-=0.8"
    );

    tl.fromTo('.scroll-indicator',
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
        "-=0.5"
    );


    // =============================================
    // 5. SCROLL REVEAL ANIMATIONS â€” Premium scrubbed reveals
    // =============================================

    // Generic fade-up elements (outside hero)
    gsap.utils.toArray('.fade-up:not(.hero *)').forEach((el, i) => {
        gsap.fromTo(el,
            { y: 60, opacity: 0, scale: 0.98 },
            {
                scrollTrigger: {
                    trigger: el,
                    start: "top 88%",
                    toggleActions: "play none none none"
                },
                y: 0,
                opacity: 1,
                scale: 1,
                duration: 1.2,
                ease: "expo.out"
            }
        );
    });

    // Fade-left elements with elastic feel
    gsap.utils.toArray('.fade-left').forEach(el => {
        gsap.fromTo(el,
            { x: -50, opacity: 0 },
            {
                scrollTrigger: {
                    trigger: el,
                    start: "top 86%",
                    toggleActions: "play none none none"
                },
                x: 0,
                opacity: 1,
                duration: 1.0,
                ease: "expo.out"
            }
        );
    });

    // Staggered skill list items
    gsap.utils.toArray('.style-list').forEach(list => {
        const items = list.querySelectorAll('.style-item');
        gsap.set(items, { opacity: 0, x: -30 });
        gsap.to(items, {
            scrollTrigger: {
                trigger: list,
                start: "top 80%",
            },
            x: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: "expo.out"
        });
    });

    // Staggered skills
    gsap.utils.toArray('.skill-list').forEach(list => {
        const items = list.querySelectorAll('li');
        gsap.set(items, { opacity: 0, y: 16 });
        gsap.to(items, {
            scrollTrigger: {
                trigger: list,
                start: "top 85%",
            },
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.07,
            ease: "expo.out"
        });
    });

    // Process steps â€” staggered with scale
    const processSteps = gsap.utils.toArray('.process-step');
    if (processSteps.length) {
        gsap.set(processSteps, { opacity: 0, y: 40, scale: 0.97 });
        gsap.to(processSteps, {
            scrollTrigger: {
                trigger: '.process-steps',
                start: "top 80%",
            },
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 1.0,
            stagger: 0.1,
            ease: "expo.out"
        });
    }

    // Capabilities header â€” split words reveal
    const capHeader = document.querySelector('.capabilities-header');
    if (capHeader) {
        gsap.set(capHeader, { opacity: 0, y: 50 });
        gsap.to(capHeader, {
            scrollTrigger: {
                trigger: capHeader,
                start: "top 85%"
            },
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: "expo.out"
        });
    }

    // Marquee container reveal
    gsap.utils.toArray('.marquee-container').forEach(marquee => {
        gsap.set(marquee, { opacity: 0, y: 30 });
        gsap.to(marquee, {
            scrollTrigger: {
                trigger: marquee,
                start: "top 88%",
            },
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: "expo.out"
        });
    });

    // Project Cards â€” staggered cascade with parallax
    gsap.utils.toArray('.reveal-card').forEach((card, i) => {
        gsap.fromTo(card,
            { y: 100, opacity: 0, scale: 0.96 },
            {
                scrollTrigger: {
                    trigger: card,
                    start: "top 90%",
                },
                y: 0,
                opacity: 1,
                scale: 1,
                duration: 1.4,
                ease: "expo.out",
                delay: i * 0.1
            }
        );

        // Parallax card visual on scroll
        const visual = card.querySelector('.card-visual');
        if (visual) {
            gsap.to(visual, {
                scrollTrigger: {
                    trigger: card,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 1
                },
                y: 30,
                ease: "none"
            });
        }
    });

    // Section labels â€” pop up with slight overshoot
    gsap.utils.toArray('.section-label').forEach(label => {
        gsap.fromTo(label,
            { opacity: 0, y: 14, scale: 0.95 },
            {
                scrollTrigger: {
                    trigger: label,
                    start: "top 91%"
                },
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.7,
                ease: "back.out(2)"
            }
        );
    });

    // Section titles â€” cinematic scrub
    gsap.utils.toArray('.section-title').forEach(title => {
        gsap.fromTo(title,
            { opacity: 0, y: 40 },
            {
                scrollTrigger: {
                    trigger: title,
                    start: "top 88%"
                },
                opacity: 1,
                y: 0,
                duration: 1.1,
                ease: "expo.out"
            }
        );
    });

    // Trust strip text â€” scrub reveal
    const trustText = document.querySelector('.trust-text');
    if (trustText) {
        gsap.fromTo(trustText,
            { opacity: 0, y: 30 },
            {
                scrollTrigger: {
                    trigger: trustText,
                    start: "top 85%"
                },
                opacity: 1,
                y: 0,
                duration: 1.1,
                ease: "expo.out"
            }
        );
    }


    // =============================================
    // 6. MAGNETIC HOVER EFFECT â€” Enhanced pull strength
    // =============================================
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

    const magneticElements = document.querySelectorAll('[data-magnetic]');
    magneticElements.forEach((el) => {
        el.addEventListener('mousemove', (e) => {
            if (isTouchDevice) return;
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            gsap.to(el, {
                x: x * 0.35,
                y: y * 0.35,
                duration: 0.5,
                ease: "power3.out"
            });
        });

        el.addEventListener('mouseleave', () => {
            gsap.to(el, {
                x: 0, y: 0,
                duration: 1.1,
                ease: "elastic.out(1, 0.4)"
            });
        });
    });


    // =============================================
    // 7. CUSTOM CURSOR â€” Morphing liquid cursor
    // =============================================
    const cursor = document.querySelector('.custom-cursor');

    if (cursor && !isTouchDevice) {
        cursor.style.display = 'block';
        let mouseX = 0, mouseY = 0;
        let curX = 0, curY = 0;

        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        // Smooth cursor follow with lerp for trailing feel
        function animateCursor() {
            curX += (mouseX - curX) * 0.12;
            curY += (mouseY - curY) * 0.12;
            gsap.set(cursor, { x: curX, y: curY });
            requestAnimationFrame(animateCursor);
        }
        animateCursor();

        document.querySelectorAll('a, button, [data-magnetic]').forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.classList.add('hovering');
                gsap.to(cursor, { scale: 1, duration: 0.3, ease: "back.out(2)" });
            });
            el.addEventListener('mouseleave', () => {
                cursor.classList.remove('hovering');
                gsap.to(cursor, { scale: 1, duration: 0.4, ease: "elastic.out(1, 0.4)" });
            });
        });

        // Hide cursor when leaving window
        document.addEventListener('mouseleave', () => {
            gsap.to(cursor, { opacity: 0, duration: 0.3 });
        });
        document.addEventListener('mouseenter', () => {
            gsap.to(cursor, { opacity: 1, duration: 0.3 });
        });
    }


    // =============================================
    // 8. 3D CARD TILT & SPOTLIGHT â€” High-fidelity
    // =============================================
    document.querySelectorAll('.work-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            if (isTouchDevice) return;
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const cx = rect.width / 2;
            const cy = rect.height / 2;
            const rotateX = ((y - cy) / cy) * -4;
            const rotateY = ((x - cx) / cx) * 4;

            gsap.to(card, {
                rotateX,
                rotateY,
                transformPerspective: 1400,
                transformOrigin: "center center",
                duration: 0.55,
                ease: "power2.out",
            });

            card.style.setProperty('--spotlight-x', `${x}px`);
            card.style.setProperty('--spotlight-y', `${y}px`);
        });

        card.addEventListener('mouseleave', () => {
            if (isTouchDevice) return;
            gsap.to(card, {
                rotateX: 0,
                rotateY: 0,
                duration: 1.2,
                ease: "elastic.out(1, 0.3)",
            });
        });
    });


    // =============================================
    // 9. SCROLL-DRIVEN PARALLAX ON HERO IMAGE
    // =============================================
    const heroImage = document.querySelector('.hero-image-wrapper');
    if (heroImage) {
        gsap.to(heroImage, {
            scrollTrigger: {
                trigger: '.hero',
                start: 'top top',
                end: 'bottom top',
                scrub: 1.5
            },
            y: 80,
            ease: "none"
        });
    }

    // Parallax on ambient blobs based on scroll
    gsap.utils.toArray(['.blob-1', '.blob-2', '.blob-3']).forEach((blob, i) => {
        const speed = [0.15, -0.1, 0.08][i];
        gsap.to(blob, {
            scrollTrigger: {
                trigger: 'body',
                start: 'top top',
                end: 'bottom bottom',
                scrub: 2
            },
            y: `${speed * 400}px`,
            ease: "none"
        });
    });


    // =============================================
    // 10. SECTION LABEL UNDERLINE REVEAL (legacy kept for compat)
    // =============================================
    // handled by the new fade-up reveal above


    // =============================================
    // 11. NAV LINK HOVER â€” Character stagger
    // =============================================
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('mouseenter', () => {
            gsap.to(link, { letterSpacing: '0.04em', duration: 0.3, ease: "power2.out" });
        });
        link.addEventListener('mouseleave', () => {
            gsap.to(link, { letterSpacing: '0.01em', duration: 0.3, ease: "power2.out" });
        });
    });


    // =============================================
    // 12. STATS COUNT-UP â€” Animated number reveal
    // =============================================
    function countUp(el, target, suffix = '') {
        const start = 0;
        const duration = 1.5;
        gsap.fromTo({ val: start }, { val: target }, {
            duration,
            ease: "expo.out",
            onUpdate: function () {
                el.textContent = Math.round(this.targets()[0].val) + suffix;
            }
        });
    }

    const statItems = document.querySelectorAll('.stat-number');
    if (statItems.length) {
        ScrollTrigger.create({
            trigger: '.hero-stats',
            start: 'top 90%',
            once: true,
            onEnter: () => {
                statItems.forEach(stat => {
                    const txt = stat.textContent.trim();
                    if (txt === '8+') countUp(stat, 8, '+');
                    else if (txt === '30+') countUp(stat, 30, '+');
                    // SaaS stays as text
                });
            }
        });
    }


    // =============================================
    // 13. FOOTER CONTRACT CARD â€” Dramatic entrance
    // =============================================
    const contractCard = document.querySelector('.contract-card');
    if (contractCard) {
        gsap.fromTo(contractCard,
            { y: 80, opacity: 0, scale: 0.95 },
            {
                scrollTrigger: {
                    trigger: contractCard,
                    start: "top 85%"
                },
                y: 0,
                opacity: 1,
                scale: 1,
                duration: 1.5,
                ease: "expo.out"
            }
        );
    }

    // =============================================
    // 14. CAP CARDS hover â€” lift + glow
    // =============================================
    document.querySelectorAll('.cap-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            gsap.to(card, {
                y: -6,
                boxShadow: '0 16px 40px rgba(79,70,229,0.18)',
                borderColor: 'rgba(79,70,229,0.35)',
                duration: 0.3,
                ease: "power2.out"
            });
        });
        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                y: 0,
                boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                borderColor: 'rgba(0,0,0,0.07)',
                duration: 0.5,
                ease: "elastic.out(1, 0.4)"
            });
        });
    });

});

