# Burak Academy – simülasyon oyunu kuralları (tek kaynak)

Bu dosya bütün projelerin **tek kural kaynağıdır**. `burak-academy-simulation` skill'i yalnızca bu dosyayı okutur. Kural değişiklikleri Claude tarafından burada yapılır ve push edilir; öğretmenin bir şeyi kaydetmesi gerekmez.

## 1. Kullanım tasarrufu (öğretmenin isteği – her zaman)
- Her **ağır adımdan önce** dur: adım + ağırlık (hafif/orta/ağır) + daha ucuz yol → onay bekle. Hafif işler (soru cevaplama, küçük düzeltme) doğrudan yapılır.
- **Her iyileştirme isteğinde:** önce en hafif tasarımı ara (tercihen motora bir kez eklenir, yeni konular hiçbir şey fazladan yazmaz). Yapmadan önce söyle: yeni oyun başına maliyet (yok/hafif/orta/ağır) + bir kerelik maliyet + daha hafif seçenekler ve dezavantajları. Konu başına maliyet ekliyorsa öğretmenin seçimini bekle.
- Her konu **yeni sohbette**. Öğretmen değişiklikleri toplu gönderir; hepsi tek turda yapılır.
- Kitap sayfaları: önce içindekilerden sayfa aralığı bulunur, yalnızca o sayfalar okunur. Sayfa dizini: Education projesi "Rules/Book Index – TYT Fizik" (Bölüm 7 hazır). Bilgisayardaki kitap PDF'leri Dropbox bağlantılı olduğu için açılamaz: kitap (veya yalnızca konu sayfaları) sohbete eklenir.
- Test: build + tam oynatma (headless, hata kontrolü); ekran görüntüsü en fazla 1.
- Her yeni karar/kural kaydedilir ve öğretmene "📌 Eklendi: …" diye bildirilir: genel kural → **bu dosya (`KURALLAR.md`) Claude tarafından düzenlenip GitHub'a push edilir (otomatik; öğretmen hiçbir düğmeye basmaz, skill kartı önerilmez)**; yalnızca o projeye ait karar → o projenin hafızası/dokümanı. Güncellemeler yalnızca son oyuna uygulanır; eski oyunlar güncellenmez.
- **Motor değişikliği:** önce ayrı bir deneme dalında (`deneme-…`) yapılır ve örnek oyunla gösterilir; öğretmen "beğendim" deyince Claude kendisi `main`'e birleştirip push eder (öğretmen GitHub'da bir şey yapmaz).

- **Language (02.12.2026):** new rules, notes, indexes and docs are written in **English**; old Turkish text is translated to English when it is next edited (no separate translation job). Stays Turkish: everything YKS/MEB students see, quoted exam wording, student file names, code names and repo folder names, book titles.

