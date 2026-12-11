// usage: node shoot.js file.html outdir t1 t2 ...  (or "all:STEP")
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [file,out,...ts]=process.argv.slice(2);fs.mkdirSync(out,{recursive:true});
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
const errs=[];p.on('console',m=>{if(m.type()==='error'||m.type()==='warning')errs.push(m.type()+': '+m.text())});p.on('pageerror',e=>errs.push('pageerror: '+e.message));
const t0=Date.now();await p.goto('file://'+require('path').resolve(file));await p.waitForFunction(()=>window.__api&&document.getElementById('go').disabled===false,null,{timeout:120000});
console.log('ready in',(Date.now()-t0)/1000,'s');await p.evaluate(()=>document.getElementById('go').style.display='none');
let times=[];for(const t of ts){if(t.startsWith('all:')){const st=+t.slice(4);const END=await p.evaluate(()=>END);for(let x=0;x<END;x+=st)times.push(+x.toFixed(3))}else times.push(+t)}
const el=await p.$('#stage');let i=0;const tr=Date.now();
for(const t of times){await p.evaluate(([t])=>{const f=Math.round(t*30);window.__api.render(t,f)},[t]);await el.screenshot({path:`${out}/f_${String(i).padStart(4,'0')}_${t.toFixed(2)}.png`});i++}
console.log('frames',times.length,'avg ms/frame',Math.round((Date.now()-tr)/Math.max(1,times.length)));
console.log(errs.length?errs.slice(0,15).join('\n'):'no console errors');await b.close()})();
