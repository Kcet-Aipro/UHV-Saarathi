{
const C = UHV, $ = s => document.querySelector(s), KEY = "uhv-saarathi-1", COL = ["#d93a2b", "#00798c", "#6b3fa0", "#2f8f4e"];
let S = { lang: 0, stops: {}, pre: [], post: [] };
try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const L = a => Array.isArray(a) ? (a[S.lang] || a[0]) : a;
window.L3 = L;
const COLS = window.COLLEGES || {}, col = () => COLS[S.college] || null;
{ const q = new URLSearchParams(location.search).get("c"); if (S.me && !S.college) S.college = "kcet"; else if (q && COLS[q] && !S.me) S.college = q; }
const helpText = () => L(HELP) + (col() && col().counselling ? ": " + col().counselling : "");
const back = () => Object.keys(S.stops).filter(n => S.stops[n].punched).map(Number);
const lamps = () => Object.values(S.stops).filter(s => (s.told != null && s.told < 2) || s.duo).reduce((a, s) => a + (s.told != null && s.told < 2 ? 1 : 0) + (s.duo ? 1 : 0), 0);
const colPick = () => `<p>${L(X.colS)}</p><label for="col"><b>${L(X.col)}</b></label><select id="col" ${S.me ? "disabled" : ""}><option value="">${L(X.colNo)}</option>${Object.keys(COLS).map(k => `<option value="${k}" ${S.college === k ? "selected" : ""}>${L(COLS[k].name)}</option>`).join("")}</select>`;
const st = n => S.stops[n] || (S.stops[n] = { step: 0, sort: [], check: [], road: [], pot: [5, 5, 5], peel: [], note: "" });
const T = {
  home: ["Route", "பயணம்", "Route"], pass: ["My tickets", "என் பயணச்சீட்டுகள்", "என் tickets"], tog: ["Together in class", "வகுப்பில் ஒன்றாக", "Class-ல together"], about: ["About", "பற்றி", "About"],
  hero: ["Know yourself. Then choose your road.", "உன்னை அறி. பிறகு உன் பாதையைத் தேர்ந்தெடு.", "உன்னை நீ அறி. அப்புறம் road-ஐ choose பண்ணு."],
  sub: ["Fifteen short stops on living well with yourself, your people and nature. Saarathi drives beside you. You decide what is true.", "உங்களுடனும், மனிதருடனும், இயற்கையுடனும் நன்றாக வாழ்வது பற்றிய பதினைந்து சிறு நிறுத்தங்கள். சாரதி உடன் வருவார். எது உண்மை என்று முடிவு செய்வது நீங்கள்.", "உங்களோடயும், மனுஷங்களோடயும், nature-ஓடயும் நல்லா வாழ்றது பத்தி 15 சின்ன stops. Saarathi கூட வருவார். எது உண்மைன்னு decide பண்றது நீங்க."],
  board: ["To: My own answer", "செல்லுமிடம்: என் பதில்", "To: என் answer"], start: ["Get on the bus", "பேருந்தில் ஏறுங்கள்", "Bus-ல ஏறுங்க"], cont: ["Continue: stop", "தொடர்க: நிறுத்தம்", "Continue: stop"],
  route: ["The route: fifteen stops", "பயணப் பாதை: பதினைந்து நிறுத்தங்கள்", "Route: 15 stops"], soon: ["Opens later", "பின்னர் திறக்கும்", "அப்புறம் open ஆகும்"], from: ["Opens on", "திறக்கும் நாள்", "Open ஆகும்:"], taDraft: ["", "இந்த நிறுத்தத்தின் தமிழ் உரை ஆசிரியர் மறுஆய்வில் உள்ளது.", "இந்த stop-ஓட Thanglish ஆசிரியர் review-ல இருக்கு."],
  kural: ["Kural of the stop", "இந்த நிறுத்தத்தின் குறள்", "இந்த stop-ஓட குறள்"], kno: ["Thirukkural", "திருக்குறள்", "திருக்குறள்"],
  crew: ["Your crew", "உங்களுடன் பயணிப்பவர்கள்", "உங்க crew"], crewS: ["Drives the bus and tells the stories. He asks more than he answers.", "பேருந்தை ஓட்டி, கதைகள் சொல்வார். பதில்களைவிடக் கேள்விகளே அதிகம்.", "Bus ஓட்டுவார், கதை சொல்வார். Answers-ஐ விட questions தான் அதிகம்."], crewK: ["The conductor, and the first in her family to finish college. She sits with you when you look inside and when you try things out.", "நடத்துநர், தன் குடும்பத்தின் முதல் பட்டதாரி. உள்ளே பார்க்கும்போதும் முயன்று பார்க்கும்போதும் உடன் இருப்பார்.", "Conductor, அவங்க family-ல first graduate. உள்ள பார்க்கும்போதும், try பண்ணும்போதும் உங்ககூட இருப்பாங்க."],
  kIn: ["No right or wrong here. Go with your first honest feeling. Your answers stay on this phone.", "இங்கே சரி, தவறு இல்லை. முதலில் தோன்றும் உண்மையான உணர்வைப் பின்பற்றுங்கள். உங்கள் பதில்கள் இந்தக் கைபேசியிலேயே இருக்கும்.", "இங்க right, wrong இல்ல. First தோணுற honest feeling-ஐ follow பண்ணுங்க. உங்க answers இந்த phone-லயே இருக்கும்."],
  open: ["Open now", "இப்போது திறந்துள்ளது", "இப்போ open"],
  how: ["What happens at a stop", "ஒரு நிறுத்தத்தில் என்ன நடக்கும்", "ஒரு stop-ல என்ன நடக்கும்"],
  steps: [["Story", "கதை", "கதை"], ["Look inside", "உள்ளே பார்", "உள்ள பாரு"], ["The idea", "கருத்து", "Idea"], ["Check", "சரிபார்", "Check"], ["Live it", "வாழ்ந்து பார்", "வாழ்ந்து பாரு"]],
  hs: [["Why", "ஏன்", "Why"], ["How", "எப்படி", "How"], ["What", "என்ன", "What"]],
  hd: [["A campus story ends in a question. You say what you would honestly do.", "ஒரு கல்லூரிக் கதை கேள்வியில் முடியும். நீங்கள் உண்மையில் என்ன செய்வீர்கள் என்று சொல்லுங்கள்.", "ஒரு campus கதை question-ல முடியும். நீங்க honest-ஆ என்ன செய்வீங்கன்னு சொல்லுங்க."], ["You sort small moments: does this feel right from inside, or do I only go along?", "சிறு தருணங்களைப் பிரிப்பீர்கள்: இது உள்ளிருந்து சரியாகத் தோன்றுகிறதா, அல்லது ஒத்துப்போகிறேனா?", "சின்ன moments-ஐ sort பண்ணுவீங்க: இது உள்ள இருந்து சரின்னு தோணுதா, இல்ல சும்மா ஒத்துப்போறேனா?"], ["You test one idea with your hands, then try it in life for a week.", "ஒரு கருத்தைச் செய்து சோதித்து, ஒரு வாரம் வாழ்வில் முயல்வீர்கள்.", "ஒரு idea-வை கையால test பண்ணி, ஒரு week life-ல try பண்ணுவீங்க."]],
  priv: ["What you write stays on this phone. Nobody else sees it.", "நீங்கள் எழுதுவது இந்தக் கைபேசியிலேயே இருக்கும். வேறு யாரும் பார்ப்பதில்லை.", "நீங்க எழுதுறது இந்த phone-லயே இருக்கும். வேற யாரும் பார்க்க மாட்டாங்க."],
  listen: ["Listen", "கேளுங்கள்", "Listen"], stop: ["Stop", "நிறுத்து", "Stop"], next: ["Next", "அடுத்து", "Next"], again: ["Sort again", "மீண்டும் பிரிக்க", "மறுபடி sort"],
  piles: [["Feels right, from inside", "உள்ளிருந்து சரியாகத் தோன்றுகிறது", "உள்ள இருந்து சரின்னு தோணுது"], ["I go along: habit or pressure", "ஒத்துப்போகிறேன்: பழக்கம், அழுத்தம்", "ஒத்துப்போறேன்: habit, pressure"], ["Does not feel right", "சரியாகத் தோன்றவில்லை", "சரின்னு தோணல"]],
  sortq: ["When you picture this, what do you find inside?", "இதை நினைத்தால், உள்ளே என்ன காண்கிறீர்கள்?", "இதை நினைச்சா, உள்ள என்ன தோணுது?"],
  sortEnd: ["There is no score here. Look at what you marked \"feels right\". Would that change tomorrow, or in another town, or with another person? If not, you may be seeing your natural acceptance.", "இங்கே மதிப்பெண் இல்லை. \"சரியாகத் தோன்றுகிறது\" என்று குறித்தவற்றைப் பாருங்கள். நாளையோ, வேறு ஊரிலோ, வேறு மனிதரிடமோ அது மாறுமா? மாறாது என்றால், அது உங்கள் இயல்பான ஏற்பாக இருக்கலாம்.", "இங்க score இல்ல. \"சரின்னு தோணுது\"-ன்னு mark பண்ணதைப் பாருங்க. நாளைக்கோ, வேற ஊர்லயோ, வேற ஆள்கிட்டயோ அது மாறுமா? மாறாதுன்னா, அது உங்க natural acceptance-ஆ இருக்கலாம்."],
  sortGo: ["Now look at \"I go along\". What would you need, to be free of that pressure?", "இப்போது \"ஒத்துப்போகிறேன்\" என்பதைப் பாருங்கள். அந்த அழுத்தத்திலிருந்து விடுபட உங்களுக்கு என்ன தேவை?", "இப்போ \"ஒத்துப்போறேன்\"-ஐ பாருங்க. அந்த pressure-ல இருந்து வெளிய வர உங்களுக்கு என்ன வேணும்?"],
  words: ["Words to carry", "உடன் எடுத்துச் செல்லும் சொற்கள்", "கூட எடுத்துட்டுப் போற words"], checkT: ["Did the idea reach you clearly?", "கருத்து தெளிவாகச் சேர்ந்ததா?", "Idea clear-ஆ reach ஆச்சா?"], tryA: ["Look once more.", "இன்னொரு முறை பாருங்கள்.", "இன்னொரு தடவை பாருங்க."], yes: ["Yes.", "ஆம்.", "ஆமா."],
  doT: ["Choose one small thing for this week", "இந்த வாரத்துக்கு ஒரு சிறு செயலைத் தேர்ந்தெடுங்கள்", "இந்த week-க்கு ஒரு சின்ன விஷயம் choose பண்ணுங்க"], noteT: ["A note to myself", "எனக்கு நானே ஒரு குறிப்பு", "எனக்கு நானே ஒரு note"], noteP: ["What did I notice in me?", "என்னுள் நான் கவனித்தது என்ன?", "எனக்குள்ள என்ன notice பண்ணேன்?"],
  circT: ["Bring this to the class circle", "இதை வகுப்பு வட்டத்துக்குக் கொண்டு வாருங்கள்", "இதை class circle-க்கு கொண்டு வாங்க"], vidT: ["Watch if you want more", "மேலும் அறிய காணொளி", "இன்னும் வேணும்னா video பாருங்க"], vidN: ["Opens YouTube and uses mobile data. The video is in English.", "YouTube-இல் திறக்கும், மொபைல் டேட்டா செலவாகும். காணொளி ஆங்கிலத்தில் உள்ளது.", "YouTube-ல open ஆகும், mobile data use ஆகும். Video English-ல இருக்கு."],
  punch: ["Punch my ticket", "என் சீட்டைப் பதிவு செய்", "என் ticket-ஐ punch பண்ணு"], done: ["Ticket punched. See you at the next stop.", "சீட்டு பதிவானது. அடுத்த நிறுத்தத்தில் சந்திப்போம்.", "Ticket punch ஆயிடுச்சு. Next stop-ல பார்ப்போம்."], need: ["Still to do:", "இன்னும் செய்ய வேண்டியவை:", "இன்னும் பாக்கி:"], nexts: ["Go to stop", "அடுத்த நிறுத்தம்", "Next stop"],
  passT: ["My tickets", "என் பயணச்சீட்டுகள்", "என் tickets"], passS: ["One ticket for each stop you explore. No marks, no ranks.", "ஆராயும் ஒவ்வொரு நிறுத்தத்துக்கும் ஒரு சீட்டு. மதிப்பெண் இல்லை, தரவரிசை இல்லை.", "Explore பண்ற ஒவ்வொரு stop-க்கும் ஒரு ticket. Marks இல்ல, rank இல்ல."], got: ["Explored", "ஆராய்ந்தேன்", "Explored"], notyet: ["Waiting for you", "உங்களுக்காகக் காத்திருக்கிறது", "உங்களுக்காக waiting"],
  meT: ["Where am I now?", "நான் இப்போது எங்கே?", "நான் இப்போ எங்க?"], meS: ["Answer once before you begin and once at the end. 1 means rarely, 5 means almost always.", "தொடங்கும் முன் ஒரு முறையும், முடிவில் ஒரு முறையும் பதிலளியுங்கள். 1 என்றால் அரிதாக, 5 என்றால் பெரும்பாலும்.", "Start-க்கு முன்னாடி ஒரு தடவை, end-ல ஒரு தடவை answer பண்ணுங்க. 1-ன்னா rare, 5-ன்னா mostly."], pre: ["Before I begin", "தொடங்கும் முன்", "Start-க்கு முன்னாடி"], post: ["At the end", "முடிவில்", "End-ல"],
  selfP: ["If you join your class below, your teacher receives these scores. Your first set of start scores is the one that counts.", "கீழே வகுப்பில் இணைந்தால், இந்த மதிப்பெண்கள் ஆசிரியருக்குச் செல்லும். தொடக்கத்தில் நீங்கள் முதலில் தரும் பதில்களே கணக்கில் கொள்ளப்படும்.", "கீழ class-ல join பண்ணா, இந்த scores teacher-க்கு போகும். Start-ல first குடுக்கிற answers தான் count ஆகும்."],
  joinT: ["Join my class", "என் வகுப்பில் இணைய", "என் class-ல join"], joinS: ["Your teacher will see: your register number, class, stops completed, first-try check scores, your self-check scores, the step you reached at Crossroads, at which stops you tried a small action, which Inner Compass missions you completed, and your language. Your teacher will not see anything you write or choose in Inner Compass, your Crossroads answers, which actions you chose, your story choices, sorting, notes or chat with Saarathi. Joining is your choice.", "ஆசிரியர் பார்ப்பது: உங்கள் பதிவு எண், வகுப்பு, முடித்த நிறுத்தங்கள், முதல் முயற்சி மதிப்பெண், சுய மதிப்பீடு, நாற்சந்தியில் நீங்கள் எட்டிய படி, எந்த நிறுத்தங்களில் சிறு செயலை முயன்றீர்கள் என்பது, உள் திசைகாட்டியில் முடித்த பணிகள், மொழி. ஆசிரியர் பார்க்காதது: உள் திசைகாட்டியில் நீங்கள் எழுதுவதும் தேர்ந்தெடுப்பதும், நாற்சந்தியில் உங்கள் விடைகள், நீங்கள் தேர்ந்த செயல் எது என்பது, கதையில் உங்கள் தேர்வு, பிரித்த பதில்கள், குறிப்புகள், சாரதியுடன் பேசியது. இணைவது உங்கள் விருப்பம்.", "Teacher பார்க்கிறது: உங்க register number, class, முடிச்ச stops, first-try check score, self-check scores, Crossroads-ல நீங்க reach பண்ண step, எந்த stops-ல சின்ன action try பண்ணீங்கன்னு, Inner Compass-ல முடிச்ச missions, language. Teacher பார்க்காதது: Inner Compass-ல நீங்க எழுதுறதும் choose பண்றதும், Crossroads-ல உங்க answers, நீங்க choose பண்ண action எதுன்னு, கதைல உங்க choice, sorting, notes, Saarathi chat. Join பண்றது உங்க விருப்பம்."],
  regL: ["Your number", "உங்கள் எண்", "உங்க number"],
  regH: ["Type your 12-digit register number. First-year students who do not have it yet can type the number on their Plus Two mark sheet: for the Tamil Nadu board, the 10-digit Permanent Register Number; for other boards, the exam roll number.", "உங்கள் 12 இலக்கப் பதிவு எண்ணை எழுதுங்கள். அது இன்னும் வராத முதலாமாண்டு மாணவர்கள், பிளஸ் டூ மதிப்பெண் சான்றிதழில் உள்ள எண்ணை எழுதலாம்: தமிழ்நாடு வாரியம் என்றால் 10 இலக்க நிரந்தரப் பதிவு எண்; மற்ற வாரியங்கள் என்றால் தேர்வு எண்.", "உங்க 12 digit register number-ஐ type பண்ணுங்க. அது இன்னும் வராத first year students, Plus Two mark sheet-ல இருக்கற number-ஐ type பண்ணலாம்: Tamil Nadu board-னா 10 digit Permanent Register Number; மத்த boards-னா exam roll number."],
  regP: ["Your school number is not saved in your teacher's Sheet. Only its last 4 digits are shown there. It stays on this phone until you link your register number.", "உங்கள் பள்ளி எண் ஆசிரியரின் Sheet-இல் சேமிக்கப்படாது. அங்கு கடைசி 4 இலக்கங்கள் மட்டும் தெரியும். பதிவு எண்ணை இணைக்கும் வரை அது இந்தக் கைபேசியில் இருக்கும்.", "உங்க school number teacher-ஓட Sheet-ல save ஆகாது. அங்க last 4 digits மட்டும் தெரியும். Register number-ஐ link பண்ற வரைக்கும் அது இந்த phone-ல இருக்கும்."],
  isYou: ["Is this you?", "இது நீங்கள்தானா?", "இது நீங்களா?"], yesMe: ["Yes, this is me", "ஆம், நான்தான்", "ஆமா, நான்தான்"], noMe: ["No, change it", "இல்லை, மாற்றுகிறேன்", "இல்ல, மாத்துறேன்"],
  yearW: ["Year of joining", "சேர்ந்த ஆண்டு", "Join பண்ண year"], brW: ["Branch", "துறை", "Branch"], rollW: ["Last three digits", "கடைசி மூன்று இலக்கங்கள்", "Last 3 digits"], clsW: ["Class", "வகுப்பு", "Class"], endW: ["School number ending", "பள்ளி எண்ணின் கடைசி இலக்கங்கள்", "School number-ஓட last digits"],
  linkT: ["Has your register number arrived?", "உங்கள் பதிவு எண் வந்துவிட்டதா?", "உங்க register number வந்துடுச்சா?"], linkS: ["Type it here once. Everything you have finished will move to it.", "அதை இங்கே ஒருமுறை எழுதுங்கள். நீங்கள் முடித்த அனைத்தும் அதற்கு மாறும்.", "அதை இங்க ஒரு தடவை type பண்ணுங்க. நீங்க முடிச்சது எல்லாம் அதுக்கு மாறிடும்."], linkL: ["Register number (12 digits)", "பதிவு எண் (12 இலக்கங்கள்)", "Register number (12 digits)"], linkB: ["Link", "இணை", "Link"], linked: ["Your register number is linked.", "உங்கள் பதிவு எண் இணைக்கப்பட்டது.", "உங்க register number link ஆச்சு."],
  newC: ["New class code", "புதிய வகுப்புக் குறியீடு", "புது class code"], saveB: ["Save", "சேமி", "Save"],
  codeL: ["Class code from your teacher", "ஆசிரியர் தந்த வகுப்புக் குறியீடு", "Teacher குடுத்த class code"], joinB: ["Join", "இணை", "Join"], wait: ["Checking...", "சரிபார்க்கிறது...", "Check ஆகுது..."],
  joined: ["Joined as", "இணைந்த பதிவு எண்:", "Joined:"], synced: ["Everything is sent.", "அனைத்தும் அனுப்பப்பட்டது.", "எல்லாம் sent."], unsent: ["Waiting to send. It will go when you are online.", "அனுப்பக் காத்திருக்கிறது. இணையம் வந்ததும் செல்லும்.", "Send ஆக wait பண்ணுது. Online வந்ததும் போகும்."], leave: ["Sign out and clear this phone", "வெளியேறி, இந்தக் கைபேசியில் உள்ளதை அழி", "Sign out பண்ணி இந்த phone-ஐ clear பண்ணு"], leaveQ: ["Tap again to clear your tickets, scores and notes from this phone.", "சீட்டுகள், மதிப்பெண்கள், குறிப்புகளை அழிக்க மீண்டும் தொடுங்கள்.", "Tickets, scores, notes clear ஆக மறுபடி tap பண்ணுங்க."],
  err: { reg: ["This does not look like a register number of this college. Check the digits, or ask your teacher.", "இது இந்தக் கல்லூரியின் பதிவு எண் போலத் தெரியவில்லை. இலக்கங்களைச் சரிபாருங்கள், அல்லது ஆசிரியரைக் கேளுங்கள்.", "இது இந்த college-ஓட register number மாதிரி இல்ல. Digits-ஐ check பண்ணுங்க, இல்லன்னா teacher-ஐ கேளுங்க."], temp: ["This class needs the 12-digit register number.", "இந்த வகுப்புக்கு 12 இலக்கப் பதிவு எண் தேவை.", "இந்த class-க்கு 12 digit register number வேணும்."], taken: ["This register number has already joined, or another one is linked to you. Check the digits. If it is yours, tell your teacher.", "இந்தப் பதிவு எண் ஏற்கெனவே இணைந்துள்ளது, அல்லது உங்களுக்கு வேறோர் எண் இணைக்கப்பட்டுள்ளது. இலக்கங்களைச் சரிபாருங்கள். இது உங்களுடையது என்றால் ஆசிரியரிடம் சொல்லுங்கள்.", "இந்த register number ஏற்கெனவே join ஆகிருக்கு, இல்லன்னா உங்களுக்கு வேற number link ஆகிருக்கு. Digits-ஐ check பண்ணுங்க. இது உங்களுடையதுனா teacher-கிட்ட சொல்லுங்க."], busy: ["Many people are joining now. Please try again in a minute.", "இப்போது பலர் இணைகிறார்கள். ஒரு நிமிடம் கழித்து மீண்டும் முயலுங்கள்.", "இப்போ நிறைய பேர் join பண்றாங்க. ஒரு நிமிஷம் கழிச்சு மறுபடி try பண்ணுங்க."], code: ["The class code does not match. Ask your teacher.", "வகுப்புக் குறியீடு பொருந்தவில்லை. ஆசிரியரைக் கேளுங்கள்.", "Class code match ஆகல. Teacher-ஐ கேளுங்க."], net: ["Could not reach the class register. Check your internet and try again.", "வகுப்புப் பதிவேட்டை அடைய முடியவில்லை. இணையத்தைச் சரிபார்த்து மீண்டும் முயலுங்கள்.", "Class register-ஐ reach பண்ண முடியல. Internet check பண்ணி மறுபடி try பண்ணுங்க."], off: ["Preview: the class register is not connected yet.", "முன்னோட்டம்: வகுப்புப் பதிவேடு இன்னும் இணைக்கப்படவில்லை.", "Preview: class register இன்னும் connect ஆகல."] },
  ask: ["Talk to Saarathi", "சாரதியிடம் பேசுங்கள்", "Saarathi-கிட்ட பேசுங்க"], hi: ["Vanakkam. What is on your mind? Pick one, or type a few words. Nothing you type here is saved or sent.", "வணக்கம். மனதில் என்ன? ஒன்றைத் தேர்ந்தெடுங்கள், அல்லது சில சொற்கள் எழுதுங்கள். இங்கே எழுதுவது சேமிக்கப்படாது, அனுப்பப்படாது.", "வணக்கம். மனசுல என்ன? ஒண்ணு choose பண்ணுங்க, இல்லன்னா type பண்ணுங்க. இங்க type பண்றது save ஆகாது, யாருக்கும் போகாது."], send: ["Send", "அனுப்பு", "Send"], close: ["Close", "மூடு", "Close"], type: ["Type here", "இங்கே எழுதுங்கள்", "இங்க type பண்ணுங்க"],
  draft: ["", "தமிழ் உரை ஆசிரியர் மறுஆய்வில் உள்ளது.", "Thanglish உரை ஆசிரியர் review-ல இருக்கு."], notamil: "No Tamil voice was found on this phone. You can add Tamil under Settings, Text-to-speech.", novoice: ["No English voice was found on this phone.", "இந்தக் கைபேசியில் தமிழ்க் குரல் இல்லை. Settings, Text-to-speech பகுதியில் தமிழைச் சேர்க்கலாம்.", "இந்த phone-ல தமிழ் voice இல்ல. Settings, Text-to-speech-ல தமிழ் add பண்ணலாம்."],
  comp: ["Inner Compass", "உள் திசைகாட்டி", "Inner Compass"], compS: ["New to college, or starting again? Four short missions, and a quiet pause for any day.", "கல்லூரிக்குப் புதியவரா, மீண்டும் தொடங்குகிறீர்களா? நான்கு சிறு பணிகள், எந்த நாளுக்கும் ஓர் அமைதியான இடைவேளை.", "College-க்கு புதுசா, மறுபடி start பண்றீங்களா? நாலு சின்ன missions, எந்த நாளுக்கும் ஒரு அமைதியான pause."], compB: ["Open my compass", "என் திசைகாட்டியைத் திற", "என் compass-ஐ open பண்ணு"], growB: ["My 21 days", "என் 21 நாட்கள்", "என் 21 நாள்"], pauseB: ["Take a 3-minute pause", "3 நிமிட அமைதி", "3 நிமிஷ pause எடு"],
  arrive: ["You reached:", "நீங்கள் சேர்ந்த இடம்:", "நீங்க reach ஆன இடம்:"], arriveQ: ["Ask \"and what for?\" once more. Is there anything beyond this? If not, this may be your town, and the rows above it are your roads.", "\"அதுவும் எதற்காக?\" என்று இன்னொரு முறை கேளுங்கள். இதற்கு அப்பால் ஏதாவது உள்ளதா? இல்லை என்றால், இதுவே உங்கள் ஊராக இருக்கலாம். மேலே உள்ளவை உங்கள் சாலைகள்.", "\"அதுவும் எதுக்கு?\"-ன்னு இன்னொரு தடவை கேளுங்க. இதுக்கு மேல ஏதாவது இருக்கா? இல்லன்னா, இதுவே உங்க ஊரா இருக்கலாம். மேல இருக்கிறது உங்க roads."], closeR: ["Close my road", "என் சாலையை மூடு", "என் road-ஐ close பண்ணு"], closed: ["Road closed: ", "சாலை மூடியது: ", "Road closed: "], closedQ: ["Your town has not moved. Pick another road in the second row.", "உங்கள் ஊர் நகரவில்லை. இரண்டாம் வரிசையில் வேறு சாலையைத் தேர்ந்தெடுங்கள்.", "உங்க ஊர் நகரல. ரெண்டாவது row-ல வேற road choose பண்ணுங்க."],
  potMsg: { ok: ["The pot sits level this week. What did you do that kept it so?", "இந்த வாரம் பானை சமமாக உள்ளது. அப்படி வைக்க என்ன செய்தீர்கள்?", "இந்த week பானை level-ஆ இருக்கு. அப்படி வைக்க என்ன பண்ணீங்க?"], low: ["This stone is lower than the others: ", "இந்தக் கல் மற்றவற்றைவிடத் தாழ்ந்துள்ளது: ", "இந்த கல்லு மத்ததைவிட low-வா இருக்கு: "], lowQ: ["What is one small thing that would raise it?", "அதை உயர்த்தும் ஒரு சிறு செயல் என்ன?", "அதை உயர்த்த ஒரு சின்ன விஷயம் என்ன?"] }
};
const NM = { k: ["Kavin", "கவின்", "Kavin"], n: ["Nila", "நிலா", "Nila"], a: ["Arul", "அருள்", "Arul"], m: ["Meena", "மீனா", "Meena"], i: ["Imran", "இம்ரான்", "Imran"], j: ["Jenifer", "ஜெனிபர்", "Jenifer"], s: ["Saarathi", "சாரதி", "Saarathi"] };

/* ---- which stops are open ---- */
const day = d => { const [y, m, x] = d.split("-").map(Number); return new Date(y, m - 1, x); };
const isOpen = n => n >= 1 && n <= C.stops.length && (!C.pace || !C.opens[n - 1] || new Date() >= day(C.opens[n - 1]));
const OPEN = C.stops.map((_, i) => i + 1).filter(isOpen);
/* Files that are not needed at once are fetched when a page asks for them. file() gives false when the network fails. */
const got = {}, file = f => got[f] || (got[f] = new Promise(ok => { const s = document.createElement("script"); s.src = f + ".js"; s.async = false; s.onload = () => ok(true); s.onerror = () => { s.remove(); delete got[f]; ok(false); }; document.head.append(s); }));
const need = n => STOPS[n] ? Promise.resolve(true) : file("stop" + n);
const USES = { further: ["further"], mentor: ["further", "mentor", "circle"], end: ["further", "end"], together: ["pages"], about: ["pages"], compass: ["compass"], arrive: ["compass"], know: ["compass", "know"], grow: ["compass", "know", "grow"], work: ["compass", "know", "work"], give: ["compass", "know", "grow", "work", "give"], pause: ["pause"] };

/* ---- voice ---- */
let talkBtn = null, player = null;
const hush = () => { if (player) { const p = player; player = null; p.pause(); p.removeAttribute("src"); p.load(); } if (window.speechSynthesis) speechSynthesis.cancel(); document.body.classList.remove("talking"); if (talkBtn) talkBtn.textContent = L(T.listen); talkBtn = null; };
const toast = m => { const t = $("#toast"); t.textContent = m; t.classList.add("on"); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("on"), 4200); };
function speak(text, btn, ta) {
  if (talkBtn === btn) return hush();
  hush();
  const want = S.lang || ta ? "ta" : "en", vs = window.speechSynthesis ? speechSynthesis.getVoices() : [];
  const v = vs.find(v => v.lang.replace("_", "-").toLowerCase() === want + "-in") || vs.find(v => v.lang.toLowerCase().startsWith(want));
  if (!window.speechSynthesis || (vs.length && !v)) return toast(want === "ta" && !S.lang ? T.notamil : L(T.novoice));
  const u = new SpeechSynthesisUtterance(text); u.lang = want + "-IN"; u.rate = .9; if (v) u.voice = v;
  u.onend = u.onerror = () => { if (talkBtn === btn) hush(); };
  talkBtn = btn; btn.textContent = L(T.stop); document.body.classList.add("talking"); speechSynthesis.speak(u);
}
const listen = '<button class="listen" data-listen></button>';
/* A recorded story plays when its stop is listed in config.js. If it cannot load, the phone's own voice reads the text. */
const clip = n => { const k = S.lang === 1 ? "ta" : S.lang ? "th" : "en"; return ((C.voices || {})[k] || []).includes(n) ? `voice/stop${String(n).padStart(2, "0")}${k === "th" ? "" : "-" + k}.m4a` : ""; };
const VOX = ["Recorded voices, about 0.3 MB", "பதிவு செய்த குரல்கள், சுமார் 0.3 MB", "Record பண்ண voices, சுமார் 0.3 MB"];
const storyListen = n => clip(n) ? `<button class="listen" data-listen data-clip="${n}"></button><span class="small vox">${L(VOX)}</span>` : listen;
function playClip(n) {
  const find = () => $(`[data-clip="${n}"]`);
  if (talkBtn && talkBtn === find()) return hush();
  const s = st(n); if (!s.punched && s.choice == null && (s.line || 1) < STOPS[n].story.length) { s.line = 99; upd(); } // the recording tells the whole story, so show all of it
  hush();
  const b = find(), a = player = new Audio(clip(n)), text = $("[data-read]").innerText;
  const fail = () => { if (player !== a) return; clearTimeout(slow); hush(); speak(text, b); }, slow = setTimeout(fail, 15000);
  a.onplaying = () => { clearTimeout(slow); if (player === a) { b.textContent = L(T.stop); document.body.classList.add("talking"); } };
  a.onended = () => { if (player === a) hush(); }; a.onerror = fail;
  talkBtn = b; b.textContent = L(T.wait); a.play().catch(fail);
}
const say = (h, who) => `<div class="say">${who || GUIDE}<p>${who && C.helper ? `<b class="who">${L(CAST[C.helper].name)}</b>` : ""}${h}</p></div>`;
const helpBox = () => `<p class="help" role="alert">${helpText()}</p><p><button class="go" data-human>${L(X.person)}</button></p>`;

