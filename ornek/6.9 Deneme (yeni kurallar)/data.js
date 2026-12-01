const TOPIC = {no:'6.9', name:'Sera Etkisi (DENEME)', id:'6-9-deneme-yeni-kurallar', welcome:'İklim Laboratuvarına hoş geldiniz! 🌍', badge:'İklim', icon:'🌍', curriculum:'YKS'};
/* pq = kolay alıştırma, hq = zor alıştırma (ikisi de deneyden sonra; Keşif'te ⏱ 30 sn). mis = yanlış şık → kavram yanılgısı */
const TB=(head,rows)=>`<table style="border-collapse:collapse;margin:6px 0 8px;font-size:15px"><tr>${head.map(h=>`<th style="border:2px solid #14213d;padding:5px 10px;background:#f1f5f9">${h}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map(c=>`<td style="border:2px solid #14213d;padding:5px 10px;text-align:center">${c}</td>`).join('')}</tr>`).join('')}</table>`;
const LV = [
 {part:'B', title:'Sera etkisi', task:"1) ☀️ düğmesine basın. Işığın yolunu izleyin. 2) 🌫️ düğmesine basın. Sıcaklığı izleyin.",
  q:"Atmosferde sera gazları hiç olmasaydı Dünya'nın ortalama sıcaklığı ne olurdu?", o:['Çok düşük olurdu.','Değişmezdi.','Daha yüksek olurdu.'], a:0,
  bq:'sera etkisi:', o2:["Dünya'yı ısıtır; yaşam için gereklidir.","Dünya'yı soğutur; yaşam için zararlıdır."], a2:0,
  idea:"Güneş ışınlarının bir kısmı <b>uzaya yansır</b>. Yeryüzü kalanı soğurur ve <b>kızılötesi ışıma</b> yayar. <b>Sera gazları</b> bu ısının bir kısmını tutup her yöne yayar: buna <b>sera etkisi</b> denir. Sera etkisiyle ortalama sıcaklık ≈ <b>14 °C</b>; olmasaydı ≈ <b>−18 °C</b>. Sera etkisi <b>yaşam için gereklidir</b>.",
  pq:{q:"Sera etkisi ile ilgili;<br>I. Güneş ışınlarının bir kısmı uzaya yansır.<br>II. Sera gazları yeryüzünün yaydığı ısının bir kısmını tutar.<br>III. Sera etkisi olmasaydı Dünya'nın ortalama sıcaklığı daha yüksek olurdu.<br>yargılarından hangileri doğrudur?", o:['Yalnız I','Yalnız II','I ve II','I ve III','I, II ve III'], a:2,
   ex:"I ve II doğru. III yanlış: sera etkisi olmasaydı ortalama sıcaklık 14 °C değil yaklaşık <b>−18 °C</b> olurdu. <b>Cevap: C</b>",
   mis:{0:'Sera gazlarının ısıyı tuttuğunu bilmemek',1:'Işınların bir kısmının uzaya yansıdığını bilmemek',3:'Sera etkisi olmasaydı Dünya’nın daha sıcak olacağını sanmak',4:'Sera etkisi olmasaydı Dünya’nın daha sıcak olacağını sanmak'}},
  hq:{q:"Sera etkisi sayesinde Dünya'nın ortalama sıcaklığı yaklaşık 14 °C'dir. Sera etkisi olmasaydı bu sıcaklık yaklaşık −18 °C olurdu.<br>Buna göre, sera etkisi Dünya'nın ortalama sıcaklığını yaklaşık kaç °C artırır?", o:['4','14','18','32','36'], a:3,
   ex:"Fark: 14 − (−18) = 14 + 18 = <b>32 °C</b>. <b>Cevap: D</b>",
   mis:{0:'Negatif sayıyla çıkarmayı yanlış yapmak (18 − 14)',1:'Ortalama sıcaklığı sıcaklık farkı sanmak',2:'Sera etkisiz sıcaklığı sıcaklık farkı sanmak'}}},
 {part:'A', title:'Sera gazları ve küresel ısınma', task:"1) Kaydırıcıyla sera gazı miktarını artırın. 2) Her miktarda 📋 Kaydet'e basın (en az 3 ölçüm). Termometreyi ve tabloyu izleyin.",
  q:"Atmosferdeki sera gazı miktarı artarsa Dünya'nın ortalama sıcaklığı ne olur?", o:['Artar.','Değişmez.','Azalır.'], a:0,
  bq:'kara, deniz ve havada ölçülen ortalama sıcaklığın her yıl artmasına ne denir?', o2:['Sera etkisi','Küresel ısınma'], a2:1,
  idea:"Ana sera gazları: <b>su buharı, karbondioksit (CO₂), metan, azot oksit, ozon, hidroklorokarbonlar</b>. Sera gazı <b>arttıkça</b> ortalama sıcaklık <b>artar</b>. Kara, deniz ve havada her yıl ölçülen ortalama sıcaklıktaki artışa <b>küresel ısınma</b> denir.",
  pq:{q:"I. Su buharı ve metan birer sera gazıdır.<br>II. Sera gazı miktarı arttıkça Dünya'nın ortalama sıcaklığı artar.<br>III. Kara, deniz ve havada ölçülen ortalama sıcaklığın yıllar içinde artmasına küresel ısınma denir.<br>Yukarıdaki yargılardan hangileri doğrudur?", o:['Yalnız I','Yalnız II','I ve II','II ve III','I, II ve III'], a:4,
   ex:"Üç yargı da doğru. Su buharı da bir sera gazıdır; sera gazı arttıkça sıcaklık artar ve bu artışa küresel ısınma denir. <b>Cevap: E</b>",
   mis:{0:'Sera gazı artışının sıcaklığı artırdığını bilmemek',1:'Su buharı ve metanın sera gazı olduğunu bilmemek',2:'Küresel ısınmanın tanımını bilmemek',3:'Su buharı ve metanın sera gazı olduğunu bilmemek'}},
  hq:{q:"Bir ölçüm istasyonunda yıllara göre atmosferdeki CO₂ miktarı ve ortalama sıcaklık tabloda verilmiştir."+TB(['Yıl','CO₂ (birim)','Ortalama sıcaklık (°C)'],[['1980','340','14,2'],['2000','370','14,4'],['2020','410','14,8']])+"Buna göre;<br>I. CO₂ miktarı arttıkça ortalama sıcaklık artmıştır.<br>II. Tablodaki sıcaklık değişimi küresel ısınmaya örnektir.<br>III. Sıcaklık artışının nedeni CO₂'nin sera gazı olmamasıdır.<br>yargılarından hangileri doğrudur?", o:['Yalnız I','Yalnız III','I ve II','I ve III','I, II ve III'], a:2,
   ex:"CO₂ arttıkça sıcaklık artmış (I); yıllar içindeki bu artış küresel ısınmadır (II). III yanlış: CO₂ bir <b>sera gazıdır</b>, ısıyı tuttuğu için sıcaklık artar. <b>Cevap: C</b>",
   mis:{0:'Yıllar içindeki sıcaklık artışını küresel ısınma olarak tanımamak',1:'CO₂’nin sera gazı olduğunu bilmemek',3:'CO₂’nin sera gazı olduğunu bilmemek',4:'CO₂’nin sera gazı olduğunu bilmemek'}}},
 {part:'C', title:'Nedenler ve tedbirler', task:"1) Üst sıradaki 5 düğmeye basın: her biri bir neden. Gaz ölçeğini izleyin. 2) Alt sıradaki 7 tedbir düğmesine basın. Gaz ölçeği ne oluyor?",
  q:'Bir bölgedeki ormanlar kesilirse atmosferdeki karbondioksit miktarı ne olur?', o:['Artar.','Değişmez.','Azalır.'], a:0,
  bq:'küresel ısınmayı hangileri artırır?', o2:['Baca, ısınma ve egzoz gazları, orman kesimi, aşırı hayvancılık','Yenilenebilir enerji, toplu taşıma, geri dönüşüm, ısı yalıtımı'], a2:0,
  idea:"<b>Nedenler:</b> fabrika ve santral bacalarından, ısınma yakıtlarından ve araç egzozlarından salınan gazlar; <b>ormanların azalması</b> (CO₂'yi emen ağaç azalır); <b>endüstriyel tarım ve aşırı hayvancılık</b> (metan artar). <b>Tedbirler:</b> enerji verimliliği ve tasarruf, geri dönüşüm, yenilenebilir enerji, sürdürülebilir tarım, ormanları ve bitki örtüsünü korumak, toplu taşıma, ısı yalıtımı.",
  pq:{q:"I. Araç kullanımının artması<br>II. Ormanların kesilmesi<br>III. Yenilenebilir enerji kullanımının artması<br>durumlarından hangileri küresel ısınmayı artırır?", o:['Yalnız I','Yalnız III','I ve II','II ve III','I, II ve III'], a:2,
   ex:"Egzoz gazları (I) ve CO₂'yi emen ağaçların azalması (II) küresel ısınmayı artırır. Yenilenebilir enerji (III) bir <b>tedbirdir</b>, ısınmayı azaltır. <b>Cevap: C</b>",
   mis:{0:'Orman kesiminin küresel ısınmayı artırdığını bilmemek',1:'Yenilenebilir enerjiyi küresel ısınmanın nedeni sanmak',3:'Yenilenebilir enerjiyi küresel ısınmanın nedeni sanmak',4:'Yenilenebilir enerjiyi küresel ısınmanın nedeni sanmak'}},
  hq:{q:'Hayvancılık faaliyetlerinin artması ve ısı yalıtımının yaygınlaşması küresel ısınmayı nasıl etkiler?', cols:['Hayvancılığın artması','Isı yalıtımı'],
   o:['Artırır · Artırır','Etkilemez · Azaltır','Artırır · Azaltır','Azaltır · Artırır','Etkilemez · Etkilemez'], a:2,
   ex:"Hayvancılık <b>metan</b> salınımını artırır → küresel ısınmayı artırır. Isı yalıtımı yakılan yakıtı azaltır → küresel ısınmayı azaltır. <b>Cevap: C</b>",
   mis:{0:'Isı yalıtımının yakıt tüketimini ve gaz salınımını azalttığını bilmemek',1:'Hayvancılığın metan salınımını artırdığını bilmemek',3:'Hayvancılığın metan salınımını artırdığını bilmemek',4:'Hayvancılığın ve ısı yalıtımının etkisini bilmemek'}}},
 {part:'B', title:'Küresel ısınmanın sonuçları', task:'1) Kaydırıcıyla sıcaklık artışını adım adım en sona kadar götürün. 2) Her adımda yeni çıkan sonuçları okuyun.',
  q:"Dünya'nın ortalama sıcaklığı artmaya devam ederse kutuplardaki buzullara ne olur?", o:['Erir; deniz seviyesi yükselir.','Hiçbir şey olmaz.','Büyür; deniz seviyesi düşer.'], a:0,
  bq:'küresel ısınmanın sonuçları nelerdir?', o2:['Yalnızca hava biraz ısınır; canlılar etkilenmez.','Buzul erimesi, kuraklık, yangın, sel, kasırga, okyanus asitlenmesi, türlerin tükenmesi'], a2:1,
  idea:"Küresel ısınmanın sonuçları: <b>buzulların erimesi</b> (deniz seviyesi yükselir), <b>kuraklık, çölleşme ve açlık</b>, <b>orman yangınları</b>, <b>seller</b>, <b>şiddetli kasırgalar</b>, <b>okyanusların asitlenmesi</b>, <b>bazı türlerin soyunun tükenmesi</b>. Sonuçta <b>küresel iklim değişimleri</b> olur.",
  pq:{q:"Küresel ısınmanın sonuçları ile ilgili;<br>I. Kuraklık ve çölleşme artar.<br>II. Okyanuslar asitlenir.<br>III. Şiddetli kasırgalar azalır.<br>yargılarından hangileri doğrudur?", o:['Yalnız I','Yalnız II','I ve II','I ve III','I, II ve III'], a:2,
   ex:"Kuraklık (I) ve okyanus asitlenmesi (II) küresel ısınmanın sonuçlarıdır. III yanlış: şiddetli kasırgalar <b>artar</b>. <b>Cevap: C</b>",
   mis:{0:'Okyanus asitlenmesini küresel ısınmanın sonucu olarak bilmemek',1:'Kuraklığı küresel ısınmanın sonucu olarak bilmemek',3:'Kasırgaların azaldığını sanmak',4:'Kasırgaların azaldığını sanmak'}},
  hq:{q:"K: Atmosferdeki sera gazı miktarı artar.<br>L: Buzullar erir, deniz seviyesi yükselir.<br>M: Sanayi, ulaşım ve enerji tüketimi artar.<br>N: Dünya'nın ortalama sıcaklığı artar.<br>Bu olayların neden–sonuç sırası aşağıdakilerin hangisinde doğru verilmiştir?", o:['K, M, N, L','M, K, N, L','M, N, K, L','N, K, M, L','M, K, L, N'], a:1,
   ex:"İnsan faaliyetleri artar (M) → sera gazı artar (K) → ortalama sıcaklık artar (N) → buzullar erir (L). <b>Cevap: B</b>",
   mis:{0:'Sera gazı artışının insan faaliyetlerinden kaynaklandığını görmemek',2:'Sıcaklık artışının sera gazı artışından sonra geldiğini bilmemek',3:'Sıcaklık artışını ilk neden sanmak',4:'Buzul erimesini sıcaklık artışının nedeni sanmak'}}}
];
const CH = [{name:'Sera Etkisi ve Küresel Isınma', num:'6.9', from:0, to:3, cards:[0,1,2,3], c:'#e8590c'}];
const SEC = ['6.9','6.9','6.9','6.9'];
const SECNAME = {'6.9':'Sera Etkisi · Küresel Isınma (nedenleri, sonuçları, tedbirler)'};
/* özet kartları */
const earth=(y,c='#16a34a')=>`<path d="M0 ${y} Q100 ${y-14} 200 ${y} L200 115 L0 115 Z" fill="${c}"/>`;
const SUMM = [
 {t:'Sera etkisi', c:'#e8590c',
  pic:`<rect width="200" height="115" fill="#14213d"/><circle cx="26" cy="22" r="13" fill="#fbbf24"/>${earth(96)}<path d="M0 52 Q100 36 200 52" stroke="#94a3b8" stroke-width="10" fill="none" opacity=".6"/>
   <line x1="36" y1="30" x2="80" y2="90" stroke="#fbbf24" stroke-width="4"/><line x1="62" y1="64" x2="84" y2="20" stroke="#fbbf24" stroke-width="3"/>
   <line x1="120" y1="90" x2="135" y2="48" stroke="#ef4444" stroke-width="4"/><line x1="135" y1="48" x2="150" y2="88" stroke="#ef4444" stroke-width="3"/><text x="160" y="80" font-size="13" font-weight="800" fill="#fca5a5">14 °C</text>`,
  lines:[['Güneş ışınlarının bir kısmı →',['uzaya yansır','hep yerde kalır'],0],['Isınan yeryüzü yayar →',['ses dalgası','kızılötesi ışıma'],1],['Isıyı tutup her yöne yayan →',['sera gazları','oksijen'],0],['Sera etkisiyle ortalama sıcaklık →',['≈ −18 °C','≈ 14 °C'],1],['Sera etkisi olmasaydı →',['≈ −18 °C','≈ 30 °C'],0],['Sera etkisi yaşam için →',['zararlıdır','gereklidir'],1]]},
 {t:'Sera gazları · küresel ısınma', c:'#2b8fd6',
  pic:`<rect width="200" height="115" fill="#e0f2fe"/>${earth(100)}${[[30,30,'#64748b'],[60,45,'#0ea5e9'],[95,28,'#64748b'],[130,46,'#a855f7'],[160,30,'#f59e0b'],[78,62,'#64748b'],[118,64,'#0ea5e9']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="8" fill="${c}"/>`).join('')}
   <path d="M150 92 L172 72" stroke="#ef4444" stroke-width="4"/><text x="176" y="72" font-size="16" font-weight="800" fill="#ef4444">↑</text>`,
  lines:[['Su buharı, CO₂, metan →',['sera gazı','sera gazı değil'],0],['Azot oksit, ozon, hidroklorokarbonlar →',['sera gazı değil','sera gazı'],1],['Sera gazı artınca ortalama sıcaklık →',['azalır','artar'],1],['Kara, deniz, havada sıcaklığın yıllarca artması →',['küresel ısınma','sera etkisi'],0]]},
 {t:'Nedenler ve tedbirler', c:'#7c3aed',
  pic:`<rect width="200" height="115" fill="#f5f3ff"/>${earth(100,'#a3a3a3')}<text x="14" y="88" font-size="30">🏭</text><text x="62" y="88" font-size="30">🚗</text><text x="104" y="88" font-size="30">🪵</text><text x="150" y="88" font-size="30">🐄</text>
   ${[22,72,160].map(x=>`<circle cx="${x+10}" cy="40" r="10" fill="#94a3b8" opacity=".8"/><circle cx="${x+18}" cy="28" r="8" fill="#94a3b8" opacity=".6"/>`).join('')}`,
  lines:[['Baca, ısınma ve egzoz gazları küresel ısınmayı →',['artırır','azaltır'],0],['Ormanlar azalınca emilen CO₂ →',['artar','azalır'],1],['Endüstriyel tarım ve aşırı hayvancılık →',['metanı artırır','metanı azaltır'],0],['Enerji tasarrufu, geri dönüşüm, yenilenebilir enerji →',['ısınmayı artırır','ısınmayı azaltır'],1],['Toplu taşıma, ısı yalıtımı, sürdürülebilir tarım →',['tedbirdir','nedendir'],0],['Tedbir: orman ve bitki örtüsünü →',['kesmek','korumak'],1]]},
 {t:'Sonuçlar', c:'#16a34a',
  pic:`<rect width="200" height="115" fill="#e0f2fe"/><rect y="78" width="200" height="37" fill="#38bdf8"/><path d="M14 78 L34 46 L56 78 Z" fill="#fff" stroke="#94a3b8"/><text x="70" y="74" font-size="26">🔥</text><text x="104" y="74" font-size="26">🌀</text><text x="140" y="74" font-size="26">🏜️</text><text x="160" y="106" font-size="20">🪸</text>`,
  lines:[['Buzullar erir → deniz seviyesi',['yükselir','düşer'],0],['Kuraklık, çölleşme, açlık →',['azalır','artar'],1],['Orman yangını, sel, şiddetli kasırga →',['artar','azalır'],0],['Okyanuslar →',['tatlılaşır','asitlenir'],1],['Bazı türlerin soyu →',['tükenir','çoğalır'],0],['Sonuçta küresel iklim →',['hiç değişmez','değişir'],1]]}
];
/* özet sorusu: özetin bütün fikirlerini kapsar, kolay */
const SUMQ = {q:"Sera etkisi ve küresel ısınma ile ilgili;<br>I. Sera etkisi olmasaydı Dünya'nın ortalama sıcaklığı yaklaşık −18 °C olurdu.<br>II. Su buharı ve karbondioksit sera gazıdır.<br>III. Ormanların azalması küresel ısınmayı artırır.<br>IV. Toplu taşımanın yaygınlaşması küresel ısınmayı artırır.<br>V. Küresel ısınma buzulların erimesine neden olur.<br>yargılarından hangileri doğrudur?",
 o:['I ve II','II ve IV','I, II ve V','I, II, III ve V','I, II, III, IV ve V'], a:3,
 ex:"I, II, III ve V doğru. IV yanlış: toplu taşıma bir <b>tedbirdir</b>, küresel ısınmayı azaltır. <b>Cevap: D</b>",
 mis:{0:'Orman azalmasının ve buzul erimesinin küresel ısınmayla ilişkisini bilmemek',1:'Toplu taşımayı küresel ısınmanın nedeni sanmak',2:'Orman azalmasının küresel ısınmayı artırdığını bilmemek',4:'Toplu taşımayı küresel ısınmanın nedeni sanmak'}};

/* şekiller: kapalı kaplar + lamba (deney düzeneği) */
const jar=(x,lab,sub,n,tmp)=>`<g><text x="${x}" y="20" font-size="22">💡</text><rect x="${x-34}" y="40" width="96" height="110" rx="10" fill="#e0f2fe" stroke="#14213d" stroke-width="2.5"/>
 ${Array.from({length:n},(_,i)=>`<circle cx="${x-20+(i*29)%80}" cy="${60+((i*17)%70)}" r="5" fill="#64748b"/>`).join('')}
 <rect x="${x+38}" y="54" width="8" height="70" rx="4" fill="#fff" stroke="#94a3b8"/><rect x="${x+40}" y="${124-tmp}" width="4" height="${tmp}" fill="#ef4444"/>
 <text x="${x+14}" y="176" font-size="17" font-weight="800" text-anchor="middle" fill="#14213d">${lab}</text><text x="${x+14}" y="196" font-size="13" text-anchor="middle" fill="#334155">${sub}</text></g>`;
const FIG=(inner,w=360)=>`<svg viewBox="0 0 ${w} 205" style="width:100%;max-width:${w+40}px;display:block;margin:6px 0" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">${inner}</svg>`;
/* sınav pratiği: 6 soru · 3 kolay, 2 orta, 1 zor */
const K='#16a34a', O='#e8590c', Z='#e5484d';
const EX = [
 {lvl:'KOLAY', c:K, fig:'',
  q:"Güneş'ten gelen ışınların bir kısmının uzaya yansıması, geri kalanının yeryüzünü ısıtması ve yeryüzünün yaydığı ısının bir kısmının atmosferdeki gazlarca tutulması olayına ne ad verilir?",
  o:['Küresel ısınma','Sera etkisi','Genleşme','Konveksiyon','Isıl denge'], a:1,
  ex:"Isının atmosferdeki <b>sera gazlarınca tutulması</b> sera etkisidir. Küresel ısınma, sera gazı artışıyla ortalama sıcaklığın yıllar içinde artmasıdır. <b>Cevap: B</b>",
  mis:{0:'Sera etkisini küresel ısınmayla karıştırmak',2:'Sera etkisini önceki ısı konularıyla karıştırmak',3:'Sera etkisini önceki ısı konularıyla karıştırmak',4:'Sera etkisini önceki ısı konularıyla karıştırmak'}},
 {lvl:'KOLAY', c:K, fig:'',
  q:'I. Fabrika bacalarından çıkan gazlar<br>II. Endüstriyel hayvancılık<br>III. Ağaçlandırma çalışmaları<br>verilenlerden hangileri atmosferdeki sera gazı miktarını artırır?',
  o:['Yalnız I','Yalnız III','I ve II','II ve III','I, II ve III'], a:2,
  ex:"Baca gazları (I) ve hayvancılıktan çıkan <b>metan</b> (II) sera gazını artırır. Ağaçlandırma (III) CO₂'yi emer, sera gazını azaltır. <b>Cevap: C</b>",
  mis:{0:'Hayvancılığın metan salınımını artırdığını bilmemek',1:'Ağaçlandırmayı sera gazı artıran sanmak',3:'Ağaçlandırmayı sera gazı artıran sanmak',4:'Ağaçlandırmayı sera gazı artıran sanmak'}},
 {lvl:'KOLAY', c:K, fig:'',
  q:'Aşağıdakilerden hangisi küresel ısınmanın sonuçlarından biri <u>değildir</u>?',
  o:['Buzulların erimesi','Orman yangınlarının artması','Deniz seviyesinin düşmesi','Şiddetli kasırgaların artması','Bazı türlerin soyunun tükenmesi'], a:2,
  ex:"Buzullar eridiği için deniz seviyesi <b>yükselir</b>, düşmez. Diğerleri küresel ısınmanın sonuçlarıdır. <b>Cevap: C</b>",
  mis:{0:'Buzul erimesini küresel ısınmanın sonucu olarak bilmemek',1:'Orman yangınlarını küresel ısınmanın sonucu olarak bilmemek',3:'Kasırgaların küresel ısınmayla arttığını bilmemek',4:'Türlerin tükenmesini küresel ısınmanın sonucu olarak bilmemek'}},
 {lvl:'ORTA', c:O, fig:'',
  q:'Orman kesimi, yenilenebilir enerji kullanımı ve geri dönüşüm küresel ısınmayı nasıl etkiler?', cols:['Orman kesimi','Yenilenebilir enerji','Geri dönüşüm'],
  o:['Artırır · Artırır · Azaltır','Azaltır · Azaltır · Artırır','Azaltır · Artırır · Artırır','Artırır · Azaltır · Azaltır','Artırır · Azaltır · Artırır'], a:3,
  ex:"Orman kesimi CO₂'yi emen ağaçları azaltır → <b>artırır</b>. Yenilenebilir enerji ve geri dönüşüm birer tedbirdir → <b>azaltır</b>. <b>Cevap: D</b>",
  mis:{0:'Yenilenebilir enerjiyi küresel ısınmanın nedeni sanmak',1:'Orman kesiminin küresel ısınmayı artırdığını bilmemek',2:'Orman kesiminin etkisini ve tedbirleri karıştırmak',4:'Geri dönüşümü küresel ısınmanın nedeni sanmak'}},
 {lvl:'ORTA', c:O, fig:FIG(jar(60,'K','normal hava',4,30)+jar(240,'L','CO₂ oranı fazla',14,58)),
  q:"Özdeş K ve L kaplarından K'de normal hava, L'de CO₂ oranı fazla hava vardır. Kaplar özdeş lambalarla eşit süre aydınlatılıyor ve termometreler şekildeki gibi okunuyor.<br>Buna göre;<br>I. L'deki hava daha çok ısınmıştır.<br>II. Deney, sera gazı artınca sıcaklığın arttığını gösterir.<br>III. K ve L'deki sıcaklık artışları eşittir.<br>yargılarından hangileri doğrudur?",
  o:['Yalnız I','Yalnız III','I ve II','I ve III','I, II ve III'], a:2,
  ex:"CO₂ bir sera gazıdır: L'deki fazla CO₂ ısıyı daha çok tutar, L daha çok ısınır (I, II). Sıcaklık artışları eşit değildir (III yanlış). <b>Cevap: C</b>",
  mis:{0:'Deneyin sera gazı–sıcaklık ilişkisini gösterdiğini görmemek',1:'CO₂’nin ısıyı tuttuğunu bilmemek',3:'CO₂’nin ısıyı tuttuğunu bilmemek',4:'CO₂’nin ısıyı tuttuğunu bilmemek'}},
 {lvl:'ZOR', c:Z, fig:TB(['','1990','2020'],[['Orman alanı (birim)','100','70'],['Araç sayısı (milyon)','5','15'],['Ortalama sıcaklık (°C)','14,0','14,9']]),
  q:"Tabloda bir ülkeye ait 1990 ve 2020 yıllarındaki bazı veriler verilmiştir.<br>Buna göre;<br>I. Orman alanının azalması, CO₂'nin daha az emilmesine yol açmıştır.<br>II. Araç sayısındaki artış, sera gazı miktarını artırmıştır.<br>III. Sıcaklık artışı, buzulların erimesine ve deniz seviyesinin yükselmesine katkı sağlar.<br>IV. Sıcaklık artışının nedeni toplu taşıma kullanımının artmasıdır.<br>yargılarından hangileri doğrudur?",
  o:['I ve II','I, II ve III','II, III ve IV','I, III ve IV','I, II, III ve IV'], a:1,
  ex:"Ağaç azalınca daha az CO₂ emilir (I); egzoz gazları sera gazını artırır (II); sıcaklık artışı buzulları eritir (III). IV yanlış: toplu taşıma bir <b>tedbirdir</b> ve tabloda yoktur. <b>Cevap: B</b>",
  mis:{0:'Sıcaklık artışının buzul erimesine yol açtığını bilmemek',2:'Toplu taşımayı küresel ısınmanın nedeni sanmak',3:'Toplu taşımayı küresel ısınmanın nedeni sanmak',4:'Toplu taşımayı küresel ısınmanın nedeni sanmak'}}
];
/* ödev: sınav pratiğiyle aynı stiller, farklı sorular (6 soru: 3 kolay, 2 orta, 1 zor) + 🔁 6.8 tekrar sorusu */
const HW = [
 {lvl:'KOLAY', c:K, fig:'',
  q:'Kara, deniz ve havada ölçülen ortalama sıcaklıkların sera gazlarındaki artış nedeniyle her geçen yıl artmasına ne ad verilir?',
  o:['Sera etkisi','Küresel ısınma','Isıl denge','İletim','Genleşme'], a:1,
  ex:"Ortalama sıcaklığın yıllar içinde artması <b>küresel ısınmadır</b>. Sera etkisi ise ısının sera gazlarınca tutulmasıdır. <b>Cevap: B</b>",
  mis:{0:'Küresel ısınmayı sera etkisiyle karıştırmak',2:'Küresel ısınmayı önceki ısı konularıyla karıştırmak',3:'Küresel ısınmayı önceki ısı konularıyla karıştırmak',4:'Küresel ısınmayı önceki ısı konularıyla karıştırmak'}},
 {lvl:'KOLAY', c:K, fig:'',
  q:'I. Isınma amacıyla yakılan yakıtlar<br>II. Araç egzozlarından çıkan gazlar<br>III. Ormanların azalması<br>verilenlerden hangileri küresel ısınmanın nedenlerindendir?',
  o:['Yalnız I','Yalnız II','I ve II','II ve III','I, II ve III'], a:4,
  ex:"Üçü de nedendir: ısınma yakıtları ve egzoz sera gazı salar; ormanlar azalınca CO₂ daha az emilir. <b>Cevap: E</b>",
  mis:{0:'Egzoz gazlarını ve orman azalmasını neden saymamak',1:'Isınma yakıtlarını ve orman azalmasını neden saymamak',2:'Orman azalmasının küresel ısınmayı artırdığını bilmemek',3:'Isınma yakıtlarını neden saymamak'}},
 {lvl:'KOLAY', c:K, fig:'',
  q:'Aşağıdakilerden hangisi küresel ısınmanın sonuçlarından biri <u>değildir</u>?',
  o:['Sellerin artması','Okyanusların asitlenmesi','Buzulların büyümesi','Kuraklık ve çölleşme','Açlık'], a:2,
  ex:"Küresel ısınmada buzullar <b>erir</b>, büyümez. Diğerleri küresel ısınmanın sonuçlarıdır. <b>Cevap: C</b>",
  mis:{0:'Selleri küresel ısınmanın sonucu olarak bilmemek',1:'Okyanus asitlenmesini küresel ısınmanın sonucu olarak bilmemek',3:'Kuraklığı küresel ısınmanın sonucu olarak bilmemek',4:'Açlığı küresel ısınmanın sonucu olarak bilmemek'}},
 {lvl:'ORTA', c:O, fig:'',
  q:'Toplu taşımanın yaygınlaşması, aşırı hayvancılık ve ısı yalıtımı küresel ısınmayı nasıl etkiler?', cols:['Toplu taşıma','Aşırı hayvancılık','Isı yalıtımı'],
  o:['Artırır · Artırır · Azaltır','Azaltır · Artırır · Azaltır','Azaltır · Azaltır · Artırır','Artırır · Azaltır · Azaltır','Azaltır · Artırır · Artırır'], a:1,
  ex:"Toplu taşıma ve ısı yalıtımı tedbirdir → <b>azaltır</b>. Aşırı hayvancılık metanı artırır → <b>artırır</b>. <b>Cevap: B</b>",
  mis:{0:'Toplu taşımayı küresel ısınmanın nedeni sanmak',2:'Hayvancılığın metan salınımını artırdığını bilmemek',3:'Toplu taşımayı neden, hayvancılığı tedbir sanmak',4:'Isı yalıtımını küresel ısınmanın nedeni sanmak'}},
 {lvl:'ORTA', c:O, fig:FIG(jar(40,'K','az CO₂',3,0)+jar(160,'L','orta CO₂',9,0)+jar(280,'M','çok CO₂',16,0),400),
  q:"Özdeş K, L ve M kaplarındaki havanın CO₂ oranı şekildeki gibi K'den M'ye artmaktadır. Kaplar özdeş lambalarla eşit süre aydınlatılıyor.<br>Buna göre kaplardaki havanın son sıcaklıkları T<sub>K</sub>, T<sub>L</sub> ve T<sub>M</sub> arasındaki ilişki nedir?",
  o:['T<sub>K</sub> > T<sub>L</sub> > T<sub>M</sub>','T<sub>M</sub> > T<sub>L</sub> > T<sub>K</sub>','T<sub>K</sub> = T<sub>L</sub> = T<sub>M</sub>','T<sub>L</sub> > T<sub>M</sub> > T<sub>K</sub>','T<sub>M</sub> > T<sub>K</sub> > T<sub>L</sub>'], a:1,
  ex:"CO₂ sera gazıdır: CO₂ arttıkça daha çok ısı tutulur. En sıcak M, en soğuk K. <b>Cevap: B</b>",
  mis:{0:'CO₂ arttıkça sıcaklığın azaldığını sanmak',2:'CO₂’nin ısıyı tuttuğunu bilmemek',3:'Sera gazı–sıcaklık ilişkisini sıralayamamak',4:'Sera gazı–sıcaklık ilişkisini sıralayamamak'}},
 {lvl:'ZOR', c:Z, fig:'',
  q:"Dünya'nın ortalama sıcaklığı ile ilgili;<br>I. Sera etkisi ortalama sıcaklığı yaklaşık 32 °C artırır.<br>II. Sera gazları tamamen yok olursa Dünya yaşam için daha uygun olur.<br>III. Ormanları korumak sera gazı artışını yavaşlatır.<br>IV. Sera gazı arttıkça kızılötesi ışımanın daha fazlası atmosferde tutulur.<br>yargılarından hangileri doğrudur?",
  o:['I ve III','II ve IV','I, III ve IV','I, II ve IV','I, II, III ve IV'], a:2,
  ex:"I: 14 − (−18) = 32 °C ✓. II yanlış: sera gazları olmasaydı ortalama sıcaklık ≈ −18 °C olurdu; sera etkisi <b>yaşam için gereklidir</b>. III ✓ (ağaçlar CO₂ emer). IV ✓. <b>Cevap: C</b>",
  mis:{0:'Sera gazı artışının daha çok ısı tuttuğunu bilmemek',1:'Sera etkisinin yaşam için gerekli olduğunu unutmak',3:'Sera etkisinin yaşam için gerekli olduğunu unutmak',4:'Sera etkisinin yaşam için gerekli olduğunu unutmak'}},
 {lvl:'KOLAY', c:K, fig:'', rev:'6.8',
  q:'0 °C’deki bir miktar su +4 °C’ye kadar ısıtılıyor.<br>Bu sırada suyun;<br>I. hacmi azalır,<br>II. kütlesi değişmez,<br>III. özkütlesi artar<br>yargılarından hangileri doğrudur?',
  o:['Yalnız I','Yalnız II','I ve II','II ve III','I, II ve III'], a:4,
  ex:"Su 0 °C → +4 °C arasında ısıtılınca <b>büzülür</b>: hacmi azalır (I), kütle değişmez (II), özkütle = kütle / hacim artar (III). +4 °C'de hacim en küçük, özkütle en büyüktür. <b>Cevap: E</b>",
  mis:{0:'Genleşmede kütlenin değişmediğini ve özkütlenin arttığını unutmak',1:'Suyun 0–4 °C arasında büzüldüğünü bilmemek',2:'Hacim azalınca özkütlenin arttığını görmemek',3:'Suyun 0–4 °C arasında büzüldüğünü bilmemek'}}
];

