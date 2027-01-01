import { firebaseConfig } from './firebase-config.js';

const V = '10.14.1';
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const KINDS = { exam: 'اختبار', quiz: 'كويز', deadline: 'تسليم', other: 'موعد' };
const TYPES = { summary: 'ملخص', file: 'ملف', question: 'سؤال', event: 'موعد' };
const LS = 'utas-my-exams';

let TT = [], posts = [], answers = [], admin = false, annAll = false;
let users = null, usersErr = false, usersBusy = false;   // صفحة المشرفين
let visits = null, visitsErr = false, visitsBusy = false;   // عداد الزوار (للمشرفين بس)
let ratings = null, rateErr = false, notes = [], myNote = null, rateDraft = null, rateMsg = '';   // تقييم الموقع
let fb = null, me = null, account = null;          // me = Firebase user, account = users/{uid} doc
// authReady: Firebase رد على حالة الدخول (قبلها ما نعرف إذا الطالب داخل). adminReady: انقرت صلاحية المشرف للحساب الحالي
let authReady = false, adminReady = false;
// المسؤولين: المالكة ثابتة، والباقي إيميلات تضيفها المالكة من لوحة المشرفين (adminEmails). المسؤول لازم إيميله مؤكد.
const OWNER = 'utasjana@gmail.com';
let adminPending = false, adminList = null, adminListErr = false, admMsg = '', reAdmin = () => { };
const verified = () => !!(me && me.emailVerified);
const isOwner = () => !!me && (me.email || '').toLowerCase() === OWNER && verified();
let myExams = loadLocal();
let view = 'home', query = '', chip = '', ready = false, fbError = '';
const openQ = new Set(); let openSum = null;

const configured = !!(firebaseConfig && firebaseConfig.apiKey && !firebaseConfig.apiKey.startsWith('PASTE'));
if (!configured) authReady = true;

/* ---------- helpers ---------- */
const pad = n => String(n).padStart(2, '0');
const today = () => { const d = new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
const toDate = ds => { const [y, m, d] = String(ds).split('-').map(Number); return new Date(y, (m || 1) - 1, d || 1); };
const daysTo = ds => { const t = new Date(); t.setHours(0, 0, 0, 0); return Math.round((toDate(ds) - t) / 864e5); };
const fmtDate = (ds, o) => { try { return toDate(ds).toLocaleDateString('ar-OM-u-nu-latn', o || { weekday: 'long', day: 'numeric', month: 'long' }); } catch (e) { return ds; } };
const fmtTime = t => { if (!t) return ''; let [h, m] = t.split(':').map(Number); const ap = h >= 12 ? 'م' : 'ص'; h = h % 12 || 12; return h + ':' + pad(m) + ' ' + ap; };
// كلمة اليوم حسب العدد: 1 يوم، 2 يومان (يومين بعد حرف جر)، من 3 لين 10 أيام، ومن 11 وفوق يومًا
const dayW = (n, jar) => { n = Math.abs(n); const r = n % 100; return n === 2 ? (jar ? 'يومين' : 'يومان') : r >= 3 && r <= 10 ? 'أيام' : r >= 11 ? 'يومًا' : 'يوم'; };
const inDays = n => n === 0 ? 'اليوم' : n === 1 ? 'باكر' : n === 2 ? 'بعد يومين' : n < 0 ? 'انتهى' : 'بعد ' + n + ' ' + dayW(n);
const ago = ts => { if (!ts) return ''; const m = Math.round((Date.now() - ts) / 6e4); if (m < 1) return 'الحين'; if (m < 60) return 'قبل ' + m + ' دقيقة'; const h = Math.round(m / 60); if (h < 24) return 'قبل ' + h + ' ساعة'; const d = Math.round(h / 24); return d < 30 ? (d === 2 ? 'قبل يومين' : 'قبل ' + d + ' ' + dayW(d)) : new Date(ts).toLocaleDateString('ar-OM-u-nu-latn'); };
const key = r => r.c + '|' + r.x + '|' + r.d;
const isF = r => r.g === 'F';
const FND_RE = /^(GE[123]|MATH|IT)\b/;
const SEC_TYPES = ['summary', 'file', 'question', 'event'];
const DEPTS = [['it', 'IT'], ['fnd', 'الفاونديشن'], ['eng', 'الهندسة'], ['bus', 'إدارة الأعمال'], ['sci', 'العلوم التطبيقية'], ['pha', 'الصيدلة'], ['pho', 'التصوير']];
const DEPT_NAME = Object.fromEntries([...DEPTS, ['gen', 'متطلبات جامعية ومساندة']]);
const SEC_KEYS = Object.keys(DEPT_NAME);
const deptOfRow = r => r.g === 'F' ? 'fnd' : r.g || 'it';
const inDept = (s, d) => s === d || (s === 'gen' && d !== 'fnd');
const rowIn = (r, d) => inDept(deptOfRow(r), d);
let myDept = (() => { try { return localStorage.getItem('utas-dept') || ''; } catch (e) { return ''; } })();
const setDept = d => { if (!SEC_KEYS.includes(d) || d === 'gen') return; myDept = d; try { localStorage.setItem('utas-dept', d); } catch (e) { } };
const homeDept = () => myDept || (fndFirst() ? 'fnd' : '');
const deptOfCode = c => { const k = ckey(c || ''), r = TT.find(x => x.c === k); return r ? deptOfRow(r) : FND_RE.test(c || '') ? 'fnd' : ''; };
const secOf = p => SEC_KEYS.includes(p.sec) ? p.sec : deptOfCode(p.course) || 'it';
const deptOrder = () => { const h = homeDept(); return h ? [...DEPTS.filter(d => d[0] === h), ...DEPTS.filter(d => d[0] !== h)] : DEPTS; };
const timeTxt = r => r.s ? fmtTime(r.s) + (r.e ? ' إلى ' + fmtTime(r.e) : '') : 'الوقت غير محدد';
const canPost = () => !!(fb && me);
const mine = x => me && !String(x.id || '').startsWith('static-') && (x.by === me.uid || admin);

function loadLocal() { try { return JSON.parse(localStorage.getItem(LS) || '[]'); } catch (e) { return []; } }
function saveLocal() { try { localStorage.setItem(LS, JSON.stringify(myExams)); } catch (e) { } }

/* ---------- my exams ---------- */
const myRows = () => TT.filter(r => myExams.includes(key(r))).sort((a, b) => (a.d + a.s).localeCompare(b.d + b.s));
async function toggleExam(k) {
  myExams = myExams.includes(k) ? myExams.filter(x => x !== k) : [...myExams, k];
  saveLocal(); render();
  if (fb && me) {
    try { await fb.setDoc(fb.doc(fb.db, 'users', me.uid), { exams: myExams }, { merge: true }); } catch (e) { note('ما انحفظت اختباراتك في حسابك. بتظل محفوظة في هذا الجهاز.'); }
  }
}

/* ---------- rendering ---------- */
function note(t) { $('#notice').innerHTML = t ? '<div class="note">' + esc(t) + '</div>' : ''; }

function renderWho() {
  const w = $('#who');
  if (!configured) { w.innerHTML = ''; return; }
  if (!authReady) { w.innerHTML = '<span class="meta">جاري التحقق من الحساب…</span>'; return; }
  if (me) w.innerHTML = '<span>' + esc(account?.username || me.displayName || 'حسابي') + '</span><button id="profBtn" type="button">ملفي الشخصي</button><button id="outBtn" type="button">خروج</button>';
  else w.innerHTML = '<button id="inBtn" type="button">دخول / حساب جديد</button>';
}

function renderHeader() {
  const t = today();
  const mineUp = myRows().filter(r => r.d >= t);
  const evUp = posts.filter(p => p.type === 'event' && p.date >= t).sort((a, b) => (a.date + (a.time || '')).localeCompare(b.date + (b.time || '')));
  const c = $('#count');
  if (finalsOver()) c.innerHTML = semHeader();
  else if (mineUp.length) {
    const r = mineUp[0], n = daysTo(r.d);
    c.innerHTML = '<small>أقرب اختبار من اختباراتك</small><div class="n">' + (n === 0 ? 'اليوم' : esc(n)) + '</div><div class="t">' + (n > 0 ? dayW(n) + ' · ' : '') + esc(r.n) + '</div><div class="d">' + esc(fmtDate(r.d)) + ' · ' + esc(r.s ? fmtTime(r.s) : 'الوقت غير محدد') + (r.r ? ' · قاعة ' + esc(r.r) : '') + '</div>';
  } else if (TT.length) {
    const first = TT.find(r => r.d >= t);
    if (first) { const n = daysTo(first.d); c.innerHTML = '<small>الفاينل يبدأ</small><div class="n">' + (n === 0 ? 'اليوم' : esc(n)) + '</div><div class="t">' + (n > 0 ? dayW(n) : '') + '</div><div class="d">اختاروا موادكم من جدول الفاينل عشان يحسب لكم أقرب اختبار.</div>'; }
    else c.innerHTML = '<small>الفاينل</small><div class="t">خلص جدول الفاينل. بالتوفيق!</div>';
  } else c.innerHTML = '<small>أقرب اختبار</small><div class="t">جاري التحميل…</div>';
  if (!finalsOver() && !mineUp.length && evUp.length && !TT.some(r => r.d >= t)) { const e = evUp[0]; c.innerHTML = '<small>' + esc(KINDS[e.kind] || 'موعد') + ' القادم</small><div class="n">' + esc(daysTo(e.date)) + '</div><div class="t">' + esc(e.title) + '</div>'; }
  renderVac();
  const cnt = ty => posts.filter(p => p.type === ty).length;
  $('#stats').innerHTML = [[myRows().length, 'اختبار في قائمتك']].map(([n, l]) => '<span><b>' + n + '</b>' + l + '</span>').join('');
  const cs = $('#counts'); if (cs) cs.hidden = view !== 'home';
  const al = $('#adminLink'); if (al) al.hidden = !(admin || adminPending); if (al) { const n = vcNew().length; al.textContent = 'لوحة المشرفين' + (n ? ' 🔔 ' + n : ''); const mb = $('#menuBtn'); if (mb) mb.classList.toggle('dot', n > 0); } const fl = document.querySelector('#nav a[href="#finals"]'); if (fl) fl.hidden = finalsOver();
  for (const a of document.querySelectorAll('#nav a')) { const h = a.getAttribute('href').slice(1) || 'home'; if (h === view) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); }
}

// عداد الإجازة: من آخر اختبار للطالب (من اختباراته المضافة، وإلا من التخصص والمستوى اللي اختارهم في جدول الفاينل)
function vacInfo() {
  if (!TT.length) return null;
  let rows = myRows(), from = 'mine';
  if (!rows.length) { fDefault(); if (!fDept || (fDept === 'it' && !fLvl)) return { need: true }; rows = TT.filter(r => fDept === 'it' ? pickRow(r) : deptOfRow(r) === fDept); from = 'pick'; }
  if (!rows.length) return null;
  const last = rows.reduce((m, r) => (r.d + (r.e || r.s || '')) > (m.d + (m.e || m.s || '')) ? r : m);
  return { last, from };
}
// بعد الفاينل: العداد اللي فوق يصير عداد بداية الفصل، ولما يبدأ الفصل يصير عداد أيام الفصل مع حدث الأسبوع
function semHeader() {
  const t = musToday(), first = CAL[0], end = CAL[CAL.length - 1];
  if (t < first[3]) { const n = isoDays(t, first[3]); return '<small>فصل الربيع 2027 يبدأ بعد</small><div class="n">' + esc(n) + '</div><div class="t">' + dayW(n) + ' · ' + esc(first[2]) + '</div><div class="d">' + esc(first[1]) + '</div>'; }
  if (t > end[4]) return '<small>فصل الربيع 2027</small><div class="t">خلص الفصل</div>';
  const i = calNow(), w = CAL[i] || null, n = isoDays(t, end[4]);
  return '<small>' + (w ? 'الأسبوع ' + esc(w[0]) + ' · ' + esc(w[1]) : 'فصل الربيع 2027') + '</small><div class="n">' + (n === 0 ? 'اليوم' : esc(n)) + '</div><div class="t">' + (n > 0 ? dayW(n) + ' باقي على ' : '') + esc(end[2]) + '</div>' +
    (w && w[2] ? '<div class="d">حدث الأسبوع: ' + w[2].split('\n').map(esc).join('، ') + '</div>' : '');
}
function renderVac() {
  const v = $('#vac'); if (!v) return;
  const i = vacInfo();
  if (!i || finalsOver()) { v.hidden = true; return; }
  v.hidden = false;
  if (i.need) { v.innerHTML = '<small>متى تبدأ إجازتكم؟</small><div class="t">اختاروا تخصصكم' + (fDept === 'it' ? ' ومستواكم' : '') + ' في جدول الفاينل، ونحسب لكم.</div><button class="lnk vacgo" data-govac>اختاروا من جدول الفاينل</button>'; return; }
  const r = i.last, n = daysTo(r.d), endT = r.e || r.s;
  const done = n < 0 || (n === 0 && endT && (() => { const t = new Date(Date.now() + 4 * 36e5); return pad(t.getUTCHours()) + ':' + pad(t.getUTCMinutes()) >= endT; })());
  if (done) { v.innerHTML = '<small>عداد الإجازة</small><div class="t">بدت إجازتكم 🎉</div>'; return; }
  v.innerHTML = '<small>إجازتكم تبدأ بعد' + (i.from === 'mine' ? ' آخر اختبار من اختباراتكم' : ' آخر اختبار في جدول ' + (fDept === 'it' ? DEPT_NAME.it + '، ' + flvlName(fLvl) : DEPT_NAME[fDept])) + '</small><div class="n">' + (n === 0 ? 'اليوم' : esc(n)) + '</div><div class="t">' + (n > 0 ? dayW(n) + ' · ' : '') + esc(r.n) + '</div><div class="d">' + esc(fmtDate(r.d)) + (endT ? ' · يخلص ' + esc(fmtTime(endT)) : '') + '</div><div class="vacmsg">هانت، ما باقي شي.</div>';
}
function renderChips() {
  let list;
  if (view === 'finals') { list = [...new Set(TT.map(r => r.d))].sort().map(d => [d, fmtDate(d, { weekday: 'short', day: 'numeric', month: 'short' })]); }
  else if (view === 'home' || view === 'news' || view === 'plan' || view === 'rate' || view === 'admin') list = [];
  else if (['summaries', 'questions', 'schedule'].includes(view)) list = deptOrder().map(([k, n]) => ['@' + k, n]);
  else list = [];
  $('#chips').innerHTML = list.length ? (view === 'summaries' ? list : [['', view === 'finals' ? 'كل الأيام' : 'كل التخصصات'], ...list]).map(([v, l]) => '<button class="chip" data-chip="' + esc(v) + '" aria-pressed="' + (v === chip) + '">' + esc(l) + '</button>').join('') : '';
}

function matchRow(r) {
  if (chip === '@mine') { if (!isMine(r.c)) return false; } else if (chip[0] === '@') { if (!rowIn(r, chip.slice(1))) return false; } else if (chip && r.d !== chip) return false;
  if (!query) return true;
  const q = query.toLowerCase();
  return (r.c + ' ' + r.n + ' ' + r.l + ' ' + r.r + ' شعبة ' + r.x + ' ' + DEPT_NAME[deptOfRow(r)] + (isF(r) ? ' foundation فاونديشن تأسيسي' : deptOfRow(r) === 'it' ? ' IT' : '')).toLowerCase().includes(q);
}
const AKA = {};
const ckey = c => { const m = String(c).trim().match(/^[A-Z]{2,5}\d{3,5}\b/i); return m ? m[0].toUpperCase() : String(c).trim(); };
function matchPost(p) {
  if (chip[0] === '@') { if (!inDept(secOf(p), chip.slice(1))) return false; } else if (chip && ckey(p.course || '') !== ckey(chip)) return false;
  if (!query) return true;
  const plain = t => t.toLowerCase().replace(/[\u064B-\u0652]/g, '');
  return plain((p.title || '') + ' ' + (p.body || '') + ' ' + (p.course || '') + ' ' + (AKA[ckey(p.course || '')] || '') + ' ' + (p.byName || '')).includes(plain(query));
}

function myList() {
  const rows = myRows();
  if (!rows.length) return '<div class="empty">ما اخترت مواد للحين. دوّر مادتك في جدول الفاينل واضغط "أضف" جنب شعبتك.</div>';
  const t = today();
  return '<div class="mine">' + rows.map(r => '<div class="row1"><div><b>' + esc(r.n) + '</b> <span class="tag">' + esc(r.c) + (r.x ? ' · شعبة ' + esc(r.x) : '') + '</span><div class="meta"><span>' + esc(fmtDate(r.d)) + '</span><span>' + esc(timeTxt(r)) + '</span>' + (r.r ? '<span>قاعة ' + esc(r.r) + '</span>' : '') + '<span>' + esc(r.d >= t ? inDays(daysTo(r.d)) : 'انتهى') + '</span></div></div><button class="pick" aria-pressed="true" data-exam="' + esc(key(r)) + '">شيل</button></div>').join('') + '</div>' + (me ? '' : '<p class="meta">قائمتك محفوظة في هذا الجهاز بس. سجّلوا دخول عشان توصلون لها من أي جهاز.</p>');
}

const fndFirst = () => (account?.level || '') === 'التأسيسي (Foundation)';
function fndPart(rs) {
  const days = {};
  for (const r of rs) (days[r.d] ||= []).push(r);
  return '<div class="grid">' + Object.entries(days).flatMap(([d, list]) => list.map(r => { const on = myExams.includes(key(r)); return '<div class="course fnd"><h3>' + esc(r.n) + '</h3><div class="meta"><span class="tag">' + esc(r.c) + '</span><span>' + esc(fmtDate(r.d)) + '</span><span>' + esc(inDays(daysTo(r.d))) + '</span><span>' + esc(timeTxt(r)) + '</span></div><button class="pick" aria-pressed="' + on + '" data-exam="' + esc(key(r)) + '">' + (on ? 'مضافة' : 'أضف لاختباراتي') + '</button></div>'; })).join('') + '</div>';
}
// جدول الفاينل: الطالب يختار تخصصه، وطلاب IT يختارون المستوى بعد، عشان يطلع لهم جدولهم بس
const FLVL = [1, 2, 3, 4];
const flvlName = n => LEVELS[n];
let fDept = (() => { try { return localStorage.getItem('utas-fdept') || ''; } catch (e) { return ''; } })();
let fLvl = (() => { try { return +localStorage.getItem('utas-flvl') || 0; } catch (e) { return 0; } })();
function fDefault() {
  if (fDept) return;
  const i = LEVELS.indexOf(account?.level || '');
  if (i >= 1 && i <= 4) { fDept = 'it'; fLvl = i; } else if (i === 0) fDept = 'fnd'; else if (homeDept()) fDept = homeDept();
}
function lvlCodes(n) {
  const adv = k => Object.keys(STUDY).filter(m => Array.isArray(STUDY[m][0])).flatMap(m => STUDY[m][k] || []);
  return new Set(n === 1 ? STUDY.Y1 : n === 2 ? [...STUDY.SE2, ...STUDY.NCS2] : n === 3 ? adv(0) : n === 4 ? adv(1) : []);
}
function pickRow(r) {
  if (fDept !== 'it') return rowIn(r, fDept);
  const set = lvlCodes(fLvl), m = String(r.c).match(/^[A-Z]{4}(\d)/);
  return set.has(r.c) || (deptOfRow(r) === 'it' && !!m && +m[1] === fLvl);
}
function fPicker() {
  const b = (attr, v, l, on) => '<button class="chip" data-' + attr + '="' + esc(v) + '" aria-pressed="' + on + '">' + esc(l) + '</button>';
  let h = '<div class="fpick"><p><b>اختاروا تخصصكم</b></p><div class="chips">' + DEPTS.map(([k, n]) => b('fdept', k, k === 'it' || k === 'fnd' ? 'قسم ' + n : n, fDept === k)).join('') + '</div>';
  if (fDept === 'it') h += '<p><b>اختاروا المستوى</b></p><div class="chips">' + FLVL.map(n => b('flvl', n, flvlName(n), fLvl === n)).join('') + '</div>';
  return h + '</div>';
}
function finalsView() {
  fDefault();
  if (!TT.length) return '<div class="empty">جاري تحميل الجدول…</div>';
  const ready = fDept && (fDept !== 'it' || fLvl);
  if (!query && !ready) return fPicker() + '<div class="empty">' + (fDept === 'it' ? 'اختاروا المستوى عشان يطلع لكم جدولكم.' : 'اختاروا التخصص عشان يطلع لكم الجدول.') + '</div>';
  const rows = TT.filter(matchRow).filter(r => query || pickRow(r));
  const top = query ? '' : fPicker();
  if (!rows.length) return top + '<div class="empty">ما لقينا شي يطابق البحث. جرّبوا رمز المادة مثل CSPG1205.</div>';
  if (!rows.length) return '<div class="empty">ما لقينا شي يطابق البحث. جرّبوا رمز المادة مثل CSPG1205.</div>';
  const part = rs => {
    const days = {};
    for (const r of rs) ((days[r.d] ||= {})[r.c + '|' + r.s] ||= []).push(r);
    return Object.entries(days).map(([d, groups]) => '<section class="day"><h3>' + esc(fmtDate(d)) + ' <span class="meta">' + esc(inDays(daysTo(d))) + '</span></h3><div class="grid">' +
    Object.values(groups).sort((a, b) => isMine(b[0].c) - isMine(a[0].c)).map(g => '<div class="course' + (isMine(g[0].c) ? ' mine' : '') + '"><h3>' + esc(g[0].n) + '</h3><div class="meta"><span class="tag">' + esc(g[0].c) + '</span>' + (isMine(g[0].c) ? '<span class="tag mine">من خطتكم</span>' : '') + '<span>' + esc(fmtTime(g[0].s)) + ' إلى ' + esc(fmtTime(g[0].e)) + '</span></div><table><thead><tr><th>الشعبة</th><th>المحاضر</th><th>القاعة</th><th></th></tr></thead><tbody>' +
      g.map(r => { const on = myExams.includes(key(r)); return '<tr><td>' + esc(r.x) + '</td><td>' + esc(r.l) + '</td><td>' + esc(r.r) + '</td><td><button class="pick" aria-pressed="' + on + '" data-exam="' + esc(key(r)) + '">' + (on ? 'مضافة' : 'أضف') + '</button></td></tr>'; }).join('') + '</tbody></table></div>').join('') + '</div></section>').join('');
  };
  const secs = [...deptOrder(), ['gen', DEPT_NAME.gen]].map(([k, n]) => [k === 'it' || k === 'fnd' ? 'قسم ' + n : n, rows.filter(r => deptOfRow(r) === k), k === 'fnd' ? fndPart : part]).filter(x => x[1].length);
  return top + (secs.length > 1 || rows.some(isF) ? secs.map(([h, rs, fn]) => '<section class="fsec"><h2 class="fh">' + esc(h) + '</h2>' + fn(rs) + '</section>').join('') : part(rows));
}

