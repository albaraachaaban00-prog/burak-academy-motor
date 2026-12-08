# Burak Academy – game engine

**Rules: read `KURALLAR.md` first.**

Engine files: `build.py`, `head.html`, `lang.js` (Turkish + English), `helpers.js`, `tpl.js`, `qhelp.js`, `report.js`, `flow.js`.
One engine, one lesson design (06.12.2026). The old engine lives only on the branch `eski-motor-v1`; old topic sources are in `arsiv/konular-eski-motor/` (they need that branch to build).

## Use
```
git clone --depth 1 https://github.com/albaraachaaban00-prog/burak-academy-motor motor
python3 motor/build.py "<topic folder>"   # folder contains data.js + sim.js
```
Output (YKS / MEB → Turkish, Cambridge → English):
- `Öğretmen.html` (Teacher.html) — lesson flow
- `Öğrenci.html` (Student.html) — classwork, topic summaries, all-ideas chapter summary, Ödev per topic, report buttons
- `Bölüm özeti.html` (Chapter summary.html) — the main ideas of the chapter; made when `CHSUM` exists

Curriculum: `data.js` → `TOPIC.curriculum` = `'YKS'` (default) / `'MEB'` / `'Cambridge'`.

## Folders
- `konular/<no> <name>/` → each topic's `data.js` + `sim.js` (HTML files are not kept in the repo).
- `ornek/6.9 Ornek Ders/` → the sample lesson (2 topics, 1 experiment each) — copy its format; test engine changes here.

## data.js
- `TOPIC = {no, name, id, welcome, badge, icon, curriculum}`
- `LV[k]` (one experiment): `part`, `title`, `q, o, a, mis` (real question: asked first, then again after the simulation), `an:{title, words, q:{q,o,a,mis}, link}` (analogy: 1 question + picture; `words` = analogy words build.py keeps out of questions/summaries), `task`, `idea`, `pq` (easy), `hq` (💎 hard, student file).
- `LV[k].pts` (08.12.2026) = `[{q, o, a, mis, t}]` — one reasoning question per idea; `t` = the short idea shown after the right answer. With `pts`, `idea` and `CH.cards`/`SUMM` can be left out (topic summary = the pts questions). `an` is optional (hard ideas only).
- `LV[k].sum` = `[[text,[opt1,opt2],answerIndex],…]` short summary card after the idea questions. `pts` item `{tri:{top,l,r,n:{letter:'name (unit)'}}, t}` = formula triangle. Any question can be `{q, steps:[{q,o,a,mis,ex},…]}` (a → b → c). `an.match=[['picture part','physics idea'],…]` replaces `an.q`. `simSort({table:true,…})` = two-column table.
- Math text: `FR('q','t')` fraction, `<sup>2</sup>` power, `SQ('x')` root (qhelp.js).
- `CH[i]` (one topic/page): `name, num, from, to, c`, `cards:[summary card indexes]`, `q` (topic summary question covering all its ideas), `explain:{p, w:[3 words]}`.
- `SUMM` = summary cards `{t, c, pic, lines:[[text,[options],answer],…]}`.
- `CHSUM = {full:[[group,[[text,[options],answer],…]],…], main:[[text,[options],answer],…], qsFull:[…], qsMain:[…]}` — `full` goes in the student file, `main` is its own file; each list of questions covers all ideas of its summary.
- `HW = [{t, lvl, c, fig, q, o, a, ex, mis, cols?, rev?}]` — `t` = topic index (one Ödev page per topic; each topic needs easy + medium + hard).
- `PYQ` (optional past-exam twin) = `{q, o, a, ex, mis, src:{exam, year, no, url}}`.

## sim.js
`SIM = [{anaPic: () => svg, real: simSlider(...) / simSort(...) / …}, …]` — one entry per experiment.

## Shortcuts
- **Questions** (`qhelp.js`): `ROM('I','II','I,II','I,III','I,II,III')`, table options `TBO(['Artırır','Azaltır'],'00','01',…)`, ordering `SEQ('MKNL',…)`. No "Cevap: X" needed (engine adds it).
- **Experiments** (`tpl.js`): `simButtons`, `simSlider` (+ `meas` table/graph), `simToggles`, `simCases`, `simSort` (tap a card, then its group; wrong group → shake, no answer shown). A topic writes only `draw(st)` (and `panel(st)` if needed).
- **Drawing** (`helpers.js`): `zz`, `seg`, `cl`, `fx`, `emo`, `lbl`, `arrow`, `pill`, `therm`, `flame`, `panelH`, `barsH`.
