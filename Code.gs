/* UHV with Saarathi: tracking register, dashboard and report.
   Paste into Extensions > Apps Script of a blank Google Sheet, save, then run "setup" once.
   Stored: register number, stops completed, first-try check score, self-check scores, language.
   Never stored: story choices, sorting answers, notes, or anything typed to Saarathi. */

const STOP_NAMES = ['Who is beside me?', 'Where am I really going?', 'What holds life steady?', 'Thrill or happiness?',
  "My needs, my body's needs", 'Whose voice is in my head?', 'Caring for my body', 'Can I trust you?', 'Pause, then answer',
  'Seeing the other rightly', 'Better with, not better than', 'My part in society', 'My part in nature', 'Joining the dots', 'Then and now'];
const SELF = ['I can tell what I truly accept from what others push on me', 'I know what I want my studies to lead to',
  'When I am upset, I pause before I speak', 'I listen to people until they finish', 'I did one useful thing for others or nature this week'];
const MIN_GROUP = 5;   // averages of the self-check appear only when at least this many students did both
const BRANCH = { '103': 'Civil', '104': 'CSE', '105': 'EEE', '114': 'Mechanical', '205': 'IT' };
const HEAD = {
  Settings: ['Setting', 'Value', 'Note'],
  Roster: ['Register number', 'Name', 'Batch (B1, B2...)'],
  Log: ['Received', 'Register number', 'Item', 'Stop', 'Score', 'Out of', 'S1', 'S2', 'S3', 'S4', 'S5', 'Language'],
  Circles: ['Date', 'Session (Opening, Weekly, Listening lab, Closing)', 'Batch', 'Minutes', 'Present', 'Teacher', 'What we noticed (no names)'],
};

function onOpen() {
  SpreadsheetApp.getUi().createMenu('UHV')
    .addItem('Refresh dashboard and report', 'refresh')
    .addItem('Refresh automatically every hour', 'hourly')
    .addItem('Set up missing sheets', 'setup').addToUi();
}

