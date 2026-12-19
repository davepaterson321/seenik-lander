// textured 3D check across models: node tests/car_models.cjs outdir idx,idx,...
const {chromium}=require('playwright');const OUT=process.argv[2]||'.';const IDX=(process.argv[3]||'0,8,21,25,27,12').split(',').map(Number);
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:402,height:758},deviceScaleFactor:2});const p=await x.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(2500);
for(const mi of IDX){
 await p.evaluate((mi)=>{const g=__g,c=g.SV().garage[0];c.m=mi;c.dead=null;c.fuel=1;g.SV().own=c.id;g.tnCar('store');},mi);
 await p.waitForFunction(()=>__g.TNS&&__g.TNS.ready,null,{timeout:60000});
 let n=0;for(const [deg,ch,bk] of [[90,2.4,8.6],[45,2.8,8.8],[-135,2.8,8.8],[0,4.4,7.6]]){
  await p.evaluate(([d,ch,bk])=>{__g.tqCam(ch,bk);const t=__g.TNS;t.ai=[];t.x=256;t.y=258;t.v=0;t.h=d/57.3;t.ch=0;t.lock=1;},[deg,ch,bk]);await p.waitForTimeout(150);
  await p.screenshot({path:OUT+'/mm'+mi+'_'+(n++)+'.png',clip:{x:60,y:330,width:282,height:200}});}
 await p.evaluate(()=>{__g.TNS=null;});
}
await b.close();console.log('errors',errs);})();
