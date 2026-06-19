/* ========================================
   THREE.JS — LIGHT THEME 3D SCENE
   ======================================== */
(function initThreeScene() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas || typeof THREE === 'undefined') return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 35;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);

    // --- Soft particles ---
    const particleCount = 1200;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const palette = [
        new THREE.Color(0x6366f1),  // indigo
        new THREE.Color(0x8b5cf6),  // violet
        new THREE.Color(0xa855f7),  // purple
        new THREE.Color(0xec4899),  // pink
        new THREE.Color(0xf97316),  // orange
    ];

    for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        const r = 20 + Math.random() * 40;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);

        positions[i3] = r * Math.sin(phi) * Math.cos(theta);
        positions[i3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        positions[i3 + 2] = r * Math.cos(phi);

        const c = palette[Math.floor(Math.random() * palette.length)];
        colors[i3] = c.r;
        colors[i3 + 1] = c.g;
        colors[i3 + 2] = c.b;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
        size: 0.1,
        vertexColors: true,
        transparent: true,
        opacity: 0.5,
        blending: THREE.NormalBlending,
        depthWrite: false,
    });

    const particles = new THREE.Points(geometry, particleMat);
    scene.add(particles);

    // --- Floating glass-like geometries ---
    const glassMat = (color, opacity = 0.15) => new THREE.MeshBasicMaterial({
        color, wireframe: true, transparent: true, opacity
    });

    const shapes = [];

    const s1 = new THREE.Mesh(new THREE.IcosahedronGeometry(5, 1), glassMat(0x6366f1, 0.1));
    s1.position.set(14, 6, -12);
    shapes.push(s1);

    const s2 = new THREE.Mesh(new THREE.TorusGeometry(3.5, 1, 8, 24), glassMat(0xec4899, 0.08));
    s2.position.set(-16, -5, -10);
    shapes.push(s2);

    const s3 = new THREE.Mesh(new THREE.OctahedronGeometry(3, 0), glassMat(0x8b5cf6, 0.1));
    s3.position.set(-10, 10, -14);
    shapes.push(s3);

    const s4 = new THREE.Mesh(new THREE.TorusKnotGeometry(2, 0.6, 64, 8), glassMat(0xf97316, 0.07));
    s4.position.set(18, -9, -16);
    shapes.push(s4);

    const s5 = new THREE.Mesh(new THREE.DodecahedronGeometry(2.5, 0), glassMat(0x6366f1, 0.08));
    s5.position.set(-5, -12, -12);
    shapes.push(s5);

    shapes.forEach(s => scene.add(s));

    // --- Mouse tracking ---
    let mouseX = 0, mouseY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    // --- Animation ---
    const clock = new THREE.Clock();

    function animate() {
        requestAnimationFrame(animate);
        const t = clock.getElapsedTime();

        particles.rotation.y = t * 0.02 + mouseX * 0.15;
        particles.rotation.x = t * 0.01 + mouseY * 0.1;

        s1.rotation.x = t * 0.15;
        s1.rotation.y = t * 0.12;
        s1.position.y = 6 + Math.sin(t * 0.4) * 2.5;

        s2.rotation.x = t * 0.2;
        s2.rotation.z = t * 0.08;
        s2.position.y = -5 + Math.cos(t * 0.35) * 2;

        s3.rotation.y = t * 0.22;
        s3.rotation.z = t * 0.1;
        s3.position.x = -10 + Math.sin(t * 0.25) * 1.5;

        s4.rotation.x = t * 0.12;
        s4.rotation.y = t * 0.18;
        s4.position.y = -9 + Math.sin(t * 0.3) * 2;

        s5.rotation.x = t * 0.14;
        s5.rotation.y = t * 0.2;
        s5.position.y = -12 + Math.cos(t * 0.28) * 1.5;

        camera.position.x += (mouseX * 2.5 - camera.position.x) * 0.015;
        camera.position.y += (-mouseY * 2 - camera.position.y) * 0.015;
        camera.lookAt(scene.position);

        renderer.render(scene, camera);
    }

    animate();

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
})();


/* ========================================
   MOUSE SPOTLIGHT FOLLOWER
   ======================================== */
(function initMouseGlow() {
    const glow = document.querySelector('.mouse-glow');
    if (!glow) return;

    let glowX = 0, glowY = 0, targetX = 0, targetY = 0;

    document.addEventListener('mousemove', (e) => {
        targetX = e.clientX;
        targetY = e.clientY;
    });

    function animateGlow() {
        glowX += (targetX - glowX) * 0.06;
        glowY += (targetY - glowY) * 0.06;
        glow.style.left = glowX + 'px';
        glow.style.top = glowY + 'px';
        requestAnimationFrame(animateGlow);
    }
    animateGlow();
})();


/* ========================================
   HERO 3D PHOTO TILT
   ======================================== */