/* ---- pages ---- */
function home() {
  const nxt = OPEN.find(n => !st(n).punched) || 1, any = OPEN.some(n => st(n).choice != null);
  return `<section class="hero"><div class="in"><h1>${L(T.hero)}</h1><p>${L(T.sub)}</p><div class="row"><a class="btn go" href="#stop-${nxt}">${any ? L(T.cont) + " " + nxt : L(T.start)}</a><a class="btn" href="#missions">${L(X.quests)}</a></div></div>${scene(L(T.board))}</section>
${S.letter && S.letter.on && !S.letter.open && S.letter.on <= new Date().toISOString().slice(0, 10) ? `<section class="band sea"><div class="in"><p><b>${L(JT.letter)}</b></p><a class="btn go" href="#end">${L(JT.endB)}</a></div></section>` : ""}${agentCard()}
<section class="band sea"><div class="in"><h2>${L(T.comp)}</h2><p>${L(T.compS)}</p><div class="row"><a class="btn go" href="#compass">${L(T.compB)}</a><a class="btn" href="#pause">${L(T.pauseB)}</a>${S.cx && S.cx.g && S.cx.g.start && !S.cx.g.end && S.cx.g.end !== 0 ? `<a class="btn" href="#grow">${L(T.growB)}</a>` : ""}</div></div></section>
<section class="village"><div class="in"><h2>${L(X.world)}</h2><p>${L(X.worldS)}</p><p class="tally"><b>${back().length} / 15</b> ${L(X.back)} <b>${lamps()}</b> ${L(X.lamps)}</p></div><div class="wscroll" tabindex="0">${worldSvg(back(), lamps(), { open: OPEN, label: L(X.world) })}</div><p class="in small">${L(X.swipe)}</p></section>
<section class="band"><div class="in"><h2>${L(T.route)}</h2><p class="key">${C.groups.map((g, i) => `<b style="--c:${COL[i]}">${L(g)}</b>`).join("")}</p>
<ol class="route">${C.stops.map((s, i) => { const n = i + 1, o = isOpen(n); return `<li class="${o ? "open" : ""}" style="--c:${COL[s.g]}"><i>${n}</i>${o ? `<a href="#stop-${n}">${L(s.t)}</a>` : L(s.t)}<small>${o ? (st(n).punched ? L(T.got) : L(T.open)) : C.pace ? L(T.from) + " " + day(C.opens[i]).toLocaleDateString("en-GB", { day: "numeric", month: "short" }) : L(T.soon)}</small></li>`; }).join("")}</ol></div></section>
${C.helper ? `<section class="band soft"><div class="in"><h2>${L(T.crew)}</h2><div class="crew">${[[C.guide, T.crewS], [C.helper, T.crewK]].map(([w, t]) => `<div>${CAST[w].svg}<div><h3>${L(CAST[w].name)}</h3><p>${L(t)}</p></div></div>`).join("")}</div></div></section>` : ""}
<section class="band sea"><div class="in"><h2>${L(T.how)}</h2><div class="cols" style="margin-top:20px">${T.hs.map((h, i) => `<div><h3>${L(h)}</h3><p>${L(T.hd[i])}</p></div>`).join("")}</div><p><b>${L(T.priv)}</b></p></div></section>`;
}
const doneList = n => { const s = st(n), d = STOPS[n]; return [s.choice != null, s.sort.length >= d.sort.length, true, s.check.length >= d.check.length && d.check.every((q, i) => s.check[i] === q[2]), s.act != null]; };
function stop(n) {
  const d = STOPS[n], s = st(n), ok = doneList(n), k = s.step;
  const body = [story, inside, idea, check, live][k](n, d, s);
  const kural = `<section class="kural ${d.then ? "in2" : ""}"><div class="in"><div><h2>${L(T.kural)}</h2><blockquote lang="ta" data-kural>${d.kural.v.join("<br>")}</blockquote><button class="listen" data-listenk></button></div><p>${L(d.kural.m)}<span>${L(T.kno)} ${d.kural.n}</span></p></div></section>`;
  return `<section class="stophead ${d.then ? "slim" : ""}"><div class="band"><div class="in"><div style="padding-bottom:26px"><h1>${n}. ${L(C.stops[n - 1].t)}</h1><p>${L(d.aim)}</p></div><div class="fig">${GUIDE}</div></div></div></section>
${k === 0 && !d.then ? kural : ""}
<section class="band"><div class="in">${S.lang && d.taReviewed === false ? `<p class="small">${L(T.taDraft)}</p>` : ""}<div class="steps scroll">${T.steps.map((t, i) => `<button data-step="${i}" aria-pressed="${i === k}" class="${ok[i] && (i !== 2 || k > 2 || s.punched) ? "ok" : ""}">${L(t)}</button>`).join("")}</div>${body}${k === 2 && d.then ? kural : ""}${k < 4 && !(k === 0 && d.then && s.choice == null) ? `<div class="row"><button class="go" data-step="${k + 1}">${L(T.next)}: ${L(T.steps[k + 1])}</button></div>` : ""}</div></section>`;
}
/* Stops with "then" use the newer way: the story opens at once and goes on tap by tap, and each choice has a next scene. */
const bubble = ([w, t]) => w ? `<div class="talk">${head(w)}<div><b>${L(NM[w])}</b>${L(t)}</div></div>` : `<p class="narr">${L(t)}</p>`;
const tapStory = (n, d, s) => {
  const all = d.story.length, x = s.choice != null || s.punched ? all : Math.min(all, s.line || 1);
  return `<div data-read class="tale" aria-live="polite">${d.story.slice(0, x).map(bubble).join("")}</div>
${x < all ? `<div class="row tap"><button class="go" data-more="1">${L(JT.more)}</button><span class="dots" aria-hidden="true">${d.story.map((_, i) => `<i class="${i < x ? "on" : ""}"></i>`).join("")}</span></div><div class="row"><button data-more="all">${L(JT.all)}</button>${storyListen(n)}</div>`
    : `${storyListen(n)}<h2 style="margin-top:26px">${L(d.ask)}</h2><div class="stack3">${d.choices.map((c, i) => `<button data-choice="${i}" aria-pressed="${s.choice === i}">${L(c[0])}</button>`).join("")}</div>${s.choice != null ? `<div class="next" role="status"><h3>${L(JT.then)}</h3>${d.then[s.choice].map(bubble).join("")}</div>${say(L(d.choices[s.choice][1]))}` : ""}`}`;
};
const mineBox = (d, s) => `<h2>${L(JT.mine)}</h2><div class="life"><p class="narr">${L(d.mine.s)}</p><p><b>${L(d.mine.q)}</b></p><div class="stack3">${d.mine.o.map((o, i) => `<button data-mine="${i}" aria-pressed="${s.mine === i}">${L(o[0])}</button>`).join("")}</div>${s.mine != null ? `<div role="status">${say(L(d.mine.o[s.mine][1]))}<p class="small">${L(JT.prop)}</p></div>` : ""}${d.mine.note ? `<p class="why">${L(d.mine.note).replace(/\b(112|181|14446)\b/g, '<a href="tel:$1">$1</a>')}</p><p><button data-human>${L(X.person)}</button></p>` : ""}</div><h2 style="margin-top:30px">${L(JT.act)}</h2>`;
/* ---- Crossroads ---- */
const crossOf = (g, w) => (((S.cross = S.cross || {})[g] = S.cross[g] || {})[w] = S.cross[g][w] || []);
const crossOpen = g => crossOf(g, "b").length || window.UHV_PREVIEW || GROUP[g].every(n => st(n).punched);
const crossLv = (g, w) => { const v = crossOf(g, w), q = CROSS[g][w].q; return q.every((x, i) => v[i] === x[2]) ? 2 : v[0] === q[0][2] ? 1 : 0; };
const crossBox = (g, w) => {
  const X1 = CROSS[g][w], v = crossOf(g, w), i = v.length, end = i >= X1.q.length;
  const top = `<h2>${L(JT.cross)} <span class="small">${L(w === "a" ? JT.before : JT.after)}</span></h2>`;
  if (end) return `<div class="cross" id="cross-${g}${w}">${top}${say(L(jt(g, "lv")[crossLv(g, w)]))}${X1.q.map((x, k) => `<h3>${L(x[0])}</h3><p>${v[k] === x[2] ? "✓ " : ""}${L(x[1][v[k]])}</p><p class="why">${v[k] === x[2] ? "" : `<b>${L(JT.seen)}:</b> ${L(x[1][x[2]])}<br>`}${L(x[3])}</p>`).join("")}<p><b>${L(jt(g, "tried"))}: ${GROUP[g].filter(n => st(n).told === 0 || st(n).told === 1).length}</b></p></div>`;
  return `<div class="cross" id="cross-${g}${w}">${top}${i ? "" : `<p class="small">${L(JT.hint)}</p>`}<p class="narr" data-read>${L(X1.s)}</p><p class="small">${i + 1} / ${X1.q.length}</p><h3>${L(X1.q[i][0])}</h3><div class="stack3">${X1.q[i][1].map((o, j) => `<button data-cross="${g}${w}" data-v="${j}">${L(o)}</button>`).join("")}</div></div>`;
};
const story = (n, d, s) => d.then ? tapStory(n, d, s) : `<div data-read>${d.story.map(([w, t]) => w ? `<div class="talk">${head(w)}<div><b>${L(NM[w])}</b>${L(t)}</div></div>` : `<p class="narr">${L(t)}</p>`).join("")}</div>${listen}
<h2 style="margin-top:30px">${L(d.ask)}</h2><div class="stack3">${d.choices.map((c, i) => `<button data-choice="${i}" aria-pressed="${s.choice === i}">${L(c[0])}</button>`).join("")}</div>${s.choice != null ? say(L(d.choices[s.choice][1])) : ""}`;
const inside = (n, d, s) => {
  const i = s.sort.length;
  const g = gOf(n), first = CROSS[g] && GROUP[g][0] === n;
  if (first && crossOf(g, "a").length < 3 && !i) return crossBox(g, "a");
  if (i < d.sort.length) return `${i ? "" : (first ? `<p class="why" role="status">${L(jt(g, "kept"))}</p>` : "") + say(L(T.kIn), HELPER)}<h2>${L(T.sortq)}</h2><p class="small">${i + 1} / ${d.sort.length}. ${L(T.priv)}</p><div class="card"><p data-read>${L(d.sort[i])}</p><div class="stack3">${T.piles.map((p, j) => `<button data-pile="${j}">${L(p)}</button>`).join("")}</div>${listen}</div>`;
  return `<div class="cols">${T.piles.map((p, j) => `<div><h3>${L(p)}</h3>${d.sort.filter((_, x) => s.sort[x] === j).map(t => `<p>${L(t)}</p>`).join("") || "<p>–</p>"}</div>`).join("")}</div>${say(L(T.sortEnd) + (s.sort.includes(1) ? "<br><br>" + L(T.sortGo) : ""), HELPER)}<button data-again>${L(T.again)}</button>`;
};
const idea = (n, d, s) => `<div data-read>${d.idea.map(p => `<p class="narr">${L(p)}</p>`).join("")}</div>${listen}<div class="toy"><h3>${L(d.toyT)}</h3><div id="toy" style="margin-top:14px">${toys[d.toy](d, s)}</div></div><h2>${L(T.words)}</h2><dl>${d.words.map(([e, t, m]) => `<div><dt>${e} <span lang="ta">${t}</span></dt><dd>${L(m)}</dd></div>`).join("")}</dl>`;
const rock = (i, x, c, y) => `<g class="stone" data-st="${i}"><path d="M${x - 38} 400V${y + 24}q4-24 38-24t38 24v220z" fill="${c}"/><path d="M${x + 6} ${y}q28 2 32 24v220h-20z" fill="#0003"/></g>`;
const rowsHtml = (rows, r, shut) => `<div class="ladder">${rows.map(([q, o], i) => `<div><b>${L(q)}</b><div class="row">${o.map((x, j) => `<button data-road="${i}" data-v="${j}" aria-pressed="${r[i] === j}" ${i === 1 && shut === j ? "disabled" : ""}>${L(x)}</button>`).join("")}</div></div>`).join("")}</div>`;
const LC = ["#d93a2b", "#e07a1f", "#00798c", "#2f8f4e"];
const toys = {
  fade: (d, s) => {
    const F = d.fade, v = s.fade || {}, get = (i, w) => v[i + "" + w], all = F.items.every((_, i) => get(i, 0) != null && get(i, 1) != null), y = l => 170 - l * 66, xs = i => 8 * (i - 1.5);
    return `<div class="cols"><div class="ladder">${F.items.map((t, i) => `<div style="border-color:${LC[i]}"><b>${L(t)}</b>${[0, 1].map(w => `<div class="lv"><span>${L(F.when[w])}</span>${F.level.map((l, j) => `<button data-fade="${i}${w}" data-v="${j}" aria-pressed="${get(i, w) === j}">${L(l)}</button>`).join("")}</div>`).join("")}</div>`).join("")}</div>
<svg class="slope" viewBox="0 0 320 215" aria-hidden="true" aria-label="${F.items.map((t, i) => get(i, 0) != null && get(i, 1) != null ? L(t) + ": " + L(F.level[get(i, 0)]) + " → " + L(F.level[get(i, 1)]) : "").filter(Boolean).join(". ")}">${F.level.map((l, j) => `<path d="M70 ${y(j)}H290" stroke="var(--line)"/><text x="62" y="${y(j) + 5}" text-anchor="end">${L(l)}</text>`).join("")}<text x="90" y="205" text-anchor="middle">${L(F.when[0])}</text><text x="262" y="205" text-anchor="middle">${L(F.when[1])}</text>${F.items.map((_, i) => { const a = get(i, 0), b = get(i, 1); return (a != null && b != null ? `<path d="M90 ${y(a) + xs(i)}L262 ${y(b) + xs(i)}" stroke="${LC[i]}" stroke-width="5"/>` : "") + [[a, 90], [b, 262]].map(([l, x]) => l == null ? "" : `<circle cx="${x}" cy="${y(l) + xs(i)}" r="7" fill="${LC[i]}"/>`).join(""); }).join("")}</svg></div>${all ? say(L(F.end)) : ""}`;
  },
  needs: (d, s) => {
    const N = d.needs, v = s.needs || [], i = v.length, last = i ? N.items[i - 1] : null, rep = last ? `<p class="why"><b>${L(last[0])}.</b> ${L(N.say[last[1]])}</p>` : "";
    const list = w => `<div><h3>${L(N.who[w])}</h3>${N.items.filter((_, x) => v[x] === w).map(t => `<p>${L(t[0])}</p>`).join("") || "<p>–</p>"}</div>`;
    return `${rep}${i < N.items.length ? `<div class="card" style="margin:14px 0"><p>${L(N.items[i][0])}</p><div class="row">${N.who.map((w, j) => `<button data-need="${j}">${L(w)}</button>`).join("")}</div></div>` : ""}<div class="cols">${list(0)}${list(1)}</div>${i >= N.items.length ? say(L(N.end)) + `<button data-needagain>${L(T.again)}</button>` : ""}`;
  },
  radio: (d, s) => {
    const R = d.radio, r = s.radio || {}, it = r.w != null ? R.items[r.w] : null, k = r.k;
    return `<div class="row">${R.items.map((x, j) => `<button data-wish="${j}" aria-pressed="${r.w === j}">${L(x[0])}</button>`).join("")}</div>${it ? `<div class="radio"><svg viewBox="0 0 300 66" aria-hidden="true"><path d="M20 44H280" stroke="#ffc629" stroke-width="3"/>${Array.from({ length: 27 }, (_, q) => `<path d="M${20 + q * 10} 44v-${q % 13 ? 9 : 18}" stroke="#ffc629" stroke-width="2"/>`).join("")}<path class="needle" style="transform:translateX(${k == null ? 0 : k * 130}px)" d="M20 8V58" stroke="#d93a2b" stroke-width="5" stroke-linecap="round"/></svg><div class="row">${R.st.map((x, j) => `<button data-tune="${j}" aria-pressed="${k === j}">${L(x)}</button>`).join("")}</div>${k != null ? `<p class="wave">“${L(it[1][k])}”</p>` : ""}</div>${(r.h || []).length > 2 ? `<p><b>${L(R.loud)}</b></p><div class="row">${R.st.map((x, j) => `<button data-loud="${j}" aria-pressed="${r.l === j}">${L(x)}</button>`).join("")}</div>${r.l != null ? say(L(R.end)) : ""}` : ""}` : ""}`;
  },
  bridge: (d, s) => {
    const B = d.bridge, v = s.planks || [], i = v.length, last = i ? B.items[i - 1] : null, I = "#1c1436";
    const man = (x, c, t) => `<circle cx="${x}" cy="62" r="13" fill="#b87545"/><path d="M${x - 18} 116q0-38 18-38t18 38z" fill="${c}"/><text x="${x}" y="40" text-anchor="middle">${L(t)}</text>`;
    return `<svg class="tsvg" viewBox="0 0 360 180" role="img" aria-label="${i} / ${B.items.length}"><path d="M0 116H86V180H0zM274 116H360V180H274z" fill="#7d6a58"/><path d="M86 166q24-10 47 0t47 0 47 0 47 0V180H86z" fill="#38b0c4"/><path d="M86 90Q180 118 274 90M86 90V116M274 90V116" stroke="#6b3a1a" stroke-width="5" fill="none"/>${B.items.map((_, x) => `<rect x="${88 + x * 47}" y="112" width="43" height="11" rx="3" ${x < i ? 'fill="#c98a45" stroke="#6b3a1a" stroke-width="2"' : 'fill="none" stroke="var(--line)" stroke-width="2" stroke-dasharray="4 4"'}/>`).join("")}${man(42, "#d93a2b", B.me)}${man(318, "#00798c", B.you)}</svg>
${last ? `<div class="why" role="status"><b>${L(last[0])}</b><br>${L(B.guess[v[i - 1]])}.<br><b>${L(B.other)}</b> ${L(last[1])}</div>` : ""}${i < B.items.length ? `<div class="card" style="margin:14px 0"><p>${L(B.items[i][0])}</p><div class="row">${B.guess.map((g, j) => `<button data-plank="${j}">${L(g)}</button>`).join("")}</div></div>` : say(L(B.end)) + `<button data-plankagain>${L(B.again)}</button>`}`;
  },
  signal: (d, s) => {
    const G = d.signal, r = s.sig || {}, it = r.w != null ? G.items[r.w] : null, q = r.q || [], ok = q.length > 2, on = ok ? 2 : r.b ? 1 : 0;
    return `<div class="stack3">${G.items.map((x, j) => `<button data-hot="${j}" aria-pressed="${r.w === j}">${L(x[0])}</button>`).join("")}</div>${it ? `<div class="sig"><svg viewBox="0 0 70 190" aria-hidden="true"><path d="M31 160h8v30h-8z" fill="#5b5470"/><rect x="6" y="4" width="58" height="158" rx="16" fill="#1c1436"/>${["#ff5a48", "#ffc629", "#43c26b"].map((c, j) => `<circle cx="35" cy="${32 + j * 51}" r="19" fill="${on === j ? c : "#4a4263"}"/>`).join("")}</svg><div><h4>${L(G.now)}</h4><p class="wave">${L(it[1])}</p><p>${L(G.after)} ${L(it[2])}</p>${r.b ? `<p class="small">${L(G.ask)}</p><div class="stack3">${G.qs.map((x, j) => `<button data-sigq="${j}" aria-pressed="${q.includes(j)}">${L(x)}</button>`).join("")}</div>` : `<button class="go" data-brake>${L(G.brake)}</button>`}${ok ? `<div role="status"><h4>${L(G.then)}</h4><p class="wave">${L(it[3])}</p><p>${L(G.after)} ${L(it[4])}</p></div>` : ""}</div></div>${ok ? say(L(G.end)) : ""}` : ""}`;
  },
  lens: (d, s) => {
    const N = d.lens, r = s.lens || {}, it = r.w != null ? N.items[r.w] : null, k = r.k, z = [1.5, .55, 1, 1][k == null ? 3 : k], man = c => `<circle cy="-66" r="16" fill="#b87545"/><path d="M-24 0q0-48 24-48t24 48z" fill="${c}"/>`;
    return `<div class="row">${N.items.map((x, j) => `<button data-who="${j}" aria-pressed="${r.w === j}">${L(x[0])}</button>`).join("")}</div>${it ? `<svg class="tsvg" viewBox="0 0 360 170" role="img" aria-label="${L(it[0])}${k == null ? "" : ": " + L(N.st[k])}"><path d="M20 150H340" stroke="var(--line)" stroke-width="3"/><g transform="translate(95 150)">${man("#d93a2b")}</g><text x="95" y="168" text-anchor="middle">${L(N.me)}</text><g transform="translate(250 150)"><g class="grow" style="transform:scale(${z})">${k === 2 ? `<path d="M-42-74h84v60h-84z" fill="#ffc629" stroke="#1c1436" stroke-width="3"/><text y="-38" text-anchor="middle" style="fill:#1c1436;font-weight:800">${L(N.tag)}</text>` : man("#00798c")}</g></g></svg><div class="row">${N.st.map((x, j) => `<button data-glass="${j}" aria-pressed="${k === j}">${L(x)}</button>`).join("")}</div>${k != null ? `<p class="wave" role="status">“${L(it[1][k])}”</p>` : ""}${(r.h || []).length > 3 ? say(L(N.end)) : ""}` : ""}`;
  },
  flames: (d, s) => {
    const F = d.flames, v = s.flames || [], xs = [180, 44, 112, 248, 316], c = v.length + 1;
    const lamp = (x, on, t) => `<g transform="translate(${x} 112)">${on ? `<circle cy="-26" r="34" fill="#ffc629" opacity=".28"/><path class="flame" d="M0-52q17 22 9 34-9 9-18 0-8-12 9-34z" fill="#ff9d2e"/><path d="M0-36q7 11 3 18-3 4-7 0-3-7 4-18z" fill="#fff1cf"/>` : ""}<path d="M-26-12h52q-6 26-26 26t-26-26z" fill="#c4532e"/><path d="M-3-20h6v10h-6z" fill="#fff"/><text y="36" text-anchor="middle" style="fill:#fff">${t}</text></g>`;
    return `<svg class="tsvg" viewBox="0 0 360 160" role="img" aria-label="${c} / 5 ${L(F.lit)}"><rect width="360" height="160" rx="16" fill="${mix("#17102e", "#7a4a8c", (c - 1) / 4)}"/>${lamp(xs[0], true, L(F.me))}${F.items.map((_, j) => lamp(xs[j + 1], v.includes(j), j + 1)).join("")}</svg><p class="small"><b>${c} / 5</b> ${L(F.lit)}</p><div class="stack3">${F.items.map((x, j) => `<button data-flame="${j}" aria-pressed="${v.includes(j)}">${j + 1}. ${L(x[0])}</button>`).join("")}</div>${v.length ? `<p class="why" role="status">${L(F.items[v[v.length - 1]][1])}</p>` : ""}${v.length > 3 ? say(L(F.end)) : ""}`;
  },
  threads: (d, s) => {
    const H = d.threads, v = s.threads || [], xy = [[46, 40], [46, 118], [134, 24], [226, 24], [314, 40], [314, 118]], all = v.length >= H.items.length;
    return `<svg class="tsvg" viewBox="0 0 360 190" role="img" aria-label="${v.length} / ${H.items.length} ${L(H.n)}">${xy.map(([x, y], j) => `<path d="M${x} ${y}Q${(x + 180) / 2} ${y + 40} 180 128" fill="none" stroke="${v.includes(j) ? "#d93a2b" : "var(--line)"}" stroke-width="${v.includes(j) ? 4 : 2}" ${v.includes(j) ? "" : 'stroke-dasharray="4 5"'}/>`).join("")}<path d="M158 104h44l-7 66h-30z" fill="#fff" stroke="#1c1436" stroke-width="3"/><path d="M161 ${166 - v.length * 8}h${38}l-1 ${v.length * 8 - 1}h-33z" fill="#b8672c"/>${v.length > 5 ? '<path d="M172 96q-6-9 0-17t0-15M188 96q-6-9 0-17t0-15" fill="none" stroke="#8a82a0" stroke-width="3" stroke-linecap="round"/>' : ""}${xy.map(([x, y], j) => `<circle cx="${x}" cy="${y}" r="17" fill="${v.includes(j) ? "#ffc629" : "#e9e4f2"}" stroke="#1c1436" stroke-width="2"/><text x="${x}" y="${y + 5}" text-anchor="middle" style="fill:#1c1436">${j + 1}</text>`).join("")}</svg><p class="small"><b>${v.length} / ${H.items.length}</b> ${L(H.n)}</p><div class="row">${H.items.map((x, j) => `<button data-thread="${j}" aria-pressed="${v.includes(j)}">${j + 1}. ${L(x[0])}</button>`).join("")}</div>${v.length ? `<p class="why" role="status">${L(H.items[v[v.length - 1]][1])}</p>` : ""}${all ? `<h4>${L(H.ask)}</h4><div class="stack3">${H.role.map((r, j) => `<button data-role="${j}" aria-pressed="${s.role === j}">${L(r)}</button>`).join("")}</div>${s.role != null ? say(L(H.end)) : ""}` : ""}`;
  },
  ring: (d, s) => {
    const R = d.ring, r = s.ring || {}, v = r.v || [], g = r.g, xy = [[180, 34], [306, 110], [180, 186], [54, 110]], ico = ['<path d="M-15 8q15-10 30 0v7h-30z" fill="#8a4a22"/><path d="M0-15q9 11 0 17-9-6 0-17z" fill="#38b0c4"/>', '<path d="M0 15V-4" stroke="#6b3a1a" stroke-width="4"/><circle cy="-6" r="11" fill="#2f8f4e"/>', '<path d="M-14 4q8-14 18-6l8-3-5 8q-8 12-21 1z" fill="#5b5470"/><path d="M-4 2l-4-11 10 7z" fill="#8a82a0"/>', '<circle cy="-7" r="6" fill="#b87545"/><path d="M-10 14q0-15 10-15t10 15z" fill="#d93a2b"/>'];
    const arc = [["M204 40Q280 46 298 84", 0], ["M298 136Q280 176 206 184", 1], ["M154 184Q80 176 62 136", 2], ["M62 84Q80 46 154 40", 3]], on = j => j < 3 ? v.includes(j) : g != null, c = j => j < 3 ? (g === 1 && v.length ? "#8a82a0" : "#2f8f4e") : ["#b9b3c9", "#5b5470", "#2f8f4e"][g];
    return `<svg class="tsvg" viewBox="0 0 360 222" role="img" aria-label="${R.items.map(x => L(x[0])).join(", ")}">${arc.map(([p, j]) => `<path d="${p}" fill="none" stroke="${on(j) ? c(j) : "var(--line)"}" stroke-width="${on(j) ? 7 : 3}" ${on(j) && !(j === 3 && g === 0) ? "" : 'stroke-dasharray="4 7"'} stroke-linecap="round"/>`).join("")}${xy.map(([x, y], j) => `<g transform="translate(${x} ${y})"><circle r="27" fill="#fff" stroke="${j === 3 ? "#d93a2b" : "#1c1436"}" stroke-width="3"/>${ico[j]}</g>`).join("")}</svg><div class="row">${R.items.slice(0, 3).map((x, j) => `<button data-order="${j}" aria-pressed="${v.includes(j)}">${L(x[0])}</button>`).join("")}</div>${v.length ? `<p class="why" role="status">${L(R.items[v[v.length - 1]][1])}</p>` : ""}${v.length > 2 ? `<h4>${L(R.ask)}</h4><div class="stack3">${R.give.map((x, j) => `<button data-give="${j}" aria-pressed="${g === j}">${L(x[0])}</button>`).join("")}</div>${g != null ? `<p class="why" role="status">${L(R.give[g][1])}</p>` + say(L(R.end)) : ""}` : ""}`;
  },
  ripple: (d, s) => {
    const R = d.ripple, r = s.ripple || {}, it = r.w != null ? R.items[r.w] : null, k = r.k || 0, rx = [40, 80, 122, 166], ry = [22, 44, 66, 88];
    return `<div class="stack3">${R.items.map((x, j) => `<button data-drop="${j}" aria-pressed="${r.w === j}">${L(x[0])}</button>`).join("")}</div>${it ? `<svg class="tsvg" viewBox="0 0 360 200" role="img" aria-label="${R.ring.slice(0, k).map(L).join(", ")}"><rect width="360" height="200" rx="16" fill="#0e5f73"/>${[3, 2, 1, 0].map(j => `<ellipse cx="180" cy="100" rx="${rx[j]}" ry="${ry[j]}" fill="${j < k ? COL[j] : "none"}" fill-opacity=".85" stroke="#fff" stroke-opacity="${j < k ? 1 : .3}" stroke-width="2.5"/>`).join("")}<circle cx="180" cy="100" r="6" fill="#ffc629"/></svg><p class="key">${R.ring.map((t, j) => `<b style="--c:${COL[j]}">${L(t)}</b>`).join("")}</p>${R.ring.slice(0, k).map((t, j) => `<p class="rip" style="--c:${COL[j]}"><b>${L(t)}.</b> ${L(it[1][j])}</p>`).join("")}${k < 4 ? `<button class="go" data-ripple>${L(R.go)}</button>` : say(L(R.end))}` : ""}`;
  },
  mirror: (d, s) => {
    const M = d.mirror, v = s.now || {}, full = k => [0, 1, 2, 3, 4].every(i => S[k][i]), own = [];
    for (let n = 1; n < 15; n++) { const q = S.stops[n], i = q ? (q.sort || []).indexOf(1) : -1; if (i >= 0 && STOPS[n]) own.push([n, i]); }
    const step = Math.max(1, own.length / 4), pick = own.length > 4 ? [0, 1, 2, 3].map(i => own[Math.floor(i * step)]) : own.concat(M.base.filter(b => !own.some(o => o[0] === b[0]))).slice(0, 4);
    const was = ([n, i]) => { const q = (S.stops[n] || {}).sort || []; return q[i] == null ? L(M.none) : L(T.piles[q[i]]); };
    return `<h4>${L(M.self)}</h4>${full("pre") && full("post") ? C.selfCheck.map((q, i) => `<div class="then"><span>${L(q)}</span>${["pre", "post"].map((k, j) => `<div><small>${L(j ? M.now : M.start)}</small><i style="width:${S[k][i] * 16}%;background:${j ? "#2f8f4e" : "#b9b3c9"}"></i><b>${S[k][i]}</b></div>`).join("")}</div>`).join("") : `<p><a class="btn" href="#tickets">${L(M.fill)}</a></p>`}<h4 style="margin-top:24px">${L(M.again)}</h4><p class="small">${L(T.priv)}</p>${pick.map(([n, i]) => { const k = n + "-" + i; return `<div class="card" style="margin:12px 0;padding:16px"><p style="min-height:0">${L(STOPS[n].sort[i])}</p><p class="small"><b>${L(M.then)}</b> ${was([n, i])}<br><b>${L(M.today)}</b></p><div class="stack3">${T.piles.map((p, j) => `<button data-today="${k}" data-v="${j}" aria-pressed="${v[k] === j}">${L(p)}</button>`).join("")}</div></div>`; }).join("")}${pick.every(([n, i]) => v[n + "-" + i] != null) ? say(L(M.end)) : ""}`;
  },
  care: (d, s) => rowsHtml(d.rows, s.road) + (d.rows.every((_, i) => s.road[i] != null) ? say(`<b>${L(d.careEnd[0])}</b><br>${d.rows.map((w, i) => L(w[0]) + ": " + L(w[1][s.road[i]])).join("<br>")}<br><br>${L(d.careEnd[1])}`) : ""),
  peel: (d, s) => `<div class="peels">${d.labels.map((l, i) => `<button data-peel="${i}" class="${s.peel.includes(i) ? "off" : ""}">${L(l[s.peel.includes(i) ? 1 : 0])}</button>`).join("")}</div>`,
  road: (d, s) => {
    const r = s.road, full = [0, 1, 2, 3].every(i => r[i] != null);
    return `${rowsHtml(d.rows, r, s.shut)}${s.shut != null && r[1] == null ? say(`<b>${L(T.closed)}${L(d.rows[1][1][s.shut])}.</b> ${L(T.closedQ)}`) : full ? say(`<b>${L(T.arrive)} ${L(d.rows[3][1][r[3]])}.</b> ${L(T.arriveQ)}`) + `<button data-shut>${L(T.closeR)}</button>` : ""}`;
  },
  pot: (d, s) => `<div class="pot"><div><svg viewBox="0 0 360 300" role="img" aria-label="${d.stones.map((x, i) => L(x) + " " + s.pot[i]).join(", ")}"><rect y="266" width="360" height="34" rx="8" fill="light-dark(#c58a4a,#6d4523)"/>${rock(0, 122, "#5b5470", 176)}${rock(2, 238, "#5b5470", 176)}<g id="potg"><path d="M110 92h140l-10-22H120z" fill="#6b2a18"/><ellipse cx="180" cy="70" rx="62" ry="10" fill="#8e3b22"/><path d="M118 90q-52 28-34 72 14 36 96 36t96-36q18-44-34-72z" fill="#c4532e"/><path d="M242 90q52 28 34 72-14 36-96 36 78-22 62-108z" fill="#9c3c1e"/><path d="M96 130q84 18 168 0" stroke="#ffe9b0" stroke-width="5" fill="none" stroke-dasharray="2 13" stroke-linecap="round"/></g>${rock(1, 180, "#8a82a0", 194)}</svg></div><div>${d.stones.map((x, i) => `<label for="pot-${i}">${L(x)}: <output id="po-${i}">${s.pot[i]}</output><input type="range" id="pot-${i}" min="0" max="10" value="${s.pot[i]}" data-pot="${i}"></label>`).join("")}</div></div><div id="potm"></div>`
};
function drawPot(d, s) {
  if (!$("#potg")) return;
  const y = s.pot.map(v => (10 - v) * 5.5), low = Math.min(...s.pot), hi = Math.max(...s.pot);
  document.querySelectorAll("[data-st]").forEach((g, i) => { g.style.transform = `translateY(${y[i]}px)`; $("#po-" + i).textContent = s.pot[i]; });
  const a = Math.atan2(y[2] - y[0], 176) * 180 / Math.PI;
  $("#potg").style.transformOrigin = "180px 190px"; $("#potg").style.transform = `translateY(${(y[0] + y[2]) / 2}px) rotate(${a}deg)`;
  $("#potm").innerHTML = say(hi - low <= 2 && low > 3 ? L(T.potMsg.ok) : `<b>${L(T.potMsg.low)}${d.stones.filter((_, i) => s.pot[i] === low).map(L).join(", ")}.</b> ${L(T.potMsg.lowQ)}`);
}
const check = (n, d, s) => `<h2>${L(T.checkT)}</h2>${d.check.map((q, i) => `<div style="margin:22px 0"><h3>${L(q[0])}</h3><div class="stack3">${q[1].map((o, j) => `<button data-q="${i}" data-v="${j}" aria-pressed="${s.check[i] === j}">${L(o)}</button>`).join("")}</div>${s.check[i] != null ? `<p class="why">${s.check[i] === q[2] ? L(T.yes) + " " + L(q[3]) : L(T.tryA)}</p>` : ""}</div>`).join("")}`;
const CRED = ["Story and activities are original. Influence", "கதையும் செயல்பாடுகளும் சொந்தப் படைப்பு. தாக்கம்", "Story, activities எல்லாம் original. Influence"];
const TODO = ["Your ticket is not punched yet. Finish this first:", "உங்கள் சீட்டு இன்னும் பதிவாகவில்லை. முதலில் இதை முடியுங்கள்:", "உங்க ticket இன்னும் punch ஆகல. First இதை முடிங்க:"], SKIP = ["Leave it for now and go to the next stop", "இப்போதைக்கு விட்டுவிட்டு அடுத்த நிறுத்தத்துக்குச் செல்", "இப்போதைக்கு விட்டுட்டு next stop-க்கு போ"];
const live = (n, d, s) => {
  const ok = doneList(n), miss = ok.map((o, i) => o ? "" : L(T.steps[i])).filter(Boolean);
  return `${d.mine ? mineBox(d, s) : `<h2>${L(T.doT)}</h2>`}<div class="stack3">${d.dos.map((x, i) => `<button data-act="${i}" aria-pressed="${s.act === i}">${L(x)}</button>`).join("")}</div>${s.act != null ? `<p class="why">${L(X.tellLater)} <a href="#missions">${L(X.quests)}</a></p>` : ""}
<h2 style="margin-top:30px"><label for="note-${n}">${L(T.noteT)}</label></h2><p class="small">${L(T.priv)}</p><textarea id="note-${n}" rows="4" data-note placeholder="${L(T.noteP)}"></textarea><div id="nh"></div>
${say(`<b>${L(T.circT)}.</b> ${L(d.circle)}`, HELPER)}
<div class="row">${s.punched && C.askFurther === "all" ? `<a class="btn" href="#further" data-fn="${n}">${L(FU.t)}</a>` : ""}${s.punched ? `<b>${L(T.done)}</b>` : miss.length ? "" : `<button class="go" data-punch>${L(T.punch)}</button>`}${s.punched ? (isOpen(n + 1) ? `<a class="btn" href="#stop-${n + 1}">${L(T.nexts)} ${S.lang === 1 ? "" : n + 1}</a>` : `<a class="btn" href="#tickets">${L(T.passT)}</a>`) : ""}</div>${s.punched ? "" : `<div class="todo">${miss.length ? `<p><b>${L(TODO)}</b></p><div class="row">${ok.map((o, i) => o ? "" : `<button class="go" data-step="${i}">${L(T.steps[i])}</button>`).join("")}</div>` : ""}${isOpen(n + 1) ? `<p class="small"><a href="#stop-${n + 1}">${L(SKIP)}</a></p>` : ""}</div>`}
${CROSS[gOf(n)] && s.punched && crossOpen(gOf(n)) ? crossBox(gOf(n), "b") : ""}<h2 style="margin-top:34px">${L(T.vidT)}</h2><p class="small">${L(T.vidN)}</p><ul class="vids">${d.videos.map(v => `<li><a href="${v.u}" target="_blank" rel="noopener"><b>${v.t}</b></a><br><span class="small">${v.by}</span><p>${L(v.d)}</p></li>`).join("")}</ul>
<p class="small">${L(CRED)}: ${d.credit}, UHV Foundation, AICTE (<a href="https://uhv.org.in/" target="_blank" rel="noopener">uhv.org.in</a>).</p>`;
};
const school = () => S.me && S.me.reg.length < 12;
const numBox = (id, t, len) => `<p><label for="${id}">${L(t)}</label><input type="text" id="${id}" inputmode="numeric" autocomplete="off" maxlength="${len}"></p>`;
const joinBox = () => S.me ? `<h2>${L(T.joinT)}</h2><p><b>${school() ? `${L(T.endW)} ${S.me.reg.slice(-4)}` : `${L(T.joined)} ${S.me.reg}`}</b><br>${S.err ? L(T.err[S.err]) : pending().length ? L(T.unsent) : L(T.synced)}</p>
${S.err === "code" ? `<form id="cf" novalidate><p><label for="jc">${L(T.newC)}</label><input type="text" id="jc" autocomplete="off" maxlength="30"></p><div class="row"><button class="go">${L(T.saveB)}</button></div><p id="je" role="alert"></p></form>`
    : school() ? `<h3>${L(T.linkT)}</h3><p>${L(T.linkS)}</p><form id="lf" novalidate>${numBox("jr", T.linkL, 16)}<div class="row"><button class="go">${L(T.linkB)}</button></div><div id="je" role="alert"></div></form>` : ""}
<p class="small">${L(T.joinS)}</p>${school() ? `<p class="small">${L(T.regP)}</p>` : ""}<button data-leave>${L(T.leave)}</button>`
  : `<h2>${L(T.joinT)}</h2>${colPick()}${!col() ? "" : !col().endpoint ? `<p>${L(X.colReg)}</p>` : `<p>${L(T.joinS)}</p><form id="jf" novalidate><p><label for="jc">${L(T.codeL)}</label><input type="text" id="jc" autocomplete="off" maxlength="30"></p>${numBox("jr", T.regL, 16)}<p class="small">${L(T.regH)} ${L(T.regP)}</p><div class="row"><button class="go">${L(T.joinB)}</button></div><div id="je" role="alert"></div></form>`}`;
