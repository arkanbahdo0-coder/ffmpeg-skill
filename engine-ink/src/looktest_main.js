// Look-Test: eine Einstellung im Aktenarchiv. renderFrame(i) ist eine reine Funktion der Frame-Nummer.
import * as THREE from 'three';
import {buildRecords,godrays,ROOM} from './set_records.js';
import {makeCharacter} from './character.js';
import {makePost} from './post.js';
const W=1080,H=1920,FPS=30,q=new URLSearchParams(location.search);
await document.fonts.load('800 74px Poppins');await document.fonts.load('700 30px Poppins');await document.fonts.ready;
const renderer=new THREE.WebGLRenderer({antialias:false,preserveDrawingBuffer:true});renderer.setPixelRatio(1);renderer.setSize(W,H);
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.38;renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;
document.getElementById('stage').prepend(renderer.domElement);
const scene=new THREE.Scene();scene.background=new THREE.Color(0x202028);
const camera=new THREE.PerspectiveCamera(50,W/H,.05,60);
// Licht: Preset "day-interior-window"
const sunTo=new THREE.Vector3(1,.74,-.35).normalize();            // Richtung zur Sonne
const sun=new THREE.DirectionalLight(0xfff1dc,3.2);sun.position.copy(sunTo).multiplyScalar(9);sun.target.position.set(0,0,-.6);
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:20});
sun.shadow.bias=-.0004;sun.shadow.radius=3;sun.shadow.normalBias=.02;scene.add(sun,sun.target);
scene.add(new THREE.HemisphereLight(0xcfe0ff,0x5a3a40,.75));
const fill=new THREE.PointLight(0xbfd2ff,1.2,7,1.4);fill.position.set(-1.2,2.6,1.6);scene.add(fill);
const set=buildRecords(scene);
const rays=godrays(scene,sunTo.clone().negate(),{opacity:.2});
const hero=makeCharacter(scene);hero.mesh.scale.setScalar(1.15);hero.sh.scale.setScalar(1.15);
hero.mat.color.setRGB(1.16,1.12,1.07);              // Szenenlicht-Tönung (warm, sonniger Raum)
if(q.get('dbg')==='sil'){hero.sh.material.colorWrite=true;hero.sh.material.color.set(0xff0000)}
const post=makePost(renderer,scene,camera,W,H,{ao:q.get('ao')!=='0',bloom:.5});
const out2=document.createElement('canvas');out2.width=W;out2.height=H;const o2=out2.getContext('2d');
function caption(text,scale,col){o2.save();o2.translate(W/2,1344);o2.scale(scale,scale);o2.font='800 74px Poppins';o2.textAlign='center';o2.textBaseline='middle';
  o2.lineJoin='round';o2.lineWidth=18;o2.strokeStyle='#000';o2.shadowColor='rgba(0,0,0,.45)';o2.shadowOffsetY=4;o2.shadowBlur=6;o2.strokeText(text,0,4);
  o2.shadowColor='transparent';o2.fillStyle=col;o2.fillText(text,0,4);o2.restore()}

// ---- Timeline (3,2 s) ----
const WORDS=[['Every',0],['morning,',.30],['he',.72],['stamped',.88],['the',1.30],['same',1.44],['form.',1.72],['Again.',2.30,1]];
const DUR=3.2, HIT=2.30, STAMP=.88;
const ease={ios:x=>.5-.5*Math.cos(Math.PI*Math.min(1,Math.max(0,x))),
  oback:x=>{x=Math.min(1,Math.max(0,x));const c=1.70158,c3=c+1;return 1+c3*Math.pow(x-1,3)+c*Math.pow(x-1,2)},
  oexpo:x=>x>=1?1:1-Math.pow(2,-10*Math.max(0,x))};
const lerp=(a,b,t)=>a+(b-a)*t, lerpA=(A,B,t)=>A.map((a,i)=>Array.isArray(a)?lerpA(a,B[i],t):lerp(a,B[i],t)),lerpP=(A,B,t)=>({armL:lerpA(A.armL,B.armL,t),armR:lerpA(A.armR,B.armR,t)});
const POSE={
  raise:{armL:[[0,0],[-95,110],[-12,212]],armR:[[0,0],[110,20],[150,-150]]},
  stamp:{armL:[[0,0],[-95,110],[-12,212]],armR:[[0,0],[150,-30],[260,120]]},
  shock:{armL:[[0,0],[-90,-70],[-150,-250]],armR:[[0,0],[90,-70],[160,-250]]}};
