/* ============================================================
   HADY HESHAM — Portfolio interactions
   - starfield canvas (el negoom el motharaka)
   - nav scroll state
   - scroll-reveal le el sections
   - footer year
   ============================================================ */

(function () {
    'use strict';

    /* ============================================================
       1. EL SANA EL HALEYA fel footer
       ============================================================ */
    const yearEl = document.getElementById('year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }


    /* ============================================================
       2. NAVBAR — n7ot class lama el user yenzel
       ============================================================ */
    const nav = document.getElementById('nav');

    // function 3shan n7adeth el state bta3 el navbar
    function updateNav() {
        if (window.scrollY > 30) {
            nav.classList.add('is-scrolled');
        } else {
            nav.classList.remove('is-scrolled');
        }
    }

    // listener 3al el scroll — passive 3shan el performance
    window.addEventListener('scroll', updateNav, { passive: true });
    updateNav(); // n3'yero awal mara


    /* ============================================================
       3. SCROLL REVEAL — el sections teban lama tedhal el view
       ============================================================ */

    // el elements elly hatban — kol section + kol card
    const revealTargets = document.querySelectorAll(
        '.section__title, .section__label, .about__text p, .stat, .card, .skill, .contact__lead, .contact__actions'
    );

    // n7ot el class el initial
    revealTargets.forEach(el => el.classList.add('reveal'));

    // n3mel IntersectionObserver (a7san men scroll listener)
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, i) => {
                if (entry.isIntersecting) {
                    // tedhal b stagger sa3'ayar 3shan el feel
                    setTimeout(() => {
                        entry.target.classList.add('is-visible');
                    }, i * 40);
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: '0px 0px -50px 0px'
        });

        revealTargets.forEach(el => observer.observe(el));
    } else {
        // fallback lel browsers el adema — n3reb kol haga 3al tool
        revealTargets.forEach(el => el.classList.add('is-visible'));
    }


    /* ============================================================
       4. STARFIELD CANVAS — el negoom el motharaka fel khalfeya
       ============================================================ */
    const canvas = document.getElementById('starfield');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let stars = [];
    let animationId = null;
    let dpr = window.devicePixelRatio || 1;

    // 3adad el negoom — 3ala 7asab 7agm el shasha
    function calcStarCount() {
        const area = window.innerWidth * window.innerHeight;
        // m4 3ayzeen 3adad kbeer awy 3ashan el performance
        return Math.min(180, Math.floor(area / 9000));
    }

    // n3mel el negoom el awl mara
    function initStars() {
        const count = calcStarCount();
        stars = [];
        for (let i = 0; i < count; i++) {
            stars.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                // el negma el sa3'ayara abat2a wel kbira asra3
                size: Math.random() * 1.3 + 0.3,
                // sor3a basita awy
                speed: Math.random() * 0.08 + 0.02,
                // el opacity bttawazan 3ashan el twinkle
                opacity: Math.random() * 0.6 + 0.4,
                // ttwinkle b sor3a mokhtalfa
                twinkleSpeed: Math.random() * 0.015 + 0.005,
                twinkleDir: Math.random() > 0.5 ? 1 : -1
            });
        }
    }

    // 7agm el canvas yetzbet ma3 el shasha
    function resizeCanvas() {
        dpr = window.devicePixelRatio || 1;
        const rect = canvas.getBoundingClientRect();
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        ctx.scale(dpr, dpr);
        initStars();
    }

    // el render loop
    function render() {
        const w = canvas.width / dpr;
        const h = canvas.height / dpr;

        ctx.clearRect(0, 0, w, h);

        stars.forEach(star => {
            // ne7arak el negma shewaya lel ta7t (el feel zay el satellite mashy)
            star.y += star.speed;
            // lo el negma tla3et bara, terga3 men fo2
            if (star.y > h) {
                star.y = 0;
                star.x = Math.random() * w;
            }

            // twinkle — el opacity tro7 wa tegy
            star.opacity += star.twinkleSpeed * star.twinkleDir;
            if (star.opacity > 1) {
                star.opacity = 1;
                star.twinkleDir = -1;
            } else if (star.opacity < 0.3) {
                star.opacity = 0.3;
                star.twinkleDir = 1;
            }

            // nersem el negma
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(147, 197, 253, ${star.opacity})`;
            ctx.fill();

            // glow azra2 sa3'ayar lel negoom el kbira
            if (star.size > 1) {
                ctx.beginPath();
                ctx.arc(star.x, star.y, star.size * 2.5, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(96, 165, 250, ${star.opacity * 0.15})`;
                ctx.fill();
            }
        });

        animationId = requestAnimationFrame(render);
    }

    // bedaya
    resizeCanvas();
    render();

    // lama el shasha tetghayar el size
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(resizeCanvas, 150);
    });

    // lo el user fata7 tab tany, n3'lo2 el animation (performance)
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            if (animationId) cancelAnimationFrame(animationId);
        } else {
            render();
        }
    });

    // respect prefers-reduced-motion — lo el user 3ayez ma3rakash haga
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        if (animationId) cancelAnimationFrame(animationId);
    }

})();
