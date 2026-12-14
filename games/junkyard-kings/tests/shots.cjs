const {chromium}=require('playwright');
const OUT=process.argv[2]||'/tmp/claude-0/s/357509212616/scratchpad';
(async()=>{
 const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true});
 const p=await ctx.newPage();const errs=[];p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});p.on('pageerror',e=>errs.push(String(e)));
 await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(1200);
 await p.screenshot({path:OUT+'/s1_title.png'});
 const go=async(f)=>{await p.evaluate(f);await p.waitForTimeout(500)};
 await go(()=>{__g.scr='hub'});await p.screenshot({path:OUT+'/s2_hub.png'});
 await go(()=>{__g.openShop(__g.SV().garage[0])});await p.screenshot({path:OUT+'/s3_wash.png'});
 // click ENGINE tab (logical 135,296) -> client coords
 const tap=async(x,y)=>{const bb=await p.evaluate(()=>{const r=document.getElementById('c').getBoundingClientRect();return[r.left,r.top,r.width,r.height]});await p.mouse.click(bb[0]+x/360*bb[2],bb[1]+y/640*bb[3]);await p.waitForTimeout(300)};
 await tap(137,296);await p.screenshot({path:OUT+'/s4_engine.png'});
 await tap(70,110);await p.screenshot({path:OUT+'/s5_part.png'});
 await tap(220,296);await p.screenshot({path:OUT+'/s6_wheels.png'});
 await tap(305,296);await p.screenshot({path:OUT+'/s7_paint.png'});
 await go(()=>{__g.startAuction('buy')});await p.waitForTimeout(3500);await p.screenshot({path:OUT+'/s8_auction.png'});
 await go(()=>{__g.startDrive(__g.SV().garage[0])});
 const bb=await p.evaluate(()=>{const r=document.getElementById('c').getBoundingClientRect();return[r.left,r.top,r.width,r.height]});
 await p.mouse.move(bb[0]+290/360*bb[2],bb[1]+550/640*bb[3]);await p.mouse.down();
 await p.waitForTimeout(4000);await p.screenshot({path:OUT+'/s9_drive.png'});
 await p.waitForTimeout(5000);await p.screenshot({path:OUT+'/s10_drive2.png'});
 console.log('errors',errs);console.log(await p.evaluate(()=>JSON.stringify({sp:__g.D.sp,pos:__g.D.pos,earn:__g.D.earn})));
 await b.close();})();