(function initPhotoTilt() {
    const container = document.querySelector('.hero-photo-container');
    const frame = document.querySelector('.hero-photo-frame');
    if (!container || !frame) return;

    container.addEventListener('mousemove', (e) => {
        const rect = container.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        frame.style.transform = `
            perspective(800px)
            rotateY(${x * 20}deg)
            rotateX(${-y * 20}deg)
            scale3d(1.04, 1.04, 1.04)
        `;
    });

    container.addEventListener('mouseleave', () => {
        frame.style.transition = 'transform 0.6s cubic-bezier(0.16,1,0.3,1)';
        frame.style.transform = 'perspective(800px) rotateY(0) rotateX(0) scale3d(1,1,1)';
        setTimeout(() => frame.style.transition = 'transform 0.1s ease', 600);
    });

    container.addEventListener('mouseenter', () => {
        frame.style.transition = 'transform 0.1s ease';
    });
})();


/* ========================================
   NAVBAR SCROLL
   ======================================== */
(function initNavbar() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 40);
    });

    const toggle = document.querySelector('.nav-toggle');
    const links = document.querySelector('.nav-links');
    if (toggle && links) {
        toggle.addEventListener('click', () => links.classList.toggle('open'));
        links.querySelectorAll('a').forEach(a =>
            a.addEventListener('click', () => links.classList.remove('open'))
        );
    }
})();


/* ========================================
   SCROLL REVEAL (Intersection Observer)
   ======================================== */
(function initReveal() {
    const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
    if (!els.length) return;

    const obs = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) e.target.classList.add('active');
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    els.forEach(el => obs.observe(el));
})();


/* ========================================
   TYPEWRITER EFFECT
   ======================================== */
(function initTypewriter() {
    const el = document.querySelector('.typewriter');
    if (!el) return;

    const texts = ['AI/ML Engineer', 'Full-Stack Developer', 'Problem Solver', 'Tool Builder'];
    let ti = 0, ci = 0, deleting = false, speed = 90;

    function type() {
        const cur = texts[ti];

        if (deleting) {
            el.textContent = cur.substring(0, ci - 1);
            ci--;
            speed = 40;
        } else {
            el.textContent = cur.substring(0, ci + 1);
            ci++;
            speed = 90;
        }

        if (!deleting && ci === cur.length) { speed = 2200; deleting = true; }
        else if (deleting && ci === 0) { deleting = false; ti = (ti + 1) % texts.length; speed = 400; }

        setTimeout(type, speed);
    }

    setTimeout(type, 1000);
})();


/* ========================================
   3D CARD TILT (All interactive cards)
   ======================================== */
(function initCardTilt() {
    const cards = document.querySelectorAll('.skill-category, .project-featured, .achievement-card, .edu-card, .stat-card');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const cx = rect.width / 2;
            const cy = rect.height / 2;
            const rx = ((y - cy) / cy) * -6;
            const ry = ((x - cx) / cx) * 6;

            card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(8px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transition = 'transform 0.6s cubic-bezier(0.16,1,0.3,1)';
            card.style.transform = 'perspective(900px) rotateX(0) rotateY(0) translateZ(0)';
            setTimeout(() => card.style.transition = '', 600);
        });

        card.addEventListener('mouseenter', () => {
            card.style.transition = 'none';
        });
    });
})();


/* ========================================
   ANIMATED COUNTERS
   ======================================== */
(function initCounters() {
    const counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;

    const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const target = el.getAttribute('data-count');
            const suffix = el.getAttribute('data-suffix') || '';
            const isDecimal = target.includes('.');
            const num = parseFloat(target);
            const start = performance.now();
            const duration = 2000;

            function tick(now) {
                const p = Math.min((now - start) / duration, 1);
                const eased = 1 - Math.pow(1 - p, 4);
                const val = eased * num;
                el.textContent = (isDecimal ? val.toFixed(2) : Math.floor(val)) + suffix;
                if (p < 1) requestAnimationFrame(tick);
                else el.textContent = target + suffix;
            }

            requestAnimationFrame(tick);
            obs.unobserve(el);
        });
    }, { threshold: 0.5 });

    counters.forEach(c => obs.observe(c));
})();


/* ========================================
   SMOOTH SCROLL
   ======================================== */
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
        e.preventDefault();
        const t = document.querySelector(this.getAttribute('href'));
        if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});


/* ========================================
   MAGNETIC BUTTONS
   ======================================== */
(function initMagnetic() {
    const els = document.querySelectorAll('.btn, .social-link, .floating-badge');

    els.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const r = el.getBoundingClientRect();
            const x = e.clientX - r.left - r.width / 2;
            const y = e.clientY - r.top - r.height / 2;
            el.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
        });

        el.addEventListener('mouseleave', () => {
            el.style.transition = 'transform 0.5s cubic-bezier(0.16,1,0.3,1)';
            el.style.transform = 'translate(0, 0)';
            setTimeout(() => el.style.transition = '', 500);
        });

        el.addEventListener('mouseenter', () => {
            el.style.transition = 'none';
        });
    });
})();


