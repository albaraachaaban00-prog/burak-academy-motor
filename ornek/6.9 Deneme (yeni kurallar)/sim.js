/* Her deney kendi kartında çalışır: init(root, st, done)
   root = deneyin kutusu ($('sv') yalnızca bunun içinde aranır), st = deneyin durumu, done() = deney tamam */
/* cl, seg, zz, fx artık motorda (helpers.js) */

/* ---------- 1: sera etkisi (ışığın yolu + sera gazlarını kaldır) ---------- */
const MOL=[[40,120],[90,132],[140,116],[200,130],[255,118],[310,134],[360,120],[65,140],[175,142],[290,144],[340,112],[115,146]];
const sim1={ html:()=>`<div class="lab duo"><svg ${W4} id="sv"></svg><div class="pn" id="pn"></div></div><div class="ctrl"><button class="act" id="b1">☀️ Güneş ışığını gönderin</button><button class="act" id="b2" ${btn2} disabled>🌫️ Sera gazlarını kaldırın</button><span class="val" id="vv"></span></div>`,
 init(root,st,done){ const $=id=>root.querySelector('#'+id); st.a=0; st.b=0; st.d1=0; st.d2=0;
  const draw=()=>{ const a=st.a, b=st.b, gas=1-b;
   const temp = !st.d1 ? null : 14-32*b, ice=b>.5;
   let s=`<defs><linearGradient id="sk1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1226"/><stop offset="1" stop-color="#1e3a8a"/></linearGradient></defs>
    <rect width="400" height="300" fill="url(#sk1)"/>
    <path d="M0 150 Q200 92 400 150 L400 104 Q200 46 0 104 Z" fill="#94a3b8" opacity="${(.28*gas).toFixed(2)}"/>
    ${MOL.map(([x,y],i)=>`<circle cx="${x}" cy="${y-(Math.abs(x-200)<120?14:0)}" r="7" fill="${['#64748b','#0ea5e9','#a855f7'][i%3]}" opacity="${gas.toFixed(2)}"/>`).join('')}
    ${gas>.2?`<text x="392" y="98" font-size="14" font-weight="800" text-anchor="end" fill="#cbd5e1" opacity="${gas.toFixed(2)}">sera gazları</text>`:''}
    <circle cx="44" cy="40" r="24" fill="#fbbf24"/><text x="44" y="82" font-size="14" font-weight="800" text-anchor="middle" fill="#fde68a">Güneş</text>
    <path d="M0 250 Q200 226 400 250 L400 300 L0 300 Z" fill="${ice?'#e0f2fe':'#16a34a'}"/>
    ${ice?[60,150,250,330].map(x=>`<ellipse cx="${x}" cy="262" rx="26" ry="7" fill="#fff"/>`).join(''):''}
    <text x="200" y="290" font-size="15" font-weight="800" text-anchor="middle" fill="${ice?'#1e3a8a':'#fff'}">Yeryüzü</text>`;
   /* ışık: Güneş → atmosfer (bir kısmı yansır) → yer */
   s+=seg(62,58,120,128,cl(a,0,.25),'#fbbf24',6);
   s+=seg(120,128,168,40,cl(a,.25,.4),'#fde047',3);
   s+=seg(120,128,160,240,cl(a,.25,.5),'#fbbf24',6);
   if(a>.4) s+=`<text x="176" y="52" font-size="14" font-weight="800" fill="#fde047">yansır</text>`;
   if(a>.5) s+=`<ellipse cx="165" cy="244" rx="${(26*cl(a,.5,.6)).toFixed(1)}" ry="6" fill="#fb923c" opacity=".8"/>`;
   /* kızılötesi: yer → yukarı; sera gazı varsa bir kısmı geri döner */
   if(gas>.05){ s+=zz(230,240,265,128,cl(a,.55,.75)); s+=zz(265,128,290,24,cl(a,.75,1)); s+=zz(265,128,240,236,cl(a,.75,1)*gas);
     if(a>.9) s+=`<text x="296" y="36" font-size="14" font-weight="800" fill="#fca5a5">bir kısmı kaçar</text><text x="150" y="208" font-size="14" font-weight="800" fill="#fca5a5">geri yayılır</text>`; }
   else { s+=zz(230,240,300,10,1); s+=`<text x="306" y="40" font-size="14" font-weight="800" fill="#fca5a5">hepsi kaçar</text>`; }
   if(a>.6) s+=`<text x="232" y="232" font-size="14" font-weight="800" fill="#fff">kızılötesi</text>`;
   s+=`<rect x="290" y="186" width="104" height="40" rx="12" fill="${temp===null?'#334155':temp>0?'#e8590c':'#2b8fd6'}"/><text x="342" y="212" font-size="17" font-weight="800" text-anchor="middle" fill="#fff">${temp===null?'? °C':'≈ '+Math.round(temp)+' °C'}</text>`;
   $('sv').innerHTML=s;
   const rows = !st.d1 ? (a>0?[['Işık yolda…','#fde047']]:[['Sera gazları: VAR','#86efac'],['Ortalama sıcaklık: ?']])
     : !st.d2&&b===0 ? [['Sera gazları: VAR','#86efac'],['1) Işığın bir kısmı uzaya yansıdı'],['2) Yer ısındı, kızılötesi yaydı'],['3) Sera gazları ısının bir kısmını tuttu, her yöne yaydı','#f6c453'],['Ortalama ≈ 14 °C','#fdba74']]
     : [['Sera gazları: '+(b>=1?'YOK':'azalıyor…'),'#fca5a5'],['Isının hepsi uzaya kaçtı'],['Ortalama ≈ '+Math.round(14-32*b)+' °C','#93c5fd'],...(b>=1?[['Sera etkisi olmasaydı her yer donardı.','#f6c453'],['→ Sera etkisi yaşam için gerekli!','#86efac']]:[])];
   $('pn').innerHTML=panelH('Dünya paneli',rows);
   $('vv').textContent = temp===null?'':'≈ '+Math.round(temp)+' °C'; if(st.d1&&st.d2) done(); };
  draw();
  $('b1').onclick=e=>{ e.target.disabled=true; anim(st,'a',.012,draw,()=>{ st.d1=1; ((b)=>setTimeout(()=>{ if(b) b.disabled=false; },500))($('b2')); draw(); }); };
  $('b2').onclick=e=>{ e.target.disabled=true; anim(st,'b',.02,draw,()=>{ st.d2=1; draw(); }); }; } };

