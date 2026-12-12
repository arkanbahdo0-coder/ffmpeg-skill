// node shoot.js file.html outdir t1 t2 ...  -> PNG je Zeitpunkt + Konsolenfehler
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [file,out,...ts]=process.argv.slice(2);fs.mkdirSync(out,{recursive:true});
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage({viewport:{width:1920,height:1080},deviceScaleFactor:1});
p.on('console',m=>{if(m.type()==='error'||m.type()==='warning')console.log('console',m.type(),m.text().slice(0,200))});p.on('pageerror',e=>console.log('pageerror',e.message));
await p.goto('file://'+require('path').resolve(file),{timeout:600000});await p.waitForFunction(()=>window.__api&&document.getElementById('go').disabled===false,null,{timeout:900000});
await p.evaluate(()=>{const s=document.getElementById('stage');document.getElementById('go').style.display='none';s.style.transform='none';s.style.left='0';s.style.top='0'});
const el=await p.$('#stage');for(const t of ts){await p.evaluate(([t])=>window.__api.render(+t,Math.round(t*30)),[t]);await el.screenshot({path:`${out}/t_${t}.jpg`,type:'jpeg',quality:90})}
await b.close()})();
