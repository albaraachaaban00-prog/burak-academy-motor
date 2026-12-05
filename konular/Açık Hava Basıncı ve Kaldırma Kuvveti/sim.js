/* Açık Hava Basıncı ve Kaldırma Kuvveti · 9 deney (şablonlarla) */
const RED='#e5484d', BLU='#2b8fd6', GRN='#16a34a', ORG='#e8590c', PUR='#7c3aed', HG='#94a3b8', WAT='#bae6fd';
const bg=(c='#f8fafc')=>`<rect width="400" height="300" fill="${c}"/>`;
const dash=(x1,x2,y,c=ORG)=>`<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${c}" stroke-width="2.5" stroke-dasharray="8 5"/>`;
/* barometre: kap + boru; x = boru ortası, base = borunun alt ucu, len = boru boyu, hpx = cıvanın dikey yüksekliği (kap seviyesinden), ang = eğim (derece) */
const LVL=250;
function baro(x,len,hpx,{w=18,ang=0,fill=HG,gas=0,dish=true,top=''}={}){ const base=262, c=Math.cos(ang*Math.PI/180), L=Math.min(len,(hpx+(base-LVL))/c), gL=gas?Math.min(len,L+gas/c):L;
  let s=dish?`<rect x="${x-80}" y="${LVL}" width="160" height="34" fill="${fill}" stroke="#475569" stroke-width="2"/>`:'';
  s+=`<g transform="rotate(${ang} ${x} ${base})"><rect x="${x-w/2}" y="${base-len}" width="${w}" height="${len}" fill="#fff" stroke="#334155" stroke-width="2.5"/>`;
  if(gas) s+=`<rect x="${x-w/2+2}" y="${base-gL}" width="${w-4}" height="${Math.max(0,gL-L).toFixed(1)}" fill="#fecdd3"/>`;
  s+=`<rect x="${x-w/2+2}" y="${(base-L).toFixed(1)}" width="${w-4}" height="${L.toFixed(1)}" fill="${fill}"/>${top}</g>`;
  return s; }

/* ---------- 1: havanın ağırlığı ve yükseklik ---------- */
const P1=v=>76-v/105;
const sim1=simSlider({lbl:'Yükseklik', min:0, max:3150, step:1050, unit:' m', title:'Ölçüm paneli', note:'Değerler temsilîdir (çok yükseklerde azalma yavaşlar).',
 draw:st=>{ const f=st.v/3150, x=30+190*f, y=270-210*f, P=P1(st.v);
  let s=bg('#e0f2fe')+`<polygon points="10,290 220,50 330,290" fill="#a3a3a3"/><polygon points="190,84 220,50 250,84" fill="#fff"/>`;
  for(let r=0;r<6;r++){ const yy=272-r*44, n=Math.max(2,14-r*2.4|0); for(let i=0;i<n;i++) s+=`<circle cx="${(10+(i+.5)*(330/n)).toFixed(1)}" cy="${yy}" r="3" fill="#2b8fd6" opacity=".55"/>`; }
  s+=emo(x,y,'🧗',34)+`<rect x="352" y="${(270-P*2.4).toFixed(1)}" width="16" height="${(P*2.4).toFixed(1)}" fill="${HG}"/><rect x="350" y="70" width="20" height="200" fill="none" stroke="#334155" stroke-width="2"/>`+lbl(360,62,P+' cmHg',ORG,15);
  return s; },
 panel:st=>{ const P=P1(st.v); return [[`Yükseklik: ${st.v} m`],[`Açık hava basıncı: ${P} cmHg`,'#86efac'],[st.v?'Üstte kalan hava azaldı → basınç azaldı':'Deniz seviyesi: 76 cmHg',st.v?'#f6c453':'#93c5fd'],['Mavi noktalar: hava (aşağıda daha çok)','#93c5fd'],['Her 10,5 m → 1 mmHg azalır','#fdba74']]; },
 meas:{cols:['Yükseklik (m)','Basınç (cmHg)'], xmax:3150, ymax:80, y:v=>P1(v), done:'Yükseldikçe üstteki hava azalır: açık hava basıncı azalır. Deniz seviyesinde 76 cmHg (1 atm).'}});

