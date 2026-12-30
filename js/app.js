const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const S = window.SOZLAMA, kamHarakat = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Ma'lumotlar ---------- */
const SOCIALS = [
    ['Telegram', 'fab fa-telegram', `https://t.me/${S.telegram}`],
    ['Instagram', 'fab fa-instagram', `https://www.instagram.com/${S.instagram}/`],
    ['GitHub', 'fab fa-github', `https://github.com/${S.github}`],
    ['Soff.uz', 'fas fa-store', S.soff]
];
const ISH = window.ISHLAR;
for (const p of ISH) if (p.url[0] === '?') { p.kutish = p.url.slice(1); p.url = ''; }
const KAT = ['tizim', 'dokon', 'talim', 'ilova', 'bulut'];
const BOTLAR = [
    { k: 'ekitob', i: 'fas fa-book-open-reader', tech: ['Cloudflare Workers', 'Web App', 'JavaScript'], url: 'https://t.me/ekitob_darslik_bot' },
];
// Har bir storis bir nechta slayddan iborat. Birinchisi "Proektlarim": 48 ta saytning hammasi shu yerda.
const STORIES = [
    { n: 0, slides: [{ kirish: 1 }, ...KAT.flatMap(k => { const b = ISH.filter(p => p.kat === k), q = b.filter(p => !p.rasm); return [...b.filter(p => p.rasm).map(p => ({ p })), ...(q.length ? [{ k, q }] : [])]; }), { bot: 1 }] },
    { n: 'v', slides: [{ v: 1 }] },
    ...[1, 2, 4, 5, 6, 7].map(n => ({ n, slides: [{ n }] }))
];
// story: tashqi sayti yo'q loyiha shu storis oynasida ochiladi
const PROJECTS = [
    { k: 'veronika', i: 'fas fa-robot', tech: ['Python', 'Flutter', 'Gemini API'], story: 'v', wip: 1 },
    { k: 'sadaf', i: 'fas fa-wallet', tech: ['PHP', 'MySQL', 'JavaScript'], story: 5 },
    { k: 'weather', i: 'fas fa-cloud-sun', tech: ['HTML/CSS', 'JavaScript', 'API'], url: 'https://havobor.lovable.app/' },
    { k: 'road', i: 'fas fa-road', tech: ['Kotlin', 'Android', 'Room'], story: 7, wip: 1 },
    { k: 'design', i: 'fas fa-palette', tech: ['Figma', 'Photoshop', 'Illustrator'], url: S.soff },
    { k: 'web', i: 'fas fa-globe', tech: ['JavaScript', 'Python', 'PHP'], url: `https://github.com/${S.github}` }
];
const SKILLS = [
    ['Frontend', [['fab fa-html5', 'HTML5/CSS3', 98], ['fab fa-js', 'JavaScript', 95], ['fab fa-react', 'React', 90]]],
    ['Backend', [['fab fa-python', 'Python', 92], ['fab fa-node-js', 'Node.js', 88], ['fas fa-database', 'MongoDB', 85]]],
    ['AI/ML', [['fas fa-brain', 'TensorFlow', 85], ['fas fa-language', 'NLP', 82], ['fas fa-chart-line', 'Scikit-learn', 80]]]
];

/* ---------- Chizish ---------- */
const ext = 'target="_blank" rel="noopener"';
$$('[data-socials]').forEach(b => { b.innerHTML = SOCIALS.map(([n, i, u]) => `<a href="${u}" ${ext} aria-label="${n}" title="${n}"><i class="${i}"></i></a>`).join(''); });
$('#skillsGrid').innerHTML = SKILLS.map(([h, l]) => `<div class="skill"><h3>${h}</h3>${l.map(([i, n, p]) =>
    `<div class="skill-row"><i class="${i}"></i><span>${n}</span><em>${p}%</em><div class="bar"><b style="--p:${p}%"></b></div></div>`).join('')}</div>`).join('');

