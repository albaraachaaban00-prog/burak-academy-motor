/* 7.6-7.8 Elektriksel Kuvvet ve Elektrik Alanı · 8 deney (şablonlarla) */
const RED='#e5484d', BLU='#2b8fd6', GRN='#16a34a', ORG='#e8590c';
const ball=(x,y,r,q,lab)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${q>0?'#fecaca':q<0?'#bfdbfe':'#e2e8f0'}" stroke="#334155" stroke-width="2"/>`+(lab?lbl(x,y+6,lab,'#14213d',Math.min(17,r*.75)):'');
const ground=(x,y)=>`<line x1="${x-20}" y1="${y}" x2="${x+20}" y2="${y}" stroke="#334155" stroke-width="3"/><line x1="${x-13}" y1="${y+7}" x2="${x+13}" y2="${y+7}" stroke="#334155" stroke-width="3"/><line x1="${x-6}" y1="${y+14}" x2="${x+6}" y2="${y+14}" stroke="#334155" stroke-width="3"/>`;
const bolt=(x1,y1,x2,y2,c='#facc15')=>{ const n=6; let p=[]; for(let i=0;i<=n;i++){ const f=i/n; p.push(`${(x1+(x2-x1)*f+(i%2?14:-14)*(i&&i<n?1:0)).toFixed(1)},${(y1+(y2-y1)*f).toFixed(1)}`); } return `<polyline points="${p.join(' ')}" fill="none" stroke="${c}" stroke-width="6" stroke-linejoin="round"/>`; };

/* ---------- 1: itme, çekme, etki-tepki ---------- */
const T1={pp:[1,1,'+q','+q'],nn:[-1,-1,'−q','−q'],pn:[1,-1,'+q','−q'],big:[1,3,'+q','+3q']};
const sim1=simCases({cases:[['pp','➕➕ İki (+) yük'],['nn','➖➖ İki (−) yük'],['pn','➕➖ Zıt yükler'],['big','➕ +q ile +3q']], sp:.025, title:'Kuvvet paneli',
 draw:st=>{ const D=T1[st.c||'pp'], t=st.c?st.t:0, f=cl(t,0,.7), rep=D[0]*D[1]>0, L=70*f, ra=26, rb=st.c==='big'?36:26, xa=130, xb=270;
  let s=`<rect width="400" height="300" fill="#f8fafc"/>`+ball(xa,150,ra,D[0],D[2])+ball(xb,150,rb,D[1],D[3]);
  if(f>0){ if(rep) s+=arrow(xa-ra,150,xa-ra-L,150,GRN,6)+arrow(xb+rb,150,xb+rb+L,150,GRN,6);
   else s+=arrow(xa+ra,150,xa+ra+L*.5,150,GRN,6)+arrow(xb-rb,150,xb-rb-L*.5,150,GRN,6); }
  if(f>.6){ const fa=rep?xa-ra-L/2:xa+ra+L/4, fb=rep?xb+rb+L/2:xb-rb-L/4; s+=lbl(fa,126,'F',GRN,20)+lbl(fb,126,'F',GRN,20); s+=lbl(200,240,rep?'İTME':'ÇEKME',rep?ORG:BLU,24); }
  if(!st.c) s+=lbl(200,240,'Bir düğmeye basın.','#64748b',16);
  return s; },
 panel:st=>{ if(!st.c) return [['Bir düğmeye basın.','#f6c453']]; const D=T1[st.c], d=st.t>=.7, rep=D[0]*D[1]>0;
  const r=[[`Yükler: ${D[2]} ve ${D[3]}`]]; if(!d) return [...r,['…']];
  return [...r,[rep?'Aynı cins → İTER':'Zıt cins → ÇEKER',rep?'#fdba74':'#93c5fd'],['İki kürede kuvvet EŞİT (F = F)','#86efac'],['Kuvvetler zıt yönlü (etki-tepki)','#f6c453'],...(st.c==='big'?[['Yük farklı olsa da kuvvet eşit!','#fca5a5']]:[])]; }});

