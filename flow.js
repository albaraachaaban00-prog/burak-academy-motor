const app = G('app');
/* açıklamada "Cevap: X" / "Answer: X" yoksa motor doğru harfi ekler */
const addAns=Q=>{ if(Q&&Q.ex&&!/(Cevap|Answer):\s*[A-E]/.test(Q.ex)) Q.ex+=` <b>${LANG==='en'?'Answer':'Cevap'}: ${'ABCDE'[Q.a]}</b>`; };
LV.forEach(l=>{ addAns(l.pq); addAns(l.hq); }); CH.forEach(c=>addAns(c.q)); if(typeof SUMQ!=='undefined') addAns(SUMQ); EX.forEach(addAns); if(typeof HW!=='undefined') HW.forEach(addAns); if(typeof PYQ!=='undefined') addAns(PYQ);
const HASPYQ = typeof PYQ!=='undefined' && (typeof PART_SET==='undefined' || PART_SET==='kesif' || PART_SET==='test');   // 📌 çıkmış soru: konu başına 1, Keşif'te ve Sınıf çalışmasında son deneyden/alıştırmadan sonra
let pyqOk = null, pyqA;
let pts = 0, combo = 0, stars = [], res = [], escore = null, sumDone = false, sumDoneC = CH.map(()=>false), pos = 0, pq = [], pqa = [], hq = [], hqa = [], eans = [], sqA, misL = [];
/* dosya bölme: PART = 'kesif' (yalnız Keşif) · 'test' (Sınıf çalışması: alıştırmalar + Özet + Sınav pratiği) · 'odev' (Ödev) */
const PART = (typeof PART_SET!=='undefined') ? PART_SET : 'kesif';
const ITEMS = PART==='kesif' ? [{t:'labs'},{t:'end'}] : PART==='odev' ? [{t:'exam'}] : [{t:'labs'},{t:'final'},{t:'exam'}];
const HWK = PART==='odev';   // Ödev dosyası: sınav pratiği tarzında farklı sorular
/* sorular her zaman kolay → orta → zor sırasında (🔁 tekrar sorusu da kendi seviyesine girer) */
const lvRank=e=>{ const i=T.lv.indexOf(e.lvl); return i<0?9:i; };
const EXQ = (HWK && typeof HW!=='undefined' ? HW : EX).map((e,i)=>[e,i]).sort((x,y)=>lvRank(x[0])-lvRank(y[0])||x[1]-y[1]).map(x=>x[0]);
const NOSIM = PART==='test';   // Sınıf çalışması: önce deneylerin soruları (deneysiz), sonra özet ve sınav
const PQ_SEC = 60;   // Keşif: deney sonrası kolay + zor soru için TEK ortak süre (saniye); iki soru da Başlat'a kadar kilitli
const TIMED = PART==='kesif';
const chK = ci => Array.from({length:CH[ci].to-CH[ci].from+1},(_,j)=>CH[ci].from+j);
const ONE = CH.length===1;   // kısa konu: tek sayfa, sekme ve sayfa özeti yok
const chDone = ci => chK(ci).every(k=>stars[k]) && (ONE || sumDoneC[ci]);
const chOf = k => CH.findIndex(c=>k>=c.from&&k<=c.to);
const nLv = (L,i) => L.filter(x=>x.lvl===T.lv[i]).length;   // seviye sayısı (KOLAY/ORTA/ZOR · EASY/MEDIUM/HARD)
const QSA = sel => document.querySelectorAll(sel);
let sec = '', earned = {}, touched = {};   // bölüm başına puan: bir bölüm yeniden yapılınca eski puanı silinir

/* ---------- sonuçlar öğretmene (Google Sheet + PDF raporu) ---------- */
const RESULTS_URL = '';   // öğretmenin Apps Script web uygulaması linki (…/exec); '' = gönderim kapalı
const GAME = {curriculum:CURR, id:TOPIC.id+(PART==='kesif'?'-kesif':PART==='test'?'-ozet-sinav':HWK?'-odev':''), title:TOPIC.no+' '+TOPIC.name+(T.part[PART]?' · '+T.part[PART]:'')};
let wrong = [], t0 = 0, attempt = 0, who = {name:'', cls:''};
const store = { get:k=>{ try{ return localStorage.getItem(k); }catch(e){ return null; } }, set:(k,v)=>{ try{ localStorage.setItem(k,v); }catch(e){} } };
/* ---------- ilerleme kaydı: sayfa yenilenir ya da telefon sekmeyi kapatırsa kaldığı yerden devam ---------- */
const PKEY = 'lab_prog_'+GAME.id;
function saveP(){ if(!t0) return; try{ store.set(PKEY, JSON.stringify({pts,combo,stars,res,pq,pqa,hq,hqa,eans,escore,sumDone,sqOk,sqA,sumDoneC,earned,wrong,misL,t0,attempt,pyqOk,pyqA,saved:Date.now()})); }catch(e){} }
function loadP(){ try{ const p=JSON.parse(store.get(PKEY)||'null'); return p&&p.t0&&Date.now()-p.saved<14*864e5 ? p : null; }catch(e){ return null; } }
function clearP(){ try{ localStorage.removeItem(PKEY); }catch(e){} }
let RESUMED=false;
function resetVars(){ pos=0; pts=0; combo=0; stars=[]; res=[]; pq=[]; pqa=[]; hq=[]; hqa=[]; eans=[]; sqA=undefined; escore=null; sumDone=false; sqOk=null; sumDoneC=CH.map(()=>false); earned={}; touched={}; wrong=[]; misL=[]; t0=0; pyqOk=null; pyqA=undefined; RESUMED=false; }
function resetAll(){ clearP(); resetVars(); hud(); intro(); }
const unNull=a=>(a||[]).map(x=>x===null?undefined:x);
function resumePlay(){ const p=loadP(); if(!p) return startPlay(); resetVars();
  ({pts,combo,stars,res,pq,pqa,hq,hqa,eans,escore,sumDone,sqOk,sqA,sumDoneC,earned,wrong,misL,t0,attempt,pyqOk,pyqA}=p); if(pyqOk===undefined) pyqOk=null; if(pyqA===null) pyqA=undefined;
  pts=pts||0; combo=combo||0; stars=stars||[]; res=(res||[]).map(r=>r||[null,null]); pq=pq||[]; pqa=unNull(pqa); hq=hq||[]; hqa=unNull(hqa); eans=unNull(eans);
  if(escore===undefined) escore=null; if(sqOk===undefined) sqOk=null; if(sqA===null) sqA=undefined; sumDone=!!sumDone; sumDoneC=sumDoneC||CH.map(()=>false); earned=earned||{}; wrong=wrong||[]; misL=misL||[];
  RESUMED=true; hud(); if(HWK) return exam();
  const ci=Math.max(0,CH.findIndex((_,c)=>!chDone(c)));
  if(PART==='kesif'||!LV.every((_,k)=>stars[k])) return chapter(ci); if(!sumDone) return summary(); exam(); }
