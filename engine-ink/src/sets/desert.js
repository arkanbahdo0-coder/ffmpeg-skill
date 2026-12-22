// Set: Wüstenstraße im Abendlicht (eigene Gestaltung, keine Marken) mit Strommasten, Tankstelle, Tafelbergen und Propellerflugzeugen.
// Straße entlang z (x -2..2), Kamera schaut meist nach -z. Masten bei x 3.6, z 12-14*i. Ortsschild bei (-3.1, -3.2).
// Zustände:
//   fly:[{path:[[x,y,z],...],at,dur,roll:[a,b],hide,scan:[t0,t1],spin}]  Flugzeug 0..2 fliegt eine weiche Kurve (Sekunden ab Shotbeginn, roll in Grad,
//        hide = verschwindet dann, scan = drei Prüfstrahlen von Rumpf und Flügelspitzen wachsen von t0 bis t1)
//   boom:[{at,pos,size}]  Lichtblitz und Trümmer; Feuer und Rauch dazu über das Shot-Feld "dust"
//   snap:{i,at,dir}  Mast i bricht ab Zeitpunkt at und kippt (dir 1 = +x)     tile:{x,z,at,s}  geprüftes Kartenfeld mit Haken
//   sign:false, wires:false  Ortsschild, Leitungen aus     peak:true  großer Felsen in der Flugbahn (8, -30)
import * as THREE from 'three';
import {box,cyl,sph,at,outline,paint,tex,rng,signTex,planeWith,glow,noAO} from '../common.js';
import {sky,ground,rock,bush} from './karoo.js';
import {saguaro} from './havasu.js';
const LIME='#8dff4a';const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));const ss=k=>k*k*(3-2*k);

export function propPlane(col='#2f7bff'){const g=new THREE.Group();const main=paint(col,{seed:6101,rough:.45}),cream=paint('#fff4de',{seed:6102,rough:.45}),dark=paint('#2a2a34',{seed:6103}),glass=paint('#9adcf5',{seed:6104,rough:.15}),O=(m,s=1.04)=>outline(m,s,1,{boil:false});
  const b=new THREE.Mesh(new THREE.LatheGeometry([[0,-2.5],[.12,-2.48],[.2,-1.8],[.42,-.6],[.52,.5],[.5,1.4],[.4,1.75],[0,1.78]].map(p=>new THREE.Vector2(...p)),24),cream);b.castShadow=true;b.rotation.x=Math.PI/2;g.add(O(b,1.06));
  const cowl=cyl(.44,.53,.62,main,24);at(cowl,0,0,1.42,0,Math.PI/2);g.add(O(cowl,1.07));
  const cab=box(.8,.6,1.25,glass,{bevel:.16});at(cab,0,.45,.35);g.add(O(cab,1.07));for(const z of [-.28,.35,.98])g.add(at(box(.83,.62,.07,cream,{bevel:.03}),0,.45,z));
  const wing=box(6,.13,1.0,main,{bevel:.06});at(wing,0,.8,.4);g.add(O(wing,1.02));for(const s of [-1,1]){g.add(at(box(.62,.15,1.03,cream,{bevel:.06}),s*2.45,.8,.4));const st=cyl(.035,.035,1.5,dark,8);at(st,s*.95,.3,.4,0,0,s*-.98);g.add(st)}
  const tl=box(2.1,.09,.55,main,{bevel:.04});at(tl,0,.12,-2.2);g.add(O(tl,1.04));const fin=box(.09,.95,.6,main,{bevel:.04});at(fin,0,.55,-2.25,0,-.25);g.add(O(fin,1.06));
  for(const s of [-1,1]){const leg=cyl(.04,.04,.6,dark,8);at(leg,s*.42,-.6,.7,0,0,s*.5);g.add(leg);const w=cyl(.2,.2,.14,dark,18);at(w,s*.58,-.86,.7,0,0,Math.PI/2);g.add(O(w,1.1))}
  for(const s of [-1,1])g.add(at(sph(.07,glow(s>0?'#48ff7a':'#ff4a3a',3)),s*3.02,.8,.4));
  const nose=new THREE.Mesh(new THREE.ConeGeometry(.17,.4,16),dark);at(nose,0,0,1.95,0,Math.PI/2);g.add(nose);
  const prop=new THREE.Group();prop.position.z=1.9;prop.add(box(2.1,.15,.05,dark,{bevel:.02}));const disc=new THREE.Mesh(new THREE.CircleGeometry(1.05,28),new THREE.MeshBasicMaterial({color:'#fff4de',transparent:true,opacity:.13,side:THREE.DoubleSide,depthWrite:false}));prop.add(noAO(disc));g.add(prop);
  // Prüfstrahlen: Rumpf und beide Flügelspitzen, wachsen nach vorn (+z)
  const scan=new THREE.Group();const bm=new THREE.MeshBasicMaterial({color:LIME,transparent:true,opacity:.95,toneMapped:false});const beams=[[0,0],[-3,.8],[3,.8]].map(([x,y])=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,1,10).rotateX(Math.PI/2).translate(0,0,.5),bm);m.position.set(x,y,x?.9:2.1);const e=new THREE.Mesh(new THREE.SphereGeometry(.24,14,10),bm);scan.add(m,e);return[m,e]});
  noAO(scan);g.add(scan);return{g,prop,scan(k,L=18){scan.visible=k>0;for(const[m,e]of beams){m.scale.z=Math.max(.01,L*k);e.position.set(m.position.x,m.position.y,m.position.z+L*k)}}}}