/* ---------- 2: kuvvet ve yük miktarı ---------- */
const sim2=simSlider({lbl:'Sağdaki kürenin yükü', min:1, max:4, unit:'q', fmt:v=>'+'+v, title:'Ölçüm paneli', note:'Uzaklık sabit. Değerler temsilîdir.',
 draw:st=>{ const v=st.v, rb=20+4*v, L=20*v, xa=150, xb=250;
  let s=`<rect width="400" height="300" fill="#f8fafc"/>`+ball(xa,150,22,1,'+q')+ball(xb,150,rb,1,'+'+v+'q');
  s+=arrow(xa-22,150,xa-22-L,150,GRN,6)+arrow(xb+rb,150,xb+rb+L,150,GRN,6)+lbl(xa-22-L/2,128,v+'F',GRN,18)+lbl(xb+rb+L/2,128,v+'F',GRN,18);
  s+=`<line x1="${xa}" y1="230" x2="${xb}" y2="230" stroke="#64748b" stroke-width="2"/>`+lbl(200,252,'d (sabit)','#64748b',15);
  return s; },
 panel:st=>{ const v=st.v; return [[`q₁ = +q · q₂ = +${v}q`],[`q₁·q₂ = ${v}q²`],[`Kuvvet: ${v}F`,'#86efac'],['İki kürede de kuvvet eşit.','#f6c453'],['İki yük de 2 katına çıksaydı: 2·2 = 4 kat','#93c5fd']]; },
 meas:{cols:['q₂ (q)','Kuvvet (F)'], xmax:4, ymax:4, y:v=>v, done:'Yük 2 katına çıkınca kuvvet de 2 katına çıkar: F, yüklerin çarpımıyla doğru orantılıdır (F = k·q₁·q₂/d²).'}});

/* ---------- 3: kuvvet ve uzaklık ---------- */
const F3=v=>Math.round(160/(v*v))/10;
const sim3=simSlider({lbl:'Uzaklık', min:1, max:4, unit:'d', fmt:v=>v, title:'Ölçüm paneli', note:'Değerler temsilîdir.',
 draw:st=>{ const v=st.v, F=F3(v), L=Math.max(6,F*4), xa=100, xb=100+70*v;
  let s=`<rect width="400" height="300" fill="#f8fafc"/>`+ball(xa,150,22,1,'+q')+ball(xb,150,22,1,'+q');
  s+=arrow(xa-22,150,xa-22-L,150,GRN,6)+arrow(xb+22,150,Math.min(396,xb+22+L),150,GRN,6);
  s+=`<line x1="${xa}" y1="215" x2="${xb}" y2="215" stroke="#64748b" stroke-width="2"/><line x1="${xa}" y1="205" x2="${xa}" y2="225" stroke="#64748b" stroke-width="2"/><line x1="${xb}" y1="205" x2="${xb}" y2="225" stroke="#64748b" stroke-width="2"/>`+lbl((xa+xb)/2,245,(v>1?v:'')+'d','#64748b',18);
  s+=lbl(200,60,'F = '+fx(F).replace(/[,.]0$/,'')+' N',GRN,24);
  return s; },
 panel:st=>{ const v=st.v, F=F3(v); return [[`Uzaklık: ${v>1?v:''}d`],[`Kuvvet: ${fx(F).replace(/[,.]0$/,'')} N`,'#86efac'],['d → 2d: 16 → 4 (4’te 1’i)','#f6c453'],['d → 3d: 16 → 1,8 (9’da 1’i)','#f6c453']]; },
 meas:{cols:['Uzaklık (d)','Kuvvet (N)'], xmax:4, ymax:16, y:v=>F3(v), done:'Uzaklık 2 katına çıkınca kuvvet 4’te 1’ine iner: F, uzaklığın karesiyle ters orantılıdır (F ∝ 1/d²).'}});

/* ---------- 4: ortadaki yüke net kuvvet ---------- */
const T4={a:{K:[80,1,'+q'],M:[320,1,'+q'],L:200,fk:1,fm:-1,net:0,dk:'d',dm:'d'},
 b:{K:[80,1,'+q'],M:[320,-1,'−q'],L:200,fk:1,fm:1,net:2,dk:'d',dm:'d'},
 c:{K:[50,4,'+4q'],M:[350,1,'+q'],L:250,fk:1,fm:-1,net:0,dk:'2d',dm:'d'}};
