/* 7.1-7.3 Elektrik Yükleri ve Elektriklenme · 6 deney (şablonlarla) */
const RED='#e5484d', BLU='#2b8fd6';
/* yük işaretleri: (x,y) merkezli r yarıçaplı kürenin çevresine |q| tane işaret (en çok 8) */
const chg=(x,y,r,q,max=8)=>{ const n=Math.min(Math.round(Math.abs(q)),max); if(!n) return ''; const s=q>0?'+':'−', c=q>0?RED:BLU;
  return Array.from({length:n},(_,i)=>{ const a=-Math.PI/2+i*2*Math.PI/n; return `<text x="${(x+Math.cos(a)*(r-10)).toFixed(1)}" y="${(y+Math.sin(a)*(r-10)+6).toFixed(1)}" font-size="18" font-weight="800" text-anchor="middle" fill="${c}">${s}</text>`; }).join(''); };
const fq=q=>q===0?'0 (nötr)':(q>0?'+':'−')+fx(Math.abs(q)).replace(/[,.]0$/,'')+'q';
const sph=(x,y,r,q,lab)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#f1f5f9" stroke="#64748b" stroke-width="2.5"/>`+chg(x,y,r,q)+(lab?lbl(x,y-r-8,lab):'');
const ground=(x,y)=>`<line x1="${x-20}" y1="${y}" x2="${x+20}" y2="${y}" stroke="#334155" stroke-width="3"/><line x1="${x-13}" y1="${y+7}" x2="${x+13}" y2="${y+7}" stroke="#334155" stroke-width="3"/><line x1="${x-6}" y1="${y+14}" x2="${x+6}" y2="${y+14}" stroke="#334155" stroke-width="3"/>`;
const eDot=(x,y)=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="8" fill="${BLU}"/><text x="${x.toFixed(1)}" y="${(y+5).toFixed(1)}" font-size="13" font-weight="800" text-anchor="middle" fill="#fff">−</text>`;

/* ---------- 1: atomun yükü ---------- */
const NUC=[[-8,-8],[8,-6],[0,6],[-12,8],[12,10],[-2,-18],[16,-14],[-16,-6],[4,20],[-8,22],[18,4],[-20,14]];
const sim1=simCases({cases:[['n','⚪ Nötr atom'],['p','➖ Elektron verin'],['e','➕ Elektron alın'],['x','🔒 Proton koparın']], sp:.025, title:'Atom paneli',
 draw:st=>{ const c=st.c||'n', t=st.t, cx=200, cy=150; let s=`<rect width="400" height="300" fill="#0f172a"/><ellipse cx="${cx}" cy="${cy}" rx="150" ry="100" fill="none" stroke="#475569" stroke-width="2" stroke-dasharray="6 6"/>`;
  NUC.forEach(([x,y],i)=>{ let dx=0,dy=0; if(c==='x'&&i===0){ const f=t<.5?t*2:(1-t)*2; dx=-f*60; dy=-f*40; }
   s+=`<circle cx="${cx+x+dx}" cy="${cy+y+dy}" r="9" fill="${i%2?'#94a3b8':RED}"/>`+(i%2?'':`<text x="${cx+x+dx}" y="${cy+y+dy+5}" font-size="13" font-weight="800" text-anchor="middle" fill="#fff">+</text>`); });
  if(c==='x'&&t>0&&t<1) s+=emo(cx-70,cy-55,'🔒',30);
  for(let i=0;i<6;i++){ const a=i*Math.PI/3; let x=cx+Math.cos(a)*150, y=cy+Math.sin(a)*100;
   if(c==='p'&&i===0){ x+=t*40; y-=t*120; } s+=eDot(x,y); }
  if(c==='e'){ const a=Math.PI/6, tx=cx+Math.cos(a)*150, ty=cy+Math.sin(a)*100; s+=eDot(390+(tx-390)*t, 295+(ty-295)*t); }
  s+=lbl(20,290,'● proton (+)  ● nötron  ● elektron (−)','#cbd5e1',14,'start').replace('● proton',`<tspan fill="${RED}">●</tspan> proton`).replace('● nötron','<tspan fill="#94a3b8">●</tspan> nötron').replace('● elektron',`<tspan fill="${BLU}">●</tspan> elektron`);
  return s; },
 panel:st=>{ const c=st.c, d=st.t>=1; if(!c) return [['Bir düğmeye basın.','#f6c453'],['Proton: 6','#fca5a5'],['Elektron: 6','#93c5fd']];
  const E=c==='p'&&d?5:c==='e'&&d?7:6, net=6-E;
  const r=[['Proton: 6','#fca5a5'],['Elektron: '+E,'#93c5fd'],['Net yük: '+(net>0?'+':net<0?'−':'')+Math.abs(net)+' e.y.'],[net?`= ${net>0?'+':'−'}1,6·10⁻¹⁹ C`:'= 0 C']];
  if(c==='x') r.push(['Proton çekirdekten koparılamaz!','#f6c453'],['Yüklenme elektronla olur.','#86efac']);
  else if(!d) r.push(['…']);
  else r.push(net===0?['Nötr: proton = elektron. Yük var ama net yük 0.','#86efac']:net>0?['(+) yüklü: elektron vermiş.','#fca5a5']:['(−) yüklü: elektron almış.','#93c5fd']);
  return r; }});

/* ---------- 2: itme, çekme ve kuvvet (ipli sarkaçlar) ---------- */
const PEND={pp:{s:[1,1],a:16,g:130,t:'Aynı cins yükler: İTERLER'},nn:{s:[-1,-1],a:16,g:130,t:'Aynı cins yükler: İTERLER'},pn:{s:[1,-1],a:-10,g:170,t:'Zıt cins yükler: ÇEKERLER'},
 q:{s:[2,1],a:26,g:130,t:'K’nin yükü arttı → kuvvet ve α büyüdü'},d:{s:[1,1],a:26,g:60,t:'Uzaklık azaldı → kuvvet ve α büyüdü'}};
const sim2=simCases({cases:[['pp','➕ ➕'],['nn','➖ ➖'],['pn','➕ ➖'],['q','⬆️ K’nin yükünü artırın'],['d','↔️ Uzaklığı azaltın']], sp:.03, note:'Açılar temsilîdir.',
 draw:st=>{ const P=st.c?PEND[st.c]:{s:[0,0],a:0,g:130,t:'Bir düğmeye basın.'}, a=P.a*st.t*Math.PI/180, L=180, y0=34, xl=320-P.g/2, xr=320+P.g/2;
  const bx=[xl-L*Math.sin(a), xr+L*Math.sin(a)], by=y0+L*Math.cos(a);
  let s=`<rect width="640" height="300" fill="#f8fafc"/><rect x="150" y="${y0-10}" width="340" height="10" fill="#94a3b8"/>`;
  [xl,xr].forEach((x,i)=>{ s+=`<line x1="${x}" y1="${y0}" x2="${x}" y2="${y0+L+24}" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 5"/><line x1="${x}" y1="${y0}" x2="${bx[i].toFixed(1)}" y2="${by.toFixed(1)}" stroke="#334155" stroke-width="3"/>`; });
  P.s.forEach((q,i)=>{ const x=bx[i]; s+=`<circle cx="${x.toFixed(1)}" cy="${by.toFixed(1)}" r="22" fill="${q>0?'#fecaca':q<0?'#bfdbfe':'#e2e8f0'}" stroke="#334155" stroke-width="2"/>`;
   if(q) s+=lbl(x,by+7,(q>0?'+':'−')+(Math.abs(q)>1?'2q':'q'),q>0?RED:BLU,18);
   s+=lbl(x+(i?34:-34),by-26,i?'L':'K','#14213d',18);
   if(st.t>.3&&P.a){ const dir=(P.a>0?1:-1)*(i?1:-1), len=18+Math.abs(P.a)*1.6; s+=arrow(x+dir*24,by,x+dir*(24+len),by,'#e8590c',4)+lbl(x+dir*(32+len),by+6,'F','#e8590c',18); } });
  if(st.t>.5&&P.a>0) s+=lbl(xl-14,y0+70,'α','#7c3aed',20)+lbl(xr+16,y0+70,'α','#7c3aed',20);
  s+=`<rect x="100" y="262" width="440" height="34" rx="17" fill="#14213d"/>`+lbl(320,285,st.t>=1||!st.c?P.t:'…','#f6c453',18);
  if(st.c&&P.a>0) s+=lbl(600,120,'α ≈ '+Math.round(P.a*st.t)+'°','#7c3aed',18,'end');
  return s; }});

