// London Bridge (Rennie-Brücke von 1831), eigene vereinfachte Gestaltung, gemeinsam für thames.js und havasu.js.
// 5 elliptische Bögen, Pfeiler mit Wellenbrechern, Granit-Verblendung (Textur in Weltkoordinaten), Gewölbesteine
// als echte Geometrie, Gesims, Balustrade, Laternen. Zustände über bridge.set({...}):
//   build 0..1   wächst von unten nach oben (Clipping-Ebene, auch im Schatten)
//   skin  0..1   Verblendsteine Reihe für Reihe, Stein für Stein (Shader-Discard); darunter liegt der Kern
//   numbers bool Steine tragen gemalte Nummern "Bogen·Reihe·Platz"
//   sink  m      ganze Brücke tiefer setzen (Absinken in London)
import * as THREE from 'three';
import {box,cyl,at,tex,rng,dabs,jit,noAO} from '../common.js';
export const LB={spans:[5.6,6.4,7.0,6.4,5.6],pier:1.4,abut:1.8,spring:.9,rise:.33,D:4.0,W:3.2,par:1.0,base:-2.2,rowH:.4,bw:.8};
const L=LB.spans.reduce((a,b)=>a+b,0)+4*LB.pier+2*LB.abut;LB.L=L;
export const ARCH=[];{let x=-L/2+LB.abut;LB.spans.forEach((s,i)=>{ARCH.push({i,a0:x,a1:x+s,cx:x+s/2,a:s/2,b:s*LB.rise});x+=s+LB.pier})}
export const PIERS=ARCH.slice(0,4).map(A=>A.a1+LB.pier/2);
export function archY(A,x){const u=(x-A.cx)/A.a;return Math.abs(u)>=1?LB.spring:LB.spring+A.b*Math.sqrt(1-u*u)}

// ---- Granit-Kachel (Weltmaßstab: 8 Steine × 4 Reihen = 6,4 m × 1,6 m) ----
const TW=8*LB.bw,TH=4*LB.rowH,PX=300;
function label(r,c,seed){const rr=rng(seed+r*131+c*7);return `${1+Math.floor(rr()*5)}·${String(3+r+Math.floor(rr()*14)).padStart(2,'0')}·${String(1+Math.floor(rr()*40)).padStart(2,'0')}`}
function graniteTile(numbered,seed=8800){const r=rng(seed);return tex(Math.round(TW*PX),Math.round(TH*PX),(x,w,h)=>{
  const rh=LB.rowH*PX,bw=LB.bw*PX;x.fillStyle='#5b5650';x.fillRect(0,0,w,h);
  for(let rr=0;rr<4;rr++){const top=(3-rr)*rh,off=(rr%2)*bw/2;
    for(let c=-1;c<=8;c++){const x0=c*bw-off;const col=jit(['#c2b6a2','#b4a894','#cbbfab','#a99d8a','#bdb29f'][Math.floor(r()*5)],r,.08);
      x.fillStyle=col;x.fillRect(x0+5,top+5,bw-10,rh-10);dabs(x,x0+5,top+5,bw-10,rh-10,col,90,r,[.05,.12],[.02,.07]);
      // Granit-Sprenkel
      for(let k=0;k<160;k++){x.fillStyle=r()<.5?'rgba(40,34,30,.35)':'rgba(255,250,240,.35)';x.fillRect(x0+8+r()*(bw-16),top+8+r()*(rh-16),2+r()*2,2+r()*2)}
      // Kanten: oben hell, unten dunkel (Bossen-Wirkung)
      x.fillStyle='rgba(255,248,235,.35)';x.fillRect(x0+5,top+5,bw-10,6);x.fillStyle='rgba(30,22,18,.35)';x.fillRect(x0+5,top+rh-13,bw-10,8);
      // Witterungsstreifen
      if(r()<.35){x.fillStyle='rgba(60,50,40,.12)';x.fillRect(x0+bw*r(),top+5,8+r()*14,rh-10)}
      if(numbered){const lx=x0+bw*.5,ly=top+rh*.52;x.save();x.translate(lx,ly);x.rotate((r()-.5)*.06);
        x.font='800 44px Poppins';x.textAlign='center';x.textBaseline='middle';x.lineWidth=7;x.strokeStyle='rgba(30,22,18,.55)';const t=label(rr,c,seed);x.strokeText(t,0,0);
        x.fillStyle='#fbf6e6';x.fillText(t,0,0);x.restore()}}
    // Mörtelfugen als Tusche
    x.strokeStyle='rgba(35,26,23,.85)';x.lineWidth=5;x.beginPath();x.moveTo(0,top);x.lineTo(w,top);x.stroke();
    for(let c=-1;c<=8;c++){const xx=c*bw-off;x.beginPath();x.moveTo(xx,top);x.lineTo(xx,top+rh);x.stroke()}}
  },{repeat:[1/TW,1/TH]})}
