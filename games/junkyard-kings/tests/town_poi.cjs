const {chromium}=require('playwright');const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:402,height:758}});const p=await x.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(2500);
for(const dk of ['store','fuel']){
await p.evaluate((dk)=>{const g=__g,c=g.SV().garage[0];c.dead=null;c.fuel=1;g.SV().own=c.id;g.tnCar(dk);},dk);
await p.waitForFunction(()=>__g.TNS&&__g.TNS.ready,null,{timeout:60000});
await p.evaluate(()=>{const t=__g.TNS;t.ai=[];t.x=t.bay.x-32;t.y=t.bay.y-1.2;t.h=0;t.ch=0;t.v=0;});
await p.keyboard.down('ArrowUp');await p.waitForTimeout(1200);await p.screenshot({path:OUT+'/p_'+dk+'_a.png'});
await p.waitForTimeout(1500);await p.keyboard.up('ArrowUp');await p.keyboard.down('ArrowDown');await p.waitForTimeout(700);await p.keyboard.up('ArrowDown');await p.screenshot({path:OUT+'/p_'+dk+'_b.png'});
console.log(dk,await p.evaluate(()=>{const t=__g.TNS;return t?[t.x,t.y,t.v,t.bay.x,t.bay.y]:null;}));
await p.waitForTimeout(1500);console.log(await p.evaluate(()=>[__g.scr,!!__g.TNS]));await p.evaluate(()=>{__g.closeModal&&__g.closeModal();});await p.waitForTimeout(300);
await p.evaluate(()=>{if(__g.TNS)__g.TNS=null;});
}
await b.close();console.log('errors',errs);})();
