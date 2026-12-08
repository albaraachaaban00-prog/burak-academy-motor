const SIM = [
 { real: simSlider({lbl:'Topun hızı (v)', min:1, max:5, step:1, unit:' m/s', note:'Kütle sabit: m = 2 kg.',
   meas:{cols:['v (m/s)','p (kg·m/s)'], xmax:5, ymax:10, y:v=>2*v, done:'Hız 2 katına çıkınca momentum da 2 katına çıkıyor.'},
   draw:st=>{ const v=st.v; return `<rect width="640" height="300" fill="#f8fafc"/><line x1="20" y1="230" x2="620" y2="230" stroke="#334155" stroke-width="4"/>`
     +`<circle cx="${120+v*60}" cy="190" r="38" fill="#fde68a" stroke="#14213d" stroke-width="3"/>`+lbl(120+v*60,197,'2 kg','#14213d',18)
     +arrow(170+v*60,190,170+v*60+v*28,190,'#e5484d',5)+lbl(320,50,`v = ${v} m/s`,'#14213d',22)+lbl(320,280,`p = ${2*v} kg·m/s`,'#7c3aed',24); }}) }
];
