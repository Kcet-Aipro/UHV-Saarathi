/* UHV with Saarathi: tracking register, dashboard and report.
   Paste into Extensions > Apps Script of a blank Google Sheet, save, then run "setup" once.
   Explorers join by themselves with their class code (Classes sheet) and register number. Nobody types a list.
   First-year students without a register number join with their school final number and link the two later.
   Stored: register number, class, stops completed, first-try check score, self-check scores, the step reached at
   Crossroads (0 to 2), the stops where a small action was tried, the Inner Compass missions completed, language.
   Never stored: the school final number (only a scrambled key and its last 4 digits), story choices, sorting answers,
   notes, anything typed to Saarathi, or any answer, habit, letter or case choice in Inner Compass. */

const STOP_NAMES = ['Who is beside me?', 'Where am I really going?', 'What holds life steady?', 'Thrill or happiness?',
  "My needs, my body's needs", 'Whose voice is in my head?', 'Caring for my body', 'Can I trust you?', 'Pause, then answer',
  'Seeing the other rightly', 'Better with, not better than', 'My part in society', 'My part in nature', 'Joining the dots', 'Then and now'];
const SET = [
  ['College code', '', 'First 4 digits of your register numbers, for example 4213. Leave empty to accept any college.'],
  ['Branches', '103 Civil, 104 CSE, 105 EEE, 106 ECE, 114 Mechanical, 205 IT, 243 AI & DS', 'Digits 7 to 9 of the register number. A number with another branch is refused. Leave empty to accept any branch.'],
  ['Class code', '', 'Older way: one code for everyone, only for numbers typed in Roster. Leave empty when you use the Classes sheet.'],
  ['Open stops', 15, 'How many stops are open on the site now'],
  ['Target (%)', 60, 'Share of joined students who should reach "applied" in each objective'],
  ['Quiet days', 7, 'Where to help: a student with no activity for this many days counts as paused'],
  ['Cohort', '', 'Printed on the report'],
  ['Teacher', '', 'Printed on the report'],
  ['College', '', 'Printed on the report']];
const OBJ = [['Explore oneself', 1, 4], ['Harmony in myself', 5, 7], ['Harmony in the family', 8, 11], ['Society and nature', 12, 15]];
const SELF = ['I can tell what I truly accept from what others push on me', 'I know what I want my studies to lead to',
  'When I am upset, I pause before I speak', 'I listen to people until they finish', 'I did one useful thing for others or nature this week'];
/* Inner Compass: five phases of four missions. Only "completed" is received, never an answer. */
const PHASES = [['Arrive', ['Two bags', 'Nobody is watching', 'Who do I go to?', 'Three promises']],
  ['Know', ['Where I come alive', 'Mirror and window', 'My growing edge', 'My vision card']],
  ['Grow', ['One seed', 'Know the signal', '21 days', 'Harvest']],
  ['Work', ['Who stands behind my work?', 'The dilemma', 'Four questions', 'My professional line']],
  ['Give', ['Who walked beside me?', 'Learning to listen', 'Walk beside one', 'Pass the lamp']]];
const GROW_DAYS = 28;  // a student waiting for day 21 in Grow is not counted as stopped
const VERSION = 4;     // the site sends Inner Compass records only to a script that answers with 4 or more
const MIN_GROUP = 5;   // averages of the self-check appear only when at least this many students did both
const AWAITED = 'First year, register number awaited';
const HEAD = {
  Settings: ['Setting', 'Value', 'Note'],
  Classes: ['Class', 'Class code', 'Strength', 'School final numbers allowed? (Yes for first year)'],
  Explorers: ['Number', 'Shown as', 'Class', 'Joined on', 'Saved', 'Linked from', 'Linked on'],
  Roster: ['Register number', 'Name', 'Batch (B1, B2...)'],
  Log: ['Received', 'Register number', 'Item', 'Stop', 'Score', 'Out of', 'S1', 'S2', 'S3', 'S4', 'S5', 'Language'],
  Circles: ['Date', 'Session (Opening, Weekly, Listening lab, Closing)', 'Batch', 'Minutes', 'Present', 'Teacher', 'What we noticed (no names)'],
};

function onOpen() {
  SpreadsheetApp.getUi().createMenu('UHV')
    .addItem('Refresh dashboard and report', 'refresh')
    .addItem('Refresh automatically every hour', 'hourly')
    .addItem('Make codes for new classes', 'makeCodes')
    .addItem('Set up missing sheets', 'setup').addToUi();
}

