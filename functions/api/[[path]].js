const E = new TextEncoder();
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
const J = (d, s = 200) => new Response(JSON.stringify(d), { status: s, headers: { 'content-type': 'application/json' } });
const err = (m, s = 400) => J({ error: m }, s);
const TYPES = ['lecture', 'question', 'answer'];
// Turns any Google Drive share link into a file ID
function driveId(url) {
  const u = String(url || '').trim();
  if (!/^https:\/\/(drive|docs)\.google\.com\//.test(u)) return null;
  const m = u.match(/\/d\/([A-Za-z0-9_-]{10,})/) || u.match(/[?&]id=([A-Za-z0-9_-]{10,})/);
  return m ? m[1] : null;
}

async function hmac(k, d) {
  const key = await crypto.subtle.importKey('raw', E.encode(k), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return hex(await crypto.subtle.sign('HMAC', key, E.encode(d)));
}
async function pbk(p, s) {
  const key = await crypto.subtle.importKey('raw', E.encode(p), 'PBKDF2', false, ['deriveBits']);
  return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: E.encode(s), iterations: 100000, hash: 'SHA-256' }, key, 256));
}
const hashPw = async p => { const s = hex(crypto.getRandomValues(new Uint8Array(8))); return s + ':' + await pbk(p, s); };
const checkPw = async (p, st) => { const [s, h] = st.split(':'); return (await pbk(p, s)) === h; };
const sign = async (env, p) => { const b = btoa(JSON.stringify(p)); return b + '.' + await hmac(env.SESSION_SECRET, b); };
async function verify(env, req) {
  const t = (req.headers.get('authorization') || '').replace('Bearer ', '');
  const [b, s] = t.split('.');
  if (!b || !s || s !== await hmac(env.SESSION_SECRET, b)) return null;
  try { const p = JSON.parse(atob(b)); return p.exp > Date.now() ? p : null; } catch { return null; }
}
const okPhoto = p => !p || (/^data:image\/(jpeg|png|webp);base64,/.test(p) && p.length < 400000);
const clean = v => String(v ?? '').trim();
const FKEYS = ['4', '5', '6', '7', '8', '9-science', '9-arts', '10-science', '10-arts'];
const okImg = p => /^data:image\/(jpeg|png|webp);base64,/.test(p) && p.length < 900000;
function featClasses(v) {
  const l = [].concat(v || []).map(clean).filter(Boolean);
  if (!l.length || l.includes('all')) return 'all';
  const ok = FKEYS.filter(k => l.includes(k));
  return ok.length ? ok.join(',') : null;
}


// The features table is created (and filled with the default cards) automatically the first time it is needed.
let featReady = false;
async function ensureFeatures(db) {
  if (featReady) return;
  await db.prepare(`CREATE TABLE IF NOT EXISTS features (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  classes TEXT NOT NULL DEFAULT 'all',
  title TEXT NOT NULL,
  title_bn TEXT NOT NULL DEFAULT '',
  details TEXT NOT NULL DEFAULT '',
  details_bn TEXT NOT NULL DEFAULT '',
  emoji TEXT NOT NULL DEFAULT '✨',
  special INTEGER NOT NULL DEFAULT 0,
  sort_order INTEGER NOT NULL DEFAULT 0,
  image TEXT,
  updated INTEGER NOT NULL DEFAULT 0
)`).run();
  await db.prepare(`INSERT INTO features (classes,title,title_bn,details,details_bn,emoji,special,sort_order,image,updated)
SELECT column1,column2,column3,column4,column5,column6,column7,column8,column9,column10 FROM (VALUES
('5','Primary Scholarship Exam preparation','','Focused, step-by-step preparation with realistic demo exams for the Primary Scholarship Exam, so students face it with confidence.','','🏆',1,10,'/images/c5-scholarship-1000.webp',0),
('5','Class Six admission exam preparation','','Smart, thorough preparation with timed demo exams for the Class Six school admission exam, so students are ready for the school they dream of.','','🏫',1,20,'/images/c5-class6-admission-1000.webp',0),
('all','Weekly & monthly exams','','Regular tests with a merit position for every student.','','📝',0,30,'/images/c5-exams-1000.webp',0),
('5','Online lecture sheets','','Lecture sheets and exam papers for {class} in the student portal.','','💻',0,40,'/images/c5-lecture-sheets-1000.webp',0),
('4,6,7,8,9-science,9-arts,10-science,10-arts','Online lecture sheets','','Lecture sheets and exam papers for {class} in the student portal.','','💻',0,40,NULL,0),
('all','Parent updates','','Check results and monthly fee status anytime.','','👨‍👩‍👧',0,50,'/images/c5-parent-updates-1000.webp',0),
('5','Home tutor option','','Skilled, trustworthy home tutors for {class}. Call to request.','','🏠',0,60,'/images/c5-home-tutor-1000.webp',0),
('4,6,7,8,9-science,9-arts,10-science,10-arts','Home tutor option','','Skilled, trustworthy home tutors for {class}. Call to request.','','🏠',0,60,NULL,0)
) WHERE NOT EXISTS (SELECT 1 FROM features)`).run();
  featReady = true;
}

