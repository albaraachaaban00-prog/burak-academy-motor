const SIM=[
 simButtons({btns:[{t:'☀️ A',k:'a',sp:.2},{t:'🌫️ B',k:'b',sp:.2}], draw:st=>lbl(200,150,'a='+st.a.toFixed(1)+' b='+st.b.toFixed(1))+zz(20,250,200,200,st.a), panel:st=>[['a '+fx(st.a),'#86efac']], title:'Panel'}),
 simSlider({lbl:'Miktar', min:1, max:5, unit:' birim', draw:st=>lbl(320,150,'v='+st.v,'#14213d',24)+emo(320,220,'🌍'), meas:{cols:['x','y'],xmax:5,ymax:2,y:v=>(v-1)*.5,done:'Artıyor.'}, legend:[['CO₂','#64748b']], note:'Değerler temsilîdir.'}),
 simToggles({groups:[{t:'1) Neden:',items:[['a','A'],['b','B']]},{t:'2) Tedbir:',items:[['c','C']]}], draw:st=>lbl(320,150,Object.keys(st.on).join(',')), val:st=>Object.keys(st.on).length+'/3'}),
 simCases({cases:[['K','K kabı'],['L','L kabı']], draw:st=>lbl(200,150,(st.c||'-')+' '+st.t.toFixed(1)), panel:st=>[['seçili: '+(st.c||'-')]], sp:.2})
];
