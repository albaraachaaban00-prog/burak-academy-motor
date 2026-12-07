/* 8.1 — devre çizim yardımcıları (yalnız bu konu) */
const BG='#f8fafc', WR='#334155', IC='#2b8fd6', CR='#e5484d';
const loop=()=>`<rect x="110" y="70" width="420" height="170" fill="none" stroke="${WR}" stroke-width="5"/>`;
/* üreteç: uzun ince çizgi (+) solda, kısa kalın çizgi (−) sağda */
const bat=(x=320,y=240)=>`<rect x="${x-22}" y="${y-20}" width="44" height="40" fill="${BG}"/><line x1="${x-8}" y1="${y-22}" x2="${x-8}" y2="${y+22}" stroke="#14213d" stroke-width="4"/><line x1="${x+8}" y1="${y-12}" x2="${x+8}" y2="${y+12}" stroke="#14213d" stroke-width="9"/>`+lbl(x-24,y-26,'+',CR,24)+lbl(x+24,y-26,'−',IC,26);
const lamp=(x,y,on,br,name)=>(on?`<circle cx="${x}" cy="${y}" r="34" fill="#fde047" opacity=".45"/>`:'')
 +`<circle cx="${x}" cy="${y}" r="20" fill="${on?'#fde047':'#e2e8f0'}" stroke="#14213d" stroke-width="3"/>`
 +(br?`<path d="M${x-14} ${y} l6 -8 l4 6" stroke="#14213d" stroke-width="3" fill="none"/><path d="M${x+14} ${y} l-6 8 l-3 -5" stroke="#14213d" stroke-width="3" fill="none"/>`+emo(x+26,y-14,'💥',22)
     :`<path d="M${x-14} ${y} l5 -8 l5 8 l5 -8 l5 8 l4 -6" stroke="${on?'#b45309':'#14213d'}" stroke-width="3" fill="none"/>`)
 +(name?lbl(x,y+48,name,'#14213d',20):'');
const swt=(x,y,closed)=>`<rect x="${x-10}" y="${y-24}" width="20" height="48" fill="${BG}"/><circle cx="${x}" cy="${y-20}" r="5" fill="${WR}"/><circle cx="${x}" cy="${y+20}" r="5" fill="${WR}"/>`
 +(closed?`<line x1="${x}" y1="${y+20}" x2="${x}" y2="${y-20}" stroke="${WR}" stroke-width="5"/>`:`<line x1="${x}" y1="${y+20}" x2="${x+28}" y2="${y-12}" stroke="${WR}" stroke-width="5"/>`)
 +lbl(x+30,y+6,'Anahtar','#14213d',18,'start');