/* yanlış kodları: bir bölüm yeniden yapılınca o bölümün eski kodları silinir */
function dropWrong(re){ wrong=wrong.filter(c=>!re.test(c)); misL=misL.filter(m=>!re.test(m.code)); }
function markWrong(code,Q,k){ wrong.push(code); if(Q&&Q.mis&&Q.mis[k]) misL.push({code,txt:Q.mis[k]}); }
/* şıkları işaretle: doğru yeşil, seçilen yanlış kırmızı, diğerleri soluk */
const markOpts=(bs,cor,k)=>bs.forEach(b=>{ const bk=+b.dataset.k; b.disabled=true; b.classList.remove('pick','dim'); if(bk===cor) b.classList.add('right'); else if(bk===k) b.classList.add('wrong'); else b.classList.add('dim'); });
const exBox=(P,k,ok)=>`<div class="idea" style="margin-top:10px"><span class="bulb">💡</span><span>${P.ex}${!ok&&k>=0&&P.mis&&P.mis[k]?`<div class="mis">${T.mis}${P.mis[k]}</div>`:''}</span></div>`;
function student(){ return who.name || who.cls ? who : {name:(store.get('lab_name')||'').trim(), cls:(store.get('lab_class')||'').trim()}; }
function resultsUrl(){ const t=store.get('lab_results_url_test'); return t!==null ? t : RESULTS_URL; }
function startPlay(){ resetVars(); clearP(); attempt = (+store.get('lab_attempts_'+GAME.id)||0) + 1; store.set('lab_attempts_'+GAME.id, attempt);
  t0=Date.now(); hud(); if(HWK) exam(); else chapter(0); }
function enter(key){ sec=key; touched[key]=false; }
function addPts(v){ if(!touched[sec]){ pts-=earned[sec]||0; earned[sec]=0; touched[sec]=true; if(sec.startsWith('exp')) stars[+sec.slice(3)]=undefined; } pts+=v; earned[sec]+=v; }
/* Sheet / rapor kodları (öğretmen için; dilden bağımsız) */
function notDone(){ if(HWK) return escore===null?'Homework':''; const a=LV.map((_,k)=>stars[k]?null:'Exp '+(k+1)).filter(Boolean); if(PART!=='kesif'){ if(!sumDone) a.push('Summary'); if(escore===null) a.push('Exam'); } return a.join(', '); }
function goTo(i){ if(!t0){ popText(T.needName); return; } clearT(); const it=ITEMS[i];
  if(it.t==='labs'){ const c=CH.findIndex((_,ci)=>!chDone(ci)); chapter(c<0?0:c); } else if(it.t==='final') summary(); else if(it.t==='end') end(); else exam(); }
function scoreText(v,n){ return v===null ? 'not done' : v+'/'+n; }
function buildPayload(){ const s=student(), total=stars.reduce((a,b)=>a+(b||0),0);
  return {curriculum:GAME.curriculum, game:GAME.title, name:s.name, cls:s.cls, attempt,
    minutes:Math.max(1, Math.round((Date.now()-t0)/60000)), stars:NOSIM||HWK?'-':total+'/'+(LV.length*3), points:pts,
    finalCheck:HWK?'-':['Practice '+pq.filter(x=>x).length+'/'+LV.length, LV.some(l=>l.hq)?'Hard '+hq.filter(x=>x).length+'/'+LV.filter(l=>l.hq).length:'', PART!=='kesif'&&typeof SUMQ!=='undefined'?'SumQ '+(sqOk===null?'-':sqOk?'✓':'✗'):'', HASPYQ?'PastQ '+(pyqOk===null?'-':pyqOk?'✓':'✗'):''].filter(Boolean).join(' · '),
    exam:PART==='kesif'?'-':scoreText(escore, EXQ.length),
    skipped:notDone(), wrong:wrong.join(', '), misconceptions:[...new Set(misL.map(m=>m.txt))].join(' | ')}; }
// Yalnızca Sheet betiği "ok" cevabı verirse gönderildi sayılır.
function sendResults(){ const url=resultsUrl(); if(!url) return Promise.resolve(null);
  const ctl=('AbortController' in window)?new AbortController():null; let tm;
  const timeout=new Promise(r=>{ tm=setTimeout(()=>{ ctl&&ctl.abort(); r(false); },8000); });
  const send=fetch(url,{method:'POST', headers:{'Content-Type':'text/plain;charset=utf-8'}, body:JSON.stringify(buildPayload()), signal:ctl?ctl.signal:undefined})
    .then(res=>res.ok?res.text():'').then(t=>t.trim()==='ok', ()=>false);
  return Promise.race([send,timeout]).finally(()=>clearTimeout(tm)); }
function nameOk(save){ const n=G('sname'), c=G('sclass'); const ok=n.value.trim()&&c.value.trim();
  G('enter').disabled=!ok; if(G('resume')) G('resume').disabled=!ok;
  who={name:n.value.trim(), cls:c.value.trim()};
  if(save){ store.set('lab_name', who.name); store.set('lab_class', who.cls); } }
const col = p => p === 'A' ? '#2b8fd6' : p === 'B' ? '#e8590c' : '#7c3aed';

function drawMap(){ if(HWK){ G('map').style.display='none'; return; } const nDone=CH.filter((_,ci)=>chDone(ci)).length;
  const nE=LV.filter((_,k)=>stars[k]).length;
  const PM={labs:[NOSIM?'✏️':'🔍',NOSIM?T.mapPractice:T.mapLabs,nDone===CH.length,ONE?`${nE}/${LV.length}`:`${nDone}/${CH.length}`],final:['📋',T.mapSum,sumDone,''],exam:['📝',HWK?T.mapHW:T.mapExam,escore!==null,''],end:['🏆',T.mapEnd,pos===ITEMS.length,'']};
  const P=ITEMS.map((it,i)=>{ const p=PM[it.t]; return [p[0],(i+1)+'. '+p[1],p[2],p[3]]; });
  const m=G('map');
  m.innerHTML = P.map(([ic,nm,dn,sub],i)=>`<button class="node big ${dn?'done':''} ${i===pos?'cur':''}" data-i="${i}" title="${nm}">${ic}<small class="lb">${nm}${sub?' · '+sub:''}</small></button>`).join('');
  m.querySelectorAll('.node').forEach(b=>b.onclick=()=>goTo(+b.dataset.i)); }
function hud(){ saveP(); G('pts').textContent = '⭐ ' + pts; const c = G('combo'); if (combo>=2){ c.style.display=''; c.textContent='🔥 x'+combo; } else c.style.display='none'; }
function popText(t){ const d=document.createElement('div'); d.className='pop'; d.textContent=t; document.body.appendChild(d); setTimeout(()=>d.remove(),1000); }

