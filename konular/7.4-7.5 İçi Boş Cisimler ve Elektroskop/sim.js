/* 7.4-7.5 İçi Boş Cisimler ve Elektroskop · 5 deney (şablonlarla) */
const RED='#e5484d', BLU='#2b8fd6';
const fq=q=>Math.abs(q)<.05?'0 (nötr)':(q>0?'+':'−')+fx(Math.abs(q)).replace(/[,.]0$/,'')+'q';
const sg=(x,y,q,s=18)=>q?lbl(x,y,q>0?'+':'−',q>0?RED:BLU,s):'';
/* içi boş küre (halka): merkez (cx,cy), dış R, iç r; yükler dış yüzeyde */
const ring=(cx,cy,R,r,col,gap)=>`<circle cx="${cx}" cy="${cy}" r="${R}" fill="${col}" stroke="#64748b" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="#f8fafc" stroke="#64748b" stroke-width="2"/>`+(gap?`<rect x="${cx-16}" y="${cy-R-2}" width="32" height="${R-r+4}" fill="#f8fafc"/>`:'');
const onRing=(cx,cy,rr,n,q,a0=-90,step)=>{ n=Math.min(8,Math.round(n)); if(!n) return ''; const d=step||360/Math.max(n,1); let s='';
  for(let i=0;i<n;i++){ const a=(a0+i*d)*Math.PI/180; s+=sg(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr+6,q); } return s; };
const ball=(x,y,r,q,lab)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${q>0?'#fecaca':q<0?'#bfdbfe':'#e2e8f0'}" stroke="#334155" stroke-width="2"/>`+(lab?lbl(x,y+6,lab,'#14213d',14):'');
const ground=(x,y)=>`<line x1="${x-20}" y1="${y}" x2="${x+20}" y2="${y}" stroke="#334155" stroke-width="3"/><line x1="${x-13}" y1="${y+7}" x2="${x+13}" y2="${y+7}" stroke="#334155" stroke-width="3"/><line x1="${x-6}" y1="${y+14}" x2="${x+6}" y2="${y+14}" stroke="#334155" stroke-width="3"/>`;

/* elektroskop: topuz yükü kq, yaprak yükü lq (q birimi); açı ∝ |lq| */
const ELS=(cx,kq,lq,labels)=>{ const th=Math.min(44,8*Math.abs(lq))*Math.PI/180, L=74, by=178, dx=Math.sin(th)*L, dy=Math.cos(th)*L;
  let s=`<rect x="${cx-92}" y="112" width="184" height="150" rx="16" fill="#e0f2fe" opacity=".55" stroke="#64748b" stroke-width="2"/><rect x="${cx-18}" y="102" width="36" height="20" rx="4" fill="#a16207"/>`;
  s+=`<line x1="${cx}" y1="72" x2="${cx}" y2="${by}" stroke="#94a3b8" stroke-width="7"/><circle cx="${cx}" cy="52" r="26" fill="#e2e8f0" stroke="#64748b" stroke-width="2.5"/>`;
  const nk=Math.min(5,Math.round(Math.abs(kq))); for(let i=0;i<nk;i++) s+=sg(cx-20+i*10,58,kq,17);
  [-1,1].forEach(d=>{ const x2=cx+d*dx, y2=by+dy; s+=`<line x1="${cx}" y1="${by}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#f59e0b" stroke-width="8" stroke-linecap="round"/>`;
   const nl=Math.min(3,Math.round(Math.abs(lq)/1.5+ (Math.abs(lq)>.3?.5:0))); for(let i=0;i<nl;i++){ const f=.35+i*.25; s+=sg(cx+d*dx*f+d*14,by+dy*f+6,lq,16); } });
  s+=`<rect x="${cx-110}" y="262" width="220" height="10" rx="3" fill="#a8a29e"/>`;
  if(labels) s+=lbl(cx+40,46,'topuz','#64748b',15,'start')+lbl(cx+30,96,'yalıtkan tıpa','#a16207',14,'start')+lbl(cx+12,150,'metal çubuk','#64748b',14,'start')+lbl(cx-100,245,'yapraklar','#d97706',15,'start')+lbl(cx+100,245,'cam kap','#0369a1',14,'end');
  return s; };
const ang=lq=>Math.round(Math.min(44,8*Math.abs(lq)));

