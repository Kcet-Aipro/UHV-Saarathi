/* Ask further: builds a ready prompt about a stop, which a person may copy into an AI app of their own.
   Nothing is sent from this site, and there is no box for personal writing.
   config.js askFurther: "teachers" = only by the link #further, "all" = also shown after a stop is finished, "" = off. */
const FU = {
  t: ["Ask further", "மேலும் கேளுங்கள்", "இன்னும் கேளுங்க"],
  s: ["Take one idea to an AI app that you already use. Choose a stop and one kind of help. We write the prompt, and you copy it.", "நீங்கள் ஏற்கெனவே பயன்படுத்தும் ஓர் AI செயலியிடம் ஒரு கருத்தை எடுத்துச் செல்லுங்கள். ஒரு நிறுத்தத்தையும் ஒரு வகை உதவியையும் தேர்ந்தெடுங்கள். கேள்வியை நாங்கள் எழுதுகிறோம், நீங்கள் நகலெடுங்கள்.", "நீங்க ஏற்கெனவே use பண்ற ஒரு AI app-கிட்ட ஒரு idea-வை எடுத்துட்டு போங்க. ஒரு stop-ஐயும் ஒரு வகை help-ஐயும் choose பண்ணுங்க. Prompt-ஐ நாங்க எழுதுறோம், நீங்க copy பண்ணுங்க."],
  trial: ["Teachers are trying this page first. It is not yet shown to learners.", "இந்தப் பக்கத்தை முதலில் ஆசிரியர்கள் முயன்று பார்க்கிறார்கள். கற்பவர்களுக்கு இன்னும் காட்டப்படவில்லை.", "இந்த page-ஐ first teachers try பண்றாங்க. Learners-க்கு இன்னும் காட்டல."],
  stop: ["Stop", "நிறுத்தம்", "Stop"], want: ["I would like", "எனக்கு வேண்டியது", "எனக்கு வேணும்"],
  k: [
    [["The idea in simple words", "கருத்து எளிய சொற்களில்", "Idea simple-ஆன words-ல"], "Explain this idea in five short points for someone meeting it for the first time. End with one question that I can think about quietly by myself. Do not ask me to type my answer."],
    [["Examples from a village or a college", "கிராமத்திலிருந்தோ கல்லூரியிலிருந்தோ உதாரணங்கள்", "Village, college-ல இருந்து examples"], "Give two everyday examples from a village or a college in Tamil Nadu, about invented people. In each one, show where the idea helps and where it may not be enough."],
    [["Questions about an invented person", "கற்பனை மனிதர் ஒருவரைப் பற்றிய கேள்விகள்", "ஒரு கற்பனை person பத்தி questions"], "Invent a college student in Tamil Nadu who faces a choice connected with this idea. Tell the story in six short lines. Then ask me three questions about that student, one at a time, and wait for my answer each time. Keep the conversation about the invented student, not about me."],
    [["Fair doubts about this proposal", "இந்த முன்மொழிவு பற்றிய நியாயமான ஐயங்கள்", "இந்த proposal பத்தி நியாயமான doubts"], "What could a thoughtful person doubt in this idea? Give three fair doubts, and for each one the best answer that its supporters might give. Do not decide for me who is right."]
  ],
  out: ["Your prompt", "உங்கள் கேள்வி", "உங்க prompt"], copy: ["Copy", "நகலெடு", "Copy"], ok: ["Copied. Now open your AI app and paste it.", "நகலெடுக்கப்பட்டது. இப்போது உங்கள் AI செயலியைத் திறந்து ஒட்டுங்கள்.", "Copy ஆச்சு. இப்போ உங்க AI app-ஐ open பண்ணி paste பண்ணுங்க."], copied: ["Copied.", "நகலெடுக்கப்பட்டது.", "Copy ஆச்சு."], no: ["Could not copy. Press and hold the text, then choose Copy.", "நகலெடுக்க முடியவில்லை. உரையை அழுத்திப் பிடித்து, Copy என்பதைத் தேர்ந்தெடுங்கள்.", "Copy ஆகல. Text-ஐ அழுத்திப் பிடிச்சு, Copy choose பண்ணுங்க."],
  open: ["Open an app (new tab, uses mobile data)", "செயலியைத் திறக்க (புதிய பக்கம், மொபைல் டேட்டா செலவாகும்)", "App-ஐ open பண்ண (new tab, mobile data ஆகும்)"],
  age: ["Claude is for people aged 18 or above. Below 18, ChatGPT needs a parent's permission. Each app has its own rules, so check them first.", "Claude 18 வயது நிரம்பியவர்களுக்கு மட்டும். 18 வயதுக்குக் கீழ் உள்ளவர்கள் ChatGPT பயன்படுத்தப் பெற்றோர் அனுமதி வேண்டும். ஒவ்வொரு செயலிக்கும் தனி விதிகள் உண்டு, முதலில் பாருங்கள்.", "Claude 18 வயசு ஆனவங்களுக்கு மட்டும். 18-க்கு கீழ இருந்தா, ChatGPT-க்கு parents permission வேணும். ஒவ்வொரு app-க்கும் தனி rules இருக்கு, first பாருங்க."],
  rt: ["Before you paste", "ஒட்டும் முன்", "Paste பண்றதுக்கு முன்னாடி"],
  r: [
    ["Do not add your name, register number, or anything private about you, your family or a friend.", "உங்கள் பெயர், பதிவு எண், உங்களைப் பற்றியோ குடும்பம், நண்பர் பற்றியோ தனிப்பட்ட எதையும் சேர்க்க வேண்டாம்.", "உங்க பேர், register number, உங்களைப் பத்தியோ family, friend பத்தியோ private-ஆன எதையும் சேர்க்காதீங்க."],
    ["The app belongs to another company. It can be wrong, and it may keep what you type.", "அந்தச் செயலி வேறொரு நிறுவனத்துடையது. அது தவறாகச் சொல்லலாம், நீங்கள் எழுதுவதைச் சேமித்தும் வைக்கலாம்.", "அந்த app வேற ஒரு company-ஓடது. அது தப்பா சொல்லலாம், நீங்க type பண்றதை save பண்ணியும் வைக்கலாம்."],
    ["Check the answer in your own life. An AI has not lived it.", "பதிலை உங்கள் வாழ்வில் சோதியுங்கள். AI அதை வாழ்ந்து பார்த்ததில்லை.", "Answer-ஐ உங்க life-ல check பண்ணுங்க. AI அதை வாழ்ந்து பார்த்தது இல்ல."],
    ["For something heavy, talk to a person, not to an app.", "மனதுக்குப் பாரமான ஒன்றை, செயலியிடம் அல்ல, ஒரு மனிதரிடம் பேசுங்கள்.", "மனசுக்கு பாரமான விஷயத்தை, app-கிட்ட இல்ல, ஒரு person-கிட்ட பேசுங்க."]
  ]
};
const FS = { n: 1, k: 0 };
function furtherPrompt() {
  const n = FS.n, d = STOPS[n];
  return `I am exploring Universal Human Values on my own. This is not for marks.

Topic: ${APP.C.stops[n - 1].t[0]}
The idea, offered as a proposal to check and not as a proved fact:
${d.idea.map(p => p[0]).join("\n")}

${FU.k[FS.k][1]}

Reply in ${["simple English", "simple Tamil, in Tamil script", "Thanglish: spoken Tamil in Tamil script, with common English words"][APP.S.lang]}, in short sentences. Do not judge me, diagnose me or act as my counsellor. Do not ask about my private life. Do not say that the proposal is proved, and do not argue for or against any religion or political party. If I say that I am in distress or in danger, stop the exercise and ask me to talk to a person I trust, or to call Tele-MANAS 14416 or 112 in India.`;
}
function further() {
  const app = (t, u) => `<a class="btn" href="${u}" target="_blank" rel="noopener">${t}</a>`;
  return `<section class="band soft"><div class="in"><h1>${APP.L(FU.t)}</h1><p>${APP.L(FU.s)}</p>${APP.C.askFurther === "teachers" ? `<p class="why">${APP.L(FU.trial)}</p>` : ""}</div></section>
<section class="band"><div class="in"><p><label for="fu-n"><b>${APP.L(FU.stop)}</b></label><br><select id="fu-n">${APP.OPEN.map(n => `<option value="${n}" ${n === FS.n ? "selected" : ""}>${n}. ${APP.L(APP.C.stops[n - 1].t)}</option>`).join("")}</select></p>
<p><b>${APP.L(FU.want)}</b></p><div class="stack3">${FU.k.map((x, i) => `<button data-fk="${i}" aria-pressed="${FS.k === i}">${APP.L(x[0])}</button>`).join("")}</div>
<h2 style="margin-top:28px">${APP.L(FU.rt)}</h2><ol class="fur">${FU.r.map(x => `<li>${APP.L(x)}</li>`).join("")}</ol><p><button data-fp>${APP.L(X.person)}</button></p>
<h2 style="margin-top:28px"><label for="fu-o">${APP.L(FU.out)}</label></h2><textarea id="fu-o" rows="12" readonly></textarea><div class="row"><button class="go" data-fc>${APP.L(FU.copy)}</button></div><p id="fu-m" role="status"></p>
<p><b>${APP.L(FU.open)}</b></p><div class="row">${app("ChatGPT", "https://chatgpt.com/")}${app("Gemini", "https://gemini.google.com/app")}${app("Claude (18+)", "https://claude.ai/new")}</div><p class="small">${APP.L(FU.age)}</p></div></section>`;
}
function copyText(o, say) {
  const old = () => { o.focus(); o.select(); let ok = false; try { ok = document.execCommand("copy"); } catch (x) { } say(ok); };
  navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(o.value).then(() => say(true), old) : old();
}
const furtherFill = () => { const o = APP.$("#fu-o"); if (o && !STOPS[FS.n]) return void APP.need(FS.n).then(ok => ok && furtherFill()); if (o) { o.value = furtherPrompt(); APP.$("#fu-m").textContent = ""; } };
document.addEventListener("change", e => { if (e.target.id === "fu-n") { FS.n = +e.target.value; APP.need(FS.n).then(furtherFill); } });
document.addEventListener("click", e => {
  const l = e.target.closest("[data-fn]"); if (l) FS.n = +l.dataset.fn;
  const b = e.target.closest("button"); if (!b) return;
  if ("fk" in b.dataset) { FS.k = +b.dataset.fk; document.querySelectorAll("[data-fk]").forEach(x => x.setAttribute("aria-pressed", x === b)); furtherFill(); }
  else if ("fp" in b.dataset) APP.openPerson();
  else if ("fc" in b.dataset) {
    copyText(APP.$("#fu-o"), ok => { APP.$("#fu-m").textContent = APP.L(ok ? FU.ok : FU.no); });
  }
});
