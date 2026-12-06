# Kullanım: python3 build.py <konu klasörü>   (klasörde data.js + sim.js; çıktı aynı klasöre)
import sys, os, re, json, subprocess, shutil
M=os.path.dirname(os.path.abspath(__file__)); D=os.path.abspath(sys.argv[1] if len(sys.argv)>1 else '.')
rd=lambda p: open(p,encoding='utf-8').read()
# konu adı data.js'teki TOPIC'ten okunur (build.py artık değiştirilmez)
_t=rd(os.path.join(D,'data.js')); _no=re.search(r"no:'([^']*)'",_t).group(1); _nm=re.search(r"name:'([^']*)'",_t).group(1)
NAME=f'{_no} {_nm}'
V2=bool(re.search(r"\bv:\s*2\b",_t))   # v2 ders akışı (06.12.2026): flow2.js + lang2.js
# müfredat (data.js → TOPIC.curriculum): YKS / MEB → Türkçe dosyalar · Cambridge → İngilizce dosyalar (ekran yazıları: motor/lang.js)
_cm=re.search(r"curriculum:'([^']*)'",_t); CURR=_cm.group(1) if _cm else 'YKS'; EN=CURR=='Cambridge'
FILES=[('kesif','Explore.html','Explore'),('test','Classwork.html','Classwork'),('odev','Homework.html','Homework')] if EN else \
      [('kesif','Keşif.html','Keşif'),('test','Sınıf çalışması.html','Sınıf çalışması'),('odev','Ödev.html','Ödev')]
if V2: FILES=[('kesif','Teacher.html','Teacher'),('ogr','Student.html','Student')] if EN else [('kesif','Öğretmen.html','Öğretmen'),('ogr','Öğrenci.html','Öğrenci')]
if V2 and re.search(r'\bconst CHSUM\b',_t): FILES+=([('bolumF','Chapter summary 1 - All ideas.html','Chapter summary 1 · All ideas'),('bolumM','Chapter summary 2 - Main ideas.html','Chapter summary 2 · Main ideas')] if EN else [('bolumF','Bölüm özeti 1 - Bütün fikirler.html','Bölüm özeti 1 · Bütün fikirler'),('bolumM','Bölüm özeti 2 - En önemli fikirler.html','Bölüm özeti 2 · En önemli fikirler')])   # 📚 iki bölüm özeti iki ayrı dosya (06.12.2026)
LEVELS=('EASY','MEDIUM','HARD') if EN else ('KOLAY','ORTA','ZOR')