/* ---------- 2: sera gazı miktarı → ortalama sıcaklık (ölçüm tablosu + grafik) ---------- */
const GASES=[['CO₂','#64748b','karbondioksit'],['H₂O','#0ea5e9','su buharı'],['CH₄','#a855f7','metan'],['N₂O','#f59e0b','azot oksit'],['O₃','#14b8a6','ozon'],['HCFC','#ec4899','hidroklorokarbonlar']];
const sim2={ html:()=>`<div class="lab"><svg ${W} id="sv"></svg></div>
  <div class="ctrl" style="gap:6px 12px">${GASES.map(([f,c,n])=>`<span style="font-size:14px;font-weight:700;color:#14213d"><span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:${c};margin-right:4px"></span>${f} ${n}</span>`).join('')}</div>
  <div class="ctrl"><label>Sera gazı miktarı</label><input type="range" id="rg" min="1" max="5" step="1" value="1"><span class="val" id="dv"></span><button class="act" id="rec" style="background:linear-gradient(135deg,#16a34a,#0891b2)">📋 Kaydet</button></div>
  <div class="meas" id="ms"></div><div class="note">Değerler temsilîdir.</div>`,
 init(root,st,done){ const $=id=>root.querySelector('#'+id); st.g=1; st.rows=[];
  const inc=g=>(g-1)*.5, NOTE=()=>st.rows.length>=3?'Sera gazı arttıkça ortalama sıcaklık artıyor. Bu artışa küresel ısınma denir.':'En az 3 ölçüm kaydedin ('+st.rows.length+'/3).';
  const draw=()=>{ const g=st.g, T=14+inc(g), n=g*6;
   let s=`<rect width="640" height="300" fill="#e0f2fe"/><path d="M0 250 Q280 232 560 250 L560 300 L0 300 Z" fill="#16a34a"/>
    <rect x="0" y="70" width="560" height="96" fill="#94a3b8" opacity="${(.08+g*.05).toFixed(2)}"/><text x="10" y="60" font-size="22" font-weight="800" fill="#334155">Atmosfer</text>
    <circle cx="520" cy="34" r="22" fill="#fbbf24"/>`;
   for(let i=0;i<n;i++){ const gs=GASES[i%6], x=24+((i*97)%520), y=82+((i*37)%74); s+=`<circle cx="${x}" cy="${y}" r="8" fill="${gs[1]}" stroke="#fff" stroke-width="1.5"/>`; }
   /* kızılötesi: yerden çıkar; geri dönen ok sayısı sera gazı miktarı kadar */
   [70,190,310,430].forEach(x=>{ s+=zz(x,244,x+16,170,1); });
   for(let i=0;i<g;i++){ const x=110+i*80; s+=zz(x+20,170,x,240,1,'#dc2626'); }
   s+=`<rect x="150" y="192" width="260" height="30" rx="15" fill="#fff" opacity=".9"/><text x="280" y="214" font-size="22" font-weight="800" text-anchor="middle" fill="#7f1d1d">geri dönen ısı: ${g} ok</text>`;
   s+=therm(600,90,Math.min(1,(T-12)/5),'#ef4444',fx(T)+' °C');
   s+=`<text x="600" y="236" font-size="18" font-weight="800" text-anchor="middle" fill="#334155">ortalama</text>`;
   $('sv').innerHTML=s; $('dv').textContent=g+' birim';
   if(st.rows.length>=3) done(); };
  const md=()=>measDraw($('ms'),st,['Sera gazı (birim)','Sıcaklık artışı (°C)'],5,2,NOTE());
  draw(); md();
  $('rg').oninput=e=>{ st.g=+e.target.value; draw(); };
  $('rec').onclick=()=>{ measAdd(st,st.g,inc(st.g)); md(); draw(); }; } };

/* ---------- 3: nedenler (5) ve tedbirler (7) ---------- */
const CAUSES=[['fab','🏭 Fabrika ve santral bacaları'],['isi','🔥 Isınma yakıtları'],['arc','🚗 Araç egzozları'],['orm','🪓 Ormanları kesin'],['hay','🐄 Endüstriyel tarım ve aşırı hayvancılık']];
const MEAS=[['enj','💡 Enerji verimliliği ve tasarruf','isi'],['gdo','♻️ Geri dönüşüm','fab'],['yen','☀️ Yenilenebilir enerji','fab'],['tar','🌾 Sürdürülebilir tarım','hay'],['koru','🌳 Ormanları ve bitki örtüsünü koruyun','orm'],['top','🚌 Toplu taşıma','arc'],['yal','🧱 Isı yalıtımı','isi']];
const sim3={ html:()=>`<div class="lab"><svg ${W} id="sv"></svg></div>
  <div class="ctrl" style="gap:8px"><label style="width:100%">1) Nedenler:</label>${CAUSES.map(([k,t])=>`<button class="act" data-c="${k}" style="font-size:14px;padding:8px 12px">${t}</button>`).join('')}</div>
  <div class="ctrl" style="gap:8px"><label style="width:100%">2) Tedbirler (nedenlerin hepsinden sonra açılır):</label>${MEAS.map(([k,t])=>`<button class="act" data-m="${k}" ${btn2} style="font-size:14px;padding:8px 12px" disabled>${t}</button>`).join('')}</div>
  <div class="ctrl"><span class="val" id="vv" style="text-align:left"></span></div>`,
 init(root,st,done){ const $=id=>root.querySelector('#'+id); st.on={}; st.m={};
  const nC=()=>CAUSES.filter(c=>st.on[c[0]]).length, nM=()=>MEAS.filter(m=>st.m[m[0]]).length;
  const gasV=()=>Math.max(20,20+14*nC()-9*nM());
  const smoke=(x,y,k,lbl)=>{ if(!st.on[k]) return ''; const red=MEAS.filter(m=>m[2]===k&&st.m[m[0]]).length, n=Math.max(k==='arc'&&st.m.top?1:1,3-red);
    let s=''; for(let i=0;i<n;i++) s+=`<circle cx="${x+i*12}" cy="${y-i*20}" r="${12+i*3}" fill="#64748b" opacity="${(.75-i*.18).toFixed(2)}"><animate attributeName="cy" values="${y-i*20};${y-i*20-8};${y-i*20}" dur="2s" repeatCount="indefinite"/></circle>`;
    return s+(lbl?`<text x="${x+36}" y="${y-30}" font-size="20" font-weight="800" fill="#334155">${lbl}</text>`:''); };
  const draw=()=>{ const g=gasV(), cut=st.on.orm&&!st.m.koru;
   let s=`<rect width="640" height="300" fill="#e0f2fe"/><rect x="0" y="230" width="560" height="70" fill="#a3e635"/>`;
   const slot=(x,em,lbl)=>`<text x="${x}" y="226" font-size="50" text-anchor="middle">${em}</text><text x="${x}" y="260" font-size="20" font-weight="800" text-anchor="middle" fill="#14213d">${lbl}</text>`;
   s+=slot(60,'🏭','Fabrika')+smoke(70,160,'fab','CO₂');
   s+=slot(165,st.m.yal?'🏡':'🏠','Ev')+smoke(175,160,'isi','');
   s+=slot(270,st.m.top?'🚌':'🚗','Araç')+smoke(250,190,'arc','');
   s+=cut?`<text x="385" y="226" font-size="40" text-anchor="middle">🪵🪵</text><text x="385" y="260" font-size="20" font-weight="800" text-anchor="middle" fill="#14213d">Kesildi</text><text x="385" y="150" font-size="20" font-weight="800" text-anchor="middle" fill="#b91c1c">CO₂ emilmiyor ✗</text>`
     :`<text x="385" y="226" font-size="40" text-anchor="middle">🌳🌳</text><text x="385" y="260" font-size="20" font-weight="800" text-anchor="middle" fill="#14213d">Orman</text>${arrow(385,120,385,170,'#16a34a',4)}<text x="385" y="112" font-size="20" font-weight="800" text-anchor="middle" fill="#166534">CO₂ emer</text>`;
   s+=slot(490,'🐄','Hayvan')+smoke(480,160,'hay','metan');
   if(st.m.yen) s+=`<text x="60" y="40" font-size="28">☀️🔋</text>`;
   if(st.m.gdo) s+=`<text x="130" y="40" font-size="28">♻️</text>`;
   if(st.m.enj) s+=`<text x="175" y="40" font-size="28">💡</text>`;
   if(st.m.tar) s+=`<text x="430" y="40" font-size="28">🌾</text>`;
   const h=170*g/100; s+=`<rect x="580" y="40" width="40" height="170" rx="8" fill="#fff" stroke="#334155" stroke-width="2"/><rect x="580" y="${(210-h).toFixed(1)}" width="40" height="${h.toFixed(1)}" rx="8" fill="${g>60?'#dc2626':g>35?'#f59e0b':'#16a34a'}"/>
     <text x="600" y="30" font-size="18" font-weight="800" text-anchor="middle" fill="#14213d">Sera gazı</text><text x="600" y="234" font-size="22" font-weight="800" text-anchor="middle" fill="#14213d">${g}</text>
     <text x="600" y="262" font-size="18" font-weight="800" text-anchor="middle" fill="${g>60?'#dc2626':'#166534'}">${g>60?'ısınma ↑':g>35?'orta':'ısınma ↓'}</text>`;
   $('sv').innerHTML=s;
   $('vv').textContent=nC()<5?`Neden: ${nC()}/5 · Sera gazı: ${g}`:nM()<7?`Tedbir: ${nM()}/7 · Sera gazı: ${g}`:`Hepsi tamam · Sera gazı ${g}'e indi`;
   if(nC()===5&&nM()===7) done(); };
  draw();
  root.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{ b.disabled=true; b.textContent+=' ✓'; st.on[b.dataset.c]=1; draw();
    if(nC()===5) root.querySelectorAll('[data-m]').forEach(m=>{ if(!st.m[m.dataset.m]) m.disabled=false; }); });
  root.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{ b.disabled=true; b.textContent+=' ✓'; st.m[b.dataset.m]=1; draw(); }); } };

