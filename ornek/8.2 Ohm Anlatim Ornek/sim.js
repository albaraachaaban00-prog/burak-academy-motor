/* Ohm: kitaptaki devre + V–i grafiği (statik) ve isteğe bağlı ölçüm */
const OHMFIG=(()=>{ const w=(a,b,c,d)=>`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#334155" stroke-width="4"/>`;
 let s=`<rect width="640" height="300" fill="#f8fafc"/>`+w(40,90,40,250)+w(40,250,130,250)+w(150,250,260,250)+w(260,90,260,250)+w(40,90,110,90)+w(190,90,260,90)+zz(110,90,190,90,1,'#334155')+lbl(150,125,'R','#14213d',20)
  +`<line x1="132" y1="232" x2="132" y2="268" stroke="#14213d" stroke-width="4"/><line x1="148" y1="240" x2="148" y2="260" stroke="#14213d" stroke-width="7"/>`+lbl(140,290,'V','#14213d',20)
  +w(80,90,80,40)+w(80,40,220,40)+w(220,40,220,90)+`<circle cx="150" cy="40" r="17" fill="#fff" stroke="#7c3aed" stroke-width="3"/>`+lbl(150,47,'V','#7c3aed',20)
  +`<circle cx="40" cy="170" r="17" fill="#fff" stroke="#2b8fd6" stroke-width="3"/>`+lbl(40,177,'A','#2b8fd6',20)+lbl(75,176,'i','#2b8fd6',20);
 const X=v=>360+v*110, Y=v=>260-v*95;
 s+=arrow(360,260,620,260,'#14213d',3)+arrow(360,260,360,25,'#14213d',3)+lbl(600,288,'i','#14213d',20)+lbl(395,30,'V','#14213d',20)
  +`<line x1="${X(0)}" y1="${Y(0)}" x2="${X(2.2)}" y2="${Y(2.2)}" stroke="#e5484d" stroke-width="5"/>`
  +[[1,'i','V'],[2,'2i','2V']].map(([k,a,b])=>`<line x1="${X(k)}" y1="260" x2="${X(k)}" y2="${Y(k)}" stroke="#64748b" stroke-dasharray="5 5" stroke-width="2"/><line x1="360" y1="${Y(k)}" x2="${X(k)}" y2="${Y(k)}" stroke="#64748b" stroke-dasharray="5 5" stroke-width="2"/>`+lbl(X(k),285,a,'#14213d',18)+lbl(345,Y(k)+6,b,'#14213d',18,'end')).join('')
  +`<path d="M 410 260 A 50 50 0 0 0 ${360+50*Math.cos(0.71)} ${260-50*Math.sin(0.71)}" fill="none" stroke="#14213d" stroke-width="2"/>`+lbl(425,248,'α','#14213d',20);
 return s; })();
LV[0].ders=LV[0].ders.map(b=>b.fig==='@OHMFIG'?{fig:OHMFIG}:b);
const SIM = [
 { real: simSlider({lbl:'Potansiyel farkı (V)', min:2, max:12, step:2, unit:' V', note:'Direnç sabit: R = 4 Ω.',
   meas:{cols:['V (volt)','i (amper)'], xmax:12, ymax:3, y:v=>v/4, done:'Potansiyel farkı 2 katına çıkınca akım da 2 katına çıkıyor; V bölü i hep 4 Ω.'},
   draw:st=>{ const v=st.v, i=v/4; return `<rect width="640" height="300" fill="#f8fafc"/><rect x="120" y="70" width="400" height="160" rx="14" fill="none" stroke="#334155" stroke-width="5"/>`
     +zz(260,70,380,70,1,'#e5484d')+lbl(320,50,'R = 4 Ω','#14213d',20)+`<rect x="300" y="210" width="40" height="40" fill="#f8fafc"/><line x1="305" y1="205" x2="305" y2="255" stroke="#14213d" stroke-width="4"/><line x1="335" y1="215" x2="335" y2="245" stroke="#14213d" stroke-width="8"/>`
     +lbl(320,285,`V = ${v} V`,'#7c3aed',22)+arrow(140,150+20,140,110,'#2b8fd6',2+i*2)+lbl(70,160,`i = ${String(i).replace('.',',')} A`,'#2b8fd6',22); }}) }
];
