// Set: Straße bei Nacht vor der Residenz. Dominant: Nachtblau, Akzent: warmes Fensterlicht/Orange + Cyan-Strahl.
import * as THREE from 'three';
import {box,cyl,sph,at,outline,paint,tex,rng,dabs,signTex,planeWith,glow,cobbleTex,wallTex,noAO} from '../common.js';
import {makeEagle} from '../eagle.js';
import {beam,particles} from '../fx.js';
export const WINDOW=new THREE.Vector3(2.4,4.3,-4.9);       // Arbeitszimmer-Fenster (Mitte, Außenseite)
export const DISH=new THREE.Vector3(-2.6,2.75,1.6);
export function buildStreet(scene,origin){
  const G=new THREE.Group();G.position.copy(origin);scene.add(G);const r=rng(7171);
  // Himmelskuppel mit Sternen + Mond, Skyline-Ring
  const skyT=tex(2048,1024,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#04061a');g.addColorStop(.42,'#101a44');g.addColorStop(.5,'#2a3466');g.addColorStop(.52,'#1a1f36');g.addColorStop(1,'#0a0c16');x.fillStyle=g;x.fillRect(0,0,w,h);
    const rr=rng(131);for(let i=0;i<900;i++){x.globalAlpha=.3+rr()*.7;x.fillStyle='#fff';const s=rr()<.06?3:1.5;x.fillRect(rr()*w,rr()*h*.45,s,s)}x.globalAlpha=1;
    x.fillStyle='#fff6d8';x.shadowColor='#fff6d8';x.shadowBlur=40;x.beginPath();x.arc(w*.62,h*.16,34,0,7);x.fill();x.shadowBlur=0;
    x.fillStyle='rgba(120,140,200,.12)';for(let i=0;i<14;i++){x.beginPath();x.ellipse(rr()*w,h*(.2+rr()*.2),120+rr()*200,18+rr()*20,0,0,7);x.fill()}});
  const sky=new THREE.Mesh(new THREE.SphereGeometry(60,48,24),new THREE.MeshBasicMaterial({map:skyT,side:THREE.BackSide,color:new THREE.Color(1.3,1.3,1.4)}));sky.userData.noAO=true;G.add(sky);
  const skyline=tex(2048,256,(x,w,h)=>{x.clearRect(0,0,w,h);const rr=rng(132);let xx=0;while(xx<w){const bw=40+rr()*90,bh=60+rr()*170;x.fillStyle='#141a33';x.fillRect(xx,h-bh,bw,bh);
      if(rr()<.3){x.beginPath();x.moveTo(xx,h-bh);x.lineTo(xx+bw/2,h-bh-30-rr()*40);x.lineTo(xx+bw,h-bh);x.fill()}
      x.fillStyle='#ffcf6a';for(let k=0;k<bw*bh/700;k++)if(rr()<.35)x.fillRect(xx+5+rr()*(bw-12),h-bh+8+rr()*(bh-14),5,7);
      if(rr()<.25){x.fillStyle='#141a33';x.fillRect(xx+bw*.3,h-bh-24,8,24)}xx+=bw+2}});
  const ring=new THREE.Mesh(new THREE.CylinderGeometry(40,40,10,64,1,true),new THREE.MeshBasicMaterial({map:skyline,transparent:true,side:THREE.BackSide,color:new THREE.Color(1.1,1.1,1.2)}));skyline.wrapS=THREE.RepeatWrapping;skyline.repeat.set(3,1);ring.position.y=4.6;ring.userData.noAO=true;G.add(ring);
  // Boden: Kopfsteinpflaster, Gehwege, Bordsteine, Pfützen, Schneereste
  const road=new THREE.Mesh(new THREE.PlaneGeometry(40,7),new THREE.MeshStandardMaterial({map:cobbleTex(40,7,133),roughness:.35,metalness:.1}));road.rotation.x=-Math.PI/2;road.position.set(0,0,.2);road.receiveShadow=true;G.add(road);
  const swT=tex(512,512,(x,w,h)=>{x.fillStyle='#6a6e78';x.fillRect(0,0,w,h);dabs(x,0,0,w,h,'#6a6e78',400,rng(134));x.strokeStyle='rgba(30,30,40,.5)';x.lineWidth=3;for(let i=0;i<=4;i++){x.beginPath();x.moveTo(i*w/4,0);x.lineTo(i*w/4,h);x.stroke();x.beginPath();x.moveTo(0,i*h/4);x.lineTo(w,i*h/4);x.stroke()}});swT.wrapS=swT.wrapT=THREE.RepeatWrapping;
  for(const [z,d] of [[-4.0,1.8],[5.0,2.6]]){const t2=swT.clone();t2.repeat.set(20,d);t2.needsUpdate=true;const sw=new THREE.Mesh(new THREE.BoxGeometry(40,.15,d),new THREE.MeshStandardMaterial({map:t2,roughness:.6}));sw.position.set(0,.075,z);sw.receiveShadow=true;G.add(sw)}
  const grass=new THREE.Mesh(new THREE.PlaneGeometry(40,30),paint('#1c2a24',{seed:135}));grass.rotation.x=-Math.PI/2;grass.position.set(0,-.01,0);G.add(grass);
  for(let i=0;i<7;i++){const p=new THREE.Mesh(new THREE.CircleGeometry(.4+r()*.5,24),new THREE.MeshStandardMaterial({color:0x0c1020,roughness:.02,metalness:.9}));p.rotation.x=-Math.PI/2;p.scale.set(1.6,1,1);p.position.set(-8+r()*16,.006,-1.5+r()*3.2);G.add(p)}
  // Residenz-Fassade (z=-5): Putz, Fenster (warm/dunkel), Säulenportikus, Gesims, Dach mit Schornsteinen
  const fz=-4.9;const facT=wallTex(16,9,136,{top:'#cdbb9a',bottom:'#9a8a70',band:1.0,bricks:true,P:90});
  const fac=new THREE.Mesh(new THREE.BoxGeometry(16,9,.4),new THREE.MeshStandardMaterial({map:facT,roughness:.85}));fac.position.set(0,4.5,fz-.2);fac.receiveShadow=true;fac.castShadow=true;G.add(fac);
  const corn=box(16.4,.3,.6,paint('#e0d3b8',{seed:137}),{bevel:.05});at(corn,0,8.6,fz);G.add(corn);const corn2=box(16.2,.18,.45,paint('#e0d3b8',{seed:137}),{bevel:.04});at(corn2,0,3.1,fz);G.add(corn2);
  const roof=new THREE.Mesh(new THREE.BoxGeometry(16.4,2.2,3),paint('#3a3f52',{seed:138,rough:.6}));roof.position.set(0,9.6,fz-1.4);roof.rotation.x=.5;G.add(roof);
  for(const cx of [-5,1,5.5]){const ch=box(.6,1.6,.6,paint('#8a6a5a',{seed:139}),{bevel:.03});at(ch,cx,10.6,fz-1.6);G.add(ch)}
  const winLit=tex(256,384,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#ffd88a');g.addColorStop(1,'#e9923e');x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='rgba(120,40,30,.55)';x.fillRect(0,0,w*.2,h);x.fillRect(w*.8,0,w*.2,h)});
  const winDark=tex(256,384,(x,w,h)=>{x.fillStyle='#1a2140';x.fillRect(0,0,w,h);x.fillStyle='rgba(140,160,255,.25)';x.beginPath();x.moveTo(0,h*.3);x.lineTo(w*.5,0);x.lineTo(w*.7,0);x.lineTo(0,h*.55);x.fill()});
  const frameM=paint('#efe6d2',{seed:140});
  const winds=[];for(const yy of [1.6,4.3,6.9])for(const xx of [-6.2,-4.2,-2.0,2.4,4.6,6.6]){if(yy===1.6&&Math.abs(xx)<2.5)continue;const study=(xx===2.4&&yy===4.3);
    const lit=study||r()<.45;const w=new THREE.Group();const fr=box(1.2,1.75,.12,frameM,{bevel:.02});w.add(fr);
    if(!study){const gl=new THREE.Mesh(new THREE.PlaneGeometry(1.0,1.55),new THREE.MeshStandardMaterial({map:lit?winLit:winDark,emissive:lit?0xffffff:0,emissiveMap:lit?winLit:null,emissiveIntensity:lit?1.6:0,roughness:.2}));gl.position.z=.065;gl.userData.noAO=!!lit;w.add(gl)}
    const mull=box(.05,1.55,.05,frameM,{bevel:.01});mull.position.z=.08;w.add(mull);const tr=box(1.0,.05,.05,frameM,{bevel:.01});tr.position.set(0,.25,.08);w.add(tr);
    const sill=box(1.4,.1,.3,frameM,{bevel:.02});sill.position.set(0,-.92,.12);w.add(sill);const ped=box(1.4,.16,.2,frameM,{bevel:.02});ped.position.set(0,1.0,.08);w.add(ped);
    at(w,xx,yy,fz+.02);G.add(w);winds.push(w);if(study)w.children[0].visible=true}
  // Blick ins Arbeitszimmer: Kasten hinter dem Fenster mit Tapete und dem Adler
  const ib=new THREE.Group();const iw=new THREE.MeshStandardMaterial({map:wallTex(2.4,2.4,141,{top:'#7fa58a',bottom:'#7a5232',band:.7,bricks:false,pattern:'damask',P:150}),roughness:.85,side:THREE.BackSide});
  const ibox=new THREE.Mesh(new THREE.BoxGeometry(2.2,2.2,2.0),iw);ibox.position.set(0,0,-1.0);ib.add(ibox);
  const ieagle=makeEagle({R:.3});ieagle.position.set(0,.25,-1.95);ib.add(ieagle);
  const il=new THREE.PointLight(0xffc27a,3.5,3.5,1.4);il.position.set(.5,.2,-.6);ib.add(il);
  at(ib,WINDOW.x,WINDOW.y,fz-.02);G.add(ib);
  // Portikus mit Säulen, Treppe, Laternen an der Tür
  for(const sx of [-1.4,-.5,.5,1.4]){const col=cyl(.18,.2,2.9,paint('#e8dcc4',{seed:142}),20);at(col,sx,1.55,fz+1.0);G.add(col)}
  const pt=box(3.6,.35,1.4,paint('#e0d3b8',{seed:143}),{bevel:.04});at(pt,0,3.15,fz+.75);G.add(pt);
  for(let i=0;i<3;i++){const s=box(3.4-i*.2,.12,.5,paint('#bdb3a0',{seed:144}),{bevel:.02});at(s,0,.06+i*.12,fz+1.6-i*.35);G.add(s)}
  const door=box(1.2,2.2,.1,paint('#3a2214',{seed:145}),{bevel:.03});at(door,0,1.45,fz+.03);G.add(door);
  // Zaun mit Spitzen
  const iron=paint('#1a1c22',{seed:146,metal:.6,rough:.4});const rail=box(14,.05,.05,iron,{bevel:.01});at(rail,0,1.1,-3.3);G.add(rail);const rail2=rail.clone();rail2.position.y=.3;G.add(rail2);
  for(let i=0;i<70;i++){const x=-7+i*.2;if(Math.abs(x)<.8)continue;const b=cyl(.015,.015,1.2,iron,6);at(b,x,.7,-3.3);G.add(b);const tip=new THREE.Mesh(new THREE.ConeGeometry(.035,.1,6),iron);at(tip,x,1.33,-3.3);G.add(tip)}
  // Straßenlaternen
  const lamps=[];for(const [x,z] of [[-6.5,-3.4],[1.0,-3.4],[7.5,-3.4],[-4,4.2],[4.5,4.2]]){const L=new THREE.Group();const p=cyl(.06,.09,3.6,iron,10);p.position.y=1.8;L.add(p);
    const arm=box(.5,.05,.05,iron,{bevel:.01});arm.position.set(.2,3.55,0);L.add(arm);const hd=new THREE.Mesh(new THREE.CylinderGeometry(.12,.22,.35,6),iron);hd.position.set(.42,3.45,0);L.add(hd);
    const bl=sph(.12,glow('#ffd59a',9));bl.position.set(.42,3.3,0);bl.userData.noAO=true;L.add(bl);at(L,x,0,z);G.add(L);lamps.push(L)}
  // Bäume (kahl)
  const bark=paint('#2a2224',{seed:147});
  function tree(x,z,s,seed){const rr=rng(seed);const T=new THREE.Group();const trunk=cyl(.08*s,.14*s,2.2*s,bark,8);trunk.position.y=1.1*s;T.add(trunk);
    function branch(p,dir,len,rad,d){if(d>4)return;const e=p.clone().addScaledVector(dir,len);const b=cyl(rad*.7,rad,len,bark,6);b.position.copy(p).lerp(e,.5);b.lookAt(e.clone().add(T.position));b.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),dir.clone().normalize());T.add(b);
      for(let k=0;k<2+(d<2?1:0);k++){const nd=dir.clone().add(new THREE.Vector3((rr()-.5)*1.4,rr()*.5,(rr()-.5)*1.4)).normalize();branch(e,nd,len*.72,rad*.65,d+1)}}
    branch(new THREE.Vector3(0,2.1*s,0),new THREE.Vector3(0,1,0),.9*s,.09*s,0);at(T,x,0,z);G.add(T)}
  tree(-4.8,-3.8,1.4,148);tree(5.6,-3.8,1.3,149);tree(-7.8,4.6,1.5,150);tree(8.5,4.6,1.2,151);
  // Lieferwagen mit Schüssel (eigene Erfindung, Tarnaufschrift ohne Marke)
  const van=new THREE.Group();const vb=paint('#4a6b5a',{seed:152,rough:.45,metal:.2});
  const body=box(2.7,1.5,1.5,vb,{bevel:.18});body.position.set(-.2,1.25,0);van.add(body);const hood=box(1.0,.8,1.4,vb,{bevel:.2});hood.position.set(1.55,.95,0);van.add(hood);
  const cab=box(.9,.75,1.45,vb,{bevel:.15});cab.position.set(1.0,1.6,0);van.add(cab);
  const glass=new THREE.MeshStandardMaterial({color:0x0e1424,roughness:.05,metalness:.8});const ws=box(.06,.5,1.2,glass,{bevel:.02});ws.position.set(1.43,1.65,0);ws.rotation.z=.25;van.add(ws);
  for(const sz of [-1,1]){const sw=box(.5,.4,.04,glass,{bevel:.01});sw.position.set(1.0,1.68,sz*.73);van.add(sw)}
  for(const [wx,wz] of [[-1.0,.7],[-1.0,-.7],[1.4,.7],[1.4,-.7]]){const wh=cyl(.36,.36,.24,paint('#141414',{seed:153}),20);wh.rotation.x=Math.PI/2;wh.position.set(wx,.36,wz);van.add(wh);const hc=cyl(.17,.17,.26,paint('#c9ccd3',{seed:154,metal:.8,rough:.2}),16);hc.rotation.x=Math.PI/2;hc.position.copy(wh.position);van.add(hc)}
  for(const sz of [-1,1]){const hl=sph(.1,glow('#fff2c0',2));hl.position.set(2.05,1.0,sz*.5);hl.userData.noAO=true;van.add(hl)}
  const sideT=signTex([['FRESH BREAD',120,.38,800,'#f4ecd9'],['· MORNING DELIVERY ·',56,.72,700,'#f5c518']],{bg:'#4a6b5a',fg:'#f4ecd9',w:1024,h:400,accent:null,seed:155});
  const sp=planeWith(sideT,2.0,.78,{rough:.6});sp.position.set(-.3,1.35,.76);van.add(sp);const sp2=planeWith(sideT,2.0,.78,{rough:.6});sp2.position.set(-.3,1.35,-.76);sp2.rotation.y=Math.PI;van.add(sp2);
  const gap=new THREE.Mesh(new THREE.PlaneGeometry(.08,1.1),glow('#ffb35a',5));gap.position.set(-1.45,1.2,.765);gap.userData.noAO=true;van.add(gap);
  // Schüssel (Paraboloid) auf Drehkranz
  const dishG=new THREE.LatheGeometry(Array.from({length:12},(_,i)=>new THREE.Vector2(i*.05,i*i*.004)),32);const dish=new THREE.Mesh(dishG,new THREE.MeshStandardMaterial({color:0x9aa2b0,metalness:.5,roughness:.45,side:THREE.DoubleSide}));
  dish.castShadow=true;const dishGrp=new THREE.Group();dishGrp.add(outline(dish,1.04,.9));const horn=cyl(.03,.03,.45,paint('#c9ccd3',{seed:156,metal:.8}),8);horn.position.y=.22;dishGrp.add(horn);
  const dTip=sph(.05,glow('#57d6ff',4));dTip.position.y=.45;dTip.userData.noAO=true;dishGrp.add(dTip);
  const mount=cyl(.08,.12,.4,paint('#3b3f47',{seed:157,metal:.6}),12);mount.position.set(-.6,2.2,0);van.add(mount);
  at(van,DISH.x+.6,0,DISH.z,0);G.add(van);
  dishGrp.position.copy(DISH);dishGrp.lookAt(WINDOW.clone().add(origin));dishGrp.rotateX(Math.PI/2);G.add(dishGrp);
  // zweites Auto, Bank, Hydrant, Wegweiser, Briefkasten
  const car=new THREE.Group();const cb=box(2.4,.7,1.3,paint('#7a2f2f',{seed:158,rough:.4,metal:.3}),{bevel:.2});cb.position.y=.65;car.add(cb);const ct=box(1.3,.55,1.2,paint('#7a2f2f',{seed:158}),{bevel:.2});ct.position.set(-.1,1.2,0);car.add(ct);
  for(const [wx,wz] of [[-.8,.62],[-.8,-.62],[.8,.62],[.8,-.62]]){const wh=cyl(.3,.3,.2,paint('#141414',{seed:153}),16);wh.rotation.x=Math.PI/2;wh.position.set(wx,.3,wz);car.add(wh)}at(car,6.5,0,-1.7,.0);G.add(car);
  const bench=new THREE.Group();const bs=box(1.5,.06,.4,paint('#6b4a2e',{seed:159}),{bevel:.01});bs.position.y=.45;bench.add(bs);const bbk=box(1.5,.35,.05,paint('#6b4a2e',{seed:159}),{bevel:.01});bbk.position.set(0,.75,-.18);bench.add(bbk);
  for(const sx of [-.65,.65]){const l=box(.06,.45,.4,iron,{bevel:.01});l.position.set(sx,.22,0);bench.add(l)}at(bench,-1.0,.15,4.6,Math.PI);G.add(bench);
  const hyd=cyl(.12,.14,.6,paint('#c9342b',{seed:160,rough:.4}),12);at(hyd,3.2,.45,-3.5);G.add(outline(hyd,1.06,.8,{boil:false}));
  const sign=new THREE.Group();const sp3=cyl(.03,.03,2.4,iron,8);sp3.position.y=1.2;sign.add(sp3);const st=planeWith(signTex([['LANE 4',140,.5]],{bg:'#2f5fd0',fg:'#fff',w:600,h:220,accent:null,seed:161}),.7,.26);st.position.set(0,2.25,.04);sign.add(st);at(sign,-2.6,.15,-3.6);G.add(sign);
  // Schnee + Dunst
  const snow=particles(G,{min:new THREE.Vector3(-9,0,-4),max:new THREE.Vector3(9,8,6),n:900,size:.035,color:[.9,.95,1.1],fall:.35,drift:.25,seed:162,additive:false,opacity:.8});
  const fog=new THREE.Mesh(new THREE.PlaneGeometry(60,6),new THREE.MeshBasicMaterial({map:tex(64,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'rgba(60,80,140,0)');g.addColorStop(1,'rgba(60,80,140,.35)');x.fillStyle=g;x.fillRect(0,0,w,h)}),transparent:true,depthWrite:false}));fog.position.set(0,2.5,-12);fog.userData.noAO=true;G.add(fog);
  // Funkstrahl hin (cyan) und Echo zurück (orange, moduliert)
  const bOut=beam(G,DISH.clone().add(new THREE.Vector3(0,0,0)),WINDOW.clone().add(new THREE.Vector3(0,.25,.3)),{radius:.12,color:[.3,.85,1],mode:'out'});
  const bBack=beam(G,WINDOW.clone().add(new THREE.Vector3(.05,.15,.3)),DISH.clone().add(new THREE.Vector3(0,.3,0)),{radius:.07,color:[1,.55,.2],mode:'back'});
  const R=null;
  return {G,R,origin,outdoor:true,eagle:ieagle,
    solids:[[-8.2,0,-12,8.2,12,fz+.1],[DISH.x-1.8,0,DISH.z-.8,DISH.x+2.7,2.3,DISH.z+.8]],
    lighting:{'night-street':{toLight:[-.45,.85,.55],center:[0,1.5,-1],extent:9,practicals:[{pos:[1.4,3.3,-3.4],color:'#ffcf8a',intensity:12,distance:9},{pos:[-6.1,3.3,-3.4],color:'#ffcf8a',intensity:10,distance:9},{pos:[-3.6,3.3,4.2],color:'#ffcf8a',intensity:10,distance:9},{pos:[4.9,3.3,4.2],color:'#ffcf8a',intensity:10,distance:9},{pos:[DISH.x-.9,1.2,DISH.z+1.1],color:'#ffb35a',intensity:1.5,distance:2.2}]}},
    apply(o,t){snow.update(t);bOut.update(t,o.beam??0,o.beamOp??1);bBack.update(t,o.echo??0,o.echoOp??1);ieagle.userData.update({antGlow:o.antGlow||0,t})}};
}