/* ---------- 1: içi boş cisimde yük dağılımı ---------- */
const sim1=simCases({cases:[['m','⚪ Metal küreye yük verin'],['i','🔍 İç yüzeyi deneyin'],['y','🥛 Plastik küreye yük verin']], sp:.02, title:'Yük paneli',
 draw:st=>{ const c=st.c||'m', t=st.c?st.t:0, cx=200, cy=150, plastic=c==='y';
  let s=`<rect width="400" height="300" fill="#f8fafc"/>`+ring(cx,cy,104,80,plastic?'#fde68a':'#cbd5e1');
  s+=lbl(cx,30,plastic?'İçi boş plastik (yalıtkan) küre':'İçi boş metal (iletken) küre','#14213d',16);
  if(c==='m'){ const f=cl(t,.15,.9); const stp=8+37*f; s+=onRing(cx,cy,93,8,1,-90-3.5*stp*(1-f),stp); }
  if(c==='i'){ s+=onRing(cx,cy,93,8,1,-90,45); const f=cl(t,0,.6), y=cy-30+(cy+80-12-(cy-30))*f; s+=`<line x1="${cx}" y1="${cy-104}" x2="${cx}" y2="${y-12}" stroke="#a16207" stroke-width="5"/>`+ball(cx,y,12,0,''); if(t>=.6) s+=lbl(cx,cy+20,'iç yüzey: 0','#16a34a',17); }
  if(plastic){ s+=onRing(cx,cy,93,8,1,-90-3.5*9,9); if(t>=.9) s+=lbl(cx,cy+8,'yük yerinde kaldı','#a16207',16); }
  if(c==='m'&&t>=.9) s+=lbl(cx,cy+8,'yük dış yüzeyde','#16a34a',17);
  if(st.c&&c!=='i'&&t<.15) s+=lbl(cx,cy+8,'yük veriliyor…','#7c3aed',16);
  return s; },
 panel:st=>{ if(!st.c) return [['Bir düğmeye basın.','#f6c453']]; const d=st.t>=.9;
  if(st.c==='m') return [['Metal küreye üstten +8 yük verildi.'],...(d?[['Yükler birbirini itti.','#fca5a5'],['Hepsi DIŞ yüzeye dağıldı.','#86efac']]:[['…']])];
  if(st.c==='i') return [['Deneme küresi iç yüzeye dokundu.'],...(st.t>=.6?[['Deneme küresinin yükü: 0','#86efac'],['İç yüzeyde yük YOK.','#f6c453']]:[['…']])];
  return [['Plastik küreye üstten +8 yük verildi.'],...(d?[['Yükler hareket edemedi.','#fca5a5'],['Yalıtkanda yük VERİLDİĞİ YERDE kalır.','#f6c453']]:[['…']])]; }});

/* ---------- 2: içten ve dıştan dokunma ---------- */
const T2={in:{K:2,L:6,fK:8,fL:0},out:{K:2,L:6,fK:6,fL:2}};
const sim2=simCases({cases:[['in','⬇️ L içten dokunsun'],['out','➡️ L dıştan dokunsun']], sp:.018, title:'Dokunma paneli',
 draw:st=>{ const c=st.c, t=c?st.t:0, cx=170, cy=160, D=T2[c||'in'], k=t<.45?cl(t,0,.45):t<.7?1:1-cl(t,.7,1), after=c&&t>=.5, qK=after?D.fK:D.K, qL=after?D.fL:D.L;
  let s=`<rect width="400" height="300" fill="#f8fafc"/>`+ring(cx,cy,96,74,'#cbd5e1',1)+onRing(cx,cy,86,qK,1,-60,300/7)+lbl(cx-112,cy-80,'K (3r)','#14213d',16,'start');
  let x,y; if(c==='out'){ x=372-(372-(cx+96+16))*k; y=cy; s+=`<line x1="${x}" y1="${y-16}" x2="${x}" y2="20" stroke="#a16207" stroke-width="5"/>`; }
  else { x=cx; y=26+(cy+74-16-26)*k; s+=`<line x1="${x}" y1="${y-16}" x2="${x}" y2="0" stroke="#a16207" stroke-width="5"/>`; }
  s+=ball(x,y,16,qL,'')+lbl(x+(c==='out'?0:26),y+(c==='out'?40:6),'L (r)','#14213d',14,c==='out'?'middle':'start');
  if(qL) s+=lbl(x,y+6,(qL>0?'+':'−')+Math.abs(qL),RED,14);
  s+=lbl(cx,cy+6,'K: '+fq(qK),'#14213d',17);
  if(c&&t>.45&&t<.7) s+=lbl(200,292,'dokunuyor…','#7c3aed',16);
  return s; },
 panel:st=>{ if(!st.c) return [['Bir düğmeye basın.','#f6c453'],['K: +2q (yarıçap 3r)'],['L: +6q (yarıçap r)']]; const D=T2[st.c], d=st.t>=.5;
  const r=[['Başta: K +2q · L +6q'],['Toplam: +8q']];
  if(!d) return [...r,['…']];
  return st.c==='in'?[...r,['Son: K +8q · L 0','#86efac'],['İçten dokunan L yükünün TAMAMINI verdi.','#f6c453']]
   :[...r,['Son: K +6q · L +2q','#86efac'],['Dıştan: yarıçaplar oranında (3:1) paylaşıldı.','#f6c453']]; }});

