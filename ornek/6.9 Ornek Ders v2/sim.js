/* her deney: {ana: benzetme (basit durumlar), real: gerçek deney} */
const SIM = [
 { /* 1) mont */
  ana: simCases({cases:[['0','🧍 Montsuz'],['1','🧥 1 mont'],['2','🧥🧥 2 mont']], sp:.05,
   draw:st=>{ const n=st.c===null?0:+st.c, t=st.c===null?0:st.t, out=6-2*n, frac=[.25,.55,.8][n]*t+.15*(1-t);
     let s=`<rect width="640" height="300" fill="#e0f2fe"/>`+emo(290,190,'🧍',110);
     for(let i=0;i<n;i++) s+=`<ellipse cx="290" cy="150" rx="${70+i*22}" ry="${95+i*18}" fill="none" stroke="#7c3aed" stroke-width="10" opacity=".55"/>`;
     for(let i=0;i<6;i++){ const a=-Math.PI/2+(i-2.5)*0.45, esc=i<out, r1=60, r2=esc?140+60*t:60+(30+n*20)*t;
       s+=arrow(290+Math.cos(a)*r1,150+Math.sin(a)*r1,290+Math.cos(a)*r2,150+Math.sin(a)*r2,esc?'#ef4444':'#f59e0b',4); }
     return s+therm(560,90,frac,'#ef4444','Vücut sıcaklığı')+lbl(130,40,st.c===null?'Bir duruma basın':['Montsuz','1 mont','2 mont'][n],'#14213d',22); }}),
  /* gerçek: sera gazı miktarı */
  real: simSlider({lbl:'Sera gazı miktarı', min:1, max:4, unit:' birim', note:'Değerler temsilîdir.',
   meas:{cols:['Sera gazı (birim)','Sıcaklık (°C)'], xmax:4, ymax:20, y:v=>10+2*v, done:'Sera gazı arttıkça ortalama sıcaklık artıyor.'},
   draw:st=>{ const v=st.v, out=5-v; let s=`<rect width="640" height="300" fill="#0f172a"/><circle cx="60" cy="50" r="26" fill="#fbbf24"/>`
     +`<path d="M0 250 Q320 200 640 250 L640 300 L0 300 Z" fill="#16a34a"/><path d="M0 150 Q320 100 640 150" stroke="#94a3b8" stroke-width="${8+v*8}" fill="none" opacity="${.25+v*.12}"/>`;
     for(let i=0;i<v*5;i++) s+=`<circle cx="${40+(i*97)%560}" cy="${120+((i*37)%40)}" r="6" fill="#a855f7"/>`;
     s+=arrow(90,70,250,220,'#fbbf24',5);
     for(let i=0;i<4;i++){ const x=300+i*55, esc=i<out; s+=esc?arrow(x,225,x+20,30,'#ef4444',4):arrow(x,225,x+10,150,'#ef4444',4)+arrow(x+10,150,x-5,220,'#f97316',3); }
     return s+therm(590,90,(10+2*v-10)/10,'#ef4444',`${10+2*v} °C`)+lbl(320,290,'Kırmızı oklar: yeryüzünün yaydığı ısı','#e2e8f0',20); }})
 },
 { /* 2) küvet */
  ana: simCases({cases:[['eq','⚖️ Musluk ve gider açık'],['tap','🚰 Musluk sonuna kadar'],['plug','🚫 Gider tıkalı'],['low','🔧 Musluk kısık']], sp:.04,
   draw:st=>{ const tg={eq:.5,tap:.85,plug:.85,low:.2}, c=st.c, t=st.c===null?0:st.t, lv=.5+((c?tg[c]:.5)-.5)*t, top=90, h=160, y=top+h*(1-lv);
     let s=`<rect width="640" height="300" fill="#f8fafc"/><rect x="170" y="${y}" width="300" height="${top+h-y}" fill="#38bdf8"/>`
      +`<path d="M170 ${top} L170 ${top+h} L470 ${top+h} L470 ${top}" stroke="#334155" stroke-width="8" fill="none"/>`
      +`<rect x="200" y="40" width="70" height="18" rx="6" fill="#64748b"/><rect x="250" y="40" width="18" height="40" fill="#64748b"/>`;
     const flow=c==='tap'?14:c==='low'?3:7; s+=`<rect x="${259-flow/2}" y="80" width="${flow}" height="${y-80}" fill="#38bdf8" opacity=".85"/>`;
     s+=c==='plug'?`<rect x="430" y="${top+h-4}" width="30" height="14" fill="#e5484d"/>`+lbl(445,top+h+34,'tıkalı','#e5484d',20):`<rect x="438" y="${top+h}" width="14" height="30" fill="#38bdf8"/>`+lbl(445,top+h+46,'gider','#334155',20);
     return s+lbl(235,30,'musluk','#334155',20)+lbl(560,120,c?(lv>.55?'⬆ yükseliyor':lv<.45?'⬇ düşüyor':'= dengede'):'Bir duruma basın','#14213d',20); }}),
  /* gerçek: sınıflandırma (ezber yok) */
  real: simSort({groups:[['up','⬆️ Küresel ısınmayı ARTIRIR','#e5484d'],['down','⬇️ AZALTIR (tedbir)','#16a34a']],
   items:[['🏭 Fabrika bacası','up'],['🚗 Araç egzozu','up'],['🪓 Orman kesimi','up'],['🐄 Aşırı hayvancılık','up'],['🔥 Kömürle ısınma','up'],
          ['☀️ Yenilenebilir enerji','down'],['🚌 Toplu taşıma','down'],['♻️ Geri dönüşüm','down'],['🌳 Ağaçlandırma','down'],['🧱 Isı yalıtımı','down']]})
 }
];
