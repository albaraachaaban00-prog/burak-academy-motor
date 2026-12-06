# Burak Academy – oyun motoru

**Kurallar: önce `KURALLAR.md` okunur.**

Simülasyon oyunlarının motoru: `build.py`, `head.html`, `lang.js` (Türkçe + İngilizce), `helpers.js`, `report.js`, `flow.js`.

## Kullanım
```
git clone --depth 1 https://github.com/albaraachaaban00-prog/burak-academy-motor motor
python3 motor/build.py "<konu klasörü>"   # klasörde data.js + sim.js
```
- YKS / MEB → `Keşif.html`, `Sınıf çalışması.html`, `Ödev.html`
- Cambridge → `Explore.html`, `Classwork.html`, `Homework.html`
- Müfredat: `data.js` → `TOPIC.curriculum` = `'YKS'` (varsayılan) / `'MEB'` / `'Cambridge'`.

## Klasörler
- `konular/<no> <ad>/` → her konunun `data.js` + `sim.js` dosyaları (HTML'ler depoya konmaz).
- `ornek/0.0 Sablon Testi/` → bütün şablonların ve kısayolların en kısa örneği.

## Kısa yazım (kullanım tasarrufu)
- **Sorular** (`qhelp.js`): `o:ROM('I','II','I,II','I,III','I,II,III')`, tablo şıkları `o:TBO(['Artırır','Azaltır'],'00','01',…)`, sıralama `o:SEQ('MKNL',…)`. Açıklamada "Cevap: X" gerekmez (motor ekler).
- **Deneyler** (`tpl.js`): `simButtons` (sırayla düğmeler), `simSlider` (kaydırıcı + isteğe bağlı ölçüm tablosu/grafik), `simToggles` (grup grup açma düğmeleri), `simCases` (durum karşılaştırma). Konu yalnızca `draw(st)` çizimini (ve isterse `panel(st)`) yazar.
- **Çizim** (`helpers.js`): `zz` dalgalı ok, `seg` aşamalı ok, `cl` aşama, `fx` ondalık, `emo` emoji, `lbl` okunur etiket, `arrow`, `pill`, `therm`, `flame`, `panelH`, `barsH`.
- **Yeni alanlar (01.12.2026):** `LV[k].an={q,o,a,link}` deneyin ilk adımı olan günlük hayat benzetme sorusu · `const PYQ={q,o,a,ex,mis,src:{exam,year,no,url}}` konu başına 1 çıkmış soru ikizi · Keşif'te kolay+zor soru için tek 1 dk süre (`PQ_SEC=60`).

## v2 ders akışı (06.12.2026, deneme dalı `deneme-v2`)
- `data.js` → `TOPIC.v:2` olunca `build.py` `flow2.js` + `lang2.js` kullanır (eski oyunlar değişmez).
- Deney: `q,o,a,mis` (ilk soru + tekrar) · `an:{title,q:{q,o,a,mis},link}` (benzetme = 1 resim + 1 soru; resim `sim.js` → `SIM[k].anaPic()`) · `task` · `idea` · `pq`. Deney ayrıca `hq` (💎 zor soru, öğrenci dosyasında). Konu (`CH`): `cards` (özet kartları) + `q` (konu özet sorusu) + `explain:{p,w:[3 kelime]}`.
- `sim.js`: `SIM=[{anaPic:()=>svg, real: simSlider/simSort(...)}]`. Yeni şablon `simSort` (sınıflandırma, ezber yok).
- 2 dosya (06.12.2026): `Öğretmen.html` (Keşif akışı) + `Öğrenci.html` (Cambridge: `Teacher.html` + `Student.html`; öğrenci: konu konu sorular + 💎 + konu özeti, en sonda `HW`).
- Örnek: `ornek/6.9 Ornek Ders v2/`.
- 📚 Bölüm özeti (06.12.2026): `const CHSUM={full:[[grup,[[metin,[şıklar],doğru],…]],…], main:[[metin,[şıklar],doğru],…], qsFull:[…], qsMain:[…]}` → iki ayrı dosya: `Bölüm özeti 1 - Bütün fikirler.html` + `Bölüm özeti 2 - En önemli fikirler.html` (Cambridge: `Chapter summary 1 - All ideas.html` + `Chapter summary 2 - Main ideas.html`; `CHSUM` varsa build ikisini de yapar). `full` = bütün fikirler (gruplar), `main` = yalnızca en önemli fikirler (zincir), `qsFull` / `qsMain` = her özet sayfasının altında, o özetin bütün fikirlerini kapsayan en az soru. Konu özet sorusu (`CH.q`) da konu özetinin bütün fikirlerini kapsar. Konu özeti satırlarını aynen tekrar etmez (build kontrol eder).
- Benzetmeler yalnızca anlamak için: benzetme kelimesi yalnızca Keşif'in BENZETME bölümünde (`an`) ve anlatma kartında olur — hiçbir soruda, ipucunda (`mis`), açıklamada (`ex`) ve özette olmaz. `an.words` (ör. `['küvet','musluk','gider']`) yazılırsa build bunları özetlerde arar.
- 📝 Ödev konu konu ayrı sayfa (06.12.2026): birden çok konu varsa her `HW` sorusunda `t` = konu indeksi (0, 1, …); her konunun ödevinde kolay + orta + zor (build kontrol eder).
- Öğrenci dosyasında da "Bütün fikirler" sayfası var (06.12.2026): konular → 📚 Bütün fikirler (+ soruları) → Ödev.