/* resmî sınav görünümü: YKS'de soru kökü kalın (Cambridge'de değil), tablo şıklarda sütun başlıkları */
const STYLE_TAG = T.style;
const fmtQ=q=>{ if(!T.boldStem) return q; const i=q.lastIndexOf('<br>'); if(i>=0) return q.slice(0,i+4)+'<b>'+q.slice(i+4)+'</b>'; const m=q.lastIndexOf('. '); return m>=0? q.slice(0,m+2)+'<b>'+q.slice(m+2)+'</b>' : '<b>'+q+'</b>'; };
const optsHTML=(o,cols,id)=>{ const LT='ABCDE', g=cols?`grid-template-columns:repeat(${cols.length},1fr)`:'';
  return (cols?`<div class="ohead" style="${g}">${cols.map(c=>`<span>${c}</span>`).join('')}</div>`:'')
   +`<div class="opts" id="${id}" style="grid-template-columns:1fr;${cols?'margin-top:6px':''}">${o.map((t,j)=>`<button class="opt" data-k="${j}"><span class="ol">${LT[j]}</span>${cols?`<span class="cells" style="${g}">${t.split(' · ').map(c=>`<span>${c}</span>`).join('')}</span>`:`<span>${t}</span>`}</button>`).join('')}</div>`; };
const btns=(o,id)=>`<div class="opts" id="${id}">${o.map((t,k)=>`<button class="opt" data-k="${k}"><span class="ol">${'ABC'[k]}</span><span>${t}</span></button>`).join('')}</div>`;

/* ---------- giriş ---------- */
function intro(){ pos=-1; drawMap(); const rule=(ic,bg,t)=>`<div class="rule"><b class="n" style="background:${bg}">${ic}</b><span>${t}</span></div>`, saved=loadP();
  app.innerHTML = `<div class="card intro"><div class="top"><span class="lvl" style="background:#7c3aed">${T.start}</span><h2>${TOPIC.no} ${TOPIC.name}</h2></div><div class="body">
  <div class="qrow" style="font-size:22px;font-weight:800;color:#14213d">${TOPIC.welcome}</div>
  <p>${HWK?T.introHW(EXQ.length,nLv(EXQ,0),nLv(EXQ,1),nLv(EXQ,2)):PART==='test'?T.introTest(LV.length):T.introKesif(LV.length,PQ_SEC)}</p>
  <div class="rules">${HWK?rule('⭐','#e8590c',T.rHW1)+rule('📝','#e5484d',T.rHW2):(PART==='test'?rule('✏️','#0891b2',T.rTest):rule('🤔','#7c3aed',T.rPredict)+'\n  '+rule('🔬','#2b8fd6',T.rExp)+'\n  '+rule('✅','#16a34a',T.rSo))+'\n  '
   +rule('⭐','#e8590c',T.rPoints(NOSIM))+'\n  '+(!NOSIM?rule('✏️','#0891b2',T.rPq):'')+'\n  '+(TIMED?rule('⏱','#e5484d',T.rTimer(PQ_SEC)):'')+'\n  '
   +(PART!=='kesif'?rule('📋','#14213d',T.rSum(typeof SUMQ!=='undefined'))+'\n  '+rule('📝','#e5484d',T.rExamRule):'')}</div>
  <div class="who"><label>${T.name}<input id="sname" maxlength="60" autocomplete="off" placeholder="${T.namePh}"></label>
   <label>${T.cls}<input id="sclass" maxlength="20" autocomplete="off" placeholder="${T.clsPh}"></label></div>
  ${saved?`<button class="next" id="resume" onclick="resumePlay()" style="background:linear-gradient(135deg,#16a34a,#0891b2)">${T.resume}</button>`:''}
  <button class="next" id="enter" onclick="startPlay()" ${saved?'style="background:#64748b;box-shadow:none"':''}>${saved?T.restart:HWK?T.startHW:T.startLab}</button></div></div>`;
  const s=student(); G('sname').value=s.name; G('sclass').value=s.cls;
  ['sname','sclass'].forEach(id=>G(id).oninput=()=>nameOk(true)); nameOk(false); fchip(); }

/* ---------- bölüm sayfası: bölümün bütün deneyleri alt alta + en altta bölüm özeti ---------- */
const expTop=(k,extra='')=>{ const l=LV[k], c=col(l.part); return `<div class="top"><span class="lvl" style="background:${c}">${T.exp} ${k+1}</span><h2>${l.title}</h2>${extra}</div>`; };
const tabSmall=j=>{ const ks2=chK(j); return ks2.filter(k=>stars[k]).length+'/'+ks2.length+T.tabExp+(sumDoneC[j]?T.tabSum:''); };
function chapter(ci){ clearT(); const C=CH[ci], ks=chK(ci); pos=0; drawMap();
  app.innerHTML = (ONE?'':`<div class="ctabs">${CH.map((c,j)=>`<button class="ctab ${j===ci?'on':''}" data-c="${j}" style="--c:${c.c}"><b>${chDone(j)?'✓ ':''}${c.num}</b><span>${c.name}</span><small>${tabSmall(j)}</small></button>`).join('')}</div>`) + `
   <div class="card" style="margin-top:${ONE?0:12}px"><div class="top"><span class="lvl" style="background:${C.c}">${NOSIM?T.lvPractice:T.lvExplore}</span><h2>${C.num} ${C.name}</h2></div><div class="body" style="padding-top:8px">
    <p class="mi">${T.bookSec}${[...new Set(ks.map(k=>SEC[k]))].map(s=>`<b>${s}</b> ${SECNAME[s]}`).join(' · ')}.<br>${NOSIM?T.chPractice(ks.length):T.chExplore(ks.length,ONE,TIMED,PQ_SEC)}</p></div></div>`
   + ks.map(k=>`<div class="card" id="ex${k}" data-k="${k}"></div>`).join('') + (HASPYQ&&ci===CH.length-1?'<div class="card" id="pyqc"></div>':'') + (ONE?`<div class="card"><div class="body"><button class="next" id="pgend" onclick="${PART==='kesif'?'end()':'summary()'}">${PART==='kesif'?T.endKesif:T.toSummary}</button></div></div>`:`<div class="card" id="chsum"></div>`);
  ks.forEach(k=>build(k,false)); pyqRender();
  app.querySelectorAll('.ctab').forEach(b=>b.onclick=()=>chapter(+b.dataset.c));
  renderChSum(ci); fchip();
  window.scrollTo({top:0,behavior:'smooth'}); }

