/* 8.2 KONU ANLATIMI DENEMESİ (10.12.2026): Ohm yasası — deneysiz, kitap gibi doğrudan anlatım (345 TYT Fizik s. 40) */
const TOPIC = {no:'8.2', name:'Ohm Yasasi TEST', id:'8-2-ohm-anlatim-test', welcome:'Elektrik dersine hoş geldiniz! ⚡', badge:'Elektrik', icon:'⚡', curriculum:'YKS'};
const LV = [
 {part:'A', title:'Ohm Yasası',
  ders:[
   'Bir elektrik devresine uygulanan <b>potansiyel farkı</b> ile iletkenden geçen <b>akım şiddeti</b> arasındaki ilişkiyi veren yasaya <b>Ohm yasası</b> denir.',
   'Sabit sıcaklıkta bir iletkenin uçları arasındaki potansiyel farkının, iletkenden geçen akıma <b>oranı sabittir</b>. Bu oran iletkenin <b>direncine</b> eşittir.',
   {f:`Direnç = ${FR('Potansiyel farkı','Akım')} &nbsp;⇒&nbsp; R = ${FR('V','i')}`},
   {li:[`Akımı bulmak için: i = ${FR('V','R')}`,'Potansiyel farkını bulmak için: V = i · R','Birimler: V → volt (V), i → amper (A), R → ohm (Ω)']},
   {h:'Potansiyel farkı – akım grafiği'},
   'Aşağıdaki devrede ampermetre akımı, voltmetre direncin uçları arasındaki potansiyel farkını ölçer. Ölçümler grafiğe aktarılınca <b>düz bir doğru</b> elde edilir.',
   {fig:'@OHMFIG'},
   {f:`Eğim = tan α = ${FR('V','i')} = R`},
   'Potansiyel farkı 2 katına çıkınca akım da 2 katına çıkar; <b>direnç değişmez</b>. Grafiğin eğimi büyük olan iletkenin direnci büyüktür.',
   {note:'Sabit potansiyel farkı altında çalışan bir devrede direnç ne kadar büyükse ana kol akımı o kadar küçük olur.'},
   {ex:{q:'12 V\'luk üretece 4 Ω\'luk direnç bağlanıyor. Akım kaç A\'dir?', s:['a) Formül: i = '+FR('V','R'),'b) i = '+FR('12','4')+' = <b>3 A</b>']}},
   {sim:1}],
  sum:[['Ohm yasası →',[`R = ${FR('V','i')}`,'R = V · i'],0],
       ['Sabit sıcaklıkta V ile i oranı →',['sabittir','akımla artar'],0],
       ['V – i grafiğinin eğimi →',['akımı verir','direnci verir'],1],
       ['Sabit gerilimde direnç büyürse akım →',['azalır','artar'],0]],
  pq:{q:'Direnci 6 Ω olan bir iletkenin uçları arasındaki potansiyel farkı 24 V\'tur.<br><b>İletkenden geçen akım kaç A\'dir?</b>', o:['0,25','4','18','30','144'], a:1,
   ex:`i = ${FR('V','R')} = ${FR('24','6')} = <b>4 A</b>.`, mis:{4:'Çarpmayın: i = V bölü R.'}},
  hq:{q:'Bir iletkenin uçlarına 6 V uygulanınca iletkenden 2 A akım geçiyor.', steps:[
   {q:'a) İletkenin direnci kaç Ω\'dur?', o:['12','3','8'], a:1, mis:{0:'R = V bölü i: çarpmayın.'}, ex:`R = ${FR('6','2')} = 3 Ω.`},
   {q:'b) Gerilim 15 V yapılırsa akım kaç A olur?', o:['5','45','2'], a:0, mis:{2:'Gerilim artınca akım aynı mı kalır?'}, ex:`i = ${FR('15','3')} = 5 A.`},
   {q:'c) Gerilim 2 katına çıkarılırsa iletkenin direnci ne olur? (sıcaklık sabit)', o:['2 katına çıkar','Değişmez','Yarıya iner','4 katına çıkar','Sıfır olur'], a:1, mis:{0:'V ile birlikte i de 2 katına çıkar; oran?'}, ex:'V ve i birlikte 2 katına çıkar; oran yani direnç <b>değişmez</b>.'}]}}
];
const CH = [{name:'Ohm Yasası', num:'8.2.1', from:0, to:0, c:'#2b8fd6',
  q:{q:`Ohm yasası ile ilgili;<br>I. R = ${FR('V','i')}<br>II. Sabit sıcaklıkta bir iletkenin potansiyel farkının akıma oranı sabittir.<br>III. Potansiyel farkı – akım grafiğinin eğimi akımı verir.<br>IV. Sabit gerilimde direnç artarsa akım azalır.<br><b>yargılarından hangileri doğrudur?</b>`,
   o:['I ve II','II ve III','I, II ve IV','I, III ve IV','I, II, III ve IV'], a:2,
   ex:'I, II ve IV doğru. III yanlış: grafiğin eğimi <b>direnci</b> verir.', mis:{4:'Grafiğin eğimi V bölü i\'dir: bu hangi büyüklük?'}}}];
const K='#16a34a', O='#e8590c', Z='#e5484d';
const HW = [
 {t:0, lvl:'KOLAY', c:K, fig:'', q:'220 V\'luk şebekeye bağlı bir ısıtıcıdan 11 A akım geçiyor.<br><b>Isıtıcının direnci kaç Ω\'dur?</b>', o:['20','209','231','2420','0,05'], a:0, ex:`R = ${FR('220','11')} = <b>20 Ω</b>.`, mis:{3:'Çarpmayın: R = V bölü i.'}},
 {t:0, lvl:'ORTA', c:O, fig:'', q:`X ve Y iletkenlerinin uçlarına 12 V uygulanınca X\'ten 3 A, Y\'den 2 A akım geçiyor.<br><b>${FR('R<sub>X</sub>','R<sub>Y</sub>')} oranı kaçtır?</b>`, o:[FR('2','3'),FR('3','2'),'1','6',FR('1','6')], a:0,
  ex:`R<sub>X</sub> = ${FR('12','3')} = 4 Ω, R<sub>Y</sub> = ${FR('12','2')} = 6 Ω → ${FR('4','6')} = <b>${FR('2','3')}</b>.`, mis:{1:'Büyük akım geçen iletkenin direnci küçüktür.'}},
 {t:0, lvl:'ZOR', c:Z, fig:'', q:'Bir iletkenin uçlarına 4 V uygulanınca 0,5 A akım geçiyor (sıcaklık sabit).', steps:[
   {q:'a) Direnç kaç Ω\'dur?', o:['8','2','4,5'], a:0, mis:{1:'R = V bölü i: 4 bölü 0,5.'}, ex:`R = ${FR('4','0,5')} = 8 Ω.`},
   {q:'b) 12 V uygulanırsa akım kaç A olur?', o:['1,5','0,5','96'], a:0, mis:{1:'Gerilim artınca akım aynı kalır mı?'}, ex:`i = ${FR('12','8')} = 1,5 A.`},
   {q:'c) 2 A akım geçmesi için kaç V uygulanmalıdır?', o:['4','10','16','6','0,25'], a:2, mis:{0:'V = i · R: 2 · 8.'}, ex:'V = 2 · 8 = <b>16 V</b>.'}]}
];