function tickets() {
  const sc = (k, t) => `<div><h3>${L(t)}</h3>${C.selfCheck.map((q, i) => `<div class="scale"><div>${L(q)}</div><div class="row">${[1, 2, 3, 4, 5].map(v => `<button data-me="${k}" data-i="${i}" data-v="${v}" aria-pressed="${S[k][i] === v}">${v}</button>`).join("")}</div></div>`).join("")}</div>`;
  return `<section class="band soft"><div class="in"><h1>${L(T.passT)}</h1><p>${L(T.passS)}</p><p><a class="btn" href="#end">${L(JT.endB)}</a></p><div class="tix">${OPEN.map(n => { const y = st(n).punched; return `<a href="#stop-${n}" style="text-decoration:none" class="tik ${y ? "yes" : "no"}"><b>${n}. ${L(C.stops[n - 1].t)}</b>${y ? L(T.got) + ", " + y : L(T.notyet)}</a>`; }).join("")}</div></div></section>
<section class="band"><div class="in"><h2>${L(T.meT)}</h2><p>${L(T.meS)} ${L(T.selfP)}</p><div class="cols">${sc("pre", T.pre)}${sc("post", T.post)}</div></div></section><section class="band soft"><div class="in">${Object.keys(CROSS).map(g => crossOpen(g) ? crossBox(g, "b") : `<div class="cross"><h2>${L(JT.cross)}</h2><p>${L(jt(g, "wait"))}</p></div>`).join("")}</div></section><section class="band sea" id="join"><div class="in">${joinBox()}</div></section>`;
}
const tbl = (h, rows) => `<table><thead><tr>${h.map(x => `<th>${x}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td${i ? ` data-l="${h[i]}"` : ""}>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
/* ---- routing and events ---- */
window.APP = { L, C, T, get S() { return S; }, $, OPEN, openPerson, need, tbl, save, crossOf, crossLv, helpBox: () => helpBox(), render: t => render(t), toast: m => toast(m) }; // what further.js and mentor.js need
let cur = "";
const have = new Set(), LOADX = ["This page could not be loaded. Check your network and try again.", "இந்தப் பக்கத்தைத் திறக்க முடியவில்லை. இணைய இணைப்பைச் சரிபார்த்து மீண்டும் முயலுங்கள்.", "இந்த page load ஆகல. Network-ஐ check பண்ணி மறுபடி try பண்ணுங்க."], LOADB = ["Try again", "மீண்டும் முயல்க", "மறுபடி try பண்ணு"];
function chrome(h) {
  $("#nav").innerHTML = [["home", T.home], ["compass", T.comp], ["missions", X.quests], ["tickets", T.pass], ["together", T.tog], ["about", T.about]].map(([k, t]) => `<a href="#${k}" ${h === k || (k === "compass" && ["arrive", "know", "grow", "work", "give", "pause"].includes(h)) ? 'aria-current="page"' : ""}>${L(t)}</a>`).join("");
  [0, 1, 2].forEach(i => $("#lang-" + i).setAttribute("aria-pressed", S.lang === i));
  $("#ask").innerHTML = `<b>${L(T.ask)}</b>${GUIDE}`; $("#ask").setAttribute("aria-label", L(T.ask));
  $("#foot").innerHTML = `<div class="in"><p>Created by ${C.faculty}, ${C.college}</p><p>Influenced by the UHV-I course of UHV Foundation and AICTE. ${C.tamilReviewed ? "" : L(T.draft)}</p></div>`;
  $("#human").textContent = L(X.person);
}
function render(top) {
  hush();
  { // what this page needs first
    const h0 = location.hash.slice(1), k = /^stop-(\d+)$/.exec(h0), n0 = k && isOpen(+k[1]) ? +k[1] : 0;
    const want = n0 && C.askFurther === "all" && !have.has("further") ? ["further"] : n0 === 15 ? OPEN.filter(x => !STOPS[x]).map(x => "stop" + x) : n0 ? (STOPS[n0] ? [] : ["stop" + n0]) : (USES[h0] || []).filter(f => !have.has(f));
    if (want.length) {
      chrome(h0); $("#main").innerHTML = `<section class="band"><div class="in"><p role="status">${L(T.wait)}</p></div></section>`; cur = "";
      return void Promise.all(want.map(file)).then(r => {
        want.forEach((f, i) => r[i] && have.add(f)); if (location.hash.slice(1) !== h0) return;
        if (r.every(Boolean)) return render(top);
        $("#main").innerHTML = `<section class="band"><div class="in"><p role="alert">${L(LOADX)}</p><button class="go" id="again">${L(LOADB)}</button></div></section>`;
      });
    }
  }
  const h = location.hash.slice(1) || "home", m = /^stop-(\d+)$/.exec(h), n = m && isOpen(+m[1]) ? +m[1] : 0;
  document.documentElement.lang = S.lang ? "ta" : "en";
  $("#main").innerHTML = n ? stop(n) : h === "tickets" ? tickets() : h === "missions" ? missions() : h === "together" ? together() : h === "about" ? about() : h === "further" && C.askFurther ? further() : h === "mentor" ? mentor() : h === "end" ? endPage() : h === "compass" ? compassPage() : h === "arrive" ? arrivePage() : h === "know" ? knowPage() : h === "grow" ? growPage() : h === "work" ? workPage() : h === "give" ? givePage() : h === "pause" ? pausePage() : home();
  if (h === "further") furtherFill();
  if (h === "mentor") mentorFill();
  if (h === "end") endFill();
  cur = n;
  chrome(h);
  document.querySelectorAll("[data-listen],[data-listenk]").forEach(b => b.textContent = L(T.listen));
  const t = $("[data-note]"); if (t) { t.value = st(n).note; noteHelp(t); }
  if (n && STOPS[n].toy === "pot") drawPot(STOPS[n], st(n));
  $("#human").textContent = L(X.person);
  document.querySelectorAll("[data-saw]").forEach(t => { t.value = st(+t.dataset.saw).saw || ""; });
  const w = $(".wscroll"); if (w) { const nx = OPEN.find(n => !st(n).punched) || back().pop() || 1, b = WORLD[nx - 1].box; w.scrollLeft = (b[0] + b[2] / 2) / 1500 * w.scrollWidth - w.clientWidth / 2; }
  if (top) scrollTo(0, 0);
}
const noteHelp = t => { $("#nh").innerHTML = HELP_RE.test(t.value) ? helpBox() : ""; };
const upd = () => { save(); const f = document.activeElement, sel = f && f.dataset && Object.entries(f.dataset).map(([k, v]) => `[data-${k}="${v}"]`).join(""); render(); if (sel) { const e = $("#main " + sel); if (e) e.focus({ preventScroll: true }); } };
document.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  if (["cx", "kn", "gr", "wk", "gv"].some(k => b.dataset[k] === "fin")) setTimeout(sync, 400); // a mission was completed
  const d = b.dataset, s = cur ? st(cur) : null, has = k => k in d;
  if (b.id === "again") return render(true);
  if (b.id.startsWith("lang-")) { S.lang = +b.id.slice(5); save(); return render(); }
  if (b.id === "ask" || "coach" in d) return openCoach();
  if (b.id === "human" || has("human")) return openPerson();
  if (has("copy")) return copy(b);
  if (has("mood")) { mood = +d.mood; return render(); }
  if (has("tell")) { const q = st(+d.tell); q.told = +d.v; upd(); return void sync(); }
  if (has("duo")) { st(+d.duo).duo = true; toast(L(X.duoOk)); return upd(); }
  if (has("clip")) return playClip(+d.clip);
  if (has("listen")) return speak((b.closest(".card,.in").querySelector("[data-read]") || {}).innerText || "", b);
  if (has("listenk")) return speak($("[data-kural]").innerText, b, true);
  if (has("me")) { S[d.me][d.i] = +d.v; clearTimeout(sync.t); sync.t = setTimeout(sync, 8000); return upd(); }
  if (has("leave")) { if (!b.armed) { b.armed = true; b.textContent = L(T.leaveQ); return; } S = { lang: S.lang, college: S.college, stops: {}, pre: [], post: [] }; save(); toast("✓"); return render(); }
  if (has("cross")) { const v = crossOf(d.cross[0], d.cross[1]); if (v.length < 3) v.push(+d.v); save(); if (v.length === 3) sync(); render(); const c = $(`#cross-${d.cross} h3`) || $("#main [role=status]"); if (c) { c.tabIndex = -1; c.focus({ preventScroll: true }); c.scrollIntoView({ block: "center" }); } return; }
  if (!s) return;
  if (has("more")) { s.line = d.more === "all" ? 99 : (s.line || 1) + 1; upd(); const t = $(".tale").lastElementChild, m = $("[data-more]"); t.classList.add("pop"); (m || t).scrollIntoView({ block: m ? "end" : "center", behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" }); if (!m) { const q = $("[data-choice]"); if (q) q.focus({ preventScroll: true }); } return; }
  if (has("mine")) { s.mine = +d.mine; return upd(); }
  if (has("step")) { s.step = +d.step; save(); render(); const p = $(".steps"); p.scrollIntoView({ block: "center" }); p.children[s.step].focus({ preventScroll: true }); }
  else if (has("choice")) { s.choice = +d.choice; upd(); }
  else if (has("pile")) { s.sort.push(+d.pile); upd(); }
  else if (has("again")) { s.sort = []; upd(); }
  else if (has("peel")) { const i = +d.peel; s.peel = s.peel.includes(i) ? s.peel.filter(x => x !== i) : [...s.peel, i]; upd(); }
  else if (has("road")) { s.road[+d.road] = +d.v; upd(); }
  else if (has("fade")) { s.fade = s.fade || {}; s.fade[d.fade] = +d.v; upd(); }
  else if (has("need")) { (s.needs = s.needs || []).push(+d.need); upd(); }
  else if (has("needagain")) { s.needs = []; upd(); }
  else if (has("wish")) { s.radio = { w: +d.wish, h: [] }; upd(); }
  else if (has("tune")) { s.radio.k = +d.tune; if (!s.radio.h.includes(+d.tune)) s.radio.h.push(+d.tune); upd(); }
  else if (has("loud")) { s.radio.l = +d.loud; upd(); }
  else if (has("plank")) { (s.planks = s.planks || []).push(+d.plank); upd(); }
  else if (has("plankagain")) { s.planks = []; upd(); }
  else if (has("hot")) { s.sig = { w: +d.hot, q: [] }; upd(); }
  else if (has("brake")) { s.sig.b = 1; upd(); }
  else if (has("sigq")) { if (!s.sig.q.includes(+d.sigq)) s.sig.q.push(+d.sigq); upd(); }
  else if (has("who")) { s.lens = { w: +d.who, h: [] }; upd(); }
  else if (has("glass")) { s.lens.k = +d.glass; if (!s.lens.h.includes(+d.glass)) s.lens.h.push(+d.glass); upd(); }
  else if (has("flame")) { s.flames = s.flames || []; if (!s.flames.includes(+d.flame)) s.flames.push(+d.flame); upd(); }
  else if (has("thread")) { s.threads = (s.threads || []).filter(x => x !== +d.thread).concat(+d.thread); upd(); }
  else if (has("role")) { s.role = +d.role; upd(); }
  else if (has("order")) { s.ring = s.ring || { v: [] }; s.ring.v = s.ring.v.filter(x => x !== +d.order).concat(+d.order); upd(); }
  else if (has("give")) { s.ring.g = +d.give; upd(); }
  else if (has("drop")) { s.ripple = { w: +d.drop, k: 1 }; upd(); }
  else if (has("ripple")) { s.ripple.k++; upd(); }
  else if (has("today")) { s.now = s.now || {}; s.now[d.today] = +d.v; upd(); }
  else if (has("shut")) { s.shut = s.road[1]; s.road[1] = null; upd(); }
  else if (has("q")) { s.first = s.first || []; if (s.first[+d.q] == null) s.first[+d.q] = +d.v; s.check[+d.q] = +d.v; upd(); }
  else if (has("act")) { if (s.act !== +d.act) { s.act = +d.act; s.actAt = Date.now(); s.told = null; } upd(); }
  else if (has("punch")) { s.punched = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short" }); upd(); sync(); wonBox(cur); }
});
document.addEventListener("input", e => {
  const t = e.target;
  if ("pot" in t.dataset) { st(cur).pot[+t.dataset.pot] = +t.value; save(); drawPot(STOPS[cur], st(cur)); }
  if ("saw" in t.dataset) { st(+t.dataset.saw).saw = t.value; save(); $("#sh" + t.dataset.saw).innerHTML = HELP_RE.test(t.value) ? helpBox() : ""; }
  if ("note" in t.dataset) { st(cur).note = t.value; save(); noteHelp(t); }
});
document.addEventListener("change", e => { if (e.target.id === "col") { S.college = e.target.value; save(); render(); const x = $("#col"); if (x) x.focus({ preventScroll: true }); } });
addEventListener("hashchange", () => render(true));

/* ---- class register: sends only what joinS lists ---- */
function pending() {
  const sent = S.sent || [], out = [];
  OPEN.forEach(n => { const s = st(n), f = s.first || s.check; if (s.punched && STOPS[n] && !sent.includes("stop" + n)) out.push({ key: "stop" + n, k: "stop", n, max: STOPS[n].check.length, score: STOPS[n].check.filter((q, i) => f[i] === q[2]).length }); });
  Object.keys(CROSS).forEach(g => ["a", "b"].forEach(w => { const key = "x" + g + w; if (crossOf(g, w).length >= CROSS[g][w].q.length && !sent.includes(key)) out.push({ key, k: "cross", g: +g, w, level: crossLv(g, w) }); }));
  OPEN.forEach(n => { const t = st(n).told; if ((t === 0 || t === 1) && !sent.includes("t" + n)) out.push({ key: "t" + n, k: "tried", n }); });
  /* Inner Compass: only "mission completed". A college whose script is older than version 4 would lose these, so they wait and are tried again the next day. */
  if (S.cx && S.old !== new Date().toDateString()) ["a", "k", "g", "w", "v"].forEach((c, i) => ((S.cx[c] || {}).done || []).forEach((y, m) => { const key = "p" + (i + 1) + (m + 1); if (y && m < 4 && !sent.includes(key)) out.push({ key, k: "phase", p: i + 1, m: m + 1 }); }));
  ["pre", "post"].forEach(k => { const v = [0, 1, 2, 3, 4].map(i => S[k][i]); if (v.every(Boolean) && !(k === "pre" ? sent.some(x => x.startsWith("pre")) : sent.includes(k + v.join("")))) out.push({ key: k + v.join(""), k, v }); });
  return out;
}
const nap = ms => new Promise(r => setTimeout(r, ms));
async function ask1(me, more) {
  const url = col() && col().endpoint; if (!url) return { error: "net" };
  try {
    const r = await fetch(url, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ reg: me.reg, code: me.code, lang: S.lang, ...more }) });
    const j = await r.json(); return j.ok ? j : { error: T.err[j.error] ? j.error : "net" };
  } catch (e) { return { error: "net" }; }
}
/* A whole class may press the button together, so a refused call waits a little (a different time on each phone) and tries again. */
async function post(me, more, tries = 1) {
  for (let i = 1; ; i++) {
    const j = await ask1(me, more);
    if (!["busy", "net"].includes(j.error) || i >= tries || navigator.onLine === false) return j;
    await nap(1500 * i + Math.random() * 3500);
  }
}
/* What may be marked as sent after a good answer j. */
const gone = (items, j) => { const ok = j.v >= 4 || !items.some(i => i.k === "phase"); S.old = ok ? "" : new Date().toDateString(); return items.filter(i => ok || i.k !== "phase").map(i => i.key); };
const bare = items => ({ items: items.map(({ key, ...x }) => x) });
async function sync() {
  if (!S.me || sync.busy) return;
  const items = pending(); if (!items.length) return;
  sync.busy = true; const me = S.me, j = await post(me, bare(items), 3), e = j.error || ""; sync.busy = false;
  if (S.me !== me) return;
  if (!e) S.sent = (S.sent || []).concat(gone(items, j));
  S.err = e === "net" || e === "busy" ? "" : e; save();
  if (location.hash === "#tickets" && !$("#main").contains(document.activeElement)) render();
}
/* Join and link work in two steps: the number is read back first, and saved only after "Yes, this is me". */
document.addEventListener("submit", async e => {
  const f = e.target, id = f.id; if (!["jf", "lf", "cf"].includes(id)) return;
  e.preventDefault();
  const m = $("#je"), say = (t, x) => { m.textContent = L(t); if (x) x.focus(); }, b = f.querySelector("button.go"), num = $("#jr") ? $("#jr").value.replace(/[\s-]/g, "") : "";
  if (b.hidden) return;
  const wait = async p => { m.textContent = L(T.wait); f.querySelectorAll("button,input").forEach(x => x.disabled = true); const j = await p; f.querySelectorAll("button,input").forEach(x => x.disabled = false); return j; };
  const done = (me, items, t, j) => { S.me = me; S.err = ""; S.sent = [...new Set((id === "jf" ? [] : S.sent || []).concat(gone(items, j)))]; save(); render(); $("#join").scrollIntoView(); if (t) toast(L(t)); };
  if (id !== "lf" && !$("#jc").value.trim()) return say(T.err.code, $("#jc"));
  if (id === "cf") {
    const me = { ...S.me, code: $("#jc").value.trim() }, items = pending(), j = await wait(post(me, bare(items), 3));
    return j.error ? say(T.err[j.error]) : done(me, items, null, j);
  }
  if (!(id === "lf" ? /^\d{12}$/ : /^(\d{6,10}|\d{12})$/).test(num)) return say(T.err.reg, $("#jr"));
  const me = id === "lf" ? S.me : { reg: num, code: $("#jc").value.trim() }, more = id === "lf" ? { link: num } : {};
  const c = await wait(post(me, { check: true, ...more }, 3));
  if (c.error) return say(T.err[c.error]);
  const esc = v => String(v).replace(/[&<>"]/g, x => `&#${x.charCodeAt(0)};`), row = (t, v) => v ? `<li>${L(t)}: <b>${esc(v)}</b></li>` : "";
  m.innerHTML = `<div class="you"><h3 tabindex="-1">${L(T.isYou)}</h3><ul>${row(T.clsW, c.cls)}${num.length < 12 ? row(T.endW, num.slice(-4)) : row(T.yearW, c.year) + row(T.brW, c.branch) + row(T.rollW, num.slice(-3))}</ul><div class="row"><button type="button" class="go" data-yes>${L(T.yesMe)}</button><button type="button" data-no>${L(T.noMe)}</button></div></div>`;
  const lock = v => { b.hidden = v; f.querySelectorAll("input").forEach(x => x.readOnly = v); };
  lock(true); m.querySelector("h3").focus();
  m.querySelector("[data-no]").onclick = () => { m.textContent = ""; lock(false); $("#jr").focus(); };
  m.querySelector("[data-yes]").onclick = async () => {
    const items = pending(), j = await wait(post(me, { ...more, ...bare(items) }, 3));
    lock(false); if (j.error) return say(T.err[j.error]);
    done(id === "lf" ? { reg: num, code: me.code } : me, items, id === "lf" ? T.linked : null, j);
  };
});
addEventListener("online", sync);

/* ---- Saarathi's next-step rules ---- */
let mood = null;
function nextStep() {
  const due = OPEN.find(n => { const s = st(n); return STOPS[n] && s.act != null && s.told == null && (s.punched || s.actAt) && Date.now() - (s.actAt || 0) > 1728e5; });
  const mid = OPEN.find(n => { const s = st(n); return !s.punched && (s.choice != null || s.sort.length); }), nx = OPEN.find(n => !st(n).punched), full = k => [0, 1, 2, 3, 4].every(i => S[k][i]);
  if (due) return { k: "tell", t: L(X.sTell) + " " + L(STOPS[due].dos[st(due).act]), h: "missions", b: X.lTell };
  if (mid) return { k: "go", t: L(X.sGo) + " " + L(C.stops[mid - 1].t), h: "stop-" + mid, b: X.lGo };
  if (!full("pre") && !back().length) return { k: "pre", t: L(X.sPre), h: "tickets", b: X.lPre, alt: nx };
  if (nx) return { k: "next", t: L(X.sNext) + " " + L(C.stops[nx - 1].t), h: "stop-" + nx, b: X.lNext };
  return full("post") ? { k: "end", t: L(X.sAll), h: "end", b: JT.endB } : { k: "end", t: L(X.sEnd), h: "tickets", b: X.lPre };
}
function agentCard() {
  const a = nextStep(), any = back().length || OPEN.some(n => st(n).choice != null);
  return `<section class="band agent"><div class="in"><div class="say">${GUIDE}<div><p><b>${L(any ? X.again : X.hello)}</b> ${a.t}</p><div class="row"><a class="btn go" href="#${a.h}">${L(a.b)}</a>${a.alt ? `<a class="btn" href="#stop-${a.alt}">${L(T.start)}</a>` : ""}<button data-coach>${L(T.ask)}</button></div><details><summary>${L(X.why)}</summary><p class="small">${L(X.whyT[a.k])} ${L(X.whyP)}</p></details></div></div>
<div class="mood"><b>${L(X.mood)}</b><div class="row">${X.moods.map((m, i) => `<button data-mood="${i}" aria-pressed="${mood === i}">${L(m)}</button>`).join("")}</div>${mood != null ? `<p role="status">${L(X.moodA[mood])}</p>${mood === 3 ? `<button class="go" data-human>${L(X.person)}</button>` : ""}` : ""}</div></div></section>`;
}
/* ---- missions ---- */
function missions() {
  const mine = OPEN.filter(n => st(n).act != null && STOPS[n]), duo = OPEN.filter(n => X.duos[n]), tag = n => `<span class="small">${L(X.fromStop)} ${n}: ${L(C.stops[n - 1].t)}</span>`;
  return `<section class="band soft"><div class="in"><h1>${L(X.quests)}</h1><p>${L(X.questsS)}</p>${S.lang && !C.tamilReviewed ? `<p class="small">${L(X.review)}</p>` : ""}</div></section>
<section class="band"><div class="in"><h2>${L(X.mine)}</h2>${mine.length ? mine.map(n => { const s = st(n); return `<div class="quest ${s.told != null && s.told < 2 ? "lit" : ""}">${tag(n)}<h3>${L(STOPS[n].dos[s.act])}</h3><p><b>${L(X.how)}</b></p><div class="row">${X.res.map((r, i) => `<button data-tell="${n}" data-v="${i}" aria-pressed="${s.told === i}">${L(r)}</button>`).join("")}</div>${s.told != null ? say(L(X.resA[s.told]), HELPER) + `<label for="saw-${n}"><b>${L(X.saw)}</b></label><p class="small">${L(T.priv)}</p><textarea id="saw-${n}" rows="3" data-saw="${n}"></textarea><div id="sh${n}"></div>` : ""}</div>`; }).join("") : `<p>${L(X.none)}</p>`}</div></section>
<section class="band sea"><div class="in"><h2>${L(X.duo)}</h2><p>${L(X.duoS)}</p><div class="cols">${duo.map(n => `<div class="quest ${st(n).duo ? "lit" : ""}">${tag(n)}<h3>${L(X.duos[n])}</h3>${st(n).duo ? `<p><b>${L(X.duoOk)}</b></p>` : `<button data-duo="${n}">${L(X.duoGo)}</button>`}</div>`).join("")}</div></div></section>`;
}
/* ---- something returns to the village ---- */
function wonBox(n) {
  const D = $("#won"), nx = OPEN.find(m => !st(m).punched);
  D.innerHTML = `<h2 id="wt">${L(X.won)}</h2>${worldSvg(back(), 0, { only: n, pop: n, open: [] })}<h3>${L(WORLD[n - 1].t)}</h3><p>${L(T.done)}</p><div class="row"><button class="go" data-w="home">${L(X.see)}</button>${n === 15 ? `<button class="go" data-w="end">${L(JT.endB)}</button>` : ""}${nx ? `<button data-w="stop-${nx}">${L(T.nexts)} ${S.lang === 1 ? "" : nx}</button>` : ""}<button data-w="">${L(T.close)}</button></div>`;
  D.onclick = e => { const b = e.target.closest("[data-w]"); if (e.target === D || b) { D.close(); if (b && b.dataset.w) location.hash = b.dataset.w; } };
  D.showModal();
}
/* ---- a real person ---- */
async function copy(b, t) { try { await navigator.clipboard.writeText(t || $(b.dataset.copy).textContent); b.textContent = L(X.copied); } catch (e) { toast(L(T.err.net)); } }
function openPerson() {
  hush();
  const D = $("#person"), c = col(), tel = n => `<a class="btn" href="tel:${n.replace(/\D/g, "")}">${n}</a>`, row = (t, b, s) => `<li><div><b>${L(t)}</b>${s ? `<span class="small">${s}</span>` : ""}</div>${b}</li>`;
  D.innerHTML = `<h2 id="pt">${L(X.person)}</h2><p>${L(X.personS)}</p><ul class="plist">${row(X.p1, "", L(X.p1s))}${row(X.p2, c && c.counselling ? tel(c.counselling) : "", c && c.counselling ? L(c.name) : L(X.p2s))}${row(X.p3, tel("14416"))}${row(X.p4, tel("112"))}${row(X.p5, tel("1800-180-5522"))}</ul><h3>${L(X.sayT)}</h3><p class="qcard" id="sayq">${L(X.sayQ)}</p><div class="row"><button data-copy="#sayq">${L(X.copy)}</button><button data-x>${L(T.close)}</button></div>`;
  D.onclick = e => { const b = e.target.closest("button"); if (e.target === D || (b && "x" in b.dataset)) D.close(); };
  D.showModal();
}

/* ---- coach ---- */
function openCoach() {
  hush();
  const D = $("#coach"), chips = `<button data-k="c">${L(X.circ)}</button><button data-k="m">${L(X.mem)}</button>` + COACH.map((c, i) => c.q ? `<button data-c="${i}">${L(c.q)}</button>` : "").join("");
  D.innerHTML = `<div class="chead">${GUIDE}<h3>${L(T.ask)}</h3><button data-x>${L(T.close)}</button></div><div class="log" aria-live="polite"><p>${L(T.hi)}</p></div><div class="chips">${chips}</div><p class="small tel"><a href="tel:14416">Tele-MANAS 14416</a> · <a href="tel:112">112</a>${col() && col().counselling ? ` · <a href="tel:${col().counselling.replace(/\D/g, "")}">${col().counselling}</a>` : ""}</p><form class="row"><input type="text" id="cq" autocomplete="off" aria-label="${L(T.type)}" placeholder="${L(T.type)}"><button class="go">${L(T.send)}</button></form>`;
  const log = D.querySelector(".log"), add = (t, c) => { const p = document.createElement("p"); if (c) p.className = c; p.textContent = t; log.append(p); p.scrollIntoView({ block: "nearest" }); };
  const acts = l => { const p = document.createElement("div"); p.className = "chips"; l.forEach(([t, f, c]) => { const b = document.createElement("button"); b.textContent = t; if (c) b.className = c; b.onclick = f; p.append(b); }); log.append(p); p.scrollIntoView({ block: "nearest" }); };
  const person = [L(X.person), () => { D.close(); openPerson(); }, "go"], go = n => [L(X.open) + " " + n, () => { D.close(); location.hash = "stop-" + n; }];
  const rel = i => { const l = (COACH[i].go || []).map(r => r === "p" ? person : go(r)); if (l.length) acts(l); };
  const circle = () => { const l = []; Object.keys(S.stops).forEach(n => STOPS[n] && (S.stops[n].sort || []).forEach((v, i) => { if (v) l.push(STOPS[n].sort[i]); })); if (!l.length) return reply(L(X.circ0)); reply(L(X.circ1)); acts(l.slice(0, 5).map(t => [L(t), () => { const q = L(X.circ2[0]) + "\"" + L(t) + "\"" + L(X.circ2[1]); add(q); const b = log.lastChild; b.className = "qcard"; acts([[L(X.copy), e => copy(e.target, q)]]); }])); };
  const memory = () => { const v = Object.values(S.stops), m = [back().length, v.reduce((a, s) => a + (s.sort || []).filter(x => x === 1).length, 0), v.filter(s => s.act != null).length, v.filter(s => s.note || s.saw).length]; if (!m.some(Boolean)) return reply(L(X.mem0)); reply(L(X.mem1) + "\n" + X.mem2.map((t, i) => L(t) + ": " + m[i]).join("\n")); if (!S.me) acts([[L(X.memClr), e => { if (!e.target.armed) { e.target.armed = 1; e.target.textContent = L(T.leaveQ); return; } S = { lang: S.lang, college: S.college, stops: {}, pre: [], post: [] }; save(); render(); reply(L(X.mem0)); }]]); };
  const reply = t => { add(t); if (t === helpText()) return acts([person]); D.classList.add("talking"); clearTimeout(openCoach.t); openCoach.t = setTimeout(() => D.classList.remove("talking"), Math.min(5000, t.length * 25)); };
  D.onclick = e => { const b = e.target.closest("button"); if (e.target === D || (b && "x" in b.dataset)) return D.close(); if (b && b.dataset.c) { const c = COACH[b.dataset.c]; add(L(c.q), "me"); reply(L(c.a)); rel(+b.dataset.c); } else if (b && b.dataset.k) { add(b.textContent, "me"); (b.dataset.k === "c" ? circle : memory)(); } };
  D.querySelector("form").onsubmit = e => {
    e.preventDefault(); const i = $("#cq"), q = i.value.trim(); if (!q) return; i.value = ""; add(q, "me");
    if (HELP_RE.test(q)) return reply(helpText()); // first: the writer may be the one in danger
    if (HELP_OTHER.test(q)) { reply(L(HELP_FRIEND)); return acts([person]); }
    const c = [...COACH].reverse().find(c => c.re.test(q)); reply(L(c ? c.a : COACH_NO)); if (c) rel(COACH.indexOf(c)); if (!c || !(c.go || []).includes("p")) acts([person]); // a person is one tap away after every typed message
  };
  D.showModal();
}
if (window.speechSynthesis) speechSynthesis.getVoices();
/* The page shows at once. A returning learner's own stops follow, then the next one on a quiet moment. */
render(true);
Promise.all(OPEN.filter(n => { const s = S.stops[n]; return !STOPS[n] && s && (s.choice != null || s.act != null || s.punched || (s.sort || []).length); }).map(need)).then(r => {
  if (r.length && !cur && !/^(further|mentor|together|about|compass|arrive|know|grow|work|give|pause)$/.test(location.hash.slice(1)) && !/^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName)) render();
  sync();
  const nx = OPEN.find(n => !st(n).punched && !STOPS[n]); if (nx) setTimeout(need, 2500, nx);
});
}

/* Keeps a copy on the phone, so that the site opens without a network after the first visit. */
if ("serviceWorker" in navigator && /github\.io$|^127\.0\.0\.1$/.test(location.hostname)) addEventListener("load", () => setTimeout(() => navigator.serviceWorker.register("sw.js").catch(() => {}), 4000)); // after the first page, so that it does not slow it