export function buildDesert(scene,origin,opts={}){const G=new THREE.Group();G.position.copy(origin);scene.add(G);const r=rng(6100);
  sky(G,{golden:true,seed:6110,R:110});ground(G,{w:200,d:200,base:'#e0975a',seed:6111,P:14});
  const at_=tex(256,4096,(x,w,h)=>{x.fillStyle='#5b5260';x.fillRect(0,0,w,h);const q=rng(6112);for(let i=0;i<5200;i++){x.fillStyle=q()<.5?'rgba(255,220,190,.10)':'rgba(20,12,24,.16)';x.fillRect(q()*w,q()*h,2+q()*5,2+q()*9)}
    x.fillStyle='#ffc93a';for(let i=0;i<h;i+=256)x.fillRect(w/2-5,i,10,150);x.fillStyle='#f6ead4';x.fillRect(12,0,8,h);x.fillRect(w-20,0,8,h);
    x.strokeStyle='rgba(26,16,24,.7)';x.lineWidth=2.5;for(let i=0;i<46;i++){let px=q()*w,py=q()*h;x.beginPath();x.moveTo(px,py);for(let k=0;k<5;k++){px+=(q()-.5)*60;py+=(q()-.5)*46;x.lineTo(px,py)}x.stroke()}});
  at_.wrapT=THREE.RepeatWrapping;at_.repeat.set(1,2.2);const road=new THREE.Mesh(new THREE.PlaneGeometry(4,180),new THREE.MeshStandardMaterial({map:at_,roughness:.9}));road.rotation.x=-Math.PI/2;road.position.y=.015;road.receiveShadow=true;G.add(road);
  // Tafelberge
  for(const [x,z,w,h,d,k] of [[-34,-62,26,19,14,'mesa'],[30,-70,22,24,14,'mesa'],[-14,-84,20,13,10,'mesa'],[13,-88,14,17,9,'spire'],[50,-40,18,15,14,'mesa'],[-52,-30,18,17,14,'mesa'],[-46,20,16,13,14,'mesa'],[48,18,16,16,14,'mesa'],[0,84,60,14,12,'wall']])rock(G,x,z,{w,h,d,kind:k,seed:6120+x});
  const peak=new THREE.Group();G.add(peak);rock(peak,8,-30,{w:13,h:19,d:9,kind:'spire',seed:6150,outlineIt:true});
  // Bewuchs und Steine
  for(const [x,z,h] of [[-6.4,-9,3.6],[7.6,-13,4.2],[-10.5,-21,4.4],[11,-24,3.8],[-7.5,4,3.1],[8.4,3,3.4],[-15,-33,4.5],[6.6,-40,4]])saguaro(G,x,z,h,6160+Math.round(x*7));
  for(let i=0;i<46;i++){const sd=r()<.5?-1:1;bush(G,sd*(3+r()*17),14-r()*60,.5+r()*.7,6200+i)}
  const stone=paint('#b8643e',{seed:6170});for(let i=0;i<70;i++){const sd=r()<.5?-1:1,s=.08+r()*.24;const m=new THREE.Mesh(new THREE.DodecahedronGeometry(s,0),stone);m.castShadow=m.receiveShadow=true;at(m,sd*(2.4+r()*10),s*.5,10-r()*40,r()*6,r()*6);G.add(m)}
  // Strommasten mit durchhängenden Leitungen
  const wood=paint('#7a4c30',{seed:6180}),iso=paint('#dff0ea',{seed:6181}),PX=3.6,PH=7.4,PZ=i=>12-14*i;const POLES=[];
  for(let i=0;i<8;i++){const p=new THREE.Group();const base=cyl(.13,.15,1.7,wood,12);base.position.y=.85;p.add(outline(base,1.25,1,{boil:false}));const top=new THREE.Group();top.position.y=1.7;const tr=cyl(.1,.13,PH-1.7,wood,12);tr.position.y=(PH-1.7)/2;top.add(outline(tr,1.25,1,{boil:false}));
    for(const y of [PH-2.2,PH-3.1])top.add(outline(at(box(2.1,.14,.14,wood,{bevel:.02}),0,y,0),1.06,1,{boil:false}));for(const x of [-.9,-.45,.45,.9])top.add(at(cyl(.05,.07,.2,iso,8),x,PH-2.05,0));p.add(top);p.position.set(PX,0,PZ(i));G.add(p);POLES.push(top)}
  const wireM=new THREE.MeshBasicMaterial({color:'#2a1c22'});const WIRES=[];for(let i=0;i<7;i++){const g=new THREE.Group();for(const x of [-.9,.9]){const c=new THREE.CatmullRomCurve3([0,.25,.5,.75,1].map(k=>new THREE.Vector3(PX+x,PH-.25-3.2*k*(1-k),PZ(i)+(PZ(i+1)-PZ(i))*k)));g.add(new THREE.Mesh(new THREE.TubeGeometry(c,18,.022,5),wireM))}noAO(g);G.add(g);WIRES.push(g)}
  // Tankstelle links hinten
  const st=new THREE.Group();st.position.set(-9,0,-15);st.rotation.y=.5;G.add(st);const wall=paint('#f3dfb8',{seed:6190}),red=paint('#8a3f8f',{seed:6191}),dk=paint('#3a2c38',{seed:6192});
  st.add(outline(at(box(5.4,2.8,3.4,wall,{bevel:.05}),0,1.4,-1.8),1.012,1,{boil:false}),at(box(5.8,.35,3.8,red),0,2.95,-1.8),at(box(1,2,.1,dk),-1.7,1,-.06),at(box(2.4,1.1,.1,paint('#ffd98a',{seed:6193})),.9,1.45,-.06),at(box(5.6,.22,3.4,red),0,3.2,2));
  for(const x of [-2.4,2.4])st.add(at(cyl(.09,.09,3.2,wall,10),x,1.6,3.3));for(const x of [-.9,.9]){st.add(outline(at(box(.6,1.5,.45,red),x,.75,2.2),1.05,1,{boil:false}),at(box(.42,.36,.05,wall),x,1.15,2.45))}
  st.add(noAO(at(planeWith(signTex([['GAS & SNACKS',150,.46,900]],{bg:'#8a3f8f',fg:'#fff0cc',accent:null,w:1400,h:300}),4.4,.94,{emissive:.25}),0,3.5,3.75)));
  // Ortsschild
  const sg=new THREE.Group();sg.position.set(-3.1,0,-3.2);sg.rotation.y=.3;G.add(sg);for(const x of [-.75,.75])sg.add(at(cyl(.05,.05,2.5,dk,8),x,1.25,-.05));sg.add(outline(at(box(2.3,1.05,.07,paint('#1d6b45',{seed:6194}),{bevel:.03}),0,2.05,0),1.03,1,{boil:false}));
  sg.add(noAO(at(planeWith(signTex([['SAN',230,.29,900],['ANDREAS',230,.71,900]],{bg:'#1d6b45',fg:'#fff8e6',accent:null,w:1100,h:500}),2.18,.98,{emissive:.3}),0,2.05,.045)));
  // Geprüftes Kartenfeld
  const tt=tex(512,512,(x,w,h)=>{x.clearRect(0,0,w,h);x.fillStyle='rgba(141,255,74,.30)';x.fillRect(0,0,w,h);x.strokeStyle=LIME;x.lineWidth=22;x.strokeRect(11,11,w-22,h-22);x.lineWidth=5;for(let k=1;k<6;k++){x.beginPath();x.moveTo(k*w/6,0);x.lineTo(k*w/6,h);x.moveTo(0,k*h/6);x.lineTo(w,k*h/6);x.stroke()}
    x.lineCap=x.lineJoin='round';for(const[c,l]of[['#1c1614',92],['#ffffff',56]]){x.strokeStyle=c;x.lineWidth=l;x.beginPath();x.moveTo(130,270);x.lineTo(225,365);x.lineTo(390,155);x.stroke()}});
  const tile=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:tt,transparent:true,depthWrite:false,toneMapped:false}));tile.rotation.x=-Math.PI/2;tile.userData.noAO=true;G.add(tile);
  // Flugzeuge, Blitz, Trümmer
  const PL=['#7a3ff2','#7a3ff2','#7a3ff2'].map(c=>{const p=propPlane(c);G.add(p.g);return p});
  const BM=[0,1].map(()=>{const g=new THREE.Group();const m=new THREE.MeshBasicMaterial({color:'#fff2c0',transparent:true,toneMapped:false,depthWrite:false});const f=new THREE.Mesh(new THREE.IcosahedronGeometry(1,2),m);f.userData.noAO=true;g.add(f);const L=new THREE.PointLight('#ff8a30',0,30,1.4);g.add(L);
    const bits=[];for(let i=0;i<16;i++){const b=outline(box(.16+r()*.4,.07,.12+r()*.3,paint(i%3?'#7a3ff2':'#2a2a34',{seed:6195+i%3}),{bevel:.01}),1.15,1,{boil:false});g.add(b);const a=r()*6.283;bits.push({b,v:[Math.cos(a)*(2+r()*4),4+r()*5,Math.sin(a)*(2+r()*3)],w:3+r()*9})}G.add(g);return{g,f,m,L,bits}});
  const crv=new Map(),V=new THREE.Vector3();
  return{G,origin,outdoor:true,R:100,far:260,fog:{'exterior-sunny':[0xe8a48c,55,230],'golden-hour':[0xf3a878,45,190],'hot-noon':[0xffd9a8,60,220]},
    lighting:{'exterior-sunny':{toLight:[-.62,.7,.55],center:[0,0,-4],extent:17,dist:40,far:90,mapSize:4096},'golden-hour':{toLight:[-.62,.62,.62],center:[0,0,-4],extent:17,dist:40,far:90,mapSize:4096,keyI:3.6},'hot-noon':{toLight:[-.5,.8,.5],center:[0,0,-4],extent:17,dist:40,far:90,mapSize:4096}},
    apply(o,t,preset,cam,lt=0){sg.visible=o.sign!==false;peak.visible=!!o.peak;
      PL.forEach((p,i)=>{const f=(o.fly||[])[i];p.g.visible=!!f&&lt>=(f.at||0)-1e-4&&!(f.hide!=null&&lt>=f.hide);if(!p.g.visible)return;
        let c=crv.get(f);if(!c){c=new THREE.CatmullRomCurve3(f.path.map(q=>new THREE.Vector3(...q)));crv.set(f,c)}
        const k=cl((lt-(f.at||0))/f.dur);c.getPoint(k,p.g.position);c.getTangent(Math.min(.999,k),V);p.g.up.set(0,1,0);p.g.lookAt(V.add(p.g.position).add(origin));const ro=f.roll||[0,0];p.g.rotateZ((ro[0]+(ro[1]-ro[0])*ss(k)+(f.wob??2.5)*Math.sin(t*5.3+i))*Math.PI/180);
        p.prop.rotation.z=t*47;p.scan(f.scan?ss(cl((lt-f.scan[0])/(f.scan[1]-f.scan[0]))):0,f.scanL)});
      POLES.forEach((p,i)=>{const s=o.snap&&o.snap.i===i?Math.max(0,lt-o.snap.at):0;const a=Math.min(1.72,s*s*2.6);p.rotation.z=-(o.snap?.dir||1)*a;p.position.y=1.7});
      WIRES.forEach((w,i)=>w.visible=o.wires!==false&&!(o.snap&&lt>=o.snap.at&&(i===o.snap.i||i===o.snap.i-1)));
      const T=o.tile,tk=T?cl((lt-(T.at||0))/.25):0;tile.visible=tk>0;if(T){const s=(T.s||6)*(1+.25*Math.sin(tk*Math.PI))*ss(tk);tile.position.set(T.x,.06,T.z);tile.scale.set(s,s,1)}
      BM.forEach((b,i)=>{const e=(o.boom||[])[i],q=e?lt-e.at:-1;b.g.visible=q>=0;b.L.intensity=q>=0?260*Math.exp(-q*4):0;if(q<0)return;b.g.position.set(...e.pos);const z=e.size||1.6;
        b.f.visible=q<.2;b.f.scale.setScalar(z*(.5+q*6));b.m.opacity=cl(1-q/.2);
        for(const h of b.bits){const y=h.v[1]*q-4.9*q*q;h.b.position.set(h.v[0]*q,Math.max(.06-e.pos[1],y),h.v[2]*q);h.b.rotation.set(h.w*q,h.w*q*.7,0)}})}}}