function setup() {
  const ss = SpreadsheetApp.getActive();
  Object.keys(HEAD).forEach(function (n) {
    if (ss.getSheetByName(n)) return;
    const s = ss.insertSheet(n), h = HEAD[n];
    s.getRange(1, 1, 1, h.length).setValues([h]).setFontWeight('bold').setBackground('#ffc629');
    s.setFrozenRows(1);
    const text = { Roster: 'A2:A', Log: 'B2:B', Classes: 'A2:B', Explorers: 'A2:C' }[n];
    if (text) s.getRange(text).setNumberFormat('@');
    if (n === 'Explorers') s.getRange('E2:F').setNumberFormat('@');
  });
  const s = ss.getSheetByName('Settings'), have = rows_('Settings').map(function (r) { return r[0]; });
  SET.forEach(function (x) {
    const at = have.indexOf(x[0]);
    if (at >= 0) s.getRange(at + 2, 3).setValue(x[2]);   // keeps your value, renews the note
    else s.getRange(s.getLastRow() + 1, 1, 1, 3).setValues([x]);
  });
  salt_();
  refresh();
}

/* Fills the empty codes in Classes. No vowels, and no letters or digits that look alike. */
function makeCodes() {
  const s = SpreadsheetApp.getActive().getSheetByName('Classes'), all = rows_('Classes'), used = all.map(function (r) { return norm_(r[1]); });
  const pick = function (t, n) { let o = ''; while (o.length < n) o += t.charAt(Math.floor(Math.random() * t.length)); return o; };
  all.forEach(function (r, i) {
    if (!reg_(r[0]) || reg_(r[1])) return;
    let c; do { c = pick('BCDFGHJKMNPRTWXY', 3) + '-' + pick('2346789', 3); } while (used.indexOf(norm_(c)) >= 0);
    used.push(norm_(c)); s.getRange(i + 2, 2).setValue(c);
  });
}

function hourly() {
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'refresh') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('refresh').timeBased().everyHours(1).create();
}

function rows_(name) {
  const s = SpreadsheetApp.getActive().getSheetByName(name);
  return s && s.getLastRow() > 1 ? s.getRange(2, 1, s.getLastRow() - 1, HEAD[name].length).getValues() : [];
}
function settings_() {
  const o = {}; rows_('Settings').forEach(function (r) { o[r[0]] = r[1]; }); return o;
}
function reg_(v) { return String(v == null ? '' : v).trim(); }
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function norm_(v) { return reg_(v).toLowerCase().replace(/[\s-]/g, ''); }

/* A school final number is kept only as this key. The secret stays in the script, so the Sheet alone cannot give the number back. */
function salt_() {
  const p = PropertiesService.getScriptProperties(); let s = p.getProperty('salt');
  if (!s) { s = Utilities.getUuid() + Utilities.getUuid(); p.setProperty('salt', s); }
  return s;
}
function key_(cls, num) {
  return 'F-' + Utilities.computeHmacSha256Signature(cls + '|' + num, salt_()).slice(0, 8).map(function (b) { return ('0' + (b & 255).toString(16)).slice(-2); }).join('');
}
function branches_(set) {
  const o = {}; reg_(set.Branches).split(',').forEach(function (x) { const m = x.match(/^\s*(\d{3})\s+(.+?)\s*$/); if (m) o[m[1]] = m[2]; }); return o;
}
/* A register number is college 4 + year 2 + branch 3 + roll 3. Gives null when it cannot be one of ours. */
function decode_(reg, set, year) {
  if (!/^\d{12}$/.test(reg)) return null;
  const col = reg_(set['College code']), br = branches_(set), y = 2000 + Number(reg.slice(4, 6)), b = reg.slice(6, 9);
  if (col && reg.slice(0, 4) !== col) return null;
  if (Object.keys(br).length && !br[b]) return null;
  if (y > year || y < year - 7 || reg.slice(9) === '000') return null;
  return { year: y, branch: br[b] || b, roll: reg.slice(9) };
}
function classFor_(code, set) {
  const c = norm_(code); if (!c) return null;
  const r = rows_('Classes').filter(function (x) { return reg_(x[0]) && norm_(x[1]) === c; })[0];
  if (r) return { name: reg_(r[0]), school: /^y/i.test(reg_(r[3])) };
  return c === norm_(set['Class code']) ? { name: '', list: true } : null;
}

function doGet() { return out_({ ok: true, service: 'UHV tracking', version: VERSION }); }

