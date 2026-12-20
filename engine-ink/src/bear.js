// Bär „Gus“ für „The Bear Who Guarded the Honey“: flacher 2D-Bär mit Tuschekontur als Billboard im 3D-Set,
// wie die Emus in src/emu.js (Vorlage). Frontal gezeichnet, Figur bleibt zur Kamera gedreht.
// Zustand: pose 'stand'|'hip'|'hold' (hold = hält Honigglas), eyes 'dot'|'wide'|'smug', dir +1/-1.
// shortcut: Kopie des Billboard-Codes aus emu.js statt gemeinsamer Funktion, zusammenführen wenn ein dritter Tier-Film kommt.
import * as THREE from 'three';
const BW=800,BH=900,FOOT=880;   // Canvas; Fußlinie bei y=880
export const BEAR_H=1.7;        // Höhe in Metern
const GEO=(()=>{const w=BEAR_H*BW/BH;const g=new THREE.PlaneGeometry(w,BEAR_H);g.translate(0,BEAR_H/2-(BH-FOOT)/BH*BEAR_H,0);return g})();
const CACHE=new Map();

// Pfote mit drei Krallen an (px,py) = Mitte der Pfote; col = Fellfarbe
function paw(x,px,py,col){x.beginPath();x.ellipse(px,py,46,40,0,0,Math.PI*2);x.fillStyle=col;x.fill();x.stroke();
  x.fillStyle='#fff4d6';for(const dx of [-20,0,20]){x.beginPath();x.moveTo(px+dx-9,py+30);x.lineTo(px+dx+9,py+30);x.lineTo(px+dx,py+62);x.closePath();x.fill();x.stroke()}}
export function drawBear(x,{pose='stand',eyes='dot',ink='#3a2616',fur='#b8702f',belly='#f6d29a',glass='#ffb703'}={}){
  x.clearRect(0,0,BW,BH);x.lineJoin='round';x.lineCap='round';
  const cx=400;
  // Beine: zwei runde Stummel
  x.fillStyle=fur;x.strokeStyle=ink;x.lineWidth=13;
  for(const lx of [300,500]){x.beginPath();x.ellipse(lx,760,90,130,0,0,Math.PI*2);x.fill();x.stroke();x.beginPath();x.ellipse(lx,850,100,40,0,0,Math.PI*2);x.fillStyle=belly;x.fill();x.stroke();x.fillStyle=fur}
  // Körper: großer runder Bauch
  x.beginPath();x.ellipse(cx,560,215,225,0,0,Math.PI*2);x.fill();x.stroke();
  x.fillStyle=belly;x.beginPath();x.ellipse(cx,600,105,125,0,0,Math.PI*2);x.fill();x.stroke();x.fillStyle=fur;
  // Arme
  const armR=pose==='hold';
  x.beginPath();x.ellipse(180,560,60,130,0.25,0,Math.PI*2);x.fill();x.stroke();
  if(armR){x.beginPath();x.ellipse(640,470,60,110,-0.9,0,Math.PI*2);x.fill();x.stroke();
    x.fillStyle=glass;x.strokeStyle=ink;x.beginPath();x.roundRect(660,300,110,150,14);x.fill();x.stroke();x.fillStyle=fur}
  else{x.beginPath();x.ellipse(620,560,60,130,-0.25,0,Math.PI*2);x.fill();x.stroke()}
  paw(x,172,676,fur);
  if(armR)paw(x,668,380,fur);else paw(x,636,676,fur);
  // Ohren
  x.fillStyle=fur;
  for(const ex of [255,545]){x.beginPath();x.arc(ex,170,70,0,Math.PI*2);x.fill();x.stroke();x.fillStyle=belly;x.beginPath();x.arc(ex,175,38,0,Math.PI*2);x.fill();x.stroke();x.fillStyle=fur}
  // Kopf
  x.beginPath();x.ellipse(cx,300,205,175,0,0,Math.PI*2);x.fill();x.stroke();
  // Schnauze
  x.fillStyle=belly;x.beginPath();x.ellipse(cx,355,95,70,0,0,Math.PI*2);x.fill();x.stroke();
  x.fillStyle=ink;x.beginPath();x.ellipse(cx,322,34,24,0,0,Math.PI*2);x.fill();
  x.strokeStyle=ink;x.lineWidth=10;x.beginPath();x.moveTo(cx,334);x.lineTo(cx,362);if(eyes==='angry'){x.moveTo(cx-44,380);x.lineTo(cx+44,380);x.stroke()}else{x.moveTo(cx-40,372);x.quadraticCurveTo(cx,392,cx+40,372);x.stroke()}
  // Augen
  x.fillStyle=ink;
  if(eyes==='angry'){x.lineWidth=16;x.beginPath();x.moveTo(296,240);x.lineTo(364,270);x.moveTo(504,240);x.lineTo(436,270);x.stroke();
    x.lineWidth=10;for(const ex of [330,470]){x.beginPath();x.ellipse(ex,292,24,14,0,0,Math.PI*2);x.fill()}}
  else if(eyes==='smug'){x.lineWidth=12;for(const ex of [330,470]){x.beginPath();x.moveTo(ex-34,282);x.lineTo(ex+34,276);x.stroke();x.beginPath();x.arc(ex,292,16,0,Math.PI*2);x.fill()}}
  else{const r=eyes==='wide'?30:22;for(const ex of [330,470]){if(eyes==='wide'){x.fillStyle='#fff';x.beginPath();x.arc(ex,285,r+8,0,Math.PI*2);x.fill();x.strokeStyle=ink;x.lineWidth=8;x.stroke();x.fillStyle=ink}
    x.beginPath();x.arc(ex,285,r,0,Math.PI*2);x.fill()}}
}

