const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];
const p=await (await b.newContext({viewport:{width:768,height:432}})).newPage();p.on('pageerror',e=>errs.push(String(e)));
await p.goto('file:///home/user/seenik-lander/games/grot-escape/index.html');await p.waitForTimeout(1000);
let fail=0;const ok=(n,c,x)=>{console.log(c?'PASS':'FAIL',n,x===undefined?'':JSON.stringify(x));if(!c)fail++};
const L=await p.evaluate(()=>6);
// boss exists, aggro, shoots, charges through crates
let r=await p.evaluate(L=>{const g=__g;g.loadLevel(L);g.introT=0;const B=g.boss,P=g.pl;g.setKan(true);P.x=45*16;P.y=11*16-g.KH;P.inv=1e9;P.hp=999;
  const out={hp0:B.hp,shots:0,charged:false,crateGone:false,stunned:false};const c0=g.tileAt(46,9);
  for(let i=0;i<1500;i++){g.step();P.x=34*16;P.y=11*16-g.KH;P.vx=0;if(g.ebul.some(e=>e.boss))out.shots++;if(B.st==='charge')out.charged=true;if(B.st==='stun')out.stunned=true}
  out.crateGone=g.tileAt(46,9)!=='c';out.c0=c0;return out},L);
ok('boss aggroes, shoots, charges, smashes crates, gets stunned',r.shots>0&&r.charged&&r.crateGone&&r.stunned,r);
// bullets damage; stunned takes double; death opens gate and clears ebul
r=await p.evaluate(L=>{const g=__g;g.loadLevel(L);g.introT=0;const B=g.boss;B.aggro=true;const hp=B.hp;
  g.bullets.push({x:B.x-4,y:B.y+30,vx:6.4,vy:0,life:70,d:1});g.step();const d1=hp-B.hp;
  B.st='stun';B.stunT=50;const h2=B.hp;g.bullets.push({x:B.x-4,y:B.y+30,vx:6.4,vy:0,life:70,d:1});g.step();const d2=h2-B.hp;
  const gate0=g.tileAt(72,5);g.hitBoss(999);for(let i=0;i<5;i++)g.step();
  return {d1,d2,gate0,gate1:g.tileAt(72,5),st:B.st}},L);
ok('hit=1, stunned hit=2, death opens gate',r.d1===1&&r.d2===2&&r.gate0==='Q'&&r.gate1==='.'&&r.st==='dead',r);
// hero (no Kan) touching boss gets caught
r=await p.evaluate(L=>{const g=__g;g.loadLevel(L);g.introT=0;const B=g.boss,P=g.pl;B.aggro=true;P.x=B.x+10;P.y=B.y+B.h-13;P.inv=0;g.step();return {caught:P.caught}},L);
ok('touching the boss catches the hero',r.caught>0,r);
// arena seal: blocked on foot, passable in the Kan, bricks up behind you, hero can not return
r=await p.evaluate(L=>{const g=__g;g.loadLevel(L);g.introT=0;const P=g.pl,S=g.LEVELS[L].seal;const out={};
  const col=S.x;out.closed=g.tileAt(col,5);
  g.setKan(true);P.x=(col-3)*16;P.y=11*16-g.KH;P.inv=1e9;
  for(let i=0;i<200&&P.x<(S.at+2)*16;i++){g.keys.ArrowRight=true;g.step()}g.keys.ArrowRight=false;
  out.sealed=g.tileAt(col,5);out.x=Math.round(P.x/16);
  P.vx=0;for(let i=0;i<90;i++){g.keys.ArrowLeft=true;g.step()}g.keys.ArrowLeft=false;out.stayedIn=P.x>col*16;return out},L);
ok('Meganob arena seals behind the Kan',r.closed!=='.'&&r.sealed==='#'&&r.stayedIn,r);
ok('no page errors '+JSON.stringify(errs),errs.length===0);
await b.close();process.exit(fail?1:0)})();
