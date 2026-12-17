const {chromium}=require('playwright');const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:402,height:758},deviceScaleFactor:1,hasTouch:false});const p=await x.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(2500);
const R=await p.evaluate(()=>{const r=document.querySelector('canvas').getBoundingClientRect();return{l:r.left,t:r.top,w:r.width,h:r.height}});
const M=(lx,ly)=>[R.l+lx/360*R.w,R.t+ly/640*R.h];
const drag=async(a,bb,steps=12)=>{await p.mouse.move(...M(...a));await p.mouse.down();for(let i=1;i<=steps;i++){await p.mouse.move(...M(a[0]+(bb[0]-a[0])*i/steps,a[1]+(bb[1]-a[1])*i/steps));await p.waitForTimeout(16);}await p.mouse.up();};
await p.evaluate(()=>{const g=__g;g.SV().garage.length=0;const c=g.makeCar(2,'clean');c.dent=[{k:'front',dp:1,x:.5,y:.6,r:.07}];c.scr={left:[],front:[{x:.4,y:.6,a:.2,l:.15,d:2,h:26,h0:26},{x:.6,y:.7,a:-.3,l:.1,d:1,h:9,h0:9}],right:[],back:[]};c.paint=[];g.addPaint(c,'front');g.SV().garage.push(c);g.openShop(c);});
await p.waitForTimeout(600);await p.screenshot({path:OUT+'/m_shop.png'});
await p.evaluate(()=>__g.openDmg(__g.SV().garage[0]));await p.waitForTimeout(400);await p.screenshot({path:OUT+'/m_dent.png'});
console.log('items',await p.evaluate(()=>__g.dmgItems(__g.SV().garage[0]).map(i=>i.t)));
// pull dent 3 times
for(let i=0;i<3;i++){await drag([180,269],[180,180]);await p.waitForTimeout(200);}
console.log('after pulls',await p.evaluate(()=>__g.dmgItems(__g.SV().garage[0]).map(i=>i.t)));
await p.screenshot({path:OUT+'/m_scr.png'});
// rub scratches: sweep across panel
for(let k=0;k<30;k++){await drag([60,200+ (k%6)*20],[300,200+((k+1)%6)*20],6);}
console.log('after rub',await p.evaluate(()=>__g.dmgItems(__g.SV().garage[0]).map(i=>i.t+(i.a?i.a.map(q=>q.d+':'+q.h):''))));
await p.screenshot({path:OUT+'/m_rub.png'});
await p.evaluate(()=>{const D=__g.DM;D.i=D.c.paint.length&&__g.dmgItems(D.c).length-1;});
await p.waitForTimeout(200);await p.screenshot({path:OUT+'/m_paint0.png'});
for(let k=0;k<22;k++){await drag([30,135+k*13],[330,135+k*13],10);}
console.log('after spray',await p.evaluate(()=>__g.dmgItems(__g.SV().garage[0]).map(i=>i.t)));
await p.screenshot({path:OUT+'/m_end.png'});
await b.close();console.log(errs);})();
