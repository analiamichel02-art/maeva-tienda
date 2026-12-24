/**
 * ============================================================================
 * MAEVA — Interacciones y animaciones del isotipo mariposa (6.png)
 * ============================================================================
 * - Usa exclusivamente mariposa-crema.png (#F0E2D3) y mariposa-bordo.png (#6B0F26)
 * - Estela sutil de destellos crema y dorados en el cursor (solo escritorio,
 *   sin mariposa pegada al puntero; desactivado en táctiles/móviles)
 * - 2 mariposas flotantes inteligentes: persiguen suavemente al cursor cuando
 *   se mueve (con velocidades y offsets propios para no encimarse) y retoman su
 *   vuelo libre orgánico tras ~1.35s de quietud
 * - Efecto al posarse en botones principales (data-butterfly-perch y CTAs)
 * - GPU-friendly, liviano, compatible con Chrome, Safari y prefers-reduced-motion
 * ============================================================================
 */
(function () {
    "use strict";

    const ASSET_CREAM = "mariposa-crema.png";
    const ASSET_BORDO = "mariposa-bordo.png";
    const MOUSE_IDLE_MS = 1350; // Tiempo de quietud (~1.35s) antes de volver al vuelo libre

    const reduceMotionQuery = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotionQuery && reduceMotionQuery.matches) {
        return;
    }

    const isFinePointer = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const isMobileViewport = () => window.innerWidth < 768;

    // Precarga silenciosa de ambas variantes del isotipo 6.png
    [ASSET_CREAM, ASSET_BORDO].forEach((src) => {
        const preload = new Image();
        preload.src = src;
    });

    // Helper: crea el nodo DOM de una mariposa con doble capa (crema + bordó)
    function createButterflyNode(extraClass) {
        const entity = document.createElement("div");
        entity.className = `maeva-bf-entity ${extraClass || ""}`.trim();
        entity.setAttribute("aria-hidden", "true");

        const wingbox = document.createElement("div");
        wingbox.className = "maeva-bf-wingbox";

        const imgCream = document.createElement("img");
        imgCream.src = ASSET_CREAM;
        imgCream.alt = "";
        imgCream.decoding = "async";
        imgCream.className = "maeva-bf-img maeva-bf-img--cream";

        const imgBordo = document.createElement("img");
        imgBordo.src = ASSET_BORDO;
        imgBordo.alt = "";
        imgBordo.decoding = "async";
        imgBordo.className = "maeva-bf-img maeva-bf-img--bordo";

        wingbox.appendChild(imgCream);
        wingbox.appendChild(imgBordo);
        entity.appendChild(wingbox);

        return entity;
    }

    // Detecta si un punto (x, y) del viewport está sobre una superficie oscura de MAEVA
    const DARK_SURFACE_SELECTOR = [
        ".hero-silk",
        "footer",
        ".bg-burgundy",
        ".bg-burgundyDark",
        ".bg-olive",
        "#toast",
        "#floating-cart-bar",
        "[data-butterfly-surface='dark']"
    ].join(",");

    function isPointOverDarkSurface(x, y) {
        if (x < 0 || y < 0 || x > window.innerWidth || y > window.innerHeight) return false;
        const el = document.elementFromPoint(x, y);
        if (!el) return false;
        const darkAncestor = el.closest(DARK_SURFACE_SELECTOR);
        if (!darkAncestor) return false;
        const lightCard = el.closest(".bg-cream, .bg-white, .bg-white\\/80, .bg-white\\/85, .bg-white\\/90, [data-butterfly-surface='light']");
        if (lightCard && darkAncestor.contains(lightCard)) {
            return false;
        }
        return true;
    }

    // Determina si un botón debe mostrar la mariposa posada en variante crema o bordó
    function shouldButtonUseCream(btn) {
        const explicit = btn.getAttribute("data-butterfly-variant");
        if (explicit === "cream") return true;
        if (explicit === "bordo") return false;

        const cls = btn.className || "";
        if (
            /\bbg-burgundy\b/.test(cls) ||
            /\bbg-burgundyDark\b/.test(cls) ||
            /\bbg-olive\b/.test(cls) ||
            /\bbg-transparent\b/.test(cls) ||
            /\bborder-champagne\/50\b/.test(cls)
        ) {
            return true;
        }

        if (btn.closest(".hero-silk, .bg-olive, .bg-burgundy, .bg-burgundyDark, footer")) {
            return true;
        }

        return false;
    }

    // =========================================================================
    // POOL LIGERO DE DESTELLOS DORADOS / CREMA (SIN CHURN DE DOM)
    // =========================================================================
    function createSparklePool(container, size) {
        const pool = [];
        for (let i = 0; i < size; i++) {
            const el = document.createElement("span");
            el.className = "maeva-sparkle";
            el.setAttribute("aria-hidden", "true");
            container.appendChild(el);
            pool.push(el);
        }
        let cursorIdx = 0;

        return {
            spawn(x, y, onDark, count) {
                const total = count || 1;
                for (let n = 0; n < total; n++) {
                    const el = pool[cursorIdx];
                    cursorIdx = (cursorIdx + 1) % pool.length;

                    const isStar = Math.random() > 0.42;
                    const px = isStar ? (6 + Math.random() * 5.5) : (3.5 + Math.random() * 3.5);
                    const ox = (Math.random() - 0.5) * 14;
                    const oy = (Math.random() - 0.5) * 12;
                    const dx = (Math.random() - 0.5) * 20;
                    const dy = -8 - Math.random() * 14;
                    const dur = Math.round(460 + Math.random() * 240);
                    const alpha = onDark ? (0.8 + Math.random() * 0.2) : (0.68 + Math.random() * 0.22);

                    el.style.width = `${px}px`;
                    el.style.height = `${px}px`;
                    el.style.setProperty("--sp-x0", `${(x + ox).toFixed(1)}px`);
                    el.style.setProperty("--sp-y0", `${(y + oy).toFixed(1)}px`);
                    el.style.setProperty("--sp-xm", `${(x + ox + dx * 0.35).toFixed(1)}px`);
                    el.style.setProperty("--sp-ym", `${(y + oy + dy * 0.35).toFixed(1)}px`);
                    el.style.setProperty("--sp-x1", `${(x + ox + dx).toFixed(1)}px`);
                    el.style.setProperty("--sp-y1", `${(y + oy + dy).toFixed(1)}px`);
                    el.style.setProperty("--sp-dur", `${dur}ms`);
                    el.style.setProperty("--sp-alpha", alpha.toFixed(2));

                    el.className = `maeva-sparkle ${isStar ? "maeva-sparkle--star" : "maeva-sparkle--dot"} ${onDark ? "" : "maeva-sparkle--on-light"}`;
                    void el.offsetWidth;
                    el.classList.add("is-active");
                }
            }
        };
    }

    // Interpolación angular por arco más corto (evita giros bruscos de 360°)
    function lerpAngle(current, target, factor) {
        const diff = ((target - current + 540) % 360) - 180;
        return current + diff * factor;
    }

    // =========================================================================
    // MONTAJE PRINCIPAL AL CARGAR DOM
    // =========================================================================
    function init() {
        const body = document.body;
        if (!body) return;

        // Capas contenedoras (pointer-events: none en todas)
        const ambientStage = document.createElement("div");
        ambientStage.className = "maeva-butterfly-stage";
        ambientStage.setAttribute("aria-hidden", "true");

        const perchLayer = document.createElement("div");
        perchLayer.className = "maeva-butterfly-perch-layer";
        perchLayer.setAttribute("aria-hidden", "true");

        const cursorLayer = document.createElement("div");
        cursorLayer.className = "maeva-cursor-layer";
        cursorLayer.setAttribute("aria-hidden", "true");

        body.appendChild(ambientStage);
        body.appendChild(perchLayer);
        body.appendChild(cursorLayer);

        const perchSparkles = createSparklePool(perchLayer, 14);

        // Pausar bucle cuando la pestaña está oculta
        let isTabVisible = !document.hidden;
        document.addEventListener("visibilitychange", () => {
            isTabVisible = !document.hidden;
        });

        // ---------------------------------------------------------------------
        // 1) CURSOR — SOLO ESTELA DE DESTELLOS CREMA Y DORADOS (SOLO ESCRITORIO)
        // ---------------------------------------------------------------------
        let desktopPointerActive = isFinePointer;
        let cursorSparkles = null;
        const pointerState = {
            x: window.innerWidth * 0.5,
            y: window.innerHeight * 0.5,
            inside: false,
            lastMoveTime: 0,
            lastSparkleX: 0,
            lastSparkleY: 0,
            lastSurfaceCheck: 0,
            onDark: false
        };

        if (desktopPointerActive) {
            cursorSparkles = createSparklePool(cursorLayer, 24);

            // En dispositivos híbridos o móviles, desactivar si aparece entrada táctil
            window.addEventListener("touchstart", () => {
                desktopPointerActive = false;
                pointerState.inside = false;
                pointerState.lastMoveTime = 0;
                cursorLayer.style.display = "none";
            }, { passive: true, once: true });

            window.addEventListener("mousemove", (e) => {
                if (!desktopPointerActive) return;

                const movedDist = pointerState.inside
                    ? Math.hypot(e.clientX - pointerState.x, e.clientY - pointerState.y)
                    : 999;

                pointerState.x = e.clientX;
                pointerState.y = e.clientY;

                const now = performance.now();
                if (!pointerState.inside) {
                    pointerState.inside = true;
                    pointerState.lastSparkleX = e.clientX;
                    pointerState.lastSparkleY = e.clientY;
                    pointerState.lastMoveTime = now;
                } else if (movedDist > 2.5) {
                    // Ignora micro-temblores imperceptibles del sensor
                    pointerState.lastMoveTime = now;
                }

                // Detectar superficie clara/oscura para ajustar tono de los destellos
                if (now - pointerState.lastSurfaceCheck > 90) {
                    pointerState.lastSurfaceCheck = now;
                    pointerState.onDark = isPointOverDarkSurface(e.clientX, e.clientY);
                }

                // Generar estela sutil de brillitos al desplazar el mouse
                const distSinceSparkle = Math.hypot(
                    e.clientX - pointerState.lastSparkleX,
                    e.clientY - pointerState.lastSparkleY
                );
                if (distSinceSparkle > 17 && cursorSparkles) {
                    pointerState.lastSparkleX = e.clientX;
                    pointerState.lastSparkleY = e.clientY;
                    cursorSparkles.spawn(e.clientX, e.clientY, pointerState.onDark, 1);
                }
            }, { passive: true });

            document.addEventListener("mouseleave", () => {
                pointerState.inside = false;
                pointerState.lastMoveTime = 0;
            });
        }

        // ---------------------------------------------------------------------
        // 2) DOS MARIPOSAS FLOTANTES CON PERSECUCIÓN INTELIGENTE + VUELO LIBRE
        // ---------------------------------------------------------------------
        const flyers = [];

        function createFlyer(config) {
            const node = createButterflyNode(`maeva-ambient-bf ${config.variantClass}`);
            ambientStage.appendChild(node);

            const startX = config.initX * window.innerWidth;
            const startY = config.initY * window.innerHeight;

            const flyer = {
                node,
                config,
                x: startX,
                y: startY,
                vx: 0,
                vy: 0,
                angle: config.restTilt,
                t: config.phase,
                chaseBlend: 0,
                isChasing: false,
                lastSurfaceCheck: 0,
                onDark: true
            };

            node.classList.add("is-on-dark");
            setTimeout(() => node.classList.add("is-ready"), config.appearDelay);
            flyers.push(flyer);
        }

        // Mariposa 1 (Protagonista): más ágil, orbita a la izquierda-arriba del cursor
        createFlyer({
            variantClass: "maeva-ambient-bf--primary",
            phase: 0.4,
            speed: 0.00024,
            initX: 0.84,
            initY: 0.24,
            appearDelay: 320,
            restTilt: -10,
            // Offset propio + leve danza orbital para no pegarse jamás a la flecha
            chaseOffsetX: -54,
            chaseOffsetY: -36,
            orbitRadius: 14,
            orbitFreq: 0.0021,
            chaseMaxSpeed: 6.4,
            roamMaxSpeed: 2.8,
            approachGain: 0.075,
            steerResponsiveness: 0.085,
            path(t, vw, vh) {
                const mobile = vw < 768;
                const marginX = mobile ? 26 : 56;
                const usableW = Math.max(vw - marginX * 2, 160);
                const usableH = Math.max(vh - 150, 220);

                const nx = 0.5 + 0.44 * Math.sin(t * 1.0) + 0.08 * Math.sin(t * 2.3 + 0.7);
                const ny = 0.48 + 0.34 * Math.sin(t * 0.72 + 1.1) + 0.1 * Math.cos(t * 1.85);
                return {
                    x: marginX + Math.min(Math.max(nx, 0.03), 0.97) * usableW,
                    y: 78 + Math.min(Math.max(ny, 0.04), 0.94) * usableH
                };
            }
        });

        // Mariposa 2 (Acompañante): vuelo más sereno, persigue por abajo-derecha sin encimarse
        if (!isMobileViewport()) {
            createFlyer({
                variantClass: "maeva-ambient-bf--secondary",
                phase: 3.6,
                speed: 0.00019,
                initX: 0.16,
                initY: 0.62,
                appearDelay: 1050,
                restTilt: 12,
                chaseOffsetX: 58,
                chaseOffsetY: 34,
                orbitRadius: 18,
                orbitFreq: 0.0017,
                chaseMaxSpeed: 4.5,
                roamMaxSpeed: 2.2,
                approachGain: 0.052,
                steerResponsiveness: 0.06,
                path(t, vw, vh) {
                    const marginX = 48;
                    const usableW = Math.max(vw - marginX * 2, 200);
                    const usableH = Math.max(vh - 160, 240);

                    const nx = 0.5 + 0.46 * Math.cos(t * 0.86 + 0.4) - 0.07 * Math.sin(t * 2.1);
                    const ny = 0.52 + 0.35 * Math.cos(t * 1.12 + 2.0) + 0.08 * Math.sin(t * 0.6);
                    return {
                        x: marginX + Math.min(Math.max(nx, 0.03), 0.97) * usableW,
                        y: 84 + Math.min(Math.max(ny, 0.05), 0.92) * usableH
                    };
                }
            });
        }

        // ---------------------------------------------------------------------
        // 3) EFECTO AL POSARSE EN BOTONES PRINCIPALES (INTACTO)
        // ---------------------------------------------------------------------
        const PERCH_SELECTOR = [
            "[data-butterfly-perch]",
            ".btn-shimmer",
            "#open-cart-btn",
            "#floating-cart-btn",
            "#category-filters button",
            "button[data-action='add-to-cart']",
            "#direct-wa-link",
            "#whatsapp-checkout-btn",
            "#reset-filters-btn",
            "#empty-explore-btn",
            "a[href*='chat.whatsapp.com']",
            "a[href='#info-util'].rounded-full",
            "a[href='#esencia'].rounded-full",
            "a[href='index.html'].rounded-full"
        ].join(",");

        let activePerchBtn = null;
        let activePerchNode = null;
        let perchSettleTimer = null;
        let perchTouchTimer = null;

        function positionPerchOnButton(node, btn) {
            const rect = btn.getBoundingClientRect();
            const rawX = rect.right - Math.min(18, rect.width * 0.12);
            const rawY = rect.top + 1;
            const x = Math.max(18, Math.min(window.innerWidth - 18, rawX));
            const y = Math.max(14, Math.min(window.innerHeight - 14, rawY));
            node.style.left = `${x.toFixed(1)}px`;
            node.style.top = `${y.toFixed(1)}px`;
            return { x, y };
        }

        function releasePerch() {
            if (!activePerchNode) return;
            const node = activePerchNode;
            const onDark = node.classList.contains("is-on-dark");
            const x = parseFloat(node.style.left) || 0;
            const y = parseFloat(node.style.top) || 0;

            clearTimeout(perchSettleTimer);
            clearTimeout(perchTouchTimer);
            activePerchBtn = null;
            activePerchNode = null;

            node.classList.remove("is-landing", "is-perched");
            node.classList.add("is-departing");
            perchSparkles.spawn(x, y, onDark, 2);

            setTimeout(() => {
                if (node.parentNode) node.parentNode.removeChild(node);
            }, 560);
        }

        function perchOnButton(btn, isTouch) {
            if (!btn || btn.disabled) return;
            if (activePerchBtn === btn && activePerchNode) return;

            if (activePerchNode) {
                releasePerch();
            }

            const isCompact = btn.matches("#category-filters button") || btn.offsetHeight < 38;
            const node = createButterflyNode(`maeva-perch-bf ${isCompact ? "maeva-perch-bf--compact" : ""}`);
            const useCream = shouldButtonUseCream(btn);
            if (useCream) node.classList.add("is-on-dark");

            const pos = positionPerchOnButton(node, btn);
            perchLayer.appendChild(node);

            activePerchBtn = btn;
            activePerchNode = node;

            requestAnimationFrame(() => {
                if (activePerchNode !== node) return;
                node.classList.add("is-landing");
                perchSparkles.spawn(pos.x, pos.y, useCream, 3);
            });

            perchSettleTimer = setTimeout(() => {
                if (activePerchNode === node) {
                    node.classList.remove("is-landing");
                    node.classList.add("is-perched");
                }
            }, 560);

            if (isTouch) {
                perchTouchTimer = setTimeout(() => {
                    if (activePerchBtn === btn) releasePerch();
                }, 900);
            }
        }

        document.addEventListener("pointerover", (e) => {
            if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
            const btn = e.target.closest && e.target.closest(PERCH_SELECTOR);
            if (!btn || btn === activePerchBtn) return;
            perchOnButton(btn, false);
        }, { passive: true });

        document.addEventListener("pointerout", (e) => {
            if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
            if (!activePerchBtn) return;
            const related = e.relatedTarget;
            if (related && activePerchBtn.contains(related)) return;
            const leavingBtn = e.target.closest && e.target.closest(PERCH_SELECTOR);
            if (leavingBtn === activePerchBtn) {
                releasePerch();
            }
        }, { passive: true });

        document.addEventListener("pointerdown", (e) => {
            if (e.pointerType !== "touch") return;
            const btn = e.target.closest && e.target.closest(PERCH_SELECTOR);
            if (!btn) return;
            perchOnButton(btn, true);
        }, { passive: true });

        window.addEventListener("scroll", () => {
            if (activePerchNode) {
                releasePerch();
            }
        }, { passive: true });

        // ---------------------------------------------------------------------
        // LOOP DE ANIMACIÓN ÚNICO (60FPS SUAVE, PAUSA EN PESTAÑA OCULTA)
        // ---------------------------------------------------------------------
        let lastFrameTime = performance.now();

        function animate(now) {
            const dt = Math.min(now - lastFrameTime, 48);
            lastFrameTime = now;

            if (isTabVisible) {
                // Liberar suavemente si el botón posado fue re-renderizado fuera del DOM
                if (activePerchBtn && !activePerchBtn.isConnected) {
                    releasePerch();
                }

                const vw = window.innerWidth;
                const vh = window.innerHeight;
                const frameScale = dt / 16.667;
                const shouldChase =
                    desktopPointerActive &&
                    pointerState.inside &&
                    pointerState.lastMoveTime > 0 &&
                    (now - pointerState.lastMoveTime) < MOUSE_IDLE_MS;

                for (let i = 0; i < flyers.length; i++) {
                    const f = flyers[i];
                    const cfg = f.config;

                    // Avanzar fase orgánica de vuelo libre
                    f.t += dt * cfg.speed;

                    // Transición fluida entre vuelo libre (0) y persecución al cursor (1)
                    const blendTarget = shouldChase ? 1 : 0;
                    const blendRate = shouldChase ? 0.085 : 0.032;
                    f.chaseBlend += (blendTarget - f.chaseBlend) * (1 - Math.pow(1 - blendRate, frameScale));

                    const chasingNow = f.chaseBlend > 0.25;
                    if (chasingNow !== f.isChasing) {
                        f.isChasing = chasingNow;
                        f.node.classList.toggle("is-chasing", chasingNow);
                    }

                    // 1) Punto objetivo de vuelo libre orgánico
                    const roamTarget = cfg.path(f.t, vw, vh);

                    // 2) Punto objetivo de persecución con offset propio y leve danza orbital
                    const orbitAngle = now * cfg.orbitFreq + cfg.phase;
                    const rawChaseX = pointerState.x + cfg.chaseOffsetX + Math.cos(orbitAngle) * cfg.orbitRadius;
                    const rawChaseY = pointerState.y + cfg.chaseOffsetY + Math.sin(orbitAngle * 1.15) * (cfg.orbitRadius * 0.78);
                    const chaseTargetX = Math.max(26, Math.min(vw - 26, rawChaseX));
                    const chaseTargetY = Math.max(26, Math.min(vh - 26, rawChaseY));

                    // Mezcla suave para que despeguen y retomen vuelo libre sin saltos
                    const targetX = roamTarget.x + (chaseTargetX - roamTarget.x) * f.chaseBlend;
                    const targetY = roamTarget.y + (chaseTargetY - roamTarget.y) * f.chaseBlend;

                    // Física ligera de dirección hacia el objetivo (inercia orgánica)
                    const dx = targetX - f.x;
                    const dy = targetY - f.y;
                    const dist = Math.hypot(dx, dy);

                    const maxSpeed = cfg.roamMaxSpeed + (cfg.chaseMaxSpeed - cfg.roamMaxSpeed) * f.chaseBlend;
                    const desiredSpeed = Math.min(dist * cfg.approachGain, maxSpeed);
                    const desVx = dist > 0.5 ? (dx / dist) * desiredSpeed : 0;
                    const desVy = dist > 0.5 ? (dy / dist) * desiredSpeed : 0;

                    const steerFactor = 1 - Math.pow(1 - cfg.steerResponsiveness, frameScale);
                    f.vx += (desVx - f.vx) * steerFactor;
                    f.vy += (desVy - f.vy) * steerFactor;

                    f.x += f.vx * frameScale;
                    f.y += f.vy * frameScale;

                    // Mantener dentro del viewport con margen suave
                    f.x = Math.max(18, Math.min(vw - 18, f.x));
                    f.y = Math.max(18, Math.min(vh - 18, f.y));

                    // Rotar suavemente siguiendo la dirección hacia donde vuela
                    const currentSpeed = Math.hypot(f.vx, f.vy);
                    let targetAngle = cfg.restTilt;
                    if (currentSpeed > 0.45) {
                        // Cabeza y antenas apuntan hacia arriba (-90°), por eso +90° alinea el frente al vector de vuelo
                        targetAngle = (Math.atan2(f.vy, f.vx) * 180) / Math.PI + 90;
                    }
                    const angFactor = 1 - Math.pow(0.86, frameScale);
                    f.angle = lerpAngle(f.angle, targetAngle, angFactor);

                    const halfW = f.node.offsetWidth * 0.5 || 20;
                    const halfH = f.node.offsetHeight * 0.5 || 15;

                    f.node.style.transform =
                        `translate3d(${(f.x - halfW).toFixed(1)}px, ${(f.y - halfH).toFixed(1)}px, 0) rotate(${f.angle.toFixed(1)}deg)`;

                    // Adaptar contraste (crema sobre fondos oscuros, bordó sobre claros) cada ~280ms
                    if (now - f.lastSurfaceCheck > 280) {
                        f.lastSurfaceCheck = now;
                        const dark = isPointOverDarkSurface(f.x, f.y);
                        if (dark !== f.onDark) {
                            f.onDark = dark;
                            f.node.classList.toggle("is-on-dark", dark);
                        }
                    }
                }
            }

            requestAnimationFrame(animate);
        }

        requestAnimationFrame(animate);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