function render() {
    $('#storiesRow').innerHTML = STORIES.map(({ n }, i) => `<button class="story" data-story="${i}"><span class="ring">${n === 'v' ? '<b class="r48 rv"><i></i></b>' : n ? `<img src="images/story${n}_k.webp" alt="" width="70" height="70">` : `<b class="r48">${ISH.length}</b>`}</span><span>${t('s' + n)}</span></button>`).join('');
    $('#cards').innerHTML = PROJECTS.map(p => {
        const ich = `<span>${t(p.url ? 'view' : 'more')}</span><i class="fas ${p.url ? 'fa-arrow-up-right-from-square' : 'fa-circle-info'}"></i>`;
        return `<article class="card" data-tilt="8">${p.wip ? `<span class="badge">${t('wip')}</span>` : ''}<i class="card-ic ${p.i}"></i><h3>${t('p_' + p.k)}</h3><p>${t('d_' + p.k)}</p>
            <div class="tech">${p.tech.map(x => `<span>${x}</span>`).join('')}</div>
            ${p.url ? `<a class="more" href="${p.url}" ${ext}>${ich}</a>` : `<button class="more" data-project="${p.k}">${ich}</button>`}</article>`;
    }).join('');
    $('#botlar').innerHTML = BOTLAR.map(p => `<article class="bot"><span class="ci"><i class="${p.i}"></i></span><div><h4>${t('b_' + p.k)}</h4><p>${t('bd_' + p.k)}</p><div class="tech">${p.tech.map(x => `<span>${x}</span>`).join('')}</div></div>${p.url ? `<a class="btn primary" href="${p.url}" ${ext}><i class="fab fa-telegram"></i>${t('open_bot')}</a>` : ''}</article>`).join('');
    const tel = S.telefon && S.telefon.replace(/^(\+998)(\d{2})(\d{3})(\d{2})(\d{2})$/, '$1 $2 $3 $4 $5');
    $('#contactList').innerHTML = [
        tel && ['fas fa-phone', t('c_phone'), tel, `tel:${S.telefon}`],
        ['fab fa-telegram', 'Telegram', '@' + S.telegram, `https://t.me/${S.telegram}`],
        ['fas fa-bullhorn', t('c_channel'), '@' + S.kanal, `https://t.me/${S.kanal}`],
        ['fab fa-instagram', 'Instagram', '@' + S.instagram, `https://www.instagram.com/${S.instagram}/`],
        ['fas fa-envelope', 'Email', S.email, `mailto:${S.email}`]
    ].filter(Boolean).map(([i, h, v, u]) => `<a class="contact-item" href="${u}" ${u.startsWith('http') ? ext : ''}><span class="ci"><i class="${i}"></i></span><span><small>${h}</small><b>${v}</b></span></a>`).join('');
}
/* ---------- 48 ta sayt: bo'limlar, qidiruv ---------- */
let kat = '', hammasi = false;
const muqova = p => p.rasm ? `<img src="images/ish/${p.id}.webp" alt="" width="640" height="400" loading="lazy">` : `<i class="fas ${p.ic}"></i>`;
function chizIshlar() {
    const q = $('#qidir').value.trim().toLowerCase(), l = ISH.filter(p => (!kat || p.kat === kat) && (!q || [...p[lang], ...p.tech].join(' ').toLowerCase().includes(q)));
    $('#chips').innerHTML = ['', ...KAT].map(k => `<button type="button" data-kat="${k}" class="${k === kat ? 'on' : ''}" aria-pressed="${k === kat}">${t(k ? 'k_' + k : 'all')} <small>${k ? ISH.filter(p => p.kat === k).length : ISH.length}</small></button>`).join('');
    $('#ishlar').innerHTML = (hammasi || q ? l : l.slice(0, 9)).map((p, i) => `<article class="ish" style="--i:${i % 9}"><div class="ish-r ${p.rasm ? '' : 'k-' + p.kat}">${muqova(p)}</div>
        <div class="ish-m"><h4>${p[lang][0]}</h4><p>${p[lang][1]}</p><div class="tech">${p.tech.map(x => `<span>${x}</span>`).join('')}</div>${p.url ? `<a class="more" href="${p.url}" ${ext}><span>${t('view')}</span><i class="fas fa-arrow-up-right-from-square"></i></a>` : ''}</div></article>`).join('');
    $('#yoq').hidden = l.length > 0; $('#yana').hidden = !!q || l.length <= 9;
    $('#yana').textContent = hammasi ? t('show_less') : `${t('show_all')} (${l.length})`;
}
$('#chips').addEventListener('click', e => { const b = e.target.closest('[data-kat]'); if (!b) return; kat = b.dataset.kat; hammasi = false; chizIshlar(); $(`[data-kat="${kat}"]`).focus({ preventScroll: true }); });
$('#qidir').addEventListener('input', () => { kat = ''; chizIshlar(); });
$('#yana').addEventListener('click', () => { hammasi = !hammasi; chizIshlar(); if (!hammasi) $('#sites').scrollIntoView({ block: 'start' }); });

