/* FORMÜL ÖRNEĞİ (08.12.2026): formül üçgeni + kesirli yazım + adım adım soru — öğretmenin tahta stili (G9 momentum, G10 Q = I·t) */
const TOPIC = {no:'6.10', name:'Momentum (FORMÜL ÖRNEĞİ)', id:'6-10-formul-ornek', welcome:'Hareket Laboratuvarına hoş geldiniz! ⚽', badge:'Hareket', icon:'⚽', curriculum:'YKS'};
const LV = [
 {part:'A', title:'Momentum: p = m · v',
  q:'Aynı hızla giden bir bisiklet ile bir kamyondan hangisini durdurmak daha zordur?', o:['Kamyonu','Bisikleti','İkisi aynı'], a:0,
  mis:{2:'Kütle durdurmayı etkiler mi?'},
  task:'1) Kaydırıcıyla topun hızını değiştirin (kütle 2 kg). 2) Her hızda 📋 Kaydet\'e basın (en az 3 ölçüm).',
  pts:[{q:'2 kg\'lık top 3 m/s hızla gidiyor. Momentumu kaçtır?', o:['6 kg·m/s','5 kg·m/s'], a:0, mis:{1:'Kütle ile hızı toplamayın, çarpın.'}, t:'Momentum = kütle × hız: p = m · v.'},
       {q:'Momentumun birimi hangisidir?', o:['kg / s','kg·m/s'], a:1, mis:{0:'Birim = kütlenin birimi × hızın birimi.'}, t:'Momentumun birimi kg·m/s.'},
       {tri:{top:'p', l:'m', r:'v', n:{p:'momentum (kg·m/s)', m:'kütle (kg)', v:'hız (m/s)'}}, t:`m = ${FR('p','v')} ve v = ${FR('p','m')}.`}],
  sum:[['Momentum →',['p = m · v','p = m + v'],0],['Kütleyi bulmak için →',[`m = ${FR('p','v')}`,'m = p · v'],0],['Hızı bulmak için →',['v = p · m',`v = ${FR('p','m')}`],1]],
  pq:{q:'Kütlesi 50 kg olan bir koşucu 4 m/s hızla koşuyor.<br><b>Koşucunun momentumu kaç kg·m/s\'dir?</b>', o:['12,5','46','54','200','2000'], a:3, ex:'p = m · v = 50 · 4 = <b>200 kg·m/s</b>.', mis:{2:'Kütle ile hızı toplamayın, çarpın.'}},
  hq:{q:'Momentumu 100 kg·m/s olan bir cismin hızı 5 m/s\'dir.', steps:[
    {q:'a) Kütleyi bulmak için hangi formül kullanılır?', o:[`m = ${FR('p','v')}`,'m = p · v',`m = ${FR('v','p')}`], a:0, mis:{1:'Üçgende m\'yi kapatın: p, v\'nin üstünde.'}},
    {q:'b) Cismin kütlesi kaç kg\'dır?', o:['20','95','105','500','0,05'], a:0, ex:`m = ${FR('100','5')} = <b>20 kg</b>.`, mis:{3:'Çarpmayın, bölün.'}}]}}
];
const CH = [{name:'Momentum', num:'6.10.1', from:0, to:0, c:'#2b8fd6',
  q:{q:'I. p = m · v<br>II. Momentumun birimi kg·m/s\'dir.<br>III. Hız = momentum × kütle<br><b>Yukarıdakilerden hangileri doğrudur?</b>', o:ROM('I','II','I,II','II,III','I,II,III'), a:2, ex:`I ve II doğru. III yanlış: v = ${FR('p','m')}.`, mis:{4:'Hızı bulmak için çarpılır mı, bölünür mü?'}},
  explain:{p:'Bir arkadaşınıza anlatın: momentum nedir, kütle ve hız nasıl bulunur?', w:['p = m · v','kg·m/s','üçgen']}}];
const K='#16a34a', O='#e8590c', Z='#e5484d';
const HW = [
 {t:0, lvl:'KOLAY', c:K, fig:'', q:'Kütlesi 0,4 kg olan top 25 m/s hızla gidiyor.<br><b>Topun momentumu kaç kg·m/s\'dir?</b>', o:['10','25,4','62,5','100','0,016'], a:0, ex:'p = 0,4 · 25 = <b>10 kg·m/s</b>.', mis:{1:'Çarpın, toplamayın.'}},
 {t:0, lvl:'ORTA', c:O, fig:'', q:'Momentumu 20 kg·m/s olan 2 kg\'lık cismin hızı kaç m/s\'dir?', o:['10','18','22','40','0,1'], a:0, ex:`v = ${FR('20','2')} = <b>10 m/s</b>.`, mis:{3:'Bölün, çarpmayın.'}},
 {t:0, lvl:'ZOR', c:Z, fig:'', q:'Kütleleri 2 kg ve 4 kg olan iki top aynı yönde 3 m/s ve 5 m/s hızla gidiyor.', steps:[
   {q:'a) 1. topun momentumu kaç kg·m/s?', o:['5','6','1,5'], a:1, mis:{0:'Çarpın, toplamayın.'}},
   {q:'b) 2. topun momentumu kaç kg·m/s?', o:['20','9','1,25'], a:0},
   {q:'c) Toplam momentum kaç kg·m/s?', o:['14','20','26','120','6'], a:2, ex:'p<sub>toplam</sub> = 6 + 20 = <b>26 kg·m/s</b>.', mis:{3:'Aynı yönde momentumlar toplanır.'}}]}
];
