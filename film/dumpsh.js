const {chromium}=require('playwright');
(async()=>{const [file,...ids]=process.argv.slice(2);const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage({viewport:{width:400,height:300}});
await p.goto('file://'+require('path').resolve(file),{timeout:600000});await p.waitForFunction(()=>window.__api&&document.getElementById('go').disabled===false,null,{timeout:900000});
const r=await p.evaluate(ids=>ids.map(i=>{const s=SH[+i];const o={};for(const k in s)if(k!=='ch')o[k]=s[k];o.chn=(s.ch||[]).map(c=>Array.isArray(c)?c.slice(0,1).join():'?').join(' ');o.beat=Object.keys(BEAT).find(n=>Math.abs(BEAT[n]-s.t)<.001);return i+' '+JSON.stringify(o)}),ids);
r.forEach(x=>console.log(x));await b.close()})();