/* ---------- 3: iletken ve yalıtkan ---------- */
const sim3=simToggles({groups:[{t:'1) Yüklü A küresini nötr B küresine bağlayın:',items:[['fe','🔩 Demir çubuk'],['wd','🪵 Tahta çubuk']]},{t:'2) Yük nerede kalıyor?',items:[['gl','🥛 Cam çubuğun ucunu sürtün'],['mt','⚪ Metal küreyi yükleyin']]}],
 val:st=>Object.keys(st.on).length+' / 4',
 draw:st=>{ const on=st.on; let s=`<rect width="640" height="300" fill="#f8fafc"/><line x1="320" y1="0" x2="320" y2="300" stroke="#cbd5e1" stroke-width="2"/><line x1="0" y1="150" x2="640" y2="150" stroke="#cbd5e1" stroke-width="2"/>`;
  const pair=(ox,k,rod,col,name)=>{ const d=on[k]; let g=lbl(ox+160,24,name,'#14213d',18);
   g+=`<rect x="${ox+92}" y="76" width="136" height="12" rx="4" fill="${d?col:'#e2e8f0'}"/>`;
   g+=sph(ox+66,82,30,d?(rod?3:6):6,'')+lbl(ox+66,134,'A','#14213d',16)+sph(ox+254,82,30,d&&rod?3:0,'')+lbl(ox+254,134,'B','#14213d',16);
   if(d) g+=lbl(ox+160,58,rod?'B yüklendi ✓':'B nötr kaldı ✗',rod?'#16a34a':RED,17);
   return g; };
  s+=pair(0,'fe',true,'#64748b','🔩 Demir (iletken)')+pair(320,'wd',false,'#a16207','🪵 Tahta (yalıtkan)');
  s+=lbl(160,176,'🥛 Cam (yalıtkan)','#14213d',18)+`<rect x="30" y="200" width="260" height="30" rx="8" fill="#e0f2fe" stroke="#64748b" stroke-width="2"/>`;
  if(on.gl){ s+=`<rect x="30" y="200" width="80" height="30" rx="8" fill="#fde68a" opacity=".6"/>`; [45,65,85,100].forEach(x=>s+=lbl(x,222,'+',RED,18)); s+=lbl(160,268,'Yük yalnızca sürtünen yerde','#7c3aed',17); }
  s+=lbl(480,176,'⚪ Metal küre (iletken)','#14213d',18)+sph(480,232,48,on.mt?8:0,'');
  if(on.mt) s+=lbl(480,296,'Yük dış yüzeye dağılır','#7c3aed',17).replace('y="296"','y="294"');
  return s; }});