/* ---------- deney kartları: her kartın kendi durumu (XS[k]) ve kendi elemanları; kimlikler kartın içinde aranır ---------- */
let XS = [];
const cq = (k,sel) => XS[k] ? XS[k].el.querySelector(sel) : null;
const cqa = (k,sel) => XS[k] ? XS[k].el.querySelectorAll(sel) : [];
const cid = (k,id) => cq(k,'#'+id);
const useExp = k => { sec='exp'+k; };   // puan bu deneyin bölümüne yazılır
const bindRedo=el=>el.querySelectorAll('[data-redo]').forEach(b=>b.onclick=()=>activate(+b.dataset.redo));
function build(k,fresh){ const el=G('ex'+k); if(!el) return; const l=LV[k], c=col(l.part);
  pqTimerStop(k); XS[k]={el, unlocked:false, pick:null, aq:false, ah:false};
  /* biten deney: kısa özet kartı (cevap sonuçları) + tekrar düğmesi */
  if(!fresh&&stars[k]){ const mk=(t,v)=>`<span class="dchip ${v===true?'ok':v===false?'no':'na'}">${t} ${v===true?'✓':v===false?'✗':'—'}</span>`, r=res[k]||[null,null];
    el.innerHTML=expTop(k,`<span style="color:#f59e0b;font-size:15px;white-space:nowrap">${NOSIM?'':'★'.repeat(stars[k])+'☆'.repeat(3-stars[k])}</span>${hq[k]?'<span class="gem">💎</span>':''}`)
      +`<div class="body"><div class="dsum">${NOSIM?'':mk(T.chipPred,r[0])+mk(T.chipSo,r[1])}${mk(T.chipEasy,pq[k])}${l.hq?mk(T.chipHard,hq[k]):''}</div><button class="skip" data-redo="${k}">${T.redo}</button></div>`;
    el.dataset.todo='0'; bindRedo(el); return; }
  touched['exp'+k]=false; res[k]=[null,null];
  if(fresh) dropWrong(new RegExp('^Exp'+(k+1)+'-'));
  el.classList.add('live'); el.dataset.todo='1';
  if(NOSIM) el.innerHTML = `${expTop(k)}<div class="body"><div id="s3"></div></div>`; else
  el.innerHTML = `${expTop(k)}
  <div class="steps" id="stp">${T.steps.slice(0,l.hq?5:4).map((t,i)=>`<span data-s="${i}">${t}</span>`).join('')}</div>
  ${anaQ(l)}
  <div class="body stg-p" style="padding-bottom:4px"><span class="tag">${l.an?T.predTagAna:T.predTag}</span><div class="qrow"><span class="qn" style="background:${c}">?</span><div>${l.q}</div></div>
  ${btns(l.o,'o1')}<div class="fb" id="fb1" aria-live="polite"></div><div id="anlk"></div></div>
  <div id="labw"><div class="simroot" style="display:contents"></div><div class="task" id="task">🔬 ${l.task}${T.tip}</div></div>
  <div class="body"><div id="s2"></div><div id="s3"></div></div>`;
  if(NOSIM){ XS[k].unlocked=true; showPQ(k,false); } else { startSim(k,{}); stepDone(k,-1); bqRender(k,false); showPQ(k,false); }   /* kilit yok: bütün adımlar baştan açık */
  cqa(k,'#o1 button').forEach(b=>b.onclick=()=>predict(k,+b.dataset.k));
  cqa(k,'#oa button').forEach(b=>b.onclick=()=>anaAns(k,+b.dataset.k));
  drawMap(); }
/* deneyin kendi kutusu: sim.init(root, st, done) */
function startSim(k,st){ const root=cq(k,'.simroot'); if(!root) return; root.innerHTML=SIM[k].html(); SIM[k].init(root,st,()=>unlock(k)); }
/* deney kartındaki adım çizgisi: 🤔 → 🔬 → ✅ → ✏️ → 💎 */
function stepDone(k,i){ const st=cq(k,'#stp'); if(!st) return; const sp=st.querySelectorAll('span'); if(sp[i]) sp[i].classList.add('ok');
  let c=false; sp.forEach(s=>{ s.classList.remove('cur'); if(!c&&!s.classList.contains('ok')){ s.classList.add('cur'); c=true; } }); }
/* ⬇ Sıradaki: ilk bitmemiş karta götüren yüzen düğme (sıra zorunlu değil) */
function fchip(){ let b=G('fchip'); if(!b){ b=document.createElement('button'); b.id='fchip'; b.className='fchip';
    b.onclick=()=>{ const t=app.querySelector('[data-todo="1"]'); if(t) t.scrollIntoView({behavior:'smooth',block:'start'}); }; document.body.appendChild(b); }
  const n=app.querySelectorAll('[data-todo="1"]').length; b.style.display=n?'':'none'; b.textContent=T.next(n); }
function activate(k,scroll=true){ clearT(); build(k,true); if(scroll) setTimeout(()=>G('ex'+k).scrollIntoView({behavior:'smooth',block:'start'}),50); }
function refreshTabs(){ QSA('.ctab').forEach(b=>{ const j=+b.dataset.c;
  b.querySelector('b').textContent=(chDone(j)?'✓ ':'')+CH[j].num; b.querySelector('small').textContent=tabSmall(j); }); }

/* deney bitti (sim done() çağırır): tahmin kontrol edilir */
function unlock(k){ const X=XS[k]; if(!X||X.unlocked) return; X.unlocked=true; const t=cid(k,'task'); t.className='task ok'; addReplay(k); stepDone(k,1);
  if(X.pick===null){ t.textContent=T.expDoneNoPick; return; }
  t.textContent=T.expDone; ans(k,1,X.pick); }
/* deneyi tekrar oynat: yalnızca düzenek sıfırlanır, cevaplar ve puan değişmez */
function addReplay(k){ if(cid(k,'rpl')) return; const t=cid(k,'task'); if(!t) return;
  t.insertAdjacentHTML('afterend',`<div class="ctrl" style="padding-top:6px"><button class="skip" id="rpl" style="margin:0">${T.replay}</button><span class="val" style="font-size:12.5px;color:#64748b">${T.replayNote}</span></div>`);
  cid(k,'rpl').onclick=()=>{ clearT(); startSim(k,{replay:1}); }; }

function predict(k,ch){ const X=XS[k], l=LV[k]; X.pick=ch; useExp(k); stepDone(k,0);
  if(l.an&&!NOSIM){ const n=cid(k,'anlk'); if(n) n.innerHTML=`<div class="ana" style="margin-top:8px"><b>${T.anaTag}</b> ${l.an.link}</div>`; }
  cqa(k,'#o1 button').forEach(b=>{ b.disabled=true; if(+b.dataset.k===ch) b.classList.add('pick'); else b.classList.add('dim'); });
  if(X.unlocked||NOSIM){ X.unlocked=true; ans(k,1,ch); return; }
  const fb=cid(k,'fb1'); fb.className='fb'; fb.style.color='#7c3aed'; fb.textContent=T.predSaved;
  cid(k,'task').textContent='🔬 '+l.task;
  cid(k,'labw').scrollIntoView({behavior:'smooth',block:'start'}); }

