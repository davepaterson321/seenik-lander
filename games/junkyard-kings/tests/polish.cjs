const {chromium}=require('playwright');const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:402,height:758},deviceScaleFactor:2,hasTouch:true});const p=await x.newPage();const errs=[];p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});p.on('pageerror',e=>errs.push(String(e)));
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(1500);
const pt=(lx,ly)=>p.evaluate(([lx,ly])=>{const r=document.querySelector('canvas').getBoundingClientRect();return[r.left+lx/360*r.width,r.top+ly/640*r.height]},[lx,ly]);
const down=async(lx,ly)=>{const [a,b2]=await pt(lx,ly);await p.mouse.move(a,b2);await p.mouse.down();};
const move=async(lx,ly,st)=>{const [a,b2]=await pt(lx,ly);await p.mouse.move(a,b2,{steps:st||6});};
await p.evaluate(()=>{const g=__g;const c=g.makeCar(1,'junk');c.col='#d94a3a';c.dirt=0;g.SV().garage.push(c);g.openShop(c);});await p.waitForTimeout(700);
await p.screenshot({path:OUT+'/p_0.png'});
for(let r=0;r<12;r++){await down(24,276+r*10);for(let k=0;k<14;k++)await move(24+k*23,276+r*10+(k%2?4:0),2);await p.mouse.up();if(r===3)await p.screenshot({path:OUT+'/p_1.png'});}
await p.waitForTimeout(600);await p.screenshot({path:OUT+'/p_2.png'});
console.log('shine',await p.evaluate(()=>[__g.SH.car.shine,__g.SH.wt]));
await b.close();console.log('errors',errs);})();
