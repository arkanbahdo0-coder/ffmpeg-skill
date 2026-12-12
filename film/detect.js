// node detect.js film.html STEP F0 F1 -> JSON: pro Probe-Frame Leere-Anteil (Magenta) in Innen-Sets
const {chromium}=require('playwright');
(async()=>{const [file,step,f0,f1]=process.argv.slice(2);const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage({viewport:{width:800,height:600}});
p.on('pageerror',e=>console.error('pageerror',e.message));
await p.goto('file://'+require('path').resolve(file),{timeout:600000});await p.waitForFunction(()=>window.__api&&document.getElementById('go').disabled===false,null,{timeout:900000});
const r=await p.evaluate(([step,f0,f1])=>{const W=384,H=216,rt=new THREE.WebGLRenderTarget(W,H),buf=new Uint8Array(W*H*4),out=[];
 for(let f=f0;f<f1;f+=step){const t=f/30;window.__api.render(t,f);let si=0;SH.forEach((q,i)=>{if(t>=q.t)si=i});const s=SH[si],loc=s.srcI!==undefined?SH[s.srcI].loc:s.loc;
  const bg=S.background.getHex(),sv=skyD.visible;S.background.setHex(0xff00ff);skyD.visible=false;R.setRenderTarget(rt);R.render(S,cam);R.readRenderTargetPixels(rt,0,0,W,H,buf);R.setRenderTarget(null);S.background.setHex(bg);skyD.visible=sv;
  let m=0;for(let i=0;i<W*H;i++){const o=i*4;if(buf[o]>200&&buf[o+1]<70&&buf[o+2]>200)m++}
  out.push([f,loc,+(m/(W*H)).toFixed(4),si])}
 return out},[+step,+f0,+f1]);
console.log(JSON.stringify(r));await b.close()})();