/* ---------- 4: sürtünmeyle elektriklenme ---------- */
const RUB={ey:{l:'Yün',r:'Ebonit',dir:1,lc:'#86efac',rc:'#334155'},ic:{l:'İpek',r:'Cam',dir:-1,lc:'#fde68a',rc:'#bae6fd'},mm:{l:'Metal',r:'Metal',dir:0,lc:'#94a3b8',rc:'#94a3b8'}};
const sim4=simCases({cases:[['ey','🧶 Yün + ebonit'],['ic','🧣 İpek + cam'],['mm','🔩 Metal + metal (elde)']], sp:.02, title:'Sürtünme paneli',
 draw:st=>{ const R=RUB[st.c||'ey'], t=st.c?st.t:0, w=Math.sin(t*40)*6*(t<.3?1:0), n=R.dir?Math.round(4*cl(t,.3,1)):0;
  let s=`<rect width="400" height="300" fill="#f8fafc"/>`;
  s+=`<rect x="${40+w}" y="100" width="140" height="90" rx="12" fill="${R.lc}" stroke="#334155" stroke-width="2"/><rect x="${220-w}" y="100" width="140" height="90" rx="12" fill="${R.rc}" stroke="#334155" stroke-width="2"/>`;
  s+=lbl(110,88,st.c?R.l:'?')+lbl(290,88,st.c?R.r:'?');
  if(R.dir){ const giverL=R.dir>0; for(let i=0;i<4;i++){ const f=cl(t,.3+i*.15,.55+i*.15), x0=giverL?150:250, x1=giverL?250:150, y=118+i*18; s+=eDot(x0+(x1-x0)*f,y); }
   const gx=giverL?110:290, rx=giverL?290:110; for(let i=0;i<n;i++){ s+=lbl(gx-30+i*20,215,'+',RED,22)+lbl(rx-30+i*20,215,'−',BLU,22); } }
  if(st.c==='mm'&&t>=1) s+=lbl(200,240,'İkisi de iletken: yük kalmadı',RED,17);
  if(t>0&&t<.3) s+=lbl(200,60,'sürtünüyor…','#7c3aed',18);
  return s; },
 panel:st=>{ if(!st.c) return [['Bir düğmeye basın.','#f6c453']]; const R=RUB[st.c], n=R.dir?Math.round(4*cl(st.t,.3,1)):0;
  if(!R.dir) return [['Metal + metal, elde tutuluyor'],[st.t>=1?'Elektriklenme olmadı.':'…',st.t>=1?'#fca5a5':''],...(st.t>=1?[['En az biri yalıtkan olmalı!','#f6c453']]:[])];
  const g=R.dir>0?R.l:R.r, a=R.dir>0?R.r:R.l;
  return [[`Geçen elektron: ${n}`,'#93c5fd'],[`${g}: +${n} (elektron verdi)`,'#fca5a5'],[`${a}: −${n} (elektron aldı)`,'#93c5fd'],['Toplam yük: 0 → korunur ✓','#86efac'],...(st.t>=1?[['Eşit miktarda, zıt işaretli','#f6c453']]:[])]; }});

