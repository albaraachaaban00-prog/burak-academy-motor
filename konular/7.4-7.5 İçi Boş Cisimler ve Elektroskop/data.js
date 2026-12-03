const TOPIC = {no:'7.4-7.5', name:'İçi Boş Cisimler ve Elektroskop', id:'7-4-7-5-ici-bos-cisimler-ve-elektroskop', welcome:'Elektroskop Laboratuvarına hoş geldiniz! ⚡', badge:'Elektrostatik', icon:'⚡', curriculum:'YKS'};
/* 5 deney · 2 kısım (2 + 3) · çıkmış soru yok (TYT 2018–2023'te bu konudan soru yok; öğretmen kararı 03.12.2026) */
const RM=(...a)=>ROM(...a);
const LV = [
 /* 1 · İçi boş cisimde yük dağılımı */
 {part:'A', title:'İçi boş cisimde yük', task:`1) Üç düğmeye sırayla basın. 2) Her durumda yüklerin nerede durduğuna ve paneldeki değerlere bakın.`,
  an:{q:`Birbirinden hiç hoşlanmayan 8 kişi boş bir odaya giriyor. Birbirinden olabildiğince uzak durmak için nereye giderler?`, o:[`Odanın duvarlarının dibine`,`Odanın tam ortasına`,`Hepsi kapının önünde kalır.`], a:0,
   link:`İletkendeki aynı cins yükler de böyledir: birbirini <b>iter</b> ve birbirinden en uzak yere, yani <b>dış yüzeye</b> giderler.`},
  q:`İçi boş metal bir küreye yük verilirse yükler nerede toplanır?`, o:[`Dış yüzeyde`,`İç yüzeyde`,`İç ve dış yüzeyde eşit olarak`], a:0,
  bq:`içi boş cisimlerde yük için hangisi doğrudur?`, o2:[`İletkende yük dış yüzeye dağılır; yalıtkanda verildiği yerde kalır.`,`İletkende yük iç yüzeye toplanır; yalıtkanda her yere dağılır.`], a2:0,
  idea:`Yüklü <b>iletkende</b> aynı cins yükler birbirini iter ve <b>dış yüzeye</b> dağılır (içi boş ya da dolu olsun). <b>İç yüzeyde</b> ve iletkenin içinde <b>yük bulunmaz</b>. <b>Yalıtkanda</b> yükler hareket edemez: yük <b>verildiği yerde</b> kalır.`,
  pq:{q:`İçi boş iletken bir küre (−) yükleniyor.<br>I. Yükler kürenin dış yüzeyine dağılır.<br>II. Kürenin iç yüzeyinde yük bulunmaz.<br>III. Yükler kürenin yalnızca dokunulan bölgesinde kalır.<br><b>yargılarından hangileri doğrudur?</b>`, o:RM('I','II','I,II','I,III','II,III'), a:2,
   ex:`İletkende yük <b>dış yüzeye</b> dağılır (I), iç yüzeyde yük olmaz (II). Yükün dokunulan yerde kalması <b>yalıtkanlarda</b> olur (III yanlış).`,
   mis:{3:'İletkeni yalıtkan gibi düşünmek'}},
  hq:{q:`İçi boş K küresi metalden, aynı büyüklükteki içi boş L küresi plastikten yapılmıştır. İki küreye de yalnızca üst noktalarından (+) yük veriliyor.<br><b>Bir süre sonra yükler nerede bulunur?</b>`, cols:['K','L'],
   o:['Dış yüzeyin her yerinde · Yalnızca üst noktada','Yalnızca üst noktada · Dış yüzeyin her yerinde','İç yüzeyde · Yalnızca üst noktada','Dış yüzeyin her yerinde · Dış yüzeyin her yerinde','İç yüzeyde · İç yüzeyde'], a:0,
   ex:`Metal (iletken) K'de yük <b>dış yüzeye</b> dağılır. Plastik (yalıtkan) L'de yük <b>verildiği yerde</b> kalır.`,
   mis:{3:'Yalıtkanda da yükün dağıldığını sanmak'}}},
 /* 2 · İçten ve dıştan dokunma */
 {part:'B', title:'İçten ve dıştan dokunma', task:`1) Önce ⬇️ İçten dokunma, sonra ➡️ Dıştan dokunma düğmesine basın. 2) Her durumda L'nin ve K'nin son yükünü paneldeki değerlerle karşılaştırın.`,
  an:{q:`Su dolu bir bardağı büyük bir kovanın içine sokup ters çevirerek boşaltıyorsunuz. Bardakta su kalır mı?`, o:[`Hayır, suyun hepsi kovaya geçer.`,`Suyun yarısı bardakta kalır.`,`Su hiç geçmez.`], a:0,
   link:`İçi boş iletkenin iç yüzeyine dokunan küre de böyledir: yük dış yüzeye gitmek ister ve <b>yükünün tamamı</b> içi boş kürenin dış yüzeyine geçer.`},
  q:`Yüklü küçük bir küre, içi boş iletken bir kürenin iç yüzeyine dokundurulup çıkarılırsa küçük kürenin son yükü ne olur?`, o:[`Sıfır (nötr) olur.`,`Yükünün yarısı kalır.`,`Değişmez.`], a:0,
  bq:`içten ve dıştan dokunmada hangisi doğrudur?`, o2:[`İçten dokunan küre yükünün tamamını verir; dıştan dokunmada yük yarıçaplar oranında paylaşılır.`,`İçten ve dıştan dokunmada yük her zaman eşit paylaşılır.`], a2:0,
  idea:`Yüklü küçük küre içi boş iletkenin <b>iç yüzeyine</b> dokunursa <b>yükünün tamamını</b> verir ve <b>nötr</b> olur; içi boş kürenin yükü ne olursa olsun. Bütün yük içi boş kürenin <b>dış yüzeyine</b> gider. <b>Dış yüzeyine</b> dokunursa toplam yük <b>yarıçaplar oranında</b> paylaşılır. İki durumda da toplam yük korunur.`,
  pq:{q:`İçi boş iletken K küresinin yükü +2q'dur. Yükü +5q olan küçük iletken L küresi, K'nin içine sokulup iç yüzeyine dokunduruluyor ve çıkarılıyor.<br><b>K ve L'nin son yükleri nedir?</b>`, cols:['K','L'],
   o:['+7q · 0','+2q · +5q','+3,5q · +3,5q','0 · +7q','+5q · +2q'], a:0,
   ex:`İçten dokunan L yükünün <b>tamamını</b> verir: L = 0, K = 2q + 5q = <b>+7q</b>.`,
   mis:{2:'İçten dokunmada yükün eşit paylaşıldığını sanmak'}},
  hq:{q:`Yarıçapı 3r olan içi boş iletken K küresinin yükü +6q, yarıçapı r olan küçük iletken L küresinin yükü +2q'dur. L önce K'nin <u>dış</u> yüzeyine dokundurulup ayrılıyor, sonra K'nin içine sokulup <u>iç</u> yüzeyine dokundurulup çıkarılıyor.<br><b>K'nin son yükü kaç q olur?</b>`, o:['+8','+6','+4','+2','0'], a:0,
   ex:`Dıştan: toplam 8q, r:3r oranında → L +2q, K +6q. İçten: L yükünün tamamını verir → K = <b>+8q</b>, L = 0.`,
   mis:{1:'İçten dokunmada yük geçmediğini sanmak'}}},
 /* 3 · Elektroskop ve dokunma */
 {part:'C', title:'Elektroskop', task:`1) Kaydırıcıyla topuza dokunan çubuğun yükünü seçin ve 📋 Kaydet'e basın. 2) En az 3 ölçüm yapın: yük artınca yaprak açısı nasıl değişiyor?`,
  an:{q:`İki mıknatısı iplerle yan yana asıyorsunuz ve aynı kutupları karşı karşıya geliyor. Ne olur?`, o:[`Birbirini iterek açılırlar.`,`Birbirine yapışırlar.`,`Hiç kıpırdamazlar.`], a:0,
   link:`Elektroskobun iki yaprağı da <b>aynı cins yükle</b> yüklenince birbirini iter ve <b>açılır</b>. Yük ne kadar çoksa itme o kadar büyük, açılma o kadar fazla olur.`},
  q:`Nötr bir elektroskobun topuzuna (−) yüklü bir çubuk dokundurulursa yapraklar ne olur?`, o:[`(−) yüklenir ve açılır.`,`(+) yüklenir ve açılır.`,`Kapalı kalır.`], a:0,
  bq:`elektroskop için hangisi doğrudur?`, o2:[`Dokunmada çubukla aynı işaretli yüklenir; yük arttıkça yapraklar daha çok açılır.`,`Dokunmada çubukla zıt işaretli yüklenir; yaprak açısı yükten bağımsızdır.`], a2:0,
  idea:`<b>Elektroskop</b>: bir cismin yüklü olup olmadığını ve yükünün <b>cinsini</b> anlamaya yarar. Parçaları: metal <b>topuz</b>, metal <b>çubuk</b>, hafif metal <b>yapraklar</b>, <b>yalıtkan tıpa</b> ve cam kap. Nötrken yapraklar <b>kapalıdır</b>. Yüklü çubuk topuza <b>dokunursa</b> elektroskop çubukla <b>aynı işaretli</b> yüklenir ve yapraklar <b>açılır</b>. Yük <b>arttıkça</b> yapraklar <b>daha çok</b> açılır. Yapraklar açıksa elektroskop yüklüdür ama yalnızca açıklığa bakarak yükün <b>işareti bilinemez</b>.`,
  pq:{q:`I. Yaprakları açık olan bir elektroskop yüklüdür.<br>II. Nötr elektroskoba dokunan (+) çubuk onu (−) yükler.<br>III. Yaprakları açık bir elektroskobun yük işareti yalnızca yapraklara bakarak bulunabilir.<br><b>yargılarından hangileri doğrudur?</b>`, o:RM('I','II','I,II','I,III','I,II,III'), a:0,
   ex:`Yapraklar açıksa elektroskop yüklüdür (I). Dokunmada elektroskop çubukla <b>aynı işaretli</b> yüklenir (II yanlış). Açıklık yükün işaretini göstermez (III yanlış).`,
   mis:{2:'Dokunmada elektroskobun zıt yüklendiğini sanmak'}},
  hq:{q:`Özdeş ve nötr K ve L elektroskoplarının topuzlarına, (+) yüklü iki çubuk dokunduruluyor. Sonunda K'nin yaprakları L'ninkinden daha çok açılıyor.<br>I. K ve L'nin yük işaretleri aynıdır.<br>II. K'nin yükü L'ninkinden fazladır.<br>III. K ve L topraklanırsa yaprakları kapanır.<br><b>yargılarından hangileri doğrudur?</b>`, o:RM('I','II','I,II','II,III','I,II,III'), a:4,
   ex:`İkisi de (+) çubukla dokunmayla (+) yüklenir (I). Daha çok açılan yaprak <b>daha çok yük</b> demektir (II). Topraklanan elektroskop nötrlenir, yaprakları kapanır (III).`,
   mis:{2:'Topraklamada yaprakların açık kaldığını sanmak'}}},
 /* 4 · Yüklü elektroskoba yaklaştırma */
 {part:'A', title:'Elektroskoba yaklaştırma', task:`1) Beş düğmeye sırayla basın. 2) Her durumda yaprakların biraz daha mı açıldığını, kapandığını mı yoksa kapanıp yeniden mi açıldığını izleyin.`,
  an:{q:`Kalabalık bir odaya kapıdan çok gürültülü biri giriyor. Odadaki insanlar ne yapar?`, o:[`Odanın öbür ucuna kaçarlar.`,`Kapıya doğru koşarlar.`,`Hiç kıpırdamazlar.`], a:0,
   link:`(−) çubuk topuza yaklaşınca serbest elektronlar da itilir ve <b>en uzak yere, yapraklara</b> kaçar. (+) çubuk yaklaşınca elektronlar <b>topuza çekilir</b>. Dokunma olmadığı için bu değişim <b>geçicidir</b>.`},
  q:`(+) yüklü bir elektroskobun topuzuna, dokundurmadan (+) yüklü bir çubuk yaklaştırılırsa yapraklar ne olur?`, o:[`Biraz daha açılır.`,`Biraz kapanır.`,`Hiç değişmez.`], a:0,
  bq:`yüklü elektroskoba cisim yaklaştırınca hangisi doğrudur?`, o2:[`Aynı işaretli cisim yaprakları açar; biraz kapanma zıt yüklü veya nötr cismi gösterir.`,`Yapraklar biraz kapanırsa cisim kesinlikle zıt yüklüdür.`], a2:0,
  idea:`Yüklü elektroskoba cisim <b>dokundurmadan</b> yaklaştırılır (etki). <b>Aynı işaretli</b> cisim → yapraklar <b>biraz daha açılır</b>: cismin yük işareti <b>kesin</b> bulunur. <b>Zıt işaretli</b> cisim → yapraklar <b>biraz kapanır</b>; cismin yükü elektroskobunkinden çok fazlaysa yapraklar <b>kapanıp yeniden açılır</b>. <b>Nötr iletken</b> → yapraklar <b>biraz kapanır</b>. Bu yüzden yalnızca biraz kapanma görülürse cisim <b>zıt yüklü ya da nötr</b> olabilir. <b>Nötr</b> elektroskoba yüklü çubuk yaklaşınca topuz <b>zıt</b>, yapraklar <b>aynı</b> işaretle yüklenir; yapraklar açılır. Çubuk uzaklaşınca her şey <b>eski hâline</b> döner.`,
  pq:{q:`(−) yüklü bir elektroskobun topuzuna, dokundurmadan (−) yüklü bir çubuk yaklaştırılıyor.<br><b>Yapraklar ve topuzdaki elektron sayısı nasıl değişir?</b>`, cols:['Yapraklar','Topuzdaki elektron'],
   o:['Biraz daha açılır · Azalır','Biraz kapanır · Artar','Biraz daha açılır · Artar','Biraz kapanır · Azalır','Değişmez · Değişmez'], a:0,
   ex:`(−) çubuk elektronları iter: elektronlar topuzdan yapraklara gider. Topuzdaki elektron <b>azalır</b>, yapraklar <b>biraz daha açılır</b>.`,
   mis:{1:'Aynı işaretli çubuğun yaprakları kapattığını sanmak'}},
  hq:{q:`(+) yüklü bir elektroskobun topuzuna X, Y ve Z cisimleri ayrı ayrı, dokundurulmadan yaklaştırılıyor. X yaklaşınca yapraklar biraz daha açılıyor, Y yaklaşınca biraz kapanıyor, Z yaklaşınca önce kapanıp sonra yeniden açılıyor.<br>I. X (+) yüklüdür.<br>II. Y kesinlikle (−) yüklüdür.<br>III. Z (−) yüklüdür ve yükü elektroskobunkinden çoktur.<br><b>yargılarından hangileri kesinlikle doğrudur?</b>`, o:RM('I','II','I,II','I,III','I,II,III'), a:3,
   ex:`Açılma <b>aynı işaret</b> demektir (I). Biraz kapanma zıt yük ya da <b>nötr iletken</b> olabilir (II kesin değil). Kapanıp açılma <b>zıt ve daha büyük</b> yük gösterir (III).`,
   mis:{4:'Biraz kapanmanın yalnızca zıt yükle olduğunu sanmak'}}},
 /* 5 · Dokunma ve topraklama */
 {part:'B', title:'Elektroskoba dokunma ve topraklama', task:`1) Dört düğmeye sırayla basın. 2) Her dokunmadan sonra paneldeki elektroskobun son yükünü ve yaprakları izleyin.`,
  an:{q:`Ağzına kadar dolu bir su deposu, büyük bir denize bir boruyla bağlanıyor. Depodaki fazla su ne olur?`, o:[`Denize akar, depo boşalır.`,`Depoda kalır.`,`Denizden depoya daha çok su gelir.`], a:0,
   link:`Toprak da çok büyük bir deniz gibidir. Topuza <b>elle dokununca</b> elektroskop topraklanır: fazla yük toprağa gider (ya da eksik elektron topraktan gelir), elektroskop <b>nötrlenir</b> ve yapraklar <b>kapanır</b>.`},
  q:`(+) yüklü bir elektroskobun topuzuna elle dokunulursa yapraklar ne olur?`, o:[`Kapanır.`,`Daha çok açılır.`,`Değişmez.`], a:0,
  bq:`yüklü elektroskoba dokunmada hangisi doğrudur?`, o2:[`Toplam yük paylaşılır; zıt yük fazlaysa yapraklar kapanıp açılır; topraklanınca kapanır.`,`Dokunan cismin yükü ne olursa olsun yapraklar daha çok açılır.`], a2:0,
  idea:`Yüklü elektroskoba yüklü bir iletken <b>dokunursa</b> toplam yük paylaşılır. <b>Aynı işaretli</b> yük → yapraklar <b>daha çok açılır</b>. <b>Eşit ve zıt</b> yük → elektroskop nötrlenir, yapraklar <b>kapanır</b>. <b>Zıt yük daha fazlaysa</b> → yapraklar <b>kapanıp</b> zıt yükle <b>yeniden açılır</b>. Topuza <b>elle dokunmak</b> elektroskobu <b>topraklar</b>: (+) elektroskoba topraktan elektron gelir, (−) elektroskobun elektronları toprağa gider; yapraklar <b>kapanır</b>.`,
  pq:{q:`(−) yüklü bir elektroskobun topuzuna elle dokunuluyor.<br><b>Elektronların geçiş yönü ve yaprakların son durumu nedir?</b>`, cols:['Elektron geçişi','Yapraklar'],
   o:['Elektroskoptan toprağa · Kapanır','Topraktan elektroskoba · Kapanır','Elektroskoptan toprağa · Daha çok açılır','Topraktan elektroskoba · Daha çok açılır','Geçiş olmaz · Değişmez'], a:0,
   ex:`(−) elektroskobun fazla elektronları <b>toprağa</b> gider, elektroskop nötrlenir, yapraklar <b>kapanır</b>.`,
   mis:{1:'Topraklamada elektron yönünü karıştırmak'}},
  hq:{q:`Yükü +2q olan bir elektroskobun topuzuna, yükü −6q olan iletken bir küre dokunduruluyor. Dokunma sırasında elektroskop toplam yükün yarısını alıyor.<br>I. Yapraklar önce kapanır, sonra yeniden açılır.<br>II. Elektroskobun son yükü −2q olur.<br>III. Dokunmadan sonra elektroskop ile küre zıt işaretli yüklüdür.<br><b>yargılarından hangileri doğrudur?</b>`, o:RM('I','II','I,II','I,III','I,II,III'), a:2,
   ex:`Toplam −4q, elektroskop yarısını alır: <b>−2q</b> (II). +2q'dan −2q'ya geçerken yük sıfırdan geçer: yapraklar <b>kapanıp açılır</b> (I). Dokunmadan sonra yükler <b>aynı işaretlidir</b> (III yanlış).`,
   mis:{4:'Dokunmadan sonra yüklerin zıt olabileceğini sanmak'}}}
];
const CH = [
 {name:'İçi boş cisimler', num:'Kısım 1', from:0, to:1, cards:[0,1], c:'#2b8fd6'},
 {name:'Elektroskop', num:'Kısım 2', from:2, to:4, cards:[2,3], c:'#e8590c'}
];
const SEC = ['7.4','7.4','7.5','7.5','7.5'];
const SECNAME = {'7.4':'İçi boş cisimlerde elektriklenme','7.5':'Elektroskop'};
/* özet kartları: küçük çizimler */
const esPic=(ang,s,c)=>{ const r=ang*Math.PI/180, x=Math.sin(r)*34, y=Math.cos(r)*34; return `<circle cx="100" cy="22" r="12" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/><line x1="100" y1="34" x2="100" y2="66" stroke="#94a3b8" stroke-width="4"/><rect x="62" y="48" width="76" height="60" rx="8" fill="#e0f2fe" opacity=".6" stroke="#64748b" stroke-width="1.5"/><line x1="100" y1="66" x2="${(100-x).toFixed(1)}" y2="${(66+y).toFixed(1)}" stroke="#f59e0b" stroke-width="5"/><line x1="100" y1="66" x2="${(100+x).toFixed(1)}" y2="${(66+y).toFixed(1)}" stroke="#f59e0b" stroke-width="5"/>`+(s?`<text x="${(100-x-10).toFixed(1)}" y="${(66+y).toFixed(1)}" font-size="14" font-weight="800" text-anchor="middle" fill="${c}">${s}</text><text x="${(100+x+10).toFixed(1)}" y="${(66+y).toFixed(1)}" font-size="14" font-weight="800" text-anchor="middle" fill="${c}">${s}</text>`:''); };
const ringPic=(spread)=>`<circle cx="100" cy="58" r="44" fill="#cbd5e1"/><circle cx="100" cy="58" r="32" fill="#fff"/>`+Array.from({length:8},(_,i)=>{ const a=(spread?-90+i*45:-90+(i-3.5)*8)*Math.PI/180; return `<text x="${(100+Math.cos(a)*39).toFixed(1)}" y="${(58+Math.sin(a)*39+5).toFixed(1)}" font-size="14" font-weight="800" text-anchor="middle" fill="#e5484d">+</text>`; }).join('');
const SUMM = [
 {t:'İçi boş cisimler', c:'#2b8fd6',
  pic:`<rect width="200" height="115" fill="#eff6ff"/>${ringPic(1)}<text x="100" y="63" font-size="13" font-weight="800" text-anchor="middle" fill="#2b8fd6">0</text>`,
  lines:[['İletkende yük →',['iç yüzeye toplanır','dış yüzeye dağılır'],1],['İletkenin iç yüzeyinde yük →',['bulunmaz','birikir'],0],['Yalıtkanda yük →',['her yere dağılır','verildiği yerde kalır'],1]]},
 {t:'İçten · dıştan dokunma', c:'#7c3aed',
  pic:`<rect width="200" height="115" fill="#f5f3ff"/><circle cx="100" cy="58" r="44" fill="#cbd5e1"/><circle cx="100" cy="58" r="32" fill="#fff"/><rect x="92" y="10" width="16" height="16" fill="#f5f3ff"/><line x1="100" y1="0" x2="100" y2="74" stroke="#a16207" stroke-width="3"/><circle cx="100" cy="80" r="9" fill="#e2e8f0" stroke="#334155" stroke-width="2"/><text x="100" y="85" font-size="11" font-weight="800" text-anchor="middle">0</text>`,
  lines:[['İç yüzeye dokunan küre →',['yükünün tamamını verir','yükünü eşit paylaşır'],0],['Dış yüzeye dokunmada yük →',['hep içi boş küreye geçer','yarıçaplar oranında paylaşılır'],1]]},
 {t:'Elektroskop', c:'#e8590c',
  pic:`<rect width="200" height="115" fill="#fff7ed"/>${esPic(30,'−','#2b8fd6')}`,
  lines:[['Yüklü elektroskobun yaprakları →',['açılır','kapanır'],0],['Dokunmada elektroskop çubukla →',['zıt işaretli yüklenir','aynı işaretli yüklenir'],1],['Yük artınca yapraklar →',['daha çok açılır','daha çok kapanır'],0],['Nötr elektroskoba yüklü çubuk yaklaşınca yapraklar →',['kapalı kalır','açılır'],1]]},
 {t:'Yaklaştırma · topraklama', c:'#16a34a',
  pic:`<rect width="200" height="115" fill="#ecfdf3"/>${esPic(8,'','')}<text x="100" y="112" font-size="12" font-weight="800" text-anchor="middle" fill="#16a34a">⏚ kapanır</text>`,
  lines:[['Aynı işaretli çubuk yaklaşınca yapraklar →',['biraz daha açılır','biraz kapanır'],0],['Yapraklar biraz kapanırsa çubuk →',['kesinlikle zıt yüklü','zıt yüklü veya nötr'],1],['Kapanıp yeniden açılırsa çubuk →',['zıt ve daha çok yüklü','nötr'],0],['Elektroskop topraklanınca yapraklar →',['kapanır','açılır'],0]]}
];
/* özet sorusu: özetin bütün fikirleri, kolay */
const SUMQ = {q:`I. Yüklü iletkende yük dış yüzeye dağılır; yalıtkanda verildiği yerde kalır.<br>II. İçi boş iletkenin iç yüzeyine dokunan küre, yükünü onunla eşit paylaşır.<br>III. Nötr elektroskoba dokunan yüklü çubuk onu aynı işaretle yükler; yük arttıkça yapraklar daha çok açılır.<br>IV. Yüklü elektroskoba yaklaşan cisim yaprakları biraz kapatırsa cisim kesinlikle zıt yüklüdür.<br>V. Topraklanan elektroskobun yaprakları kapanır.<br><b>yargılarından hangileri doğrudur?</b>`,
 o:['I ve III','I, III ve V','I, II, III ve V','III, IV ve V','I, III, IV ve V'], a:1,
 ex:`II yanlış: içten dokunan küre yükünün <b>tamamını</b> verir. IV yanlış: biraz kapanma <b>nötr iletkenle</b> de olur. Diğerleri doğru.`,
 mis:{2:'İçten dokunmada yükün paylaşıldığını sanmak'}};