const meter=(x,y,ch,c)=>`<circle cx="${x}" cy="${y}" r="20" fill="#fff" stroke="${c}" stroke-width="4"/>`+lbl(x,y+7,ch,c,20);
/* devre çevresinde bir nokta: d = akım yönünde mesafe (üreteçten sola başlar) */
const PT=d=>{ d=((d%1180)+1180)%1180; if(d<210) return [320-d,240]; d-=210; if(d<170) return [110,240-d]; d-=170; if(d<420) return [110+d,70]; d-=420; if(d<170) return [530,70+d]; d-=170; return [530-d,240]; };
const flow=(ph,n=14)=>{ let s=''; for(let k=0;k<n;k++){ const [x,y]=PT(k*1180/n-ph*260+20); if(Math.abs(x-320)<26&&y>200) continue; s+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6" fill="${IC}"/>`; }
  return s+arrow(250,262,180,262,CR,4)+arrow(88,190,88,120,CR,4)+arrow(400,48,470,48,CR,4)+arrow(552,190,552,228,CR,4); };
const LEG=[['Elektronlar','#2b8fd6'],['Akımın yönü (i)','#e5484d']];
const stT=(t,c='#14213d')=>lbl(320,292,t,c,19);
const topT=(t,c='#14213d')=>lbl(320,30,t,c,19);

/* benzetme resimleri */
const bike=(x,br,lab)=>{ const rx=x, gx=x+120, y=170;
  let s=`<circle cx="${rx}" cy="${y}" r="58" fill="none" stroke="#334155" stroke-width="6"/><circle cx="${rx}" cy="${y}" r="12" fill="#64748b"/><circle cx="${gx}" cy="${y}" r="20" fill="#94a3b8" stroke="#334155" stroke-width="4"/>`
   +`<line x1="${gx}" y1="${y}" x2="${gx+22}" y2="${y+30}" stroke="#334155" stroke-width="6"/><rect x="${gx+12}" y="${y+28}" width="24" height="8" fill="#334155"/>`;
  s+= br ? `<line x1="${rx}" y1="${y-12}" x2="${rx+50}" y2="${y-16}" stroke="#e8590c" stroke-width="5"/><path d="M${rx+50} ${y-16} q10 20 0 40" stroke="#e8590c" stroke-width="5" fill="none"/><line x1="${gx}" y1="${y-20}" x2="${gx-40}" y2="${y-18}" stroke="#e8590c" stroke-width="5"/><line x1="${rx}" y1="${y+12}" x2="${gx}" y2="${y+20}" stroke="#e8590c" stroke-width="5"/>`+emo(rx+64,y-30,'💥',28)
       : `<line x1="${rx}" y1="${y-12}" x2="${gx}" y2="${y-20}" stroke="#e8590c" stroke-width="5"/><line x1="${rx}" y1="${y+12}" x2="${gx}" y2="${y+20}" stroke="#e8590c" stroke-width="5"/><path d="M${rx-40} ${y-80} A 80 80 0 0 1 ${rx+40} ${y-80}" stroke="#16a34a" stroke-width="5" fill="none"/>`+AH(rx+40,y-80,0.6,'#16a34a',12);
  return s+lbl(x+60,288,lab,'#14213d',20); };

const SIM = [
 { /* 1) pompa */
  anaPic:()=>{ const L=(x,on,lab)=>{ let s=`<rect x="${x}" y="60" width="250" height="160" rx="40" fill="none" stroke="#38bdf8" stroke-width="16"/><circle cx="${x+125}" cy="220" r="28" fill="${on?'#0ea5e9':'#94a3b8'}" stroke="#14213d" stroke-width="3"/>`+emo(x+125,233,'⚙️',32);
      if(on) s+=arrow(x+90,60,x+170,60,'#0c4a6e',5)+arrow(x+250,110,x+250,170,'#0c4a6e',5)+arrow(x,170,x,110,'#0c4a6e',5);
      else s+=emo(x+125,150,'💤',40);
      return s+lbl(x+125,286,lab,'#14213d',20); };
    return `<rect width="640" height="300" fill="#f0f9ff"/>`+L(40,1,'Pompa çalışıyor')+L(350,0,'Pompa durdu'); },
  real: simCases({cases:[['a','🔌 Üreteç yok'],['b','🔋 Üreteç var, anahtar kapalı'],['c','🔓 Anahtar açık, voltmetre üreteçte']], sp:.02, legend:LEG, note:'Değerler temsilîdir.',
   draw:st=>{ const c=st.c; let s=`<rect width="640" height="300" fill="${BG}"/>`+loop();
    if(!c) return s+bat()+swt(530,155,0)+lamp(320,70,0)+stT('Bir durum seçin.','#64748b');
    if(c==='a') return s+swt(530,155,1)+lamp(320,70,0)+stT('Üreteç yok: akım yok, lamba yanmıyor.',CR);
    if(c==='b') return s+bat()+swt(530,155,1)+flow(st.t*4)+lamp(320,70,1)+topT('Üreteç var: yükler dolaşıyor, lamba yanıyor.','#16a34a');
    return s+`<polyline points="290,240 290,280 350,280 350,240" fill="none" stroke="${WR}" stroke-width="3"/>`+bat()+meter(320,280,'V','#7c3aed')+lbl(420,288,'ε = 6 V','#7c3aed',24)
      +swt(530,155,0)+lamp(320,70,0)+topT('Devre açık: akım yok. Voltmetre ε\'u gösterir.','#7c3aed'); }})
 },
 { /* 2) kapı */
  anaPic:()=>{ const B=(x,lab)=>`<rect x="${x}" y="40" width="280" height="210" rx="16" fill="#fff" stroke="#cbd5e1" stroke-width="3"/>`+emo(x+60,175,'🚪',90)+[0,1,2,3,4].map(i=>emo(x+130+i*30,170,'🚶',34)).join('')+arrow(x+250,200,x+110,200,'#16a34a',4)+lbl(x+140,82,lab,'#14213d',22);
    return `<rect width="640" height="300" fill="#f8fafc"/>`+B(30,'1. dakika')+B(330,'2. dakika')+lbl(320,284,'2 dakikada toplam 10 kişi','#14213d',20); },
  real: simSlider({lbl:'2 saniyede geçen yük', min:2, max:10, step:2, unit:' C', legend:LEG, note:'Değerler temsilîdir.',
   meas:{cols:['q (C), t = 2 s','i (A)'], xmax:10, ymax:5, y:v=>v/2, done:'2 saniyede geçen yük 2 katına çıkınca akım da 2 katına çıkıyor: i = q / t.'},
   draw:st=>{ const v=st.v; let s=`<rect width="640" height="300" fill="${BG}"/><rect x="40" y="120" width="560" height="60" rx="30" fill="#fde68a" stroke="#b45309" stroke-width="3"/>`
     +`<ellipse cx="320" cy="150" rx="14" ry="32" fill="none" stroke="#7c3aed" stroke-width="3" stroke-dasharray="6 4"/>`;
     for(let k=0;k<v*2;k++) s+=`<circle cx="${60+(k*263)%520}" cy="${133+(k*13)%36}" r="7" fill="${IC}"/>`;
     return s+arrow(430,100,210,100,IC,5)+lbl(320,88,'Elektronların hareketi','#2b8fd6',18)+arrow(210,205,430,205,CR,5)+lbl(320,232,'Akımın yönü (i)',CR,18)
      +lbl(60,110,'(+) uç',CR,18)+lbl(580,110,'(−) uç',IC,18)+lbl(320,40,`t = 2 s · q = ${v} C`,'#14213d',22)+lbl(320,280,`Ampermetre: i = ${v/2} A`,'#7c3aed',22); }})
 },
 { /* 3) salon */
  anaPic:()=>{ const R=(x,free,lab)=>{ let s=`<rect x="${x}" y="50" width="270" height="190" rx="12" fill="#fff" stroke="#334155" stroke-width="4"/><rect x="${x-4}" y="120" width="8" height="50" fill="#f8fafc"/><rect x="${x+266}" y="120" width="8" height="50" fill="#f8fafc"/>`;
      if(free){ [[60,100],[130,150],[200,110],[90,200],[180,195]].forEach(([dx,dy])=>s+=emo(x+dx,dy,'🚶',32)); s+=arrow(x+20,145,x+250,145,'#16a34a',4); }
      else [[50,100],[120,100],[190,100],[50,190],[120,190],[190,190]].forEach(([dx,dy])=>s+=emo(x+dx+15,dy,'🪑',34)+emo(x+dx+15,dy-12,'🧑',24));
      return s+lbl(x+135,284,lab,'#14213d',20); };
    return `<rect width="640" height="300" fill="#f8fafc"/>`+R(30,1,'1. salon')+R(340,0,'2. salon'); },
  real: simSort({groups:[['k','🔩 Katı iletken: elektronlar hareket eder','#2b8fd6'],['s','💧 Sıvı: + ve − iyonlar hareket eder','#0891b2'],['g','⚡ Gaz: + iyonlar ve elektronlar hareket eder','#7c3aed'],['y','🪵 Yalıtkan: akım geçmez','#e5484d']],
   items:[['🔌 Bakır tel','k'],['🔩 Demir çivi','k'],['🧻 Alüminyum folyo','k'],['🧂 Tuzlu su','s'],['🔋 Aküdeki asitli su','s'],['💡 Neon lambanın içindeki gaz','g'],['🌩️ Şimşek anındaki hava','g'],['📏 Tahta cetvel','y'],['📄 Kâğıt','y'],['🧤 Plastik kablo kılıfı','y']]})
 },
 { /* 4) koridor */
  anaPic:()=>{ let s=`<rect width="640" height="300" fill="#f8fafc"/><rect x="30" y="50" width="580" height="50" fill="#e2e8f0" stroke="#334155" stroke-width="3"/>`;
    for(let i=0;i<14;i++) s+=emo(55+i*40,90,'🧍',30);
    s+=lbl(320,40,'Uzun ve dar: insanlar sıkışıyor','#e5484d',19)+`<rect x="30" y="150" width="250" height="110" fill="#e2e8f0" stroke="#334155" stroke-width="3"/>`;
    [[70,200],[140,240],[210,195]].forEach(([x,y])=>s+=emo(x,y,'🚶',30)); s+=arrow(50,215,260,215,'#16a34a',4);
    return s+lbl(450,212,'Kısa ve geniş: rahat geçiliyor','#16a34a',19); },
  real: simCases({cases:[['K','K: L, A, bakır'],['L','L: 2L, A, bakır'],['M','M: L, 2A, bakır'],['N','N: L, A, demir']], sp:.04, note:'Değerler temsilîdir. Kesikli çizgi: K teli.',
   draw:st=>{ const D={K:[1,1,'bakır',2],L:[2,1,'bakır',4],M:[1,2,'bakır',1],N:[1,1,'demir',12]}; let s=`<rect width="640" height="300" fill="${BG}"/>`;
    s+=lbl(540,56,'Ölçülen direnç','#14213d',18); Object.keys(D).forEach((k,i)=>{ if(st.seen[k]||(st.c===k&&st.t>=1)) s+=lbl(540,96+i*36,`${k}: ${D[k][3]} Ω`,'#7c3aed',22); });
    s+=`<rect x="40" y="137" width="170" height="26" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 4"/>`;
    if(!st.c) return s+lbl(230,80,'Bir tel seçin.','#64748b',20);
    const [l,a,m,R]=D[st.c], len=l*170, h=a*26;
    s+=`<rect x="40" y="${150-h/2}" width="${len}" height="${h}" rx="6" fill="${m==='bakır'?'#f59e0b':'#94a3b8'}" stroke="#14213d" stroke-width="2"/>`
     +lbl(40,90,`${st.c} teli: boy ${l>1?'2L':'L'} · kesit ${a>1?'2A':'A'} · ${m}`,'#14213d',19,'start');
    return s+(st.t>.5?lbl(220,240,`R = ${R} Ω`,'#7c3aed',28):lbl(220,240,'Ölçülüyor…','#64748b',20)); }})
 },
 { /* 5) bisiklet zinciri */
  anaPic:()=>`<rect width="640" height="300" fill="#f8fafc"/>`+bike(110,0,'Zincir sağlam')+bike(420,1,'Zincir kopuk'),
  real: simToggles({groups:[{t:'1) Devreyi kapatın:',items:[['sw','🔘 Anahtarı kapatın']]},{t:'2) Lambanın telini koparın:',items:[['br','💥 Teli koparın']]}], legend:LEG,
   draw:st=>{ const sw=!!st.on.sw, br=!!st.on.br, on=sw&&!br;
    return `<rect width="640" height="300" fill="${BG}"/>`+loop()+bat()+swt(530,155,sw)+(on?flow(.3):'')+lamp(320,70,on,br)
     +(!sw?stT('Anahtar açık: devre açık, akım yok.',CR):br?stT('Lamba teli kopuk: devre açık, akım yok.',CR):stT('Devre kapalı: akım var, lamba yanıyor.','#16a34a')); }})
 },
 { /* 6) merdiven */
  anaPic:()=>{ let s=`<rect width="640" height="300" fill="#f8fafc"/><polyline points="60,270 180,270 180,220 300,220 300,170 420,170 420,120 540,120" fill="none" stroke="#334155" stroke-width="6"/>`;
    s+=`<line x1="250" y1="220" x2="250" y2="120" stroke="#eab308" stroke-width="8"/><line x1="250" y1="120" x2="470" y2="120" stroke="#334155" stroke-width="2" stroke-dasharray="6 5"/>`
     +`<circle cx="250" cy="220" r="8" fill="#e5484d"/><circle cx="470" cy="120" r="8" fill="#e5484d"/>`+lbl(150,180,'alt basamak','#e5484d',19)+lbl(470,100,'üst basamak','#e5484d',19)+lbl(330,70,'Şerit metre: yükseklik farkı','#a16207',20);
    return s; },
  real: simCases({cases:[['p','🔁 Voltmetre lambaya PARALEL'],['s','➡️ Voltmetre devreye SERİ']], sp:.02, legend:LEG, note:'İdeal voltmetre: iç direnci sonsuz. Değerler temsilîdir.',
   draw:st=>{ const c=st.c; let s=`<rect width="640" height="300" fill="${BG}"/>`+loop()+bat()+swt(530,155,1);
    if(c==='s') return s+meter(110,155,'V','#7c3aed')+lamp(320,70,0)+lbl(320,130,'i = 0',CR,26)+stT('Seri voltmetre: devreden akım geçmiyor.',CR);
    s+=flow(c?st.t*3:0)+lamp(320,70,1);
    if(c==='p') s+=`<polyline points="270,70 270,24 370,24 370,70" fill="none" stroke="#7c3aed" stroke-width="3"/>`+meter(320,24,'V','#7c3aed')+lbl(410,30,'6 V','#7c3aed',24,'start')+stT('Paralel voltmetre: lambanın potansiyel farkını ölçüyor.','#16a34a');
    else s+=stT('Bir bağlama seçin.','#64748b');
    return s; }})
 },
 { /* 7) gişe */
  anaPic:()=>{ let s=`<rect width="640" height="300" fill="#dcfce7"/><rect x="0" y="70" width="640" height="90" fill="#94a3b8"/><line x1="0" y1="115" x2="640" y2="115" stroke="#fff" stroke-width="4" stroke-dasharray="20 14"/>`;
    s+=`<rect x="290" y="60" width="60" height="110" fill="none" stroke="#1d4ed8" stroke-width="5"/>`+emo(150,128,'🚗',40)+emo(230,128,'🚙',40)+emo(420,128,'🚗',40)+lbl(320,50,'Sayaç: 12','#1d4ed8',22);
    s+=`<rect x="460" y="200" width="60" height="70" fill="#fff" stroke="#64748b" stroke-width="4"/>`+lbl(490,192,'Sayaç: 0','#64748b',20)+lbl(220,250,'tarla','#15803d',20);
    return s; },
  real: simCases({cases:[['a','📍 Ampermetre lambadan önce'],['b','📍 Ampermetre lambadan sonra']], sp:.02, legend:LEG, note:'İdeal ampermetre. Değerler temsilîdir.',
   draw:st=>{ const c=st.c; let s=`<rect width="640" height="300" fill="${BG}"/>`+loop()+bat()+swt(530,155,1)+flow(st.t*3)+lamp(320,70,1);
    if(!c) return s+stT('Ampermetrenin yerini seçin.','#64748b');
    const x=c==='a'?110:530, y=c==='a'?155:205;
    return s+meter(x,y,'A','#16a34a')+lbl(c==='a'?150:470,y+8,'2 A','#16a34a',26,c==='a'?'start':'end')+stT(c==='a'?'Lambadan önce (seri): 2 A':'Lambadan sonra (seri): 2 A','#16a34a'); }})
 },
 { /* 8) çevre yolu */
  anaPic:()=>{ let s=`<rect width="640" height="300" fill="#ecfccb"/><rect x="0" y="170" width="640" height="40" fill="#94a3b8"/><rect x="220" y="140" width="200" height="100" rx="14" fill="#fde68a" stroke="#a16207" stroke-width="3"/>`
     +emo(280,205,'🏘️',44)+emo(360,205,'🏠',40)+lbl(320,262,'kasaba','#a16207',20)
     +`<path d="M190 175 C190 70 450 70 450 175" fill="none" stroke="#64748b" stroke-width="26"/>`+emo(250,105,'🚗',34)+emo(390,105,'🚙',34)+arrow(290,80,350,80,'#16a34a',5)+lbl(320,46,'çevre yolu (boş, kısa)','#15803d',20);
    return s; },
  real: simToggles({groups:[{t:'1) Devreyi kapatın:',items:[['sw','🔘 Anahtarı kapatın']]},{t:'2) K lambasının uçlarına tel bağlayın:',items:[['w','🔗 Teli bağlayın']]},{t:'3) Teli çıkarıp K\'ye paralel ideal ampermetre bağlayın:',items:[['am','Ⓐ Ampermetreyi bağlayın']]}],
   note:'Değerler temsilîdir.',
   draw:st=>{ const sw=!!st.on.sw, w=!!st.on.w, am=!!st.on.am, by=w||am, K=sw&&!by, L=sw;
    let s=`<rect width="640" height="300" fill="${BG}"/>`+loop()+bat()+swt(530,155,sw);
    if(by) s+=`<polyline points="200,70 200,24 280,24 280,70" fill="none" stroke="${am?'#16a34a':'#e8590c'}" stroke-width="5"/>`+(am?meter(240,24,'A','#16a34a'):'')+(sw?arrow(212,10,268,10,CR,4):'');
    if(sw) s+=arrow(250,262,180,262,CR,4)+arrow(88,190,88,120,CR,4)+arrow(552,190,552,228,CR,4)+(by?'':arrow(150,48,190,48,CR,4));
    s+=lamp(240,70,K,0,'K')+lamp(400,70,L,0,'L');
    return s+(!sw?stT('Anahtar açık: akım yok.',CR):!by?stT('K ve L yanıyor.','#16a34a'):am?stT('İdeal ampermetre de K\'yi kısa devre yapar.','#e8590c'):stT('K kısa devre: akım telden geçiyor, K yanmıyor.','#e8590c')); }})
 }
];