const sim4=simCases({cases:[['a','➕ ➕ ➕ Eşit uzaklık'],['b','➕ ➕ ➖ Sağda (−) yük'],['c','➕4q · ➕ · ➕ Farklı uzaklık']], sp:.02, title:'Net kuvvet paneli',
 draw:st=>{ const D=T4[st.c||'a'], t=st.c?st.t:0, f=cl(t,0,.6), g=cl(t,.6,1), L=60*f;
  let s=`<rect width="400" height="300" fill="#f8fafc"/><line x1="10" y1="150" x2="390" y2="150" stroke="#cbd5e1" stroke-width="2"/>`;
  s+=ball(D.K[0],150,D.K[1]>1?28:20,D.K[1],D.K[2])+ball(D.M[0],150,20,D.M[1],D.M[2])+ball(D.L,150,18,1,'+q');
  s+=lbl(D.K[0],195,'K','#14213d',16)+lbl(D.L,195,'L','#14213d',16)+lbl(D.M[0],195,'M','#14213d',16);
  s+=lbl((D.K[0]+D.L)/2,222,D.dk,'#64748b',16)+lbl((D.M[0]+D.L)/2,222,D.dm,'#64748b',16);
  if(f>0){ s+=arrow(D.L,92,D.L+D.fk*L,92,ORG,5)+lbl(D.L+D.fk*L/2,80,'K’nin',ORG,13); s+=arrow(D.L,114,D.L+D.fm*L,114,'#7c3aed',5)+lbl(D.L+D.fm*L/2,132,'M’nin','#7c3aed',13); }
  if(g>0) s+=D.net?arrow(D.L,262,D.L+D.net*60*g,262,GRN,7)+lbl(D.L+60,290,'Net = 2F',GRN,18):lbl(D.L,272,'Net = 0',GRN,20);
  if(!st.c) s+=lbl(200,272,'Bir düğmeye basın.','#64748b',16);
  return s; },
 panel:st=>{ if(!st.c) return [['L yüküne iki kuvvet etki eder.','#f6c453'],['Bir düğmeye basın.']]; const D=T4[st.c], d=st.t>=1;
  const M={a:[['K, L’yi sağa iter: F','#fdba74'],['M, L’yi sola iter: F','#c4b5fd'],['Zıt yönlü, eşit → Net = 0','#86efac']],
   b:[['K, L’yi sağa iter: F','#fdba74'],['M, L’yi sağa çeker: F','#c4b5fd'],['Aynı yönlü → Net = 2F','#86efac']],
   c:[['K: 4 kat yük, 2 kat uzak → 4/2² = F','#fdba74'],['M: F (sola)','#c4b5fd'],['Büyük ama uzak yük dengeledi: Net = 0','#86efac']]};
  return d?M[st.c]:[['Kuvvetler bulunuyor…']]; }});

/* ---------- 5: elektrik alanı ve yönü ---------- */
const radial=(cx,cy,out,r1=34,r2=120,n=8)=>Array.from({length:n},(_,i)=>{ const a=i*2*Math.PI/n, c=Math.cos(a), s=Math.sin(a);
  return out?arrow(cx+c*r1,cy+s*r1,cx+c*r2,cy+s*r2,'#f59e0b',3):arrow(cx+c*r2,cy+s*r2,cx+c*r1,cy+s*r1,'#f59e0b',3); }).join('');
