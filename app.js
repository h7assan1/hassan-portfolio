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
      eyebrow: 'Design & Game Localization', ctaWork: 'View work', whatsapp: 'Send your product photo', waAd: 'AD\nHi Hassan, here is my product photo:', scroll: 'Scroll',
      statProjects: 'Projects', statFields: 'Disciplines', statLangs: 'Two design languages',
      marquee: ['Product Ads', 'Social Media', 'YouTube Thumbnails', 'Brand Identity', 'Profiles & Reports', 'UI/UX', 'Game Localization'],
      workTitle: 'Graphic Design', workLead: 'Static design only: product ads, social media posts, YouTube thumbnails, brand identities, company profiles, reports and app UI. Most pieces come in Arabic and English.',
      empty: 'No projects in this category yet.',
      locTitle: 'Game Localization', locLead: 'Full Arabic localization of PC games: text extraction, Arabic fonts, right-to-left layout and an installer, built as a repeatable pipeline.',
      locCase2Tag: 'Second case study', bmS1: 'Interface and story lines', bmS2: 'Dialogue lines', bmS3: 'Game files patched',
      locBF: ['Unreal Engine 3: LZO-compressed .upk and .u packages', 'Interface text in .int files (UTF-16LE); dialogue subtitles inside *_LOC_INT.upk sound packages', 'Scaleform (GFx) menu fonts, engine bitmap subtitle fonts and a .NET launcher'],
      locBT: ['Arabic glyphs added to the Scaleform, HUD and bitmap subtitle fonts while keeping the originals', 'Letter shaping and right-to-left order with protected variables, wrapped to the real text boxes', 'Traced missing subtitles to a second copy of the font that the game actually loads', 'Arabic launcher as an added language file', 'A patch that ships only the differences (under 1 MB), with verified backups and full uninstall'],
      bmCompat: 'Needs your own copy of the game (tested on Steam). Extract the pack, close the game, then run:', bmInstall: 'One menu: install Arabic, restore the original files, or check status.',
      locCase3Tag: 'Third case study', ptS1: 'Unique texts', ptS2: 'Dialogue and sound captions', ptS3: 'Files in the pack',
      locPF: ['Source engine: .vpk archives and UTF-16LE text tables', 'Dialogue, sound captions and developer commentary in a compiled .dat caption file', 'Menu and HUD fonts defined in .res scheme files'],
      locPT: ['Letter shaping and right-to-left order for an engine that supports neither', 'Key hints checked in game so every key matches its action', 'Caption lines right-aligned with the exact glyph widths the game uses, from 720p to 4K', 'Inherited Half-Life 2 sound captions translated too', 'GLaDOS addresses the player as a woman, as in the story; the ending song stays in English', 'A patch that ships only the differences, with verified backup and full uninstall'],
      ptCompat: 'Needs your own copy of the game (tested on Steam). Extract the pack, close the game, then run:',
      locCaseTag: 'Main case study', locS1: 'Lines translated', locS2: 'Unique texts', locS3: 'Fonts rebuilt', locS4: 'Validation errors',
      locH1: 'Engine & files', locH2: 'Technical work',
      locF: ['Chrome Engine 5: encrypted .pak archives and RP5L resource packs', 'cotexts.bin and covoices.bin text tables (UTF-16LE)', 'All 5,193 translatable strings translated (100%)'],
      locT: ['Arabic bitmap font atlases (DDS: DXT5 and DXT1) with .fm metrics, matching each font’s channel layout', 'RTL and BiDi processing: letter joining, mirrored brackets, protected variables and control tags', 'Line wrapping measured against the real text boxes, with correct top-to-bottom line order', 'Python scripts for extraction, merging, building and validating the mod', 'Install and uninstall scripts with verified backups, plus restore_original.bat and CASE_STUDY.md'],
      locGalleryTitle: 'In-game screenshots', dlTitle: 'Download, install and uninstall', dlCompat: 'Works with the official game copies (Steam and others). Extract the pack, then choose one of two files:', dlInstall: 'Automatic install: backs up the original files, then applies the Arabic pack.', dlUninstall: 'Direct uninstall: restores the game to its original state with one click.', dlBtn: 'Download the Arabic pack',
      supTitle: 'Optional support', supNote: 'The patch is free. If you want to support more Arabic localizations, you can send USDT.', supNet: 'Currency and network', supAddr: 'Address', supCopy: 'Copy address', supWarn: 'Send only through the TRC20 (Tron) network. Other networks may lose your funds.', supCopied: 'Address copied',
      locNote: 'Images, painted interfaces and store screenshots can also be localized when needed, thanks to my Photoshop experience.',
      locCta: 'Have a game you want in Arabic? Send me a few screens and the text, and I’ll tell you exactly what the job needs.',
      locEnter: 'Open the games menu', locBtn: 'Discuss your game', waLoc: 'Hi Hassan, I’d like to talk about localizing a game into Arabic.',
      pkgTitle: 'Design Packages', pkgLead: 'Pick a package, or send your product photo with the word “AD”. We agree on price and date before work starts.',
      howTitle: 'How we work', how1: 'We learn what you need and who it is for.', how2: 'We agree in writing on scope, price and deadline.', how3: 'A deposit before work starts.', how4: 'Design, with two revisions.', how5: 'Files delivered once the balance is paid.',
      pkgBest: 'Best value', pkgOrder: 'Order on WhatsApp', waPkg: (t, p) => `Hi Hassan, I’d like the ${t} package ($${p}).`,
      contactTitle: 'It starts with your product photo.',
      cEmail: 'Email', cPhone: 'WhatsApp / Phone', cInsta: 'Instagram', cTiktok: 'TikTok', cContra: 'Contra', hireContra: 'Hire me on Contra', hireMostaql: 'Hire me on Mostaql', hireLinkedin: 'Hire me on LinkedIn', hireLibyan: 'Hire me on LibyanJobs',
      footerNote: 'Designed & built by Hassan Kurdi', backTop: 'Back to top ↑',
      metaFormat: 'Format', metaYear: 'Year', version: 'Design language', slides: 'Slides', openFull: 'Open original',
      viewLabel: 'View', viewBA: 'Before & After', viewFinal: 'Final design',
      problem: 'The problem', idea: 'The idea', ba: 'Before / After', before: 'Before', after: 'After',
      view: 'View', open: 'Open project', copied: 'Email copied', copyFail: 'Email',
      first: 'Hassan', last: 'Kurdi'
    },
    ar: {
      skip: 'انتقل إلى الأعمال', navWork: 'الأعمال', navLoc: 'تعريب الألعاب', navPackages: 'الباقات', navContact: 'تواصل',
      eyebrow: 'مصمم جرافيك ومعرّب ألعاب', ctaWork: 'شاهد الأعمال', whatsapp: 'أرسل صورة منتجك', waAd: 'إعلان\nمرحباً حسن، هذه صورة منتجي:', scroll: 'مرّر',
      statProjects: 'مشروع', statFields: 'تخصصات', statLangs: 'تصميم بلغتين',
      marquee: ['إعلانات المنتجات', 'سوشيال ميديا', 'ثامنيلات يوتيوب', 'هويات بصرية', 'بروفايلات وتقارير', 'واجهات UI/UX', 'تعريب الألعاب'],
      workTitle: 'التصميم الجرافيكي', workLead: 'تصاميم ثابتة فقط: إعلانات منتجات، منشورات سوشيال ميديا، ثامنيلات يوتيوب، هويات بصرية، بروفايلات شركات وتقارير، وواجهات تطبيقات. معظم الأعمال بنسختين عربية وإنجليزية.',
      empty: 'لا توجد مشاريع في هذا القسم بعد.',
      locTitle: 'تعريب الألعاب', locLead: 'تعريب كامل لألعاب الحاسوب: استخراج النصوص، خطوط عربية، تخطيط من اليمين إلى اليسار ومثبّت جاهز، ضمن خط إنتاج قابل للتكرار.',
      locCase2Tag: 'دراسة الحالة الثانية', bmS1: 'سطر واجهة وسرد', bmS2: 'سطر حوار', bmS3: 'ملف لعبة معدّل',
      locBF: ['Unreal Engine 3؛ حزم .upk و .u مضغوطة بخوارزمية LZO', 'نصوص الواجهة في ملفات .int (بترميز UTF-16LE)، وترجمات الحوار داخل حزم الصوت \u2066*_LOC_INT.upk\u2069', 'خطوط Scaleform (GFx) للقوائم، وخطوط نقطية لترجمة المحرك، ومشغّل مبني بتقنية .NET'],
      locBT: ['إضافة الحروف العربية إلى خطوط Scaleform وواجهة اللعب وخطوط الترجمة النقطية مع الحفاظ على الأصلية', 'تشكيل الحروف واتجاه RTL مع حماية المتغيرات، والتفاف وفق صناديق النص الفعلية', 'تتبّع اختفاء الترجمة حتى نسخة ثانية من الخط هي التي تحمّلها اللعبة فعلاً', 'تعريب المشغّل بملف لغة مضاف', 'رقعة تحوي الفروق فقط (أقل من 1 ميغابايت) مع نسخ احتياطية موثّقة وإزالة كاملة'],
      bmCompat: 'يلزم أن تملك نسختك من اللعبة (اختُبرت على Steam). فك ضغط الحزمة وأغلق اللعبة ثم شغّل:', bmInstall: 'قائمة واحدة: تثبيت التعريب، أو استعادة الملفات الأصلية، أو فحص الحالة.',
      locCase3Tag: 'دراسة الحالة الثالثة', ptS1: 'نص فريد', ptS2: 'نص حوار وأوصاف أصوات', ptS3: 'ملفاً في الحزمة',
      locPF: ['محرك Source؛ أرشيفات .vpk وجداول نصوص بترميز UTF-16LE', 'الحوار وأوصاف الأصوات وتعليق المطورين في ملف ترجمة مجمّع بصيغة .dat', 'خطوط القوائم وواجهة اللعب معرّفة في ملفات .res'],
      locPT: ['تشكيل الحروف واتجاه RTL في محرك لا يدعم أياً منهما', 'فحص تلميحات الأزرار داخل اللعبة حتى يطابق كل زر وظيفته', 'محاذاة أسطر الترجمة إلى اليمين وفق عرض الحروف الفعلي في اللعبة من 720p إلى 4K', 'تعريب أوصاف الأصوات الموروثة من Half-Life 2', 'غلادوس تخاطب اللاعبة بصيغة المؤنث كما في القصة، وأغنية النهاية بقيت بالإنجليزية', 'رقعة تحوي الفروق فقط مع نسخة احتياطية موثّقة وإزالة كاملة'],
      ptCompat: 'يلزم أن تملك نسختك من اللعبة (اختُبرت على Steam). فك ضغط الحزمة وأغلق اللعبة ثم شغّل:',
      locCaseTag: 'دراسة الحالة الرئيسية', locS1: 'سطر مترجم', locS2: 'نص فريد', locS3: 'خطوط أُعيد بناؤها', locS4: 'أخطاء فحص',
      locH1: 'المحرك والملفات', locH2: 'العمل التقني',
      locF: ['Chrome Engine 5؛ أرشيفات .pak مشفّرة وحزم موارد RP5L', 'جدولا النصوص cotexts.bin وcovoices.bin (بترميز UTF-16LE)', 'ترجمة 5,193 سطراً قابلاً للترجمة (100%)'],
      locT: ['أطلس خطوط عربية نقطية (DDS بصيغتي DXT5 وDXT1) مع ملفات المقاييس .fm، بما يطابق قنوات كل خط', 'معالجة RTL وBiDi: وصل الحروف، عكس الأقواس، حماية المتغيرات ووسوم التحكم', 'ضبط التفاف الأسطر وفق عرض صناديق النص الفعلية، مع ترتيب صحيح من الأعلى للأسفل', 'سكربتات Python للاستخراج والدمج والبناء والفحص', 'سكربتا تثبيت وإزالة بنسخ احتياطية موثّقة، مع restore_original.bat وCASE_STUDY.md'],
      locGalleryTitle: 'لقطات من داخل اللعبة', dlTitle: 'تحميل التعريب وتثبيته وإزالته', dlCompat: 'يعمل مع النسخ الرسمية من اللعبة (Steam وغيرها). فك ضغط الحزمة ثم اختر أحد الملفين:', dlInstall: 'تثبيت تلقائي: ينسخ الملفات الأصلية احتياطياً ثم يطبّق التعريب.', dlUninstall: 'إزالة مباشرة: تعيد اللعبة إلى حالتها الأصلية بضغطة واحدة.', dlBtn: 'تحميل حزمة التعريب',
      supTitle: 'دعم اختياري', supNote: 'التعريب مجاني. إن أردت دعم تعريبات عربية أخرى يمكنك الإرسال بعملة USDT.', supNet: 'العملة والشبكة', supAddr: 'العنوان', supCopy: 'نسخ العنوان', supWarn: 'أرسل حصراً عبر شبكة TRC20 (Tron). الشبكات الأخرى قد تُضيّع المبلغ.', supCopied: 'تم نسخ العنوان',
      locNote: 'يمكن أيضاً تعريب الصور والواجهات المرسومة ولقطات المتجر عند الحاجة بفضل خبرتي في Photoshop.',
      locCta: 'عندك لعبة تريدها بالعربية؟ أرسل لي بعض الشاشات والنصوص، وأخبرك بالضبط بما يحتاجه العمل.',
      locEnter: 'ادخل واجهة الألعاب', locBtn: 'ناقش لعبتك', waLoc: 'مرحباً حسن، أريد التحدث عن تعريب لعبة إلى العربية.',
      pkgTitle: 'باقات التصميم', pkgLead: 'اختر باقة، أو أرسل صورة منتجك مع كلمة «إعلان». نتفق على السعر والموعد قبل البدء.',
      howTitle: 'كيف نعمل', how1: 'نفهم طلبك ومن تريد أن تصل إليه.', how2: 'نتفق كتابةً على النطاق والسعر والموعد.', how3: 'دفعة مقدمة قبل البدء.', how4: 'التصميم مع تعديلين.', how5: 'تسليم الملفات بعد سداد الباقي.',
      pkgBest: 'الأوفر', pkgOrder: 'اطلب عبر واتساب', waPkg: (t, p) => `مرحباً حسن، أريد ${t} (${p}$).`,
      contactTitle: 'البداية: صورة منتجك.',
      cEmail: 'البريد الإلكتروني', cPhone: 'واتساب / الهاتف', cInsta: 'إنستغرام', cTiktok: 'تيك توك', cContra: 'Contra', hireContra: 'وظّفني عبر Contra', hireMostaql: 'وظّفني عبر مستقل', hireLinkedin: 'وظّفني عبر LinkedIn', hireLibyan: 'وظّفني عبر موقع التوظيف الليبي',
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
    $('[data-site="headline"]').textContent = L(s.headline);
    $('[data-site="bio"]').textContent = L(s.bio);
    document.title = `${L(s.owner)} — ${L(s.role)}`;

    $$('[data-wa-link]').forEach((a) => { a.href = LINKS.wa(a.dataset.waMsg ? t(a.dataset.waMsg) : ''); });
    const items = t('marquee');
    const row = items.map((x) => `<span>${esc(x)}</span>`).join('');
    $('[data-marquee]').innerHTML = row + row + row + row;

    $('[data-stat="projects"]').textContent = pad(D.projects.length);
    $('[data-stat="fields"]').textContent = pad(D.categories.filter((c) => c.id !== 'all').length);

    renderFilters(); renderGrids(); renderLoc(); renderPackages(); renderHire(); renderContact();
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
      <span class="card__info"><span class="card__n">${pad(idx + 1)}</span><span><span class="card__title">${esc(title)}</span><span class="card__cat">${esc(L(catOf(p.category)))}</span>${b ? `<span class="card__tag">${esc(t('ba'))}</span>` : ''}</span></span>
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
    if (lg) { lg.hidden = !loc.length; if (loc.length) fillGrid(lg, loc); }
    bindCards();
    observeReveals();
  }

  const LOC_SHOTS = [['01-main-menu', 'القائمة الرئيسية', 'Main menu'], ['02-campaign-menu', 'قائمة اللعب', 'Play menu'], ['03-difficulty', 'اختيار الصعوبة', 'Difficulty selection'], ['04-memories', 'الذكريات (فصول القصة)', 'Memories (story chapters)'], ['05-arcade-mode', 'طور الأركيد', 'Arcade mode'], ['06-gameplay-bounty', 'داخل اللعبة: مطلوب بمكافأة', 'In game: a bounty target'], ['07-leaderboards', 'لوائح الصدارة', 'Leaderboards'], ['08-how-to-play', 'طريقة اللعب', 'How to play'], ['09-controls', 'إعدادات التحكم', 'Controls settings'], ['10-game-options', 'إعدادات اللعبة', 'Game settings'], ['11-video-options', 'إعدادات الفيديو', 'Video settings'], ['12-audio-options', 'إعدادات الصوت', 'Audio settings'], ['13-truths-collectibles', 'شذرات الحقيقة (المقتنيات)', 'Nuggets of truth (collectibles)'], ['14-cutscene-subtitle', 'مشهد سينمائي مع ترجمة', 'Cutscene with subtitle'], ['15-cutscene-skip-hint', 'تلميح تخطي المقطع', 'Cutscene skip hint'], ['16-dialogue-dwight', 'حوار: دوايت', 'Dialogue: Dwight'], ['17-dialogue-dwight-2', 'حوار: دوايت (2)', 'Dialogue: Dwight (2)'], ['18-narration-subtitle', 'سرد مترجَم', 'Narration subtitle'], ['19-skills-screen', 'شاشة المهارات', 'Skills screen']];
  const BM_SHOTS = [
    ['01-dialogue-subtitle', 'ترجمة الحوار في المشاهد', 'Cutscene dialogue subtitle'],
    ['02-title-screen', 'شاشة البداية', 'Title screen'],
    ['03-character-bio', 'سيرة باتمان', 'Character biography'],
    ['04-character-bios', 'سير الشخصيات', 'Character bios'],
    ['05-character-trophies', 'مجسمات الشخصيات', 'Character trophies'],
    ['06-challenge-mode', 'وضع التحديات', 'Challenge mode'],
    ['07-audio-options', 'خيارات الصوت', 'Audio options'],
    ['08-controls-movement', 'أزرار التحكم: الحركة', 'Controls: movement'],
    ['09-controls-actions', 'أزرار التحكم: الإجراءات', 'Controls: actions'],
    ['10-gamepad', 'وحدة التحكم', 'Gamepad layout'],
    ['11-launcher', 'مشغّل اللعبة', 'Game launcher'],
    ['12-launcher-video', 'المشغّل: إعدادات العرض', 'Launcher: display settings'],
    ['13-launcher-keys', 'المشغّل: تحكم الحركة', 'Launcher: movement keys']
  ];
  const PT_SHOTS = [
    ['01-dialogue-subtitle', 'ترجمة الحوار داخل المرحلة', 'In-game dialogue subtitle'],
    ['02-main-menu', 'القائمة الرئيسية', 'Main menu'],
    ['03-movement-keys', 'تلميح أزرار الحركة', 'Movement keys hint'],
    ['04-portal-hint', 'تلميح البوابة البرتقالية', 'Orange portal hint'],
    ['05-dialogue-test-chamber', 'غلادوس في غرفة الاختبار', 'GLaDOS in a test chamber'],
    ['06-developer-commentary', 'تعليق المطورين', 'Developer commentary'],
    ['07-new-game', 'لعبة جديدة', 'New game'],
    ['08-options-portals', 'خيارات البوابات', 'Portal options'],
    ['09-options-keyboard', 'خيارات لوحة المفاتيح', 'Keyboard options'],
    ['10-options-audio', 'خيارات الصوت', 'Audio options'],
    ['11-options-video', 'خيارات الفيديو', 'Video options'],
    ['12-video-advanced', 'خيارات الفيديو المتقدمة', 'Advanced video options']
  ];
  const GALLERIES = { coj: { dir: 'assets/localization', shots: LOC_SHOTS }, bm: { dir: 'assets/localization/batman', shots: BM_SHOTS }, pt: { dir: 'assets/localization/portal', shots: PT_SHOTS } };
  const WALLET = 'TG1EXDoQEfXFA1Nt4NNkf1Qg1cPUFSBN9j';
  const shotCap = (s) => (state.lang === 'ar' ? s[1] : s[2]);
  const ll = { i: 0, g: 'coj' };

  function renderLoc() {
    $$('[data-loc-ul]').forEach((ul) => { ul.innerHTML = t('loc' + ul.dataset.locUl).map((x) => `<li>${esc(x)}</li>`).join(''); });
    $$('[data-loc-gallery]').forEach((box) => {
      const g = box.dataset.locGallery, { dir, shots } = GALLERIES[g];
      box.innerHTML = shots.map((s, i) =>
        `<button type="button" class="lgal__item" data-ll-open="${i}" data-ll-set="${g}"><img src="${dir}/thumbs/${s[0]}.webp" alt="${esc(shotCap(s))}" width="640" height="360" loading="lazy" decoding="async"><span>${esc(shotCap(s))}</span></button>`).join('');
    });
    if (!$('[data-ll]').hidden) llShow(ll.i);
  }
  function llShow(i) {
    const { dir, shots } = GALLERIES[ll.g];
    ll.i = (i + shots.length) % shots.length; const s = shots[ll.i];
    const im = $('[data-ll-img]'); im.src = `${dir}/${s[0]}.webp`; im.alt = shotCap(s);
    $('[data-ll-cap]').textContent = `${ll.i + 1} / ${shots.length} · ${shotCap(s)}`;
  }
  function llOpen(i) { $('[data-ll]').hidden = false; document.body.style.overflow = 'hidden'; if (window.__lenis) window.__lenis.stop(); llShow(i); $('[data-ll-close]').focus(); }
  function llClose() { $('[data-ll]').hidden = true; document.body.style.overflow = ''; if (window.__lenis) window.__lenis.start(); }
  document.addEventListener('click', (e) => {
    const o = e.target.closest('[data-ll-open]');
    if (o) { ll.g = o.dataset.llSet; return llOpen(+o.dataset.llOpen); }
    if (e.target.closest('[data-ll-close]') || e.target.matches('[data-ll]')) return llClose();
    if (e.target.closest('[data-ll-prev]')) return llShow(ll.i - 1);
    if (e.target.closest('[data-ll-next]')) return llShow(ll.i + 1);
    if (e.target.closest('[data-copy-wallet]')) copyText(WALLET).then(() => toast(`${t('supCopied')} · USDT TRC20`)).catch(() => toast(WALLET));
  });
  document.addEventListener('keydown', (e) => {
    if ($('[data-ll]').hidden) return;
    if (e.key === 'Escape') { e.stopImmediatePropagation(); llClose(); }
    if (e.key === 'ArrowLeft') llShow(ll.i - 1);
    if (e.key === 'ArrowRight') llShow(ll.i + 1);
  }, true);

  function renderPackages() {
    const card = (k, i) => {
      const title = L(k.title);
      return `<article class="pkg${k.featured ? ' pkg--featured' : ''}" data-reveal style="--d:${i * 90}ms">
        ${k.featured && k.id !== 'report' ? `<span class="pkg__tag">${esc(t('pkgBest'))}</span>` : ''}
        <h4 class="pkg__name">${esc(title)}</h4>
        <p class="pkg__price">$${k.price}${k.period ? `<small dir="auto">${esc(L(k.period))}</small>` : ''}</p>
        <p class="pkg__desc">${esc(L(k.desc))}</p>
        <a class="btn ${k.featured ? 'btn--light' : 'btn--ghost'}" href="${esc(LINKS.wa(UI[state.lang].waPkg(title, k.price)))}" target="_blank" rel="noopener" data-magnetic><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-wa"/></svg>${esc(t('pkgOrder'))}</a>
      </article>`;
    };
    $('[data-packages]').innerHTML = D.site.packageGroups.map((g) => {
      const list = D.site.packages.filter((k) => k.group === g.id);
      return `<section class="pkgs__group"><h3 class="pkgs__title" data-reveal>${esc(L(g))}</h3><div class="pkgs pkgs--${list.length}">${list.map(card).join('')}</div></section>`;
    }).join('');
  }

  function renderHire() {
    $$('[data-contra-slot]').forEach((el) => {
      const links = [
        [C.contra, 'hireContra', 'i-contra', 'btn--light'],
        [C.mostaql, 'hireMostaql', 'i-pen', 'btn--ghost'],
        [C.linkedin, 'hireLinkedin', 'i-linkedin', 'btn--ghost'],
        [C.libyanjobs, 'hireLibyan', 'i-work', 'btn--ghost'],
      ].filter(([href]) => href);
      el.hidden = !links.length;
      el.innerHTML = links.map(([href, label, icon, style]) => `<a class="btn ${style} hire__btn" href="${esc(href)}" target="_blank" rel="noopener" data-magnetic><svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><use href="#${icon}"/></svg><span>${esc(t(label))}</span><span aria-hidden="true">↗</span></a>`).join('');
    });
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
        await loadScript('hero3d.js?v=12');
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