function texFor(st,ink){const k=st.pose+'|'+st.eyes+'|'+ink;if(CACHE.has(k))return CACHE.get(k);
  const c=document.createElement('canvas');c.width=BW;c.height=BH;drawBear(c.getContext('2d'),{...st,ink});
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;CACHE.set(k,t);return t}

// Ein Bär im Set. s = Skalierung. Rückgabe: {g, set({pose,eyes,dir,x,z,y,visible})}
export function makeBear(G,{x=0,z=0,s=1,ink='#3a2616',pose='stand',eyes='dot',dir=1}={}){
  const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);G.add(g);
  const m=new THREE.MeshBasicMaterial({alphaTest:.5,toneMapped:false,side:THREE.DoubleSide});m.userData.blobToneMap=true;
  const mesh=new THREE.Mesh(GEO,m);g.add(mesh);
  const shm=new THREE.Mesh(GEO,new THREE.MeshBasicMaterial({alphaTest:.5,colorWrite:false,depthWrite:false}));shm.castShadow=true;
  shm.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,alphaTest:.5});shm.userData.noAO=true;g.add(shm);
  const mk=new THREE.Mesh(GEO,new THREE.ShaderMaterial({uniforms:{map:{value:null}},side:THREE.DoubleSide,vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform sampler2D map;varying vec2 vUv;void main(){if(texture2D(map,vUv).a<.5)discard;gl_FragColor=vec4(1.);}'}));
  mk.layers.set(2);mk.userData.noAO=true;mesh.add(mk);
  const st={pose,eyes,dir};
  const apply=()=>{const t=texFor(st,ink);m.map=t;m.needsUpdate=true;mk.material.uniforms.map.value=t;shm.material.map=t;shm.customDepthMaterial.map=t;shm.material.needsUpdate=true;shm.customDepthMaterial.needsUpdate=true;
    for(const o of [mesh,shm])o.scale.x=st.dir<0?-1:1};
  apply();
  return {g,set(o){let ch=false;for(const k of ['pose','eyes','dir'])if(o[k]!=null&&o[k]!==st[k]){st[k]=o[k];ch=true}
    if(o.x!=null)g.position.x=o.x;if(o.z!=null)g.position.z=o.z;if(o.y!=null)g.position.y=o.y;if(o.visible!=null)g.visible=o.visible;if(o.t!=null){g.rotation.z=Math.sin(o.t*1.3)*.03;g.position.y=Math.abs(Math.sin(o.t*2.2))*.025}if(ch)apply()}}}
