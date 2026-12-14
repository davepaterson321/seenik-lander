const {chromium}=require('playwright');const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:402,height:758},deviceScaleFactor:2,hasTouch:true});const p=await x.newPage();const errs=[];p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});p.on('pageerror',e=>errs.push(String(e)));
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(1200);
await p.evaluate(()=>{__g.startDrive(__g.SV().garage[0])});
const bb=await p.evaluate(()=>{const r=document.getElementById('c').getBoundingClientRect();return[r.left,r.top,r.width,r.height]});
await p.mouse.move(bb[0]+290/360*bb[2],bb[1]+550/640*bb[3]);await p.mouse.down();
for(let i=0;i<4;i++){await p.waitForTimeout(2500);console.log(await p.evaluate(()=>JSON.stringify({pos:Math.round(__g.D.pos),sp:Math.round(__g.D.sp),px:__g.D.px,tr:__g.D.traffic.map(t=>[Math.round(t.z-__g.D.pos),t.lane]).slice(0,6),co:__g.D.coins.map(c=>[Math.round(c.z-__g.D.pos),c.lane]).slice(0,6)})));await p.screenshot({path:OUT+'/d'+i+'.png'});}
console.log('errors',errs);await b.close()})();
