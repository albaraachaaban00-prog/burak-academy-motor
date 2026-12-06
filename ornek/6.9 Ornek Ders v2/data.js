/* ÖRNEK DERS v2 (06.12.2026): 2 konu, her konuda 1 deney — motor değişikliklerini ucuza denemek için.
   Keşif (öğretmen): 🤔 ilk soru → 💡 BENZETME (1 resim + 1 soru) → 🔬 GERÇEK (+ aynı soru) → ✏️ kolay soru → 🗣️ anlat. Öğrenci dosyası: her deneyin soruları + 💎 zor soru → konu özeti + özet sorusu → 📚 bölüm özeti (farklı: büyük resim zinciri) + bölüm soruları → Ödev */
const TOPIC = {no:'6.9', name:'Sera Etkisi (ÖRNEK v2)', id:'6-9-ornek-v2', welcome:'İklim Laboratuvarına hoş geldiniz! 🌍', badge:'İklim', icon:'🌍', curriculum:'YKS', v:2};
const LV = [
 {part:'B', title:'Sera gazları Dünya’yı nasıl ısıtır?',
  q:"Atmosferdeki sera gazı miktarı artarsa Dünya'nın ortalama sıcaklığı ne olur?", o:['Artar.','Değişmez.','Azalır.'], a:0,
  mis:{1:'Sera gazları ısıya ne yapar? Tutulan ısı sıcaklığı değiştirir mi?',2:'Sera gazları ısıyı uzaya mı gönderir, yoksa tutar mı?'},
  an:{title:'Mont', words:['mont'],
   q:{q:'Soğuk bir günde giydiğiniz mont sayısı artarsa vücudunuzdan dışarı kaçan ısı ne olur?', o:['Azalır; daha sıcak hissedersiniz.','Artar; daha çok üşürsünüz.','Değişmez.'], a:0,
      mis:{1:'Resimde 2 montlu kişide kaç kırmızı ok dışarı çıkıyor?',2:'İki kişinin termometrelerini karşılaştırın.'}},
   link:"Sera gazları Dünya'nın <b>montu</b> gibidir: yeryüzünün yaydığı ısının bir kısmını tutar. Sera gazı arttıkça mont <b>kalınlaşır</b>: daha az ısı kaçar, Dünya ısınır."},
  task:"1) Kaydırıcıyla sera gazı miktarını artırın. 2) Her miktarda 📋 Kaydet'e basın (en az 3 ölçüm). Uzaya kaçan okları ve termometreyi izleyin.",
  idea:"Sera gazları (su buharı, CO₂, metan…) yeryüzünün yaydığı ısının bir kısmını tutar: buna <b>sera etkisi</b> denir. Sera gazı <b>arttıkça</b> Dünya'nın ortalama sıcaklığı <b>artar</b>.",
  pq:{q:"Sera etkisi ile ilgili;<br>I. Güneş ışınlarının bir kısmı uzaya yansır.<br>II. Sera gazları yeryüzünün yaydığı ısının bir kısmını tutar.<br>III. Sera gazı miktarı artarsa ortalama sıcaklık azalır.<br>yargılarından hangileri doğrudur?", o:ROM('I','II','I,II','I,III','I,II,III'), a:2,
   ex:"I ve II doğru. III yanlış: sera gazı arttıkça daha çok ısı tutulur, ortalama sıcaklık <b>artar</b>.",
   mis:{0:'Sera gazları yeryüzünün yaydığı ısıya ne yapar?',1:'Güneş ışınlarının hepsi yeryüzünde mi kalır?',3:'Daha çok ısı tutulursa sıcaklık azalır mı?',4:'Daha çok ısı tutulursa sıcaklık azalır mı?'}},
  hq:{q:"Sera etkisi sayesinde Dünya'nın ortalama sıcaklığı yaklaşık 14 °C'dir. Sera etkisi olmasaydı bu sıcaklık yaklaşık −18 °C olurdu.<br>Buna göre, sera etkisi Dünya'nın ortalama sıcaklığını yaklaşık kaç °C artırır?", o:['4','14','18','32','36'], a:3,
   ex:"Fark: 14 − (−18) = 14 + 18 = <b>32 °C</b>.", mis:{0:'Negatif sayıdan çıkarırken işarete dikkat edin.',1:'Soru ortalama sıcaklığı değil, farkı soruyor.',2:'Soru −18’i değil, iki sıcaklığın farkını soruyor.',4:'14 + 18 işlemini tekrar yapın.'}}},
 {part:'C', title:'Nedenler ve tedbirler',
  q:'Bir bölgedeki ormanlar kesilirse atmosferdeki karbondioksit miktarı ne olur?', o:['Artar.','Değişmez.','Azalır.'], a:0,
  mis:{1:'Ağaçlar CO₂ ile ne yapar? Ağaç azalınca bu değişir mi?',2:'Ağaçlar CO₂’yi emer. Ağaç azalınca emilen CO₂ artar mı?'},
  an:{title:'Küvet', words:['küvet','musluk','gider'],
   q:{q:'Musluk açıkken küvetin gideri tıkanırsa su seviyesi ne olur?', o:['Yükselir.','Değişmez.','Düşer.'], a:0,
      mis:{1:'Resimde iki küvetin su seviyesini karşılaştırın.',2:'Gider tıkalıyken su nereden çıkabilir?'}},
   link:"Atmosfer bir <b>küvet</b> gibidir. <b>Musluk</b> = bacalardan, egzozlardan, ısınmadan ve hayvancılıktan çıkan gazlar. <b>Gider</b> = CO₂'yi emen <b>ormanlar</b>. Orman kesmek gideri tıkamaktır. Tedbirler musluğu kısar ya da gideri açar."},
  task:'Her kartı doğru gruba koyun: küresel ısınmayı artırır mı, azaltır mı? İpucu: bu bir musluk mu, gider mi?',
  idea:"<b>Nedenler</b> (artırır): baca, egzoz ve ısınma gazları, orman kesimi, aşırı hayvancılık. <b>Tedbirler</b> (azaltır): yenilenebilir enerji, toplu taşıma, geri dönüşüm, ağaçlandırma, ısı yalıtımı.",
  pq:{q:"I. Araç kullanımının artması<br>II. Ormanların kesilmesi<br>III. Yenilenebilir enerji kullanımının artması<br>durumlarından hangileri küresel ısınmayı artırır?", o:ROM('I','III','I,II','II,III','I,II,III'), a:2,
   ex:"Egzoz gazları (I) sera gazı salar; orman kesimi (II) CO₂'yi emen ağaçları azaltır. Yenilenebilir enerji (III) bir <b>tedbirdir</b>.",
   mis:{0:'Orman kesilince emilen CO₂ ne olur?',1:'Yenilenebilir enerji sera gazı salar mı?',3:'Yenilenebilir enerji sera gazı salar mı?',4:'Yenilenebilir enerji sera gazı salar mı?'}},
  hq:{q:'Hayvancılık faaliyetlerinin artması ve ısı yalıtımının yaygınlaşması küresel ısınmayı nasıl etkiler?', cols:['Hayvancılığın artması','Isı yalıtımı'],
   o:TBO(['Artırır','Azaltır','Etkilemez'],'00','21','01','10','22'), a:2,
   ex:"Hayvancılık <b>metan</b> salar → artırır. Isı yalıtımı yakılan yakıtı ve gaz salınımını azaltır → azaltır.",
   mis:{0:'Isı yalıtımı daha çok mu, daha az mı yakıt yaktırır?',1:'Hayvancılık hangi gazı salar?',3:'Hayvancılık hangi gazı salar?',4:'İkisi de gaz miktarını etkiler.'}}}
];
const CH = [
 {name:'Sera Etkisi', num:'6.9.1', from:0, to:0, c:'#e8590c', cards:[0],
  q:{q:"Sera etkisi ile ilgili;<br>I. Güneş ışınlarının bir kısmı uzaya yansır.<br>II. Yeryüzünün yaydığı ısının sera gazlarınca tutulmasına sera etkisi denir.<br>III. Su buharı, CO₂ ve metan sera gazıdır.<br>IV. Sera etkisi olmasaydı ortalama sıcaklık 14 °C yerine yaklaşık −18 °C olurdu.<br>V. Sera gazı miktarı artınca ortalama sıcaklık azalır.<br>yargılarından hangileri doğrudur?",
   o:['I ve II','III ve V','I, II ve IV','I, II, III ve IV','I, II, III, IV ve V'], a:3,
   ex:"I, II, III ve IV doğru. V yanlış: sera gazı arttıkça daha çok ısı tutulur, ortalama sıcaklık <b>artar</b>.",
   mis:{0:'Su buharı ve CO₂ sera gazı mı?',1:'Sera gazı artınca tutulan ısı ne olur?',2:'Su buharı ve CO₂ sera gazı mı?',4:'Sera gazı artınca tutulan ısı ne olur?'}},
  explain:{p:'Montu kullanarak sera etkisini bir arkadaşınıza anlatın: sera gazları ne yapar, artınca ne olur?', w:['sera gazı','ısı','mont']}},
 {name:'Nedenler ve Tedbirler', num:'6.9.2', from:1, to:1, c:'#7c3aed', cards:[1],
  q:{q:"I. Baca, egzoz ve ısınma gazları küresel ısınmayı artırır.<br>II. Orman kesimi küresel ısınmayı azaltır.<br>III. Aşırı hayvancılık metan salınımını artırır.<br>IV. Yenilenebilir enerji ve geri dönüşüm küresel ısınmayı azaltır.<br>V. Toplu taşıma, ısı yalıtımı ve ağaçlandırma birer tedbirdir.<br>Yukarıdaki yargılardan hangileri doğrudur?",
   o:['I ve III','II ve IV','I, III ve V','I, III, IV ve V','I, II, III, IV ve V'], a:3,
   ex:"I, III, IV ve V doğru. II yanlış: orman kesilince CO₂'yi emen ağaç azalır; küresel ısınma <b>artar</b>.",
   mis:{0:'Yenilenebilir enerji ve toplu taşıma ne işe yarar?',1:'Ağaç azalınca emilen CO₂ ne olur?',2:'Yenilenebilir enerji ve geri dönüşüm ne yapar?',4:'Ağaç azalınca emilen CO₂ ne olur?'}},
  explain:{p:'Küveti kullanarak küresel ısınmanın nedenlerini ve tedbirlerini bir arkadaşınıza anlatın.', w:['musluk','orman','tedbir']}}
];
/* 📋 özet kartları: her konunun sonunda (CH.cards) + konu özet sorusu (CH.q) — yalnızca öğrenci dosyasında */
const earth=(y,c='#16a34a')=>`<path d="M0 ${y} Q100 ${y-14} 200 ${y} L200 115 L0 115 Z" fill="${c}"/>`;
const SUMM = [
 {t:'Sera etkisi', c:'#e8590c',
  pic:`<rect width="200" height="115" fill="#14213d"/><circle cx="26" cy="22" r="13" fill="#fbbf24"/>${earth(96)}<path d="M0 52 Q100 36 200 52" stroke="#94a3b8" stroke-width="10" fill="none" opacity=".6"/><line x1="120" y1="90" x2="135" y2="48" stroke="#ef4444" stroke-width="4"/><line x1="135" y1="48" x2="150" y2="88" stroke="#ef4444" stroke-width="3"/><text x="158" y="80" font-size="13" font-weight="800" fill="#fca5a5">14 °C</text>`,
  lines:[['Güneş ışınlarının bir kısmı →',['uzaya yansır','hep yerde kalır'],0],
         ['Isınan yeryüzü ısı yayar; bu ısının bir kısmını tutan gazlar →',['sera gazları','oksijen ve azot'],0],
         ['Su buharı, CO₂ ve metan →',['sera gazıdır','sera gazı değildir'],0],
         ['Isının sera gazlarınca tutulmasına →',['sera etkisi denir','küresel ısınma denir'],0],
         ['Sera etkisiyle ortalama sıcaklık ≈ 14 °C; sera etkisi olmasaydı →',['≈ −18 °C','≈ 30 °C'],0],
         ['Sera gazı miktarı artınca ortalama sıcaklık →',['azalır','artar'],1]]},
 {t:'Nedenler ve tedbirler', c:'#7c3aed',
  pic:`<rect width="200" height="115" fill="#f5f3ff"/>${earth(100,'#a3a3a3')}<text x="14" y="88" font-size="28">🏭</text><text x="58" y="88" font-size="28">🪓</text><text x="110" y="88" font-size="28">🚌</text><text x="152" y="88" font-size="28">🌳</text>`,
  lines:[['Baca, egzoz ve ısınma gazları küresel ısınmayı →',['artırır','azaltır'],0],
         ['Orman kesilince CO₂\'yi emen ağaç azalır; küresel ısınma →',['azalır','artar'],1],
         ['Aşırı hayvancılık →',['metanı artırır','metanı azaltır'],0],
         ['Yenilenebilir enerji ve geri dönüşüm küresel ısınmayı →',['artırır','azaltır'],1],
         ['Toplu taşıma ve ısı yalıtımı →',['tedbirdir','nedendir'],0],
         ['Ağaçlandırma atmosferdeki CO₂\'yi →',['artırır','azaltır'],1]]}
];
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
 main:[['İnsan faaliyetleri ve orman kesimi →',['sera gazını artırır','sera gazını azaltır'],0],
       ['Sera gazı artınca tutulan ısı →',['artar','azalır'],0],
       ['Ortalama sıcaklığın yıllar içinde artmasına →',['küresel ısınma denir','sera etkisi denir'],0],
       ['Küresel ısınmayı yavaşlatmak için →',['tedbirler alınır (yenilenebilir enerji, ağaçlandırma…)','daha çok yakıt yakılır'],0]],
 /* her özetin altında, o özetin BÜTÜN fikirlerini kapsayan en az soru */
 qsFull:[
  {q:'I. Güneş ışınlarının bir kısmı uzaya yansır.<br>II. Sera etkisi olmasaydı Dünya’nın ortalama sıcaklığı 14 °C yerine yaklaşık −18 °C olurdu.<br>III. Su buharı, CO₂ ve metan sera gazıdır; aşırı hayvancılık metanı artırır.<br>IV. Ağaçlandırma ve toplu taşıma sera gazı artışını hızlandırır.<br>Yukarıdaki yargılardan hangileri doğrudur?',
   o:['I ve II','I ve III','I, II ve III','II, III ve IV','I, II, III ve IV'], a:2,
   ex:'I, II ve III doğru. IV yanlış: ağaçlandırma ve toplu taşıma birer <b>tedbirdir</b>; sera gazı artışını yavaşlatır.',
   mis:{0:'Hayvancılık hangi gazı artırır?',1:'Sera etkisi olmasaydı ortalama sıcaklık ne olurdu?',3:'Güneş ışınlarının hepsi yeryüzünde mi kalır?',4:'Ağaçlandırma bir neden mi, tedbir mi?'}},
  {q:'I. Sera gazları yeryüzünün yaydığı ısının bir kısmını tutar.<br>II. Sera gazı miktarı arttıkça ortalama sıcaklık artar.<br>III. Fabrika bacası, araç egzozu ve orman kesimi atmosferdeki sera gazını artırır.<br>IV. Yenilenebilir enerji ve geri dönüşüm sera gazı salınımını artırır.<br>Yukarıdaki yargılardan hangileri doğrudur?',
   o:['I ve II','II ve IV','I, II ve III','I, III ve IV','I, II, III ve IV'], a:2,
   ex:'I, II ve III doğru. IV yanlış: yenilenebilir enerji ve geri dönüşüm birer <b>tedbirdir</b>; sera gazı salınımını azaltır.',
   mis:{0:'Orman kesilince emilen CO₂ ne olur?',1:'Sera gazı ısıyı tutar mı?',3:'Sera gazı arttıkça sıcaklık ne olur?',4:'Yenilenebilir enerji bir neden mi, tedbir mi?'}}],
 /* en önemli fikirler: 1 soru hepsini kapsar */
 qsMain:[
  {q:'I. İnsan faaliyetleri ve orman kesimi atmosferdeki sera gazını artırır.<br>II. Sera gazı artınca daha çok ısı tutulur ve ortalama sıcaklık artar.<br>III. Ortalama sıcaklığın yıllar içinde artmasına sera etkisi denir.<br>IV. Yenilenebilir enerji ve ağaçlandırma küresel ısınmayı yavaşlatır.<br>Yukarıdaki yargılardan hangileri doğrudur?',
   o:['I ve II','II ve III','I, II ve IV','I, III ve IV','I, II, III ve IV'], a:2,
   ex:'I, II ve IV doğru. III yanlış: sıcaklığın yıllar içinde artmasına <b>küresel ısınma</b> denir; sera etkisi ısının sera gazlarınca tutulmasıdır.',
   mis:{0:'Tedbirler küresel ısınmayı ne yapar?',1:'Sıcaklığın yıllarca artmasının adı nedir?',3:'Sera gazı artınca tutulan ısı ne olur?',4:'Sıcaklığın yıllarca artmasının adı nedir?'}}]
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