const dipole=()=>{ let s=''; [-110,-60,0,60,110].forEach(o=>{ s+=`<path d="M 134 150 Q 200 ${150+o*1.4} 266 150" fill="none" stroke="#f59e0b" stroke-width="3"/>`+AH(200,150+o*.7,0,'#f59e0b',9); }); return s; };
const T5={p:{src:1,x0:250,x1:350,tq:1},n:{src:-1,x0:350,x1:250,tq:1},pt:{src:1,x0:350,x1:250,tq:-1},pn:{x0:150,x1:240,tq:1}};
const sim5=simCases({cases:[['p','➕ (+) yükün alanı'],['n','➖ (−) yükün alanı'],['pt','➖ (−) deneme yükü'],['pn','➕➖ İki zıt yük']], sp:.018, title:'Alan paneli',
 draw:st=>{ const c=st.c||'p', D=T5[c], t=st.c?st.t:0, f=cl(t,.2,1);
  let s=`<rect width="400" height="300" fill="#f8fafc"/>`;
  if(c==='pn'){ s+=dipole()+ball(110,150,24,1,'+')+ball(290,150,24,-1,'−'); }
  else s+=radial(200,150,D.src>0)+ball(200,150,26,D.src,D.src>0?'+':'−');
  if(st.c){ const x=D.x0+(D.x1-D.x0)*f, y=c==='pn'?150:150; s+=ball(x,c==='pn'?150:150,11,D.tq,D.tq>0?'+':'−'); if(c!=='pn') s+=`<line x1="${x}" y1="140" x2="${x}" y2="140"/>`; }
  s+=lbl(200,286,st.c?(c==='pn'?'Çizgiler (+)’dan (−)’ye gider':c==='n'?'Çizgiler (−) yüke GİRER':'Çizgiler (+) yükten ÇIKAR'):'Bir düğmeye basın.',st.c?'#b45309':'#64748b',16);
  return s; },
 panel:st=>{ if(!st.c) return [['Sarı oklar: alan çizgileri','#f6c453'],['Küçük küre: deneme yükü']]; const d=st.t>=1;
  const M={p:[['(+) yükün alanı dışarı doğru','#fcd34d'],['(+) deneme yükü alan yönünde: DIŞARI','#86efac']],
   n:[['(−) yükün alanı içeri doğru','#fcd34d'],['(+) deneme yükü alan yönünde: KÜREYE','#86efac']],
   pt:[['Alan dışarı doğru','#fcd34d'],['(−) deneme yükü alana ZIT: KÜREYE','#fca5a5'],['(−) yük alana zıt yönde kuvvet görür.','#f6c453']],
   pn:[['Çizgiler (+)’dan çıkıp (−)’ye girer','#fcd34d'],['(+) deneme yükü (+)’dan (−)’ye gider','#86efac']]};
  return d?M[st.c]:[['Deneme yükü hareket ediyor…']]; }});

/* ---------- 6: elektrik alan şiddeti ---------- */
const sim6=simSlider({lbl:'Deneme yükü', min:1, max:4, unit:' C', fmt:v=>v, title:'Alan paneli', note:'Değerler temsilîdir.',
 draw:st=>{ const v=st.v; let s=`<rect width="400" height="300" fill="#f8fafc"/>`+radial(80,150,true,32,330,14)+ball(80,150,28,1,'+Q');
  s+=ball(250,150,10+3*v,1,'+'+v)+arrow(250+10+3*v,150,250+10+3*v+18*v,150,GRN,6)+lbl(250+10+3*v+9*v,128,3*v+' N',GRN,17);
  s+=lbl(110,60,'yakın: çizgiler sık','#b45309',14,'start')+lbl(300,282,'uzak: çizgiler seyrek','#b45309',14);
  return s; },
 panel:st=>{ const v=st.v; return [[`Deneme yükü: ${v} C`],[`Kuvvet: ${3*v} N`],[`E = F/q = ${3*v}/${v} = 3 N/C`,'#86efac'],['E değişmedi!','#f6c453'],['Uzaklık 2 katına çıksaydı E 4’te 1’ine inerdi (E = k·Q/d²).','#93c5fd']]; },
 meas:{cols:['Deneme yükü (C)','Kuvvet (N)'], xmax:4, ymax:12, y:v=>3*v, done:'Deneme yükü 2 katına çıkınca kuvvet de 2 katına çıkar; E = F/q = 3 N/C değişmez. Alan, kaynak yüke ve uzaklığa bağlıdır.'}});

