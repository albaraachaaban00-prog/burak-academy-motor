/* ÖRNEK DERS (06.12.2026): 2 konu, her konuda 1 deney — motor değişikliklerini ucuza denemek için.
   Keşif (öğretmen): 🤔 ilk soru → 💡 BENZETME (1 resim + 1 soru) → 🔬 GERÇEK (+ aynı soru) → ✏️ kolay soru → 🗣️ anlat. Öğrenci dosyası: her deneyin soruları + 💎 zor soru → konu özeti + özet sorusu → 📚 bölüm özeti (farklı: büyük resim zinciri) + bölüm soruları → Ödev */
const TOPIC = {no:'6.9', name:'Sera Etkisi (ÖRNEK)', id:'6-9-ornek', welcome:'İklim Laboratuvarına hoş geldiniz! 🌍', badge:'İklim', icon:'🌍', curriculum:'YKS'};
const LV = [
 {part:'B', title:'Sera gazları Dünya’yı nasıl ısıtır?',
  q:"Atmosferdeki sera gazı miktarı artarsa Dünya'nın ortalama sıcaklığı ne olur?", o:['Artar.','Değişmez.','Azalır.'], a:0,
  mis:{1:'Sera gazları ısıya ne yapar? Tutulan ısı sıcaklığı değiştirir mi?',2:'Sera gazları ısıyı uzaya mı gönderir, yoksa tutar mı?'},
  /* 🔗 benzetme modeli: 1 resim + eşleştirme — konunun bütün zor fikirleri tek modelde (08.12.2026) */
  an:{title:'Mont', words:['mont'],
   match:[['🧥 Mont','Sera gazları'],['🔥 Vücudun yaydığı ısı','Yeryüzünün yaydığı ısı'],['🧥🧥 Mont sayısı artar','Sera gazı miktarı artar'],['🌡️ Daha sıcak hissedersiniz','Ortalama sıcaklık artar']],
   link:"Sera gazları Dünya'nın <b>montu</b> gibidir: yeryüzünün yaydığı ısının bir kısmını tutar. Sera gazı arttıkça mont <b>kalınlaşır</b>: daha az ısı kaçar, Dünya ısınır."},
  task:"1) Kaydırıcıyla sera gazı miktarını artırın. 2) Her miktarda 📋 Kaydet'e basın (en az 3 ölçüm). Uzaya kaçan okları ve termometreyi izleyin.",
  /* 💡 fikir soruları (08.12.2026): her fikir 1 akıl yürütme sorusu; doğru cevaptan sonra kısa fikir (t) açılır */
  pts:[{q:'Deneyde Güneş ışınlarının hepsi yeryüzünde kalıyor mu?', o:['Evet, hepsi yeryüzünde kalıyor.','Hayır, bir kısmı uzaya yansıyor.'], a:1, mis:{0:'Deneyde yukarı dönen ışın var mı?'}, t:'Güneş ışınlarının bir kısmı uzaya yansır.'},
       {q:'Isınan yeryüzünün yaydığı ısının bir kısmını atmosferde tutan gazlara ne denir?', o:['Sera gazları (su buharı, CO₂, metan)','Soy gazlar (helyum, neon)'], a:0, mis:{1:'Deneyde ısıyı tutan mor tanecikler hangi gazlar?'}, t:'Yeryüzünün yaydığı ısıyı tutan gazlar sera gazlarıdır; bu olaya sera etkisi denir.'},
       {q:`Sera gazı 2 birimden 4 birime çıkıyor. Sera gazı kaç katına çıkar, ortalama sıcaklık ne olur?`, o:[`${FR('2','4')} katına iner; sıcaklık azalır`,`${FR('4','2')} = 2 katına çıkar; sıcaklık artar`], a:1, mis:{0:'Yeni miktarı eski miktara bölün.'}, t:'Sera gazı arttıkça ortalama sıcaklık artar.'}],
  pq:{q:"Sera etkisi ile ilgili;<br>I. Güneş ışınlarının bir kısmı uzaya yansır.<br>II. Sera gazları yeryüzünün yaydığı ısının bir kısmını tutar.<br>III. Sera gazı miktarı artarsa ortalama sıcaklık azalır.<br>yargılarından hangileri doğrudur?", o:ROM('I','II','I,II','I,III','I,II,III'), a:2,
   ex:"I ve II doğru. III yanlış: sera gazı arttıkça daha çok ısı tutulur, ortalama sıcaklık <b>artar</b>.",
   mis:{0:'Sera gazları yeryüzünün yaydığı ısıya ne yapar?',1:'Güneş ışınlarının hepsi yeryüzünde mi kalır?',3:'Daha çok ısı tutulursa sıcaklık azalır mı?',4:'Daha çok ısı tutulursa sıcaklık azalır mı?'}},
  /* 🪜 adım adım zor soru (öğretmenin tahta stili: küçük adımlar a → b) */
  hq:{q:"Sera etkisi sayesinde Dünya'nın ortalama sıcaklığı yaklaşık 14 °C'dir. Sera etkisi olmasaydı bu sıcaklık yaklaşık −18 °C olurdu.",
   steps:[{q:'a) Sıcaklık artışını bulmak için hangi işlem yapılır?', o:['14 − 18','14 − (−18)','−18 − 14'], a:1, mis:{0:'Sera etkisi olmasaydı sıcaklık −18 °C: eksi işaretini unutmayın.'}},
          {q:'b) Sera etkisi ortalama sıcaklığı yaklaşık kaç °C artırır?', o:['4','14','18','32','−4'], a:3, ex:'14 − (−18) = 14 + 18 = <b>32 °C</b>.', mis:{0:'Eksiyi çıkarmak artı yapar: 14 + 18.'}}]},
  /* 📋 kısa özet kartı (fikir sorularından sonra; öğrenci dosyasında konu özeti olur) */
  sum:[['Güneş ışınlarının bir kısmı →',['uzaya yansır','hepsi yeryüzünde kalır'],0],
       ['Yeryüzünün yaydığı ısıyı tutan gazlar →',['soy gazlar','sera gazları'],1],
       ['Sera gazı artarsa ortalama sıcaklık →',['artar','azalır'],0]]},
 {part:'C', title:'Nedenler ve tedbirler',
  q:'Bir bölgedeki ormanlar kesilirse atmosferdeki karbondioksit miktarı ne olur?', o:['Artar.','Değişmez.','Azalır.'], a:0,
  mis:{1:'Ağaçlar CO₂ ile ne yapar? Ağaç azalınca bu değişir mi?',2:'Ağaçlar CO₂’yi emer. Ağaç azalınca emilen CO₂ artar mı?'},
  /* benzetme yok (08.12.2026): bu fikirler benzetmesiz anlaşılır */
  task:'Her kartı doğru gruba koyun: küresel ısınmayı artırır mı, azaltır mı? İpucu: bu bir musluk mu, gider mi?',
  pts:[{q:'Fabrika bacası, araç egzozu ve kömürle ısınma atmosfere ne verir?', o:['Oksijen','Sera gazı'], a:1, mis:{0:'Yakıt yanınca hangi gaz çıkar?'}, t:'Baca, egzoz ve ısınma gazları küresel ısınmayı artırır.'},
       {q:'Ağaçlar CO₂ emer. Orman kesilirse atmosferdeki CO₂ ne olur?', o:['Artar','Azalır'], a:0, mis:{1:'CO₂ emen ağaç azalınca ne olur?'}, t:'Orman kesimi CO₂ emilimini azaltır; küresel ısınmayı artırır.'},
       {q:'Aşırı hayvancılıkla atmosferde artan sera gazı hangisidir?', o:['Helyum','Metan'], a:1, t:'Aşırı hayvancılık metan salınımını artırır.'},
       {q:'Yenilenebilir enerji, toplu taşıma, geri dönüşüm, ısı yalıtımı ve ağaçlandırma küresel ısınmayı ne yapar?', o:['Yavaşlatır: bunlar tedbirdir','Hızlandırır: bunlar nedendir'], a:0, mis:{1:'Bunlar sera gazı salınımını artırır mı?'}, t:'Yenilenebilir enerji, toplu taşıma, geri dönüşüm, ısı yalıtımı ve ağaçlandırma tedbirdir.'}],
  pq:{q:"I. Araç kullanımının artması<br>II. Ormanların kesilmesi<br>III. Yenilenebilir enerji kullanımının artması<br>durumlarından hangileri küresel ısınmayı artırır?", o:ROM('I','III','I,II','II,III','I,II,III'), a:2,
   ex:"Egzoz gazları (I) sera gazı salar; orman kesimi (II) CO₂'yi emen ağaçları azaltır. Yenilenebilir enerji (III) bir <b>tedbirdir</b>.",
   mis:{0:'Orman kesilince emilen CO₂ ne olur?',1:'Yenilenebilir enerji sera gazı salar mı?',3:'Yenilenebilir enerji sera gazı salar mı?',4:'Yenilenebilir enerji sera gazı salar mı?'}},
  hq:{q:'Hayvancılık faaliyetlerinin artması ve ısı yalıtımının yaygınlaşması küresel ısınmayı nasıl etkiler?', cols:['Hayvancılığın artması','Isı yalıtımı'],
   o:TBO(['Artırır','Azaltır','Etkilemez'],'00','21','01','10','22'), a:2,
   ex:"Hayvancılık <b>metan</b> salar → artırır. Isı yalıtımı yakılan yakıtı ve gaz salınımını azaltır → azaltır.",
   mis:{0:'Isı yalıtımı daha çok mu, daha az mı yakıt yaktırır?',1:'Hayvancılık hangi gazı salar?',3:'Hayvancılık hangi gazı salar?',4:'İkisi de gaz miktarını etkiler.'}},
  sum:[['Baca, egzoz, orman kesimi ve aşırı hayvancılık →',['nedendir: ısınmayı artırır','tedbirdir'],0],
       ['Yenilenebilir enerji, toplu taşıma ve ağaçlandırma →',['nedendir','tedbirdir: ısınmayı yavaşlatır'],1]]}
];
const CH = [
 {name:'Sera Etkisi', num:'6.9.1', from:0, to:0, c:'#e8590c',
  q:{q:"Sera etkisi ile ilgili;<br>I. Güneş ışınlarının bir kısmı uzaya yansır.<br>II. Yeryüzünün yaydığı ısının sera gazlarınca tutulmasına sera etkisi denir.<br>III. Su buharı, CO₂ ve metan sera gazıdır.<br>IV. Sera etkisi olmasaydı ortalama sıcaklık 14 °C yerine yaklaşık −18 °C olurdu.<br>V. Sera gazı miktarı artınca ortalama sıcaklık azalır.<br>yargılarından hangileri doğrudur?",
   o:['I ve II','III ve V','I, II ve IV','I, II, III ve IV','I, II, III, IV ve V'], a:3,
   ex:"I, II, III ve IV doğru. V yanlış: sera gazı arttıkça daha çok ısı tutulur, ortalama sıcaklık <b>artar</b>.",
   mis:{0:'Su buharı ve CO₂ sera gazı mı?',1:'Sera gazı artınca tutulan ısı ne olur?',2:'Su buharı ve CO₂ sera gazı mı?',4:'Sera gazı artınca tutulan ısı ne olur?'}},
  explain:{p:'Montu kullanarak sera etkisini bir arkadaşınıza anlatın: sera gazları ne yapar, artınca ne olur?', w:['sera gazı','ısı','mont']}},
 {name:'Nedenler ve Tedbirler', num:'6.9.2', from:1, to:1, c:'#7c3aed',
  q:{q:"I. Baca, egzoz ve ısınma gazları küresel ısınmayı artırır.<br>II. Orman kesimi küresel ısınmayı azaltır.<br>III. Aşırı hayvancılık metan salınımını artırır.<br>IV. Yenilenebilir enerji ve geri dönüşüm küresel ısınmayı azaltır.<br>V. Toplu taşıma, ısı yalıtımı ve ağaçlandırma birer tedbirdir.<br>Yukarıdaki yargılardan hangileri doğrudur?",
   o:['I ve III','II ve IV','I, III ve V','I, III, IV ve V','I, II, III, IV ve V'], a:3,
   ex:"I, III, IV ve V doğru. II yanlış: orman kesilince CO₂'yi emen ağaç azalır; küresel ısınma <b>artar</b>.",
   mis:{0:'Yenilenebilir enerji ve toplu taşıma ne işe yarar?',1:'Ağaç azalınca emilen CO₂ ne olur?',2:'Yenilenebilir enerji ve geri dönüşüm ne yapar?',4:'Ağaç azalınca emilen CO₂ ne olur?'}},
  explain:{p:'Küveti kullanarak küresel ısınmanın nedenlerini ve tedbirlerini bir arkadaşınıza anlatın.', w:['musluk','orman','tedbir']}}
];
/* 📋 konu özeti: ayrı özet kartı yok — deneylerin fikir soruları (pts) kullanılır (08.12.2026) */
/* 📚 bölüm özeti (öğrenci dosyası, son konudan sonra) — benzetme YOK (benzetmeler yalnızca anlamak için).
   full = bölümün BÜTÜN fikirleri (konu özetlerinden farklı sözlerle, tablo gibi gruplar) · main = yalnızca en önemli fikirler (neden–sonuç zinciri) · qsFull / qsMain = her özetin altında, o özetin bütün fikirlerini kapsayan en az soru */
