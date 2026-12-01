/* ---------- SVG helpers ---------- */
const W = 'viewBox="0 0 640 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif"';
/* W4: panelin yanında duran dar çizim (panel HTML: telefonda da okunur, bkz. panelH) */
const W4 = 'viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif"';
/* sayfada tek olan elemanlar (app, map, özet, sınav…). Deney kartının içindeki elemanlar kartın içinde aranır:
   flow.js → cq(k,'#id'); sim.js → init(root, st, done) içinde $ = id => root.querySelector('#'+id) */
const G = id => document.getElementById(id);
const pill = (x,y,w,txt,bg,fg) => `<rect x="${x-w/2}" y="${y}" width="${w}" height="30" rx="15" fill="${bg}"/><text x="${x}" y="${y+20}" font-size="15" font-weight="800" text-anchor="middle" fill="${fg}">${txt}</text>`;
const btn2 = 'style="background:linear-gradient(135deg,#ec4899,#e8590c)"';
let TM=[]; const clearT=()=>{ TM.forEach(t=>t&&t.stop?t.stop():clearInterval(t)); TM=[]; };
/* animasyon: requestAnimationFrame (telefonda daha akıcı); hız eskisiyle aynı: her 'ms' milisaniyede 'step' */
function anim(st,key,step,draw,end,ms=50){ let last=performance.now(), alive=true; TM.push({stop:()=>{ alive=false; }});
  const f=now=>{ if(!alive) return; const dt=Math.min(120,now-last); last=now;
    st[key]=Math.min(1,st[key]+step*dt/ms); draw(); if(st[key]>=1){ alive=false; end(); } if(alive) requestAnimationFrame(f); };
  requestAnimationFrame(f); }
function AH(x,y,ang,c,s=9){ const p=(d,r)=>`${(x+Math.cos(ang+d)*r).toFixed(1)},${(y+Math.sin(ang+d)*r).toFixed(1)}`;
  return `<polygon points="${p(0,s)} ${p(2.5,s)} ${p(-2.5,s)}" fill="${c}"/>`; }
const arrow=(x1,y1,x2,y2,c='#16a34a',w=4)=>{ const a=Math.atan2(y2-y1,x2-x1), L=Math.hypot(x2-x1,y2-y1); if(L<3) return '';
  return `<line x1="${x1}" y1="${y1}" x2="${(x2-Math.cos(a)*8).toFixed(1)}" y2="${(y2-Math.sin(a)*8).toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>${AH(x2-Math.cos(a)*6,y2-Math.sin(a)*6,a,c,11)}`; };
const therm=(x,y,frac,c,label)=>`<rect x="${x-7}" y="${y}" width="14" height="100" rx="7" fill="#fff" stroke="#94a3b8" stroke-width="2"/>
 <rect x="${x-3.5}" y="${(y+100*(1-frac)).toFixed(1)}" width="7" height="${(100*frac).toFixed(1)}" fill="${c}"/><circle cx="${x}" cy="${y+108}" r="11" fill="${c}" stroke="#94a3b8" stroke-width="2"/>
 <rect x="${x-60}" y="${y-34}" width="120" height="26" rx="13" fill="#14213d"/><text x="${x}" y="${y-16}" font-size="13.5" font-weight="800" text-anchor="middle" fill="#f6c453">${label}</text>`;
const flame=(x,y,s=1)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M0 0 C-14 -10 -10 -30 0 -46 C10 -30 14 -10 0 0 Z" fill="#f97316"><animate attributeName="opacity" values="1;.75;1" dur=".5s" repeatCount="indefinite"/></path><path d="M0 -2 C-6 -8 -5 -20 0 -28 C5 -20 6 -8 0 -2 Z" fill="#fde047"/></g>`;
/* hazır çizimler (termometre, alev, ısı dalgası): ısı konularında kullanılır */
/* wavy heat arrow from (x1,y) to (x2,y) */
function wave(x1,x2,y,c='#e8590c',w=2.5){ let d=`M${x1} ${y}`; const n=Math.max(1,Math.floor((x2-x1-12)/12)); for(let i=0;i<n;i++) d+=` q3 ${i%2?6:-6} 6 0 t6 0`;
  const xe=x1+n*12; return `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>${AH(xe+8,y,0,c,8)}`; }
const fmt=v=>String(Math.round(v));

/* kaydırıcılı tek çizim düzeneği (id: sv, rg, vv) */
function slider(lbl,min,max,unit,step=1){ return `<div class="lab"><svg ${W} id="sv"></svg></div><div class="ctrl"><label>${lbl}</label><input type="range" id="rg" min="${min}" max="${max}" step="${step}" value="${min}"><span class="val" id="vv"></span></div><div class="note">${T.sliderNote}</div>`; }