# ---------- v2 veri kontrolü ----------
def check2():
    if not shutil.which('node'): print('! node yok: veri kontrolü atlandı'); return
    js=rd(os.path.join(M,'qhelp.js'))+'\n'+_t+"\nconsole.log(JSON.stringify({LV,CH,SUMM,SUMQ:typeof SUMQ!=='undefined'?SUMQ:null,HW:typeof HW!=='undefined'?HW:[],PYQ:typeof PYQ!=='undefined'?PYQ:null,CHSUM:typeof CHSUM!=='undefined'?CHSUM:null}))"
    r=subprocess.run(['node','-e',js],capture_output=True,text=True)
    if r.returncode: print(r.stderr); sys.exit('✗ data.js çalışmıyor')
    d=json.loads(r.stdout); err=[]
    def q(name,Q,ex=True):
        if not Q: err.append(name+': yok'); return
        if not (0<=Q.get('a',-1)<len(Q.get('o',[]))): err.append(name+': cevap şık dışında')
        if ex and not Q.get('ex'): err.append(name+': açıklama (ex) yok')
        for k in (Q.get('mis') or {}):
            if int(k)==Q['a']: err.append(name+': doğru şıkka ipucu (mis) yazılmış')
        if Q.get('cols'):
            for j,o in enumerate(Q['o']):
                if len(o.split(' · '))!=len(Q['cols']): err.append(f'{name}: şık {j} sütun sayısı yanlış')
    for i,l in enumerate(d['LV']):
        e=f'Deney {i+1}'; q(e+' ilk/tekrar soru',l,ex=False)
        if not l.get('idea'): err.append(e+': idea yok')
        a=l.get('an') or {}
        q(e+' benzetme sorusu (an.q)',a.get('q'),ex=False)
        if not a.get('link'): err.append(e+': an.link yok')
        q(e+' kolay soru',l.get('pq')); q(e+' 💎 zor soru',l.get('hq'))
    for i,c in enumerate(d['CH']):
        if not c.get('cards'): err.append(f'Konu {i+1}: özet kartları (cards) yok')
        q(f'Konu {i+1} özet sorusu',c.get('q'))
        x=c.get('explain') or {}
        if not x.get('p') or len(x.get('w') or [])!=3: err.append(f'Konu {i+1}: explain {{p, w:[3 kelime]}} eksik')
    for i,c in enumerate(d['SUMM']):
        for j,ln in enumerate(c['lines']):
            if not (0<=ln[2]<len(ln[1])): err.append(f'Özet {i+1}.{j+1}: cevap şık dışında')
    if d['SUMQ']: q('Özet sorusu',d['SUMQ'])
    if d['PYQ']: q('Çıkmış soru',d['PYQ'])
    cs=d.get('CHSUM')
    if cs:
        cl=[ln for g in (cs.get('full') or []) for ln in g[1]]+(cs.get('main') or cs.get('lines') or [])
        if not cs.get('full') or not cs.get('main'): err.append('Bölüm özeti: iki özet gerekli — full (bütün fikirler) + main (en önemli fikirler)')
        for j,ln in enumerate(cl):
            if not (0<=ln[2]<len(ln[1])): err.append(f'Bölüm özeti satır {j+1}: cevap şık dışında')
        if not cs.get('qsFull') or not (cs.get('qsMain') or cs.get('qs')): err.append('Bölüm özeti: her özetin altında sorular gerekli — qsFull (bütün fikirler) + qsMain (en önemli fikirler)')
        for i,Q in enumerate((cs.get('qsFull') or [])+(cs.get('qsMain') or cs.get('qs') or [])): q(f'Bölüm özet sorusu {i+1}',Q)
        tl=set(ln[0] for c in d['SUMM'] for ln in c['lines'])
        for ln in cl:
            if ln[0] in tl: err.append('Bölüm özeti konu özetini tekrar ediyor: '+ln[0])
    elif len(d['CH'])>1: print('  ! birden çok konu var ama bölüm özeti (CHSUM) yok')
    # benzetmeler yalnızca anlamak için: özetlerde ve özet sorularında benzetme kelimesi olmaz
    aw=[w.lower() for l in d['LV'] for w in ((l.get('an') or {}).get('words') or [(l.get('an') or {}).get('title','')]) if w]
    st=[ln[0]+' '+' '.join(ln[1]) for c in d['SUMM'] for ln in c['lines']]+[ln[0]+' '+' '.join(ln[1]) for ln in (cs and ([x for g in (cs.get('full') or []) for x in g[1]]+(cs.get('main') or [])) or [])]
    QT=lambda Q: (Q or {}).get('q','')+' '+(Q or {}).get('ex','')+' '+' '.join((Q or {}).get('o',[]))+' '+' '.join(str(v) for v in ((Q or {}).get('mis') or {}).values())
    # benzetme kelimesi yalnızca Keşif'in BENZETME bölümünde (an) ve anlatma kartında olur; hiçbir soruda, ipucunda, açıklamada ve özette olmaz (06.12.2026)
    st+=[QT(c.get('q')) for c in d['CH']]+[QT(Q) for Q in (((cs or {}).get('qsFull') or [])+((cs or {}).get('qsMain') or (cs or {}).get('qs') or []))]+[QT(Q) for Q in d['HW']]
    st+=[QT({'q':l['q'],'o':l['o'],'mis':l.get('mis')})+' '+l.get('idea','') for l in d['LV']]+[QT(l.get('pq')) for l in d['LV']]+[QT(l.get('hq')) for l in d['LV']]
    for t in st:
        for w in aw:
            if w[:4] in t.lower(): err.append(f'Benzetme kelimesi soru/özette ("{w}"): '+t[:60])
    L=d['HW']
    for i,Q in enumerate(L):
        q(f'Ödev {i+1}',Q)
        if Q.get('lvl') not in LEVELS: err.append(f'Ödev {i+1}: seviye {Q.get("lvl")}')
    if L:
        c=[sum(1 for x in L if x['lvl']==v) for v in LEVELS]; n=len(L)
        print(f'  Ödev: {n} soru · kolay {c[0]} · orta {c[1]} · zor {c[2]}  [hedef ≈50/30/20]')
        if len(d['CH'])>1:   # konu konu ödev sayfası (06.12.2026): her soruda t = konu indeksi
            for i,Q in enumerate(L):
                if not isinstance(Q.get('t'),int) or not (0<=Q['t']<len(d['CH'])): err.append(f'Ödev {i+1}: konu (t) yok/hatalı')
            for ci in range(len(d['CH'])):
                cc=[sum(1 for x in L if x.get('t')==ci and x['lvl']==v) for v in LEVELS]
                print(f'    konu {ci+1}: kolay {cc[0]} · orta {cc[1]} · zor {cc[2]}')
                if not all(cc): err.append(f'Konu {ci+1} ödevi: kolay, orta ve zor sorunun hepsi olmalı')
    print(f"  v2: {len(d['CH'])} konu · {len(d['LV'])} deney")
    if err: print('\n'.join('✗ '+x for x in err)); sys.exit(f'✗ {len(err)} veri hatası: build yapılmadı')
    print('✓ veri kontrolü: hata yok')