const K='#16a34a', O='#e8590c', Z='#e5484d';
/* sınav pratiği: 6 soru · 3 kolay, 2 orta, 1 zor */
const EX = [
 {lvl:'KOLAY', c:K, fig:'',
  q:`İçi boş iletken bir küreye (+) yük veriliyor.<br>I. Yükler kürenin dış yüzeyine dağılır.<br>II. Kürenin iç yüzeyinde yük bulunmaz.<br>III. Küre yalıtkan olsaydı yükler yine dış yüzeyin her yerine dağılırdı.<br><b>yargılarından hangileri doğrudur?</b>`, o:RM('I','II','I,II','I,III','I,II,III'), a:2,
  ex:`İletkende yük dış yüzeye dağılır, iç yüzeyde yük olmaz (I, II). Yalıtkanda yük <b>verildiği yerde</b> kalır (III yanlış).`,
  mis:{4:'Yalıtkanda da yükün dağıldığını sanmak'}},
 {lvl:'KOLAY', c:K, fig:'',
  q:`Nötr bir elektroskobun topuzuna (−) yüklü bir çubuk dokunduruluyor.<br><b>Elektroskobun yük işareti ve yaprakların durumu nedir?</b>`, cols:['Elektroskop','Yapraklar'],
  o:['(−) · Açılır','(+) · Açılır','(−) · Kapalı kalır','Nötr · Kapalı kalır','(+) · Kapalı kalır'], a:0,
  ex:`Dokunmada elektroskop çubukla <b>aynı işaretli</b> yüklenir: (−). Yüklü yapraklar birbirini iter ve <b>açılır</b>.`,
  mis:{1:'Dokunmada elektroskobun zıt yüklendiğini sanmak'}},
 {lvl:'KOLAY', c:K, fig:'',
  q:`(−) yüklü bir elektroskobun topuzuna elle dokunuluyor.<br><b>Buna göre aşağıdakilerden hangisi doğrudur?</b>`,
  o:[`Topraktan elektroskoba elektron geçer.`,`Elektroskoptan toprağa elektron geçer ve yapraklar kapanır.`,`Yapraklar daha çok açılır.`,`Elektroskop (+) yüklenir.`,`Yapraklar açık kalır.`], a:1,
  ex:`El elektroskobu topraklar: fazla elektronlar <b>toprağa</b> gider, elektroskop nötrlenir, yapraklar <b>kapanır</b>.`,
  mis:{0:'Topraklamada elektron yönünü karıştırmak'}},
 {lvl:'ORTA', c:O, fig:'',
  q:`İçi boş iletken K küresinin yükü +3q'dur. Yükü +4q olan küçük iletken L küresi, K'nin içine sokulup iç yüzeyine dokunduruluyor ve çıkarılıyor.<br><b>K ve L'nin son yükleri nedir?</b>`, cols:['K','L'],
  o:['+7q · 0','+3,5q · +3,5q','+3q · +4q','0 · +7q','+4q · +3q'], a:0,
  ex:`İçten dokunan L yükünün <b>tamamını</b> verir: L = 0, K = 3q + 4q = <b>+7q</b>.`,
  mis:{1:'İçten dokunmada yükün eşit paylaşıldığını sanmak'}},
 {lvl:'ORTA', c:O, fig:'',
  q:`(+) yüklü bir elektroskobun topuzuna X ve Y çubukları ayrı ayrı, dokundurulmadan yaklaştırılıyor. X yaklaşınca yapraklar biraz daha açılıyor, Y yaklaşınca biraz kapanıyor.<br>I. X (+) yüklüdür.<br>II. Y (−) yüklüdür.<br>III. Y yüklüdür.<br><b>yargılarından hangileri kesinlikle doğrudur?</b>`, o:RM('I','II','III','I,II','I,III'), a:0,
  ex:`Açılma <b>aynı işaret</b> gösterir: X (+) (I). Biraz kapanma (−) yükle de, <b>nötr iletkenle</b> de olur: Y için kesin bir şey söylenemez.`,
  mis:{3:'Biraz kapanmanın yalnızca zıt yükle olduğunu sanmak'}},
 {lvl:'ZOR', c:Z, fig:'',
  q:`Yükü −4q olan küçük iletken L küresi, nötr ve içi boş iletken K küresinin içine sokulup iç yüzeyine dokunduruluyor ve çıkarılıyor. Sonra L, nötr bir elektroskobun topuzuna dokunduruluyor. K ise (+) yüklü başka bir elektroskobun topuzuna dokundurulmadan yaklaştırılıyor.<br>I. L'nin dokunduğu elektroskobun yaprakları açılır.<br>II. K'nin yükü −4q'dur.<br>III. K yaklaştırılan elektroskobun yaprakları kapanmaya başlar.<br><b>yargılarından hangileri doğrudur?</b>`, o:RM('I','II','I,II','II,III','I,II,III'), a:3,
  ex:`İçten dokunan L yükünün tamamını verir: L nötr, K <b>−4q</b> (II). Nötr L elektroskobu açamaz (I yanlış). (−) K, (+) elektroskoba yaklaşınca yapraklar <b>kapanmaya</b> başlar (III).`,
  mis:{4:'İçten dokunmadan sonra L’nin yüklü kaldığını sanmak'}}
];
/* ödev: aynı stiller, farklı sorular (6 soru) + 🔁 7.1-7.3 tekrar sorusu */
const HW = [
 {lvl:'KOLAY', c:K, fig:'',
  q:`İçi boş iletken bir silindir (−) yükleniyor.<br><b>Silindirin yükleri nerede bulunur?</b>`, o:[`Dış yüzeyde`,`İç yüzeyde`,`İç ve dış yüzeyde eşit olarak`,`Yalnızca dokunulan yerde`,`Silindirin içindeki havada`], a:0,
  ex:`İletkende aynı cins yükler birbirini iter ve <b>dış yüzeye</b> dağılır.`,
  mis:{3:'İletkeni yalıtkan gibi düşünmek'}},
 {lvl:'KOLAY', c:K, fig:'',
  q:`Nötr bir elektroskobun topuzuna (+) yüklü bir çubuk dokundurulmadan yaklaştırılıyor.<br><b>Topuz ve yaprakların yük işaretleri nedir?</b>`, cols:['Topuz','Yapraklar'], o:TBO(['+','−','Nötr'],'10','01','00','22','11'), a:0,
  ex:`(+) çubuk elektronları <b>topuza</b> çeker: topuz (−), elektron kaybeden yapraklar (+) olur ve açılır.`,
  mis:{1:'Yakın uçta aynı işaretli yük biriktiğini sanmak'}},
 {lvl:'KOLAY', c:K, fig:'',
  q:`(+) yüklü bir elektroskobun topuzuna elle dokunuluyor.<br><b>Elektronların geçiş yönü ve yaprakların son durumu nedir?</b>`, cols:['Elektron geçişi','Yapraklar'],
  o:['Topraktan elektroskoba · Kapanır','Elektroskoptan toprağa · Kapanır','Topraktan elektroskoba · Daha çok açılır','Geçiş olmaz · Değişmez','Elektroskoptan toprağa · Daha çok açılır'], a:0,
  ex:`(+) elektroskobun elektron eksiği <b>topraktan</b> gelen elektronlarla kapanır: elektroskop nötrlenir, yapraklar <b>kapanır</b>.`,
  mis:{1:'Topraklamada elektron yönünü karıştırmak'}},
 {lvl:'ORTA', c:O, fig:'',
  q:`Yarıçapı 2r olan içi boş iletken K küresinin yükü +6q, yarıçapı r olan küçük iletken L küresinin yükü +3q'dur. L, K'nin dış yüzeyine dokundurulup ayrılırsa L'nin yükü q₁ olur. Aynı başlangıçla L, K'nin iç yüzeyine dokundurulup çıkarılırsa L'nin yükü q₂ olur.<br><b>q₁ ve q₂ nedir?</b>`, cols:['q₁','q₂'],
  o:['+3q · 0','+4,5q · 0','0 · +3q','+3q · +3q','+4,5q · +4,5q'], a:0,
  ex:`Dıştan: toplam 9q, r:2r oranında → L = <b>+3q</b>. İçten: L yükünün tamamını verir → <b>0</b>.`,
  mis:{1:'Dıştan dokunmada yükü eşit paylaştırmak'}},
 {lvl:'ORTA', c:O, fig:'',
  q:`(−) yüklü bir elektroskobun topuzuna X çubuğu dokundurulmadan yaklaştırılıyor; yapraklar önce kapanıyor, sonra yeniden açılıyor.<br>I. X (+) yüklüdür.<br>II. X'in yükü elektroskobunkinden fazladır.<br>III. X nötr bir iletken olabilir.<br><b>yargılarından hangileri doğrudur?</b>`, o:RM('I','II','I,II','I,III','I,II,III'), a:2,
  ex:`Kapanıp yeniden açılma, cismin <b>zıt</b> yüklü (I) ve yükünün <b>daha fazla</b> (II) olduğunu gösterir. Nötr iletken yaprakları yalnızca biraz kapatır (III yanlış).`,
  mis:{4:'Nötr cismin yaprakları kapatıp açabileceğini sanmak'}},
 {lvl:'ZOR', c:Z, fig:'',
  q:`Yarıçapı 3r olan içi boş iletken K küresinin yükü −2q'dur. Yarıçapları r olan L ve M kürelerinin her birinin yükü +5q'dur. Önce L, K'nin içine sokulup iç yüzeyine dokunduruluyor ve çıkarılıyor. Sonra M, K'nin dış yüzeyine dokundurulup ayrılıyor.<br><b>M'nin son yükü kaç q olur?</b>`, o:['+2','+4','+5','+1','0'], a:0,
  ex:`L içten: K = −2q + 5q = +3q, L = 0. M dıştan: toplam 8q, r:3r oranında → M = 8q · 1/4 = <b>+2q</b>.`,
  mis:{1:'Dıştan dokunmada yükü eşit paylaştırmak'}},
 {lvl:'KOLAY', c:K, fig:'', rev:'7.1-7.3',
  q:`Özdeş iletken K ve L kürelerinin yükleri sırasıyla +8q ve −2q'dur. Küreler dokundurulup ayrılıyor.<br><b>Buna göre K'nin son yükü kaç q olur?</b>`, o:['+3','+5','+6','−3','+4'], a:0,
  ex:`Toplam +6q, özdeş küreler eşit paylaşır: <b>+3q</b>.`,
  mis:{2:'Toplam yükü paylaştırmayı unutmak'}}
];