/* ---------- 3: elektroskop (dokunma + ölçüm) ---------- */
const sim3=simSlider({lbl:'Dokunan çubuğun yükü', min:0, max:5, unit:'q', fmt:v=>v?'−'+v:'0', note:'Açılar temsilîdir.',
 draw:st=>{ const v=st.v; let s=`<rect width="640" height="300" fill="#f8fafc"/>`+ELS(320,0,-v,true);
  s+=`<rect x="130" y="40" width="152" height="20" rx="8" fill="#bfdbfe" stroke="#334155" stroke-width="2"/>`+lbl(206,56,v?'(−) çubuk dokundu':'çubuk (nötr)','#14213d',13);
  s+=lbl(540,120,'Yaprak açısı','#14213d',16)+lbl(540,150,ang(-v)+'°','#d97706',26)+lbl(540,186,v?'Elektroskop: '+fq(-v):'Elektroskop nötr: yapraklar kapalı',v?BLU:'#64748b',15);
  return s; },
 meas:{cols:['Yük (q)','Yaprak açısı (°)'], xmax:5, ymax:45, y:v=>ang(v), done:'Yük arttıkça yapraklar daha çok açılır. Dokunmada elektroskop çubukla aynı işaretli (−) yüklenir.'}});

/* ---------- 4: yüklü elektroskoba yaklaştırma ---------- */
const T4={s:{Q:3,R:2,sh:2,t:'(+) çubuk'},o1:{Q:3,R:-2,sh:-2,t:'(−) az yüklü'},o2:{Q:3,R:-6,sh:-5,t:'(−) çok yüklü'},n:{Q:3,R:0,sh:-1,t:'nötr metal'},z:{Q:0,R:2,sh:2,t:'(+) çubuk'}};
const sim4=simCases({cases:[['s','➕ (+) çubuk'],['o1','➖ Az yüklü (−) çubuk'],['o2','➖➖ Çok yüklü (−) çubuk'],['n','⚪ Nötr metal çubuk'],['z','➕ Nötr elektroskoba (+) çubuk']], sp:.012, title:'Yaklaştırma paneli', note:'Dokunma yok. Açılar temsilîdir.',
 draw:st=>{ const D=T4[st.c||'s'], t=st.c?st.t:0, f=cl(t,0,.8), lq=D.Q+D.sh*f, kq=D.Q-lq, rx=30+100*f;
  let s=`<rect width="400" height="300" fill="#f8fafc"/>`+ELS(250,kq,lq,false);
  s+=`<rect x="${rx-110}" y="42" width="110" height="20" rx="8" fill="${D.R>0?'#fecaca':D.R<0?'#bfdbfe':'#cbd5e1'}" stroke="#334155" stroke-width="2"/>`;
  const nr=Math.min(5,Math.abs(D.R)); for(let i=0;i<nr;i++) s+=sg(rx-100+i*20,58,D.R,16);
  if(st.c) s+=lbl(Math.max(60,rx-55),34,D.t,'#14213d',13);
  s+=lbl(70,130,'Açı','#14213d',15)+lbl(70,158,ang(lq)+'°','#d97706',24);
  return s; },
 panel:st=>{ if(!st.c) return [['Elektroskop: +3q','#fca5a5'],['Bir düğmeye basın.','#f6c453']]; const D=T4[st.c], d=st.t>=.8, lq=D.Q+D.sh*cl(st.t,0,.8);
  const r=[[st.c==='z'?'Elektroskop: nötr':'Elektroskop: +3q (toplam değişmez)'],['Yaprak yükü: '+fq(lq),lq>0?'#fca5a5':lq<0?'#93c5fd':'#cbd5e1']];
  if(!d) return [...r,['…']];
  const M={s:[['Elektronlar topuza çekildi.','#93c5fd'],['Yapraklar BİRAZ DAHA AÇILDI.','#86efac'],['Aynı işaret → kesin bilgi','#f6c453']],
   o1:[['Elektronlar yapraklara itildi.','#93c5fd'],['Yapraklar BİRAZ KAPANDI.','#86efac']],
   o2:[['Yaprak yükü 0\'dan geçti, (−) oldu.','#93c5fd'],['Yapraklar KAPANIP YENİDEN AÇILDI.','#86efac'],['Zıt ve daha çok yük','#f6c453']],
   n:[['Nötr iletken de elektronları çeker.','#93c5fd'],['Yapraklar BİRAZ KAPANDI.','#86efac'],['Biraz kapanma: zıt yük VEYA nötr!','#f6c453']],
   z:[['Topuz (−), yapraklar (+) oldu.','#93c5fd'],['Nötr elektroskobun yaprakları AÇILDI.','#86efac'],['Çubuk gidince yapraklar kapanır.','#f6c453']]};
  return [...r,...M[st.c]]; }});

