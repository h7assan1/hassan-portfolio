/* Game localization menu. Copy and numbers for each game live in TXT; screenshots in SHOTS. */
(function () {
  'use strict';
  const SHOTS = {"coj":[["01-main-menu","القائمة الرئيسية","Main menu"],["02-campaign-menu","قائمة اللعب","Play menu"],["03-difficulty","اختيار الصعوبة","Difficulty selection"],["04-memories","الذكريات (فصول القصة)","Memories (story chapters)"],["05-arcade-mode","طور الأركيد","Arcade mode"],["06-gameplay-bounty","داخل اللعبة: مطلوب بمكافأة","In game: a bounty target"],["07-leaderboards","لوائح الصدارة","Leaderboards"],["08-how-to-play","طريقة اللعب","How to play"],["09-controls","إعدادات التحكم","Controls settings"],["10-game-options","إعدادات اللعبة","Game settings"],["11-video-options","إعدادات الفيديو","Video settings"],["12-audio-options","إعدادات الصوت","Audio settings"],["13-truths-collectibles","شذرات الحقيقة (المقتنيات)","Nuggets of truth (collectibles)"],["14-cutscene-subtitle","مشهد سينمائي مع ترجمة","Cutscene with subtitle"],["15-cutscene-skip-hint","تلميح تخطي المقطع","Cutscene skip hint"],["16-dialogue-dwight","حوار: دوايت","Dialogue: Dwight"],["17-dialogue-dwight-2","حوار: دوايت (2)","Dialogue: Dwight (2)"],["18-narration-subtitle","سرد مترجَم","Narration subtitle"],["19-skills-screen","شاشة المهارات","Skills screen"]],"bm":[["01-dialogue-subtitle","ترجمة الحوار في المشاهد","Cutscene dialogue subtitle"],["02-title-screen","شاشة البداية","Title screen"],["03-character-bio","سيرة باتمان","Character biography"],["04-character-bios","سير الشخصيات","Character bios"],["05-character-trophies","مجسمات الشخصيات","Character trophies"],["06-challenge-mode","وضع التحديات","Challenge mode"],["07-audio-options","خيارات الصوت","Audio options"],["08-controls-movement","أزرار التحكم: الحركة","Controls: movement"],["09-controls-actions","أزرار التحكم: الإجراءات","Controls: actions"],["10-gamepad","وحدة التحكم","Gamepad layout"],["11-launcher","مشغّل اللعبة","Game launcher"],["12-launcher-video","المشغّل: إعدادات العرض","Launcher: display settings"],["13-launcher-keys","المشغّل: تحكم الحركة","Launcher: movement keys"]],"pt":[["01-dialogue-subtitle","ترجمة الحوار داخل المرحلة","In-game dialogue subtitle"],["02-main-menu","القائمة الرئيسية","Main menu"],["03-movement-keys","تلميح أزرار الحركة","Movement keys hint"],["04-portal-hint","تلميح البوابة البرتقالية","Orange portal hint"],["05-dialogue-test-chamber","غلادوس في غرفة الاختبار","GLaDOS in a test chamber"],["06-developer-commentary","تعليق المطورين","Developer commentary"],["07-new-game","لعبة جديدة","New game"],["08-options-portals","خيارات البوابات","Portal options"],["09-options-keyboard","خيارات لوحة المفاتيح","Keyboard options"],["10-options-audio","خيارات الصوت","Audio options"],["11-options-video","خيارات الفيديو","Video options"],["12-video-advanced","خيارات الفيديو المتقدمة","Advanced video options"]],"dlg":[["01-dialogue-subtitle","ترجمة الحوار أثناء اللعب","In-game dialogue subtitle"],["02-main-menu","القائمة الرئيسية","Main menu"],["03-skills","المهارات","Skills"],["04-skill-tree","شجرة المهارات","Skill tree"],["05-inventory","الحقيبة","Inventory"],["06-options","الخيارات","Options"]]};
  const TXT = { ar: {
 "coj": {
  "facts": [
   [
    "سطر مترجم",
    "5,193"
   ],
   [
    "نص فريد",
    "4,564"
   ],
   [
    "خطوط أُعيد بناؤها",
    "5"
   ],
   [
    "أخطاء فحص",
    "0"
   ]
  ],
  "F": [
   "Chrome Engine 5؛ أرشيفات .pak مشفّرة وحزم موارد RP5L",
   "جدولا النصوص cotexts.bin وcovoices.bin (بترميز UTF-16LE)",
   "ترجمة 5,193 سطراً قابلاً للترجمة (100%)"
  ],
  "T": [
   "أطلس خطوط عربية نقطية (DDS بصيغتي DXT5 وDXT1) مع ملفات المقاييس .fm، بما يطابق قنوات كل خط",
   "معالجة RTL وBiDi: وصل الحروف، عكس الأقواس، حماية المتغيرات ووسوم التحكم",
   "ضبط التفاف الأسطر وفق عرض صناديق النص الفعلية، مع ترتيب صحيح من الأعلى للأسفل",
   "سكربتات Python للاستخراج والدمج والبناء والفحص",
   "سكربتا تثبيت وإزالة بنسخ احتياطية موثّقة، مع restore_original.bat وCASE_STUDY.md"
  ],
  "compat": "يعمل مع النسخ الرسمية من اللعبة (Steam وغيرها). فك ضغط الحزمة ثم اختر أحد الملفين:",
  "files": [
   [
    "install_ar.bat",
    "تثبيت تلقائي: ينسخ الملفات الأصلية احتياطياً ثم يطبّق التعريب."
   ],
   [
    "uninstall_ar.bat",
    "إزالة مباشرة: تعيد اللعبة إلى حالتها الأصلية بضغطة واحدة."
   ]
  ]
 },
 "bm": {
  "facts": [
   [
    "سطر واجهة وسرد",
    "3,603"
   ],
   [
    "سطر حوار",
    "3,022"
   ],
   [
    "ملف لعبة معدّل",
    "329"
   ],
   [
    "أخطاء فحص",
    "0"
   ]
  ],
  "F": [
   "Unreal Engine 3؛ حزم .upk و .u مضغوطة بخوارزمية LZO",
   "نصوص الواجهة في ملفات .int (بترميز UTF-16LE)، وترجمات الحوار داخل حزم الصوت ⁦*_LOC_INT.upk⁩",
   "خطوط Scaleform (GFx) للقوائم، وخطوط نقطية لترجمة المحرك، ومشغّل مبني بتقنية .NET"
  ],
  "T": [
   "إضافة الحروف العربية إلى خطوط Scaleform وواجهة اللعب وخطوط الترجمة النقطية مع الحفاظ على الأصلية",
   "تشكيل الحروف واتجاه RTL مع حماية المتغيرات، والتفاف وفق صناديق النص الفعلية",
   "تتبّع اختفاء الترجمة حتى نسخة ثانية من الخط هي التي تحمّلها اللعبة فعلاً",
   "تعريب المشغّل بملف لغة مضاف",
   "رقعة تحوي الفروق فقط (أقل من 1 ميغابايت) مع نسخ احتياطية موثّقة وإزالة كاملة"
  ],
  "compat": "يلزم أن تملك نسختك من اللعبة (اختُبرت على Steam). فك ضغط الحزمة وأغلق اللعبة ثم شغّل:",
  "files": [
   [
    "Batman_AA_Arabic_Manager.bat",
    "قائمة واحدة: تثبيت التعريب، أو استعادة الملفات الأصلية، أو فحص الحالة."
   ]
  ]
 },
 "pt": {
  "facts": [
   [
    "نص فريد",
    "2,284"
   ],
   [
    "نص حوار وأوصاف أصوات",
    "570"
   ],
   [
    "ملفاً في الحزمة",
    "11"
   ],
   [
    "أخطاء فحص",
    "0"
   ]
  ],
  "F": [
   "محرك Source؛ أرشيفات .vpk وجداول نصوص بترميز UTF-16LE",
   "الحوار وأوصاف الأصوات وتعليق المطورين في ملف ترجمة مجمّع بصيغة .dat",
   "خطوط القوائم وواجهة اللعب معرّفة في ملفات .res"
  ],
  "T": [
   "تشكيل الحروف واتجاه RTL في محرك لا يدعم أياً منهما",
   "فحص تلميحات الأزرار داخل اللعبة حتى يطابق كل زر وظيفته",
   "محاذاة أسطر الترجمة إلى اليمين وفق عرض الحروف الفعلي في اللعبة من 720p إلى 4K",
   "تعريب أوصاف الأصوات الموروثة من Half-Life 2",
   "غلادوس تخاطب اللاعبة بصيغة المؤنث كما في القصة، وأغنية النهاية بقيت بالإنجليزية",
   "رقعة تحوي الفروق فقط مع نسخة احتياطية موثّقة وإزالة كاملة"
  ],
  "compat": "يلزم أن تملك نسختك من اللعبة (اختُبرت على Steam). فك ضغط الحزمة وأغلق اللعبة ثم شغّل:",
  "files": [
   [
    "Portal_Arabic_Manager.bat",
    "قائمة واحدة: تثبيت التعريب، أو استعادة الملفات الأصلية، أو فحص الحالة."
   ]
  ]
 },
 "dlg": {
  "facts": [
   [
    "نص معرّب",
    "23,965"
   ],
   [
    "نص فريد",
    "19,085"
   ],
   [
    "مقاس خط أُعيد بناؤه",
    "18"
   ],
   [
    "ملفات معدّلة",
    "6"
   ]
  ],
  "F": [
   "محرك Chrome Engine 6؛ أرشيفات .pak وحزم موارد .rpack",
   "النصوص في جداول .bin بترميز UTF-16LE",
   "الخطوط أطالس صور داخل .rpack مع ملفات قياس .fm"
  ],
  "T": [
   "إضافة حروف خط Cairo العربية إلى أطالس خطوط اللعبة",
   "تشكيل الحروف واتجاه RTL والتفاف الأسطر وفق عرض كل مربع نص، في محرك لا يدعم أياً منها",
   "حماية رموز الأزرار والألوان والمتغيرات داخل النصوص",
   "تعديل صغير في ملف اللعبة البرمجي ليظهر اسم المتكلم فوق كلامه",
   "اختُبرت القوائم والحقيبة والمهارات وبداية القصة داخل اللعبة، وفُحصت ملفات البقية آلياً",
   "رقعة تحوي التعديلات فقط (2 ميغابايت) مع نسخة احتياطية موثّقة وإزالة كاملة"
  ],
  "compat": "يلزم أن تملك نسختك من اللعبة (اختُبرت على Steam). يعدّل التعريب ملفاً برمجياً للعبة، واللعب الجماعي متاح فقط مع من ثبّت التعريب نفسه. فك ضغط الحزمة وأغلق اللعبة ثم شغّل:",
  "files": [
   [
    "DyingLight_Arabic_Manager.bat",
    "قائمة واحدة: تثبيت التعريب، أو استعادة الملفات الأصلية، أو فحص الحالة."
   ]
  ]
 },
 "H1": "المحرك والملفات",
 "H2": "العمل التقني",
 "dl": "تحميل حزمة التعريب",
 "supT": "دعم اختياري",
 "sup": "التعريب مجاني. إن أردت دعم تعريبات عربية أخرى يمكنك الإرسال بعملة USDT.",
 "net": "العملة والشبكة",
 "copy": "نسخ العنوان",
 "warn": "أرسل حصراً عبر شبكة TRC20 (Tron). الشبكات الأخرى قد تُضيّع المبلغ.",
 "copied": "تم نسخ العنوان",
 "note": "يمكن أيضاً تعريب الصور والواجهات المرسومة ولقطات المتجر عند الحاجة بفضل خبرتي في Photoshop.",
 "cta": "عندك لعبة تريدها بالعربية؟ أرسل لي بعض الشاشات والنصوص، وأخبرك بالضبط بما يحتاجه العمل.",
 "wa": "مرحباً حسن، أريد التحدث عن تعريب لعبة إلى العربية."
}, en: {
 "coj": {
  "facts": [
   [
    "Lines translated",
    "5,193"
   ],
   [
    "Unique texts",
    "4,564"
   ],
   [
    "Fonts rebuilt",
    "5"
   ],
   [
    "Validation errors",
    "0"
   ]
  ],
  "F": [
   "Chrome Engine 5: encrypted .pak archives and RP5L resource packs",
   "cotexts.bin and covoices.bin text tables (UTF-16LE)",
   "All 5,193 translatable strings translated (100%)"
  ],
  "T": [
   "Arabic bitmap font atlases (DDS: DXT5 and DXT1) with .fm metrics, matching each font’s channel layout",
   "RTL and BiDi processing: letter joining, mirrored brackets, protected variables and control tags",
   "Line wrapping measured against the real text boxes, with correct top-to-bottom line order",
   "Python scripts for extraction, merging, building and validating the mod",
   "Install and uninstall scripts with verified backups, plus restore_original.bat and CASE_STUDY.md"
  ],
  "compat": "Works with the official game copies (Steam and others). Extract the pack, then choose one of two files:",
  "files": [
   [
    "install_ar.bat",
    "Automatic install: backs up the original files, then applies the Arabic pack."
   ],
   [
    "uninstall_ar.bat",
    "Direct uninstall: restores the game to its original state with one click."
   ]
  ]
 },
 "bm": {
  "facts": [
   [
    "Interface and story lines",
    "3,603"
   ],
   [
    "Dialogue lines",
    "3,022"
   ],
   [
    "Game files patched",
    "329"
   ],
   [
    "Validation errors",
    "0"
   ]
  ],
  "F": [
   "Unreal Engine 3: LZO-compressed .upk and .u packages",
   "Interface text in .int files (UTF-16LE); dialogue subtitles inside *_LOC_INT.upk sound packages",
   "Scaleform (GFx) menu fonts, engine bitmap subtitle fonts and a .NET launcher"
  ],
  "T": [
   "Arabic glyphs added to the Scaleform, HUD and bitmap subtitle fonts while keeping the originals",
   "Letter shaping and right-to-left order with protected variables, wrapped to the real text boxes",
   "Traced missing subtitles to a second copy of the font that the game actually loads",
   "Arabic launcher as an added language file",
   "A patch that ships only the differences (under 1 MB), with verified backups and full uninstall"
  ],
  "compat": "Needs your own copy of the game (tested on Steam). Extract the pack, close the game, then run:",
  "files": [
   [
    "Batman_AA_Arabic_Manager.bat",
    "One menu: install Arabic, restore the original files, or check status."
   ]
  ]
 },
 "pt": {
  "facts": [
   [
    "Unique texts",
    "2,284"
   ],
   [
    "Dialogue and sound captions",
    "570"
   ],
   [
    "Files in the pack",
    "11"
   ],
   [
    "Validation errors",
    "0"
   ]
  ],
  "F": [
   "Source engine: .vpk archives and UTF-16LE text tables",
   "Dialogue, sound captions and developer commentary in a compiled .dat caption file",
   "Menu and HUD fonts defined in .res scheme files"
  ],
  "T": [
   "Letter shaping and right-to-left order for an engine that supports neither",
   "Key hints checked in game so every key matches its action",
   "Caption lines right-aligned with the exact glyph widths the game uses, from 720p to 4K",
   "Inherited Half-Life 2 sound captions translated too",
   "GLaDOS addresses the player as a woman, as in the story; the ending song stays in English",
   "A patch that ships only the differences, with verified backup and full uninstall"
  ],
  "compat": "Needs your own copy of the game (tested on Steam). Extract the pack, close the game, then run:",
  "files": [
   [
    "Portal_Arabic_Manager.bat",
    "One menu: install Arabic, restore the original files, or check status."
   ]
  ]
 },
 "dlg": {
  "facts": [
   [
    "Translated texts",
    "23,965"
   ],
   [
    "Unique texts",
    "19,085"
   ],
   [
    "Font sizes rebuilt",
    "18"
   ],
   [
    "Files changed",
    "6"
   ]
  ],
  "F": [
   "Chrome Engine 6: .pak archives and .rpack resource packs",
   "Text in UTF-16LE .bin tables",
   "Fonts stored as image atlases in .rpack, with .fm metric files"
  ],
  "T": [
   "Arabic letters from the Cairo font added to the game’s font atlases",
   "Letter shaping, right-to-left order and line wrapping to the width of each text box, in an engine that supports none of them",
   "Key hints, colors and variables protected inside the text",
   "A small change to a game code file so the speaker’s name sits above the line",
   "Menus, inventory, skills and the start of the story tested in game; files for the rest checked automatically",
   "A patch that ships only the changes (2 MB), with verified backup and full uninstall"
  ],
  "compat": "Needs your own copy of the game (tested on Steam). The patch changes one game code file, and co-op works only with players who have the same patch. Extract the pack, close the game, then run:",
  "files": [
   [
    "DyingLight_Arabic_Manager.bat",
    "One menu: install Arabic, restore the original files, or check status."
   ]
  ]
 },
 "H1": "Engine & files",
 "H2": "Technical work",
 "dl": "Download the Arabic pack",
 "supT": "Optional support",
 "sup": "The patch is free. If you want to support more Arabic localizations, you can send USDT.",
 "net": "Currency and network",
 "copy": "Copy address",
 "warn": "Send only through the TRC20 (Tron) network. Other networks may lose your funds.",
 "copied": "Address copied",
 "note": "Images, painted interfaces and store screenshots can also be localized when needed, thanks to my Photoshop experience.",
 "cta": "Have a game you want in Arabic? Send me a few screens and the text, and I’ll tell you exactly what the job needs.",
 "wa": "Hi Hassan, I’d like to talk about localizing a game into Arabic."
} };
  Object.assign(TXT.ar, {
    back: 'العودة إلى معرض الأعمال', title: 'تعريب الألعاب', lead: 'أربع ألعاب حاسوب عرّبتها كاملة. اختر لعبة لترى لقطاتها وتحمّل تعريبها مجاناً.',
    lab: 'جرّب النص العربي', ask: 'اطلب تعريب لعبتك',
    about: { coj: 'غرب أمريكي بأسلوب القصص المصورة. 5,193 سطراً وخمسة خطوط أُعيد بناؤها.', bm: 'القوائم والحوار ومشغّل اللعبة، مع بقاء الخطوط الأصلية.', pt: 'حوار غلادوس وأوصاف الأصوات وتعليق المطورين.', dlg: 'أكبرها: نحو 24 ألف نص للقصة والمهام والمهارات والقوائم.', lab: 'اكتب جملة وشاهدها كما تظهر في لعبة لا تدعم العربية، ثم بعد المعالجة.', ask: 'أرسل بعض الشاشات والنصوص عبر واتساب.' },
    legal: 'تعريبات مجانية غير رسمية. أسماء الألعاب وصورها ملك لأصحابها.',
    tabs: { shots: 'اللقطات', work: 'العمل التقني', get: 'التحميل' }, tabsLabel: 'أقسام اللعبة', zoom: 'تكبير اللقطة', close: 'إغلاق',
    kMove: 'تنقّل', kEnter: 'اختيار', kBack: 'رجوع', kShots: 'اللقطة التالية',
    labLead: 'كثير من محركات الألعاب لا تصل الحروف العربية ولا تكتبها من اليمين. لذلك تظهر الجملة مقطّعة ومقلوبة، ومعالجتها جزء من كل تعريب.', labIn: 'اكتب جملة عربية', labText: 'أهلاً بك في اللعبة', labBad: 'قبل المعالجة', labGood: 'بعد المعالجة'
  });
  Object.assign(TXT.en, {
    back: 'Back to portfolio', title: 'Games in Arabic', lead: 'Four PC games I translated into Arabic in full. Pick one to see it running and download the Arabic pack for free.',
    lab: 'Try the Arabic text fix', ask: 'Get your game in Arabic',
    about: { coj: 'A comic-book western. 5,193 lines and five rebuilt fonts.', bm: 'Menus, dialogue and the launcher, with the original fonts kept.', pt: 'GLaDOS, sound captions and the developer commentary.', dlg: 'The biggest one: about 24,000 texts across story, quests, skills and menus.', lab: 'Type a line and see it as a game without Arabic support shows it, then after the fix.', ask: 'Send a few screens and the text on WhatsApp.' },
    legal: 'Free, unofficial translations. Game names and images belong to their owners.',
    tabs: { shots: 'Screenshots', work: 'Technical work', get: 'Download' }, tabsLabel: 'Game sections', zoom: 'Enlarge screenshot', close: 'Close',
    kMove: 'Move', kEnter: 'Select', kBack: 'Back', kShots: 'Next screenshot',
    labLead: 'Many game engines can’t join Arabic letters or write them from right to left. The line comes out broken and backwards, so fixing that is part of every localization.', labIn: 'Type an Arabic line', labText: 'أهلاً بك في اللعبة', labBad: 'Before the fix', labGood: 'After the fix'
  });
  const GAMES = {
    coj: { hash: 'gunslinger', name: 'Call of Juarez: Gunslinger', dir: 'assets/localization', art: '06-gameplay-bounty', pos: '70% 50%', first: 0, zip: 'CoJ_Gunslinger_Arabic_v1.zip' },
    bm: { hash: 'batman', name: 'Batman: Arkham Asylum', dir: 'assets/localization/batman', art: '02-title-screen', pos: '88% 40%', first: 1, zip: 'Batman_AA_Arabic_Patch_v1.0.zip' },
    pt: { hash: 'portal', name: 'Portal', dir: 'assets/localization/portal', art: '02-main-menu', pos: '72% 50%', first: 1, zip: 'Portal_Arabic_Patch_v1.0.zip' },
    dlg: { hash: 'dying-light', name: 'Dying Light', dir: 'assets/localization/dyinglight', art: '02-main-menu', pos: '85% 40%', first: 1, zip: 'DyingLight_Arabic_Patch_v1.0.zip' }
  };
  const ART = { coj: GAMES.coj, bm: GAMES.bm, pt: GAMES.pt, dlg: GAMES.dlg, lab: { dir: 'assets/localization/portal', art: '03-movement-keys', pos: '30% 50%' } };
  const WALLET = 'TG1EXDoQEfXFA1Nt4NNkf1Qg1cPUFSBN9j', WA = '218930989795';
  const ITEMS = ['coj', 'bm', 'pt', 'dlg', 'lab', 'ask'];

  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const html = document.documentElement, body = document.body, panel = $('[data-panel]'), screen = $('[data-screen]');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const st = { lang: html.lang === 'en' ? 'en' : 'ar', view: 'home', pick: 'coj', tab: 'shots', shot: 0, line: null };
  const T = () => TXT[st.lang];
  /* what an engine without Arabic support draws: isolated letters in reverse order */
  const broken = (s) => [...s.normalize('NFC')].filter((c) => !/[\u064B-\u065F\u0670]/.test(c)).reverse().join('\u200C');
  const cap = (g, i) => SHOTS[g][i][st.lang === 'ar' ? 1 : 2];

  $('[data-art]').innerHTML = Object.keys(ART).map((k) => `<img data-k="${k}" src="${ART[k].dir}/${ART[k].art}.webp" alt="" style="object-position:${ART[k].pos}">`).join('');
  function paint(k) { $$('[data-art] img').forEach((i) => i.classList.toggle('on', i.dataset.k === k)); }

  function select(k) {
    st.pick = k; if (k !== 'ask') paint(k);
    $$('.menu button').forEach((b) => b.classList.toggle('on', b.dataset.go === k));
    const a = $('[data-about]'); if (a) a.textContent = T().about[k];
  }
  function home(focus) {
    const t = T(); body.classList.remove('is-inside'); screen.hidden = true;
    panel.innerHTML = `<div class="home"><h1>${t.title}</h1><p class="lead">${t.lead}</p><ul class="menu">` + ITEMS.map((k) =>
      (k === 'lab' ? '<li class="menu__sep" role="presentation"></li>' : '') + `<li><button type="button" data-go="${k}"><span class="menu__name"${GAMES[k] ? ' dir="ltr"' : ''}>${GAMES[k] ? GAMES[k].name : t[k]}</span></button></li>`).join('') +
      `</ul><p class="about" data-about></p></div><p class="legal">${t.legal}</p>`;
    select(st.pick); if (focus) $(`[data-go="${st.pick}"]`).focus({ preventScroll: true });
    keys([['↑ ↓', t.kMove, 'move', 1], ['Enter', t.kEnter, 'enter', 1]]);
  }
  function keys(list) { $('[data-keys]').innerHTML = list.map(([k, l, a, d]) => `<button type="button" tabindex="-1" data-key="${a}"${d ? ' data-desk' : ''}><kbd>${k}</kbd>${l}</button>`).join('') + `<p class="legal">${T().legal}</p>`; }

  function game() {
    const t = T(), k = st.view, g = GAMES[k], d = t[k]; body.classList.add('is-inside'); paint(k);
    const tab = { shots: () => `<div class="shots">${SHOTS[k].map((s, i) => `<button type="button" data-shot="${i}" aria-label="${esc(cap(k, i))}"><img src="${g.dir}/thumbs/${s[0]}.webp" alt="" loading="lazy" width="320" height="180"></button>`).join('')}</div>`,
      work: () => `<dl class="facts">${d.facts.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${b}</dd></div>`).join('')}</dl><h3>${esc(t.H1)}</h3><ul class="list">${d.F.map((x) => `<li>${esc(x)}</li>`).join('')}</ul><h3>${esc(t.H2)}</h3><ul class="list">${d.T.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`,
      get: () => `<p>${esc(d.compat)}</p><ul class="steps">${d.files.map(([a, b]) => `<li><code>${a}</code><br>${esc(b)}</li>`).join('')}</ul><a class="go" href="downloads/${g.zip}" download>${esc(t.dl)}</a><section class="support"><h3>${esc(t.supT)}</h3><p>${esc(t.sup)}</p><p><code>${WALLET}</code><br><span class="note">USDT (TRC20, Tron). ${esc(t.warn)}</span></p><button type="button" class="line" data-copy>${esc(t.copy)}</button></section>` }[st.tab]();
    panel.innerHTML = `<div class="inside"><h2 dir="ltr">${g.name}</h2><div class="tabs" role="tablist" aria-label="${t.tabsLabel}">${Object.keys(t.tabs).map((x) => `<button type="button" role="tab" data-tab="${x}" aria-selected="${x === st.tab}">${t.tabs[x]}</button>`).join('')}</div><div role="tabpanel">${tab}</div></div>`;
    screen.hidden = false; screen.innerHTML = `<button type="button" data-zoom-open aria-label="${t.zoom}"><img alt=""></button><figcaption><span></span><bdi dir="ltr"></bdi></figcaption>`;
    show(st.shot); keys([['Esc', t.kBack, 'back'], ['← →', t.kShots, 'next']]);
  }
  function show(i) {
    const n = SHOTS[st.view].length; st.shot = (i + n) % n; const s = SHOTS[st.view][st.shot], im = $('img', screen);
    im.src = `${GAMES[st.view].dir}/${s[0]}.webp`; im.alt = cap(st.view, st.shot);
    $('figcaption span').textContent = cap(st.view, st.shot); $('figcaption bdi').textContent = `${st.shot + 1} / ${n}`;
    $$('[data-shot]').forEach((b) => b.setAttribute('aria-current', +b.dataset.shot === st.shot));
    const z = $('[data-zoom]'); if (!z.hidden) { $('img', z).src = im.src; $('img', z).alt = im.alt; }
  }
  function lab() {
    const t = T(); body.classList.add('is-inside'); paint('lab');
    if (st.line === null) st.line = t.labText;
    panel.innerHTML = `<div class="inside lab"><h2>${t.lab}</h2><p style="margin-top:14px">${t.labLead}</p><label for="line">${t.labIn}</label><input id="line" dir="rtl" lang="ar" maxlength="70" autocomplete="off" value="${esc(st.line)}"><p class="note" style="margin-top:26px">${esc(t.note)}</p></div>`;
    const bg = 'assets/localization/portal/05-dialogue-test-chamber.webp';
    screen.hidden = false; screen.innerHTML = `<div class="scene"><img src="${bg}" alt=""><b>${t.labBad}</b><p dir="rtl" data-bad></p></div><div class="scene good"><img src="${bg}" alt=""><b>${t.labGood}</b><p dir="rtl" data-good></p></div>`;
    line(); keys([['Esc', t.kBack, 'back']]);
  }
  function line() { $('[data-bad]').textContent = broken(st.line); $('[data-good]').textContent = st.line; }

  function render(focus) {
    const t = T(); html.lang = st.lang; html.dir = st.lang === 'ar' ? 'rtl' : 'ltr';
    document.title = (GAMES[st.view] ? GAMES[st.view].name + ' | ' : '') + t.title + (st.lang === 'ar' ? ' | حسن كردي' : ' | Hassan Kurdi');
    $$('[data-t]').forEach((e) => { e.textContent = t[e.dataset.t]; });
    $$('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === st.lang)); $('[data-close]').textContent = t.close;
    if (st.view === 'home') home(focus); else if (st.view === 'lab') lab(); else game();
    if (focus && st.view !== 'home') { panel.focus({ preventScroll: true }); panel.scrollTop = 0; scrollTo(0, 0); }
  }
  function route(focus) {
    const h = location.hash.slice(1), k = h === 'text' ? 'lab' : Object.keys(GAMES).find((x) => GAMES[x].hash === h);
    st.view = k || 'home'; if (k) { st.pick = k; st.tab = 'shots'; st.shot = k === 'lab' ? 0 : GAMES[k].first; } zoom(false); render(focus);
  }
  function go(k) {
    if (k === 'ask') return void open(`https://wa.me/${WA}?text=${encodeURIComponent(T().wa)}`, '_blank', 'noopener');
    location.hash = k === 'home' ? '' : k === 'lab' ? 'text' : GAMES[k].hash;
  }
  function zoom(on) { const z = $('[data-zoom]'); if (!on && z.hidden) return; z.hidden = !on; if (on) { const im = $('img', screen); $('img', z).src = im.src; $('img', z).alt = im.alt; $('[data-close]').focus(); } else { const b = $('[data-zoom-open]'); if (b) b.focus(); } }
  let tm; function toast(m) { const e = $('[data-toast]'); e.textContent = m; e.classList.add('on'); clearTimeout(tm); tm = setTimeout(() => e.classList.remove('on'), 2200); }
  const act = { move: () => step(1), enter: () => go(st.pick), back: () => go('home'), next: () => show(st.shot + 1) };
  function step(d) { const k = ITEMS[(ITEMS.indexOf(st.pick) + d + ITEMS.length) % ITEMS.length]; select(k); $(`[data-go="${k}"]`).focus({ preventScroll: true }); }

  document.addEventListener('click', (e) => {
    const c = (s) => e.target.closest(s); let b;
    if ((b = c('[data-go]'))) return go(b.dataset.go);
    if ((b = c('[data-shot]'))) return show(+b.dataset.shot);
    if ((b = c('[data-tab]'))) { st.tab = b.dataset.tab; const i = st.shot; render(); show(i); return $(`[data-tab="${st.tab}"]`).focus({ preventScroll: true }); }
    if ((b = c('[data-key]'))) return act[b.dataset.key]();
    if ((b = c('[data-lang]'))) { st.lang = b.dataset.lang; try { localStorage.setItem('hk-lang', st.lang); } catch (x) {} return render(); }
    if (c('[data-zoom-open]')) return zoom(true);
    if (c('[data-zoom]')) return zoom(false);
    if (c('[data-copy]')) (navigator.clipboard ? navigator.clipboard.writeText(WALLET) : Promise.reject()).then(() => toast(T().copied), () => toast(WALLET));
  });
  panel.addEventListener('pointerover', (e) => { const b = e.target.closest('[data-go]'); if (b && e.pointerType === 'mouse') select(b.dataset.go); });
  panel.addEventListener('focusin', (e) => { const b = e.target.closest('[data-go]'); if (b) select(b.dataset.go); });
  panel.addEventListener('input', (e) => { if (e.target.id === 'line') { st.line = e.target.value; line(); } });
  document.addEventListener('keydown', (e) => {
    const typing = e.target.matches('input'), z = !$('[data-zoom]').hidden, side = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (e.key === 'Escape') return z ? zoom(false) : st.view !== 'home' && go('home');
    if (typing || e.ctrlKey || e.metaKey || e.altKey) return;
    if (st.view === 'home' && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) { e.preventDefault(); return step(e.key === 'ArrowDown' ? 1 : -1); }
    if (st.view === 'home' && e.key === 'Enter' && e.target === body) return go(st.pick);
    if (GAMES[st.view] && side) { e.preventDefault(); show(st.shot + (st.lang === 'ar' ? -side : side)); }
  });
  addEventListener('hashchange', () => route(true));
  route();

  /* opening moment: the title arrives broken, then gets localized */
  const h1 = $('h1');
  if (st.view === 'home' && st.lang === 'ar' && !calm && h1) {
    const s = h1.textContent; h1.setAttribute('aria-label', s); h1.textContent = broken(s);
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => setTimeout(() => {
      const w = [...s]; let n = 0;
      const id = setInterval(() => { n += 1; if (!h1.isConnected) return clearInterval(id); h1.textContent = w.slice(0, n).join('') + (n < w.length ? '\u200D' : ''); if (n >= w.length) { h1.textContent = s; h1.removeAttribute('aria-label'); clearInterval(id); } }, 55);
    }, 900));
  }
})();
