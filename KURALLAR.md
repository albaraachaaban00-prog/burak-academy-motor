# Burak Academy – simulation game rules (single source)

This file is the **single source of rules** for all projects. The `burak-academy-simulation` skill only tells Claude to read it. Claude makes every rule change here and pushes it; the teacher never has to save anything.
There is **one engine and one lesson design** (06.12.2026). The old engine is kept only on the branch `eski-motor-v1` (to rebuild old games); old topic sources are in `arsiv/konular-eski-motor/`.

## 1. Saving usage (teacher's wish — always)
- Before **each heavy step**: say the step + weight (light/medium/heavy) + a cheaper way → wait for OK. Light work (answering, small fixes) is done directly.
- **Every improvement request:** first look for the lightest design (preferably added to the engine once, so new topics write nothing extra). Before doing it, say: cost per new game (none/light/medium/heavy) + one-time cost + lighter options and their downsides. If it adds cost per topic, wait for the teacher's choice.
- Each topic in a **new chat**. The teacher sends changes together; all are done in one turn.
- Book pages: find the page range from the contents first, read only those pages. Page index: Education project "Rules/Book Index – TYT Fizik". Book PDFs on the computer are Dropbox-linked and can't be opened: the book (or just the topic pages) is attached in the chat.
- Test: build + full headless play-through (error check); at most 1 screenshot.
- Every new decision/rule is saved and reported as "📌 Eklendi: …": general rule → **this file, edited and pushed by Claude (automatic; no skill cards, the teacher presses nothing)**; a decision for one project only → that project's memory/doc. Updates apply only to the newest game; old games are not updated.
- **Engine change:** first on a separate test branch (`deneme-…`), shown with the sample lesson; when the teacher says "beğendim", Claude merges it into `main` and pushes (the teacher does nothing on GitHub).
- **Language (02.12.2026):** rules, notes, indexes and docs are in **English**. Stays Turkish: everything YKS/MEB students see, quoted exam wording, student file names, code names and repo folder names, book titles.

## 2. Engine and topic files (GitHub)
- `add_repo` (owner: albaraachaaban00-prog, repo: burak-academy-motor, access: push) → `git clone --depth 1 https://github.com/albaraachaaban00-prog/burak-academy-motor motor`.
- Read `motor/KURALLAR.md` (this file) first, then `motor/README.md` (data format, templates, shortcuts). The engine is never rewritten by hand.
- Topic folder: `motor/konular/<no> <name>/` (other project: `motor/konular/<project>/<no> <name>/`, e.g. `SAT/…`) → write only `data.js` + `sim.js` → `python3 motor/build.py "<folder>"` (checks the data).
- When done, the topic files are pushed to GitHub. HTML files are not put in the repo or the project; they are sent to the teacher.
- **File names sent to the teacher (07.12.2026):** always start with the agreed topic number: `<no> <name> - Öğretmen.html`, `… - Öğrenci.html`, `… - Bölüm özeti.html` (Cambridge: `- Teacher.html` …). No commas or other special characters in the name.
- **Sample lesson: `ornek/6.9 Ornek Ders/`** — 2 topics on separate pages, 1 experiment each. Every engine change is tested here first. All projects use the same engine: one improvement reaches all of them.

## 3. Lesson design (approved 06.12.2026)
- **Before each lesson:** check the best teaching style with the teacher (e.g. maths-heavy topics may need a different flow) and suggest improvements for that lesson's self-learning. Wait for the teacher's choice.
- **Self-learning:** the game must teach without the teacher explaining. **No rote learning:** lists like causes / what we must do are reached by an activity (e.g. sorting cards into groups with `simSort`) — never just told.
- **3 files** (Cambridge names in brackets):
  1. **Öğretmen.html** (Teacher.html) — the lesson flow below, no summary, no report buttons.
  2. **Öğrenci.html** (Student.html) — topic by topic: each experiment's ✏️ easy question + 💎 hard question (no "Buna göre" question here) → 📋 topic summary + its questions; after the last topic 📌 the past-exam twin (if any) and the 📚 "Bölümün bütün fikirleri" page + its questions; then 🏛️ the **"ÖSYM Çıkmış Sorular" page** (see §5); then **📝 Ödev, one page per topic**. **Only this file has the report-sending buttons (PDF / WhatsApp).**
  3. **Bölüm özeti.html** (Chapter summary.html) — only the main ideas of the chapter (a short cause→effect chain) + the questions covering them. **Paused (07.12.2026): not made or sent for now — only when the teacher asks for it again.**
