/* =====================================================================
   Hassan Kurdi — Portfolio v2 (app)
   Data   : window.PORTFOLIO_DATA from projects.data.js (built from projects.json)
   Layers : 1. content (works everywhere, no library)
            2. FX mode (desktop, fine pointer, capable device, motion allowed):
               Lenis smooth scroll + GSAP/ScrollTrigger + custom magnetic cursor + Three.js hero (hero3d.js)
   ===================================================================== */
(() => {
  'use strict';

  const CDN = {
    gsap: 'https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js',
    st: 'https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js',
    lenis: 'https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js',
    three: 'https://cdn.jsdelivr.net/npm/three@0.158.0/build/three.min.js'
  };

  const UI = {
    en: {
      skip: 'Skip to work', navWork: 'Work', navLoc: 'Game Localization', navPackages: 'Packages', navContact: 'Contact',
      eyebrow: 'Portfolio · 2026', ctaWork: 'View work', whatsapp: 'WhatsApp', scroll: 'Scroll',
      statProjects: 'Projects', statFields: 'Disciplines', statLangs: 'Every design in two languages',
      marquee: ['Product Ads', 'Social Media', 'YouTube Thumbnails', 'Brand Identity', 'Game Localization'],
      workTitle: 'Graphic Design', workLead: 'Static design only: product ads, social media posts, YouTube thumbnails and brand identities. Every piece ships in Arabic and English.',
      empty: 'No projects in this category yet.',
      locTitle: 'Game Localization', locLead: 'Bringing games to Arabic players with text that reads naturally and graphics that respect right-to-left layout.',
      loc: [
        ['UI & menus', 'Menus, buttons and HUD text translated and fitted to right-to-left layout, so nothing overflows or breaks.'],
        ['Dialogue & subtitles', 'Natural Arabic that keeps each character’s voice, with one consistent glossary across the whole game.'],
        ['Arabic graphics', 'Logos, titles and text inside images redrawn in Photoshop with proper Arabic typography.']
      ],
      locCta: 'Have a game you want in Arabic? Send me a few screens and the text, and I’ll tell you exactly what the job needs.',
      locBtn: 'Discuss your game', waLoc: 'Hi Hassan, I’d like to talk about localizing a game into Arabic.',
      pkgTitle: 'YouTube Thumbnail Packages', pkgLead: 'Clear prices, no surprises. Pick a package and message me directly.',
      pkgBest: 'Best value', pkgOrder: 'Order on WhatsApp', waPkg: (t, p) => `Hi Hassan, I’d like the ${t} package ($${p}).`,
      contactTitle: 'Let’s make something people stop scrolling for.',
      cEmail: 'Email', cPhone: 'WhatsApp / Phone', cInsta: 'Instagram', cTiktok: 'TikTok',
      footerNote: 'Designed & built by Hassan Kurdi', backTop: 'Back to top ↑',
      metaFormat: 'Format', metaYear: 'Year', version: 'Design language', slides: 'Slides', openFull: 'Open original',
      viewLabel: 'View', viewBA: 'Before & After', viewFinal: 'Final design',
      problem: 'The problem', idea: 'The idea', ba: 'Before / After', before: 'Before', after: 'After',
      view: 'View', open: 'Open project', copied: 'Email copied', copyFail: 'Email',
      first: 'Hassan', last: 'Kurdi'
    },
    ar: {
      skip: 'انتقل إلى الأعمال', navWork: 'الأعمال', navLoc: 'تعريب الألعاب', navPackages: 'الباقات', navContact: 'تواصل',
      eyebrow: 'معرض الأعمال · 2026', ctaWork: 'شاهد الأعمال', whatsapp: 'واتساب', scroll: 'مرّر',
      statProjects: 'مشروع', statFields: 'تخصصات', statLangs: 'كل تصميم بلغتين',
      marquee: ['إعلانات المنتجات', 'سوشيال ميديا', 'ثامنيلات يوتيوب', 'هويات بصرية', 'تعريب الألعاب'],
      workTitle: 'التصميم الجرافيكي', workLead: 'تصاميم ثابتة فقط: إعلانات منتجات، منشورات سوشيال ميديا، ثامنيلات يوتيوب، وهويات بصرية. كل عمل بنسختين عربية وإنجليزية.',
      empty: 'لا توجد مشاريع في هذا القسم بعد.',
      locTitle: 'تعريب الألعاب', locLead: 'أنقل الألعاب إلى اللاعب العربي بنصوص تُقرأ بشكل طبيعي، ورسوميات تحترم الاتجاه من اليمين إلى اليسار.',
      loc: [
        ['الواجهات والقوائم', 'ترجمة القوائم والأزرار ونصوص الـ HUD وضبطها على اتجاه RTL، حتى لا يخرج نص عن مكانه أو يتكسّر.'],
        ['الحوارات والترجمة النصية', 'عربية طبيعية تحافظ على صوت كل شخصية، مع قاموس مصطلحات موحّد للعبة كاملة.'],
        ['الرسوميات العربية', 'إعادة رسم الشعارات والعناوين والنصوص داخل الصور في Photoshop بتايبوغرافي عربي صحيح.']
      ],
      locCta: 'عندك لعبة تريدها بالعربية؟ أرسل لي بعض الشاشات والنصوص، وأخبرك بالضبط بما يحتاجه العمل.',
      locBtn: 'ناقش لعبتك', waLoc: 'مرحباً حسن، أريد التحدث عن تعريب لعبة إلى العربية.',
      pkgTitle: 'باقات ثامنيلات اليوتيوب', pkgLead: 'أسعار واضحة بلا مفاجآت. اختر الباقة وراسلني مباشرة.',
      pkgBest: 'الأوفر', pkgOrder: 'اطلب عبر واتساب', waPkg: (t, p) => `مرحباً حسن، أريد ${t} (${p}$).`,
      contactTitle: 'لنصنع تصميماً يوقف التمرير.',
      cEmail: 'البريد الإلكتروني', cPhone: 'واتساب / الهاتف', cInsta: 'إنستغرام', cTiktok: 'تيك توك',
      footerNote: 'تصميم وتطوير حسن كردي', backTop: 'للأعلى ↑',
      metaFormat: 'المقاس', metaYear: 'السنة', version: 'لغة التصميم', slides: 'الشرائح', openFull: 'فتح الملف الأصلي',
      viewLabel: 'العرض', viewBA: 'قبل وبعد', viewFinal: 'التصميم النهائي',
      problem: 'المشكلة', idea: 'الفكرة', ba: 'قبل / بعد', before: 'قبل', after: 'بعد',
      view: 'عرض', open: 'عرض المشروع', copied: 'تم نسخ الإيميل', copyFail: 'الإيميل',
      first: 'حسن', last: 'كردي'
    }
  };

  /* ---------- helpers ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pad = (n) => String(n).padStart(2, '0');
  const base = (p) => p.split('/').pop().replace(/\.(png|jpe?g|webp)$/i, '');
  const vq = (p, path) => (p && p.v ? `${path}?v=${encodeURIComponent(p.v)}` : path);
  const thumb = (p, path) => vq(p, `assets/images/thumbs/${base(path)}.webp`);
  const full = (p, path) => vq(p, `assets/images/webp/${base(path)}.webp`);
  const loadScript = (src) => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.async = true; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
  const html = document.documentElement;

  const D = window.PORTFOLIO_DATA;
  if (!D) return;
  const mq = (q) => window.matchMedia(q).matches;
  const reduced = mq('(prefers-reduced-motion: reduce)');
  const FX = !reduced && mq('(pointer: fine)') && mq('(min-width: 1024px)') &&
    (navigator.hardwareConcurrency || 8) >= 4 && (navigator.deviceMemory || 8) >= 4 &&
    !(navigator.connection && navigator.connection.saveData);
  if (reduced) html.classList.add('no-motion');
  if (!FX) html.classList.remove('fx');

  const state = { lang: html.lang === 'en' ? 'en' : 'ar', filter: 'all', list: [], m: { i: -1, ver: 'ar', view: 'ba', slide: -1 } };
  const t = (k) => UI[state.lang][k];
  const L = (o) => (o && (o[state.lang] ?? o.en ?? o.ar)) || '';
  const catOf = (id) => D.categories.find((c) => c.id === id) || {};
  const isLoc = (p) => catOf(p.category).section === 'localization';
  const sizeOf = (path) => (D.sizes && D.sizes[path]) || [1080, 1350];
  const imgOf = (p, lang) => p.image[lang] || p.image.en || p.image.ar;

  // display order: featured first (by rank), then newest first
  const ORDER = D.projects.map((p, i) => ({ p, i }))
    .sort((a, b) => (a.p.featured || 999) - (b.p.featured || 999) || b.i - a.i).map((x) => x.p);

  const C = D.site.contact;
  const LINKS = {
    email: `mailto:${C.email}`,
    wa: (msg) => `https://wa.me/${C.whatsapp}${msg ? `?text=${encodeURIComponent(msg)}` : ''}`,
    ig: `https://www.instagram.com/${C.instagram}/`,
    tt: `https://www.tiktok.com/@${C.tiktok}`
  };

  /* =================================================================
     RENDER
     ================================================================= */
  function splitWords(el) {
    const text = el.textContent.trim();
    el.innerHTML = text.split(/\s+/).map((w, i) => `<span class="w"><span style="--i:${i}">${esc(w)}</span></span>`).join(' ');
  }

  function applyLang(first) {
    html.lang = state.lang;
    html.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    $$('[data-i18n]').forEach((el) => {
      const v = t(el.dataset.i18n);
      if (typeof v === 'string') el.textContent = v;
      if (el.hasAttribute('data-split')) { splitWords(el); if (!first) el.classList.add('in'); }
    });
    $$('.lang__btn').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === state.lang)));

    const s = D.site;
    $('[data-site="first"]').textContent = t('first');
    $('[data-site="last"]').textContent = t('last');
    $$('[data-site="owner"]').forEach((el) => { el.textContent = L(s.owner); });
    $('[data-site="role"]').textContent = L(s.role);
    $('[data-site="bio"]').textContent = L(s.bio);
    document.title = `${L(s.owner)} — ${L(s.role)}`;

    $$('[data-wa-link]').forEach((a) => { a.href = LINKS.wa(a.dataset.waMsg ? t(a.dataset.waMsg) : ''); });
    const items = t('marquee');
    const row = items.map((x) => `<span>${esc(x)}</span>`).join('');
    $('[data-marquee]').innerHTML = row + row + row + row;

    $('[data-stat="projects"]').textContent = pad(D.projects.length);
    $('[data-stat="fields"]').textContent = pad(D.categories.filter((c) => c.id !== 'all').length);

    renderFilters(); renderGrids(); renderLoc(); renderPackages(); renderContact();
    if (!first) { observeReveals(); if (window.Hero3D) window.Hero3D.setSide(state.lang === 'ar' ? -1 : 1); }
    if (!$('[data-modal]').hidden) renderModal();
  }

  function renderFilters() {
    const design = D.projects.filter((p) => !isLoc(p));
    const counts = { all: design.length };
    design.forEach((p) => { counts[p.category] = (counts[p.category] || 0) + 1; });
    $('[data-filters]').innerHTML = D.categories.filter((c) => !c.section && (c.id === 'all' || counts[c.id]))
      .map((c) => `<button type="button" class="filter" role="tab" data-filter="${esc(c.id)}" aria-selected="${c.id === state.filter}" data-magnetic>${esc(L(c))}<b>${pad(counts[c.id] || 0)}</b></button>`).join('');
  }

  const colCount = () => (innerWidth >= 1100 ? 3 : 2);

  function cardHTML(p, idx) {
    const img = imgOf(p, state.lang);
    const [w, h] = sizeOf(img);
    const title = L(p.title);
    const b = p.before;
    return `<button type="button" class="card${b ? ' has-ba' : ''}" data-open="${esc(p.id)}" data-cursor="${esc(t('view'))}" aria-label="${esc(t('open'))}: ${esc(title)}" data-reveal style="--d:${(idx % 3) * 90}ms">
      <span class="card__frame">
        <img class="card__img" src="${esc(thumb(p, img))}" width="${w}" height="${h}" alt="${esc(title)}" loading="lazy" decoding="async" onload="this.classList.add('is-loaded')" onerror="this.onerror=null;this.src='${esc(vq(p, img))}'">
        ${b ? `<span class="card__ba"><img src="${esc(thumb(p, b.image))}" alt="" loading="lazy" decoding="async"></span><span class="card__ba-line"></span><span class="card__badge">${esc(t('ba'))}</span>` : ''}
        <span class="card__sheen"></span>
      </span>
      <span class="card__info"><span class="card__n">${pad(idx + 1)}</span><span><span class="card__title">${esc(title)}</span><span class="card__cat">${esc(L(catOf(p.category)))}</span></span></span>
    </button>`;
  }

  function fillGrid(el, list) {
    const cols = colCount();
    const buckets = Array.from({ length: cols }, () => []);
    list.forEach((p, i) => buckets[i % cols].push(cardHTML(p, i)));
    el.innerHTML = buckets.map((b) => `<div class="grid__col">${b.join('')}</div>`).join('');
  }

  function renderGrids() {
    state.list = ORDER.filter((p) => !isLoc(p) && (state.filter === 'all' || p.category === state.filter));
    fillGrid($('[data-grid="design"]'), state.list);
    $('[data-empty]').hidden = state.list.length > 0;
    const loc = ORDER.filter(isLoc);
    const lg = $('[data-grid="localization"]');
    lg.hidden = !loc.length;
    if (loc.length) fillGrid(lg, loc);
    bindCards();
    observeReveals();
  }

  function renderLoc() {
    $('[data-loc-list]').innerHTML = t('loc').map(([h, p], i) =>
      `<li class="loc__item" data-reveal style="--d:${i * 110}ms"><span class="num">${pad(i + 1)}</span><h3>${esc(h)}</h3><p>${esc(p)}</p></li>`).join('');
  }

  function renderPackages() {
    $('[data-packages]').innerHTML = D.site.packages.map((k, i) => {
      const title = L(k.title);
      return `<article class="pkg${k.featured ? ' pkg--featured' : ''}" data-reveal style="--d:${i * 90}ms">
        ${k.featured ? `<span class="pkg__tag">${esc(t('pkgBest'))}</span>` : ''}
        <h3 class="pkg__name">${esc(title)}</h3>
        <p class="pkg__price">$${k.price}${k.period ? `<small dir="auto">${esc(L(k.period))}</small>` : ''}</p>
        <p class="pkg__desc">${esc(L(k.desc))}</p>
        <a class="btn ${k.featured ? 'btn--light' : 'btn--ghost'}" href="${esc(LINKS.wa(UI[state.lang].waPkg(title, k.price)))}" target="_blank" rel="noopener" data-magnetic><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-wa"/></svg>${esc(t('pkgOrder'))}</a>
      </article>`;
    }).join('');
  }

  function renderContact() {
    const row = (href, icon, k, v, attrs = '') =>
      `<a class="clink" href="${esc(href)}" ${attrs} data-reveal><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#${icon}"/></svg><span><span class="clink__k">${esc(k)}</span><span class="clink__v">${esc(v)}</span></span><span class="clink__arrow" aria-hidden="true">→</span></a>`;
    $('[data-contact]').innerHTML =
      row(LINKS.email, 'i-mail', t('cEmail'), C.email, 'data-copy-email') +
      row(LINKS.wa(''), 'i-wa', t('cPhone'), C.phone, 'target="_blank" rel="noopener"') +
      row(LINKS.ig, 'i-ig', t('cInsta'), '@' + C.instagram, 'target="_blank" rel="noopener"') +
      row(LINKS.tt, 'i-tt', t('cTiktok'), '@' + C.tiktok, 'target="_blank" rel="noopener"');
  }

  function renderHeroFallback() {
    const picks = ORDER.filter((p) => p.featured).slice(0, 3);
    $('[data-hero-fallback]').innerHTML = picks.map((p, i) =>
      `<div class="fc"><img src="${esc(thumb(p, imgOf(p, state.lang)))}" alt="" ${i === 1 ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></div>`).join('');
  }

  /* =================================================================
     REVEALS (IntersectionObserver: works with or without GSAP)
     ================================================================= */
  let io;
  function observeReveals() {
    if (reduced) { $$('[data-reveal],[data-split]').forEach((el) => el.classList.add('in')); return; }
    if (!io) io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    $$('[data-reveal]:not(.in),[data-split]:not(.in)').forEach((el) => io.observe(el));
  }

  /* =================================================================
     CARDS: 3D tilt + hover Before/After + sheen
     ================================================================= */
  const canHover = mq('(hover: hover) and (pointer: fine)');
  function bindCards() {
    if (!canHover) return;
    $$('.card:not([data-bound])').forEach((card) => {
      card.dataset.bound = '1';
      const frame = $('.card__frame', card);
      let raf = 0, e0 = null;
      const update = () => {
        raf = 0;
        const r = frame.getBoundingClientRect();
        const x = (e0.clientX - r.left) / r.width, y = (e0.clientY - r.top) / r.height;
        if (!reduced) {
          frame.style.setProperty('--ry', `${(x - 0.5) * 10}deg`);
          frame.style.setProperty('--rx', `${(0.5 - y) * 8}deg`);
        }
        frame.style.setProperty('--mx', `${x * 100}%`);
        frame.style.setProperty('--my', `${y * 100}%`);
        if (card.classList.contains('has-ba')) frame.style.setProperty('--pos', `${Math.min(100, Math.max(0, x * 100))}%`);
      };
      card.addEventListener('pointerenter', () => card.classList.add('is-tilting', 'is-comparing'));
      card.addEventListener('pointermove', (e) => { e0 = e; if (!raf) raf = requestAnimationFrame(update); });
      card.addEventListener('pointerleave', () => {
        card.classList.remove('is-tilting', 'is-comparing');
        ['--rx', '--ry'].forEach((v) => frame.style.setProperty(v, '0deg'));
        frame.style.setProperty('--pos', '0%');
      });
    });
  }

  /* =================================================================
     CASE STUDY MODAL
     ================================================================= */
  const modal = $('[data-modal]');
  let lastFocus = null;

  function openModal(id) {
    const i = state.list.findIndex((p) => p.id === id);
    const listAll = i < 0 ? ORDER.filter(isLoc) : state.list;
    state.mList = listAll;
    state.m = { i: Math.max(0, listAll.findIndex((p) => p.id === id)), ver: state.lang, view: 'ba', slide: -1 };
    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.classList.add('is-locked');
    if (window.__lenis) window.__lenis.stop();
    renderModal();
    $('[data-close].icon-btn', modal).focus();
  }
  function closeModal() {
    modal.hidden = true;
    document.body.classList.remove('is-locked');
    if (window.__lenis) window.__lenis.start();
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }
  function stepModal(d) {
    const n = state.mList.length;
    state.m.i = (state.m.i + d + n) % n; state.m.slide = -1; state.m.view = 'ba';
    renderModal();
  }

  function renderModal() {
    const p = state.mList[state.m.i];
    if (!p) return;
    const m = state.m;
    $('[data-m-count]', modal).textContent = `${pad(m.i + 1)} / ${pad(state.mList.length)}`;
    $('[data-m-cat]', modal).textContent = L(catOf(p.category));
    $('[data-m-title]', modal).textContent = L(p.title);
    $('[data-m-desc]', modal).textContent = L(p.desc);
    $('[data-m-format]', modal).textContent = p.format || '—';
    $('[data-m-year]', modal).textContent = p.year || '—';
    $('[data-m-case]', modal).innerHTML = p.case
      ? `<div><h4>${esc(t('problem'))}</h4><p>${esc(L(p.case.problem))}</p></div><div><h4>${esc(t('idea'))}</h4><p>${esc(L(p.case.idea))}</p></div>` : '';
    $('[data-m-case]', modal).hidden = !p.case;

    const both = p.image.ar && p.image.en && p.image.ar !== p.image.en;
    $('[data-m-versions]', modal).hidden = !both;
    $$('[data-ver]', modal).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.ver === m.ver)));
    $('[data-m-view]', modal).hidden = !p.before;
    $$('[data-view]', modal).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === m.view)));

    const slides = p.slides && p.slides[m.ver];
    $('[data-m-slides]', modal).hidden = !slides;
    if (slides) {
      const items = [imgOf(p, m.ver), ...slides];
      $('[data-m-thumbs]', modal).innerHTML = items.map((s, k) =>
        `<button type="button" data-slide="${k - 1}" aria-pressed="${m.slide === k - 1}" aria-label="${k ? 'Slide ' + k : 'Full'}"><img src="${esc(thumb(p, s))}" alt=""></button>`).join('');
    }

    const main = slides && m.slide >= 0 ? slides[m.slide] : imgOf(p, m.ver);
    $('[data-m-open]', modal).href = vq(p, main);
    const media = $('[data-m-media]', modal);
    const [w, h] = sizeOf(main);
    const src = full(p, main);
    if (p.before && m.view === 'ba' && m.slide < 0) {
      const bsrc = full(p, p.before.image);
      media.innerHTML = `<div class="ba" style="--ar:${w} / ${h};--pos:50%">
          <img src="${esc(src)}" alt="${esc(L(p.title))}" width="${w}" height="${h}">
          <div class="ba__before"><img src="${esc(bsrc)}" alt="${esc(L(p.before.label))}"></div>
          <span class="ba__handle"></span>
          <span class="ba__lab ba__lab--b">${esc(L(p.before.label) || t('before'))}</span><span class="ba__lab ba__lab--a">${esc(t('after'))}</span>
          <input class="ba__range" type="range" min="0" max="100" value="50" dir="ltr" aria-label="${esc(t('viewBA'))}" data-cursor="⟷">
        </div>`;
      const ba = $('.ba', media), r = $('.ba__range', media);
      r.addEventListener('input', () => ba.style.setProperty('--pos', `${r.value}%`));
    } else {
      media.classList.add('is-loading');
      media.innerHTML = `<img src="${esc(src)}" alt="${esc(L(p.title))}" width="${w}" height="${h}">`;
      const im = $('img', media);
      const done = () => media.classList.remove('is-loading');
      if (im.complete) done(); else { im.onload = done; im.onerror = () => { im.onerror = null; im.src = vq(p, main); done(); }; }
    }
    // warm up neighbours
    [1, -1].forEach((d) => { const q = state.mList[(m.i + d + state.mList.length) % state.mList.length]; if (q) new Image().src = full(q, imgOf(q, m.ver)); });
  }

  /* =================================================================
     EMAIL: mailto + copy to clipboard + toast
     ================================================================= */
  function legacyCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;pointer-events:none';
    document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, text.length);
    let ok = false; try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    ta.remove(); if (!ok) throw new Error('copy failed');
  }
  function copyText(text) {
    try { legacyCopy(text); return Promise.resolve(); } catch (e) { /* modern API next */ }
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(text);
    return Promise.reject(new Error('no clipboard'));
  }
  let toastTimer;
  function toast(msg) {
    const el = $('[data-toast]'); el.textContent = msg; el.classList.add('is-on');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('is-on'), 2600);
  }

  /* =================================================================
     EVENTS
     ================================================================= */
  function scrollToHash(hash) {
    const el = hash === '#top' ? document.body : $(hash);
    if (!el) return false;
    if (window.__lenis) window.__lenis.scrollTo(hash === '#top' ? 0 : el, { offset: 0, duration: 1.4 });
    else el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    return true;
  }

  function bind() {
    document.addEventListener('click', (e) => {
      const lang = e.target.closest('.lang__btn');
      if (lang) { if (lang.dataset.lang !== state.lang) { state.lang = lang.dataset.lang; try { localStorage.setItem('hk-lang', state.lang); } catch (x) {} applyLang(false); renderHeroFallback(); } return; }
      const mail = e.target.closest('[data-copy-email]');
      if (mail) { copyText(C.email).then(() => toast(`${t('copied')} · ${C.email}`)).catch(() => toast(`${t('copyFail')}: ${C.email}`)); return; }
      const f = e.target.closest('[data-filter]');
      if (f) { state.filter = f.dataset.filter; renderFilters(); renderGrids(); if (window.ScrollTrigger) window.ScrollTrigger.refresh(); return; }
      const card = e.target.closest('[data-open]');
      if (card) { openModal(card.dataset.open); return; }
      if (e.target.closest('[data-close]')) return closeModal();
      if (e.target.closest('[data-m-prev]')) return stepModal(-1);
      if (e.target.closest('[data-m-next]')) return stepModal(1);
      const v = e.target.closest('[data-ver]'); if (v) { state.m.ver = v.dataset.ver; state.m.slide = -1; return renderModal(); }
      const vw = e.target.closest('[data-view]'); if (vw) { state.m.view = vw.dataset.view; return renderModal(); }
      const s = e.target.closest('[data-slide]'); if (s) { state.m.slide = Number(s.dataset.slide); return renderModal(); }
      const a = e.target.closest('a[href^="#"]');
      if (a && a.getAttribute('href').length > 1 && scrollToHash(a.getAttribute('href'))) e.preventDefault();
    });

    document.addEventListener('keydown', (e) => {
      if (modal.hidden) return;
      const rtl = html.dir === 'rtl';
      if (e.key === 'Escape') closeModal();
      else if (e.key === 'ArrowRight' && !e.target.matches('.ba__range')) stepModal(rtl ? -1 : 1);
      else if (e.key === 'ArrowLeft' && !e.target.matches('.ba__range')) stepModal(rtl ? 1 : -1);
      else if (e.key === 'Tab') {
        const f = $$('button, a[href], input', modal).filter((el) => el.offsetParent !== null);
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });

    let x0 = null;
    const media = $('[data-m-media]', modal);
    media.addEventListener('touchstart', (e) => { x0 = e.target.closest('.ba') ? null : e.touches[0].clientX; }, { passive: true });
    media.addEventListener('touchend', (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 50) stepModal((dx < 0) !== (html.dir === 'rtl') ? 1 : -1);
    });

    let cols = colCount();
    addEventListener('resize', () => { if (colCount() !== cols) { cols = colCount(); renderGrids(); } }, { passive: true });

    // topbar: solid after hero, hides on scroll down
    const bar = $('[data-topbar]'); let lastY = 0;
    addEventListener('scroll', () => {
      const y = scrollY;
      bar.classList.toggle('is-solid', y > 40);
      bar.classList.toggle('is-hidden', y > innerHeight * 0.9 && y > lastY + 2);
      if (y < lastY - 2) bar.classList.remove('is-hidden');
      lastY = y;
    }, { passive: true });
  }

  /* =================================================================
     FX MODE: Lenis + GSAP + cursor + Three.js hero
     ================================================================= */
  function initCursor() {
    const cur = $('.cursor'), dot = $('.cursor__dot', cur), ring = $('.cursor__ring', cur), label = $('[data-cursor-label]', cur);
    html.classList.add('has-cursor');
    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my, mag = null;
    addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      mx = e.clientX; my = e.clientY; cur.classList.remove('is-hidden');
      const tgt = e.target.closest('[data-cursor], a, button, [data-magnetic]');
      const view = tgt && tgt.dataset.cursor;
      cur.classList.toggle('is-view', !!view);
      cur.classList.toggle('is-link', !!tgt && !view);
      if (view) label.textContent = view;
      const m = e.target.closest('[data-magnetic]');
      if (mag && mag !== m) { mag.style.transform = ''; mag = null; }
      if (m) {
        mag = m;
        const r = m.getBoundingClientRect();
        const dx = (mx - (r.left + r.width / 2)) * 0.28, dy = (my - (r.top + r.height / 2)) * 0.35;
        m.style.transition = 'transform .35s cubic-bezier(.2,.75,.15,1)';
        m.style.transform = `translate(${dx}px, ${dy}px)`;
      }
    }, { passive: true });
    document.addEventListener('pointerleave', () => cur.classList.add('is-hidden'));
    addEventListener('pointerdown', () => cur.classList.add('is-down'));
    addEventListener('pointerup', () => cur.classList.remove('is-down'));
    (function loop() {
      rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      requestAnimationFrame(loop);
    })();
  }

  async function initFX() {
    html.classList.add('fx');
    initCursor();
    try {
      await loadScript(CDN.gsap);
      await Promise.all([loadScript(CDN.st), loadScript(CDN.lenis)]);
    } catch (e) { $('[data-hero]').classList.add('no-3d'); return; } // offline: content + CSS reveals still work

    const { gsap, ScrollTrigger, Lenis } = window;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true, wheelMultiplier: 1 });
    window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    // hero intro
    gsap.from('[data-hero-name] .line > span', { yPercent: 110, duration: 1.4, ease: 'expo.out', stagger: 0.12, delay: 0.1 });
    // hero content drifts up and fades as the camera moves in
    gsap.to('[data-hero-content]', { yPercent: -18, opacity: 0.15, ease: 'none', scrollTrigger: { trigger: '[data-hero]', start: 'top top', end: 'bottom top', scrub: true } });
    // section titles: slight parallax
    $$('.section__title').forEach((el) => gsap.fromTo(el, { y: 40 }, { y: -20, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } }));

    // Three.js hero (loaded when the browser is idle)
    const go = async () => {
      try {
        await loadScript(CDN.three);
        await loadScript('hero3d.js?v=10');
        const textures = location.protocol === 'file:' ? [] :
          ORDER.filter((p) => p.featured).slice(0, 7).map((p) => thumb(p, imgOf(p, state.lang)));
        window.Hero3D.init($('[data-hero-canvas]'), { textures, side: state.lang === 'ar' ? -1 : 1, hero: $('[data-hero]') });
        $('[data-hero]').classList.add('is-3d');
      } catch (e) { $('[data-hero]').classList.add('no-3d'); }
    };
    ('requestIdleCallback' in window) ? requestIdleCallback(go, { timeout: 1200 }) : setTimeout(go, 600);
  }

  /* =================================================================
     BOOT
     ================================================================= */
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  renderHeroFallback();
  applyLang(true);
  bind();
  requestAnimationFrame(() => { $$('.hero [data-reveal]').forEach((el, i) => { el.style.setProperty('--d', `${200 + i * 110}ms`); }); observeReveals(); });
  if (FX) initFX();
})();