/* ---------- 7: yıldırım ve paratoner ---------- */
const house=(x,y)=>`<rect x="${x-50}" y="${y}" width="100" height="70" fill="#fde68a" stroke="#92400e" stroke-width="2"/><polygon points="${x-60},${y} ${x},${y-40} ${x+60},${y}" fill="#b45309"/><rect x="${x-12}" y="${y+35}" width="24" height="35" fill="#92400e"/>`;
const sim7=simButtons({btns:[{t:'☁️ Bulut yüklensin',k:'a',sp:.03},{t:'⚡ Paratonersiz bina',k:'b',sp:.02},{t:'🏠 Paratonerli bina',k:'c',sp:.015}], title:'Yıldırım paneli',
 draw:st=>{ let s=`<rect width="400" height="300" fill="#e0f2fe"/><rect y="270" width="400" height="30" fill="#a3a3a3"/>`;
  s+=`<ellipse cx="200" cy="50" rx="150" ry="38" fill="#64748b"/>`;
  const n=Math.round(7*st.a); for(let i=0;i<n;i++) s+=lbl(90+i*36,82,'−',BLU,22)+lbl(70+i*42,290,'+',RED,18);
  const rod=st.c>0, hx=200; s+=house(hx,200);
  if(rod) s+=`<line x1="${hx}" y1="160" x2="${hx}" y2="118" stroke="#334155" stroke-width="4"/><polygon points="${hx-4},120 ${hx},104 ${hx+4},120" fill="#334155"/><polyline points="${hx},160 ${hx+70},160 ${hx+70},270" fill="none" stroke="#334155" stroke-width="3"/>`+ground(hx+70,272);
  if(!rod&&st.b>.3&&st.b<.7) s+=bolt(200,88,200,162);
  if(!rod&&st.b>=.7) s+=emo(200,190,'💥',44)+lbl(110,122,'Bina zarar gördü!',RED,17);
  if(rod){ if(st.c>.15&&st.c<.45) s+=bolt(200,88,200,106); if(st.c>=.4){ const p=cl(st.c,.4,1); for(let i=0;i<4;i++){ const q=(p*3+i*.25)%1, L=70+110, d=q*L, x=d<70?hx+d:hx+70, y=d<70?160:160+(d-70); s+=lbl(x,y+6,'−',BLU,18); } }
   if(st.c>=1) s+=lbl(110,122,'✅ Yük toprağa gitti',GRN,17); }
  return s; },
 panel:st=>{ const r=[]; if(!st.a) return [['Bulut sürtünmeyle yüklenir.','#f6c453']];
  r.push(['Bulutun altı (−), yer (+) yüklendi.','#93c5fd']);
  if(st.b>=.7&&!st.c) r.push(['Büyük yük boşalması: YILDIRIM','#fde047'],['Paratonersiz bina zarar gördü.','#fca5a5']);
  if(st.c>0) r.push(['Sivri uçlu metal paratoner','#e2e8f0']);
  if(st.c>=1) r.push(['Elektronlar kablodan TOPRAĞA gitti.','#86efac'],['Bina korundu.','#86efac']);
  return r; }});