function setup() {
  const ss = SpreadsheetApp.getActive();
  Object.keys(HEAD).forEach(function (n) {
    if (ss.getSheetByName(n)) return;
    const s = ss.insertSheet(n), h = HEAD[n];
    s.getRange(1, 1, 1, h.length).setValues([h]).setFontWeight('bold').setBackground('#ffc629');
    s.setFrozenRows(1);
    if (n === 'Roster') s.getRange('A2:A').setNumberFormat('@');
    if (n === 'Log') s.getRange('B2:B').setNumberFormat('@');
    if (n === 'Settings') s.getRange(2, 1, 4, 3).setValues([
      ['Class code', '', 'Type a code and tell it to the class. Sign-in stays closed while this is empty.'],
      ['Open stops', 3, 'How many stops are open on the site now'],
      ['Cohort', 'Pilot, January to March 2027', 'Printed on the report'],
      ['Teacher', 'Dr. S. Karthikeyan', 'Printed on the report']]);
  });
  refresh();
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

function doGet() { return out_({ ok: true, service: 'UHV tracking' }); }

function doPost(e) {
  let p;
  try { p = JSON.parse(e.postData.contents); } catch (x) { return out_({ ok: false, error: 'format' }); }
  if (!p || typeof p !== 'object') return out_({ ok: false, error: 'format' });
  const reg = reg_(p.reg), code = String(settings_()['Class code'] || '').trim().toLowerCase();
  if (!code || String(p.code || '').trim().toLowerCase() !== code) return out_({ ok: false, error: 'code' });
  if (!/^\d{12}$/.test(reg) || !rows_('Roster').some(function (r) { return reg_(r[0]) === reg; })) return out_({ ok: false, error: 'reg' });
  const lang = ['English', 'Tamil', 'Thanglish'][p.lang] || 'English', now = new Date();
  const lock = LockService.getScriptLock();
  try { lock.waitLock(20000); } catch (x) { return out_({ ok: false, error: 'busy' }); }
  try {
    const mine = rows_('Log').filter(function (r) { return reg_(r[1]) === reg; });
    const has = function (k, n) { return mine.some(function (r) { return r[2] === k && (n == null || Number(r[3]) === n); }); };
    const add = [];
    if (!has('join')) add.push([now, reg, 'join', '', '', '', '', '', '', '', '', lang]);
    (Array.isArray(p.items) ? p.items.slice(0, 20) : []).forEach(function (i) {
      if (!i) return;
      if (i.k === 'stop') {
        const n = Number(i.n), max = Number(i.max), sc = Number(i.score);
        const ok = n % 1 === 0 && n >= 1 && n <= 15 && max % 1 === 0 && max >= 1 && max <= 10 && sc % 1 === 0 && sc >= 0 && sc <= max;
        const dup = add.some(function (a) { return a[2] === 'stop' && a[3] === n; });
        if (ok && !dup && !has('stop', n)) add.push([now, reg, 'stop', n, sc, max, '', '', '', '', '', lang]);
      } else if (i.k === 'pre' || i.k === 'post') {
        const v = Array.isArray(i.v) ? i.v.map(Number) : [];
        const ok = v.length === 5 && v.every(function (x) { return x % 1 === 0 && x >= 1 && x <= 5; });
        const last = mine.filter(function (r) { return r[2] === i.k; }).pop();
        const same = last && last.slice(6, 11).map(Number).join() === v.join();
        if (ok && !same && !(i.k === 'pre' && last) && mine.length < 60) add.push([now, reg, i.k, '', '', ''].concat(v, [lang]));
      }
    });
    if (add.length) {
      const s = SpreadsheetApp.getActive().getSheetByName('Log');
      s.getRange(s.getLastRow() + 1, 1, add.length, HEAD.Log.length).setValues(add);
    }
    return out_({ ok: true });
  } finally { lock.releaseLock(); }
}

/* All the arithmetic is here, with no Sheet calls, so that it can be tested. */
function compute_(roster, log, circles, open) {
  const seen = {}, st = [];
  roster.forEach(function (r) {
    const reg = reg_(r[0]); if (!reg || seen[reg]) return;
    seen[reg] = { reg: reg, name: r[1], group: r[2], branch: BRANCH[reg.slice(6, 9)] || 'Other', joined: false, stops: {}, pre: null, post: null, last: '', lang: '' };
    st.push(seen[reg]);
  });
  log.forEach(function (r) {
    const s = seen[reg_(r[1])]; if (!s) return;
    s.joined = true; s.last = r[0]; s.lang = r[11];
    if (r[2] === 'stop' && !s.stops[r[3]]) s.stops[r[3]] = { score: Number(r[4]), max: Number(r[5]) };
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
  const split = function (key) { const names = st.map(function (s) { return String(s[key] || 'Not set'); }).filter(function (b, i, a) { return a.indexOf(b) === i; }).sort();
  return names.map(function (b) {
    const x = st.filter(function (s) { return String(s[key] || 'Not set') === b; });
    return { b: b, roll: x.length, joined: x.filter(function (s) { return s.joined; }).length, up: x.filter(function (s) { return s.done === open; }).length, avg: mean(x.map(function (s) { return s.done; })) };
  }); };
  const branch = split('branch'), batch = split('group');
  const c = circles.filter(function (r) { return r[1]; });
  return { st: st, roll: st.length, joined: st.filter(function (s) { return s.joined; }).length, up: st.filter(function (s) { return s.done === open; }).length,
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
  const d = compute_(rows_('Roster'), rows_('Log'), rows_('Circles'), open), now = new Date();
  const stamp = Utilities.formatDate(now, 'Asia/Kolkata', 'dd MMM yyyy, HH:mm');
  const pct = function (a) { return d.roll ? a / d.roll : 0; };
  const nums = []; for (let n = 1; n <= open; n++) nums.push(n);

  const pr = put_('Progress', [{ head: ['Register number', 'Name', 'Branch', 'Batch', 'Status', 'Stops done'].concat(nums.map(function (n) { return 'Stop ' + n; }), ['Start self-check', 'End self-check', 'Last activity']),
    rows: d.st.map(function (s) { return [s.reg, s.name, s.branch, s.group, s.status, s.done].concat(nums.map(function (n) { return s.stops[n] ? 'Done' : ''; }), [s.pre ? 'Done' : '', s.post ? 'Done' : '', s.last]); }),
    fmt: ['@', '@', '@', '@', '@', '0'].concat(nums.map(function () { return '@'; }), ['@', '@', 'dd mmm yyyy, hh:mm']) }]);
  pr.s.setFrozenRows(1);

  const people = { head: ['Students', 'Number', 'Share of roll'], fmt: ['@', '0', '0%'], rows: [['On roll', d.roll, d.roll ? 1 : 0], ['Joined the site', d.joined, pct(d.joined)], ['Up to date with open stops', d.up, pct(d.up)], ['Start self-check done', d.pre, pct(d.pre)], ['End self-check done', d.post, pct(d.post)]] };
  const stops = { title: 'Stops', key: 'stops', head: ['Stop', 'Completed', 'Share of roll', 'Right on first try'], fmt: ['@', '0', '0%', '0%'], rows: d.stops.map(function (s) { return [s.n + '. ' + s.name, s.done, s.pct, nz_(s.check)]; }) };
  const branch = { title: 'Branches', head: ['Branch', 'On roll', 'Joined', 'Up to date', 'Average stops done'], fmt: ['@', '0', '0', '0', '0.0'], rows: d.branch.map(function (b) { return [b.b, b.roll, b.joined, b.up, nz_(b.avg)]; }) };
  const batch = Object.assign({}, branch, { title: 'Batches', head: ['Batch'].concat(branch.head.slice(1)), rows: d.batch.map(function (b) { return [b.b, b.roll, b.joined, b.up, nz_(b.avg)]; }) });
  const self = { title: 'Self-check, start and end (students who did both: ' + d.both + '; scale 1 to 5)' + (d.shown ? '' : ' - averages appear from ' + MIN_GROUP + ' students'), key: 'self', head: ['Statement', 'Start', 'End', 'Change'], fmt: ['@', '0.0', '0.0', '+0.0;-0.0;0.0'], rows: d.self.map(function (s) { return [s.q, nz_(s.pre), nz_(s.post), nz_(s.change)]; }) };
  const circ = { title: 'Class circles', head: ['Circles held', 'Minutes in all', 'Average present'], fmt: ['0', '0', '0.0'], rows: [[d.circles.n, d.circles.min, nz_(d.circles.present)]] };

  const db = put_('Dashboard', [{ title: 'UHV with Saarathi: dashboard', big: true, rows: [['Refreshed ' + stamp]] }, people, stops, batch, branch, self, circ]);
  const chart = function (key, cols, title, row) {
    const a = db.at[key];
    db.s.insertChart(db.s.newChart().asColumnChart().addRange(db.s.getRange(a.row, 1, a.n + 1, cols)).setNumHeaders(1).setPosition(row, 7, 0, 0).setOption('title', title).setOption('width', 620).setOption('height', 300).setOption('colors', ['#d93a2b', '#00798c']).setOption('vAxis', { minValue: 0 }).build());
  };
  chart('stops', 2, 'Students who completed each stop', 2);
  if (d.shown) chart('self', 3, 'Self-check, start and end', 18);

  const obj = [['Explore oneself', 1, 4], ['Harmony in myself', 5, 7], ['Harmony in the family', 8, 11], ['Society and nature', 12, 15]].map(function (o) {
    const x = d.stops.filter(function (s) { return s.n >= o[1] && s.n <= o[2]; });
    return [o[0], 'Stops ' + o[1] + ' to ' + o[2], x.length ? x.length + ' of ' + (o[2] - o[1] + 1) + ' open' : 'Not open yet', x.length ? x.reduce(function (a, s) { return a + s.pct; }, 0) / x.length : ''];
  });
  const rp = put_('Report', [
    { title: 'Universal Human Values: participation report', big: true, rows: [['Krishnasamy College of Engineering & Technology, Cuddalore'], [String(set.Cohort || '')], ['Prepared for: ' + String(set.Teacher || '')], ['Data as on ' + stamp]] },
    people, { title: 'Objectives', head: ['Objective', 'Stops', 'Status', 'Average completion'], fmt: ['@', '@', '@', '0%'], rows: obj }, stops, batch, branch, circ, self,
    { title: 'How to read this', rows: [['Completion shows participation. It does not measure a student\'s values.'], ['The self-check is the student\'s own view. A lower end score can mean more honest self-observation.'], ['No individual student is named in this report.']] }]);
  rp.s.setHiddenGridlines(true);
  [db.s, rp.s].forEach(function (s) { s.setColumnWidth(1, 430); });
}