function doPost(e) {
  let p;
  try { p = JSON.parse(e.postData.contents); } catch (x) { return out_({ ok: false, error: 'format' }); }
  if (!p || typeof p !== 'object') return out_({ ok: false, error: 'format' });
  const no = function (w) { return out_({ ok: false, error: w }); };
  const set = settings_(), cls = classFor_(p.code, set), reg = reg_(p.reg), link = reg_(p.link), now = new Date(), year = now.getFullYear();
  if (!cls) return no('code');
  const school = /^\d{6,10}$/.test(reg);
  let info = null, group = cls.name;
  if (school) {
    if (!cls.school) return no('temp');
    if (link && !(info = decode_(link, set, year))) return no('reg');
  } else if (cls.list) {
    const r = rows_('Roster').filter(function (x) { return reg_(x[0]) === reg; })[0];
    if (!/^\d{12}$/.test(reg) || !r) return no('reg');
    group = reg_(r[2]); info = decode_(reg, set, year) || { year: '', branch: '', roll: reg.slice(9) };
  } else if (!(info = decode_(reg, set, year))) return no('reg');
  if (p.check) return out_({ ok: true, cls: group, year: info && info.year, branch: info && info.branch, roll: info && info.roll, v: VERSION });

  const lang = ['English', 'Tamil', 'Thanglish'][p.lang] || 'English', lock = LockService.getScriptLock();
  try { lock.waitLock(25000); } catch (x) { return no('busy'); }
  try {
    const ss = SpreadsheetApp.getActive(), es = ss.getSheetByName('Explorers'), all = rows_('Explorers'), id = school ? key_(cls.name, reg) : reg;
    const find = function (v, c) { for (let i = 0; i < all.length; i++) if (reg_(all[i][c]) === v) return i; return -1; };
    let at = find(id, 0); if (at < 0 && school) at = find(id, 5);
    const isNew = at < 0, x = isNew ? [id, school ? 'School number ending ' + reg.slice(-4) : reg, group, now, '', '', ''] : all[at].slice();
    if (link) {
      const other = find(link, 0);
      if ((other >= 0 && other !== at) || (x[5] && reg_(x[0]) !== link)) return no('taken');
      if (!x[5]) { x[5] = id; x[6] = now; x[0] = x[1] = link; }
    }
    const had = reg_(x[4]) ? reg_(x[4]).split(' ') : [], add = [], who = reg_(x[0]);
    if (isNew) add.push([now, who, 'join', '', '', '', '', '', '', '', '', lang]);
    (Array.isArray(p.items) ? p.items.slice(0, 100) : []).forEach(function (i) {
      if (!i) return;
      if (i.k === 'stop') {
        const n = Number(i.n), max = Number(i.max), sc = Number(i.score);
        const ok = n % 1 === 0 && n >= 1 && n <= 15 && max % 1 === 0 && max >= 1 && max <= 10 && sc % 1 === 0 && sc >= 0 && sc <= max;
        if (ok && had.indexOf('s' + n) < 0) { had.push('s' + n); add.push([now, who, 'stop', n, sc, max, '', '', '', '', '', lang]); }
      } else if (i.k === 'cross') {
        const o = Number(i.g), lv = Number(i.level), tag = 'c' + o + i.w;
        const ok = [1, 2, 3, 4].indexOf(o) >= 0 && (i.w === 'a' || i.w === 'b') && [0, 1, 2].indexOf(lv) >= 0;
        if (ok && !had.some(function (h) { return h.indexOf(tag) === 0; })) { had.push(tag + lv); add.push([now, who, 'objective ' + o + (i.w === 'a' ? ' before' : ' after'), '', lv, 2, '', '', '', '', '', lang]); }
      } else if (i.k === 'tried') {
        const n = Number(i.n);
        if (n % 1 === 0 && n >= 1 && n <= 15 && had.indexOf('t' + n) < 0) { had.push('t' + n); add.push([now, who, 'tried', n, '', '', '', '', '', '', '', lang]); }
      } else if (i.k === 'phase') {
        const ph = Number(i.p), m = Number(i.m), ok = [1, 2, 3, 4, 5].indexOf(ph) >= 0 && [1, 2, 3, 4].indexOf(m) >= 0, tag = 'p' + ph + m;
        if (ok && had.indexOf(tag) < 0) { had.push(tag); add.push([now, who, 'Inner Compass: ' + PHASES[ph - 1][0], m, '', '', '', '', '', '', '', lang]); }
      } else if (i.k === 'pre' || i.k === 'post') {
        const v = Array.isArray(i.v) ? i.v.map(Number) : [], mine = had.filter(function (h) { return h.indexOf(i.k + ':') === 0; });
        const ok = v.length === 5 && v.every(function (y) { return y % 1 === 0 && y >= 1 && y <= 5; }), tag = i.k + ':' + v.join('');
        if (ok && had[had.length - 1] !== tag && mine[mine.length - 1] !== tag && mine.length < (i.k === 'pre' ? 1 : 10)) { had.push(tag); add.push([now, who, i.k, '', '', ''].concat(v, [lang])); }
      }
    });
    x[4] = had.join(' ');
    if (isNew || add.length || link) es.getRange(isNew ? es.getLastRow() + 1 : at + 2, 1, 1, x.length).setValues([x]);
    if (add.length) { const s = ss.getSheetByName('Log'); s.getRange(s.getLastRow() + 1, 1, add.length, HEAD.Log.length).setValues(add); }
    SpreadsheetApp.flush();
    return out_({ ok: true, v: VERSION });
  } finally { lock.releaseLock(); }
}

