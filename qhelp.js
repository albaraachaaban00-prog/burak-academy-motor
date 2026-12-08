/* ---------- SORU YAZIM KISAYOLLARI (data.js'ten ÖNCE yüklenir; dil TOPIC.curriculum'dan) ----------
   ROM('I','II','I,II','I,III','I,II,III') → ['Yalnız I','Yalnız II','I ve II','I ve III','I, II ve III']  (Cambridge: 'I only', 'I and II' …)
   TBO(['Artırır','Azaltır'],'00','01','10') → ['Artırır · Artırır','Artırır · Azaltır','Azaltır · Artırır']  (cols'lu tablo şıkları)
   SEQ('MKNL','KMNL') → ['M, K, N, L','K, M, N, L']  (sıralama şıkları)
   Açıklamada "Cevap: X" yazmak gerekmez: motor doğru harfi kendisi ekler (yazılırsa build.py doğruluğunu kontrol eder). */
const _EN=()=>typeof TOPIC!=='undefined'&&TOPIC.curriculum==='Cambridge';
function ROM(...c){ return c.map(s=>{ const p=s.split(','); if(p.length===1) return _EN()?p[0]+' only':'Yalnız '+p[0]; const last=p.pop(); return p.join(', ')+(_EN()?' and ':' ve ')+last; }); }
function TBO(w,...c){ return c.map(s=>[...s].map(i=>w[+i]).join(' · ')); }
function SEQ(...c){ return c.map(s=>[...s].join(', ')); }
/* MATEMATİK YAZIMI (08.12.2026): FR('q','t') → kesir (pay üstte, payda altta) · üs için <sup>2</sup> · kök: SQ('2gh') */
function FR(a,b){ return `<span class="fr"><span>${a}</span><span>${b}</span></span>`; }
function SQ(x){ return `√<span style="border-top:2px solid currentColor;padding:0 2px">${x}</span>`; }
