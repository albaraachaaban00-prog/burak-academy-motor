const TOPIC = {no:'', name:'Açık Hava Basıncı ve Kaldırma Kuvveti', id:'acik-hava-basinci-ve-kaldirma-kuvveti', welcome:'Basınç ve Kaldırma Kuvveti Laboratuvarına hoş geldiniz! 🌊', badge:'Kaldırma Kuvveti', icon:'🎈', curriculum:'YKS'};
/* TYT (Maarif 2028) · kaynak: Paraf Yayınları s.85–86, 91–92 · konu numarası yok (öğretmen kararı) · 9 deney · 3 kısım (4 + 3 + 2) · çıkmış soru henüz yok */
const RM=(...a)=>ROM(...a);
/* P(şıklar, yer, mis): ilk şık doğru cevaptır; 'yer' konumuna taşınır. mis indeksleri asıl listeye göredir. */
const P=(o,p,m)=>{ const ord=o.map((_,i)=>i).slice(1); ord.splice(p,0,0); const r={o:ord.map(i=>o[i]),a:p}; if(m) r.mis=Object.fromEntries(Object.entries(m).map(([k,v])=>[ord.indexOf(+k),v])); return r; };
const FK='F<sub>K</sub>', ds='d<sub>sıvı</sub>', dc='d<sub>cisim</sub>';
const LV = [
 /* 1 · Havanın ağırlığı ve yükseklik */
 {part:'A', title:'Havanın ağırlığı ve yükseklik', task:`1) Kaydırıcıyla dağcıyı yukarı çıkarın ve 📋 Kaydet'e basın. 2) En az 3 ölçüm yapın: yükseldikçe açık hava basıncı ne oluyor?`,
  an:{q:`Üst üste dizilmiş 10 yastıktan hangisi en çok ezilir?`, o:[`En alttaki`,`En üstteki`,`Hepsi aynı ezilir.`], a:0,
   link:`Hava da üst üste binmiş katmanlar gibidir: <b>deniz seviyesinde</b> üstümüzdeki hava en çoktur, basınç en <b>büyüktür</b>. Yükseldikçe üstte kalan hava azalır, basınç <b>azalır</b>.`},
  q:`Bir dağa tırmandıkça açık hava basıncı ne olur?`, ...P([`Azalır.`,`Artar.`,`Değişmez.`],1),
  bq:`açık hava basıncı için hangisi doğrudur?`, o2:[`Havanın ağırlığından oluşur; deniz seviyesinde en büyüktür, yükseldikçe azalır.`,`Yalnızca rüzgârlı havalarda oluşur.`], a2:0,
  idea:`Hava molekülleri <b>ağırlıkları</b> nedeniyle temas ettikleri yüzeylere basınç uygular: <b>açık hava (atmosfer) basıncı</b>. Deniz seviyesinde ve 0 °C'ta <b>1 atm = 76 cmHg</b>'dir. Yükseldikçe üstteki hava azalır: her <b>10,5 m</b> yükselişte basınç yaklaşık <b>1 mmHg</b> düşer. 1 m² yüzeye yaklaşık 100 000 N (10 ton ağırlık) etki eder.`,
  pq:{q:`Açık hava basıncıyla ilgili<br>I. Havanın ağırlığından kaynaklanır.<br>II. Deniz seviyesinden yükseklere çıkıldıkça azalır.<br>III. Her yükseklikte 76 cmHg'dir.<br><b>yargılarından hangileri doğrudur?</b>`, o:RM('I','II','I,II','I,III','I,II,III'), a:2,
   ex:`Basınç havanın <b>ağırlığından</b> oluşur (I) ve yükseldikçe <b>azalır</b> (II). 76 cmHg yalnızca deniz seviyesindeki değerdir (III yanlış).`,
   mis:{4:'Açık hava basıncını her yerde aynı sanmak'}},
  hq:{q:`Deniz seviyesinde açık hava basıncı 76 cmHg'dir. Her 10,5 m yükselişte basınç 1 mmHg azalmaktadır.<br><b>Deniz seviyesinden 210 m yükseklikteki bir tepede açık hava basıncı kaç cmHg olur?</b>`, ...P(['74','56','75','72','66'],3,{1:"mmHg'yi cmHg ile karıştırmak"}),
   ex:`210 / 10,5 = <b>20 mmHg</b> = 2 cmHg azalır: 76 − 2 = <b>74 cmHg</b>.`}},
 /* 2 · Torricelli deneyi */
 {part:'B', title:'Torricelli deneyi', task:`1) Üç düğmeye sırayla basın. 2) Her boruda cıva nerede duruyor? Kesikli çizgiye (76 cm) bakın.`,
  an:{q:`İki kefeli bir terazinin bir kefesinde 1 kg un var. Terazi ne zaman dengede kalır?`, o:[`Öbür kefede de 1 kg olunca`,`Öbür kefe boş olunca`,`Öbür kefede 10 kg olunca`], a:0,
   link:`Torricelli deneyi de bir terazi gibidir: kaptaki cıvaya bastıran <b>hava</b>, borudaki <b>cıva sütunuyla</b> dengelenir. Deniz seviyesinde denge <b>76 cm</b>'de olur.`},
  q:`Torricelli deneyi daha geniş bir boruyla yapılırsa borudaki cıva yüksekliği ne olur?`, ...P([`Değişmez, yine 76 cm olur.`,`Azalır.`,`Artar.`],2),
  bq:`Torricelli deneyi için hangisi doğrudur?`, o2:[`Boru eğilirse dikey cıva yüksekliği artar.`,`Açık hava basıncı 76 cm cıva sütununun basıncına eşittir; borunun genişliği ve eğimi dikey yüksekliği değiştirmez.`], a2:1,
  idea:`<b>Torricelli</b>, cıva dolu bir boruyu cıva dolu kaba ters çevirdi. Cıva <b>76 cm</b>'de durdu, üstte <b>boşluk</b> kaldı. Açık hava basıncı bu cıva sütununun basıncına eşittir: <b>P₀ = h·d·g</b> (1 atm = 76 cmHg ≈ 101 300 N/m²). Borunun <b>genişliği</b>, <b>eğimi</b> ve (yeterince uzunsa) <b>uzunluğu</b> dikey yüksekliği <b>değiştirmez</b>. Bu düzeneğe <b>barometre</b> denir.`,
  pq:{q:`Deniz seviyesinde yapılan Torricelli deneyinde borudaki cıvanın yüksekliği 76 cm'dir. Deney aynı yerde<br>I. daha geniş bir boruyla,<br>II. eğik tutulan bir boruyla,<br>III. daha uzun bir boruyla<br>tekrarlanıyor.<br><b>Hangilerinde cıvanın dikey yüksekliği yine 76 cm olur?</b>`, o:RM('I','II','I,II','I,III','I,II,III'), a:4,
   ex:`Dikey yükseklik yalnızca açık hava basıncına ve sıvıya bağlıdır: üçünde de <b>76 cm</b>.`,
   mis:{3:'Eğik boruda dikey yüksekliğin değiştiğini sanmak'}},
  hq:{q:`Deniz seviyesinde yapılan Torricelli deneyinde boru, düşeyle 60° açı yapacak biçimde eğiliyor.<br><b>Borunun içindeki cıvanın boyu (boru boyunca uzunluğu) kaç cm olur?</b>`, ...P(['152','76','38','114','88'],2,{1:'Borudaki boyu dikey yükseklikle karıştırmak'}),
   ex:`Dikey yükseklik yine <b>76 cm</b>'dir. Boru eğik: boy · cos 60° = 76 → boy = <b>152 cm</b>.`}},
 /* 3 · h neye bağlı? */
 {part:'C', title:'Barometrede sıvı yüksekliği', task:`1) Dört düğmeye sırayla basın. 2) Sağdaki boruyu soldaki (76 cm) ile karşılaştırın: yükseklik artıyor mu, azalıyor mu?`,
  an:{q:`Terazinin bir kefesindeki 1 kg'lık ağırlığı dengelemek için kuş tüyü mü, demir bilye mi daha yüksek bir yığın oluşturur?`, o:[`Kuş tüyü`,`Demir bilye`,`İkisi aynı yükseklikte olur.`], a:0,
   link:`Barometrede de böyledir: özkütlesi <b>küçük</b> sıvı, aynı basıncı dengelemek için <b>daha yükseğe</b> çıkar. Su, cıvadan 13,6 kat hafif olduğu için yaklaşık <b>10,3 m</b> yükselir.`},
  q:`Torricelli deneyi cıva yerine suyla yapılırsa borudaki su yüksekliği ne olur?`, ...P([`76 cm'den çok daha büyük olur.`,`76 cm olur.`,`76 cm'den küçük olur.`],0),
  bq:`barometredeki sıvı yüksekliği (h) için hangisi doğrudur?`, o2:[`Açık hava basıncı arttıkça artar; sıvının özkütlesi büyüdükçe ve boruya hava kaçınca azalır.`,`Borunun genişliği arttıkça artar.`], a2:0,
  idea:`Barometrede sıvı yüksekliği (h): <b>açık hava basıncıyla doğru</b> orantılıdır. Yükseklere çıkınca ve <b>sıcaklık artınca</b> açık hava basıncı azalır, h <b>azalır</b>. Sıvının <b>özkütlesiyle ters</b> orantılıdır: su ≈ <b>10,3 m</b>. Borunun üstüne <b>hava kaçarsa</b> gaz da cıvaya bastırır: P₀ = P<sub>gaz</sub> + h, yani h <b>76 cm'den küçük</b> olur.`,
  pq:{q:`Deniz seviyesinde kurulan bir barometrede borudaki cıva yüksekliği h'dir.<br><b>Aşağıdakilerden hangisi yapılırsa h azalır?</b>`, ...P([`Düzenek yüksek bir dağa çıkarılırsa`,`Daha geniş bir boru kullanılırsa`,`Boru eğik tutulursa`,`Daha uzun bir boru kullanılırsa`,`Kaba daha çok cıva eklenirse`],3,{1:'Geniş boruda cıvanın alçaldığını sanmak'}),
   ex:`Dağda açık hava basıncı <b>azalır</b>, h de azalır. Genişlik, eğim, boru uzunluğu ve kaptaki cıva miktarı h'yi değiştirmez.`},
  hq:{q:`Aynı yerde kurulan iki barometreden K borusunun üstü boşluk, L borusunun üstünde ise bir miktar hava vardır. K'de cıva yüksekliği 76 cm'dir. L'deki havanın basıncı 16 cmHg'dir.<br><b>L'deki cıva yüksekliği kaç cm'dir?</b>`, ...P(['60','76','92','16','38'],1,{2:'Gaz basıncını eklemek'}),
   ex:`P₀ = P<sub>gaz</sub> + h → 76 = 16 + h → h = <b>60 cm</b>.`}},
 /* 4 · Açık hava basıncının etkileri */
 {part:'A', title:'Açık hava basıncının etkileri', task:`1) Dört düğmeye sırayla basın. 2) Turuncu oklar açık hava basıncıdır: her olayda neyi itiyor?`,
  an:{q:`Şişirilmiş bir balonun ağzını açarsanız içindeki hava ne olur?`, o:[`Dışarı çıkar.`,`İçeride kalır.`,`Dışarıdaki hava balona girer.`], a:0,
   link:`Hava, basıncın <b>büyük</b> olduğu yerden <b>küçük</b> olduğu yere doğru iter. Pipetin ya da vantuzun içindeki hava azalınca dışarıdaki <b>açık hava basıncı</b> sıvıyı yukarı iter, vantuzu yüzeye bastırır.`},
  q:`Pipetle meyve suyu içerken meyve suyunu pipette yukarı iten nedir?`, ...P([`Bardaktaki meyve suyuna etki eden açık hava basıncı`,`Ağzımızın meyve suyunu çekme kuvveti`,`Meyve suyunun kaldırma kuvveti`],1),
  bq:`açık hava basıncının etkileri için hangisi doğrudur?`, o2:[`Bu olaylar yalnızca yer çekimiyle açıklanır.`,`Vantuz, pipet, ters çevrilen bardaktaki kâğıt ve Magdeburg küreleri açık hava basıncıyla açıklanır.`], a2:1,
  idea:`Açık hava basıncının etkileri: <b>vantuz</b> yüzeye yapışır, <b>vakum poşet</b> büzülür, <b>pipetle</b> sıvı içilir, kutu meyve suyu içilirken <b>kutu yamulur</b>, su dolu bardağa kapatılan <b>kâğıt</b> bardak ters çevrilince düşmez. <b>Magdeburg</b> deneyinde içinin havası boşaltılan iki yarım küre, atlarla bile ayrılamamıştır. Hepsinde içerideki basınç azalır, dışarıdaki <b>açık hava basıncı</b> bastırır.`,
  pq:{q:`<b>Aşağıdakilerden hangisi açık hava basıncının etkisiyle <u>açıklanamaz</u>?</b>`, ...P([`Gemilerin suda yüzmesi`,`Vantuzun cama yapışması`,`Pipetle su içilmesi`,`Kutu meyve suyu içilirken kutunun yamulması`,`Magdeburg yarım kürelerinin ayrılamaması`],4,{1:'Vantuzun yapıştırıcıyla tutunduğunu sanmak'}),
   ex:`Vantuz, pipet, kutu ve Magdeburg küreleri açık hava basıncıyla açıklanır. Gemiler <b>kaldırma kuvvetiyle</b> yüzer.`},
  hq:{q:`Ağzına kadar su dolu bir bardağın ağzı kâğıtla kapatılıp bardak ters çevrildiğinde kâğıt düşmüyor. Deney<br>I. daha uzun ve ağzına kadar su dolu bir bardakla,<br>II. havası boşaltılmış bir ortamda (vakumda),<br>III. yüksek bir dağın tepesinde<br>tekrarlanıyor.<br><b>Hangisinde kâğıdın düşmesi beklenir?</b>`, o:RM('I','II','III','I,II','II,III'), a:1,
   ex:`Kâğıdı <b>açık hava basıncı</b> tutar. Vakumda hava yoktur: kâğıt <b>düşer</b>. Dağda basınç azalır ama bardaktaki suyu tutmaya yine yeter.`,
   mis:{4:'Dağda açık hava basıncının hiç kalmadığını sanmak'}}},
 /* 5 · Kaldırma kuvveti (dinamometre) */
 {part:'B', title:'Kaldırma kuvveti', task:`1) Kaydırıcıyla cismi suya indirin ve 📋 Kaydet'e basın. 2) En az 3 ölçüm yapın: cisim battıkça dinamometre ve kaldırma kuvveti ne oluyor?`,
  an:{q:`Havuzda bir arkadaşınızı kucağınıza alıyorsunuz. Onu nerede daha kolay taşırsınız?`, o:[`Suyun içinde`,`Suyun dışında`,`İkisi de aynı`], a:0,
   link:`Su, içindeki cisimleri <b>yukarı doğru iter</b>: buna <b>kaldırma kuvveti</b> denir. Cisim ne kadar çok batarsa itme o kadar <b>artar</b>.`},
  q:`Dinamometreye asılı bir taş yavaşça suya daldırılırsa dinamometrenin gösterdiği değer ne olur?`, ...P([`Azalır.`,`Artar.`,`Değişmez.`],0),
  bq:`kaldırma kuvveti için hangisi doğrudur?`, o2:[`Yukarı doğrudur ve batan hacim arttıkça artar; kaldırma kuvveti = havadaki ağırlık − sıvıdaki ağırlık.`,`Aşağı doğrudur ve cismin ağırlığına eklenir.`], a2:0,
  idea:`Tamamen ya da kısmen bir akışkana (sıvı ya da gaz) dalan cisme akışkanın uyguladığı <b>yukarı doğru</b> kuvvete <b>kaldırma kuvveti</b> denir; ağırlığa <b>zıt</b> yönlüdür. Cisim battıkça dinamometrenin gösterdiği değer azalır: <b>${FK} = G<sub>havada</sub> − G<sub>sıvıda</sub></b>. Kaldırma kuvveti <b>batan hacim</b> arttıkça artar; cismin ağırlığından büyük, küçük ya da ona eşit olabilir.`,
  pq:{q:`Dinamometreye asılı bir cisim havada 12 N, tamamen suya daldırıldığında 7 N gösteriyor.<br><b>Cisme etki eden kaldırma kuvveti kaç N'dir?</b>`, ...P(['5','7','12','19','6'],2,{3:'Ağırlıkları toplamak'}),
   ex:`${FK} = 12 − 7 = <b>5 N</b>.`},
  hq:{q:`Dinamometreye asılı 10 N ağırlığındaki bir cismin hacminin yarısı suya batırıldığında dinamometre 7 N gösteriyor.<br><b>Cisim tamamen suya batırılırsa dinamometre kaç N gösterir?</b>`, ...P(['4','3','6','1','7'],4,{2:'Kaldırma kuvvetini sonuç sanmak'}),
   ex:`Yarısı batınca ${FK} = 3 N; tamamı batınca <b>6 N</b> olur. Dinamometre: 10 − 6 = <b>4 N</b>.`}},
 /* 6 · Kaldırma kuvveti nasıl oluşur? */
 {part:'C', title:'Kaldırma kuvveti nasıl oluşur?', task:`1) Dört düğmeye sırayla basın. 2) Küpün yan, üst ve alt yüzlerine etki eden kuvvetlerin boylarını karşılaştırın.`,
  an:{q:`Havuzda derinlere daldıkça kulaklarınızda hissettiğiniz basınç ne olur?`, o:[`Artar.`,`Azalır.`,`Değişmez.`], a:0,
   link:`Sıvı basıncı derinlikle <b>artar</b>. Bu yüzden cismin <b>alt yüzüne</b> etki eden basınç kuvveti, <b>üst yüzüne</b> etki edenden büyüktür; aradaki fark cismi yukarı iter.`},
  q:`Suya batırılmış bir küpün hangi yüzüne en büyük basınç kuvveti etki eder?`, ...P([`Alt yüzüne`,`Üst yüzüne`,`Bütün yüzlerine eşit`],2),
  bq:`kaldırma kuvvetinin oluşumu için hangisi doğrudur?`, o2:[`Kaldırma kuvveti yan yüzlerdeki kuvvetlerden oluşur.`,`Yan yüzlerdeki kuvvetler birbirini dengeler; alt ve üst yüzdeki basınç kuvvetlerinin farkı kaldırma kuvvetidir.`], a2:1,
  idea:`Kaldırma kuvveti <b>sıvı basıncından</b> oluşur. Yan yüzlere etki eden basınç kuvvetleri <b>birbirini dengeler</b>. Alt yüz daha <b>derinde</b> olduğu için alt yüze etki eden kuvvet, üst yüze etki edenden <b>büyüktür</b>. Bu iki kuvvetin <b>farkı</b> kaldırma kuvvetidir: <b>${FK} = F<sub>alt</sub> − F<sub>üst</sub></b>.`,
  pq:{q:`Sıvı içindeki bir cismin alt yüzüne 30 N, üst yüzüne 18 N basınç kuvveti etki ediyor.<br><b>Cisme etki eden kaldırma kuvveti kaç N'dir?</b>`, ...P(['12','48','30','18','24'],1,{1:'Kuvvetleri toplamak'}),
   ex:`${FK} = F<sub>alt</sub> − F<sub>üst</sub> = 30 − 18 = <b>12 N</b>.`},
  hq:{q:`Tamamen suya batırılmış bir küp, dibe değmeden biraz daha derine indiriliyor.<br>I. Küpün alt yüzüne etki eden basınç kuvveti artar.<br>II. Küpün üst yüzüne etki eden basınç kuvveti artar.<br>III. Küpe etki eden kaldırma kuvveti artar.<br><b>yargılarından hangileri doğrudur?</b>`, o:RM('I','II','I,II','I,III','I,II,III'), a:2,
   ex:`İki yüzdeki kuvvet de <b>eşit miktarda</b> artar (I, II). Farkları, yani kaldırma kuvveti <b>değişmez</b> (III yanlış).`,
   mis:{4:'Derine inince kaldırma kuvvetinin arttığını sanmak'}}},
 /* 7 · F = V·d·g ve akışkanın özkütlesi */
 {part:'A', title:'Kaldırma kuvveti ve sıvının özkütlesi', task:`1) Dört düğmeye sırayla basın. 2) Aynı cisim tamamen batıyor: hangi akışkanda kaldırma kuvveti en büyük? Paneldeki hesaba bakın.`,
  an:{q:`Denizde mi, havuzda mı daha kolay yüzersiniz?`, o:[`Denizde (tuzlu su)`,`Havuzda`,`İkisinde de aynı`], a:0,
   link:`Tuzlu suyun özkütlesi daha <b>büyüktür</b>; aynı batan hacim için daha <b>büyük</b> kaldırma kuvveti uygular: <b>${FK} = V<sub>batan</sub>·${ds}·g</b>.`},
  q:`Aynı cisim bir kez tamamen suya, bir kez tamamen tuzlu suya batırılıyor. Hangisinde kaldırma kuvveti daha büyüktür?`, ...P([`Tuzlu suda`,`Suda`,`İkisinde eşittir.`],1),
  bq:`kaldırma kuvvetinin büyüklüğü için hangisi doğrudur?`, o2:[`${FK} = V<sub>batan</sub>·${ds}·g; batan hacim ve sıvının özkütlesi arttıkça artar. Gazlar da kaldırma kuvveti uygular.`,`Kaldırma kuvveti yalnızca cismin kendi özkütlesine bağlıdır.`], a2:0,
  idea:`Kaldırma kuvveti: <b>${FK} = V<sub>batan</sub> · ${ds} · g</b>. Batan hacim ve akışkanın özkütlesi arttıkça <b>artar</b>; cismin kendi özkütlesine ya da ağırlığına <b>doğrudan bağlı değildir</b>. <b>Gazlar</b> da kaldırma kuvveti uygular: balonlar havada böyle yükselir.`,
  pq:{q:`Hacmi 200 cm³ olan bir cisim tamamen suya batırılıyor. (d<sub>su</sub> = 1 g/cm³, g = 10 N/kg)<br><b>Cisme etki eden kaldırma kuvveti kaç N'dir?</b>`, ...P(['2','20','0,2','200','4'],3,{1:'Birim dönüşümünü yapmamak'}),
   ex:`200 cm³ su = 200 g = 0,2 kg → ${FK} = 0,2 · 10 = <b>2 N</b>.`},
  hq:{q:`X cismi suya (d = 1 g/cm³), hacmi X'in iki katı olan Y cismi yağa (d = 0,8 g/cm³), hacmi X'inkine eşit olan Z cismi tuzlu suya (d = 1,2 g/cm³) tamamen batırılıyor.<br><b>Cisimlere etki eden kaldırma kuvvetleri F<sub>X</sub>, F<sub>Y</sub>, F<sub>Z</sub> arasındaki ilişki nedir?</b>`,
   ...P(['F<sub>Y</sub> > F<sub>Z</sub> > F<sub>X</sub>','F<sub>Z</sub> > F<sub>X</sub> > F<sub>Y</sub>','F<sub>X</sub> = F<sub>Y</sub> = F<sub>Z</sub>','F<sub>Z</sub> > F<sub>Y</sub> > F<sub>X</sub>','F<sub>X</sub> > F<sub>Y</sub> > F<sub>Z</sub>'],3,{1:'Yalnızca sıvının özkütlesine bakmak'}),
   ex:`V·d çarpımları: X → 1·1 = 1, Y → 2·0,8 = 1,6, Z → 1·1,2 = 1,2. Sıra: <b>F<sub>Y</sub> > F<sub>Z</sub> > F<sub>X</sub></b>.`}},
 /* 8 · Arşimet ilkesi */
 {part:'B', title:'Arşimet ilkesi', task:`1) Üç düğmeye sırayla basın. 2) Taşan suyun ağırlığını, cisme etki eden kaldırma kuvvetiyle karşılaştırın.`,
  an:{q:`Ağzına kadar dolu bir küvete girerseniz ne olur?`, o:[`Su taşar.`,`Su seviyesi düşer.`,`Hiçbir şey olmaz.`], a:0,
   link:`Suya giren cisim, batan hacmi kadar suyu <b>yerinden eder</b>. <b>Arşimet:</b> kaldırma kuvveti, yeri değiştirilen (taşan) sıvının <b>ağırlığına eşittir</b>.`},
  q:`Ağzına kadar dolu bir kaba bırakılan cisimden 3 N ağırlığında su taşıyor. Cisme etki eden kaldırma kuvveti nedir?`, ...P([`3 N`,`Cismin ağırlığı kadar`,`Sıfır`],2),
  bq:`Arşimet ilkesi için hangisi doğrudur?`, o2:[`Kaldırma kuvveti, kaptaki bütün suyun ağırlığına eşittir.`,`Kaldırma kuvveti, cismin yerini değiştirdiği sıvının ağırlığına eşittir.`], a2:1,
  idea:`<b>Arşimet ilkesi:</b> Tamamen ya da kısmen durgun bir akışkana dalan cisme etki eden kaldırma kuvveti, cismin <b>yerini değiştirdiği akışkanın ağırlığına</b> eşittir. Ağzına kadar dolu kapta: <b>${FK} = G<sub>taşan</sub></b>. Taşan sıvının hacmi, cismin <b>batan hacmine</b> eşittir.`,
  pq:{q:`Ağzına kadar suyla dolu bir kaba bırakılan cisim dibe batıyor ve kaptan 50 cm³ su taşıyor. (d<sub>su</sub> = 1 g/cm³, g = 10 N/kg)<br><b>Cisme etki eden kaldırma kuvveti kaç N'dir?</b>`, ...P(['0,5','5','50','0,05','500'],0,{1:'Gram ile kilogramı karıştırmak'}),
   ex:`50 cm³ su = 50 g = 0,05 kg → ${FK} = 0,05 · 10 = <b>0,5 N</b>.`},
  hq:{q:`Ağzına kadar suyla (d = 1 g/cm³) dolu bir kaba bırakılan X cismi dibe batıyor ve kaptan 30 g su taşıyor. Aynı kap ağzına kadar yağla (d = 0,8 g/cm³) doldurulup X yeniden bırakılıyor; X yine dibe batıyor.<br><b>Kaptan kaç g yağ taşar?</b>`, ...P(['24','30','37,5','6','20'],2,{1:'Taşan kütlenin hep aynı olduğunu sanmak'}),
   ex:`Taşan hacim = cismin hacmi = <b>30 cm³</b>. Yağın kütlesi: 30 · 0,8 = <b>24 g</b>.`}},
 /* 9 · Yüzme, askıda kalma, batma */
 {part:'C', title:'Yüzme, askıda kalma, batma', task:`1) Üç düğmeye sırayla basın. 2) Her durumda kaldırma kuvveti (yeşil) ile ağırlığı (kırmızı) karşılaştırın. Batan cisimde mor ok nedir?`,
  an:{q:`Bir tahta parçası ve bir taş suya atılıyor. Ne olur?`, o:[`Tahta yüzer, taş batar.`,`İkisi de batar.`,`İkisi de yüzer.`], a:0,
   link:`Cismin batıp batmaması <b>özkütlesine</b> bağlıdır: sıvıdan <b>hafif</b> (özkütlesi küçük) olan yüzer, sıvıyla <b>aynı</b> özkütlede olan askıda kalır, sıvıdan <b>ağır</b> olan batar.`},
  q:`Özkütlesi suyun özkütlesine eşit olan bir cisim suyun içine bırakılırsa ne olur?`, ...P([`Bırakıldığı yerde askıda kalır.`,`Dibe batar.`,`Yüzeye çıkıp yüzer.`],0),
  bq:`cisimlerin sıvıdaki denge durumları için hangisi doğrudur?`, o2:[`Yüzen ve askıdaki cisimde ${FK} = G; batan cisimde ${FK} < G ve ${FK} + N = G.`,`Yüzen cisme etki eden kaldırma kuvveti, cismin ağırlığından büyüktür.`], a2:0,
  idea:`<b>Yüzme:</b> cismin bir kısmı sıvının dışındadır; ${FK} = G, ${dc} < ${ds}. <b>Askıda kalma:</b> cisim tamamen sıvıda, hareketsiz kalır; ${FK} = G, ${dc} = ${ds}. <b>Batma:</b> cisim dibe batar; ${FK} < G, ${dc} > ${ds}. Kabın tabanı batan cisme <b>tepki kuvveti (N)</b> uygular: <b>${FK} + N = G</b>.`,
  pq:{q:`Ağırlığı 8 N olan bir taş suyun dibine batmıştır. Taşa etki eden kaldırma kuvveti 3 N'dir.<br><b>Kabın tabanının taşa uyguladığı tepki kuvveti kaç N'dir?</b>`, ...P(['5','8','11','3','0'],3,{2:'Kaldırma kuvvetini ağırlığa eklemek'}),
   ex:`${FK} + N = G → 3 + N = 8 → N = <b>5 N</b>.`},
  hq:{q:`Ağırlıkları eşit olan X, Y ve Z cisimleri aynı sıvıya bırakılıyor: X yüzüyor, Y askıda kalıyor, Z dibe batıyor.<br><b>Cisimlere etki eden kaldırma kuvvetleri F<sub>X</sub>, F<sub>Y</sub>, F<sub>Z</sub> arasındaki ilişki nedir?</b>`,
   ...P(['F<sub>X</sub> = F<sub>Y</sub> > F<sub>Z</sub>','F<sub>Z</sub> > F<sub>Y</sub> > F<sub>X</sub>','F<sub>X</sub> = F<sub>Y</sub> = F<sub>Z</sub>','F<sub>Y</sub> > F<sub>X</sub> > F<sub>Z</sub>','F<sub>X</sub> > F<sub>Y</sub> > F<sub>Z</sub>'],1,{1:'Çok batan cisme büyük kuvvet etki ettiğini sanmak'}),
   ex:`Yüzen ve askıdaki cisimde ${FK} = G. Batan cisimde ${FK} < G. Ağırlıklar eşit: <b>F<sub>X</sub> = F<sub>Y</sub> > F<sub>Z</sub></b>.`}}
];
const CH = [
 {name:'Açık hava basıncı', num:'Kısım 1', from:0, to:3, cards:[0,1], c:'#2b8fd6'},
 {name:'Kaldırma kuvveti', num:'Kısım 2', from:4, to:6, cards:[2], c:'#16a34a'},
 {name:'Arşimet ve yüzme', num:'Kısım 3', from:7, to:8, cards:[3], c:'#e8590c'}
];
const SEC = ['Açık hava basıncı','Açık hava basıncı','Açık hava basıncı','Açık hava basıncı','Kaldırma kuvveti','Kaldırma kuvveti nasıl oluşur?','Kaldırma kuvveti nasıl oluşur?','Arşimet ilkesi','Cisimlerin bir sıvı içindeki denge durumları'];
const SECNAME = {'Açık hava basıncı':'','Kaldırma kuvveti':'','Kaldırma kuvveti nasıl oluşur?':'','Arşimet ilkesi':'','Cisimlerin bir sıvı içindeki denge durumları':''};
/* özet kartları */
const bar=(x,top,c)=>`<rect x="${x-7}" y="${top}" width="14" height="${88-top}" fill="#fff" stroke="#475569" stroke-width="2"/><rect x="${x-5}" y="${top+14}" width="10" height="${74-top}" fill="${c}"/>`;
const SUMM = [
 {t:'Açık hava basıncı · Torricelli', c:'#2b8fd6',
  pic:`<rect width="200" height="115" fill="#eff6ff"/><rect x="40" y="84" width="120" height="22" fill="#94a3b8"/>${bar(80,20,'#94a3b8')}<g transform="rotate(30 125 88)">${bar(125,10,'#94a3b8')}</g><line x1="40" y1="34" x2="170" y2="34" stroke="#e8590c" stroke-width="2" stroke-dasharray="6 4"/><text x="178" y="30" font-size="13" font-weight="800" text-anchor="end" fill="#e8590c">76 cm</text>`,
  lines:[['Açık hava basıncı havanın →',['ağırlığından oluşur','rüzgârından oluşur'],0],['Yükseklere çıkıldıkça açık hava basıncı →',['artar','azalır'],1],['Deniz seviyesinde (0 °C) 1 atm →',['76 cmHg','10 cmHg'],0],['Borunun genişliği ve eğimi dikey cıva yüksekliğini →',['değiştirmez','değiştirir'],0]]},
 {t:'Barometre · etkileri', c:'#7c3aed',
  pic:`<rect width="200" height="115" fill="#f5f3ff"/><text x="55" y="66" font-size="40" text-anchor="middle">🥤</text><text x="145" y="66" font-size="40" text-anchor="middle">🪝</text><text x="100" y="104" font-size="14" font-weight="800" text-anchor="middle" fill="#7c3aed">P₀ dışarıdan iter</text>`,
  lines:[['Sıvının özkütlesi küçükse yükseklik →',['büyük olur (su ≈ 10,3 m)','küçük olur'],0],['Sıcaklık artınca ya da boruya hava kaçınca yükseklik →',['artar','azalır'],1],['Vantuz, pipet ve Magdeburg küreleri →',['açık hava basıncıyla açıklanır','yer çekimiyle açıklanır'],0]]},
 {t:'Kaldırma kuvveti', c:'#16a34a',
  pic:`<rect width="200" height="115" fill="#ecfdf3"/><rect x="40" y="30" width="120" height="80" fill="#bae6fd"/><rect x="80" y="50" width="40" height="34" fill="#a16207"/><line x1="100" y1="50" x2="100" y2="22" stroke="#16a34a" stroke-width="4"/><polygon points="100,12 93,24 107,24" fill="#16a34a"/><text x="150" y="22" font-size="14" font-weight="800" text-anchor="middle" fill="#16a34a">F = V·d·g</text>`,
  lines:[['Kaldırma kuvvetinin yönü →',['yukarı doğrudur','aşağı doğrudur'],0],['Dinamometre değerindeki azalma →',['kaldırma kuvvetidir','cismin ağırlığıdır'],0],['Kaldırma kuvveti, alt ve üst yüzdeki basınç kuvvetlerinin →',['farkıdır','toplamıdır'],0],['Sıvının özkütlesi ya da batan hacim artınca kaldırma kuvveti →',['artar','azalır'],0]]},
 {t:'Arşimet · denge durumları', c:'#e8590c',
  pic:`<rect width="200" height="115" fill="#fff7ed"/><rect x="20" y="40" width="160" height="70" fill="#bae6fd"/><rect x="40" y="28" width="30" height="24" fill="#d97706"/><circle cx="100" cy="72" r="12" fill="#facc15"/><rect x="138" y="92" width="26" height="18" fill="#64748b"/><text x="55" y="22" font-size="11" font-weight="800" text-anchor="middle" fill="#14213d">yüzer</text><text x="100" y="54" font-size="11" font-weight="800" text-anchor="middle" fill="#14213d">askıda</text><text x="151" y="86" font-size="11" font-weight="800" text-anchor="middle" fill="#14213d">batar</text>`,
  lines:[['Kaldırma kuvveti, taşan sıvının →',['ağırlığına eşittir','hacmine eşittir'],0],['Yüzen ve askıdaki cisimde →',[`${FK} = G`,`${FK} > G`],0],['Batan cisimde cismin özkütlesi →',['sıvınınkinden büyüktür','sıvınınkinden küçüktür'],0],['Batan cisimde →',[`${FK} = G + N`,`${FK} + N = G`],1]]}
];
/* özet sorusu: özetin bütün fikirleri, kolay */
const SUMQ = {q:`I. Açık hava basıncı yükseklere çıkıldıkça azalır.<br>II. Torricelli deneyinde borunun genişliği cıvanın yüksekliğini değiştirir.<br>III. Barometrede cıva yerine su kullanılırsa sıvı yüksekliği artar.<br>IV. Kaldırma kuvveti, alt ve üst yüzlere etki eden basınç kuvvetlerinin farkıdır.<br>V. Kaldırma kuvveti, cismin yerini değiştirdiği sıvının ağırlığına eşittir.<br>VI. Yüzen cisme etki eden kaldırma kuvveti, cismin ağırlığından büyüktür.<br><b>yargılarından hangileri doğrudur?</b>`,
 o:['I, III ve IV','I, III, IV ve V','I, II, III, IV ve V','III, IV, V ve VI','I, IV, V ve VI'], a:1,
 ex:`II yanlış: genişlik yüksekliği <b>değiştirmez</b>. VI yanlış: yüzen cisimde ${FK} <b>= G</b>. Diğerleri doğru.`,
 mis:{2:'Genişliğin cıva yüksekliğini değiştirdiğini sanmak'}};

