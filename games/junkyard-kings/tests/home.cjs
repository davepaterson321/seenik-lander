const {chromium}=require('playwright');const OUT=process.argv[2]||'.';
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:402,height:758},deviceScaleFactor:1});const p=await x.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));p.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(2500);
await p.evaluate(()=>{__g.scr='hub';});await p.waitForTimeout(600);await p.screenshot({path:OUT+'/h_home.png'});
// tap first car (canvas 360x640 -> 402 wide viewport scale)
const sc=await p.evaluate(()=>{const r=document.querySelector('canvas').getBoundingClientRect();return [r.left,r.top,r.width/360];});
const tap=async(X,Y)=>{await p.mouse.click(sc[0]+X*sc[2],sc[1]+Y*sc[2]);await p.waitForTimeout(350);};
await tap(90,180);await p.screenshot({path:OUT+'/h_sheet.png'});
await tap(180,100);// dismiss? outside
await tap(180,500);await tap(180,458);await p.screenshot({path:OUT+'/h_drive.png'});
await b.close();console.log('errors',errs);})();