const secTag = p => { if (!SEC_TYPES.includes(p.type)) return ''; const k = secOf(p); return '<span class="tag sec' + (k === 'fnd' ? ' fnd' : '') + '">' + (k === 'fnd' ? 'فاونديشن' : k === 'gen' ? 'متطلبات عامة' : DEPT_NAME[k]) + '</span>'; };
const by = p => secTag(p) + '<span>' + esc(p.byName || 'طالب') + '</span><span>' + esc(ago(p.at)) + '</span>';
function acts(p, extra, col) {
  let h = extra || '';
  if (mine(p)) {
    if (col !== 'answers' && p.type !== 'file') h += '<button class="lnk" data-edit="' + esc(p.id) + '">تعديل</button>';
    h += '<button class="lnk del" data-del="' + esc(p.id) + '" data-col="' + (col || 'posts') + '">حذف</button>';
  }
  return h ? '<div class="acts">' + h + '</div>' : '';
}
// روابط https في نص الملخص تصير قابلة للضغط (النص متنظف قبلها بـ esc)
function linkify(t) { return t.replace(/https:\/\/[^\s<"']+/g, u => '<a href="' + u + '" target="_blank" rel="noopener noreferrer">' + u + '</a>'); }
function card(p) {
  if (p.type === 'announcement') return '<article class="item"><div class="meta"><span class="tag">إعلان</span>' + by(p) + '</div><h3>' + esc(p.title) + '</h3><div class="body">' + linkify(esc(p.body)) + '</div>' + acts(p, '') + '</article>';
  if (p.type === 'summary') {
    const full = openSum === p.id;
    return '<article class="item"><div class="meta"><span class="tag">' + esc(p.course) + '</span>' + by(p) + '</div><h3>' + esc(p.title) + '</h3><div class="body' + (full ? '' : ' clip') + '">' + linkify(esc(p.body)) + '</div>' + acts(p, '<button class="lnk" data-open="' + esc(p.id) + '">' + (full ? 'أخفِ' : 'اقرأ الملخص كامل') + '</button>') + '</article>';
  }
  if (p.type === 'file') {
    const ok = /^https:\/\//i.test(p.url || '');
    return '<article class="item"><div class="meta"><span class="tag">' + esc(p.course) + '</span><span>رابط</span>' + by(p) + '</div><h3>' + esc(p.title) + '</h3>' + (p.body ? '<div class="body clip">' + esc(p.body) + '</div>' : '') + acts(p, ok ? '<a class="lnk" href="' + esc(p.url) + '" target="_blank" rel="noopener noreferrer">افتح</a>' : '') + '</article>';
  }
  if (p.type === 'question') {
    const full = openQ.has(p.id), ans = answers.filter(a => a.qid === p.id).sort((a, b) => a.at - b.at);
    let h = '<article class="item"><div class="meta"><span class="tag">' + esc(p.course) + '</span>' + by(p) + (p.solved ? '<span class="solved">تم حلها</span>' : '') + '</div><h3>' + esc(p.title) + '</h3>' + (p.body ? '<div class="body' + (full ? '' : ' clip') + '">' + linkify(esc(p.body)) + '</div>' : '');
    if (full) h += ans.length ? ans.map(a => '<div class="ans"><div class="meta">' + by(a) + '</div><div class="body">' + esc(a.body) + '</div>' + acts(a, '', 'answers') + '</div>').join('') : '<div class="ans meta">ما في إجابات للحين.</div>';
    let ex = '<button class="lnk" data-q="' + esc(p.id) + '">' + (full ? 'إخفاء' : 'الإجابات (' + ans.length + ')') + '</button>';
    if (canPost()) ex += '<button class="lnk" data-answer="' + esc(p.id) + '">جاوب</button>';
    if (me && p.by === me.uid) ex += '<button class="lnk" data-solve="' + esc(p.id) + '">' + (p.solved ? 'رجّعه مفتوح' : 'تم الحل') + '</button>';
    return h + acts(p, ex) + '</article>';
  }
  const n = daysTo(p.date);
  return '<div class="ev' + (n < 0 ? ' past' : n <= 3 ? ' soon' : '') + '"><div class="dd"><b>' + esc(toDate(p.date).getDate()) + '</b><span>' + esc(fmtDate(p.date, { month: 'short' })) + '</span></div><div><div><span class="' + (p.kind === 'exam' ? 'k-exam' : '') + '">' + esc(KINDS[p.kind] || 'موعد') + '</span> · <strong>' + esc(p.title) + '</strong></div><div class="meta"><span class="tag">' + esc(p.course) + '</span><span>' + esc(fmtDate(p.date)) + (p.time ? ' · ' + esc(fmtTime(p.time)) : '') + '</span>' + (p.place ? '<span>' + esc(p.place) + '</span>' : '') + '<span>' + esc(inDays(n)) + '</span></div>' + acts(p) + '</div></div>';
}
const empty = t => '<div class="empty">' + t + '</div>';
const loadingOr = t => (!configured || ready) ? t : 'جاري التحميل…';

const NEED_TXT = 'إذا عندكم ملفات أو ملخصات للمواد، أرسلوها لنا على الإيميل <a dir="ltr" href="mailto:swmutas@gmail.com">swmutas@gmail.com</a> أو على الإنستقرام <a dir="ltr" href="https://www.instagram.com/swmutas/" target="_blank" rel="noopener">@swmutas</a>';
const NEED_NOTE = '<div class="note need"><b>📣 ناقصنا ملفات وملخصات المواد</b><br>' + NEED_TXT + '</div>';
function render() {
  if (view === 'finals' && finalsOver()) { view = 'home'; chip = ''; if (location.hash === '#finals') history.replaceState(null, '', location.pathname + location.search); }
  try { const mc = JSON.stringify(myCodes()); if (localStorage.getItem('my-codes') !== mc) localStorage.setItem('my-codes', mc); } catch (e) { }
  renderWho(); renderHeader(); renderChips();
  const ab = $('#addBtn');
  const lbl = { home: 'اسأل سؤال', plan: '', videos: '', free: '', calendar: '', rate: '', admin: '', news: admin ? 'أضف إعلان' : '', finals: '', summaries: 'أضف ملخص أو ملف', questions: 'اسأل سؤال', schedule: 'أضف موعد' }[view];
  ab.textContent = lbl; ab.hidden = !lbl;
  let n = '';
  if (!configured) n = 'الموقع ما ارتبط بـ Firebase للحين، فالحسابات والإضافات ليس شغالة. جدول الفاينل وقائمة اختباراتي شغالين.';
  else if (fbError) n = fbError;
  if (n) note(n); else if (!$('#notice .note.keep')) note('');
  const m = $('#main');
  // صفحة المشتركين: لا تمسح اللي الواحد يكتبه لما توصل بيانات جديدة
  const KEEP = '[data-vt],[data-vc],[data-vl],[data-vcbody],[data-vpaste],[data-vmail],[data-vnewc],[data-ft],[data-fc],[data-fl],[data-fcbody],[data-fpaste],[data-fcourse]', kept = view === 'videos' || view === 'free' ? [...m.querySelectorAll(KEEP)].map(e => [Object.entries(e.dataset)[0].join('='), e.value]) : [];
  const list = (ty, msg) => { const l = posts.filter(p => p.type === ty).filter(matchPost); return l.length ? '<div class="grid">' + l.map(card).join('') + '</div>' : empty(loadingOr(msg)); };
  if (view === 'finals') m.innerHTML = '<h2>اختباراتي</h2>' + myList() + '<h2>جدول الفاينل كامل</h2>' + finalsView();
  else if (view === 'plan') m.innerHTML = planView();
  else if (view === 'rate') m.innerHTML = rateView();
  else if (view === 'calendar') m.innerHTML = calView();
  else if (view === 'videos') { m.innerHTML = vidsView(); for (const [k, v] of kept) { const [a, b] = k.split('='), e = m.querySelector('[data-' + a + '="' + b + '"]'); if (e && e.value !== v && v) e.value = v; } }
  else if (view === 'free') { freeStart(); m.innerHTML = freeView(); vqAttach(); for (const [k, v] of kept) { const [a, b] = k.split('='), e = m.querySelector('[data-' + a + '="' + b + '"]'); if (e && e.value !== v && v) e.value = v; } }
  else if (view === 'admin') { m.innerHTML = adminView(); if (admin && !users && !usersBusy && !usersErr) loadUsers(); if (admin && !visits && !visitsBusy && !visitsErr) loadVisits(); }
  else if (view === 'news') m.innerHTML = '<h2>الإعلانات</h2>' + list('announcement', 'ما في إعلانات للحين.');
  else if (view === 'summaries' && chip[0] !== '@') m.innerHTML = '<h2>الملخصات والملفات</h2>' + NEED_NOTE + '<p class="meta">اختاروا تخصصكم، وتطلع لكم ملخصاته وملفاته مع المتطلبات الجامعية والمساندة.</p><div class="deptpick">' + deptOrder().map(([k, n]) => '<button class="add" data-dept="' + k + '">' + esc(k === 'it' || k === 'fnd' ? 'قسم ' + n : n) + '</button>').join('') + '</div>';
  else if (view === 'summaries') { const l = [...STATIC_SUMS.filter(matchPost), ...posts.filter(p => p.type === 'summary' || p.type === 'file').filter(matchPost).sort((a, b) => b.at - a.at)]; m.innerHTML = '<h2>الملخصات والملفات</h2>' + NEED_NOTE + '<p class="meta">اكتبوا ملخص، أو شاركوا رابط Google Drive أو OneDrive للسلايدات والملخصات.</p>' + (l.length ? '<div class="grid">' + l.map(card).join('') + '</div>' : empty(loadingOr('ما في ملخصات أو ملفات للحين. أول واحد يكون منك؟'))); }
  else if (view === 'questions') { const l = posts.filter(p => p.type === 'question').filter(matchPost).sort((a, b) => (a.solved - b.solved) || (b.at - a.at)); m.innerHTML = '<h2>الأسئلة والأجوبة</h2>' + (l.length ? '<div class="grid">' + l.map(card).join('') + '</div>' : empty(loadingOr('ما في أسئلة للحين.'))); }
  else if (view === 'schedule') { const t = today(); const l = posts.filter(p => p.type === 'event').filter(matchPost).sort((a, b) => (a.date + (a.time || '')).localeCompare(b.date + (b.time || ''))); const up = l.filter(e => e.date >= t); m.innerHTML = '<h2>كويزات وتسليمات ومواعيد</h2>' + (up.length ? up.map(card).join('') : empty(loadingOr('ما في مواعيد قادمة. أضف كويز أو تسليم لمادتك.'))); }
  else {
    const qs = posts.filter(p => p.type === 'question' && !p.solved).filter(matchPost).slice(0, 4);
    const ss = posts.filter(p => p.type === 'summary').filter(matchPost).slice(0, 3);
    const allAn = posts.filter(p => p.type === 'announcement'), an = annAll ? allAn : allAn.slice(0, 3);
    const pin = '<article class="item pinned"><div class="meta"><span class="tag">📌 إعلان</span></div><h3>ناقصنا ملفات وملخصات المواد</h3><div class="body">' + NEED_TXT + '</div></article><article class="item pinned"><div class="meta"><span class="tag">📌 إعلان</span></div><h3>شرح مادة Web Development 1 صار متوفر للمشتركين</h3><div class="body">شرح مادة Web Development 1 صار الحين متوفر على الموقع للمشتركين. اللي حاب يسجل فيه يتواصل مع الرقم <b dir="ltr">7664 3143</b></div></article>';
    const annH = '<section class="ann"><div class="annhead"><h2>الإعلانات</h2>' + (admin ? '<button class="add" data-addann>أضف إعلان</button>' : '') + '</div><div class="grid">' + pin + an.map(card).join('') + '</div>' + (allAn.length > 3 ? '<button class="lnk" data-allann>' + (annAll ? 'أخفِ الإعلانات القديمة' : 'كل الإعلانات (' + allAn.length + ')') + '</button>' : '') + '</section>';
    m.innerHTML = teaserHTML() + calAlertHTML(true) + annH + calCountHTML(true) + '<div class="cta"><div><b>جدول مذاكرة على حسب موادكم</b><span>اختاروا المواد ومستوى الفهم، والموقع يوزّع المحاضرات لين يوم الاختبار.</span></div><button class="add" data-go="plan">📅 إنشاء جدول مذاكرة</button></div>' + '<div class="cols"><section><h2>اختباراتي</h2>' + myList() + (finalsOver() ? '' : '<button class="lnk" data-go="finals">جدول الفاينل كامل</button>') + '</section><section><h2>أسئلة تنتظر إجابة</h2>' + (qs.length ? '<div class="grid">' + qs.map(card).join('') + '</div>' : empty(loadingOr('ما في أسئلة مفتوحة.'))) + '<button class="lnk" data-go="questions">كل الأسئلة</button></section></div><h2>آخر الملخصات</h2>' + (ss.length ? '<div class="grid">' + ss.map(card).join('') + '</div>' : empty(loadingOr('ما في ملخصات للحين.')));
  }
}

// ملخصات ثابتة مرفوعة مع الموقع (ملف PDF في مجلد files)
const STATIC_SUMS = [
  { id: 'static-cscn1104-final', type: 'file', sec: 'it', course: 'Fundamentals of Network Computing', title: 'مواضيع فاينل CSCN1104 (فرع مسقط بس)', body: '⚠️ هذي المواضيع لطلاب فرع مسقط بس. إذا كنتوا في فرع ثاني، تأكدوا من كليتكم. فيها مواضيع الجزء النظري (20 درجة) والجزء العملي (20 درجة).', url: (() => { try { return new URL('files/cscn1104-final.html', location.href).href; } catch (e) { return ''; } })(), byName: 'swmutas', by: '', at: 0 },
  { id: 'static-itn', type: 'file', sec: 'it', course: 'Fundamentals of Network Computing', title: 'ملخص Fundamentals of Network Computing (ITN v7)', body: 'ملخص 14 موديول من السلايدات (1 لين 12، و14 و15). ناقص موديول 13 و16 و17.', url: (() => { try { return new URL('files/itn-summary.pdf', location.href).href; } catch (e) { return ''; } })(), byName: 'swmutas', by: '', at: 0 }
];
/* ---------- study plan ---------- */
// محاضرات المواد اللي لها شروحات في الموقع، بنفس ترتيب المقرر
const UNITS = {
  MATH1202: { sid: 'ca', u: [["c1", "Chapter 1: Limits and Continuity"], ["c2", "Chapter 2: Derivatives"], ["c3", "Chapter 3: Applications of Derivatives"], ["c4", "Chapter 4: Antiderivatives and Integration"]] },
  CSSE3101: { sid: 'aw', u: [["c1", "Chapter 1: Introduction to MERN Stack and Setup"], ["c2", "Chapter 2: React Basics and JavaScript"], ["c3", "Chapter 3: Bootstrap with React"], ["c4", "Chapter 4: Props, Hooks, Axios and React Router"], ["c5", "Lesson 5: MongoDB"]] },
  CSDS3202: { sid: 'ds', u: [["c1", "Chapter 1: Introduction to Data Science and Business Understanding"], ["c2", "Chapter 2: Statistics for Data Science"], ["c3", "Chapter 3: Python for Data Science"], ["c4", "Chapter 4: Data Collection"], ["c5", "Chapter 5: Data Science Ethics"], ["c6", "Chapter 6: Data Preprocessing"], ["c7", "Chapter 7: Data Visualization"], ["c8", "Chapter 8: Exploratory Data Analysis (EDA)"], ["c9", "Chapter 9: Dimensionality Reduction"], ["c10", "Chapter 10: Model Building"]] },
  CSSE3102: { sid: 'oo', u: [["c1", "Chapter 1: Object Oriented Concepts"], ["c20", "Chapter 2: Introduction to UML"], ["c21", "Chapter 2.1: Class and Object Diagrams"], ["c22", "Chapter 2.2: Use Case and Activity Diagrams"], ["c23", "Chapter 2.3: Sequence Diagram"], ["c24", "Chapter 2.4: State Machine Diagram and CRC Card"], ["c3", "Chapter 3: Object Oriented Analysis"], ["c4", "Chapter 4: Object Oriented Design Methodologies"]] },
  CSDB1102: { sid: 'db', u: [["c1", "Overview of Database"], ["c2", "Data Modeling and ER Diagrams"], ["c3", "Enhanced ER Diagrams"], ["c4", "Relational Model and Mapping"], ["c5", "Normalization"], ["c6", "Introduction to SQL"], ["c7", "NoSQL"]] },
  CSPM3201: { sid: 'pm', u: [["c1", "Topic 1: Introduction to Project Management"], ["c2", "Topic 2: Project Management Process"], ["c3", "Topic 3: Project Integration Management"], ["c4", "Topic 4: Project Scope Management"], ["c5", "Topic 5: Project Time Management"], ["c6", "Topic 6: Project Cost Management"], ["c7", "Topic 7: Project Quality Management"], ["c8", "Topic 8: Human Resource and Communication Management"], ["c9", "Topic 9: Project Risk Management"], ["c10", "Topic 10: Procurement, Acquisition and Closure"]] },
  CSOP1207: { sid: 'os', u: [['c1', 'Chapter 1: Introduction to Operating Systems and its Architecture'], ['c2', 'Chapter 2: Introduction to Linux'], ['c3', 'Chapter 3: Process Management'], ['c4', 'Chapter 4: CPU Scheduling'], ['c5', 'Chapter 5: Deadlock'], ['c6', 'Chapter 6: Memory Management'], ['c7', 'Chapter 7: Storage Management'], ['c8', 'Chapter 8: Windows Server Programming'], ['c9', 'Chapter 9: Protection']] },
  CSSY1208: { sid: 'sec', u: [['l01', 'Lecture 1: What is Information Security?'], ['l02', 'Lecture 2: Identification and Authentication'], ['l03', 'Lecture 3: Authorization and Access Controls'], ['l04', 'Lecture 4: Auditing and Accountability'], ['l05', 'Lecture 5: Cryptography'], ['l06', 'Lecture 6: Operations Security'], ['l07', 'Lecture 7: Human Element Security'], ['l08', 'Lecture 8: Network & Physical Security'], ['l09', 'Lecture 9: OS & Application Security'], ['l10', 'Lecture 10: Mobile, Embedded & IoT Security'], ['labs', 'Labs 1–11']] },
  CSPG1205: { sid: 'prog', u: [['t01', 'Topic 1: Introduction'], ['t02', 'Topic 2: Variables, Expressions & Statements'], ['t03', 'Topic 3: Conditional Execution'], ['t04', 'Topic 4: Iteration'], ['t05', 'Topic 5: Functions'], ['t06', 'Topic 6: Advanced Functions'], ['t07l', 'Topic 7: Lists'], ['t07d', 'Topic 7: Dictionary'], ['t07s', 'Topic 7: Sets'], ['t08', 'Topic 8: Strings and Regular Expressions'], ['t09', 'Topic 9: Exception Handling'], ['t10', 'Topic 10: File Handling'], ['t11', 'Topic 11: Modules and Packages']] },
  CSCM1101: { sid: 'is', u: [['c1', 'Chapter 1: Overview of Computing and Information Systems'], ['c2', 'Chapter 2: Information Systems in Organizations'], ['c3', 'Chapter 3: Understanding Data'], ['c4', 'Chapter 4: Understanding Problem Solving and Programming Logic']] },
  CSWD1103: { sid: 'web', u: [['c2', 'Chapter 2: Getting started with HTML5'], ['c3', 'Chapter 3: Enhancing website with Image, Link and List'], ['c4', 'Chapter 4: Applying CSS styles to web pages'], ['c5', 'Chapter 5: HTML5 New Elements'], ['c6', 'Chapter 6: HTML Media'], ['c7', 'Chapter 7: Responsive Design'], ['c8', 'Chapter 8: HTML Tables'], ['c9', 'Chapter 9: HTML Forms'], ['c10', 'Chapter 10: HTML iframes'], ['c11', 'Chapter 11: Introduction to JavaScript'], ['c12', 'Chapter 12: JavaScript Functions, Events and Forms']] }
};
const PK = 'utas-plan';
// مستوى الفهم: الأضعف ياخذ جلسات أكثر ويبدأ بدري، والأقوى مراجعة أخف
const LV = ['ما فهمت شي', 'شوي', 'نص', 'أغلبه', 'كامل'];
const LV_PER = [1, 1, 1, 2, 3];        // كم محاضرة في الجلسة
const LV_EXTRA = [2, 3, 0, 0, 0];      // جلسة تسميع وأسئلة بعد كل كم محاضرة
const LV_PACE = [0.8, 0.85, 0.9, 1, 1]; // يخلص قبل يوم المراجعة بفترة عشان يبقى وقت احتياط
const LV_START = [1, 0.8, 0.5, 0.3, 0.2];
// ساعات المذاكرة: من / إلى وطول الجلسة. بومودورو (الافتراضي): 25 دقيقة مذاكرة و5 راحة، وبعد كل 4 جولات راحة 20 دقيقة.
// الجلسات الأطول: استراحة 10 دقايق بينها.
const BRK = 10, MAXS = 6, POMO = 25, P_LONG = 20;
// طرق المذاكرة: بومودورو 25 + 5، بومودورو 45 + 7، أو جلسات عادية
const MODES = { p25: { len: 25, ps: 5, max: 8 }, p45: { len: 45, ps: 7, max: 5 }, 45: { len: 45 }, 60: { len: 60 }, 90: { len: 90 } };
const brkAfter = (H, i) => H.pomo ? ((i + 1) % 4 === 0 ? P_LONG : H.ps) : BRK;
const toMin = t => { const [h, m] = String(t || '0:0').split(':').map(Number); return (h || 0) * 60 + (m || 0); };
const toHM = n => pad(Math.floor(n / 60) % 24) + ':' + pad(n % 60);
const hrs = n => { const h = Math.floor(n / 60), m = n % 60, hw = h === 1 ? 'ساعة' : h === 2 ? 'ساعتين' : h <= 10 ? h + ' ساعات' : h + ' ساعة'; return (h ? hw : '') + (h && m ? ' و' : '') + (m ? m + ' دقيقة' : '') || '0'; };
const hoursCfg = () => {
  const from = /^\d\d:\d\d$/.test(planCfg.from || '') ? planCfg.from : '16:00', to = /^\d\d:\d\d$/.test(planCfg.to || '') ? planCfg.to : '20:00', mode = MODES[planCfg.mode] ? String(planCfg.mode) : +planCfg.len === 25 ? 'p25' : [45, 60, 90].includes(+planCfg.len) ? String(+planCfg.len) : 'p25';
  const M = MODES[mode], len = M.len, pomo = mode[0] === 'p', ps = M.ps || BRK, pl = P_LONG, max = M.max || MAXS, win = toMin(to) - toMin(from);
  let fit = 0, at = 0; while (at + len <= win && fit < 50) { at += len + brkAfter({ pomo, ps }, fit); fit++; }
  return { from, to, len, mode, pomo, ps, pl, win, bad: win < len, spd: Math.max(1, Math.min(max, fit)), capped: fit > max, max };
};
const nSes = n => n === 1 ? 'جلسة وحدة' : n === 2 ? 'جلستين' : n + ' جلسات';
const rnd = i => i.r === 1 ? '<b>فهم:</b> ' : i.r === 2 ? '<b>تكملة وتسميع:</b> ' : '';
const nRnd = n => n === 1 ? 'جولة وحدة' : n === 2 ? 'جولتين' : n + ' جولات';
// راحة طويلة بعد كل 4 جولات بومودورو، تظهر في الجدول بين الجولات
const longBrk = (H, it, n) => { const i = it[n]; if (!H.pomo || i.k !== 'u') return ''; const nx = it.slice(n + 1).find(x => x.k === 'u'); return nx && toMin(nx.tm[0]) - toMin(i.tm[1]) >= H.pl ? '<li class="pbrk">☕ راحة طويلة ' + H.pl + ' دقيقة</li>' : ''; };
const slotTime = (H, i) => { let a = toMin(H.from); for (let j = 0; j < i; j++) a += H.len + brkAfter(H, j); return [toHM(a), toHM(a + H.len)]; };
const lvOf = c => { const v = planCfg.lv && planCfg.lv[c]; return v >= 0 && v <= 4 ? v : 2; };
// الخطط القديمة تتحول مرة وحدة لبومودورو (pv = 1 يعني اتحولت، وبعدها اختيار الطالب يتحفظ)
const pomoOnce = c => { if (!c.pv) { c.len = POMO; c.mode = 'p25'; c.pv = 1; } return c; };
let planCfg = (() => { try { return pomoOnce(Object.assign({ spd: 2, n: {} }, JSON.parse(localStorage.getItem(PK) || '{}'))); } catch (e) { return pomoOnce({ spd: 2, n: {} }); } })();
let planAll = false;
const selCodes = () => Array.isArray(planCfg.courses) ? planCfg.courses : [...new Set(myRows().filter(r => r.d >= today()).map(r => r.c))];
const planRows = () => selCodes().map(c => TT.find(r => r.c === c)).filter(r => r && r.d >= today()).sort((a, b) => a.d.localeCompare(b.d));
const sumDone = () => { try { return JSON.parse(localStorage.getItem('done') || '{}'); } catch (e) { return {}; } };
const addDay = (ds, k) => { const d = toDate(ds); d.setDate(d.getDate() + k); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
async function savePlan() {
  try { localStorage.setItem(PK, JSON.stringify(planCfg)); } catch (e) { }
  if (fb && me) { try { await fb.setDoc(fb.doc(fb.db, 'users', me.uid), { plan: { from: hoursCfg().from, to: hoursCfg().to, len: hoursCfg().len, mode: hoursCfg().mode, n: planCfg.n, lv: planCfg.lv || {}, courses: selCodes(), shown: !!planCfg.shown, pv: 1 } }, { merge: true }); } catch (e) { } }
}
// يوزّع المحاضرات بالتساوي على الأيام اللي قبل كل اختبار، مع يوم مراجعة قبل كل اختبار
function makePlan() {
  const t = today(), H = hoursCfg(), spd = H.spd, done = sumDone();
  const seen = new Set(), C = [];
  for (const r of planRows()) {
    if (r.d < t || seen.has(r.c)) continue; seen.add(r.c);
    const k = UNITS[r.c];
    const all = k ? k.u.map(([id, l]) => ({ l, href: 'summaries/#' + k.sid + '-' + id, done: !!done[k.sid + '-' + id] }))
      : Array.from({ length: Math.min(30, Math.max(1, +planCfg.n[r.c] || 8)) }, (_, i) => ({ l: 'المحاضرة ' + (i + 1) }));
    const lv = lvOf(r.c), rest = all.filter(x => !x.done), ses = [];
    for (let i = 0; i < rest.length; i += LV_PER[lv]) {
      const g = rest.slice(i, i + LV_PER[lv]);
      ses.push(g.length > 1 ? { l: 'مراجعة سريعة: ' + g.map(x => x.l.split(':')[0]).join(' و '), href: g[0].href, sub: g.map(x => x.l) } : g[0]);
      const n = i + 1;
      if (LV_EXTRA[lv] && (n % LV_EXTRA[lv] === 0 || n === rest.length)) {
        const back = rest.slice(Math.max(0, n - (n % LV_EXTRA[lv] || LV_EXTRA[lv])), n);
        ses.push({ l: 'تسميع وأسئلة: ' + back.map(x => x.l.split(':')[0]).join(' و '), href: k ? 'summaries/bank.html#' + k.sid + '-' + (back[back.length - 1].href || '').split('-').slice(1).join('-') : '', extra: true });
      }
    }
    C.push({ c: r.c, name: r.n, d: r.d, es: r.s, ee: r.e, lv, known: !!k, sid: k && k.sid, total: all.length, units: rest.length, left: ses, doneN: all.length - rest.length });
  }
  if (!C.length) return null;
  const examDays = new Set(C.map(x => x.d)), revDays = new Set(C.map(x => addDay(x.d, -1)));
  const last = C.reduce((a, x) => x.d > a ? x.d : a, t);
  const studyDays = (from, to) => { let n = 0; for (let d = from; d < to; d = addDay(d, 1)) if (!examDays.has(d) && !revDays.has(d)) n++; return n; };
  const days = [];
  for (let d = t; d <= last; d = addDay(d, 1)) {
    const it = [];
    for (const x of C) if (x.d === d) it.push({ k: 'exam', x });
    for (const x of C) if (addDay(x.d, -1) === d) it.push({ k: 'rev', x });
    let slots = examDays.has(d) || revDays.has(d) ? 0 : spd;
    if (slots) {
      // كل مادة تاخذ حصتها اليومية (الباقي ÷ الأيام المتاحة)، والكسور تتجمع لين تصير محاضرة كاملة
      const act = C.filter(x => x.left.length && d < addDay(x.d, -1)).sort((a, b) => a.d.localeCompare(b.d));
      for (const x of act) x.acc = (x.acc ?? LV_START[x.lv]) + x.left.length / Math.max(1, Math.floor(studyDays(d, addDay(x.d, -1)) * LV_PACE[x.lv]));
      act.sort((a, b) => b.acc - a.acc || a.d.localeCompare(b.d));
      for (let more = true; slots && more;) {
        more = false;
        // بومودورو: كل محاضرة جولتين (فهم، وبعدها تسميع من غير ما تشوفون). المراجعة والتسميع جولة وحدة.
        for (const x of act) if (slots && x.left.length && x.acc >= 0.999) {
          const need = H.mode === 'p25' && !x.left[0].extra && spd >= 2 ? 2 : 1; if (slots < need) continue;
          const u = x.left.shift();
          for (let r = 1; r <= need; r++) { it.push({ k: 'u', x, u, tm: slotTime(H, spd - slots), r: need > 1 ? r : 0 }); slots--; }
          x.mins = (x.mins || 0) + H.len * need; x.acc -= 1; more = true;
        }
      }
    }
    days.push({ d, it });
  }
  return { C, days, spd, H, late: C.filter(x => x.left.length && x.lv < 3) };
}
let pDept = (() => { try { return localStorage.getItem('utas-pdept') || ''; } catch (e) { return ''; } })();
const planDept = () => (pDept === 'all' || SEC_KEYS.includes(pDept)) ? pDept : 'all';
const pdeptIn = () => { const v = planDept(); return '<label class="meta">التخصص<select data-pdept>' + [...deptOrder().map(([k, n]) => [k, k === 'it' || k === 'fnd' ? 'قسم ' + n : n]), ['gen', 'المتطلبات الجامعية والمساندة بس'], ['all', 'كل التخصصات']].map(([k, n]) => '<option value="' + k + '"' + (k === v ? ' selected' : '') + '>' + esc(n) + '</option>').join('') + '</select></label>'; };
function planView() {
  if (!TT.length) return '<h2>خطة المذاكرة</h2>' + empty('جاري تحميل المواد…');
  const t = today(), sel = new Set(selCodes());
  const hd = planDept(), inHd = r => sel.has(r.c) || hd === 'all' || (hd === 'gen' ? deptOfRow(r) === 'gen' : rowIn(r, hd));
  const dRank = r => { const d = deptOfRow(r), o = deptOrder().map(x => x[0]); return d === 'gen' ? 1.5 : (o.indexOf(d) + 1 || 99); };
  const all = [...new Map(TT.filter(r => r.d >= t).map(r => [r.c, r])).values()].sort((a, b) => (sel.has(b.c) - sel.has(a.c)) || (isMine(b.c) - isMine(a.c)) || (inHd(b) - inHd(a)) || (dRank(a) - dRank(b)) || a.c.localeCompare(b.c));
  let h = '<h2>خطة المذاكرة</h2><p class="meta">أربع خطوات، والموقع يوزّع المحاضرات بالتساوي لين يوم كل اختبار، مع يوم مراجعة قبل كل اختبار. تشتغل بدون تسجيل دخول.</p>' + (hoursCfg().pomo ? (watchStars(), '<div class="pomowrap">' + pomoHTML() + starsHTML() + '</div>') : '') + '<div class="plan">';
  h += '<section class="pstep"><h3>1. المواد</h3>' + (myRows().length && !Array.isArray(planCfg.courses) ? '<p class="meta">اخترنا مواد "اختباراتي" مبدئيًا.</p>' : '') + '' + pdeptIn() + '<input type="search" data-pf placeholder="بحث برمز المادة أو اسمها…" aria-label="بحث في المواد"><div class="pcl">' +
    all.map(r => '<label class="pc" data-k="' + esc((r.c + ' ' + r.n).toLowerCase()) + '"' + (inHd(r) ? '' : ' data-o hidden') + '><input type="checkbox" data-pc="' + esc(r.c) + '"' + (sel.has(r.c) ? ' checked' : '') + '><span><b>' + esc(r.n) + '</b> <span class="tag">' + esc(r.c) + '</span>' + (isMine(r.c) ? '<span class="tag mine">من خطتكم</span>' : '') + '<small class="meta"> ' + esc(fmtDate(r.d, { day: 'numeric', month: 'short' })) + '</small></span></label>').join('') + '</div><p class="meta" data-pfx hidden>ما لقينا مادة بهالاسم. جرّبوا رمز المادة، مثل CSOP1207.</p>' + (all.some(r => !inHd(r)) ? '<small class="meta">ما لقيتوا مادتكم؟ اكتبوا اسمها أو رمزها في البحث، يدور في كل التخصصات.</small>' : '') + '</section>';
  const p = makePlan();
  if (!p) return h + '<section class="pstep"><h3>2. مستوى الفهم</h3>' + empty('اختاروا مادة وحدة على الأقل.') + '</section></div>';
  h += '<section class="pstep"><h3>2. مستوى الفهم لكل مادة</h3><div class="plv">' + p.C.map(x => '<label><b>' + esc(x.name) + '</b> <select data-lv="' + esc(x.c) + '">' + LV.map((l, i) => '<option value="' + i + '"' + (i === x.lv ? ' selected' : '') + '>' + l + '</option>').join('') + '</select></label>').join('') +
    p.C.filter(x => !x.known).map(x => '<label>عدد محاضرات ' + esc(x.c) + ' <input type="number" min="1" max="30" inputmode="numeric" data-units="' + esc(x.c) + '" value="' + x.total + '"></label>').join('') +
    '<small class="meta">المادة الأضعف تاخذ جلسات أكثر وتبدأ بدري، والمادة المفهومة تاخذ مراجعة أخف.' + (p.C.some(x => !x.known) ? ' للمواد اللي ما لها شروحات في الموقع، اكتبوا عدد محاضراتها.' : '') + '</small></div></section>';
  { const H = p.H, tsel = (k, v, lo, hi) => '<select data-pt="' + k + '">' + Array.from({ length: (hi - lo) * 2 + 2 }, (_, i) => toHM(lo * 60 + i * 30)).map(x => '<option value="' + x + '"' + (x === v ? ' selected' : '') + '>' + fmtTime(x) + '</option>').join('') + '</select>';
    h += '<section class="pstep"><h3>3. ساعات المذاكرة في اليوم</h3><div class="pset"><label>من ' + tsel('from', H.from, 6, 23) + '</label><label>إلى ' + tsel('to', H.to, 6, 23) + '</label><label>طريقة المذاكرة <select data-pt="mode">' + Object.keys(MODES).sort((a, b) => (b[0] === 'p') - (a[0] === 'p') || MODES[a].len - MODES[b].len).map(k => '<option value="' + k + '"' + (k === H.mode ? ' selected' : '') + '>' + (k[0] === 'p' ? '🍅 بومودورو (' + MODES[k].len + ' + ' + MODES[k].ps + ')' : 'جلسات ' + hrs(MODES[k].len)) + '</option>').join('') + '</select></label></div>' +
      (H.bad ? '<div class="note">الوقت من ' + fmtTime(H.from) + ' إلى ' + fmtTime(H.to) + ' أقصر من جلسة وحدة. اختاروا وقت أطول.</div>'
        : '<small class="meta">' + (H.pomo ? 'يعني ' + nRnd(H.spd) + ' بومودورو في اليوم (' + hrs(H.spd * H.len) + ' مذاكرة). كل جولة ' + H.len + ' دقيقة مذاكرة وبعدها ' + H.ps + ' دقايق راحة، وبعد كل 4 جولات راحة ' + H.pl + ' دقيقة. ' + (H.mode === 'p25' ? 'كل محاضرة تاخذ جولتين: فهم، وبعدها تكملة وتسميع.' : 'كل محاضرة تاخذ جولة، وفي آخر 10 دقايق منها سمّعوا لأنفسكم اللي ذاكرتوه من غير ما تشوفون.') + (H.capped ? ' حطينا حد ' + H.max + ' جولات عشان ما يصير الجدول ثقيل.' : '')
          : 'يعني ' + nSes(H.spd) + ' في اليوم (' + hrs(H.spd * H.len) + ' مذاكرة)، واستراحة ' + BRK + ' دقايق بين كل جلسة.' + (H.capped ? ' حطينا حد ' + MAXS + ' جلسات عشان ما يصير الجدول ثقيل.' : '')) + '</small>') + '</section>'; }
  h += '<section class="pstep"><button class="add pgo" data-planshow>📅 اعرض الجدول</button></section>';
  if (!planCfg.shown) return h + '</div>';
  const units = p.days.reduce((a, d) => a + d.it.filter(i => i.k === 'u').length, 0), lects = p.days.reduce((a, d) => a + d.it.filter(i => i.k === 'u' && i.r !== 2).length, 0), studyN = p.days.filter(d => d.it.some(i => i.k === 'u')).length;
  h += '<div id="pres"><div class="phead"><h2>جدولكم</h2><button class="add" data-planpdf>⬇️ تنزيل PDF</button></div><p class="meta">' + (p.H.pomo ? units + ' جولة بومودورو' + (lects !== units ? ' (' + lects + ' محاضرة ومراجعة)' : '') : units + ' جلسة') + ' على ' + studyN + ' ' + dayW(studyN, true) + ' مذاكرة، ويوم مراجعة قبل كل اختبار. المحاضرات اللي علّمتوا عليها "خلصته" في الشروحات ما تنحسب.</p>';
  h += '<p class="phrs"><b>توزيع الساعات:</b> ' + [...p.C].sort((a, b) => (b.mins || 0) - (a.mins || 0)).filter(x => x.mins).map(x => '<span class="tag">' + esc(x.c) + '</span> ' + hrs(x.mins)).join(' · ') + '</p>';
  for (const x of p.late) h += '<div class="note">الوقت ما يكفي لكل ' + esc(x.name) + ' (باقي ' + x.left.length + ' جلسة). زيدوا ساعات المذاكرة، أو ركزوا على المحاضرات الأهم ويوم المراجعة.</div>';
  const shown = planAll ? p.days : p.days.slice(0, 7);
  h += '<div class="pdays">' + shown.map(dy => {
    const li = dy.it.map((i, n) => (i.k === 'exam' ? '<li class="pex">' + (i.x.es ? '<span class="ptm">' + fmtTime(i.x.es) + '</span> ' : '') + 'اختبار ' + esc(i.x.name) + ' · بالتوفيق 🍀</li>'
      : i.k === 'rev' ? '<li class="prev"><span class="ptm">' + fmtTime(p.H.from) + ' إلى ' + fmtTime(p.H.to) + '</span> مراجعة شاملة لـ ' + esc(i.x.name) + (i.x.known ? ' · <a href="summaries/bank.html#' + i.x.sid + '-all">الاختبار الشامل في بنك الأسئلة</a>' : ': المصطلحات والأسئلة القديمة') + '</li>'
      : '<li' + (i.u.extra ? ' class="pext"' : '') + '><span class="ptm">' + fmtTime(i.tm[0]) + ' إلى ' + fmtTime(i.tm[1]) + '</span> <span class="tag">' + esc(i.x.c) + '</span> ' + rnd(i) + (i.u.href ? '<a href="' + esc(i.u.href) + '">' + esc(i.u.l) + '</a>' : esc(i.u.l)) + '</li>') + longBrk(p.H, dy.it, n)).join('');
    return '<div class="pday' + (dy.d === today() ? ' now' : '') + '"><h3>' + esc(fmtDate(dy.d)) + ' <span class="meta">' + esc(inDays(daysTo(dy.d))) + '</span></h3><ul>' + (li || '<li class="rest">يوم خفيف: راحة أو تسميع سريع لآخر محاضرة 🌿</li>') + '</ul></div>';
  }).join('') + '</div>';
  if (p.days.length > 7) h += '<button class="lnk" data-planall>' + (planAll ? 'عرض أول أسبوع بس' : 'عرض الخطة كاملة (' + p.days.length + ' ' + dayW(p.days.length) + ')') + '</button>';
  return h + '</div></div>';
}
/* ---------- التقويم الأكاديمي لفصل ربيع 2027 (منقول من صورة التقويم كما هو) ---------- */
// [الأسبوع, الفترة كما في التقويم, الحدث (كل سطر حدث), بداية, نهاية]. الحساب كله بتوقيت مسقط، ويتحدث كل يوم من تاريخ الجهاز.
const CAL = [
  ['التعريفي', '31 يناير – 4 فبراير 2027', 'الأسبوع التعريفي وتسجيل المواد', '2027-01-31', '2027-02-04'],
  ['الأول', '7 فبراير – 11 فبراير 2027', 'بداية المحاضرات، آخر موعد للحذف والإضافة / تعديل (غير مكتمل): 11 فبراير 2027', '2027-02-07', '2027-02-11'],
  ['الثاني', '14 فبراير – 18 فبراير 2027', 'اعتماد قوائم الخريجين لفصل الخريف 2026', '2027-02-14', '2027-02-18'],
  ['الثالث', '21 فبراير – 25 فبراير 2027', '', '2027-02-21', '2027-02-25'],
  ['الرابع', '28 فبراير – 4 مارس 2027', '', '2027-02-28', '2027-03-04'],
  ['الخامس', '7 مارس – 11 مارس 2027', 'عيد الفطر المبارك', '2027-03-07', '2027-03-11'],
  ['السادس', '14 مارس – 18 مارس 2027', 'البدء باستقبال طلبات الانتقال بين الفروع', '2027-03-14', '2027-03-18'],
  ['السابع', '21 مارس – 25 مارس 2027', '', '2027-03-21', '2027-03-25'],
  ['الثامن', '28 مارس – 1 أبريل 2027', 'آخر موعد للانسحاب من المقررات الدراسية بتقدير (W)', '2027-03-28', '2027-04-01'],
  ['التاسع', '4 أبريل – 8 أبريل 2027', '', '2027-04-04', '2027-04-08'],
  ['العاشر', '11 أبريل – 15 أبريل 2027', 'آخر موعد لتأجيل الدراسة من فصل الربيع 2027\nاعتماد نتائج التدريب', '2027-04-11', '2027-04-15'],
  ['الحادي عشر', '18 أبريل – 22 أبريل 2027', '', '2027-04-18', '2027-04-22'],
  ['الثاني عشر', '25 أبريل – 29 أبريل 2027', '', '2027-04-25', '2027-04-29'],
  ['الثالث عشر', '2 مايو – 6 مايو 2027', '', '2027-05-02', '2027-05-06'],
  ['الرابع عشر', '9 مايو – 13 مايو 2027', '', '2027-05-09', '2027-05-13'],
  ['الخامس عشر', '16 مايو – 20 مايو 2027', 'نهاية الدراسة بفصل الربيع 2027\nعيد الأضحى المبارك', '2027-05-16', '2027-05-20'],
  ['السادس عشر', '23 مايو – 27 مايو 2027', 'بداية الامتحانات النهائية للبرنامج التأسيسي والبرامج الأكاديمية', '2027-05-23', '2027-05-27'],
  ['السابع عشر', '30 مايو – 3 يونيو 2027', '', '2027-05-30', '2027-06-03'],
  ['الثامن عشر', '6 يونيو – 10 يونيو 2027', 'نهاية فترة الامتحانات النهائية', '2027-06-06', '2027-06-10']
];
const CAL_START = Date.UTC(2027, 0, 30, 20, 0, 0); // 31 يناير 2027، 12 الليل بتوقيت مسقط
const musToday = () => new Date(Date.now() + 4 * 36e5).toISOString().slice(0, 10);
const isoDays = (a, b) => Math.round((Date.UTC(...b.split('-').map((x, i) => i === 1 ? x - 1 : +x)) - Date.UTC(...a.split('-').map((x, i) => i === 1 ? x - 1 : +x))) / 864e5);
const isoAdd = (a, n) => { const [y, m, d] = a.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10); };
// الأسبوع الدراسي من الأحد (أول يوم في الفترة) للسبت اللي بعده.
const calWeekStart = r => r[3];
const calNow = () => { const t = musToday(); return CAL.findIndex(r => { const s = calWeekStart(r); return t >= s && t <= isoAdd(s, 6); }); };
function calAlerts() {
  const t = musToday(), out = [];
  for (const r of CAL) {
    if (!r[2]) continue;
    const toS = isoDays(t, r[3]), toE = isoDays(t, r[4]);
    const w = toS <= 0 && toE >= 0 ? (toE === 0 ? 'هذا الأسبوع (اليوم آخر يوم)' : 'هذا الأسبوع، لين ' + r[1].split('–').pop().trim()) : toS > 0 && toS <= 7 ? inDays(toS) : '';
    if (w) for (const ev of r[2].split('\n')) out.push([Math.max(toS, 0), ev, w]);
  }
  return out.sort((a, b) => a[0] - b[0]);
}
// آخر يوم فاينل من جدول الفاينل نفسه: بعده تختفي صفحة الفاينل، ومن يومه يطلع العد التنازلي للفصل
const finalsLast = () => TT.reduce((m, r) => r.d > m ? r.d : m, '');
const finalsOver = () => { const l = finalsLast(); return !!l && musToday() > l; };
const countOn = () => { const l = finalsLast(); return !!l && musToday() >= l; };
let calT = null;
function calCountHTML(withLink) {
  const left = CAL_START - Date.now();
  if (left <= 0 || !countOn()) return '';
  if (!calT) calT = setInterval(() => { const el = $('#calcount'); if (!el) { clearInterval(calT); calT = null; return; } el.outerHTML = calCountHTML(el.dataset.link === '1'); }, 1000);
  const s = Math.floor(left / 1000), u = [[Math.floor(s / 86400), dayW(Math.floor(s / 86400))], [Math.floor(s / 3600) % 24, 'ساعة'], [Math.floor(s / 60) % 60, 'دقيقة'], [s % 60, 'ثانية']];
  return '<section class="teaser cal" id="calcount" data-link="' + (withLink ? 1 : 0) + '"><span class="tpill">فصل الربيع 2027</span><div class="tbody"><h2>الفصل يبدأ <em>بعد…</em></h2>' +
    '<div class="tcount" role="timer" aria-label="الوقت الباقي لبداية الفصل">' + u.map(x => '<div><b>' + pad(x[0]) + '</b><small>' + x[1] + '</small></div>').join('') + '</div>' +
    '<ul class="caldet"><li><b>الأسبوع التعريفي وتسجيل المواد:</b> 31 يناير – 4 فبراير 2027</li><li><b>بداية المحاضرات:</b> 7 فبراير 2027</li><li><b>آخر موعد للحذف والإضافة:</b> 11 فبراير 2027</li></ul>' +
    (withLink ? '<button class="ghost" data-go="calendar">التقويم الأكاديمي كامل</button>' : '') + '</div></section>';
}
function calAlertHTML(withLink) {
  const a = calAlerts(), i = calNow(), t = musToday(), started = t >= CAL[0][3], ended = t > CAL[CAL.length - 1][4];
  if (ended || (!a.length && !(started && i >= 0))) return '';
  return '<section class="calalert"><h2>🔔 تنبيهات التقويم</h2>' + (started && i >= 0 ? '<p class="calwk">الحين: <b>الأسبوع ' + esc(CAL[i][0]) + '</b> (' + esc(CAL[i][1]) + ')</p>' : '') +
    (a.length ? '<ul>' + a.map(([, ev, w]) => '<li><span class="tag">' + esc(w) + '</span> ' + esc(ev) + '</li>').join('') + '</ul>' : '') +
    (withLink ? '<button class="lnk" data-go="calendar">التقويم الأكاديمي كامل</button>' : '') + '</section>';
}
function calView() {
  const i = calNow(), t = musToday();
  return '<h2>التقويم الأكاديمي: فصل الربيع 2027</h2>' + calCountHTML(false) + calAlertHTML(false) +
    '<div class="adtable caltable"><table><thead><tr><th>الأسبوع</th><th>الفترة</th><th>الحدث</th></tr></thead><tbody>' +
    CAL.map((r, k) => '<tr class="' + (k === i ? 'now' : t > isoAdd(calWeekStart(r), 6) ? 'past' : '') + '"><td><b>' + esc(r[0]) + '</b>' + (k === i ? ' <span class="tag">الأسبوع الحالي</span>' : '') + '</td><td>' + esc(r[1]) + '</td><td>' + (r[2] ? r[2].split('\n').map(esc).join('<br>') : '—') + '</td></tr>').join('') +
    '</tbody></table></div>';
}
/* ---------- teaser: إعلان مع عد تنازلي في الرئيسية ---------- */
// الخميس 17 ديسمبر 2026 الساعة 8:00 الصبح بتوقيت مسقط (04:00 UTC). بعد الموعد يتغير البانر ليوم كامل وبعدها يختفي.
const TEASER = { at: Date.UTC(2026, 11, 17, 4, 0, 0), show: 24 * 36e5 };
let teaserT = null;
function teaserHTML() {
  const left = TEASER.at - Date.now();
  if (left <= -TEASER.show) return '';
  if (!teaserT) teaserT = setInterval(teaserTick, 1000);
  if (left <= 0) return '<section class="teaser done" id="teaser"><span class="tpill">إعلان</span><div class="tbody"><h2>وصل الجديد! 🎉</h2><p>الشي الجديد نزل في الموقع. تابعوا الإعلانات تحت وحساب swmutas@ عشان تعرفون التفاصيل.</p></div><img src="logo.png" alt="" width="84" height="84"></section>';
  const mus = x => new Date(x + 4 * 36e5).getUTCDate(), dd = mus(TEASER.at) - mus(Date.now());
  const when = dd === 0 ? 'اليوم الخميس' : dd === 1 ? 'باكر الخميس' : 'الخميس';
  const s = Math.floor(left / 1000), u = [[Math.floor(s / 86400), dayW(Math.floor(s / 86400))], [Math.floor(s / 3600) % 24, 'ساعة'], [Math.floor(s / 60) % 60, 'دقيقة'], [s % 60, 'ثانية']].filter((x, i) => i || x[0]);
  return '<section class="teaser" id="teaser"><span class="tpill">إعلان</span><div class="tbody"><h2>شي جديد جاي <em>لموقعنا…</em></h2><p>' + when + ' 17 ديسمبر · الساعة 8:00 الصبح</p>' +
    '<div class="tcount" role="timer" aria-label="الوقت الباقي">' + u.map(x => '<div><b>' + pad(x[0]) + '</b><small>' + x[1] + '</small></div>').join('') + '</div><strong class="twait">ترقبوا 👀</strong></div><img src="logo.png" alt="" width="84" height="84"></section>';
}
function teaserTick() {
  const el = $('#teaser'); if (!el) return;
  if (TEASER.at - Date.now() <= -TEASER.show) { el.remove(); clearInterval(teaserT); teaserT = null; return; }
  el.outerHTML = teaserHTML();
}

/* ---------- pomodoro timer ---------- */
const PHf = () => { const H = hoursCfg(), p = H.pomo ? H : { len: POMO, ps: 5, pl: P_LONG }; return { w: ['وقت المذاكرة', p.len], s: ['راحة ' + p.ps + ' دقايق', p.ps], l: ['راحة طويلة ' + p.pl + ' دقيقة', p.pl] }; };
const PT = { ph: 'w', left: PHf().w[1] * 60, on: false, n: 1, t: null, end: 0, mode: hoursCfg().mode }, baseTitle = document.title;
// لما تتغير طريقة المذاكرة والمؤقت واقف، يرجع من البداية بالأوقات الجديدة
const pomoReset = () => Object.assign(PT, { ph: 'w', left: PHf().w[1] * 60, n: 1, mode: hoursCfg().mode });
const mmss = x => pad(Math.floor(x / 60)) + ':' + pad(x % 60);
// المادة اللي يذاكرها الطالب الحين حسب خطته: الجولة اللي وقتها الحين، أو الجاية، أو آخر جولة اليوم
let subjC = { t: 0 };
function curSubj() {
  const key = today() + JSON.stringify(planCfg) + TT.length; if (subjC.key === key && Date.now() - subjC.t < 20000) return subjC.v;
  subjC = { key, t: Date.now(), v: curSubj0() }; return subjC.v;
}
function curSubj0() {
  let p; try { p = makePlan(); } catch (e) { return null; } if (!p) return null;
  const dy = p.days.find(d => d.d === today()); if (!dy) return null;
  const U = dy.it.filter(i => i.k === 'u'), now = new Date(), m = now.getHours() * 60 + now.getMinutes();
  if (!U.length) { const r = dy.it.find(i => i.k === 'rev'); return r ? { c: r.x.c, name: r.x.name, l: 'مراجعة شاملة' } : null; }
  const i = U.find(i => m < toMin(i.tm[1])) || U[U.length - 1];
  return { c: i.x.c, name: i.x.name, l: (i.r === 2 ? 'تكملة وتسميع: ' : '') + i.u.l };
}
const subjName = S => S ? (S.name + ' (' + S.c + ')').slice(0, 60) : '';
function pomoHTML() {
  if (!PT.on && PT.mode !== hoursCfg().mode) pomoReset();
  const PH = PHf(), full = PT.left === PH[PT.ph][1] * 60, rec = PH.w[1] > 30 ? 10 : 5, S = (PT.on || !full) && PT.subj && PT.ph === 'w' ? PT.subj : curSubj();
  return '<div class="pomo ph-' + PT.ph + '" id="pomo"><div><small>🍅 مؤقت بومودورو · الجولة ' + PT.n + '</small><div class="ptime" role="timer" aria-live="off">' + mmss(PT.left) + '</div><div class="pphase">' + PH[PT.ph][0] + (PT.ph === 'w' ? ' · آخر ' + rec + ' دقايق سمّعوا لأنفسكم' : '') + '</div>' + (S ? '<div class="psubj">📖 ' + esc(S.name) + ' <span class="tag">' + esc(S.c) + '</span><small>' + esc(S.l) + '</small></div>' : '<div class="psubj"><small>اختاروا موادكم تحت عشان يطلع اسم المادة هنا.</small></div>') + '</div>' +
    (chkOpen() ? '<div class="phere"><button class="add" data-pomo="here">✋ أنا موجود</button><small>اضغطوا قبل ' + mmss(Math.max(0, Math.round((PT.chk.at + CHK_WIN - srvNow()) / 1000))) + ' عشان تنحسب الجولة</small></div>' : '') +
    (PT.run && PT.chk && !PT.chk.ok && !chkOpen() && PT.ph === 'w' ? '<div class="pmeta">خلّوا هالصفحة مفتوحة والصوت شغال: بيطلع زر «أنا موجود» مرة وحدة وسط الجولة مع صوت تنبيه يتكرر، واضغطوه عشان تنحسب.</div>' : '') +
    '<div class="pbtns"><button class="add" data-pomo="go">' + (PT.on ? '⏸ وقّف' : full ? '▶ ابدأ' : '▶ كمّل') + '</button><button class="ghost" data-pomo="reset">من جديد</button></div></div>';
}
function pomoPaint() {
  const el = $('#pomo'); if (el) el.outerHTML = pomoHTML();
  // لو الطالب في صفحة ثانية من الموقع، يطلع زر عائم عشان يقدر يأكد من مكانه
  let fab = $('#pherefab'); const needFab = chkOpen() && !$('#pomo');
  if (needFab && !fab) { fab = document.createElement('button'); fab.id = 'pherefab'; fab.className = 'add'; fab.textContent = '✋ أنا موجود'; fab.onclick = () => here(); document.body.appendChild(fab); }
  else if (!needFab && fab) fab.remove();
  document.title = chkOpen() ? (PT.left % 2 ? '✋ اضغطوا «أنا موجود»' : '🔔 ' + mmss(PT.left) + ' أنا موجود؟') : PT.on ? mmss(PT.left) + ' · ' + PHf()[PT.ph][0] : baseTitle;
}
// المتصفحات ما تسمح بالصوت إلا بعد ضغطة من المستخدم، فنجهّز الصوت لما يضغطون ابدأ
let AC = null;
function unlockAudio() {
  try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); const o = AC.createOscillator(), g = AC.createGain(); g.gain.value = 0; o.connect(g); g.connect(AC.destination); o.start(); o.stop(AC.currentTime + 0.05); } catch (e) { }
  try { if ('Notification' in window && Notification.permission === 'default') Notification.requestPermission(); } catch (e) { }
}
function tones(seq, vol) {
  try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume();
    seq.forEach(([t, f, d]) => { const o = AC.createOscillator(), g = AC.createGain(); o.type = 'square'; o.frequency.value = f; g.gain.setValueAtTime(vol, AC.currentTime + t); g.gain.exponentialRampToValueAtTime(0.001, AC.currentTime + t + d); o.connect(g); g.connect(AC.destination); o.start(AC.currentTime + t); o.stop(AC.currentTime + t + d); }); } catch (e) { }
}
function beep() {
  tones([[0, 880, 0.2], [0.35, 880, 0.2], [0.7, 880, 0.2]], 0.15);
  try { navigator.vibrate && navigator.vibrate([200, 100, 200]); } catch (e) { }
}
// تنبيه زر "أنا موجود": صوت أعلى يتكرر كل 10 ثواني لين ينضغط، وإشعار لو الصفحة بالخلفية
function hereAlarm() {
  tones([[0, 988, 0.18], [0.22, 1319, 0.18], [0.44, 988, 0.18], [0.66, 1319, 0.3], [1.3, 988, 0.18], [1.52, 1319, 0.18], [1.74, 988, 0.18], [1.96, 1319, 0.3]], 0.3);
  try { navigator.vibrate && navigator.vibrate([400, 150, 400, 150, 400]); } catch (e) { }
}
function hereNotify() {
  try { if ('Notification' in window && Notification.permission === 'granted' && document.hidden) { const n = new Notification('✋ أنا موجود', { body: 'اضغطوا الزر خلال دقيقتين عشان تنحسب جولة البومودورو', tag: 'pomo-here', requireInteraction: true }); n.onclick = () => { window.focus(); n.close(); }; PT.chk.note = n; } } catch (e) { }
}
function pomoNext(auto) {
  if (PT.ph === 'w') { if (auto) finishRun(); PT.ph = PT.n % 4 === 0 ? 'l' : 's'; } else { PT.ph = 'w'; PT.n++; if (PT.on) startRun(); }
  PT.left = PHf()[PT.ph][1] * 60; if (PT.on) PT.end = Date.now() + PT.left * 1000;
  if (auto) beep();
}
function pomoTick() { PT.left = Math.max(0, Math.round((PT.end - Date.now()) / 1000)); chkTick(); if (PT.left === 0) pomoNext(true); pomoPaint(); }
function pomoAct(a) {
  if (a === 'go') { unlockAudio(); if (PT.on) { PT.on = false; clearInterval(PT.t); } else { if (PT.ph === 'w' && PT.left === PHf().w[1] * 60) startRun(); PT.on = true; PT.end = Date.now() + PT.left * 1000; PT.t = setInterval(pomoTick, 1000); } }
  else if (a === 'here') { here(); return; }
  else if (a === 'reset') { PT.on = false; clearInterval(PT.t); PT.run = 0; PT.chk = null; PT.subj = null; pomoReset(); }
  pomoPaint();
}