/* ---- DENEME (yeni kurallar 01.12.2026): 💡 benzetmeler + 📌 çıkmış soru ikizi ---- */
LV[0].an={q:"Kışın dışarıda montunuzu çıkarırsanız vücudunuzun ısısına ne olur?", o:["Isı hızla kaçar, üşürsünüz.","Hiçbir şey olmaz.","Daha çok ısınırsınız."], a:0,
 link:"Sera gazları Dünya'nın <b>montu</b> gibidir. Mont olmazsa ısı hızla uzaya kaçar ve Dünya çok soğuk olur."};
LV[1].an={q:"Üst üste 1, sonra 2, sonra 3 mont giyerseniz ne olur?", o:["Hiç fark etmez.","Her mont sizi biraz daha ısıtır.","Gittikçe üşürsünüz."], a:1,
 link:"Sera gazı arttıkça Dünya'nın montu <b>kalınlaşır</b>: daha az ısı kaçar, ortalama sıcaklık artar."};
LV[2].an={q:"Evinizdeki hava temizleyici cihaz bozulursa odadaki toz ne olur?", o:["Azalır.","Değişmez.","Artar."], a:2,
 link:"Ağaçlar Dünya'nın <b>hava temizleyicisi</b> gibidir: CO₂'yi emer. Ormanlar kesilince CO₂ artar."};
