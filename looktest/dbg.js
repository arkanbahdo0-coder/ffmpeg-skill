const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage({viewport:{width:1920,height:1080}});
p.on('pageerror',e=>console.log('pageerror',e.message));
await p.goto('file://'+require('path').resolve('out/lt.html'));await p.waitForFunction(()=>window.__api&&document.getElementById('go').disabled===false,null,{timeout:180000});
await p.evaluate(()=>{const s=document.getElementById('stage');document.getElementById('go').style.display='none';s.style.transform='none';s.style.left='0';s.style.top='0'});
const r=await p.evaluate(process.argv[2]);console.log(JSON.stringify(r));
const el=await p.$('#stage');await el.screenshot({path:'out/dbg.jpg',type:'jpeg',quality:85});await b.close()})();
