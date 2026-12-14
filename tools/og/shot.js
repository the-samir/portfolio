const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:627},deviceScaleFactor:2});
await p.goto('file://'+__dirname+'/og.html');await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(800);
console.log(await p.evaluate(()=>[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family+f.weight).join(',')));
await p.screenshot({path:__dirname+'/og@2x.png'});await p.setViewportSize({width:1200,height:627});
const p2=await b.newPage({viewport:{width:1200,height:627},deviceScaleFactor:1});await p2.goto('file://'+__dirname+'/og.html');await p2.evaluate(()=>document.fonts.ready);await p2.waitForTimeout(800);await p2.screenshot({path:__dirname+'/og.png'});await b.close()})();
