// screenshots each sprite car in the workshop with a rim fitted, to check wheel placement
const {chromium}=require('playwright');const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true});const p=await x.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(800);
const list=await p.evaluate(()=>__g.models().map((m,i)=>[i,m.n,!!m.spr]).filter(a=>a[2]));
for(const [i,n] of list){await p.evaluate((i)=>{const S=__g.SV();S.garage.length=0;const k=__g.makeCar(i,true);k.dirt=0;k.kerb=(i%3===0);k.rim=1+(i%12);S.garage.push(k);__g.openShop(k);__g.SH.tab=2},i);await p.waitForTimeout(250);
 await p.screenshot({path:OUT+'/rim_'+i+'.png',clip:{x:20,y:150,width:350,height:150}});}
console.log(list.length,'cars',errs);await b.close()})();