- **Teacher flow per experiment:** 1) 🤔 the real "Buna göre" question first, to motivate — the student picks, no feedback, no points → 2) 💡 **BENZETME — only for hard ideas** that students can't understand without it (08.12.2026); ideas understood directly (e.g. opening a switch) have no analogy (`an` left out): **1 question, then 1 picture under it** (the answer can be seen in the picture; the question does not start with "Resme bakın"; no analogy simulation); the link sentence appears right after the answer → 3) 🔬 **GERÇEK**: the first question asked again (scored), **then the real simulation under it** to check the answer → 3b) 💡 **FİKİRLER** (08.12.2026): the experiment's ideas as **short points, one per idea**, each reached by its own small **reasoning question** (not rote, not a fill-in word); the point text opens after the right answer = the interactive summary after each experiment (`pts`). This replaces the long idea paragraph. → 4) ✏️ easy question (optional ⏱ 1-minute timer) → at the end of each topic 🗣️ **"Arkadaşlarınıza anlatın"**: 1 short prompt + 3 key words + "Anlattım ✔" (recorded in the report).
- **💎 Hard question:** 1 per experiment, in the student file after that experiment's question, in a closed box "Erken bitirenler için" for fast finishers; no timer; **bonus ⭐ only**, shown separately in the report.
- **Analogies are only for understanding:** analogy words (coat, bathtub, tap…) appear only in the teacher file's BENZETME part and the explain card — **never in any summary, question, hint (`mis`), explanation (`ex`) or Ödev** (`an.words` lets build.py check this).
- **Short summary card after each experiment (08.12.2026):** after the 💡 idea questions, a very short interactive card (`sum`: lines with a gap + 2 choices). The student file's topic summary is built from these cards + the idea questions — no separate SUMM is written.
- **Analogy = one model + matching (08.12.2026):** at most **one analogy model per topic** (usually on its first experiment), covering all its hard ideas: 1 picture + a matching activity (`an.match`: picture part ↔ physics idea). A good analogy maps every part clearly, is familiar to students and has no misleading part. Easy ideas get no analogy.
- **Improvement requests (08.12.2026):** for every improvement the teacher asks for, first evaluate it honestly (good / weak and why) and suggest a better or cheaper version if there is one — briefly — before building.
- **Before each new game (08.12.2026):** 1) send a **very short plan** (max ~6 short lines, no paragraphs): experiments, analogy model, teaching-style tools (triangle, table, steps…), question count, cost. 2) After the OK, build a **mini test = only the hardest experiment** (full flow, Öğretmen + Öğrenci) and send it as `<no> … TEST - Öğretmen.html`. 3) The teacher tests and sends all edits in one message; then build the rest of the game with those edits.
- **Teacher's teaching style (08.12.2026)** — from the project doc "Rules/Teaching Style.md" (updated after every uploaded lesson; Claude copies new style rules here so games follow them without extra reading). **Use only the styles that fit the lesson — not all of them in every game** (09.12.2026); the short plan before each game names the chosen ones:
  - idea questions are short two-option questions, one per idea;
  - every 3-quantity formula gets a **formula triangle** (`tri` in `pts`): tap a letter → rearranged formula as a fraction, with names and units;
  - two-group classifications use the **two-column table** (`simSort` with `table:true`);
  - hard questions and Ödev hard questions are **step questions** (`steps`: a → b → c), like the board;
  - practice order: main quantity first, then rearranged ones; definitions in full syllabus wording;
  - **factor ideas** (e.g. length / area → resistance) as a **3-step chain** in `pts`: compare two pictures ("Which is harder to pass? A or B") → "So which has the bigger quantity?" → "So if X increases, Y ↗ or ↘?"; plus one **match-the-graph** question per relationship (08.12.2026, from G10 16.5).
- **Every idea has its own question (08.12.2026):** no idea (definition, symbol, unit, rule) is only told — each is asked deductively in `pts`. **Topic summary** in the student file = the topic's `pts` questions (no separate SUMM cards are written).
- **Summaries:** every **topic summary includes all ideas of its topic**. The chapter summaries ("Bütün fikirler" in the student file, "En önemli fikirler" in the Bölüm özeti file) are worded differently from the topic summaries (build.py rejects repeated lines). **After every summary come the minimum questions that cover all the ideas of that summary.**
- **Answers:** a wrong answer never shows the correct option — the `mis` hint is shown and the student tries again until correct. Timer end → the answer is not shown either. **Points only for the first try**; the report shows the number of tries.
- **Nothing is locked:** every part is open from the start; the order is only a suggestion. "Deneyi tekrar oynat" exists. Plain language: short sentences, one idea per sentence. Turkish uses **"siz"**.
- **End of every file:** ⭐ rating + "suggestions to improve" box — no send button; whatever the student chooses or writes goes into the report directly.