# ---------- veri kontrolü: cevap anahtarı / şık / boşluk hataları build'den önce yakalanır ----------
def check():
    if not shutil.which('node'): print('! node yok: veri kontrolü atlandı'); return
    js=rd(os.path.join(M,'qhelp.js'))+'\n'+_t+"\nconsole.log(JSON.stringify({LV,SUMM,SUMQ:typeof SUMQ!=='undefined'?SUMQ:null,EX,HW:typeof HW!=='undefined'?HW:null,PYQ:typeof PYQ!=='undefined'?PYQ:null}))"
    r=subprocess.run(['node','-e',js],capture_output=True,text=True)
    if r.returncode: print(r.stderr); sys.exit('✗ data.js çalışmıyor')
    d=json.loads(r.stdout); err=[]; LT='ABCDE'
    def q(name,Q,need_letter=True):
        if not Q: return
        n=len(Q['o'])
        if not (0<=Q['a']<n): err.append(f'{name}: cevap indeksi {Q["a"]} şık dışında')
        if not Q.get('ex'): err.append(f'{name}: açıklama (ex) yok')
        elif need_letter:
            m=re.search(r'(?:Cevap|Answer):\s*([A-E])',Q['ex'])
            if m and LT.index(m.group(1))!=Q['a']: err.append(f'{name}: açıklama "Cevap: {m.group(1)}" diyor ama a={LT[Q["a"]]}')
        if Q.get('cols'):
            for j,o in enumerate(Q['o']):
                if len(o.split(' · '))!=len(Q['cols']): err.append(f'{name}: şık {LT[j]} sütun sayısı {len(Q["cols"])} değil')
        for k in (Q.get('mis') or {}):
            if int(k)==Q['a']: err.append(f'{name}: doğru şıkka kavram yanılgısı yazılmış')
            if int(k)>=n: err.append(f'{name}: mis indeksi {k} şık dışında')
    for i,l in enumerate(d['LV']):
        e=f'Deney {i+1}'
        if not (0<=l['a']<len(l['o'])): err.append(f'{e}: tahmin cevabı şık dışında')
        if not (0<=l['a2']<len(l['o2'])): err.append(f'{e}: "Buna göre" cevabı şık dışında')
        q(e+' kolay soru',l.get('pq')); q(e+' zor soru',l.get('hq'))
        if not l.get('pq'): err.append(f'{e}: kolay soru (pq) yok')
    for i,c in enumerate(d['SUMM']):
        for j,ln in enumerate(c['lines']):
            if not (0<=ln[2]<len(ln[1])): err.append(f'Özet {i+1}.{j+1}: cevap şık dışında')
    q('Özet sorusu',d['SUMQ'])
    if d['PYQ']:
        q('Çıkmış soru',d['PYQ']); s=d['PYQ'].get('src') or {}
        for f in ('exam','year','no'):
            if not s.get(f): err.append(f'Çıkmış soru: src.{f} yok (sınav, yıl ve soru no yazılmalı)')
        print(f"  📌 çıkmış soru: {s.get('exam')} {s.get('year')} · soru {s.get('no')} · link: {'var' if s.get('url') else 'YOK'}")
    for i,l in enumerate(d['LV']):
        a=l.get('an')
        if a and not (isinstance(a,dict) and a.get('q') and a.get('link') and 0<=a.get('a',-1)<len(a.get('o',[]))): err.append(f'Deney {i+1}: benzetme an={{q,o,a,link}} eksik/hatalı')
    na=sum(1 for l in d['LV'] if l.get('an')); print(f'  💡 benzetme: {na}/{len(d["LV"])} deney')
    for nm,L in (('Sınav',d['EX']),('Ödev',d['HW'] or [])):
        for i,Q in enumerate(L): q(f'{nm} {i+1}',Q)
        if L:
            for i,Q in enumerate(L):
                if Q['lvl'] not in LEVELS: err.append(f'{nm} {i+1}: seviye "{Q["lvl"]}" — {"/".join(LEVELS)} olmalı')
            c=[sum(1 for x in L if x['lvl']==v) for v in LEVELS]; n=len(L)
            print(f'  {nm}: {n} soru · kolay {c[0]} ({c[0]*100//n}%) · orta {c[1]} ({c[1]*100//n}%) · zor {c[2]} ({c[2]*100//n}%)  [hedef ≈50/30/20]')
    if err: print('\n'.join('✗ '+x for x in err)); sys.exit(f'✗ {len(err)} veri hatası: build yapılmadı')
    print('✓ veri kontrolü: hata yok')