// One-time upgrade to the card grid: adds the new fields and writes the new text. Pictures are kept.
async function upgradeWhy(db) {
  const done = () => db.prepare('SELECT link FROM why_cards LIMIT 1').first().then(() => true, () => false);
  if (await done()) return;
  const rows = [
    ['All subjects%','All Subjects','সকল বিষয়','চতুর্থ থেকে দশম শ্রেণী (Class 4 to 10)','বাংলা ও ইংরেজি\nগণিত ও বিজ্ঞান\nইতিহাস ও ভূগোল\nপদার্থবিজ্ঞান ও রসায়ন\nউচ্চতর গণিত ও জীববিজ্ঞান\nএবং অন্যান্য','Taught by BSc Engineering Students','','subjects',10],
    ['%batch%','Special Batch of only 10 Students','১০ জনের স্পেশাল ব্যাচ','মাত্র ১০ জন শিক্ষার্থী','','','প্রতিটি ব্যাচে সর্বোচ্চ ১০ জন শিক্ষার্থী। তাই প্রত্যেকে পায় পর্যাপ্ত সময়, ব্যক্তিগত যত্ন ও বিশেষ তত্ত্বাবধান।','',20],
    ['%lecture%','Lecture Sheet','লেকচার শিট','অনলাইন ও অফলাইন দুইভাবেই','','','ক্লাসে হাতে পাবেন প্রিন্ট করা লেকচার শিট (অফলাইন)। আর স্টুডেন্ট লগইন করে যেকোনো সময় অনলাইনে দেখতে ও ডাউনলোড করতে পারবেন।','lecture',30],
    ['Affordable%','Affordable Fees','সাশ্রয়ী বেতন','চলছে বিশেষ অফার','','','সবার সামর্থ্যের কথা ভেবে কম মাসিক বেতন, সাথে চলছে বিশেষ ছাড়ের অফার।','fees',40],
    ['%timing%','Fixed Timings','সময়সূচী','শনিবার থেকে বৃহস্পতিবার','','','সকাল (৭:০০ - ৯:৩০) ও বিকাল (৪:০০ - ৬:৩০) সুনির্দিষ্ট সময়সূচী। কোনো ক্লাস মিস হওয়ার সুযোগ নেই।','schedule',50],
    ['%exam%','Weekly and Monthly Exams','সাপ্তাহিক ও মাসিক পরীক্ষা','মূল্যায়ন ও অগ্রগতি যাচাই','','','প্রতি শনিবার সাপ্তাহিক পরীক্ষা, সাথে মাসিক পরীক্ষা। প্রত্যেক শিক্ষার্থী পায় মেধাক্রম, তাই অগ্রগতি সহজেই বোঝা যায়।','',60],
    ['Parent%','Parent Updates','অভিভাবকদের সাথে সংযোগ','সরাসরি আপডেট','','','সাপ্তাহিক ও মাসিক পরীক্ষার ফলাফল এসএমএস ও নিয়মিত অভিভাবক সভার মাধ্যমে অবহিতকরণ।','',70]
  ];
  const now = Date.now();
  const steps = ['tag', 'items', 'link'].map(c => db.prepare(`ALTER TABLE why_cards ADD COLUMN ${c} TEXT NOT NULL DEFAULT ''`));
  steps.push(db.prepare("INSERT INTO why_cards (title) SELECT 'Special Batch' WHERE NOT EXISTS (SELECT 1 FROM why_cards WHERE title LIKE '%batch%')"));
  for (const [match, title, bn, tag, items, details, detailsBn, link, order] of rows)
    steps.push(db.prepare("UPDATE why_cards SET title=?,title_bn=?,tag=?,items=?,details=?,details_bn=?,link=?,sort_order=?,updated=? WHERE title LIKE ? AND link='' AND tag=''")
      .bind(title, bn, tag, items, details, detailsBn, link, order, now, match));
  // batch() is one transaction. If another request upgraded first, this one rolls back.
  try { await db.batch(steps); } catch (e) { if (!await done()) throw e; }
}
let whyReady = false;
async function ensureWhy(db) {
  if (whyReady) return;
  await db.prepare(`CREATE TABLE IF NOT EXISTS why_cards (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  title_bn TEXT NOT NULL DEFAULT '',
  details TEXT NOT NULL DEFAULT '',
  details_bn TEXT NOT NULL DEFAULT '',
  image TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  active INTEGER NOT NULL DEFAULT 1,
  updated INTEGER NOT NULL DEFAULT 0
)`).run();
  await db.prepare(`INSERT INTO why_cards (title,title_bn,details,details_bn,image,sort_order,active,updated)
SELECT column1,column2,column3,column4,column5,column6,column7,column8 FROM (VALUES
('All subjects','সকল বিষয়','Taught by trained engineering graduates, from Class 4 to 10.','','/images/why-subjects.jpg',10,1,0),
('Fixed timings','নির্ধারিত সময়সূচী','Saturday to Thursday, with a set time for every class.','','/images/why-timings.jpg',20,1,0),
('Regular exams','নিয়মিত পরীক্ষা','Weekly and monthly exams, with a merit position for every student.','','/images/why-exams.jpg',30,1,0),
('Online lecture sheets','অনলাইন লেকচার শিট','Lecture sheets and exam papers for your class, anytime.','','/images/why-lecture-v2.jpg',40,1,0),
('Parent updates','অভিভাবকদের সাথে সংযোগ','Check results and monthly fee status anytime.','','/images/why-parents.jpg',50,1,0),
('Affordable fees','সাশ্রয়ী বেতন','Low monthly fees with a running offer.','','/images/why-fees-v2.jpg',60,1,0)
) WHERE NOT EXISTS (SELECT 1 FROM why_cards)`).run();
  await upgradeWhy(db);
  whyReady = true;
}
const WHY_COLS = "id,title,title_bn,tag,items,link,details,details_bn,sort_order,active,updated,CASE WHEN image IS NULL OR image='' THEN '' WHEN substr(image,1,5)='data:' THEN 'blob' ELSE image END AS image";

