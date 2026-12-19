const {chromium}=require('playwright');const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:402,height:758}});const p=await x.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(2500);
await p.evaluate(()=>{const g=__g,c=g.SV().garage[0];c.dead=null;c.fuel=1;g.SV().own=c.id;g.tnCar('store');});await p.waitForTimeout(900);await p.screenshot({path:OUT+'/t_0.png'});
await p.keyboard.down('ArrowUp');await p.waitForTimeout(3500);await p.screenshot({path:OUT+'/t_1.png'});
console.log(await p.evaluate(()=>{const t=__g.TNS;return [Math.round(t.pos),Math.round(t.sp),t.ins,Math.round(t.jz),t.left];}));
// force instruction and steer at junction
await p.evaluate(()=>{const t=__g.TNS;t.ins='L';t.jz=t.pos+30;});
await p.keyboard.down('ArrowLeft');await p.waitForTimeout(500);await p.screenshot({path:OUT+'/t_2.png'});
await p.waitForTimeout(700);await p.screenshot({path:OUT+'/t_3.png'});
await p.waitForTimeout(900);await p.screenshot({path:OUT+'/t_4.png'});
await p.keyboard.up('ArrowLeft');await p.waitForTimeout(1500);
console.log(await p.evaluate(()=>{const t=__g.TNS;return [Math.round(t.pos),!!t.turn,t.left,t.hits];}));
// arrival
await p.evaluate(()=>{const t=__g.TNS;t.left=0;t.jz=Infinity;t.arrZ=t.pos+5;t.px=-.6;t.sp=0;});await p.keyboard.up('ArrowUp');await p.waitForTimeout(500);await p.screenshot({path:OUT+'/t_5.png'});await p.waitForTimeout(1500);
console.log('end',await p.evaluate(()=>[__g.scr,!!__g.TNS]));
await b.close();console.log('errors',errs);})();
