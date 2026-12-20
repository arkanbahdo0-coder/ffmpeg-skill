// Set: Hügel über Thistlebrook (Fiktion, The Bear Who Guarded the Honey). Grüner Hügel, Höhle mit dunklem Eingang,
// Weg aus der Hütte, Bäume, heller Himmel. Gus steht vor der Höhle (billboard, src/bear.js).
// Zustände: gusPose, gusEyes, gusX, gusZ (Gus-Position und -Haltung), jars (0..1 Anteil gefüllter Krüge, nur Deko)
import * as THREE from 'three';
import {box,cyl,sph,at,outline,paint,tex,rng,noAO} from '../common.js';
import {makeBear} from '../bear.js';

export function buildHill(scene,origin){
  const G=new THREE.Group();G.position.copy(origin);scene.add(G);const r=rng(9100);
  // Himmel als große Kugel-Innenseite
  const sky=new THREE.Mesh(new THREE.SphereGeometry(60,24,12),new THREE.MeshBasicMaterial({side:THREE.BackSide,fog:false,map:tex(512,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#58b8ff');g.addColorStop(.6,'#bfe9ff');g.addColorStop(1,'#fff1b8');x.fillStyle=g;x.fillRect(0,0,w,h);
    x.fillStyle='#fff';for(const [cx,cy] of [[120,60],[360,40],[260,110]]){for(let k=0;k<4;k++){x.beginPath();x.ellipse(cx+k*22-30,cy+(k%2)*6,30,16,0,0,7);x.fill()}}})}));
  G.add(sky);
  // Boden
  const ground=new THREE.Mesh(new THREE.PlaneGeometry(40,40),paint('#6fb84f',{seed:9101}));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;G.add(ground);
  // Hügel hinten (grün, gerundet) und Hügel links
  for(const [x,z,rr,col] of [[0,-17,10,'#4caf50'],[-9,-14,7,'#66c95a'],[10,-15,8,'#3f9e4a']]){const h=new THREE.Mesh(new THREE.SphereGeometry(rr,20,12,0,Math.PI*2,0,Math.PI/2),new THREE.MeshStandardMaterial({color:col,roughness:.9}));h.position.set(x,0,z);h.scale.y=.7;G.add(outline(h,1.02,.85,{boil:false}))}
  // Höhle: dunkler Bogen am Hang
  const cave=new THREE.Mesh(new THREE.CircleGeometry(1.1,24,0,Math.PI),new THREE.MeshBasicMaterial({color:'#3a2616'}));cave.position.set(-1.6,1.0,-5.0);G.add(noAO(cave));
  const rock=box(3.4,2.0,1.6,paint('#9a8f85',{seed:9102}),{bevel:.2});at(rock,-1.6,.9,-5.5);G.add(outline(rock,1.02,.85,{boil:false}));
  // Weg vom Hügel zur Hütte
  const path=new THREE.Mesh(new THREE.PlaneGeometry(1.6,12),new THREE.MeshStandardMaterial({color:'#e9c27a',roughness:1}));path.rotation.x=-Math.PI/2;path.position.set(2.5,.01,-.5);G.add(path);
  // Bäume: Kegel auf Stamm
  for(let i=0;i<7;i++){const x=-7+r()*14,z=-3.5-r()*3;if(Math.abs(x+1.6)<2.5&&z<-3)continue;const tr=cyl(.12,.16,1.0,paint('#7a4f2a',{seed:9110+i}),8);at(tr,x,.5,z);G.add(tr);
    const cn=new THREE.Mesh(new THREE.ConeGeometry(.6+r()*.3,1.8,12),new THREE.MeshStandardMaterial({color:['#2e8b57','#3aa76d','#4cc27a'][i%3],roughness:.9}));cn.position.set(x,1.8,z);G.add(outline(cn,1.02,.85,{boil:false}))}
  // Gus vor der Höhle
  const gus=makeBear(G,{x:-1.6,z:-2.6,s:1.1,pose:'stand',eyes:'angry'});
  return {G,origin,outdoor:true,
    lighting:{'toy-day':{toLight:[.45,.9,.4],center:[0,1,-3],extent:12}},
    apply(o,t){gus.set({pose:o.gusPose||'stand',eyes:o.gusEyes||'angry',x:o.gusX??-1.6,z:o.gusZ??-2.6})}};
}