## 1b. NEW LESSON DESIGN (06.12.2026) — overrides older rules in sections 4, 6, 7 where they conflict
**Approved and merged to `main` (06.12.2026).** New games use it: `data.js` → `TOPIC.v:2` (engine `flow2.js` + `lang2.js`; data format in README). Old games keep the old engine. Sample: `ornek/6.9 Ornek Ders v2/`.
- **Before each lesson:** check the best teaching style with the teacher (e.g. maths-heavy topics may need a different flow), and suggest improvements for that lesson's self-learning. Wait for the teacher's choice.
- **Self-learning:** the game must teach without the teacher explaining.
- **Sample lesson (`ornek/`):** 2 topics on separate pages, **1 experiment each** — the cheap test for every engine change.
- **Topic flow in Keşif (per idea):** 1) 🤔 the real "Buna göre" question first, to motivate — the student picks, no feedback, not scored → 2) 💡 **BENZETME** part (06.12.2026, kept short): **1 picture + 1 question** — the answer can be seen in the picture (like KEŞFET); the link sentence appears right after the answer; no analogy simulation; **the question comes first, the picture under it**; the question does not start with "Resme bakın" → 3) 🔬 **GERÇEK** part: the first question asked again (now scored), **then the real simulation under it** to check the answer → 4) ✏️ easy question (1 min timer) → 5) 🗣️ **"Arkadaşlarınıza anlatın"** card at the end of each topic.
- **💎 Hard questions (06.12.2026):** 1 per **experiment**, in the **student file** after that experiment's questions, in a closed box "Erken bitirenler için" for fast finishers; no timer; **bonus ⭐ only**, shown separately in the report. Not in Keşif.
- **Summaries (06.12.2026):** every **topic summary includes all ideas of the topic**. **Analogies are only for understanding: analogy words (coat, bathtub, tap…) appear only in the Keşif BENZETME part and the explain card — never in any summary, question, hint (`mis`) or explanation (`ex`), incl. easy/hard questions and Ödev** (`an.words` lets build.py check this).
- **🗣️ Explain card:** 1 short prompt + 3 key words the student must use + "Anlattım ✔" button (recorded in the report). No written answer for now.
- **No rote learning:** lists like causes / what we must do are learned by an activity (e.g. sorting cards into groups) — never just told.
- **Answers:** wrong answer → the correct answer is NOT shown; the `mis` hint is shown and the student tries again until correct. Timer ends → the answer is NOT shown. **Points only for the first try**; the report also shows the number of tries.
- **Files (06.12.2026): 4 files** (Öğretmen, Öğrenci, Bölüm özeti 1 - Bütün fikirler, Bölüm özeti 2 - En önemli fikirler). 1) **Öğretmen.html** (Cambridge: Teacher.html) = teacher version: the Keşif lesson flow above, no summary. 2) **Öğrenci.html** (Cambridge: Student.html) = student version: topic by topic each experiment's easy question (**no "Buna göre" / real question in the student file**, 06.12.2026) + 💎 hard question per experiment, then **📋 topic summary + topic summary question after each topic**; the **chapter summary** is **2 separate files** (06.12.2026): **`Bölüm özeti 1 - Bütün fikirler.html`** = all the ideas of the chapter, and **`Bölüm özeti 2 - En önemli fikirler.html`** = only the main/important ideas (a short cause→effect chain) (Cambridge: `Chapter summary 1 - All ideas.html`, `Chapter summary 2 - Main ideas.html`); worded differently from the topic summaries (build.py rejects repeated lines); **after EVERY summary (each topic summary, the all-ideas page and the main-ideas page) come the minimum number of questions that cover all the ideas of THAT summary** (06.12.2026; `CH.q`, `CHSUM={full, main, qsFull, qsMain}`); after the last topic the **📚 "Bölümün bütün fikirleri" summary page + its questions** (same as chapter summary file 1; 06.12.2026); at the end **📝 Ödev** (replaces Sınav pratiği + old Ödev) on **separate pages, one page per topic** (06.12.2026; `HW[i].t` = topic): for each topic the minimum questions that cover all its ideas, with easy, medium and hard (~50/30/20).
- **End of game:** ⭐ rating + "suggestions to improve" box, sent with the results report.

## 2. Motor ve konu dosyaları (GitHub)
- `add_repo` (owner: albaraachaaban00-prog, repo: burak-academy-motor, access: push) → `git clone --depth 1 https://github.com/albaraachaaban00-prog/burak-academy-motor motor`.
- Önce `motor/KURALLAR.md` (bu dosya), sonra `motor/README.md` okunur (kısayollar ve şablonlar). Motor elle yeniden yazılmaz; proje dokümanlarındaki eski motor kopyaları arşivdir.
- Konu klasörü: `motor/konular/<no> <ad>/` (başka proje: `motor/konular/<proje>/<no> <ad>/`, ör. `SAT/…`) → yalnızca `data.js` + `sim.js` yazılır → `python3 motor/build.py "<klasör>"` (veri kontrolü yapar).
- Bitince konu dosyaları GitHub'a push edilir. HTML'ler depoya ve projeye konmaz; öğretmene gönderilir.
- Examples: **`ornek/6.9 Ornek Ders v2/` = the current sample (v2, 2 topics, 1 experiment each; test every engine change here)**. Older v1 examples: `ornek/0.0 Sablon Testi/`, `ornek/6.9 Deneme (yeni kurallar)/`, `konular/6.9 …`.
- Motor değişikliği önce küçük bir örnek konuda denenir; onaydan sonra push edilir. Bütün projeler aynı motoru kullanır: bir iyileştirme hepsine gider.

