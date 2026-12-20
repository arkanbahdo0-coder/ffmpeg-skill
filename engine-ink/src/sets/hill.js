// Set: Hügel über Thistlebrook (Fiktion, The Bear Who Guarded the Honey). Wiese mit Blumen und Gras, Höhle, Weg, Zaun,
// Bäume und Büsche, kleines Dorf in der Ferne, heller Himmel mit Sonne. Gus steht vor der Höhle (billboard, src/bear.js).
// Zustände: gusPose, gusEyes, gusX, gusZ (Gus-Position und -Haltung)
import * as THREE from 'three';
import {box,cyl,sph,at,outline,paint,tex,rng,noAO} from '../common.js';
import {makeBear} from '../bear.js';

const PAL=['#ff6fa8','#ffd23f','#ffffff','#b28cff','#ff9f43','#54c6ff'];
const GREENS=['#3f9e4a','#4cae52','#5fc25a','#2f8a43','#7bd36b'];
const cone=(r,h,col)=>{const m=new THREE.Mesh(new THREE.ConeGeometry(r,h,8),new THREE.MeshStandardMaterial({color:col,roughness:.9}));return m};

export function buildHill(scene,origin){
  const G=new THREE.Group();G.position.copy(origin);scene.add(G);const r=rng(9100);
  // Himmel: Verlauf, Wolken, Sonne
  const sky=new THREE.Mesh(new THREE.SphereGeometry(60,24,12),new THREE.MeshBasicMaterial({side:THREE.BackSide,fog:false,map:tex(512,256,(x,w,h)=>{
    const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#3aa8ff');g.addColorStop(.6,'#bfe9ff');g.addColorStop(1,'#eaffd8');x.fillStyle=g;x.fillRect(0,0,w,h);
    x.fillStyle='#fff';for(const [cx,cy] of [[120,60],[360,40],[260,110]]){for(let k=0;k<4;k++){x.beginPath();x.ellipse(cx+k*22-30,cy+(k%2)*6,30,16,0,0,7);x.fill()}}})}));
  G.add(sky);
  const sun=new THREE.Mesh(new THREE.CircleGeometry(2.2,32),new THREE.MeshBasicMaterial({color:'#fff6b0',fog:false}));sun.position.set(-12,16,-30);sun.lookAt(0,0,0);G.add(sun);
  // Boden: Wiese mit Textur, dunkler Waldrand
  const ground=new THREE.Mesh(new THREE.PlaneGeometry(60,60),paint('#6fb84f',{seed:9101}));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;G.add(ground);
  // Unregelmäßige Hügel (Kuppen mit Zacken, kein Kugelsegment) und Bergkette hinten, flach schattiert
  const jag=(geo,amp,seed)=>{const q=rng(seed),P=geo.attributes.position;const ph=[q()*6,q()*6,q()*6];
    for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i);const n=1+amp*(Math.sin(x*.9+ph[0])*.5+Math.sin(z*1.3+ph[1])*.3+Math.sin((x+z)*2.7+ph[2])*.2);
      P.setY(i,y*n);P.setX(i,x*(1+amp*.25*Math.sin(z*1.7+ph[1])));}
    geo.computeVertexNormals();return geo};
  for(const [x,z,rr,col,sd] of [[0,-17,10,'#4caf50',9120],[-9,-14,7,'#66c95a',9121],[10,-15,8,'#3f9e4a',9122],[-22,-22,12,'#3c8f47',9123],[24,-24,13,'#43a34f',9124]]){
    const h=new THREE.Mesh(jag(new THREE.SphereGeometry(rr,40,18,0,Math.PI*2,0,Math.PI/2),.22,sd),new THREE.MeshStandardMaterial({color:col,roughness:.9,flatShading:true}));h.position.set(x,0,z);h.scale.y=.55;G.add(h)}
  for(let i=0;i<3;i++){const w=60/3;const m=new THREE.Mesh(jag(new THREE.ConeGeometry(9+r()*5,18+r()*10,5,1,false),.12,9200+i),new THREE.MeshStandardMaterial({color:['#7fb3c9','#6fa3bd','#8ec2d6'][i],roughness:1,flatShading:true}));m.position.set(-20+i*20+r()*4,0,-40-r()*4);G.add(m)}
  // Höhle und Felsen
  const cave=new THREE.Mesh(new THREE.CircleGeometry(1.1,24,0,Math.PI),new THREE.MeshBasicMaterial({color:'#3a2616'}));cave.position.set(-1.6,1.0,-5.0);G.add(noAO(cave));
  const rock=box(3.4,2.0,1.6,paint('#9a8f85',{seed:9102}),{bevel:.2});at(rock,-1.6,.9,-5.5);G.add(outline(rock,1.02,.85,{boil:false}));
  for(let i=0;i<12;i++){const s=0.18+r()*.35;const k=sph(s,paint(['#9a8f85','#8a8078','#b0a79d'][i%3],{seed:9200+i}));at(k,-7+r()*14,s*.5,-3+r()*3-(i%2)*2);G.add(k)}
  // Weg von der Höhle zur Hütte, mit Steinen
  const path=new THREE.Mesh(new THREE.PlaneGeometry(1.6,14),new THREE.MeshStandardMaterial({color:'#e9c27a',roughness:1}));path.rotation.x=-Math.PI/2;path.position.set(2.5,.01,-.5);G.add(path);
  for(let i=0;i<22;i++){const st=sph(.09+r()*.05,paint('#c9b08a',{seed:9300+i}));st.scale.set(1.3,.5,1);at(st,1.8+r()*1.4,.02,-6+i*.6+r()*.2);G.add(st)}
  // Zaun entlang des Wegs
  for(let i=0;i<12;i++){const p=cyl(.04,.05,.9,paint('#8a5a34',{seed:9400+i}),6);at(p,4.1,.45,-6+i*.85);G.add(p);if(i<11){const rl=box(.05,.06,.8,paint('#a8733f',{seed:9420+i}));at(rl,4.1,.7,-5.6+i*.85);G.add(rl)}}
  // Wegweiser
  const post=cyl(.05,.05,1.6,paint('#7a4f2a',{seed:9500}),8);at(post,.8,.8,-2.2);G.add(post);
  const sign=box(.7,.22,.04,paint('#f5e6c8',{seed:9501}));at(sign,.8,1.45,-2.2);G.add(outline(sign,1.02,.85,{boil:false}));
  // Bäume: unterschiedlich groß, Stamm plus zwei Kronen
  for(let i=0;i<18;i++){const x=-9+r()*18,z=-4-r()*6;if(Math.abs(x+1.6)<2.6&&z<-3.5)continue;const sc=.8+r()*.7;
    const tr=cyl(.12*sc,.16*sc,1.0*sc,paint('#7a4f2a',{seed:9110+i}),8);at(tr,x,.5*sc,z);G.add(tr);
    const c1=cone(.7*sc,1.9*sc,['#2e8b57','#3aa76d','#4cc27a'][i%3]);c1.position.set(x,1.8*sc,z);G.add(outline(c1,1.02,.85,{boil:false}));
    const c2=cone(.5*sc,1.2*sc,['#2e8b57','#3aa76d','#4cc27a'][(i+1)%3]);c2.position.set(x,2.7*sc,z);G.add(c2)}
  // Büsche und Gras
  for(let i=0;i<16;i++){const b=sph(.3+r()*.25,paint(GREENS[i%5],{seed:9600+i}));at(b,-8+r()*16,.25,-2.5+r()*5);G.add(outline(b,1.02,.85,{boil:false}))}
  for(let i=0;i<420;i++){const t=cone(.03+r()*.025,.2+r()*.45,GREENS[i%5]);t.position.set(-8+r()*16,.1,-1.5+r()*9);G.add(t)}
  for(let i=0;i<34;i++){const x=-12+r()*24,z=-9+r()*5;const sc=.7+r()*.9;const tr=cyl(.1*sc,.14*sc,.9*sc,paint('#6b4423',{seed:9800+i}),6);at(tr,x,.45*sc,z);G.add(tr);
    const c=cone(.6*sc,1.8*sc,GREENS[(i+2)%5]);c.position.set(x,1.7*sc,z);G.add(outline(c,1.02,.85,{boil:false}))}
  for(let i=0;i<10;i++){const b=sph(.12,paint(['#9a8f85','#7d766f'][i%2],{seed:9850+i}));b.scale.set(1.4,.8,1);at(b,-6+r()*12,.06,2+r()*5);G.add(b)}
  // Blumen: kleine bunte Kugeln auf dem Gras
  for(let i=0;i<150;i++){const f=sph(.045,new THREE.MeshStandardMaterial({color:PAL[i%PAL.length],roughness:.7}));f.position.set(-7+r()*14,.06,-2+r()*8);G.add(f)}
  // Dorf in der Ferne: Häuser mit Giebeldach
  const HC=['#ffb3a7','#ffe08a','#a7d8ff','#c3f0a8','#ffd1ff'];
  for(let i=0;i<6;i++){const x=-8+i*3.2+r()*.8,z=-11-r()*2;const hb=box(1.6,1.0,1.4,paint(HC[i%5],{seed:9700+i}));at(hb,x,.5,z);G.add(outline(hb,1.02,.85,{boil:false}));
    const rf=new THREE.Mesh(new THREE.ConeGeometry(1.2,.8,4),new THREE.MeshStandardMaterial({color:'#c0442b',roughness:.8}));rf.rotation.y=Math.PI/4;rf.position.set(x,1.4,z);G.add(rf)}
  // Vögel: V-Formen, ziehen langsam über den Himmel und flattern
  const birds=[];for(let i=0;i<7;i++){const bg=new THREE.Group();const wm=new THREE.MeshBasicMaterial({color:'#2a2a2a'});
    for(const sd of [-1,1]){const wg=box(.5,.04,.04,wm);wg.position.set(sd*.25,0,0);wg.rotation.z=sd*.35;bg.add(wg)}
    bg.position.set(-14+r()*28,7+r()*6,-18-r()*10);bg.scale.setScalar(.8+r()*.6);G.add(bg);birds.push({bg,ph:r()*6,x0:bg.position.x})}
  // Gus vor der Höhle
  const gus=makeBear(G,{x:-1.6,z:-2.6,s:1.1,pose:'stand',eyes:'angry'});
  return {G,origin,outdoor:true,
    lighting:{'toy-day':{toLight:[.45,.9,.4],center:[0,1,-3],extent:12}},
    apply(o,t){gus.set({pose:o.gusPose||'stand',eyes:o.gusEyes||'angry',x:o.gusX??-1.6,z:o.gusZ??-2.6,t});
      for(const b of birds){b.bg.position.x=b.x0+Math.sin(t*.2+b.ph)*2;b.bg.rotation.z=Math.sin(t*7+b.ph)*.25}}};
}
