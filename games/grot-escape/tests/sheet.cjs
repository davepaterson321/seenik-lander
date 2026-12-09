// Renders every sprite and scenery prop on a zoomed sheet. Usage: node tests/sheet.cjs <outdir>
const { chromium } = require('playwright');
(async()=>{
  const out=process.argv[2]||'/tmp/';const b=await chromium.launch();const errs=[];
  const p=await (await b.newContext({viewport:{width:1400,height:700}})).newPage();p.on('pageerror',e=>errs.push(String(e)));
  await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(400);
  await p.evaluate(()=>{__g.loadLevel(0);document.body.innerHTML='';const c=document.createElement('canvas');c.width=1400;c.height=700;c.style.cssText='position:fixed;left:0;top:0;background:#6a5a70';document.body.appendChild(c);
    const g=c.getContext('2d');g.imageSmoothingEnabled=false;let x=6,y=6,rowH=0;
    const put=(cv,z)=>{if(x+cv.width*z>1390){x=6;y+=rowH+8;rowH=0}g.drawImage(cv,x,y,cv.width*z,cv.height*z);x+=cv.width*z+8;rowH=Math.max(rowH,cv.height*z)};
    for(const k of Object.keys(__g.SPR)){if(k.startsWith('g_')&&k!=='g_hero'&&k!=='g_a')continue;const z=k.startsWith('g_')?5:k==='rt'||k==='kan'||k==='ork'?3:5;__g.SPR[k].forEach((s,i)=>{if(i<(k.startsWith('g_')?6:3))put(s,z)})}
    for(const k of Object.keys(__g.DEC))put(__g.DEC[k],3)});
  await p.screenshot({path:out+'sheet.png'});console.log('errors',errs);await b.close();
})();
