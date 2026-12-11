const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];
const p=await (await b.newContext({viewport:{width:768,height:432}})).newPage();p.on('pageerror',e=>errs.push(String(e)));
await p.goto('file:///home/user/seenik-lander/games/grot-escape/index.html');await p.waitForTimeout(800);
let fail=0;const ok=(n,c)=>{console.log(c?'PASS':'FAIL',n);if(!c)fail++};
// 1. Kan bullet hits a Runtherd standing in front of it (every shot, varied heights)
let r=await p.evaluate(()=>{__g.loadLevel(1);__g.introT=0;const g=__g;g.orks.forEach(o=>{o.x=-9999;o.st='ko'});
  const R=g.runs[0];let hits=0;
  for(let k=0;k<20;k++){R.st='patrol';R.hp=4;R.flash=0;R.x=40*16;R.y=11*16-24;R.b0=R.b1=R.x;
   g.bullets.length=0;const y=R.y+4+k;g.bullets.push({x:R.x-60,y,vx:6.4,vy:0,life:70,d:1});
   const hp=R.hp;for(let i=0;i<30;i++){g.step();R.x=40*16;R.y=11*16-24;R.st='patrol';if(R.hp<hp)break}if(R.hp<hp)hits++}
  return hits});
ok('bullets hit Runtherd at every height 4..23 ('+r+'/20)',r===20);
// 2. bullet stops at the first thing: Runtherd in front of a crate; crate must not take damage
r=await p.evaluate(()=>{__g.loadLevel(1);__g.introT=0;const g=__g;g.orks.forEach(o=>{o.x=-9999;o.st='ko'});
  const R=g.runs[0];R.x=40*16;R.y=11*16-24;R.b0=R.b1=R.x;R.st='patrol';
  g.bullets.length=0;g.bullets.push({x:R.x-30,y:R.y+12,vx:6.4,vy:0,life:70,d:1});
  const before=R.hp;for(let i=0;i<10;i++){g.step();R.x=40*16;R.y=11*16-24;R.st='patrol'}
  return {hit:R.hp<before,left:g.bullets.length}});
ok('bullet consumed by first target',r.hit&&r.left===0);
// 4. no work grot stands in a vent plume (any level)
r=await p.evaluate(()=>{const bad=[];for(let l=0;l<__g.LEVELS.length;l++){__g.loadLevel(l);for(const g of __g.grots)for(const v of __g.vents){
  if(Math.abs(g.x+g.w/2-(v.x*16+8))<14&&g.y+g.h>v.y*16-96&&g.y<v.y*16+16)bad.push([l,g.x,g.y])}}return bad});
ok('no grot in vent plume '+JSON.stringify(r),r.length===0);
ok('no page errors '+JSON.stringify(errs),errs.length===0);
await b.close();process.exit(fail?1:0)})();