## 3. Kısa yazım (her yeni konuda)
- **Deneyler şablonla** (`tpl.js`): `simButtons` · `simSlider` (+ `meas` ölçüm tablosu/grafik) · `simToggles` · `simCases`. Konu yalnızca `draw(st)` çizimini (gerekirse `panel(st)`) yazar; şablona uymayan deney özel yazılır.
- **Çizim kısayolları:** `lbl`, `emo`, `zz`, `seg`, `cl`, `fx`, `arrow`, `pill`, `therm`, `panelH`.
- **Soru şıkları:** `ROM(...)` öncüllü, `TBO(...)` tablo, `SEQ(...)` sıralama. Açıklamada "Cevap: X" yazılmaz (motor ekler).

## 4. 3 dosya
- **Keşif** (Explore): deneyler. **Sınıf çalışması** (Classwork): deneylerin soruları (deneysiz) → 📋 Özet + özet sorusu → 📝 Sınav pratiği. **Ödev** (Homework): sınavla aynı stillerde yeni sorular.
- Dil `data.js` → `TOPIC.curriculum`: `'YKS'` / `'MEB'` → Türkçe · `'Cambridge'` → İngilizce. Yeni bir müfredat (ör. SAT, CSCA) gerekiyorsa önce motorda dil/etiket desteği eklenir (lang.js, iki dilde), öğretmene maliyeti söylenerek.

## 5. Planlama (yazmadan önce, öğretmen onayı)
1. Kaynaktan fikir listesi + müfredat kontrolü (eksik fikir ayrıca söylenir).
2. Her fikir → 1 deney (kaynak sırası) + hangi şablon. ~6 deneyi geçerse sayfalara böl (CH 2–3 eleman, sayfa başına 3–4 deney).
3. Sınav pratiği planı: soru sayısı, kolay/orta/zor, her sorunun stili. Ödev aynı stiller.
- Konu numarası belli değilse öğretmene sorulur. Bir konu = bir oyun; çok büyük konu bölünebilir, çok küçük iki konu birleştirilebilir (öğretmene önerilir).
- Kitapta olmayan ama sınavda gereken bilgi eklenirse öğretmene söylenir; kitapta çelişkili bilgi oyuna alınmaz, öğretmene söylenir. Kitabın yan notlarındaki önemli fikir ya kendi deneyini alır ya da özete/sorulara hiç girmez.
- 100 sayfadan uzun PDF'lerde yalnızca metin okunur; büyük kitaplar ≤100 sayfalık parçalara bölünür.
- **Teslimden önce kapsam tablosu:** her özet satırı/soru → hangi deney; her deneyin fikir parçaları → kolay soru ve özet satırı; özet sorusu → özetin bütün fikirleri; ödev → konunun her fikri en az bir soruda.

