/* ---------- DENEY ŞABLONLARI: sim.js'te deney kısa tanımla yazılır ----------
   Her şablon {html, init(root,st,done)} döndürür (SIM=[…] içine konur).
   Ortak seçenekler: draw(st) → SVG içeriği (string) · panel(st) → [[metin,renk],…] (varsa dar çizim + bilgi paneli) · title (panel başlığı)
   legend [[ad,renk],…] (çizim altı renk açıklaması) · val(st) → düğme yanı kısa değer · setup(st) → başlangıç değerleri · note (alt not, ör. 'Değerler temsilîdir.') */
const _box=p=>p?`<div class="lab duo"><svg ${W4} id="sv"></svg><div class="pn" id="pn"></div></div>`:`<div class="lab"><svg ${W} id="sv"></svg></div>`;
const _legend=lg=>lg?`<div class="ctrl" style="gap:6px 12px">${lg.map(([t,c])=>`<span style="font-size:14px;font-weight:700;color:#14213d"><span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:${c};margin-right:4px"></span>${t}</span>`).join('')}</div>`:'';
const _note=n=>n?`<div class="note">${n}</div>`:'';
function _base(o,root,st,done,isDone){ const $=id=>root.querySelector('#'+id);
  return ()=>{ $('sv').innerHTML=o.draw(st); if(o.panel) $('pn').innerHTML=panelH(o.title||'',o.panel(st)); if(o.val&&$('vv')) $('vv').textContent=o.val(st); if(isDone()) done(); }; }

/* 1) DÜĞMELER – sırayla açılan düğmeler; her biri st[k]'yi 0→1 canlandırır; hepsi bitince deney tamam.
   simButtons({btns:[{t:'☀️ Işığı gönderin',k:'a',sp:.02},{t:'🌫️ …',k:'b'}], draw, panel?, …}) */
function simButtons(o){ return { html:()=>_box(o.panel)+_legend(o.legend)+`<div class="ctrl">${o.btns.map((b,i)=>`<button class="act" id="b${i}" ${i?btn2+' disabled':''}>${b.t}</button>`).join('')}<span class="val" id="vv"></span></div>`+_note(o.note),
  init(root,st,done){ const $=id=>root.querySelector('#'+id); o.btns.forEach(b=>st[b.k]=0); st.dn=0; if(o.setup) o.setup(st);
   const draw=_base(o,root,st,done,()=>st.dn>=o.btns.length); draw();
   o.btns.forEach((b,i)=>{ $('b'+i).onclick=e=>{ e.target.disabled=true; anim(st,b.k,b.sp||.03,draw,()=>{ st.dn++; const nx=$('b'+(i+1)); if(nx) setTimeout(()=>{ nx.disabled=false; },400); draw(); }); }; }); } }; }

/* 2) KAYDIRICI (+ ölçüm tablosu/grafik) – st.v = değer, st.max = ulaşılan en büyük değer.
   Ölçümlü: meas:{cols:['x (birim)','y (birim)'], xmax, ymax, y:v=>…, need:3, done:'İlişki cümlesi'} → en az 'need' ölçüm = tamam.
   Ölçümsüz: kaydırıcı sonuna gelince tamam. simSlider({lbl, min, max, step?, unit?, fmt?, draw, meas?, panel?, …}) */
function simSlider(o){ const M=o.meas; return { html:()=>_box(o.panel)+_legend(o.legend)+`<div class="ctrl"><label>${o.lbl}</label><input type="range" id="rg" min="${o.min}" max="${o.max}" step="${o.step||1}" value="${o.min}"><span class="val" id="vv"></span>${M?`<button class="act" id="rec" style="background:linear-gradient(135deg,#16a34a,#0891b2)">📋 ${T.rec}</button>`:''}</div>${M?'<div class="meas" id="ms"></div>':''}`+_note(o.note),
  init(root,st,done){ const $=id=>root.querySelector('#'+id); st.v=o.min; st.max=o.min; st.rows=[]; if(o.setup) o.setup(st); const need=M?(M.need||3):0;
   const vfmt=()=>(o.fmt?o.fmt(st.v):st.v)+(o.unit||'');
   const draw0=_base(o,root,st,done,()=>M?st.rows.length>=need:st.max>=o.max), draw=()=>{ draw0(); if(!o.val) $('vv').textContent=vfmt(); };
   const md=()=>{ if(M) measDraw($('ms'),st,M.cols,M.xmax,M.ymax,st.rows.length>=need?M.done:T.measNeed(st.rows.length,need)); };
   draw(); md();
   $('rg').oninput=e=>{ st.v=+e.target.value; st.max=Math.max(st.max,st.v); draw(); };
   if(M) $('rec').onclick=()=>{ measAdd(st,st.v,M.y(st.v)); md(); draw(); }; } }; }

/* 3) ANAHTARLAR – gruplar hâlinde açma düğmeleri (st.on[k]=1); sonraki grup öncekinin hepsi açılınca açılır; hepsi açılınca tamam.
   simToggles({groups:[{t:'1) Nedenler:',items:[['fab','🏭 Fabrika'],…]},{t:'2) Tedbirler:',items:[…]}], draw, val?, panel?, …}) */
