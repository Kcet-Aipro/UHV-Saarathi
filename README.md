# UHV with Saarathi

Static site for a beyond-curriculum journey in Universal Human Values (15 stops, 7 written).

- `config.js`: cohort, stop titles, self-check, video list, counselling cell contact. Edit this for each cohort.
- `stop1.js` to `stop7.js`: one file per stop. Every student text is `[English, Tamil, Thanglish]`.
- `saarathi.js`: drawings and Saarathi's scripted replies, including the help message.
- `cast.js`: guide characters. Set `guide` and `helper` in `config.js`.
- `app.js`, `style.css`, `index.html`: the site itself.

To publish: upload all files to the repository root, then Settings > Pages > Deploy from branch > main > root.

Stories, activities and drawings are original. Influence: UHV-I material by NC-UHV, AICTE and UHV Foundation (uhv.org.in). Do not upload their slides or books here.

Tracking: paste Code.gs into a Google Sheet (Extensions > Apps Script), deploy it as a web app, and put its address in `endpoint` in `config.js`. Never put the class code here.

Pacing: self-paced by default. For fixed dates, set `pace: true` and fill `opens` in `config.js`. Raise "Open stops" in the Sheet as new stops are added.
Tamil: when a stop is approved, delete its `taReviewed: false` line.

Each stop file has a `kural` line: number, the two lines of the verse, and the meaning in three languages.
