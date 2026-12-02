const TOPIC = {no:'7.1-7.3', name:'Elektrik Yükleri ve Elektriklenme', id:'7-1-7-3-elektrik-yukleri-ve-elektriklenme', welcome:'Elektrostatik Laboratuvarına hoş geldiniz! ⚡', badge:'Elektrostatik', icon:'⚡', curriculum:'YKS'};
/* 6 deney (kullanım tasarrufu: 9 fikir 6 deneyde) · 2 kısım × 3 deney */
const RM=(...a)=>ROM(...a);
const LV = [
 /* 1 · Atomun yükü */
 {part:'A', title:'Atomun yükü', task:`1) Dört düğmeye sırayla basın. 2) Her durumda paneldeki proton ve elektron sayılarını karşılaştırın.`,
  an:{q:`Cüzdanınızda 5 TL para ve 5 TL'lik bir borç notu var. Cüzdanınızın net değeri nedir?`, o:[`0 TL; ama cüzdan boş değildir.`,`10 TL`,`Cüzdan tamamen boştur.`], a:0,
   link:`Nötr cisim de böyledir: içinde (+) yük (proton) ve (−) yük (elektron) <b>vardır</b>. Sayıları eşit olduğu için <b>net yük sıfırdır</b>.`},
  q:`Nötr (yüksüz) bir cisim için hangisi doğrudur?`, o:[`Proton ve elektron sayıları eşittir.`,`Hiç elektrik yükü yoktur.`,`Yalnızca nötronları vardır.`], a:0,
  bq:`bir cisim elektrikle nasıl yüklenir?`, o2:[`Elektron alarak veya vererek`,`Proton alarak veya vererek`], a2:0,
  idea:`Proton <b>(+)</b>, elektron <b>(−)</b> yüklüdür; nötron <b>yüksüzdür</b>. Proton ve elektronun yük miktarı eşittir: <b>1 e.y. = 1,6·10⁻¹⁹ C</b>. Net yük e.y.'nin <b>tam katıdır</b>. <b>Nötr</b>: proton = elektron (yük yok demek değildir). <b>(+) yüklü</b>: elektron vermiş, proton > elektron. <b>(−) yüklü</b>: elektron almış, elektron > proton. Proton çekirdekten koparılamaz: yüklenme <b>elektron alıp vermekle</b> olur.`,
  pq:{q:`I. Nötr bir cisimde hiç elektrik yükü yoktur.<br>II. Elektron kaybeden nötr bir cisim (+) yüklenir.<br>III. Proton sayısı elektron sayısından fazla olan cisim (−) yüklüdür.<br><b>yargılarından hangileri doğrudur?</b>`, o:RM('I','II','I,II','II,III','I,II,III'), a:1,
   ex:`Yalnız II doğru. Nötr cisimde proton ve elektron <b>vardır</b>, sayıları eşittir (I yanlış). Proton fazlası olan cisim <b>(+)</b> yüklüdür (III yanlış).`,
   mis:{2:'Nötr cismi hiç yük içermeyen cisim sanmak'}},
  hq:{q:`Nötr bir cisim 5·10¹⁹ tane elektron kaybediyor.<br><b>Buna göre cismin son yükü kaç C olur?</b> (1 e.y. = 1,6·10⁻¹⁹ C)`, o:['−8','+8','+0,8','−0,8','+80'], a:1,
   ex:`Yük = 5·10¹⁹ · 1,6·10⁻¹⁹ = 8 C. Elektron kaybeden cisim <b>(+)</b> yüklenir: <b>+8 C</b>.`,
   mis:{0:'Elektron kaybeden cismin (−) yüklendiğini sanmak'}}},
 /* 2 · İtme–çekme ve kuvvet */
 {part:'B', title:'İtme, çekme ve kuvvet', task:`1) İlk üç düğmede küreleri izleyin: itiyorlar mı, çekiyorlar mı? 2) Son iki düğmede ip açısı α nasıl değişiyor?`,
  an:{q:`İki mıknatısın aynı kutuplarını birbirine yaklaştırırsanız ne olur?`, o:[`Birbirini iterler.`,`Birbirini çekerler.`,`Hiçbir şey olmaz.`], a:0,
   link:`Elektrik yükleri de böyle davranır: <b>aynı cins</b> yükler birbirini <b>iter</b>, <b>zıt cins</b> yükler birbirini <b>çeker</b>. (Mıknatıs yalnızca bir benzetmedir: kutup ile elektrik yükü farklı şeylerdir.)`},
  q:`İpe asılı iki (+) yüklü küre birbirine yaklaştırılırsa ne olur?`, o:[`Birbirini iterler.`,`Birbirini çekerler.`,`Birbirini etkilemezler.`], a:0,
  bq:`yükler arasındaki elektriksel kuvvet:`, o2:[`Yük artınca artar, uzaklık artınca azalır.`,`Yük artınca azalır, uzaklık artınca artar.`], a2:0,
  idea:`Aynı cins yükler birbirini <b>iter</b>, zıt cins yükler birbirini <b>çeker</b>. Kuvvet, yüklerden biri veya ikisi <b>artınca artar</b>; aradaki uzaklık <b>artınca azalır</b>. İpli sarkaçta kuvvet büyüdükçe ipin düşeyle yaptığı <b>α açısı büyür</b>.`,
  pq:{q:`Yüklü K ve L küreleri arasındaki uzaklık azaltılıyor. Başka bir deneyde ise yalnız K'nin yükü artırılıyor.<br><b>Her değişiklikte K ile L arasındaki elektriksel kuvvet nasıl değişir?</b>`, cols:['Uzaklık azalınca','K’nin yükü artınca'],
   o:TBO(['Artar','Azalır','Değişmez'],'00','11','01','10','22'), a:0,
   ex:`Uzaklık azalınca kuvvet <b>artar</b>; yük artınca kuvvet <b>artar</b>.`,
   mis:{3:'Uzaklık azalınca kuvvetin azaldığını sanmak'}},
  hq:{q:`İpe asılı yüklü K ve L küreleri birbirini iterek, ipleri düşeyle eşit α açısı yapacak şekilde dengededir.<br>I. Yalnız aralarındaki uzaklık azaltılırsa α artar.<br>II. Yalnız K'nin yükü artırılırsa α artar.<br>III. K ve L zıt işaretli yüklüdür.<br><b>yargılarından hangileri doğrudur?</b>`, o:RM('I','II','I,II','I,III','I,II,III'), a:2,
   ex:`Uzaklık azalınca veya yük artınca kuvvet büyür, α artar (I, II). Birbirini iten yükler <b>aynı işaretlidir</b> (III yanlış).`,
   mis:{4:'Birbirini iten yüklerin zıt işaretli olduğunu sanmak'}}},
 /* 3 · İletken ve yalıtkan */
 {part:'C', title:'İletken ve yalıtkan', task:`1) Önce 🔩 Demir çubuk, sonra 🪵 Tahta çubuk düğmesine basın: B küresi yükleniyor mu? 2) Sonra 🥛 ve ⚪ düğmelerine basın: yük nerede kalıyor?`,
  an:{q:`Koridordaki insanlar serbestçe yürüyebilir. Sinemada herkes koltuğuna oturmuşsa ne olur?`, o:[`Herkes yerinde kalır, dolaşamaz.`,`Herkes serbestçe dolaşır.`,`Yalnızca öndekiler dolaşır.`], a:0,
   link:`Yalıtkanda elektronlar koltuğa oturmuş seyirciler gibidir: çekirdeğe <b>sıkı bağlıdır</b>, yerinden ayrılmaz. İletkende ise <b>serbest elektronlar</b> koridordaki insanlar gibi serbestçe dolaşır.`},
  q:`Yüklü bir metal küre, nötr bir metal küreye tahta çubukla bağlanırsa nötr küre ne olur?`, o:[`Nötr kalır.`,`Aynı cins yükle yüklenir.`,`Zıt cins yükle yüklenir.`], a:0,
  bq:`iletken ve yalıtkan için hangisi doğrudur?`, o2:[`İletkende serbest elektronlar vardır; metaller iyi iletkendir.`,`Yalıtkanda elektronlar serbestçe dolaşır; metaller yalıtkandır.`], a2:0,
  idea:`<b>İletken</b>: yükler serbestçe hareket eder (çelik, altın, alüminyum, bakır; musluk suyu, tuzlu su, limonlu su, sirke). <b>Yalıtkan</b>: yükler hareket edemez (cam, tahta, ipek, yün, plastik; saf su, şekerli su, ispirto, yağ). İletkende <b>serbest elektronlar</b> vardır. Yalıtkan yüklenirse yük <b>yalnızca o bölgede</b> kalır; iletken yüklenirse yük <b>dış yüzeye</b> dağılır.`,
  pq:{q:`I. Bakır<br>II. Saf su<br>III. Tuzlu su<br><b>verilenlerden hangileri elektriksel iletkendir?</b>`, o:RM('I','II','I,II','I,III','I,II,III'), a:3,
   ex:`Bakır (metal) ve tuzlu su iletkendir. Saf su <b>yalıtkandır</b>.`,
   mis:{4:'Saf suyu iletken sanmak'}},
  hq:{q:`Yüklü iletken K küresi, nötr iletken L küresine önce tahta çubukla, sonra çelik çubukla bağlanıyor.<br>I. Tahta çubukla bağlanınca L yüklenir.<br>II. Çelik çubukla bağlanınca L yüklenir.<br>III. L yüklenince yükü L'nin dış yüzeyine dağılır.<br><b>yargılarından hangileri doğrudur?</b>`, o:RM('I','II','I,II','II,III','I,II,III'), a:3,
   ex:`Tahta yalıtkandır, yük geçmez (I yanlış). Çelik iletkendir, L yüklenir (II) ve iletkende yük <b>dış yüzeye</b> dağılır (III).`,
   mis:{4:'Tahtayı iletken sanmak'}}},
 /* 4 · Sürtünmeyle elektriklenme */
 {part:'A', title:'Sürtünmeyle elektriklenme', task:`1) Üç düğmeye sırayla basın. 2) Paneldeki geçen elektron sayısını ve toplam yükü izleyin.`,
  an:{q:`Arkadaşınız size 5 çıkartma veriyor. İkinizin toplam çıkartma sayısı ne olur?`, o:[`Değişmez.`,`5 artar.`,`5 azalır.`], a:0,
   link:`Sürtünmede de bir cisim elektron <b>verir</b>, öteki <b>aynı sayıda</b> elektron alır. Bu yüzden cisimler <b>eşit miktarda, zıt işaretli</b> yüklenir ve <b>toplam yük korunur</b>.`},
  q:`Nötr yün kumaş ile nötr ebonit çubuk birbirine sürtülürse ne olur?`, o:[`Eşit miktarda, zıt işaretli yüklenirler.`,`İkisi de aynı işaretli yüklenir.`,`Yük miktarları farklı olur.`], a:0,
  bq:`sürtünmeyle elektriklenmede hangisi doğrudur?`, o2:[`Cisimlerden en az biri yalıtkan olmalıdır; toplam yük korunur.`,`İki cisim de iletken olmalıdır; toplam yük artar.`], a2:0,
  idea:`Sürtünmede elektron bir cisimden ötekine geçer: nötr cisimler <b>eşit miktarda, zıt işaretli</b> yüklenir. Yün <b>(+)</b> – ebonit <b>(−)</b>; ipek <b>(−)</b> – cam <b>(+)</b>. Cisimlerden <b>en az biri yalıtkan</b> olmalıdır. Sistemin <b>toplam yükü korunur</b>.`,
  pq:{q:`Nötr cam çubuk, nötr ipek kumaşa sürtülüyor.<br><b>Cam ve ipeğin son yük işaretleri nedir?</b>`, cols:['Cam','İpek'], o:TBO(['+','−','Nötr'],'01','10','00','22','02'), a:0,
   ex:`Cam elektron verir <b>(+)</b>, ipek elektron alır <b>(−)</b>.`,
   mis:{1:'Cam ile ipeğin yük işaretlerini karıştırmak'}},
  hq:{q:`Nötr plastik bir tarak, nötr kuru saça sürtülüyor ve tarak (−) yükleniyor.<br>I. Saç elektron kaybetmiştir.<br>II. Tarak ile saçın yük miktarları eşittir.<br>III. Tarağın yükü tarağın her yerine dağılır.<br><b>yargılarından hangileri doğrudur?</b>`, o:RM('I','II','I,II','I,III','I,II,III'), a:2,
   ex:`Tarağın aldığı elektronu saç vermiştir (I); yükler eşit ve zıttır (II). Plastik <b>yalıtkandır</b>: yük yalnızca sürtünen bölgede kalır (III yanlış).`,
   mis:{4:'Yalıtkanda yükün her yere dağıldığını sanmak'}}},
 /* 5 · Dokunma ve topraklama */
 {part:'B', title:'Dokunma ve topraklama', task:`1) Dört düğmeye sırayla basın. 2) Her durumda paneldeki toplam yükü, son yükleri ve geçen yükü okuyun.`,
  an:{q:`Biri geniş, biri dar iki su deposu alttan bir boruyla bağlanıyor. Su durunca hangisi doğrudur?`, o:[`Su seviyeleri eşit olur; geniş depoda daha çok su olur.`,`İki depoda eşit miktarda su olur.`,`Suyun hepsi dar depoya geçer.`], a:0,
   link:`Dokunan iletken kürelerde de yük, <b>elektriksel potansiyel eşitlenene</b> kadar akar. Büyük küre, geniş depo gibi <b>daha çok yük</b> alır: yük <b>yarıçaplar oranında</b> paylaşılır. Toprak ise çok büyük bir depo gibidir.`},
  q:`Özdeş iki iletken küreden birinin yükü +6q, ötekisi nötrdür. Dokundurulup ayrılırlarsa son yükler ne olur?`, o:[`+3q ve +3q`,`+6q ve 0`,`+3q ve −3q`], a:0,
  bq:`dokunmayla elektriklenmede hangisi doğrudur?`, o2:[`Toplam yük yarıçaplar oranında paylaşılır; son yükler zıt işaretli olamaz.`,`Toplam yük her zaman eşit paylaşılır; son yükler zıt işaretli olabilir.`], a2:0,
  idea:`Dokunmayla elektriklenme <b>iletkenlerde</b> olur. Elektron geçişi <b>potansiyeller eşitlenene</b> kadar sürer. Küreler toplam yükü <b>yarıçapları oranında</b> paylaşır: q′ = q<sub>net</sub>·r / (r<sub>K</sub>+r<sub>L</sub>). Son yükler <b>aynı işaretli</b> olur ya da ikisi de <b>nötr</b> olur; zıt olamaz. Toplam yük korunur. <b>Topraklama</b>: (−) yüklü iletken fazla elektronunu toprağa verir, (+) yüklü iletken topraktan elektron alır; iki durumda da <b>nötrlenir</b>.`,
  pq:{q:`Yarıçapları r ve 2r olan iletken K ve L kürelerinin yükleri sırasıyla +4q ve +5q'dur. Küreler dokundurulup ayrılıyor.<br><b>Buna göre K'nin son yükü kaç q olur?</b>`, o:['+3','+4,5','+6','+4','+5'], a:0,
   ex:`q<sub>net</sub> = 9q. K'nin payı: 9q · r / 3r = <b>+3q</b> (L: +6q).`,
   mis:{1:'Yükün her zaman eşit paylaşıldığını sanmak'}},
  hq:{q:`Özdeş iletken K ve L kürelerinin yarıçapı r, M küresinin yarıçapı 2r'dir. K'nin yükü +5q, L'nin yükü q<sub>L</sub>, M nötrdür. K önce L'ye dokundurulup ayrılıyor, sonra nötr M'ye dokundurulup ayrılıyor.<br><b>M'nin son yükü +2q olduğuna göre q<sub>L</sub> kaç q'dur?</b>`, o:['+1','+2','−1','+3','−2'], a:0,
   ex:`K ile L'den sonra K: (5 + q<sub>L</sub>)/2. M'nin payı bunun 2r/3r'si: (5 + q<sub>L</sub>)/3 = 2 → q<sub>L</sub> = <b>+1q</b>.`,
   mis:{3:'Farklı yarıçaplı kürelerde yükü eşit paylaştırmak'}}},
 /* 6 · Etki ile elektriklenme */
 {part:'C', title:'Etki ile elektriklenme', task:`1) Dört düğmeye sırayla basın. 2) Her durumda K ve L'deki yükleri ve paneli izleyin.`,
  an:{q:`Koridorda yüksek sesli bir hoparlör size yaklaşıyor. Ne yaparsınız? Hoparlör gidince ne olur?`, o:[`Uzak tarafa kaçarım; hoparlör gidince yerime dönerim.`,`Hiç kıpırdamam.`,`Hoparlöre doğru gider, orada kalırım.`], a:0,
   link:`(−) yüklü cisim yaklaşınca iletkendeki serbest elektronlar da <b>uzak uca kaçar</b>: yakın uç (+), uzak uç (−) olur. Cisim uzaklaşınca elektronlar <b>geri döner</b>: etki ile elektriklenme <b>geçicidir</b>.`},
  q:`(−) yüklü bir çubuk, nötr bir metal çubuğun bir ucuna dokunmadan yaklaştırılırsa yakın uç ne olur?`, o:[`(+) yüklenir.`,`(−) yüklenir.`,`Nötr kalır.`], a:0,
  bq:`etki ile elektriklenmede hangisi doğrudur?`, o2:[`Uçlarda eşit ve zıt yük birikir; ayırma veya topraklama ile kalıcı olur.`,`Yakın uçta yaklaştırılan cisimle aynı yük birikir; her zaman kalıcıdır.`], a2:0,
  idea:`Yüklü cisim nötr iletkene <b>dokunmadan</b> yaklaştırılır; serbest elektronlar itilir veya çekilir. <b>Yakın uçta zıt</b>, <b>uzak uçta aynı</b> işaretli ve <b>eşit miktarda</b> yük birikir. Yüklü cisim nötr iletkeni <b>çeker</b> (zıt yükler daha yakındır). Etki ile elektriklenme <b>geçicidir</b>. Kalıcı yapmak için yüklü cisim yakındayken cisimler <b>ayrılır</b> ya da <b>topraklanır</b>, sonra yüklü cisim uzaklaştırılır.`,
  pq:{q:`Birbirine dokunan nötr iletken K ve L cisimlerine, (+) yüklü bir cisim K tarafından yaklaştırılıyor. Önce K ve L ayrılıyor, sonra yüklü cisim uzaklaştırılıyor.<br><b>K ve L'nin son yük işaretleri nedir?</b>`, cols:['K','L'], o:TBO(['+','−','Nötr'],'10','01','22','00','11'), a:0,
   ex:`Elektronlar (+) cisme doğru çekilir: yakın K <b>(−)</b>, uzak L <b>(+)</b>. Ayrılınca yükler kalıcı olur.`,
   mis:{1:'Yakın uçta aynı işaretli yük biriktiğini sanmak'}},
  hq:{q:`(+) yüklü bir çubuk, yalıtkan ayak üzerindeki nötr metal küreye dokundurulmadan yaklaştırılıyor. Çubuk yakındayken küre topraklanıyor; sonra toprak bağlantısı kesilip çubuk uzaklaştırılıyor.<br>I. Topraklama sırasında topraktan küreye elektron geçer.<br>II. Kürenin son yükü (−) olur.<br>III. Toprak bağlantısı kesilmeden çubuk uzaklaştırılsaydı küre nötr kalırdı.<br><b>yargılarından hangileri doğrudur?</b>`, o:RM('I','II','I,II','II,III','I,II,III'), a:4,
   ex:`(+) çubuk elektronları çeker: topraktan küreye elektron gelir (I), küre (−) kalır (II). Bağlantı kesilmeden çubuk giderse fazla elektron toprağa döner, küre nötr kalır (III).`,
   mis:{3:'Topraklamada elektron yönünü karıştırmak'}}}
];
const CH = [
 {name:'Yük, kuvvet, iletken', num:'Kısım 1', from:0, to:2, cards:[0,1], c:'#2b8fd6'},
 {name:'Elektriklenme çeşitleri', num:'Kısım 2', from:3, to:5, cards:[2,3], c:'#e8590c'}
];
const SEC = ['7.1-7.3','7.1-7.3','7.1-7.3','7.1-7.3','7.1-7.3','7.1-7.3'];
const SECNAME = {'7.1-7.3':'Yük ve yüklenme · İletken ve yalıtkan · Elektriklenme çeşitleri (s.161–166)'};
/* özet kartları */
const sp=(x,y,r,s,n,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/>`+Array.from({length:n},(_,i)=>{const a=i*2*Math.PI/n; return `<text x="${(x+Math.cos(a)*(r-9)).toFixed(1)}" y="${(y+Math.sin(a)*(r-9)+5).toFixed(1)}" font-size="15" font-weight="800" text-anchor="middle" fill="${c}">${s}</text>`;}).join('');
const SUMM = [
 {t:'Elektrik yükü', c:'#2b8fd6',
  pic:`<rect width="200" height="115" fill="#eff6ff"/><circle cx="100" cy="58" r="12" fill="#ef4444"/><text x="100" y="63" font-size="14" font-weight="800" text-anchor="middle" fill="#fff">+</text><ellipse cx="100" cy="58" rx="70" ry="34" fill="none" stroke="#94a3b8" stroke-width="2"/><circle cx="170" cy="58" r="8" fill="#2b8fd6"/><circle cx="30" cy="58" r="8" fill="#2b8fd6"/><text x="170" y="62" font-size="12" font-weight="800" text-anchor="middle" fill="#fff">−</text><text x="30" y="62" font-size="12" font-weight="800" text-anchor="middle" fill="#fff">−</text>`,
  lines:[['Protonun yükü →',['(+)','(−)'],0],['Nötr cisimde →',['proton = elektron','hiç yük yok'],0],['Cisim yüklenirken →',['elektron alır veya verir','proton alır veya verir'],0]]},
 {t:'Kuvvet · iletken', c:'#7c3aed',
  pic:`<rect width="200" height="115" fill="#f5f3ff"/><line x1="70" y1="10" x2="50" y2="70" stroke="#334155" stroke-width="2"/><line x1="130" y1="10" x2="150" y2="70" stroke="#334155" stroke-width="2"/><circle cx="50" cy="76" r="12" fill="#fca5a5"/><circle cx="150" cy="76" r="12" fill="#fca5a5"/><text x="50" y="81" font-size="15" font-weight="800" text-anchor="middle">+</text><text x="150" y="81" font-size="15" font-weight="800" text-anchor="middle">+</text><text x="100" y="105" font-size="13" font-weight="800" text-anchor="middle" fill="#7c3aed">iterler</text>`,
  lines:[['Aynı cins yükler →',['iter','çeker'],0],['Uzaklık artınca kuvvet →',['artar','azalır'],1],['Serbest elektronları olan madde →',['iletken','yalıtkan'],0],['Yüklü yalıtkanda yük →',['her yere dağılır','o bölgede kalır'],1]]},
 {t:'Sürtünme · dokunma', c:'#e8590c',
  pic:`<rect width="200" height="115" fill="#fff7ed"/>${sp(60,58,30,'+',4,'#e5484d')}${sp(140,58,30,'+',4,'#e5484d')}<text x="100" y="108" font-size="13" font-weight="800" text-anchor="middle" fill="#e8590c">yarıçaplar oranında</text>`,
  lines:[['Sürtünmede nötr cisimler →',['eşit ve zıt yüklenir','aynı işaretli yüklenir'],0],['Dokunmada toplam yük →',['her zaman eşit paylaşılır','yarıçaplar oranında paylaşılır'],1],['Dokunmadan sonra yükler →',['zıt olamaz','zıt olabilir'],0],['Sürtünme ve dokunmada toplam yük →',['korunur','artar'],0]]},
 {t:'Topraklama · etki', c:'#16a34a',
  pic:`<rect width="200" height="115" fill="#ecfdf3"/><circle cx="30" cy="55" r="16" fill="#93c5fd"/><text x="30" y="61" font-size="18" font-weight="800" text-anchor="middle">−</text><rect x="70" y="40" width="110" height="30" rx="6" fill="#f1f5f9" stroke="#64748b" stroke-width="2"/><text x="80" y="62" font-size="16" font-weight="800" fill="#e5484d">+ +</text><text x="150" y="62" font-size="16" font-weight="800" fill="#2b8fd6">− −</text><text x="125" y="100" font-size="13" font-weight="800" text-anchor="middle" fill="#16a34a">geçici</text>`,
  lines:[['(−) iletken topraklanınca elektron →',['toprağa gider','topraktan gelir'],0],['Etkide yakın uçta →',['aynı işaretli yük','zıt işaretli yük'],1],['Etki ile elektriklenme →',['kalıcıdır','geçicidir'],1],['Kalıcı yapmak için →',['ayırma veya topraklama','sürtünme'],0]]}
];
/* özet sorusu: özetin bütün fikirleri, kolay */
const SUMQ = {q:`I. Nötr bir cisimde hiç elektrik yükü yoktur.<br>II. Aynı cins yükler birbirini iter; uzaklık artınca kuvvet azalır.<br>III. Sürtünmeyle elektriklenen nötr cisimler eşit miktarda, zıt işaretli yüklenir.<br>IV. Dokunan iletken küreler toplam yükü yarıçapları oranında paylaşır.<br>V. (−) yüklü iletken topraklanırsa elektronlarını toprağa verir.<br>VI. Etki ile elektriklenme kalıcıdır.<br><b>yargılarından hangileri doğrudur?</b>`,
 o:['II ve III','II, III ve IV','II, III, IV ve V','I, II, III, IV ve V','II, III, IV, V ve VI'], a:2,
 ex:`I yanlış: nötr cisimde proton ve elektron vardır, sayıları eşittir. VI yanlış: etki ile elektriklenme <b>geçicidir</b>. Diğerleri doğru.`,
 mis:{4:'Etki ile elektriklenmenin geçici olduğunu bilmemek'}};

const TB=(head,rows)=>`<table style="border-collapse:collapse;margin:6px 0 8px;font-size:15px"><tr>${head.map(h=>`<th style="border:2px solid #14213d;padding:5px 10px;background:#f1f5f9">${h}</th>`).join('')}</tr>${rows.map(r=>`<tr>${r.map(c=>`<td style="border:2px solid #14213d;padding:5px 10px;text-align:center">${c}</td>`).join('')}</tr>`).join('')}</table>`;
const K='#16a34a', O='#e8590c', Z='#e5484d';
/* sınav pratiği: 6 soru · 3 kolay, 2 orta, 1 zor */
const EX = [
 {lvl:'KOLAY', c:K, fig:TB(['Cisim','Proton sayısı','Elektron sayısı'],[['K','8','10'],['L','9','9'],['M','10','7']]),
  q:`İletken K, L ve M cisimlerinin proton ve elektron sayıları tabloda verilmiştir.<br><b>Buna göre K, L ve M'nin yük işaretleri nedir?</b>`, cols:['K','L','M'],
  o:TBO(['+','−','Nötr'],'120','021','122','100','220'), a:0,
  ex:`K: elektron fazla → (−). L: eşit → nötr. M: proton fazla → (+).`,
  mis:{1:'Proton fazlalığını (−) yük sanmak'}},
 {lvl:'KOLAY', c:K, fig:'',
  q:`I. Musluk suyu<br>II. Şekerli su<br>III. Alüminyum<br><b>verilenlerden hangileri elektriksel iletkendir?</b>`, o:RM('I','II','I,II','I,III','I,II,III'), a:3,
  ex:`Musluk suyu ve alüminyum iletkendir. Şekerli su <b>yalıtkandır</b>.`,
  mis:{4:'Şekerli suyu iletken sanmak'}},
 {lvl:'KOLAY', c:K, fig:'',
  q:`<b>Elektriklenme ile ilgili aşağıdakilerden hangisi <u>yanlıştır</u>?</b>`,
  o:[`Aynı cins yükler birbirini iter.`,`Sürtünmeyle elektriklenen nötr cisimler eşit miktarda, zıt işaretli yüklenir.`,`Dokunmayla elektriklenen iletkenler zıt işaretli yüklenebilir.`,`(−) yüklü bir iletken topraklanırsa elektronları toprağa geçer.`,`Nötr bir cisimde proton ve elektron sayıları eşittir.`], a:2,
  ex:`Dokunmadan sonra yükler <b>aynı işaretli</b> olur ya da ikisi de nötr olur; zıt olamaz.`,
  mis:{3:'Topraklamada elektron yönünü karıştırmak'}},
 {lvl:'ORTA', c:O, fig:'',
  q:`Yarıçapları 2r ve r olan iletken K ve L kürelerinin yükleri sırasıyla −4q ve +10q'dur. Küreler dokundurulup ayrılıyor.<br><b>Buna göre K'nin son yükü kaç q olur?</b>`, o:['+4','+3','+2','−4','+6'], a:0,
  ex:`q<sub>net</sub> = +6q. K'nin payı: 6q · 2r / 3r = <b>+4q</b> (L: +2q).`,
  mis:{1:'Yükü yarıçapa bakmadan eşit paylaştırmak'}},
 {lvl:'ORTA', c:O, fig:'',
  q:`Birbirine dokunan nötr iletken K ve L cisimlerine, (−) yüklü bir çubuk L tarafından dokundurulmadan yaklaştırılıyor.<br>I. L'nin çubuğa yakın ucunda (+) yük birikir.<br>II. Çubuk yakındayken K ve L ayrılırsa K (−) yüklenir.<br>III. K ve L ayrılmadan çubuk uzaklaştırılırsa K ve L nötr kalır.<br><b>yargılarından hangileri doğrudur?</b>`, o:RM('I','II','I,II','I,III','I,II,III'), a:4,
  ex:`Elektronlar (−) çubuktan uzaklaşıp K'ye gider: L (+), K (−) (I, II). Ayırmadan çubuk giderse elektronlar geri döner: nötr (III).`,
  mis:{2:'Etki ile elektriklenmenin geçici olduğunu bilmemek'}},
 {lvl:'ZOR', c:Z, fig:'',
  q:`İpe asılı iletken K ve L kürelerinin arasına yalıtkan sapından tutulan yüklü M küresi getiriliyor. K, M'ye doğru çekiliyor; L ise M'den itiliyor.<br>I. L ile M aynı işaretlidir.<br>II. K nötr olabilir.<br>III. K ile M kesinlikle zıt işaretlidir.<br><b>yargılarından hangileri doğrudur?</b> (K ile L arasındaki etkileşim önemsizdir.)`, o:RM('I','II','I,II','I,III','II,III'), a:2,
  ex:`İtme yalnızca aynı işaretli yükler arasında olur (I). Çekme zıt yükte de, <b>nötr</b> iletkende de (etki ile) olur: K nötr olabilir (II), zıt olmak zorunda değil (III yanlış).`,
  mis:{3:'Çekmenin yalnızca zıt yükler arasında olduğunu sanmak'}}
];
/* ödev: aynı stiller, farklı sorular (6 soru) + 🔁 6.9 tekrar sorusu */
const HW = [
 {lvl:'KOLAY', c:K, fig:'',
  q:`Nötr bir cisim 2·10¹⁹ tane elektron kazanıyor.<br><b>Buna göre cismin son yükü kaç C olur?</b> (1 e.y. = 1,6·10⁻¹⁹ C)`, o:['−3,2','+3,2','−0,32','+0,32','−32'], a:0,
  ex:`Yük = 2·10¹⁹ · 1,6·10⁻¹⁹ = 3,2 C. Elektron kazanan cisim <b>(−)</b> yüklenir: <b>−3,2 C</b>.`,
  mis:{1:'Elektron kazanan cismin (+) yüklendiğini sanmak'}},
 {lvl:'KOLAY', c:K, fig:'',
  q:`Nötr yün kumaş ile nötr ebonit çubuk birbirine sürtülüyor.<br><b>Yün ve ebonitin son yük işaretleri nedir?</b>`, cols:['Yün','Ebonit'], o:TBO(['+','−','Nötr'],'01','10','00','11','22'), a:0,
  ex:`Yün elektron verir <b>(+)</b>, ebonit elektron alır <b>(−)</b>.`,
  mis:{1:'Yün ile ebonitin yük işaretlerini karıştırmak'}},
 {lvl:'KOLAY', c:K, fig:'',
  q:`İki yüklü küre arasındaki elektriksel kuvvet incelenirken önce yalnız kürelerin yükleri artırılıyor, sonra yalnız aradaki uzaklık artırılıyor.<br><b>Her değişiklikte kuvvet nasıl değişir?</b>`, cols:['Yük artınca','Uzaklık artınca'],
  o:TBO(['Artar','Azalır','Değişmez'],'01','10','00','11','22'), a:0,
  ex:`Yük artınca kuvvet <b>artar</b>; uzaklık artınca kuvvet <b>azalır</b>.`,
  mis:{1:'Kuvvet ile yük ve uzaklık ilişkisini ters kurmak'}},
 {lvl:'ORTA', c:O, fig:'',
  q:`Özdeş iletken K ve L kürelerinin yükleri sırasıyla +2q ve −6q'dur. K, yalıtkan sapından tutularak L'ye dokunduruluyor ve ayrılıyor.<br>I. İki kürenin son yükü de −2q olur.<br>II. Yük alışverişi sırasında L'den K'ye −4q yük geçer.<br>III. Sistemin toplam yükü korunur.<br><b>yargılarından hangileri doğrudur?</b>`, o:RM('I','II','I,II','I,III','I,II,III'), a:4,
  ex:`q<sub>net</sub> = −4q, özdeş küreler: −2q ve −2q (I). K +2q'dan −2q'ya: L'den K'ye −4q geçer (II). Toplam yük korunur (III).`,
  mis:{3:'Geçen yükü son yükle karıştırmak'}},
 {lvl:'ORTA', c:O, fig:'',
  q:`(−) yüklü bir çubuk, yalıtkan ayak üzerindeki nötr metal küreye dokundurulmadan yaklaştırılıyor. Çubuk yakındayken küre topraklanıyor; sonra toprak bağlantısı kesilip çubuk uzaklaştırılıyor.<br><b>Kürenin son yükü ve topraklama sırasında elektronların yönü nedir?</b>`, cols:['Kürenin son yükü','Elektron geçişi'],
  o:['+ · Küreden toprağa','− · Küreden toprağa','+ · Topraktan küreye','− · Topraktan küreye','Nötr · Geçiş olmaz'], a:0,
  ex:`(−) çubuk elektronları iter: elektronlar <b>küreden toprağa</b> gider. Elektron eksilen küre <b>(+)</b> kalır.`,
  mis:{3:'Topraklamada elektron yönünü karıştırmak'}},
 {lvl:'ZOR', c:Z, fig:'',
  q:`Özdeş iletken K, L ve M kürelerinin yükleri sırasıyla +8q, −4q ve q<sub>M</sub>'dir. K önce L'ye dokundurulup ayrılıyor, sonra M'ye dokundurulup ayrılıyor.<br><b>M'nin son yükü +3q olduğuna göre q<sub>M</sub> kaç q'dur?</b>`, o:['+4','+3','+2','+6','−2'], a:0,
  ex:`K ile L'den sonra K: (8 − 4)/2 = +2q. K ile M: (2 + q<sub>M</sub>)/2 = 3 → q<sub>M</sub> = <b>+4q</b>.`,
  mis:{4:'İlk dokunmadaki yük değişimini unutmak'}},
 {lvl:'KOLAY', c:K, fig:'', rev:'6.9',
  q:`<b>Aşağıdakilerden hangisi bir sera gazı <u>değildir</u>?</b>`, o:['Karbondioksit','Metan','Su buharı','Oksijen','Azot oksit'], a:3,
  ex:`Oksijen sera gazı değildir. Su buharı, CO₂, metan ve azot oksit sera gazıdır.`,
  mis:{2:'Su buharını sera gazı saymamak'}}
];
