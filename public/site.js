tailwind.config = { theme: { extend: { colors: { brand: { DEFAULT: '#d4141c', dark: '#a80f16' } }, fontFamily: { sans: ['Manrope', 'system-ui', 'sans-serif'] } } } };
const SITE = {
  phone1: '01624-676835', phone2: '01964-317562',
  email: 'smartlearning9217@gmail.com',
  fb: 'https://www.facebook.com/profile.php?id=61573617203826',
  wa: 'https://wa.me/8801624676835',
  address: 'Against Ansar Camp, Gopalganj Sadar, Gopalganj'
};
const SCHEDULE = [
  { c: '4', time: '7:00 AM – 8:15 AM', shift: 'Morning', tag: 'Gentle, playful and caring. A joyful start that builds curiosity and confident reading, writing and number skills.' },
  { c: '5', time: '7:00 AM – 8:15 AM', shift: 'Morning', tag: 'Encouraging and engaging. Strengthens basics and builds a steady habit of daily study.' },
  { c: '6', time: '8:15 AM – 9:30 AM', shift: 'Morning', tag: 'Supportive and structured. Helps students move smoothly into higher-level subjects with clear concepts.' },
  { c: '7', time: '8:15 AM – 9:30 AM', shift: 'Morning', tag: 'Focused and practical. Sharpens understanding, problem-solving and independent thinking.' },
  { c: '8', time: '4:00 PM – 5:15 PM', shift: 'Evening', tag: 'Disciplined and thorough. Builds strong foundations with regular tests and careful feedback.' },
  { c: '9', time: '5:15 PM – 6:30 PM', shift: 'Evening', tag: 'Rigorous and goal-oriented. Deepens every subject and prepares students for the SSC years.' },
  { c: '10', time: '4:00 PM – 5:30 PM', shift: 'Evening', tag: 'Intensive and exam-focused. Revision, model tests and personal guidance for SSC success.' }
];
const NAV = [['Home', '/'], ['About Us', 'about'], ['Batch Schedule', 'schedule'], ['Fees', 'fees'], ['Contact', '/#contact']];

function siteInit() {
  const key = h => h === '/' ? 'home' : h.replace(/^\//, '').replace(/\.html$/, '');
  const here = (location.pathname.replace(/\/$/, '').split('/').pop() || 'home').replace(/\.html$/, '').replace(/^index$/, 'home');
  const link = (n, h, cls) => `<a href="${h}" class="${cls} ${key(h) === here ? 'text-brand' : ''}">${n}</a>`;
  const logo = `<a href="/" class="flex items-center gap-2"><img src="logo.png" class="h-12 w-12" alt="SMART LEARNING logo"><span class="font-extrabold tracking-wide text-lg leading-none">SMART <span class="text-brand">LEARNING</span></span></a>`;
  const hd = document.getElementById('site-header');
  if (hd) hd.innerHTML = `
  <div class="bg-neutral-50 border-b"><div class="max-w-[1600px] mx-auto px-3 sm:px-8 lg:px-12 py-2 flex items-center justify-between gap-2">
    <div class="flex items-center gap-1.5 bg-brand text-white font-semibold rounded-full px-2.5 sm:px-4 py-1.5 whitespace-nowrap text-[11px] min-[400px]:text-xs sm:text-sm"><span class="hidden min-[400px]:inline">📞</span><a href="tel:${SITE.phone1.replace(/-/g, '')}" class="hover:underline">${SITE.phone1}</a><span class="opacity-60">|</span><a href="tel:${SITE.phone2.replace(/-/g, '')}" class="hover:underline">${SITE.phone2}</a></div>
    <a href="student" class="bg-brand text-white font-semibold rounded-full px-2.5 sm:px-4 py-1.5 whitespace-nowrap text-[11px] min-[400px]:text-xs sm:text-sm hover:bg-brand-dark">Student Login</a>
  </div></div>
  <nav class="bg-white shadow-sm sticky top-0 z-30"><div class="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 h-16 flex items-center justify-between">
    ${logo}
    <div class="hidden md:flex gap-7 text-sm font-semibold">${NAV.map(([n, h]) => link(n, h, 'hover:text-brand')).join('')}</div>
    <button id="menuBtn" class="md:hidden text-2xl px-2" aria-label="Menu">☰</button>
  </div>
  <div id="mobMenu" class="hidden md:hidden border-t px-4 py-2 flex-col text-sm font-semibold">${NAV.map(([n, h]) => link(n, h, 'block py-2.5')).join('')}</div></nav>`;
  const mb = document.getElementById('menuBtn');
  if (mb) mb.onclick = () => document.getElementById('mobMenu').classList.toggle('hidden');

  const ft = document.getElementById('site-footer');
  if (ft) ft.innerHTML = `
  <footer class="bg-neutral-100 mt-16"><div class="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 py-10 grid sm:grid-cols-2 md:grid-cols-4 gap-8 text-sm">
    <div>${logo}<p class="mt-3 text-neutral-600">Be smart. Smart people can change the nation.</p>
      <div class="mt-3 flex gap-2"><a href="${SITE.fb}" target="_blank" rel="noopener" class="bg-brand text-white rounded-full px-3 py-1.5 font-semibold">Facebook</a><a href="${SITE.wa}" target="_blank" rel="noopener" class="border border-neutral-300 rounded-full px-3 py-1.5 font-semibold">WhatsApp</a></div></div>
    <div><h3 class="font-bold mb-3">Useful links</h3><div class="space-y-2 text-neutral-600">${NAV.map(([n, h]) => `<a href="${h}" class="block hover:text-brand">${n}</a>`).join('')}<a href="student" class="block hover:text-brand">Student Login</a></div></div>
    <div><h3 class="font-bold mb-3">Classes</h3><div class="flex flex-wrap gap-2 text-neutral-600">${SCHEDULE.map(x => `<a href="class-${x.c}" class="border rounded-full px-3 py-1 hover:border-brand hover:text-brand">Class ${x.c}</a>`).join('')}</div></div>
    <div><h3 class="font-bold mb-3">Contact</h3><div class="space-y-2 text-neutral-600">
      <p>📞 ${SITE.phone1}, ${SITE.phone2}</p><p>✉️ ${SITE.email}</p><p>📍 ${SITE.address}</p></div></div>
  </div><div class="border-t"><div class="max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 py-4 flex items-center justify-between gap-3 text-xs text-neutral-500"><p>© ${new Date().getFullYear()} SMART LEARNING (Smart Learning BD) – Coaching Centre in Gopalganj. স্মার্ট লার্নিং কোচিং সেন্টার, গোপালগঞ্জ।</p><a href="admin" class="font-semibold whitespace-nowrap shrink-0 hover:text-brand">Admin Login</a></div></div></footer>`;
}
document.addEventListener('DOMContentLoaded', siteInit);

async function getBatches() {
  try { const b = await api('batches'); if (b.length) return b; } catch (e) {}
  return SCHEDULE.map((s, i) => ({ id: i + 1, title: 'Class ' + s.c, subjects: 'All subjects', days: 'Saturday – Thursday', time: s.time, shift: s.shift, description: s.tag }));
}