/* ---------- 8: Faraday kafesi ve kullanım alanları ---------- */
const S8={k:'k',c:'c',f:'f',b:'b',x:'x'};
const sim8=simToggles({groups:[{t:'1) Faraday kafesi:',items:[['k','🧪 Kafese yük verin'],['c','🚗 Arabaya yıldırım']]},{t:'2) Kullanım alanları:',items:[['f','🏭 Baca filtresi'],['b','🎨 Elektrostatik boyama'],['x','🖨️ Fotokopi']]}],
 setup:st=>{ st.seq=[]; }, title:'Bilgi paneli',
 draw:st=>{ Object.keys(S8).forEach(k=>{ if(st.on[k]&&!st.seq.includes(k)) st.seq.push(k); }); const k=st.seq[st.seq.length-1];
  let s=`<rect width="400" height="300" fill="#f8fafc"/>`;
  if(!k) return s+lbl(200,150,'Bir düğmeye basın.','#64748b',18);
  if(k==='k'){ s+=`<rect x="100" y="60" width="200" height="170" fill="none" stroke="#64748b" stroke-width="4" stroke-dasharray="10 6"/>`;
   for(let i=0;i<6;i++) s+=lbl(110+i*36,52,'+',RED,20)+lbl(110+i*36,252,'+',RED,20); for(let i=0;i<4;i++) s+=lbl(86,85+i*42,'+',RED,20)+lbl(314,85+i*42,'+',RED,20);
   s+=emo(200,160,'🐦',52)+lbl(200,200,'İçeride E = 0',GRN,20)+lbl(200,286,'Yük yalnızca DIŞ yüzeyde',ORG,16); }
  if(k==='c'){ s+=bolt(230,0,215,105)+emo(200,190,'🚗',120)+lbl(200,232,'🙂 içeridekiler güvende',GRN,17)+lbl(200,286,'Yük dış gövdeden toprağa geçer',ORG,15); }
  if(k==='f'){ s+=`<rect x="160" y="110" width="80" height="170" fill="#cbd5e1" stroke="#475569" stroke-width="2"/><rect x="168" y="120" width="10" height="150" fill="#fecaca"/><rect x="222" y="120" width="10" height="150" fill="#fecaca"/>`;
   for(let i=0;i<5;i++) s+=lbl(173,140+i*28,'+',RED,14)+lbl(227,140+i*28,'+',RED,14)+lbl(i%2?186:214,140+i*28,'−',BLU,16);
   s+=emo(200,90,'💨',40)+lbl(200,40,'Temiz hava çıkar',GRN,17)+lbl(300,200,'(−) tozlar',BLU,15)+lbl(300,222,'(+) levhalara',RED,15)+lbl(300,244,'yapışır',BLU,15); }
  if(k==='b'){ s+=emo(60,160,'🎨',50); for(let i=0;i<7;i++){ const x=100+i*30; s+=lbl(x,150+Math.sin(i)*20,'−',BLU,18); }
   s+=`<rect x="320" y="80" width="40" height="150" rx="8" fill="#fecaca" stroke="#334155" stroke-width="2"/>`; for(let i=0;i<5;i++) s+=lbl(340,105+i*28,'+',RED,18);
   s+=lbl(200,250,'(−) boya damlaları (+) cisme çekilir',ORG,15)+lbl(200,276,'Boya az harcanır',GRN,16); }
  if(k==='x'){ s+=`<circle cx="200" cy="120" r="70" fill="#e2e8f0" stroke="#475569" stroke-width="3"/>`; for(let i=0;i<6;i++){ const a=(-150+i*24)*Math.PI/180; s+=lbl(200+Math.cos(a)*56,126+Math.sin(a)*56,'+',RED,16)+`<circle cx="${(200+Math.cos(a)*76).toFixed(1)}" cy="${(120+Math.sin(a)*76).toFixed(1)}" r="5" fill="#111827"/>`; }
   s+=`<rect x="110" y="215" width="180" height="40" fill="#fff" stroke="#475569" stroke-width="2"/>`+lbl(200,241,'kâğıda yazı','#111827',15)+lbl(200,286,'Toner tozu yüklü bölgelere tutunur',ORG,15); }
  return s; },
 panel:st=>{ const k=st.seq[st.seq.length-1]; const M={k:[['Metal kafes: Faraday kafesi'],['Yük dış yüzeyde','#fca5a5'],['İçeride elektrik alanı SIFIR','#86efac']],
   c:[['Araba metal bir kafes gibidir.'],['Yıldırımın yükü dış gövdeden geçer.','#fde047'],['İçerisi korunur.','#86efac']],
   f:[['Baca filtresi'],['Toz tanecikleri yüklenir.','#93c5fd'],['ZIT yüklü levhalara çekilir.','#86efac']],
   b:[['Elektrostatik boyama'],['Boya ve cisim ZIT yüklenir.','#93c5fd'],['Boya cisme çekilir, az harcanır.','#86efac']],
   x:[['Fotokopi / yazıcı'],['Toner tozu yüklü bölgeye tutunur.','#93c5fd'],['Kâğıda yazı olarak geçer.','#86efac']]};
  return k?M[k]:[['Önce Faraday kafesi düğmelerine basın.','#f6c453']]; }});

const SIM=[sim1,sim2,sim3,sim4,sim5,sim6,sim7,sim8];
