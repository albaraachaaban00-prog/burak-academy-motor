/* ================= flow.js — DERS AKIŞI (06.12.2026) =================
   Keşif: her deney → 🤔 ilk soru (puansız) → 💡 BENZETME (basit durumlar + sorular) → 🔬 GERÇEK (deney + aynı soru tekrar) → ✏️ kolay soru (⏱ 1 dk)
          her konunun sonunda → 💎 "Erken bitirenler için" (bonus) + 🗣️ "Arkadaşlarınıza anlatın". Özet yok.
   Sınıf çalışması: deneylerin soruları (deneysiz) → 📌 çıkmış soru (varsa) → 📋 Özet + özet sorusu.  Ödev: HW (tek set).
   Bütün sorular: yanlışta doğru şık GÖSTERİLMEZ, ipucu (mis) + tekrar dene; puan yalnızca ilk denemede; süre bitince cevap gösterilmez.
   Sonuç ekranı: ⭐ değerlendirme + öneri kutusu → rapor. */
const app = G('app');
const PART = (typeof PART_SET!=='undefined') ? PART_SET : 'kesif';
const KES = PART==='kesif', CSF = PART==='bolumF'||PART==='bolumM', CSP = PART==='bolumF'?'full':'main', ANL = PART==='anl', STU = PART==='ogr'||ANL, TST = STU, HWK = false, NOSIM = !KES, TIMED = KES, PQ_SEC = 60, LT = 'ABCDE';
const addAns=Q=>{ if(Q&&Q.ex&&!/(Cevap|Answer):\s*[A-E]/.test(Q.ex)) Q.ex+=` <b>${LANG==='en'?'Answer':'Cevap'}: ${LT[Q.a]}</b>`; };
/* 💡 fikir noktaları (08.12.2026): l.pts = [{q,o,a,mis,t}] — her fikir 1 akıl yürütme sorusu; doğru cevaptan sonra kısa fikir (t) açılır */
LV.forEach(l=>{ if(l.pts&&!l.idea) l.idea=l.pts.map(p=>'• '+p.t).join('<br>'); (l.pts||[]).forEach(p=>{ if(!p.ex) p.ex='✔ '+p.t; }); });
const PTS = k => LV[k].pts||[];
/* 🪜 adım adım soru (08.12.2026, öğretmenin tahta stili): Q.steps=[{q,o,a,mis,ex}] — a) çözülünce b) açılır. Rapor için son adımın şıkları kullanılır. */
const stepFix=Q=>{ if(Q&&Q.steps&&!Q.o){ const L=Q.steps[Q.steps.length-1]; Q.o=L.o; Q.a=L.a; if(!Q.ex) Q.ex=L.ex||''; } };
LV.forEach(l=>{ stepFix(l.pq); stepFix(l.hq); }); if(typeof HW!=='undefined') HW.forEach(stepFix);
const ptsOk = (k,pre) => PTS(k).every((_,j)=>rec(pre+k+'_'+j).ok);
LV.forEach(l=>{ addAns(l.pq); addAns(l.hq); }); CH.forEach(c=>addAns(c.q)); if(typeof SUMQ!=='undefined') addAns(SUMQ); if(typeof HW!=='undefined') HW.forEach(addAns); if(typeof PYQ!=='undefined') addAns(PYQ);
const HASPYQ = typeof PYQ!=='undefined' && STU;
const HASCS = typeof CHSUM!=='undefined' && (CSF||STU);   // öğrenci dosyasında da "Bütün fikirler" sayfası var (06.12.2026)
const STUCS = HASCS && STU;     // 📚 bölüm özeti: konu özetlerinden FARKLI (konular arası bağlantılar) + en az soruyla bütün fikirler
/* bölüm özeti soruları: her özet sayfasının altında, o özetin bütün fikirlerini kapsayan en az soru (qsFull / qsMain) */
const csQ = part => typeof CHSUM==='undefined' ? [] : part==='full' ? (CHSUM.qsFull||[]) : (CHSUM.qsMain||CHSUM.qs||[]);
const csK = (part,i) => (part==='full'?'CF':'CM')+i;
if(typeof CHSUM!=='undefined') csQ('full').concat(csQ('main')).forEach(addAns);
const lvRank=e=>{ const i=T.lv.indexOf(e.lvl); return i<0?9:i; };
/* ödev: konu konu ayrı sayfa (HW[i].t = konu indeksi, 06.12.2026); her sayfada kolay → orta → zor */
const EXQ = (typeof HW!=='undefined'?HW:[]).map((e,i)=>[e,i]).sort((x,y)=>((x[0].t||0)-(y[0].t||0))||lvRank(x[0])-lvRank(y[0])||x[1]-y[1]).map(x=>x[0]);
const HWT = EXQ.some(e=>e.t!==undefined) && CH.length>1;   // konu sayfaları var mı
const hwOf = ci => EXQ.map((e,i)=>[e,i]).filter(([e])=>!HWT||(e.t||0)===ci);
const hwDone = ci => hwOf(ci).every(([,i])=>rec('E'+i).ok);
const nLv=(L,i)=>L.filter(x=>x.lvl===T.lv[i]).length;
const chK = ci => Array.from({length:CH[ci].to-CH[ci].from+1},(_,j)=>CH[ci].from+j);
const ONE = CH.length===1;
/* 📖 Konu anlatımı dosyası (10.12.2026): deney/benzetme/fikir sorusu yok — kitap gibi doğrudan anlatım (LV[k].ders) + kısa özet (sum) + sorular + ödev */
if(ANL) CH.forEach((c,ci)=>{ if(!c.cards) c.cards=chK(ci).filter(k=>(LV[k].sum||[]).length); });
function dersHTML(k){ const D=LV[k].ders||[];
  return `<div class="ders">`+D.map(b=>typeof b==='string'?`<p class="dp">➤ ${b}</p>`
   : b.h?`<h3 class="dh">${b.h}</h3>`
   : b.f?`<div class="dfx">${b.f}</div>`
   : b.fig?`<div class="lab"><svg ${b.w==='n'?W4:W} style="width:100%;height:auto;display:block">${b.fig}</svg></div>`
   : b.note?`<div class="dnote">✍️ ${b.note}</div>`
   : b.li?`<ul class="dli">${b.li.map(x=>`<li>${x}</li>`).join('')}</ul>`
   : b.ex?`<div class="dex"><b>${T.dersEx}</b> ${b.ex.q}${b.ex.s.map(x=>`<div class="dst">${x}</div>`).join('')}</div>`
   : b.sim?`<details class="dsim"><summary>${T.dersSim}</summary><div class="simroot" id="ds${k}"></div></details>`:'').join('')+`</div>`; }

