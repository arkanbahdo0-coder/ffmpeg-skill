// Emus für „The Emu War“: gezeichnete 2D-Vögel (Seitenansicht, Tuschekontur) als Billboards im 3D-Set, wie die Strichfiguren.
// drawEmu zeichnet in eine Canvas; makeEmu legt einen Vogel ins Set (wirft Schatten, dreht sich zur Kamera, spiegelt sich nach Blickrichtung).
// Zustand je Vogel: pose 'stand'|'peek'|'run'|'duck', eyes 'dot'|'wide'|'smug'|'angry', phase (Laufzyklus), dir +1/-1 (Blick nach rechts/links).
import * as THREE from 'three';

const EW=800,EH=900,FOOT=880;   // Canvas; Fußlinie bei y=880
export const EMU_H=1.85;        // Höhe der Canvas in Metern (Kopf ≈ 1,75 m: „nearly six feet tall“, National Geographic)
const CACHE=new Map();

function featherEdge(x,cx,cy,rx,ry,n,amp){x.beginPath();for(let i=0;i<=n;i++){const a=i/n*Math.PI*2;const k=1+(i%2?amp:-amp*.4)*(Math.sin(a)>-.2?1:.35);
  const px=cx+Math.cos(a)*rx*k,py=cy+Math.sin(a)*ry*k;i?x.lineTo(px,py):x.moveTo(px,py)}x.closePath()}