print(f'  müfredat: {CURR} → {"İngilizce" if EN else "Türkçe"}')
check2() if V2 else check()
h=rd(os.path.join(M,'head.html'))
h=h.replace('<html lang="en">',f'<html lang="{"en" if EN else "tr"}">').replace('<title>16.2 Electric Field · Simulation Game</title>','<title>@@TITLE@@</title>')
css='''@media (max-width:520px) { .node { width:22px; height:22px; font-size:11px; border-width:2px; } .node.xtra { font-size:11px; } .node small { top:25px; } .map .sep { height:16px; } }
.qrow.tyt { font-weight:500; } .qrow.tyt b { font-weight:800; color:#0b1226; } .qrow.tyt u { text-underline-offset:3px; text-decoration-thickness:2px; font-weight:800; }
.ohead { display:grid; gap:8px; margin-top:12px; padding:0 16px 5px 54px; font-weight:800; font-size:14px; color:#14213d; border-bottom:2px solid #14213d; }
.opt .cells { display:grid; gap:8px; flex:1; }
.secno { font-size:12px; font-weight:800; color:var(--c); border:2px solid var(--c); border-radius:20px; padding:2px 8px; white-space:nowrap; }
.map .node.big { width:46px; height:46px; font-size:20px; } .map .node.big small.lb { top:52px; font-size:11.5px; letter-spacing:0; }
.map { margin:18px 30px 34px; }
.ctabs { display:grid; grid-template-columns:repeat(3,1fr); gap:8px; margin-top:8px; }
.ctab { font:inherit; text-align:left; cursor:pointer; border:2px solid rgba(255,255,255,.18); border-radius:14px; padding:8px 10px; background:rgba(255,255,255,.08); color:#cbd5e1; display:flex; flex-direction:column; gap:1px; }
.ctab b { font-size:11px; letter-spacing:1px; color:#94a3b8; } .ctab span { font-size:15px; font-weight:800; } .ctab small { font-size:11px; font-weight:700; opacity:.8; }
.ctab.on { background:#fff; color:#14213d; border-color:var(--c); box-shadow:0 0 0 3px rgba(246,196,83,.35); } .ctab.on b { color:var(--c); }
@media (max-width:520px) { .map .node.big { width:38px; height:38px; font-size:16px; } .map .node.big small.lb { display:block; top:42px; font-size:9.5px; } .ctab span { font-size:13px; } .ctab small { font-size:9.5px; } }
.tmr { display:flex; align-items:center; gap:10px; margin:6px 0 4px; }
.tmr .act { padding:8px 14px; font-size:14px; background:linear-gradient(135deg,#0891b2,#2b8fd6); white-space:nowrap; }
.tbar { flex:1; height:10px; background:#cffafe; border-radius:8px; overflow:hidden; }
.tbar div { height:100%; width:100%; background:#0891b2; transition:width .1s linear; } .tbar div.low { background:#e5484d; }
.tnum { font-weight:800; font-size:15px; min-width:48px; text-align:right; color:#0891b2; } .tnum.low { color:#e5484d; }
.opts.twait { opacity:.45; pointer-events:none; }
.tmr.tshared { margin:10px 0 2px; padding:8px 10px; background:#ecfeff; border:2px solid #a5f3fc; border-radius:12px; }
.ana { background:#fef9c3; border:2px solid #facc15; border-radius:12px; padding:10px 12px; margin:4px 0 10px; font-size:15.5px; line-height:1.55; color:#713f12; }
.ana b { color:#854d0e; }
.anlock { opacity:.35; pointer-events:none; filter:grayscale(.6); }
.ana-q { background:#fefce8; border-bottom:2px dashed #fde68a; }
.ana-q button.opt { border-left:6px solid #ca8a04; }
.pyql { display:block; margin-top:10px; padding:10px 14px; border-radius:12px; background:#1d4ed8; color:#fff; font-weight:800; text-decoration:none; text-align:center; font-size:14.5px; }
'''
h=h.replace('</style></head>',css+'</style></head>')
body=f'''<body><canvas id="conf"></canvas><div class="wrap">
<div class="hud"><div class="ttl"><span class="brand">BURAK ACADEMY</span><h1>{NAME} · <em>@@SUB@@</em></h1></div><span class="chip pts" id="pts">⭐ 0</span><span class="chip combo" id="combo" style="display:none"></span></div>
<div class="map" id="map"></div>
<main id="app"></main>
</div>
<script>
'''
js=''.join(rd(p)+'\n' for p in [os.path.join(M,'qhelp.js'),os.path.join(D,'data.js'),os.path.join(M,'lang.js'),*([os.path.join(M,'lang2.js')] if V2 else []),os.path.join(M,'helpers.js'),os.path.join(M,'tpl.js'),os.path.join(D,'sim.js'),os.path.join(M,'report.js'),os.path.join(M,'flow2.js' if V2 else 'flow.js')])
for part,out,sub in FILES:
    hh=h.replace('@@TITLE@@',f'{NAME} · {sub}')
    bb=body.replace('@@SUB@@',sub)
    open(os.path.join(D,out),'w',encoding='utf-8').write(hh+'\n'+bb+f"const PART_SET='{part}';\n"+js+'</script></body></html>\n')
    print('->',out)
