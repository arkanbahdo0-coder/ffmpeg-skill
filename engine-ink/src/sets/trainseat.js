// Sets für „Train Seat“ (neben platform.js): Wagen innen (traincar, Tag/Depot-Nacht), Endstation (endstation), Linienplan-Tafel (linemap).
// Muster wie nap.js: build*(scene,origin,opts) → {G,origin,lighting,apply(o,t,preset,cam,lt)}.
import * as THREE from 'three';
import {box,cyl,at,outline,paint,tex,rng,dabs,planeWith,wallWithHoles} from '../common.js';
import {makeTrain} from './platform.js';
const INK='#1c1614';
const ol=(G,m,s=1.03)=>{G.add(outline(m,s,.92,{boil:false}));return m};
function live(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;
  let key=null;return {t,set(k,...a){if(k===key)return;key=k;const x=c.getContext('2d');x.clearRect(0,0,w,h);draw(x,w,h,...a);t.needsUpdate=true}}}
function sign(x,w,h,txt,{bg='#fffaf0',fg=INK,size=.42,bd=INK}={}){x.fillStyle=bg;x.fillRect(0,0,w,h);x.strokeStyle=bd;x.lineWidth=Math.max(8,h*.06);x.strokeRect(x.lineWidth/2,x.lineWidth/2,w-x.lineWidth,h-x.lineWidth);
  x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';const L=txt.split('\n');x.font=`800 ${h*size/Math.max(1,L.length*.8)}px Poppins`;L.forEach((s,i)=>x.fillText(s,w/2,h/2+(i-(L.length-1)/2)*h*size*1.05/Math.max(1,L.length*.8)))}
const signPlane=(txt,w,h,o={})=>planeWith(tex(Math.round(1024*w/Math.max(w,h)),Math.round(1024*h/Math.max(w,h)),(c,W,H)=>sign(c,W,H,txt,o)),w,h,{emissive:.2});
// Ferne als Ebene; scroll verschiebt die Textur seitlich (Fahrt). frac = Anteil von unten auf Augenhöhe.
function farPlane(G,url,{W=46,x=0,z=-34,eye=1.6,frac=.22,ry=0,fallback='#ffcf8a'}={}){const H=W*1672/941;let t;
  if(url){t=new THREE.TextureLoader().load(url);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=THREE.RepeatWrapping}else t=tex(64,64,(c,w,h)=>{c.fillStyle=fallback;c.fillRect(0,0,w,h)});
  const m=new THREE.Mesh(new THREE.PlaneGeometry(W,H),new THREE.MeshBasicMaterial({map:t,toneMapped:false,fog:false}));m.position.set(x,eye-frac*H+H/2,z);m.rotation.y=ry;m.userData.noAO=true;G.add(m);return t}
const tileFloor=(W,D,seed)=>tex(1600,Math.round(1600*D/W),(c,w,h)=>{const n=32,q=w/n;for(let i=0;i<n;i++)for(let j=0;j*q<h;j++){c.fillStyle=(i+j)%2?'#c9b48f':'#d8c6a2';c.fillRect(i*q,j*q,q,q);
    c.strokeStyle='rgba(40,30,25,.5)';c.lineWidth=3;c.strokeRect(i*q,j*q,q,q)}dabs(c,0,0,w,h,'#c9b48f',700,rng(seed));
  c.fillStyle='#ffd21f';c.fillRect(0,0,w,q*1.1);c.fillStyle='rgba(120,90,0,.55)';for(let i=8;i<w;i+=18)for(let j=8;j<q*1.05;j+=18){c.beginPath();c.arc(i,j,4.5,0,7);c.fill()}c.fillStyle='#fffaf0';c.fillRect(0,q*1.3,w,8)});

// ---------- Wagen innen: Längsbänke Rot/Türkis, gelbe Stangen, Halteschlaufen, Fenster beidseitig ----------
export const CAR={x0:-7,x1:7,z0:-1.4,z1:1.4,h:2.35,seatY:.46,seatZ:1.05};
export function buildTrainCar(scene,origin,opts={}){
  const G=new THREE.Group();G.position.copy(origin);scene.add(G);const r=rng(9201);const R=CAR,W=R.x1-R.x0,night=!!opts.night;
  const fr=night?.1:.22;const sky=[];for(const x of [-46,0,46]){sky.push(farPlane(G,opts.bg&&opts.bg.url,{x,z:-34,frac:fr}),farPlane(G,opts.bg&&opts.bg.url,{x,z:34,ry:Math.PI,frac:fr}))}   // drei nebeneinander: schräge Blicke durchs Fenster treffen immer einen Horizont
  // Fenster (Löcher) beidseitig, Türen bei x ±3.5
  const WIN=[];for(let x=R.x0+.6;x<R.x1-.6;x+=1.75){if(Math.abs(x+.35-3.5)<.9||Math.abs(x+.35+3.5)<.9)continue;WIN.push({a0:x,a1:x+1.45,y0:1.0,y1:1.85})}
  const wallT=tex(2048,360,(c,w,h)=>{c.fillStyle='#f1eadb';c.fillRect(0,0,w,h);c.fillStyle='#2fb5a6';c.fillRect(0,0,w,h*.42);c.fillStyle='#e8262b';c.fillRect(0,h*.42,w,10);
    dabs(c,0,0,w,h,'#f1eadb',400,rng(9202));c.strokeStyle='rgba(28,22,20,.35)';c.lineWidth=3;for(let x=0;x<w;x+=64){c.beginPath();c.moveTo(x,0);c.lineTo(x,h*.42);c.stroke()}});
  const wallM=new THREE.MeshStandardMaterial({map:wallT,roughness:.8});
  for(const [z,inw] of [[R.z0-.07,1],[R.z1+.07,-1]])wallWithHoles(G,wallM,{axis:'x',a0:R.x0,a1:R.x1,h:R.h,pos:z,holes:WIN,inward:inw});
  for(const x of [R.x0-.07,R.x1+.07]){const e=box(.15,R.h,R.z1-R.z0,wallM,{bevel:.01});at(e,x,R.h/2,0);G.add(e)}
  for(const w of WIN)for(const z of [R.z0,R.z1]){const fm=paint(INK,{seed:9203}),zz=z+(z<0?-.01:.01),cx=(w.a0+w.a1)/2,cy=(w.y0+w.y1)/2;for(const y of [w.y0,w.y1])G.add(at(box(w.a1-w.a0+.08,.05,.18,fm,{bevel:.01,cast:false}),cx,y,zz));for(const x of [w.a0,w.a1])G.add(at(box(.05,w.y1-w.y0,.18,fm,{bevel:.01,cast:false}),x,cy,zz));
    const gl=new THREE.Mesh(new THREE.PlaneGeometry(w.a1-w.a0,w.y1-w.y0),new THREE.MeshStandardMaterial({color:'#bfe7ff',transparent:true,opacity:.16,roughness:.05}));gl.position.set((w.a0+w.a1)/2,(w.y0+w.y1)/2,z+(z<0?-.02:.02));if(z>0)gl.rotation.y=Math.PI;gl.userData.noAO=true;G.add(gl)}
  // Boden: blaugrau gesprenkelt, gelbe Mittellinie
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(W,R.z1-R.z0),new THREE.MeshStandardMaterial({map:tex(2048,400,(c,w,h)=>{c.fillStyle='#4d5f86';c.fillRect(0,0,w,h);const rr=rng(9204);for(let i=0;i<5000;i++){c.fillStyle=['#5f739c','#3c4a6b','#7a8bb0'][Math.floor(rr()*3)];c.fillRect(rr()*w,rr()*h,3,3)}
    c.fillStyle='#ffd21f';c.fillRect(0,h*.46,w,14);c.fillStyle='rgba(20,24,40,.5)';for(let x=0;x<w;x+=146)c.fillRect(x,0,4,h)}),roughness:.9}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;G.add(fl);
  const ce=new THREE.Mesh(new THREE.PlaneGeometry(W,R.z1-R.z0),paint('#f4f1ea',{seed:9205}));ce.rotation.x=Math.PI/2;ce.position.y=R.h;G.add(ce);
  const lampM=new THREE.MeshStandardMaterial({color:'#fff8e0',emissive:new THREE.Color('#fff1c4'),emissiveIntensity:night?0:1.6});
  for(const z of [-.55,.55]){const st=box(W-.6,.05,.18,lampM,{bevel:.02,cast:false});at(st,0,R.h-.03,z);st.userData.noAO=true;G.add(st)}
  // Werbeflächen über den Fenstern (Farbflächen, kein Text, keine Marken)
  const adT=k=>tex(600,200,(c,w,h)=>{const col=['#ffd21f','#7a3fb0','#e0713a','#3d8f4a','#e85a9a'][k%5];c.fillStyle=col;c.fillRect(0,0,w,h);c.fillStyle='#fffaf0';c.beginPath();c.arc(w*.2,h/2,60,0,7);c.fill();
    c.fillStyle=INK;for(let i=0;i<3;i++)c.fillRect(w*.38,40+i*45,w*(.5-i*.1),18);c.strokeStyle=INK;c.lineWidth=14;c.strokeRect(7,7,w-14,h-14)});
  let k=0;for(const w of WIN)for(const z of [R.z0+.01,R.z1-.01]){const p=planeWith(adT(k++),1.3,.42);p.position.set((w.a0+w.a1)/2,2.08,z);if(z>0)p.rotation.y=Math.PI;G.add(p)}
  // Türen (geschlossen, gelbe Kanten)
  for(const dx of [-3.5,3.5])for(const z of [R.z0+.01,R.z1-.01]){const p=planeWith(tex(320,512,(c,w,h)=>{c.fillStyle='#c9ccd6';c.fillRect(0,0,w,h);c.fillStyle='#bfe7ff';c.fillRect(30,50,w/2-45,h*.4);c.fillRect(w/2+15,50,w/2-45,h*.4);
      c.strokeStyle=INK;c.lineWidth=12;c.strokeRect(30,50,w/2-45,h*.4);c.strokeRect(w/2+15,50,w/2-45,h*.4);c.strokeRect(6,6,w-12,h-12);c.beginPath();c.moveTo(w/2,0);c.lineTo(w/2,h);c.stroke();c.fillStyle='#ffd21f';c.fillRect(0,0,16,h);c.fillRect(w-16,0,16,h)}),1.4,2.2);
    p.position.set(dx,1.1,z);if(z>0)p.rotation.y=Math.PI;G.add(p)}
  // Längsbänke mit Sitzmuster
  const seatT=tex(1024,128,(c,w,h)=>{c.fillStyle='#d8322f';c.fillRect(0,0,w,h);for(let x=0;x<w;x+=64){c.fillStyle='#2fb5a6';c.fillRect(x+6,10,52,h-20);c.fillStyle='#d8322f';c.beginPath();c.arc(x+32,h/2,14,0,7);c.fill()}c.strokeStyle=INK;c.lineWidth=6;for(let x=0;x<w;x+=64)c.strokeRect(x+3,3,58,h-6)},{repeat:[3,1]});
  const seatM=new THREE.MeshStandardMaterial({map:seatT,roughness:.8});
  for(const s of [-1,1])for(const [x0,x1] of [[R.x0+.1,-4.3],[-2.7,2.7],[4.3,R.x1-.1]]){const L=x1-x0,cx=(x0+x1)/2,z=s*R.seatZ;
    const seat=box(L,.12,.5,seatM,{bevel:.04});at(seat,cx,R.seatY,z);G.add(seat);ol(G,seat,1.01);
    const back=box(L,.55,.1,seatM,{bevel:.04});at(back,cx,R.seatY+.33,z+s*.25);G.add(back);ol(G,back,1.01);
    const base=box(L,R.seatY-.06,.4,paint('#9aa0ad',{seed:9206}),{bevel:.02,cast:false});at(base,cx,(R.seatY-.06)/2,z+s*.03);G.add(base)}
  // Stangen + Haltestange + Schlaufen
  const poleM=paint('#ffd21f',{seed:9207,rough:.35,metal:.3});
  for(let x=R.x0+1.3;x<R.x1;x+=2.6)for(const z of [.62]){  // Stangen nur auf +z-Seite: Sicht auf die Bank -z bleibt frei
const p=cyl(.035,.035,R.h,poleM,10);at(p,x,R.h/2,z);G.add(p);ol(G,p,1.12)}
  for(const z of [-.62,.62]){const rail=cyl(.025,.025,W-.4,poleM,8);rail.rotation.z=Math.PI/2;rail.position.set(0,2.02,z);G.add(rail);
    for(let x=R.x0+.5;x<R.x1-.3;x+=.55){G.add(at(box(.03,.22,.02,paint('#f4f1ea',{seed:9208}),{bevel:.005,cast:false}),x,1.9,z));const ring=new THREE.Mesh(new THREE.TorusGeometry(.06,.014,6,16),paint('#f4f1ea',{seed:9209}));ring.position.set(x,1.75,z);ring.rotation.x=Math.PI/2*0;G.add(ring)}}
  // Linienplan-Streifen an der Stirnwand
  const strip=signPlane('MAPLE ●  PARK ●  MARKET ●  DOWNTOWN',2.6,.36,{bg:'#1d2b45',fg:'#fffaf0',size:.42,bd:'#ffd21f'});strip.position.set(R.x0+.01,2.05,0);strip.rotation.y=Math.PI/2;G.add(strip);
  // Außenschild, das am Fenster vorbeizieht (signX), bei Nacht Depot-Zaun mit Schild
  const outSign=new THREE.Group();const sp=ol(outSign,at(box(2.6,.6,.08,paint('#1d2b45',{seed:9210}),{bevel:.03}),0,1.5,0),1.02);
  const sf=signPlane(night?'DEPOT':'MAPLE ST',2.5,.52,{bg:night?'#e8262b':'#1d2b45',fg:'#fffaf0',size:.62,bd:'#ffd21f'});sf.position.z=.045;if(night){sf.material.emissiveIntensity=1.2;sf.material.emissive=new THREE.Color(0xffffff);sf.material.emissiveMap=sf.material.map}sp.add(sf);
  for(const d of [-1.1,1.1])outSign.add(at(cyl(.04,.04,1.5,paint('#9aa0ad',{seed:9211}),8),d,.6,0));outSign.position.set(0,0,-3.2);G.add(outSign);
  if(night){for(let x=R.x0-4;x<R.x1+4;x+=.35)G.add(at(box(.04,1.6,.04,paint('#5a5f70',{seed:9212}),{bevel:.005,cast:false}),x,.9,-4.5));G.add(at(box(W+8,.05,.05,paint('#5a5f70',{seed:9213}),{bevel:.005}),0,1.7,-4.5));
    const glow=new THREE.MeshStandardMaterial({color:'#fff2c8',emissive:new THREE.Color('#ffc46a'),emissiveIntensity:3});
    for(const z of [-6.5,6.5])for(let x=R.x0-6;x<R.x1+6;x+=3.2){G.add(at(cyl(.06,.08,3.2,paint('#3a3f50',{seed:9214}),8),x,1.0,z));const hd=new THREE.Mesh(new THREE.SphereGeometry(.22,12,8),glow);hd.position.set(x,2.65,z);hd.userData.noAO=true;G.add(hd)}
    for(const z of [-9,9])for(let x=R.x0-6;x<R.x1+6;x+=1.1)G.add(at(box(.7,.35,.02,new THREE.MeshStandardMaterial({color:'#ffe9a8',emissive:new THREE.Color('#ffd27a'),emissiveIntensity:1.4}),{bevel:.005,cast:false}),x,1.6,z))}
  return {G,origin,CAR:R,
    lighting:{'toy-interior':{toLight:[.2,.9,.4],center:[0,1.2,0],extent:5,practicals:[{pos:[-2,2.2,0],color:'#fff1c4',intensity:.9,distance:5},{pos:[2,2.2,0],color:'#fff1c4',intensity:.9,distance:5}]},
              'night-lamp':{toLight:[.4,.7,-.6],center:[0,1.2,0],extent:5,practicals:[{pos:[0,2.1,-.3],color:'#ffcf7a',intensity:2.2,distance:5}]}},
    apply(o){for(const t of sky)t.offset.x=o.scroll||0;outSign.position.x=o.signX??40;lampM.emissiveIntensity=night?(o.lamp??1)*1.6:1.6}};
}

// ---------- Endstation: Prellbock, leerer Zug mit offenen Türen, END OF LINE, Hügel-Horizont ----------
export const END={edge:-1.2,t:-2.05,bufX:-7.5};
export function buildEndStation(scene,origin,opts={}){
  const G=new THREE.Group();G.position.copy(origin);scene.add(G);const r=rng(9301);
  farPlane(G,opts.bg&&opts.bg.url,{z:-34,frac:.24});farPlane(G,opts.bg&&opts.bg.url,{x:-30,z:0,ry:Math.PI/2,frac:.24});
  const W=18,D=7.2;const fl=new THREE.Mesh(new THREE.PlaneGeometry(W,D),new THREE.MeshStandardMaterial({map:tileFloor(W,D,9302),roughness:.9}));fl.rotation.x=-Math.PI/2;fl.position.set(0,0,END.edge+D/2);fl.receiveShadow=true;G.add(fl);
  const lip=box(W,1.1,.3,paint('#9aa0ad',{seed:9303}),{bevel:.03});at(lip,0,-.55,END.edge-.15);G.add(lip);ol(G,lip,1.005);
  // Gleisbett, Gras dahinter
  const bed=new THREE.Mesh(new THREE.PlaneGeometry(W+10,4),new THREE.MeshStandardMaterial({map:tex(1024,256,(c,w,h)=>{c.fillStyle='#6b6258';c.fillRect(0,0,w,h);const rr=rng(9304);for(let i=0;i<2600;i++){c.fillStyle=['#8a8076','#544c44','#a09284'][Math.floor(rr()*3)];c.beginPath();c.arc(rr()*w,rr()*h,1.5+rr()*3,0,7);c.fill()}},{repeat:[4,1]}),roughness:1}));
  bed.rotation.x=-Math.PI/2;bed.position.set(0,-1.1,-3.2);G.add(bed);
  const grass=new THREE.Mesh(new THREE.PlaneGeometry(80,40),new THREE.MeshStandardMaterial({map:tex(1024,1024,(c,w,h)=>{c.fillStyle='#4f9a45';c.fillRect(0,0,w,h);dabs(c,0,0,w,h,'#4f9a45',900,rng(9305))},{repeat:[8,4]}),roughness:.95}));grass.rotation.x=-Math.PI/2;grass.position.set(0,-1.12,-25);G.add(grass);
  for(let x=-W/2;x<W/2+5;x+=.62)G.add(at(box(.22,.1,2.3,paint('#6b4228',{seed:9306}),{bevel:.02,cast:false}),x,-1.05,END.t));
  for(const dz of [-.72,.72]){const rl=box(W+5,.12,.08,paint('#c9ccd6',{seed:9307,metal:.7}),{bevel:.01,cast:false});at(rl,2.5,-.94,END.t+dz);G.add(rl);ol(G,rl,1.01)}
  // Oberleitungsmasten + Fahrdraht (Linien im oberen Bilddrittel)
  {const mM=paint('#5a5f70',{seed:9320});for(let x=-W/2-6;x<W/2+6;x+=4.2){const m=cyl(.09,.11,4.9,mM,8);at(m,x,1.35,END.t-2.1);G.add(m);ol(G,m,1.08);const arm=box(.08,.08,2.4,mM,{bevel:.01});at(arm,x,3.6,END.t-.95);G.add(arm);ol(G,arm,1.1)}
   for(const y of [3.25,3.6]){const w=box(W+14,.025,.025,paint(INK,{seed:9321}),{bevel:.002,cast:false});at(w,0,y,END.t);G.add(w)}
   for(let x=-W/2-6;x<W/2+6;x+=1.4)G.add(at(box(.015,.35,.015,paint(INK,{seed:9322}),{cast:false}),x,3.42,END.t))}
  // Prellbock rot-weiß
  const bs=new THREE.Group();const bb=box(.5,.9,2.4,paint('#e8262b',{seed:9308}),{bevel:.06});bb.position.y=-.5;bs.add(bb);ol(bs,bb,1.02);
  const stT=tex(256,512,(c,w,h)=>{c.fillStyle='#fffaf0';c.fillRect(0,0,w,h);c.fillStyle='#e8262b';for(let i=-4;i<8;i++){c.beginPath();c.moveTo(0,i*80);c.lineTo(w,i*80+120);c.lineTo(w,i*80+160);c.lineTo(0,i*80+40);c.fill()}c.strokeStyle=INK;c.lineWidth=12;c.strokeRect(6,6,w-12,h-12)});
  const face=planeWith(stT,2.2,.75);face.rotation.y=Math.PI/2;face.position.set(.26,-.5,0);bs.add(face);
  for(const dz of [-.72,.72]){const bf=cyl(.18,.18,.3,paint('#1c1614',{seed:9309}),14);bf.rotation.z=Math.PI/2;bf.position.set(.4,-.6,dz);bs.add(bf)}
  bs.position.set(END.bufX,0,END.t);G.add(bs);
  // Zug mit offenen Türen (schwarze Öffnungen auf den Türflächen)
  const tr=makeTrain(r);tr.position.set(END.bufX+.6+7.5,-.85,END.t);G.add(tr);
  tr.userData.open.forEach(m=>m.visible=true);
  // Schilder END OF LINE + LAST STOP, Bank, Laterne
  const s1=ol(G,at(box(2.8,.7,.08,paint('#1d2b45',{seed:9310}),{bevel:.03}),-4.8,2.6,.4),1.02);const s1f=signPlane('END OF LINE',2.7,.6,{bg:'#e8262b',fg:'#fffaf0',size:.5,bd:'#ffd21f'});s1f.position.z=.045;s1.add(s1f);
  for(const d of [-1.2,1.2])G.add(at(cyl(.05,.05,2.6,paint('#9aa0ad',{seed:9311}),8),-4.8+d,1.3,.4));
  const s2=ol(G,at(box(1.6,.5,.06,paint('#1d2b45',{seed:9312}),{bevel:.02}),2.6,2.4,1.2),1.02);const s2f=signPlane('LAST STOP',1.5,.42,{bg:'#1d2b45',fg:'#ffd21f',size:.55,bd:'#ffd21f'});s2f.position.z=.035;s2.add(s2f);
  G.add(at(cyl(.05,.05,2.2,paint('#9aa0ad',{seed:9313}),8),2.6,1.1,1.2));
  ol(G,at(box(2,.09,.5,paint('#e8262b',{seed:9314}),{bevel:.03}),-1.5,.48,3.2));ol(G,at(box(2,.5,.08,paint('#e8262b',{seed:9315}),{bevel:.03}),-1.5,.82,3.45));
  for(const d of [-.8,.8])G.add(at(box(.08,.48,.46,paint(INK,{seed:9316}),{bevel:.01}),-1.5+d,.24,3.2));
  ol(G,at(cyl(.24,.21,.75,paint('#2f4f7a',{seed:9317}),14),1.2,.375,3.6));
  const lamp=ol(G,at(cyl(.06,.08,3.0,paint('#1d2b45',{seed:9318}),10),4.6,1.5,.6),1.05);const head=ol(G,at(box(.5,.18,.3,paint('#1d2b45',{seed:9319}),{bevel:.04}),4.35,3.0,.6),1.03);
  return {G,origin,END,
    lighting:{'toy-day':{toLight:[.5,.75,.5],center:[0,1,0],extent:8}},
    apply(o,t){bs.position.y=(o.shake||0)*Math.sin(t*60)*.04;tr.position.y=-.85+(o.shake||0)*Math.sin(t*47)*.03}};
}

// ---------- Linienplan-Tafel (Insert): Stufen 0–3 (0 Plan, 1 roter Pfeil zurück, 2 leerer Zug an END, 3 grüner Pfeil vorwärts) ----------
export function buildLineMap(scene,origin,opts={}){
  const G=new THREE.Group();G.position.copy(origin);scene.add(G);
  const wall=new THREE.Mesh(new THREE.PlaneGeometry(8,5),new THREE.MeshStandardMaterial({map:tex(1024,640,(c,w,h)=>{c.fillStyle='#1f8f8a';c.fillRect(0,0,w,h);const q=34;for(let y=0;y<h;y+=q/2)for(let x=(y/(q/2))%2?q/2:0;x<w;x+=q){c.fillStyle=((x+y)/q)%3<1?'#2fb5a6':'#1f8f8a';c.fillRect(x+3,y+3,q-6,q/2-6)}}),roughness:.8}));wall.material.map.colorSpace=THREE.SRGBColorSpace;
  wall.position.set(0,2.0,-.05);G.add(wall);
  const LY=2.3;const board=ol(G,at(box(2.0,2.8,.1,paint('#1d2b45',{seed:9401}),{bevel:.04}),0,LY,0),1.02);
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(8,5),new THREE.MeshStandardMaterial({map:tileFloor(8,5,9403),roughness:.9}));fl.rotation.x=-Math.PI/2;fl.position.set(0,0,2.4);fl.receiveShadow=true;G.add(fl);
  for(const [px,col] of [[-2.4,'#e8262b'],[2.4,'#7a3fb0']]){const pb=ol(G,at(box(1.0,1.4,.05,paint('#fffaf0',{seed:9404}),{bevel:.02}),px,1.9,.02),1.02);
    const pt=planeWith(tex(400,560,(c,w,h)=>{c.fillStyle=col;c.fillRect(0,0,w,h);c.fillStyle='#ffd21f';c.beginPath();c.arc(w/2,h*.38,110,0,7);c.fill();c.strokeStyle=INK;c.lineWidth=14;c.stroke();c.strokeRect(7,7,w-14,h-14);c.fillStyle='#fffaf0';for(let i=0;i<3;i++)c.fillRect(60,h*.68+i*44,w-120-i*60,22)}),.92,1.3);pt.position.z=.03;pb.add(pt)}
  ol(G,at(box(2.0,.09,.5,paint('#e8262b',{seed:9405}),{bevel:.03}),-2.6,.48,.8));ol(G,at(box(2.0,.5,.08,paint('#e8262b',{seed:9406}),{bevel:.03}),-2.6,.82,.55));
  for(const d of [-.8,.8])G.add(at(box(.08,.48,.46,paint(INK,{seed:9407}),{bevel:.01}),-2.6+d,.24,.8));
  ol(G,at(cyl(.24,.21,.75,paint('#2f4f7a',{seed:9408}),14),2.6,.375,.8));
  const M=live(1000,1400,(c,w,h,st)=>{c.fillStyle='#fffaf0';c.fillRect(0,0,w,h);c.strokeStyle=INK;c.lineWidth=18;c.strokeRect(9,9,w-18,h-18);c.fillStyle='#1d2b45';c.fillRect(9,9,w-18,160);
    c.fillStyle='#fffaf0';c.font='800 104px Poppins';c.textAlign='center';c.textBaseline='middle';c.fillText('LINE 7',w/2,92);
    const LX=w*.4,Y=i=>300+i*230;c.strokeStyle='#ffd21f';c.lineWidth=44;c.lineCap='round';c.beginPath();c.moveTo(LX,Y(0));c.lineTo(LX,Y(4));c.stroke();
    ['DOWNTOWN','MARKET','PARK','MAPLE','END'].forEach((s,i)=>{c.fillStyle=i===3?'#e8262b':'#fffaf0';c.strokeStyle=INK;c.lineWidth=14;c.beginPath();c.arc(LX,Y(i),i===3?54:40,0,7);c.fill();c.stroke();
      c.fillStyle=INK;c.textAlign='right';c.font=`800 ${i>=3?64:46}px Poppins`;c.fillText(s,LX-80,Y(i))});c.textAlign='center';
    const arrow=(x,y0,y1,col)=>{const d=Math.sign(y1-y0);c.fillStyle=col;c.strokeStyle=INK;c.lineWidth=12;c.beginPath();c.moveTo(x-30,y0);c.lineTo(x-30,y1-d*70);c.lineTo(x-70,y1-d*70);c.lineTo(x,y1);c.lineTo(x+70,y1-d*70);c.lineTo(x+30,y1-d*70);c.lineTo(x+30,y0);c.closePath();c.fill();c.stroke()};
    c.strokeStyle='rgba(29,43,69,.12)';c.lineWidth=3;for(let x=40;x<w;x+=50){c.beginPath();c.moveTo(x,175);c.lineTo(x,h-20);c.stroke()}for(let y=200;y<h;y+=50){c.beginPath();c.moveTo(20,y);c.lineTo(w-20,y);c.stroke()}
    for(let i=0;i<6;i++){c.fillStyle=['#e8262b','#ffd21f','#2fb5a6','#7a3fb0','#3d8f4a','#f08a24'][i];c.fillRect(20+i*160,170,150,14)}
    [[0,'#2f6fd6','B'],[1,'#3d8f4a','P'],[0,'#7a3fb0','i']].forEach(([i,col,ch],k)=>{const x=w*.66+k*110,y=Y(i)+(k==2?110:0);c.fillStyle=col;c.strokeStyle=INK;c.lineWidth=8;c.beginPath();c.roundRect(x-40,y-40,80,80,16);c.fill();c.stroke();c.fillStyle='#fffaf0';c.font='800 54px Poppins';c.fillText(ch,x,y+4)});
    c.fillStyle='rgba(29,43,69,.55)';for(let i=0;i<4;i++)c.fillRect(60,h-150+i*30,(i%2?640:820)-i*40,12);
    c.fillStyle='#1d2b45';c.font='800 34px Poppins';c.textAlign='right';c.fillText('EVERY 4 MIN',w-50,h-60);c.textAlign='center';
    if(st>=1)arrow(w*.6,Y(3),Y(4)-20,'#e8262b');
    if(st>=2){const x=w*.78,y=Y(4)+10;c.fillStyle='#2fb5a6';c.strokeStyle=INK;c.lineWidth=12;c.beginPath();c.roundRect(x-110,y-60,220,120,24);c.fill();c.stroke();c.fillStyle='#bfe7ff';for(let i=0;i<3;i++){c.fillRect(x-88+i*62,y-40,48,44);c.strokeRect(x-88+i*62,y-40,48,44)}
      c.fillStyle='#3d8f4a';c.font='800 60px Poppins';c.fillText('EMPTY',x,y+115)}
    if(st>=3)arrow(w*.78,Y(4)-80,Y(2),'#3d8f4a')});
  const f=new THREE.Mesh(new THREE.PlaneGeometry(1.92,2.69),new THREE.MeshStandardMaterial({map:M.t,roughness:.6,emissive:0xffffff,emissiveMap:M.t,emissiveIntensity:.2}));f.position.set(0,LY,.055);G.add(f);
  for(const x of [-1.5,1.5]){const c=cyl(.14,.16,3.4,paint('#d8322f',{seed:9402}),14);at(c,x,1.7,.3);G.add(c);ol(G,c,1.06)}
  // Leitungsrohre + Schilder + Uhr rund um die Tafel
  for(const y of [4.05,4.18]){const pp=cyl(.04,.04,8,paint(y>4.1?'#ffd21f':'#9aa0ad',{seed:9409}),8);pp.geometry.rotateZ(Math.PI/2);at(pp,0,y,.05);G.add(pp);ol(G,pp,1.1)}
  for(let x=-3.8;x<4;x+=.8)G.add(at(box(.06,.22,.06,paint(INK,{seed:9410}),{cast:false}),x,4.11,.06));
  {const wo=ol(G,at(box(.9,.28,.05,paint('#1d2b45',{seed:9411}),{bevel:.02}),-.45,3.86,.04),1.03);const wf=signPlane('WAY OUT →',.86,.24,{bg:'#ffd21f',fg:INK,size:.5,bd:INK});wf.position.z=.03;wo.add(wf)}
  {const ck=ol(G,at(cyl(.17,.17,.06,paint('#fffaf0',{seed:9412}),24),.62,3.88,.06),1.06);ck.rotation.x=Math.PI/2;const hand=box(.03,.2,.02,paint(INK,{seed:9413}),{cast:false});hand.scale.set(.6,.6,1);hand.position.set(.62,3.92,.1);G.add(hand);const h2=box(.03,.14,.02,paint(INK,{seed:9414}),{cast:false});h2.rotation.z=1.2;h2.scale.set(.6,.6,1);h2.position.set(.59,3.86,.1);G.add(h2)}
  for(const [x,y,col] of [[-1.2,1.3,'#e8262b'],[1.2,1.15,'#ffd21f'],[-1.25,.8,'#7a3fb0']])G.add(at(box(.28,.36,.02,paint(col,{seed:9415}),{bevel:.01,cast:false}),x,y,.03));
  return {G,origin,
    lighting:{'toy-interior':{toLight:[.3,.6,.8],center:[0,1.5,0],extent:3}},
    apply(o){M.set(String(o.stage||0),o.stage||0)}};
}