const CHSUM = {
 full:[
  ['🌍 Sera etkisi', [['Yeryüzüne gelen Güneş ışınlarının tamamı yeryüzünde kalmaz; bir kısmı →',['uzaya geri döner','yeryüzünde birikir'],0],
                     ['Yeryüzünün yaydığı ısıyı tutup her yöne yayan gazların adı →',['sera gazları','soy gazlar'],0],
                     ['Sera gazlarına örnek →',['su buharı, karbondioksit, metan','oksijen, azot, helyum'],0],
                     ['Sera etkisi sayesinde Dünya’nın ortalama sıcaklığı yaklaşık →',['14 °C','−18 °C'],0],
                     ['Sera gazı miktarı ile ortalama sıcaklık →',['birlikte artar','ters orantılıdır'],0]]],
  ['🏭 Nedenler', [['Fabrika bacası, araç egzozu ve ısınma yakıtları →',['sera gazı salar','sera gazı emer'],0],
                  ['Ağaçlar CO₂’yi emdiği için orman kesimi CO₂ miktarını →',['artırır','azaltır'],0],
                  ['Endüstriyel tarım ve aşırı hayvancılıkla artan sera gazı →',['metan','oksijen'],0]]],
  ['🌳 Tedbirler', [['Yenilenebilir enerji, enerji tasarrufu ve geri dönüşüm sera gazı salınımını →',['azaltır','artırır'],0],
                   ['Toplu taşıma, ısı yalıtımı ve ağaçlandırma küresel ısınmayı →',['yavaşlatır','hızlandırır'],0]]]],
 /* her özetin altında, o özetin BÜTÜN fikirlerini kapsayan en az soru */
 qsFull:[
  {q:'I. Güneş ışınlarının bir kısmı uzaya yansır.<br>II. Sera etkisi olmasaydı Dünya’nın ortalama sıcaklığı 14 °C yerine yaklaşık −18 °C olurdu.<br>III. Su buharı, CO₂ ve metan sera gazıdır; aşırı hayvancılık metanı artırır.<br>IV. Ağaçlandırma ve toplu taşıma sera gazı artışını hızlandırır.<br>Yukarıdaki yargılardan hangileri doğrudur?',
   o:['I ve II','I ve III','I, II ve III','II, III ve IV','I, II, III ve IV'], a:2,
   ex:'I, II ve III doğru. IV yanlış: ağaçlandırma ve toplu taşıma birer <b>tedbirdir</b>; sera gazı artışını yavaşlatır.',
   mis:{0:'Hayvancılık hangi gazı artırır?',1:'Sera etkisi olmasaydı ortalama sıcaklık ne olurdu?',3:'Güneş ışınlarının hepsi yeryüzünde mi kalır?',4:'Ağaçlandırma bir neden mi, tedbir mi?'}},
  {q:'I. Sera gazları yeryüzünün yaydığı ısının bir kısmını tutar.<br>II. Sera gazı miktarı arttıkça ortalama sıcaklık artar.<br>III. Fabrika bacası, araç egzozu ve orman kesimi atmosferdeki sera gazını artırır.<br>IV. Yenilenebilir enerji ve geri dönüşüm sera gazı salınımını artırır.<br>Yukarıdaki yargılardan hangileri doğrudur?',
   o:['I ve II','II ve IV','I, II ve III','I, III ve IV','I, II, III ve IV'], a:2,
   ex:'I, II ve III doğru. IV yanlış: yenilenebilir enerji ve geri dönüşüm birer <b>tedbirdir</b>; sera gazı salınımını azaltır.',
   mis:{0:'Orman kesilince emilen CO₂ ne olur?',1:'Sera gazı ısıyı tutar mı?',3:'Sera gazı arttıkça sıcaklık ne olur?',4:'Yenilenebilir enerji bir neden mi, tedbir mi?'}}]
};
/* 📝 ödev: konu konu ayrı sayfa (t = konu) — her konunun bütün fikirleri, her konuda kolay + orta + zor */
const K='#16a34a', O='#e8590c', Z='#e5484d';
const HW = [
 /* konu 1 — sera etkisi */
 {t:0, lvl:'KOLAY', c:K, fig:'',
  q:"Yeryüzünün yaydığı ısının bir kısmının atmosferdeki gazlarca tutulup her yöne yayılması olayına ne ad verilir?",
  o:['Küresel ısınma','Sera etkisi','Genleşme','Konveksiyon','Isıl denge'], a:1,
  ex:"Isının <b>sera gazlarınca tutulması</b> sera etkisidir. Küresel ısınma, ortalama sıcaklığın yıllar içinde artmasıdır.",
  mis:{0:'Küresel ısınma tutulmanın değil, sıcaklık artışının adıdır.',2:'Bu olay atmosferdeki gazlarla ilgili.',3:'Bu olay atmosferdeki gazlarla ilgili.',4:'Bu olay atmosferdeki gazlarla ilgili.'}},
 {t:0, lvl:'ORTA', c:O, fig:'',
  q:"Bir ölçüm istasyonunda atmosferdeki CO₂ miktarının yıllar içinde arttığı belirlenmiştir.<br>Buna göre;<br>I. Atmosferde tutulan ısı artmıştır.<br>II. Ortalama sıcaklık artmıştır.<br>III. Güneş ışınlarının hiçbiri artık uzaya yansımaz.<br>yargılarından hangileri doğrudur?",
  o:ROM('I','II','I,II','I,III','I,II,III'), a:2,
  ex:"CO₂ bir sera gazıdır: arttıkça daha çok ısı tutulur (I) ve ortalama sıcaklık artar (II). III yanlış: ışınların bir kısmı yine uzaya yansır.",
  mis:{0:'Tutulan ısı artınca sıcaklık ne olur?',1:'CO₂ ısıyı tutar mı?',3:'Güneş ışınlarının bir kısmı hâlâ uzaya yansır mı?',4:'Güneş ışınlarının bir kısmı hâlâ uzaya yansır mı?'}},
 {t:0, lvl:'ZOR', c:Z, fig:'',
  q:"Dünya'nın ortalama sıcaklığı ile ilgili;<br>I. Sera etkisi ortalama sıcaklığı yaklaşık 32 °C artırır.<br>II. Sera gazları tamamen yok olursa Dünya yaşam için daha uygun olur.<br>III. Su buharı, CO₂ ve metan sera gazıdır.<br>IV. Sera gazı arttıkça yeryüzünün yaydığı ısının daha fazlası atmosferde tutulur.<br>yargılarından hangileri doğrudur?",
  o:['I ve III','II ve IV','I, III ve IV','I, II ve IV','I, II, III ve IV'], a:2,
  ex:"I: 14 − (−18) = 32 °C ✓. II yanlış: sera gazları olmasaydı ≈ −18 °C olurdu; Dünya yaşam için çok soğuk olurdu. III ✓. IV ✓.",
  mis:{0:'Sera gazı artınca daha çok ısı tutulur mu?',1:'Sera etkisi olmasaydı ortalama sıcaklık kaç °C olurdu?',3:'Sera etkisi olmasaydı ortalama sıcaklık kaç °C olurdu?',4:'Sera etkisi olmasaydı ortalama sıcaklık kaç °C olurdu?'}},
 /* konu 2 — nedenler ve tedbirler */
 {t:1, lvl:'KOLAY', c:K, fig:'',
  q:'I. Isınma amacıyla yakılan yakıtlar<br>II. Araç egzozlarından çıkan gazlar<br>III. Ormanların azalması<br>verilenlerden hangileri küresel ısınmanın nedenlerindendir?',
  o:ROM('I','II','I,II','II,III','I,II,III'), a:4,
  ex:"Üçü de nedendir: yakıtlar ve egzoz sera gazı salar; ormanlar azalınca CO₂ daha az emilir.",
  mis:{0:'Egzoz gazları ve orman azalması ne yapar?',1:'Yakıtlar ve orman azalması ne yapar?',2:'Ormanlar azalınca emilen CO₂ ne olur?',3:'Isınma yakıtları gaz salar mı?'}},
 {t:1, lvl:'ORTA', c:O, fig:'',
  q:'Orman kesimi, yenilenebilir enerji kullanımı ve geri dönüşüm küresel ısınmayı nasıl etkiler?', cols:['Orman kesimi','Yenilenebilir enerji','Geri dönüşüm'],
  o:TBO(['Artırır','Azaltır'],'001','110','100','011','010'), a:3,
  ex:"Orman kesimi CO₂'yi emen ağaçları azaltır → <b>artırır</b>. Yenilenebilir enerji ve geri dönüşüm tedbirdir → <b>azaltır</b>.",
  mis:{0:'Yenilenebilir enerji sera gazı salar mı?',1:'Orman kesilince emilen CO₂ ne olur?',2:'Orman kesilince emilen CO₂ ne olur?',4:'Geri dönüşüm sera gazı salınımını artırır mı?'}},
 {t:1, lvl:'ZOR', c:Z, fig:'',
  q:'Bir şehirde;<br>I. ormanlık alanların konut yapmak için kesilmesi,<br>II. evlerde ısı yalıtımının yaygınlaşması,<br>III. büyük hayvancılık çiftliklerinin kurulması,<br>IV. otobüs ve metro hatlarının artırılması<br>durumlarından hangileri küresel ısınmayı <u>artırır</u>?',
  o:['I ve II','I ve III','II ve IV','I, III ve IV','I, II, III ve IV'], a:1,
  ex:"Orman kesimi (I) CO₂ emilimini azaltır; hayvancılık (III) metan salar → artırır. Isı yalıtımı (II) ve toplu taşıma (IV) birer <b>tedbirdir</b>.",
  mis:{0:'Isı yalıtımı yakıt tüketimini artırır mı?',2:'Isı yalıtımı ve toplu taşıma neden mi, tedbir mi?',3:'Toplu taşıma bir neden mi, tedbir mi?',4:'Isı yalıtımı ve toplu taşıma neden mi, tedbir mi?'}}
];
