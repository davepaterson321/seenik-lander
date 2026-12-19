const {chromium}=require('playwright');const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:402,height:758}});const p=await x.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(2500);
for(const mi of [0,2]){
await p.evaluate((mi)=>{const g=__g,c=g.SV().garage[0];c.m=mi;c.dead=null;c.fuel=1;g.SV().own=c.id;g.tnCar('store');},mi);
await p.waitForFunction(()=>__g.TNS&&__g.TNS.ready,null,{timeout:60000});
await p.evaluate(()=>{const t=__g.TNS;t.ai=[];t.x=256;t.y=256+1.75;t.v=0;});
let n=0;for(const deg of [0,-35,-90,-150,180,90]){await p.evaluate((d)=>{const t=__g.TNS;t.h=d/57.3;t.ch=0;},deg);await p.waitForTimeout(60);await p.evaluate(()=>{const t=__g.TNS;t.ch=0;});await p.screenshot({path:OUT+'/m'+mi+'_'+(n++)+'.png',clip:{x:0,y:330,width:402,height:330}});}
}
await b.close();console.log('errors',errs);})();