/* ---------- 4: sonuçlar (sıcaklık artışı kaydırıcısı) ---------- */
const EFF=[[1,'🧊 Buzullar eriyor → deniz seviyesi yükseliyor'],[2,'🏜️ Kuraklık, çölleşme ve açlık'],[2,'🔥 Orman yangınları'],[3,'🌊 Seller'],[3,'🌀 Şiddetli kasırgalar'],[4,'🪸 Okyanuslar asitleniyor'],[4,'🦒 Bazı türlerin soyu tükeniyor']];
const sim4={ html:()=>`<div class="lab duo"><svg ${W4} id="sv"></svg><div class="pn" id="pn"></div></div>
  <div class="ctrl"><label>Sıcaklık artışı</label><input type="range" id="rg" min="0" max="4" step="1" value="0"><span class="val" id="vv"></span></div><div class="note">Değerler temsilîdir.</div>`,
 init(root,st,done){ const $=id=>root.querySelector('#'+id); st.t=0; st.max=0;
  const draw=()=>{ const t=st.t, sea=200-t*9, gl=Math.max(.15,1-t*.22);
   let s=`<rect width="400" height="300" fill="${t>=3?'#cbd5e1':'#e0f2fe'}"/>
    <rect x="0" y="${sea}" width="180" height="${300-sea}" fill="${t>=4?'#0f766e':'#38bdf8'}"/>
    <path d="M${30} ${sea} L${70} ${(sea-110*gl).toFixed(1)} L${70+80*gl} ${sea} Z" fill="#fff" stroke="#94a3b8" stroke-width="2"/>
    <text x="90" y="40" font-size="15" font-weight="800" text-anchor="middle" fill="#0c4a6e">Buzul ve deniz</text>
    <line x1="0" y1="200" x2="180" y2="200" stroke="#0c4a6e" stroke-dasharray="5 4" stroke-width="2"/><text x="4" y="196" font-size="13" font-weight="700" fill="#0c4a6e">eski seviye</text>
    <text x="40" y="285" font-size="30" opacity="${t>=4?.4:1}">🪸</text><text x="100" y="285" font-size="30" opacity="${t>=4?.4:1}">🐠</text>
    <rect x="180" y="200" width="220" height="100" fill="${t>=2?'#d6a35c':'#65a30d'}"/>
    ${t>=2?`<path d="M200 230 l20 12 l-10 18 M260 220 l14 20 l18 -6 M330 240 l-12 22" stroke="#7c2d12" stroke-width="2.5" fill="none"/>`:''}
    <text x="215" y="196" font-size="34">${t>=2?'🌵':'🌳'}</text><text x="255" y="196" font-size="34">🌳</text>${t>=2?`<text x="252" y="170" font-size="28">🔥</text>`:''}
    <text x="320" y="196" font-size="34">🏠</text>${t>=3?`<rect x="300" y="178" width="100" height="26" fill="#38bdf8" opacity=".8"/><text x="330" y="120" font-size="38">🌀</text>`:''}
    <text x="200" y="290" font-size="26">${t>=4?'🦒':'🐘🦒🐼🦁'}</text>
    <rect x="250" y="20" width="140" height="40" rx="12" fill="${t===0?'#16a34a':t<3?'#f59e0b':'#dc2626'}"/><text x="320" y="47" font-size="17" font-weight="800" text-anchor="middle" fill="#fff">+${t} °C</text>`;
   $('sv').innerHTML=s; $('vv').textContent='+'+t+' °C';
   const shown=EFF.filter(e=>e[0]<=st.max);
   $('pn').innerHTML=panelH('Sonuçlar paneli',shown.length?shown.map(e=>[e[1],e[0]<=t?'#fde68a':'#94a3b8']).concat(st.max>=4?[['→ Küresel iklim değişimi','#fca5a5']]:[]):[['Kaydırıcıyı sağa götürün.']]);
   if(st.max>=4) done(); };
  draw();
  $('rg').oninput=e=>{ st.t=+e.target.value; st.max=Math.max(st.max,st.t); draw(); }; } };

const SIM = [sim1, sim2, sim3, sim4];