/* ---------- 2: Torricelli deneyi ---------- */
const T2={n:{w:18,ang:0,t:'Normal boru'},w:{w:44,ang:0,t:'Geniş boru'},t:{w:18,ang:35,t:'Eğik boru'}};
const sim2=simCases({cases:[['n','📏 Normal boru'],['w','⬛ Geniş boru'],['t','↗️ Eğik boru']], sp:.02, title:'Torricelli paneli',
 draw:st=>{ const D=T2[st.c||'n'], f=st.c?cl(st.t,.15,1):0, hF=152, len=232, hNow=len-12-(len-12-hF)*f;
  let s=bg()+dash(20,380,LVL-hF)+lbl(40,LVL-hF-8,'76 cm',ORG,16,'start');
  s+=baro(200,len,Math.min(hNow,len-12),{w:D.w,ang:D.ang});
  s+=`<line x1="360" y1="${LVL}" x2="360" y2="${LVL-hF}" stroke="${ORG}" stroke-width="3"/>`+lbl(370,LVL-70,'h',ORG,18,'start');
  if(f>=1) s+=D.ang?lbl(318,96,'Boşluk',PUR,15,'end'):lbl(200+D.w/2+8,66,'Boşluk',PUR,15,'start');
  s+=lbl(200,296,st.c?D.t:'Bir düğmeye basın.','#14213d',15);
  return s; },
 panel:st=>{ if(!st.c) return [['Boru cıva doluydu, kaba ters çevrildi.','#f6c453'],['Bir düğmeye basın.']]; const d=st.t>=1;
  return d?[['Cıva 76 cm’de durdu.','#86efac'],['Üstte boşluk kaldı.','#c4b5fd'],['P₀ = 76 cmHg = 1 atm','#fdba74'],[st.c==='w'?'Geniş boru: yükseklik aynı!':st.c==='t'?'Eğik boru: borudaki boy uzadı, DİKEY yükseklik aynı!':'Hava, kaptaki cıvaya bastırır.','#f6c453']]:[['Cıva iniyor…']]; }});

/* ---------- 3: barometrede sıvı yüksekliği ---------- */
const T3={su:{h:0,t:'Su: ≈ 10,3 m!',c:'#7dd3fc'},dag:{h:66,t:'Dağın tepesi: 66 cm',c:HG},sic:{h:73,t:'Sıcak hava: 73 cm',c:HG},gaz:{h:60,t:'Boruda hava: 60 cm',c:HG}};
const sim3=simCases({cases:[['su','💧 Cıva yerine su'],['dag','⛰️ Dağın tepesi'],['sic','🔥 Sıcak hava'],['gaz','🫧 Boruya hava kaçtı']], sp:.025, title:'Karşılaştırma paneli',
 draw:st=>{ const c=st.c, D=c?T3[c]:null, f=c?st.t:0, k=1.5;
  let s=bg()+`<g transform="translate(-60,0)">${baro(160,200,76*k,{w:16})}</g>`;
  s+=lbl(100,296,'Cıva · 76 cm','#14213d',14);
  if(!c){ s+=baro(300,200,76*k,{w:16})+lbl(300,296,'Bir düğmeye basın.','#64748b',14); return s; }
  if(c==='su'){ const hh=76*k+(230-76*k)*f; s+=baro(300,245,hh,{w:16,fill:D.c}); if(f>.9) s+=`<polyline points="284,40 316,30 284,20 316,10" fill="none" stroke="#14213d" stroke-width="3"/>`+lbl(345,60,'↑ 10,3 m',BLU,16); }
  else { const hh=(76+(D.h-76)*f)*k; s+=baro(300,200,hh,{w:16,gas:c==='gaz'?(200-12-hh):0}); if(c==='gaz'&&f>.5) s+=lbl(345,80,'hava',RED,14); }
  s+=dash(150,390,LVL-76*k)+lbl(390,LVL-76*k-6,'76',ORG,13,'end');
  if(c==='dag') s+=emo(370,140,'⛰️',34); if(c==='sic') s+=emo(370,140,'🔥',34);
  s+=lbl(300,296,f>=1?D.t:'…',c==='su'?BLU:'#14213d',14);
  return s; },
 panel:st=>{ if(!st.c) return [['Sol: deniz seviyesi, cıva (76 cm)','#93c5fd'],['Sağdaki boruyu değiştirin.']]; const d=st.t>=1;
  const M={su:[['Su, cıvadan 13,6 kat hafif.','#93c5fd'],['Özkütle küçük → yükseklik BÜYÜK','#86efac'],['Su ≈ 10,3 m yükselir.','#f6c453']],
   dag:[['Yükseklerde P₀ azalır.','#93c5fd'],['P₀ azalınca h AZALIR','#86efac']],
   sic:[['Sıcaklık artınca P₀ azalır.','#93c5fd'],['h AZALIR','#86efac']],
   gaz:[['Üstteki hava da cıvaya bastırır.','#fca5a5'],['P₀ = P(gaz) + h → 76 = 16 + 60','#86efac'],['h, 76 cm’den küçük olur.','#f6c453']]};
  return d?M[st.c]:[['Yükseklik değişiyor…']]; }});