function ans(k,step,ch){ const l=LV[k], cor=step===1?l.a:l.a2, ok=ch===cor; useExp(k); res[k][step-1]=ok;
  markOpts(cqa(k,'#o'+step+' button'),cor,ch);
  const fb=cid(k,'fb'+step); fb.style.color=''; fb.className='fb '+(ok?'ok':'no');
  if(ok){ combo++; const gain=10+(combo>=2?5:0); addPts(gain); popText('+'+gain+(combo>=2?' 🔥':'')); fb.textContent=(step===1&&!NOSIM?T.okPred:T.ok)+(combo>=2?T.combo(combo):''); }
  else { combo=0; addPts(0); wrong.push('Exp'+(k+1)+'-'+(step===1?'P':'S')); fb.textContent=(step===1&&!NOSIM?T.noPred:T.no)+'ABC'[cor]+'.'; }
  hud();
  if(step===1){ if(!cid(k,'o2')) bqRender(k,true); tryFinish(k); return; }
  stepDone(k,2); if(!cid(k,'pq')) showPQ(k,true); tryFinish(k); }
function bqRender(k,scroll){ const l=LV[k], s2=cid(k,'s2'); s2.innerHTML=`<div class="so stg-s"><div class="bq"><b style="color:#7c3aed">${T.so}</b> ${l.bq}</div>${btns(l.o2,'o2')}<div class="fb" id="fb2" aria-live="polite"></div></div>`;
    cqa(k,'#o2 button').forEach(b=>b.onclick=()=>ans(k,2,+b.dataset.k)); if(scroll) setTimeout(()=>s2.scrollIntoView({behavior:'smooth',block:'center'}),600); }
/* deney sonrası 2 soru: ✏️ kolay (pq) + 💎 zor (hq); Keşif'te ikisi de ⏱ 30 sn (zoru bitiren beklemez) */
function qBox(kind,P){ const H=kind==='h', id=H?'hqo':'pq', fb=H?'fbh':'fbq', x=H?'hqx':'pqx', g=H?'hgo':'tgo', f=H?'hfill':'tfill', n=H?'hnum':'tnum';
  return `<div class="so ${H?'stg-h':'stg-q'}" style="background:${H?'#fff1f2':'#ecfeff'}"><span class="tag" style="color:#fff;background:${H?'#be123c':'#0891b2'}">${H?T.hardTag:T.easyTag} · ${STYLE_TAG}</span>${H?`<span class="mi" style="margin-left:6px;font-size:13px;font-weight:700">${T.hard20}</span>`:''}
    <div class="qrow tyt" style="margin-top:2px"><div>${fmtQ(P.q)}</div></div>
    ${optsHTML(P.o,P.cols,id)}
    <div class="fb" id="${fb}" aria-live="polite"></div><div id="${x}"></div></div>`; }
/* 💡 benzetme (LV[k].an = {q, o, a, link}): Keşif'te deneyin İLK adımı — günlük hayattan kolay bir soru; cevaplanınca "Buna göre" tahmin sorusu + deney açılır; 💡 bağlantı cümlesi tahmin seçildikten SONRA görünür (cevabı önceden vermesin). Puan/yanlış kodu yok (ısınma sorusu). Sınıf çalışmasında benzetme yok */
const anaBox=l=>'';   // Sınıf çalışmasında benzetme notu yok (yalnızca Keşif'te)
const anaQ=l=>l.an?`<div class="body ana-q"><span class="tag" style="color:#854d0e;background:#fde68a">${T.anaQTag}</span><div class="qrow"><span class="qn" style="background:#ca8a04">💡</span><div>${l.an.q}</div></div>${btns(l.an.o,'oa')}<div id="anl"></div></div>`:'';
function anaAns(k,ch){ const a=LV[k].an, ok=ch===a.a; markOpts(cqa(k,'#oa button'),a.a,ch);
  cid(k,'anl').innerHTML=`<div class="fb ${ok?'ok':'no'}">${ok?T.anaOk:T.anaNo+'ABC'[a.a]+'.'}</div>`;
  XS[k].el.querySelectorAll('.anlock').forEach(e=>e.classList.remove('anlock')); const lk=cid(k,'anmsg'); if(lk) lk.remove();
  setTimeout(()=>{ const p=cq(k,'.stg-p'); if(p) p.scrollIntoView({behavior:'smooth',block:'start'}); },900); }
/* Keşif: kolay + zor soru birlikte görünür; üstte TEK ⏱ süre */
const tmrBox=()=>`<div class="tmr tshared"><button class="act tgo" id="tgo">${T.tStart(PQ_SEC)}</button><div class="tbar"><div id="tfill"></div></div><span class="tnum" id="tnum">${T.tFmt(PQ_SEC)}</span></div><div class="fb" id="tmsg" aria-live="polite" style="color:#0891b2">${T.tPress}</div>`;
function showPQ(k,scroll){ const l=LV[k], s3=cid(k,'s3'); XS[k].aq=XS[k].ah=false;
  s3.innerHTML=anaBox(l)+(TIMED?tmrBox():'')+qBox('q',l.pq)+`<div id="s5">${TIMED&&l.hq?qBox('h',l.hq):''}</div><div id="s4"></div>`;
  cqa(k,'#pq button').forEach(b=>b.onclick=()=>practice(k,+b.dataset.k));
  if(TIMED){ if(l.hq) cqa(k,'#hqo button').forEach(b=>b.onclick=()=>hard(k,+b.dataset.k)); qTimerSetup(k); }
  if(scroll) setTimeout(()=>s3.scrollIntoView({behavior:'smooth',block:'start'}),400); }
function showHQ(k){ const l=LV[k], s5=cid(k,'s5'); if(!l.hq||!s5) return; s5.innerHTML=qBox('h',l.hq);
  cqa(k,'#hqo button').forEach(b=>b.onclick=()=>hard(k,+b.dataset.k)); }

/* ⏱ TEK süre (Keşif): kolay + zor sorunun şıkları Başlat'a basınca birlikte açılır; süre bitince cevaplanmamış soru(lar) yanlış sayılır. TM'ye eklenmez */
const PQT = {};
function pqTimerStop(k){ if(PQT[k]){ clearInterval(PQT[k]); PQT[k]=null; } }
function qTimerSetup(k){ pqTimerStop(k); const go=cid(k,'tgo'), msg=cid(k,'tmsg'), ops=['pq','hqo'].map(id=>cid(k,id)).filter(Boolean), obs=ops.flatMap(o=>[...o.querySelectorAll('button')]);
  go.onclick=()=>{ const end=Date.now()+PQ_SEC*1000; go.disabled=true; go.textContent=T.tRun;
    msg.textContent='';
    const tickT=()=>{ const f=cid(k,'tfill'), n=cid(k,'tnum'); if(!f||!n) return pqTimerStop(k);
      const left=Math.max(0,end-Date.now()), s=Math.ceil(left/1000); f.style.width=(left/(PQ_SEC*1000)*100)+'%'; n.textContent=T.tFmt(s); const low=s<=10; f.classList.toggle('low',low); n.classList.toggle('low',low);
      if(left<=0){ pqTimerStop(k); const X=XS[k]; if(!X.aq) practice(k,-1); if(LV[k].hq&&!X.ah) hard(k,-1); } };
    tickT(); PQT[k]=setInterval(tickT,100); }; }
