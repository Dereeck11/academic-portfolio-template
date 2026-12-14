/**
 * particles.js — Canvas de partículas ligero para el hero del portafolio UPNFM.
 * Se auto-inyecta en .hero-profesional si existe en la página.
 * Sin dependencias externas.
 */
(function () {
    "use strict";

    // Solo se ejecuta si hay un hero en la página
    document.addEventListener("DOMContentLoaded", function () {
        const hero = document.querySelector(".hero-profesional");
        if (!hero) return;

        // Respeta la preferencia de movimiento reducido
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        /* ---- Canvas ---- */
        const canvas = document.createElement("canvas");
        canvas.setAttribute("aria-hidden", "true");
        canvas.style.cssText = [
            "position:absolute",
            "inset:0",
            "width:100%",
            "height:100%",
            "z-index:2",          // entre los orbes (z:1) y el overlay (z:2) — usamos 2 con pointer-none
            "pointer-events:none",
            "z-index:2"
        ].join(";");
        hero.appendChild(canvas);

        const ctx = canvas.getContext("2d");

        /* ---- Config ---- */
        const CONFIG = {
            count:        70,
            minRadius:    1,
            maxRadius:    3.5,
            minSpeed:     0.15,
            maxSpeed:     0.55,
            colors: [
                "rgba(168, 85,  247, VAL)",   // amatista
                "rgba(124, 58,  237, VAL)",   // violeta
                "rgba(196,167,  255, VAL)",   // lavanda
                "rgba(255,255,  255, VAL)"    // blanco
            ],
            minOpacity:   0.15,
            maxOpacity:   0.55,
            connectDist:  120,
            connectOpMax: 0.12
        };

        /* ---- Estado ---- */
        let W, H, particles, raf;

        function rand(min, max) { return Math.random() * (max - min) + min; }

        function makeColor(tpl, alpha) {
            return tpl.replace("VAL", alpha.toFixed(2));
        }

        function createParticle() {
            const color = CONFIG.colors[Math.floor(Math.random() * CONFIG.colors.length)];
            const opacity = rand(CONFIG.minOpacity, CONFIG.maxOpacity);
            return {
                x:      rand(0, W),
                y:      rand(0, H),
                r:      rand(CONFIG.minRadius, CONFIG.maxRadius),
                vx:     rand(-CONFIG.maxSpeed, CONFIG.maxSpeed) || CONFIG.minSpeed,
                vy:     rand(-CONFIG.maxSpeed, CONFIG.maxSpeed) || CONFIG.minSpeed,
                color:  color,
                opacity: opacity,
                pulse:  rand(0, Math.PI * 2),      // fase para pulso de opacidad
                pulseSpeed: rand(0.005, 0.02)
            };
        }

        function resize() {
            W = canvas.width  = hero.offsetWidth;
            H = canvas.height = hero.offsetHeight;
        }

        function initParticles() {
            resize();
            particles = Array.from({ length: CONFIG.count }, createParticle);
        }

        function drawConnections() {
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const p1 = particles[i];
                    const p2 = particles[j];
                    const dx = p1.x - p2.x;
                    const dy = p1.y - p2.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < CONFIG.connectDist) {
                        const alpha = CONFIG.connectOpMax * (1 - dist / CONFIG.connectDist);
                        ctx.beginPath();
                        ctx.moveTo(p1.x, p1.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.strokeStyle = `rgba(168,85,247,${alpha.toFixed(3)})`;
                        ctx.lineWidth = 0.8;
                        ctx.stroke();
                    }
                }
            }
        }

        function tick() {
            ctx.clearRect(0, 0, W, H);

            drawConnections();

            particles.forEach(function (p) {
                // Movimiento
                p.x += p.vx;
                p.y += p.vy;

                // Rebote en bordes
                if (p.x < -p.r)    { p.x = W + p.r; }
                else if (p.x > W + p.r) { p.x = -p.r; }
                if (p.y < -p.r)    { p.y = H + p.r; }
                else if (p.y > H + p.r) { p.y = -p.r; }

                // Pulso de opacidad
                p.pulse += p.pulseSpeed;
                const op = p.opacity * (0.7 + 0.3 * Math.sin(p.pulse));

                // Dibujo
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = makeColor(p.color, op);
                ctx.fill();
            });

            raf = requestAnimationFrame(tick);
        }

        /* ---- Resize listener ---- */
        let resizeTimer;
        window.addEventListener("resize", function () {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(function () {
                cancelAnimationFrame(raf);
                initParticles();
                tick();
            }, 200);
        }, { passive: true });

        /* ---- Pausa cuando la pestaña no es visible ---- */
        document.addEventListener("visibilitychange", function () {
            if (document.hidden) {
                cancelAnimationFrame(raf);
            } else {
                tick();
            }
        });

        /* ---- Arranque ---- */
        initParticles();
        tick();
    });
})();