/* ---------- 4: açık hava basıncının etkileri ---------- */
const P0a=(x1,y1,x2,y2)=>arrow(x1,y1,x2,y2,ORG,4);
const sim4=simCases({cases:[['pip','🥤 Pipet'],['van','🪝 Vantuz'],['kag','🥛 Bardak ve kâğıt'],['mag','⚪ Magdeburg küreleri']], sp:.02, title:'Açıklama paneli',
 draw:st=>{ const c=st.c, f=c?st.t:0; let s=bg();
  if(!c) return s+lbl(200,150,'Bir düğmeye basın.','#64748b',18);
  if(c==='pip'){ s+=`<path d="M130 120 L150 280 L250 280 L270 120 Z" fill="#fff" stroke="#334155" stroke-width="3"/><path d="M134 150 L150 278 L250 278 L266 150 Z" fill="#fdba74"/>`;
   s+=`<rect x="205" y="30" width="16" height="240" fill="#fff" stroke="#334155" stroke-width="2"/><rect x="207" y="${(150-120*f).toFixed(1)}" width="12" height="${(118+120*f).toFixed(1)}" fill="#fdba74"/>`;
   [150,175,245].forEach(x=>s+=P0a(x,95,x,140)); s+=lbl(110,90,'P₀',ORG,20)+emo(213,22,'😮',30)+lbl(300,60,'Pipetteki hava çekildi',RED,14,'start'); }
  if(c==='van'){ s+=`<rect x="60" y="20" width="30" height="260" fill="#cbd5e1"/><path d="M90 110 Q150 150 90 190 Z" fill="#f472b6" stroke="#334155" stroke-width="2"/><rect x="120" y="140" width="70" height="20" rx="8" fill="#f472b6"/>`;
   [115,185].forEach(y=>s+=P0a(260,y,140,y));
   s+=lbl(270,100,'P₀',ORG,20)+lbl(200,250,'İçerideki hava dışarı itildi',RED,15)+lbl(200,274,'P₀ vantuzu duvara bastırır',ORG,15); }
  if(c==='kag'){ const y0=40+40*(1-f); s+=`<path d="M140 ${y0} L160 ${y0+170} L240 ${y0+170} L260 ${y0} Z" fill="${WAT}" stroke="#334155" stroke-width="3" transform="rotate(180 200 ${y0+85})"/><rect x="132" y="${y0+170}" width="136" height="6" fill="#fff" stroke="#334155" stroke-width="1.5"/>`;
   if(f>=1) [160,200,240].forEach(x=>s+=P0a(x,280,x,218)); s+=lbl(300,270,'P₀',ORG,20)+lbl(200,26,f>=1?'Kâğıt düşmedi!':'…',GRN,16); }
  if(c==='mag'){ const g=f*30; s+=`<path d="M200 100 A50 50 0 0 0 200 200 Z" fill="#16a34a" stroke="#334155" stroke-width="2"/><path d="M200 100 A50 50 0 0 1 200 200 Z" fill="#15803d" stroke="#334155" stroke-width="2"/>`;
   s+=emo(70-g,170,'🐎',50)+emo(330+g,170,'🐎',50)+`<line x1="95" y1="150" x2="150" y2="150" stroke="#78350f" stroke-width="3"/><line x1="250" y1="150" x2="305" y2="150" stroke="#78350f" stroke-width="3"/>`;
   [[200,50,200,96],[200,250,200,204],[120,110,160,125],[280,110,240,125]].forEach(a=>s+=P0a(...a)); s+=lbl(200,286,f>=1?'Atlar küreleri ayıramadı!':'Atlar çekiyor…',GRN,16)+lbl(200,155,'boş',  '#fff',14); }
  return s; },
 panel:st=>{ if(!st.c) return [['Turuncu oklar: açık hava basıncı (P₀)','#fdba74'],['Bir düğmeye basın.']]; const d=st.t>=1;
  const M={pip:[['Pipetteki hava azaldı.','#93c5fd'],['P₀ bardaktaki sıvıyı iter.','#fdba74'],['Sıvı pipette yükselir.','#86efac']],
   van:[['Vantuzun içinde hava az.','#93c5fd'],['Dışarıdaki P₀ büyük.','#fdba74'],['Vantuz yüzeye yapışır.','#86efac'],['Vakum poşet ve yamulan kutu da böyle.','#f6c453']],
   kag:[['P₀ kâğıdı aşağıdan iter.','#fdba74'],['Suyun ağırlığı, P₀’ın yanında küçük.','#93c5fd'],['Kâğıt düşmez.','#86efac']],
   mag:[['Kürelerin içindeki hava boşaltıldı.','#93c5fd'],['P₀ küreleri dışarıdan sıkıştırır.','#fdba74'],['Atlarla bile ayrılamadı (Magdeburg).','#86efac']]};
  return d?M[st.c]:[['…']]; }});