const col = p => p==='A' ? '#2b8fd6' : p==='B' ? '#e8590c' : '#7c3aed';
/* 📋 kısa özet kartları: her deneyin sum satırlarından (08.12.2026) — konu özeti bu kartlardan kurulur, ayrıca SUMM yazılmaz */
const SUMX = (typeof SUMM!=='undefined'&&SUMM.length) ? SUMM : LV.map(l=>({t:l.title, c:col(l.part), pic:l.sumPic||'', lines:l.sum||[]}));
CH.forEach((c,ci)=>{ if(!c.cards) c.cards=chK(ci).filter(k=>(LV[k].sum||[]).length); });
const mixI=n=>{ const a=[...Array(n).keys()]; for(let i=n-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
const QSA = sel => document.querySelectorAll(sel);
document.head.insertAdjacentHTML('beforeend',`<style>
.sec2 { margin:14px 14px 0; border-radius:16px; padding:12px 14px; }
.sec2 > .sh2 { font-weight:800; font-size:14px; letter-spacing:1.5px; margin-bottom:6px; }
.sec2.ana { background:#fefce8; border:2px solid #fde68a; } .sec2.ana > .sh2 { color:#a16207; }
.sec2.real { background:#eff6ff; border:2px solid #bfdbfe; } .sec2.real > .sh2 { color:#1d4ed8; }
.sec2.first { background:#f5f3ff; border:2px solid #ddd6fe; } .sec2.first > .sh2 { color:#6d28d9; }
.sec2.easy { background:#ecfeff; border:2px solid #a5f3fc; } .sec2.easy > .sh2 { color:#0e7490; }
.sec2 .lab { margin:8px 0 0; }
.qb2 { margin-top:10px; }
.qb2 .mis { margin-top:6px; color:#9a3412; font-weight:700; font-size:14px; }
.link2 { margin-top:10px; background:#fef9c3; border:2px solid #facc15; border-radius:12px; padding:10px 12px; font-size:15.5px; line-height:1.5; color:#713f12; }
.sec2.pts { background:#f0fdf4; border:2px solid #bbf7d0; } .sec2.pts > .sh2 { color:#15803d; }
.fr { display:inline-flex; flex-direction:column; vertical-align:middle; text-align:center; margin:0 3px; font-size:.92em; line-height:1.15; } .fr > span:first-child { border-bottom:2px solid currentColor; padding:0 3px; }
.tri { position:relative; max-width:260px; margin:10px auto 4px; } .tri svg { width:100%; display:block; } .tri button { position:absolute; transform:translate(-50%,-50%); font:inherit; font-size:24px; font-weight:800; min-width:52px; min-height:48px; border-radius:12px; border:2px solid #15803d; background:#fff; color:#15803d; cursor:pointer; } .tri button.on { background:#15803d; color:#fff; }
.trif div { margin:6px 0; font-size:18px; font-weight:700; color:#14213d; }
.mt { display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-top:8px; } .mt > div { display:flex; flex-direction:column; gap:8px; } .mt button { font:inherit; font-size:15px; font-weight:700; min-height:46px; padding:8px 10px; border-radius:12px; border:2px solid #cbd5e1; background:#fff; color:#14213d; cursor:pointer; text-align:left; } .mt button.sel { border-color:#ca8a04; box-shadow:0 0 0 3px rgba(202,138,4,.3); } .mt button.ok { border-color:#16a34a; background:#dcfce7; cursor:default; } .mt button.shake { animation:shake .35s; border-color:#e5484d; } .mt b.n { display:inline-block; min-width:22px; color:#16a34a; }
.srt-bins.tbl { gap:0; border:3px solid #14213d; border-radius:12px; overflow:hidden; } .srt-bins.tbl .srt-bin { border:none; border-radius:0; border-left:2px solid #14213d; min-height:150px; } .srt-bins.tbl .srt-bin:first-child { border-left:none; } .srt-bins.tbl .srt-bin > b { text-align:center; border-bottom:2px solid #14213d; padding-bottom:6px; }
.link2.wait { background:#f1f5f9; border-color:#cbd5e1; color:#64748b; font-size:14px; }
details.gem2 { margin:14px; border:2px solid #fecdd3; border-radius:16px; background:#fff1f2; }
details.gem2 > summary { cursor:pointer; padding:12px 14px; font-weight:800; color:#be123c; font-size:15.5px; }
details.gem2 > div { padding:0 14px 14px; }
.expl2 { display:flex; flex-wrap:wrap; gap:8px; margin:8px 0 10px; } .expl2 span { background:#14213d; color:#fff; border-radius:20px; padding:6px 12px; font-weight:800; font-size:14.5px; }
.srt-pool { display:flex; flex-wrap:wrap; gap:8px; margin:10px 0; min-height:44px; }
.srt-it { font:inherit; font-size:14.5px; font-weight:700; cursor:pointer; padding:9px 12px; border-radius:12px; border:2px solid #cbd5e1; background:#fff; color:#14213d; }
.srt-it.sel { border-color:#7c3aed; background:#f5f3ff; box-shadow:0 0 0 3px rgba(124,58,237,.25); }
.srt-it.in { cursor:default; border-color:transparent; background:rgba(255,255,255,.85); font-size:13.5px; padding:6px 10px; }
.srt-it.shake { animation:shake .35s; border-color:#e5484d; }
.srt-bins { display:grid; grid-template-columns:repeat(auto-fit,minmax(150px,1fr)); gap:10px; }
.srt-bin { cursor:pointer; border:3px dashed var(--c); border-radius:14px; padding:10px; min-height:90px; background:color-mix(in srgb,var(--c) 10%,#fff); }
.srt-bin > b { display:block; color:var(--c); font-size:15px; margin-bottom:6px; } .srt-in { display:flex; flex-wrap:wrap; gap:6px; }
.chain { margin-top:6px; } .chs-h { margin:16px 0 6px; font-weight:800; font-size:15px; color:#0f766e; letter-spacing:.5px; } .chs-g { border:2px solid #99f6e4; border-radius:14px; padding:10px; margin-top:8px; } .chs-g > b { color:#0f766e; } .chR { background:#f0fdfa; border:2px solid #99f6e4; border-radius:12px; padding:8px 10px; } .chR.ok { background:#dcfce7; } .chA { text-align:center; font-size:22px; color:#0f766e; line-height:1.2; }
.rate2 { display:flex; justify-content:center; gap:6px; margin:8px 0; } .rate2 button { font-size:34px; background:none; border:none; cursor:pointer; filter:grayscale(1); opacity:.5; }
.rate2 button.on { filter:none; opacity:1; }
.fbk2 { margin-top:14px; background:#f8fafc; border:2px solid #e2e8f0; border-radius:16px; padding:14px; text-align:left; }
.fbk2 textarea { width:100%; min-height:70px; font:inherit; font-size:15px; border:2px solid #cbd5e1; border-radius:12px; padding:8px 10px; box-sizing:border-box; }
</style>`);

/* ---------- durum ---------- */
let pts=0, bonus=0, R={}, first={}, expl={}, SF={}, sumDone=false, rate=0, sugg='', fbSent=false, wrong=[], misL=[], t0=0, attempt=0, who={name:'',cls:''}, pos=0, curCh=0;
const GAME = {curriculum:CURR, id:TOPIC.id+(KES?'-kesif':CSF?'-bolum-ozeti-'+CSP:ANL?'-anlatim':'-ogrenci'), title:TOPIC.no+' '+TOPIC.name+' · '+(KES?T.partTch:CSF?(CSP==='full'?T.partChsF:T.partChsM):ANL?T.partAnl:T.partStu)};
const store = { get:k=>{ try{ return localStorage.getItem(k); }catch(e){ return null; } }, set:(k,v)=>{ try{ localStorage.setItem(k,v); }catch(e){} } };
const PKEY = 'lab2_prog_'+GAME.id;
function saveP(){ if(!t0) return; try{ store.set(PKEY, JSON.stringify({pts,bonus,R,first,expl,SF,sumDone,rate,sugg,fbSent,wrong,misL,t0,attempt,curCh,saved:Date.now()})); }catch(e){} }
function loadP(){ try{ const p=JSON.parse(store.get(PKEY)||'null'); return p&&p.t0&&Date.now()-p.saved<14*864e5 ? p : null; }catch(e){ return null; } }
function clearP(){ try{ localStorage.removeItem(PKEY); }catch(e){} }
function resetVars(){ pts=0; bonus=0; R={}; first={}; expl={}; SF={}; sumDone=false; rate=0; sugg=''; fbSent=false; wrong=[]; misL=[]; t0=0; curCh=0; }
function resetAll(){ clearP(); resetVars(); hud(); intro(); }
function student(){ return who.name||who.cls ? who : {name:(store.get('lab_name')||'').trim(), cls:(store.get('lab_class')||'').trim()}; }
const RESULTS_URL = '';   // öğretmenin Apps Script linki (…/exec); '' = gönderim kapalı
function resultsUrl(){ const t=store.get('lab_results_url_test'); return t!==null ? t : RESULTS_URL; }
function markWrong(code,Q,k){ wrong.push(code); if(Q&&Q.mis&&Q.mis[k]) misL.push({code,txt:Q.mis[k]}); }
function hud(){ saveP(); G('pts').textContent='⭐ '+pts; const c=G('combo'); if(bonus){ c.style.display=''; c.textContent='💎 '+bonus; } else c.style.display='none'; }
function popText(t){ const d=document.createElement('div'); d.className='pop'; d.textContent=t; document.body.appendChild(d); setTimeout(()=>d.remove(),1000); }
const STYLE_TAG = T.style;
const fmtQ=q=>{ if(!T.boldStem) return q; const i=q.lastIndexOf('<br>'); if(i>=0) return q.slice(0,i+4)+'<b>'+q.slice(i+4)+'</b>'; const m=q.lastIndexOf('. '); return m>=0? q.slice(0,m+2)+'<b>'+q.slice(m+2)+'</b>' : '<b>'+q+'</b>'; };
const optsHTML=(o,cols,id)=>{ const g=cols?`grid-template-columns:repeat(${cols.length},1fr)`:'';
  return (cols?`<div class="ohead" style="${g}">${cols.map(c=>`<span>${c}</span>`).join('')}</div>`:'')
   +`<div class="opts" id="${id}" style="grid-template-columns:1fr;${cols?'margin-top:6px':''}">${o.map((t,j)=>`<button class="opt" data-k="${j}"><span class="ol">${LT[j]}</span>${cols?`<span class="cells" style="${g}">${t.split(' · ').map(c=>`<span>${c}</span>`).join('')}</span>`:`<span>${t}</span>`}</button>`).join('')}</div>`; };
const btns=(o,id)=>`<div class="opts" id="${id}">${o.map((t,k)=>`<button class="opt" data-k="${k}"><span class="ol">${LT[k]}</span><span>${t}</span></button>`).join('')}</div>`;

/* ---------- soru: yanlışta doğru şık gösterilmez; ipucu + tekrar; puan yalnızca ilk denemede ----------
   R[key] = {t: deneme sayısı, ok: bulundu mu, f: ilk denemede doğru mu (null = henüz), w: ilk yanlış şık, to: süre doldu} */
const rec = key => R[key] || (R[key]={t:0, ok:false, f:null, w:null, to:false});
const sid = key => 'q_'+key.replace(/[^\w]/g,'_');
function askQ(box,key,Q,o={}){ if(!box) return; if(Q.steps) return askSteps(box,key,Q,o); if(Q.tri) return triQ(box,key,Q,o); const r=rec(key), id=sid(key);
  const top = o.exam
    ? `<span class="tag" style="color:#fff;background:${o.c||'#0891b2'}">${o.tag}</span>${o.extra||''}${Q.fig||''}<div class="qrow tyt" style="margin-top:4px">${o.no?`<span class="qn" style="background:${o.c}">${o.no}</span>`:''}<div>${fmtQ(Q.q)}</div></div>${optsHTML(Q.o,Q.cols,id)}`
    : `${o.tag?`<span class="tag" style="color:#fff;background:${o.c||'#7c3aed'}">${o.tag}</span>`:''}<div class="qrow"><span class="qn" style="background:${o.c||'#7c3aed'}">?</span><div>${Q.q}</div></div>${btns(Q.o,id)}`;
  box.innerHTML = `<div class="qb2">${top}<div class="fb" id="fb_${id}" aria-live="polite"></div><div id="x_${id}"></div></div>`;
  const bs=[...box.querySelectorAll('#'+id+' button')], fb=box.querySelector('#fb_'+id), x=box.querySelector('#x_'+id);
  const win=()=>{ bs.forEach(b=>{ b.disabled=true; if(+b.dataset.k===Q.a) b.classList.add('right'); else if(!b.classList.contains('wrong')) b.classList.add('dim'); });
    fb.className='fb ok'; fb.textContent=r.f?T.okFirst:T.okLater; if(Q.ex) x.innerHTML=`<div class="idea" style="margin-top:10px"><span class="bulb">💡</span><span>${Q.ex}</span></div>`; };
  if(r.ok){ win(); return; }
  if(r.to){ fb.className='fb no'; fb.textContent=T.timeUp; }
  bs.forEach(b=>b.onclick=()=>{ if(r.ok) return; const k=+b.dataset.k; r.t++;
    if(k===Q.a){ r.ok=true; if(r.f===null) r.f=true;
      if(r.f){ const g=o.bonus?20:10; if(o.bonus) bonus+=g; else pts+=g; popText('+'+g+(o.bonus?' 💎':'')); }
      win(); hud(); if(o.onDone) o.onDone(); return; }
    if(r.f===null){ r.f=false; r.w=k; if(o.code) markWrong(typeof o.code==='function'?o.code(k):o.code,Q,k); }
    b.disabled=true; b.classList.add('wrong'); const h=Q.mis&&Q.mis[k];
    fb.className='fb no'; fb.innerHTML=T.tryAgain+(h?`<div class="mis">${T.hint}${h}</div>`:''); hud(); }); }

function askSteps(box,key,Q,o){ const S=Q.steps, sk=sid(key);
  box.innerHTML=`<div class="qb2">${o.tag?`<span class="tag" style="color:#fff;background:${o.c||'#7c3aed'}">${o.tag}</span>`:''}${o.extra||''}${Q.fig||''}<div class="qrow tyt" style="margin-top:4px">${o.no?`<span class="qn" style="background:${o.c}">${o.no}</span>`:''}<div>${Q.q}</div></div>${S.map((_,i)=>`<div id="${sk}_s${i}"></div>`).join('')}</div>`;
  const show=i=>{ if(i>=S.length){ const r=rec(key); if(!r.ok){ r.ok=true; r.t=S.reduce((a,_,x)=>a+rec(key+'.'+x).t,0); r.f=S.every((_,x)=>rec(key+'.'+x).f===true); hud(); if(o.onDone) o.onDone(); } return; }
    const el=G(`${sk}_s${i}`); if(!el) return;
    askQ(el,key+'.'+i,S[i],{tag:`${T.step} ${'abcdef'[i]})`,c:o.c,bonus:o.bonus,code:o.code?(typeof o.code==='function'?(k=>o.code(k)+'.'+'abcdef'[i]):o.code+'.'+'abcdef'[i]):null,onDone:()=>show(i+1)});
    if(rec(key+'.'+i).ok) show(i+1); };
  show(0); }
/* 🔺 formül üçgeni (08.12.2026): Q.tri={top,l,r,n:{harf:'ad (birim)'}} — her harfe dokununca o harfin formülü kesirli yazılır; puansız */
function triQ(box,key,Q,o){ const t=Q.tri, r=rec(key), sk=sid(key), seen={};
  const F={[t.top]:`${t.top} = ${t.l} · ${t.r}`, [t.l]:`${t.l} = ${FR(t.top,t.r)}`, [t.r]:`${t.r} = ${FR(t.top,t.l)}`}, nm=v=>t.n&&t.n[v]?` <span class="mi" style="font-size:14px">(${v}: ${t.n[v]})</span>`:'';
  box.innerHTML=`<div class="qb2"><span class="tag" style="color:#fff;background:${o.c||'#15803d'}">${o.tag||''}</span><div class="qrow"><span class="qn" style="background:${o.c||'#15803d'}">?</span><div>${Q.q||T.triQ}</div></div>
   <div class="tri"><svg viewBox="0 0 220 170"><polygon points="110,6 214,164 6,164" fill="#f0fdf4" stroke="#15803d" stroke-width="4"/><line x1="58" y1="85" x2="162" y2="85" stroke="#15803d" stroke-width="4"/><line x1="110" y1="85" x2="110" y2="164" stroke="#15803d" stroke-width="4"/></svg>
   <button data-v="${t.top}" style="left:50%;top:34%">${t.top}</button><button data-v="${t.l}" style="left:31%;top:74%">${t.l}</button><button data-v="${t.r}" style="left:69%;top:74%">${t.r}</button></div>
   <div class="trif" id="${sk}_f"></div><div class="fb" id="${sk}_fb"></div><div id="${sk}_x"></div></div>`;
  const bs=[...box.querySelectorAll('.tri button')], out=()=>{ G(sk+'_f').innerHTML=[t.top,t.l,t.r].filter(v=>seen[v]).map(v=>`<div>${F[v]}${nm(v)}</div>`).join('');
    bs.forEach(b=>b.classList.toggle('on',!!seen[b.dataset.v]));
    if([t.top,t.l,t.r].every(v=>seen[v])){ G(sk+'_fb').className='fb ok'; G(sk+'_fb').textContent=T.triDone; if(Q.ex) G(sk+'_x').innerHTML=`<div class="idea" style="margin-top:10px"><span class="bulb">💡</span><span>${Q.ex}</span></div>`;
      if(!r.ok){ r.ok=true; r.f=true; r.t=1; hud(); if(o.onDone) o.onDone(); } } };
  if(r.ok) [t.top,t.l,t.r].forEach(v=>seen[v]=1); out();
  bs.forEach(b=>b.onclick=()=>{ seen[b.dataset.v]=1; out(); }); }
/* 🔗 benzetme eşleştirme (08.12.2026): an.match=[['resimdeki parça','fizik kavramı'],…] — bir resim, bütün zor fikirler */
function matchQ(box,key,M,o){ const r=rec(key), R2=mixI(M.length); let sel=null, n=0;
  box.innerHTML=`<span class="tag" style="color:#fff;background:#ca8a04">${T.matchTag}</span><p class="mi" style="margin:6px 0 0;font-size:14px">${T.matchHelp}</p>
   <div class="mt"><div>${M.map((p,i)=>`<button data-l="${i}">${p[0]}</button>`).join('')}</div><div>${R2.map(i=>`<button data-r="${i}">${M[i][1]}</button>`).join('')}</div></div><div class="fb" id="${sid(key)}_fb"></div>`;
  const Ls=[...box.querySelectorAll('[data-l]')], Rs=[...box.querySelectorAll('[data-r]')], fb=G(sid(key)+'_fb');
  const okPair=i=>{ n++; [Ls.find(b=>+b.dataset.l===i),Rs.find(b=>+b.dataset.r===i)].forEach(b=>{ b.classList.remove('sel'); b.classList.add('ok'); b.disabled=true; b.insertAdjacentHTML('afterbegin',`<b class="n">${i+1}</b>`); });
    if(n===M.length){ fb.className='fb ok'; fb.textContent=T.matchDone; if(!r.ok){ r.ok=true; if(r.f===null) r.f=true; hud(); } if(o.onDone) o.onDone(); } };
  if(r.ok){ M.forEach((_,i)=>okPair(i)); return; }
  Ls.forEach(b=>b.onclick=()=>{ Ls.forEach(x=>x.classList.remove('sel')); sel=+b.dataset.l; b.classList.add('sel'); });
  Rs.forEach(b=>b.onclick=()=>{ if(sel===null) return; const j=+b.dataset.r; r.t++;
    if(j===sel){ okPair(j); sel=null; } else { if(r.f===null) r.f=false; markWrong(o.code||key,null,-1); b.classList.add('shake'); setTimeout(()=>b.classList.remove('shake'),400); } }); }

/* ---------- giriş ---------- */
function nameOk(save){ const n=G('sname'), c=G('sclass'), ok=n.value.trim()&&c.value.trim();
  G('enter').disabled=!ok; if(G('resume')) G('resume').disabled=!ok; who={name:n.value.trim(), cls:c.value.trim()};
  if(save){ store.set('lab_name',who.name); store.set('lab_class',who.cls); } }
function intro(){ pos=-1; drawMap(); const rule=(ic,bg,t)=>`<div class="rule"><b class="n" style="background:${bg}">${ic}</b><span>${t}</span></div>`, saved=loadP();
  const rules = CSF ? rule('📚','#0f766e',T.rAll) : HWK ? rule('📝','#e5484d',T.rAll) : TST ? rule('✏️','#0891b2',T.rAll)+rule('📋','#14213d',T.rSum(typeof SUMQ!=='undefined'))
    : rule('🤔','#7c3aed',T.rK1)+rule('💡','#ca8a04',T.rK2)+rule('🔬','#2b8fd6',T.rK3)+rule('⭐','#e8590c',T.rAll)+rule('⏱','#0891b2',T.rTimeK)+rule('🗣️','#14213d',T.rK4);
  app.innerHTML=`<div class="card intro"><div class="top"><span class="lvl" style="background:#7c3aed">${T.start}</span><h2>${TOPIC.no} ${TOPIC.name}</h2></div><div class="body">
  <div class="qrow" style="font-size:22px;font-weight:800;color:#14213d">${TOPIC.welcome}</div>
  <p>${CSF?(CSP==='full'?T.introCF:T.introCM):HWK?T.introH(EXQ.length,nLv(EXQ,0),nLv(EXQ,1),nLv(EXQ,2)):TST?T.introT(LV.length):T.introK(CH.length)}</p>
  <div class="rules">${rules}</div>
  <div class="who"><label>${T.name}<input id="sname" maxlength="60" autocomplete="off" placeholder="${T.namePh}"></label>
   <label>${T.cls}<input id="sclass" maxlength="20" autocomplete="off" placeholder="${T.clsPh}"></label></div>
  ${saved?`<button class="next" id="resume" onclick="resumePlay()" style="background:linear-gradient(135deg,#16a34a,#0891b2)">${T.resume}</button>`:''}
  <button class="next" id="enter" onclick="startPlay()" ${saved?'style="background:#64748b;box-shadow:none"':''}>${saved?T.restart:HWK?T.startHW:T.startLab}</button></div></div>`;
  const s=student(); G('sname').value=s.name; G('sclass').value=s.cls; ['sname','sclass'].forEach(id=>G(id).oninput=()=>nameOk(true)); nameOk(false); fchip(); }
function startPlay(){ resetVars(); clearP(); attempt=(+store.get('lab_attempts_'+GAME.id)||0)+1; store.set('lab_attempts_'+GAME.id,attempt); t0=Date.now(); hud(); CSF ? chapSum(CSP) : chapter(0); }
function resumePlay(){ const p=loadP(); if(!p) return startPlay(); resetVars(); ({pts,bonus,R,first,expl,SF,sumDone,rate,sugg,fbSent,wrong,misL,t0,attempt,curCh}=p);
  R=R||{}; first=first||{}; expl=expl||{}; SF=SF||{}; wrong=wrong||[]; misL=misL||[]; hud(); if(CSF) return chapSum(CSP); if(STU&&pracDone()) return STUCS&&!csOk() ? chapSum('full') : homework(); chapter(curCh||0); }

/* ---------- ilerleme ---------- */
const sumL = k => (LV[k].sum||[]).every((_,j)=>SF[k+'_'+j]);
const expOk = k => KES ? !!(rec('R'+k).ok && rec('Q'+k).ok && ptsOk(k,'I') && sumL(k)) : !!rec('Q'+k).ok;   // öğrenci dosyasında "Buna göre" sorusu yok (06.12.2026)
const sumOk = ci => (CH[ci].cards||[]).every(c=>SUMX[c].lines.every((_,j)=>SF[c+'_'+j])) && chK(ci).every(k=>ptsOk(k,'U')) && (!CH[ci].q || rec('S'+ci).ok);
const chDone = ci => chK(ci).every(expOk) && (KES ? (!CH[ci].explain || !!expl[ci]) : sumOk(ci));
const pracDone = () => CH.every((_,ci)=>chDone(ci)) && (!HASPYQ || rec('P').ok);
const ITEMS = KES ? ['labs','end'] : CSF ? [CSP==='full'?'chsF':'chsM','end'] : STUCS ? ['labs','chsF','hw','end'] : ['labs','hw','end'];
const csIds = () => HASCS ? (CHSUM.full||[]).flatMap(([g,ls],gi)=>ls.map((_,j)=>'f'+gi+'_'+j)).concat((CHSUM.main||CHSUM.lines||[]).map((_,j)=>'m'+j)) : [];
const csPartOk = part => (part==='full' ? (CHSUM.full||[]).flatMap(([g,ls],gi)=>ls.map((_,j)=>'f'+gi+'_'+j)) : (CHSUM.main||CHSUM.lines||[]).map((_,j)=>'m'+j)).every(id=>SF['c_'+id]) && csQ(part).every((_,i)=>rec(csK(part,i)).ok);
const csOk = () => !HASCS || csPartOk(STU?'full':CSP);
function drawMap(){ const m=G('map'); const nd=CH.filter((_,ci)=>chDone(ci)).length, hwd=EXQ.filter((_,i)=>rec('E'+i).ok).length;
  const PM={labs:[KES?'🔍':'✏️',KES?T.mapLabs2:T.mapPrac2,nd===CH.length,`${nd}/${CH.length}`], final:['📋',T.mapSum2,sumDone,''], chsF:['📚',T.mapChsF,HASCS&&csPartOk('full'),''], chsM:['⭐',T.mapChsM,HASCS&&csPartOk('main'),''], hw:['📝',T.mapHW2,hwd===EXQ.length,`${hwd}/${EXQ.length}`], end:['🏆',T.mapEnd2,pos===ITEMS.length-1,'']};
  m.innerHTML=ITEMS.map((t,i)=>{ const [ic,nm,dn,sub]=PM[t]; return `<button class="node big ${dn?'done':''} ${i===pos?'cur':''}" data-i="${i}" title="${nm}">${ic}<small class="lb">${i+1}. ${nm}${sub?' · '+sub:''}</small></button>`; }).join('');
  m.querySelectorAll('.node').forEach(b=>b.onclick=()=>goTo(+b.dataset.i)); }
function goTo(i){ if(!t0){ popText(T.needName); return; } clearT(); const t=ITEMS[i];
  if(t==='labs') chapter(curCh); else if(t==='chsF') chapSum('full'); else if(t==='chsM') chapSum('main'); else if(t==='hw') homework(); else end(); }
function fchip(){ let b=G('fchip'); if(!b){ b=document.createElement('button'); b.id='fchip'; b.className='fchip';
    b.onclick=()=>{ const t=app.querySelector('[data-todo="1"]'); if(t) t.scrollIntoView({behavior:'smooth',block:'start'}); }; document.body.appendChild(b); }
  const n=app.querySelectorAll('[data-todo="1"]').length; b.style.display=n?'':'none'; b.textContent=T.next(n); }
function refresh(){ drawMap(); fchip(); QSA('.ctab[data-c]').forEach(b=>{ const j=+b.dataset.c; b.querySelector('b').textContent=(chDone(j)?'✓ ':'')+CH[j].num; }); }

/* ---------- konu sayfası (Keşif ve Sınıf çalışması) ---------- */
function chapter(ci){ clearT(); Object.keys(PQT).forEach(pqStop); curCh=ci; pos=0; const C=CH[ci], ks=chK(ci), last=ci===CH.length-1; drawMap(); saveP();
  const nextBtn = !last ? T.nextTopic(CH[ci+1].num+' '+CH[ci+1].name) : KES ? T.toEnd : STUCS ? T.toChsF : T.toHW;
  app.innerHTML = (ONE?'':`<div class="ctabs">${CH.map((c,j)=>`<button class="ctab ${j===ci?'on':''}" data-c="${j}" style="--c:${c.c}"><b>${chDone(j)?'✓ ':''}${c.num}</b><span>${c.name}</span><small>${KES?T.topicLv:T.topicLvT}</small></button>`).join('')}</div>`)
   + ks.map(k=>`<div class="card" id="ex${k}" data-todo="${expOk(k)?0:1}" style="margin-top:12px"></div>`).join('')
   + (KES&&C.explain?`<div class="card" id="expl${ci}" data-todo="${expl[ci]?0:1}"></div>`:'')
   + (STU&&last&&HASPYQ?`<div class="card" id="pyqc" data-todo="${rec('P').ok?0:1}"></div>`:'')
   + (STU?`<div class="card" id="tsum${ci}" data-todo="${sumOk(ci)?0:1}"></div>`:'')
   + `<div class="card"><div class="body"><button class="next" id="pgnext">${nextBtn}</button></div></div>`;
  ks.forEach(k=>KES?buildExp(k):buildPrac(k));
  if(KES&&C.explain) explCard(ci);
  if(STU&&last&&HASPYQ) pyqCard();
  if(STU) topicSum(ci);
  app.querySelectorAll('.ctab').forEach(b=>b.onclick=()=>chapter(+b.dataset.c));
  G('pgnext').onclick=()=>{ if(!last) chapter(ci+1); else if(KES) end(); else if(STUCS) chapSum('full'); else homework(); };
  fchip(); window.scrollTo({top:0,behavior:'smooth'}); }
const expHead=k=>{ const l=LV[k]; return `<div class="top"><span class="lvl" style="background:${col(l.part)}">${ANL?T.dersLv:T.expLv} ${k+1}</span><h2>${l.title}</h2></div>`; };
const done1=k=>{ const el=G('ex'+k); if(el&&expOk(k)) el.dataset.todo='0'; refresh(); };

/* Keşif deneyi: 🤔 → 💡 BENZETME → 🔬 GERÇEK (+ aynı soru) → ✏️ kolay soru */
function buildExp(k){ const l=LV[k], a=l.an||{}, el=G('ex'+k), S=SIM[k]||{};
  el.innerHTML = expHead(k)+`
   <div class="sec2 first"><div class="sh2">${T.firstTag}</div><div class="qrow"><span class="qn" style="background:#7c3aed">?</span><div>${l.q}</div></div>${btns(l.o,'f'+k)}<div class="fb" id="ff${k}" style="color:#6d28d9"></div></div>
   ${l.an?`<div class="sec2 ana"><div class="sh2">${T.anaTitle}${a.title?' · '+a.title:''}</div>
     <div id="aq${k}"></div>${S.anaPic?`<div class="lab"><svg ${W} style="width:100%;height:auto;display:block">${S.anaPic()}</svg></div>`:''}<div id="am${k}"></div><div id="lk${k}"></div></div>`:''}
   <div class="sec2 real"><div class="sh2">${T.realTitle}</div>
     <div id="rq${k}"></div><div class="simroot" id="sr${k}"></div><div class="task" id="tr${k}" style="margin:8px 0 0">🔬 ${l.task}</div></div>
   ${PTS(k).length?`<div class="sec2 pts"><div class="sh2">${T.ptsTag}</div>${PTS(k).map((_,j)=>`<div id="ip${k}_${j}"></div>`).join('')}</div>`:''}
   ${(l.sum||[]).length?`<div class="sec2 pts" id="es${k}"><div class="sh2">${T.sumExpTag}</div><div class="sgrid">${sumCards([[SUMX[k],k]])}</div></div>`:''}
   <div class="sec2 easy"><div class="sh2">${T.easyTag} · ${STYLE_TAG}</div>${TIMED?tmrBox(k):''}<div id="pq${k}"></div></div>`;
  /* 1) ilk soru: puansız */
  const fb=[...el.querySelectorAll('#f'+k+' button')];
  const showFirst=()=>{ fb.forEach(b=>{ b.disabled=true; b.classList.toggle('pick',+b.dataset.k===first[k]); if(+b.dataset.k!==first[k]) b.classList.add('dim'); }); G('ff'+k).textContent=T.firstMsg; };
  if(first[k]!==undefined) showFirst(); else fb.forEach(b=>b.onclick=()=>{ first[k]=+b.dataset.k; saveP(); showFirst(); });
  /* 2) benzetme */
  /* 💡 benzetme = 1 resim + 1 soru (cevap resimde görülür); bağlantı cümlesi cevaptan sonra */
  const link=()=>{ const n=G('lk'+k); if(n&&a.link&&rec('A'+k).ok) n.innerHTML=`<div class="link2"><b>${T.linkTag}</b> ${a.link}</div>`; };
  if(a.match) matchQ(G('am'+k),'A'+k,a.match,{code:`Exp${k+1}-M`,onDone:link});
  else if(a.q) askQ(G('aq'+k),'A'+k,a.q,{tag:T.anaQTag,c:'#ca8a04',code:`Exp${k+1}-A`,onDone:link}); link();
  /* 3) gerçek olay + aynı soru tekrar (puanlı) */
  if(S.real){ const r=G('sr'+k); r.innerHTML=S.real.html(); S.real.init(r,{},()=>{ const t=G('tr'+k); if(t){ t.className='task ok'; t.textContent=T.expDone; } }); }
  askQ(G('rq'+k),'R'+k,{q:l.q,o:l.o,a:l.a,mis:l.mis,ex:l.pts?'':l.idea},{tag:T.againTag,c:'#1d4ed8',code:`Exp${k+1}-R`,onDone:()=>done1(k)});
  /* 3b) 💡 fikir soruları: her fikir bir soru; doğru cevaptan sonra fikir (t) görünür = etkileşimli özet */
  PTS(k).forEach((p,j)=>askQ(G(`ip${k}_${j}`),'I'+k+'_'+j,p,{tag:`${T.qPt} ${j+1}`,c:'#15803d',code:`Exp${k+1}-P${j+1}`,onDone:()=>done1(k)}));
  if((l.sum||[]).length) bindSum(G('es'+k),'Sum'+(k+1),()=>done1(k));
  /* 4) kolay soru (⏱ isteğe bağlı 1 dk) */
  askQ(G('pq'+k),'Q'+k,l.pq,{exam:true,tag:T.easyTag+' · '+STYLE_TAG,c:'#0891b2',code:`Exp${k+1}-Q`,onDone:()=>{ pqStop(k,true); done1(k); }});
  if(TIMED) tmrSetup(k); }
/* Sınıf çalışması: deneysiz — aynı soru + kolay soru */
function buildPrac(k){ const l=LV[k], el=G('ex'+k);
  el.innerHTML=expHead(k)+(ANL&&l.ders?`<div class="body">${dersHTML(k)}</div><div class="sh2" style="margin:4px 16px 0">${T.dersQ}</div>`:'')+`<div class="body"><div id="pq${k}"></div></div>`
   +(l.hq?`<details class="gem2"><summary>${T.hardBox}</summary><div><p class="mi" style="margin:0 0 4px;font-size:13.5px">${T.hardNote}</p><div id="hqb${k}"></div></div></details>`:'');
  if(l.hq) askQ(G('hqb'+k),'H'+k,l.hq,{exam:true,tag:T.hardTag+' · '+STYLE_TAG,c:'#be123c',bonus:true,code:`Exp${k+1}-H`,onDone:refresh});
  askQ(G('pq'+k),'Q'+k,l.pq,{exam:true,tag:T.easyTag+' · '+STYLE_TAG,c:'#0891b2',code:`Exp${k+1}-Q`,onDone:()=>done1(k)});
  const S=SIM[k]||{}, d=G('ds'+k); if(ANL&&d&&S.real){ d.innerHTML=S.real.html(); S.real.init(d,{},()=>{}); } }

/* ⏱ 1 dk (yalnızca Keşif kolay sorusu): isteğe bağlı; bitince cevap GÖSTERİLMEZ, soru açık kalır, puan yok */
const PQT={};
const tmrBox=k=>`<div class="tmr tshared"><button class="act tgo" id="tg${k}">${T.tStart(PQ_SEC)}</button><div class="tbar"><div id="tf${k}"></div></div><span class="tnum" id="tn${k}">${T.tFmt(PQ_SEC)}</span></div><div class="fb" id="tm${k}" style="color:#0891b2">${T.tPress2}</div>`;
function pqStop(k,answered){ if(PQT[k]){ clearInterval(PQT[k]); PQT[k]=null; } if(answered){ const g=G('tg'+k); if(g){ g.disabled=true; g.textContent=T.tAns; } } }
function tmrSetup(k){ const go=G('tg'+k), r=rec('Q'+k); if(!go) return; if(r.ok||r.to){ go.disabled=true; go.textContent=r.ok?T.tAns:T.tUp; G('tm'+k).textContent=''; return; }
  go.onclick=()=>{ const end=Date.now()+PQ_SEC*1000; go.disabled=true; go.textContent=T.tRun; G('tm'+k).textContent='';
    const tick=()=>{ const f=G('tf'+k), n=G('tn'+k); if(!f||!n) return pqStop(k); const left=Math.max(0,end-Date.now()), s=Math.ceil(left/1000);
      f.style.width=(left/(PQ_SEC*1000)*100)+'%'; n.textContent=T.tFmt(s); const low=s<=10; f.classList.toggle('low',low); n.classList.toggle('low',low);
      if(left<=0){ pqStop(k); go.textContent=T.tUp; if(!r.ok){ r.to=true; if(r.f===null){ r.f=false; markWrong(`Exp${k+1}-Q⏰`,null,-1); }
        const fbq=G('fb_'+sid('Q'+k)); if(fbq){ fbq.className='fb no'; fbq.textContent=T.timeUp; } hud(); } } };
    tick(); PQT[k]=setInterval(tick,100); }; }

/* 🗣️ Arkadaşlarınıza anlatın */
function explCard(ci){ const E=CH[ci].explain, el=G('expl'+ci);
  el.innerHTML=`<div class="top"><span class="lvl" style="background:#14213d">🗣️</span><h2>${T.explTitle}</h2></div><div class="body">
    <div class="qrow" style="font-weight:700">${E.p}</div><div class="mi" style="margin-top:8px">${T.explWords}</div><div class="expl2">${E.w.map(w=>`<span>${w}</span>`).join('')}</div>
    <button class="next" id="eb${ci}" ${expl[ci]?'disabled':''}>${expl[ci]?T.explDone:T.explBtn}</button></div>`;
  G('eb'+ci).onclick=()=>{ expl[ci]=true; el.dataset.todo='0'; const b=G('eb'+ci); b.disabled=true; b.textContent=T.explDone; confetti(30); hud(); refresh(); }; }
/* 📌 çıkmış soru ikizi (Sınıf çalışması) */
function pyqCard(){ const P=PYQ, s=P.src||{}, el=G('pyqc');
  el.innerHTML=`<div class="top"><span class="lvl" style="background:#1d4ed8">📌</span><h2>${T.pyqTitle}</h2></div><div class="body"><div class="mi" style="font-size:13px">${T.pyqNote}</div><div id="pyqb"></div>${s.url?`<a class="pyql" href="${s.url}" target="_blank" rel="noopener">${T.pyqLink(s)}</a>`:''}</div>`;
  askQ(G('pyqb'),'P',P,{exam:true,tag:T.pyqTag(s),c:'#1d4ed8',code:'PastQ',onDone:()=>{ el.dataset.todo='0'; refresh(); }}); }

/* ---------- 📋 Özet (yalnızca Sınıf çalışması) ---------- */
const sumCards=list=>list.map(([c,k])=>`<div class="scard" style="--c:${c.c}"><div class="sh"><span class="sn">${k+1}</span><b>${c.t}</b></div>
  ${c.pic?`<svg viewBox="0 0 200 115" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">${c.pic}</svg>`:''}
  ${c.lines.map((ln,j)=>`<div class="sline" id="sl${k}_${j}"><span>${ln[0]}</span> <span class="blank">?</span><div class="sopts">${ln[1].map((o,q)=>`<button data-k="${k}" data-j="${j}" data-q="${q}">${o}</button>`).join('')}</div></div>`).join('')}</div>`).join('');
/* 📋 özet kartı satırları: doğru seçenek boşluğa yazılır (Keşif deney özeti + öğrenci konu özeti ortak) */
function bindSum(root,codeP,onAny){ if(!root) return; root.querySelectorAll('.sline').forEach(row=>{ const [k,j]=row.id.slice(2).split('_').map(Number), ln=SUMX[k].lines[j]; if(SF[k+'_'+j]){ row.classList.add('ok'); row.querySelector('.blank').innerHTML=ln[1][ln[2]]; } });
  root.querySelectorAll('.sopts button').forEach(b=>b.onclick=()=>{ const k=+b.dataset.k, j=+b.dataset.j, q=+b.dataset.q, ln=SUMX[k].lines[j], row=G(`sl${k}_${j}`);
    if(row.classList.contains('ok')) return;
    if(q!==ln[2]){ b.classList.add('no'); b.disabled=true; const code=codeP+'.'+(j+1); if(!wrong.includes(code)) wrong.push(code); hud(); return; }
    row.classList.add('ok'); row.querySelector('.blank').innerHTML=ln[1][q]; SF[k+'_'+j]=true; hud(); onAny(); }); }
function topicSum(ci){ const C=CH[ci], el=G('tsum'+ci), cards=C.cards||[]; const n=cards.reduce((a,k)=>a+SUMX[k].lines.length,0);
  /* fikir noktalı konu (08.12.2026): konu özeti = deneylerin fikir soruları + kısa özet kartları (ayrıca SUMM yazılmaz) */
  const PP=chK(ci).flatMap(k=>PTS(k).map((p,j)=>[k,j,p]));
  if(PP.length){ const fin=()=>{ if(sumOk(ci)){ el.dataset.todo='0'; hud(); refresh(); } };
    el.innerHTML=`<div class="top"><span class="lvl" style="background:#14213d">${T.sumTopic}</span><h2>${C.num} ${C.name}${T.ideas}</h2></div><div class="body"><p class="mi">${T.sumIntroP(PP.length)}</p>${PP.map(([k,j])=>`<div id="up${k}_${j}"></div>`).join('')}${cards.length?`<p class="mi" style="margin-top:14px">${T.sumIntro(n)}</p><div class="sgrid" id="tsg${ci}">${sumCards(cards.map(k=>[SUMX[k],k]))}</div>`:''}<div id="sq${ci}"></div></div>`;
    PP.forEach(([k,j,p],x)=>askQ(G(`up${k}_${j}`),'U'+k+'_'+j,p,{tag:`${T.qPt} ${x+1}`,c:'#15803d',code:`Sum${ci+1}.${x+1}`,onDone:fin}));
    bindSum(G('tsg'+ci),'Sum'+(ci+1),fin);
    if(C.q) askQ(G('sq'+ci),'S'+ci,C.q,{exam:true,tag:T.sumqTag+' · '+STYLE_TAG,c:'#e8590c',code:'SumQ'+(ci+1),onDone:fin}); return; }
  if(false){ const P=chK(ci).flatMap(k=>PTS(k).map((p,j)=>[k,j,p])), fin=()=>{ if(sumOk(ci)){ el.dataset.todo='0'; hud(); refresh(); } };
    el.innerHTML=`<div class="top"><span class="lvl" style="background:#14213d">${T.sumTopic}</span><h2>${C.num} ${C.name}${T.ideas}</h2></div><div class="body"><p class="mi">${T.sumIntroP(P.length)}</p>${P.map(([k,j])=>`<div id="up${k}_${j}"></div>`).join('')}<div id="sq${ci}"></div></div>`;
    P.forEach(([k,j,p],x)=>askQ(G(`up${k}_${j}`),'U'+k+'_'+j,p,{tag:`${T.qPt} ${x+1}`,c:'#15803d',code:`Sum${ci+1}.${x+1}`,onDone:fin}));
    if(C.q) askQ(G('sq'+ci),'S'+ci,C.q,{exam:true,tag:T.sumqTag+' · '+STYLE_TAG,c:'#e8590c',code:'SumQ'+(ci+1),onDone:fin}); return; }
  el.innerHTML=`<div class="top"><span class="lvl" style="background:#14213d">${T.sumTopic}</span><h2>${C.num} ${C.name}${T.ideas}</h2></div><div class="body">
   <p class="mi">${T.sumIntro(n)}</p><div class="sbar"><div id="sfill${ci}"></div></div><div class="sgrid">${sumCards(cards.map(k=>[SUMX[k],k]))}</div><div id="sq${ci}"></div></div>`;
  const got=()=>cards.reduce((a,k)=>a+SUMX[k].lines.filter((_,j)=>SF[k+'_'+j]).length,0), bar=()=>{ G('sfill'+ci).style.width=(n?got()/n*100:100)+'%'; };
  const fin=()=>{ if(sumOk(ci)){ el.dataset.todo='0'; hud(); refresh(); } };
  cards.forEach(k=>SUMX[k].lines.forEach((ln,j)=>{ if(SF[k+'_'+j]){ const row=G(`sl${k}_${j}`); row.classList.add('ok'); row.querySelector('.blank').textContent=ln[1][ln[2]]; } })); bar();
  el.querySelectorAll('.sopts button').forEach(b=>b.onclick=()=>{ const k=+b.dataset.k, j=+b.dataset.j, q=+b.dataset.q, ln=SUMX[k].lines[j], row=G(`sl${k}_${j}`);
    if(row.classList.contains('ok')) return;
    if(q!==ln[2]){ b.classList.add('no'); b.disabled=true; const code='Sum'+(k+1)+'.'+(j+1); if(!wrong.includes(code)) wrong.push(code); hud(); return; }
    row.classList.add('ok'); row.querySelector('.blank').textContent=ln[1][q]; SF[k+'_'+j]=true; bar(); hud(); fin(); });
  if(C.q) askQ(G('sq'+ci),'S'+ci,C.q,{exam:true,tag:T.sumqTag+' · '+STYLE_TAG,c:'#e8590c',code:'SumQ'+(ci+1),onDone:fin}); }

/* ---------- 📚 Bölüm özeti (öğrenci dosyası, son konudan sonra): konu özetlerini TEKRARLAMAZ — konular arası büyük resim zinciri + en az soruyla bütün fikirler ---------- */
/* 2 sayfa (06.12.2026): 'full' = bölümün bütün fikirleri · 'main' = en önemli fikirler + bölüm özet soruları */
function chapSum(part){ part=part||(csPartOk('full')?'main':'full'); clearT(); pos=ITEMS.indexOf(part==='full'?'chsF':'chsM'); drawMap();
  const L=part==='full' ? (CHSUM.full||[]).flatMap(([g,ls],gi)=>ls.map((ln,j)=>({id:'f'+gi+'_'+j,ln}))) : (CHSUM.main||CHSUM.lines||[]).map((ln,j)=>({id:'m'+j,ln})), n=L.length, QS=csQ(part);
  const row=(x,cls='')=>`<div class="sline ${cls}" id="cl_${x.id}"><span>${x.ln[0]}</span> <span class="blank">?</span><div class="sopts">${x.ln[1].map((o,q)=>`<button data-id="${x.id}" data-q="${q}">${o}</button>`).join('')}</div></div>`;
  const body = part==='full'
    ? CHSUM.full.map(([g,ls],gi)=>`<div class="chs-g" style="--c:#0f766e"><b>${g}</b>${ls.map((ln,j)=>row({id:'f'+gi+'_'+j,ln})).join('')}</div>`).join('')
    : `<div class="chain" style="--c:#b45309">${L.map((x,j)=>`${j?'<div class="chA">⬇</div>':''}${row(x,'chR')}`).join('')}</div>`;
  app.innerHTML=`<div class="card"><div class="top"><span class="lvl" style="background:${part==='full'?'#0f766e':'#b45309'}">${T.chsTitle}</span><h2>${part==='full'?T.chsFull:T.chsMain}</h2></div><div class="body">
   <p class="mi">${part==='full'?T.chsIntroF(n):T.chsIntroM(n)}</p><div class="sbar"><div id="cfill"></div></div>${body}</div></div>`
   + QS.map((_,i)=>`<div class="card" id="cq${i}" data-todo="${rec(csK(part,i)).ok?0:1}"><div class="body" id="cqb${i}"></div></div>`).join('')
   + `<div class="card"><div class="body"><button class="next" id="cgo">${STU?T.toHW:T.toEnd2}</button></div></div>`;
  const bar=()=>{ G('cfill').style.width=(L.filter(x=>SF['c_'+x.id]).length/n*100)+'%'; };
  L.forEach(x=>{ if(SF['c_'+x.id]){ const r=G('cl_'+x.id); r.classList.add('ok'); r.querySelector('.blank').textContent=x.ln[1][x.ln[2]]; } }); bar();
  app.querySelectorAll('.sline .sopts button').forEach(b=>b.onclick=()=>{ const id=b.dataset.id, q=+b.dataset.q, ln=L.find(x=>x.id===id).ln, r=G('cl_'+id);
    if(r.classList.contains('ok')) return;
    if(q!==ln[2]){ b.classList.add('no'); b.disabled=true; const code='ChSum-'+id; if(!wrong.includes(code)) wrong.push(code); hud(); return; }
    r.classList.add('ok'); r.querySelector('.blank').textContent=ln[1][q]; SF['c_'+id]=true; bar(); hud(); refresh(); });
  QS.forEach((Q,i)=>askQ(G('cqb'+i),csK(part,i),Q,{exam:true,no:i+1,c:part==='full'?'#0f766e':'#b45309',tag:T.chsQTag+' · '+STYLE_TAG,code:'ChSumQ-'+csK(part,i),onDone:()=>{ G('cq'+i).dataset.todo='0'; refresh(); }}));
  G('cgo').onclick=STU?()=>homework():end; fchip(); window.scrollTo({top:0,behavior:'smooth'}); }

/* ---------- 📝 Ödev (tek set: kolay → orta → zor) ---------- */
function homework(ci){ clearT(); pos=ITEMS.indexOf('hw'); drawMap();
  if(ci===undefined) ci=HWT ? Math.max(0,CH.findIndex((_,c)=>!hwDone(c))) : 0;
  const L=hwOf(ci), n=L.length, last=!HWT||ci===CH.length-1;
  app.innerHTML=(HWT?`<div class="ctabs">${CH.map((c,j)=>`<button class="ctab ${j===ci?'on':''}" data-h="${j}" style="--c:${c.c}"><b>${hwDone(j)?'✓ ':''}${c.num}</b><span>${c.name}</span><small>${T.mapHW2} · ${hwOf(j).filter(([,i])=>rec('E'+i).ok).length}/${hwOf(j).length}</small></button>`).join('')}</div>`:'')
   +`<div class="card" style="margin-top:${HWT?12:0}px"><div class="top"><span class="lvl" style="background:#e5484d">${T.hwTitle}</span><h2>${HWT?CH[ci].num+' '+CH[ci].name:TOPIC.no+' '+TOPIC.name} · ${n}${T.qWord}</h2></div><div class="body"><p class="mi">${T.hwIntro}</p></div></div>`
   + L.map(([e,i],x)=>`<div class="card" id="eq${i}" data-todo="${rec('E'+i).ok?0:1}"><div class="body" id="eb${i}"></div></div>`).join('')
   + `<div class="card"><div class="body"><button class="next" id="enb">${last?T.toEnd2:T.nextHW(CH[ci+1].num+' '+CH[ci+1].name)}</button></div></div>`;
  L.forEach(([e,i],x)=>askQ(G('eb'+i),'E'+i,e,{exam:true,no:x+1,c:e.c,tag:e.lvl+' · '+STYLE_TAG,extra:e.rev?`<span class="tag" style="color:#fff;background:#64748b;margin-left:6px">${T.rev} · ${e.rev}</span>`:'',
    code:k=>'E'+(i+1)+'='+LT[k],onDone:()=>{ G('eq'+i).dataset.todo='0'; refresh(); QSA('[data-h]').forEach(b=>{ const j=+b.dataset.h; b.querySelector('b').textContent=(hwDone(j)?'✓ ':'')+CH[j].num; b.querySelector('small').textContent=T.mapHW2+' · '+hwOf(j).filter(([,i])=>rec('E'+i).ok).length+'/'+hwOf(j).length; }); }}));
  app.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>homework(+b.dataset.h));
  G('enb').onclick=()=>last?end():homework(ci+1); fchip(); window.scrollTo({top:0,behavior:'smooth'}); }

/* ---------- sonuç: sayım + ⭐ değerlendirme + rapor ---------- */
function scored(){ const L=[]; // [key, başlık, soru, renk]
  { if(!CSF) LV.forEach((l,k)=>{ if(KES&&l.an&&l.an.q) L.push(['A'+k,`${T.exp} ${k+1} · ${T.qAna}`,l.an.q,'#ca8a04']);
      if(KES) L.push(['R'+k,`${T.exp} ${k+1} · ${T.qReal}`,{q:l.q,o:l.o,a:l.a,mis:l.mis,ex:l.idea},'#1d4ed8']);
      PTS(k).forEach((p,j)=>{ if(!p.tri) L.push([(KES?'I':'U')+k+'_'+j,`${T.exp} ${k+1} · ${T.qPt} ${j+1}`,p,'#15803d']); }); L.push(['Q'+k,`${T.exp} ${k+1} · ${T.qEasy}`,l.pq,'#0891b2']); });
    if(STU) CH.forEach((c,ci)=>{ if(c.q) L.push(['S'+ci,`${T.qSum} · ${c.num}`,c.q,'#e8590c']); }); if(HASPYQ) L.push(['P',T.pyqTitle,PYQ,'#1d4ed8']); if(HASCS) [STU?'full':CSP].forEach(pt=>csQ(pt).forEach((Q,i)=>L.push([csK(pt,i),`${T.qChs} · ${pt==='full'?T.mapChsF:T.mapChsM} ${i+1}`,Q,'#0f766e'])));
    if(STU) EXQ.forEach((e,i)=>L.push(['E'+i,`${T.qHW} ${i+1} · ${e.lvl}`,e,e.c])); }
  return L; }
const hardL=()=>STU?LV.map((l,k)=>l.hq?['H'+k,`${T.exp} ${k+1} · ${T.qHard}`,l.hq,'#be123c']:null).filter(Boolean):[];
const cnt=()=>{ const L=scored(), H=hardL(); return {n:L.length, g:L.filter(([k])=>R[k]&&R[k].f===true).length, d:L.filter(([k])=>R[k]&&R[k].ok).length,
  hn:H.length, hg:H.filter(([k])=>R[k]&&R[k].f===true).length, en:KES?CH.filter(c=>c.explain).length:0, eg:KES?CH.filter((c,ci)=>c.explain&&expl[ci]).length:0,
  tries:L.reduce((a,[k])=>a+(R[k]?R[k].t:0),0)}; };
function notDone(){ const a=scored().filter(([k])=>!(R[k]&&R[k].ok)).map(([,t])=>t); if(STU) CH.forEach((c,ci)=>{ if(!sumOk(ci)) a.push('Summary '+c.num); }); if(HASCS&&!csOk()) a.push('Chapter summary'); if(KES) CH.forEach((c,ci)=>{ if(c.explain&&!expl[ci]) a.push('Explain '+c.num); }); return a.join(', '); }
function buildPayload(){ const s=student(), c=cnt();
  return {curriculum:GAME.curriculum, game:GAME.title, name:s.name, cls:s.cls, attempt, minutes:Math.max(1,Math.round((Date.now()-t0)/60000)),
    stars:c.hn?`💎 ${c.hg}/${c.hn}`:'-', points:pts, finalCheck:`First try ${c.g}/${c.n} · Tries ${c.tries}`+(c.en?` · Explained ${c.eg}/${c.en}`:''),
    exam:STU&&EXQ.length?`${EXQ.filter((_,i)=>R['E'+i]&&R['E'+i].f===true).length}/${EXQ.length}`:'-', skipped:notDone(), wrong:wrong.join(', '), misconceptions:[...new Set(misL.map(m=>m.txt))].join(' | '),
    rating:rate||'', suggestion:sugg||''}; }
function sendResults(){ const url=resultsUrl(); if(!url) return Promise.resolve(null);
  const ctl=('AbortController' in window)?new AbortController():null; let tm; const to=new Promise(r=>{ tm=setTimeout(()=>{ ctl&&ctl.abort(); r(false); },8000); });
  const send=fetch(url,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(buildPayload()),signal:ctl?ctl.signal:undefined}).then(r=>r.ok?r.text():'').then(t=>t.trim()==='ok',()=>false);
  return Promise.race([send,to]).finally(()=>clearTimeout(tm)); }
function end(){ pdfReset(); clearT(); pos=ITEMS.length-1; drawMap(); const c=cnt(), pct=c.n?c.g/c.n:0;
  const title=pct>=.85?T.tMaster(TOPIC.badge):pct>=.6?T.tExplorer(TOPIC.badge):T.tYoung, medal=pct>=.85?'#f6c453':pct>=.6?'#cbd5e1':'#d97706';
  app.innerHTML=`<div class="card end"><div class="body">
   <svg class="badge" viewBox="0 0 150 150"><path d="M45 92 L30 145 L55 132 L68 148 L75 100 Z M105 92 L120 145 L95 132 L82 148 L75 100 Z" fill="#e8590c"/>
   <circle cx="75" cy="70" r="56" fill="${medal}" stroke="#14213d" stroke-width="5"/><circle cx="75" cy="70" r="42" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="5 5"/><text x="75" y="86" font-size="44" text-anchor="middle">${TOPIC.icon}</text></svg>
   <h2>${title}!</h2><div class="sub">${[`⭐ ${pts}${T.pts}`, T.endFirst(c.g,c.n), c.hn?T.endBonus(c.hg,c.hn):'', c.en?T.endExpl(c.eg,c.en):''].filter(Boolean).join(' · ')}</div>
   <div class="fbk2" id="fbk"></div>
   ${STU?`<div class="sendbox no-pdf">${pdfBoxHTML()}</div>`:''}
   ${!CSF?`<div style="margin-top:14px;font-weight:800;font-size:14px;letter-spacing:1.5px;color:#64748b">${T.mainIdeas}</div>${LV.map((l,k)=>`<div class="li"><span class="d" style="background:${col(l.part)}">${k+1}</span><span>${l.idea}</span></div>`).join('')}`:''}
   <button class="next" onclick="resetAll()">${T.again}</button></div></div>`;
  fbBox(); confetti(120); fchip(); window.scrollTo({top:0,behavior:'smooth'}); saveP(); sendResults(); }
/* ⭐ değerlendirme + öneri: düğme yok — seçilen yıldız ve yazılan öneri raporlara doğrudan eklenir */
function fbBox(){ const el=G('fbk');
  el.innerHTML=`<b>${T.rateTitle}</b><div class="mi" style="margin-top:4px">${T.rateNote}</div><div class="rate2">${[1,2,3,4,5].map(i=>`<button data-r="${i}" class="${i<=rate?'on':''}">⭐</button>`).join('')}</div>
   <textarea id="sugg" maxlength="500" placeholder="${T.suggPh}">${sugg}</textarea><div class="fb ok" id="rmsg">${rate||sugg?T.rateThanks:''}</div>`;
  const upd=()=>{ pdfReset(); saveP(); G('rmsg').textContent=rate||sugg?T.rateThanks:''; };
  el.querySelectorAll('.rate2 button').forEach(b=>b.onclick=()=>{ rate=+b.dataset.r; el.querySelectorAll('.rate2 button').forEach(x=>x.classList.toggle('on',+x.dataset.r<=rate)); upd(); });
  G('sugg').oninput=e=>{ sugg=e.target.value; upd(); }; }

/* ---------- rapor (report.js'teki PDF / WhatsApp düğmeleri bunları kullanır) ---------- */
/* ---------- 📊 öğrenci raporu (06.12.2026) ----------
   reportDOM('sum')  = yalnızca rapor (WhatsApp'a gönderilen PDF)
   reportDOM('full') = 1. sayfa rapor + bütün çalışma ayrıntılı (indirilen PDF) */
const stat=keys=>{ const r=keys.map(k=>R[k]); return {n:keys.length, f:r.filter(x=>x&&x.f===true).length, d:r.filter(x=>x&&x.ok).length, t:r.reduce((a,x)=>a+(x?x.t:0),0)}; };
function repRows(){ const rows=[];   // [grup, başlık, anahtarlar]
  if(KES){ LV.forEach((l,k)=>rows.push([T.rRowExp,`${k+1}. ${l.title}`,[...(l.an&&l.an.q?['A'+k]:[]),'R'+k,...PTS(k).map((_,j)=>'I'+k+'_'+j),'Q'+k]])); return rows; }
  if(CSF){ rows.push([T.rRowChs,T.chsMain,csQ(CSP).map((_,i)=>csK(CSP,i))]); return rows; }
  CH.forEach((c,ci)=>{ const ks=chK(ci), g=`${c.num} ${c.name}`;
    rows.push([g,T.rRowClass,ks.map(k=>'Q'+k)]);
    if(ks.some(k=>LV[k].hq)) rows.push([g,T.rRowHard,ks.filter(k=>LV[k].hq).map(k=>'H'+k),true]);
    if(ks.some(k=>PTS(k).length)) rows.push([g,T.rRowPts,ks.flatMap(k=>PTS(k).map((_,j)=>'U'+k+'_'+j))]);
    if(c.q) rows.push([g,T.rRowSum,['S'+ci]]);
    if(EXQ.length) T.lv.forEach((lv,li)=>{ const ks2=hwOf(ci).filter(([e])=>e.lvl===lv).map(([,i])=>'E'+i); if(ks2.length) rows.push([g,`${T.rRowHW} · ${lv}`,ks2]); }); });
  if(HASCS) rows.push([T.rRowChs,T.chsFull,csQ('full').map((_,i)=>csK('full',i))]);
  if(HASPYQ) rows.push([T.rRowChs,T.pyqTitle,['P']]);
  return rows; }
function repHTML(){ const s=student(), p=buildPayload(), c=cnt(), rows=repRows();
  const pc=c.n?Math.round(c.g/c.n*100):0, col3=v=>v>=85?'#16a34a':v>=60?'#d97706':'#e5484d';
  const tile=(big,small,cl)=>`<div style="flex:1;min-width:170px;background:#fff;border:2px solid #e2e8f0;border-radius:14px;padding:12px 14px;text-align:center"><div style="font-size:30px;font-weight:800;color:${cl}">${big}</div><div style="font-size:15px;color:#475569;font-weight:700">${small}</div></div>`;
  const bar=(v,cl)=>`<div style="height:12px;background:#e2e8f0;border-radius:8px;overflow:hidden"><div style="height:100%;width:${v}%;background:${cl}"></div></div>`;
  let lastG='', tr='';
  rows.forEach(([g,lab,keys,bonusRow])=>{ const st=stat(keys), v=st.n?Math.round(st.f/st.n*100):0, notd=st.d<st.n;
    if(g!==lastG){ tr+=`<tr><td colspan="4" style="padding:10px 8px 4px;font-weight:800;color:#14213d;font-size:17px">${g}</td></tr>`; lastG=g; }
    tr+=`<tr style="border-top:1px solid #e2e8f0"><td style="padding:6px 8px">${bonusRow?'💎 ':''}${lab}</td><td style="padding:6px 8px;width:110px;font-weight:800;color:${col3(v)}">${st.f} / ${st.n}</td><td style="padding:6px 8px;width:220px">${bar(v,col3(v))}</td><td style="padding:6px 8px;width:150px;color:#64748b">${notd?`<b style="color:#e5484d">${T.rNotDone}</b>`:`${T.rTries}: ${st.t}`}</td></tr>`; });
  /* güçlü / tekrar: her deney (fikir) ve her konunun ödevi */
  const good=[], weak=[];
  if(!CSF) LV.forEach((l,k)=>{ const keys=KES?['R'+k,'Q'+k]:['Q'+k], st=stat(keys); if(!st.d) return; (st.f===st.n?good:weak).push(l.title); });
  if(STU&&HWT) CH.forEach((c,ci)=>{ const st=stat(hwOf(ci).map(([,i])=>'E'+i)); if(st.d&&st.f/st.n<.6) weak.push(`${T.rRowHW}: ${c.name}`); });
  const ML=[...new Set(misL.map(m=>m.txt))];
  const advice = pc>=85?T.rAdv1:pc>=60?T.rAdv2:T.rAdv3;
  return `<div class="pblk" style="padding:22px 26px;margin:0 0 10px;background:#f8fafc;border:3px solid #14213d;border-radius:16px;font-size:17px;line-height:1.5">
   <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px"><div><div style="font-size:14px;font-weight:800;letter-spacing:3px;color:#2b8fd6">BURAK ACADEMY · ${T.rRepTitle}</div><div style="font-size:25px;font-weight:800;color:#14213d">${esc(GAME.title)}</div></div><div style="font-size:44px">${TOPIC.icon}</div></div>
   <div style="margin-top:6px">${T.rName}: <b>${esc(s.name)}</b> · ${T.rCls}: <b>${esc(s.cls)}</b> · ${T.rDate}: <b>${new Date().toLocaleDateString(T.locale)}</b> · ${T.rTry}: <b>${p.attempt}</b> · ${T.rTime}: <b>${p.minutes} ${T.min}</b></div>
   <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px">${tile(pc+'%',T.rFirst+` (${c.g}/${c.n})`,col3(pc))}${tile('⭐ '+pts,T.rPts,'#e8590c')}${c.hn?tile(c.hg+'/'+c.hn,T.rBonus,'#be123c'):''}${c.en?tile(c.eg+'/'+c.en,T.rExpl,'#14213d'):''}${tile(c.tries,T.rTries,'#475569')}</div>
   <div style="margin-top:14px;font-weight:800;color:#14213d">${T.rTable}</div>
   <table style="width:100%;border-collapse:collapse;margin-top:4px;font-size:16px">${tr}</table>
   <div style="display:flex;gap:10px;margin-top:14px;flex-wrap:wrap">
    <div style="flex:1;min-width:280px;background:#ecfdf3;border:2px solid #86efac;border-radius:12px;padding:10px 14px"><b style="color:#166534">${T.rGood}</b>${good.length?good.map(t=>`<div>✓ ${t}</div>`).join(''):`<div style="color:#64748b">—</div>`}</div>
    <div style="flex:1;min-width:280px;background:#fef2f2;border:2px solid #fca5a5;border-radius:12px;padding:10px 14px"><b style="color:#991b1b">${T.rWeak}</b>${weak.length?weak.map(t=>`<div>↻ ${t}</div>`).join(''):`<div style="color:#64748b">—</div>`}</div></div>
   ${ML.length?`<div style="margin-top:10px;background:#fff7ed;border:2px solid #fdba74;border-radius:12px;padding:10px 14px"><b style="color:#9a3412">${T.rHardPts}</b>${ML.map(t=>`<div>• ${t}</div>`).join('')}</div>`:''}
   ${p.skipped?`<div style="margin-top:10px;color:#e5484d"><b>${T.rSkipped}</b>${esc(p.skipped)}</div>`:''}
   <div style="margin-top:10px;background:#eff6ff;border:2px solid #93c5fd;border-radius:12px;padding:10px 14px"><b style="color:#1d4ed8">${T.rAdvT}</b> ${advice}${weak.length?' '+T.rAdvWeak(weak.length):''}</div>
   <div style="margin-top:10px;background:#f5f3ff;border:2px solid #c4b5fd;border-radius:12px;padding:10px 14px"><b style="color:#6d28d9">${T.rRate}:</b> ${rate?'⭐'.repeat(rate)+` (${rate}/5)`:'—'}${sugg?`<div><b>${T.rSugg}:</b> ${esc(sugg)}</div>`:''}</div>
  </div>`; }
function reportDOM(mode){ const box=document.createElement('div');
  box.id='pdfsrc'; box.style.cssText='position:fixed;left:-12000px;top:0;width:1000px;background:#fff;font-family:Inter,system-ui,sans-serif;color:#1f2937';
  const blk=(html,bg='#fff')=>`<div class="pblk" style="padding:18px 26px;margin:0 0 10px;background:${bg};border:2px solid #e2e8f0;border-radius:14px;font-size:18px;line-height:1.5">${html}</div>`;
  const qBlock=([key,ttl,Q,cl])=>{ const r=R[key];
    const st=!r||!r.ok&&!r.t?T.rNotDone:(r.f?T.rFirstOk:T.rFirstNo)+(r.to?T.rTO:'')+` · ${T.rTries}: ${r.t}`+(r.ok?'':' · '+T.rNotDone);
    return blk(`<div style="font-weight:800;color:${cl}">${ttl}</div>${Q.fig||''}<div style="margin:6px 0">${Q.q}</div>
     ${Q.o.map((o,j)=>`<div style="padding:4px 10px;margin:3px 0;border-radius:8px;${j===Q.a?'background:#dcfce7;':r&&j===r.w?'background:#fee2e2;':''}"><b>${LT[j]})</b> ${o.split(' · ').join(' — ')} ${j===Q.a?'✔':''}${r&&j===r.w?T.rFirstWrong:''}</div>`).join('')}
     <div style="font-weight:800;margin-top:6px;color:${r&&r.f?'#16a34a':'#e5484d'}">${st}</div>
     ${r&&r.w!==null&&Q.mis&&Q.mis[r.w]?`<div style="margin-top:4px;font-weight:800;color:#9a3412">${T.misPdf}${Q.mis[r.w]}</div>`:''}
     ${Q.ex?`<div style="margin-top:6px;background:#fffbeb;border-radius:8px;padding:8px 12px;font-size:16px">💡 ${Q.ex}</div>`:''}`); };
  let h=repHTML();
  if(mode==='full'){ h+=`<div class="pblk" style="padding:10px 26px;margin:14px 0 10px;font-size:22px;font-weight:800;color:#14213d;border-bottom:3px solid #14213d">${T.rWork}</div>`;
    scored().concat(hardL()).forEach(x=>{ h+=qBlock(x); }); }
  box.innerHTML=h; document.body.appendChild(box); return box; }

/* ---------- iki PDF: 📲 WhatsApp = yalnızca rapor · ⬇️ indir = rapor (1. sayfa) + bütün çalışma ---------- */
const pdfF={}, pdfU={};
function pdfName(mode){ const s=student(); return (GAME.title+' - '+(s.name||T.student)+' - '+(mode==='full'?T.rWorkShort:T.rRepTitle)).replace(/[\\/:*?"<>|]/g,'-')+'.pdf'; }
async function makePdf(mode){ await loadPdfLibs(); const {jsPDF}=window.jspdf, doc=new jsPDF({unit:'mm',format:'a4',compress:true});
  const M=8, PW=210-2*M, PH=297-2*M, GAP=3, box=reportDOM(mode); let y=M, first=true, n=0;
  try{ for(const el of box.querySelectorAll('.pblk')){
      const cv=await html2canvas(el,{scale:2,backgroundColor:'#ffffff',windowWidth:1000,logging:false});
      const mmPx=PW/cv.width, h=cv.height*mmPx;
      if(n===1&&mode==='full'){ doc.addPage(); y=M; }   /* rapor 1. sayfada tek başına */
      if(h<=PH){ if(y+h>M+PH&&!first){ doc.addPage(); y=M; } doc.addImage(cv.toDataURL('image/jpeg',.8),'JPEG',M,y,PW,h); y+=h+GAP; }
      else { if(y>M){ doc.addPage(); y=M; } const sliceH=Math.floor(PH/mmPx); for(let sy=0;sy<cv.height;sy+=sliceH){
          const c=document.createElement('canvas'); c.width=cv.width; c.height=Math.min(sliceH,cv.height-sy); c.getContext('2d').drawImage(cv,0,sy,cv.width,c.height,0,0,cv.width,c.height);
          if(sy>0){ doc.addPage(); y=M; } const hh=c.height*mmPx; doc.addImage(c.toDataURL('image/jpeg',.8),'JPEG',M,y,PW,hh); y+=hh+GAP; } }
      first=false; n++; } }
  finally{ box.remove(); }
  return new File([doc.output('blob')],pdfName(mode),{type:'application/pdf'}); }
async function ensurePdf(mode){ if(pdfF[mode]) return pdfF[mode]; busy(true); try{ pdfF[mode]=await makePdf(mode); } finally{ busy(false); } return pdfF[mode]; }
function pdfReset(){ Object.keys(pdfF).forEach(k=>delete pdfF[k]); Object.keys(pdfU).forEach(k=>{ URL.revokeObjectURL(pdfU[k]); delete pdfU[k]; }); pdfFails=0; }
const pdfUrlOf=mode=>pdfU[mode]||(pdfU[mode]=URL.createObjectURL(pdfF[mode]));
function pdfFallback(){ const f=pdfF.sum, u=pdfUrlOf('sum');
  if(isIOS()){ pdfMsg(T.pdfOpenIOS(u)); pdfBtn(PDF_BTN_TXT); return; }
  const a=document.createElement('a'); a.href=u; a.download=f.name; document.body.appendChild(a); a.click(); a.remove();
  pdfMsg(T.pdfGot('https://wa.me/'+TEACHER_WHATSAPP,esc(f.name))); pdfBtn(PDF_BTN_TXT); }
function pdfShare(){ const f=pdfF.sum; if(!canShareFile(f)) return pdfFallback();
  return navigator.share({files:[f]}).then(()=>{ pdfBtn(PDF_BTN_TXT); pdfMsg(T.shareOk); },
    e=>{ if(e&&e.name==='AbortError'){ pdfBtn(PDF_BTN_TXT); pdfMsg(''); return; } pdfFails++; if(pdfFails>=2) return pdfFallback(); pdfBtn(SECOND_TAP); pdfMsg(T.shareFail); }); }
async function pdfTap(){ if(pdfF.sum) return pdfShare(); pdfBtn(T.pdfMaking,true); pdfMsg(T.pdfMaking);
  try{ await ensurePdf('sum'); } catch(e){ pdfBtn(PDF_BTN_TXT); pdfMsg(T.pdfFail); return; }
  if(isIOS()&&canShareFile(pdfF.sum)){ pdfBtn(SECOND_TAP); pdfMsg(T.pdfReady); return; }
  pdfBtn(PDF_BTN_TXT); pdfMsg(''); return pdfShare(); }
async function pdfDownload(){ const b=G('pdfDl'); if(b){ b.disabled=true; b.textContent=T.pdfMaking; }
  try{ await ensurePdf('full'); } catch(e){ if(b){ b.disabled=false; b.textContent=DL_TXT; } pdfMsg(T.pdfFail); return; }
  const u=pdfUrlOf('full'), name=pdfF.full.name, a=document.createElement('a'); a.href=u; a.download=name; document.body.appendChild(a); a.click(); a.remove();
  if(b){ b.disabled=false; b.textContent=DL_TXT; } pdfMsg(isIOS()?T.dlIOS(esc(name),u):T.dlOk(esc(name))); }

function reportText(){ const s=student(), p=buildPayload(), c=cnt(), L=[];
  L.push('📊 BURAK ACADEMY','*'+GAME.title+'*',T.tName+': '+(s.name||'-')+' · '+T.tCls+': '+(s.cls||'-'),T.tDate+': '+new Date().toLocaleDateString(T.locale)+' · '+T.tTry+': '+p.attempt+' · '+T.tTime+': '+p.minutes+' '+T.min,'',
    T.tPts+': '+pts, T.rFirst+': '+c.g+'/'+c.n+' · '+T.rTries+': '+c.tries);
  if(c.hn) L.push(T.rBonus+': '+c.hg+'/'+c.hn); if(c.en) L.push(T.rExpl+': '+c.eg+'/'+c.en);
  if(rate) L.push(T.rRate+': '+'⭐'.repeat(rate)); if(sugg) L.push(T.rSugg+': '+sugg);
  L.push('','📋 '+T.rTable+':'); let lg=''; repRows().forEach(([g,lab,keys,b])=>{ const st=stat(keys); if(g!==lg){ L.push('*'+g+'*'); lg=g; } L.push(`• ${b?'💎 ':''}${lab}: ${st.f}/${st.n}${st.d<st.n?' ('+T.rNotDone+')':''}`); });
  const good=[], weak=[]; if(!CSF) LV.forEach((l,k)=>{ const st=stat(KES?['R'+k,'Q'+k]:['Q'+k]); if(st.d) (st.f===st.n?good:weak).push(l.title); });
  if(STU&&HWT) CH.forEach((ch,ci)=>{ const st=stat(hwOf(ci).map(([,i])=>'E'+i)); if(st.d&&st.f/st.n<.6) weak.push(T.rRowHW+': '+ch.name); });
  if(good.length) L.push('',T.rGood+':',...good.map(t=>'✓ '+t)); if(weak.length) L.push('',T.rWeak+':',...weak.map(t=>'↻ '+t));
  const pc=c.n?c.g/c.n:0; L.push('',T.rAdvT+' '+(pc>=.85?T.rAdv1:pc>=.6?T.rAdv2:T.rAdv3));
  if(p.skipped) L.push('',T.tSkip+p.skipped);
  const ML=[...new Set(misL.map(m=>m.txt))]; if(ML.length) L.push('',T.rHardPts+':',...ML.map(t=>'• '+t));
  return L.join('\n'); }

/* ---------- konfeti ---------- */
const cv=G('conf'), cx=cv.getContext('2d'); let parts=[];
function confetti(n){ cv.width=innerWidth; cv.height=innerHeight; for(let k=0;k<n;k++) parts.push({x:innerWidth/2,y:innerHeight/3,vx:(Math.random()-.5)*12,vy:Math.random()*-10-3,c:['#2b8fd6','#e8590c','#f6c453','#16a34a','#7c3aed'][k%5],r:Math.random()*6+3,l:90}); if(parts.length===n) tick(); }
function tick(){ cx.clearRect(0,0,cv.width,cv.height); parts.forEach(p=>{ p.x+=p.vx; p.y+=p.vy; p.vy+=.35; p.l--; cx.fillStyle=p.c; cx.fillRect(p.x,p.y,p.r,p.r*.6); }); parts=parts.filter(p=>p.l>0); if(parts.length) requestAnimationFrame(tick); else cx.clearRect(0,0,cv.width,cv.height); }

hud(); intro();