/* soru çizimi: iki barometre (I: üstü boşluk, II: üstü hava) */
const BARO2=`<svg viewBox="0 0 360 170" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif" style="max-width:360px;display:block;margin:8px auto">
 ${[[90,'I','Boşluk',58],[270,'II','Hava',78]].map(([x,n,t,top])=>`<rect x="${x-60}" y="120" width="120" height="36" fill="#cbd5e1" stroke="#475569" stroke-width="2"/><rect x="${x-10}" y="20" width="20" height="124" fill="#fff" stroke="#334155" stroke-width="2"/><rect x="${x-8}" y="${top}" width="16" height="${144-top}" fill="#94a3b8"/>${t==='Hava'?`<rect x="${x-8}" y="22" width="16" height="${top-22}" fill="#fde2e4"/>`:''}<text x="${x+16}" y="36" font-size="13" font-weight="700" fill="#14213d">${t}</text><text x="${x}" y="168" font-size="14" font-weight="800" text-anchor="middle" fill="#14213d">${n}</text><text x="${x-56}" y="140" font-size="12" font-weight="700" fill="#475569">Cıva</text><line x1="${x+22}" y1="${top}" x2="${x+22}" y2="120" stroke="#e8590c" stroke-width="2"/><text x="${x+28}" y="${(top+120)/2+4}" font-size="13" font-weight="800" fill="#e8590c">h${n==='I'?'₁':'₂'}</text>`).join('')}</svg>`;