/* All the arithmetic is here, with no Sheet calls, so that it can be tested. */
function compute_(classes, explorers, roster, log, circles, open, br, goal, quiet, now) {
  const seen = {}, st = [], named = {};
  const make = function (id, shown, name, group, joined) {
    const s = { reg: shown, name: name, group: group, branch: /^\d{12}$/.test(id) ? br[id.slice(6, 9)] || 'Other' : AWAITED, joined: joined, stops: {}, cross: {}, tried: {}, comp: {}, compAt: '', pre: null, post: null, last: '', lang: '' };
    seen[id] = s; st.push(s); return s;
  };
  roster.forEach(function (r) { named[reg_(r[0])] = r; });
  explorers.forEach(function (r) {
    const id = reg_(r[0]), n = named[id]; if (!id || seen[id]) return;
    const s = make(id, reg_(r[1]) || id, n ? n[1] : '', reg_(r[2]) || (n ? reg_(n[2]) : ''), true);
    s.last = r[3]; if (reg_(r[5])) seen[reg_(r[5])] = s;   // rows saved under the school number count for the linked register number
  });
  roster.forEach(function (r) { const id = reg_(r[0]); if (id && !seen[id]) make(id, id, r[1], reg_(r[2]), false); });
  log.forEach(function (r) {
    const s = seen[reg_(r[1])]; if (!s) return;
    s.joined = true; s.last = r[0]; s.lang = r[11];
    if (r[2] === 'stop' && !s.stops[r[3]]) s.stops[r[3]] = { score: Number(r[4]), max: Number(r[5]) };
    const o = String(r[2]).match(/^objective (\d) (before|after)$/), ck = o && o[1] + o[2];
    if (o && s.cross[ck] == null) s.cross[ck] = Number(r[4]);
    if (r[2] === 'tried') s.tried[r[3]] = true;
    const ph = String(r[2]).match(/^Inner Compass: (\w+)$/);
    if (ph) PHASES.forEach(function (x, i) { if (x[0] === ph[1]) { s.comp[(i + 1) + '' + r[3]] = true; s.compAt = r[0]; } });
    if (r[2] === 'pre' && !s.pre) s.pre = r.slice(6, 11).map(Number);
    if (r[2] === 'post') s.post = r.slice(6, 11).map(Number);
  });
  const done = function (s) { let c = 0; for (let n = 1; n <= open; n++) if (s.stops[n]) c++; return c; };
  st.forEach(function (s) { s.done = done(s); s.status = !s.joined ? 'Not joined' : s.done === 0 ? 'Joined, no stop yet' : s.done < open ? 'In progress' : 'Up to date'; });
  const mean = function (a) { return a.length ? a.reduce(function (x, y) { return x + y; }, 0) / a.length : null; };
  const stops = STOP_NAMES.slice(0, open).map(function (t, i) {
    const d = st.filter(function (s) { return s.stops[i + 1]; });
    return { n: i + 1, name: t, done: d.length, pct: st.length ? d.length / st.length : 0, check: mean(d.map(function (s) { return s.stops[i + 1].score / s.stops[i + 1].max; })) };
  });
  const pairs = st.filter(function (s) { return s.pre && s.post; });
  const both = pairs.length >= MIN_GROUP ? pairs : [];   // small groups are not shown, so no one can be identified
  const self = SELF.map(function (q, i) {
    const a = mean(both.map(function (s) { return s.pre[i]; })), b = mean(both.map(function (s) { return s.post[i]; }));
    return { q: q, pre: a, post: b, change: a == null ? null : b - a };
  });
  const size = {}; classes.forEach(function (c) { if (reg_(c[0]) && Number(c[2]) > 0) size[reg_(c[0])] = Number(c[2]); });
  const split = function (key) { const names = st.map(function (s) { return String(s[key] || 'Not set'); }).concat(key === 'group' ? classes.map(function (c) { return reg_(c[0]); }).filter(String) : []).filter(function (b, i, a) { return a.indexOf(b) === i; }).sort();
  return names.map(function (b) {
    const x = st.filter(function (s) { return String(s[key] || 'Not set') === b; });
    return { b: b, roll: key === 'group' && size[b] || x.length, joined: x.filter(function (s) { return s.joined; }).length, up: x.filter(function (s) { return s.done === open; }).length, avg: mean(x.filter(function (s) { return s.joined; }).map(function (s) { return s.done; })) };
  }); };
  const branch = split('branch'), batch = split('group'), roll = batch.reduce(function (a, b) { return a + b.roll; }, 0);
  stops.forEach(function (s) { s.pct = roll ? s.done / roll : 0; });
  const warn = [], codes = {}, cn = {};
  classes.forEach(function (c) {
    const n = reg_(c[0]), k = norm_(c[1]); if (!n) return;
    if (cn[n]) warn.push(n + ' is entered twice in Classes.'); cn[n] = 1;
    if (!k) warn.push(n + ' has no class code, so nobody can join it. Use the UHV menu, Make codes for new classes.');
    else if (codes[k]) warn.push(n + ' and ' + codes[k] + ' have the same class code. Change one.'); else codes[k] = n;
    if (!size[n]) warn.push(n + ' has no strength, so the count of students who have not joined is not known.');
  });
  batch.forEach(function (b) { if (size[b.b] && b.joined > size[b.b]) warn.push(b.b + ' has ' + b.joined + ' joined for a strength of ' + size[b.b] + '. Look for wrong numbers in Explorers.'); });
  const wait = st.filter(function (s) { return s.branch === AWAITED; }).length;
  if (wait) warn.push(wait + ' first-year student(s) have not yet linked a register number.');
  /* Share is out of all who joined, so silence never looks like success. Before and after compare the same students. */
  const inn = st.filter(function (s) { return s.joined; });
  const obj = OBJ.map(function (o, i) {
    const lv = function (w, min) { return function (s) { return s.cross[i + 1 + w] >= min; }; }, k = i + 1;
    const af = inn.filter(lv('after', 0)), two = af.filter(lv('before', 0)), few = af.length > 0 && af.length < MIN_GROUP;
    const share = inn.length ? af.filter(lv('after', 2)).length / inn.length : 0;
    return { name: k + '. ' + o[0], n: af.length, few: few, un: af.filter(lv('after', 1)).length, ap: af.filter(lv('after', 2)).length, share: share,
      tried: inn.filter(function (s) { for (let n = o[1]; n <= o[2]; n++) if (s.tried[n]) return true; return false; }).length,
      two: two.length, b: two.filter(lv('before', 2)).length, a: two.filter(lv('after', 2)).length };
  });
  /* Where to help: groups of at least MIN_GROUP, never a name or number, and at most three lines a class. */
  const look = function (x) {
    const w = [], inx = x.filter(function (s) { return s.joined; }), pc = function (a, b) { return Math.round(a / b * 100) + '%'; };
    if (inx.length < MIN_GROUP) return null;
    const gap = {}; let paused = 0;
    inx.forEach(function (s) {
      if (s.done === open || now - new Date(s.last) < quiet * 864e5) return;
      let n = 1; while (s.stops[n]) n++; paused++; gap[n] = (gap[n] || 0) + 1;
    });
    if (paused >= MIN_GROUP) {
      const n = Number(Object.keys(gap).sort(function (a, b) { return gap[b] - gap[a] || a - b; })[0]), many = gap[n] >= MIN_GROUP;
      w.push([paused + ' students have been quiet for ' + quiet + ' days or more.' + (many ? ' ' + gap[n] + ' of them have not done Stop ' + n + ', ' + STOP_NAMES[n - 1] : ''),
        many ? 'Hold the 10-minute circle for Stop ' + n + ', or send its message from the mentor page to the whole class group. Do not name who is quiet.' : 'Send a message from the mentor page to the whole class group. Do not name who is quiet.']);
    }
    let low = null;
    OBJ.forEach(function (o, i) {
      const af = inx.filter(function (s) { return s.cross[i + 1 + 'after'] >= 0; }), ap = af.filter(function (s) { return s.cross[i + 1 + 'after'] === 2; }).length;
      if (af.length >= MIN_GROUP && ap / af.length < goal && (!low || ap / af.length < low.v)) low = { v: ap / af.length, t: o[0], n: af.length, a: i + 1 };
    });
    if (low) w.push([low.a + '. ' + low.t + ': ' + pc(low.v, 1) + ' of the ' + low.n + ' who finished these stops reached "applied"', 'Hold the 15-minute online circle for this objective. The plan is on the mentor page.']);
    let hard = null;
    for (let n = 1; n <= open; n++) {
      const d = inx.filter(function (s) { return s.stops[n]; }), v = mean(d.map(function (s) { return s.stops[n].score / s.stops[n].max; }));
      if (d.length >= MIN_GROUP && v < .6 && (!hard || v < hard.v)) hard = { v: v, n: n };
    }
    if (hard) w.push(['Stop ' + hard.n + ', ' + STOP_NAMES[hard.n - 1] + ': ' + pc(hard.v, 1) + ' right on the first try', 'The idea may not be clear yet. Ask the class to explain it in their own words, with an example from home.']);
    const did = inx.filter(function (s) { return s.done > 0; }), tr = did.filter(function (s) { return Object.keys(s.tried).length > 0; }).length;
    if (did.length >= MIN_GROUP && tr / did.length < .3) w.push(['Fewer than 3 in 10 have marked a small action as tried', 'Share one small action of your own, and what happened. Then invite them to try one.']);
    return w.slice(0, 3);
  };
  const help = look(inn), helpClass = [];
  batch.forEach(function (b) {
    const w = look(st.filter(function (s) { return String(s.group || 'Not set') === b.b; }));
    if (!w) helpClass.push([b.b, b.joined ? 'Fewer than ' + MIN_GROUP + ' have joined, so it is too early to say' : 'Nobody has joined yet', 'Show the site once in class for five minutes, with the class code. Joining is optional.']);
    else if (!w.length) helpClass.push([b.b, 'Going well', 'Thank the class, and go on.']);
    else w.forEach(function (x, i) { helpClass.push([i ? '' : b.b, x[0], x[1]]); });
  });
  /* Inner Compass. Phases are open to every year, so there is no target and no "behind". */
  const cnt = function (s, i) { let c = 0; for (let m = 1; m <= 4; m++) if (s.comp[(i + 1) + '' + m]) c++; return c; };
  const small = function (n) { return n > 0 && n < MIN_GROUP ? 'fewer than ' + MIN_GROUP : n; };
  const sum = function (x) { return PHASES.map(function (p, i) { return { on: x.filter(function (s) { return cnt(s, i) > 0; }).length, all: x.filter(function (s) { return cnt(s, i) === 4; }).length }; }); };
  st.forEach(function (s) { s.phases = PHASES.map(function (p, i) { return cnt(s, i); }); });
  const comp = { any: inn.filter(function (s) { return s.phases.some(Boolean); }).length, every: inn.filter(function (s) { return s.phases.every(function (n) { return n === 4; }); }).length,
    phases: sum(inn).map(function (v, i) { return [PHASES[i][0], v.on, v.all].concat([1, 2, 3, 4].map(function (m) { return inn.filter(function (s) { return s.comp[(i + 1) + '' + m]; }).length; })); }),
    branch: branch.map(function (b) { return [b.b].concat(sum(inn.filter(function (s) { return String(s.branch || 'Not set') === b.b; })).map(function (v) { return v.all; })); }),
    batch: batch.map(function (b) { return [b.b].concat(sum(inn.filter(function (s) { return String(s.group || 'Not set') === b.b; })).map(function (v) { return v.all; })); }), stop: [] };
  PHASES.forEach(function (p, i) {
    const at = {};
    inn.forEach(function (s) {
      const c = s.phases[i]; if (!c || c === 4) return;
      let m = 1; while (s.comp[(i + 1) + '' + m]) m++;
      if (now - new Date(s.compAt) < (i === 2 && m > 2 ? Math.max(quiet, GROW_DAYS) : quiet) * 864e5) return;
      at[m] = (at[m] || 0) + 1;
    });
    Object.keys(at).forEach(function (m) { comp.stop.push([p[0], m + '. ' + p[1][m - 1], String(small(at[m]))]); });
  });
  const c = circles.filter(function (r) { return r[1]; });
  return { st: st, help: help, helpClass: helpClass, comp: comp, obj: obj, warn: warn, roll: roll, joined: st.filter(function (s) { return s.joined; }).length, up: st.filter(function (s) { return s.done === open; }).length,
    pre: st.filter(function (s) { return s.pre; }).length, post: st.filter(function (s) { return s.post; }).length, both: pairs.length, shown: both.length > 0, stops: stops, self: self, branch: branch, batch: batch,
    circles: { n: c.length, min: c.reduce(function (a, r) { return a + (Number(r[3]) || 0); }, 0), present: mean(c.filter(function (r) { return r[4] !== ''; }).map(function (r) { return Number(r[4]) || 0; })) } };
}

