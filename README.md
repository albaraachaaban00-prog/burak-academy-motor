# Burak Academy – oyun motoru

Simülasyon oyunlarının motoru: `build.py`, `head.html`, `lang.js` (Türkçe + İngilizce), `helpers.js`, `report.js`, `flow.js`.

## Kullanım
```
git clone --depth 1 https://github.com/albaraachaaban00-prog/burak-academy-motor motor
python3 motor/build.py "<konu klasörü>"   # klasörde data.js + sim.js
```
- YKS / MEB → `Keşif.html`, `Sınıf çalışması.html`, `Ödev.html`
- Cambridge → `Explore.html`, `Classwork.html`, `Homework.html`
- Müfredat: `data.js` → `TOPIC.curriculum` = `'YKS'` (varsayılan) / `'MEB'` / `'Cambridge'`.

Konu dosyaları (data.js, sim.js) Claude projesinde (`claude/<konu no> <konu adı>/`) tutulur. Motor değişiklikleri yalnızca bu depoya yazılır.