/* ---------- pomodoro: star of the day ----------
   الجولة تنحسب بس إذا عدّت مدتها كاملة على ساعة السيرفر (قواعد Firestore تتأكد):
   بداية الجولة تنكتب في pomoRun بوقت السيرفر، وعند النهاية تنزاد الجولة وينمسح pomoRun في نفس العملية. */
let stars = null, starsKey = 0, unsubStars = null, starsErr = false, pomoMsg = '';
const muscatDay = () => { const d = new Date(Date.now() + 4 * 36e5); return d.getUTCFullYear() * 10000 + (d.getUTCMonth() + 1) * 100 + d.getUTCDate(); };
function watchStars() {
  if (!fb) return; const k = muscatDay(); if (k === starsKey && unsubStars) return;
  if (unsubStars) unsubStars(); starsKey = k; stars = null; starsErr = false;
  unsubStars = fb.onSnapshot(fb.query(fb.collection(fb.db, 'pomoDays'), fb.where('day', '==', k)), q => { stars = q.docs.map(x => x.data()); paintStars(); }, () => { stars = []; starsErr = true; paintStars(); });
}
function starsHTML() {
  // الترتيب بدقايق المذاكرة (جولة 45 تساوي أكثر من جولة 25)
  const L = (stars || []).filter(x => x.mins > 0).sort((a, b) => b.mins - a.mins || b.n - a.n), top = L.length ? L[0].mins : 0, best = L.filter(x => x.mins === top).slice(0, 3);
  const mine = me && L.find(x => x.uid === me.uid);
  let h = '<div class="pstar" id="pstar"><small>🏆 متميز هذا اليوم</small>';
  if (!fb) h += '<div class="pmeta">' + (configured ? 'جاري التحميل…' : 'يشتغل بعد ربط الموقع بـ Firebase.') + '</div>';
  else if (stars === null) h += '<div class="pmeta">جاري التحميل…</div>';
  else if (starsErr) h += '<div class="pmeta">ما قدرنا نحمّل الترتيب للحين.</div>';
  else if (!best.length) h += '<div class="pmeta">ما في أحد خلّص جولة اليوم للحين. كونوا أول واحد!</div>';
  else h += best.map(x => '<div class="pname">' + esc(x.name || 'طالب') + (x.subj ? '<small>📖 يذاكر ' + esc(x.subj) + '</small>' : '') + '</div>').join('') + '<div class="pmeta">' + hrs(top) + ' مذاكرة اليوم</div>';
  h += '<div class="pmeta">' + (me ? 'مذاكرتكم اليوم: ' + (mine ? hrs(mine.mins) : '0 دقيقة') : 'سجّلوا دخول عشان تنحسب جولاتكم.') + (pomoMsg ? ' · ' + esc(pomoMsg) : '') + '</div></div>';
  return h;
}
function paintStars() { const el = $('#pstar'); if (el) el.outerHTML = starsHTML(); }
// زر "أنا موجود": يطلع في وقت عشوائي وسط الجولة، وإذا ما انضغط خلال دقيقتين الجولة ما تنحسب
const CHK_WIN = 120000;
const srvNow = () => Date.now() + (PT.chk ? PT.chk.skew : 0);
const chkOpen = () => !!(PT.run && PT.chk && !PT.chk.ok && PT.ph === 'w' && srvNow() >= PT.chk.at && srvNow() < PT.chk.at + CHK_WIN);
function chkTick() {
  if (!PT.run || !PT.chk || PT.chk.ok) return;
  if (chkOpen()) { const t = Date.now(); if (!PT.chk.beeped) { PT.chk.beeped = true; PT.chk.lastB = t; hereAlarm(); hereNotify(); } else if (t - PT.chk.lastB >= 10000) { PT.chk.lastB = t; hereAlarm(); } }
  if (srvNow() >= PT.chk.at + CHK_WIN) { PT.run = 0; PT.chk = null; pomoMsg = 'ما أكدتوا إنكم موجودين، فهذي الجولة ما بتنحسب'; paintStars(); }
}
async function here() {
  if (!chkOpen() || !fb || !me) return;
  try { await fb.updateDoc(fb.doc(fb.db, 'pomoRun', me.uid), { ok: fb.serverTimestamp() }); PT.chk.ok = true; try { PT.chk.note && PT.chk.note.close(); } catch (e) { } pomoMsg = 'تمام، تأكدنا إنكم موجودين ✓'; }
  catch (e) { pomoMsg = e && e.code === 'permission-denied' ? 'قاعدة البيانات رفضت التأكيد، فهذي الجولة ما بتنحسب. المشرفين يحتاجون ينشرون قواعد Firestore الجديدة' : 'ما انحسب التأكيد، تأكدوا من الإنترنت وحاولوا مرة ثانية'; }
  pomoPaint(); paintStars();
}
function startRun() {
  PT.run = 0; PT.subj = curSubj(); if (!fb || !me) { if (fb && !me) { pomoMsg = 'الجولة هذي ما بتنحسب لأنكم مب مسجلين دخول'; paintStars(); } return; } const len = PHf().w[1]; if (len !== 25 && len !== 45) return;
  const my = me.uid;
  PT.chk = null; const ref = fb.doc(fb.db, 'pomoRun', my);
  fb.setDoc(ref, { start: fb.serverTimestamp(), len }).then(() => fb.getDoc(ref)).then(x => {
    if (!me || me.uid !== my || !x.exists()) return; const st = x.data().start; PT.run = len; pomoMsg = ''; paintStars();
    // وقت التأكيد ينحسب من وقت البداية على السيرفر: بين الدقيقة 5 والدقيقة (المدة - 5)، والقواعد تتأكد منه
    PT.chk = { at: st.toMillis() + 300000 + st.toMillis() % ((len - 10) * 60000), skew: st.toMillis() - Date.now(), ok: false, beeped: false };
  }).catch(e => { pomoMsg = e && e.code === 'permission-denied' ? 'قاعدة البيانات رفضت بداية الجولة، فما بتنحسب. المشرفين يحتاجون ينشرون قواعد Firestore الجديدة' : 'ما قدرنا نسجّل بداية الجولة، تأكدوا من الإنترنت'; paintStars(); });
}
async function finishRun() {
  const len = PT.run, ok = PT.chk && PT.chk.ok, subj = subjName(PT.subj); PT.run = 0; PT.chk = null; if (!fb || !me || !len) return;
  if (!ok) { pomoMsg = 'ما أكدتوا إنكم موجودين، فهذي الجولة ما انحسبت'; paintStars(); return; }
  const k = muscatDay(), ref = fb.doc(fb.db, 'pomoDays', me.uid + '_' + k);
  try {
    const cur = await fb.getDoc(ref), c = cur.exists() ? cur.data() : null, b = fb.writeBatch(fb.db);
    b.set(ref, { uid: me.uid, day: k, name: String(account?.username || me.displayName || 'طالب').slice(0, 30), n: (c?.n || 0) + 1, mins: (c?.mins || 0) + len, last: fb.serverTimestamp(), ...(subj ? { subj } : {}) });
    b.delete(fb.doc(fb.db, 'pomoRun', me.uid));
    await b.commit(); pomoMsg = 'انحسبت الجولة ✓';
  } catch (e) { pomoMsg = e && e.code === 'permission-denied' ? 'قاعدة البيانات رفضت الجولة. المشرفين يحتاجون ينشرون قواعد Firestore الجديدة' : 'ما انحسبت هذي الجولة، تأكدوا من الإنترنت'; }
  paintStars();
}

