// Tabiiy qor: mayda yumshoq donachalar, har biri o'z sur'ati va tebranishi bilan, vaqti-vaqti bilan yengil shabada.
const Snow = (() => {
    const cv = document.getElementById('snow'), cx = cv.getContext('2d');
    const kam = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W, H, dona = [], raf = 0, last = 0, surish = 0, maqsad = 0, sprites = [];

    // Ikki xil donacha: yaqindagi biroz xira chetli, uzoqdagi aniq nuqta
    function sprite(yumshoq) {
        const c = document.createElement('canvas'), g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
        const col = document.documentElement.dataset.theme === 'light' ? '104,130,196' : '255,255,255';
        c.width = c.height = 64;
        r.addColorStop(0, `rgba(${col},1)`); r.addColorStop(yumshoq ? .3 : .62, `rgba(${col},${yumshoq ? .8 : .95})`); r.addColorStop(1, `rgba(${col},0)`);
        g.fillStyle = r; g.fillRect(0, 0, 64, 64); return c;
    }
    const paint = () => { sprites = [sprite(false), sprite(true)]; };

    function yangi(y) {
        const z = Math.random() ** 2.2; // ko'pi uzoqda va mayda, ozi yaqin va yirik
        return { x: Math.random() * W, y: y ?? Math.random() * H, z, r: 1.5 + z * 4.6 + Math.random() * .8, v: 18 + z * 40 + Math.random() * 8, f: Math.random() * 6.28, f2: Math.random() * 6.28, w: .25 + Math.random() * .45, amp: 6 + Math.random() * 14, o: .42 + z * .3 + Math.random() * .25 };
    }
    function resize() {
        const dpr = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
        cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const n = Math.round(Math.min(190, Math.max(60, W * H / 7500)));
        while (dona.length < n) dona.push(yangi()); dona.length = n;
    }
    function kadr(now) {
        const dt = Math.min(.05, (now - last) / 1000), T = now / 1000; last = now;
        surish += (maqsad - surish) * dt * .8;
        const shabada = Math.sin(T * .13) * 9 + Math.sin(T * .31 + 1.7) * 5 + surish * 12;
        cx.clearRect(0, 0, W, H);
        for (const p of dona) {
            p.f += dt * p.w; p.f2 += dt * p.w * 2.3;
            p.y += p.v * (1 + Math.sin(p.f2) * .12) * dt;
            p.x += (Math.cos(p.f) * p.amp * .8 + Math.cos(p.f2) * p.amp * .25 + shabada * (.35 + p.z)) * dt;
            if (p.y > H + 8) Object.assign(p, yangi(-8));
            if (p.x > W + 8) p.x = -8; else if (p.x < -8) p.x = W + 8;
            const r = p.r * (p.z > .45 ? 1.55 : 1);
            cx.globalAlpha = p.o; cx.drawImage(sprites[p.z > .45 ? 1 : 0], p.x - r, p.y - r, r * 2, r * 2);
        }
        raf = requestAnimationFrame(kadr);
    }
    function run() { cancelAnimationFrame(raf); if (!kam && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(kadr); } }
    addEventListener('resize', resize);
    addEventListener('pointermove', e => { if (e.pointerType === 'mouse') maqsad = (e.clientX / W - .5) * 2; }, { passive: true });
    document.addEventListener('visibilitychange', run);
    paint(); resize(); run();
    return { paint };
})();