export function drawEmu(x,{pose='stand',eyes='dot',phase=0,ink='#4e3a32',body='#5b4030',neck='#7f93a6',leg='#8a8f96'}={}){
  x.clearRect(0,0,EW,EH);x.lineJoin='round';x.lineCap='round';
  const run=pose==='run',duck=pose==='duck';
  const bx=300,by=duck?560:(run?400:390);   // Körpermitte
  // Beine (zwei, Knie nach hinten); beim Laufen gegenläufig
  const legs=[0,Math.PI].map(o=>{const s=Math.sin(phase+o),c=Math.cos(phase+o);
    const hip=[bx+30,by+90];const foot=run?[bx+30+s*150,FOOT-Math.max(0,c)*70]:[bx+(o?-10:70),FOOT];
    const knee=[(hip[0]+foot[0])/2-60,(hip[1]+foot[1])/2+(run?-10:10)];return {hip,knee,foot,back:o>0}});
  const drawLeg=L=>{for(const [w,col] of [[34,ink],[22,L.back?'#6f747a':leg]]){x.strokeStyle=col;x.lineWidth=w;x.beginPath();x.moveTo(...L.hip);x.lineTo(...L.knee);x.lineTo(...L.foot);x.stroke()}
    x.strokeStyle=ink;x.lineWidth=12;for(const d of [-40,-5,30]){x.beginPath();x.moveTo(...L.foot);x.lineTo(L.foot[0]+d+(d>0?15:0),L.foot[1]+(d===-5?4:0));x.stroke()}};
  legs.filter(l=>l.back).forEach(drawLeg);
  // Körper: zottiger Federball
  x.fillStyle=body;featherEdge(x,bx,by,175,125,46,.12);x.fill();x.strokeStyle=ink;x.lineWidth=13;x.stroke();
  // Feder-Strähnen (Tuschelinien + hellere Strähnen) statt glatter Fläche
  for(let i=0;i<34;i++){const a=(i*137.5)%360*Math.PI/180,r=.25+((i*53)%70)/100;const px=bx+Math.cos(a)*150*r,py=by+Math.sin(a)*100*r;
    x.strokeStyle=i%3?'rgba(255,220,170,.28)':ink;x.lineWidth=i%3?7:5;x.beginPath();x.moveTo(px,py);x.quadraticCurveTo(px-20,py+18,px-44,py+30);x.stroke()}
  // Glanzlicht oben auf dem Rücken
  x.strokeStyle='rgba(255,236,200,.55)';x.lineWidth=12;x.beginPath();x.arc(bx-10,by-10,110,Math.PI*1.15,Math.PI*1.55);x.stroke();
  // Hals + Kopf: Kopfposition je Pose
  const H=pose==='peek'?[bx+300,by-40]:duck?[bx+250,by-60]:run?[bx+230,by-240]:[bx+170,by-290];
  const n0=[bx+130,by-60];const c=pose==='peek'?[bx+230,by-140]:[bx+190,by-120];
  for(const [w,col] of [[62,ink],[44,neck]]){x.strokeStyle=col;x.lineWidth=w;x.beginPath();x.moveTo(...n0);x.quadraticCurveTo(...c,...H);x.stroke()}
  // Halskrause (braune Federn unten am Hals)
  x.fillStyle=body;featherEdge(x,n0[0]+10,n0[1]+5,55,48,18,.18);x.fill();x.strokeStyle=ink;x.lineWidth=9;x.stroke();
  // Kopf
  x.fillStyle=neck;x.beginPath();x.ellipse(H[0],H[1],50,42,-.1,0,7);x.fill();x.strokeStyle=ink;x.lineWidth=11;x.stroke();
  // Schnabel (flach, dunkel)
  x.fillStyle='#5a4c40';x.beginPath();x.moveTo(H[0]+34,H[1]-6);x.quadraticCurveTo(H[0]+95,H[1]+2,H[0]+104,H[1]+12);x.quadraticCurveTo(H[0]+80,H[1]+26,H[0]+36,H[1]+20);x.closePath();x.fill();x.stroke();
  x.lineWidth=6;x.beginPath();x.moveTo(H[0]+42,H[1]+10);x.lineTo(H[0]+96,H[1]+13);x.stroke();
  // Schopf
  x.lineWidth=8;for(const d of [-30,-14,2]){x.beginPath();x.moveTo(H[0]+d,H[1]-36);x.quadraticCurveTo(H[0]+d-10,H[1]-62,H[0]+d-26,H[1]-66);x.stroke()}
  // Auge: groß und lesbar, Ausdruck über Lid/Braue
  const ex=H[0]+8,ey=H[1]-6,R=eyes==='wide'?27:22;
  x.fillStyle='#fffaf0';x.beginPath();x.arc(ex,ey,R,0,7);x.fill();x.lineWidth=7;x.stroke();
  x.fillStyle=ink;x.beginPath();x.arc(ex+(eyes==='wide'?0:6),ey+2,eyes==='wide'?9:11,0,7);x.fill();
  x.fillStyle='#fff';x.beginPath();x.arc(ex+10,ey-4,3.5,0,7);x.fill();
  if(eyes==='smug'){x.fillStyle=neck;x.fillRect(ex-R-2,ey-R-2,2*R+4,R*.95);x.lineWidth=8;x.beginPath();x.moveTo(ex-R,ey-1);x.lineTo(ex+R,ey-3);x.stroke()}
  if(eyes==='angry'){x.lineWidth=9;x.beginPath();x.moveTo(ex-R-4,ey-R-12);x.lineTo(ex+R+2,ey-R+4);x.stroke()}
  if(eyes==='wide'){x.lineWidth=7;x.beginPath();x.arc(ex,ey-R-14,16,Math.PI*1.15,Math.PI*1.85);x.stroke()}
  legs.filter(l=>!l.back).forEach(drawLeg)}

function emuTex(key,o){if(CACHE.has(key))return CACHE.get(key);const c=document.createElement('canvas');c.width=EW;c.height=EH;drawEmu(c.getContext('2d'),o);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;CACHE.set(key,t);return t}
const RUNF=8;   // Laufzyklus in 8 vorgezeichneten Bildern
function texFor(st,ink){const ph=st.pose==='run'?Math.round(((st.phase||0)/(Math.PI*2)%1+1)%1*RUNF)%RUNF:0;
  const key=[st.pose,st.eyes,ph,ink].join('|');return emuTex(key,{pose:st.pose,eyes:st.eyes,phase:ph/RUNF*Math.PI*2,ink})}

