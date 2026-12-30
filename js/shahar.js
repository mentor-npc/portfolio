// Storis foni: tumanli neon shahar (kehribar osmon, minoralar, yomg'ir, uchar mashinalar). Rasm yuklanmaydi, hammasi chiziladi.
const Shahar = (() => {
    const kam = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    const tas = s => () => (s = (s * 16807) % 2147483647) / 2147483647; // har safar bir xil shahar chiqishi uchun

    function qatlam(W, H, dpr, { urug, asos, min, max, eni, rang, oyna, ehtimol, belgi }) {
        const c = document.createElement('canvas'), g = c.getContext('2d'), r = tas(urug); c.width = W * dpr; c.height = H * dpr; g.scale(dpr, dpr);
        for (let x = -20; x < W + 20;) {
            const w = eni * (.55 + r() * .9), h = H * (min + (max - min) * r() ** 1.5), y = asos * H - h, gr = g.createLinearGradient(0, y, 0, asos * H);
            gr.addColorStop(0, rang[0]); gr.addColorStop(1, rang[1]); g.fillStyle = gr;
            g.beginPath(); g.moveTo(x, H); g.lineTo(x, y + h * .12); g.lineTo(x + w * .16, y + h * .05); g.lineTo(x + w * .2, y); g.lineTo(x + w * .74, y); g.lineTo(x + w * .82, y + h * .09); g.lineTo(x + w, y + h * .2); g.lineTo(x + w, H); g.fill();
            if (r() < .5) { g.fillRect(x + w * .45, y - h * .16, 1.4, h * .16); if (belgi) { g.fillStyle = 'rgba(255,70,60,.95)'; g.fillRect(x + w * .45 - .8, y - h * .16, 3, 3); } }
            for (let yy = y + h * .16; yy < asos * H - 4; yy += 6) for (let xx = x + 4; xx < x + w - 5; xx += 5) if (r() < ehtimol) { g.fillStyle = r() < .16 ? 'rgba(110,235,230,.75)' : `rgba(255,${150 + r() * 70 | 0},${60 + r() * 60 | 0},${oyna * (.4 + r() * .6)})`; g.fillRect(xx, yy, 2.4, 1.7); }
            x += w * (.82 + r() * .3);
        }
        return c;
    }
    function neon(g, x, y, matn, rang, k) { // tik neon yozuv
        g.save(); g.globalAlpha = k; g.font = '700 13px Inter, sans-serif'; g.textAlign = 'center'; g.fillStyle = 'rgba(8,10,14,.75)'; g.fillRect(x - 12, y - 14, 24, matn.length * 16 + 8);
        g.strokeStyle = rang; g.lineWidth = 1.2; g.shadowColor = rang; g.shadowBlur = 14; g.strokeRect(x - 12, y - 14, 24, matn.length * 16 + 8); g.fillStyle = '#fff';
        [...matn].forEach((h, i) => { g.fillText(h, x, y + 2 + i * 16); }); g.restore();
    }
    function yoq(cv) {
        toxta();
        const dpr = Math.min(devicePixelRatio || 1, 2), W = cv.clientWidth, H = cv.clientHeight, g = cv.getContext('2d'); if (!W || !H) return;
        cv.width = W * dpr; cv.height = H * dpr;
        const uz = qatlam(W, H, dpr, { urug: 7, asos: .74, min: .1, max: .4, eni: 34, rang: ['#8a4a24', '#c8743a'], oyna: .35, ehtimol: .05 });
        const or = qatlam(W, H, dpr, { urug: 41, asos: .8, min: .12, max: .5, eni: 54, rang: ['#38251f', '#7a4527'], oyna: .7, ehtimol: .12, belgi: 1 });
        const ol = qatlam(W, H, dpr, { urug: 99, asos: 1, min: .16, max: .5, eni: 82, rang: ['#0a0f13', '#0b0d10'], oyna: .95, ehtimol: .1, belgi: 1 });
        const r = tas(5), yom = Array.from({ length: Math.min(170, W * H / 2400 | 0) }, () => ({ x: r() * W * 1.2, y: r() * H, z: .35 + r() * .65 }));
        const mash = Array.from({ length: 6 }, (_, i) => ({ x: r() * W, y: H * (.16 + r() * .36), v: (i % 2 ? -1 : 1) * (16 + r() * 34), s: .6 + r() * .8 }));
        const tum = Array.from({ length: 5 }, () => ({ x: r() * W, y: H * (.5 + r() * .4), r: W * (.4 + r() * .5), v: 4 + r() * 8 }));
        let last = performance.now();
        function kadr(now) {
            if (!cv.isConnected) return;
            const dt = Math.min(.05, (now - last) / 1000), T = now / 1000; last = now; g.setTransform(dpr, 0, 0, dpr, 0, 0);
            const s = g.createLinearGradient(0, 0, 0, H); s.addColorStop(0, '#0d1a1d'); s.addColorStop(.28, '#4a2c1c'); s.addColorStop(.56, '#cf6a24'); s.addColorStop(.72, '#f0a04b'); s.addColorStop(1, '#2a1710'); g.fillStyle = s; g.fillRect(0, 0, W, H);
            const q = g.createRadialGradient(W * .66, H * .5, 0, W * .66, H * .5, W * .6); q.addColorStop(0, 'rgba(255,226,170,.75)'); q.addColorStop(.18, 'rgba(255,186,100,.4)'); q.addColorStop(1, 'rgba(255,140,50,0)'); g.fillStyle = q; g.fillRect(0, 0, W, H);
            g.drawImage(uz, 0, 0, W, H);
            // Projektor nurlari
            g.save(); g.globalCompositeOperation = 'screen';
            for (const [x, f, d] of [[.2, .23, 0], [.78, .17, 2]]) { const a = Math.sin(T * f + d) * .42, bx = W * x, by = H * .74, L = H * .8; const n = g.createLinearGradient(bx, by, bx + Math.sin(a) * L, by - L); n.addColorStop(0, 'rgba(255,220,170,.34)'); n.addColorStop(1, 'rgba(255,220,170,0)'); g.fillStyle = n; g.beginPath(); g.moveTo(bx, by); g.lineTo(bx + Math.sin(a - .05) * L, by - Math.cos(a - .05) * L); g.lineTo(bx + Math.sin(a + .05) * L, by - Math.cos(a + .05) * L); g.fill(); }
            g.restore();
            g.drawImage(or, 0, 0, W, H);
            for (const m of mash) { // uchar mashinalar: old chiroq oq, orqasi qizil iz
                m.x += m.v * dt; if (m.x > W + 60) m.x = -60; if (m.x < -60) m.x = W + 60;
                const y = m.y + Math.sin(T * .7 + m.x * .01) * 3, d = Math.sign(m.v), n = g.createLinearGradient(m.x, y, m.x - d * 34 * m.s, y); n.addColorStop(0, 'rgba(255,80,50,.85)'); n.addColorStop(1, 'rgba(255,80,50,0)'); g.fillStyle = n; g.fillRect(Math.min(m.x, m.x - d * 34 * m.s), y - .8, 34 * m.s, 1.8);
                g.fillStyle = '#10171b'; g.fillRect(m.x - 5 * m.s, y - 2 * m.s, 10 * m.s, 4 * m.s); g.save(); g.shadowColor = '#cfffff'; g.shadowBlur = 12; g.fillStyle = '#eaffff'; g.fillRect(m.x + d * 5 * m.s, y - 1, 3, 2.4); g.restore();
            }
            for (const t of tum) { t.x += t.v * dt; if (t.x - t.r > W) t.x = -t.r; const n = g.createRadialGradient(t.x, t.y, 0, t.x, t.y, t.r); n.addColorStop(0, 'rgba(240,150,80,.2)'); n.addColorStop(1, 'rgba(240,150,80,0)'); g.fillStyle = n; g.save(); g.translate(0, t.y * .62); g.scale(1, .38); g.fillRect(t.x - t.r, t.y - t.r, t.r * 2, t.r * 2); g.restore(); }
            g.drawImage(ol, 0, 0, W, H);
            const mil = kam ? 1 : (Math.sin(T * 31) > .93 || Math.sin(T * 1.3) > .985 ? .35 : 1);
            neon(g, W * .1, H * .3, 'KOD', '#ff3d81', mil); neon(g, W * .91, H * .24, 'WEB', '#35e6e0', 1);
            const p = g.createLinearGradient(0, H * .3, 0, H); p.addColorStop(0, 'rgba(6,9,12,0)'); p.addColorStop(.55, 'rgba(6,9,12,.66)'); p.addColorStop(1, 'rgba(5,8,11,.94)'); g.fillStyle = p; g.fillRect(0, 0, W, H);
            g.strokeStyle = 'rgba(210,235,240,.32)'; g.lineWidth = .9;
            for (const y of yom) { y.y += (520 + 420 * y.z) * dt; y.x -= 95 * y.z * dt; if (y.y > H) { y.y = -20; y.x = Math.random() * W * 1.2; } g.globalAlpha = .25 + y.z * .6; g.beginPath(); g.moveTo(y.x, y.y); g.lineTo(y.x - 2.4 * y.z, y.y + 15 * y.z); g.stroke(); }
            g.globalAlpha = 1; if (!kam) raf = requestAnimationFrame(kadr);
        }
        kadr(last);
    }
    function toxta() { cancelAnimationFrame(raf); raf = 0; }
    return { yoq, toxta };
})();