/* ---------- 5: kaldırma kuvveti (dinamometre) ---------- */
const sim5=simSlider({lbl:'Batan kısım', min:0, max:4, fmt:v=>['0','1/4','2/4','3/4','tamamı'][v], title:'Dinamometre paneli', note:'Cismin ağırlığı 8 N. Değerler temsilîdir.',
 draw:st=>{ const v=st.v, bot=190+22*v, top=bot-88, R=8-v;
  let s=bg()+`<rect x="110" y="170" width="180" height="125" fill="${WAT}" stroke="#334155" stroke-width="2.5"/><line x1="110" y1="190" x2="290" y2="190" stroke="${BLU}" stroke-width="2"/>`;
  s+=`<rect x="180" y="8" width="40" height="56" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="2"/>`+lbl(200,42,R+' N',RED,17);
  s+=`<polyline points="200,64 ${Array.from({length:8},(_,i)=>`${i%2?190:210},${(64+(top-64)*(i+1)/9).toFixed(1)}`).join(' ')} 200,${top}" fill="none" stroke="#475569" stroke-width="2.5"/>`;
  s+=`<rect x="170" y="${top}" width="60" height="88" fill="#a16207" stroke="#334155" stroke-width="2"/>`;
  for(let i=1;i<4;i++) s+=`<line x1="170" y1="${top+22*i}" x2="230" y2="${top+22*i}" stroke="#fde68a" stroke-width="1" stroke-dasharray="3 3"/>`;
  if(v) s+=arrow(250,bot,250,bot-18*v-10,GRN,6)+lbl(262,bot-10,'F = '+v+' N',GRN,16,'start');
  return s; },
 panel:st=>{ const v=st.v; return [['Havada: 8 N'],[`Dinamometre: ${8-v} N`,'#fca5a5'],[`Kaldırma kuvveti: 8 − ${8-v} = ${v} N`,'#86efac'],['Yönü: YUKARI','#f6c453'],['Batan hacim arttı → kaldırma kuvveti arttı','#93c5fd']]; },
 meas:{cols:['Batan kısım (çeyrek)','Kaldırma kuvveti (N)'], xmax:4, ymax:4, y:v=>v, done:'Cisim battıkça dinamometre azalır: F(K) = G(havada) − G(sıvıda). Batan hacim arttıkça kaldırma kuvveti artar.'}});

/* ---------- 6: kaldırma kuvveti nasıl oluşur? ---------- */
const sim6=simButtons({btns:[{t:'↔️ Yan yüzler',k:'a'},{t:'⬇️ Üst yüz',k:'b'},{t:'⬆️ Alt yüz',k:'c'},{t:'🟢 Kaldırma kuvveti',k:'d'}], title:'Kuvvet paneli',
 draw:st=>{ let s=bg()+`<rect x="40" y="30" width="320" height="265" fill="${WAT}" stroke="#334155" stroke-width="2.5"/>`;
  s+=`<rect x="160" y="120" width="80" height="80" fill="#a16207" stroke="#334155" stroke-width="2"/>`;
  s+=`<line x1="60" y1="30" x2="60" y2="120" stroke="#475569" stroke-width="2"/>`+lbl(70,80,'h₁',BLU,15,'start')+`<line x1="90" y1="30" x2="90" y2="200" stroke="#475569" stroke-width="2"/>`+lbl(98,175,'h₂',BLU,15,'start');
  if(st.a) s+=seg(110,160,158,160,st.a,PUR,5)+seg(290,160,242,160,st.a,PUR,5);
  if(st.b) s+=seg(200,78,200,118,st.b,RED,5)+lbl(225,80,'F üst',RED,14,'start');
  if(st.c) s+=seg(200,280,200,202,st.c,BLU,6)+lbl(225,265,'F alt',BLU,14,'start');
  if(st.d) s+=seg(320,200,320,110,st.d,GRN,8)+lbl(320,96,'F(K)',GRN,16);
  return s; },
 panel:st=>{ const r=[['Sıvı basıncı derinlikle artar.','#93c5fd']];
  if(st.a>=1) r.push(['Yan kuvvetler eşit, zıt → dengelenir','#c4b5fd']);
  if(st.b>=1) r.push(['Üst yüz sığda (h₁): küçük kuvvet','#fca5a5']);
  if(st.c>=1) r.push(['Alt yüz derinde (h₂): BÜYÜK kuvvet','#93c5fd']);
  if(st.d>=1) r.push(['F(K) = F(alt) − F(üst)','#86efac'],['Yönü yukarı','#f6c453']);
  return r; }});

