// Fills the mouth with every tooth kind + bling and screenshots it (visual check).
const { chromium } = require('playwright');
const OUT=process.argv[2]||'/tmp/claude-0/s/264835120023/scratchpad';
(async()=>{
  const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1440,height:810}});const p=await ctx.newPage();
  const errs=[];p.on('pageerror',e=>errs.push(String(e)));
  await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(500);
  await p.screenshot({path:OUT+'/title2.png'});
  await p.mouse.click(720,400);await p.waitForTimeout(300);
  await p.evaluate(()=>{
    const kinds=['gold','silver','fang','ruby','emerald','diamond','rainbow','wood','cheese','white','gold','fang'];
    __g.T.forEach((t,i)=>{ if(i<12){__g.placeTooth(t,kinds[i]);} });
    const t=__g.T;t[12].crown='gold';t[12].anim=true;t[12].dirty=true;
    t[13].braces='#3b82f6';t[14].braces='#3b82f6';t[15].braces='#3b82f6';t[13].present=true;
    t[4].gem='R';t[4].gx=t[4].w/2;t[4].gy=t[4].len*0.5;
    t[3].sticker='star';t[3].sx=t[3].w/2;t[3].sy=t[3].len*0.5;
    t[3].dirty=t[4].dirty=true;
  });
  await p.waitForTimeout(600);await p.screenshot({path:OUT+'/showcase.png'});
  console.log('errors',errs.join(' | ')||'none');await b.close();
})();
