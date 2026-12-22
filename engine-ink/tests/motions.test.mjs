// node tests/motions.test.mjs – Bewegungs-Bibliothek ohne Browser: Füße rutschen nicht, Übergänge ohne Sprung, zwei Figuren nie gleich, reproduzierbar
import assert from 'node:assert';
import * as THREE from 'three';import {motionAt,motionOffset,plantFeet,MOTIONS} from '../src/motions.js';
const ctx=(id='dave',i=0)=>({id,i,sc:1.15,side:([x])=>Math.max(-1,Math.min(1,x*1.6))});
const at=(mv,lt,id,i)=>motionAt(mv,lt,{...ctx(id,i),t:lt});const FPS=30;
// 1. Füße: solange ein Fuß am Boden ist, bleibt sein Punkt im Set stehen
for(const mv of [[{move:'walk',at:0,dur:3}],[{move:'run',at:0,dur:2}],[{move:'walk',at:0,dur:1.5},{move:'run',at:1.5,dur:1.5}],[{move:'run',at:0,dur:3,dir:180},{move:'startle',at:1.4}]]){
  let max=0,planted=0;for(let k=0;k<2;k++){let prev=null;for(let f=0;f<=FPS*3;f++){const o=at(mv,f/FPS);const g=o.gait&&o.gait.feet[k];const w=g&&g.lift===0?o.off[0]+g.x:null;
    if(w!=null&&prev!=null){max=Math.max(max,Math.abs(w-prev));planted++}prev=w}}
  assert(planted>20,'zu wenig Bodenkontakt '+planted);assert(max<1e-6,`Fuß rutscht ${max} m bei ${JSON.stringify(mv)}`)}
// 2. Übergänge: kein Sprung in Haltung, Ort, Neigung (Grenzen = schnellste gewollte Bewegung je 1/240 s)
const all=[{move:'idle',at:0},{move:'walk',at:.5,dur:1.5},{move:'run',at:2,dur:1.2},{move:'startle',at:3.4},{move:'lookAround',at:4.6,dur:1.6},{move:'fall',at:6.4,dir:0},{move:'idle',at:8},{move:'walk',at:9,dur:1,dir:180}];
let p=null;for(let n=0;n<=240*11;n++){const o=at(all,n/240);const v=[...o.pose.armL.flat(),...o.pose.armR.flat()];if(p){const d=Math.max(...v.map((x,i)=>Math.abs(x-p.v[i])));assert(d<60,`Arm springt ${d.toFixed(0)} px bei ${n/240}`);
  assert(Math.hypot(o.off[0]-p.o.off[0],o.off[1]-p.o.off[1])<.03,'Ort springt bei '+n/240);assert(Math.abs(o.tilt-p.o.tilt)<.05,'Neigung springt bei '+n/240);assert(Math.abs(o.lie-p.o.lie)<.05,'Liegen springt bei '+n/240);assert(Math.abs(o.look-p.o.look)<.2,'Blick springt bei '+n/240)}p={v,o}}
// 3. gleicher Aufruf, andere Figur = andere Bewegung; gleiche Figur = exakt gleich
for(const move of MOTIONS){const mv=[{move,at:0,dur:1.5}];const S=(id,i)=>JSON.stringify([.3,.6,.9].map(t=>{const {pose,tilt,headTilt,look}=at(mv,t,id,i);return [pose.armL,tilt,headTilt,look]}));
  assert.notEqual(S('a',0),S('b',1),move+' bei zwei Figuren gleich');assert.equal(S('a',0),S('a',0))}
// 5. plantFeet: der gezeichnete Fuß liegt im Kamerabild genau auf dem Fußabdruck, auch bei Neigung, Stauchung und bewegter Kamera
{const mv=[{move:'walk',at:0,dur:3}],cam=new THREE.PerspectiveCamera(44,.5625,.05,200),mesh=new THREE.Object3D();mesh.scale.setScalar(1.15);let n=0;
  for(let f=0;f<90;f++){const lt=f/FPS,o=at(mv,lt);if(!o.gait)continue;cam.position.set(1+lt*.4,1.4,5-lt*.3);cam.lookAt(1,1,0);cam.updateMatrixWorld();cam.updateProjectionMatrix();
    mesh.position.set(o.off[0],o.off[1],0);mesh.rotation.y=Math.atan2(cam.position.x-mesh.position.x,cam.position.z);const tilt=o.tilt,sq=o.sq,g=new THREE.Vector3(o.off[0],0,0),F=plantFeet(mesh,cam,g,o.gait,tilt,sq);
    const right=new THREE.Vector3(1,0,0).applyQuaternion(mesh.quaternion);
    F.forEach((p,k)=>{const q=o.gait.feet[k];if(q.lift>0||q.wide!==0)return;let X=(p.x-640)/Math.sqrt(sq),Y=(p.y-1860)*sq;const x=X*Math.cos(tilt)-Y*Math.sin(tilt),y=X*Math.sin(tilt)+Y*Math.cos(tilt);
      const w=mesh.localToWorld(new THREE.Vector3(x/820,-y/820,0)).project(cam),e=g.clone().add(new THREE.Vector3(q.x,0,q.z)).addScaledVector(right,(k?1:-1)*16/820*1.15).project(cam);
      const ex=Math.abs(w.x-e.x)*540;assert(ex<4,`Fuß ${ex.toFixed(1)} px neben dem Abdruck`);n++})}assert(n>40)}
// 4. Weg wie dokumentiert, Tippfehler melden sich
assert(Math.abs(motionOffset([{move:'walk',at:0,dur:2,speed:1}],9)[0]-(2-.28))<1e-9);assert.throws(()=>at([{move:'fly',at:0}],0),/gibt es nicht/);
console.log('ok: Füße, Übergänge, Zufall, Weg');