/* ---------- 7: kaldırma kuvveti ve akışkanın özkütlesi ---------- */
const T7={yag:{d:'0,8',F:4,c:'#fde68a',t:'Yağ'},su:{d:'1',F:5,c:WAT,t:'Su'},tuz:{d:'1,2',F:6,c:'#99f6e4',t:'Tuzlu su'}};
const sim7=simCases({cases:[['yag','🫒 Yağ (0,8)'],['su','💧 Su (1)'],['tuz','🧂 Tuzlu su (1,2)'],['hava','🎈 Hava (balon)']], sp:.025, title:'Hesap paneli',
 draw:st=>{ const c=st.c, f=c?st.t:0; let s=bg();
  if(c==='hava'){ s=bg('#e0f2fe')+`<rect y="270" width="400" height="30" fill="#86efac"/>`; const y=240-150*f; s+=emo(200,y,'🎈',80)+arrow(260,y-20,260,y-70,GRN,6)+lbl(275,y-45,'F(K)',GRN,16,'start')+lbl(200,290,'Gazlar da kaldırma kuvveti uygular',GRN,14); return s; }
  const D=c?T7[c]:{c:'#f1f5f9',F:0}; s+=`<rect x="80" y="70" width="240" height="225" fill="${D.c}" stroke="#334155" stroke-width="2.5"/>`;
  s+=`<rect x="170" y="150" width="60" height="60" fill="#a16207" stroke="#334155" stroke-width="2"/>`+lbl(200,186,'500 cm³','#fff',12);
  if(c) s+=seg(200,150,200,150-D.F*14,f,GRN,7)+(f>=1?lbl(245,125,'F(K) = '+D.F+' N',GRN,17,'start'):'');
  s+=lbl(200,50,c?D.t+' · d = '+D.d+' g/cm³':'Bir düğmeye basın.','#14213d',16);
  return s; },
 panel:st=>{ if(!st.c) return [['Cisim: 500 cm³, tamamen batık','#93c5fd'],['F(K) = V(batan) · d(sıvı) · g','#f6c453']];
  if(st.c==='hava') return [['Balon havayı yerinden eder.','#93c5fd'],['Hava da yukarı iter.','#86efac'],['Gazlar da kaldırma kuvveti uygular.','#f6c453']];
  const D=T7[st.c], m=500*parseFloat(D.d.replace(',','.')); return [['F(K) = V · d · g','#f6c453'],[`= 500 cm³ · ${D.d} g/cm³ = ${m} g`],[`= ${m/1000} kg · 10 N/kg = ${D.F} N`,'#86efac'],['Özkütle büyük → kuvvet büyük','#93c5fd']]; }});