/* ---------- 5: dokunma ve topraklama ---------- */
const TCH={c1:{rK:1,rL:1,qK:6,qL:0},c2:{rK:1,rL:1,qK:2,qL:-8},c3:{rK:1,rL:2,qK:-2,qL:8}};
const fin=D=>{ const n=D.qK+D.qL; return [n*D.rK/(D.rK+D.rL), n*D.rL/(D.rK+D.rL)]; };
const sim5=simCases({cases:[['c1','K(+6q) · L(nötr)'],['c2','K(+2q) · L(−8q)'],['c3','K(r, −2q) · L(2r, +8q)'],['g','⏚ (−4q) küreyi topraklayın']], sp:.02, title:'Dokunma paneli',
 draw:st=>{ let s=`<rect width="400" height="300" fill="#f8fafc"/><rect x="0" y="262" width="400" height="38" fill="#d6d3d1"/>`; const t=st.t;
  if(st.c==='g'){ const f=cl(t,.1,.9), q=-4*(1-f); s+=sph(130,120,44,Math.round(q),'K')+`<polyline points="174,120 330,120 330,240" fill="none" stroke="#64748b" stroke-width="4"/>`+ground(330,244);
   for(let i=0;i<4;i++){ const g=cl(t,.1+i*.12,.5+i*.12); if(g>0&&g<1){ const L=g*276, x=L<156?174+L:330, y=L<156?120:120+(L-156); s+=eDot(x,y); } }
   s+=lbl(130,200,'q = '+fq(Math.round(q*10)/10),'#14213d',18); if(t>=1) s+=lbl(200,290,'Elektronlar toprağa gitti: küre nötr','#16a34a',16);
   return s; }
  const D=TCH[st.c||'c1'], RK=34*D.rK, RL=34*D.rL, xL=290, xT=xL-RL-RK, k=st.c?(t<.4?cl(t,0,.4):t<.7?1:1-cl(t,.7,1)):0, xK=80+(xT-80)*k, [fK,fL]=fin(D), after=st.c&&t>=.55;
  const qK=after?fK:D.qK, qL=after?fL:D.qL, y=150;
  s+=`<line x1="${xK-RK-40}" y1="${y-RK-20}" x2="${xK-RK*.6}" y2="${y-RK*.6}" stroke="#a16207" stroke-width="7" stroke-linecap="round"/>`;
  s+=sph(xK,y,RK,qK,'K')+sph(xL,y,RL,qL,'L')+`<line x1="${xL}" y1="${y+RL}" x2="${xL}" y2="262" stroke="#94a3b8" stroke-width="6"/>`;
  s+=lbl(xK,y+RK+24,fq(qK),'#14213d',17)+lbl(xL+(RL>40?0:0),y+RL+24,fq(qL),'#14213d',17).replace(`y="${y+RL+24}"`,`y="${Math.min(y+RL+24,256)}"`);
  if(st.c&&t>.4&&t<.7) s+=lbl(200,40,'dokunuyor: potansiyeller eşitleniyor…','#7c3aed',16);
  return s; },
 panel:st=>{ if(!st.c) return [['Bir düğmeye basın.','#f6c453']];
  if(st.c==='g') return [['K: −4q, toprağa bağlandı'],[st.t>=1?'Fazla elektronlar toprağa gitti.':'…','#93c5fd'],...(st.t>=1?[['K nötr oldu ✓','#86efac'],['(+) olsaydı topraktan elektron gelirdi.','#f6c453']]:[])];
  const D=TCH[st.c], n=D.qK+D.qL, [fK,fL]=fin(D), d=st.t>=.55;
  return [[`q<sub>net</sub> = ${fq(D.qK)} ${D.qL<0?'−':'+'} ${fq(Math.abs(D.qL)).replace('+','')} = ${fq(n)}`],[`Yarıçap oranı K:L = ${D.rK}:${D.rL}`],...(d?[[`Son: K = ${fq(fK)}, L = ${fq(fL)}`,'#86efac'],[`L'den K'ye ${fq(fK-D.qK)} geçti`,'#93c5fd'],[fK===fL?'Özdeş küreler: eşit paylaşım':'Büyük küre daha çok yük alır','#f6c453']]:[['…']])]; }});

