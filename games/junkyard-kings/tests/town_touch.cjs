const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const x=await b.newContext({viewport:{width:402,height:758},hasTouch:true});const p=await x.newPage();const errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.goto('file://'+__dirname+'/../index.html');await p.waitForTimeout(2500);
await p.evaluate(()=>{const g=__g,c=g.SV().garage[0];c.dead=null;c.fuel=1;g.SV().own=c.id;g.tnCar('store');});
await p.waitForFunction(()=>__g.TNS&&__g.TNS.ready,null,{timeout:60000});
await p.evaluate(()=>{__g.TNS.ai=[];});
const h=()=>p.evaluate(()=>+(__g.TNS.h*57.3).toFixed(0));
// GO pad then LEFT pad using mouse (pointer events)
await p.mouse.move(345,655);await p.mouse.down();await p.waitForTimeout(1500);
const cdp=await p.context().newCDPSession(p);
// second finger on LEFT pad
await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:55,y:655,id:2}]});await p.waitForTimeout(700);console.log('left held h=',await h());
await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await p.waitForTimeout(200);const h1=await h();
await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:150,y:655,id:3}]});await p.waitForTimeout(700);console.log('right held h=',await h(),'(was',h1,')');
await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await p.mouse.up();
await b.close();console.log('errors',errs);})();
