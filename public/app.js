async function api(path, o = {}) {
  const h = {};
  const t = o.key && localStorage.getItem(o.key);
  if (t) h.authorization = 'Bearer ' + t;
  let body = o.body;
  if (body && !(body instanceof FormData)) { h['content-type'] = 'application/json'; body = JSON.stringify(body); }
  const r = await fetch('/api/' + path, { method: o.method || 'GET', headers: h, body });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) {
    if (r.status === 401 && o.key) localStorage.removeItem(o.key);
    const e = new Error(d.error || 'Something went wrong'); e.status = r.status; throw e;
  }
  return d;
}
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = id => document.getElementById(id);
const fmtDate = s => s ? new Date(s.replace(' ', 'T') + 'Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '';
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const TYPE_LABEL = { lecture: 'Lecture Sheets', question: 'Exam Questions', answer: 'Exam Answers' };
const fmtDay = s => s ? new Date(s + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '';
const driveView = id => 'https://drive.google.com/file/d/' + id + '/view';
const driveDl = id => 'https://drive.google.com/uc?export=download&id=' + id;

function readPhoto(file, size) {
  return new Promise((res, rej) => {
    const r = new FileReader();
    r.onerror = () => rej(new Error('Could not read the image'));
    r.onload = () => {
      const im = new Image();
      im.onerror = () => rej(new Error('This file is not a valid image'));
      im.onload = () => {
        const s = Math.min(im.width, im.height), c = document.createElement('canvas');
        c.width = c.height = size;
        c.getContext('2d').drawImage(im, (im.width - s) / 2, (im.height - s) / 2, s, s, 0, 0, size, size);
        res(c.toDataURL('image/jpeg', 0.8));
      };
      im.src = r.result;
    };
    r.readAsDataURL(file);
  });
}
async function photoOf(id, size) { const f = $(id).files[0]; return f ? await readPhoto(f, size) : undefined; }
function avatar(photo, name, px) {
  const st = `width:${px}px;height:${px}px;min-width:${px}px`;
  return photo && /^data:image\//.test(photo)
    ? `<img src="${photo}" alt="" class="rounded-full object-cover" style="${st}">`
    : `<div class="rounded-full bg-red-100 text-brand font-bold grid place-items-center" style="${st};font-size:${Math.round(px / 2.4)}px">${esc((name || '?').trim().charAt(0).toUpperCase())}</div>`;
}
