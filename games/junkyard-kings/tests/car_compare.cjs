// renders a 3D car at the same angles as the 2D art for side-by-side tuning: node tests/car_compare.cjs outdir modelIndex
const {chromium}=require('playwright');const OUT=process.argv[2]||'.';const MI=+(process.argv[3]||2);const COL=process.argv[4]||'#6fdc2a';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:402,height:758},deviceScaleFactor:2});const p=await x.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(2500);
await p.evaluate(([mi,col])=>{const g=__g,c=g.SV().garage[0];c.m=mi;c.col=col;c.dead=null;c.fuel=1;g.SV().own=c.id;g.tnCar('store');},[MI,COL]);
await p.waitForFunction(()=>__g.TNS&&__g.TNS.ready,null,{timeout:60000});
const views={sidelow:[90,.9,9],rlow:[40,.9,9],low:[-150,.5,7],low2:[30,.5,7],side:[90,2.4,8.6],r34:[45,2.8,8.8],rear:[0,2.4,8.6],f34m:[-135,2.8,8.8],front:[180,2.4,8.6],top:[0,4.4,7.6],top2:[25,4.4,7.6]};
for(const [k,[deg,ch,bk]] of Object.entries(views)){
 await p.evaluate(([d,ch,bk])=>{__g.tqCam(ch,bk);const t=__g.TNS;t.ai=[];t.x=256;t.y=258;t.v=0;t.h=d/57.3;t.ch=0;t.lock=1;},[deg,ch,bk]);
 await p.waitForTimeout(120);await p.evaluate(()=>{__g.TNS.ch=0;});
 await p.screenshot({path:OUT+'/c_'+k+'.png',clip:k.startsWith('top')?{x:60,y:400,width:282,height:200}:{x:20,y:230,width:362,height:240}});}
await b.close();console.log('errors',errs);})();