let heroReady = false;
async function ensureHero(db) {
  if (heroReady) return;
  await db.prepare(`CREATE TABLE IF NOT EXISTS hero_slides (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  image TEXT,
  alt TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  active INTEGER NOT NULL DEFAULT 1,
  updated INTEGER NOT NULL DEFAULT 0
)`).run();
  await db.prepare(`CREATE TABLE IF NOT EXISTS site_settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL DEFAULT ''
)`).run();
  await db.prepare(`INSERT INTO hero_slides (image,alt,sort_order,active,updated)
SELECT column1,column2,column3,column4,column5 FROM (VALUES
('/images/slide-1.jpg','SMART LEARNING coaching centre in Gopalganj – admission open for Class 4 to 10',10,1,0),
('/images/slide-2.jpg','A SMART LEARNING teacher explaining a lesson in class',20,1,0),
('/images/slide-3.jpg','Students taking weekly and monthly exams',30,1,0),
('/images/slide-4.jpg','A skilled and trustworthy home tutor guiding a student',40,1,0)
) WHERE NOT EXISTS (SELECT 1 FROM hero_slides)`).run();
  heroReady = true;
}
const HERO_KEYS = ['eyebrow', 'title', 'text', 'btn_call', 'btn_login', 'btn_fees'].flatMap(k => ['hero_' + k, 'hero_' + k + '_bn']);
const HERO_COLS = "id,alt,sort_order,active,updated,CASE WHEN image IS NULL OR image='' THEN '' WHEN substr(image,1,5)='data:' THEN 'blob' ELSE image END AS image";
async function heroText(db) {
  const o = {};
  for (const r of (await db.prepare('SELECT key,value FROM site_settings').all()).results) if (HERO_KEYS.includes(r.key)) o[r.key] = r.value;
  return o;
}

let admReady = false;
async function ensureAdmissions(db) {
  if (admReady) return;
  await db.prepare(`CREATE TABLE IF NOT EXISTS admissions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ref TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  father TEXT NOT NULL,
  mother TEXT NOT NULL,
  class TEXT NOT NULL,
  institution TEXT NOT NULL,
  mobile TEXT NOT NULL,
  whatsapp TEXT NOT NULL,
  address TEXT NOT NULL,
  pay_method TEXT NOT NULL,
  pay_ref TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL,
  fee INTEGER NOT NULL DEFAULT 0,
  note TEXT NOT NULL DEFAULT '',
  created INTEGER NOT NULL,
  updated INTEGER NOT NULL,
  paid_at INTEGER NOT NULL DEFAULT 0
)`).run();
  await db.prepare(`CREATE TABLE IF NOT EXISTS site_settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL DEFAULT ''
)`).run();
  admReady = true;
}
const ADM_CLASSES = ['Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8', 'Class 9 Science', 'Class 9 Arts', 'Class 10 Science', 'Class 10 Arts'];
const ADM_STATUS = ['admitted', 'pending', 'paid', 'rejected'];
const ADM_COLS = 'id,ref,name,father,mother,class,institution,mobile,whatsapp,address,pay_method,pay_ref,status,fee,note,created,updated,paid_at';
const normMobile = v => { let d = String(v || '').replace(/\D/g, ''); if (d.startsWith('880')) d = '0' + d.slice(3); return d; };
const okMobile = v => /^01[3-9]\d{8}$/.test(v);
const FEE_SLUGS = ['4', '5', '6', '7', '8', '9-science', '9-arts', '10-science', '10-arts'];
async function admSettings(db) {
  const o = { fee: 0, fees: {}, number: '01540-128617' };
  for (const r of (await db.prepare("SELECT key,value FROM site_settings WHERE key LIKE 'adm_%'").all()).results) {
    if (r.key === 'adm_fee') o.fee = parseInt(r.value) || 0;
    else if (r.key === 'adm_pay_number') { if (r.value) o.number = r.value; }
    else if (r.key.startsWith('adm_fee_')) { const s = r.key.slice(8); if (FEE_SLUGS.includes(s) && parseInt(r.value)) o.fees[s] = parseInt(r.value); }
  }
  return o;
}
const feeFor = (st, klass) => { const m = /^Class (\d+)(?: (Science|Arts))?$/.exec(klass) || []; const slug = m[1] ? m[1] + (m[2] ? '-' + m[2].toLowerCase() : '') : ''; return st.fees[slug] || st.fee || 0; };
function newRef() {
  const al = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', b = crypto.getRandomValues(new Uint8Array(8));
  return 'SLA-' + [...b].map(x => al[x % al.length]).join('');
}

const seg0 = p => p.split('/')[0];