/* iki soru da bitince (ya da süre dolunca) süre durur */
function timerDone(k,timeout){ if(!TIMED) return; const X=XS[k]; if(!timeout&&!(X.aq&&(X.ah||!LV[k].hq))) return;
  pqTimerStop(k); const tg=cid(k,'tgo'); if(tg){ tg.disabled=true; tg.textContent=timeout?T.tUp:T.tAns; } }
const expFinish=k=>{ XS[k].el.dataset.todo='0'; afterExp(k); };

function practice(k,ch){ const l=LV[k], P=l.pq, timeout=ch<0, ok=ch===P.a, LT='ABCDE'; useExp(k); pq[k]=ok; pqa[k]=timeout?undefined:ch; XS[k].aq=true;
  timerDone(k,timeout); markOpts(cqa(k,'#pq button'),P.a,ch);
  const fb=cid(k,'fbq'); fb.style.color=''; fb.className='fb '+(ok?'ok':'no');
  if(ok){ combo++; const gain=10+(combo>=2?5:0); addPts(gain); popText('+'+gain+(combo>=2?' 🔥':'')); fb.textContent=T.ok+(combo>=2?T.combo(combo):''); }
  else { combo=0; addPts(0); markWrong('Exp'+(k+1)+'-Q'+(timeout?'⏰':''),P,ch); fb.textContent=(timeout?T.noTime:T.no)+LT[P.a]+'.'; }
  cid(k,'pqx').innerHTML=exBox(P,ch,ok);
  stepDone(k,3); hud(); if(l.hq&&!TIMED&&!cid(k,'hqo')) showHQ(k); tryFinish(k); }
/* kilit yok: deney, tahmin, "Buna göre", kolay ve zor soru her sırayla yapılabilir; hepsi bitince deney tamam */
function tryFinish(k){ const X=XS[k], l=LV[k]; if(!X||!X.aq) return;
  const nc=(res[k][0]?1:0)+(res[k][1]?1:0)+(pq[k]?1:0), st=NOSIM?1:Math.max(1,nc), s4=cid(k,'s4');
  if(s4) s4.innerHTML=NOSIM?'':`<div class="stars">${'⭐'.repeat(st)}${'☆'.repeat(3-st)}</div>`;
  const all=(NOSIM||(res[k][0]!==null&&res[k][1]!==null))&&(!l.hq||X.ah);
  if(!all||X.fin) return; X.fin=true; stars[k]=st; if(st===3&&!NOSIM) confetti(40); hud(); expFinish(k); }
function hard(k,ch){ const l=LV[k], P=l.hq, timeout=ch<0, ok=ch===P.a, LT='ABCDE'; useExp(k); hq[k]=ok; hqa[k]=timeout?undefined:ch; XS[k].ah=true;
  timerDone(k,timeout); markOpts(cqa(k,'#hqo button'),P.a,ch);
  const fb=cid(k,'fbh'); fb.style.color=''; fb.className='fb '+(ok?'ok':'no');
  if(ok){ addPts(20); popText('+20 💎'); fb.textContent=T.hardOk; }
  else { addPts(0); markWrong('Exp'+(k+1)+'-H'+(timeout?'⏰':''),P,ch); fb.textContent=(timeout?T.noTime:T.no)+LT[P.a]+'.'; }
  cid(k,'hqx').innerHTML=exBox(P,ch,ok); stepDone(k,4);
  const el=XS[k].el; const tp=el.querySelector('.top'); if(ok&&tp&&!tp.querySelector('.gem')) tp.insertAdjacentHTML('beforeend',`<span class="gem" title="${T.gemTitle}">💎</span>`);
  hud(); tryFinish(k); }
/* 📌 çıkmış soru ikizi (PYQ): gerçek sorunun aynı fikri/stili, kopya değil; üstte sınav + yıl + soru no, altta resmî kitapçık linki; süresiz */
function pyqRender(){ const el=G('pyqc'); if(!el) return; const P=PYQ, s=P.src||{};
  el.innerHTML=`<div class="top"><span class="lvl" style="background:#1d4ed8">📌</span><h2>${T.pyqTitle}</h2></div><div class="body"><div class="so" style="background:#eff6ff;border-left:5px solid #1d4ed8"><span class="tag" style="color:#fff;background:#1d4ed8">${T.pyqTag(s)}</span>
    <div class="mi" style="font-size:13px;margin:6px 0 2px">${T.pyqNote}</div><div class="qrow tyt" style="margin-top:2px"><div>${fmtQ(P.q)}</div></div>${optsHTML(P.o,P.cols,'pyqo')}
    <div class="fb" id="fbp" aria-live="polite"></div><div id="pyqx"></div></div>${s.url?`<a class="pyql" href="${s.url}" target="_blank" rel="noopener">${T.pyqLink(s)}</a>`:''}</div>`;
  const bs=el.querySelectorAll('#pyqo button');
  if(pyqOk!==null){ el.dataset.todo='0'; markOpts(bs,P.a,pyqA); G('pyqx').innerHTML=exBox(P,pyqA,pyqOk); return; }
  el.dataset.todo='1'; bs.forEach(b=>b.onclick=()=>pyqAns(+b.dataset.k)); }
function pyqAns(ch){ const P=PYQ, ok=ch===P.a; sec='pyq'; touched.pyq=false; pyqOk=ok; pyqA=ch; dropWrong(/^PastQ$/);
  markOpts(G('pyqc').querySelectorAll('#pyqo button'),P.a,ch); const fb=G('fbp'); fb.className='fb '+(ok?'ok':'no');
  if(ok){ addPts(20); popText('+20 📌'); fb.textContent=T.pyqOk; } else { addPts(0); markWrong('PastQ',P,ch); fb.textContent=T.no+'ABCDE'[P.a]+'.'; }
  G('pyqx').innerHTML=exBox(P,ch,ok); G('pyqc').dataset.todo='0'; hud(); fchip(); }
function afterExp(k){ const ci=chOf(k), nextK=chK(ci).find(j=>!stars[j]); drawMap(); refreshTabs(); fchip();
  if(nextK===undefined&&!ONE){ renderChSum(ci); setTimeout(()=>G('chsum').scrollIntoView({behavior:'smooth',block:'start'}),300); } }

/* ---------- özet: yalnızca ana fikirler; öğrenci her boşluğu doldurur ---------- */
const sumCards=(list)=>list.map(([c,k])=>`<div class="scard" style="--c:${c.c}">
       <div class="sh"><span class="sn">${k+1}</span><b>${c.t}</b></div>
       <svg viewBox="0 0 200 115" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">${c.pic}</svg>
       ${c.lines.map((ln,j)=>`<div class="sline" id="sl${k}_${j}"><span>${ln[0]}</span> <span class="blank">?</span>
         <div class="sopts">${ln[1].map((o,q)=>`<button data-k="${k}" data-j="${j}" data-q="${q}">${o}</button>`).join('')}</div></div>`).join('')}
     </div>`).join('');