let _tiles=null;function tiles(){return _tiles||(_tiles={plain:graniteTile(false),num:graniteTile(true)})}
// Einzelstein-Textur (für Paletten, Kisten, Requisite): großer gemalter Code
export function stoneTex(code,seed=1){const r=rng(seed);return tex(512,256,(x,w,h)=>{const col=jit('#c2b6a2',r,.08);x.fillStyle=col;x.fillRect(0,0,w,h);dabs(x,0,0,w,h,col,140,r,[.05,.12],[.02,.08]);
  for(let k=0;k<500;k++){x.fillStyle=r()<.5?'rgba(40,34,30,.35)':'rgba(255,250,240,.35)';x.fillRect(r()*w,r()*h,2+r()*3,2+r()*3)}
  x.strokeStyle='#231a17';x.lineWidth=12;x.strokeRect(6,6,w-12,h-12);x.font='800 92px Poppins';x.textAlign='center';x.textBaseline='middle';x.lineWidth=12;x.strokeStyle='rgba(30,22,18,.6)';x.strokeText(code,w/2,h/2+4);x.fillStyle='#fbf6e6';x.fillText(code,w/2,h/2+4)})}

function elevationShape(){const s=new THREE.Shape();const B=LB.base;s.moveTo(-L/2,B);s.lineTo(L/2,B);s.lineTo(L/2,LB.D);s.lineTo(-L/2,LB.D);s.lineTo(-L/2,B);
  for(const A of ARCH){const h=new THREE.Path();h.moveTo(A.a0,B+.2);h.lineTo(A.a1,B+.2);h.lineTo(A.a1,LB.spring);
    for(let k=1;k<48;k++){const th=k/48*Math.PI;h.lineTo(A.cx+A.a*Math.cos(th),LB.spring+A.b*Math.sin(th))}h.lineTo(A.a0,LB.spring);h.lineTo(A.a0,B+.2);s.holes.push(h)}
  return s}

