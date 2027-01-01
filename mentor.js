/* Mentor page (#mentor): ready messages that a mentor can copy into a class group from a distance.
   Opens by link only. Nothing is sent from this site: the mentor copies the text, or WhatsApp opens with it. */
const MP = {
  t: ["For mentors", "வழிகாட்டிகளுக்கு", "Mentors-க்கு"],
  s: ["Keep the journey alive from a distance. Choose a stop and a moment. We write the message, and you send it in your own class group.", "தொலைவிலிருந்தும் பயணத்தை உயிர்ப்புடன் வைத்திருங்கள். ஒரு நிறுத்தத்தையும் ஒரு தருணத்தையும் தேர்ந்தெடுங்கள். செய்தியை நாங்கள் எழுதுகிறோம், உங்கள் வகுப்புக் குழுவில் நீங்கள் அனுப்புங்கள்.", "தூரத்துல இருந்தும் journey-ஐ உயிரோட வச்சிருங்க. ஒரு stop-ஐயும் ஒரு moment-ஐயும் choose பண்ணுங்க. Message-ஐ நாங்க எழுதுறோம், உங்க class group-ல நீங்க send பண்ணுங்க."],
  lang: ["The message is written in the language chosen at the top of this page.", "பக்கத்தின் மேலே தேர்ந்தெடுத்த மொழியில் செய்தி எழுதப்படும்.", "Page மேல choose பண்ண language-ல message வரும்."],
  stop: ["Stop", "நிறுத்தம்", "Stop"], when: ["Moment", "தருணம்", "Moment"],
  k: [["Open the stop", "நிறுத்தத்தைத் தொடங்க", "Stop-ஐ start பண்ண"], ["Three days later", "மூன்று நாள் கழித்து", "மூணு நாள் கழிச்சு"], ["To one student who went quiet", "அமைதியான ஒரு மாணவருக்கு", "Silent ஆன ஒரு student-க்கு"]],
  rt: ["Before you send", "அனுப்பும் முன்", "Send பண்றதுக்கு முன்னாடி"],
  r: [
    ["You are a co-explorer. Share one honest line of your own first, and others may follow.", "நீங்களும் உடன் தேடுபவர். முதலில் உங்களுடைய ஓர் உண்மையான வரியைப் பகிருங்கள். மற்றவர்களும் தொடரலாம்.", "நீங்களும் கூட தேடுறவர். First உங்களோட ஒரு உண்மையான line-ஐ share பண்ணுங்க. மத்தவங்களும் தொடரலாம்."],
    ["Do not ask anyone to answer private things in the group. Silence is also fine.", "குழுவில் தனிப்பட்ட விஷயங்களைச் சொல்லும்படி யாரையும் கேட்காதீர்கள். பேசாமல் இருப்பதும் சரியே.", "Group-ல private விஷயத்தை சொல்ல சொல்லி யாரையும் கேட்காதீங்க. பேசாம இருக்கிறதும் ok."],
    ["Never post a name, a score or who has not finished.", "பெயரையோ, மதிப்பெண்ணையோ, யார் முடிக்கவில்லை என்பதையோ ஒருபோதும் பதிவிடாதீர்கள்.", "பேரையோ, score-ஐயோ, யார் முடிக்கலங்கிறதையோ எப்பவும் post பண்ணாதீங்க."],
    ["If someone writes about danger or deep distress, call them yourself the same day. Do not handle it in the group.", "யாராவது ஆபத்தைப் பற்றியோ ஆழ்ந்த துயரத்தைப் பற்றியோ எழுதினால், அன்றே நீங்களே அவரை அழையுங்கள். குழுவில் அதைக் கையாளாதீர்கள்.", "யாராவது ஆபத்து பத்தியோ ரொம்ப கஷ்டம் பத்தியோ எழுதினா, அன்னைக்கே நீங்களே அவங்களுக்கு call பண்ணுங்க. Group-ல அதை handle பண்ணாதீங்க."]
  ],
  out: ["Your message", "உங்கள் செய்தி", "உங்க message"], edit: ["You may change the words here before you send.", "அனுப்பும் முன் இங்கே சொற்களை மாற்றலாம்.", "Send பண்றதுக்கு முன்னாடி இங்க words-ஐ மாத்தலாம்."],
  wa: ["Open in WhatsApp", "WhatsApp-இல் திற", "WhatsApp-ல open பண்ணு"],
  ok: ["Copied. Paste it into your group.", "நகலெடுக்கப்பட்டது. உங்கள் குழுவில் ஒட்டுங்கள்.", "Copy ஆச்சு. உங்க group-ல paste பண்ணுங்க."],
  // parts of the messages
  think: ["No need to answer here. Think of your own answer, then see where the story goes:", "இங்கே பதில் சொல்ல வேண்டியதில்லை. உங்கள் பதிலை மனதில் யோசியுங்கள். பிறகு கதை எங்கே செல்கிறது என்று பாருங்கள்:", "இங்க answer பண்ண வேண்டியதில்ல. உங்க answer-ஐ மனசுல யோசிங்க. அப்புறம் கதை எங்க போகுதுன்னு பாருங்க:"],
  free: ["No marks. No right answer to please anyone. About 15 minutes, in any language you like.", "மதிப்பெண் இல்லை. யாரையும் மகிழ்விக்கச் சரியான பதில் என்று ஒன்றும் இல்லை. சுமார் 15 நிமிடங்கள், உங்களுக்குப் பிடித்த மொழியில்.", "Marks இல்ல. யாரையும் please பண்ண correct answer-னு ஒண்ணும் இல்ல. சுமார் 15 நிமிஷம், உங்களுக்கு பிடிச்ச language-ல."],
  again: ["Some of us have passed this stop by now. A question to carry today:", "நம்மில் சிலர் இந்த நிறுத்தத்தைக் கடந்திருப்போம். இன்று மனதில் வைத்திருக்க ஒரு கேள்வி:", "நம்மள்ல சிலர் இந்த stop-ஐ தாண்டியிருப்போம். இன்னைக்கு மனசுல வச்சிருக்க ஒரு question:"],
  one: ["One small thing to try, only if you wish:", "விரும்பினால், முயன்று பார்க்க ஒரு சிறிய செயல்:", "விருப்பம் இருந்தா, try பண்ண ஒரு சின்ன விஷயம்:"],
  mine: ["My own answer: ______", "என் பதில்: ______", "என் answer: ______"],
  late: ["Not started yet? The stop is still open:", "இன்னும் தொடங்கவில்லையா? நிறுத்தம் இன்னும் திறந்தே இருக்கிறது:", "இன்னும் start பண்ணலையா? Stop இன்னும் open-ஆ இருக்கு:"],
  hi: ["Hello ______, how are you?", "வணக்கம் ______, எப்படி இருக்கிறீர்கள்?", "Hi ______, எப்படி இருக்கீங்க?"],
  miss: ["I have not heard from you for some time, so I thought of you. This is not about marks or finishing anything.", "சில நாட்களாக உங்களிடமிருந்து செய்தி இல்லை. அதனால் நினைத்துக்கொண்டேன். இது மதிப்பெண்ணுக்காகவோ எதையும் முடிப்பதற்காகவோ அல்ல.", "கொஞ்ச நாளா உங்ககிட்ட இருந்து news இல்ல. அதனால ஞாபகம் வந்துச்சு. இது marks-க்காகவோ எதையும் முடிக்கிறதுக்காகவோ இல்ல."],
  talk: ["If anything is heavy now, you can call me, or someone you trust. If you only need time, that is fine too.", "இப்போது ஏதாவது மனதுக்குப் பாரமாக இருந்தால், என்னையோ நம்பிக்கையான ஒருவரையோ அழைக்கலாம். சற்று நேரம் மட்டும் வேண்டும் என்றால், அதுவும் சரியே.", "இப்போ ஏதாவது மனசுக்கு பாரமா இருந்தா, எனக்கோ நம்பிக்கையான ஒருத்தருக்கோ call பண்ணலாம். கொஞ்சம் time மட்டும் வேணும்னா, அதுவும் ok."],
  when2: ["Whenever you feel like it, the bus is waiting here:", "உங்களுக்கு விருப்பமானபோது, பேருந்து இங்கே காத்திருக்கிறது:", "உங்களுக்கு தோணும்போது, bus இங்க wait பண்ணுது:"],
  help: ["Help at any hour, free: Tele-MANAS 14416. Emergency: 112.", "எந்நேரமும் இலவச உதவி: Tele-MANAS 14416. அவசரம்: 112.", "எந்த நேரமும் free help: Tele-MANAS 14416. Emergency: 112."],
  cell: ["College counselling", "கல்லூரி ஆலோசனைப் பிரிவு", "College counselling"]
};
const MS = { n: 1, k: 0 };
function mentorMsg() {
  const L = APP.L, n = MS.n, d = STOPS[n], c = (window.COLLEGES || {})[APP.S.college], link = `${APP.C.site}${c ? `?c=${APP.S.college}` : ""}#stop-${n}`;
  const title = `🚌 *${n}. ${L(APP.C.stops[n - 1].t)}*`, help = (c && c.counselling ? `${L(MP.cell)}: ${c.counselling}\n` : "") + L(MP.help), i = [5, 7].includes(n);
  if (MS.k === 2) return [L(MP.hi), L(MP.miss), L(MP.talk), help, `${L(MP.when2)}\n${link}`].join("\n\n");
  if (MS.k === 1) return [title, `${L(MP.again)}\n_${L(d.circle)}_`, ...(i ? [] : [L(MP.mine)]), `${L(MP.one)}\n${L(d.dos[0])}`, `${L(MP.late)}\n${link}`, ...(i ? [help] : [])].join("\n\n");
  return [title, d.mine ? L(d.mine.s) : d.story.slice(0, 2).map(x => L(x[1])).join("\n"), `*${L(d.mine ? d.mine.q : d.ask)}*`, `${L(MP.think)}\n${link}`, L(MP.free), ...(i ? [help] : [])].join("\n\n");
}
function mentor() {
  const L = APP.L;
  return `<section class="band soft"><div class="in"><h1>${L(MP.t)}</h1><p>${L(MP.s)}</p></div></section>
<section class="band"><div class="in"><p><label for="me-n"><b>${L(MP.stop)}</b></label><br><select id="me-n" class="pick">${APP.C.stops.map((s, i) => `<option value="${i + 1}" ${i + 1 === MS.n ? "selected" : ""}>${i + 1}. ${L(s.t)}</option>`).join("")}</select></p>
<p><b>${L(MP.when)}</b></p><div class="stack3">${MP.k.map((x, i) => `<button data-mk="${i}" aria-pressed="${MS.k === i}">${L(x)}</button>`).join("")}</div>
<h2 style="margin-top:28px">${L(MP.rt)}</h2><ol class="fur">${MP.r.map(x => `<li>${L(x)}</li>`).join("")}</ol>
<h2 style="margin-top:28px"><label for="me-o">${L(MP.out)}</label></h2><p class="small">${L(MP.edit)} ${L(MP.lang)}</p><textarea id="me-o" rows="14"></textarea>
<div class="row"><button class="go" data-mw>${L(MP.wa)}</button><button data-mc>${L(FU.copy)}</button></div><p id="me-m" role="status"></p></div></section>${circleBox()}`;
}
const mentorFill = () => { const o = APP.$("#me-o"); if (o && !STOPS[MS.n]) return void APP.need(MS.n).then(ok => ok && mentorFill()); if (o) { o.value = mentorMsg(); APP.$("#me-m").textContent = ""; circleFill(); } };
document.addEventListener("change", e => { if (e.target.id === "me-n") { MS.n = +e.target.value; APP.need(MS.n).then(mentorFill); } });
document.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  const o = APP.$("#me-o");
  if ("mk" in b.dataset) { MS.k = +b.dataset.mk; document.querySelectorAll("[data-mk]").forEach(x => x.setAttribute("aria-pressed", x === b)); mentorFill(); }
  else if ("mw" in b.dataset) window.open("https://wa.me/?text=" + encodeURIComponent(o.value), "_blank", "noopener");
  else if ("mc" in b.dataset) copyText(o, ok => { APP.$("#me-m").textContent = APP.L(ok ? MP.ok : FU.no); });
});