function renderChSum(ci){ const C=CH[ci], el=G('chsum'); if(!el) return; const ks=chK(ci), ready=true;   /* kilit yok (03.12.2026): sayfa özeti her zaman açık */
  const head=`<div class="top"><span class="lvl" style="background:${C.c}">${T.sumLv}</span><h2>${C.num} ${C.name}${T.ideas}</h2></div>`;
  if(!ready){ el.innerHTML=head+`<div class="body"><div class="locked" style="margin:6px 0 0">${T.sumLocked(ks.length)}</div></div>`; return; }
  enter('sum'+ci);
  const cards=C.cards, n=cards.reduce((a,k)=>a+SUMM[k].lines.length,0); let got=0; const lastCh=ci===CH.length-1;
  el.innerHTML = head+`<div class="body">
   <p class="mi">${T.sumTeacher(n)}</p>
   <div class="sbar"><div id="sfill"></div></div>
   <div class="sgrid">${sumCards(cards.map(k=>[SUMM[k],k]))}</div>
   <div id="csq"></div><div id="cdone"></div>
   <button class="next" id="sgo">${T.fill(0,n)}</button></div>`;
  const go=G('sgo'), nextTxt = lastCh ? T.toSummary : `${CH[ci+1].num} ${CH[ci+1].name} ▶`;
  const finish0=()=>{ if(C.q) { go.textContent=T.sumqFirst; sumQ(G('csq'),C.q,false,finish); } else finish(); };
  const finish=()=>{ sumDoneC[ci]=true; drawMap(); refreshTabs(); go.disabled=false; go.textContent=nextTxt;
    G('cdone').innerHTML=`<div class="idea" style="background:#ecfdf3;border-color:#16a34a;color:#14532d"><span class="bulb">🎉</span><span>${T.chDoneT(C.num+' '+C.name,lastCh)}</span></div>`;
    confetti(60); go.scrollIntoView({behavior:'smooth',block:'center'}); };
  el.querySelectorAll('.sopts button').forEach(b=>b.onclick=()=>{ const k=+b.dataset.k, j=+b.dataset.j, q=+b.dataset.q, ln=SUMM[k].lines[j], row=G(`sl${k}_${j}`);
    if(row.classList.contains('ok')) return;
    if(q!==ln[2]){ b.classList.add('no'); b.disabled=true; return; }
    row.classList.add('ok'); row.querySelector('.blank').textContent=ln[1][q]; got++;
    G('sfill').style.width=(got/n*100)+'%';
    if(got===n) finish0(); else go.textContent=T.fill(got,n); });
  go.onclick=()=>{ if(lastCh) summary(); else chapter(ci+1); }; }

/* özet sorusu: her özetten sonra özetin bütün fikirlerini kapsayan 1 kolay resmî sınav tarzı soru */
let sqOk=null;
function sumQ(box,Q,send,done){ const LT='ABCDE';
  box.innerHTML=`<div class="so stg-sq" style="background:#fff7ed;margin-top:14px"><span class="tag" style="color:#fff;background:#e8590c">${T.sumqTag} · ${STYLE_TAG}</span>
   <p class="mi" style="margin:6px 0 2px">${T.sumqNote}</p>
   <div class="qrow tyt" style="margin-top:2px"><div>${fmtQ(Q.q)}</div></div>${optsHTML(Q.o,Q.cols,'sqo')}<div class="fb" id="sqfb" aria-live="polite"></div><div id="sqx"></div></div>`;
  const bs=box.querySelectorAll('#sqo button');
  bs.forEach(b=>b.onclick=()=>{ const k=+b.dataset.k, ok=k===Q.a;
    bs.forEach(x=>{ const bk=+x.dataset.k; x.disabled=true; if(bk===Q.a) x.classList.add('right'); else if(bk===k) x.classList.add('wrong'); else x.classList.add('dim'); });
    const fb=G('sqfb'); fb.className='fb '+(ok?'ok':'no'); fb.textContent=ok?T.ok:T.no+LT[Q.a]+'.';
    if(send){ sqOk=ok; sqA=k; if(ok){ addPts(10); popText('+10'); } else { addPts(0); if(!wrong.includes('SumQ')) markWrong('SumQ',Q,k); } hud(); }
    G('sqx').innerHTML=exBox(Q,k,ok);
    done(); });
  setTimeout(()=>box.scrollIntoView({behavior:'smooth',block:'start'}),300); }

function summary(){ clearT(); pos=ITEMS.length-2; enter('sum'); dropWrong(/^Sum/); RESUMED=false; drawMap();
  const n=SUMM.reduce((a,c)=>a+c.lines.length,0); let got=0;
  app.innerHTML = `<div class="card"><div class="top"><span class="lvl" style="background:#14213d">${T.sumAllLv}</span><h2>${TOPIC.no} ${TOPIC.name}${T.ideas}</h2></div><div class="body">
   <p class="mi">${T.sumAll(n)}</p>
   <div class="sbar"><div id="sfill"></div></div>
   <div class="sgrid">${sumCards(SUMM.map((c,k)=>[c,k]))}</div>
   <div id="sq"></div>
   <button class="next" id="sgo">${T.fill(0,n)}</button></div></div>`;
  const go=G('sgo');
  app.querySelectorAll('.sopts button').forEach(b=>b.onclick=()=>{ const k=+b.dataset.k, j=+b.dataset.j, q=+b.dataset.q, ln=SUMM[k].lines[j], row=G(`sl${k}_${j}`);
    if(row.classList.contains('ok')) return;
    if(q!==ln[2]){ b.classList.add('no'); b.disabled=true; const code='Sum'+(k+1)+'.'+(j+1); if(!wrong.includes(code)) wrong.push(code); return; }
    row.classList.add('ok'); row.querySelector('.blank').textContent=ln[1][q]; got++;
    G('sfill').style.width=(got/n*100)+'%';
    if(got===n){ const fin=()=>{ sumDone=true; drawMap(); go.disabled=false; go.textContent=T.sumAllDone; confetti(40); setTimeout(()=>go.scrollIntoView({behavior:'smooth',block:'center'}),400); };
      if(typeof SUMQ!=='undefined'){ go.textContent=T.sumqNow; sumQ(G('sq'),SUMQ,true,fin); } else fin(); }
    else go.textContent=T.fill(got,n); });
  go.onclick=exam; fchip();
  window.scrollTo({top:0,behavior:'smooth'}); }

