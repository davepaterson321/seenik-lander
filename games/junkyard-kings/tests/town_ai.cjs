const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:402,height:758}});const p=await x.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(2500);
await p.evaluate(()=>{const g=__g,c=g.SV().garage[0];c.dead=null;c.fuel=1;g.SV().own=c.id;g.tnCar('store');});
await p.waitForFunction(()=>__g.TNS&&__g.TNS.ready,null,{timeout:60000});
// let the AI cars run for 90 game seconds (player parked), report stats
const r=await p.evaluate(()=>{const S=__g.TNS;const a0=S.ai.map(o=>[o.x,o.y]);let bad=0,turns=0,minGap=99,stuck=0;const last=S.ai.map(o=>o.leg);
 for(let i=0;i<90*30;i++){S.t+=1/30;for(const o of S.ai){tqAiUpd(S,o,1/30);if(!isFinite(o.x)||!isFinite(o.y)||o.x<-10||o.y<-10||o.x>530||o.y>530)bad++;}
  S.ai.forEach((o,k)=>{if(o.leg!==last[k]){if(o.leg.junc)turns++;last[k]=o.leg;}});
  for(let a=0;a<S.ai.length;a++)for(let c=a+1;c<S.ai.length;c++){const d=Math.hypot(S.ai[a].x-S.ai[c].x,S.ai[a].y-S.ai[c].y);if(d<minGap)minGap=d;}}
 return{bad,turns,minGap:+minGap.toFixed(2),moved:S.ai.map((o,k)=>Math.round(Math.hypot(o.x-a0[k][0],o.y-a0[k][1]))),v:S.ai.map(o=>+o.v.toFixed(1))};});
console.log(r);await b.close();console.log('errors',errs);})();