/* ---------- 8: Arşimet ilkesi ---------- */
const sim8=simButtons({btns:[{t:'💧 Kabı ağzına kadar doldurun',k:'a'},{t:'🪨 Cismi bırakın',k:'b',sp:.02},{t:'⚖️ Taşan suyu tartın',k:'c'}], title:'Arşimet paneli',
 draw:st=>{ const lv=280-130*cl(st.a,0,1); let s=bg();
  s+=`<rect x="62" y="${lv.toFixed(1)}" width="136" height="${(280-lv).toFixed(1)}" fill="${WAT}"/><path d="M60 120 L60 282 L200 282 L200 150 L250 170" fill="none" stroke="#334155" stroke-width="3"/>`;
  const sy=40+178*cl(st.b,0,.6); if(st.b>0) s+=`<rect x="105" y="${sy.toFixed(1)}" width="50" height="40" rx="10" fill="#64748b" stroke="#334155" stroke-width="2"/>`;
  else s+=`<rect x="105" y="40" width="50" height="40" rx="10" fill="#64748b" stroke="#334155" stroke-width="2"/>`;
  const fl=cl(st.b,.5,1); if(fl>0&&fl<1) s+=`<path d="M250 170 Q262 190 268 ${(200+50*fl).toFixed(1)}" fill="none" stroke="${BLU}" stroke-width="5"/>`;
  s+=`<path d="M255 200 L262 270 L328 270 L335 200" fill="none" stroke="#334155" stroke-width="2.5"/><rect x="259" y="${(270-44*fl).toFixed(1)}" width="72" height="${(44*fl).toFixed(1)}" fill="${WAT}"/>`;
  s+=`<rect x="240" y="272" width="110" height="20" rx="4" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>`+(st.c?lbl(295,288,cl(st.c,0,1)>=1?'3 N':'…',RED,15):'');
  return s; },
 panel:st=>{ const r=[]; if(!st.a) return [['Taşma kabı: su ağzına kadar dolar.','#93c5fd']];
  r.push(['Kap ağzına kadar dolu.','#93c5fd']);
  if(st.b>=1) r.push(['Cisim battı, 300 cm³ su taştı.','#fdba74'],['Taşan hacim = batan hacim','#f6c453']);
  if(st.c>=1) r.push(['Taşan suyun ağırlığı: 3 N','#fca5a5'],['Kaldırma kuvveti: 3 N','#86efac'],['F(K) = G(taşan) — Arşimet','#86efac']);
  return r; }});

/* ---------- 9: yüzme, askıda kalma, batma ---------- */
const T9={yuz:{y:96,F:60,N:0,c:'#d97706',t:'YÜZME'},ask:{y:170,F:60,N:0,c:'#facc15',t:'ASKIDA KALMA'},bat:{y:246,F:34,N:26,c:'#64748b',t:'BATMA'}};
const sim9=simCases({cases:[['yuz','🪵 Hafif cisim'],['ask','🟡 Özkütlesi suya eşit'],['bat','🪨 Ağır cisim']], sp:.02, title:'Denge paneli',
 draw:st=>{ const c=st.c, D=c?T9[c]:null, f=c?cl(st.t,0,.7):0, g=c?cl(st.t,.7,1):0;
  let s=bg()+`<rect x="60" y="110" width="280" height="185" fill="${WAT}" stroke="#334155" stroke-width="2.5"/>`;
  if(!c) return s+lbl(200,60,'Bir düğmeye basın.','#64748b',18);
  const y=20+(D.y-20)*f; s+=`<rect x="175" y="${(y-24).toFixed(1)}" width="50" height="48" fill="${D.c}" stroke="#334155" stroke-width="2"/>`;
  if(g>0){ s+=seg(190,y,190,y+60,g,RED,5)+lbl(178,y+72,'G',RED,16,'end'); s+=seg(212,y,212,y-D.F,g,GRN,5)+lbl(224,y-D.F+8,'F(K)',GRN,15,'start');
   if(D.N) s+=seg(240,293,240,293-D.N,g,PUR,5)+lbl(250,276,'N',PUR,16,'start'); }
  s+=lbl(200,36,g>=1?D.t:'',ORG,20);
  return s; },
 panel:st=>{ if(!st.c) return [['Kırmızı: ağırlık (G)','#fca5a5'],['Yeşil: kaldırma kuvveti','#86efac'],['Mor: tabanın tepki kuvveti (N)','#c4b5fd']]; const d=st.t>=1;
  const M={yuz:[['Bir kısmı dışarıda.','#93c5fd'],['F(K) = G','#86efac'],['d(cisim) < d(sıvı)','#f6c453']],
   ask:[['Tamamen sıvıda, hareketsiz.','#93c5fd'],['F(K) = G','#86efac'],['d(cisim) = d(sıvı)','#f6c453']],
   bat:[['Dibe battı.','#93c5fd'],['F(K) < G','#fca5a5'],['d(cisim) > d(sıvı)','#f6c453'],['F(K) + N = G','#c4b5fd']]};
  return d?M[st.c]:[['Cisim hareket ediyor…']]; }});

const SIM=[sim1,sim2,sim3,sim4,sim5,sim6,sim7,sim8,sim9];
