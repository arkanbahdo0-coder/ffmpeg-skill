// Kamera-Zoom-Rate, Landezeiten und Frames für Bildmessung
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [file,out]=process.argv.slice(2);fs.mkdirSync(out,{recursive:true});
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+require('path').resolve(file));await p.waitForFunction(()=>window.__api&&document.getElementById('go').disabled===false,null,{timeout:120000});
const z=await p.evaluate(()=>{const A=window.__api,res=[];let prev=null;for(let f=0;f<=Math.round(END*30);f++){const t=f/30,C=A.camAt(t);const d=Math.hypot(C.p[0]-C.l[0],C.p[1]-C.l[1],C.p[2]-C.l[2]);const sc=1/(d*Math.tan(C.s.fov*Math.PI/360));if(prev&&prev.si===C.si){res.push({t,si:C.si,rate:Math.abs(Math.log(sc/prev.sc))*30})}prev={sc,si:C.si}}
const per={};res.forEach(r=>{per[r.si]=Math.max(per[r.si]||0,r.rate)});return per});
console.log('max zoom %/s per shot:',Object.entries(z).map(([k,v])=>`#${+k+1}:${(v*100).toFixed(1)}`).join(' '));
await p.evaluate(()=>document.getElementById('go').style.display='none');const el=await p.$('#stage');
const END=await p.evaluate(()=>END);let i=0;for(let t=.25;t<END;t+=.5){await p.evaluate(([t])=>window.__api.render(t,Math.round(t*30)),[t]);await el.screenshot({path:`${out}/m_${String(i++).padStart(3,'0')}.png`})}
console.log('frames',i);await b.close()})();
