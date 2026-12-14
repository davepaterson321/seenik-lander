const {chromium}=require('playwright');const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true});const p=await x.newPage();const errs=[];p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});p.on('pageerror',e=>errs.push(String(e)));
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(900);
for(const [n,m,col] of [['a',0,'#c8423a'],['b',9,'#2f6fd0'],['c',18,'#e8e8ec'],['d',8,'#f2c230']]){
 await p.evaluate(([m,col])=>{const S=__g.SV();S.garage.length=0;const k=__g.makeCar(m,true);k.col=col;k.dirt=0;k.t=[0,1,2,3,1,1];S.garage.push(k);__g.openShop(k);__g.SH.tab=1;__g.SH.slot=2},[m,col]);await p.waitForTimeout(500);await p.screenshot({path:OUT+'/bay_'+n+'.png',clip:{x:0,y:150,width:390,height:520}});}
console.log('errors',errs);await b.close()})();