- **📖 Konu anlatımı file (10.12.2026, test on branch `deneme-konu-anlatimi`):** for lessons where the simulation would be too long, ONE file `<no> <name> - Konu anlatımı.html` (Cambridge: `Lesson.html`): each topic is explained directly like the book (`LV[k].ders` blocks: text lines, `{h}` subtitle, `{f}` formula box, `{li}` list, `{fig}` drawing, `{note}` book side-note, `{ex:{q,s:[steps]}}` worked example in a → b steps, optional `{sim:1}` = a closed "İsterseniz deneyin" simulation) → ✏️ easy TYT question + 💎 hard step question → topic summary (`sum` gap card) + summary question → Ödev + report buttons. No first question, analogy, idea questions or teacher file. build.py makes this file when `ders:` exists.

## 4. Planning (before writing, teacher's OK)
1. List of ideas from the source + curriculum check (missing ideas are reported separately).
2. Each idea → 1 experiment (source order) + which template; for each experiment the analogy (question + picture) is planned. Group the experiments into topics (pages).
3. Question plan: topic summary questions, chapter summary questions, Ödev per topic (count, easy/medium/hard, style of each question).
- If the topic number is unknown, ask. One topic = one game; a very big topic can be split, two very small ones merged (suggest it to the teacher).
- Information needed for the exam but not in the book is reported if added; contradicting book information is not used and is reported. An important side-note idea either gets its own experiment or stays out of the summaries/questions.
- PDFs over 100 pages: text only; big books are split into ≤100-page parts.
- **Coverage table before delivery:** every summary line/question → which experiment; every idea → easy question and summary line; each summary's questions → all ideas of that summary; each topic's Ödev → every idea of the topic.

## 5. Experiments
- **As few experiments as possible (08.12.2026):** merge simulations — ideally **one experiment per topic page** (one simulation with several stages/cases), so the lesson stays short. Every idea still gets its own `pts` question. **Every idea in a summary or question is first seen in an experiment**. Animations never teach a wrong idea; representative values are labelled "temsilîdir".
- Templates (`tpl.js`): `simButtons` · `simSlider` (+ `meas` table/graph) · `simToggles` · `simCases` · `simSort` (sorting, no rote; the engine shuffles the cards every time — never list them in group order). The topic writes only `draw(st)` (and `panel(st)` if needed); an experiment that fits no template is written specially.
- Relation/formula topics: measurement table + graph (`simSlider` + `meas`, at least 3 measurements).
- **Formulas in math form (08.12.2026)** in all text, questions, options and summaries: fractions with `FR('q','t')`, powers with `<sup>2</sup>`, roots with `SQ('…')` — never linear like "q / t". Short labels inside simulation drawings may stay linear.
- SVG text must be readable on phones (≥ 18–20 px in wide drawings; a narrow drawing + `panel` is preferred).
- Drawing shortcuts: `lbl`, `emo`, `zz`, `seg`, `cl`, `fx`, `arrow`, `pill`, `therm`, `panelH`.

