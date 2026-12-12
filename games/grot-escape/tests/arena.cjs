// Dreadnaught arena: one fixed screen, 3 buttons on foot, Kan drops, Kan finishes it.
const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];
const p=await (await b.newContext({viewport:{width:768,height:432}})).newPage();p.on('pageerror',e=>errs.push(String(e)));
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(600);
let fail=0;const ok=(n,c,x)=>{console.log(c?'PASS':'FAIL',n,x===undefined?'':JSON.stringify(x));if(!c)fail++};
let r=await p.evaluate(()=>{const g=__g;const L=g.LEVELS.findIndex(l=>l.arena);g.loadLevel(L);g.introT=0;const P=g.pl,o={L};
  o.platformer=!g.LEVELS[L].drive;o.fixed=g.LEVELS[L].w*16<=384;
  for(let i=0;i<400;i++){P.inv=1e9;g.step()}o.camX=g.cam.x;o.attacked=g.dd.at!=='idle'||g.ebul.length>0||g.dd.sh.length>0;
  o.noShootEarly=true;
  // jump works
  P.x=40;P.y=11*16-13;P.vy=0;P.onG=true;g.pressed.Space=true;g.keys.Space=true;g.step();g.keys.Space=false;o.jumped=P.vy<0||!P.onG;
  const st=(x,y)=>{P.x=x*16+3;P.y=y*16-13;P.vy=0;P.onG=true;g.step();g.step()};
  st(3,10);o.b1=g.dd.btn;st(7,8);o.b2=g.dd.btn;o.hpMid=g.dd.hp;st(11,6);o.b3=g.dd.btn;
  for(let i=0;i<200;i++){P.inv=1e9;g.step()}o.phase=g.dd.phase;o.kan=!!g.kanE&&!g.kanE.fall;o.hp=g.dd.hp;
  // enter kan, shoot
  P.x=g.kanE.x+g.kanE.w/2-5;P.y=12*16-13;P.vy=0;P.onG=true;g.step();g.pressed.KeyE=true;g.step();o.inKan=P.kan;
  g.dd.at='idle';g.dd.pt=9999;
  for(let i=0;i<1200&&!g.dd.dead;i++){P.inv=1e9;P.hp=99;g.keys.KeyE=true;g.step()}g.keys.KeyE=false;
  o.dead=!!g.dd.dead;o.exit=!!g.exitT;
  // walk to exit
  P.x=g.exitT.x+3;P.y=g.exitT.y-P.h;P.kan=false;P.w=10;P.h=13;P.y=g.exitT.y-13;for(let i=0;i<3;i++)g.step();o.clear=g.mode;return o});
ok('arena is a fixed-screen platformer',r.platformer&&r.fixed&&r.camX===0,r);
ok('dread attacks and hero can jump',r.attacked&&r.jumped,r);
ok('3 buttons, bits of damage, Kan drops after the third',r.b1===1&&r.b2===2&&r.b3===3&&r.phase===2&&r.kan,r);
ok('can enter Kan, shoot the dread to death, exit opens and level clears',r.inKan&&r.dead&&r.exit&&r.clear==='clear',r);
// flames burn the floor but not the planks
r=await p.evaluate(()=>{const g=__g;const L=g.LEVELS.findIndex(l=>l.arena);g.loadLevel(L);g.introT=0;const P=g.pl;
  g.dd.at='idle';g.dd.pt=9999;g.dd.fire.push({x:14*16+8,t:200});P.x=14*16+3;P.y=12*16-13;P.vy=0;P.onG=true;P.inv=0;let caught=0;for(let i=0;i<10;i++){g.step();if(P.caught)caught=1}
  g.loadLevel(L);g.introT=0;const Q=g.pl;g.dd.at='idle';g.dd.pt=9999;g.dd.fire.push({x:10*16+8,t:200});let c2=0;for(let i=0;i<30;i++){Q.x=10*16+3;Q.y=6*16-13;Q.vy=0;Q.onG=true;g.step();if(Q.caught)c2=1}
  // flame attack lays a trail of fire; dread paces
  g.loadLevel(L);g.introT=0;g.pl.inv=1e9;const x0=g.dd.x;g.dd.at='flame';g.dd.pt=39;let moved=false;for(let i=0;i<400;i++){g.step();if(g.dd.at==='idle')break}
  const trail=g.dd.fire.length;g.dd.at='idle';g.dd.pt=9999;for(let i=0;i<120;i++)g.step();
  return {caught,c2,trail,moved:Math.abs(g.dd.x-x0)>5}});
ok('fire burns you on the floor but not on a plank',r.caught===1&&r.c2===0,r);
ok('flamer leaves a trail of fire and the dread paces',r.trail>10&&r.moved,r);
// Kan: FIRE (E) shoots without smashing, SMASH (F) smashes without shooting
r=await p.evaluate(()=>{const g=__g;g.loadLevel(g.LEVELS.findIndex(l=>l.arena));g.introT=0;const P=g.pl;P.x=5*16;P.y=12*16-13;P.onG=true;g.setKan(true);P.y=12*16-g.KH;P.vx=0;P.onG=true;P.face=1;P.inv=1e9;g.dd.at='idle';g.dd.pt=9999;g.dd.dir=0;
  let shot=false,smashE=false,smashF=false,bulletsF=false;
  g.keys.KeyE=true;for(let i=0;i<20;i++){g.step();if(g.bullets.length)shot=true;if(P.smash>0)smashE=true}g.keys.KeyE=false;
  for(let i=0;i<60;i++)g.step();
  g.keys.KeyF=true;for(let i=0;i<20;i++){const n0=g.bullets.length;g.step();if(P.smash>0)smashF=true;if(g.bullets.length>n0)bulletsF=true}g.keys.KeyF=false;
  return {shot,smashE,smashF,bulletsF}});
ok('fire shoots without smashing; smash swings without shooting',r.shot&&!r.smashE&&r.smashF&&!r.bulletsF,r);
ok('no page errors '+JSON.stringify(errs),errs.length===0);
await b.close();process.exit(fail?1:0)})();
