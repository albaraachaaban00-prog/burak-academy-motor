const TOPIC={no:'0.0', name:'Şablon Testi', id:'0-0-test', welcome:'Test', badge:'Test', icon:'🧪', curriculum:'YKS'};
const q=(a,x={})=>Object.assign({q:'Soru?<br>I. a<br>II. b<br>III. c<br>yargılarından hangileri doğrudur?', o:ROM('I','II','I,II','I,III','I,II,III'), a, ex:'Kısa açıklama.', mis:{0:'yanılgı'}},x);
const LV=[0,1,2,3].map(i=>({part:'ABCA'[i], title:'Deney '+i, task:'1) Deneyin.', q:'T?', o:['a','b','c'], a:0, bq:'b:', o2:['x','y'], a2:0, idea:'fikir '+i, pq:q(2), hq:q(4,{q:'Tablo?', cols:['X','Y'], o:TBO(['Artırır','Azaltır'],'00','01','10','11','00'), a:1, mis:{0:'y'}})}));
const CH=[{name:'Test', num:'0.0', from:0, to:3, cards:[0], c:'#e8590c'}]; const SEC=['0.0','0.0','0.0','0.0']; const SECNAME={'0.0':'Test'};
const SUMM=[{t:'Kart', c:'#2b8fd6', pic:'', lines:[['a →',['x','y'],0]]}];
const SUMQ=q(3); const K='#16a34a',O='#e8590c',Z='#e5484d';
const EX=[{lvl:'KOLAY',c:K,fig:'',...q(2)},{lvl:'ORTA',c:O,fig:'',q:'Sıra?',o:SEQ('MKNL','KMNL','NKML','LKMN','MNKL'),a:0,ex:'M önce. Cevap: A'}];
const HW=[{lvl:'KOLAY',c:K,fig:'',...q(1)}];