function put_(name, blocks) {
  const ss = SpreadsheetApp.getActive(); let s = ss.getSheetByName(name);
  if (!s) s = ss.insertSheet(name);
  s.getCharts().forEach(function (c) { s.removeChart(c); });
  s.clear();
  let row = 1; const at = {};
  blocks.forEach(function (b) {
    if (b.title) { s.getRange(row, 1).setValue(b.title).setFontWeight('bold').setFontSize(b.big ? 16 : 12); row++; }
    if (b.head) { s.getRange(row, 1, 1, b.head.length).setValues([b.head]).setFontWeight('bold').setBackground('#ffc629'); if (b.key) at[b.key] = { row: row, n: b.rows.length }; row++; }
    if (b.rows.length) {
      const r = s.getRange(row, 1, b.rows.length, b.rows[0].length);
      if (b.fmt) r.setNumberFormats(b.rows.map(function () { return b.fmt; }));
      r.setValues(b.rows); row += b.rows.length;
    }
    row++;
  });
  return { s: s, at: at };
}
const nz_ = function (v) { return v == null ? '' : v; };

function refresh() {
  const set = settings_(), open = Math.min(15, Math.max(1, Number(set['Open stops']) || 1));
  const now = new Date(), goal = Math.min(100, Math.max(1, Number(set['Target (%)']) || 60)) / 100, quiet = Math.max(1, Number(set['Quiet days']) || 7);
  const d = compute_(rows_('Classes'), rows_('Explorers'), rows_('Roster'), rows_('Log'), rows_('Circles'), open, branches_(set), goal, quiet, now);
  const stamp = Utilities.formatDate(now, 'Asia/Kolkata', 'dd MMM yyyy, HH:mm');
  const pct = function (a) { return d.roll ? a / d.roll : 0; };
  const nums = []; for (let n = 1; n <= open; n++) nums.push(n);

  const pr = put_('Progress', [{ head: ['Number', 'Name (only from Roster)', 'Branch', 'Class', 'Status', 'Stops done'].concat(nums.map(function (n) { return 'Stop ' + n; }), ['Start self-check', 'End self-check', 'Last activity'], PHASES.map(function (p) { return p[0] + ' (of 4)'; })),
    rows: d.st.map(function (s) { return [s.reg, s.name, s.branch, s.group, s.status, s.done].concat(nums.map(function (n) { return s.stops[n] ? 'Done' : ''; }), [s.pre ? 'Done' : '', s.post ? 'Done' : '', s.last], s.phases); }),
    fmt: ['@', '@', '@', '@', '@', '0'].concat(nums.map(function () { return '@'; }), ['@', '@', 'dd mmm yyyy, hh:mm'], PHASES.map(function () { return '0'; })) }]);
  pr.s.setFrozenRows(1);

  const people = { head: ['Students', 'Number', 'Share of roll'], fmt: ['@', '0', '0%'], rows: [['On roll', d.roll, d.roll ? 1 : 0], ['Joined the site', d.joined, pct(d.joined)], ['Not joined yet', Math.max(0, d.roll - d.joined), Math.max(0, pct(d.roll - d.joined))], ['Up to date with open stops', d.up, pct(d.up)], ['Start self-check done', d.pre, pct(d.pre)], ['End self-check done', d.post, pct(d.post)]] };
  const stops = { title: 'Stops', key: 'stops', head: ['Stop', 'Completed', 'Share of roll', 'Right on first try'], fmt: ['@', '0', '0%', '0%'], rows: d.stops.map(function (s) { return [s.n + '. ' + s.name, s.done, s.pct, nz_(s.check)]; }) };
  const branch = { title: 'Branches', head: ['Branch', 'Joined', 'Up to date', 'Average stops done'], fmt: ['@', '0', '0', '0.0'], rows: d.branch.map(function (b) { return [b.b, b.joined, b.up, nz_(b.avg)]; }) };
  const batch = { title: 'Classes', head: ['Class', 'Strength', 'Joined', 'Not joined', 'Up to date', 'Average stops done'], fmt: ['@', '0', '0', '0', '0', '0.0'], rows: d.batch.map(function (b) { return [b.b, b.roll, b.joined, Math.max(0, b.roll - b.joined), b.up, nz_(b.avg)]; }) };
  const warn = { title: 'Needs attention', rows: d.warn.length ? d.warn.map(function (w) { return [w]; }) : [['Nothing now.']] };
  const self = { title: 'Self-check, start and end (students who did both: ' + d.both + '; scale 1 to 5)' + (d.shown ? '' : ' - averages appear from ' + MIN_GROUP + ' students'), key: 'self', head: ['Statement', 'Start', 'End', 'Change'], fmt: ['@', '0.0', '0.0', '+0.0;-0.0;0.0'], rows: d.self.map(function (s) { return [s.q, nz_(s.pre), nz_(s.post), nz_(s.change)]; }) };
  const circ = { title: 'Class circles', head: ['Circles held', 'Minutes in all', 'Average present'], fmt: ['0', '0', '0.0'], rows: [[d.circles.n, d.circles.min, nz_(d.circles.present)]] };

  const obj = { title: 'Objectives: Crossroads after the stops, target ' + Math.round(goal * 100) + '% of joined students at "applied"', head: ['Objective', 'Answered', 'Understood', 'Applied', 'Applied, share of joined', 'Target', 'Tried a small action'], fmt: ['@', '@', '@', '@', '@', '@', '0'],
    rows: d.obj.map(function (o) { const f = function (v) { return o.few ? 'fewer than ' + MIN_GROUP : String(v); };
      return [o.name, String(o.n), f(o.un), f(o.ap), !o.n || o.few ? '' : Math.round(o.share * 100) + '%', !o.n ? 'No answers yet' : o.few ? 'Too early' : o.share >= goal ? 'Reached' : 'Not yet', o.tried]; }) };
  const move = { title: 'Before and after: the same students, number at "applied"', head: ['Objective', 'Answered both', 'Before', 'After'], fmt: ['@', '0', '@', '@'],
    rows: d.obj.map(function (o) { const ok = o.two >= MIN_GROUP; return [o.name, o.two, ok ? String(o.b) : '', ok ? String(o.a) : '']; }) };
  const names = PHASES.map(function (p) { return p[0]; }), five = names.map(function () { return '0'; });
  const c1 = { title: 'Inner Compass: ' + d.comp.any + ' of ' + d.joined + ' joined students have begun, ' + d.comp.every + ' have completed all five phases', head: ['Phase', 'Begun', 'All four missions', 'Mission 1', 'Mission 2', 'Mission 3', 'Mission 4'], fmt: ['@', '0', '0', '0', '0', '0', '0'], rows: d.comp.phases };
  const c2 = { title: 'Inner Compass by branch: students who completed each phase', head: ['Branch'].concat(names), fmt: ['@'].concat(five), rows: d.comp.branch };
  const c3 = { title: 'Inner Compass by class: students who completed each phase', head: ['Class'].concat(names), fmt: ['@'].concat(five), rows: d.comp.batch };
  const c4 = { title: 'Inner Compass: where students have stopped (quiet for ' + quiet + ' days; ' + GROW_DAYS + ' days while waiting for day 21)', head: ['Phase', 'Next mission', 'Students'], fmt: ['@', '@', '@'], rows: d.comp.stop.length ? d.comp.stop : [['Nobody now', '', '']] };
  const help = { title: 'Where to help (all classes together; each class is in the sheet "Where to help")', head: ['What we see', 'What may help'], fmt: ['@', '@'],
    rows: !d.help ? [['Too early: fewer than ' + MIN_GROUP + ' students have joined', '']] : d.help.length ? d.help : [['Going well', 'Thank the classes, and go on.']] };
  const wh = put_('Where to help', [{ title: 'Where to help', big: true, rows: [['Refreshed ' + stamp + '. For planning circles only, and not for marks or for comparing classes.']] },
    { head: ['Class', 'What we see', 'What may help'], fmt: ['@', '@', '@'], rows: d.helpClass },
    { rows: [['Mentor page: https://kcet-aipro.github.io/UHV-Saarathi/?c=kcet#mentor']] }]);
  [170, 430, 560].forEach(function (w, i) { wh.s.setColumnWidth(i + 1, w); });
  const db = put_('Dashboard', [{ title: 'UHV with Saarathi: dashboard', big: true, rows: [['Refreshed ' + stamp]] }, warn, help, people, obj, move, stops, batch, branch, self, c1, c4, c3, c2, circ]);
  const chart = function (key, cols, title, row) {
    const a = db.at[key];
    db.s.insertChart(db.s.newChart().asColumnChart().addRange(db.s.getRange(a.row, 1, a.n + 1, cols)).setNumHeaders(1).setPosition(row, 9, 0, 0).setOption('title', title).setOption('width', 620).setOption('height', 300).setOption('colors', ['#d93a2b', '#00798c']).setOption('vAxis', { minValue: 0 }).build());
  };
  chart('stops', 2, 'Students who completed each stop', 2);
  if (d.shown) chart('self', 3, 'Self-check, start and end', 18);

  const rp = put_('Report', [
    { title: 'Universal Human Values: participation report', big: true, rows: [[String(set.College || '')], [String(set.Cohort || '')], ['Prepared for: ' + String(set.Teacher || '')], ['Data as on ' + stamp]] },
    people, obj, move, stops, batch, branch, c1, c3, c2, circ, self,
    { title: 'How to read this', rows: [['"Understood": the student can tell outside pressure from their own view in a new situation. "Applied": they also choose a question and a reason that are their own.'], ['"Tried a small action" is what students themselves report.'], ['These show understanding and reported practice. They do not measure a student\'s values, and a change cannot be credited to the site alone.'], ['Inner Compass counts only completed missions. What a student wrote or chose is never received. Every phase is optional and open to every year, so a low number is not a failure.'], ['The self-check is the student\'s own view. A lower end score can mean more honest self-observation.'], ['No individual student is named in this report.']] }]);
  rp.s.setHiddenGridlines(true);
  [db.s, rp.s].forEach(function (s) { s.setColumnWidth(1, 430); });
}