LV[3].an={q:"Sıcak bir günde dondurmanızı güneşte bırakırsanız ne olur?", o:["Hiç değişmez.","Erir, tabağa su akar.","Büyür."], a:1,
 link:"Buzullar Dünya'nın <b>dondurması</b> gibidir: Dünya ısınınca erir, suları denize akar ve deniz seviyesi yükselir."};
const PYQ={q:"Sera etkisi ile ilgili;<br>I. Güneş'ten gelen görünür ışığın büyük kısmı atmosferden geçerek yeryüzüne ulaşır.<br>II. Sera gazları, yeryüzünün yaydığı kızılötesi ışımanın bir kısmını soğurup her yöne yeniden yayar.<br>III. Atmosferdeki sera gazı miktarı bir kez artarsa Dünya'nın ortalama sıcaklığı hiç durmadan artar.<br>yargılarından hangileri doğrudur?",
 o:ROM('I','II','I,II','I,III','I,II,III'), a:2,
 ex:"I ve II doğru. III yanlış: sıcaklık, giren ve çıkan enerji eşitlenince yeni, daha yüksek bir dengede durur.",
 mis:{4:'Sera gazı artınca sıcaklık sonsuza dek artmaz'},
 src:{exam:'TYT', year:'20XX', no:'?', url:'https://www.osym.gov.tr/'}};