/* ---------- plan PDF (print layout; browsers save it as PDF with Arabic shaped correctly) ---------- */
function planPrintHTML() {
  const p = makePlan(); if (!p) return '';
  const rows = p.days.map(dy => {
    const li = dy.it.map((i, n) => (i.k === 'exam' ? '<li class="pex">' + (i.x.es ? fmtTime(i.x.es) + ' ' : '') + 'اختبار ' + esc(i.x.name) + ' (' + esc(i.x.c) + ')</li>'
      : i.k === 'rev' ? '<li class="prev">' + fmtTime(p.H.from) + ' إلى ' + fmtTime(p.H.to) + ' مراجعة شاملة لـ ' + esc(i.x.name) + '</li>'
      : '<li><span class="ptm">' + fmtTime(i.tm[0]) + ' إلى ' + fmtTime(i.tm[1]) + '</span> <b dir="ltr">' + esc(i.x.c) + '</b> ' + rnd(i) + esc(i.u.l) + '</li>') + longBrk(p.H, dy.it, n)).join('');
    return '<tr><td class="pd">' + esc(fmtDate(dy.d)) + '</td><td><ul>' + (li || '<li class="rest">يوم خفيف: راحة أو تسميع سريع</li>') + '</ul></td></tr>';
  }).join('');
  const cs = [...p.C].sort((a, b) => a.d.localeCompare(b.d)).map(x => '<tr><td dir="ltr">' + esc(x.c) + '</td><td>' + esc(x.name) + '</td><td>' + esc(fmtDate(x.d, { weekday: 'long', day: 'numeric', month: 'long' })) + '</td><td>' + LV[x.lv] + '</td><td>' + (x.mins ? hrs(x.mins) : '-') + '</td></tr>').join('');
  return '<h1>خطة المذاكرة</h1><p class="pm">ملتقى طلاب UTAS · المذاكرة من ' + fmtTime(p.H.from) + ' إلى ' + fmtTime(p.H.to) + ' (' + (p.H.pomo ? nRnd(p.spd) + ' بومودورو: ' + p.H.len + ' دقيقة مذاكرة و' + p.H.ps + ' راحة، وبعد كل 4 جولات راحة ' + p.H.pl + ' دقيقة' : nSes(p.spd) + '، كل وحدة ' + hrs(p.H.len)) + ') · تاريخ الإنشاء ' + esc(fmtDate(today(), { day: 'numeric', month: 'long', year: 'numeric' })) + '</p>' +
    '<h2>المواد والاختبارات</h2><table><thead><tr><th>الرمز</th><th>المادة</th><th>يوم الاختبار</th><th>مستوى الفهم</th><th>ساعات المذاكرة</th></tr></thead><tbody>' + cs + '</tbody></table>' +
    p.late.map(x => '<p class="pn">الوقت ما يكفي لكل ' + esc(x.name) + ' (باقي ' + x.left.length + ' جلسة).</p>').join('') +
    '<h2>الجدول يوم بيوم</h2><table class="pt"><thead><tr><th>اليوم</th><th>المذاكرة</th></tr></thead><tbody>' + rows + '</tbody></table><p class="pm">بالتوفيق في الاختبارات 🍀</p>';
}
function printPlan() {
  let el = document.getElementById('printplan');
  if (!el) { el = document.createElement('div'); el.id = 'printplan'; el.setAttribute('dir', 'rtl'); document.body.appendChild(el); }
  el.innerHTML = planPrintHTML();
  const old = document.title; document.title = 'خطة-المذاكرة';
  document.body.classList.add('printing');
  const done = () => { document.body.classList.remove('printing'); document.title = old; window.removeEventListener('afterprint', done); };
  window.addEventListener('afterprint', done);
  setTimeout(() => { window.print(); setTimeout(done, 1500); }, 50);
}
/* ---------- visitor counter ---------- */
// كل متصفح ينحسب مرة وحدة في اليوم (بتوقيت مسقط). العدادات في visits ويقراها المشرفين بس.
const VISIT_LS = 'utas-visit-day';
const visitKeys = () => { const t = new Date(Date.now() + 4 * 36e5), y = t.getUTCFullYear(), m = pad(t.getUTCMonth() + 1), d = pad(t.getUTCDate()); return { day: 'd' + y + m + d, month: 'm' + y + m }; };
async function countVisit() {
  const k = visitKeys();
  try { if (localStorage.getItem(VISIT_LS) === k.day) return; } catch (e) { return; }
  try {
    const b = fb.writeBatch(fb.db), one = { n: fb.increment(1) };
    for (const id of [k.day, k.month, 'all']) b.set(fb.doc(fb.db, 'visits', id), one, { merge: true });
    await b.commit();
    localStorage.setItem(VISIT_LS, k.day);
  } catch (e) { }
}
async function loadVisits() {
  if (!fb || !admin || visitsBusy) return;
  visitsBusy = true; visitsErr = false;
  const k = visitKeys();
  try { const [d, m, a] = await Promise.all([k.day, k.month, 'all'].map(id => fb.getDoc(fb.doc(fb.db, 'visits', id)))); const n = s => s.exists() ? +s.data().n || 0 : 0; visits = { day: n(d), month: n(m), all: n(a) }; }
  catch (e) { visitsErr = true; }
  visitsBusy = false; if (view === 'admin') render();
}
function visitsHTML() {
  let h = '<section><h3>زوار الموقع</h3>';
  if (visitsErr) return h + '<div class="note">ما قدرنا نقرأ عداد الزوار. تأكدوا إن قواعد Firestore الجديدة منشورة.</div></section>';
  if (!visits) return h + '<p class="meta">جاري التحميل…</p></section>';
  h += '<div class="adstats">' + [[visits.day, 'اليوم'], [visits.month, 'هذا الشهر'], [visits.all, 'من البداية']].map(([v, l]) => '<div><b>' + esc(v) + '</b><span>' + l + '</span></div>').join('') + '</div>';
  return h + '<p class="meta">كل جهاز ينحسب مرة وحدة في اليوم (بتوقيت مسقط).</p></section>';
}
/* ---------- admin page ---------- */
async function loadUsers() {
  if (!fb || !admin || usersBusy) return;
  usersBusy = true; usersErr = false;
  try { const q = await fb.getDocs(fb.collection(fb.db, 'users')); users = q.docs.map(x => { const d = x.data(); return { id: x.id, username: d.username || '', major: d.major || '', level: d.level || '', created: (() => { const c = d.created && d.created.toMillis ? d.created.toMillis() : +d.created || 0; return c > Date.now() + 864e5 ? -1 : c; })(), exams: Array.isArray(d.exams) ? d.exams.length : 0, plan: !!d.plan }; }); }
  catch (e) { usersErr = true; }
  usersBusy = false; if (view === 'admin') render();
}
// إشعار المشرفين: الاستفسارات الجديدة في نافذة المشتركين من آخر مرة شافوها
const VC_SEEN = 'utas-vc-seen';
const vcSeen = () => { try { return +localStorage.getItem(VC_SEEN) || 0; } catch (e) { return 0; } };
const vcNew = () => admin && me ? vcoms.filter(c => c.by !== me.uid && +c.at > vcSeen()).sort((a, b) => b.at - a.at) : [];
function vcAdminHTML() {
  const l = vcNew();
  let h = '<section class="vcnote' + (l.length ? ' on' : '') + '"><h3>🔔 استفسارات ونقاشات المشتركين' + (l.length ? ' <span class="tag">' + l.length + ' جديد</span>' : '') + '</h3>';
  if (!l.length) return h + '<p class="meta">ما في استفسارات جديدة.</p></section>';
  const vt = id => { const v = (vids || []).find(x => x.id === id); return v ? v.title : 'فيديو'; };
  h += '<ul>' + l.slice(0, 30).map(c => '<li><b>' + esc(c.byName || 'طالب') + '</b> <span class="meta">' + (+c.at < VC_ONE && vt(c.vid) ? 'في «' + esc(vt(c.vid)) + '» · ' : '') + esc(ago(c.at)) + (c.parent ? ' · ردّ' : '') + '</span><p>' + esc(c.body) + '</p><button class="lnk" data-vcgo="' + esc(c.vid) + '">افتح النقاش</button></li>').join('') + '</ul>';
  return h + '<button class="ghost" data-vcseen>تم، شفتها</button></section>';
}
function verifyBox() {
  if (!adminPending) return '';
  return '<div class="vlock"><p>حسابكم من المسؤولين، بس إيميلكم <b dir="ltr">' + esc(me.email || '') + '</b> للحين ما تأكد، فصلاحيات المشرفين ما تشتغل. أرسلوا رابط التأكيد لإيميلكم واضغطوه، وبعدها ارجعوا هنا واضغطوا «أكّدت».</p><div class="ract"><button class="add" data-vfsend>أرسل رابط التأكيد</button> <button class="ghost" data-vfdone>أكّدت</button>' + (admMsg ? ' <span class="meta" role="status">' + esc(admMsg) + '</span>' : '') + '</div><p class="meta">أو ادخلوا بزر Google بنفس الإيميل، وGoogle يأكده تلقائيًا.</p></div>';
}
function adminsHTML() {
  const own = isOwner();
  let h = '<section class="adm"><h3>المسؤولين</h3><p class="meta">المسؤول يدخل الموقع بنفس الإيميل ويصير يشوف لوحة المشرفين وكل الفيديوهات. لازم إيميله يكون مؤكد (الدخول بـ Google يأكده تلقائيًا).' + (own ? '' : ' المالكة بس تقدر تضيف وتشيل.') + '</p>';
  h += '<ul class="vmails"><li><div><span dir="ltr">' + esc(OWNER) + '</span> <small class="meta">(المالكة، ما تنشال)</small></div></li>';
  if (adminListErr) h += '</ul><div class="note">ما قدرنا نقرأ قائمة المسؤولين. تأكدوا إن قواعد Firestore الجديدة منشورة.</div>';
  else if (adminList === null) h += '</ul><p class="meta">جاري التحميل…</p>';
  else h += adminList.filter(x => x.email !== OWNER).map(x => '<li><div><span dir="ltr">' + esc(x.email) + '</span></div>' + (own ? ' <button class="lnk" data-adel="' + esc(x.email) + '">شيل</button>' : '') + '</li>').join('') + '</ul>';
  if (own) h += '<div class="vcform"><input data-amail type="email" dir="ltr" placeholder="name@gmail.com" aria-label="إيميل المسؤول الجديد"><button class="add" data-aadd>أضف مسؤول</button></div>';
  if (admMsg && !adminPending) h += '<p class="meta" role="status">' + esc(admMsg) + '</p>';
  return h + '<p class="meta">المشرفين اللي انضافوا قبل من Firebase يظلون مشرفين.</p></section>';
}
async function admAdd() {
  if (!isOwner()) return;
  const f = $('[data-amail]'), m = String(f ? f.value : '').trim().toLowerCase();
  if (!/^[^@\s/]+@[^@\s/]+\.[^@\s/]+$/.test(m)) { admMsg = 'اكتبوا إيميل صحيح.'; render(); return; }
  if (m === OWNER || (adminList || []).some(x => x.email === m)) { admMsg = 'هذا الإيميل من المسؤولين من قبل.'; render(); return; }
  try { await fb.setDoc(fb.doc(fb.db, 'adminEmails', m), { at: Date.now(), by: me.uid }); admMsg = 'انضاف ' + m + ' للمسؤولين.'; if (f) f.value = ''; }
  catch (e) { admMsg = (e && e.code) === 'permission-denied' ? 'Firebase رفض الإضافة. تأكدوا إن قواعد Firestore الجديدة منشورة.' : 'ما انضاف. جرّبوا مرة ثانية.'; }
  render();
}
async function admDel(m) {
  if (!isOwner() || m === OWNER || !confirm('تشيلون ' + m + ' من المسؤولين؟')) return;
  try { await fb.deleteDoc(fb.doc(fb.db, 'adminEmails', m)); admMsg = 'انشال ' + m + ' من المسؤولين.'; }
  catch (e) { admMsg = 'ما انشال. تأكدوا إن قواعد Firestore الجديدة منشورة.'; }
  render();
}
async function verifySend() {
  try { await fb.sendEmailVerification(me); admMsg = 'انرسل الرابط لإيميلكم. شوفوا الوارد والسبام.'; }
  catch (e) { admMsg = (e && e.code) === 'auth/too-many-requests' ? 'انرسل رابط قبل شوي. انتظروا دقايق وجرّبوا.' : 'ما انرسل الرابط. جرّبوا مرة ثانية.'; }
  render();
}
async function verifyDone() {
  try { await me.reload(); if (me.emailVerified) { await me.getIdToken(true); admMsg = ''; reAdmin(); } else { admMsg = 'للحين ما تأكد. اضغطوا الرابط اللي في إيميلكم أول.'; render(); } }
  catch (e) { admMsg = 'ما قدرنا نتحقق. حدّثوا الصفحة.'; render(); }
}
function adminView() {
  let h = '<h2>لوحة المشرفين</h2>';
  if (!authReady || (me && !adminReady)) return h + '<p class="meta">جاري التحميل…</p>';
  if (me && adminPending) return h + verifyBox();
  if (!me || !admin) return h + empty('هذي الصفحة للمشرفين بس.');
  h += adminsHTML();
  h += vcAdminHTML();
  h += visitsHTML();
  h += '<p class="meta">فيديوهات المشتركين وإيميلاتهم تتعدّل من صفحة <a class="lnk" href="#videos">نافذة المشتركين</a>.</p>';
  h += '<div class="adm"><div class="ract"><button class="add" data-users>تحديث</button>' + (usersBusy ? ' <span class="meta">جاري التحميل…</span>' : '') + '</div>';
  if (usersErr) return h + '<div class="note">ما قدرنا نقرأ الحسابات. تأكدوا إن قواعد Firestore الجديدة منشورة.</div></div>';
  if (!users) return h + '</div>';
  const now = Date.now(), day = 864e5, t0 = new Date(); t0.setHours(0, 0, 0, 0);
  const today = users.filter(u => u.created >= t0.getTime()).length, week = users.filter(u => u.created >= now - 7 * day).length;
  const n = ratings ? ratings.length : 0, avg = n ? (ratings.reduce((a, r) => a + r.stars, 0) / n).toFixed(1) : '-';
  h += '<div class="adstats">' + [[users.length, 'كل الحسابات'], [today, 'انضموا اليوم'], [week, 'آخر 7 أيام'], [users.filter(u => u.plan).length, 'سووا خطة مذاكرة'], [avg + ' من 5', 'تقييم الموقع (' + n + ')']].map(([v, l]) => '<div><b>' + esc(v) + '</b><span>' + l + '</span></div>').join('') + '</div>';
  const maj = {}; for (const u of users) { const k = u.major.trim() || 'بدون تخصص'; maj[k] = (maj[k] || 0) + 1; }
  h += '<section><h3>حسب التخصص</h3><div class="chips">' + Object.entries(maj).sort((a, b) => b[1] - a[1]).map(([k, v]) => '<span class="chip">' + esc(k) + ' · ' + v + '</span>').join('') + '</div></section>';
  const l = [...users].sort((a, b) => b.created - a.created).slice(0, 100);
  h += '<section><h3>أحدث الحسابات</h3><div class="adtable"><table><thead><tr><th>اسم المستخدم</th><th>التخصص</th><th>المستوى</th><th>سجّل في</th></tr></thead><tbody>' +
    l.map(u => '<tr><td>' + esc(u.username || '-') + '</td><td>' + esc(u.major || '-') + '</td><td>' + esc(u.level || '-') + '</td><td>' + (u.created < 0 ? 'غير معروف' : u.created ? esc(new Date(u.created).toLocaleDateString('ar-OM-u-nu-latn', { day: 'numeric', month: 'short', year: new Date(u.created).getFullYear() === new Date().getFullYear() ? undefined : 'numeric' })) : '-') + '</td></tr>').join('') +
    '</tbody></table></div>' + (users.some(u => u.created < 0) ? '<p class="meta">«غير معروف» يعني إن ساعة جهاز الطالب كانت غلط وقت التسجيل، فانحفظ تاريخ ما صار للحين.</p>' : '') + (users.length > 100 ? '<p class="meta">يظهر أحدث 100 حساب.</p>' : '') + '<p class="meta">الحسابات اللي سجلت بـ Google وما كمّلت اسم المستخدم ما تنحسب هنا. القائمة الكاملة في Firebase، Authentication ثم Users.</p></section></div>';
  return h;
}
/* ---------- locked explanation videos ---------- */
// الفيديوهات نفسها في Google Drive. هنا بس قائمتها، وتنقرى للإيميلات اللي يضيفها المشرفين.
let vedit = null, vcoms = [], vcomOpen = new Set(), vcomReply = null, vcomUnsub = null;
let ixOpen = false;
let vids = null, vidErr = '', vidEmails = null, vidOpen = null, vidMsg = '', vidUnsub = null, vidMailUnsub = null, vidGen = 0;
const VID_RE = /^[A-Za-z0-9_-]{10,100}$/;
// روابط Drive: ملف عادي (file/d)، أو ملف Google Docs/Sheets/Slides (يتحفظ مع بادئة عشان ينفتح بالعارض الصح)
const GPRE = { document: 'gdoc_', spreadsheets: 'gsht_', presentation: 'gsld_' };
const vidId = s => { s = String(s); let m = s.match(/docs\.google\.com\/(document|spreadsheets|presentation)\/(?:u\/\d+\/)?d\/([A-Za-z0-9_-]{10,90})/); if (m) return GPRE[m[1]] + m[2];
  m = s.match(/\/file\/(?:u\/\d+\/)?d\/([A-Za-z0-9_-]{10,100})/) || s.match(/[?&]id=([A-Za-z0-9_-]{10,100})/); return m ? m[1] : ''; };
