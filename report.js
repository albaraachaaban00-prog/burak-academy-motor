/* ---------- PDF raporu → WhatsApp (sunucusuz; yalnızca https linkinden açılınca çalışır). Ekran yazıları: lang.js (T) ---------- */
const TEACHER_WHATSAPP = "905537978520";   // öğretmenin WhatsApp numarası, yalnızca rakam
const PDF_LIBS = ['https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js','https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js'];
let pdfLibP=null, pdfFile=null, pdfUrl=null, pdfFails=0;
const isIOS=()=>/iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1);
function loadScript(src){ return new Promise((ok,no)=>{ const s=document.createElement('script'); s.src=src; s.async=true;
  s.onload=ok; s.onerror=()=>{ s.remove(); no(new Error('lib')); }; document.head.appendChild(s); }); }
function loadPdfLibs(){ if(window.jspdf&&window.html2canvas) return Promise.resolve();
  if(!pdfLibP) pdfLibP=PDF_LIBS.reduce((p,u)=>p.then(()=>loadScript(u)),Promise.resolve()).catch(e=>{ pdfLibP=null; throw e; });
  return pdfLibP; }
function pdfName(){ const s=student(); return (GAME.title+' - '+(s.name||T.student)).replace(/[\\/:*?"<>|]/g,'-')+'.pdf'; }
const esc=t=>String(t).replace(/</g,'&lt;');

/* raporun gizli kopyası: her blok .pblk */
function reportDOM(){ const s=student(), LT='ABCDE', box=document.createElement('div');
  box.id='pdfsrc'; box.style.cssText='position:fixed;left:-12000px;top:0;width:1000px;background:#fff;font-family:Inter,system-ui,sans-serif;color:#1f2937';
  const blk=(html,bg='#fff')=>`<div class="pblk" style="padding:18px 26px;margin:0 0 10px;background:${bg};border:2px solid #e2e8f0;border-radius:14px;font-size:18px;line-height:1.5">${html}</div>`;
  const qBlock=(no,lvl,c,Q,ans,extra='')=>blk(`<div style="font-weight:800;color:${c}">${no}${lvl?' · '+lvl:''}</div>${Q.fig||''}<div style="margin:6px 0">${Q.q}</div>
    ${Q.o.map((o,j)=>{ const right=j===Q.a, mine=j===ans; return `<div style="padding:4px 10px;margin:3px 0;border-radius:8px;${right?'background:#dcfce7;':mine?'background:#fee2e2;':''}"><b>${LT[j]})</b> ${o.split(' · ').join(' — ')} ${right?'✔':''}${mine&&!right?' ✘'+T.yourAns:mine?T.yourAns:''}</div>`; }).join('')}
    <div style="font-weight:800;margin-top:6px;color:${ans===undefined?'#64748b':ans===Q.a?'#16a34a':'#e5484d'}">${ans===undefined?T.unanswered:ans===Q.a?T.right:T.wrong}</div>
    ${ans!==undefined&&ans!==Q.a&&Q.mis&&Q.mis[ans]?`<div style="margin-top:4px;font-weight:800;color:#9a3412">${T.misPdf}${Q.mis[ans]}</div>`:''}
    <div style="margin-top:6px;background:#fffbeb;border-radius:8px;padding:8px 12px;font-size:16px">💡 ${Q.ex}</div>${extra}`);
  const p=buildPayload(); let h='';
  h+=blk(`<div style="font-size:14px;font-weight:800;letter-spacing:3px;color:#2b8fd6">BURAK ACADEMY</div><div style="font-size:26px;font-weight:800;color:#14213d">${esc(GAME.title)}</div>
    <div style="margin-top:6px">${T.rName}: <b>${esc(s.name)}</b> · ${T.rCls}: <b>${esc(s.cls)}</b> · ${T.rDate}: <b>${new Date().toLocaleDateString(T.locale)}</b> · ${T.rTry}: <b>${p.attempt}</b> · ${T.rTime}: <b>${p.minutes} ${T.min}</b></div>
    <div style="margin-top:6px">${T.rPts}: <b>${p.points}</b>${p.stars!=='-'?` · ${T.rStars}: <b>${p.stars}</b>`:''}${!HWK?` · ${T.rEasy}: <b>${pq.filter(x=>x).length}/${LV.length}</b>`:''}${!HWK&&LV.some(l=>l.hq)?` · ${T.rHard}: <b>${hq.filter(x=>x).length}/${LV.filter(l=>l.hq).length}</b>`:''}${PART!=='kesif'&&!HWK?` · ${T.rSumq}: <b>${sqOk===null?T.notDone:sqOk?T.rRight:T.rWrong}</b>`:''}${PART!=='kesif'?` · ${HWK?T.rHW:T.rExam}: <b>${escore===null?T.notDone:escore+'/'+EXQ.length}</b>`:''}</div>
    ${p.skipped?`<div style="margin-top:6px;color:#e5484d">${T.rSkipped}${esc(p.skipped)}</div>`:''}`,'#f8fafc');
  const ML=[...new Set(misL.map(m=>m.txt))]; if(ML.length) h+=blk(`<div style="font-weight:800;color:#9a3412">${T.rMisList}</div>${ML.map(t=>`<div>• ${t}</div>`).join('')}`,'#fff7ed');
  if(!HWK) LV.forEach((l,k)=>{ const r=res[k]||[null,null], mk=v=>v===null||v===undefined?T.mkNA:v?T.mkOk:T.mkNo;
    h+=qBlock(`${T.exp} ${k+1}: ${l.title}`,stars[k]&&!NOSIM?'★'.repeat(stars[k]):'',col(l.part),l.pq,pqa[k],
      (TIMED&&pq[k]===false&&pqa[k]===undefined?`<div style="margin-top:6px;font-size:16px;color:#e5484d;font-weight:800">${T.timeUpPdf(PQ_SEC)}</div>`:'')+(NOSIM?'':`<div style="margin-top:6px;font-size:16px;color:#475569">${T.rPred}<b>${mk(r[0])}</b>${T.rSoQ}<b>${mk(r[1])}</b></div>`));
    if(l.hq) h+=qBlock(T.hardPdf(k+1),'',  '#be123c',l.hq,hqa[k],TIMED&&hq[k]===false&&hqa[k]===undefined?`<div style="margin-top:6px;font-size:16px;color:#e5484d;font-weight:800">${T.timeUpPdf(PQ_SEC)}</div>`:''); });
  if(HASPYQ) h+=qBlock(T.pyqTag(PYQ.src||{}),'','#1d4ed8',PYQ,pyqA);
  if(PART!=='kesif'&&!HWK&&typeof SUMQ!=='undefined') h+=qBlock(T.sumqPdf,'','#e8590c',SUMQ,sqA);
  if(PART!=='kesif') EXQ.forEach((e,i)=>{ h+=qBlock(`${HWK?T.hwPdf:T.exPdf} ${i+1}`,e.lvl,e.c,e,eans[i]); });
  box.innerHTML=h; document.body.appendChild(box); return box; }

/* A4, 8 mm kenar; blok sayfa arasında bölünmez, yalnızca bir sayfadan uzun blok bölünür */
async function makePdf(){ await loadPdfLibs(); const {jsPDF}=window.jspdf, doc=new jsPDF({unit:'mm',format:'a4',compress:true});
  const M=8, PW=210-2*M, PH=297-2*M, GAP=3, box=reportDOM(); let y=M, first=true;
  try{ for(const el of box.querySelectorAll('.pblk')){
      const cv=await html2canvas(el,{scale:2,backgroundColor:'#ffffff',windowWidth:1000,logging:false});
      const mmPx=PW/cv.width, h=cv.height*mmPx;
      if(h<=PH){ if(y+h>M+PH&&!first){ doc.addPage(); y=M; } doc.addImage(cv.toDataURL('image/jpeg',.78),'JPEG',M,y,PW,h); y+=h+GAP; }
      else { if(y>M){ doc.addPage(); y=M; } const sliceH=Math.floor(PH/mmPx); for(let sy=0;sy<cv.height;sy+=sliceH){
          const c=document.createElement('canvas'); c.width=cv.width; c.height=Math.min(sliceH,cv.height-sy); c.getContext('2d').drawImage(cv,0,sy,cv.width,c.height,0,0,cv.width,c.height);
          if(sy>0){ doc.addPage(); y=M; } const hh=c.height*mmPx; doc.addImage(c.toDataURL('image/jpeg',.78),'JPEG',M,y,PW,hh); y+=hh+GAP; } }
      first=false; } }
  finally{ box.remove(); }
  const blob=doc.output('blob'); return new File([blob],pdfName(),{type:'application/pdf'}); }

function pdfMsg(t){ const m=G('sendMsg'); if(m) m.innerHTML=t; }
function pdfBtn(t,dis){ const b=G('pdfBtn'); if(!b) return; b.textContent=t; b.disabled=!!dis; }
function busy(on){ let o=document.getElementById('pdfBusy'); if(on&&!o){ o=document.createElement('div'); o.id='pdfBusy'; o.className='no-pdf';
    o.style.cssText='position:fixed;inset:0;background:rgba(11,18,38,.55);z-index:20;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:800;font-size:18px';
    o.textContent=T.pdfMaking; document.body.appendChild(o); } else if(!on&&o) o.remove(); }
const PDF_BTN_TXT=T.pdfBtn, SECOND_TAP=T.pdfTap2, DL_TXT=T.pdfDl;
function pdfReset(){ pdfFile=null; if(pdfUrl){ URL.revokeObjectURL(pdfUrl); pdfUrl=null; } pdfFails=0; }
const canShareFile=f=>{ try{ return !!(navigator.canShare&&navigator.share&&navigator.canShare({files:[f]})); }catch(e){ return false; } };
/* PDF bir kez yapılır; iki düğme de aynı dosyayı kullanır */
async function ensurePdf(){ if(pdfFile) return pdfFile; busy(true); try{ pdfFile=await makePdf(); } finally{ busy(false); } return pdfFile; }
function pdfFallback(){ const name=pdfName(); if(!pdfUrl) pdfUrl=URL.createObjectURL(pdfFile);
  if(isIOS()){ pdfMsg(T.pdfOpenIOS(pdfUrl)); pdfBtn(PDF_BTN_TXT); return; }
  const a=document.createElement('a'); a.href=pdfUrl; a.download=name; document.body.appendChild(a); a.click(); a.remove();
  pdfMsg(T.pdfGot('https://wa.me/'+TEACHER_WHATSAPP,esc(name))); pdfBtn(PDF_BTN_TXT); }
function pdfShare(){ if(!canShareFile(pdfFile)) return pdfFallback();
  return navigator.share({files:[pdfFile]}).then(()=>{ pdfBtn(PDF_BTN_TXT); pdfMsg(T.shareOk); },
    e=>{ if(e&&e.name==='AbortError'){ pdfBtn(PDF_BTN_TXT); pdfMsg(''); return; }
      pdfFails++; if(pdfFails>=2) return pdfFallback(); pdfBtn(SECOND_TAP); pdfMsg(T.shareFail); }); }
async function pdfTap(){ if(pdfFile) return pdfShare();
  pdfBtn(T.pdfMaking,true); pdfMsg(T.pdfMaking);
  try{ await ensurePdf(); }
  catch(e){ pdfBtn(PDF_BTN_TXT); pdfMsg(T.pdfFail); return; }
  if(isIOS()&&canShareFile(pdfFile)){ pdfBtn(SECOND_TAP); pdfMsg(T.pdfReady); return; }
  pdfBtn(PDF_BTN_TXT); pdfMsg(''); return pdfShare(); }
/* ⬇️ PDF'i indir: her cihazda; iPhone Safari (iOS 13+) Dosyalar → İndirilenler'e kaydeder */
async function pdfDownload(){ const b=G('pdfDl'); if(b){ b.disabled=true; b.textContent=T.pdfMaking; }
  try{ await ensurePdf(); }
  catch(e){ if(b){ b.disabled=false; b.textContent=DL_TXT; } pdfMsg(T.pdfFail); return; }
  if(!pdfUrl) pdfUrl=URL.createObjectURL(pdfFile); const name=pdfName();
  const a=document.createElement('a'); a.href=pdfUrl; a.download=name; document.body.appendChild(a); a.click(); a.remove();
  if(b){ b.disabled=false; b.textContent=DL_TXT; }
  pdfMsg(isIOS()?T.dlIOS(esc(name),pdfUrl):T.dlOk(esc(name))); }
/* 💬 Yazı raporu → WhatsApp: kısa özet, öğretmenin numarasına hazır mesaj (PDF ve kütüphane gerekmez) */
const TXT_BTN_TXT=T.txtBtn;
function reportText(){ const s=student(), p=buildPayload(), R=[];
  R.push('📊 BURAK ACADEMY','*'+GAME.title+'*',T.tName+': '+(s.name||'-')+' · '+T.tCls+': '+(s.cls||'-'),
    T.tDate+': '+new Date().toLocaleDateString(T.locale)+' · '+T.tTry+': '+p.attempt+' · '+T.tTime+': '+p.minutes+' '+T.min,'',T.tPts+': '+p.points);
  if(p.stars!=='-') R.push(T.tStars+': '+p.stars);
  if(!HWK) R.push(T.tEasy+': '+pq.filter(x=>x).length+'/'+LV.length);
  if(!HWK&&LV.some(l=>l.hq)) R.push(T.tHard+': '+hq.filter(x=>x).length+'/'+LV.filter(l=>l.hq).length);
  if(HASPYQ) R.push(T.pyqShort+' ('+[(PYQ.src||{}).exam,(PYQ.src||{}).year].join(' ')+' · '+(PYQ.src||{}).no+'): '+(pyqOk===null?T.notDone:pyqOk?T.rRight:T.rWrong));
  if(PART!=='kesif'&&!HWK) R.push(T.tSumq+': '+(sqOk===null?T.notDone:sqOk?T.rRight:T.rWrong));
  if(PART!=='kesif') R.push('📝 '+(HWK?T.rHW:T.rExam)+': '+(escore===null?T.notDone:escore+'/'+EXQ.length));
  if(p.skipped) R.push('',T.tSkip+p.skipped);
  if(p.wrong) R.push('',T.tWrong+p.wrong);
  const ML=[...new Set(misL.map(m=>m.txt))]; if(ML.length) R.push('',T.tMis,...ML.map(t=>'• '+t));
  return R.join('\n'); }
function txtSend(){ const a=document.createElement('a'); a.href='https://wa.me/'+TEACHER_WHATSAPP+'?text='+encodeURIComponent(reportText());
  a.target='_blank'; a.rel='noopener'; document.body.appendChild(a); a.click(); a.remove();
  pdfMsg(T.txtSent); }
const pdfBoxHTML=()=>`<button class="wa no-pdf" id="pdfBtn" style="border:none;font:inherit;font-weight:800;font-size:15px;cursor:pointer" onclick="pdfTap()">${PDF_BTN_TXT}</button><div id="sendMsg" class="no-pdf mi" style="text-align:center;font-size:13.5px;min-height:18px"></div><button class="wa no-pdf" id="pdfDl" style="border:none;font:inherit;font-weight:800;font-size:15px;cursor:pointer;background:#2b8fd6" onclick="pdfDownload()">${DL_TXT}</button><button class="wa no-pdf" id="txtBtn" style="border:none;font:inherit;font-weight:800;font-size:15px;cursor:pointer;background:#128c7e" onclick="txtSend()">${TXT_BTN_TXT}</button>`;
