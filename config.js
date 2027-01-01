/* UHV with Saarathi | created at KCET, Cuddalore | site-wide settings. College details are in colleges.js.
   Every text that students read is written as [English, Tamil, Thanglish]. */
window.UHV = {
  cohort: "Self-paced",
  faculty: "Dr. S. Karthikeyan, Professor of Mechanical Engineering",
  college: "Krishnasamy College of Engineering & Technology, Cuddalore",
  tamilReviewed: true,           // All text up to Stop 15 was approved on 28 Dec 2026. A later stop under review sets taReviewed: false.
  pace: false,                   // self-paced: every finished stop is open. A college that wants fixed dates sets true and fills opens.
  site: "https://kcet-aipro.github.io/UHV-Saarathi/",   // used in the links of the mentor page (#mentor)
  askFurther: "teachers",        // page #further: "teachers" = by link only, "all" = also after each finished stop, "" = off
  voices: { en: [], ta: [], th: [] },   // stops with a recorded story, for example th: [1, 2]. Files: voice/stop01-en.m4a, voice/stop01-ta.m4a, voice/stop01.m4a (Thanglish)
  opens: [],                     // optional, for example ["2027-07-05", "2027-07-12"]
  guide: "saarathi",             // saarathi, kayal or maran
  helper: "kayal",               // second guide for Look inside and Live it: kayal, maran or "" for none
  stops: [
    { g: 0, t: ["Who is beside me?", "என் அருகில் யார்?", "என் பக்கத்துல யார்?"] },
    { g: 0, t: ["Where am I really going?", "நான் உண்மையில் எங்கே செல்கிறேன்?", "நான் உண்மையா எங்க போறேன்?"] },
    { g: 0, t: ["What holds life steady?", "வாழ்வைத் தாங்குவது எது?", "Life-ஐ steady-யா வைக்கிறது எது?"] },
    { g: 0, t: ["Thrill or happiness?", "கிளர்ச்சியா, மகிழ்ச்சியா?", "Thrill-ஆ, மகிழ்ச்சியா?"] },
    { g: 1, t: ["My needs, my body's needs", "என் தேவை, என் உடலின் தேவை", "என் தேவை, body-யோட தேவை"] },
    { g: 1, t: ["Whose voice is in my head?", "என் மனதில் யாருடைய குரல்?", "என் மனசுல யாரோட குரல்?"] },
    { g: 1, t: ["Caring for my body", "என் உடலைப் பேணுதல்", "என் body-ஐ பார்த்துக்கிறது"] },
    { g: 2, t: ["Can I trust you?", "உன்னை நம்பலாமா?", "உன்னை நம்பலாமா?"] },
    { g: 2, t: ["Pause, then answer", "நிதானித்து, பிறகு பதில்", "Pause பண்ணி, அப்புறம் பதில்"] },
    { g: 2, t: ["Seeing the other rightly", "பிறரைச் சரியாகக் காணுதல்", "மத்தவங்களை சரியா பார்க்கிறது"] },
    { g: 2, t: ["Better with, not better than", "போட்டி அல்ல, மேன்மை", "Competition இல்ல, excellence"] },
    { g: 3, t: ["My part in society", "சமூகத்தில் என் பங்கு", "Society-ல என் பங்கு"] },
    { g: 3, t: ["My part in nature", "இயற்கையில் என் பங்கு", "Nature-ல என் பங்கு"] },
    { g: 3, t: ["Joining the dots", "அனைத்தையும் இணைத்தல்", "எல்லாத்தையும் சேர்த்துப் பார்ப்போம்"] },
    { g: 3, t: ["Then and now", "அன்றும் இன்றும்", "அப்போவும் இப்போவும்"] }
  ],
  groups: [
    ["Finding my direction", "என் திசையைக் காணுதல்", "என் direction"],
    ["Myself", "நான்", "நான்"],
    ["My family and friends", "குடும்பமும் நண்பர்களும்", "Family, friends"],
    ["Society and nature", "சமூகமும் இயற்கையும்", "Society, nature"]
  ],
  selfCheck: [
    ["I can tell what I truly accept from what others push on me.", "நான் உள்ளிருந்து ஏற்பதையும், பிறர் திணிப்பதையும் என்னால் வேறுபடுத்த முடியும்.", "நான் உண்மையா ஏத்துக்கிறதையும், மத்தவங்க push பண்றதையும் என்னால பிரிச்சுப் பார்க்க முடியும்."],
    ["I know what I want my studies to lead to in life.", "என் படிப்பு வாழ்வில் எதற்கு வழிவகுக்க வேண்டும் என்று எனக்குத் தெரியும்.", "என் படிப்பு life-ல எதுக்குன்னு எனக்குத் தெரியும்."],
    ["When I am upset, I pause before I speak.", "மனம் வருந்தும்போது, நிதானித்த பிறகே பேசுகிறேன்.", "Upset ஆனா, pause பண்ணிட்டுத்தான் பேசுவேன்."],
    ["I listen to people at home and in class until they finish.", "வீட்டிலும் வகுப்பிலும் பிறர் பேசி முடிக்கும் வரை கேட்கிறேன்.", "வீட்லயும் class-லயும் மத்தவங்க முடிக்கிற வரைக்கும் கேட்பேன்."],
    ["I have done one useful thing for others or for nature this week.", "இந்த வாரம் பிறருக்காகவோ இயற்கைக்காகவோ ஒரு பயனுள்ள செயல் செய்தேன்.", "இந்த week மத்தவங்களுக்கோ nature-க்கோ ஒரு useful வேலை செஞ்சேன்."]
  ],
  /* UHV Foundation, student programme, July and August 2025: one recording for each stop */
  videos: [
    ["zzYZ9LXJNqg", "0:00 to 9:37"],
    ["zzYZ9LXJNqg&t=577s", "starts at 9:37"],
    ["GOadpf3e1UQ", "1 h 14 min"],
    ["QPNabVyUqQg&t=1608s", "starts at 26:48"],
    ["CIkVB25oSDk", "1 h 8 min"],
    ["m0kaifBYzwQ", "1 h 6 min"],
    ["f_5xrbMzCpI", "1 h 7 min"],
    ["PBObu2PKE_o", "1 h 8 min"],
    ["DtzCRD8T9L0", "1 h 9 min"],
    ["tbocHoxD54A", "1 h 16 min"],
    ["0qBfHNAs5QA", "1 h 14 min"],
    ["z56OLJ_Opq0", "52 min"],
    ["bFCgJH2MgWc", "18 min"],
    ["2NK2WBn3dj0", "28 min"],
    ["TMdPrncpp2Y", "30 min"]
  ],
  official: [
    { t: "All 15 sessions in short: part 1, Sessions 1 to 7 (71 minutes)", u: "https://www.youtube.com/watch?v=5RK-Px-LlI8" },
    { t: "All 15 sessions in short: part 2, Sessions 8 to 15 (91 minutes)", u: "https://www.youtube.com/watch?v=uSJSnfIO3hY" },
    { t: "Student programme, full playlist", u: "https://www.youtube.com/playlist?list=PLWDeKF97v9SMVyvTRPHP3jKDYgrUotYto" },
    { t: "UHV-I in Student Induction, English playlist (AICTE)", u: "https://www.youtube.com/playlist?list=PLWDeKF97v9SO0frdgmpaghDMjkom1eudx" },
    { t: "Course material and books, UHV Foundation", u: "https://uhv.org.in/highereducation" }
  ],
  /* Found in Tamil on another channel. Not shown to students. After you have watched and approved one, move it into a stop's videos list. */
  tamilToReview: [
    { t: "Harmony of the self with the body", u: "https://www.youtube.com/watch?v=8F7vvIhFnkQ", stop: 7 },
    { t: "Harmony in the family", u: "https://www.youtube.com/watch?v=5ZJnVklwMmo", stop: 8 },
    { t: "Harmony in the society", u: "https://www.youtube.com/watch?v=Q6qOd5O9rb4", stop: 12 }
  ]
};
window.STOPS = {};