/* ---------- bilgi paneli (HTML; SVG içinde değil, telefonda da okunur) ---------- */
const panelH=(title,rows)=>`<div class="pnt">${title}</div>`+rows.map(r=>`<div class="pnr" style="color:${r[1]||'#cbd5e1'}">${r[0]}</div>`).join('');
/* çubuk grafik: [[ad, 0-100, renk], ...] */
const barsH=(title,bars,note='')=>`<div class="pbars"><div class="pnt" style="margin-top:8px">${title}</div>${bars.map(([n,v,c])=>`<div class="pbar"><span>${n}</span><div><i style="width:${Math.max(2,v)}%;background:${c}"></i></div></div>`).join('')}${note?`<div class="pnr" style="color:#f6c453">${note}</div>`:''}</div>`;
/* ---------- ölçüm tablosu + grafik: öğrenci ölçer, kaydeder, ilişkiyi kendisi görür ---------- */
function measAdd(st,x,y){ if(!st.rows.some(r=>r[0]===x)) st.rows.push([x,y]); st.rows.sort((a,b)=>a[0]-b[0]); }
/* el = kartın ölçüm kutusu (sim.js'te $('ms')) */
function measDraw(el,st,cols,xmax,ymax,note=''){ if(!el) return; const r=st.rows, W2=260, H2=170, x0=40, y0=136;
  const xs=x=>x0+(x/xmax)*(W2-x0-14), ys=y=>y0-(y/ymax)*(y0-12);
  el.innerHTML=`<div><table class="mtab"><tr><th>${cols[0]}</th><th>${cols[1]}</th></tr>${r.length?r.map(([x,y])=>`<tr><td>${x}</td><td>${y}</td></tr>`).join(''):`<tr><td colspan="2" style="color:#94a3b8">${T.noMeas}</td></tr>`}</table>${note?`<div class="mnote">${note}</div>`:''}</div>
   <svg class="mgraph" viewBox="0 0 ${W2} ${H2}" font-family="Inter, sans-serif"><line x1="${x0}" y1="${y0}" x2="${W2-8}" y2="${y0}" stroke="#334155" stroke-width="2"/><line x1="${x0}" y1="${y0}" x2="${x0}" y2="8" stroke="#334155" stroke-width="2"/>
   <text x="${(W2+x0)/2}" y="${H2-8}" font-size="13" font-weight="700" text-anchor="middle" fill="#334155">${cols[0]}</text><text x="14" y="${y0/2+4}" font-size="13" font-weight="700" text-anchor="middle" fill="#334155" transform="rotate(-90 14 ${y0/2+4})">${cols[1]}</text>
   ${r.length>1?`<polyline fill="none" stroke="#2b8fd6" stroke-width="3" points="${r.map(([x,y])=>xs(x).toFixed(1)+','+ys(y).toFixed(1)).join(' ')}"/>`:''}
   ${r.map(([x,y])=>`<circle cx="${xs(x).toFixed(1)}" cy="${ys(y).toFixed(1)}" r="6" fill="#e8590c"/>`).join('')}</svg>`; }

/* ---------- çizim kısayolları (sim.js) ---------- */
/* cl(v,a,b): v'nin a→b arasındaki kısmı 0..1 (animasyonu aşamalara bölmek için) */
const cl=(v,a,b)=>Math.max(0,Math.min(1,(v-a)/(b-a)));
/* seg: (x1,y1)→(x2,y2) okunun f kadarı (0..1) */
const seg=(x1,y1,x2,y2,f,c,w=4)=> f<=0?'':arrow(x1,y1,x1+(x2-x1)*f,y1+(y2-y1)*f,c,w);
/* zz: dalgalı ok (ışıma, ısı) – her yönde; f kadarı çizilir */
const zz=(x1,y1,x2,y2,f=1,c='#ef4444')=>{ if(f<=0) return ''; const L=Math.hypot(x2-x1,y2-y1), ux=(x2-x1)/L, uy=(y2-y1)/L, d=L*f, n=Math.max(2,Math.floor(d/4)); const p=[];
  for(let i=0;i<=n;i++){ const s=i*d/n, o=Math.sin(s/5)*5*Math.min(1,(d-s)/10); p.push(`${(x1+ux*s-uy*o).toFixed(1)},${(y1+uy*s+ux*o).toFixed(1)}`); }
  return `<polyline points="${p.join(' ')}" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>${AH(x1+ux*d,y1+uy*d,Math.atan2(uy,ux),c,10)}`; };
/* fx: 1 ondalıklı sayı (Türkçede virgül) */
const fx=v=>{ const s=v.toFixed(1); return LANG==='tr'?s.replace('.',','):s; };
/* emo: SVG içinde emoji/yazı (ortalı) */
const emo=(x,y,t,s=40)=>`<text x="${x}" y="${y}" font-size="${s}" text-anchor="middle">${t}</text>`;
/* lbl: okunur etiket (varsayılan 18 px, kalın) */
const lbl=(x,y,t,c='#14213d',s=18,a='middle')=>`<text x="${x}" y="${y}" font-size="${s}" font-weight="800" text-anchor="${a}" fill="${c}">${t}</text>`;