function poseAt(t){ // Pose-zu-Pose mit 4-Frame-Snap (easeOutBack)
  const k=4/FPS;
  if(t<STAMP)return POSE.raise;
  if(t<HIT)return lerpP(POSE.raise,POSE.stamp,ease.oback((t-STAMP)/k));
  return lerpP(POSE.stamp,POSE.shock,ease.oback((t-HIT)/k))}
function faceAt(t){
  if(t>=HIT)return {eyes:'wide',brows:'worried',mouth:'shout'};
  if(t>=1.30)return {eyes:'dot',brows:'flat',mouth:'smirk',look:.6};
  if(t>=STAMP)return {eyes:'happy',brows:'raised',mouth:'grin'};
  if(t>.55&&t<.62)return {eyes:'sleep',brows:'flat',mouth:'smirk'};   // Blinzeln (2 Frames)
  return {eyes:'smug',brows:'flat',mouth:'smirk'}}
function squashAt(t){
  const idle=1+.015*Math.sin(t*2*Math.PI*.4);
  const hitF=(t-(STAMP+4/FPS))*FPS;            // Aufprall des Stempels
  if(hitF>=0&&hitF<2)return .85;if(hitF>=2&&hitF<5)return lerp(1.06,idle,(hitF-2)/3);
  const sF=(t-HIT)*FPS;if(sF>=0&&sF<3)return lerp(1,1.14,sF/3);if(sF>=3&&sF<8)return lerp(1.14,idle,ease.oback((sF-3)/5));
  return idle}
// Kamera: langsamer Push mit leichtem Bogen, dann Snap-Zoom auf das Schlagwort
const C0=new THREE.Vector3(-1.2,1.15,2.45),C1=new THREE.Vector3(-.85,1.12,1.55),L0=new THREE.Vector3(.0,1.0,-.85),L1=new THREE.Vector3(-.1,1.08,-.8),LH=new THREE.Vector3(-.3,1.3,-.75);
function camAt(t){const u=ease.ios(t/HIT);const p=C0.clone().lerp(C1,u);p.x+=Math.sin(u*Math.PI)*.08;
  let l=L0.clone().lerp(L1,u),fov=52;
  const s=ease.oexpo((t-HIT)/(4/FPS));if(t>=HIT){l.lerp(LH,s*.45);fov=lerp(52,44,s);p.lerp(LH,.04*s)}
  // Handkamera-Schweben (deterministisch)
  p.x+=Math.sin(t*1.7)*.006+Math.sin(t*3.1)*.003;p.y+=Math.sin(t*2.3+1)*.005;
  return {p,l,fov}}
const HERO=new THREE.Vector3(-.3,0,-.75);
// Kontaktschatten unter den Füßen (weich, zusätzlich zum echten Schlagschatten)
{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(20,12,10,.55)');g.addColorStop(1,'rgba(20,12,10,0)');x.fillStyle=g;x.fillRect(0,0,128,128);
 const m=new THREE.Mesh(new THREE.PlaneGeometry(.75,.28),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(HERO.x,.004,HERO.z);m.userData.noAO=true;scene.add(m)}
window.renderFrame=function(i){const t0=performance.now();const t=i/FPS;
  const c=camAt(t);if(q.get('dbg')==='top'){c.p.set(-.9,2.6,.6);c.l.set(-1.1,0,-.9);c.fov=70}camera.position.copy(c.p);camera.fov=c.fov;camera.updateProjectionMatrix();camera.lookAt(c.l);
  hero.place(HERO,camera,sunTo);
  hero.draw({sq:squashAt(t),tilt:t>=HIT?-.03:0,pose:poseAt(t),face:faceAt(t),sweat:t>=HIT+.1?(t-HIT-.1)*FPS:null,
    light:.65,rim:'rgba(255,214,150,0.95)',outfit:'#2fb5a6',hair:'#3a2a22',tag:'CLERK',prop:'stamp',propRot:t>=HIT?.5:0});
  set.mark.visible=t>=STAMP+4/FPS;
  rays.update(t);
  post.grade.uniforms.seed.value=i*1.618;
  post.comp.render();
  // Untertitel: ein Wort, Pop-in über 4 Frames
  let w=null;for(const x of WORDS)if(t>=x[1])w=x;
  o2.drawImage(renderer.domElement,0,0);
  if(w){const f=(t-w[1])*FPS;const s=f<4?lerp(.6,1,ease.oback(f/4)):1;caption(w[0],s*(w[2]?1.15:1),w[2]?'#ffd84a':'#fff')}
  window.LASTMS=performance.now()-t0;return out2.toDataURL('image/jpeg',.95)};
window.FRAMES=Math.round(DUR*FPS);window.READY=true;
