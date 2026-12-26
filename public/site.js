tailwind.config = { theme: { extend: { colors: { brand: { DEFAULT: '#d4141c', dark: '#a80f16' } }, fontFamily: { sans: ['Manrope', 'system-ui', 'sans-serif'] } } } };

/* ===== icon set: one consistent outline family (24 grid, 1.5 stroke, round caps) used instead of emoji ===== */
const IC = n => '<svg class="ic" aria-hidden="true"><use href="#i-' + n + '"/></svg>';
const EMOJI_ICON = {"📞": "phone", "📝": "form", "🏠": "home", "💻": "laptop", "👨‍👩‍👧": "users", "🕒": "clock", "📅": "calendar", "📚": "book-open", "🏆": "trophy", "📍": "map-pin", "🏫": "school", "✉️": "mail", "✉": "mail", "📱": "smartphone", "💵": "banknote", "✅": "check-circle", "🎯": "target", "🌟": "star", "💳": "credit-card", "⏳": "hourglass", "⚠️": "alert-triangle", "⚠": "alert-triangle", "✨": "sparkle"};
const ICON_NAMES = ["phone", "form", "mail", "map-pin", "smartphone", "banknote", "credit-card", "book-open", "laptop", "users", "home", "school", "trophy", "target", "star", "sparkle", "graduation-cap", "lightbulb", "award", "trending-up", "shield-check", "heart", "message", "pencil", "clock", "calendar", "hourglass", "check-circle", "check", "alert-triangle", "sun", "moon", "menu", "x", "expand"];
const featIconName = v => ICON_NAMES.includes(v) ? v : (EMOJI_ICON[v] || '');
const featIcon = v => { const n = featIconName(v); return n ? IC(n) : String(v || '').replace(/[<>&"]/g, ''); };
/* ---------- full width: every page uses the whole screen ---------- */
(function () {
  const st = document.createElement('style'); st.id = 'sl-wide-css';
  st.textContent = [
    '.max-w-\\[1600px\\],main.max-w-7xl,main.max-w-6xl,main.max-w-4xl,header .max-w-7xl,header .max-w-6xl,div.max-w-5xl,div.max-w-3xl{max-width:none!important}',
    '@media (min-width:1024px){.lg\\:px-12{padding-left:2rem!important;padding-right:2rem!important}}',
    '@media (min-width:1280px){div.max-w-5xl.md\\:grid-cols-2{grid-template-columns:repeat(4,minmax(0,1fr))}#list.sm\\:grid-cols-3{grid-template-columns:repeat(6,minmax(0,1fr))}}',
    '#slider{max-height:calc(100vh - 4rem)!important}'
  ].join('');
  document.head.appendChild(st);
})();
(function () {
  const st = document.createElement('style'); st.id = 'sl-ic-css';
  st.textContent = '.ic{display:inline-block;width:1.15em;height:1.15em;flex:none;vertical-align:-.2em;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round;overflow:visible}'
    + '.f5-badge .ic{width:1.35rem;height:1.35rem;color:#d4141c;vertical-align:0}.f5-big .ic{width:4.4rem;height:4.4rem;color:#d4141c;stroke-width:1.25;vertical-align:0}.f5-tag .ic{width:12px;height:12px;vertical-align:-2px}';
  (document.head || document.documentElement).appendChild(st);
  const sp = document.createElement('div');
  sp.setAttribute('aria-hidden', 'true'); sp.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
  sp.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0"><symbol id="i-phone" viewBox="0 0 24 24"><path d="M7.6 3.5h2.5l1.4 3.7-1.8 1.3a11.6 11.6 0 0 0 5.4 5.4l1.3-1.8 3.7 1.4v2.5a2 2 0 0 1-2.1 2C10.6 17.6 6.4 13.4 5.6 5.6a2 2 0 0 1 2-2.1z"/></symbol><symbol id="i-form" viewBox="0 0 24 24"><path d="M14 3.5H7.5a1.5 1.5 0 0 0-1.5 1.5v14A1.5 1.5 0 0 0 7.5 20.5h4M14 3.5 18 7.5V10M14 3.5V7.5H18M9 11.5h5M9 15h2.5"/><path d="m13.5 20.5.5-2.6 5.4-5.4a1.3 1.3 0 0 1 1.9 1.9l-5.4 5.4z"/></symbol><symbol id="i-mail" viewBox="0 0 24 24"><rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="m4.5 7.5 7.5 5.5 7.5-5.5"/></symbol><symbol id="i-map-pin" viewBox="0 0 24 24"><path d="M12 20.5s-6-5.2-6-10.2a6 6 0 0 1 12 0c0 5-6 10.2-6 10.2z"/><circle cx="12" cy="10.3" r="2.2"/></symbol><symbol id="i-smartphone" viewBox="0 0 24 24"><rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 17.5h2"/></symbol><symbol id="i-banknote" viewBox="0 0 24 24"><rect x="3" y="6.5" width="18" height="11" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6.5 12h.01M17.5 12h.01"/></symbol><symbol id="i-credit-card" viewBox="0 0 24 24"><rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3 10h18M6.5 15h3.5"/></symbol><symbol id="i-book-open" viewBox="0 0 24 24"><path d="M12 6.5C10.2 5.2 7.4 4.6 4 5v13c3.4-.4 6.2.2 8 1.5 1.8-1.3 4.6-1.9 8-1.5V5c-3.4-.4-6.2.2-8 1.5zM12 6.5v13"/></symbol><symbol id="i-laptop" viewBox="0 0 24 24"><rect x="5" y="5.5" width="14" height="9.5" rx="1.5"/><path d="M3 19h18"/></symbol><symbol id="i-users" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0"/><path d="M15.5 5.3a3 3 0 0 1 0 5.4M17.5 14.2a5.5 5.5 0 0 1 3 4.8"/></symbol><symbol id="i-home" viewBox="0 0 24 24"><path d="m4 11 8-6.5 8 6.5M6 9.5V19.5h12V9.5M10 19.5v-5h4v5"/></symbol><symbol id="i-school" viewBox="0 0 24 24"><path d="M3.5 9.5 12 4l8.5 5.5zM5.5 9.5v11M18.5 9.5v11M3.5 20.5h17M10 20.5V16h4v4.5M12 12.3h.01"/></symbol><symbol id="i-trophy" viewBox="0 0 24 24"><path d="M8 4h8v5.2a4 4 0 0 1-8 0zM8 6H5v1.5a3 3 0 0 0 3 3M16 6h3v1.5a3 3 0 0 1-3 3M12 13.2V17M9 20h6M10.5 17h3V20"/></symbol><symbol id="i-target" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><path d="M12 12h.01"/></symbol><symbol id="i-star" viewBox="0 0 24 24"><path d="m12 3.8 2.5 5.1 5.6.8-4 3.9.9 5.6-5-2.6-5 2.6.9-5.6-4-3.9 5.6-.8z"/></symbol><symbol id="i-sparkle" viewBox="0 0 24 24"><path d="M10 4.5c.6 3.6 2 5 5.5 5.5-3.5.5-4.9 1.9-5.5 5.5-.6-3.6-2-5-5.5-5.5C8 9.5 9.4 8.1 10 4.5zM18.5 14.5c.3 1.8 1 2.5 2.5 2.8-1.5.3-2.2 1-2.5 2.7-.3-1.7-1-2.4-2.5-2.7 1.5-.3 2.2-1 2.5-2.8z"/></symbol><symbol id="i-graduation-cap" viewBox="0 0 24 24"><path d="m2.5 9.5 9.5-4.5 9.5 4.5-9.5 4.5zM6.5 11.5v4.5c0 1.2 2.5 2.5 5.5 2.5s5.5-1.3 5.5-2.5v-4.5M21.5 9.5V15"/></symbol><symbol id="i-lightbulb" viewBox="0 0 24 24"><path d="M9.5 17.5h5M10.5 20.5h3M12 3.5a5.5 5.5 0 0 0-3.4 9.8c.6.5.9 1.2.9 2v.2h5v-.2c0-.8.3-1.5.9-2A5.5 5.5 0 0 0 12 3.5z"/></symbol><symbol id="i-award" viewBox="0 0 24 24"><circle cx="12" cy="9" r="5.5"/><path d="m9 13.8-1.5 6.2 4.5-2.3 4.5 2.3-1.5-6.2"/></symbol><symbol id="i-trending-up" viewBox="0 0 24 24"><path d="M3.5 17 9.5 11l3.5 3.5L20.5 7M15 7h5.5v5.5"/></symbol><symbol id="i-shield-check" viewBox="0 0 24 24"><path d="M12 3.5 5 6v5.5c0 4.4 3 7.6 7 9 4-1.4 7-4.6 7-9V6zM9 12l2.2 2.2L15.2 10"/></symbol><symbol id="i-heart" viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z"/></symbol><symbol id="i-message" viewBox="0 0 24 24"><path d="M4 5.5h16v11H12l-4.5 3.5v-3.5H4z"/></symbol><symbol id="i-pencil" viewBox="0 0 24 24"><path d="m4.5 19.5.8-3.8L16.5 4.5a2 2 0 0 1 3 3L8.3 18.7zM14.5 6.5l3 3"/></symbol><symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.2V12l3.2 2"/></symbol><symbol id="i-calendar" viewBox="0 0 24 24"><rect x="3.5" y="5.5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3.5v4M16 3.5v4"/></symbol><symbol id="i-hourglass" viewBox="0 0 24 24"><path d="M7 3.5h10M7 20.5h10M8 3.5c0 4.2 4 5 4 8.5s-4 4.3-4 8.5M16 3.5c0 4.2-4 5-4 8.5s4 4.3 4 8.5"/></symbol><symbol id="i-check-circle" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="m8.3 12.2 2.4 2.4 5-5.2"/></symbol><symbol id="i-check" viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></symbol><symbol id="i-alert-triangle" viewBox="0 0 24 24"><path d="M12 4 3 19.5h18zM12 10v4.3M12 17h.01"/></symbol><symbol id="i-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3.8"/><path d="M12 3.5v2M12 18.5v2M3.5 12h2M18.5 12h2M6 6l1.4 1.4M16.6 16.6 18 18M6 18l1.4-1.4M16.6 7.4 18 6"/></symbol><symbol id="i-moon" viewBox="0 0 24 24"><path d="M19.5 14.2A7.8 7.8 0 0 1 9.8 4.5a7.8 7.8 0 1 0 9.7 9.7z"/></symbol><symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></symbol><symbol id="i-x" viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></symbol><symbol id="i-expand" viewBox="0 0 24 24"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/></symbol></svg>';
  const put = () => (document.body || document.documentElement).insertBefore(sp, (document.body || document.documentElement).firstChild);
  document.body ? put() : document.addEventListener('DOMContentLoaded', put);
})();
/* ===================== SL-UI: dark/light theme + EN/বাং language ===================== */
(function () {
  if (/\/admin(\.html)?\/?$/.test(location.pathname)) return;           // staff panel stays English + light
  const store = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; };
  const root = document.documentElement;
  const mqDark = window.matchMedia('(prefers-color-scheme: dark)');

  /* ---------- theme ---------- */
  let theme = store('sl_theme');                                           // 'light' (default) | 'dark' (only if the visitor picked it)
  const isDark = () => theme === 'dark';                                   // light unless the visitor chose dark
  const css = document.createElement('style');
  css.id = 'sl-ui-css';
  css.textContent = `
.sl-sw{display:inline-flex;align-items:center;gap:.4rem}
.sl-sw .seg{display:inline-flex;border:1px solid #d4d4d4;border-radius:9999px;overflow:hidden;font-size:12px;font-weight:700;line-height:1}
.sl-sw .seg button{padding:.45rem .65rem;background:transparent;color:inherit;cursor:pointer}
.sl-sw .seg button.on{background:#d4141c;color:#fff}
.sl-sw .lone{display:none;height:2rem;padding:0 .65rem;border:1px solid #d4d4d4;border-radius:9999px;font-size:12px;font-weight:700;background:transparent;color:inherit;cursor:pointer}
@media(max-width:639px){.sl-sw .seg{display:none}.sl-sw .lone{display:inline-block}}
.sl-sw .tbtn{width:2rem;height:2rem;border:1px solid #d4d4d4;border-radius:9999px;display:grid;place-items:center;font-size:15px;line-height:1;cursor:pointer;background:transparent}
.sl-float{position:fixed;right:.75rem;bottom:.75rem;z-index:60;padding:.35rem;border-radius:9999px;background:#fff;box-shadow:0 6px 20px rgba(0,0,0,.18)}
html.i18n-wait body{opacity:0}
html[lang=bn] body{font-family:'Hind Siliguri','Manrope',system-ui,sans-serif}
html[lang=bn] *{letter-spacing:normal!important}
html[lang=bn] h1,html[lang=bn] h2,html[lang=bn] h3,html[lang=bn] .leading-tight{line-height:1.4}
html[lang=bn] .bn-cap{display:none}
/* class feature cards (What students get) */
@keyframes f5in{from{opacity:0;transform:translateY(32px) scale(.96)}to{opacity:1;transform:none}}
@keyframes f5kb{from{transform:scale(1)}to{transform:scale(1.08)}}
@keyframes f5shine{to{transform:translateX(120%)}}
@keyframes f5bob{50%{transform:translateY(-5px)}}
@keyframes f5pulse{0%,100%{box-shadow:0 0 0 0 rgba(245,158,11,.6)}50%{box-shadow:0 0 0 8px rgba(245,158,11,0)}}
.f5{opacity:0;transition:transform .3s,box-shadow .3s,border-color .3s}
.f5.in{opacity:1;animation:f5in .8s cubic-bezier(.2,.8,.2,1) var(--d,0ms) backwards}
.f5:hover{transform:translateY(-6px);box-shadow:0 18px 40px -18px rgba(212,20,28,.45);border-color:#d4141c}
.f5-img{aspect-ratio:16/9;background:#fdf0dc;cursor:zoom-in}
.f5-img img{width:100%;height:100%;object-fit:cover;display:block}
.f5.in .f5-img img{animation:f5kb 10s ease-in-out infinite alternate}
.f5-img::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(110deg,transparent 35%,rgba(255,255,255,.6) 50%,transparent 65%);transform:translateX(-120%)}
.f5.in .f5-img::after{animation:f5shine 1.3s ease calc(var(--d,0ms) + 700ms) 1 both}
.f5-badge{position:absolute;left:.6rem;bottom:.6rem;width:2.5rem;height:2.5rem;border-radius:9999px;background:#fff;display:grid;place-items:center;font-size:1.3rem;box-shadow:0 4px 12px rgba(0,0,0,.25);animation:f5bob 3s ease-in-out infinite}
.f5-tag{position:absolute;left:.6rem;top:.6rem;z-index:1;background:#f59e0b;color:#fff;font-weight:800;font-size:11px;padding:.3rem .65rem;border-radius:9999px;animation:f5pulse 2s ease-in-out infinite}
.f5-noimg{display:grid;place-items:center;cursor:default;background:linear-gradient(135deg,#fff1e0,#ffe0e3 55%,#ffd2d6)}
.f5-noimg::before{content:"";position:absolute;width:11rem;height:11rem;border-radius:9999px;background:rgba(212,20,28,.08);right:-2rem;top:-3rem}
.f5-big{position:relative;font-size:4.2rem;line-height:1;animation:f5bob 3.2s ease-in-out infinite;filter:drop-shadow(0 8px 10px rgba(0,0,0,.15))}
.fbn{display:none}
html[lang=bn] .has-bn .fbn{display:inline}
html[lang=bn] .has-bn .fen{display:none}
/* dark theme: re-colours the light-mode utility classes the site already uses */
html.dark{color-scheme:dark}
html.dark body{background:#0e0e10;color:#ededee}
html.dark .bg-neutral-50{background-color:#0e0e10}
html.dark .bg-white:not(.text-brand){background-color:#19191c}
html.dark .sl-float{background:#19191c}
html.dark .bg-neutral-100{background-color:#141416}
html.dark .bg-neutral-200{background-color:#2a2a2e}
html.dark .bg-red-50{background-color:rgba(212,20,28,.16)}
html.dark .bg-red-100{background-color:rgba(212,20,28,.22)}
html.dark .text-neutral-900,html.dark .text-neutral-800{color:#f2f2f3}
html.dark .text-slate-800{color:#e6e6e8}
html.dark .text-neutral-700{color:#d2d2d6}
html.dark .text-neutral-600{color:#b4b4ba}
html.dark .text-neutral-500,html.dark .text-slate-500{color:#9a9aa2}
html.dark .text-neutral-300{color:#55555c}
html.dark .text-brand:not([class*="bg-white"]){color:#ff5d63}
html.dark :is(.border,.border-t,.border-b,.border-l,.border-r,.border-2,.border-4):not([class*="border-white"]):not([class~="border-brand"]):not([class*="border-neutral"]):not([class*="border-green"]):not([class*="border-red"]){border-color:#2c2c31}
html.dark .border-neutral-300,html.dark .sl-sw .seg,html.dark .sl-sw .lone,html.dark .sl-sw .tbtn{border-color:#3b3b41}
html.dark .hover\\:border-brand:hover,html.dark .why-card:hover,html.dark .stat-card:hover,html.dark .f5:hover{border-color:#d4141c!important}
html.dark .bg-green-100{background-color:rgba(34,197,94,.16)}
html.dark .text-green-800{color:#86efac}
html.dark .border-green-300{border-color:rgba(34,197,94,.45)}
html.dark .text-red-800{color:#fca5a5}
html.dark .border-red-300{border-color:rgba(239,68,68,.45)}
html.dark .text-red-600{color:#f87171}
html.dark input,html.dark select,html.dark textarea{background-color:#19191c;color:#ededee}
html.dark #whyDots button:not(.on){background:#3b3b41}
`;
  (document.head || root).appendChild(css);
  const paintTheme = () => { root.classList.toggle('dark', isDark()); syncSwitch(); };
  function setTheme(t) { theme = t; store('sl_theme', t); paintTheme(); }

  /* ---------- language ---------- */
  let lang = store('sl_lang') === 'bn' ? 'bn' : 'en';
  if (lang === 'bn') { root.lang = 'bn'; root.classList.add('i18n-wait'); setTimeout(() => root.classList.remove('i18n-wait'), 2500); }

/*I18N-START*/
  const BND = '০১২৩৪৫৬৭৮৯';
  const bnDigits = s => s.replace(/\d/g, d => BND[d]);
  const BN = {
    /* header / footer / shared */
    'Student Login': 'স্টুডেন্ট লগইন', 'Home': 'হোম', 'About Us': 'আমাদের সম্পর্কে', 'Batch Schedule': 'ব্যাচ সময়সূচি', 'Fees': 'ফি', 'Contact': 'যোগাযোগ',
    'Be smart. Smart people can change the nation.': 'স্মার্ট হও। স্মার্টরাই পারে জাতিকে বদলে দিতে।',
    'Facebook': 'ফেসবুক', 'WhatsApp': 'হোয়াটসঅ্যাপ', 'Useful links': 'দরকারি লিংক', 'Classes': 'ক্লাসসমূহ', 'Admin Login': 'অ্যাডমিন লগইন',
    'Opposite Ansar Camp, Gopalganj Sadar, Gopalganj': 'আনসার ক্যাম্পের বিপরীতে, গোপালগঞ্জ সদর, গোপালগঞ্জ',
    'Menu': 'মেনু', 'Breadcrumb': 'ব্রেডক্রাম্ব', 'Other classes': 'অন্যান্য ক্লাস', 'Language': 'ভাষা',
    'Previous slide': 'আগের স্লাইড', 'Next slide': 'পরের স্লাইড', 'Previous': 'আগেরটি', 'Next': 'পরেরটি', 'Close': 'বন্ধ করুন', 'Enlarged picture': 'বড় ছবি',
    /* home */
    'Smart Learning BD · Coaching Centre in Gopalganj': 'স্মার্ট লার্নিং বিডি · গোপালগঞ্জের কোচিং সেন্টার',
    'Smart people can change the nation.': 'স্মার্টরাই পারে জাতিকে বদলে দিতে।',
    'SMART LEARNING is a trusted coaching centre in Gopalganj for Class 4 to 10 – all subjects, regular exams and personal guidance, Saturday to Thursday.': 'স্মার্ট লার্নিং গোপালগঞ্জের একটি বিশ্বস্ত কোচিং সেন্টার – ক্লাস 4 থেকে 10 পর্যন্ত সব বিষয়, নিয়মিত পরীক্ষা ও ব্যক্তিগত দিকনির্দেশনা, শনিবার থেকে বৃহস্পতিবার।',
    'Call to admit': 'ভর্তি হতে কল করুন', 'See offer fees': 'অফার ফি দেখুন',
    'ভর্তি চলছে · ADMISSION OPEN': 'ভর্তি চলছে · এখনই যোগ দিন',
    'Admission is open': 'ভর্তি চলছে', 'with offer fees': 'অফার ফি-তে',
    'Class 4 to 10 · All subjects · Saturday – Thursday. Reserve your child’s seat today.': 'ক্লাস 4 থেকে 10 · সব বিষয় · শনিবার – বৃহস্পতিবার। আজই আপনার সন্তানের আসন নিশ্চিত করুন।',
    'Monthly offer fee': 'মাসিক অফার ফি', '/ month': '/ মাস', 'regular ·': 'সাধারণ ফি ·', 'save ৳': 'সাশ্রয় ৳',
    'Call now': 'এখনই কল করুন', 'See all fees ›': 'সব ফি দেখুন ›', 'SAVE': 'সাশ্রয়', 'EVERY MONTH': 'প্রতি মাসে',
    'All subjects': 'সব বিষয়', 'Weekly & Monthly Exams': 'সাপ্তাহিক ও মাসিক পরীক্ষা', 'Saturday – Thursday': 'শনিবার – বৃহস্পতিবার',
    'One place for every class from 4 to 10': 'ক্লাস 4 থেকে 10 পর্যন্ত সবার জন্য এক ঠিকানা',
    'Why SMART LEARNING?': 'কেন স্মার্ট লার্নিং?',
    'Swipe ← → to see more · tap a card to enlarge': 'আরও দেখতে ← → সোয়াইপ করুন · বড় করতে কার্ডে ট্যাপ করুন',
    'Taught by trained engineering graduates, from Class 4 to 10.': 'ক্লাস 4 থেকে 10 পর্যন্ত প্রশিক্ষিত ইঞ্জিনিয়ারিং গ্র্যাজুয়েটদের পাঠদান।',
    'Fixed timings': 'নির্ধারিত সময়সূচি', 'Saturday to Thursday, with a set time for every class.': 'শনিবার থেকে বৃহস্পতিবার, প্রতিটি ক্লাসের জন্য নির্দিষ্ট সময়।',
    'Regular exams': 'নিয়মিত পরীক্ষা', 'Weekly and monthly exams, with a merit position for every student.': 'সাপ্তাহিক ও মাসিক পরীক্ষা, প্রতিটি শিক্ষার্থীর জন্য মেধাক্রম।',
    'Online lecture sheets': 'অনলাইন লেকচার শিট', 'Lecture sheets and exam papers for your class, anytime.': 'আপনার ক্লাসের লেকচার শিট ও পরীক্ষার প্রশ্ন, যখন খুশি।',
    'Parent updates': 'অভিভাবকদের জন্য আপডেট', 'Check results and monthly fee status anytime.': 'যেকোনো সময় ফলাফল ও মাসিক ফি-র অবস্থা দেখুন।',
    'Affordable fees': 'সাশ্রয়ী ফি', 'Low monthly fees with a running offer.': 'চলমান অফারসহ কম মাসিক ফি।',
    'Home Tutor Service': 'হোম টিউটর সার্ভিস', 'Skilled & trustworthy': 'দক্ষ ও বিশ্বস্ত', 'home tutors': 'হোম টিউটর', 'for your child': 'আপনার সন্তানের জন্য',
    'Prefer learning at home? We provide the best home tutors for Class 4 to 10, matched to your child’s class, subjects and needs.': 'বাসায় পড়াতে চান? ক্লাস 4 থেকে 10 পর্যন্ত আপনার সন্তানের ক্লাস, বিষয় ও প্রয়োজন অনুযায়ী আমরা সেরা হোম টিউটর দিই।',
    'Skilled, trustworthy tutors for every subject': 'প্রতিটি বিষয়ের জন্য দক্ষ ও বিশ্বস্ত টিউটর',
    'Matched to your child’s class and learning needs': 'আপনার সন্তানের ক্লাস ও শেখার প্রয়োজন অনুযায়ী নির্বাচিত',
    'Regular progress updates for parents': 'অভিভাবকদের জন্য নিয়মিত অগ্রগতির আপডেট', 'Comfortable lessons at your own home': 'নিজের বাসায় আরামদায়ক পাঠ',
    'Request a home tutor': 'হোম টিউটরের জন্য অনুরোধ করুন', 'WhatsApp us': 'হোয়াটসঅ্যাপ করুন',
    'Meet our teachers': 'আমাদের শিক্ষকদের সাথে পরিচিত হোন', 'About us ›': 'আমাদের সম্পর্কে ›',
    'Loading…': 'লোড হচ্ছে…', 'Notice Board': 'নোটিশ বোর্ড', 'Loading notices…': 'নোটিশ লোড হচ্ছে…', 'No notices right now.': 'এখন কোনো নোটিশ নেই।',
    'Could not load notices.': 'নোটিশ লোড করা যায়নি।', 'Teachers will be listed soon.': 'শিক্ষকদের তালিকা শীঘ্রই আসছে।', 'Could not load teachers.': 'শিক্ষকদের তালিকা লোড করা যায়নি।',
    'BSc in Textile Engineering (WPE)': 'বিএসসি ইন টেক্সটাইল ইঞ্জিনিয়ারিং (WPE)', 'Gopalganj Textile Engineering College': 'গোপালগঞ্জ টেক্সটাইল ইঞ্জিনিয়ারিং কলেজ',
    'Frequently asked questions': 'সাধারণ জিজ্ঞাসা',
    'What is Smart Learning BD?': 'স্মার্ট লার্নিং বিডি কী?',
    'SMART LEARNING (Smart Learning BD) is a coaching centre in Gopalganj Sadar, Gopalganj, for students of Class 4 to 10. We teach all subjects from Saturday to Thursday, with weekly and monthly exams.': 'স্মার্ট লার্নিং (স্মার্ট লার্নিং বিডি) গোপালগঞ্জ সদরে অবস্থিত একটি কোচিং সেন্টার, যেখানে ক্লাস 4 থেকে 10 পর্যন্ত শিক্ষার্থীরা পড়ে। আমরা শনিবার থেকে বৃহস্পতিবার সব বিষয় পড়াই, সাথে সাপ্তাহিক ও মাসিক পরীক্ষা।',
    'Where is the Smart Learning coaching centre in Gopalganj?': 'গোপালগঞ্জে স্মার্ট লার্নিং কোচিং সেন্টার কোথায়?',
    'Find us Opposite Ansar Camp, Gopalganj Sadar, Gopalganj. Call 01624-676835 (WhatsApp also available) or 01964-317562 (calls only).': 'আমাদের খুঁজে পাবেন আনসার ক্যাম্পের বিপরীতে, গোপালগঞ্জ সদর, গোপালগঞ্জে। কল করুন 01624-676835 (হোয়াটসঅ্যাপও আছে) অথবা 01964-317562 (শুধু কলের জন্য)।',
    'Which classes and subjects does Smart Learning teach?': 'স্মার্ট লার্নিংয়ে কোন কোন ক্লাস ও বিষয় পড়ানো হয়?',
    'We teach Class 4, 5, 6, 7 and 8, and Class 9 and Class 10 in the Science and Arts groups, in all subjects. Each class has its own page with timing, fees and details.': 'আমরা ক্লাস 4, 5, 6, 7 ও 8 এবং বিজ্ঞান ও মানবিক বিভাগসহ ক্লাস 9 ও ক্লাস 10-এর সব বিষয় পড়াই। প্রতিটি ক্লাসের আলাদা পেজে সময়, ফি ও বিস্তারিত দেওয়া আছে।',
    'What is the monthly fee at Smart Learning?': 'স্মার্ট লার্নিংয়ে মাসিক ফি কত?',
    'Offer fees start from ৳800 per month for Class 4–5. Fees depend on the class, and Class 9 and Class 10 have separate fees for Science and for Arts. Please see our Fees page for the current list.': 'অফার ফি ক্লাস 4–5-এর জন্য মাসে ৳800 থেকে শুরু। ফি ক্লাস অনুযায়ী আলাদা, আর ক্লাস 9 ও 10-এ বিজ্ঞান ও মানবিক বিভাগের ফি আলাদা। বর্তমান তালিকার জন্য আমাদের ফি পেজ দেখুন।',
    'Is Smart Learning the top coaching centre in Gopalganj?': 'স্মার্ট লার্নিং কি গোপালগঞ্জের সেরা কোচিং সেন্টার?',
    'We let parents and students decide. Families choose us for our experienced teachers who are B.Sc engineering students, regular weekly and monthly exams, online lecture sheets and result tracking, and affordable fees. Call or visit us and ask about a demo class to see for yourself.': 'সিদ্ধান্তটা আমরা অভিভাবক ও শিক্ষার্থীদের হাতেই ছেড়ে দিই। অভিজ্ঞ বিএসসি ইঞ্জিনিয়ারিং শিক্ষার্থী শিক্ষক, নিয়মিত সাপ্তাহিক ও মাসিক পরীক্ষা, অনলাইন লেকচার শিট ও ফলাফল ট্র্যাকিং এবং সাশ্রয়ী ফি-র কারণে পরিবারগুলো আমাদের বেছে নেয়। কল করুন বা সরাসরি এসে ডেমো ক্লাসের কথা জিজ্ঞাসা করুন, নিজেই দেখে নিন।',
    'Does Smart Learning provide home tutors in Gopalganj?': 'স্মার্ট লার্নিং কি গোপালগঞ্জে হোম টিউটর দেয়?',
    'Yes. We provide skilled and trustworthy home tutors for Class 4 to 10, matched to your child’s class and needs. Call us to request one.': 'হ্যাঁ। ক্লাস 4 থেকে 10 পর্যন্ত আপনার সন্তানের ক্লাস ও প্রয়োজন অনুযায়ী আমরা দক্ষ ও বিশ্বস্ত হোম টিউটর দিই। অনুরোধ করতে আমাদের কল করুন।',
    'How can I admit my child to Smart Learning?': 'আমার সন্তানকে কীভাবে স্মার্ট লার্নিংয়ে ভর্তি করাব?',
    'Call or WhatsApp 01624-676835, call 01964-317562, or visit us in Gopalganj Sadar. Tell us the class and we will confirm the batch time and the monthly fee.': 'কল বা হোয়াটসঅ্যাপ করুন 01624-676835 নম্বরে, কল করুন 01964-317562 নম্বরে, কিংবা গোপালগঞ্জ সদরে সরাসরি আসুন। ক্লাসটি জানান, আমরা ব্যাচের সময় ও মাসিক ফি নিশ্চিত করব।',
    'Contact us': 'যোগাযোগ করুন', 'Phone': 'ফোন', 'WhatsApp available on 01624-676835 only': 'শুধু 01624-676835 নম্বরে হোয়াটসঅ্যাপ আছে', 'Visit our Facebook page': 'আমাদের ফেসবুক পেজে যান', 'Email': 'ইমেইল', 'Address': 'ঠিকানা',
    'Smart Learning in numbers': 'সংখ্যায় স্মার্ট লার্নিং', '1+ year of trust': '1+ বছরের আস্থা', '30+ students taught': '30+ শিক্ষার্থী পড়ানো হয়েছে', '4 expert teachers': '4 জন দক্ষ শিক্ষক',
    '7 classes, Class 4 to 10': '7টি ক্লাস, ক্লাস 4 থেকে 10', 'Bars rising step by step, showing growth': 'ধাপে ধাপে উঠতে থাকা বার, প্রবৃদ্ধি বোঝাচ্ছে',
    /* about */
    'A caring coaching centre in Gopalganj for Classes 4 to 10.': 'ক্লাস 4 থেকে 10 পর্যন্ত গোপালগঞ্জের একটি যত্নশীল কোচিং সেন্টার।',
    'OUR MISSION': 'আমাদের লক্ষ্য', 'OUR VISION': 'আমাদের স্বপ্ন',
    'To give every student from Class 4 to 10 clear concepts, a disciplined study habit and personal care from teachers, at a fee that families in our area can afford.': 'ক্লাস 4 থেকে 10-এর প্রতিটি শিক্ষার্থীকে পরিষ্কার ধারণা, শৃঙ্খলাবদ্ধ পড়ার অভ্যাস এবং শিক্ষকদের ব্যক্তিগত যত্ন দেওয়া — আমাদের এলাকার পরিবারগুলোর সামর্থ্যের মধ্যে ফি-তে।',
    'To grow a generation of smart, honest and confident learners who will change the nation, just as our motto says: be smart, because smart people can change the nation.': 'এমন একটি প্রজন্ম গড়ে তোলা, যারা স্মার্ট, সৎ ও আত্মবিশ্বাসী শিক্ষার্থী হয়ে জাতিকে বদলে দেবে — ঠিক আমাদের মূলমন্ত্রের মতো: স্মার্ট হও, কারণ স্মার্টরাই পারে জাতিকে বদলে দিতে।',
    'Our journey': 'আমাদের পথচলা',
    'SMART LEARNING has run successfully for one year. In that time we have taught over 30 students, built a team of 4 dedicated teachers, and moved results, lecture sheets and fee records online so that parents always stay informed.': 'স্মার্ট লার্নিং সফলভাবে এক বছর পূর্ণ করেছে। এই সময়ে আমরা 30 জনেরও বেশি শিক্ষার্থীকে পড়িয়েছি, 4 জন নিবেদিত শিক্ষকের একটি দল গড়েছি, এবং ফলাফল, লেকচার শিট ও ফি-র হিসাব অনলাইনে এনেছি, যাতে অভিভাবকরা সবসময় অবগত থাকেন।',
    'The beginning': 'শুরুর কথা', 'We opened our doors in Gopalganj with a simple goal: no student should be left behind.': 'আমরা গোপালগঞ্জে একটি সহজ লক্ষ্য নিয়ে যাত্রা শুরু করি: কোনো শিক্ষার্থী যেন পিছিয়ে না থাকে।',
    'One year of growth': 'এক বছরের অগ্রগতি', 'Over 30 students learned with us through regular classes, weekly exams and personal attention.': '30 জনেরও বেশি শিক্ষার্থী নিয়মিত ক্লাস, সাপ্তাহিক পরীক্ষা ও ব্যক্তিগত যত্নের মাধ্যমে আমাদের সাথে শিখেছে।',
    'Today': 'আজকের দিনে', 'Seven classes (4 – 10), all subjects, Saturday to Thursday, with an online student portal.': 'সাতটি ক্লাস (4 – 10), সব বিষয়, শনিবার থেকে বৃহস্পতিবার, সাথে অনলাইন স্টুডেন্ট পোর্টাল।',
    /* fees + schedule */
    'Monthly Fees': 'মাসিক ফি', 'Offer fees are running now. Call to confirm and admit.': 'এখন অফার ফি চলছে। নিশ্চিত করতে ও ভর্তি হতে কল করুন।',
    'Quick filter:': 'দ্রুত ফিল্টার:', 'All classes': 'সব ক্লাস', 'Fees are per month. For admission or any question, call us.': 'ফি মাসিক। ভর্তি বা যেকোনো প্রশ্নের জন্য আমাদের কল করুন।',
    'All subjects · Saturday – Thursday': 'সব বিষয় · শনিবার – বৃহস্পতিবার', 'Regular': 'সাধারণ ফি', 'per month · offer fee': 'প্রতি মাস · অফার ফি',
    'Choose your class:': 'আপনার ক্লাস বেছে নিন:', 'Morning batch': 'সকালের ব্যাচ', 'Evening batch': 'বিকালের ব্যাচ', 'Morning': 'সকাল', 'Evening': 'বিকাল',
    'Fees are per month. Call us to confirm the current offer.': 'ফি মাসিক। বর্তমান অফার নিশ্চিত করতে আমাদের কল করুন।',
    /* class pages */
    'Smart Learning BD · Gopalganj': 'স্মার্ট লার্নিং বিডি · গোপালগঞ্জ',
    'TIME': 'সময়', 'BATCH': 'ব্যাচ', 'CLASS DAYS': 'ক্লাসের দিন', 'OFFER FEE FROM': 'অফার ফি শুরু', 'Sat – Thu': 'শনি – বৃহ',
    'Every student gets weekly and monthly exams with a merit position, lecture sheets and exam papers online for their class, and parents can check results and monthly fee status anytime through the student portal.': 'প্রতিটি শিক্ষার্থী সাপ্তাহিক ও মাসিক পরীক্ষা ও মেধাক্রম পায়, নিজের ক্লাসের লেকচার শিট ও পরীক্ষার প্রশ্ন অনলাইনে পায়, আর অভিভাবকরা স্টুডেন্ট পোর্টালের মাধ্যমে যেকোনো সময় ফলাফল ও মাসিক ফি-র অবস্থা দেখতে পারেন।',
    'Class 4 is where good study habits begin. At SMART LEARNING we keep learning joyful, with simple explanations, plenty of practice and gentle attention for every child, so reading, writing and number skills grow step by step in all subjects.': 'ক্লাস 4 হলো ভালো পড়ার অভ্যাস গড়ার সময়। স্মার্ট লার্নিংয়ে আমরা শেখাকে আনন্দময় রাখি—সহজ ব্যাখ্যা, প্রচুর অনুশীলন এবং প্রতিটি শিশুর প্রতি কোমল মনোযোগের মাধ্যমে সব বিষয়ে পড়া, লেখা ও গণনার দক্ষতা ধাপে ধাপে বাড়ে।',
    'Class 5 strengthens the basics and prepares children confidently for Class 6. Daily practice, regular tests and caring teachers help every student build a steady study habit in all subjects.': 'ক্লাস 5 মৌলিক ভিত্তি মজবুত করে এবং শিশুদের আত্মবিশ্বাসের সাথে ক্লাস 6-এর জন্য প্রস্তুত করে। প্রতিদিনের অনুশীলন, নিয়মিত পরীক্ষা ও যত্নশীল শিক্ষকদের সহায়তায় প্রতিটি শিক্ষার্থী সব বিষয়ে নিয়মিত পড়ার অভ্যাস গড়ে তোলে।',
    'Class 6 is a big step into secondary school, with more subjects and deeper concepts. Our teachers explain every chapter clearly and help students organise their study so the new workload feels easy.': 'ক্লাস 6 মাধ্যমিক স্তরে একটি বড় পদক্ষেপ—বিষয় বেশি, ধারণাও গভীর। আমাদের শিক্ষকরা প্রতিটি অধ্যায় পরিষ্কারভাবে বুঝিয়ে দেন এবং পড়াশোনা গুছিয়ে নিতে সাহায্য করেন, ফলে নতুন পড়ার চাপ সহজ মনে হয়।',
    'Class 7 sharpens understanding and independent thinking. Problem-solving practice in Mathematics and Science, and writing practice in Bangla and English, make students ready for the tougher years ahead.': 'ক্লাস 7-এ বোঝাপড়া ও স্বাধীন চিন্তা আরও ধারালো হয়। গণিত ও বিজ্ঞানে সমস্যা সমাধানের অনুশীলন এবং বাংলা ও ইংরেজিতে লেখার অনুশীলন শিক্ষার্থীদের সামনের কঠিন বছরগুলোর জন্য প্রস্তুত করে।',
    'Class 8 builds the strong foundation that Class 9 and SSC need. Regular tests, careful feedback and revision keep every student on track in all subjects.': 'ক্লাস 8 সেই শক্ত ভিত্তি গড়ে, যা ক্লাস 9 ও এসএসসির জন্য দরকার। নিয়মিত পরীক্ষা, যত্নসহকারে মতামত ও রিভিশন প্রতিটি শিক্ষার্থীকে সব বিষয়ে ঠিক পথে রাখে।',
    'Gentle, playful and caring. A joyful start that builds curiosity and confident reading, writing and number skills.': 'কোমল, খেলাচ্ছলে ও যত্নশীল। আনন্দময় শুরু, যা কৌতূহল এবং পড়া, লেখা ও গণনায় আত্মবিশ্বাস গড়ে তোলে।',
    'Encouraging and engaging. Strengthens basics and builds a steady habit of daily study.': 'উৎসাহব্যঞ্জক ও আকর্ষণীয়। মৌলিক ভিত্তি মজবুত করে এবং প্রতিদিন পড়ার নিয়মিত অভ্যাস গড়ে তোলে।',
    'Supportive and structured. Helps students move smoothly into higher-level subjects with clear concepts.': 'সহায়ক ও সুশৃঙ্খল। পরিষ্কার ধারণার মাধ্যমে শিক্ষার্থীদের উঁচু স্তরের বিষয়ে সহজে এগিয়ে যেতে সাহায্য করে।',
    'Focused and practical. Sharpens understanding, problem-solving and independent thinking.': 'মনোযোগী ও বাস্তবমুখী। বোঝাপড়া, সমস্যা সমাধান ও স্বাধীন চিন্তাকে ধারালো করে।',
    'Disciplined and thorough. Builds strong foundations with regular tests and careful feedback.': 'শৃঙ্খলাবদ্ধ ও পুঙ্খানুপুঙ্খ। নিয়মিত পরীক্ষা ও যত্নসহকারে মতামতের মাধ্যমে শক্ত ভিত্তি গড়ে।',
    'Rigorous and goal-oriented. Deepens Physics, Chemistry, Biology and Higher Math for the SSC years.': 'কঠোর ও লক্ষ্যমুখী। এসএসসির বছরগুলোর জন্য পদার্থবিজ্ঞান, রসায়ন, জীববিজ্ঞান ও উচ্চতর গণিতে গভীরতা আনে।',
    'Rigorous and goal-oriented. Builds strong understanding in History, Geography, Civics and Economics for the SSC years.': 'কঠোর ও লক্ষ্যমুখী। এসএসসির বছরগুলোর জন্য ইতিহাস, ভূগোল, পৌরনীতি ও অর্থনীতিতে শক্ত বোঝাপড়া গড়ে তোলে।',
    'Intensive and exam-focused. Revision and model tests in Physics, Chemistry, Biology and Higher Math for SSC success.': 'নিবিড় ও পরীক্ষামুখী। এসএসসিতে সাফল্যের জন্য পদার্থবিজ্ঞান, রসায়ন, জীববিজ্ঞান ও উচ্চতর গণিতে রিভিশন ও মডেল টেস্ট।',
    'Intensive and exam-focused. Revision and model tests in History, Geography, Civics and Economics for SSC success.': 'নিবিড় ও পরীক্ষামুখী। এসএসসিতে সাফল্যের জন্য ইতিহাস, ভূগোল, পৌরনীতি ও অর্থনীতিতে রিভিশন ও মডেল টেস্ট।',
    'Class 9 Science is the start of the SSC journey for science students. We go deep into Physics, Chemistry, Biology and Higher Math along with every other subject, with a rigorous routine and regular exam practice, so students enter Class 10 well prepared.': 'ক্লাস 9 বিজ্ঞান বিভাগ বিজ্ঞানের শিক্ষার্থীদের এসএসসি যাত্রার শুরু। কঠোর রুটিন ও নিয়মিত পরীক্ষার অনুশীলনের মাধ্যমে আমরা পদার্থবিজ্ঞান, রসায়ন, জীববিজ্ঞান ও উচ্চতর গণিতসহ প্রতিটি বিষয়ে গভীরে যাই, যাতে শিক্ষার্থীরা ভালোভাবে প্রস্তুত হয়ে ক্লাস 10-এ ওঠে।',
    'Class 9 Arts is the start of the SSC journey for arts students. We go deep into History, Geography, Civics and Economics along with every other subject, with a rigorous routine and regular exam practice, so students enter Class 10 well prepared.': 'ক্লাস 9 মানবিক বিভাগ মানবিকের শিক্ষার্থীদের এসএসসি যাত্রার শুরু। কঠোর রুটিন ও নিয়মিত পরীক্ষার অনুশীলনের মাধ্যমে আমরা ইতিহাস, ভূগোল, পৌরনীতি ও অর্থনীতিসহ প্রতিটি বিষয়ে গভীরে যাই, যাতে শিক্ষার্থীরা ভালোভাবে প্রস্তুত হয়ে ক্লাস 10-এ ওঠে।',
    'Class 10 Science is all about SSC success. Intensive revision of Physics, Chemistry, Biology and Higher Math, model tests and personal guidance help science students prepare with confidence.': 'ক্লাস 10 বিজ্ঞান বিভাগ মানেই এসএসসিতে সাফল্য। পদার্থবিজ্ঞান, রসায়ন, জীববিজ্ঞান ও উচ্চতর গণিতের নিবিড় রিভিশন, মডেল টেস্ট ও ব্যক্তিগত দিকনির্দেশনা বিজ্ঞানের শিক্ষার্থীদের আত্মবিশ্বাসের সাথে প্রস্তুতি নিতে সাহায্য করে।',
    'Class 10 Arts is all about SSC success. Intensive revision of History, Geography, Civics and Economics, model tests and personal guidance help arts students prepare with confidence.': 'ক্লাস 10 মানবিক বিভাগ মানেই এসএসসিতে সাফল্য। ইতিহাস, ভূগোল, পৌরনীতি ও অর্থনীতির নিবিড় রিভিশন, মডেল টেস্ট ও ব্যক্তিগত দিকনির্দেশনা মানবিকের শিক্ষার্থীদের আত্মবিশ্বাসের সাথে প্রস্তুতি নিতে সাহায্য করে।',
    'Primary Scholarship Exam preparation': 'প্রাথমিক বৃত্তি পরীক্ষার প্রস্তুতি',
    'Focused, step-by-step preparation with realistic demo exams for the Primary Scholarship Exam, so students face it with confidence.': 'প্রাথমিক বৃত্তি পরীক্ষার জন্য লক্ষ্যভিত্তিক, ধাপে ধাপে প্রস্তুতি ও বাস্তবসম ডেমো পরীক্ষা, যাতে শিক্ষার্থীরা আত্মবিশ্বাসের সাথে পরীক্ষা দিতে পারে।',
    'Class Six admission exam preparation': 'ষষ্ঠ শ্রেণির ভর্তি পরীক্ষার প্রস্তুতি',
    'Smart, thorough preparation with timed demo exams for the Class Six school admission exam, so students are ready for the school they dream of.': 'ষষ্ঠ শ্রেণিতে স্কুলে ভর্তি পরীক্ষার জন্য স্মার্ট ও পুঙ্খানুপুঙ্খ প্রস্তুতি এবং সময় ধরে ডেমো পরীক্ষা, যাতে শিক্ষার্থীরা স্বপ্নের স্কুলের জন্য প্রস্তুত থাকে।',
    'Special': 'বিশেষ', 'Enlarge picture': 'ছবি বড় করুন',
    'Admission': 'ভর্তি',
    'Online Admission': 'অনলাইন ভর্তি',
    'Fill in the form, choose how you will pay, and download your admission form as a PDF.': 'ফরম পূরণ করুন, পেমেন্টের মাধ্যম বেছে নিন এবং আপনার ভর্তি ফরমটি পিডিএফ আকারে ডাউনলোড করুন।',
    'Fill the form': 'ফরম পূরণ',
    'Choose payment': 'পেমেন্ট নির্বাচন',
    'Download your form': 'ফরম ডাউনলোড',
    'Admission Form': 'ভর্তি ফরম',
    'All fields are required. Please check every detail before you submit.': 'সব ঘর পূরণ করা বাধ্যতামূলক। জমা দেওয়ার আগে সব তথ্য ভালোভাবে দেখে নিন।',
    'Student information': 'শিক্ষার্থীর তথ্য',
    'Student’s name': 'শিক্ষার্থীর নাম',
    'Father’s name': 'পিতার নাম',
    'Mother’s name': 'মাতার নাম',
    'Class you are applying for': 'যে শ্রেণিতে ভর্তি হতে চান',
    'School / institution': 'শিক্ষা প্রতিষ্ঠান',
    'Group (only for Class 9 – 10)': 'বিভাগ নির্বাচন (শুধু নবম – দশম শ্রেণির জন্য)',
    'Guardian’s mobile number': 'অভিভাবকের মোবাইল নম্বর',
    'WhatsApp number': 'হোয়াটসঅ্যাপ নম্বর',
    'Address': 'ঠিকানা',
    'Student’s full name': 'শিক্ষার্থীর পূর্ণ নাম',
    'Father’s full name': 'পিতার পূর্ণ নাম',
    'Mother’s full name': 'মাতার পূর্ণ নাম',
    'Name of the school or college': 'স্কুল বা কলেজের নাম',
    'Village / area, post office, upazila, district': 'গ্রাম / এলাকা, ডাকঘর, উপজেলা, জেলা',
    'Select your class': 'শ্রেণি নির্বাচন করুন',
    'Arts': 'মানবিক',
    'Same as the mobile number': 'মোবাইল নম্বরের মতোই',
    '11 digits, like 01XXXXXXXXX': '১১ সংখ্যা, যেমন 01XXXXXXXXX',
    'Payment': 'পেমেন্ট',
    'Choose how you would like to pay the admission fee.': 'ভর্তি ফি কীভাবে পরিশোধ করবেন তা বেছে নিন।',
    'Online payment': 'অনলাইন পেমেন্ট',
    'bKash or Nagad – verified by our team': 'বিকাশ বা নগদ – আমাদের টিম যাচাই করবে',
    'Cash payment': 'নগদ পেমেন্ট',
    'Pay in person at the coaching centre': 'কোচিং সেন্টারে সরাসরি পরিশোধ করুন',
    'bKash': 'বিকাশ',
    'Nagad': 'নগদ',
    'Send money to this number': 'এই নম্বরে সেন্ড মানি করুন',
    'Personal number · use “Send Money”': 'পার্সোনাল নম্বর · “সেন্ড মানি” ব্যবহার করুন',
    'Copy number': 'নম্বর কপি করুন',
    'Copied!': 'কপি হয়েছে!',
    'Admission fee': 'ভর্তি ফি',
    'Open your bKash or Nagad app and choose “Send Money”.': 'আপনার বিকাশ বা নগদ অ্যাপ খুলে “সেন্ড মানি” বেছে নিন।',
    'Enter the number above and send the admission fee.': 'উপরের নম্বরটি দিয়ে ভর্তি ফি পাঠান।',
    'Come back here, confirm below, and enter the number you paid from or the Transaction ID (TrxID).': 'এখানে ফিরে এসে নিচে নিশ্চিত করুন এবং যে নম্বর থেকে পাঠিয়েছেন সেটি অথবা ট্রানজেকশন আইডি (TrxID) লিখুন।',
    'I have sent the money': 'আমি টাকা পাঠিয়েছি',
    'Your bKash / Nagad number or Transaction ID': 'আপনার বিকাশ / নগদ নম্বর অথবা ট্রানজেকশন আইডি',
    'Number or TrxID': 'নম্বর অথবা TrxID',
    'Used only to verify your payment.': 'শুধু আপনার পেমেন্ট যাচাইয়ের জন্য ব্যবহার করা হবে।',
    'Pay in cash at the coaching centre': 'কোচিং সেন্টারে নগদে পরিশোধ করুন',
    'Your admission is recorded as soon as you submit this form. The admission fee is collected in person, in cash, at the SMART LEARNING office during class hours. Until the fee is received, your admission form will show the amount as “Due”. Please keep your Application ID with you when you visit.': 'ফরম জমা দেওয়ার সঙ্গে সঙ্গেই আপনার ভর্তি নিবন্ধিত হবে। ভর্তি ফি ক্লাসের সময়ে স্মার্ট লার্নিং অফিসে সরাসরি নগদে গ্রহণ করা হয়। ফি গ্রহণের আগ পর্যন্ত আপনার ভর্তি ফরমে পরিমাণটি “বকেয়া” হিসেবে দেখানো হবে। অফিসে আসার সময় আপনার অ্যাপ্লিকেশন আইডি সঙ্গে রাখুন।',
    'Submit admission': 'ভর্তি জমা দিন',
    'Submitting…': 'জমা হচ্ছে…',
    'By submitting, you confirm that the information above is correct.': 'জমা দেওয়ার মাধ্যমে আপনি নিশ্চিত করছেন যে উপরের তথ্যগুলো সঠিক।',
    'This field is required': 'এই ঘরটি পূরণ করা আবশ্যক',
    'Enter a valid 11-digit mobile number, like 01XXXXXXXXX': 'একটি সঠিক ১১ সংখ্যার মোবাইল নম্বর দিন, যেমন 01XXXXXXXXX',
    'Please choose Science or Arts': 'অনুগ্রহ করে বিজ্ঞান বা মানবিক বিভাগ বেছে নিন',
    'Please choose a payment option': 'অনুগ্রহ করে একটি পেমেন্ট অপশন বেছে নিন',
    'Please choose bKash or Nagad': 'অনুগ্রহ করে বিকাশ বা নগদ বেছে নিন',
    'Please tick the box to confirm you have sent the money': 'টাকা পাঠিয়েছেন তা নিশ্চিত করতে বক্সে টিক দিন',
    'Please fill in all the required fields.': 'অনুগ্রহ করে সব আবশ্যক ঘর পূরণ করুন।',
    'We already have an application for this student. Please use “Check status” with your Application ID.': 'এই শিক্ষার্থীর জন্য আমাদের কাছে ইতোমধ্যে একটি আবেদন আছে। অনুগ্রহ করে আপনার অ্যাপ্লিকেশন আইডি দিয়ে “অবস্থা দেখুন” ব্যবহার করুন।',
    'Too many applications from this number today. Please call us.': 'আজ এই নম্বর থেকে অনেক আবেদন জমা হয়েছে। অনুগ্রহ করে আমাদের কল করুন।',
    'Something went wrong': 'কিছু একটা সমস্যা হয়েছে',
    'Already applied?': 'ইতোমধ্যে আবেদন করেছেন?',
    'Check your admission status or download your form.': 'আপনার ভর্তির অবস্থা দেখুন বা ফরম ডাউনলোড করুন।',
    'Application ID': 'অ্যাপ্লিকেশন আইডি',
    'Check status': 'অবস্থা দেখুন',
    'No application was found with this ID and mobile number.': 'এই আইডি ও মোবাইল নম্বরে কোনো আবেদন পাওয়া যায়নি।',
    'Payment under verification': 'পেমেন্ট যাচাই চলছে',
    'Thank you! We have received your admission form and payment details. Our team is verifying your payment. Once it is confirmed, your admission form will be ready to download here.': 'ধন্যবাদ! আমরা আপনার ভর্তি ফরম ও পেমেন্টের তথ্য পেয়েছি। আমাদের টিম আপনার পেমেন্ট যাচাই করছে। নিশ্চিত হওয়ার পর আপনার ভর্তি ফরম এখানে ডাউনলোডের জন্য প্রস্তুত থাকবে।',
    'Your Application ID': 'আপনার অ্যাপ্লিকেশন আইডি',
    'Please save this ID. You can return to this page at any time and use “Check status” with this ID and your guardian’s mobile number.': 'অনুগ্রহ করে এই আইডিটি সংরক্ষণ করুন। যেকোনো সময় এই পেজে ফিরে এই আইডি ও অভিভাবকের মোবাইল নম্বর দিয়ে “অবস্থা দেখুন” ব্যবহার করতে পারবেন।',
    'Refresh status': 'অবস্থা রিফ্রেশ করুন',
    'This page also refreshes by itself.': 'এই পেজ নিজে থেকেও রিফ্রেশ হয়।',
    'Still waiting for confirmation.': 'এখনো নিশ্চিতকরণের অপেক্ষায়।',
    'Questions? Call us on': 'প্রশ্ন থাকলে কল করুন:',
    'Admission confirmed!': 'ভর্তি নিশ্চিত হয়েছে!',
    'Your payment has been verified. Welcome to SMART LEARNING!': 'আপনার পেমেন্ট যাচাই করা হয়েছে। স্মার্ট লার্নিংয়ে স্বাগতম!',
    'Admission recorded!': 'ভর্তি নিবন্ধিত হয়েছে!',
    'Your admission is recorded. Please pay the admission fee in cash at the coaching centre.': 'আপনার ভর্তি নিবন্ধিত হয়েছে। অনুগ্রহ করে কোচিং সেন্টারে নগদে ভর্তি ফি পরিশোধ করুন।',
    'Student': 'শিক্ষার্থী',
    'Date': 'তারিখ',
    'Completed': 'সম্পন্ন',
    'Due – pay in cash at the coaching centre': 'বকেয়া – কোচিং সেন্টারে নগদে পরিশোধ করুন',
    'Download admission form (PDF)': 'ভর্তি ফরম ডাউনলোড (পিডিএফ)',
    'Preparing PDF…': 'পিডিএফ তৈরি হচ্ছে…',
    'Print': 'প্রিন্ট',
    'Back to home': 'হোমে ফিরুন',
    'Apply for another student': 'আরেকজন শিক্ষার্থীর জন্য আবেদন করুন',
    'Could not create the PDF. Please use “Print” and choose “Save as PDF”.': 'পিডিএফ তৈরি করা যায়নি। অনুগ্রহ করে “প্রিন্ট” চেপে “Save as PDF” বেছে নিন।',
    'Payment could not be verified': 'পেমেন্ট যাচাই করা যায়নি',
    'We could not verify your payment. Please call us so that we can help you complete your admission.': 'আমরা আপনার পেমেন্ট যাচাই করতে পারিনি। ভর্তি সম্পন্ন করতে সাহায্য করার জন্য অনুগ্রহ করে আমাদের কল করুন।',
    'Note from our team:': 'আমাদের টিমের বার্তা:',
    'Before you start': 'শুরুর আগে',
    'Keep the student’s details and the guardian’s mobile number ready.': 'শিক্ষার্থীর তথ্য ও অভিভাবকের মোবাইল নম্বর হাতের কাছে রাখুন।',
    'Every field must be filled in. The form cannot be submitted with a blank.': 'প্রতিটি ঘর পূরণ করতে হবে। কোনো ঘর ফাঁকা থাকলে ফরম জমা হবে না।',
    'Choose online payment to see the bKash / Nagad number, send the money, then enter your payment details.': 'অনলাইন পেমেন্ট বেছে নিলে বিকাশ / নগদ নম্বর দেখতে পাবেন; টাকা পাঠিয়ে পেমেন্টের তথ্য লিখুন।',
    'Choose cash and your admission is recorded at once; pay at the coaching centre.': 'নগদ বেছে নিলে আপনার ভর্তি সঙ্গে সঙ্গে নিবন্ধিত হবে; কোচিং সেন্টারে টাকা পরিশোধ করুন।',
    'Need help?': 'সাহায্য দরকার?',
    'Call us': 'আমাদের কল করুন',
    'Apply online': 'অনলাইনে আবেদন করুন', 'Apply online, or call or WhatsApp us, and we will confirm the batch time and the monthly fee.': 'অনলাইনে আবেদন করুন, অথবা কল বা হোয়াটসঅ্যাপ করুন; আমরা ব্যাচের সময় ও মাসিক ফি নিশ্চিত করব।',
    'Select your class above to see the amount to pay.': 'পরিশোধের পরিমাণ দেখতে উপরে আপনার শ্রেণি নির্বাচন করুন।',
    'Choose your group (Science or Arts) to see the amount.': 'পরিশোধের পরিমাণ দেখতে বিজ্ঞান বা মানবিক বিভাগ বেছে নিন।',
    'Amount to send': 'পাঠানোর পরিমাণ', 'Amount to pay in cash': 'নগদে পরিশোধের পরিমাণ',
    'Bangla': 'বাংলা', 'English': 'ইংরেজি', 'Mathematics': 'গণিত', 'Science': 'বিজ্ঞান', 'Bangladesh and Global Studies': 'বাংলাদেশ ও বিশ্বপরিচয়',
    'Religious Studies': 'ধর্ম ও নৈতিক শিক্ষা', 'ICT': 'তথ্য ও যোগাযোগ প্রযুক্তি (ICT)', 'General Math': 'সাধারণ গণিত', 'Physics': 'পদার্থবিজ্ঞান', 'Chemistry': 'রসায়ন',
    'Biology': 'জীববিজ্ঞান', 'Agriculture': 'কৃষিশিক্ষা', 'Higher Math': 'উচ্চতর গণিত', 'General Science': 'সাধারণ বিজ্ঞান', 'History': 'ইতিহাস', 'Geography': 'ভূগোল',
    'Civics': 'পৌরনীতি', 'Economics': 'অর্থনীতি',
    'Weekly class routine': 'সাপ্তাহিক ক্লাস রুটিন', 'Sat': 'শনি', 'Sun': 'রবি', 'Mon': 'সোম', 'Tue': 'মঙ্গল', 'Wed': 'বুধ', 'Thu': 'বৃহ', 'Fri': 'শুক্র', 'Exam': 'পরীক্ষা', 'off': 'ছুটি',
    '. Saturday is our weekly exam day. Friday is a holiday.': '। শনিবার আমাদের সাপ্তাহিক পরীক্ষার দিন। শুক্রবার ছুটি।',
    'Weekly & monthly exams': 'সাপ্তাহিক ও মাসিক পরীক্ষা', 'Regular tests with a merit position for every student.': 'নিয়মিত পরীক্ষা, প্রতিটি শিক্ষার্থীর জন্য মেধাক্রমসহ।',
    'Home tutor option': 'হোম টিউটরের সুবিধা', 'Admit your child in': 'আপনার সন্তানকে', 'today': 'আজই ভর্তি করান',
    'Call or WhatsApp and we will confirm the batch time and the monthly fee.': 'কল বা হোয়াটসঅ্যাপ করুন, আমরা ব্যাচের সময় ও মাসিক ফি নিশ্চিত করব।',
    'Call or WhatsApp 01624-676835, call 01964-317562, or visit us Opposite Ansar Camp, Gopalganj Sadar, and tell us the class.': 'কল বা হোয়াটসঅ্যাপ করুন 01624-676835 নম্বরে, কল করুন 01964-317562 নম্বরে, কিংবা আনসার ক্যাম্পের বিপরীতে, গোপালগঞ্জ সদরে সরাসরি আসুন এবং ক্লাসটি জানান।',
    /* student portal */
    'Log out': 'লগ আউট', 'Student ID': 'স্টুডেন্ট আইডি', 'Password': 'পাসওয়ার্ড', 'Log in': 'লগইন', 'My Profile': 'আমার প্রোফাইল', 'Name': 'নাম', 'Class': 'ক্লাস',
    'Batch': 'ব্যাচ', 'Guardian phone': 'অভিভাবকের ফোন', 'Lecture Sheets and Exam Papers': 'লেকচার শিট ও পরীক্ষার প্রশ্ন', 'Lecture Sheets': 'লেকচার শিট',
    'Exam Questions': 'পরীক্ষার প্রশ্ন', 'Exam Answers': 'পরীক্ষার উত্তর', 'View / Download PDF': 'দেখুন / PDF ডাউনলোড', 'Nothing uploaded yet.': 'এখনো কিছু আপলোড করা হয়নি।',
    'My Exam Results': 'আমার পরীক্ষার ফলাফল', 'Marks': 'নম্বর', 'Merit position': 'মেধাক্রম', 'No results yet.': 'এখনো কোনো ফলাফল নেই।', 'Tuition Fee –': 'টিউশন ফি –',
    'Paid': 'পরিশোধিত', 'Due': 'বকেয়া', 'Wrong Student ID or password': 'স্টুডেন্ট আইডি বা পাসওয়ার্ড ভুল', 'Please log in': 'অনুগ্রহ করে লগইন করুন',
    'Jan': 'জানু', 'Feb': 'ফেব', 'Mar': 'মার্চ', 'Apr': 'এপ্রিল', 'May': 'মে', 'Jun': 'জুন', 'Jul': 'জুলাই', 'Aug': 'আগস্ট', 'Sep': 'সেপ্টে', 'Oct': 'অক্টো', 'Nov': 'নভে', 'Dec': 'ডিসে'
  };
  const DB = { Saturday: 'শনিবার', Sunday: 'রবিবার', Monday: 'সোমবার', Tuesday: 'মঙ্গলবার', Wednesday: 'বুধবার', Thursday: 'বৃহস্পতিবার', Friday: 'শুক্রবার' };
  const DS = { Sat: 'শনি', Sun: 'রবি', Mon: 'সোম', Tue: 'মঙ্গল', Wed: 'বুধ', Thu: 'বৃহ', Fri: 'শুক্র' };
  const DAYRE = '(Saturday|Sunday|Monday|Tuesday|Wednesday|Thursday|Friday)';
  const GRP = { Science: 'বিজ্ঞান', Arts: 'মানবিক' };
  const GRPD = { Science: 'বিজ্ঞান বিভাগ', Arts: 'মানবিক বিভাগ' };
  const MONTH = { Jan: 'জানুয়ারি', Feb: 'ফেব্রুয়ারি', Mar: 'মার্চ', Apr: 'এপ্রিল', May: 'মে', Jun: 'জুন', Jul: 'জুলাই', Aug: 'আগস্ট', Sep: 'সেপ্টেম্বর', Oct: 'অক্টোবর', Nov: 'নভেম্বর', Dec: 'ডিসেম্বর' };
  const tr = s => (BN[s] !== undefined ? BN[s] : s);
  function period(h, ap) {
    h = +h;
    if (ap === 'AM') return h === 12 ? 'রাত' : h < 6 ? 'ভোর' : 'সকাল';
    return h === 12 || h < 3 ? 'দুপুর' : h < 6 ? 'বিকাল' : h < 8 ? 'সন্ধ্যা' : 'রাত';
  }
  function trTime(a, ap1, b, ap2) {
    const p1 = period(a.split(':')[0], ap1), p2 = period(b.split(':')[0], ap2);
    return p1 + ' ' + a + ' – ' + (p2 === p1 ? '' : p2 + ' ') + b;
  }
  function trList(s) {
    const parts = s.split(', '), last = parts.pop(), out = parts.map(tr), i = last.lastIndexOf(' and ');
    if (BN[last] !== undefined || i < 0) out.push(tr(last)); else out.push(tr(last.slice(0, i)), tr(last.slice(i + 5)));
    return out.length > 1 ? out.slice(0, -1).join(', ') + ' এবং ' + out[out.length - 1] : out[0];
  }
  const TIME = '(\\d{1,2}:\\d{2}) ?(AM|PM) ?[–-] ?(\\d{1,2}:\\d{2}) ?(AM|PM)';
  const CLX = 'Class (\\d+(?: Science| Arts)?)';
  const SUF = { '': ['', ''], e: ['-এ', 'ে'], er: ['-এর', 'ের'] };
  const lbl = (x, s) => { const m = x.match(/^(\d+)(?: (Science|Arts))?$/), k = SUF[s || '']; return m[2] ? 'ক্লাস ' + m[1] + ' ' + GRPD[m[2]] + k[1] : 'ক্লাস ' + m[1] + k[0]; };
  const PATS = [
    [/^Class (\d+(?: Science| Arts)?)(?:\s*[–-]\s*(\d+))?(?:\s*·\s*([A-Za-z &]+))?$/, m => lbl(m[1]) + (m[2] ? ' – ' + m[2] : '') + (m[3] ? ' · ' + (GRP[m[3]] || m[3]) : '')],
    [new RegExp('^' + CLX + ' special$'), m => lbl(m[1]) + ' স্পেশাল'],
    [new RegExp('^Admission fee for ' + CLX + '$'), m => 'ভর্তি ফি – ' + lbl(m[1])],
    [new RegExp('^Apply online for ' + CLX + '$'), m => 'অনলাইনে ' + lbl(m[1], 'e') + ' আবেদন করুন'],
    [new RegExp('^Subjects we teach in ' + CLX + '$'), m => lbl(m[1], 'e') + ' আমরা যে বিষয়গুলো পড়াই'],
    [new RegExp('^About ' + CLX + ' at SMART LEARNING$'), m => 'স্মার্ট লার্নিংয়ে ' + lbl(m[1])],
    [new RegExp('^What ' + CLX + ' students get$'), m => lbl(m[1], 'er') + ' শিক্ষার্থীরা যা পায়'],
    [new RegExp('^Monthly fee for ' + CLX + '$'), m => lbl(m[1], 'er') + ' মাসিক ফি'],
    [new RegExp('^' + CLX + ' – common questions$'), m => lbl(m[1]) + ' – সাধারণ জিজ্ঞাসা'],
    [new RegExp('^Call to admit in ' + CLX + '$'), m => lbl(m[1], 'e') + ' ভর্তি হতে কল করুন'],
    [new RegExp('^Lecture sheets and exam papers for ' + CLX + ' in the student portal\\.$'), m => 'স্টুডেন্ট পোর্টালে ' + lbl(m[1], 'er') + ' লেকচার শিট ও পরীক্ষার প্রশ্ন।'],
    [new RegExp('^Skilled, trustworthy home tutors for ' + CLX + '\\. Call to request\\.$'), m => lbl(m[1], 'er') + ' জন্য দক্ষ ও বিশ্বস্ত হোম টিউটর। অনুরোধ করতে কল করুন।'],
    [new RegExp('^What time is ' + CLX + ' at Smart Learning\\?$'), m => 'স্মার্ট লার্নিংয়ে ' + lbl(m[1]) + ' কখন?'],
    [new RegExp('^' + CLX + ' runs$'), m => lbl(m[1])],
    [new RegExp('^' + DAYRE + ' to ' + DAYRE + '$'), m => DB[m[1]] + ' থেকে ' + DB[m[2]]],
    [new RegExp('^' + DAYRE + ' [–-] ' + DAYRE + '$'), m => DB[m[1]] + ' – ' + DB[m[2]]],
    [/^(Sat|Sun|Mon|Tue|Wed|Thu|Fri) – (Sat|Sun|Mon|Tue|Wed|Thu|Fri)$/, m => DS[m[1]] + ' – ' + DS[m[2]]],
    [new RegExp('^' + CLX + ' runs ' + DAYRE + ' to ' + DAYRE + ',$'), m => lbl(m[1]) + ' ' + DB[m[2]] + ' থেকে ' + DB[m[3]] + ','],
    [/^Offer fees start from ৳(\d+) per month for (.+?)\. Fees depend on the class, and Class 9 and Class 10 have separate fees for Science and for Arts\. Please see our Fees page for the current list\.$/,
      m => 'অফার ফি ' + tr0(m[2]) + '-এর জন্য মাসে ৳' + m[1] + ' থেকে শুরু। ফি ক্লাস অনুযায়ী আলাদা, আর ক্লাস 9 ও 10-এ বিজ্ঞান ও মানবিক বিভাগের ফি আলাদা। বর্তমান তালিকার জন্য আমাদের ফি পেজ দেখুন।'],
    [new RegExp('^' + CLX + ' runs ' + DAYRE + ' to ' + DAYRE + ', ' + TIME + ' \\((morning|evening) batch\\), at our coaching centre in Gopalganj Sadar\\.$'),
      m => lbl(m[1]) + ' ' + DB[m[2]] + ' থেকে ' + DB[m[3]] + ', ' + trTime(m[4], m[5], m[6], m[7]) + ' (' + (m[8] === 'morning' ? 'সকালের' : 'বিকালের') + ' ব্যাচ), গোপালগঞ্জ সদরে আমাদের কোচিং সেন্টারে।'],
    [new RegExp('^How much is the monthly fee for ' + CLX + '\\?$'), m => lbl(m[1], 'er') + ' মাসিক ফি কত?'],
    [/^((?:.+?: offer fee ৳\d+ per month \(regular ৳\d+\)\. )+)Call 01624-676835 to confirm the current offer\.$/, m => {
      const parts = [...m[1].matchAll(/(.+?): offer fee ৳(\d+) per month \(regular ৳(\d+)\)\. ?/g)];
      return parts.map(p => tr0(p[1]) + ': অফার ফি মাসে ৳' + p[2] + ' (সাধারণ ফি ৳' + p[3] + ')।').join(' ') + ' বর্তমান অফার নিশ্চিত করতে 01624-676835 নম্বরে কল করুন।';
    }],
    [new RegExp('^Which subjects are taught in ' + CLX + '\\?$'), m => lbl(m[1], 'e') + ' কোন কোন বিষয় পড়ানো হয়?'],
    [new RegExp('^We teach all subjects of ' + CLX + ': (.+)\\.$'), m => 'আমরা ' + lbl(m[1], 'er') + ' সব বিষয় পড়াই: ' + trList(m[2]) + '।'],
    [new RegExp('^How do I admit my child to ' + CLX + '\\?$'), m => 'আমার সন্তানকে ' + lbl(m[1], 'e') + ' কীভাবে ভর্তি করাব?'],
    [new RegExp('^View ' + CLX + ' details ›$'), m => lbl(m[1], 'er') + ' বিস্তারিত দেখুন ›'],
    [new RegExp('^' + TIME + '$'), m => trTime(m[1], m[2], m[3], m[4])],
    [/^(৳\s?[\d,]+) off$/, m => m[1] + ' ছাড়'],
    [/^© (\d{4}) SMART LEARNING \(Smart Learning BD\) – Coaching Centre in Gopalganj\./, m => '© ' + m[1] + ' স্মার্ট লার্নিং (Smart Learning BD) – গোপালগঞ্জের কোচিং সেন্টার। স্মার্ট লার্নিং কোচিং সেন্টার, গোপালগঞ্জ।'],
    [/^(.+) · .+?\s+\((\d+)\/(\d+)\)$/, m => BN[m[1]] !== undefined ? BN[m[1]] + ' (' + m[2] + '/' + m[3] + ')' : null]
  ];
  function tr0(t) { const k = t.trim(); for (const [re, fn] of PATS.slice(0, 1)) { const m = k.match(re); if (m) return fn(m); } return tr(k); }
  const EMOJI = /^((?:\p{Extended_Pictographic}\uFE0F?\u200D?)+\s*)/u;
  function trKey(key) {
    if (BN[key] !== undefined) return BN[key];
    for (const [re, fn] of PATS) { const m = key.match(re); if (m) { const o = fn(m); if (o) return o; } }
    const e = key.match(EMOJI);
    if (e && e[0].length < key.length) { const r = trKey(key.slice(e[0].length)); if (r !== null) return e[0] + r; }
    return null;
  }
  function trText(raw) {
    const key = raw.replace(/\s+/g, ' ').trim();
    if (!key) return raw;
    let out = trKey(key);
    if (out === null) out = key.replace(/\b(\d{1,2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (\d{4})\b/g, (a, d, mo, y) => d + ' ' + MONTH[mo] + ' ' + y);
    if (!/@|https?:|\.com/.test(out)) out = bnDigits(out);
    return raw.match(/^\s*/)[0] + out + raw.match(/\s*$/)[0];
  }
  const trAttr = v => { const k = v.replace(/\s+/g, ' ').trim(), o = trKey(k); return o === null ? v : bnDigits(o); };
/*I18N-END*/

  const nstate = new WeakMap(), astate = new WeakMap();
  const ATTRS = ['placeholder', 'aria-label', 'title'];
  const skipEl = el => !el || /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA)$/.test(el.tagName) || (el.closest && el.closest('[data-no-i18n]'));
  function doText(n) {
    if (skipEl(n.parentElement)) return;
    const v = n.nodeValue, st = nstate.get(n);
    if (st && v === st.out) return;
    const out = trText(v);
    nstate.set(n, { src: v, out });
    if (out !== v) n.nodeValue = out;
  }
  function doAttrs(el) {
    if (!el || /^(SCRIPT|STYLE|NOSCRIPT)$/.test(el.tagName) || (el.closest && el.closest('[data-no-i18n]'))) return;
    let st = astate.get(el); if (!st) astate.set(el, st = {});
    ATTRS.forEach(a => {
      if (!el.hasAttribute(a)) return;
      const v = el.getAttribute(a), s = st[a];
      if (s && v === s.out) return;
      const out = trAttr(v); st[a] = { src: v, out };
      if (out !== v) el.setAttribute(a, out);
    });
  }
  function walk(rootEl) {
    if (rootEl.nodeType === 3) return doText(rootEl);
    if (rootEl.nodeType !== 1) return;
    doAttrs(rootEl);
    const tw = document.createTreeWalker(rootEl, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    let n; while ((n = tw.nextNode())) n.nodeType === 3 ? doText(n) : doAttrs(n);
  }
  function undo(rootEl) {
    const tw = document.createTreeWalker(rootEl, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    let n; while ((n = tw.nextNode())) {
      if (n.nodeType === 3) { const st = nstate.get(n); if (st && n.nodeValue === st.out) n.nodeValue = st.src; nstate.delete(n); }
      else { const st = astate.get(n); if (st) { ATTRS.forEach(a => { if (st[a] && n.getAttribute(a) === st[a].out) n.setAttribute(a, st[a].src); }); astate.delete(n); } }
    }
  }
  let mo = null;
  function watch() {
    if (mo) return;
    mo = new MutationObserver(list => {
      for (const r of list) {
        if (r.type === 'characterData') doText(r.target);
        else if (r.type === 'attributes') doAttrs(r.target);
        else r.addedNodes.forEach(walk);
      }
    });
    mo.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }
  function loadBnFont() {
    if (document.getElementById('sl-bn-font')) return;
    const l = document.createElement('link'); l.id = 'sl-bn-font'; l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&display=swap';
    document.head.appendChild(l);
  }
  function setLang(l) {
    lang = l === 'bn' ? 'bn' : 'en'; store('sl_lang', lang); root.lang = lang;
    if (lang === 'bn') { loadBnFont(); walk(document.body); watch(); }
    else { if (mo) { mo.disconnect(); mo = null; } undo(document.body); }
    syncSwitch();
  }

  /* ---------- switcher UI ---------- */
  const switchHTML = () => `<div class="sl-sw" data-no-i18n>
    <div class="seg" role="group" aria-label="Language"><button type="button" data-lang-btn="en">EN</button><button type="button" data-lang-btn="bn">বাং</button></div>
    <button type="button" class="lone" data-lang-toggle></button>
    <button type="button" class="tbtn" data-theme-btn></button></div>`;
  function syncSwitch() {
    document.querySelectorAll('[data-lang-btn]').forEach(b => b.classList.toggle('on', b.dataset.langBtn === lang));
    document.querySelectorAll('.sl-sw .seg').forEach(g => g.setAttribute('aria-label', lang === 'bn' ? 'ভাষা' : 'Language'));
    document.querySelectorAll('[data-lang-toggle]').forEach(b => { b.textContent = lang === 'bn' ? 'EN' : 'বাং'; b.setAttribute('aria-label', lang === 'bn' ? 'Switch to English' : 'বাংলায় দেখুন'); });
    const dark = isDark();
    document.querySelectorAll('[data-theme-btn]').forEach(b => {
      b.innerHTML = IC(dark ? 'sun' : 'moon');
      const t = lang === 'bn' ? (dark ? 'লাইট মোডে যান' : 'ডার্ক মোডে যান') : (dark ? 'Switch to light mode' : 'Switch to dark mode');
      b.setAttribute('aria-label', t); b.title = t;
    });
  }
  function ready() {
    if (!document.querySelector('.sl-sw')) {
      const f = document.createElement('div'); f.className = 'sl-float'; f.innerHTML = switchHTML(); document.body.appendChild(f);
    }
    document.querySelectorAll('[data-lang-btn]').forEach(b => b.onclick = () => setLang(b.dataset.langBtn));
    document.querySelectorAll('[data-lang-toggle]').forEach(b => b.onclick = () => setLang(lang === 'bn' ? 'en' : 'bn'));
    document.querySelectorAll('[data-theme-btn]').forEach(b => b.onclick = () => setTheme(isDark() ? 'light' : 'dark'));
    syncSwitch();
    if (lang === 'bn') { loadBnFont(); walk(document.body); watch(); }
    root.classList.remove('i18n-wait');
  }

  paintTheme();
  window.SLUI = { switchHTML, ready, setLang, setTheme, _t: { trText, BN, PATS, trKey } };
})();
/* =================== end SL-UI =================== */

const SITE = {
  phone1: '01624-676835', phone2: '01964-317562',
  email: 'smartlearning9217@gmail.com',
  fb: 'https://www.facebook.com/profile.php?id=61573617203826',
  wa: 'https://wa.me/8801624676835',
  address: 'Opposite Ansar Camp, Gopalganj Sadar, Gopalganj'
};
const SCHEDULE = [
  { c: '4', title: 'Class 4', time: '7:00 AM – 8:15 AM', shift: 'Morning', tag: 'Gentle, playful and caring. A joyful start that builds curiosity and confident reading, writing and number skills.' },
  { c: '5', title: 'Class 5', time: '7:00 AM – 8:15 AM', shift: 'Morning', tag: 'Encouraging and engaging. Strengthens basics and builds a steady habit of daily study.' },
  { c: '6', title: 'Class 6', time: '8:15 AM – 9:30 AM', shift: 'Morning', tag: 'Supportive and structured. Helps students move smoothly into higher-level subjects with clear concepts.' },
  { c: '7', title: 'Class 7', time: '8:15 AM – 9:30 AM', shift: 'Morning', tag: 'Focused and practical. Sharpens understanding, problem-solving and independent thinking.' },
  { c: '8', title: 'Class 8', time: '4:00 PM – 5:15 PM', shift: 'Evening', tag: 'Disciplined and thorough. Builds strong foundations with regular tests and careful feedback.' },
  { c: '9-science', title: 'Class 9 Science', time: '5:15 PM – 6:30 PM', shift: 'Evening', tag: 'Rigorous and goal-oriented. Deepens Physics, Chemistry, Biology and Higher Math for the SSC years.' },
  { c: '9-arts', title: 'Class 9 Arts', time: '5:15 PM – 6:30 PM', shift: 'Evening', tag: 'Rigorous and goal-oriented. Builds strong understanding in History, Geography, Civics and Economics for the SSC years.' },
  { c: '10-science', title: 'Class 10 Science', time: '4:00 PM – 5:30 PM', shift: 'Evening', tag: 'Intensive and exam-focused. Revision and model tests in Physics, Chemistry, Biology and Higher Math for SSC success.' },
  { c: '10-arts', title: 'Class 10 Arts', time: '4:00 PM – 5:30 PM', shift: 'Evening', tag: 'Intensive and exam-focused. Revision and model tests in History, Geography, Civics and Economics for SSC success.' }
];
function classSlug(t) { const m = (t || '').trim().match(/^class\s*(\d+)(?:\s+(science|arts))?$/i); return m ? 'class-' + m[1] + (m[2] ? '-' + m[2].toLowerCase() : '') : null; }
const NAV = [['Home', '/'], ['Admission', 'admission'], ['Fees', 'fees'], ['Batch Schedule', 'schedule'], ['Contact', '/#contact'], ['About Us', 'about']];

function siteInit() {
  const key = h => h === '/' ? 'home' : h.replace(/^\//, '').replace(/\.html$/, '');
  const here = (location.pathname.replace(/\/$/, '').split('/').pop() || 'home').replace(/\.html$/, '').replace(/^index$/, 'home');
  const link = (n, h, cls) => `<a href="${h}" class="${cls} ${key(h) === here ? 'text-brand' : ''}">${n}</a>`;
  const logo = `<a href="/" class="flex items-center gap-2"><img src="logo.png" class="h-12 w-12" alt="SMART LEARNING logo"><span class="font-extrabold tracking-wide text-lg leading-none">SMART <span class="text-brand">LEARNING</span></span></a>`;
  const hd = document.getElementById('site-header');
  if (hd) hd.innerHTML = `
  <div class="bg-neutral-50 border-b"><div class="max-w-[1600px] mx-auto px-3 sm:px-8 lg:px-12 py-2 flex items-center justify-between gap-2">
    <div class="flex items-center gap-1.5 bg-brand text-white font-semibold rounded-full px-2.5 sm:px-4 py-1.5 whitespace-nowrap text-[11px] min-[400px]:text-xs sm:text-sm"><span class="hidden min-[400px]:inline">${IC('phone')}</span><a href="tel:${SITE.phone1.replace(/-/g, '')}" class="hover:underline">${SITE.phone1}</a><span class="opacity-60">|</span><a href="tel:${SITE.phone2.replace(/-/g, '')}" class="hover:underline">${SITE.phone2}</a></div>
    <a href="student" class="bg-brand text-white font-semibold rounded-full px-2.5 sm:px-4 py-1.5 whitespace-nowrap text-[11px] min-[400px]:text-xs sm:text-sm hover:bg-brand-dark">Student Login</a>
  </div></div>
  <nav class="bg-white shadow-sm sticky top-0 z-30"><div class="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 h-16 flex items-center justify-between">
    ${logo}
    <div class="hidden lg:flex gap-6 text-sm font-semibold">${NAV.map(([n, h]) => link(n, h, 'hover:text-brand')).join('')}</div>
    <div class="flex items-center gap-1.5">${window.SLUI ? SLUI.switchHTML() : ''}<button id="menuBtn" class="lg:hidden text-2xl px-1.5" aria-label="Menu">${IC('menu')}</button></div>
  </div>
  <div id="mobMenu" class="hidden lg:hidden border-t px-4 py-2 flex-col text-sm font-semibold">${NAV.map(([n, h]) => link(n, h, 'block py-2.5')).join('')}</div></nav>`;
  const mb = document.getElementById('menuBtn');
  if (mb) mb.onclick = () => document.getElementById('mobMenu').classList.toggle('hidden');

  const ft = document.getElementById('site-footer');
  if (ft) ft.innerHTML = `
  <footer class="bg-neutral-100 mt-16"><div class="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 py-10 grid sm:grid-cols-2 md:grid-cols-4 gap-8 text-sm">
    <div>${logo}<p class="mt-3 text-neutral-600">Be smart. Smart people can change the nation.</p>
      <div class="mt-3 flex gap-2"><a href="${SITE.fb}" target="_blank" rel="noopener" class="bg-brand text-white rounded-full px-3 py-1.5 font-semibold">Facebook</a><a href="${SITE.wa}" target="_blank" rel="noopener" class="border border-neutral-300 rounded-full px-3 py-1.5 font-semibold">WhatsApp</a></div></div>
    <div><h3 class="font-bold mb-3">Useful links</h3><div class="space-y-2 text-neutral-600">${NAV.map(([n, h]) => `<a href="${h}" class="block hover:text-brand">${n}</a>`).join('')}<a href="student" class="block hover:text-brand">Student Login</a></div></div>
    <div><h3 class="font-bold mb-3">Classes</h3><div id="ftClasses" class="flex flex-wrap gap-2 text-neutral-600">${SCHEDULE.map(x => `<a href="class-${x.c}" class="border rounded-full px-3 py-1 hover:border-brand hover:text-brand">${x.title}</a>`).join('')}</div></div>
    <div><h3 class="font-bold mb-3">Contact</h3><div class="space-y-2 text-neutral-600">
      <p>${IC('phone')} ${SITE.phone1}, ${SITE.phone2}</p><p>${IC('mail')} ${SITE.email}</p><p>${IC('map-pin')} ${SITE.address}</p></div></div>
  </div><div class="border-t"><div class="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 py-4 flex items-center justify-between gap-3 text-xs text-neutral-500"><p>© ${new Date().getFullYear()} SMART LEARNING (Smart Learning BD) – Coaching Centre in Gopalganj. স্মার্ট লার্নিং কোচিং সেন্টার, গোপালগঞ্জ।</p><a href="admin" class="font-semibold whitespace-nowrap shrink-0 hover:text-brand">Admin Login</a></div></div></footer>`;
}

/* ===== class features (editable in the admin panel) ===== */
function featImg(f) { return !f.image ? '' : f.image === 'blob' ? '/api/feature-image/' + f.id + '?v=' + (f.updated || 0) : f.image; }
function featLabel(k) { const m = String(k).match(/^(\d+)(?:-(science|arts))?$/); return m ? 'Class ' + m[1] + (m[2] ? ' ' + m[2][0].toUpperCase() + m[2].slice(1) : '') : k; }
function featLabelBn(k) { const m = String(k).match(/^(\d+)(?:-(science|arts))?$/); return m ? 'ক্লাস ' + m[1] + (m[2] ? (m[2] === 'science' ? ' বিজ্ঞান বিভাগ' : ' মানবিক বিভাগ') : '') : k; }
function featCard(f, i, key) {
  const L = featLabel(key), LB = featLabelBn(key), fill = (s, b) => String(s || '').replace(/\{class\}/gi, b ? LB : L);
  const two = (en, bn, cls) => bn ? `<p class="${cls} has-bn"><span class="fen">${esc(fill(en))}</span><span class="fbn">${esc(fill(bn, 1))}</span></p>` : `<p class="${cls}">${esc(fill(en))}</p>`;
  const ks = String(f.classes).split(','), tag = f.special ? `<span class="f5-tag">${IC('sparkle')} ${esc(f.classes !== 'all' && ks.length === 1 ? featLabel(ks[0]) + ' special' : 'Special')}</span>` : '';
  const src = featImg(f), e = featIcon(f.emoji || 'sparkle');
  const top = src
    ? `<button type="button" class="f5-img relative block w-full overflow-hidden" data-full="${esc(src)}" aria-label="Enlarge picture"><img src="${esc(src)}"${/-1000\.webp$/.test(src) ? ` srcset="${esc(src.replace('-1000.webp', '-500.webp'))} 500w, ${esc(src)} 1000w" sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"` : ''} width="1000" height="563" loading="lazy" decoding="async" alt="${esc(fill(f.title))}"><span class="f5-badge" aria-hidden="true">${e}</span>${tag}</button>`
    : `<div class="f5-img f5-noimg relative block w-full overflow-hidden"><span class="f5-big" aria-hidden="true">${e}</span>${tag}</div>`;
  return `<article class="f5 bg-white border rounded-2xl overflow-hidden" style="--d:${(i % 3) * 120}ms">${top}<div class="p-5">${two(f.title, f.title_bn, 'font-bold')}${two(f.details, f.details_bn, 'mt-1 text-neutral-600')}</div></article>`;
}
function watchCards() {
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { threshold: .15 }) : null;
  document.querySelectorAll('.f5:not([data-w])').forEach(c => { c.dataset.w = 1; io ? io.observe(c) : c.classList.add('in'); });
}
async function initFeatures() {
  const g = document.getElementById('featGrid'); if (!g) return;
  watchCards();
  try {
    const mine = (await api('features')).filter(f => f.classes === 'all' || String(f.classes).split(',').includes(g.dataset.class));
    if (mine.map(f => f.id + ':' + (f.updated || 0)).join(',') !== g.dataset.sig) {
      g.innerHTML = mine.map((f, i) => featCard(f, i, g.dataset.class)).join('');
      g.closest('section').classList.toggle('hidden', !mine.length);
      watchCards();
      if (window.SLUI && localStorage.getItem('sl_lang') === 'bn') SLUI.setLang('bn');
    }
  } catch (e) { /* keep the built-in cards */ }
}
(function () {
  let lb; const close = () => { if (lb) { lb.remove(); lb = null; } };
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('.f5-img[data-full]'); if (!b) return;
    close(); lb = document.createElement('div');
    lb.className = 'fixed inset-0 z-[70] bg-black/85 grid place-items-center p-4'; lb.style.animation = 'f5in .3s ease';
    lb.innerHTML = '<img src="' + b.dataset.full + '" alt="" class="max-w-full max-h-[85vh] rounded-2xl shadow-2xl"><button type="button" aria-label="Close" class="absolute top-4 right-4 w-11 h-11 rounded-full bg-white text-brand text-xl font-bold">' + IC('x') + '</button>';
    lb.onclick = close; document.body.appendChild(lb);
  });
  addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
})();

/* ===== class pages: every copy of the time, days and fee follows the admin panel ===== */
const DAYS_FULL = ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
function parseDays(t) {
  const m = String(t || '').match(/^\s*([A-Za-z]+)\s*(?:–|-|to)\s*([A-Za-z]+)\s*$/), f = x => DAYS_FULL.findIndex(d => d.toLowerCase().startsWith(x.slice(0, 3).toLowerCase()));
  if (!m) return null; const a = f(m[1]), b = f(m[2]); return a < 0 || b < 0 || a > b ? null : [a, b];
}
async function syncClassPage(key) {
  const g = id => document.getElementById(id), set = (id, t) => { const e = g(id); if (e) e.textContent = t; };
  const m = key.match(/^(\d+)(?:-(science|arts))?$/), C = +m[1], G = m[2] ? m[2][0].toUpperCase() + m[2].slice(1) : '', L = featLabel(key);
  const tk = n => '৳' + Number(n).toLocaleString('en-US');
  const inRange = p => { const x = (p.group_key + ' ' + p.title).match(/Class\s*(\d+)(?:\s*[–-]\s*(\d+))?/i); return !!x && C >= +x[1] && C <= +(x[2] || x[1]); };
  let b = null, mine = [];
  try {
    const list = await getBatches(), name = x => (x.title || '').trim();
    b = list.find(x => new RegExp('^class\\s*' + C + (G ? '\\s+' + G : '') + '$', 'i').test(name(x))) || (G ? list.find(x => new RegExp('^class\\s*' + C + '$', 'i').test(name(x))) : null);
  } catch (e) {}
  try { mine = (await api('feeplans')).filter(p => inRange(p) && (!G || new RegExp(G, 'i').test(p.group_key + ' ' + p.title))); } catch (e) {}
  let time = null, shift = null, daysTo = null, minOffer = null, timeText = null, feeText = null;
  if (b) {
    if (b.time) { ['cTime', 'gTime', 'rTime'].forEach(i => set(i, b.time)); time = b.time; }
    if (b.shift) { set('gShift', b.shift + ' batch'); shift = b.shift; }
    if (b.description) set('cTag', b.description);
    if (b.days) {
      set('cDays', b.days); set('gDays', b.days.replace(/(Saturday|Sunday|Monday|Tuesday|Wednesday|Thursday|Friday)/g, x => x.slice(0, 3)));
      const r = parseDays(b.days);
      if (r) {
        daysTo = DAYS_FULL[r[0]] + ' to ' + DAYS_FULL[r[1]]; set('rDays', daysTo);
        const grid = g('rGrid');
        if (grid) grid.innerHTML = DAYS_FULL.map((d, i) => { const n = d.slice(0, 3);
          return i >= r[0] && i <= r[1] ? (i === 0 ? `<div class="rounded-xl py-3 bg-amber-500 text-white">${n}<br><span class="font-medium">Exam</span></div>` : `<div class="rounded-xl py-3 bg-brand text-white">${n}</div>`)
            : `<div class="rounded-xl py-3 bg-neutral-200 text-neutral-500">${n}<br><span class="font-medium">off</span></div>`; }).join('');
      }
    }
    if (time && shift && daysTo) { timeText = `${L} runs ${daysTo}, ${time} (${shift.toLowerCase()} batch), at our coaching centre in Gopalganj Sadar.`; set('faqTime', timeText); }
  }
  if (mine.length) {
    minOffer = Math.min(...mine.map(x => x.offer)); set('gFee', minOffer);
    if (g('feeBox')) g('feeBox').innerHTML = mine.map(f => `
    <div class="bg-white border rounded-3xl p-5 sm:p-6 flex items-center justify-between gap-4">
      <div><h3 class="text-lg font-extrabold">${esc(f.title)}</h3><p class="text-sm text-neutral-600 mt-1">${esc(f.note)}</p></div>
      <div class="text-right shrink-0"><p class="text-xs font-semibold text-neutral-500">Regular <span class="line-through">${tk(f.regular)}</span> <span class="ml-1 bg-red-50 text-brand rounded-full px-2 py-0.5">${tk(f.regular - f.offer)} off</span></p>
      <p class="text-2xl font-extrabold text-brand">${tk(f.offer)}</p><p class="text-xs text-neutral-500">per month · offer fee</p></div>
    </div>`).join('');
    feeText = mine.map(f => `${f.title}: offer fee ৳${f.offer} per month (regular ৳${f.regular}). `).join('') + 'Call 01624-676835 to confirm the current offer.';
    set('faqFee', feeText);
  }
  document.querySelectorAll('script[type="application/ld+json"]').forEach(sc => {
    try {
      const d = JSON.parse(sc.textContent); let ch = false;
      if (d['@type'] === 'FAQPage') d.mainEntity.forEach(q => {
        if (/^What time/.test(q.name) && timeText) { q.acceptedAnswer.text = timeText; ch = true; }
        if (/^How much/.test(q.name) && feeText) { q.acceptedAnswer.text = feeText; ch = true; }
      });
      if (d['@type'] === 'Course' && d.offers && minOffer != null) { d.offers.price = String(minOffer); ch = true; }
      if (ch) sc.textContent = JSON.stringify(d);
    } catch (e) {}
  });
  ['meta[name="description"]', 'meta[property="og:description"]', 'meta[name="twitter:description"]'].forEach(sel => {
    const mt = document.querySelector(sel); if (!mt) return; let c = mt.content;
    if (time) c = c.replace(/\d{1,2}:\d{2} (?:AM|PM) – \d{1,2}:\d{2} (?:AM|PM)/, time);
    if (daysTo) c = c.replace(/(?:Saturday|Sunday|Monday|Tuesday|Wednesday|Thursday|Friday)\s*–\s*(?:Saturday|Sunday|Monday|Tuesday|Wednesday|Thursday|Friday)/, daysTo.replace(' to ', '–'));
    if (minOffer != null) c = c.replace(/Offer fee(?: from)? ৳[\d,]+/, 'Offer fee ৳' + minOffer);
    mt.content = c;
  });
}
async function syncFooterClasses() {
  const el = document.getElementById('ftClasses'); if (!el) return;
  try {
    const l = (await getBatches()).filter(b => classSlug(b.title));
    if (l.length) el.innerHTML = l.map(b => `<a href="${classSlug(b.title)}" class="border rounded-full px-3 py-1 hover:border-brand hover:text-brand">${esc(b.title)}</a>`).join('');
  } catch (e) {}
}
document.addEventListener('DOMContentLoaded', () => { siteInit(); if (window.SLUI) SLUI.ready(); initFeatures(); syncFooterClasses(); });

async function getBatches() {
  try { const b = await api('batches'); if (b.length) return b; } catch (e) {}
  return SCHEDULE.map((s, i) => ({ id: i + 1, title: s.title, subjects: 'All subjects', days: 'Saturday – Thursday', time: s.time, shift: s.shift, description: s.tag }));
}