const dlUrl = id => { const m = id.match(/^(gdoc|gsht|gsld)_(.+)$/); return m ? 'https://docs.google.com/' + { gdoc: 'document', gsht: 'spreadsheets', gsld: 'presentation' }[m[1]] + '/d/' + m[2] + '/export?format=' + (m[1] === 'gsht' ? 'xlsx' : 'pdf') : 'https://drive.google.com/uc?export=download&id=' + id; };
const embedUrl = id => { const m = id.match(/^(gdoc|gsht|gsld)_(.+)$/); return m ? 'https://docs.google.com/' + { gdoc: 'document', gsht: 'spreadsheets', gsld: 'presentation' }[m[1]] + '/d/' + m[2] + '/preview' : 'https://drive.google.com/file/d/' + id + '/preview'; };
const myMail = () => (me && me.email || '').toLowerCase();
function vidStop() { if (vcomUnsub) { vcomUnsub(); vcomUnsub = null; } vcoms = []; if (vidUnsub) { vidUnsub(); vidUnsub = null; } if (vidMailUnsub) { vidMailUnsub(); vidMailUnsub = null; } vids = null; vidEmails = null; vidErr = ''; vidOpen = null; }
let myCourses = null; // null = كل المواد (المشرفين، والإيميلات القديمة اللي ما لها قائمة مواد)
function vidStart() {
  const my = ++vidGen; vidStop();
  if (!fb || !me) return;
  const onVids = s => { if (my !== vidGen) return; vids = s.docs.map(x => ({ ...x.data(), id: x.id })).sort((a, b) => (+a.order || 0) - (+b.order || 0)); vidErr = '';
      if (!vcomUnsub) vcomUnsub = fb.onSnapshot(fb.query(fb.collection(fb.db, 'vidComments'), fb.orderBy('at'), fb.limit(2000)), q => { if (my !== vidGen) return; vcoms = q.docs.map(x => ({ ...x.data(), id: x.id })); if (view === 'videos') vidRender(); else if (view === 'admin') render(); else renderHeader(); }, () => { }); if (view === 'videos') render(); };
  const onErr = () => { if (my !== vidGen) return; vids = null; vidErr = 'locked'; if (view === 'videos') render(); };
  const listen = q => { vidUnsub = fb.onSnapshot(q, onVids, onErr); };
  if (admin) { myCourses = null; listen(fb.collection(fb.db, 'videos')); }
  else fb.getDoc(fb.doc(fb.db, 'vidAccess', myMail())).then(a => {
    if (my !== vidGen) return;
    if (!a.exists()) { onErr(); return; }
    const c = a.data().courses;
    myCourses = Array.isArray(c) ? c.slice(0, 30) : null;
    if (myCourses && !myCourses.length) { vids = []; vidErr = ''; if (view === 'videos') render(); return; }
    listen(myCourses ? fb.query(fb.collection(fb.db, 'videos'), fb.where('course', 'in', myCourses)) : fb.collection(fb.db, 'videos'));
  }).catch(onErr);
  if (admin) vidMailUnsub = fb.onSnapshot(fb.collection(fb.db, 'vidAccess'), s => { if (my !== vidGen) return; vidEmails = s.docs.map(x => ({ email: x.id, at: +x.data().at || 0, courses: Array.isArray(x.data().courses) ? x.data().courses : null })).sort((a, b) => b.at - a.at); if (view === 'videos') render(); }, () => { if (my !== vidGen) return; vidEmails = []; });
}
const vidCourses = () => [...new Set((vids || []).map(v => v.course).filter(Boolean))].sort();
// كل المواد اللي تنفع للاشتراك: مواد الفيديوهات + المواد المحفوظة عند المشتركين + اللي أضافتها المشرفة من هالجهاز.
let vcExtra = []; try { vcExtra = JSON.parse(localStorage.getItem('utas-vc-extra') || '[]'); } catch (e) {}
const allCourses = () => [...new Set([...vidCourses(), ...(vidEmails || []).flatMap(x => x.courses || []), ...vcExtra].filter(Boolean))].sort();
async function delCourse(c) {
  if (!confirm('تشيلون «' + c + '» من قائمة المواد؟ وتنشال من الإيميلات المحددة لها بعد.')) return;
  vcExtra = vcExtra.filter(k => k !== c); try { localStorage.setItem('utas-vc-extra', JSON.stringify(vcExtra)); } catch (e) {}
  const hit = (vidEmails || []).filter(x => x.courses && x.courses.includes(c));
  if (hit.length) { try { const b = fb.writeBatch(fb.db); for (const x of hit) b.set(fb.doc(fb.db, 'vidAccess', x.email), { at: x.at || Date.now(), by: me.uid, courses: x.courses.filter(k => k !== c) }); await b.commit(); vidMsg = 'انشالت المادة.'; } catch (e) { vidMsg = 'ما انشالت المادة من الإيميلات. تأكدوا إنكم داخلين بحساب المشرفين.'; } } else vidMsg = 'انشالت المادة.';
  render();
}
async function mailCourse(m, c, on) {
  const x = (vidEmails || []).find(e => e.email === m); if (!x) return;
  const cur = x.courses || allCourses(), next = on ? [...new Set([...cur, c])] : cur.filter(k => k !== c);
  try { await fb.setDoc(fb.doc(fb.db, 'vidAccess', m), { at: x.at || Date.now(), by: me.uid, courses: next }); } catch (e) { vidMsg = 'ما انحفظ التغيير. تأكدوا إن قواعد Firestore الجديدة منشورة.'; render(); }
}
// يقرأ الروابط الملصوقة: سطر بدون رابط = عنوان للروابط اللي بعده، والرابط بدون عنوان ياخذ آخر عنوان.
function parseVids(txt) {
  const out = []; let title = '';
  for (const raw of String(txt).split(/\n/)) {
    const line = raw.trim(); if (!line) continue;
    const urls = line.match(/https?:\/\/\S+/g) || [];
    const rest = line.replace(/https?:\/\/\S+/g, '').trim();
    if (rest) title = (/^\d/.test(rest) ? 'شابتر ' + rest : rest).replace(/^شابتر(\d)/, 'شابتر $1');
    for (const u of urls) { const id = vidId(u); if (id && !out.some(v => v.id === id)) out.push({ id, title }); }
  }
  const cnt = {}; for (const v of out) cnt[v.title] = (cnt[v.title] || 0) + 1;
  const seen = {};
  return out.map((v, i) => ({ id: v.id, title: (v.title ? v.title + (cnt[v.title] > 1 ? ' (' + (seen[v.title] = (seen[v.title] || 0) + 1) + ')' : '') : 'فيديو ' + (i + 1)).slice(0, 150) }));
}
async function addVids() {
  const ta = $('[data-vpaste]'), co = $('[data-vcourse]');
  const kd = $('[data-vkind]'), kindNew = kd && ['file', 'pdf'].includes(kd.value) ? kd.value : '';
  const l = parseVids(ta ? ta.value : ''), course = (co ? co.value : '').trim().slice(0, 80);
  if (!l.length) { vidMsg = /drive\.google\.com\/drive\/(u\/\d+\/)?folders\//.test(ta ? ta.value : '') ? 'هذا رابط مجلد. الصقوا رابط كل ملف لحاله (افتحوا الملف في Drive، وبعدها Share ثم Copy link).' : 'ما لقينا روابط ملفات Google Drive في النص. الرابط يكون مثل drive.google.com/file/d/… أو docs.google.com/document/d/…'; render(); return; }
  const have = new Set((vids || []).map(v => v.id)), add = l.filter(v => !have.has(v.id));
  let o = Math.max(0, ...(vids || []).map(v => +v.order || 0));
  try {
    const b = fb.writeBatch(fb.db);
    for (const v of add) b.set(fb.doc(fb.db, 'videos', v.id), { title: v.title, course, driveId: v.id, order: ++o, at: Date.now(), ...(kindNew ? { kind: kindNew } : {}) });
    await b.commit();
    vidMsg = 'انضاف ' + add.length + (kindNew ? ' ملف' : ' فيديو') + (l.length > add.length ? '، و' + (l.length - add.length) + ' كانوا موجودين من قبل' : '') + '.';
    if (ta) ta.value = '';
    if (vidErr) vidStart();
  } catch (e) { vidMsg = 'ما انحفظت. ' + ((e && e.code) === 'permission-denied' ? 'Firebase رفض الحفظ: تأكدوا إنكم داخلين بحساب المشرفين وإن قواعد Firestore الجديدة منشورة.' : 'صار خطأ (' + ((e && e.code) || 'غير معروف') + '). جرّبوا مرة ثانية.'); }
  render();
}
async function vidSave(id) {
  const v = (vids || []).find(x => x.id === id); if (!v) return;
  const t = $('[data-vt="' + id + '"]'), c = $('[data-vc="' + id + '"]');
  const title = (t ? t.value : v.title).trim().slice(0, 150), course = (c ? c.value : v.course || '').trim().slice(0, 80);
  if (!title) { vidMsg = 'العنوان ما يكون فاضي.'; render(); return; }
  const lk = $('[data-vl="' + id + '"]'), kd = $('[data-vk="' + id + '"]');
  const kind = kd && ['file', 'pdf'].includes(kd.value) ? kd.value : 'video';
  let nid = id; if (lk && lk.value.trim()) { nid = vidId(lk.value.trim()); if (!nid) { vidMsg = 'الرابط ليس رابط ملف Google Drive. الصقوا رابط الملف نفسه (Share ثم Copy link).'; render(); return; } }
  if (nid !== id && (vids || []).some(x => x.id === nid)) { vidMsg = 'هذا الرابط موجود من قبل في القائمة.'; render(); return; }
  const data = { title, course, driveId: nid, order: +v.order || 0, at: +v.at || Date.now(), ...(kind !== 'video' ? { kind } : {}) };
  try {
    if (nid === id) await fb.setDoc(fb.doc(fb.db, 'videos', id), data);
    else { const b = fb.writeBatch(fb.db); b.set(fb.doc(fb.db, 'videos', nid), data); b.delete(fb.doc(fb.db, 'videos', id)); await b.commit(); }
    vidMsg = 'انحفظ التعديل.'; vedit = null; } catch (e) { vidMsg = (e && e.code) === 'permission-denied' ? 'ما انحفظ التعديل. تأكدوا إنكم داخلين بحساب المشرفين، وإن قواعد Firestore الجديدة منشورة.' : 'ما انحفظ التعديل. تأكدوا من الإنترنت وجرّبوا مرة ثانية.'; }
  render();
}
async function vidMove(id, dir) {
  const l = vids || [], i = l.findIndex(x => x.id === id), j = i + dir;
  if (i < 0 || j < 0 || j >= l.length) return;
  try { const b = fb.writeBatch(fb.db); b.update(fb.doc(fb.db, 'videos', l[i].id), { order: +l[j].order || 0 }); b.update(fb.doc(fb.db, 'videos', l[j].id), { order: +l[i].order || 0 }); await b.commit(); } catch (e) { vidMsg = 'ما قدرنا نغيّر الترتيب.'; render(); }
}
async function vidDel(id) {
  if (!confirm('متأكدين تبون تشيلون هذا الفيديو من الموقع؟ الفيديو نفسه يظل في Drive.')) return;
  try { await fb.deleteDoc(fb.doc(fb.db, 'videos', id)); } catch (e) { vidMsg = 'ما قدرنا نحذفه.'; render(); }
}
async function mailAdd() {
  const f = $('[data-vmail]'); const l = String(f ? f.value : '').toLowerCase().split(/[\s,،;]+/).map(x => x.trim()).filter(Boolean);
  const ok = l.filter(x => /^[^@\s/]+@[^@\s/]+\.[^@\s/]+$/.test(x)), bad = l.filter(x => !ok.includes(x));
  if (!ok.length) { vidMsg = bad.length ? 'الإيميل ليس صحيح: ' + bad.join('، ') : 'اكتبوا إيميل.'; render(); return; }
  try { const b = fb.writeBatch(fb.db); const cs = [...document.querySelectorAll('[data-mcnew]:checked')].map(x => x.value); if (allCourses().length && !cs.length) { vidMsg = 'اختاروا مادة وحدة على الأقل للإيميل.'; render(); return; } for (const m of ok) b.set(fb.doc(fb.db, 'vidAccess', m), { at: Date.now(), by: me.uid, ...(allCourses().length ? { courses: cs } : {}) }); await b.commit(); vidMsg = 'انضاف ' + ok.length + ' إيميل.' + (bad.length ? ' وهذي ما انضافت لأنها ليس صحيحة: ' + bad.join('، ') : ''); if (f) f.value = ''; if (vidErr) vidStart(); }
  catch (e) { vidMsg = 'ما انضاف الإيميل. تأكدوا إن قواعد Firestore الجديدة منشورة.'; }
  render();
}
async function mailDel(m) {
  if (!confirm('تشيلون ' + m + ' من قائمة الفيديوهات؟')) return;
  try { await fb.deleteDoc(fb.doc(fb.db, 'vidAccess', m)); } catch (e) { vidMsg = 'ما قدرنا نشيله.'; render(); }
}
async function vidRecheck() {
  if (!me) return;
  try { await me.reload(); await me.getIdToken(true); } catch (e) { }
  vidMsg = ''; vidStart(); render();
}
// يحفظ مكان الصفحة والكتابة اللي في المربعات لما تتحدث القائمة
function vidRender() {
  const y = scrollY, keep = {}; document.querySelectorAll('[data-vcbody]').forEach(t => { if (t.value) keep[t.dataset.vcbody] = t.value; });
  const f = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.vcbody : null;
  render(); for (const k in keep) { const t = document.querySelector('[data-vcbody="' + k + '"]'); if (t) t.value = keep[k]; }
  if (f) { const t = document.querySelector('[data-vcbody="' + f + '"]'); if (t) t.focus(); } scrollTo(0, y);
}
async function vcomSend(key) {
  const t = document.querySelector('[data-vcbody="' + key + '"]'); const body = (t ? t.value : '').trim().slice(0, 2000);
  if (!body || !fb || !me) return;
  const parent = key.split('|')[1], vid = vcVid();
  if (!vid) return;
  const d = { vid, body, by: me.uid, byName: (account?.username || me.displayName || 'طالب').slice(0, 30), at: Date.now() };
  if (parent) d.parent = parent;
  try { await fb.addDoc(fb.collection(fb.db, 'vidComments'), d); if (t) t.value = ''; vcomReply = null; vidMsg = ''; }
  catch (e) { vidMsg = 'ما انرسل. تأكدوا إن قواعد Firestore الجديدة منشورة.'; }
  vidRender();
}
async function vcomDel(id) {
  if (!confirm('تحذفون هذا التعليق؟')) return;
  try { const b = fb.writeBatch(fb.db); b.delete(fb.doc(fb.db, 'vidComments', id)); for (const r of vcoms.filter(x => x.parent === id && (admin || x.by === me.uid))) b.delete(fb.doc(fb.db, 'vidComments', r.id)); await b.commit(); } catch (e) { vidMsg = 'ما قدرنا نحذفه.'; vidRender(); }
}
// مكان واحد للاستفسارات فوق الفيديوهات، والطلاب يكتبون الشابتر في سؤالهم.
// القديمة (قبل VC_ONE) كانت تحت كل فيديو، فتظهر معها اسم الفيديو.
const VC_ONE = 1798338660125;
const vcVid = () => (vids && vids[0] ? vids[0].id : '');
function vcomBox() {
  const mine = new Set((vids || []).map(v => v.id)), l = vcoms.filter(c => admin || mine.has(c.vid));
  const top = l.filter(c => !c.parent).sort((a, b) => b.at - a.at), n = l.length, open = vcomOpen.has('all');
  const vt = id => { const v = (vids || []).find(x => x.id === id); return v ? v.title : ''; };
  const head = '<button class="vcomtg" data-vcom="all" aria-expanded="' + open + '">💬 الاستفسارات والنقاشات' + (n ? ' (' + n + ')' : '') + '</button>';
  if (!open) return head;
  const one = (c, reply) => '<div class="vcom' + (reply ? ' vrep' : '') + '"><div class="meta"><b>' + esc(c.byName || 'طالب') + '</b> · ' + esc(ago(c.at)) + (!reply && +c.at < VC_ONE && vt(c.vid) ? ' · عن «' + esc(vt(c.vid)) + '»' : '') + '</div><p>' + esc(c.body) + '</p>' +
    '<div class="vcact">' + (reply ? '' : '<button class="lnk" data-vcrep="' + esc(c.id) + '">ردّ</button>') + (me && (c.by === me.uid || admin) ? ' <button class="lnk" data-vcdel="' + esc(c.id) + '">حذف</button>' : '') + '</div></div>';
  const form = (key, ph) => '<div class="vcform"><textarea data-vcbody="' + esc(key) + '" rows="2" maxlength="2000" dir="auto" placeholder="' + ph + '"></textarea><button class="add" data-vcsend="' + esc(key) + '">إرسال</button></div>';
  return head + '<div class="vcoms">' + form('all', 'اكتبوا استفساركم، وحددوا الشابتر. مثلًا: Chapter 4: كيف نسوي external CSS؟') +
    (top.length ? top.map(c => one(c) + l.filter(r => r.parent === c.id).sort((a, b) => a.at - b.at).map(r => one(r, true)).join('') + (vcomReply === c.id ? '<div class="vrep">' + form('all|' + c.id, 'اكتبوا ردكم…') + '</div>' : '')).join('') : '<p class="meta">ما في استفسارات للحين. كونوا أول من يسأل.</p>') + '</div>';
}
/* ---------- free explanation videos (open to everyone) ---------- */
// فيديوات الشرح المجانية: يشوفها كل الزوار، والمشرفين يضيفونها. لازم الفيديو في Drive يكون «Anyone with the link».
let fVids = null, fErr = false, fComs = [], fOpen = null, fEdit = null, fMsg = '', fComOpen = false, fReply = null, fStarted = false;
function freeStart() {
  if (fStarted || !fb) return; fStarted = true;
  fb.onSnapshot(fb.collection(fb.db, 'freeVideos'), s => { fVids = s.docs.map(x => ({ ...x.data(), id: x.id })).sort((a, b) => (+a.order || 0) - (+b.order || 0)); fErr = false; if (view === 'free') render(); }, () => { fVids = []; fErr = true; if (view === 'free') render(); });
  fb.onSnapshot(fb.query(fb.collection(fb.db, 'freeComments'), fb.orderBy('at'), fb.limit(2000)), q => { fComs = q.docs.map(x => ({ ...x.data(), id: x.id })); if (view === 'free') render(); }, () => { });
}
const fFail = e => (e && e.code) === 'permission-denied' ? 'Firebase رفض الحفظ: تأكدي إنش داخلة بحساب المشرفين وإن قواعد Firestore الجديدة منشورة.' : 'صار خطأ. جرّبوا مرة ثانية.';
async function freeAdd() {
  const ta = $('[data-fpaste]'), co = $('[data-fcourse]');
  const l = parseVids(ta ? ta.value : ''), course = (co ? co.value : '').trim().slice(0, 80);
  if (!l.length) { fMsg = 'ما لقينا روابط ملفات Google Drive في النص. الرابط يكون مثل drive.google.com/file/d/…'; render(); return; }
  const have = new Set((fVids || []).map(v => v.id)), add = l.filter(v => !have.has(v.id));
  let o = Math.max(0, ...(fVids || []).map(v => +v.order || 0));
  try {
    const b = fb.writeBatch(fb.db);
    for (const v of add) b.set(fb.doc(fb.db, 'freeVideos', v.id), { title: v.title, course, driveId: v.id, order: ++o, at: Date.now() });
    await b.commit();
    fMsg = 'انضاف ' + add.length + ' فيديو' + (l.length > add.length ? '، و' + (l.length - add.length) + ' كانوا موجودين من قبل' : '') + '.';
    if (ta) ta.value = '';
  } catch (e) { fMsg = 'ما انحفظت. ' + fFail(e); }
  render();
}
async function freeSave(id) {
  const v = (fVids || []).find(x => x.id === id); if (!v) return;
  const t = $('[data-ft="' + id + '"]'), c = $('[data-fc="' + id + '"]'), lk = $('[data-fl="' + id + '"]');
  const title = (t ? t.value : v.title).trim().slice(0, 150), course = (c ? c.value : v.course || '').trim().slice(0, 80);
  if (!title) { fMsg = 'العنوان ما يكون فاضي.'; render(); return; }
  let nid = id; if (lk && lk.value.trim()) { nid = vidId(lk.value.trim()); if (!nid) { fMsg = 'الرابط ليس رابط ملف Google Drive.'; render(); return; } }
  if (nid !== id && (fVids || []).some(x => x.id === nid)) { fMsg = 'هذا الرابط موجود من قبل في القائمة.'; render(); return; }
  const data = { title, course, driveId: nid, order: +v.order || 0, at: +v.at || Date.now() };
  try {
    if (nid === id) await fb.setDoc(fb.doc(fb.db, 'freeVideos', id), data);
    else { const b = fb.writeBatch(fb.db); b.set(fb.doc(fb.db, 'freeVideos', nid), data); b.delete(fb.doc(fb.db, 'freeVideos', id)); await b.commit(); }
    fMsg = 'انحفظ التعديل.'; fEdit = null;
  } catch (e) { fMsg = 'ما انحفظ التعديل. ' + fFail(e); }
  render();
}
async function freeMove(id, dir) {
  const l = fVids || [], i = l.findIndex(x => x.id === id), j = i + dir;
  if (i < 0 || j < 0 || j >= l.length) return;
  try { const b = fb.writeBatch(fb.db); b.update(fb.doc(fb.db, 'freeVideos', l[i].id), { order: +l[j].order || 0 }); b.update(fb.doc(fb.db, 'freeVideos', l[j].id), { order: +l[i].order || 0 }); await b.commit(); } catch (e) { fMsg = 'ما قدرنا نغيّر الترتيب.'; render(); }
}
async function freeDel(id) {
  if (!confirm('تشيلين هذا الفيديو من الموقع؟ الفيديو نفسه يظل في Drive.')) return;
  try { await fb.deleteDoc(fb.doc(fb.db, 'freeVideos', id)); } catch (e) { fMsg = 'ما قدرنا نحذفه.'; render(); }
}
async function freeSend(key) {
  const t = document.querySelector('[data-fcbody="' + key + '"]'); const body = (t ? t.value : '').trim().slice(0, 2000);
  if (!body || !fb || !me) return;
  const parent = key.split('|')[1];
  const d = { body, by: me.uid, byName: (account?.username || me.displayName || 'طالب').slice(0, 30), at: Date.now() };
  if (parent) d.parent = parent;
  try { await fb.addDoc(fb.collection(fb.db, 'freeComments'), d); if (t) t.value = ''; fReply = null; fMsg = ''; }
  catch (e) { fMsg = 'ما انرسل. تأكدوا إنكم مسجلين دخول.'; }
  render();
}
async function freeComDel(id) {
  if (!confirm('تحذفون هذا التعليق؟')) return;
  try { const b = fb.writeBatch(fb.db); b.delete(fb.doc(fb.db, 'freeComments', id)); for (const r of fComs.filter(x => x.parent === id && (admin || x.by === me.uid))) b.delete(fb.doc(fb.db, 'freeComments', r.id)); await b.commit(); } catch (e) { fMsg = 'ما قدرنا نحذفه.'; render(); }
}
// مشاركة رابط الفيديو في الموقع نفسه (ليس رابط Drive)
async function shareVid(path, title) {
  const url = location.origin + location.pathname + '#' + path, isFree = path.startsWith('free/');
  const text = (title ? title + ' · ' : '') + 'ملتقى طلاب UTAS' + (isFree ? '' : ' (للمشتركين)');
  try { if (navigator.share) { await navigator.share({ title: text, url }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
  let ok = false; try { await navigator.clipboard.writeText(url); ok = true; } catch (e) { }
  const m = ok ? 'انسخ رابط الفيديو، الصقوه وين ما تبون.' : 'انسخوا هذا الرابط: ' + url;
  if (isFree) fMsg = m; else vidMsg = m; render();
}
function freeComBox() {
  const top = fComs.filter(c => !c.parent).sort((a, b) => b.at - a.at), n = fComs.length;
  let h = '<button class="vcomtg" data-fcom aria-expanded="' + fComOpen + '">💬 الاستفسارات والنقاشات' + (n ? ' (' + n + ')' : '') + '</button>';
  if (!fComOpen) return h;
  const one = (c, reply) => '<div class="vcom' + (reply ? ' vrep' : '') + '"><div class="meta"><b>' + esc(c.byName || 'طالب') + '</b> · ' + esc(ago(c.at)) + '</div><p>' + esc(c.body) + '</p>' +
    '<div class="vcact">' + (reply || !me ? '' : '<button class="lnk" data-fcrep="' + esc(c.id) + '">ردّ</button>') + (me && (c.by === me.uid || admin) ? ' <button class="lnk" data-fcdel="' + esc(c.id) + '">حذف</button>' : '') + '</div></div>';
  const form = (key, ph) => '<div class="vcform"><textarea data-fcbody="' + esc(key) + '" rows="2" maxlength="2000" dir="auto" placeholder="' + ph + '"></textarea><button class="add" data-fcsend="' + esc(key) + '">إرسال</button></div>';
  h += '<div class="vcoms">' + (me ? form('q', 'اكتبوا استفساركم، وحددوا المادة والشابتر. مثلًا: Chapter 4: كيف نسوي external CSS؟') : '<p class="meta">سجّلوا دخول عشان تكتبون استفسار. <button class="lnk" data-signin>تسجيل الدخول</button></p>');
  return h + (top.length ? top.map(c => one(c) + fComs.filter(r => r.parent === c.id).sort((a, b) => a.at - b.at).map(r => one(r, true)).join('') + (fReply === c.id ? '<div class="vrep">' + form('r|' + c.id, 'اكتبوا ردكم…') + '</div>' : '')).join('') : '<p class="meta">ما في استفسارات للحين. كونوا أول من يسأل.</p>') + '</div>';
}
// فيديوهات مرفوعة في المستودع نفسه (v/…)، تتشغل بمشغل الموقع بدون Drive.
const REPO_FREE = [
  ...[3, 4, 5, 6, 7, 8, 9, 10].map((n, i) => ({ f: pad(i + 1) + '-lecture-' + n, t: 'المحاضرة ' + n })),
  { f: '09-lab-6', t: 'لاب 6' }, { f: '10-lab-9', t: 'لاب 9' }, { f: '11-lab-10', t: 'لاب 10' },
  { f: '12-lab-11-security-policies', t: 'لاب 11: سياسات الأمن' }, { f: '13-lab-11-backup', t: 'لاب 11: الباك أب' }
].map((x, i) => ({ id: 'infosec-' + x.f, title: x.t, course: 'Introduction to Information Security', src: 'v/infosec/' + x.f + '.mp4', repo: true, order: i })).concat([
  { id: 'os-chapters-4-9', title: 'شرح Chapter 4 لين Chapter 9', course: 'Principles of Operating Systems', src: 'v/os/os-chapters-4-9.mp4', repo: true, order: 100 }
]);
// أسئلة أمن المعلومات تحت كل فيديو (v/infosec/quiz.js، نفس أسئلة موقع المذاكرة)
let qzData = null, qzLoading = false, qzOpen = null, qzAns = {}, ixSec = null;
const ixHash = id => { const m = id.match(/lecture-(\d+)$/); return m ? 'l' + m[1] : 'labs'; };
try { qzAns = JSON.parse(localStorage.getItem('swm-secq-v1') || '{}') || {}; } catch (e) { qzAns = {}; }
const LAB_Q = { '09-lab-6': ['Lab 6', [0, 1, 2, 3, 4, 5]], '10-lab-9': ['Lab 9', [6, 7]], '11-lab-10': ['Lab 10', [8]], '12-lab-11-security-policies': ['Lab 11 · Part 1', [9]], '13-lab-11-backup': ['Lab 11 · Part 2', [10]] };
function qzLoad() {
  if (qzData || qzLoading) return; qzLoading = true;
  const s = document.createElement('script'); s.src = 'v/infosec/quiz.js?v=20261231b';
  s.onload = () => { const L = window.SECQ || [], EN = window.SECQ_EN || {};
    // الأسئلة والخيارات بالإنجليزي، والشرح والأجوبة تظل بالعربي
    for (const x of L) { const e = EN[x.id]; if (!e) continue;
      x.ch.forEach((c, i) => { const t = e.q[i]; if (t && t[1].length === c.o.length) { c.q = t[0]; c.o = t[1].slice(); } });
      x.rc.forEach((r, i) => { if (e.r[i]) r[0] = e.r[i]; }); }
    // نفس خلط الخيارات اللي في موقع المذاكرة، عشان الجواب الصح ما يكون دايم في نفس المكان
    for (const x of L) x.ch.forEach((c, i) => { let h = 0; for (const ch of x.id + i + c.h) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
      const idx = c.o.map((_, k) => k); for (let k = idx.length - 1; k > 0; k--) { h = (h * 1103515245 + 12345) >>> 0; const j = h % (k + 1); [idx[k], idx[j]] = [idx[j], idx[k]]; }
      c.o = idx.map(k => c.o[k]); c.a = idx.indexOf(c.a); });
    qzData = L; if (view === 'free') render(); };
  s.onerror = () => { qzLoading = false; };
  document.head.appendChild(s);
}
// أسئلة داخل الفيديو: وقت نهاية قسم كل سؤال (بالثواني، لحظة مسح اللوح بعد آخر لوح للقسم)
const VQ_T = {
  'lecture-3': [126, 169, 242, 284, 363, 425, 503, 542, 651, 788, 836],
  'lecture-4': [66, 100, 198, 264, 328, 360, 413, 495, 581],
  'lecture-5': [57, 141, 189, 226, 335, 400, 440, 463, 516, 539, 576],
  'lecture-6': [66, 103, 137, 184, 228, 276, 315, 359, 399, 437],
  'lecture-7': [59, 120, 163, 205, 266, 327, 422, 524, 595, 634],
  'lecture-8': [88, 126, 203, 235, 369, 411, 470, 579, 697, 754, 858, 887],
  'lecture-9': [57, 79, 228, 296, 324, 365, 432, 474, 518],
  'lecture-10': [68, 139, 172, 236, 324, 422, 472, 509],
  'lab-6': [43, 179, 281, 370, 514], 'lab-9': [149, 274], 'lab-10': [93, 197],
  'lab-11-security-policies': [129], 'lab-11-backup': [140]
};
const vqKey = id => id.replace(/^infosec-\d+-/, '');
let vqOff = new Set(), vqAsked = new Set();
function vqShow(box, v, ci, vid, done) {
  const z = qzFor(v), c = z && z.ch[ci]; if (!c) { vid.play(); return; }
  const k = v.id + '|' + ci;
  const draw = a => {
    const ans = typeof a === 'number';
    box.innerHTML = '<div class="vqin"><div class="meta">سؤال ' + (ci + 1) + ' من ' + z.ch.length + ' · ' + esc(c.h) + '</div><p dir="ltr" class="qzen">' + c.q + '</p><div class="qzo">' +
      c.o.map((o, j) => '<button dir="ltr" class="qzb' + (ans && j === c.a ? ' ok' : ans && j === a ? ' bad' : '') + '" data-vqa="' + j + '"' + (ans ? ' disabled' : '') + '>' + o + '</button>').join('') + '</div>' +
      (ans ? '<p class="qzw ' + (a === c.a ? 'ok' : 'bad') + '">' + (a === c.a ? '✓ صح. ' : '✗ غلط. ') + c.w + '</p>' : '') +
      '<div class="vqact"><button class="add" data-vqgo>' + (ans ? '▶ كمّل الفيديو' : 'تخطي السؤال') + '</button> <button class="lnk" data-vqoff>وقّف الأسئلة في هذا الفيديو</button></div></div>';
    box.hidden = false;
  };
  draw(null);
  box.onclick = e => {
    const b = e.target.closest('button'); if (!b) return; e.stopPropagation();
    if ('vqa' in b.dataset) { const a = +b.dataset.vqa; if (typeof qzAns[k] !== 'number') { qzAns[k] = a; try { localStorage.setItem('swm-secq-v1', JSON.stringify(qzAns)); } catch (x) { } } draw(a); return; }
    if ('vqoff' in b.dataset) vqOff.add(v.id);
    if ('vqgo' in b.dataset || 'vqoff' in b.dataset) { box.hidden = true; box.innerHTML = ''; vid.play(); }
  };
}
function vqAttach() {
  for (const vid of document.querySelectorAll('video[data-vq]')) {
    if (vid.dataset.vqOn) continue; vid.dataset.vqOn = '1';
    const v = REPO_FREE.find(x => x.id === vid.dataset.vq), T = VQ_T[vqKey(vid.dataset.vq)], box = vid.parentNode.querySelector('.vq');
    if (!v || !T || !box) continue;
    qzLoad();
    // ملء الشاشة للإطار كامل (الفيديو + الأسئلة)، عشان الأسئلة تطلع وهو مكبّر
    const fr = vid.parentNode, fsb = fr.querySelector('.vfs');
    const isFs = () => document.fullscreenElement === fr || document.webkitFullscreenElement === fr || fr.classList.contains('vfake');
    const setFs = on => {
      if (on) {
        const rq = fr.requestFullscreen || fr.webkitRequestFullscreen;
        if (rq) { try { const p = rq.call(fr); if (p && p.catch) p.catch(() => fr.classList.add('vfake')); } catch (e) { fr.classList.add('vfake'); } }
        else fr.classList.add('vfake');
        try { screen.orientation.lock('landscape').catch(() => { }); } catch (e) { }
      } else {
        if (fr.classList.contains('vfake')) fr.classList.remove('vfake');
        else { const ex = document.exitFullscreen || document.webkitExitFullscreen; if (ex && (document.fullscreenElement || document.webkitFullscreenElement)) try { ex.call(document); } catch (e) { } }
      }
    };
    if (fsb) fsb.onclick = e => { e.stopPropagation(); setFs(!isFs()); };
    vid.addEventListener('dblclick', e => { e.preventDefault(); setFs(!isFs()); });
    // قبل ما يبدأ الفيديو: الطالب يختار يبي الأسئلة تطلع ولا لا
    if (!vqAsked.has(v.id)) {
      vid.pause();
      box.innerHTML = '<div class="vqin vqask"><p><b>تبون الأسئلة تطلع داخل الفيديو؟</b></p><p class="meta">الفيديو يوقف في آخر كل قسم ويطلع لكم سؤال منه.</p><div class="vqact"><button class="add" data-vqy>▶ مع الأسئلة</button> <button class="ghost" data-vqn>▶ بدون أسئلة</button></div></div>';
      box.hidden = false;
      box.onclick = e => { const b = e.target.closest('button'); if (!b) return; e.stopPropagation();
        vqAsked.add(v.id); if ('vqn' in b.dataset) vqOff.add(v.id); else vqOff.delete(v.id);
        box.hidden = true; box.innerHTML = ''; vid.play(); };
    }
    const done = new Set(); let last = 0;
    vid.addEventListener('timeupdate', () => {
      const t = vid.currentTime, prev = last; last = t;
      if (vid.paused || vqOff.has(v.id) || !qzData || t - prev > 2 || t < prev) return;
      const ci = T.findIndex((x, i) => !done.has(i) && prev < x - 0.6 && t >= x - 0.6);
      if (ci < 0) return;
      done.add(ci); vid.pause();
      try { if (document.fullscreenElement === vid) document.exitFullscreen(); else if (vid.webkitDisplayingFullscreen) vid.webkitExitFullscreen(); } catch (e) { }
      vqShow(box, v, ci, vid, done);
    });
  }
}
function qzFor(v) {
  if (!qzData || !v.id.startsWith('infosec-')) return null;
  const f = v.id.slice(8), m = f.match(/lecture-(\d+)$/);
  if (m) { const L = qzData.find(x => !x.lab && x.no === +m[1]); return L ? { ch: L.ch, rc: L.rc } : null; }
  const lb = LAB_Q[f], L = qzData.find(x => x.lab); if (!lb || !L) return null;
  return { ch: L.ch.filter(c => String(c.s || '').startsWith(lb[0])), rc: lb[1].map(i => L.rc[i]).filter(Boolean) };
}
function qzHTML(v) {
  const z = qzFor(v); if (!z) return '<p class="meta">جاري تحميل الأسئلة…</p>';
  let h = '<div class="qz">' + (z.ch.length ? '<h4>📝 أسئلة (' + z.ch.length + ')</h4>' : '');
  h += z.ch.map((c, i) => { const k = v.id + '|' + i, a = qzAns[k], done = typeof a === 'number';
    return '<div class="qzq"><div class="meta">' + esc(c.h) + (c.s ? ' · ' + esc(c.s) : '') + '</div><p dir="ltr" class="qzen">' + c.q + '</p><div class="qzo">' +
      c.o.map((o, j) => '<button dir="ltr" class="qzb' + (done && j === c.a ? ' ok' : done && j === a ? ' bad' : '') + '" data-qa="' + esc(k + '|' + j) + '"' + (done ? ' disabled' : '') + '>' + o + '</button>').join('') + '</div>' +
      (done ? '<p class="qzw ' + (a === c.a ? 'ok' : 'bad') + '">' + (a === c.a ? '✓ صح. ' : '✗ غلط. ') + c.w + '</p>' : '') + '</div>'; }).join('');
  if (z.rc.length) h += '<h4>🧠 بطاقات التسميع (' + z.rc.length + ')</h4><p class="meta">جاوبوا في بالكم، وبعدين اضغطوا على السؤال عشان تشوفون الجواب.</p>' + z.rc.map(r => '<details class="qzr"><summary dir="ltr">' + r[0] + '</summary><div>' + r[1] + '</div></details>').join('');
  const n = z.ch.filter((c, i) => typeof qzAns[v.id + '|' + i] === 'number').length, ok = z.ch.filter((c, i) => qzAns[v.id + '|' + i] === c.a).length;
  if (n) h += '<p class="meta">جاوبتوا ' + n + ' من ' + z.ch.length + '، والصح ' + ok + '. <button class="lnk" data-qreset="' + esc(v.id) + '">أعيد الأسئلة</button></p>';
  return h + '</div>';
}
function freeView() {
  let h = '<h2>فيديوات الشرح 🎬</h2><p class="meta">فيديوهات شرح مجانية للكل، بدون اشتراك.</p>' + (fMsg ? '<div class="note">' + esc(fMsg) + '</div>' : '');
  if (!configured) return h + empty('الفيديوهات تحتاج ربط الموقع بـ Firebase.');
  if (fVids === null) return h + '<p class="meta">جاري التحميل…</p>';
  if (fErr && admin) h += '<div class="note">ما قدرنا نحمّل الفيديوهات. تأكدي إن قواعد Firestore الجديدة منشورة.</div>';
  h += '<section class="vcall">' + freeComBox() + '</section>';
  const all = [...REPO_FREE, ...fVids];
  if (!all.length) h += empty(admin ? 'ما في فيديوهات للحين. الصقي الروابط تحت.' : 'ما في فيديوهات للحين.');
  const groups = {}; for (const v of all) (groups[v.course || ''] = groups[v.course || ''] || []).push(v);
  h += Object.entries(groups).map(([c, l]) => (c ? '<h3>' + esc(c) + '</h3>' : Object.keys(groups).length > 1 ? '<h3>فيديوهات ثانية</h3>' : '') + '<div class="vlist">' + l.map(v => {
    const id = VID_RE.test(v.driveId || '') ? v.driveId : '', i = fVids.indexOf(v);
    if (admin && fEdit === v.id && !v.repo) return '<div class="vitem vediting"><label>العنوان<input data-ft="' + esc(v.id) + '" value="' + esc(v.title) + '" maxlength="150"></label><label>المادة<input data-fc="' + esc(v.id) + '" value="' + esc(v.course || '') + '" maxlength="80"></label><label>الرابط<input data-fl="' + esc(v.id) + '" dir="ltr" value="' + esc('https://drive.google.com/file/d/' + v.id + '/view') + '"></label><div class="ract"><button class="add" data-fsave="' + esc(v.id) + '">حفظ</button> <button class="ghost" data-fedit="">إلغاء</button> <button class="ghost" data-fup="' + esc(v.id) + '"' + (i ? '' : ' disabled') + ' aria-label="فوق">↑</button> <button class="ghost" data-fdown="' + esc(v.id) + '"' + (i < fVids.length - 1 ? '' : ' disabled') + ' aria-label="تحت">↓</button> <button class="lnk" data-fdel="' + esc(v.id) + '">حذف</button></div></div>';
    return '<div class="vitem"><div class="vhead"><b>' + esc(v.title) + '</b><span>' + (admin && !v.repo ? '<button class="ghost" data-fedit="' + esc(v.id) + '">✏️ تعديل</button> ' : '') + '<button class="add" data-fplay="' + esc(v.id) + '">' + (fOpen === v.id ? 'سكّر' : '▶ شغّل') + '</button>' + ' <button class="ghost" data-share="free/' + esc(v.id) + '" data-stitle="' + esc(v.title) + '">🔗 مشاركة</button>' + (v.id.startsWith('infosec-') ? ' <button class="ghost" data-qopen="' + esc(v.id) + '">' + (qzOpen === v.id ? 'سكّر الأسئلة' : '📝 الأسئلة') + '</button> <button class="ghost" data-ixsec="' + esc(v.id) + '">' + (ixSec === v.id ? 'سكّر الموقع التفاعلي' : '🧩 الموقع التفاعلي') + '</button>' : '') + '</span></div>' + (qzOpen === v.id ? qzHTML(v) : '') +
      (ixSec === v.id ? '<div class="vframe vdoc"><iframe src="study/infosec.html#' + ixHash(v.id) + '" title="الموقع التفاعلي: ' + esc(v.title) + '"></iframe></div>' : '') +
      (fOpen === v.id && v.repo ? '<div class="vframe"><video' + (VQ_T[vqKey(v.id)] && v.id.startsWith('infosec-') ? ' data-vq="' + esc(v.id) + '"' : '') + ' src="' + esc(v.src) + '" controls' + (VQ_T[vqKey(v.id)] && v.id.startsWith('infosec-') && !vqAsked.has(v.id) ? '' : ' autoplay') + ' playsinline preload="metadata" controlslist="nodownload' + (VQ_T[vqKey(v.id)] && v.id.startsWith('infosec-') ? ' nofullscreen' : '') + '" disablepictureinpicture oncontextmenu="return false"></video>' + (VQ_T[vqKey(v.id)] && v.id.startsWith('infosec-') ? '<div class="vq" hidden></div><button class="vfs" type="button" aria-label="ملء الشاشة">⛶</button>' : '') + '</div>' : '') +
      (fOpen === v.id && id ? '<div class="vframe"><iframe src="' + embedUrl(id) + '" allow="autoplay; fullscreen" allowfullscreen title="' + esc(v.title) + '"></iframe><div class="vnopop" aria-hidden="true"></div></div>' : '') + '</div>';
  }).join('') + '</div>').join('');
  if (admin) h += '<section class="vadm"><h3>إضافة فيديوهات (للمشرفين بس)</h3><p class="meta">الصقي روابط Google Drive، وكل سطر بدون رابط يصير عنوان للروابط اللي بعده. لازم كل فيديو في Drive يكون مشارك «Anyone with the link»، عشان يشتغل للكل.</p>' +
    '<textarea data-fpaste rows="6" dir="auto" placeholder="شابتر 2&#10;https://drive.google.com/file/d/…/view"></textarea>' +
    '<label>المادة (اختياري)<input data-fcourse maxlength="80" placeholder="اسم المادة" value="Web Development I"></label><div class="ract"><button class="add" data-fadd>أضف</button></div></section>';
  return h;
}
function vidsView() {
  let h = '<h2>نافذة المشتركين 🔒</h2><p class="meta">فيديوهات الشرح وملفات الأكتيفيتيز للمشتركين.</p>';
  const msg = vidMsg ? '<div class="note">' + esc(vidMsg) + '</div>' : '';
  if (!configured) return h + empty('الفيديوهات تحتاج ربط الموقع بـ Firebase.');
  if (!authReady) return h + '<p class="meta">جاري التحقق من الحساب…</p>';
  if (!me) return h + '<p class="meta">هذا القسم للمشتركين بس، ويفتح للإيميلات اللي ضافها المشرفين.</p><div class="vlock"><p>سجّلوا دخول بنفس الإيميل اللي انضاف لكم.</p><button class="add" data-signin>تسجيل الدخول</button></div>';
  let body = verifyBox();
  if (vids === null && !vidErr) body += '<p class="meta">جاري التحميل…</p>';
  else if (vidErr && admin) body += '<div class="vlock"><p>ما قدرنا نحمّل الفيديوهات. إذا نشرتوا قواعد Firestore الجديدة للتو، حدّثوا الصفحة.</p><button class="ghost" data-vcheck>تحديث</button></div>';
  else if (vidErr) body += '<div class="vlock"><p>الفيديوهات مقفلة لحسابكم. إذا تبون تشوفونها، اطلبوا من المشرفين يضيفون إيميلكم:</p><p><b dir="ltr">' + esc(me.email || '') + '</b></p><button class="ghost" data-vcheck>تحديث</button></div>';
  else if (!vids.length) body += empty(admin ? 'ما في فيديوهات أو ملفات للحين. الصقوا الروابط تحت.' : 'ما في فيديوهات أو ملفات للحين.');
  else {
    const isFile = v => v.kind === 'file' || v.kind === 'pdf', isPdf = v => v.kind === 'pdf';
    const listOf = items => { const groups = {}; for (const v of items) (groups[v.course || ''] = groups[v.course || ''] || []).push(v); return Object.entries(groups).map(([c, l]) => (c ? '<h3>' + esc(c) + '</h3>' : Object.keys(groups).length > 1 ? '<h3>فيديوهات ثانية</h3>' : '') + '<div class="vlist">' + l.map(v => {
      const id = VID_RE.test(v.driveId || '') ? v.driveId : '';
      if (admin && vedit === v.id) { const i = vids.indexOf(v); return '<div class="vitem vediting"><label>العنوان<input data-vt="' + esc(v.id) + '" value="' + esc(v.title) + '" maxlength="150"></label><label>المادة<input data-vc="' + esc(v.id) + '" value="' + esc(v.course || '') + '" list="vcourses" maxlength="80"></label><label>الرابط<input data-vl="' + esc(v.id) + '" dir="ltr" value="' + esc(v.id.startsWith('g') && /^(gdoc|gsht|gsld)_/.test(v.id) ? embedUrl(v.id).replace('/preview', '/edit') : 'https://drive.google.com/file/d/' + v.id + '/view') + '"></label><label>النوع<select data-vk="' + esc(v.id) + '"><option value="video"' + (isFile(v) ? '' : ' selected') + '>🎬 فيديو</option><option value="file"' + (v.kind === 'file' ? ' selected' : '') + '>📄 ملف أكتيفيتيز</option><option value="pdf"' + (isPdf(v) ? ' selected' : '') + '>📑 PDF (عرض بس)</option></select></label><div class="ract"><button class="add" data-vsave="' + esc(v.id) + '">حفظ</button> <button class="ghost" data-vedit="">إلغاء</button> <button class="ghost" data-vup="' + esc(v.id) + '"' + (i ? '' : ' disabled') + ' aria-label="فوق">↑</button> <button class="ghost" data-vdown="' + esc(v.id) + '"' + (i < vids.length - 1 ? '' : ' disabled') + ' aria-label="تحت">↓</button> <button class="lnk" data-vdel="' + esc(v.id) + '">حذف</button></div></div>'; }
      return '<div class="vitem"><div class="vhead"><b>' + esc(v.title) + '</b><span>' + (admin ? '<button class="ghost" data-vedit="' + esc(v.id) + '">✏️ تعديل</button> ' : '') + '<button class="add" data-vplay="' + esc(v.id) + '">' + (vidOpen === v.id ? 'سكّر' : isFile(v) ? '📄 افتح' : '▶ شغّل') + '</button>' + (id && v.kind === 'file' ? ' <a class="ghost vdl" target="_blank" rel="noopener" href="' + dlUrl(id) + '">⬇️ تنزيل</a>' : '') + (id && !isFile(v) ? ' <a class="lnk" target="_blank" rel="noopener" href="https://drive.google.com/file/d/' + id + '/view">افتح في Drive</a>' : '') + '</span></div>' +
        (vidOpen === v.id && id ? '<div class="vframe' + (isFile(v) ? ' vdoc' : '') + '"><iframe src="' + embedUrl(id) + '" allow="autoplay; fullscreen" allowfullscreen title="' + esc(v.title) + '"></iframe>' + (isPdf(v) ? '<div class="vnopop" aria-hidden="true"></div>' : '') + '</div>' : '') + '</div>';
    }).join('') + '</div>').join(''); };
    const vl = vids.filter(v => !isFile(v)), fl = vids.filter(v => v.kind === 'file'), pl = vids.filter(isPdf);
    // شرح تفاعلي تحت الفيديوهات (لمشتركين مادة الويب والمشرفين)
    const ix = (admin || vids.some(v => /web/i.test(v.course || ''))) ? '<h3 class="vsec">🧩 شرح تفاعلي</h3><p class="meta">صفحة تجربون فيها أمثلة السلايدات بأنفسكم، مع تتبع للكود وأسئلة تسميع.</p><div class="vlist"><div class="vitem"><div class="vhead"><b>Chapter 12: النماذج مع JavaScript</b><span><button class="add" data-ixopen>' + (ixOpen ? 'سكّر' : '🧩 افتح') + '</button> <a class="lnk" target="_blank" rel="noopener" href="interactive/forms-js.html">افتح في صفحة كاملة</a></span></div>' + (ixOpen ? '<div class="vframe vdoc"><iframe src="interactive/forms-js.html" title="النماذج مع JavaScript"></iframe></div>' : '') + '</div></div>' : '';
    // ملخصات PDF محفوظة في ملفات الموقع (لمشتركين مادة الويب والمشرفين)
    const sp = (admin || vids.some(v => /web/i.test(v.course || ''))) ? '<h3>Web Development I</h3><div class="vlist"><div class="vitem"><div class="vhead"><b>الملخص الخطير للوقت القصير</b><span><a class="add vdl" target="_blank" rel="noopener" href="files/web-codes-summary.pdf">📑 افتح</a></span></div></div></div>' : '';
    body += '<section class="vcall">' + vcomBox() + '</section>' + (vl.length ? '<h3 class="vsec">🎬 الفيديوهات</h3><p class="meta">إذا ما اشتغل الفيديو هنا، اضغطوا «افتح في Drive» وادخلوا بنفس الإيميل.</p>' + listOf(vl) : '') + ix +
      (fl.length ? '<h3 class="vsec">📄 ملفات الأكتيفيتيز</h3><p class="meta">الملف ينفتح هنا داخل الموقع.</p>' + listOf(fl) : '') +
      ((pl.length || sp) ? '<h3 class="vsec">📑 ملفات PDF</h3><p class="meta">الملفات هذي للعرض داخل الموقع بس.</p>' + sp + listOf(pl) : '');
  }
  h += msg + body;
  if (admin) {
    const cs = [...new Set(TT.map(r => r.n).filter(Boolean))].sort();
    h += '<section class="vadm"><h3>إدارة الفيديوهات (للمشرفين بس)</h3>' +
      '<p class="meta">الصقوا روابط Google Drive، وكل سطر بدون رابط يصير عنوان للروابط اللي بعده. وتعدّلون عنوان أي فيديو من زر «✏️ تعديل» جنبه.</p>' +
      '<textarea data-vpaste rows="6" dir="auto" placeholder="شابتر 2&#10;https://drive.google.com/file/d/…/view"></textarea>' +
      '<label>النوع<select data-vkind><option value="video">🎬 فيديوهات</option><option value="file">📄 ملفات أكتيفيتيز</option><option value="pdf">📑 PDF (عرض بس)</option></select></label>' +
      '<label>المادة (اختياري)<input data-vcourse list="vcourses" maxlength="80" placeholder="اسم المادة" value="Web Development I"></label><datalist id="vcourses">' + cs.map(c => '<option value="' + esc(c) + '">').join('') + '</datalist>' +
      '<div class="ract"><button class="add" data-vadd>أضف</button></div>';
    h += '<h3>الإيميلات اللي تفتح لها الفيديوهات</h3><p class="meta">لازم تكون نفس الإيميلات اللي يدخلون فيها الموقع، ونفسها اللي تشاركون معها الفيديوهات في Drive. تقدرون تكتبون أكثر من إيميل بينهم فاصلة.</p>' +
      '<div class="vmailadd"><input data-vmail dir="ltr" placeholder="name@gmail.com"><button class="add" data-vmailadd>أضف</button></div>' +
      (allCourses().length ? '<div class="vmc"><span class="meta">مشترك في:</span> ' + allCourses().map((c, k) => '<label><input type="checkbox" data-mcnew value="' + esc(c) + '"' + (allCourses().length === 1 ? ' checked' : '') + '> ' + esc(c) + '</label>').join(' ') + '</div>' : '') +
      '<p class="meta">تقدرون تضيفون مادة للقائمة عشان تحددونها للمشتركين، وتختفي إذا ما حد مشترك فيها وما فيها فيديوهات.</p><div class="vmailadd"><input data-vnewc list="vcourses" maxlength="80" placeholder="اسم المادة، مثلًا Web Development II"><button class="ghost" data-vaddc>أضف مادة</button></div>' +
      (allCourses().some(c => !vidCourses().includes(c)) ? '<div class="vmc"><span class="meta">مواد مضافة بدون فيديوهات (اضغطوا ✕ عشان تشيلونها):</span> ' + allCourses().filter(c => !vidCourses().includes(c)).map(c => '<span class="tag">' + esc(c) + ' <button class="lnk del" data-vdelc="' + esc(c) + '" aria-label="شيل ' + esc(c) + '">✕</button></span>').join(' ') + '</div>' : '') +
      (vidEmails === null ? '<p class="meta">جاري التحميل…</p>' : vidEmails.length ? '<ul class="vmails">' + vidEmails.map(x => '<li><div><span dir="ltr">' + esc(x.email) + '</span>' + (allCourses().length ? '<div class="vmc">' + allCourses().map(c => '<label><input type="checkbox" data-mc="' + esc(x.email) + '" value="' + esc(c) + '"' + (!x.courses || x.courses.includes(c) ? ' checked' : '') + '> ' + esc(c) + '</label>').join(' ') + (x.courses ? (x.courses.length ? '' : ' <small class="meta">(ما يشوف أي مادة)</small>') : ' <small class="meta">(يشوف كل المواد للحين، شيلوا الصح من اللي ليس مشترك فيها)</small>') + '</div>' : '') + '</div> <button class="lnk" data-vmaildel="' + esc(x.email) + '">شيل</button></li>').join('') + '</ul>' : '<p class="meta">ما في إيميلات للحين.</p>') + '</section>';
  }
  return h;
}
/* ---------- rate the site ---------- */
const starsTxt = n => '★★★★★'.slice(0, n) + '☆☆☆☆☆'.slice(0, 5 - n);
function rateView() {
  let h = '<h2>قيّموا الموقع</h2><p class="meta">رأيكم يساعدنا نطوّر الموقع. لكل حساب تقييم واحد، وتقدرون تعدّلونه أي وقت.</p><div class="rate">';
  if (!configured) return h + empty('التقييم يحتاج ربط الموقع بـ Firebase.') + '</div>';
  if (rateErr) h += '<div class="note">ما قدرنا نحمّل التقييمات للحين.</div>';
  else if (!ratings) h += '<p class="meta">جاري التحميل…</p>';
  else {
    const n = ratings.length, avg = n ? ratings.reduce((a, r) => a + r.stars, 0) / n : 0;
    h += '<section class="rsum"><div class="ravg">' + (n ? avg.toFixed(1) : '-') + '<small> من 5</small></div><div class="rstar" aria-hidden="true">' + starsTxt(Math.round(avg)) + '</div><div class="meta">' + (n ? n + (n === 1 ? ' تقييم' : n === 2 ? ' تقييمين' : n <= 10 ? ' تقييمات' : ' تقييم') : 'ما في تقييمات للحين. كونوا أول من يقيّم.') + '</div>' +
      (n ? '<div class="rbars">' + [5, 4, 3, 2, 1].map(k => { const c = ratings.filter(r => r.stars === k).length; return '<div class="rbar"><span>' + k + ' ★</span><i><b style="width:' + Math.round(c / n * 100) + '%"></b></i><span>' + c + '</span></div>'; }).join('') + '</div>' : '') + '</section>';
  }
  if (!authReady) return h + '<p class="meta">جاري التحقق من الحساب…</p></div>';
  if (!me) return h + '<section class="rme"><p>سجّلوا دخول عشان تقيّمون الموقع.</p><button class="add" data-signin>تسجيل الدخول</button></section></div>';
  const mine = ratings && ratings.find(r => r.id === me.uid);
  if (!rateDraft) rateDraft = { stars: mine ? mine.stars : 0, comment: myNote ? myNote.comment || '' : '' };
  h += '<section class="rme"><h3>' + (mine ? 'تقييمكم (تقدرون تعدّلونه)' : 'تقييمكم') + '</h3><div class="rpick" role="radiogroup" aria-label="عدد النجوم">' +
    [1, 2, 3, 4, 5].map(k => '<button type="button" role="radio" aria-checked="' + (rateDraft.stars === k) + '" aria-label="' + k + ' من 5" class="' + (k <= rateDraft.stars ? 'on' : '') + '" data-star="' + k + '">★</button>').join('') +
    '</div><textarea data-rnote maxlength="500" rows="3" placeholder="ملاحظة أو اقتراح (اختياري). توصل للمشرفين بس.">' + esc(rateDraft.comment) + '</textarea><div class="ract"><button class="add" data-rsave' + (rateDraft.stars ? '' : ' disabled') + '>' + (mine ? 'حفظ التعديل' : 'إرسال التقييم') + '</button>' + (mine ? ' <button class="lnk" data-rdel>حذف تقييمي</button>' : '') + (rateMsg ? ' <span class="meta" role="status">' + esc(rateMsg) + '</span>' : '') + '</div></section>';
  if (admin) {
    const byId = new Map((ratings || []).map(r => [r.id, r.stars]));
    const l = notes.filter(x => (x.comment || '').trim());
    h += '<section class="rnotes"><h3>ملاحظات الطلاب (تظهر للمشرفين بس)</h3>' + (l.length ? l.map(x => '<div class="rnote"><span class="rstar">' + starsTxt(byId.get(x.id) || 0) + '</span> <b>' + esc(x.byName || 'طالب') + '</b> <small class="meta">' + esc(new Date(x.at).toLocaleDateString('ar-OM-u-nu-latn')) + '</small><p>' + esc(x.comment) + '</p></div>').join('') : empty('ما في ملاحظات للحين.')) + '</section>';
  }
  return h + '</div>';
}
async function saveRating() {
  if (!fb || !me || !rateDraft || !rateDraft.stars) return;
  const at = Date.now(), c = (rateDraft.comment || '').trim().slice(0, 500);
  try {
    await fb.setDoc(fb.doc(fb.db, 'ratings', me.uid), { stars: rateDraft.stars, at });
    if (c || myNote) await fb.setDoc(fb.doc(fb.db, 'ratingNotes', me.uid), { comment: c, byName: (account?.username || me.displayName || 'طالب').slice(0, 30), at });
    rateMsg = 'انحفظ تقييمكم، شكرًا 🌟';
  } catch (e) { rateMsg = 'ما انحفظ التقييم. جرّبوا مرة ثانية.'; }
  render();
}
async function delRating() {
  if (!fb || !me || !confirm('متأكدين تبون تحذفون تقييمكم؟')) return;
  try { await fb.deleteDoc(fb.doc(fb.db, 'ratings', me.uid)); await fb.deleteDoc(fb.doc(fb.db, 'ratingNotes', me.uid)); rateDraft = { stars: 0, comment: '' }; rateMsg = 'انحذف تقييمكم.'; } catch (e) { rateMsg = 'ما قدرنا نحذف التقييم.'; }
  render();
}
/* ---------- dialogs ---------- */
const dlg = $('#dlg'), frm = $('#frm');
let ctx = null;
function show(html, c) { ctx = c; frm.innerHTML = html + '<p class="err" id="ferr"></p>'; try { dlg.showModal(); } catch (e) { dlg.setAttribute('open', ''); } const f = frm.querySelector('input,textarea'); if (f) f.focus(); }
const btns = (save = 'حفظ') => '<div class="btns"><button class="add" type="submit" id="fsave">' + save + '</button><button class="ghost" type="button" data-close>إلغاء</button></div>';
const secIn = v => '<label>القسم أو التخصص<select name="sec">' + SEC_KEYS.map(k => '<option value="' + k + '"' + (v === k ? ' selected' : '') + '>' + esc(DEPT_NAME[k]) + '</option>').join('') + '</select></label>';
const MULTI = 'عِدة مواد في رابط واحد';
const GENERAL = 'سؤال عام';
const courseIn = (v, type) => '<label>المادة<input name="course" required maxlength="80" list="cl" value="' + esc(v || '') + '"><datalist id="cl">' + [type === 'question' ? GENERAL : MULTI, ...new Set(TT.map(r => r.c + ' ' + r.n))].map(c => '<option value="' + esc(c) + '"' + (AKA[ckey(c)] ? ' label="' + esc(c + ' / ' + AKA[ckey(c)]) + '"' : '') + '>').join('') + '</datalist></label>';

function authForm(tab = 'in') {
  // ما نفتح نافذة الدخول لحساب داخل، ولا قبل ما Firebase يعرف حالة الدخول
  if (!authReady) { note('لحظة، جاري التحقق من حسابكم…'); return; }
  if (me) { if (dlg.open && ctx && ctx.kind === 'auth') dlg.close(); return; }
  const oldMail = dlg.open && ctx && ctx.kind === 'auth' ? (frm.querySelector('[name=email]') || {}).value || '' : '';
  const t = (id, l) => '<button type="button" data-tab="' + id + '" aria-pressed="' + (tab === id) + '">' + l + '</button>';
  let h = '<div class="tabs">' + t('in', 'دخول') + t('up', 'حساب جديد') + t('reset', 'نسيت كلمة السر') + '</div>';
  if (tab !== 'reset') h += '<button type="button" class="gbtn" data-google><span aria-hidden="true">G</span> الدخول بحساب Google</button><p class="or">أو بالإيميل</p>';
  if (tab === 'up') h += '<label>اسم المستخدم (يظهر على اللي تنشره)<input name="username" required minlength="3" maxlength="30" autocomplete="nickname"></label>';
  h += '<label>الإيميل<input name="email" type="email" required autocomplete="email" value="' + esc(oldMail) + '"></label>';
  if (tab !== 'reset') h += '<label>كلمة السر' + (tab === 'up' ? ' (8 أحرف أو أكثر)' : '') + '<input name="password" type="password" required minlength="' + (tab === 'up' ? 8 : 1) + '" autocomplete="' + (tab === 'up' ? 'new-password' : 'current-password') + '"></label>';
  if (tab === 'up') h += '<p class="meta" style="margin:0">إيميلك وكلمة السر يحفظها Firebase بأمان، وما يظهر إيميلك لأي طالب.</p>';
  if (inApp()) h += '<p class="meta" style="margin:0">فاتحين الموقع من داخل تطبيق (مثل الإنستجرام)؟ دخول Google ما يشتغل هنا. افتحوا الرابط في Safari أو Chrome.</p>';
  show(h + btns(tab === 'in' ? 'دخول' : tab === 'up' ? 'سوّ الحساب' : 'أرسل رابط'), { kind: 'auth', tab });
}
// متصفح داخل تطبيق (إنستجرام، فيسبوك، تيك توك، سناب): Google يمنع الدخول فيه
const inApp = () => /Instagram|FBAN|FBAV|FB_IAB|musical_ly|TikTok|Snapchat|Line\//i.test(navigator.userAgent || '');
function nameForm() {
  const n = (me.displayName || '').slice(0, 30);
  show('<h3>أهلًا! اختاروا اسم مستخدم</h3><label>اسم المستخدم (يظهر على اللي تنشره)<input name="username" required minlength="3" maxlength="30" autocomplete="nickname" value="' + esc(n) + '"></label><p class="meta" style="margin:0">إيميلك ما يظهر لأي طالب.</p>' + btns('حفظ'), { kind: 'gname' });
}
async function googleIn() {
  const err = $('#ferr') || {}; err.textContent = '';
  try {
    const cred = await fb.signInWithPopup(fb.auth, new fb.GoogleAuthProvider());
    dlg.close(); render();
    if (!(await fb.getDoc(fb.doc(fb.db, 'users', cred.user.uid))).exists() && !dlg.open) nameForm();
  }
  catch (e) { if (e && e.code === 'auth/cancelled-popup-request') return; err.textContent = fail(e); }
}
// المرحلة والتخصص (أسماء التخصصات من خطط الدراسة في كلية الحوسبة وعلوم المعلومات)
const LEVELS = ['التأسيسي (Foundation)', 'دبلوم: السنة الأولى', 'دبلوم: السنة الثانية', 'دبلوم متقدم: السنة الثالثة', 'بكالوريوس B.Tech: السنة الرابعة', 'أخرى'];
const MAJ_DIP2 = ['Information Systems', 'Software Engineering', 'Network Computing and Security', 'أخرى'];
const MAJ_ADV = ['Information Systems', 'Software Engineering', 'Network Computing', 'Cyber and Information Security', 'Data Science and Artificial Intelligence', 'أخرى'];
const majorsFor = lv => ({ 'التأسيسي (Foundation)': [], 'دبلوم: السنة الأولى': ['مرحلة الدبلوما'], 'دبلوم: السنة الثانية': MAJ_DIP2, 'دبلوم متقدم: السنة الثالثة': MAJ_ADV, 'بكالوريوس B.Tech: السنة الرابعة': MAJ_ADV })[lv] || [...new Set([...MAJ_DIP2, ...MAJ_ADV, 'مرحلة الدبلوما'])];
function pickOpts(list, cur, none) {
  cur = cur || '';
  const opt = v => '<option value="' + esc(v) + '"' + (v === cur ? ' selected' : '') + '>' + esc(v) + '</option>';
  return '<option value="">' + none + '</option>' + (cur && !list.includes(cur) ? opt(cur) : '') + list.map(opt).join('');
}
const majorSel = (lv, cur) => { if (!lv) return pickOpts([], cur, 'اختاروا المرحلة أول'); const l = majorsFor(lv); return l.length ? pickOpts(l, cur, 'اختاروا التخصص') : '<option value="">ما في تخصص في هذي المرحلة</option>'; };
// مواد كل مرحلة وتخصص (من خطط الدراسة المعتمدة اللي أرسلتها جنى)
const STUDY = {"Y1": ["UNEN1102", "CSCM1101", "CSDB1102", "CSWD1103", "CSCN1104", "CSPG1205", "MATH1202", "UNEN1203", "CSOP1207", "CSSY1208"], "SE2": ["CSWD2101", "CSDS2101", "CSSE2101", "MATH2101", "CSSE2202", "UNEP2109", "CSSE2203", "CSSE2204", "CSSE2205"], "NCS2": ["CSNW2102", "CSWD2101", "CSNW2101", "CSSE2101", "CSSY2101", "UNEP2109", "CSSY2201", "MATH2101", "CSNW2203"], "Software Engineering": [["CSSE3101", "STAT3101", "UNEN3104", "CSSE3102", "CSDS3203", "CSDS3202", "CSPM3201", "CSRM3202", "CSSE3203", "CSIS3103"], ["CSSE4101", "CSDS4104", "CSSE4102", "CSSE4103", "CSSE4104", "CSSE4205", "UNAB4105", "MATH3202"]], "Network Computing": [["CSNW3101", "STAT3101", "UNEN3104", "CSNW3102", "CSSE2203", "CSNW3203", "CSPM3201", "CSRM3202", "CSSY3106", "CSNW3204"], ["CSNW4101", "CSSY3105", "CSNW4103", "CSNW4102", "CSNW4204", "CSSE4205", "UNAB4105", "MATH3202", "CSNW4205"]], "Cyber and Information Security": [["CSNW3204", "CSSY3106", "STAT3101", "UNEN3104", "CSPM3201", "CSRM3202", "CSSY3201", "CSSY3105", "CSSY3202", "CSSY3203"], ["CSSY4101", "CSSY4102", "CSSY4103", "CSSY4104", "CSSY4201", "CSSY4202", "UNAB4105", "CSSY4203"]], "Data Science and Artificial Intelligence": [["CSDS3101", "STAT3101", "UNEN3104", "MATH3202", "CSPM3201", "CSDS3202", "CSDS3203", "CSDS3204", "CSRM3202", "MATH3203"], ["CSDS4101", "CSDS4102", "CSDS4103", "CSDS4104", "CSDS4105", "CSDS4209", "CSDS4206", "UNAB4105", "CSDS4207", "CSDS4208"]]};
function myCodes() {
  const a = account || {}, lv = a.level || '', mj = a.major || '';
  if (lv === 'التأسيسي (Foundation)') return ['GE1', 'GE2', 'GE3', 'MATH', 'IT'];
  if (lv === 'دبلوم: السنة الأولى') return STUDY.Y1;
  if (lv === 'دبلوم: السنة الثانية') return mj === 'Software Engineering' ? STUDY.SE2 : mj === 'Network Computing and Security' ? STUDY.NCS2 : [];
  const y = lv === 'دبلوم متقدم: السنة الثالثة' ? 0 : lv === 'بكالوريوس B.Tech: السنة الرابعة' ? 1 : -1;
  return y >= 0 && STUDY[mj] ? STUDY[mj][y] : [];
}
const isMine = c => myCodes().includes(c);
function profileForm() {
  const a = account || {};
  show('<h3>ملفي الشخصي (اختياري)</h3><label>اسم المستخدم<input name="username" required minlength="3" maxlength="30" value="' + esc(a.username || me.displayName || '') + '"></label><label>المرحلة<select name="level">' + pickOpts(LEVELS, a.level, 'ما اخترت') + '</select></label><label>التخصص<select name="major">' + majorSel(a.level, a.major) + '</select></label><label>نبذة<textarea name="bio" maxlength="300" style="min-height:80px">' + esc(a.bio || '') + '</textarea></label><label class="check"><input type="checkbox" name="show"' + (a.showProfile ? ' checked' : '') + '>اعرض ملفي (الاسم والتخصص والمستوى والنبذة) للطلاب. إذا ما اخترتها، يظل ملفك لك بس.</label>' + btns(), { kind: 'profile' });
  const lv = frm.querySelector('[name=level]'), mj = frm.querySelector('[name=major]');
  lv.addEventListener('change', () => { const keep = majorsFor(lv.value).includes(mj.value) ? mj.value : ''; mj.innerHTML = majorSel(lv.value, keep); });
}
function postForm(type, p) {
  const x = p || {};
  let h = '<h3>' + (p ? 'تعديل' : { summary: 'ملخص جديد', file: 'شارك رابط ملف', question: 'سؤال جديد', event: 'موعد جديد', announcement: 'إعلان جديد' }[type]) + '</h3>' + (type === 'announcement' ? '' : secIn(p ? secOf(x) : chip[0] === '@' && SEC_KEYS.includes(chip.slice(1)) ? chip.slice(1) : homeDept() || 'it') + courseIn(x.course, type)) + '<label>العنوان<input name="title" required maxlength="150" value="' + esc(x.title) + '"></label>';
  if (type === 'summary') h += '<label>الملخص<textarea name="body" required maxlength="20000" placeholder="ارفق رابط درايف الخاص بك">' + esc(x.body) + '</textarea></label>';
  if (type === 'announcement') h += '<label>نص الإعلان<textarea name="body" required maxlength="5000" placeholder="تقدرون تحطون رابط يبدأ بـ https">' + esc(x.body) + '</textarea></label>';
  if (type === 'question') h += '<label>تفاصيل (اختياري)<textarea name="body" maxlength="5000">' + esc(x.body) + '</textarea></label>';
  if (type === 'file') h += '<label>الرابط (يبدأ بـ https)<input name="url" type="url" required value="' + esc(x.url) + '" placeholder="https://drive.google.com/…"></label><label>وصف (اختياري)<textarea name="body" maxlength="1000" style="min-height:70px">' + esc(x.body) + '</textarea></label><p class="meta" style="margin:0">تأكدوا إن الرابط مفتوح للي معه الرابط.</p>';
  if (type === 'event') h += '<div class="row"><label>النوع<select name="kind">' + Object.entries(KINDS).map(([k, v]) => '<option value="' + k + '"' + (x.kind === k ? ' selected' : '') + '>' + v + '</option>').join('') + '</select></label><label>التاريخ<input name="date" type="date" required value="' + esc(x.date) + '"></label><label>الوقت<input name="time" type="time" value="' + esc(x.time) + '"></label></div><label>المكان (اختياري)<input name="place" maxlength="60" value="' + esc(x.place) + '"></label>';
  show(h + btns(), { kind: 'post', type, p });
  const cs = frm.querySelector('[name=course]'), ss = frm.querySelector('[name=sec]');
  if (cs && ss) cs.addEventListener('input', () => { const c = cs.value.trim(); const d = deptOfCode(c); if (d) ss.value = d; });
}

const BADPW = 'الإيميل أو كلمة السر غلط. إذا سويتوا الحساب أو دخلتوا قبل بـ Google، ادخلوا بزر Google، أو سوّوا كلمة سر جديدة من «نسيت كلمة السر».';
const GAPP = 'دخول Google ما يشتغل في هذا المتصفح. افتحوا الموقع في Safari أو Chrome، أو ادخلوا بالإيميل وكلمة السر.';
const fail = e => {
  const c = e && e.code || '';
  return ({
    'auth/email-already-in-use': 'هذا الإيميل عنده حساب. جرّبوا تسجيل الدخول.',
    'auth/invalid-email': 'الإيميل ليس صحيح.',
    'auth/weak-password': 'كلمة السر ضعيفة. خلها 8 أحرف أو أكثر.',
    'auth/invalid-credential': BADPW,
    'auth/wrong-password': BADPW,
    'auth/user-not-found': BADPW,
    'auth/invalid-login-credentials': BADPW,
    'auth/missing-password': 'اكتبوا كلمة السر.',
    'auth/user-disabled': 'هذا الحساب موقوف. راسلونا على @swmutas.',
    'auth/popup-closed-by-user': 'تسكّرت نافذة Google قبل ما يكمل الدخول. جرّبوا مرة ثانية.',
    'auth/operation-not-supported-in-this-environment': GAPP,
    'auth/web-storage-unsupported': GAPP,
    'auth/internal-error': 'صار خطأ في الدخول. حدّثوا الصفحة وجرّبوا مرة ثانية.',
    'auth/too-many-requests': 'محاولات كثيرة. جرّبوا بعد شوي.',
    'auth/network-request-failed': 'ما في اتصال. جرّبوا مرة ثانية.',
    'auth/popup-blocked': 'المتصفح منع نافذة Google. اسمح بالنوافذ المنبثقة للموقع وجرّبوا مرة ثانية.',
    'auth/operation-not-allowed': 'طريقة الدخول هذي ليس مفعّلة للحين.',
    'auth/unauthorized-domain': 'رابط الموقع هذا ليس مضاف في Firebase. افتحوا الموقع من afouq.github.io/swmutas',
    'auth/account-exists-with-different-credential': 'هذا الإيميل عنده حساب بطريقة ثانية. ادخلوا بالإيميل وكلمة السر.',
    'permission-denied': 'ما عندكم صلاحية لهذا. تأكدوا إنكم مسجلين دخول.'
  })[c] || 'صار خطأ. جرّبوا مرة ثانية.';
};

async function submit() {
  const err = $('#ferr') || {}; err.textContent = '';
  if (!frm.reportValidity()) return;
  const v = Object.fromEntries([...new FormData(frm).entries()].map(([k, x]) => [k, typeof x === 'string' ? x.trim() : x]));
  const b = $('#fsave'); b.disabled = true;
  try {
    if (ctx.kind === 'auth') {
      if (ctx.tab === 'in') await fb.signInWithEmailAndPassword(fb.auth, v.email, v.password);
      else if (ctx.tab === 'reset') { await fb.sendPasswordResetEmail(fb.auth, v.email); frm.querySelector('#ferr').outerHTML = '<p class="ok">إذا الإيميل مسجل، بيوصلك رابط تغيير كلمة السر.</p>'; b.disabled = false; return; }
      else {
        const cred = await fb.createUserWithEmailAndPassword(fb.auth, v.email, v.password);
        // الحساب انسوى. إذا تعثر حفظ الاسم، نسكّر النافذة ونخبرهم بدل ما تظل نافذة الدخول مفتوحة وهم داخلين
        try {
          await fb.updateProfile(cred.user, { displayName: v.username });
          await fb.setDoc(fb.doc(fb.db, 'users', cred.user.uid), { username: v.username, major: '', level: '', bio: '', showProfile: false, exams: myExams, created: fb.serverTimestamp() });
        } catch (e2) { dlg.close(); render(); note('انسوى حسابكم، بس ما انحفظ اسم المستخدم. عدّلوه من «ملفي الشخصي».'); return; }
      }
    } else if (ctx.kind === 'gname') {
      await fb.updateProfile(me, { displayName: v.username });
      await fb.setDoc(fb.doc(fb.db, 'users', me.uid), { username: v.username, major: '', level: '', bio: '', showProfile: false, exams: myExams, created: fb.serverTimestamp() });
    } else if (ctx.kind === 'profile') {
      const show = !!frm.querySelector('[name=show]').checked;
      const data = { username: v.username, major: v.major || '', level: v.level || '', bio: v.bio || '' };
      await fb.setDoc(fb.doc(fb.db, 'users', me.uid), { ...data, showProfile: show }, { merge: true });
      if (show) await fb.setDoc(fb.doc(fb.db, 'profiles', me.uid), { ...data, at: Date.now() });
      else await fb.deleteDoc(fb.doc(fb.db, 'profiles', me.uid));
      if (v.username !== me.displayName) await fb.updateProfile(me, { displayName: v.username });
      account = { ...(account || {}), ...data, showProfile: show };
    } else if (ctx.kind === 'post') {
      const d = { type: ctx.type, course: ctx.type === 'announcement' ? 'إعلان' : v.course, title: v.title, body: v.body || '' };
      if (ctx.type === 'file') { if (!/^https:\/\//i.test(v.url)) throw { local: 'الرابط لازم يبدأ بـ https.' }; d.url = v.url; }
      if (ctx.type === 'event') Object.assign(d, { kind: v.kind, date: v.date, time: v.time || '', place: v.place || '' });
      if (ctx.type === 'question') d.solved = ctx.p ? !!ctx.p.solved : false;
      if (SEC_TYPES.includes(ctx.type) && SEC_KEYS.includes(v.sec)) d.sec = v.sec;
      const put = x => ctx.p ? fb.updateDoc(fb.doc(fb.db, 'posts', ctx.p.id), { ...x, edited: Date.now() }) : fb.addDoc(fb.collection(fb.db, 'posts'), { ...x, by: me.uid, byName: account?.username || me.displayName || 'طالب', at: Date.now() });
      // إذا قواعد Firestore القديمة ما تقبل حقل القسم، ينحفظ بدونه (القسم ينعرف من رمز المادة)
      try { await put(d); } catch (e) { if (!('sec' in d) || (e && e.code) !== 'permission-denied') throw e; const { sec, ...rest } = d; await put(rest); }
    } else if (ctx.kind === 'answer') {
      await fb.addDoc(fb.collection(fb.db, 'answers'), { qid: ctx.qid, body: v.body, by: me.uid, byName: account?.username || me.displayName || 'طالب', at: Date.now() });
    } else if (ctx.kind === 'del') {
      await fb.deleteDoc(fb.doc(fb.db, ctx.col, ctx.id));
    }
    dlg.close(); render();
  } catch (e) { err.textContent = e && e.local ? e.local : fail(e); b.disabled = false; }
}
frm.addEventListener('submit', e => { e.preventDefault(); submit(); });
frm.addEventListener('click', e => {
  if (e.target.closest('[data-close]')) dlg.close();
  const t = e.target.closest('[data-tab]'); if (t) authForm(t.dataset.tab);
  if (e.target.closest('[data-google]')) googleIn();
});

/* ---------- events ---------- */
function route() { let h = location.hash.slice(1); vidMsg = ''; const sm = h.match(/^(free|videos)\/([A-Za-z0-9_-]{10,100})$/); if (sm) { h = sm[1]; if (h === 'free') fOpen = sm[2]; else vidOpen = sm[2]; setTimeout(() => { const e = document.querySelector('[data-' + (h === 'free' ? 'f' : 'v') + 'play="' + sm[2] + '"]'); if (e) e.closest('.vitem').scrollIntoView({ block: 'start' }); }, 1500); } view = h === 'files' ? 'summaries' : ['plan', 'rate', 'admin', 'videos', 'free', 'calendar', 'finals', 'summaries', 'questions', 'schedule'].includes(h) ? h : 'home'; chip = view === 'summaries' && homeDept() ? '@' + homeDept() : ''; render(); }
addEventListener('hashchange', route);
/* ---------- side menu ---------- */
(() => {
  const btn = $('#menuBtn'), nav = $('#nav'), back = $('#menuBack'), x = $('#menuClose');
  if (!btn || !nav) return;
  const set = open => {
    document.body.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', open); back.hidden = !open;
    if (open) (nav.querySelector('a[aria-current]') || nav.querySelector('a')).focus();
  };
  const close = (focus) => { if (!document.body.classList.contains('menu-open')) return; set(false); if (focus) btn.focus(); };
  btn.addEventListener('click', () => set(!document.body.classList.contains('menu-open')));
  x.addEventListener('click', () => close(true));
  back.addEventListener('click', () => close(true));
  nav.addEventListener('click', e => { if (e.target.closest('a')) close(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape') close(true); });
})();
$('#q').addEventListener('input', e => { query = e.target.value.trim(); if (query && view === 'home' && !finalsOver()) location.hash = 'finals'; else render(); });
$('#chips').addEventListener('click', e => { const b = e.target.closest('[data-chip]'); if (b) { chip = b.dataset.chip; if (view === 'summaries' && chip[0] === '@') setDept(chip.slice(1)); render(); } });
$('#main').addEventListener('click', e => { const b = e.target.closest('[data-dept]'); if (b) { setDept(b.dataset.dept); chip = '@' + b.dataset.dept; render(); } });
frm.addEventListener('click', e => { const b = e.target.closest('[data-newpost]'); if (b) postForm(b.dataset.newpost); });
$('#addBtn').addEventListener('click', () => {
  if (!configured) { note('الإضافة تشتغل بعد ربط الموقع بـ Firebase.'); return; }
  if (!me) { authForm('in'); return; }
  if (view === 'news' && !admin) return;
  if (view === 'summaries') { show('<h3>ويش تبون تضيفون؟</h3><div class="btns"><button class="add" type="button" data-newpost="summary">✍️ اكتب ملخص</button><button class="add" type="button" data-newpost="file">🔗 شارك رابط ملف</button><button class="ghost" type="button" data-close>إلغاء</button></div>', { kind: 'pick' }); return; }
  postForm({ home: 'question', news: 'announcement', summaries: 'summary', files: 'file', questions: 'question', schedule: 'event' }[view]);
});
$('#vac').addEventListener('click', e => { if (e.target.closest('[data-govac]')) location.hash = 'finals'; });
$('#who').addEventListener('click', async e => {
  if (e.target.id === 'inBtn') authForm('in');
  if (e.target.id === 'profBtn') profileForm();
  if (e.target.id === 'outBtn') { try { await fb.signOut(fb.auth); } catch (er) { note('ما قدرنا نسجّل الخروج. جرّبوا مرة ثانية.'); } }
});
$('#main').addEventListener('click', async e => {
  const t = e.target.closest('button,a'); if (!t) return; const d = t.dataset;
  if (d.go) { location.hash = d.go; return; }
  if ('vcseen' in d) { try { localStorage.setItem(VC_SEEN, Date.now()); } catch (x) { } render(); return; }
  if (d.vcgo) { vcomOpen.add('all'); location.hash = 'videos'; return; }
  if (d.fdept) { fDept = d.fdept; if (fDept !== 'it') fLvl = 0; try { localStorage.setItem('utas-fdept', fDept); localStorage.setItem('utas-flvl', fLvl); } catch (x) { } if (fDept !== 'it') setDept(fDept); render(); return; }
  if (d.flvl) { fLvl = +d.flvl; try { localStorage.setItem('utas-flvl', fLvl); } catch (x) { } render(); return; }
  if (d.pomo) { pomoAct(d.pomo); return; }
  if ('allann' in d) { annAll = !annAll; render(); return; }
  if ('addann' in d) { if (admin && me) postForm('announcement'); return; }
  if ('planpdf' in d) { printPlan(); return; }
  if (d.star) { rateDraft = { ...(rateDraft || { comment: '' }), stars: +d.star }; rateMsg = ''; render(); return; }
  if ('rsave' in d) { saveRating(); return; }
  if ('vadd' in d) { addVids(); return; }
  if (d.vsave) { vidSave(d.vsave); return; }
  if (d.vdel) { vidDel(d.vdel); return; }
  if (d.vup) { vidMove(d.vup, -1); return; }
  if (d.vdown) { vidMove(d.vdown, 1); return; }
  if ('vmailadd' in d) { mailAdd(); return; }
  if (d.vmaildel) { mailDel(d.vmaildel); return; }
  if (d.vdelc) { delCourse(d.vdelc); return; }
  if ('vaddc' in d) { const i = $('[data-vnewc]'), c = (i && i.value || '').trim().replace(/\s+/g, ' ').slice(0, 80); if (c && !allCourses().includes(c)) { vcExtra.push(c); try { localStorage.setItem('utas-vc-extra', JSON.stringify(vcExtra)); } catch (e) {} } if (i) i.value = ''; render(); return; }
  if ('vcheck' in d) { vidRecheck(); return; }
  if ('vedit' in d) { vedit = d.vedit || null; vidMsg = ''; render(); const t = vedit && document.querySelector('[data-vt="' + vedit + '"]'); if (t) t.focus(); return; }
  if (d.vcom) { vcomOpen.has(d.vcom) ? vcomOpen.delete(d.vcom) : vcomOpen.add(d.vcom); vidRender(); return; }
  if (d.vcrep) { vcomReply = vcomReply === d.vcrep ? null : d.vcrep; vidRender(); const t = document.querySelector('[data-vcbody$="|' + d.vcrep + '"]'); if (t) t.focus(); return; }
  if (d.vcsend) { vcomSend(d.vcsend); return; }
  if (d.vcdel) { vcomDel(d.vcdel); return; }
  if ('ixopen' in d) { ixOpen = !ixOpen; render(); return; }
  if (d.vplay) { vidOpen = vidOpen === d.vplay ? null : d.vplay; render(); return; }
  if (d.ixsec) { ixSec = ixSec === d.ixsec ? null : d.ixsec; const y = scrollY; render(); scrollTo(0, y); return; }
  if (d.qopen) { qzOpen = qzOpen === d.qopen ? null : d.qopen; qzLoad(); const y = scrollY; render(); scrollTo(0, y); return; }
  if (d.qa) { const p = d.qa.split('|'), k = p[0] + '|' + p[1]; if (typeof qzAns[k] !== 'number') { qzAns[k] = +p[2]; try { localStorage.setItem('swm-secq-v1', JSON.stringify(qzAns)); } catch (e) { } } const y = scrollY; render(); scrollTo(0, y); return; }
  if (d.qreset) { for (const k of Object.keys(qzAns)) if (k.startsWith(d.qreset + '|')) delete qzAns[k]; try { localStorage.setItem('swm-secq-v1', JSON.stringify(qzAns)); } catch (e) { } const y = scrollY; render(); scrollTo(0, y); return; }
  if (d.share) { shareVid(d.share, d.stitle || ''); return; }
  if (d.fplay) { fOpen = fOpen === d.fplay ? null : d.fplay; render(); return; }
  if ('fadd' in d) { freeAdd(); return; }
  if ('fedit' in d) { fEdit = d.fedit || null; fMsg = ''; render(); return; }
  if (d.fsave) { freeSave(d.fsave); return; }
  if (d.fdel) { freeDel(d.fdel); return; }
  if (d.fup) { freeMove(d.fup, -1); return; }
  if (d.fdown) { freeMove(d.fdown, 1); return; }
  if ('fcom' in d) { fComOpen = !fComOpen; render(); return; }
  if (d.fcrep) { fReply = fReply === d.fcrep ? null : d.fcrep; render(); const t = document.querySelector('[data-fcbody="r|' + d.fcrep + '"]'); if (t) t.focus(); return; }
  if (d.fcsend) { freeSend(d.fcsend); return; }
  if (d.fcdel) { freeComDel(d.fcdel); return; }
  if ('users' in d) { loadUsers(); loadVisits(); render(); return; }
  if ('aadd' in d) { admAdd(); return; }
  if (d.adel) { admDel(d.adel); return; }
  if ('vfsend' in d) { verifySend(); return; }
  if ('vfdone' in d) { verifyDone(); return; }
  if ('rdel' in d) { delRating(); return; }
  if ('signin' in d) { authForm('in'); return; }
  if ('planall' in d) { planAll = !planAll; render(); return; }
  if ('planshow' in d) { planCfg.shown = true; savePlan(); render(); const r = $('#pres'); if (r) r.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
  if (d.exam) { toggleExam(d.exam); return; }
  if (d.open) { openSum = openSum === d.open ? null : d.open; render(); return; }
  if (d.q) { openQ.has(d.q) ? openQ.delete(d.q) : openQ.add(d.q); render(); return; }
  if (d.answer) { if (!me) { authForm('in'); return; } show('<h3>إجابتك</h3><label>الإجابة<textarea name="body" required maxlength="5000"></textarea></label>' + btns(), { kind: 'answer', qid: d.answer }); return; }
  if (d.edit) { const p = posts.find(x => x.id === d.edit); if (p) postForm(p.type, p); return; }
  if (d.del) { show('<h3>متأكدين تبون تحذفونه؟</h3><p class="meta" style="margin:0">ما نقدر نرجعه بعد الحذف.</p>' + btns('احذف'), { kind: 'del', col: d.col, id: d.del }); return; }
  if (d.solve) { const p = posts.find(x => x.id === d.solve); if (p) try { await fb.updateDoc(fb.doc(fb.db, 'posts', p.id), { solved: !p.solved }); } catch (er) { note(fail(er)); } }
});

$('#main').addEventListener('change', e => { const mc = e.target.closest('[data-mc]'); if (mc) mailCourse(mc.dataset.mc, mc.value, mc.checked); });
$('#main').addEventListener('change', e => { const d = e.target.closest('[data-pdept]'); if (!d) return; pDept = d.value; try { localStorage.setItem('utas-pdept', pDept); } catch (x) { } const y = scrollY; render(); scrollTo(0, y); });
$('#main').addEventListener('input', e => { const f = e.target.closest('[data-pf]'); if (!f) return; const q = f.value.trim().toLowerCase(); let n = 0; document.querySelectorAll('.pc').forEach(l => { l.hidden = q ? !l.dataset.k.includes(q) : 'o' in l.dataset; if (!l.hidden) n++; }); const x = document.querySelector('[data-pfx]'); if (x) x.hidden = !q || n > 0; });
$('#main').addEventListener('input', e => { if (e.target.matches && e.target.matches('[data-rnote]')) { rateDraft = { ...(rateDraft || { stars: 0 }), comment: e.target.value }; } });
$('#main').addEventListener('change', e => { const pt = e.target.closest('[data-pt]'); if (pt) { if (pt.dataset.pt === 'mode') { if (!MODES[pt.value]) return; planCfg.mode = pt.value; planCfg.len = MODES[pt.value].len; } else planCfg[pt.dataset.pt] = pt.dataset.pt === 'len' ? +pt.value : pt.value; savePlan(); const y = scrollY; render(); scrollTo(0, y); return; } const c = e.target.closest('[data-pc]'); if (c) { const set = new Set(selCodes()); c.checked ? set.add(c.dataset.pc) : set.delete(c.dataset.pc); planCfg.courses = [...set]; savePlan(); const y = scrollY; render(); scrollTo(0, y); return; } const l = e.target.closest('[data-lv]'); if (l) { planCfg.lv = { ...(planCfg.lv || {}), [l.dataset.lv]: Math.min(4, Math.max(0, +l.value || 0)) }; savePlan(); render(); return; } const i = e.target.closest('[data-units]'); if (!i) return; const v = Math.min(30, Math.max(1, Math.round(+i.value) || 8)); planCfg.n = { ...planCfg.n, [i.dataset.units]: v }; savePlan(); render(); });

/* ---------- start ---------- */
route();
fetch('timetable.json', { cache: 'no-cache' }).then(r => r.json()).then(j => { TT = j; render(); }).catch(() => note('ما قدرنا نحمّل جدول الفاينل.'));

if (configured) {
  try {
    const base = 'https://www.gstatic.com/firebasejs/' + V + '/';
    const [app, auth, fs] = await Promise.all([import(base + 'firebase-app.js'), import(base + 'firebase-auth.js'), import(base + 'firebase-firestore.js')]);
    const a = app.initializeApp(firebaseConfig);
    fb = { ...auth, ...fs, auth: auth.getAuth(a), db: fs.getFirestore(a) };
    const sub = (col, set) => fb.onSnapshot(fb.query(fb.collection(fb.db, col), fb.orderBy('at', 'desc'), fb.limit(400)), s => { set(s.docs.map(x => ({ ...x.data(), id: x.id }))); ready = true; render(); }, () => { fbError = 'ما قدرنا نحمّل منشورات الطلاب. تأكدوا من إعدادات Firebase.'; ready = true; render(); });
    countVisit();
    sub('posts', l => posts = l);
    sub('answers', l => answers = l);
    fb.onSnapshot(fb.collection(fb.db, 'ratings'), s => { ratings = s.docs.map(x => ({ id: x.id, stars: Math.min(5, Math.max(1, +x.data().stars || 0)) })).filter(r => r.stars); rateErr = false; if (view === 'rate') render(); }, () => { rateErr = true; if (view === 'rate') render(); });
    let unsubNote = null, unsubNotes = null;
    let unsubMe = null, unsubAdmin = null, unsubMailAdm = null, unsubAdmins = null, gen = 0;
    fb.onAuthStateChanged(fb.auth, u => {
      // كل تغيير حساب يلغي اشتراكات الحساب اللي قبله، عشان ما تختلط صلاحياته وبياناته بالحساب الجديد
      const my = ++gen;
      me = u; account = null; admin = false; authReady = true; adminReady = false; note('');
      // نافذة الدخول انفتحت قبل ما Firebase يأكد الدخول؟ نسكّرها. ونافذة اسم المستخدم تتسكر إذا طلع الحساب
      if (dlg.open && ctx && ((u && ctx.kind === 'auth') || (!u && ctx.kind !== 'auth'))) dlg.close();
      if (unsubMe) { unsubMe(); unsubMe = null; }
      if (unsubAdmin) { unsubAdmin(); unsubAdmin = null; }
      if (unsubMailAdm) { unsubMailAdm(); unsubMailAdm = null; }
      if (unsubAdmins) { unsubAdmins(); unsubAdmins = null; }
      adminPending = false; adminList = null; adminListErr = false; admMsg = ''; reAdmin = () => { };
      if (unsubNote) { unsubNote(); unsubNote = null; }
      if (unsubNotes) { unsubNotes(); unsubNotes = null; }
      myNote = null; notes = []; rateDraft = null; rateMsg = ''; users = null; usersErr = false; visits = null; visitsErr = false;
      vidGen++; vidStop();
      if (u) {
        // مشرف إذا: عنده مستند في admins برقم حسابه (الطريقة القديمة)، أو هو المالكة، أو إيميله في adminEmails. الإيميل لازم يكون مؤكد.
        let uidAdm = null, mailAdm = null;
        const mm = (u.email || '').toLowerCase();
        const apply = () => {
          if (my !== gen || uidAdm === null || mailAdm === null) return;
          const wasAdmin = admin, wasReady = adminReady, listed = mm === OWNER || mailAdm;
          admin = uidAdm || (listed && !!u.emailVerified); adminPending = !admin && listed && !u.emailVerified; adminReady = true;
          if (admin !== wasAdmin || !wasReady || (!vidUnsub && !vidErr)) vidStart();
          if (admin && !unsubNotes) unsubNotes = fb.onSnapshot(fb.query(fb.collection(fb.db, 'ratingNotes'), fb.orderBy('at', 'desc'), fb.limit(300)), q => { if (my !== gen) return; notes = q.docs.map(x => ({ ...x.data(), id: x.id })); if (view === 'rate') render(); }, () => { });
          if (!admin && unsubNotes) { unsubNotes(); unsubNotes = null; notes = []; }
          if (admin && !unsubAdmins) unsubAdmins = fb.onSnapshot(fb.collection(fb.db, 'adminEmails'), q => { if (my !== gen) return; adminList = q.docs.map(x => ({ email: x.id, at: +x.data().at || 0 })).sort((a, b) => a.at - b.at); adminListErr = false; if (view === 'admin') render(); }, () => { if (my !== gen) return; adminListErr = true; if (view === 'admin') render(); });
          if (!admin && unsubAdmins) { unsubAdmins(); unsubAdmins = null; adminList = null; }
          render();
        };
        reAdmin = apply;
        unsubAdmin = fb.onSnapshot(fb.doc(fb.db, 'admins', u.uid), s => { uidAdm = s.exists(); apply(); }, () => { uidAdm = false; apply(); });
        if (mm) unsubMailAdm = fb.onSnapshot(fb.doc(fb.db, 'adminEmails', mm), s => { mailAdm = s.exists(); apply(); }, () => { mailAdm = false; apply(); });
        else mailAdm = false;
        unsubNote = fb.onSnapshot(fb.doc(fb.db, 'ratingNotes', u.uid), s => { if (my !== gen) return; myNote = s.exists() ? s.data() : null; if (rateDraft && !rateDraft.comment && myNote) rateDraft.comment = myNote.comment || ''; if (view === 'rate') render(); }, () => { });
        unsubMe = fb.onSnapshot(fb.doc(fb.db, 'users', u.uid), async s => {
          if (my !== gen) return;
          account = s.exists() ? s.data() : null;
          // أول دخول بحساب Google: ما عنده اسم مستخدم للحين
          if (!s.exists() && u.providerData.some(x => x.providerId === 'google.com') && !dlg.open) nameForm();
          const saved = account?.exams || [];
          const merged = [...new Set([...saved, ...myExams])];
          if (merged.length !== saved.length && s.exists()) { try { await fb.setDoc(fb.doc(fb.db, 'users', u.uid), { exams: merged }, { merge: true }); } catch (e) { } }
          if (account?.plan && typeof account.plan === 'object') { planCfg = pomoOnce(Object.assign({ spd: 2, n: {} }, account.plan)); try { localStorage.setItem(PK, JSON.stringify(planCfg)); } catch (e) { } }
          myExams = merged; saveLocal(); render();
        }, () => { });
      }
      render();
    });
  } catch (e) { authReady = true; fbError = 'ما قدرنا نوصل لـ Firebase. تأكدوا من الإعدادات في firebase-config.js.'; render(); }
}