/* ========================================
   HERO PARALLAX ON SCROLL
   ======================================== */
(function initParallax() {
    const heroText = document.querySelector('.hero-text');
    const heroVisual = document.querySelector('.hero-visual');
    const heroScroll = document.querySelector('.hero-scroll');

    window.addEventListener('scroll', () => {
        const y = window.scrollY;
        const fade = Math.max(0, 1 - y / 700);

        if (heroText) {
            heroText.style.opacity = fade;
            heroText.style.transform = `translateY(${y * 0.25}px)`;
        }
        if (heroVisual) {
            heroVisual.style.opacity = fade;
            heroVisual.style.transform = `translateY(${y * 0.15}px)`;
        }
        if (heroScroll) {
            heroScroll.style.opacity = Math.max(0, 1 - y / 200);
        }
    });
})();


/* ========================================
   FLOATING BADGES — PARALLAX ON MOUSE
   ======================================== */
(function initBadgeParallax() {
    const badges = document.querySelectorAll('.floating-badge');
    const container = document.querySelector('.hero-visual');
    if (!badges.length || !container) return;

    container.addEventListener('mousemove', (e) => {
        const rect = container.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        badges.forEach((badge, i) => {
            const depth = 10 + (i % 3) * 8;
            const offsetX = x * depth;
            const offsetY = y * depth;
            badge.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
        });
    });

    container.addEventListener('mouseleave', () => {
        badges.forEach(badge => {
            badge.style.transition = 'transform 0.6s cubic-bezier(0.16,1,0.3,1)';
            badge.style.transform = 'translate(0, 0)';
            setTimeout(() => badge.style.transition = '', 600);
        });
    });
})();


/* ========================================
   SKILL TAG INTERACTION — BOUNCE
   ======================================== */
document.querySelectorAll('.skill-tag, .tech-chip').forEach(tag => {
    tag.addEventListener('mouseenter', () => {
        tag.style.animation = 'none';
        tag.offsetHeight;
        tag.style.animation = 'tagBounce 0.5s cubic-bezier(0.34,1.56,0.64,1)';
    });
});

const bounceStyle = document.createElement('style');
bounceStyle.textContent = `
    @keyframes tagBounce {
        0% { transform: translateY(0) scale(1); }
        40% { transform: translateY(-8px) scale(1.08); }
        70% { transform: translateY(2px) scale(0.98); }
        100% { transform: translateY(-3px) scale(1.05); }
    }
`;
document.head.appendChild(bounceStyle);


/* ========================================
   PREMIUM ARROW ANIMATION (GSAP)
   ======================================== */