/* ---------- 6: etki ile elektriklenme ---------- */
const sim6=simCases({cases:[['a','➡️ (−) çubuğu yaklaştırın'],['b','⬅️ Ayırmadan uzaklaştırın'],['c','✂️ K ve L’yi ayırıp uzaklaştırın'],['g','⏚ Topraklayıp uzaklaştırın']], sp:.016, title:'Etki paneli',
 draw:st=>{ const c=st.c, t=st.t; let rx=30, n=0, gap=0, wire=0, eg=0, plus=0;
  if(c==='a'){ rx=30+80*t; n=Math.round(3*t); }
  if(c==='b'){ rx=110-80*t; n=Math.round(3*(1-t)); }
  if(c==='c'){ n=3; gap=40*cl(t,0,.4); rx=110-80*cl(t,.4,1); }
  if(c==='g'){ eg=cl(t,0,.4); wire=t<.5; rx=t<.5?110:110-80*cl(t,.5,1); n=3; plus=t>=.5; }
  let s=`<rect width="400" height="300" fill="#f8fafc"/><rect x="0" y="262" width="400" height="38" fill="#d6d3d1"/>`;
  s+=`<circle cx="${rx}" cy="150" r="22" fill="#bfdbfe" stroke="#334155" stroke-width="2"/>`+lbl(rx,157,'−',BLU,22)+lbl(rx,116,'(−)','#14213d',15);
  const kx=160, lx=240+gap;
  s+=`<rect x="${kx}" y="125" width="80" height="50" rx="6" fill="#fef3c7" stroke="#334155" stroke-width="2"/><rect x="${lx}" y="125" width="80" height="50" rx="6" fill="#dbeafe" stroke="#334155" stroke-width="2"/>`;
  s+=lbl(kx+40,116,'K')+lbl(lx+40,116,'L')+`<line x1="${kx+40}" y1="175" x2="${kx+40}" y2="262" stroke="#94a3b8" stroke-width="5"/><line x1="${lx+40}" y1="175" x2="${lx+40}" y2="262" stroke="#94a3b8" stroke-width="5"/>`;
  if(c==='g'&&plus){ [kx+20,kx+60,lx+40].forEach(x=>s+=lbl(x,157,'+',RED,22)); }
  else if(c==='g'){ for(let i=0;i<3;i++) s+=lbl(kx+12,138+i*16,'+',RED,18); const left=3-Math.round(3*eg); for(let i=0;i<left;i++) s+=lbl(lx+68,138+i*16,'−',BLU,18); }
  else for(let i=0;i<n;i++){ s+=lbl(kx+12,138+i*16,'+',RED,18)+lbl(lx+68,138+i*16,'−',BLU,18); }
  if(c==='g'){ if(wire) s+=`<polyline points="${lx+80},150 360,150 360,240" fill="none" stroke="#64748b" stroke-width="4"/>`+ground(360,244); else s+=emo(360,170,'✂️',26)+ground(360,244);
   for(let i=0;i<3;i++){ const g=cl(t,i*.1,.25+i*.1); if(g>0&&g<1){ const L=g*130; s+=eDot(L<40?320+L:360,L<40?150:150+(L-40)); } } }
  if(c==='a'&&t>.6) s+=arrow(kx+40,205,kx-10,205,'#e8590c',4)+lbl(kx+60,212,'çeker','#e8590c',16,'start');
  return s; },
 panel:st=>{ const c=st.c, d=st.t>=1; if(!c) return [['Bir düğmeye basın.','#f6c453'],['K ve L nötr, birbirine dokunuyor.']];
  if(c==='a') return [['Elektronlar (−) çubuktan kaçtı.','#93c5fd'],['Yakın uç K: (+), uzak uç L: (−)'],['Eşit miktarda, zıt yük'],...(d?[['Çubuk nötr cismi ÇEKER.','#f6c453']]:[])];
  if(c==='b') return [['Çubuk uzaklaşıyor…'],...(d?[['Elektronlar geri döndü: K ve L nötr.','#86efac'],['Etki ile elektriklenme GEÇİCİDİR.','#f6c453']]:[])];
  if(c==='c') return [['Çubuk yakındayken K ve L ayrıldı.'],...(d?[['K: (+)  ·  L: (−)','#86efac'],['Ayırma ile yük KALICI oldu.','#f6c453']]:[])];
  return [['Çubuk yakındayken L toprağa bağlandı.'],['Elektronlar toprağa gitti.','#93c5fd'],...(d?[['Bağlantı kesildi, çubuk gitti.'],['K ve L: (+) yüklü','#fca5a5'],['Topraklama ile yük KALICI oldu.','#f6c453']]:[])]; }});

const SIM=[sim1,sim2,sim3,sim4,sim5,sim6];
