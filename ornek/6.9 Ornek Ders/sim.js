/* her deney: {ana: benzetme (basit durumlar), real: gerçek deney} */
const SIM = [
 { /* 1) mont: benzetme resmi (cevap resimde görülür) */
  anaPic:()=>{ const man=(x,n,lab,fr,tl)=>{ let g=emo(x,185,'🧍',100); for(let i=0;i<n;i++) g+=`<ellipse cx="${x}" cy="150" rx="${58+i*18}" ry="${82+i*14}" fill="none" stroke="#7c3aed" stroke-width="9" opacity=".55"/>`;
      for(let i=0;i<6;i++){ const a=-Math.PI/2+(i-2.5)*0.42, esc=i<6-2*n; g+=arrow(x+Math.cos(a)*48,150+Math.sin(a)*48,x+Math.cos(a)*(esc?135:70+n*14),150+Math.sin(a)*(esc?135:70+n*14),esc?'#ef4444':'#f59e0b',4); }
      return g+lbl(x,292,lab,'#14213d',22)+therm(x+105,110,fr,'#ef4444',tl); };
    return `<rect width="640" height="300" fill="#e0f2fe"/>`+man(120,0,'Montsuz',.25,'üşüyor')+man(430,2,'2 mont',.8,'sıcak'); },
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
 { /* 2) küvet: benzetme resmi */
  anaPic:()=>{ const tub=(x,lv,plug,lab)=>{ const top=80,h=150,y=top+h*(1-lv);
      return `<rect x="${x}" y="${y}" width="230" height="${top+h-y}" fill="#38bdf8"/><path d="M${x} ${top} L${x} ${top+h} L${x+230} ${top+h} L${x+230} ${top}" stroke="#334155" stroke-width="8" fill="none"/>`
       +`<rect x="${x+30}" y="34" width="60" height="16" rx="6" fill="#64748b"/><rect x="${x+72}" y="34" width="16" height="36" fill="#64748b"/><rect x="${x+76}" y="70" width="8" height="${y-70}" fill="#38bdf8"/>`
       +(plug?`<rect x="${x+190}" y="${top+h-4}" width="30" height="14" fill="#e5484d"/>`:`<rect x="${x+198}" y="${top+h}" width="14" height="26" fill="#38bdf8"/>`)
       +lbl(x+115,292,lab,'#14213d',22); };
    return `<rect width="640" height="300" fill="#f8fafc"/>`+tub(40,.45,false,'Gider açık')+tub(370,.92,true,'Gider tıkalı')+lbl(510,70,'⬆','#e5484d',30); },
  /* gerçek: sınıflandırma (ezber yok) */
  real: simSort({table:true, groups:[['up','⬆️ Küresel ısınmayı ARTIRIR','#e5484d'],['down','⬇️ AZALTIR (tedbir)','#16a34a']],
   items:[['🏭 Fabrika bacası','up'],['🚗 Araç egzozu','up'],['🪓 Orman kesimi','up'],['🐄 Aşırı hayvancılık','up'],['🔥 Kömürle ısınma','up'],
          ['☀️ Yenilenebilir enerji','down'],['🚌 Toplu taşıma','down'],['♻️ Geri dönüşüm','down'],['🌳 Ağaçlandırma','down'],['🧱 Isı yalıtımı','down']]})
 }
];