function setLang(l) { applyLang(l); if (!S.forma) $('[data-i18n="f_note"]').textContent = t('f_note2'); render(); chizIshlar(); navPill(true); }
$('#year').textContent = Math.max(2026, new Date().getFullYear());

/* ---------- Mavzu, til, qor ---------- */
// Yarim oy niqob ichidagi doira surilishi bilan quyoshga aylanadi, nurlar o'rtadan o'sib chiqadi (css: .oyq)
$$('[data-act="theme"]').forEach((b, n) => {
    const nur = Array.from({ length: 8 }, (_, i) => `<path d="M12 .9 13.35 4.6a7.6 7.6 0 0 0-2.7 0Z" transform="rotate(${i * 45} 12 12)"/>`).join('');
    b.innerHTML = `<svg class="oyq" viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><mask id="oy${n}" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24"><rect width="24" height="24" fill="#fff"/><circle class="soya" cx="16.6" cy="8.2" r="7.6"/></mask><g class="nur">${nur}</g><g mask="url(#oy${n})"><circle class="disk" cx="12" cy="12" r="9"/></g></svg>`;
});
const menu = $('#langMenu'), langBtn = $('#langToggle');
const menuOch = v => { menu.hidden = !v; langBtn.setAttribute('aria-expanded', v); };
document.addEventListener('click', e => {
    const act = e.target.closest('[data-act]')?.dataset.act;
    if (act === 'theme') { const n = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light'; document.documentElement.dataset.theme = n; saqla.set('theme', n); Snow.paint(); }
    const l = e.target.closest('[data-lang]'); if (l) setLang(l.dataset.lang);
    menuOch(!!e.target.closest('#langToggle') && menu.hidden);
    const st = e.target.closest('[data-story]'); if (st) Viewer.open(+st.dataset.story);
    const pr = e.target.closest('[data-project]'); if (pr && !Orbit.dragged()) Viewer.open(STORIES.findIndex(s => s.n === PROJECTS.find(p => p.k === pr.dataset.project).story));
});

/* ---------- Menyuda faol bo'lim ---------- */
// Faol bo'lim ortidagi 3D plashka bir tugmadan ikkinchisiga silliq suriladi
$$('[data-nav]').forEach(n => n.insertAdjacentHTML('afterbegin', '<b class="pill" aria-hidden="true"></b>'));
function navPill(tez) {
    $$('[data-nav]').forEach(n => {
        const a = $('a.on', n), p = $('.pill', n); if (!a || !a.offsetWidth) return;
        if (tez === true) p.style.transition = 'none';
        p.style.width = a.offsetWidth + 'px'; p.style.height = a.offsetHeight + 'px'; p.style.transform = `translate(${a.offsetLeft}px,${a.offsetTop}px)`; p.style.opacity = 1;
        if (tez === true) { p.offsetWidth; p.style.transition = ''; }
    });
}
const bolim = $$('section[id]').filter(s => $(`[data-nav] a[href="#${s.id}"]`));
let borish = 0; // menyudan bosilganda sahifa yetib borguncha plashka oraliq bo'limlarda to'xtamaydi
function faol() {
    if (performance.now() < borish) return;
    const y = innerHeight * .4;
    let id = bolim[0].id;
    for (const s of bolim) if (s.getBoundingClientRect().top <= y) id = s.id;
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) id = bolim.at(-1).id;
    belgila('#' + id);
}
function belgila(h) { if ($('[data-nav] a.on')?.hash === h) return; $$('[data-nav] a').forEach(a => a.classList.toggle('on', a.hash === h)); navPill(); }
addEventListener('scroll', faol, { passive: true }); addEventListener('resize', () => { faol(); navPill(true); }); faol();
addEventListener('scrollend', () => { borish = 0; faol(); });
$$('[data-nav] a').forEach(a => a.addEventListener('click', () => {
    borish = performance.now() + 1400; belgila(a.hash);
    if (!kamHarakat) $('i', a).animate([
        { transform: 'perspective(260px) translateZ(0) rotateY(0)' },
        { transform: 'perspective(260px) translateY(-9px) translateZ(46px) rotateY(190deg)', offset: .45 },
        { transform: 'perspective(260px) translateY(1px) translateZ(-6px) rotateY(368deg)', offset: .82 },
        { transform: 'perspective(260px) translateZ(0) rotateY(360deg)' }], { duration: 760, easing: 'cubic-bezier(.3,.7,.3,1)' });
}));
// Tugma bosilgan tomoniga 3D egiladi va prujinadek qaytadi
if (!kamHarakat) document.addEventListener('pointerdown', e => {
    const b = e.target.closest?.('.btn,.icon-btn,.more,[data-nav] a,.chips button,.langs button,.story'); if (!b || b.closest('.viewer,.slider')) return;
    const r = b.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    b.animate([{ transform: 'perspective(420px)' }, { transform: `perspective(420px) translateZ(-34px) rotateX(${-y * 34}deg) rotateY(${x * 30}deg)`, offset: .32 },
        { transform: `perspective(420px) translateZ(14px) rotateX(${y * 10}deg) rotateY(${-x * 9}deg)`, offset: .68 }, { transform: 'perspective(420px)' }], { duration: 520, easing: 'ease-out' });
}, { passive: true });
setLang();
document.fonts?.ready.then(() => navPill(true)); addEventListener('load', () => navPill(true));