## 6. Questions
- Official exam look. **Difficulty ≈ 50% easy / 30% medium / 20% hard**, easy → hard, level written. Ödev: for each topic the **minimum** questions that cover all its ideas, with easy, medium and hard (`HW[i].t` = topic). The engine always orders them easy → medium → hard.
- **Explanation (`ex`) short: 1–2 sentences.** "Cevap: X" is not written (the engine adds it). Correct options are spread across positions.
- **`mis`: only 1 per question**, on the most common wrong option (≈ 6–8 words); it is shown as the hint after a wrong answer.
- Option shortcuts: `ROM(...)` premises, `TBO(...)` table options, `SEQ(...)` ordering.
- Ödev may include 1 review question from the previous topic: `rev:'<no>'`.
- No teacher answer-key PDF (answers and explanations are inside the game).
- **📌 Past-exam twin – 1 per game (student file):** same idea, style and difficulty as the topic's most typical real past question; numbers/context/wording changed (never copied – copyright ÖSYM/Cambridge, games are on a public site). Above it the **exam, year and question number** ("📌 ÇIKMIŞ SORU TARZI · TYT 2023 · Soru 14" / "PAST-EXAM STYLE · 0625/22 May/June 2024 · Q7"); below it a "📄 Asıl soruyu çözün" button (official booklet link). Year/number are never written without checking an official source; if no question fits, tell the teacher. Data: `const PYQ = {q, o, a, ex, mis, src:{exam, year, no, url}}`.
- **🏛️ "ÖSYM Çıkmış Sorular" page (06.12.2026, YKS; student file, after the 📚 chapter summary + its questions, before Ödev):** all **real TYT physics questions from 2018 on** that test this chapter's ideas. Questions are **never retyped** (copyright ÖSYM, public site): each row shows **"TYT 2023 · Soru 14"**, the idea it tests (1 short line), a **"📄 Soruyu aç"** button (official ÖSYM booklet link) and **A–E answer boxes**, checked automatically against the official answer key. Wrong answer → "Tekrar deneyin" (no correct option shown), points only for the first try. Order: newest year first. Year, number and answer are always checked from the official ÖSYM booklet + answer key, never guessed; if the chapter has no such question, tell the teacher and leave the page out. Data: `const OSYM = [{exam:'TYT', year, no, url, a, idea}]`. Shown in the report as its own section. Needs engine support (not built yet).
- **Summary lines:** every idea included, close ideas merged into one line; a critical link asked separately in exams keeps its own line. Each card has a small drawing.

## 7. Curriculum specifics
- **YKS (TYT/AYT):** sources (06.12.2026): TYT games use **345 TYT Fizik** as the reference book (the teacher has it); real ÖSYM TYT/AYT papers for question styles and the MEB learning outcomes for scope. The 3D Yayınları book and föy PDFs are no longer used. 5 options A–E; question stem bold; negative word <u>underlined</u>; premise questions in ÖSYM layout (I., II., III. on separate lines); 2–3-part options as a table (`cols`). Topic number from the book; otherwise suggest the next number.
- **Cambridge (IGCSE 0625):** book Marshall Cavendish ("IGCSE Physics 1–5"); G09 = chapters 1–14, G10 = 15–22; 4 options A–D; stem not bold; negative word "NOT"; syllabus check with the current 0625 (2026–2028) objectives (Core + Supplement); the old past-paper file is not used (2023+ past papers may be given as an extra source). An objective taught in another chapter is left to that chapter's game (e.g. electric field 16.2, "coulomb" and a.c./d.c. 16.3, a.c. generator 18.2). Cambridge units and terms ("thermal energy", "N/kg"). Site card label: G09/G10 · CH n. 16.1 and 16.2 stay in the old format.
- **MEB:** everything as YKS + before each TYT-style question 1 MEB common-exam style question (short answer / open-ended) – no engine support yet; details in the Education project's "Rules/MEB Physics Rules".
- **Other projects (SAT, CSCA, …):** same game design and rules; only language, sources, exam question style and option count follow that exam. These are agreed with the teacher in the first game and added here as a short item. A new curriculum first needs language/label support in the engine (lang.js, both languages), with the cost told to the teacher.

## 8. Results and site
- Report (student file only, 06.12.2026), teacher WhatsApp 905537978520:
  - **📲 WhatsApp (PDF)** = only the **student report** (1 page): name/class/date/time, score tiles (first-try %, points, 💎 bonus, tries), results by section (each topic: classwork, 💎, topic summary question, Ödev by level; chapter summary), 💪 strong ideas / ↻ needs review, ⚠️ points that were hard (hints from wrong answers), not done, 🎯 advice, ⭐ rating + suggestion.
  - **⬇️ Download (PDF)** = the same report on page 1 + **the whole work in detail** (every question, the right answer, the first wrong choice, tries, explanation).
  - **💬 WhatsApp text** = the same report as a message.
- Google Sheet (optional): `RESULTS_URL` = Apps Script (personal Gmail, access "Anyone"), the same URL for all games.
- Wrong codes: `Exp1-A` analogy, `Exp1-R` real question, `Exp1-Q` easy (`⏰` = time up), `Exp1-H` hard, `Sum1.3` summary gap, `SumQ1` topic summary question, `ChSum-…` / `ChSumQ-…` chapter summary, `E2=C` Ödev, `PastQ` past-exam twin, `OSYM-2023-14=B` real ÖSYM question.
- Site: burakacademy.pages.dev (Cloudflare); folders `yks/`, `cambridge/`, `meb/` (new project → new folder); file names lower-case, hyphenated, no Turkish characters (e.g. `yks/6-9-sera-etkisi-ve-kuresel-isinma-ogrenci.html`).
