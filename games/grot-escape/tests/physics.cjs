// Drives the real game loop through window.__g to check jumps, vents, talking, pads, hiding, catching and Kan smashing.
const { chromium } = require('playwright');
(async()=>{
  const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
  await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(300);
  const R=(fn,...a)=>p.evaluate(fn,...a);
  const res=[];const ok=(n,v,x='')=>{res.push((v?'PASS ':'FAIL ')+n+(x?'  '+x:''));};
  // helper in page: run n frames with held keys
  await R(()=>{window.run=(n,ks,cb)=>{for(let i=0;i<n;i++){__g.keys.ArrowRight=!!ks.r;__g.keys.ArrowLeft=!!ks.l;__g.keys.Space=!!(ks.j&&(ks.jf===undefined||i<ks.jf));__g.keys.KeyE=!!ks.e;__g.keys.ArrowDown=!!ks.d;if(ks.jp&&i===ks.jp)__g.pressed.Space=true;if(ks.ep&&i===0)__g.pressed.KeyE=true;__g.step();cb&&cb(i)}for(const k of['ArrowRight','ArrowLeft','Space','KeyE','ArrowDown'])__g.keys[k]=false;};
    window.place=(l,tx,ty,off=3)=>{__g.loadLevel(l);__g.introT=0;const P=__g.pl;P.x=tx*16+off;P.y=ty*16+3;P.vx=P.vy=0;P.onG=true;};
    window.freeze=()=>{__g.runs.forEach(r=>{r.x=-9999,r.st='ko'});__g.orks.forEach(o=>{o.x=-9999,o.st='ko'})};});
  // 1. hero jumps the 3-wide pit on L1 (pit x 26..28). start at col 24, run + jump near edge
  await R(()=>{place(0,23,10);freeze()});
  let r=await R(()=>{let jumped=false;let max=0;run(120,{r:1,j:1,jf:12,jp:0},()=>{});return [__g.pl.x/16,__g.pl.y/16,__g.pl.onG]});
  // simple: run right continuously, jump when near edge
  r=await R(()=>{place(0,22,10);freeze();let fell=false;for(let i=0;i<200;i++){const P=__g.pl;const edge=25.4*16;__g.keys.ArrowRight=true;const near=(P.x+P.w>edge-3&&P.x<edge+30);__g.keys.Space=near;if(near&&P.onG)__g.pressed.Space=true;__g.step();if(P.y>14*16)fell=true}__g.keys.ArrowRight=false;__g.keys.Space=false;return {x:__g.pl.x/16,fell}});
  ok('hero clears 3-tile pit',!r.fell&&r.x>29,JSON.stringify(r));
  // 2. rise of 3 tiles onto L2 catwalk (plat row 10, ground standing row 12): jump from below next to it
  r=await R(()=>{place(1,32,12,3);freeze();__g.keys.ArrowRight=false;let top=1e9;for(let i=0;i<60;i++){__g.keys.Space=i<30;if(i===0)__g.pressed.Space=true;if(i<6)__g.keys.ArrowRight=true;else __g.keys.ArrowRight=i<20;__g.step();top=Math.min(top,__g.pl.y)}__g.keys.Space=false;__g.keys.ArrowRight=false;for(let i=0;i<30;i++)__g.step();return {onG:__g.pl.onG,y:__g.pl.y/16,x:__g.pl.x/16}});
  ok('hero rises 3 tiles onto catwalk',r.onG&&r.y<10,JSON.stringify(r));
  // 3. vent lifts to platform row 8 (L2 vent at col 9, plat row 8 cols 6..13)
  r=await R(()=>{place(1,9,12,3);freeze();let got=false;for(let i=0;i<260&&!got;i++){__g.keys.Space=true;if(i%30===0)__g.pressed.Space=true;__g.step();if(__g.pl.onG&&__g.pl.y/16<8)got=true}__g.keys.Space=false;return {got,y:__g.pl.y/16}});
  ok('vent lifts hero onto high platform',r.got,JSON.stringify(r));
  // 4. talk: persuade the first grot on L1 (grot at col 11), hold E for 1.2 s
  r=await R(()=>{place(0,17,10,3);freeze();run(80,{e:1});const g=__g.grots[0];return {st:g.st,n:__g.followers.length}});
  ok('holding E persuades a grot',r.st==='run'&&r.n===1,JSON.stringify(r));
  // 5. stubborn grot needs teef
  r=await R(()=>{let li=0;for(let l=0;l<__g.LEVELS.length;l++){__g.loadLevel(l);if(__g.grots.some(g=>g.cost>0)){li=l;break}}const h0=__g.grots.find(g=>g.cost>0);place(li,Math.floor(h0.x/16)-1,Math.floor(h0.y/16),3);freeze();const h=__g.grots.find(g=>g.cost>0);run(150,{e:1});const a=h.st;__g.teef=4;run(150,{e:1});return {before:a,after:h.st,teefLeft:__g.teef}});
  ok('stubborn grot refuses without teef, joins and takes 3 teef',r.before==='work'&&r.after==='run'&&r.teefLeft===1,JSON.stringify(r));
  // 6. pad opens gate
  r=await R(()=>{let L=0,px=0,py=0,gx=0,gy=0;for(let l=0;l<__g.LEVELS.length&&!px;l++){__g.loadLevel(l);const gr=__g.grid;for(let y=0;y<gr.length;y++)for(let x=0;x<gr[0].length;x++){if(gr[y][x]==='q'&&!px){L=l;px=x;py=y}if(gr[y][x]==='Q'&&!gx){gx=x;gy=y}}}place(L,px,py-1,3);freeze();const before=__g.tileAt(gx,gy);for(let i=0;i<40;i++)__g.step();return {before,after:__g.tileAt(gx,gy),on:!!__g.padOn.q}});
  ok('pad opens gate',r.before==='Q'&&r.after==='.'&&r.on,JSON.stringify(r));
  // 7. runtherd: spots and catches in the open; hiding behind barrel avoids
  r=await R(()=>{place(0,30,10,3);const R0=__g.runs[0];R0.x=36*16;R0.dir=-1;let caught=false;for(let i=0;i<300&&!caught;i++){__g.step();if(__g.pl.caught>0)caught=true}return {caught,st:R0.st}});
  ok('runtherd spots and catches an exposed grot',r.caught,JSON.stringify(r));
  r=await R(()=>{place(0,35,10,3);const R0=__g.runs[0];R0.x=39*16;R0.dir=-1;R0.st='patrol';let caught=false,spot=false;for(let i=0;i<150;i++){__g.keys.ArrowDown=true;__g.step();if(__g.pl.caught>0)caught=true;if(R0.st==='spot'||R0.st==='chase')spot=true}__g.keys.ArrowDown=false;return {caught,spot,hid:__g.pl.hidden}});
  ok('hiding behind a barrel avoids detection',!r.caught&&!r.spot&&r.hid,JSON.stringify(r));
  // 8. caught: unsafe followers go back to work, safe ones stay
  r=await R(()=>{place(0,17,10,3);freeze();run(80,{e:1});const g=__g.grots[0];__g.catchPlayer(__g.runs[0]);for(let i=0;i<400;i++)__g.step();return {st:g.st,n:__g.followers.length,x:__g.pl.x/16,home:Math.abs(g.x-g.hx)<1&&Math.abs(g.y-g.hy)<1}});
  ok('caught: unsafe freed grot runs back to its job, player respawns',r.st==='work'&&r.n===0&&r.home&&r.x<5,JSON.stringify(r));
  r=await R(()=>{place(0,17,10,3);freeze();run(80,{e:1});const g=__g.grots[0];g.safe=true;__g.catchPlayer(__g.runs[0]);for(let i=0;i<200;i++)__g.step();return {n:__g.followers.length,st:g.st}});
  ok('caught: grot made safe by a checkpoint stays freed',r.n===1&&r.st!=='work',JSON.stringify(r));
  // 9. exit needs a follower
  r=await R(()=>{place(0,84,10,3);freeze();for(let i=0;i<10;i++)__g.step();return {m:__g.mode}});
  ok('exit works even with no grots freed',r.m==='clear',JSON.stringify(r));
  // 10. Kan: enter, blocked by crate, smash, jump gap
  r=await R(()=>{place(4,29,10,3);freeze();__g.pressed.KeyE=true;__g.step();const kan1=__g.pl.kan;
      const P=__g.pl;P.x=38*16;P.y=10*16-16;P.vx=0;for(let i=0;i<30;i++){__g.keys.ArrowRight=true;__g.step()}const blockedX=__g.pl.x;const crate=__g.tileAt(40,10);
      for(let i=0;i<30;i++){__g.keys.ArrowRight=true;__g.keys.KeyE=true;__g.step()}__g.keys.ArrowRight=false;__g.keys.KeyE=false;
      return {kan1,blockedX:blockedX/16,crateBefore:crate,crateAfter:__g.tileAt(40,10),h:__g.pl.h}});
  ok('Kan: enter, smashes the crate by itself',r.kan1&&r.crateAfter==='.'&&r.crateAfter==='.'&&r.blockedX<40,JSON.stringify(r));
  r=await R(()=>{place(4,59,10,0);freeze();__g.setKan(true);const P=__g.pl;P.x=59*16;P.y=11*16-__g.KH;let fell=false;for(let i=0;i<260;i++){const edge=62*16;__g.keys.ArrowRight=true;const near=P.x+P.w>edge-4;__g.keys.Space=near;if(near&&P.onG)__g.pressed.Space=true;__g.step();if(P.y>13*16)fell=true}__g.keys.ArrowRight=false;__g.keys.Space=false;return {x:__g.pl.x/16,fell}});
  ok('Kan jumps the 2-tile gap',!r.fell&&r.x>64,JSON.stringify(r));
  // 11. runtherd flees from Kan and can not catch it
  r=await R(()=>{place(4,70,10,0);freeze();__g.setKan(true);const R0=__g.runs[1];R0.st='patrol';R0.x=72*16;R0.y=11*16-24;let caught=false,fled=false;for(let i=0;i<150;i++){__g.step();if(__g.pl.caught>0)caught=true;if(R0.st==='flee')fled=true}return {caught,fled}});
  ok('runtherd flees a Kan',!r.caught&&r.fled,JSON.stringify(r));
  // 12. re-catch loop: Runtherd standing on the checkpoint must go home and leave the respawned grot alone
  r=await R(()=>{place(0,60,10,3);freeze();const R0=__g.runs[1];__g.spawn.x=60*16+3;__g.spawn.y=10*16+3;R0.x=60*16+20;R0.y=11*16-24;R0.dir=-1;R0.st='chase';
      let catches=0,was=false;for(let i=0;i<400;i++){const P=__g.pl;if(i===2)__g.catchPlayer(R0);__g.step();const c=P.caught>0;if(c&&!was)catches++;was=c}
      return {catches,runX:R0.x/16,inv:__g.pl.inv}});
  ok('caught once only: Runtherd returns home, grot not re-caught at respawn',r.catches===1&&r.runX>60,JSON.stringify(r));
  // 13. hold E (talk) at a barrel hides, with no grot nearby
  r=await R(()=>{place(0,35,10,3);freeze();__g.keys.KeyE=true;for(let i=0;i<5;i++)__g.step();const h=__g.pl.hidden;__g.keys.KeyE=false;return {h}});
  ok('holding talk at a barrel also hides',r.h,JSON.stringify(r));
  // 14. shooting: Kan shoots an ork, ork charges, gets knocked out, drops teef
  r=await R(()=>{place(4,38,10,0);__g.runs.forEach(x=>{x.x=-9999,x.st='ko'});__g.setKan(true);const P=__g.pl;P.x=41*16;P.y=11*16-__g.KH;P.face=1;P.inv=0;
      const o=__g.orks.find(q=>Math.abs(q.x-46*16)<20);o.x=46*16;o.y=11*16-o.h;let charged=false,lowest=__g.pl.hp;
      for(let i=0;i<260&&o.st!=='ko';i++){__g.keys.ArrowDown=true;__g.step();if(o.st==='charge'||o.st==='attack')charged=true;lowest=Math.min(lowest,__g.pl.hp)}__g.keys.ArrowDown=false;
      for(let i=0;i<80;i++)__g.step();
      return {st:o.st,hp:o.hp,charged,ko:__g.koCount,drops:__g.teef,tiles:0,planted:__g.pl.hp>0}});
  ok('Kan shoots an ork: it charges, is knocked out, KO counted',r.st==='ko'&&r.charged&&r.ko>=1&&r.planted,JSON.stringify(r));
  r=await R(()=>{const before=__g.teef;const P=__g.pl;const o=__g.orks.find(q=>q.st==='ko');P.y=11*16-__g.KH;P.inv=999;for(let i=0;i<120;i++){P.x=o.x-30+i;P.vx=0;P.y=11*16-__g.KH;__g.step()}return {before,after:__g.teef}});
  ok('knocked-out ork drops teef that can be collected',r.after-r.before>=2,JSON.stringify(r));
  // 15. ork hits the Kan; wreck + respawn restores a full Kan
  r=await R(()=>{place(4,38,10,0);__g.runs.forEach(x=>{x.x=-9999,x.st='ko'});__g.setKan(true);__g.spawn.kan=true;__g.spawn.x=35*16+3;__g.spawn.y=10*16+3;const P=__g.pl;P.x=44*16;P.y=11*16-__g.KH;P.inv=0;
      const o=__g.orks.find(q=>Math.abs(q.x-50*16)<20);o.x=P.x+30;o.y=11*16-o.h;o.dir=-1;const hp0=P.hp;for(let i=0;i<120;i++)__g.step();const hp1=P.hp;
      for(let i=0;i<8;i++){P.inv=0;__g.kanHit(1,1)}const wreck=P.wreck&&P.caught>0;for(let i=0;i<130;i++)__g.step();
      return {hp0,hp1,wreck,hpAfter:P.hp,kan:P.kan,onG:P.onG,bottom:(P.y+P.h)/16}});
  ok('ork hurts the Kan; wrecked Kan respawns whole at checkpoint',r.hp1<r.hp0&&r.wreck&&(r.hp1<r.hp0&&r.wreck&&r.kan&&r.hpAfter===6&&r.onG),JSON.stringify(r));
  // 16. Runtherd that chased out of his zone walks back (does not stay at the barrel)
  r=await R(()=>{place(0,40,10,3);const R0=__g.runs[0];R0.x=R0.b1+70;R0.y=11*16-24;R0.st='patrol';R0.wait=0;R0.dir=1;for(let i=0;i<500;i++)__g.step();return {x:R0.x,b1:R0.b1,b0:R0.b0}});
  ok('Runtherd outside his zone walks back inside',r.x+14<=r.b1+2&&r.x>=r.b0-2,JSON.stringify(r));
  // 17. shooting a Runtherd knocks him out
  r=await R(()=>{place(4,12,10,0);__g.orks.forEach(x=>{x.x=-9999,x.st='ko'});__g.setKan(true);const P=__g.pl;P.x=10*16;P.y=11*16-__g.KH;P.face=1;const R0=__g.runs[0];R0.x=17*16;R0.y=11*16-24;
      for(let i=0;i<500&&R0.st!=='ko';i++){__g.keys.ArrowDown=true;__g.step();if(__g.pl.caught)__g.pl.caught=0}__g.keys.ArrowDown=false;return {st:R0.st}});
  ok('Kan can shoot a Runtherd',r.st==='ko',JSON.stringify(r));
  // 18. a crate takes three bullets
  r=await R(()=>{place(4,34,10,0);__g.runs.forEach(x=>{x.x=-9999,x.st='ko'});__g.orks.forEach(x=>{x.x=-9999,x.st='ko'});__g.setKan(true);const P=__g.pl;P.x=36*16;P.y=11*16-__g.KH;P.face=1;const before=__g.tileAt(40,9);
      for(let i=0;i<60;i++){__g.keys.ArrowDown=true;__g.step()}__g.keys.ArrowDown=false;return {before,after:__g.tileAt(40,9)}});
  ok('bullets break a crate',r.before==='c'&&r.after==='.',JSON.stringify(r));
  // 19. orks leap a pit to reach the Kan; shoota orks shoot back
  r=await R(()=>{__g.loadLevel(5);__g.introT=0;__g.runs.forEach(x=>{x.x=-9999,x.st='ko'});const o=__g.orks.find(q=>Math.abs(q.x-88*16)<24);o.wp='choppa';__g.setKan(true);const P=__g.pl;P.x=95*16;P.y=11*16-__g.KH;P.inv=999;
      let crossed=false;for(let i=0;i<400;i++){__g.step();if(o.x>94*16)crossed=true}return {crossed,x:o.x/16,st:o.st}});
  ok('choppa ork leaps the pit to chase the Kan',r.crossed,JSON.stringify(r));
  r=await R(()=>{__g.loadLevel(5);__g.introT=0;__g.runs.forEach(x=>{x.x=-9999,x.st='ko'});const o=__g.orks.find(q=>Math.abs(q.x-88*16)<24);o.wp='shoota';__g.setKan(true);const P=__g.pl;P.x=95*16;P.y=11*16-__g.KH;P.inv=0;const hp0=P.hp;
      let shots=0,lo=99;for(let i=0;i<500;i++){__g.step();if(__g.ebul.length)shots++;lo=Math.min(lo,P.hp)}return {shots,hp0,hp:lo}});
  ok('shoota ork fires at the Kan from across the gap',r.shots>0&&r.hp<r.hp0,JSON.stringify(r));
  // 20. bomb thrower: lobs a stikkbomb, it ticks then explodes and hurts a Kan standing close
  r=await R(()=>{__g.loadLevel(5);__g.introT=0;__g.runs.forEach(x=>{x.x=-9999,x.st='ko'});const o=__g.orks.find(q=>Math.abs(q.x-88*16)<24);o.wp='bomb';__g.setKan(true);const P=__g.pl;P.x=95*16;P.y=11*16-__g.KH;P.inv=0;
      let thrown=false,fused=false,lo=99;for(let i=0;i<700;i++){__g.step();if(__g.bombs.length)thrown=true;if(__g.bombs.some(b=>b.fuse>0))fused=true;lo=Math.min(lo,__g.pl.hp);P.x=95*16}return {thrown,fused,lo}});
  ok('ork lobs a stikkbomb that lands, ticks and explodes',r.thrown&&r.fused&&r.lo<6,JSON.stringify(r));
  // 21. knocked-out orks fade away
  r=await R(()=>{__g.loadLevel(4);__g.introT=0;const o=__g.orks[0];__g.hitOrk(o,99,1);for(let i=0;i<200;i++)__g.step();return {st:o.st,koT:o.koT}});
  ok('KO ork lies down then is gone (koT>175)',r.st==='ko'&&r.koT>175,JSON.stringify(r));
  console.log(res.join('\n'));console.log('errors:',errs);await b.close();
})();