/* ---------- Raqamlar va chiziqlar ---------- */
const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; io.unobserve(e.target); e.target.classList.add('seen');
    $$('[data-count]', e.target).forEach(b => {
        const n = +b.dataset.count, t0 = performance.now(); if (kamHarakat) return;
        (function f(now) { const k = Math.min(1, (now - t0) / 1100); b.textContent = Math.round(n * (1 - (1 - k) ** 3)); if (k < 1) requestAnimationFrame(f); })(t0);
    });
}), { threshold: .25 });
$$('.stats,.skill').forEach(e => io.observe(e));

/* ---------- Kartalarni 3D egish (faqat sichqoncha bor qurilmada) ---------- */
if (matchMedia('(hover:hover) and (pointer:fine)').matches && !kamHarakat) {
    let cur = null;
    document.addEventListener('pointermove', e => {
        const c = e.target.closest?.('[data-tilt]');
        if (cur && cur !== c) cur.style.transform = '';
        cur = c; if (!c) return;
        const r = c.getBoundingClientRect(), m = +c.dataset.tilt;
        const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        c.style.transform = `perspective(900px) rotateX(${(-y * m).toFixed(2)}deg) rotateY(${(x * m).toFixed(2)}deg)`;
    }, { passive: true });
}

/* ---------- 3D orbita: ikonkalar noutbuk atrofida, oldidan va orqasidan aylanadi ---------- */
const Orbit = (() => {
    const box = $('#orbit'), lap = $('#laptop'), items = $$('.planet', box), [bp, fp] = $$('.orbit-line path', box);
    let a = .6, v = .32, mx = 0, my = 0, tx = 0, ty = 0, drag = null, moved = 0, last = 0, hover = false, vis = true, raf = 0, end = 0;
    function draw(now) {
        const W = box.clientWidth, H = box.clientHeight, R = W * .4, k = .36 + my * .12, f = -.2 + mx * .1, c = Math.cos(f), s = Math.sin(f), n = items.length;
        const pt = th => { const x = R * Math.cos(th), y = R * k * Math.sin(th); return [W / 2 + x * c - y * s, H / 2 + x * s + y * c]; };
        items.forEach((el, i) => {
            const th = a + i * 2 * Math.PI / n, z = Math.sin(th), [x, y] = pt(th), m = .8 + .24 * z;
            el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%) scale(${m.toFixed(3)})`;
            el.style.zIndex = z > 0 ? 6 : 2; el.style.filter = `brightness(${(.78 + .22 * (z + 1) / 2).toFixed(2)})`;
        });
        const p = (x, y) => `M${x.map(q => q.toFixed(1))}A${R} ${R * k} ${f * 180 / Math.PI} 0 1 ${y.map(q => q.toFixed(1))}`;
        fp.setAttribute('d', p(pt(0), pt(Math.PI))); bp.setAttribute('d', p(pt(Math.PI), pt(2 * Math.PI)));
        const suz = kamHarakat ? 0 : Math.sin(now / 1100);
        lap.style.transform = `translateY(${(suz * 6).toFixed(1)}px) rotateX(${(-20 - my * 14).toFixed(2)}deg) rotateY(${(-26 + mx * 34 + (kamHarakat ? 0 : Math.sin(now / 2300) * 9)).toFixed(2)}deg)`;
    }
    function tick(now) {
        const dt = Math.min(.05, (now - last) / 1000); last = now;
        mx += (tx - mx) * dt * 4; my += (ty - my) * dt * 4;
        if (!drag) { const maq = hover || kamHarakat ? 0 : .32; v += (maq - v) * dt * 2.2; a += v * dt; }
        draw(now); raf = vis && !document.hidden ? requestAnimationFrame(tick) : 0;
    }
    const start = () => { if (!raf && vis && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(tick); } };
    box.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') hover = true; });
    box.addEventListener('pointerleave', () => { hover = false; tx = ty = 0; });
    box.addEventListener('pointerdown', e => { drag = { x: e.clientX, t: performance.now() }; moved = 0; });
    addEventListener('pointermove', e => {
        if (drag) { const d = e.clientX - drag.x, n = performance.now(); a -= d * .009; v = Math.max(-6, Math.min(6, -d * .009 / Math.max(.008, (n - drag.t) / 1000))); moved += Math.abs(d); drag = { x: e.clientX, t: n }; }
        if (hover) { const r = box.getBoundingClientRect(); tx = ((e.clientX - r.left) / r.width - .5) * 2; ty = ((e.clientY - r.top) / r.height - .5) * 2; }
    }, { passive: true });
    const qoy = () => { if (drag) end = performance.now(); drag = null; };
    addEventListener('pointerup', qoy); addEventListener('pointercancel', qoy);
    const dragged = () => moved > 8 && performance.now() - end < 400;
    box.addEventListener('click', e => { if (dragged()) { e.preventDefault(); } });
    box.addEventListener('dragstart', e => e.preventDefault());
    new IntersectionObserver(([e]) => { vis = e.isIntersecting; start(); }).observe(box);
    document.addEventListener('visibilitychange', start); addEventListener('resize', () => draw(performance.now()));
    draw(0); start();
    return { dragged };
})();

/* ---------- Storis oynasi ---------- */
const Viewer = (() => {
    const v = $('#viewer'), stage = $('.v-stage', v), img = $('.v-img', v), bars = $('.v-bars', v), card = $('.v-card', v), VAQT = 6000;
    let g = 0, i = 0, el = 0, last = 0, raf = 0, pause = false, ready = false, from = null, down = null;
    const S1 = () => STORIES[g].slides;
    const yorliq = p => p.tech.map(x => `<span>${x}</span>`).join('');
    function karta(s) {
        if (s.kirish) { const son = k => ISH.filter(p => p.kat === k).length, eng = Math.max(...KAT.map(son)); return `<canvas class="br-fon" aria-hidden="true"></canvas><div class="br"><div class="br-son" data-n="${ISH.length}">${ISH.length}</div><p class="br-t">${t('s0t')}</p><ul>${KAT.map((k, n) => `<li style="--w:${son(k) / eng};--d:${n * .12 + .3}s"><span>${t('k_' + k)}</span><i></i><b>${String(son(k)).padStart(2, '0')}</b></li>`).join('')}</ul></div>`; }
        if (s.v) return `<div class="vr"><div class="vr-yadro"><i></i><i></i><i></i><b></b></div><h3>Veronika</h3><p>${t('v_d')}</p><div class="vr-ovoz">${Array.from({ length: 27 }, (_, n) => `<i style="--h:${(.25 + Math.abs(Math.sin(n * 1.7) * Math.cos(n * .6)) * .75).toFixed(2)};--d:-${(n * .13).toFixed(2)}s"></i>`).join('')}</div><ul>${[['fa-microphone-lines', 'v_1'], ['fa-desktop', 'v_2'], ['fa-list-check', 'v_3']].map(([i, k]) => `<li><i class="fas ${i}"></i>${t(k)}</li>`).join('')}</ul></div>`;
        if (s.bot) return `<h3>${t('bots')}</h3><ul class="vc-list">${BOTLAR.map(p => `<li><i class="${p.i}"></i><span><b>${t('b_' + p.k)}</b><small>${t('bd_' + p.k)}</small></span></li>`).join('')}</ul><a class="btn primary" href="${BOTLAR[0].url}" ${ext}><i class="fab fa-telegram"></i>${t('open_bot')}</a>`;
        if (s.q) return `<h3>${t('k_' + s.k)}</h3><p>${t('s0l')}</p><ul class="vc-list">${s.q.map(p => `<li><i class="fas ${p.ic}"></i><span><b>${p[lang][0]}</b><small>${p[lang][1]}</small></span></li>`).join('')}</ul>`;
        const p = s.p; return `<div class="vc-oyna"><img src="images/ish/${p.id}.webp" alt="" draggable="false"></div><small class="vc-k">${t('k_' + p.kat)}</small><h3>${p[lang][0]}</h3><p>${p[lang][1]}</p><div class="tech">${yorliq(p)}</div>${p.url ? `<a class="btn primary" href="${p.url}" ${ext}><i class="fas fa-arrow-up-right-from-square"></i>${t('view')}</a>` : ''}`;
    }
    const fill = () => $$('b', bars).forEach((b, n) => { b.style.transform = `scaleX(${n < i ? 1 : n > i ? 0 : Math.min(1, el / VAQT)})`; });
    function show(n) {
        if (n >= S1().length) return g + 1 < STORIES.length ? guruh(g + 1, 0) : close();
        if (n < 0) return g ? guruh(g - 1, STORIES[g - 1].slides.length - 1) : show(0);
        i = n; el = 0; const s = S1()[i], no = STORIES[g].n;
        $('.v-head strong', v).textContent = t('s' + no); $('.v-cap', v).textContent = S1().length > 1 && !s.kirish ? `${i + 1} / ${S1().length}` : t(`s${no}c`);
        card.hidden = !!s.n; img.hidden = !s.n; Shahar.toxta(); card.classList.toggle('toliq', !!s.kirish || !!s.v);
        if (s.n) {
            ready = false; stage.classList.add('load');
            img.onload = img.onerror = () => { ready = true; stage.classList.remove('load'); };
            img.src = `images/story${no}.webp`; img.alt = t('s' + no);
        } else { ready = true; stage.classList.remove('load'); card.innerHTML = karta(s); if (s.kirish) Shahar.yoq($('.br-fon', card)); }
        const k = S1()[i + 1] ?? STORIES[g + 1]?.slides[0]; if (k?.n || k?.p) new Image().src = k.n ? `images/story${k.n}.webp` : `images/ish/${k.p.id}.webp`;
        $('.v-prev', v).disabled = !g && !i; fill();
    }
    function guruh(n, sl) { g = n; bars.innerHTML = S1().map(() => '<i><b></b></i>').join(''); bars.classList.toggle('kop', S1().length > 12); show(sl); }
    function tick(now) { const dt = now - last; last = now; if (!pause && ready && !document.hidden) { el += Math.min(dt, 100); fill(); if (el >= VAQT) show(i + 1); } if (!v.hidden) raf = requestAnimationFrame(tick); }
    function open(n) { from = document.activeElement; v.hidden = false; document.body.classList.add('lock'); pause = false; guruh(n, 0); last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); $('.v-close', v).focus({ preventScroll: true }); }
    function close() { v.hidden = true; Shahar.toxta(); cancelAnimationFrame(raf); document.body.classList.remove('lock'); stage.style.transform = ''; if (from?.isConnected) from.focus({ preventScroll: true }); }
    $('.v-close', v).onclick = close; $('.v-prev', v).onclick = () => show(i - 1); $('.v-next', v).onclick = () => show(i + 1);
    v.addEventListener('click', e => { if (e.target === v) close(); });
    // Bosib turish: pauza. Qisqa bosish: chap tomon oldingi, o'ng tomon keyingi. Pastga surish: yopish.
    stage.addEventListener('pointerdown', e => { if (e.target.closest('button,a')) return; down = { x: e.clientX, y: e.clientY, t: performance.now() }; pause = true; });
    addEventListener('pointermove', e => { if (down) { const d = e.clientY - down.y; stage.style.transform = d > 10 ? `translateY(${d}px)` : ''; } }, { passive: true });
    addEventListener('pointerup', e => {
        if (!down) return; const dx = e.clientX - down.x, dy = e.clientY - down.y, ms = performance.now() - down.t, x = down.x; down = null; pause = false; stage.style.transform = '';
        if (dy > 110 && dy > Math.abs(dx)) return close();
        if (Math.abs(dx) > 50) return show(i + (dx < 0 ? 1 : -1));
        if (ms < 300 && Math.abs(dy) < 12) { const r = stage.getBoundingClientRect(); show(i + (x - r.left < r.width * .33 ? -1 : 1)); }
    });
    addEventListener('pointercancel', () => { down = null; pause = false; stage.style.transform = ''; });
    addEventListener('keydown', e => {
        if (v.hidden) return;
        if (e.key === 'Escape') close(); else if (e.key === 'ArrowRight') show(i + 1); else if (e.key === 'ArrowLeft') show(i - 1);
        else if (e.key === 'Tab') { const f = $$('button:not(:disabled),a', v).filter(b => b.offsetParent), n = f.indexOf(document.activeElement); e.preventDefault(); f[(n + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus(); }
    });
    return { open };
})();

/* ---------- Slayder ---------- */
(() => {
    const box = $('#slider'), tr = $('.track', box), n = tr.children.length, dots = $('.dots', box); let i = 0, tm, x0 = null;
    dots.innerHTML = Array.from({ length: n }, (_, k) => `<button aria-label="${k + 1}"></button>`).join('');
    const go = k => { i = (k + n) % n; tr.style.transform = `translateX(-${i * 100}%)`; [...dots.children].forEach((d, q) => d.classList.toggle('on', q === i)); [...tr.children].forEach((s, q) => { s.inert = q !== i; }); };
    const stop = () => clearInterval(tm), play = () => { stop(); if (!kamHarakat) tm = setInterval(() => go(i + 1), 5000); };
    $('.prev', box).onclick = () => { go(i - 1); play(); }; $('.next', box).onclick = () => { go(i + 1); play(); };
    [...dots.children].forEach((d, k) => { d.onclick = () => { go(k); play(); }; });
    box.addEventListener('mouseenter', stop); box.addEventListener('mouseleave', play);
    box.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    box.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 40) { go(i + (d < 0 ? 1 : -1)); play(); } });
    go(0); play();
})();

/* ---------- Aloqa formasi ----------
   S.forma (Google Apps Script manzili, vositalar/forma.gs) bo'lsa xabar to'g'ridan-to'g'ri pochtaga boradi,
   bo'lmasa tayyor xat bilan pochta ilovasi ochiladi. Yuborilmagan xabar hech qachon "yuborildi" demaydi. */
$('#contactForm').addEventListener('submit', async e => {
    e.preventDefault();
    const f = e.target, d = new FormData(f), [ism, aloqa, xabar] = ['ism', 'aloqa', 'xabar'].map(k => d.get(k).trim()), holat = $('#holat'), btn = $('[value="mail"]', f);
    const matn = `${t('f_text')} ${ism}.\n${aloqa}\n\n${xabar}`, xat = () => { location.href = `mailto:${S.email}?subject=${encodeURIComponent('Portfolio: ' + ism)}&body=${encodeURIComponent(matn)}`; };
    if (e.submitter?.value === 'tg') return void open(`https://t.me/${S.telegram}?text=${encodeURIComponent(matn)}`, '_blank', 'noopener');
    if (d.get('_honey') || btn.disabled) return;
    const ayt = (k, c) => { holat.hidden = false; holat.className = 'holat ' + c; holat.textContent = t(k); };
    if (!S.forma) { ayt('f_app', ''); return xat(); }
    btn.disabled = true; ayt('f_wait', '');
    try {
        const j = await (await fetch(S.forma, { method: 'POST', body: JSON.stringify({ ism, aloqa, xabar }), signal: AbortSignal.timeout?.(20000) })).json();
        if (!j.ok) throw new Error('rad etildi');
        f.reset(); ayt('f_ok', 'ok');
    } catch (x) { console.warn('Forma:', x.message); ayt('f_err', 'xato'); }
    btn.disabled = false;
});

// Bazali saytlar o'rnatilgach (ishlar/umumiy/ornat.php) havolasi o'zi ochiladi
if (location.protocol !== 'file:') fetch('ishlar/umumiy/holat.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : []).then(l => { let n = 0; for (const p of ISH) if (p.kutish && l.includes(p.kutish.split('/')[1])) { p.url = p.kutish; n++; } if (n) chizIshlar(); }).catch(() => {});