const K='#16a34a', O='#e8590c', Z='#e5484d';
/* sınav pratiği: 6 soru · 3 kolay, 2 orta, 1 zor */
const EX = [
 {lvl:'KOLAY', c:K, fig:'',
  q:`Açık hava basıncını ölçmek için kurulan bir barometre düzeneğinde borudaki cıvanın yüksekliği h'dir.<br><b>h aşağıdakilerden hangisine bağlı <u>değildir</u>?</b>`, ...P([`Borunun kesit alanına`,`Ortamın sıcaklığına`,`Deniz seviyesinden yüksekliğe`,`Kullanılan sıvının özkütlesine`,`Boruya hava kaçıp kaçmamasına`],3,{1:'Sıcaklığın basıncı etkilemediğini sanmak'}),
  ex:`h; açık hava basıncına (yükseklik, sıcaklık), sıvının özkütlesine ve borudaki havaya bağlıdır. Borunun <b>kesit alanına</b> bağlı değildir.`},
 {lvl:'KOLAY', c:K, fig:'',
  q:`Hacmi 300 cm³ olan bir cisim, hacminin yarısı suya batmış olarak yüzüyor. (d<sub>su</sub> = 1 g/cm³, g = 10 N/kg)<br><b>Cisme etki eden kaldırma kuvveti kaç N'dir?</b>`, ...P(['1,5','3','15','0,15','30'],1,{1:'Batan hacim yerine bütün hacmi kullanmak'}),
  ex:`Batan hacim 150 cm³ → 150 g su = 0,15 kg → ${FK} = 0,15 · 10 = <b>1,5 N</b>.`},
 {lvl:'KOLAY', c:K, fig:'',
  q:`Özkütlesi d<sub>s</sub> olan bir sıvıya bırakılan X cismi yüzüyor, Y cismi askıda kalıyor, Z cismi dibe batıyor.<br><b>Cisimlerin özkütleleri ile sıvının özkütlesi arasındaki ilişki nedir?</b>`,
  ...P(['d<sub>Z</sub> > d<sub>Y</sub> = d<sub>s</sub> > d<sub>X</sub>','d<sub>X</sub> > d<sub>Y</sub> = d<sub>s</sub> > d<sub>Z</sub>','d<sub>Z</sub> > d<sub>s</sub> > d<sub>Y</sub> > d<sub>X</sub>','d<sub>X</sub> = d<sub>Y</sub> = d<sub>Z</sub> = d<sub>s</sub>','d<sub>Y</sub> > d<sub>Z</sub> > d<sub>X</sub> = d<sub>s</sub>'],2,{1:'Yüzen cismin özkütlesini büyük sanmak'}),
  ex:`Yüzen: ${dc} < ${ds}; askıda: eşit; batan: büyük. Sıra: <b>d<sub>Z</sub> > d<sub>Y</sub> = d<sub>s</sub> > d<sub>X</sub></b>.`},
 {lvl:'ORTA', c:O, fig:'',
  q:`Deniz seviyesinde kurulan bir barometrede borudaki cıvanın yüksekliği h'dir.<br>I. Deneyin deniz seviyesinin altındaki bir çukurda yapılması<br>II. Cıva yerine su kullanılması<br>III. Ortamın sıcaklığının artması<br><b>durumlarından hangilerinde sıvının yüksekliği h'den büyük olur?</b>`, o:RM('I','II','I,II','I,III','I,II,III'), a:2,
  ex:`Çukurda açık hava basıncı <b>büyüktür</b> (I). Su cıvadan hafiftir, <b>daha yükseğe</b> çıkar (II). Sıcaklık artınca basınç <b>azalır</b> (III yanlış).`,
  mis:{4:'Sıcaklık artınca basıncın arttığını sanmak'}},
 {lvl:'ORTA', c:O, fig:'',
  q:`Eşit hacimli X ve Y cisimleri aynı sıvıya bırakılıyor. X, hacminin 1/3'ü batmış olarak yüzüyor; Y ise tamamen batmış olarak askıda kalıyor.<br><b>X ve Y'ye etki eden kaldırma kuvvetlerinin oranı F<sub>X</sub> / F<sub>Y</sub> kaçtır?</b>`, ...P(['1/3','1','3','2/3','1/2'],4,{1:'Yüzen ve askıdaki cisimlere hep eşit kuvvet etki ettiğini sanmak'}),
  ex:`${FK} = V<sub>batan</sub>·${ds}·g: batan hacimler V/3 ve V → oran <b>1/3</b>.`},
 {lvl:'ZOR', c:Z, fig:BARO2,
  q:`Şekildeki I ve II barometre düzeneklerinde borulardaki cıva yükseklikleri h₁ ve h₂'dir. I. düzenekte borunun üst kısmı boşluk, II. düzenekte ise bir miktar hava vardır.<br><b>Her iki düzenekte boru, ağzı cıvadan çıkmadan biraz yukarı çekilirse h₁ ve h₂ için ne söylenebilir?</b>`, cols:['h₁','h₂'],
  ...P(TBO(['Artar','Azalır','Değişmez'],'20','22','00','02','21'),2,{1:'Havalı boruda da yüksekliğin değişmediğini sanmak'}),
  ex:`I'de üst kısım boşluk: h₁ yalnızca P₀'a bağlıdır, <b>değişmez</b>. II'de havanın hacmi artar, basıncı azalır; P₀ = P<sub>gaz</sub> + h₂ olduğundan h₂ <b>artar</b>.`}
];
/* ödev: aynı stiller, farklı sorular (6 soru) */
const HW = [
 {lvl:'KOLAY', c:K, fig:'',
  q:`Aynı yerde yapılan Torricelli deneyinde borudaki sıvının dikey yüksekliğinin değişmesi için aşağıdakilerden hangisi yapılmalıdır?`, ...P([`Cıva yerine başka bir sıvı kullanılmalı`,`Boru eğik tutulmalı`,`Daha geniş bir boru kullanılmalı`,`Daha uzun bir boru kullanılmalı`,`Kaba daha çok cıva eklenmeli`],2,{1:'Eğik boruda dikey yüksekliğin değiştiğini sanmak'}),
  ex:`Aynı yerde h yalnızca sıvının <b>özkütlesine</b> bağlıdır. Eğim, genişlik, uzunluk ve kaptaki cıva miktarı h'yi değiştirmez.`},
 {lvl:'KOLAY', c:K, fig:'',
  q:`Hacmi 400 cm³ olan bir cisim tamamen yağa batırılıyor. (d<sub>yağ</sub> = 0,8 g/cm³, g = 10 N/kg)<br><b>Cisme etki eden kaldırma kuvveti kaç N'dir?</b>`, ...P(['3,2','4','32','0,32','2,4'],4,{1:'Suyun özkütlesini kullanmak'}),
  ex:`400 · 0,8 = 320 g = 0,32 kg → ${FK} = 0,32 · 10 = <b>3,2 N</b>.`},
 {lvl:'KOLAY', c:K, fig:'',
  q:`Aynı cisim X, Y ve Z sıvılarına ayrı ayrı bırakılıyor. Cisim X sıvısında yüzüyor, Y sıvısında askıda kalıyor, Z sıvısında dibe batıyor.<br><b>Sıvıların özkütleleri d<sub>X</sub>, d<sub>Y</sub>, d<sub>Z</sub> arasındaki ilişki nedir?</b>`,
  ...P(['d<sub>X</sub> > d<sub>Y</sub> > d<sub>Z</sub>','d<sub>Z</sub> > d<sub>Y</sub> > d<sub>X</sub>','d<sub>X</sub> = d<sub>Y</sub> = d<sub>Z</sub>','d<sub>Y</sub> > d<sub>X</sub> > d<sub>Z</sub>','d<sub>Z</sub> > d<sub>X</sub> > d<sub>Y</sub>'],1,{1:'Cisim–sıvı ilişkisini ters kurmak'}),
  ex:`Cisim yüzüyorsa sıvı ondan <b>yoğundur</b>, batıyorsa sıvı <b>daha az yoğundur</b>. Sıra: <b>d<sub>X</sub> > d<sub>Y</sub> > d<sub>Z</sub></b>.`},
 {lvl:'ORTA', c:O, fig:'',
  q:`Deniz seviyesinde kurulan bir barometrede borudaki cıvanın dikey yüksekliği h'dir.<br>I. Düzeneğin bir dağın tepesine çıkarılması<br>II. Cıva yerine özkütlesi cıvadan büyük bir sıvı kullanılması<br>III. Borunun eğik tutulması<br><b>durumlarından hangilerinde dikey yükseklik h'den küçük olur?</b>`, o:RM('I','II','I,II','I,III','I,II,III'), a:2,
  ex:`Dağda P₀ <b>azalır</b> (I). Daha yoğun sıvı <b>daha az</b> yükselir (II). Eğim dikey yüksekliği <b>değiştirmez</b> (III yanlış).`,
  mis:{4:'Eğik boruda dikey yüksekliğin azaldığını sanmak'}},
 {lvl:'ORTA', c:O, fig:'',
  q:`Ağırlığı G olan X cismi bir sıvıda yüzüyor. Ağırlığı 3G olan Y cismi aynı sıvıda dibe batmıştır; kabın tabanı Y'ye G büyüklüğünde tepki kuvveti uyguluyor.<br><b>X ve Y'ye etki eden kaldırma kuvvetlerinin oranı F<sub>X</sub> / F<sub>Y</sub> kaçtır?</b>`, ...P(['1/2','1/3','1','2','3'],3,{1:'Tepki kuvvetini hesaba katmamak'}),
  ex:`Yüzen X: F<sub>X</sub> = G. Batan Y: F<sub>Y</sub> + N = 3G → F<sub>Y</sub> = 2G. Oran: <b>1/2</b>.`},
 {lvl:'ZOR', c:Z, fig:BARO2,
  q:`Şekildeki I ve II barometre düzeneklerinde borulardaki cıva yükseklikleri h₁ ve h₂'dir. I. düzenekte borunun üst kısmı boşluk, II. düzenekte ise bir miktar hava vardır.<br><b>İki düzenek de daha yüksek bir yere götürülürse h₁ ve h₂ için ne söylenebilir?</b>`, cols:['h₁','h₂'],
  ...P(TBO(['Artar','Azalır','Değişmez'],'11','21','12','22','10'),3,{1:'Boşluklu boruda yüksekliğin değişmediğini sanmak'}),
  ex:`Yükseklerde P₀ <b>azalır</b>. I'de h₁ = P₀ olduğundan <b>azalır</b>. II'de P₀ = P<sub>gaz</sub> + h₂; P₀ azaldığı için h₂ de <b>azalır</b>.`}
];