const GEO=(()=>{const w=EMU_H*EW/EH;const g=new THREE.PlaneGeometry(w,EMU_H);g.translate(0,EMU_H/2-(EH-FOOT)/EH*EMU_H,0);return g})();
// Ein Emu im Set. s = Skalierung (1 = 1,85 m Canvas). Rückgabe: {g, set({pose,eyes,phase,dir,x,z,y,visible})}
export function makeEmu(G,{x=0,z=0,s=1,ink='#4e3a32',pose='stand',eyes='dot',dir=1}={}){
  const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);G.add(g);
  const m=new THREE.MeshBasicMaterial({alphaTest:.5,toneMapped:false,side:THREE.DoubleSide});m.userData.blobToneMap=true;
  const mesh=new THREE.Mesh(GEO,m);g.add(mesh);
  const shm=new THREE.Mesh(GEO,new THREE.MeshBasicMaterial({alphaTest:.5,colorWrite:false,depthWrite:false}));shm.castShadow=true;
  shm.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,alphaTest:.5});shm.userData.noAO=true;g.add(shm);
  const mk=new THREE.Mesh(GEO,new THREE.ShaderMaterial({uniforms:{map:{value:null}},side:THREE.DoubleSide,vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform sampler2D map;varying vec2 vUv;void main(){if(texture2D(map,vUv).a<.5)discard;gl_FragColor=vec4(1.);}'}));
  mk.layers.set(2);mk.userData.noAO=true;mesh.add(mk);
  const st={pose,eyes,phase:0,dir};
  mesh.onBeforeRender=(rd,sc,cam)=>{const wp=new THREE.Vector3();g.getWorldPosition(wp);const cp=new THREE.Vector3();cam.getWorldPosition(cp);
    const pq=new THREE.Quaternion();g.parent.getWorldQuaternion(pq);g.rotation.set(0,Math.atan2(cp.x-wp.x,cp.z-wp.z)-new THREE.Euler().setFromQuaternion(pq,'YXZ').y,0);g.updateMatrixWorld(true)};
  const apply=()=>{const t=texFor(st,ink);m.map=t;m.needsUpdate=true;mk.material.uniforms.map.value=t;shm.material.map=t;shm.customDepthMaterial.map=t;shm.material.needsUpdate=true;shm.customDepthMaterial.needsUpdate=true;
    for(const o of [mesh,shm])o.scale.x=st.dir<0?-1:1};
  apply();
  return {g,set(o){let ch=false;for(const k of ['pose','eyes','phase','dir'])if(o[k]!=null&&o[k]!==st[k]){st[k]=o[k];ch=true}
    if(o.x!=null)g.position.x=o.x;if(o.z!=null)g.position.z=o.z;if(o.y!=null)g.position.y=o.y;if(o.visible!=null)g.visible=o.visible;if(ch)apply()}}}

// Schwarm: n Emus in einem Rechteck (x0..x1, z0..z1); update(t,{mode}) – 'graze' (stehen/picken), 'run' (laufen Richtung dir), 'scatter' (auseinander)
export function makeFlock(G,{n=60,x0=-20,x1=20,z0=-40,z1=-30,seed=7,ink='#4e3a32',s=1}={}){let a=seed>>>0;const r=()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};
  const L=[];for(let i=0;i<n;i++){const x=x0+r()*(x1-x0),z=z0+r()*(z1-z0);const e=makeEmu(G,{x,z,s:s*(.9+r()*.2),ink,dir:r()<.5?-1:1,pose:r()<.25?'duck':'stand'});L.push({e,x,z,ph:r()*6.28,sp:.8+r()*.5,pose:r()<.25?'duck':'stand',dir:r()<.5?-1:1})}
  return {list:L,update(t,{mode='graze',dir=1,speed=6,from=0}={}){for(const b of L){
    if(mode==='run'){const d=(t-from)*speed*b.sp;b.e.set({pose:'run',phase:t*9*b.sp+b.ph,dir,x:b.x+dir*d})}
    else if(mode==='charge'){const d=(t-from)*speed*.35*b.sp;b.e.set({pose:'run',phase:t*5*b.sp+b.ph,dir:b.dir,x:b.x,z:b.z+d})}   // laufen auf die Kamera zu (+z), gemächlich
    else if(mode==='scatter'){const a=b.ph,d=(t-from)*speed*b.sp;b.e.set({pose:'run',phase:t*9*b.sp+b.ph,dir:Math.cos(a)<0?-1:1,x:b.x+Math.cos(a)*d,z:b.z+Math.sin(a)*d*.6})}
    else{const peck=Math.sin(t*b.sp+b.ph)>.6;b.e.set({pose:b.pose==='duck'||peck?'duck':'stand',x:b.x,z:b.z,dir:b.dir})}}}}}
