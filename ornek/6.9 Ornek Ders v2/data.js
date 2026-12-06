/* ÖRNEK DERS v2 (06.12.2026): 2 konu, her konuda 1 deney — motor değişikliklerini ucuza denemek için.
   Keşif (öğretmen): 🤔 ilk soru → 💡 BENZETME (1 resim + 1 soru) → 🔬 GERÇEK (+ aynı soru) → ✏️ kolay soru → 🗣️ anlat. Öğrenci dosyası: her deneyin soruları + 💎 zor soru → konu özeti + özet sorusu → 📚 bölüm özeti (farklı: büyük resim zinciri) + bölüm soruları → Ödev */
const TOPIC = {no:'6.9', name:'Sera Etkisi (ÖRNEK v2)', id:'6-9-ornek-v2', welcome:'İklim Laboratuvarına hoş geldiniz! 🌍', badge:'İklim', icon:'🌍', curriculum:'YKS', v:2};
const LV = [
 {part:'B', title:'Sera gazları Dünya’yı nasıl ısıtır?',
  q:"Atmosferdeki sera gazı miktarı artarsa Dünya'nın ortalama sıcaklığı ne olur?", o:['Artar.','Değişmez.','Azalır.'], a:0,
  mis:{1:'Montu hatırlayın: mont sayısı vücut sıcaklığını değiştiriyor muydu?',2:'Mont ısıyı dışarı mı gönderir, yoksa tutar mı?'},
  an:{title:'Mont',
   q:{q:'Soğuk bir günde giydiğiniz mont sayısı artarsa vücudunuzdan dışarı kaçan ısı ne olur?', o:['Azalır; daha sıcak hissedersiniz.','Artar; daha çok üşürsünüz.','Değişmez.'], a:0,
      mis:{1:'Resimde 2 montlu kişide kaç kırmızı ok dışarı çıkıyor?',2:'İki kişinin termometrelerini karşılaştırın.'}},
   link:"Sera gazları Dünya'nın <b>montu</b> gibidir: yeryüzünün yaydığı ısının bir kısmını tutar. Sera gazı arttıkça mont <b>kalınlaşır</b>: daha az ısı kaçar, Dünya ısınır."},
  task:"1) Kaydırıcıyla sera gazı miktarını artırın. 2) Her miktarda 📋 Kaydet'e basın (en az 3 ölçüm). Uzaya kaçan okları ve termometreyi izleyin.",
  idea:"Sera gazları (su buharı, CO₂, metan…) yeryüzünün yaydığı ısının bir kısmını tutar: buna <b>sera etkisi</b> denir. Sera gazı <b>arttıkça</b> Dünya'nın ortalama sıcaklığı <b>artar</b>.",
  pq:{q:"Sera etkisi ile ilgili;<br>I. Güneş ışınlarının bir kısmı uzaya yansır.<br>II. Sera gazları yeryüzünün yaydığı ısının bir kısmını tutar.<br>III. Sera gazı miktarı artarsa ortalama sıcaklık azalır.<br>yargılarından hangileri doğrudur?", o:ROM('I','II','I,II','I,III','I,II,III'), a:2,
   ex:"I ve II doğru. III yanlış: sera gazı arttıkça daha çok ısı tutulur, ortalama sıcaklık <b>artar</b>.",
   mis:{0:'Sera gazları ısıya ne yapıyordu? Montu düşünün.',1:'Güneş ışınlarının hepsi yeryüzünde mi kalır?',3:'Mont sayısı artınca üşür müsünüz?',4:'Mont sayısı artınca üşür müsünüz?'}},
  hq:{q:"Sera etkisi sayesinde Dünya'nın ortalama sıcaklığı yaklaşık 14 °C'dir. Sera etkisi olmasaydı bu sıcaklık yaklaşık −18 °C olurdu.<br>Buna göre, sera etkisi Dünya'nın ortalama sıcaklığını yaklaşık kaç °C artırır?", o:['4','14','18','32','36'], a:3,
   ex:"Fark: 14 − (−18) = 14 + 18 = <b>32 °C</b>.", mis:{0:'Negatif sayıdan çıkarırken işarete dikkat edin.',1:'Soru ortalama sıcaklığı değil, farkı soruyor.',2:'Soru −18’i değil, iki sıcaklığın farkını soruyor.',4:'14 + 18 işlemini tekrar yapın.'}}},
 {part:'C', title:'Nedenler ve tedbirler',
  q:'Bir bölgedeki ormanlar kesilirse atmosferdeki karbondioksit miktarı ne olur?', o:['Artar.','Değişmez.','Azalır.'], a:0,
  mis:{1:'Küvette gider tıkanınca su seviyesi değişiyor muydu?',2:'Ağaçlar CO₂’yi emer. Gider tıkanınca su azalır mı?'},
  an:{title:'Küvet',
   q:{q:'Musluk açıkken küvetin gideri tıkanırsa su seviyesi ne olur?', o:['Yükselir.','Değişmez.','Düşer.'], a:0,
      mis:{1:'Resimde iki küvetin su seviyesini karşılaştırın.',2:'Gider tıkalıyken su nereden çıkabilir?'}},
   link:"Atmosfer bir <b>küvet</b> gibidir. <b>Musluk</b> = bacalardan, egzozlardan, ısınmadan ve hayvancılıktan çıkan gazlar. <b>Gider</b> = CO₂'yi emen <b>ormanlar</b>. Orman kesmek gideri tıkamaktır. Tedbirler musluğu kısar ya da gideri açar."},
  task:'Her kartı doğru gruba koyun: küresel ısınmayı artırır mı, azaltır mı? İpucu: bu bir musluk mu, gider mi?',
  idea:"<b>Nedenler</b> (artırır): baca, egzoz ve ısınma gazları, orman kesimi, aşırı hayvancılık. <b>Tedbirler</b> (azaltır): yenilenebilir enerji, toplu taşıma, geri dönüşüm, ağaçlandırma, ısı yalıtımı.",
  pq:{q:"I. Araç kullanımının artması<br>II. Ormanların kesilmesi<br>III. Yenilenebilir enerji kullanımının artması<br>durumlarından hangileri küresel ısınmayı artırır?", o:ROM('I','III','I,II','II,III','I,II,III'), a:2,
   ex:"Egzoz gazları (I) musluğu açar; orman kesimi (II) gideri tıkar. Yenilenebilir enerji (III) bir <b>tedbirdir</b>.",
   mis:{0:'Orman kesimi gideri tıkar mı?',1:'Yenilenebilir enerji musluğu açar mı, kısar mı?',3:'Yenilenebilir enerji musluğu açar mı, kısar mı?',4:'Yenilenebilir enerji musluğu açar mı, kısar mı?'}},
  hq:{q:'Hayvancılık faaliyetlerinin artması ve ısı yalıtımının yaygınlaşması küresel ısınmayı nasıl etkiler?', cols:['Hayvancılığın artması','Isı yalıtımı'],
   o:TBO(['Artırır','Azaltır','Etkilemez'],'00','21','01','10','22'), a:2,
   ex:"Hayvancılık <b>metan</b> salar → musluk açılır → artırır. Isı yalıtımı yakılan yakıtı azaltır → musluk kısılır → azaltır.",
   mis:{0:'Isı yalıtımı daha çok mu, daha az mı yakıt yaktırır?',1:'Hayvancılık hangi gazı salar?',3:'Hayvancılık hangi gazı salar?',4:'İkisi de gaz miktarını etkiler.'}}}
];
const CH = [
 {name:'Sera Etkisi', num:'6.9.1', from:0, to:0, c:'#e8590c', cards:[0],
  q:{q:"Sera etkisi ile ilgili;<br>I. Güneş ışınlarının bir kısmı uzaya yansır.<br>II. Sera gazları yeryüzünün yaydığı ısının bir kısmını tutar.<br>III. Isıyı tutan ana gaz oksijendir.<br>IV. Sera gazı arttıkça ortalama sıcaklık artar.<br>yargılarından hangileri doğrudur?",
   o:['I ve II','II ve III','I, II ve IV','II, III ve IV','I, II, III ve IV'], a:2,
   ex:"I, II ve IV doğru. III yanlış: ısıyı tutan gazlar <b>sera gazlarıdır</b> (su buharı, CO₂, metan…), oksijen değil.",
   mis:{0:'Mont kalınlaşınca ne oluyordu?',1:'Güneş ışınlarının hepsi yerde mi kalır?',3:'Oksijen bir sera gazı mı?',4:'Oksijen bir sera gazı mı?'}},
  explain:{p:'Montu kullanarak sera etkisini bir arkadaşınıza anlatın: sera gazları ne yapar, artınca ne olur?', w:['sera gazı','ısı','mont']}},
 {name:'Nedenler ve Tedbirler', num:'6.9.2', from:1, to:1, c:'#7c3aed', cards:[1],
  q:{q:"I. Baca ve egzoz gazları küresel ısınmayı artırır.<br>II. Orman kesimi küresel ısınmayı azaltır.<br>III. Toplu taşıma ve geri dönüşüm birer tedbirdir.<br>IV. Ağaçlandırma atmosferdeki CO₂'yi azaltır.<br>Yukarıdaki yargılardan hangileri doğrudur?",
   o:['I ve III','II ve IV','I, III ve IV','II, III ve IV','I, II, III ve IV'], a:2,
   ex:"I, III ve IV doğru. II yanlış: orman kesimi gideri tıkar, küresel ısınmayı <b>artırır</b>.",
   mis:{0:'Ağaçlar CO₂ ile ne yapar?',1:'Baca gazları musluğu açar mı?',3:'Orman kesimi gideri açar mı, tıkar mı?',4:'Orman kesimi gideri açar mı, tıkar mı?'}},
  explain:{p:'Küveti kullanarak küresel ısınmanın nedenlerini ve tedbirlerini bir arkadaşınıza anlatın.', w:['musluk','orman','tedbir']}}
];
/* 📋 özet kartları: her konunun sonunda (CH.cards) + konu özet sorusu (CH.q) — yalnızca öğrenci dosyasında */
const earth=(y,c='#16a34a')=>`<path d="M0 ${y} Q100 ${y-14} 200 ${y} L200 115 L0 115 Z" fill="${c}"/>`;
const SUMM = [
 {t:'Sera etkisi', c:'#e8590c',
  pic:`<rect width="200" height="115" fill="#14213d"/><circle cx="26" cy="22" r="13" fill="#fbbf24"/>${earth(96)}<path d="M0 52 Q100 36 200 52" stroke="#94a3b8" stroke-width="10" fill="none" opacity=".6"/><text x="150" y="80" font-size="22">🧥</text>`,
  lines:[['Güneş ışınlarının bir kısmı →',['uzaya yansır','hep yerde kalır'],0],['Isıyı tutan gazlar →',['sera gazları','oksijen'],0],['Sera gazları Dünya’nın →',['buzdolabı gibidir','montu gibidir'],1],['Sera gazı artınca ortalama sıcaklık →',['azalır','artar'],1]]},
 {t:'Nedenler ve tedbirler', c:'#7c3aed',
  pic:`<rect width="200" height="115" fill="#f5f3ff"/>${earth(100,'#a3a3a3')}<text x="14" y="88" font-size="28">🏭</text><text x="58" y="88" font-size="28">🪓</text><text x="110" y="88" font-size="28">🚌</text><text x="152" y="88" font-size="28">🌳</text>`,
  lines:[['Baca, egzoz, ısınma gazları →',['musluğu açar','musluğu kısar'],0],['Orman kesimi →',['gideri açar','gideri tıkar'],1],['Toplu taşıma, geri dönüşüm →',['tedbirdir','nedendir'],0],['Ağaçlandırma CO₂’yi →',['artırır','azaltır'],1]]}
];
/* 📚 bölüm özeti (öğrenci dosyası, son konudan sonra): konu özetlerini tekrar etmez — konuları birleştiren neden-sonuç zinciri + en az soruyla bütün fikirler */
const CHSUM = {
 lines:[['İnsan faaliyetleri (fabrika, araç, orman kesimi) →',['sera gazını artırır','sera gazını azaltır'],0],
        ['Sera gazı artınca Dünya’nın “montu” →',['incelir','kalınlaşır'],1],
        ['Mont kalınlaşınca uzaya kaçan ısı →',['azalır','artar'],0],
        ['Ortalama sıcaklığın yıllar içinde artmasına →',['küresel ısınma denir','sera etkisi denir'],0],
        ['Zinciri yavaşlatmak için →',['musluğu kısmak, gideri açık tutmak','musluğu açmak, gideri tıkamak'],0]],
 qs:[
  {q:'K: Orman kesimi ve egzoz gazları artar.<br>L: Uzaya kaçan ısı azalır.<br>M: Atmosferdeki sera gazı miktarı artar.<br>N: Dünya’nın ortalama sıcaklığı artar.<br>Bu olayların neden–sonuç sırası aşağıdakilerin hangisinde doğru verilmiştir?',
   o:SEQ('KMLN','MKLN','KLMN','KMNL','NMLK'), a:0,
   ex:'İnsan faaliyetleri (K) → sera gazı artar (M) → daha az ısı kaçar (L) → sıcaklık artar (N).',
   mis:{1:'Sera gazını artıran nedir? Zincirin başını düşünün.',2:'Isının daha az kaçmasının nedeni nedir?',3:'Sıcaklık, ısı daha az kaçtığı için mi artar?',4:'Sıcaklık artışı zincirin başı mı, sonu mu?'}},
  {q:'I. Güneş ışınlarının bir kısmı uzaya yansır.<br>II. Sera etkisi olmasaydı Dünya daha sıcak olurdu.<br>III. Ağaçlandırma ve toplu taşıma sera gazı artışını yavaşlatır.<br>Yukarıdaki yargılardan hangileri doğrudur?',
   o:ROM('I','II','I,II','I,III','I,II,III'), a:3,
   ex:'I ve III doğru. II yanlış: sera etkisi olmasaydı Dünya ≈ −18 °C ile çok daha <b>soğuk</b> olurdu (montsuz kalmak gibi).',
   mis:{0:'Ağaçlandırma gideri açar mı?',1:'Montsuz kalınca ısınır mısınız?',2:'Montsuz kalınca ısınır mısınız?',4:'Montsuz kalınca ısınır mısınız?'}}]
};
/* 📝 ödev: tek set — her fikir en az 1 soruda; 2 kolay, 1 orta, 1 zor */
const K='#16a34a', O='#e8590c', Z='#e5484d';
const HW = [
 {lvl:'KOLAY', c:K, fig:'',
  q:"Yeryüzünün yaydığı ısının bir kısmının atmosferdeki gazlarca tutulup her yöne yayılması olayına ne ad verilir?",
  o:['Küresel ısınma','Sera etkisi','Genleşme','Konveksiyon','Isıl denge'], a:1,
  ex:"Isının <b>sera gazlarınca tutulması</b> sera etkisidir. Küresel ısınma, ortalama sıcaklığın yıllar içinde artmasıdır.",
  mis:{0:'Küresel ısınma tutulmanın değil, sıcaklık artışının adıdır.',2:'Bu olay atmosferdeki gazlarla ilgili.',3:'Bu olay atmosferdeki gazlarla ilgili.',4:'Bu olay atmosferdeki gazlarla ilgili.'}},
 {lvl:'KOLAY', c:K, fig:'',
  q:'I. Isınma amacıyla yakılan yakıtlar<br>II. Araç egzozlarından çıkan gazlar<br>III. Ormanların azalması<br>verilenlerden hangileri küresel ısınmanın nedenlerindendir?',
  o:ROM('I','II','I,II','II,III','I,II,III'), a:4,
  ex:"Üçü de nedendir: yakıtlar ve egzoz musluğu açar; orman azalması gideri tıkar.",
  mis:{0:'Egzoz gazları ve orman azalması ne yapar?',1:'Yakıtlar ve orman azalması ne yapar?',2:'Orman azalması gideri tıkar mı?',3:'Isınma yakıtları gaz salar mı?'}},
 {lvl:'ORTA', c:O, fig:'',
  q:'Orman kesimi, yenilenebilir enerji kullanımı ve geri dönüşüm küresel ısınmayı nasıl etkiler?', cols:['Orman kesimi','Yenilenebilir enerji','Geri dönüşüm'],
  o:TBO(['Artırır','Azaltır'],'001','110','100','011','010'), a:3,
  ex:"Orman kesimi gideri tıkar → <b>artırır</b>. Yenilenebilir enerji ve geri dönüşüm tedbirdir → <b>azaltır</b>.",
  mis:{0:'Yenilenebilir enerji musluğu açar mı?',1:'Orman kesimi gideri açar mı?',2:'Orman kesimi gideri açar mı?',4:'Geri dönüşüm musluğu açar mı?'}},
 {lvl:'ZOR', c:Z, fig:'',
  q:"Dünya'nın ortalama sıcaklığı ile ilgili;<br>I. Sera etkisi ortalama sıcaklığı yaklaşık 32 °C artırır.<br>II. Sera gazları tamamen yok olursa Dünya yaşam için daha uygun olur.<br>III. Ormanları korumak sera gazı artışını yavaşlatır.<br>IV. Sera gazı arttıkça yeryüzünün yaydığı ısının daha fazlası atmosferde tutulur.<br>yargılarından hangileri doğrudur?",
  o:['I ve III','II ve IV','I, III ve IV','I, II ve IV','I, II, III ve IV'], a:2,
  ex:"I: 14 − (−18) = 32 °C ✓. II yanlış: sera gazları olmasaydı ≈ −18 °C olurdu (montsuz kalmak gibi). III ✓ (ağaçlar CO₂ emer). IV ✓.",
  mis:{0:'Mont kalınlaşınca daha çok ısı tutulur mu?',1:'Montsuz kalmak sizi rahatlatır mı?',3:'Montsuz kalmak sizi rahatlatır mı?',4:'Montsuz kalmak sizi rahatlatır mı?'}}
];