// Login limit: 5 tries per ID and 30 per network (IP) in 15 minutes.
const LOGIN_WINDOW = 15 * 60 * 1000;
let loginReady = false;
async function ensureLogin(db) {
  if (loginReady) return;
  await db.prepare('CREATE TABLE IF NOT EXISTS login_attempts (key TEXT PRIMARY KEY, n INTEGER NOT NULL, reset INTEGER NOT NULL)').run();
  loginReady = true;
}
// Counts the try and returns the new total in one statement, so parallel requests cannot slip past.
const countTry = (db, key, now) => db.prepare('INSERT INTO login_attempts (key,n,reset) VALUES (?,1,?) ON CONFLICT(key) DO UPDATE SET n=n+1 RETURNING n,reset').bind(key, now + LOGIN_WINDOW).first();

export async function onRequest({ request, env, params }) {
  const path = [].concat(params.path || []).join('/');
  const m = request.method;
  const db = env.DB;
  try {
    // ---------- public ----------
    if (path === 'notices' && m === 'GET')
      return J((await db.prepare('SELECT * FROM notices ORDER BY id DESC LIMIT 50').all()).results);

    if (path === 'teachers' && m === 'GET')
      return J((await db.prepare('SELECT id,name,degree,institute,photo,sort_order FROM teachers ORDER BY sort_order,id').all()).results);

    if (path === 'batches' && m === 'GET')
      return J((await db.prepare('SELECT id,title,subjects,days,time,shift,description,sort_order FROM batches ORDER BY sort_order,id').all()).results);

    if (path === 'feeplans' && m === 'GET')
      return J((await db.prepare('SELECT id,title,group_key,note,regular,offer,sort_order FROM fee_plans ORDER BY sort_order,id').all()).results);

    if (path === 'features' && m === 'GET') {
      await ensureFeatures(db);
      return J((await db.prepare("SELECT id,classes,title,title_bn,details,details_bn,emoji,special,sort_order,updated,CASE WHEN image IS NULL OR image='' THEN '' WHEN substr(image,1,5)='data:' THEN 'blob' ELSE image END AS image FROM features ORDER BY sort_order,id").all()).results);
    }

    if (path === 'why' && m === 'GET') {
      await ensureWhy(db);
      return J((await db.prepare('SELECT ' + WHY_COLS + ' FROM why_cards WHERE active=1 ORDER BY sort_order,id').all()).results);
    }

    if (path === 'admission-info' && m === 'GET') { await ensureAdmissions(db); return J(await admSettings(db)); }

    if (path === 'admission' && m === 'POST') {
      await ensureAdmissions(db);
      const b = await request.json().catch(() => ({}));
      if (clean(b.website)) return J({ ok: true });
      const f = { name: clean(b.name), father: clean(b.father), mother: clean(b.mother), institution: clean(b.institution), address: clean(b.address) };
      const cls = clean(b.class), grp = clean(b.group), mobile = normMobile(b.mobile), wa = normMobile(b.whatsapp);
      let klass = 'Class ' + cls;
      if (cls === '9' || cls === '10') { if (!['Science', 'Arts'].includes(grp)) return err('Please choose Science or Arts'); klass += ' ' + grp; }
      if (!ADM_CLASSES.includes(klass)) return err('Please fill in all the required fields.');
      if (Object.values(f).some(v => v.length < 2) || f.name.length > 80 || f.father.length > 80 || f.mother.length > 80 || f.institution.length > 120 || f.address.length > 250) return err('Please fill in all the required fields.');
      if (!okMobile(mobile) || !okMobile(wa)) return err('Enter a valid 11-digit mobile number, like 01XXXXXXXXX');
      const pm = clean(b.pay_method), payRef = clean(b.pay_ref).slice(0, 40);
      if (!['cash', 'bkash', 'nagad'].includes(pm)) return err('Please choose a payment option');
      if (pm !== 'cash' && (payRef.length < 4 || !b.confirmed)) return err('Please fill in all the required fields.');
      const day = Date.now() - 86400000;
      const dup = await db.prepare('SELECT COUNT(*) c FROM admissions WHERE mobile=? AND created>? AND lower(name)=lower(?)').bind(mobile, day, f.name).first();
      if (dup && dup.c > 0) return err('We already have an application for this student. Please use “Check status” with your Application ID.');
      const many = await db.prepare('SELECT COUNT(*) c FROM admissions WHERE mobile=? AND created>?').bind(mobile, day).first();
      if (many && many.c >= 5) return err('Too many applications from this number today. Please call us.');
      const fee = feeFor(await admSettings(db), klass), now = Date.now(), status = pm === 'cash' ? 'admitted' : 'pending';
      let ref = newRef();
      for (let i = 0; i < 5 && await db.prepare('SELECT 1 x FROM admissions WHERE ref=?').bind(ref).first(); i++) ref = newRef();
      await db.prepare('INSERT INTO admissions (ref,name,father,mother,class,institution,mobile,whatsapp,address,pay_method,pay_ref,status,fee,note,created,updated,paid_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)')
        .bind(ref, f.name, f.father, f.mother, klass, f.institution, mobile, wa, f.address, pm, pm === 'cash' ? '' : payRef, status, fee, '', now, now, 0).run();
      return J({ ref, status });
    }

    if (path === 'admission-status' && m === 'POST') {
      await ensureAdmissions(db);
      const b = await request.json().catch(() => ({}));
      const r = await db.prepare('SELECT ' + ADM_COLS + ' FROM admissions WHERE ref=?').bind(clean(b.ref).toUpperCase()).first();
      if (!r || normMobile(b.mobile) !== r.mobile) return err('No application was found with this ID and mobile number.', 404);
      return J({ ...r, number: (await admSettings(db)).number });
    }

    if (path === 'hero' && m === 'GET') {
      await ensureHero(db);
      return J({ slides: (await db.prepare('SELECT ' + HERO_COLS + ' FROM hero_slides WHERE active=1 ORDER BY sort_order,id').all()).results, text: await heroText(db) });
    }

    if ((seg0(path) === 'feature-image' || seg0(path) === 'why-image' || seg0(path) === 'hero-image') && m === 'GET') {
      const tbl = seg0(path) === 'why-image' ? 'why_cards' : seg0(path) === 'hero-image' ? 'hero_slides' : 'features';
      const r = await db.prepare('SELECT image FROM ' + tbl + ' WHERE id=?').bind(parseInt(path.split('/')[1])).first();
      const mm = r && r.image && r.image.match(/^data:(image\/(?:jpeg|png|webp));base64,(.+)$/);
      if (!mm) return new Response('Not found', { status: 404 });
      const bin = atob(mm[2]), buf = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) buf[i] = bin.charCodeAt(i);
      return new Response(buf, { headers: { 'content-type': mm[1], 'cache-control': 'public, max-age=31536000, immutable' } });
    }

    if (path === 'login' && m === 'POST') {
      if (!env.SESSION_SECRET) return err('Server not configured: SESSION_SECRET is missing', 500);
      const { role, id, password } = await request.json().catch(() => ({}));
      await ensureLogin(db);
      const now = Date.now();
      await db.prepare('DELETE FROM login_attempts WHERE reset<?').bind(now).run();
      const ip = request.headers.get('cf-connecting-ip') || 'unknown';
      const idKey = 'id|' + ip + '|' + (role === 'admin' ? 'admin|' : 'student|') + clean(id).toUpperCase().slice(0, 40), ipKey = 'ip|' + ip;
      const byIp = await countTry(db, ipKey, now);
      const hit = byIp.n > 30 ? byIp : await countTry(db, idKey, now);
      if (byIp.n > 30 || hit.n > 5) return err('Too many login attempts. Try again in ' + Math.max(1, Math.ceil((hit.reset - now) / 60000)) + ' minutes.', 429);
      // A successful login clears this ID and does not count against the network.
      const passed = () => db.batch([
        db.prepare('DELETE FROM login_attempts WHERE key=?').bind(idKey),
        db.prepare('UPDATE login_attempts SET n=n-1 WHERE key=?').bind(ipKey)
      ]);
      const exp = Date.now() + 24 * 3600 * 1000;
      if (role === 'admin') {
        if (clean(id) === env.ADMIN_USER && password === env.ADMIN_PASS) {
          await passed();
          return J({ token: await sign(env, { role: 'admin', id: clean(id), exp }) });
        }
        return err('Wrong admin ID or password', 401);
      }
      const s = await db.prepare('SELECT * FROM students WHERE id=?').bind(clean(id).toUpperCase()).first();
      if (s && await checkPw(password || '', s.password_hash)) {
        await passed();
        return J({ token: await sign(env, { role: 'student', id: s.id, exp }) });
      }
      return err('Wrong Student ID or password', 401);
    }

    const u = await verify(env, request);
    if (!u) return err('Please log in', 401);
    const seg = path.split('/');

    // ---------- student ----------
    if (path === 'me' && m === 'GET') {
      if (u.role !== 'student') return err('Students only', 403);
      const profile = await db.prepare('SELECT id,name,class,batch,guardian_phone,photo FROM students WHERE id=?').bind(u.id).first();
      if (!profile) return err('Account removed', 401);
      const results = (await db.prepare('SELECT exam_name,marks,total,merit_position FROM results WHERE student_id=? ORDER BY id DESC').bind(u.id).all()).results;
      const fees = (await db.prepare('SELECT year,month,status FROM fees WHERE student_id=?').bind(u.id).all()).results;
      const files = (await db.prepare("SELECT id,title,class,type,file_id,file_date FROM files WHERE class=? OR class='All' ORDER BY file_date DESC, id DESC").bind(profile.class).all()).results;
      return J({ profile, results, fees, files });
    }

    // ---------- admin ----------
    if (seg[0] !== 'admin') return err('Not found', 404);
    if (u.role !== 'admin') return err('Admin only', 403);
    const [, res, rid] = seg;

    if (res === 'students') {
      if (m === 'GET') return J((await db.prepare('SELECT id,name,class,batch,guardian_phone,photo FROM students ORDER BY class,id').all()).results);
      if (m === 'POST') {
        const b = await request.json();
        const id = clean(b.id).toUpperCase();
        if (!/^[A-Z0-9-]{2,20}$/.test(id)) return err('Student ID may use letters, numbers and dashes only (e.g. SL-101)');
        if (!clean(b.name) || !clean(b.class) || !clean(b.batch) || !clean(b.guardian_phone)) return err('Fill in all student details');
        if (clean(b.password).length < 4) return err('Password must be at least 4 characters');
        if (await db.prepare('SELECT 1 FROM students WHERE id=?').bind(id).first()) return err('This Student ID already exists');
        if (!okPhoto(b.photo)) return err('Photo is not a valid image');
        await db.prepare('INSERT INTO students (id,name,class,batch,guardian_phone,password_hash,photo) VALUES (?,?,?,?,?,?,?)')
          .bind(id, clean(b.name), clean(b.class), clean(b.batch), clean(b.guardian_phone), await hashPw(clean(b.password)), b.photo || null).run();
        return J({ ok: true });
      }
      if (m === 'PUT') {
        const b = await request.json();
        if (!clean(b.name) || !clean(b.class) || !clean(b.batch) || !clean(b.guardian_phone)) return err('Fill in all student details');
        if (clean(b.password) && clean(b.password).length < 4) return err('Password must be at least 4 characters');
        if (b.photo && !okPhoto(b.photo)) return err('Photo is not a valid image');
        await db.prepare('UPDATE students SET name=?,class=?,batch=?,guardian_phone=? WHERE id=?')
          .bind(clean(b.name), clean(b.class), clean(b.batch), clean(b.guardian_phone), rid).run();
        if (clean(b.password)) {
          await db.prepare('UPDATE students SET password_hash=? WHERE id=?').bind(await hashPw(clean(b.password)), rid).run();
        }
        if (b.photo) {
          await db.prepare('UPDATE students SET photo=? WHERE id=?').bind(b.photo, rid).run();
        }
        return J({ ok: true });
      }
      if (m === 'DELETE') {
        await db.batch([
          db.prepare('DELETE FROM results WHERE student_id=?').bind(rid),
          db.prepare('DELETE FROM fees WHERE student_id=?').bind(rid),
          db.prepare('DELETE FROM students WHERE id=?').bind(rid)
        ]);
        return J({ ok: true });
      }
    }

    if (res === 'feeplans') {
      if (m === 'POST' || m === 'PUT') {
        const b = await request.json();
        const reg = parseInt(b.regular), off = parseInt(b.offer);
        if (!clean(b.title) || !(reg >= 0) || !(off >= 0)) return err('Enter the title, regular fee and offer fee (numbers)');
        const vals = [clean(b.title), clean(b.group_key), clean(b.note), reg, off, parseInt(b.sort_order) || 0];
        if (m === 'POST') await db.prepare('INSERT INTO fee_plans (title,group_key,note,regular,offer,sort_order) VALUES (?,?,?,?,?,?)').bind(...vals).run();
        else await db.prepare('UPDATE fee_plans SET title=?,group_key=?,note=?,regular=?,offer=?,sort_order=? WHERE id=?').bind(...vals, rid).run();
        return J({ ok: true });
      }
      if (m === 'DELETE') { await db.prepare('DELETE FROM fee_plans WHERE id=?').bind(rid).run(); return J({ ok: true }); }
    }

    if (res === 'batches') {
      if (m === 'POST' || m === 'PUT') {
        const b = await request.json();
        if (!clean(b.title) || !clean(b.time)) return err('Enter the class name and the time');
        const vals = [clean(b.title), clean(b.subjects), clean(b.days), clean(b.time), clean(b.shift), clean(b.description), parseInt(b.sort_order) || 0];
        if (m === 'POST') await db.prepare('INSERT INTO batches (title,subjects,days,time,shift,description,sort_order) VALUES (?,?,?,?,?,?,?)').bind(...vals).run();
        else await db.prepare('UPDATE batches SET title=?,subjects=?,days=?,time=?,shift=?,description=?,sort_order=? WHERE id=?').bind(...vals, rid).run();
        return J({ ok: true });
      }
      if (m === 'DELETE') { await db.prepare('DELETE FROM batches WHERE id=?').bind(rid).run(); return J({ ok: true }); }
    }

    if (res === 'teachers') {
      if (m === 'POST' || m === 'PUT') {
        const b = await request.json();
        if (!clean(b.name)) return err('Enter the teacher name');
        if (!okPhoto(b.photo)) return err('Photo is not a valid image');
        const ord = parseInt(b.sort_order) || 0;
        if (m === 'POST') {
          await db.prepare('INSERT INTO teachers (name,degree,institute,photo,sort_order) VALUES (?,?,?,?,?)')
            .bind(clean(b.name), clean(b.degree), clean(b.institute), b.photo || null, ord).run();
        } else {
          await db.prepare('UPDATE teachers SET name=?,degree=?,institute=?,sort_order=? WHERE id=?')
            .bind(clean(b.name), clean(b.degree), clean(b.institute), ord, rid).run();
          if (b.photo) await db.prepare('UPDATE teachers SET photo=? WHERE id=?').bind(b.photo, rid).run();
        }
        return J({ ok: true });
      }
      if (m === 'DELETE') { await db.prepare('DELETE FROM teachers WHERE id=?').bind(rid).run(); return J({ ok: true }); }
    }

    if (res === 'admissions') {
      await ensureAdmissions(db);
      if (m === 'GET') return J((await db.prepare('SELECT ' + ADM_COLS + ' FROM admissions ORDER BY id DESC LIMIT 1000').all()).results);
      if (m === 'PUT') {
        const b = await request.json();
        if (!ADM_STATUS.includes(b.status)) return err('Invalid status');
        const now = Date.now(), cur = await db.prepare('SELECT status,paid_at FROM admissions WHERE id=?').bind(rid).first();
        if (!cur) return err('Not found', 404);
        const paidAt = b.status === 'paid' ? (cur.paid_at || now) : 0;
        await db.prepare('UPDATE admissions SET status=?,note=?,updated=?,paid_at=? WHERE id=?').bind(b.status, clean(b.note).slice(0, 300), now, paidAt, rid).run();
        return J({ ok: true });
      }
      if (m === 'DELETE') { await db.prepare('DELETE FROM admissions WHERE id=?').bind(rid).run(); return J({ ok: true }); }
    }

    if (res === 'admission-settings') {
      await ensureAdmissions(db);
      if (m === 'GET') return J(await admSettings(db));
      if (m === 'PUT') {
        const b = await request.json(), fee = clean(b.fee).replace(/[^0-9]/g, '').slice(0, 6), num = clean(b.number), fees = b.fees || {};
        if (num && !/^[0-9+\- ]{10,20}$/.test(num)) return err('Enter a valid payment number');
        const pairs = [['adm_fee', fee], ['adm_pay_number', num]];
        for (const s of FEE_SLUGS) if (s in fees) pairs.push(['adm_fee_' + s, clean(fees[s]).replace(/[^0-9]/g, '').slice(0, 6)]);
        for (const [k, v] of pairs) {
          if (v) await db.prepare('INSERT INTO site_settings (key,value) VALUES (?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value').bind(k, v).run();
          else await db.prepare('DELETE FROM site_settings WHERE key=?').bind(k).run();
        }
        return J({ ok: true });
      }
    }

    if (res === 'hero-slides') {
      await ensureHero(db);
      if (m === 'GET') return J((await db.prepare('SELECT ' + HERO_COLS + ' FROM hero_slides ORDER BY sort_order,id').all()).results);
      if (m === 'POST' || m === 'PUT') {
        const b = await request.json();
        if (b.image && !okImg(b.image)) return err('The image is not valid or is too large');
        if (m === 'POST' && !b.image) return err('Choose a picture for the slide');
        const vals = [clean(b.alt).slice(0, 200), parseInt(b.sort_order) || 0, b.active === false ? 0 : 1];
        const now = Date.now();
        if (m === 'POST') {
          await db.prepare('INSERT INTO hero_slides (alt,sort_order,active,image,updated) VALUES (?,?,?,?,?)').bind(...vals, b.image, now).run();
        } else {
          await db.prepare('UPDATE hero_slides SET alt=?,sort_order=?,active=?,updated=? WHERE id=?').bind(...vals, now, rid).run();
          if (b.image) await db.prepare('UPDATE hero_slides SET image=? WHERE id=?').bind(b.image, rid).run();
        }
        return J({ ok: true });
      }
      if (m === 'DELETE') { await db.prepare('DELETE FROM hero_slides WHERE id=?').bind(rid).run(); return J({ ok: true }); }
    }

    if (res === 'hero-text') {
      await ensureHero(db);
      if (m === 'GET') return J(await heroText(db));
      if (m === 'PUT') {
        const b = await request.json(), v = b.values || {};
        for (const k of HERO_KEYS) {
          if (!(k in v)) continue;
          const val = clean(v[k]).slice(0, 600);
          if (val) await db.prepare('INSERT INTO site_settings (key,value) VALUES (?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value').bind(k, val).run();
          else await db.prepare('DELETE FROM site_settings WHERE key=?').bind(k).run();
        }
        return J({ ok: true });
      }
    }

    if (res === 'why') {
      await ensureWhy(db);
      if (m === 'GET') return J((await db.prepare('SELECT ' + WHY_COLS + ' FROM why_cards ORDER BY sort_order,id').all()).results);
      if (m === 'POST' || m === 'PUT') {
        const b = await request.json();
        if (!clean(b.title)) return err('Enter the card title');
        if (b.image && !okImg(b.image)) return err('The image is not valid or is too large');
        const vals = [clean(b.title).slice(0, 120), clean(b.title_bn).slice(0, 120), clean(b.details).slice(0, 400), clean(b.details_bn).slice(0, 400), parseInt(b.sort_order) || 0, b.active === false ? 0 : 1];
        const extra = [clean(b.tag).slice(0, 80), clean(b.items).slice(0, 500), ['subjects', 'lecture', 'fees', 'schedule'].includes(b.link) ? b.link : ''];
        const now = Date.now();
        if (m === 'POST') {
          const added = await db.prepare('INSERT INTO why_cards (title,title_bn,details,details_bn,sort_order,active,image,updated) VALUES (?,?,?,?,?,?,?,?)').bind(...vals, b.image || null, now).run();
          await db.prepare('UPDATE why_cards SET tag=?,items=?,link=? WHERE id=?').bind(...extra, added.meta.last_row_id).run();
        } else {
          await db.prepare('UPDATE why_cards SET tag=?,items=?,link=? WHERE id=?').bind(...extra, rid).run();
          await db.prepare('UPDATE why_cards SET title=?,title_bn=?,details=?,details_bn=?,sort_order=?,active=?,updated=? WHERE id=?').bind(...vals, now, rid).run();
          if (b.image) await db.prepare('UPDATE why_cards SET image=? WHERE id=?').bind(b.image, rid).run();
          else if (b.remove_image) await db.prepare('UPDATE why_cards SET image=NULL WHERE id=?').bind(rid).run();
        }
        return J({ ok: true });
      }
      if (m === 'DELETE') { await db.prepare('DELETE FROM why_cards WHERE id=?').bind(rid).run(); return J({ ok: true }); }
    }

    if (res === 'features') {
      await ensureFeatures(db);
      if (m === 'POST' || m === 'PUT') {
        const b = await request.json();
        if (!clean(b.title)) return err('Enter the feature title');
        const cls = featClasses(b.classes);
        if (!cls) return err('Choose at least one class');
        if (b.image && !okImg(b.image)) return err('The image is not valid or is too large');
        const vals = [cls, clean(b.title).slice(0, 150), clean(b.title_bn).slice(0, 150), clean(b.details).slice(0, 600), clean(b.details_bn).slice(0, 600),
          (clean(b.emoji) || 'sparkle').slice(0, 24), b.special ? 1 : 0, parseInt(b.sort_order) || 0];
        const now = Date.now();
        if (m === 'POST') {
          await db.prepare('INSERT INTO features (classes,title,title_bn,details,details_bn,emoji,special,sort_order,image,updated) VALUES (?,?,?,?,?,?,?,?,?,?)')
            .bind(...vals, b.image || null, now).run();
        } else {
          await db.prepare('UPDATE features SET classes=?,title=?,title_bn=?,details=?,details_bn=?,emoji=?,special=?,sort_order=?,updated=? WHERE id=?').bind(...vals, now, rid).run();
          if (b.image) await db.prepare('UPDATE features SET image=? WHERE id=?').bind(b.image, rid).run();
          else if (b.remove_image) await db.prepare('UPDATE features SET image=NULL WHERE id=?').bind(rid).run();
        }
        return J({ ok: true });
      }
      if (m === 'DELETE') { await db.prepare('DELETE FROM features WHERE id=?').bind(rid).run(); return J({ ok: true }); }
    }

    if (res === 'files') {
      if (m === 'GET') return J((await db.prepare('SELECT id,title,class,type,file_id,file_date FROM files ORDER BY file_date DESC, id DESC').all()).results);
      if (m === 'POST') {
        const b = await request.json();
        const title = clean(b.title), cls = clean(b.class), type = clean(b.type);
        if (!title || !cls || !TYPES.includes(type)) return err('Fill in title, class and category');
        const fid = driveId(b.url);
        if (!fid) return err('This is not a valid Google Drive file link. Use the Share link of a file, like https://drive.google.com/file/d/.../view');
        const date = /^\d{4}-\d{2}-\d{2}$/.test(clean(b.date)) ? clean(b.date) : new Date().toISOString().slice(0, 10);
        await db.prepare('INSERT INTO files (title,class,type,file_id,file_date) VALUES (?,?,?,?,?)').bind(title, cls, type, fid, date).run();
        return J({ ok: true });
      }
      if (m === 'DELETE') { await db.prepare('DELETE FROM files WHERE id=?').bind(rid).run(); return J({ ok: true }); }
    }

    if (res === 'results') {
      if (m === 'GET') return J((await db.prepare('SELECT * FROM results WHERE student_id=? ORDER BY id DESC').bind(clean(new URL(request.url).searchParams.get('student_id')).toUpperCase()).all()).results);
      if (m === 'POST') {
        const b = await request.json();
        const sid = clean(b.student_id).toUpperCase();
        if (!await db.prepare('SELECT 1 FROM students WHERE id=?').bind(sid).first()) return err('No student with this ID');
        const marks = parseFloat(b.marks), total = parseFloat(b.total);
        if (!clean(b.exam_name) || isNaN(marks) || isNaN(total)) return err('Enter exam name, marks and total marks');
        await db.prepare('INSERT INTO results (student_id,exam_name,marks,total,merit_position) VALUES (?,?,?,?,?)').bind(sid, clean(b.exam_name), marks, total, clean(b.merit_position)).run();
        return J({ ok: true });
      }
      if (m === 'DELETE') { await db.prepare('DELETE FROM results WHERE id=?').bind(rid).run(); return J({ ok: true }); }
    }

    if (res === 'fees') {
      if (m === 'GET') {
        const y = parseInt(new URL(request.url).searchParams.get('year'));
        return J((await db.prepare('SELECT month,status FROM fees WHERE student_id=? AND year=?').bind(rid.toUpperCase(), y).all()).results);
      }
      if (m === 'PUT') {
        const b = await request.json();
        const sid = clean(b.student_id).toUpperCase();
        if (!['Paid', 'Due'].includes(b.status) || !(b.month >= 1 && b.month <= 12)) return err('Invalid fee data');
        if (!await db.prepare('SELECT 1 FROM students WHERE id=?').bind(sid).first()) return err('No student with this ID');
        await db.prepare('INSERT INTO fees (student_id,year,month,status) VALUES (?,?,?,?) ON CONFLICT(student_id,year,month) DO UPDATE SET status=excluded.status')
          .bind(sid, parseInt(b.year), parseInt(b.month), b.status).run();
        return J({ ok: true });
      }
    }

    if (res === 'notices') {
      if (m === 'POST') {
        const b = await request.json();
        if (!clean(b.title) || !clean(b.body)) return err('Enter a title and message');
        await db.prepare('INSERT INTO notices (title,body) VALUES (?,?)').bind(clean(b.title), clean(b.body)).run();
        return J({ ok: true });
      }
      if (m === 'DELETE') { await db.prepare('DELETE FROM notices WHERE id=?').bind(rid).run(); return J({ ok: true }); }
    }
    return err('Not found', 404);
  } catch (e) {
    return err('Server error: ' + e.message, 500);
  }
}
