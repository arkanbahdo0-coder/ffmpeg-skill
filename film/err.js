const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage();
p.on('pageerror',e=>console.log('pageerror',e.message,e.stack&&e.stack.slice(0,400)));p.on('console',m=>{if(m.type()==='error')console.log('err',m.text().slice(0,300))});
await p.goto('file://'+process.argv[2]);await new Promise(r=>setTimeout(r,90000));console.log('go',await p.evaluate(()=>document.getElementById('go').disabled));await b.close()})();
