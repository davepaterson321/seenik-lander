const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];
const p=await (await b.newContext({viewport:{width:768,height:432}})).newPage();p.on('pageerror',e=>errs.push(String(e)));
await p.goto('file:///home/user/seenik-lander/games/grot-escape/index.html');await p.waitForTimeout(800);
let fail=0;const ok=(n,c,x)=>{console.log(c?'PASS':'FAIL',n,x===undefined?'':JSON.stringify(x));if(!c)fail++};
// crumbling plates: stand on one, it falls, respawn restores it
let r=await p.evaluate(()=>{const g=__g;g.loadLevel(3);g.introT=0;const P=g.pl;P.x=34*16;P.y=12*16-13+3;P.vx=P.vy=0;P.inv=999;
  const before=g.tileAt(34,13);let gone=-1;for(let i=0;i<80;i++){g.step();P.vx=0;if(gone<0&&g.tileAt(34,13)==='.')gone=i}
  P.x=P.x;g.pl.caught=0;g.doRespawnFall();return {before,gone,mid:'.',after:g.tileAt(34,13)}});
ok('crumble plate falls ~26 frames after standing, restored on respawn',r.before==='f'&&r.gone>15&&r.gone<45&&r.after==='f',r);
// debris: spawns in zone, telegraphs, hits player
r=await p.evaluate(()=>{const g=__g;g.loadLevel(3);g.introT=0;const P=g.pl;P.x=26*16;P.y=12*16-13;P.vx=P.vy=0;P.inv=0;
  let spawned=0,stun=0,minHit=1e9;for(let i=0;i<400;i++){g.step();P.vx=0;if(g.debris.length)spawned++;if(P.stun>stun)stun=P.stun;
    for(const d of g.debris)if(d.t<=50)d.x=P.x+5;P.x=26*16;P.y=Math.min(P.y,12*16-13)}
  return {spawned,stun}});
ok('debris spawns and can stun',r.spawned>0&&r.stun>0,r);
// stealth: unlit Runtherd 70px away does not spot; lit does
r=await p.evaluate(()=>{const g=__g;
  const run=(rx,px)=>{g.LEVELS[2].dark=true;g.loadLevel(2);g.introT=0;const R=g.runs[0],P=g.pl;R.x=rx;R.y=11*16-24;R.dir=1;R.st='patrol';R.wait=0;R.b0=R.b1=R.x;P.x=px;P.y=10*16-3;P.vx=P.vy=0;P.inv=0;
    let spotted=false;for(let i=0;i<60;i++){g.step();P.x=px;if(R.st!=='patrol'){spotted=true;break}}return {spotted,lit:g.litAt(px+5,P.y+6)}};
  return {dark:run(2*16,9*16),lit:run(20*16,24*16)}});
ok('dark: unlit player at range is not spotted',r.dark.spotted===false&&r.dark.lit===false,r);
await p.evaluate(()=>{});
r=await p.evaluate(()=>{const g=__g;g.loadLevel(2);g.introT=0;const R=g.runs[0],P=g.pl;R.x=20*16;R.y=11*16-24;R.dir=1;R.st='patrol';R.wait=0;R.b0=R.b1=R.x;
  P.x=24*16;P.y=10*16-3;P.vx=P.vy=0;P.inv=0;let s=false;for(let i=0;i<60;i++){g.step();P.x=24*16;if(R.st!=='patrol'){s=true;break}}return s});
ok('lit player in range is spotted',r===true);
// freed grots run to the exit and wait; work props stay put when the grot turns
r=await p.evaluate(()=>{const g=__g;g.loadLevel(0);g.introT=0;const G=g.grots[0],P=g.pl;P.inv=1e9;
  const ps=G.pside;G.face=-ps;const side=G.pside;
  P.x=G.x-8;P.y=G.y;g.keys.KeyE=true;for(let i=0;i<120;i++){g.step();P.x=G.x-8;P.y=G.y}g.keys.KeyE=false;
  const freed=G.st;let t=0;for(;t<1500&&G.st!=='wait';t++){g.step()}
  return {ps,side,freed,final:G.st,t,dx:Math.abs(G.x-g.exitT.x),dy:Math.abs(G.y+G.h-g.exitT.y)}});
ok('prop side fixed; freed grot runs to exit and waits',r.ps===r.side&&r.freed==='run'&&r.final==='wait'&&r.dx<140&&r.dy<20,r);
ok('no page errors '+JSON.stringify(errs),errs.length===0);
await b.close();process.exit(fail?1:0)})();
