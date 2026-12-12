// node detect2.js film.html STEP F0 F1 -> pro Probe: [f,loc,void,back,si]
// back = Anteil Pixel, auf denen man die Rückseite einer Fläche sieht (Kamera in/ hinter Geometrie)
const {chromium}=require('playwright');
(async()=>{const [file,step,f0,f1]=process.argv.slice(2);const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage({viewport:{width:800,height:600}});
p.on('pageerror',e=>console.error('pageerror',e.message));
await p.goto('file://'+require('path').resolve(file),{timeout:600000});await p.waitForFunction(()=>window.__api&&document.getElementById('go').disabled===false,null,{timeout:900000});
const r=await p.evaluate(([step,f0,f1])=>{const W=320,H=180,rt=new THREE.WebGLRenderTarget(W,H),buf=new Uint8Array(W*H*4),out=[];
 const om=new THREE.ShaderMaterial({side:THREE.DoubleSide,vertexShader:'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',fragmentShader:'void main(){gl_FragColor=gl_FrontFacing?vec4(0.,1.,0.,1.):vec4(1.,0.,0.,1.);}'});
 for(let f=f0;f<f1;f+=step){const t=f/30;window.__api.render(t,f);let si=0;SH.forEach((q,i)=>{if(t>=q.t)si=i});const s=SH[si],loc=s.srcI!==undefined?SH[s.srcI].loc:s.loc;
  const bg=S.background.getHex(),sv=skyD.visible,hid=[];
  S.traverse(o=>{if(o.visible&&(o.isSprite||o.isPoints||(o.material&&(o.material.transparent&&o.material.opacity<.9))||o.userData.char)){hid.push(o);o.visible=false}});
  S.background.setHex(0x0000ff);skyD.visible=false;S.overrideMaterial=om;R.setRenderTarget(rt);R.render(S,cam);R.readRenderTargetPixels(rt,0,0,W,H,buf);R.setRenderTarget(null);S.overrideMaterial=null;S.background.setHex(bg);skyD.visible=sv;hid.forEach(o=>o.visible=true);
  let v=0,bk=0;for(let i=0;i<W*H;i++){const o=i*4;if(buf[o+2]>200)v++;else if(buf[o]>200)bk++}
  out.push([f,loc,+(v/(W*H)).toFixed(3),+(bk/(W*H)).toFixed(3),si])}
 return out},[+step,+f0,+f1]);
console.log(JSON.stringify(r));await b.close()})();