/* sınav pratiği / ödev: bütün sorular tek sayfada; her cevaptan hemen sonra kontrol + açıklama */
function exam(){ clearT(); pos=ITEMS.length-1; enter('exam'); drawMap(); const LT='ABCDE', n=EXQ.length; let got=0, done=0;
  const restore=RESUMED&&eans.some(x=>x!==undefined&&x!==null); RESUMED=false; if(restore) touched['exam']=true; else { eans=[]; dropWrong(/^E\d+=/); }
  app.innerHTML = `<div class="card"><div class="top"><span class="lvl" style="background:#e5484d">${HWK?T.exLvHW:T.exLv}</span><h2>${HWK?T.exH2HW:T.exH2} · ${n}${T.qWord}</h2></div><div class="body">
     <p class="mi">${T.exIntro(HWK,nLv(EXQ,0),nLv(EXQ,1),nLv(EXQ,2))}</p>
     <div class="sbar"><div id="exbar" style="width:0%"></div></div><div class="mi" id="excnt" style="margin-top:6px;font-weight:700">${T.exCnt(0,n)}</div></div></div>`
   + EXQ.map((e,i)=>`<div class="card" id="eq${i}" data-todo="1"><div class="body"><div class="exq stg-e"><span class="tag" style="color:#fff;background:${e.c}">${e.lvl} · ${STYLE_TAG}</span>${e.rev?`<span class="tag" style="color:#fff;background:#64748b;margin-left:6px">${T.rev} · ${e.rev}</span>`:''}${e.fig}
      <div class="qrow tyt"><span class="qn" style="background:${e.c}">${i+1}</span><div>${fmtQ(e.q)}</div></div>
      ${optsHTML(e.o,e.cols,'eo'+i)}
      <div class="fb" id="efb${i}" aria-live="polite"></div><div id="eid${i}"></div></div></div></div>`).join('')
   + `<div class="card"><div class="body"><div id="exsum"></div><button class="next" id="enb">${T.seeRes}</button></div></div>`;
  const answer=(i,k,replay)=>{ const e=EXQ[i], ok=k===e.a; eans[i]=k; markOpts(QSA('#eo'+i+' button'),e.a,k); if(ok) got++;
      if(!replay){ if(ok){ addPts(10); popText('+10'); } else { addPts(0); markWrong('E'+(i+1)+'='+LT[k],e,k); } }
      done++; escore=got; const cd=G('eq'+i); if(cd) cd.dataset.todo='0';
      const fb=G('efb'+i); fb.className='fb '+(ok?'ok':'no'); fb.textContent= ok?T.ok:T.no+LT[e.a]+'.';
      G('eid'+i).innerHTML=exBox(e,k,ok);
      G('exbar').style.width=(done/n*100)+'%'; G('excnt').textContent=T.exCnt2(done,n,got);
      if(done===n){ G('exsum').innerHTML=`<div class="idea" style="background:#f5f3ff;border-color:#7c3aed;color:#3b0764"><span class="bulb">📝</span><span>${T.exAll(got,n)}</span></div>`; if(got===n&&!replay) confetti(60); }
      if(!replay){ hud(); drawMap(); fchip(); } };
  EXQ.forEach((e,i)=>QSA('#eo'+i+' button').forEach(b=>b.onclick=()=>answer(i,+b.dataset.k,false)));
  G('enb').onclick=()=>end();
  if(restore){ eans.forEach((k,i)=>{ if(k!==undefined&&k!==null) answer(i,k,true); }); hud(); drawMap(); } else escore=null;
  fchip(); window.scrollTo({top:0,behavior:'smooth'}); }

function end(){ pdfReset(); clearT(); pos=ITEMS.length; drawMap(); const TT=NOSIM||HWK; const total=stars.reduce((a,b)=>a+(b||0),0), max=LV.length*3, pct=HWK?(escore||0)/EXQ.length:NOSIM?(pq.filter(x=>x).length+(escore||0)+(sqOk?1:0))/(LV.length+EXQ.length+1):total/max;
  const title = pct>=.85?T.tMaster(TOPIC.badge):pct>=.6?T.tExplorer(TOPIC.badge):T.tYoung;
  const medal = pct>=.85?'#f6c453':pct>=.6?'#cbd5e1':'#d97706';
  app.innerHTML=`<div class="card end"><div class="body">
   <svg class="badge" viewBox="0 0 150 150"><path d="M45 92 L30 145 L55 132 L68 148 L75 100 Z M105 92 L120 145 L95 132 L82 148 L75 100 Z" fill="#e8590c"/>
   <circle cx="75" cy="70" r="56" fill="${medal}" stroke="#14213d" stroke-width="5"/><circle cx="75" cy="70" r="42" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="5 5"/>
   <text x="75" y="86" font-size="44" text-anchor="middle">${TOPIC.icon}</text></svg>
   <h2>${title}!</h2><div class="sub">${HWK?`⭐ ${pts}${T.pts} · ${T.hw}: ${escore===null?T.notDone:escore+' / '+EXQ.length}`:[TT?'':`${total} / ${max}${T.starsW}`, `⭐ ${pts}${T.pts}`, `${T.easy}: ${pq.filter(x=>x).length} / ${LV.length}`, LV.some(l=>l.hq)?`${T.hard}: ${hq.filter(x=>x).length} / ${LV.filter(l=>l.hq).length}`:'', PART==='kesif'?'':`${T.sumq}: ${sqOk===null?T.notDone:sqOk?'✓':'✗'}`, HASPYQ?`${T.pyqShort}: ${pyqOk===null?T.notDone:pyqOk?'✓':'✗'}`:'', PART==='kesif'?'':`${T.exam}: ${escore===null?T.notDone:escore+' / '+EXQ.length}`].filter(Boolean).join(' · ')}</div>
   <div class="sendbox no-pdf">${pdfBoxHTML()}</div>
   <div style="margin-top:14px;font-weight:800;font-size:14px;letter-spacing:1.5px;color:#64748b">${TT?T.mainIdeas:T.discovered}</div>
   ${LV.map((l,k)=>`<div class="li"><span class="d" style="background:${col(l.part)}">${k+1}</span><span>${l.idea}${hq[k]?' 💎':''}</span>${TT?'':`<span class="st">${stars[k]?'★'.repeat(stars[k]):`<span style="color:#94a3b8">${T.notDone}</span>`}</span>`}</div>`).join('')}
   <button class="next" onclick="resetAll()">${T.again}</button></div></div>`;
  confetti(160); fchip(); window.scrollTo({top:0,behavior:'smooth'});
  sendResults(); clearP(); }

/* ---------- konfeti ---------- */
const cv=G('conf'), cx=cv.getContext('2d'); let parts=[];
function confetti(n){ cv.width=innerWidth; cv.height=innerHeight; for(let k=0;k<n;k++) parts.push({x:innerWidth/2,y:innerHeight/3,vx:(Math.random()-.5)*12,vy:Math.random()*-10-3,c:['#2b8fd6','#e8590c','#f6c453','#16a34a','#7c3aed'][k%5],r:Math.random()*6+3,l:90}); if(parts.length===n) tick(); }
function tick(){ cx.clearRect(0,0,cv.width,cv.height); parts.forEach(p=>{ p.x+=p.vx; p.y+=p.vy; p.vy+=.35; p.l--; cx.fillStyle=p.c; cx.fillRect(p.x,p.y,p.r,p.r*.6); }); parts=parts.filter(p=>p.l>0); if(parts.length) requestAnimationFrame(tick); else cx.clearRect(0,0,cv.width,cv.height); }

hud(); intro();
