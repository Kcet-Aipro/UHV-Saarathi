/* The daily pause (#pause): one or three quiet minutes. Secular and optional. Nothing here is sent to a teacher.
   It is a rest for the mind, not a treatment. Every text is [English, Tamil, Thanglish]. */
const PZ = {
  taReviewed: true, // approved 2 Jan 2027
  t: ["The daily pause", "தினசரி அமைதி", "Daily pause"], s: ["The bus stops for a few minutes, and nobody needs anything from you.", "பேருந்து சில நிமிடங்கள் நிற்கிறது. யாருக்கும் உங்களிடமிருந்து எதுவும் தேவையில்லை.", "Bus கொஞ்ச நிமிஷம் நிக்குது. யாருக்கும் உங்ககிட்ட இருந்து எதுவும் வேண்டாம்."],
  why: ["A lake shows the sky only when its water is still. In three quiet minutes you can see what is really going on inside, before the day decides for you.", "நீர் அசையாதபோதுதான் ஏரியில் வானம் தெரியும். மூன்று நிமிட அமைதியில், உள்ளே உண்மையில் என்ன நடக்கிறது என்று பார்க்கலாம், நாள் உங்களுக்காக முடிவு செய்யும் முன்.", "தண்ணி அசையாம இருந்தாதான் ஏரியில வானம் தெரியும். மூணு நிமிஷ அமைதியில, உள்ள உண்மையா என்ன நடக்குதுன்னு பார்க்கலாம், நாள் உங்களுக்காக decide பண்றதுக்கு முன்னாடி."],
  q1: ["What will you rest on?", "எதில் கவனம் வைப்பீர்கள்?", "எதுல கவனம் வைப்பீங்க?"],
  way: [["My breath", "என் மூச்சு", "என் மூச்சு"], ["Sounds around me", "என்னைச் சுற்றியுள்ள ஒலிகள்", "சுத்தி இருக்கிற sounds"], ["My feet on the floor", "தரையில் என் பாதங்கள்", "தரையில என் பாதம்"]],
  q2: ["How long?", "எவ்வளவு நேரம்?", "எவ்ளோ நேரம்?"], len: [["1 minute", "1 நிமிடம்", "1 நிமிஷம்"], ["3 minutes", "3 நிமிடங்கள்", "3 நிமிஷம்"]],
  eyes: ["Keep your eyes open and rest them on the lamp, or close them softly. Both are fine.", "கண்களைத் திறந்து விளக்கில் வைத்திருக்கலாம், அல்லது மென்மையாக மூடலாம். இரண்டும் சரி.", "கண்ணை open-ஆ விளக்குல வைக்கலாம், இல்ல மெதுவா மூடலாம். ரெண்டும் ok."],
  safe: ["Sit somewhere safe, never while riding or driving. If sitting quietly makes you uneasy, stop, look around and move. That is all right. This is a rest, not a treatment.", "பாதுகாப்பான இடத்தில் அமருங்கள், வண்டி ஓட்டும்போது ஒருபோதும் வேண்டாம். அமைதியாக இருப்பது சங்கடமாக இருந்தால், நிறுத்தி, சுற்றிப் பார்த்து, எழுந்து நடங்கள். அது பரவாயில்லை. இது ஓய்வு, சிகிச்சை அல்ல.", "Safe-ஆன இடத்துல உட்காருங்க, வண்டி ஓட்டும்போது எப்பவும் வேண்டாம். அமைதியா இருக்கிறது uneasy-யா இருந்தா, நிறுத்திட்டு, சுத்தி பார்த்து, எழுந்து நடங்க. அது ok தான். இது rest, treatment இல்ல."],
  voice: ["Read the words aloud", "சொற்களை உரக்கப் படி", "Words-ஐ சத்தமா படி"], go: ["Begin", "தொடங்கு", "Start"], stop: ["Stop now", "இப்போதே நிறுத்து", "இப்பவே stop"], left: ["left", "மீதம்", "மீதி"],
  /* words shown in turn, spread over the whole pause */
  cue: [
    [["Sit as you like. Let your shoulders drop.", "விருப்பம்போல் அமருங்கள். தோள்களைத் தளர விடுங்கள்.", "உங்க இஷ்டம் போல உட்காருங்க. தோளை loose-ஆ விடுங்க."], ["Breathe as you normally do. No need to change it.", "வழக்கம்போல் மூச்சு விடுங்கள். மாற்ற வேண்டியதில்லை.", "எப்பவும் போல மூச்சு விடுங்க. மாத்த வேண்டாம்."], ["Feel the air come in, and go out.", "காற்று உள்ளே வருவதையும் வெளியே போவதையும் உணருங்கள்.", "காத்து உள்ள வர்றதையும் வெளிய போறதையும் feel பண்ணுங்க."], ["A thought came? That happens to everyone. Come back to the breath.", "ஓர் எண்ணம் வந்ததா? எல்லோருக்கும் நடக்கும். மூச்சுக்குத் திரும்புங்கள்.", "ஒரு thought வந்துச்சா? எல்லாருக்கும் நடக்கும். மூச்சுக்கு திரும்புங்க."], ["Stay a little longer. Nothing to achieve.", "இன்னும் சிறிது நேரம். சாதிக்க எதுவும் இல்லை.", "இன்னும் கொஞ்ச நேரம். சாதிக்க எதுவும் இல்ல."], ["Slowly look around. You are back.", "மெதுவாகச் சுற்றிப் பாருங்கள். திரும்பி வந்துவிட்டீர்கள்.", "மெதுவா சுத்தி பாருங்க. திரும்பி வந்துட்டீங்க."]],
    [["Sit as you like. Let your shoulders drop.", "விருப்பம்போல் அமருங்கள். தோள்களைத் தளர விடுங்கள்.", "உங்க இஷ்டம் போல உட்காருங்க. தோளை loose-ஆ விடுங்க."], ["Listen to the farthest sound you can hear.", "உங்களுக்குக் கேட்கும் மிகத் தொலைவான ஒலியைக் கேளுங்கள்.", "உங்களுக்கு கேட்கிற ரொம்ப தூரமான sound-ஐ கேளுங்க."], ["Now the nearest one.", "இப்போது மிக அருகில் உள்ள ஒலி.", "இப்போ ரொம்ப பக்கத்துல இருக்கிற sound."], ["Good sound, bad sound: leave the names. Only listen.", "நல்ல ஒலி, கெட்ட ஒலி என்ற பெயர்களை விடுங்கள். கேட்க மட்டும் செய்யுங்கள்.", "நல்ல sound, கெட்ட sound-ங்கிற பேரை விடுங்க. கேட்க மட்டும் செய்யுங்க."], ["Is there a gap between two sounds? Rest there.", "இரண்டு ஒலிகளுக்கு நடுவே இடைவெளி உண்டா? அங்கே இளைப்பாறுங்கள்.", "ரெண்டு sound-க்கு நடுவுல gap இருக்கா? அங்க rest எடுங்க."], ["Slowly look around. You are back.", "மெதுவாகச் சுற்றிப் பாருங்கள். திரும்பி வந்துவிட்டீர்கள்.", "மெதுவா சுத்தி பாருங்க. திரும்பி வந்துட்டீங்க."]],
    [["Put both feet flat on the floor.", "இரு பாதங்களையும் தரையில் பதியுங்கள்.", "ரெண்டு பாதத்தையும் தரையில வைங்க."], ["Is the floor cool or warm?", "தரை குளிர்ச்சியா, வெதுவெதுப்பா?", "தரை cool-ஆ, warm-ஆ?"], ["Press your toes down. Now let them go.", "கால்விரல்களை அழுத்துங்கள். இப்போது தளர விடுங்கள்.", "கால் விரலை அழுத்துங்க. இப்போ loose-ஆ விடுங்க."], ["The ground is holding you. You need not hold everything.", "நிலம் உங்களைத் தாங்குகிறது. எல்லாவற்றையும் நீங்களே தாங்க வேண்டியதில்லை.", "நிலம் உங்களை தாங்குது. எல்லாத்தையும் நீங்களே தாங்க வேண்டியதில்ல."], ["If the mind runs off, come back to your feet.", "மனம் ஓடினால், பாதங்களுக்குத் திரும்புங்கள்.", "மனசு ஓடினா, பாதத்துக்கு திரும்புங்க."], ["Slowly look around. You are back.", "மெதுவாகச் சுற்றிப் பாருங்கள். திரும்பி வந்துவிட்டீர்கள்.", "மெதுவா சுத்தி பாருங்க. திரும்பி வந்துட்டீங்க."]]
  ],
  aft: ["What do you notice now?", "இப்போது என்ன கவனிக்கிறீர்கள்?", "இப்போ என்ன கவனிக்கிறீங்க?"],
  feel: [["Calmer", "அமைதியாக இருக்கிறது", "Calm-ஆ இருக்கு"], ["The same", "அப்படியேதான்", "அப்படியேதான்"], ["Restless", "அலைபாய்கிறது", "Restless-ஆ இருக்கு"], ["Something heavy came up", "ஏதோ கனமானது மேலே வந்தது", "ஏதோ heavy-யா தோணுச்சு"]],
  ans: [["Good. Carry a little of it to the next person you meet.", "நன்று. அடுத்து சந்திப்பவரிடம் அதில் சிறிதை எடுத்துச் செல்லுங்கள்.", "Super. அடுத்து பார்க்கிறவங்ககிட்ட அதுல கொஞ்சம் எடுத்துட்டுப் போங்க."], ["That is fine too. You noticed, and noticing was the whole work.", "அதுவும் சரி. நீங்கள் கவனித்தீர்கள். கவனிப்பதே முழு வேலை.", "அதுவும் ok. நீங்க கவனிச்சீங்க. கவனிக்கிறதுதான் முழு வேலை."], ["Seeing that the mind is restless is already seeing. Try the feet or the sounds next time, or just one minute.", "மனம் அலைபாய்வதைக் காண்பதே ஒரு காணல்தான். அடுத்த முறை பாதங்களை அல்லது ஒலிகளை முயலுங்கள், அல்லது ஒரே ஒரு நிமிடம்.", "மனசு அலையுதுன்னு பார்க்கிறதே ஒரு பார்வைதான். Next time பாதம் இல்ல sounds try பண்ணுங்க, இல்ல ஒரே ஒரு நிமிஷம்."], ["Quiet can bring up what we were carrying. You do not have to sit with it alone. Talking to a person helps more than another pause today.", "நாம் சுமந்துகொண்டிருப்பதை அமைதி மேலே கொண்டுவரலாம். அதனுடன் தனியாக இருக்க வேண்டியதில்லை. இன்று இன்னொரு அமைதியைவிட, ஒருவரிடம் பேசுவது அதிகம் உதவும்.", "நாம சுமந்துட்டு இருந்ததை அமைதி மேல கொண்டு வரலாம். அதோட தனியா இருக்க வேண்டாம். இன்னைக்கு இன்னொரு pause-ஐ விட, ஒருத்தர்கிட்ட பேசுறது அதிகம் help பண்ணும்."]],
  person: ["Talk to a person", "ஒருவரிடம் பேசுங்கள்", "ஒருத்தர்கிட்ட பேசுங்க"],
  wk: ["Lamps of this week", "இந்த வாரத்தின் விளக்குகள்", "இந்த week-ஓட விளக்குகள்"], wkS: ["One lamp for each day you paused. A missed day is only a missed day. Begin again.", "அமைதியாக இருந்த ஒவ்வொரு நாளுக்கும் ஒரு விளக்கு. தவறிய நாள், தவறிய நாள் மட்டுமே. மீண்டும் தொடங்குங்கள்.", "Pause எடுத்த ஒவ்வொரு நாளுக்கும் ஒரு விளக்கு. Miss ஆன நாள், miss ஆன நாள் மட்டும்தான். மறுபடி start பண்ணுங்க."],
  dn: [["Mon", "திங்", "Mon"], ["Tue", "செவ்", "Tue"], ["Wed", "புத", "Wed"], ["Thu", "வியா", "Thu"], ["Fri", "வெள்", "Fri"], ["Sat", "சனி", "Sat"], ["Sun", "ஞாயி", "Sun"]],
  more: ["Pause again", "மீண்டும் அமைதி", "மறுபடி pause"], comp: ["Inner Compass", "உள் திசைகாட்டி", "Inner Compass"], early: ["You stopped when you needed to. That is also listening to yourself.", "தேவைப்பட்டபோது நிறுத்தினீர்கள். அதுவும் உங்களை நீங்களே கேட்பதுதான்.", "தேவைப்பட்டப்போ நிறுத்திட்டீங்க. அதுவும் உங்களை நீங்களே கேட்கிறதுதான்."]
};
const PZS = { k: "set", feel: null, run: null }; // this visit only
const pzMe = () => { const S = APP.S; return S.ps = S.ps || { way: 0, len: 1, voice: false, days: [] }; };
const pzDate = d => [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-");
/* An oil lamp by still water. The flame swells and settles slowly; with reduced motion it stays steady. */
const pzLamp = on => `<svg class="lampart ${on ? "lit" : ""}" viewBox="0 0 400 300" aria-hidden="true"><defs><radialGradient id="pzg"><stop offset="0" stop-color="#ffd95e" stop-opacity=".75"/><stop offset="1" stop-color="#ffd95e" stop-opacity="0"/></radialGradient></defs><path d="M0 214h400v86H0z" fill="#0e4a5c"/><circle class="glow" cx="200" cy="112" r="106" fill="url(#pzg)"/><g stroke="#ffc629" stroke-width="4" stroke-linecap="round" opacity=".55"><path d="M150 238h100M168 256h64M182 274h36"/></g><path d="M140 168q60 44 120 0l24-16q-8 54-62 58h-44q-54-4-62-58z" fill="#b87a1e"/><path d="M140 168q60 20 120 0-60 44-120 0z" fill="#7a4a12"/><path d="M184 208h32l12 18h-56z" fill="#935f14"/><path d="M198 176v-22h5v22z" fill="#fff1cf"/><g class="flame"><path d="M200 62q34 46 20 76-8 18-20 18t-20-18q-12-30 20-76z" fill="#ff8a3d"/><path d="M200 94q18 26 10 46-4 10-10 10t-10-10q-7-18 10-46z" fill="#ffe98a"/></g></svg>`;
function pzWeek() {
  const L = APP.L, have = pzMe().days, d = new Date(); d.setDate(d.getDate() - (d.getDay() + 6) % 7);
  return `<div class="pzwk" role="img" aria-label="${have.length} ${L(PZ.wk)}">${PZ.dn.map(n => { const y = have.includes(pzDate(d)); d.setDate(d.getDate() + 1); return `<span class="${y ? "y" : ""}"><svg viewBox="0 0 40 46"><path d="M20 4q11 15 6 24-3 5-6 5t-6-5q-5-9 6-24z" fill="${y ? "#ffc629" : "none"}" stroke="${y ? "#ff8a3d" : "currentColor"}" stroke-width="2"/><path d="M6 32q14 9 28 0-2 11-14 11T6 32z" fill="${y ? "#b87a1e" : "none"}" stroke="currentColor" stroke-width="2"/></svg>${L(n)}</span>`; }).join("")}</div>`;
}
function pausePage() {
  const L = APP.L, m = pzMe(), pick = (k, list, v) => `<div class="row">${list.map((t, i) => `<button data-pz="${k}" data-x="${i}" aria-pressed="${v === i}">${L(t)}</button>`).join("")}</div>`;
  const body = PZS.k === "run" ? `<p class="pzcue" id="pz-cue" aria-live="polite"></p><p id="pz-left"></p><button data-pz="stop">${L(PZ.stop)}</button>`
    : PZS.k === "set" ? `<h1>${L(PZ.t)}</h1><p>${L(PZ.s)}</p>${APP.S.lang && !PZ.taReviewed ? `<p class="small">${L(APP.T.draft)}</p>` : ""}<h3>${L(PZ.q1)}</h3>${pick("way", PZ.way, m.way)}<h3>${L(PZ.q2)}</h3>${pick("len", PZ.len, m.len)}<p><label><input type="checkbox" id="pz-v" ${m.voice ? "checked" : ""}> ${L(PZ.voice)}</label></p><p>${L(PZ.eyes)}</p><button class="go" data-pz="go">${L(PZ.go)}</button>`
    : `<h1 tabindex="-1">${L(PZ.aft)}</h1>${PZS.k === "early" ? `<p>${L(PZ.early)}</p>` : ""}${pick("feel", PZ.feel, PZS.feel)}${PZS.feel != null ? `<p class="pzans" role="status">${L(PZ.ans[PZS.feel])}</p>` : ""}<div class="row">${PZS.feel === 3 ? `<button class="go" data-human>${L(PZ.person)}</button>` : `<button data-pz="set">${L(PZ.more)}</button>`}<a class="btn" href="#compass">${L(PZ.comp)}</a></div>`;
  return `<section class="pz"><div class="in"><div>${body}</div>${pzLamp(PZS.k === "run")}</div></section>` + (PZS.k === "run" ? "" : `<section class="band"><div class="in"><h2>${L(PZ.wk)}</h2>${pzWeek()}<p>${L(PZ.wkS)}</p></div></section><section class="band sea"><div class="in">${`<div class="say">${GUIDE}<p>${L(PZ.why)}</p></div>`}<p class="small">${L(PZ.safe)}</p></div></section>`);
}
function pzEnd(k) {
  const r = PZS.run; if (!r) return; clearInterval(r.t); PZS.run = null; if (window.speechSynthesis) speechSynthesis.cancel(); if (r.lock) r.lock.then(l => l && l.release()).catch(() => {});
  if (k === "after") { const m = pzMe(), d = pzDate(new Date()); if (!m.days.includes(d)) m.days = m.days.concat(d).slice(-60); APP.save(); }
  PZS.k = k; PZS.feel = null;
}
function pzTick() {
  const r = PZS.run; if (!r) return;
  if (location.hash !== "#pause") return pzEnd("set");
  const L = APP.L, m = pzMe(), went = (Date.now() - r.at) / 1000, left = Math.max(0, Math.ceil(r.sec - went)), c = PZ.cue[m.way];
  const last = 8, i = left <= last ? c.length - 1 : Math.min(c.length - 2, Math.floor(went / ((r.sec - last) / (c.length - 1)))), el = APP.$("#pz-cue"), key = i + "-" + APP.S.lang;
  if (!el) return;
  if (el.dataset.k !== key) {
    el.dataset.k = key; el.textContent = L(c[i]);
    if (m.voice && window.speechSynthesis) { speechSynthesis.cancel(); const want = APP.S.lang ? "ta" : "en", v = speechSynthesis.getVoices().find(v => v.lang.toLowerCase().startsWith(want)); if (v) { const u = new SpeechSynthesisUtterance(L(c[i])); u.lang = want + "-IN"; u.voice = v; u.rate = .8; speechSynthesis.speak(u); } }
  }
  APP.$("#pz-left").textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")} ${L(PZ.left)}`;
  if (!left) { pzEnd("after"); APP.render(true); const h = APP.$(".pz h1"); if (h) h.focus({ preventScroll: true }); }
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-pz]"); if (!b) return;
  const m = pzMe(), k = b.dataset.pz, x = +b.dataset.x;
  if (k === "way" || k === "len") m[k] = x;
  else if (k === "feel") PZS.feel = x;
  else if (k === "set") { PZS.k = "set"; PZS.feel = null; }
  else if (k === "stop") pzEnd("early");
  else if (k === "go") { PZS.k = "run"; PZS.run = { at: Date.now(), sec: [60, 180][m.len] }; try { if (navigator.wakeLock) PZS.run.lock = navigator.wakeLock.request("screen").catch(() => null); } catch (x) {} }
  APP.save(); APP.render(k === "go" || k === "stop" || k === "set");
  if (k === "go") { pzTick(); PZS.run.t = setInterval(pzTick, 500); APP.$("[data-pz=stop]").focus({ preventScroll: true }); }
  else { const f = APP.$(k === "way" || k === "len" || k === "feel" ? `[data-pz=${k}][data-x="${x}"]` : "[data-pz]"); if (f) f.focus({ preventScroll: true }); }
});
document.addEventListener("change", e => { if (e.target.id === "pz-v") { pzMe().voice = e.target.checked; APP.save(); } });