## 6. Deney (Keşif)
- Her deney = tek fikir; özet/soruda geçen **her fikir önce bir deneyde görülür**. Animasyon yanlış fikir öğretmez; temsilî değerler "temsilîdir" diye yazılır.
- Adımlar: 💡 Benzetme sorusu → 🤔 "Buna göre" tahmin sorusu (3 şık, biri kavram yanılgısı) → 💡 bağlantı cümlesi → 🔬 Deney (numaralı görev: "1) … 2) …") → "Buna göre," / "So," (2 şık) → ✏️ kolay soru (`pq`) + 💎 zor soru (`hq`).
- **💡 Benzetme = deneyin İLK adımı:** her deney, öğrencinin kesin bildiği **günlük hayattan kolay bir soruyla** başlar (3 şık). Tahmin sorusu ve deney baştan açıktır (kilit yok, 03.12.2026). **Tahmin sorusunun etiketi "🤔 BUNA GÖRE"** (Cambridge: "SO,"), "TAHMİN ET" değil. **Bağlantı cümlesi** ("Sera gazları Dünya'nın montu gibidir…") tahmin seçildikten **sonra** görünür, çünkü cevabı önceden verir (02.12.2026). Amaç: öğrenci tahmin sorusunu benzetmeyle çözebilsin. Örnek (6.9): montu çıkarmak = sera gazı yok; 1-2-3 mont = gaz artışı; bozuk hava temizleyici = orman kesimi; güneşte dondurma = buzullar. Benzetme fiziği doğru öğretmeli. Puan/yanlış kodu yok. **Sınıf çalışmasında benzetme notu yok** (yalnızca Keşif'te; 02.12.2026). Veri: `LV[k].an = {q, o, a, link}`; doğru şıkkın yeri karıştırılır. Planlamada her deneyin benzetmesi yazılır.
- **⏱ Süre (yalnızca Keşif):** kolay + zor soru birlikte görünür; **tek ortak süre: 1 dakika**. Sorular baştan açıktır; "⏱ 1 dk – Başlat" isteğe bağlıdır (kilit yok, 03.12.2026). Süre bitince cevaplanmamış soru(lar) yanlış sayılır (`Exp n-Q⏰` / `Exp n-H⏰`). Motor: `PQ_SEC = 60`, `qTimerSetup(k)`. Sınıf çalışması, özet, sınav ve ödevde süre yok.
- İlişki/formül konularında ölçüm tablosu + grafik (`simSlider` + `meas`, en az 3 ölçüm).
- **No locks (03.12.2026):** nothing in a game is locked — analogy, prediction, experiment, both questions, page summaries, the final summary and exam practice are all open from the start; the order is only a suggestion. "Deneyi tekrar oynat" var. Sade dil: kısa cümle, bir cümlede bir fikir. Türkçede **"siz"** hitabı.
- SVG yazıları telefonda okunur olmalı (geniş çizimde ≥ 18–20 px; dar çizim + `panel` tercih edilir).

## 7. Sorular
- Resmî sınav görünümü. **Zorluk ≈ %50 kolay / %30 orta / %20 zor**, kolaydan zora, seviye yazılı. Motor sınav pratiği ve ödev sorularını her zaman **kolay → orta → zor** sıralar (🔁 tekrar sorusu kendi seviyesine girer; 02.12.2026). Sınav pratiği ve ödev: konunun bütün soru stillerini kapsayan **en az** soru (genelde 6).
- **Açıklama (`ex`) kısa: 1–2 cümle.** Doğru şıkların yeri karıştırılır.
- **`mis`: her soruda yalnızca 1 tane**, en sık yapılan hatanın şıkkına (≈ 6–8 kelime).
- Ödeve önceki konudan 1 tekrar sorusu eklenebilir: `rev:'<no>'`.
- Ödev soruları sınav pratiğinin tekrarı değildir: aynı stiller, farklı olay/örnek/şekil.
- Öğretmen cevap anahtarı PDF'i yapılmaz (cevaplar ve açıklamalar oyunun içinde).
- **📌 Çıkmış soru – konu başına 1 tane:** Keşif'te son deneyden sonra ve **Sınıf çalışmasında son alıştırmadan sonra (Özet'ten önce)** aynı 1 **çıkmış soru ikizi** (motor ikisinde de gösterir, konu başına ek yazım yok; 02.12.2026): konunun en tipik gerçek çıkmış sorusuyla aynı fikir, stil ve zorluk; sayılar/bağlam/ifade değiştirilir (gerçek soru kopyalanmaz – telif ÖSYM/Cambridge'de, oyunlar herkese açık sitede). Üstünde **sınav, yıl ve soru numarası** ("📌 ÇIKMIŞ SORU TARZI · TYT 2023 · Soru 14" / "PAST-EXAM STYLE · 0625/22 May/June 2024 · Q7"); altında "📄 Asıl soruyu çözün" düğmesi (resmî kitapçık linki). Süresiz, doğru = 20 puan, yanlış kodu `PastQ`. Yıl/numara resmî kaynaktan doğrulanmadan yazılmaz; planlamada hangi soru kullanılacağı yazılır; uyan soru yoksa öğretmene söylenir. Veri: `const PYQ = {q, o, a, ex, mis, src:{exam, year, no, url}}`.
- **Özet (kısa):** her fikir yer alır ama yakın fikirler aynı satırda birleştirilir; deney başına 2–4 satır, toplam ≈ 10–14 boşluk; 3–5 kart, her kartta küçük çizim. Sınavda ayrıca sorulan kritik bağlantı ayrı satır kalır. **Özet sorusu:** özetin bütün fikirleri, kolay, en az bir öncül kavram yanılgısı.

## 8. Müfredata özel
- **YKS (TYT/AYT):** **Sources (03.12.2026): YKS games do NOT have to follow the 3D book. Main references are real ÖSYM TYT/AYT papers (question styles) and the MEB learning outcomes (scope); for standard topics the game is built from these without reading the book (saves usage). The book (3D Yayınları TYT Fizik) is optional — used only if the teacher attaches pages.** Kitap 3D Yayınları TYT Fizik; 5 şık A–E; soru kökü kalın; olumsuz ifade <u>altı çizili</u>; öncüllü sorular ÖSYM düzeni (I., II., III. ayrı satırlarda); 2–3 parçalı şıklar tablo (`cols`). Konu no kitaptaki; yoksa sıradaki numara önerilir.
- **Cambridge (IGCSE 0625):** kitap Marshall Cavendish ("IGCSE Physics 1–5"); G09 = Bölüm 1–14, G10 = 15–22; 4 şık A–D; soru kökü kalın değil; olumsuz kelime "NOT"; müfredat kontrolü güncel 0625 (2026–2028) hedefleriyle (Core + Supplement); eski geçmiş-soru dosyası kullanılmaz (2023 ve sonrası geçmiş sorular verilirse sınav pratiği için ek kaynak). Kitabın başka bölümünde anlatılan hedef o bölümün oyununa bırakılır (ör. elektrik alan 16.2, "coulomb" ve a.c./d.c. 16.3, a.c. jeneratör 18.2). Cambridge birim ve terimleri ("thermal energy", "N/kg"). Site kartı etiketi: G09/G10 · CH n. 16.1 ve 16.2 eski düzende kalır.
- **MEB:** her şey YKS gibi + her TYT sorusundan önce 1 MEB ortak yazılı tarzı soru (kısa cevap / açık uçlu) – motor desteği henüz yok; ayrıntı Education projesindeki "Rules/MEB Physics Rules".
- **Başka projeler (SAT, CSCA, …):** oyun düzeni ve kurallar aynı; yalnızca dil, kaynak, sınav soru stili ve şık sayısı o projenin sınavına göre. İlk oyunda bunlar öğretmenle netleştirilir ve buraya kısa bir madde olarak eklenir.

## 9. Sonuç ve site
- Sonuç ekranı: PDF raporu → WhatsApp, PDF indir, WhatsApp yazı raporu (motor hazır). Öğretmen WhatsApp: 905537978520.
- Google Sheet (isteğe bağlı): `RESULTS_URL` = Apps Script (kişisel Gmail, erişim "Anyone"), bütün oyunlar aynı URL. Alanlar: Timestamp · Curriculum · Game · Name · Class · Attempt · Minutes · Stars · Points · FinalCheck · Exam · Skipped · Wrong · misconceptions.
- Yanlış kodları: `Exp4-P` tahmin, `Exp4-S` "Buna göre", `Exp4-Q` kolay, `Exp4-H` zor (`⏰` = süre bitti), `Sum2.3` özet boşluğu, `SumQ` özet sorusu, `E2=C` sınav/ödev, `PastQ` çıkmış soru.
- Site: burakacademy.pages.dev (Cloudflare); klasörler `yks/`, `cambridge/`, `meb/` (yeni proje → yeni klasör); dosya adları küçük harf, tireli, Türkçe karaktersiz (ör. `yks/6-9-sera-etkisi-ve-kuresel-isinma-kesif.html`).