/* ---------- 5: dokunma ve topraklama ---------- */
const T5={p:{S:3,F:4,t:'+3q'},n1:{S:-3,F:0,t:'−3q'},n2:{S:-9,F:-4,t:'−9q'},g:{S:0,F:0,t:'el'}};
const sim5=simCases({cases:[['p','➕ (+3q) küre dokunsun'],['n1','➖ (−3q) küre dokunsun'],['n2','➖ (−9q) küre dokunsun'],['g','✋ Topuza elle dokunun']], sp:.012, title:'Dokunma paneli', note:'Elektroskop başta +3q. Elektroskop toplam yükün 2/3’ünü alır (temsilî).',
 draw:st=>{ const c=st.c||'p', D=T5[c], t=st.c?st.t:0, k=t<.35?cl(t,0,.35):t<.8?1:1-cl(t,.8,1), f=cl(t,.35,.75), q=3+(D.F-3)*f, cx=250;
  let s=`<rect width="400" height="300" fill="#f8fafc"/>`+ELS(cx,q,q,false);
  if(c==='g'){ const hx=30+(cx-26-30-24)*k; s+=emo(hx,62,'✋',40); if(st.c&&t>.35&&t<.8){ s+=`<polyline points="${hx},70 ${hx},270" fill="none" stroke="#64748b" stroke-width="3" stroke-dasharray="6 5"/>`+ground(hx,276); } }
  else { const sx=30+(cx-26-16-30)*k, sq=D.S+((D.S+3)-D.F-D.S)*f; s+=`<line x1="${sx-16}" y1="52" x2="0" y2="52" stroke="#a16207" stroke-width="5"/>`+ball(sx,52,16,sq,'')+lbl(sx,92,fq(sq),'#14213d',14); }
  s+=lbl(70,150,'Açı','#14213d',15)+lbl(70,178,ang(q)+'°','#d97706',24)+lbl(70,206,fq(q),q>0?RED:q<0?BLU:'#64748b',16);
  return s; },
 panel:st=>{ if(!st.c) return [['Elektroskop: +3q','#fca5a5'],['Bir düğmeye basın.','#f6c453']]; const D=T5[st.c], d=st.t>=.75;
  if(st.c==='g') return [['Topuza elle dokunuldu: topraklama'],...(d?[['Topraktan elektron geldi.','#93c5fd'],['Elektroskop nötr: yapraklar KAPANDI.','#86efac']]:[['…']])];
  const r=[[`Toplam: +3q ${D.S<0?'−':'+'} ${Math.abs(D.S)}q = ${fq(3+D.S)}`]];
  if(!d) return [...r,['…']];
  const M={p:[['Elektroskop: +4q','#fca5a5'],['Aynı işaret → DAHA ÇOK AÇILDI.','#86efac']],
   n1:[['Elektroskop: 0 (nötr)'],['Eşit ve zıt yük → KAPANDI.','#86efac']],
   n2:[['Elektroskop: −4q','#93c5fd'],['Yük 0\'dan geçti → KAPANIP (−) ile AÇILDI.','#86efac'],['Dokunmadan sonra yükler AYNI işaretli','#f6c453']]};
  return [...r,...M[st.c]]; }});

const SIM=[sim1,sim2,sim3,sim4,sim5];