(function initPremiumArrow() {
    if (typeof gsap === 'undefined') return;

    const wrapper = document.querySelector('.nav-logo-wrapper');
    const svg = document.getElementById('premiumArrow');
    const graphics = document.getElementById('arrowGraphics');
    if (!wrapper || !svg || !graphics) return;

    // Default breathing
    const breathe = gsap.to(graphics, {
        scaleX: 1.02,
        x: 1,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });

    let isShooting = false;

    // Hover pull back
    wrapper.addEventListener('mouseenter', () => {
        if (isShooting) return;
        breathe.pause();
        gsap.to(graphics, {
            x: -8,
            duration: 0.4,
            ease: "power2.out"
        });
    });

    wrapper.addEventListener('mouseleave', () => {
        if (isShooting) return;
        gsap.to(graphics, {
            x: 0,
            duration: 0.4,
            ease: "power2.out",
            onComplete: () => breathe.resume()
        });
    });

    // Click to shoot
    wrapper.addEventListener('click', (e) => {
        e.preventDefault(); // Prevent default link behavior if clicking the <a> tag
        if (isShooting) return;
        isShooting = true;
        breathe.pause();

        const rect = svg.getBoundingClientRect();
        const startX = rect.left;
        const startY = rect.top + rect.height / 2;
        const targetX = window.innerWidth - 50;
        
        // 1. Draw back with tension
        gsap.to(graphics, {
            x: -20,
            scaleX: 0.9,
            duration: 0.5,
            ease: "back.out(1.7)",
            onComplete: () => {
                // Hide original graphics
                gsap.set(graphics, { autoAlpha: 0 });
                
                // Create flying arrow element
                shootArrow(rect, targetX);
            }
        });
    });

    function shootArrow(rect, targetX) {
        const startX = rect.left;
        const startY = rect.top + rect.height / 2;
        const flightDuration = 0.6;
        
        // Clone the SVG directly (no wrapper div)
        const flyingSvg = svg.cloneNode(true);
        flyingSvg.id = '';
        flyingSvg.className = ''; // remove CSS class entirely
        
        // Exact styling for fixed positioning
        flyingSvg.style.position = 'fixed';
        flyingSvg.style.left = rect.left + 'px';
        flyingSvg.style.top = rect.top + 'px';
        flyingSvg.style.width = rect.width + 'px';
        flyingSvg.style.height = rect.height + 'px';
        flyingSvg.style.margin = '0';
        flyingSvg.style.padding = '0';
        flyingSvg.style.opacity = '1';
        flyingSvg.style.zIndex = '9999';
        flyingSvg.style.pointerEvents = 'none';
        
        // ensure graphics are visible in the clone and shoot forward
        const clonedGraphics = flyingSvg.querySelector('#arrowGraphics');
        if(clonedGraphics) {
            clonedGraphics.style.opacity = '1';
            clonedGraphics.style.visibility = 'visible';
            gsap.to(clonedGraphics, { x: 0, scaleX: 1, duration: 0.2, ease: "power2.out" });
        }

        document.body.appendChild(flyingSvg);
        
        // Trail
        const trail = document.createElement('div');
        trail.style.position = 'fixed';
        trail.style.left = startX + 'px';
        trail.style.top = startY + 'px';
        trail.style.height = '2px';
        trail.style.width = '0px';
        trail.style.background = 'linear-gradient(90deg, transparent, #ec4899, #8b5cf6)';
        trail.style.boxShadow = '0 0 10px #ec4899, 0 0 20px #8b5cf6';
        trail.style.zIndex = '9998';
        trail.style.pointerEvents = 'none';
        trail.style.transform = 'translateY(-50%)';
        trail.style.margin = '0';
        document.body.appendChild(trail);

        // Motion blur & trail animation
        gsap.to(flyingSvg, {
            x: targetX - startX,
            duration: flightDuration,
            ease: "power2.in",
            onUpdate: function() {
                // Read the exact eased X translation of the arrow to lock the trail perfectly to it
                const currentX = gsap.getProperty(flyingSvg, "x");
                trail.style.width = currentX + 'px';
            },
            onComplete: () => {
                flyingSvg.remove();
                
                // Fade out trail
                gsap.to(trail, {
                    autoAlpha: 0,
                    duration: 0.3,
                    onComplete: () => trail.remove()
                });
                
                createImpact(targetX, startY);
                restoreArrow();
            }
        });
    }

    function createImpact(x, y) {
        // Expanding ring
        const ring = document.createElement('div');
        ring.style.position = 'fixed';
        ring.style.left = x + 'px';
        ring.style.top = y + 'px';
        ring.style.width = '0px';
        ring.style.height = '0px';
        ring.style.border = '2px solid #ec4899';
        ring.style.borderRadius = '50%';
        ring.style.transform = 'translate(-50%, -50%)';
        ring.style.boxShadow = '0 0 15px #ec4899, inset 0 0 15px #8b5cf6';
        ring.style.zIndex = '9999';
        ring.style.pointerEvents = 'none';
        document.body.appendChild(ring);

        gsap.to(ring, {
            width: 100,
            height: 100,
            borderWidth: 0,
            autoAlpha: 0,
            duration: 0.6,
            ease: "power2.out",
            onComplete: () => ring.remove()
        });

        // Sparks
        for(let i=0; i<12; i++) {
            const spark = document.createElement('div');
            spark.style.position = 'fixed';
            spark.style.left = x + 'px';
            spark.style.top = y + 'px';
            spark.style.width = '4px';
            spark.style.height = '4px';
            spark.style.background = i % 2 === 0 ? '#ec4899' : '#8b5cf6';
            spark.style.borderRadius = '50%';
            spark.style.transform = 'translate(-50%, -50%)';
            spark.style.boxShadow = '0 0 8px currentColor';
            spark.style.zIndex = '9999';
            spark.style.pointerEvents = 'none';
            document.body.appendChild(spark);

            const angle = (Math.PI * 2 / 12) * i + Math.random() * 0.5;
            const dist = 30 + Math.random() * 60;

            gsap.to(spark, {
                x: Math.cos(angle) * dist,
                y: Math.sin(angle) * dist,
                autoAlpha: 0,
                scale: 0.2,
                duration: 0.5 + Math.random() * 0.4,
                ease: "power2.out",
                onComplete: () => spark.remove()
            });
        }
    }

    function restoreArrow() {
        gsap.set(graphics, { x: -30, scaleX: 0.5, autoAlpha: 0 });
        gsap.to(graphics, {
            x: 0,
            scaleX: 1,
            autoAlpha: 1,
            duration: 0.8,
            ease: "elastic.out(1, 0.5)",
            delay: 0.2,
            onComplete: () => {
                isShooting = false;
                breathe.restart();
            }
        });
    }
})();
