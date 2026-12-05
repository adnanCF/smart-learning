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