function simToggles(o){ return { html:()=>_box(o.panel)+o.groups.map((g,gi)=>`<div class="ctrl" style="gap:8px"><label style="width:100%">${g.t}</label>${g.items.map(([k,t])=>`<button class="act" data-g="${gi}" data-k="${k}" ${gi?btn2+' disabled':''} style="font-size:14px;padding:8px 12px">${t}</button>`).join('')}</div>`).join('')+`<div class="ctrl"><span class="val" id="vv" style="text-align:left"></span></div>`+_note(o.note),
  init(root,st,done){ st.on={}; if(o.setup) o.setup(st); const gDone=gi=>o.groups[gi].items.every(([k])=>st.on[k]);
   const draw=_base(o,root,st,done,()=>o.groups.every((_,gi)=>gDone(gi))); draw();
   root.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{ b.disabled=true; b.textContent+=' ✓'; st.on[b.dataset.k]=1; const gi=+b.dataset.g; draw();
     if(gDone(gi)) root.querySelectorAll(`[data-g="${gi+1}"]`).forEach(n=>{ if(!st.on[n.dataset.k]) n.disabled=false; }); }); } }; }

/* 4) DURUMLAR – karşılaştırma: her düğme bir durumu canlandırır (st.c = seçili durum, st.t 0→1, st.seen[k]); hepsi görülünce tamam.
   simCases({cases:[['K','K kabı'],['L','L kabı']], draw, sp?, panel?, …}) */
function simCases(o){ return { html:()=>_box(o.panel)+_legend(o.legend)+`<div class="ctrl">${o.cases.map(([k,t])=>`<button class="act" data-c="${k}">${t}</button>`).join('')}<span class="val" id="vv"></span></div>`+_note(o.note),
  init(root,st,done){ st.c=null; st.t=0; st.seen={}; if(o.setup) o.setup(st); const bs=[...root.querySelectorAll('[data-c]')];
   const draw=_base(o,root,st,done,()=>o.cases.every(([k])=>st.seen[k])); draw();
   bs.forEach(b=>b.onclick=()=>{ bs.forEach(x=>{ x.disabled=true; x.style.outline=x===b?'3px solid #f6c453':''; }); st.c=b.dataset.c; st.t=0;
     anim(st,'t',o.sp||.04,draw,()=>{ st.seen[st.c]=1; if(!/✓$/.test(b.textContent)) b.textContent+=' ✓'; bs.forEach(x=>x.disabled=false); draw(); }); }); } }; }

/* 5) SINIFLANDIRMA (ezber yok, 06.12.2026) – öğrenci her kartı doğru gruba koyar: önce karta, sonra gruba dokunur.
   Yanlış grup → kart sallanır, doğru cevap gösterilmez, tekrar dener. Hepsi yerleşince tamam.
   simSort({groups:[['up','⬆️ Artırır','#e5484d'],['down','⬇️ Azaltır','#16a34a']], items:[['🏭 Fabrika bacası','up'],…], draw?, panel?, …})
   st.placed[i] = grup anahtarı · st.n = yerleşen kart sayısı · st.miss = yanlış deneme sayısı */
/* kartlar her açılışta karışık sırayla gösterilir (08.12.2026) — sıra cevabı ele vermez */
const _mix=n=>{ const a=[...Array(n).keys()]; for(let i=n-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
function simSort(o){ return { html:()=>(o.draw?_box(o.panel):'')+`<div class="srt"><div class="srt-pool" id="pool">${_mix(o.items.length).map(i=>`<button class="srt-it" data-i="${i}">${o.items[i][0]}</button>`).join('')}</div>
   <div class="srt-bins${o.table?' tbl':''}" ${o.table?`style="grid-template-columns:repeat(${o.groups.length},1fr)"`:''}>${o.groups.map(([k,t,c])=>`<div class="srt-bin" data-g="${k}" style="--c:${c}"><b>${t}</b><div class="srt-in" id="in_${k}"></div></div>`).join('')}</div>
   <div class="fb" id="srtfb" aria-live="polite">${T.sortHelp}</div></div>`+_note(o.note),
  init(root,st,done){ const $=id=>root.querySelector('#'+id); st.placed={}; st.n=0; st.miss=0; let sel=null; if(o.setup) o.setup(st);
   const draw=o.draw?_base(o,root,st,done,()=>st.n>=o.items.length):()=>{ if(st.n>=o.items.length) done(); }; draw();
   const its=[...root.querySelectorAll('.srt-it')];
   its.forEach(b=>b.onclick=()=>{ if(b.classList.contains('in')) return; its.forEach(x=>x.classList.remove('sel')); sel=+b.dataset.i; b.classList.add('sel'); $('srtfb').textContent=T.sortPick; });
   root.querySelectorAll('.srt-bin').forEach(bin=>bin.onclick=()=>{ if(sel===null){ $('srtfb').textContent=T.sortHelp; return; }
     const b=its.find(x=>+x.dataset.i===sel), g=bin.dataset.g, fb=$('srtfb');
     if(o.items[sel][1]!==g){ st.miss++; b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); fb.className='fb no'; fb.textContent=T.sortNo; return; }
     b.classList.remove('sel'); b.classList.add('in'); $('in_'+g).appendChild(b); st.placed[sel]=g; st.n++; sel=null;
     fb.className='fb ok'; fb.textContent=st.n>=o.items.length?T.sortDone:T.sortOk(st.n,o.items.length); draw(); }); } }; }