export function makeBridge(G,{core='#9b9a94',seed=8801}={}){const B=new THREE.Group();G.add(B);const r=rng(seed);
  const plane=new THREE.Plane(new THREE.Vector3(0,-1,0),100);const clip=[plane];
  const mk=(col,o={})=>{const m=new THREE.MeshStandardMaterial({color:col,roughness:.85,...o});m.clippingPlanes=clip;m.clipShadows=true;return m};
  const T=tiles();const skinU={value:1};
  const graniteMat=mk('#ffffff',{map:T.plain});
  // Verblendung: Reihen-/Steinweise sichtbar (uSkin), Reihenfolge von unten nach oben, innerhalb der Reihe zufällig
  const faceMat=mk('#ffffff',{map:T.plain});
  faceMat.onBeforeCompile=sh=>{sh.uniforms.uSkin=skinU;
    sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vEl;').replace('#include <uv_vertex>','#include <uv_vertex>\nvEl=uv;');
    sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vEl;uniform float uSkin;').replace('#include <clipping_planes_fragment>',
      `#include <clipping_planes_fragment>
      {float row=floor(vEl.y/${LB.rowH.toFixed(3)});float col=floor((vEl.x+mod(row,2.)*${(LB.bw/2).toFixed(3)})/${LB.bw.toFixed(3)});
       float nr=${Math.ceil((LB.D-LB.base)/LB.rowH).toFixed(1)};float rn=row-(${Math.floor(LB.base/LB.rowH).toFixed(1)});
       float ord=(rn+fract(sin(col*12.9898+row*78.233)*43758.5453)*.95)/nr;if(ord>uSkin*1.0001)discard;}`)};
  faceMat.customProgramCacheKey=()=>'lbface';
  const shape=elevationShape();
  // Kern (Beton in Arizona, Bruchstein in London)
  const coreMat=mk(core,{map:tex(512,512,(x,w,h)=>{x.fillStyle=core;x.fillRect(0,0,w,h);dabs(x,0,0,w,h,core,260,rng(seed+3),[.05,.12],[.02,.06]);
    x.strokeStyle='rgba(35,26,23,.35)';x.lineWidth=3;for(let y=0;y<h;y+=64){x.beginPath();x.moveTo(0,y);x.lineTo(w,y);x.stroke()}
    for(let k=0;k<30;k++){x.fillStyle='rgba(60,60,60,.25)';x.fillRect(Math.random()*0+((k*97)%w),(k*53)%h,6,40)}},{repeat:[.5,.5]})});
  const cg=new THREE.ExtrudeGeometry(shape,{depth:LB.W-.04,bevelEnabled:false,curveSegments:48});cg.translate(0,0,-(LB.W-.04)/2);
  const coreM=new THREE.Mesh(cg,coreMat);coreM.castShadow=coreM.receiveShadow=true;B.add(coreM);
  const fg=new THREE.ShapeGeometry(shape,48);
  for(const sd of [1,-1]){const f=new THREE.Mesh(fg,faceMat);f.position.z=sd*(LB.W/2+.005);if(sd<0)f.scale.x=-1,f.rotation.y=Math.PI;f.receiveShadow=true;f.castShadow=true;B.add(f)}
  // Laibung (Unterseite der Bögen): Granit-Band
  for(const A of ARCH){const pts=[];for(let k=0;k<=48;k++){const th=k/48*Math.PI;pts.push(new THREE.Vector2(A.cx+A.a*Math.cos(th),LB.spring+A.b*Math.sin(th)))}
    const g=new THREE.BufferGeometry();const P=[],UV=[],I=[];pts.forEach((p,k)=>{for(const z of [-LB.W/2,LB.W/2]){P.push(p.x,p.y-.002,z);UV.push(k/48*Math.PI*Math.sqrt((A.a*A.a+A.b*A.b)/2)/TW*1.0,(z+LB.W/2)/TH)}});
    for(let k=0;k<48;k++){const a=k*2;I.push(a,a+1,a+2,a+1,a+3,a+2)}g.setIndex(I);g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(UV,2));g.computeVertexNormals();
    const m=new THREE.Mesh(g,graniteMat);m.receiveShadow=true;B.add(m)}
  // Gewölbesteine (Keilsteine) als echte Geometrie, je Bogen 23 auf beiden Seiten
  const VN=23;const vg=new THREE.BoxGeometry(1,1,1);const vm=mk('#ffffff',{map:tex(128,128,(x,w,h)=>{x.fillStyle='#c6baa6';x.fillRect(0,0,w,h);dabs(x,0,0,w,h,'#c6baa6',60,rng(seed+5));x.strokeStyle='#231a17';x.lineWidth=8;x.strokeRect(0,0,w,h)})});
  const V=new THREE.InstancedMesh(vg,vm,ARCH.length*VN*2);V.castShadow=V.receiveShadow=true;B.add(V);const VI=[];
  const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),sc=new THREE.Vector3(),ps=new THREE.Vector3();
  for(const A of ARCH)for(let k=0;k<VN;k++)for(const sd of [1,-1]){const th=(k+.5)/VN*Math.PI;const nx=Math.cos(th)/A.a,ny=Math.sin(th)/A.b;const ang=Math.atan2(ny,nx);
    const depth=k===(VN-1)/2?.78:.6;const px=A.cx+A.a*Math.cos(th),py=LB.spring+A.b*Math.sin(th);
    VI.push({p:[px+Math.cos(ang)*depth/2,py+Math.sin(ang)*depth/2,sd*(LB.W/2+.05)],rz:ang-Math.PI/2,s:[Math.PI*Math.hypot(A.a,A.b)/Math.SQRT2/VN*.93,depth,.12],ord:(py-LB.base)/(LB.D-LB.base)})}
  VI.forEach((v,i)=>V.setColorAt(i,new THREE.Color(jit('#ffffff',r,.1))));
  // Pfeiler mit Wellenbrechern (spitze Enden in ±z)
  const pierMat=mk('#ffffff',{map:tiles().plain});
  const pw=LB.pier/2,pe=LB.W/2+.9;const pshape=new THREE.Shape([[-pw,-LB.W/2],[-pw,LB.W/2],[0,pe],[pw,LB.W/2],[pw,-LB.W/2],[0,-pe]].map(p=>new THREE.Vector2(p[0],p[1])));
  const pg=new THREE.ExtrudeGeometry(pshape,{depth:LB.spring+.5-LB.base,bevelEnabled:false});pg.rotateX(-Math.PI/2);pg.translate(0,LB.base,0);
  {const uv=pg.attributes.uv,pp=pg.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,pp.getX(i)+pp.getZ(i),pp.getY(i))}
  for(const px of PIERS){const p=new THREE.Mesh(pg,pierMat);p.position.x=px;p.castShadow=p.receiveShadow=true;B.add(p);
    const cap=new THREE.Mesh(new THREE.ExtrudeGeometry(pshape,{depth:.18,bevelEnabled:true,bevelSize:.06,bevelThickness:.06,bevelSegments:1}),mk('#a99d8a'));cap.rotation.x=-Math.PI/2;cap.position.set(px,LB.spring+.5,0);cap.castShadow=true;B.add(cap)}
  // Gesims, Brüstungssockel, Balustrade, Handlauf, Postamente über den Pfeilern, Laternen
  const corn=box(L+.3,.28,LB.W+.36,mk('#c9bda9'),{bevel:.04});corn.position.set(0,LB.D-.1,0);B.add(corn);
  const dent=new THREE.InstancedMesh(new THREE.BoxGeometry(.12,.12,.1),mk('#a99d8a'),Math.floor(L/.3)*2);let di=0;
  for(let x=-L/2+.15;x<L/2;x+=.3)for(const sd of [1,-1]){m4.makeTranslation(x,LB.D-.3,sd*(LB.W/2+.12));dent.setMatrixAt(di++,m4)}dent.count=di;B.add(dent);
  const deck=box(L,.12,LB.W+.2,mk('#4a4648',{map:tex(1024,128,(x,w,h)=>{x.fillStyle='#4a4648';x.fillRect(0,0,w,h);dabs(x,0,0,w,h,'#4a4648',300,rng(seed+7));x.fillStyle='#d8d2c4';for(let i=0;i<w;i+=48)x.fillRect(i,h/2-2,26,4);x.fillStyle='#8d877c';x.fillRect(0,0,w,18);x.fillRect(0,h-18,w,18)})}),{bevel:.02});
  deck.position.set(0,LB.D+.0,0);B.add(deck);
  const prof=[[0,0],[.09,0],[.09,.05],[.05,.08],[.045,.14],[.08,.26],[.085,.36],[.06,.46],[.035,.54],[.04,.6],[.075,.62],[.075,.66],[0,.66]].map(p=>new THREE.Vector2(p[0],p[1]));
  const balG=new THREE.LatheGeometry(prof,10);const balM=mk('#d4c8b4');const ped=[];for(const px of PIERS)ped.push(px);ped.push(-L/2+.4,L/2-.4);
  const nb=Math.floor(L/.26)*2;const bal=new THREE.InstancedMesh(balG,balM,nb);let bi=0;bal.castShadow=true;bal.receiveShadow=true;
  for(let x=-L/2+.3;x<L/2-.2;x+=.26){if(ped.some(p=>Math.abs(p-x)<.5))continue;for(const sd of [1,-1]){m4.makeTranslation(x,LB.D+.21,sd*(LB.W/2-.02));bal.setMatrixAt(bi++,m4)}}bal.count=bi;B.add(bal);
  for(const sd of [1,-1]){const pl=box(L,.16,.3,mk('#c9bda9'),{bevel:.02});pl.position.set(0,LB.D+.13,sd*(LB.W/2-.02));B.add(pl);
    const rail=box(L,.14,.34,mk('#cfc3af'),{bevel:.03});rail.position.set(0,LB.D+.94,sd*(LB.W/2-.02));B.add(rail)}
  const lamps=[];for(const px of ped)for(const sd of [1,-1]){const pd=box(.7,1.05,.44,mk('#bcb09c'),{bevel:.04});pd.position.set(px,LB.D+.6,sd*(LB.W/2-.02));B.add(pd);
    if(Math.abs(px)<L/2-1){const post=cyl(.05,.08,1.4,mk('#2b3a36',{metalness:.3,roughness:.5}),10);post.position.set(px,LB.D+1.8,sd*(LB.W/2-.02));B.add(post);
      const lan=box(.24,.32,.24,mk('#fff1c8',{emissive:new THREE.Color('#ffd27a'),emissiveIntensity:.0}),{bevel:.02});lan.position.set(px,LB.D+2.6,sd*(LB.W/2-.02));B.add(lan);lamps.push(lan);
      const hat=new THREE.Mesh(new THREE.ConeGeometry(.2,.18,4),mk('#2b3a36'));hat.rotation.y=Math.PI/4;hat.position.set(px,LB.D+2.85,sd*(LB.W/2-.02));B.add(hat)}}
  let lastSkin=-1,lastNum=null;
  return {B,mats:[graniteMat,faceMat,coreMat,vm,pierMat],lamps,
    set(o,worldY=0){const build=o.build??1,skin=o.skin??1;B.position.y=-(o.sink||0);
      plane.constant=worldY+B.position.y+LB.base+build*(LB.D+3.2-LB.base)+.001;skinU.value=skin;
      const num=!!o.numbers;if(num!==lastNum){faceMat.map=num?T.num:T.plain;faceMat.needsUpdate=true;lastNum=num}
      if(skin!==lastSkin){VI.forEach((v,i)=>{const on=v.ord<=skin*1.0001;sc.set(...(on?v.s:[0,0,0]));q.setFromEuler(e.set(0,0,v.rz));ps.set(...v.p);m4.compose(ps,q,sc);V.setMatrixAt(i,m4)});V.instanceMatrix.needsUpdate=true;if(V.instanceColor)V.instanceColor.needsUpdate=true;lastSkin=skin}
      for(const l of lamps)l.material.emissiveIntensity=o.lampsOn?2.2:0}};
}
