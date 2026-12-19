const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:402,height:758}});const p=await x.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(2500);
await p.evaluate(()=>{const g=__g,c=g.SV().garage[0];c.dead=null;c.fuel=1;g.SV().own=c.id;g.tnCar('store');});
await p.waitForFunction(()=>__g.TNS&&__g.TNS.ready,null,{timeout:60000});
const r=await p.evaluate(()=>{const S=__g.TNS;S.ai.length=1;const o=S.ai[0];o.x=S.x+12;o.y=S.y;o.h=0;o.hold=99;o.v=0;S.v=8;let gap=null,hit=0;
 for(let i=0;i<300;i++){S.v=Math.min(8,S.v+.2);S.x+=Math.cos(S.h)*S.v/60;const before=S.hits;o.hold=99;o.x=S.x+Math.max(0,12-(i*8/60))*0+12-(S.x-200)+ (S.x-200)*0;
  break;}
 // clean run: static AI at 212, player drives at 8 m/s
 S.x=200;S.y=254.25;S.h=0;S.v=8;o.x=212;o.y=254.25;o.hold=99;let first=null;for(let i=0;i<120;i++){S.v=8;S.x+=8/60;tqCollide(S,1/60);if(S.hits>0&&first===null){first=+(o.x-S.x).toFixed(2);}o.hold=99;o.x=212;}
 return{firstHitGap:first,hits:S.hits};});
console.log(r);await b.close();console.log('errors',errs);})();
