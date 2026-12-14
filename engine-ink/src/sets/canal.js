// Set: Schleuse im Panamakanal (eigene, vereinfachte Gestaltung, keine Marken). Betonkammer mit Poller- und Schienenrand,
// Treidelloks (eigene Form) mit Seilen, Stemmtore, Kontrollhaus mit Uhr, Dschungelhügel, Palmen. Frachter mit Kisten
// "LONDON BRIDGE" und nummerierten Steinen an Deck.
// Zustände: shipX (Versatz entlang x), gate 0..1 (Tore öffnen), water (m, Wasserstand-Offset in der Kammer)
import * as THREE from 'three';
import {box,cyl,sph,at,outline,paint,tex,rng,dabs,jit,noAO,signTex,planeWith} from '../common.js';
import {stoneTex} from './lbridge.js';
export const CN={w:5.2,wallH:3.0,waterY:.6};

export function buildCanal(scene,origin){
  const G=new THREE.Group();G.position.copy(origin);scene.add(G);const r=rng(9900);
  const skyT=tex(64,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2f78e0');g.addColorStop(.6,'#8cc4ff');g.addColorStop(1,'#e8f4ff');x.fillStyle=g;x.fillRect(0,0,w,h)});
  const sk=new THREE.Mesh(new THREE.SphereGeometry(110,32,16),new THREE.MeshBasicMaterial({map:skyT,side:THREE.BackSide,fog:false}));sk.userData.noAO=true;G.add(sk);
  for(let i=0;i<14;i++){const c=new THREE.Group();for(let k=0;k<5;k++){const s=sph(2+r()*2,new THREE.MeshBasicMaterial({color:'#ffffff',fog:false}));s.scale.y=.45;s.position.set(k*2.5-5,(r()-.5),r()*2);c.add(s)}c.position.set(-80+i*13,30+r()*14,-90+r()*20);noAO(c);G.add(c)}
  // Beton-Textur mit Fugen
  const conT=tex(512,256,(x,w,h)=>{x.fillStyle='#b8b2a6';x.fillRect(0,0,w,h);dabs(x,0,0,w,h,'#b8b2a6',300,rng(9901),[.05,.12]);x.strokeStyle='rgba(35,26,23,.45)';x.lineWidth=3;
    for(let xx=0;xx<w;xx+=128){x.beginPath();x.moveTo(xx,0);x.lineTo(xx,h);x.stroke()}x.beginPath();x.moveTo(0,h*.5);x.lineTo(w,h*.5);x.stroke();x.fillStyle='rgba(50,70,50,.35)';x.fillRect(0,h*.78,w,h*.22)},{repeat:[30,1]});
  const conM=new THREE.MeshStandardMaterial({map:conT,roughness:.9});
  for(const sd of [-1,1]){const wall=box(120,CN.wallH+1,4,conM,{bevel:.05});wall.position.set(0,(CN.wallH-1)/2,sd*(CN.w/2+2));wall.receiveShadow=true;G.add(wall);
    // Schienen und Schwellen oben
    for(const dz of [.6,1.3]){const rl=box(120,.06,.08,paint('#6d717a',{seed:9902,metal:.5}),{bevel:.01});rl.position.set(0,CN.wallH+.03,sd*(CN.w/2+dz));G.add(rl)}
    const sl=new THREE.InstancedMesh(new THREE.BoxGeometry(.18,.04,1.1),paint('#5a4a3a',{seed:9903}),160);const m4=new THREE.Matrix4();for(let k=0;k<160;k++){m4.makeTranslation(-60+k*.75,CN.wallH+.01,sd*(CN.w/2+.95));sl.setMatrixAt(k,m4)}G.add(sl);
    // Poller und Geländer an der Kante
    for(let x=-40;x<40;x+=3){const b=cyl(.12,.15,.35,paint('#231a17',{seed:9904}),10);b.position.set(x,CN.wallH+.17,sd*(CN.w/2+.18));G.add(b)}
    for(let x=-40;x<40;x+=8){const lp=cyl(.05,.05,2.6,paint('#2b3a36',{seed:9905}),8);lp.position.set(x+1.5,CN.wallH+1.3,sd*(CN.w/2+3.4));G.add(lp);const lh=box(.3,.2,.2,paint('#f4e6b8',{seed:9906}),{bevel:.02});lh.position.set(x+1.5,CN.wallH+2.6,sd*(CN.w/2+3.4));G.add(lh)}
    // Treidelloks (eigene Form): silberne Kasten-Lok mit gelbem Streifen
    for(const lx of [-9,7]){const lo=new THREE.Group();const bd=box(2.2,1.1,1.0,paint('#c9ccd6',{seed:9907,metal:.3,rough:.4}),{bevel:.08});bd.position.y=.75;lo.add(outline(bd,1.03,.9,{boil:false}));
      const st=box(2.22,.14,1.02,paint('#f2c230',{seed:9908}),{bevel:.02});st.position.y=.5;lo.add(st);const cb=box(.8,.6,.9,paint('#2b3a4a',{seed:9909,rough:.2}),{bevel:.05});cb.position.set(.4,1.4,0);lo.add(cb);
      for(const wx of [-.7,.7]){const w=cyl(.2,.2,1.1,paint('#231a17',{seed:9910}),12);w.rotation.x=Math.PI/2;w.position.set(wx,.22,0);lo.add(w)}
      at(lo,lx,CN.wallH,sd*(CN.w/2+.95));lo.userData={lx,sd};G.add(lo);lo.traverse(c=>{if(c.isMesh)c.castShadow=true})}}
  // Wasser in der Kammer und davor/dahinter
  const wT=tex(512,512,(x,w,h)=>{x.fillStyle='#3f8f8a';x.fillRect(0,0,w,h);const rr=rng(9911);for(let i=0;i<260;i++){x.strokeStyle=`rgba(255,255,255,${.12+rr()*.25})`;x.lineWidth=2+rr()*2;const y=rr()*h,x0=rr()*w;x.beginPath();x.moveTo(x0,y);x.quadraticCurveTo(x0+18,y-5,x0+40,y);x.stroke()}},{repeat:[40,4]});
  const water=new THREE.Mesh(new THREE.PlaneGeometry(240,CN.w+.2),new THREE.MeshStandardMaterial({map:wT,roughness:.3,color:'#e8f4f0'}));water.rotation.x=-Math.PI/2;water.position.y=CN.waterY;G.add(water);
  // Stemmtore am fernen Ende (−x)
  const gates=[];for(const sd of [-1,1]){const g=new THREE.Group();const leaf=box(CN.w/2*1.04,CN.wallH+.6,.35,paint('#4a5560',{seed:9912,metal:.3}),{bevel:.04});leaf.position.set(sd*0,0,0);
    leaf.position.set(0,(CN.wallH+.6)/2-.4,sd*-CN.w/4);g.add(outline(leaf,1.02,.9,{boil:false}));for(let k=0;k<4;k++){const rb=box(CN.w/2*1.05,.08,.4,paint('#2b333a',{seed:9913}),{bevel:.01});rb.position.set(0,k*.8,sd*-CN.w/4);g.add(rb)}
    g.rotation.y=Math.PI/2;g.position.set(-24,0,sd*CN.w/2);G.add(g);gates.push({g,sd})}
  // Kontrollhaus mit Uhr
  const hs=box(4,3.2,3,paint('#f4efe6',{seed:9914}),{bevel:.06});hs.position.set(-20,CN.wallH+1.6,CN.w/2+6);G.add(outline(hs,1.02,.9,{boil:false}));
  const rf=new THREE.Mesh(new THREE.ConeGeometry(3.2,1.4,4),paint('#c9643f',{seed:9915}));rf.rotation.y=Math.PI/4;rf.position.set(-20,CN.wallH+3.9,CN.w/2+6);G.add(rf);
  const tw=box(1.4,2.2,1.4,paint('#f4efe6',{seed:9914}),{bevel:.04});tw.position.set(-20,CN.wallH+5.5,CN.w/2+6);G.add(tw);
  const clk=new THREE.Mesh(new THREE.CircleGeometry(.45,24),new THREE.MeshStandardMaterial({map:tex(256,256,(x)=>{x.fillStyle='#fff';x.beginPath();x.arc(128,128,120,0,7);x.fill();x.strokeStyle='#231a17';x.lineWidth=12;x.stroke();x.lineWidth=10;x.beginPath();x.moveTo(128,128);x.lineTo(128,50);x.moveTo(128,128);x.lineTo(190,140);x.stroke()})}));clk.position.set(-20,CN.wallH+5.6,CN.w/2+5.28);clk.rotation.y=Math.PI;G.add(clk);
  // Dschungelhügel und Palmen
  const hillM=new THREE.MeshStandardMaterial({map:tex(512,512,(x,w,h)=>{x.fillStyle='#3d7a3d';x.fillRect(0,0,w,h);const rr=rng(9916);for(let i=0;i<900;i++){x.fillStyle=jit(rr()<.5?'#2f6a35':'#5a9a48',rr,.2);x.beginPath();x.arc(rr()*w,rr()*h,4+rr()*12,0,7);x.fill()}},{repeat:[4,2]}),roughness:.9});
  for(let i=0;i<9;i++){const h=new THREE.Mesh(new THREE.SphereGeometry(10+r()*8,20,12,0,Math.PI*2,0,Math.PI/2),hillM);h.scale.y=.45+r()*.3;h.position.set(-70+i*18,0,(i%2?-1:1)*(28+r()*12));G.add(h)}
  const grassM=new THREE.MeshStandardMaterial({map:tex(256,256,(x,w,h)=>{x.fillStyle='#5f9a4a';x.fillRect(0,0,w,h);dabs(x,0,0,w,h,'#5f9a4a',400,rng(9917))},{repeat:[30,10]}),roughness:.95});
  for(const sd of [-1,1]){const gr=new THREE.Mesh(new THREE.PlaneGeometry(200,40),grassM);gr.rotation.x=-Math.PI/2;gr.position.set(0,CN.wallH-.02,sd*(CN.w/2+24));G.add(gr)}
  const palm=(x,z,h)=>{const g=new THREE.Group();const tr=cyl(.1,.16,h,paint('#8a6a4a',{seed:9918}),8);tr.position.y=h/2;tr.rotation.z=(r()-.5)*.2;g.add(tr);
    for(let k=0;k<8;k++){const lf=box(1.6,.04,.3,paint('#3d8a3d',{seed:9919}),{bevel:.02});lf.position.set(Math.cos(k*.8)*.7,h-.1,Math.sin(k*.8)*.7);lf.rotation.set(0,-k*.8,-.4);g.add(lf)}
    g.position.set(x,CN.wallH,z);g.traverse(c=>{if(c.isMesh)c.castShadow=true});G.add(g)};
  for(let i=0;i<16;i++){const sd=i%2?-1:1;palm(-40+i*5+r()*2,sd*(CN.w/2+5+r()*6),3+r()*2)}
  // Frachter
  const SH=new THREE.Group();G.add(SH);const hullM=paint('#2b2e36',{seed:9920}),red=paint('#b8342b',{seed:9921}),wht=paint('#f4efe6',{seed:9922});
  const hull=box(14,1.8,3.4,hullM,{bevel:.3});hull.position.y=.6;SH.add(outline(hull,1.01,.9,{boil:false}));const boot=box(14.02,.5,3.42,red,{bevel:.05});boot.position.y=-.1;SH.add(boot);
  const bow=new THREE.Mesh(new THREE.CylinderGeometry(1.7,1.7,1.8,3,1),hullM);bow.rotation.set(0,0,0);bow.scale.set(1.2,1,1);bow.position.set(7.5,.6,0);bow.rotation.y=0;SH.add(bow);
  const dk=box(13.6,.1,3.2,paint('#8a5a33',{seed:9923}),{bevel:.02});dk.position.y=1.52;SH.add(dk);
  const sup=box(2.6,2.2,3.0,wht,{bevel:.08});sup.position.set(-5.3,2.6,0);SH.add(outline(sup,1.02,.9,{boil:false}));for(let k=0;k<4;k++){const wn=box(.04,.35,.45,paint('#2b3a4a',{seed:9924,rough:.2}),{bevel:.01});wn.position.set(-3.98,3.0,-1.05+k*.7);SH.add(wn)}
  const fun=cyl(.45,.5,1.4,red,14);fun.position.set(-5.6,4.4,0);SH.add(outline(fun,1.05,.9,{boil:false}));const fb=cyl(.46,.46,.3,paint('#231a17',{seed:9925}),14);fb.position.set(-5.6,5.0,0);SH.add(fb);
  const mast=cyl(.07,.07,3.5,paint('#c9ccd6',{seed:9926,metal:.4}),8);mast.position.set(4.5,3.2,0);SH.add(mast);const boom=cyl(.05,.05,3,paint('#c9ccd6',{seed:9926,metal:.4}),6);boom.rotation.z=.9;boom.position.set(3.4,3.0,0);SH.add(boom);
  const crateT=tex(512,256,(x,w,h)=>{x.fillStyle='#c4955e';x.fillRect(0,0,w,h);const rr=rng(9927);for(let y=0;y<h;y+=42){x.fillStyle=jit('#c4955e',rr,.1);x.fillRect(0,y+2,w,38)}x.strokeStyle='#6a4426';x.lineWidth=14;x.strokeRect(6,6,w-12,h-12);
    x.fillStyle='#231a17';x.font='900 66px Poppins';x.textAlign='center';x.fillText('LONDON BRIDGE',w/2,110);x.font='800 44px Poppins';x.fillStyle='#c9342b';x.fillText('LAKE HAVASU · ARIZONA',w/2,180)});
  const crM=new THREE.MeshStandardMaterial({map:crateT,roughness:.85});
  for(let k=0;k<6;k++)for(let j=0;j<2;j++){const c=box(1.6,.8,1.2,crM,{bevel:.03});c.position.set(-2.6+k*1.75,1.97+j*.82*(k%2),j===0?-.75:.75);if(j===1&&k%2===0)c.position.y=1.97;SH.add(outline(c,1.02,.9,{boil:false}))}
  for(let k=0;k<5;k++){const s=box(.7,.35,.55,new THREE.MeshStandardMaterial({map:stoneTex(['2·07·19','3·12·07','4·06·22','1·04·11','5·02·05'][k],9930+k),roughness:.85}),{bevel:.02});s.position.set(-2.2+k*1.5,2.98+((k%2)?0:-.82),0);SH.add(outline(s,1.03,.9,{boil:false}))}
  const ropes=[];for(const sd of [-1,1])for(const lx of [-9,7]){const rp=cyl(.02,.02,1,paint('#231a17',{seed:9940}),4);G.add(rp);ropes.push({rp,sd,lx})}
  SH.traverse(c=>{if(c.isMesh){c.castShadow=true;c.receiveShadow=true}});SH.position.y=CN.waterY;
  const LOCO=[];G.traverse(c=>{if(c.userData&&c.userData.lx!=null&&c.isGroup)LOCO.push(c)});
  const a=new THREE.Vector3(),b=new THREE.Vector3(),Y=new THREE.Vector3(0,1,0),q=new THREE.Quaternion();
  return {G,origin,outdoor:true,fog:{'exterior-sunny':[0xd8ecf4,60,200],day:[0xd8ecf4,60,200],gold:[0xf0b890,50,180],'golden-hour':[0xf0b890,50,180]},
    lighting:{'exterior-sunny':{toLight:[.45,.85,.55],center:[0,2,0],extent:18},'golden-hour':{toLight:[.6,.45,.7],center:[0,2,0],extent:18}},
    apply(o,t){const sx=o.shipX??0;SH.position.x=sx;SH.position.y=CN.waterY+(o.water||0)+Math.sin(t*1.1)*.02;water.position.y=CN.waterY+(o.water||0);wT.offset.set(t*.02,0);
      const gk=o.gate??0;gates.forEach(({g,sd})=>g.rotation.y=Math.PI/2+sd*gk*1.2);
      LOCO.forEach(l=>l.position.x=l.userData.lx+sx);
      ropes.forEach(({rp,sd,lx})=>{a.set(lx+sx,CN.wallH+.9,sd*(CN.w/2+.95));b.set(lx+sx+(lx<0?2.5:-2.5),SH.position.y+1.5,sd*1.5);const d=b.clone().sub(a);rp.scale.y=d.length();rp.position.copy(a).add(b).multiplyScalar(.5);q.setFromUnitVectors(Y,d.normalize());rp.quaternion.copy(q)})}};
}
