# UHV with Saarathi

A free, self-paced journey in Universal Human Values: 15 stops, all open. English, Tamil and Thanglish. No login needed.

## For another college

1. Create a blank Google Sheet, open Extensions > Apps Script, paste `Code.gs`, save, and run `setup` once.
2. In the Sheet, fill `Settings` (college code, branches, college name) and `Classes` (class name, strength, and Yes where first-year students have no register number yet). UHV menu > Make codes for new classes gives each class its code. Learners then join by themselves with that code and their 12-digit register number. `Roster` is optional.
3. Deploy > New deployment > Web app: run as yourself, access for Anyone. Copy the web address.
4. Send three things to the site owner: college name, counsellor's phone number, web address. They become one entry in `colleges.js`.
5. Share the site link with your code at the end, for example `?c=kcet`.

Your students' records go only to your own Sheet. Never put a class code or a student list in this repository.

## Files

- `colleges.js`: one entry per college. `config.js`: stops, self-check, videos, guides.
- `stop1.js` to `stop15.js`: one file per stop. Every student text is `[English, Tamil, Thanglish]`. `kural` holds the verse and its meaning.
- `world.js`: the village drawing. `agent.js`: words for missions, suggestions and "Talk to a person".
- `topics.js`: Saarathi's further topics and replies.
- `pages.js`: "Together in class" and "About". `end.js`: Journey's end, the letter and the keepsake.
- Stops and these pages load only when opened (`file()` in `app.js`).
- `voice/`: recorded stories. List the stop in `voices` in `config.js`; the phone's own voice reads the rest. Keep each file under 300 KB, and keep a signed consent from every reader outside this repository.
- `circle.js`: the 15-minute online circle plans, shown on the mentor page.
- `mentor.js`: the mentor page (`#mentor`, by link only): ready messages for a class group, by stop.
- `further.js`: the "Ask further" page (`#further`). `askFurther` in `config.js` sets who sees it.
- `compass.js`: Inner Compass (`#compass`) and its first phase, Arrive (`#arrive`). `know.js`: its second phase, Know (`#know`). `grow.js`: its third phase, Grow (`#grow`), the 21 days. `work.js`: its fourth phase, Work (`#work`), with one fictional case for each branch in `WB`. `give.js`: its last phase, Give (`#give`). `pause.js`: the daily pause (`#pause`). Answers stay on the phone. For a student who joined a class, only "mission completed" goes to the Sheet, and only if `Code.gs` is version 4 or later.
- `cast.js`, `saarathi.js`: characters and Saarathi's scripted replies. `app.js`, `style.css`, `index.html`: the site.
- `sw.js`: keeps an offline copy on the phone. Add any new file to its list.
- `Code.gs`: the tracking Sheet's script. The site itself does not use it.

When the Tamil of a stop is approved, delete its `taReviewed: false` line.

## Credits

Stories, activities and drawings are original, created at KCET, Cuddalore. Influence: UHV-I material by NC-UHV, AICTE and UHV Foundation (uhv.org.in). This is not an official UHV Foundation or AICTE site. Do not upload their slides or books here.
