// Rendert alle Frames (30 fps) als JPG: node video.js file.html outdir
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [file,out]=process.argv.slice(2);fs.mkdirSync(out,{recursive:true});
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage({viewport:{width:1920,height:1080},deviceScaleFactor:1});
await p.goto('file://'+require('path').resolve(file),{timeout:900000});await p.waitForFunction(()=>window.__api&&document.getElementById('go').disabled===false,null,{timeout:120000});
await p.evaluate(()=>{document.getElementById('go').style.display='none';document.getElementById('stage').style.transform='none';document.getElementById('stage').style.left='0';document.getElementById('stage').style.top='0'});
const END=await p.evaluate(()=>END);const el=await p.$('#stage');const N=Math.round(END*30),F0=+process.argv[4]||0,F1=+process.argv[5]||N;const t0=Date.now();
for(let f=F0;f<F1;f++){await p.evaluate(([f])=>window.__api.render(f/30,f),[f]);await el.screenshot({path:`${out}/f_${String(f).padStart(5,'0')}.jpg`,type:'jpeg',quality:92});if(f%150===0)console.log(f,'/',N,((Date.now()-t0)/1000).toFixed(0)+'s')}
console.log('done',N);await b.close()})();
