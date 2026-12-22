// Set: Bahnhofsflur mit Stahltür, Hinterzimmer und Fallgitter (eigene Gestaltung, keine Marken). Wand bei z=0, Flur z 0..7, Zimmer z 0..-4.4.
// Türöffnung x -.65..65, Scharnier links, Tür schwingt ins Zimmer (-z). Gitterbogen bei x 2.6..4.4. Kamera meist im Flur (schaut -z) oder im Zimmer.
// Zustände (Sekunden ab Shotbeginn), Listen [[Sekunde,Wert],...] werden weich verbunden:
//   door:[[t,Grad]]  0 zu, 67 trifft den Zeh, 115 offen    lock:[[t,0|1]]  Lampe rot (1) oder grün (0)    gate:[[t,0..1]]  1 = zu
//   boots:{rot:[[t,Grad]],back:[[t,m]],wedge:true,ring:Sek}  Stiefel in Großaufnahme (Wachmann dann weglassen)   arc:Sek  Türweg am Boden
//   clock:[[t,Umdrehungen]]  Wanduhr    ruler:Sek  Lineal am Stiefel    panel:{...} siehe src/panel.js
import * as THREE from 'three';
import {box,cyl,sph,at,outline,paint,tex,rng,noAO} from '../common.js';
import {makePanel} from '../panel.js';
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ss=k=>k*k*(3-2*k);
const kf=(K,t,d=0)=>{if(!K||!K.length)return d;if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<=K[i][0])return K[i-1][1]+(K[i][1]-K[i-1][1])*ss((t-K[i-1][0])/Math.max(1e-4,K[i][0]-K[i-1][0]));return K.at(-1)[1]};
export function buildStation(scene,origin){const G=new THREE.Group();G.position.copy(origin);scene.add(G);const O=(m,s=1.04)=>outline(m,s,1,{boil:false});
  const tile=(c1,c2,n,sd)=>{const t=tex(1024,1024,(x,w,h)=>{const q=rng(sd),s=w/n;for(let a=0;a<n;a++)for(let b=0;b<n;b++){x.fillStyle=q()<.16?c2:c1;x.fillRect(a*s,b*s,s,s);x.fillStyle=`rgba(255,255,255,${q()*.09})`;x.fillRect(a*s,b*s,s,s);x.fillStyle='rgba(255,255,255,.16)';x.fillRect(a*s+5,b*s+5,s-10,5)}x.strokeStyle='rgba(20,18,40,.42)';x.lineWidth=5;for(let a=0;a<=n;a++){x.beginPath();x.moveTo(a*s,0);x.lineTo(a*s,h);x.moveTo(0,a*s);x.lineTo(w,a*s);x.stroke()}});t.wrapS=t.wrapT=THREE.RepeatWrapping;return t};
  const pl=(w,h,t,u,v,c='#fff')=>{const T=t.clone();T.repeat.set(u,v);T.needsUpdate=true;const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:T,color:c,roughness:.7,side:THREE.DoubleSide}));m.receiveShadow=true;return m};
  const fl=tile('#c9b79a','#a8927a',8,9001),wt=tile('#2f9c94','#237f7c',8,9002),wr=tile('#d98a4e','#c67440',8,9003);
  // Himmel hinter dem Glasdach
  const sk=new THREE.Mesh(new THREE.SphereGeometry(80,32,16),new THREE.MeshBasicMaterial({side:THREE.BackSide,fog:false,map:tex(512,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h*.55);g.addColorStop(0,'#3a2f78');g.addColorStop(.55,'#8a5aa8');g.addColorStop(1,'#ffb27a');x.fillStyle=g;x.fillRect(0,0,w,h)})}));sk.userData.noAO=true;G.add(sk);
  G.add(at(pl(26,8.4,fl,9,3),0,0,4,0,-Math.PI/2),at(pl(6.2,4.4,fl,2.4,1.7,'#e8b48a'),-.4,.004,-2.35,0,-Math.PI/2),at(pl(2.4,5,fl,1,2,'#8a86a8'),3.5,.004,-2.6,0,-Math.PI/2));
  // Wand mit Öffnungen
  const H=4.4,wall=new THREE.Group();G.add(wall);const seg=(x0,x1,y0,y1)=>{for(const[z,t]of[[.15,wt],[-.15,wr]]){const m=pl(x1-x0,y1-y0,t,(x1-x0)/2.2,(y1-y0)/2.2);at(m,(x0+x1)/2,(y0+y1)/2,z);wall.add(m)}const c=box(x1-x0,y1-y0,.28,paint('#1f5f66',{seed:9010}),{bevel:.01});at(c,(x0+x1)/2,(y0+y1)/2,0);wall.add(c)};
  seg(-13,-.65,0,H);seg(.65,2.6,0,H);seg(4.4,13,0,H);seg(-.65,.65,2.25,H);seg(2.6,4.4,2.9,H);
  const dk=paint('#22304a',{seed:9011}),or=paint('#ff8a2e',{seed:9012}),st=paint('#5f7486',{seed:9013}),st2=paint('#3d4d60',{seed:9014}),ye=paint('#ffc62e',{seed:9015}),wd=paint('#8a5a38',{seed:9016}),blk=paint('#241f2c',{seed:9017}),cr=paint('#f4e8d0',{seed:9018});
  for(const[a,b,c,d]of[[-.75,1.15,.2,2.4],[.75,1.15,.2,2.4],[0,2.35,1.7,.22]])G.add(O(at(box(c,d,.46,or,{bevel:.03}),a,b,0),1.03));
  for(const[a,b,c,d]of[[2.5,1.45,.22,2.95],[4.5,1.45,.22,2.95],[3.5,3,2.24,.24]])G.add(O(at(box(c,d,.5,dk,{bevel:.03}),a,b,0),1.03));
  for(const[a,b]of[[-13,-.85],[.85,2.4],[4.6,13]])G.add(at(box(b-a,.3,.08,dk,{bevel:.02}),(a+b)/2,.15,.2));G.add(at(box(26,.12,.1,or,{bevel:.02}),0,3.1,.2));
  for(const x of[-9.4,-5.4,7,11]){G.add(O(at(box(.5,H,.5,dk,{bevel:.05}),x,H/2,.3),1.02))}
  for(let x=-12;x<=12;x+=3){const b=cyl(.07,.07,9,st2,8);at(b,x,5.6,3.6,0,Math.PI/2);G.add(b)}for(const z of[0,3.5,7]){const b=cyl(.1,.1,26,st2,8);at(b,0,5.5,z,0,0,Math.PI/2);G.add(b)}
  // Rückwand des Flurs für Blicke aus dem Zimmer, mit Fenstern und Bank
  const bw=pl(26,H,wt,12,2,'#8fb0c0');at(bw,0,H/2,8.2,Math.PI);G.add(bw);for(const x of[-6,-2,2,6]){G.add(at(new THREE.Mesh(new THREE.PlaneGeometry(1.8,1.9),new THREE.MeshBasicMaterial({color:'#ffc98a'})),x,2.6,8.15,Math.PI));for(const k of[-.93,0,.93])G.add(at(box(.1,2,.1,dk),x+k,2.6,8.1))}
  // Bänke, Koffer, Plakate, Lampen
  for(const x of[-4.2,-7.6]){G.add(O(at(box(1.9,.12,.55,wd),x,.5,.62)),O(at(box(1.9,.5,.1,wd),x,.92,.38)));for(const k of[-.75,.75])G.add(at(box(.1,.5,.5,blk),x+k,.25,.62))}
  for(const[x,z,w,h,c]of[[-2.5,.75,.7,.5,'#c8463a'],[-2.35,.72,.5,.36,'#4f7fb0'],[6,.8,.8,.55,'#7a5a9a']]){const y=x===-2.35?.72:h/2;G.add(O(at(box(w,h,.32,paint(c,{seed:9020+w*10}),{bevel:.06}),x,y,z,.1)));G.add(at(box(.2,.05,.06,blk),x,y+h/2+.05,z))}
  const post=(x,y,w,h,f)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:tex(512,Math.round(512*h/w),f),roughness:.9}));at(m,x,y,.18);G.add(m)};
  post(-1.95,1.75,1,1.4,(x,w,h)=>{x.fillStyle='#ffd98a';x.fillRect(0,0,w,h);x.fillStyle='#d8412f';x.beginPath();x.arc(w/2,h*.4,w*.3,0,7);x.fill();x.fillStyle='#22304a';x.fillRect(w*.12,h*.75,w*.76,34);x.fillRect(w*.2,h*.86,w*.6,24);x.lineWidth=16;x.strokeStyle='#22304a';x.strokeRect(8,8,w-16,h-16)});
  post(1.65,1.75,.9,1.2,(x,w,h)=>{x.fillStyle='#f4e8d0';x.fillRect(0,0,w,h);x.fillStyle='#22304a';x.fillRect(0,0,w,h*.2);for(let i=0;i<7;i++){x.fillStyle=i%2?'#2f9c94':'#8a7a6a';x.fillRect(w*.1,h*(.27+i*.1),w*.55,18);x.fillRect(w*.75,h*(.27+i*.1),w*.15,18)}x.lineWidth=14;x.strokeStyle='#22304a';x.strokeRect(7,7,w-14,h-14)});
  const bulb=(x,y,z,c,I,D)=>{const m=sph(.13,new THREE.MeshBasicMaterial({color:c,toneMapped:false}));m.castShadow=false;at(m,x,y,z);m.userData.noAO=true;G.add(m);const l=new THREE.PointLight(c,I,D,1.5);l.position.set(x,y-.1,z);G.add(l);const h=new THREE.Mesh(new THREE.ConeGeometry(.34,.3,18,1,true),new THREE.MeshStandardMaterial({color:'#22304a',side:THREE.DoubleSide}));at(h,x,y+.14,z);G.add(h);return l};
  bulb(-1.95,3.0,.8,'#ffd9a0',5,6);bulb(1.65,3.0,.8,'#ffd9a0',5,6);bulb(.7,2.9,-2.4,'#ffbe70',13,8);bulb(3.5,2.5,-2.2,'#8aa8ff',6,6);
  // Zimmer
  for(const[w,x,z,r]of[[6.2,-.4,-4.5,0],[4.4,-3.5,-2.3,Math.PI/2],[4.4,2.55,-2.3,-Math.PI/2]])G.add(at(pl(w,H,wr,w/2.2,2),x,H/2,z,r));
  G.add(at(pl(5,H,wt,2,2,'#55608a'),3.8,H/2,-5));
  G.add(O(at(box(1.7,.1,.8,wd),1.2,.86,-3.8)),at(box(1.5,.8,.06,wd),1.2,.42,-3.5));{const m=O(at(box(.7,.55,.5,cr,{bevel:.06}),1.25,1.2,-3.9));G.add(m);const s=new THREE.Mesh(new THREE.PlaneGeometry(.54,.4),new THREE.MeshBasicMaterial({color:'#7dffb0',toneMapped:false}));at(s,1.25,1.21,-3.64);G.add(s)}
  for(const x of[-2.7,-1.95]){G.add(O(at(box(.68,2,.5,st2,{bevel:.04}),x,1,-4.15)));for(let k=0;k<4;k++)G.add(at(box(.4,.04,.03,blk),x,1.6+k*.09,-3.88));G.add(at(box(.05,.2,.05,ye),x+.22,1.05,-3.87))}
  // Tür
  const D=new THREE.Group();at(D,-.65,0,-.06);G.add(D);D.add(O(at(box(1.28,2.2,.1,st,{bevel:.03}),.645,1.11,0),1.025));for(const s of[-1,1]){for(const y of[.6,1.62])D.add(at(box(.94,y<1?.8:.72,.03,st2,{bevel:.012}),.645,y,s*.055));D.add(at(box(1.26,.16,.02,ye),.645,.12,s*.056));D.add(O(at(box(.2,.07,.07,ye,{bevel:.02}),1.08,1.08,s*.1),1.15))}
  const w2=new THREE.Mesh(new THREE.PlaneGeometry(.42,.2),new THREE.MeshBasicMaterial({color:'#1c2436',side:THREE.DoubleSide}));for(const s of[-1,1])D.add(at(w2.clone(),.645,1.72,s*.074));
  const lm=new THREE.MeshBasicMaterial({color:'#ff2f3f',toneMapped:false}),lb=sph(.13,lm);at(lb,0,2.66,.3);lb.userData.noAO=true;lb.castShadow=false;G.add(O(at(box(.56,.38,.16,blk,{bevel:.04}),0,2.66,.2)),lb);const ll=new THREE.PointLight('#ff2f3f',2.4,4,1.6);ll.position.set(0,2.6,.7);G.add(ll);
  // Uhr
  const ck=new THREE.Group();at(ck,0,3.62,.26);G.add(ck);{const r=cyl(.52,.52,.1,dk,32);at(r,0,0,0,0,Math.PI/2);ck.add(O(r,1.05));const f=cyl(.44,.44,.02,cr,32);at(f,0,0,.06,0,Math.PI/2);ck.add(f);for(let i=0;i<12;i++){const a=i/12*6.283;ck.add(at(box(.03,i%3?.05:.1,.02,blk),Math.sin(a)*.37,Math.cos(a)*.37,.08,0,0,-a))}}
  const hd=(l,w)=>{const g=new THREE.Group();g.add(at(box(w,l,.02,blk),0,l/2-.03,0));at(g,0,0,.1);ck.add(g);return g},hm=hd(.36,.04),hh=hd(.24,.055);
  // Fallgitter
  const gt=new THREE.Group();at(gt,3.5,0,.02);G.add(gt);for(let i=0;i<7;i++)gt.add(O(at(cyl(.045,.045,2.85,ye,10),-.81+i*.27,1.43,0),1.25));for(const y of[.35,1.4,2.5])gt.add(O(at(box(1.8,.1,.09,ye),0,y,0),1.03));
  // Stiefel mit Hosenbeinen, Schwerpunkt bei (-.05,-1.44), Zehen zum Flur (+z)
  const bt=new THREE.Group();at(bt,-.05,0,-1.44);G.add(bt);const navy=paint('#3c50a0',{seed:9030}),lea=paint('#6b4a5c',{seed:9031});for(const s of[-1,1]){const g=new THREE.Group();at(g,s*.13,0,0);bt.add(g);g.add(O(at(box(.19,.16,.42,lea,{bevel:.07}),0,.11,.1),1.09),at(box(.2,.05,.44,wd,{bevel:.02}),0,.03,.1),O(at(cyl(.1,.11,.32,lea,16),0,.3,-.03),1.1),O(at(cyl(.14,.13,.95,navy,16),0,.88,-.03),1.07));for(let k=0;k<3;k++)g.add(at(box(.13,.02,.02,cr),0,.2+k*.07,.09-k*.018))}
  const gl=(c,o)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,toneMapped:false,side:THREE.DoubleSide,depthWrite:false});
  const wg=new THREE.Mesh(new THREE.BufferGeometry(),gl('#ff3fa8',.75));wg.userData.noAO=true;G.add(wg);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.12,.015,10,40),gl('#ff3fa8',1));at(ring,-.18,.11,-1.17);ring.material.depthTest=false;ring.renderOrder=7;ring.userData.noAO=true;G.add(ring);
  const aw=new THREE.Mesh(new THREE.BufferGeometry(),gl('#ffd23f',.5));aw.userData.noAO=true;G.add(aw);const fan=(g,x,z,r0,r1,a0,a1,y)=>{const p=[],n=30;for(let i=0;i<n;i++){const u=a0+(a1-a0)*i/n,v=a0+(a1-a0)*(i+1)/n,P=(r,a)=>[x+Math.cos(a)*r,y,z-Math.sin(a)*r];p.push(...P(r0,u),...P(r1,u),...P(r1,v),...P(r0,u),...P(r1,v),...P(r0,v))}g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.computeBoundingSphere()};
  const ru=new THREE.Mesh(new THREE.PlaneGeometry(.62,.16),new THREE.MeshBasicMaterial({toneMapped:false,map:tex(1024,264,(x,w,h)=>{x.fillStyle='#ffd23f';x.fillRect(0,0,w,h);x.strokeStyle=x.fillStyle='#231a17';x.lineWidth=16;x.strokeRect(8,8,w-16,h-16);for(let i=1;i<20;i++)x.fillRect(i*w/20-4,0,9,i%5?70:130)})}));at(ru,.32,.02,-1.35,Math.PI/2);ru.rotation.set(-Math.PI/2,0,Math.PI/2);ru.userData.noAO=true;G.add(ru);
  const PN=makePanel(G);
  const L=e=>({center:[0,0,1],extent:e,dist:22,far:60,mapSize:4096});
  return{G,origin,outdoor:true,R:70,far:160,fog:{'exterior-sunny':[0x8a7ab0,30,90],'golden-hour':[0xd08a70,30,90],'blue-hour':[0x3a3a7a,26,80]},lighting:{'exterior-sunny':{toLight:[-.45,.75,.62],...L(11)},'golden-hour':{toLight:[-.55,.6,.6],...L(11)},'blue-hour':{toLight:[-.4,.8,.6],...L(11)}},
    apply(o,t,preset,cam,lt=0){D.rotation.y=kf(o.door,lt)*Math.PI/180;const k=o.lock?kf(o.lock,lt):1,c=k>.5?'#ff2f3f':'#4dff6a';lm.color.set(c);ll.color.set(c);gt.position.y=(1-kf(o.gate,lt,1))*2.75;
      const u=kf(o.clock,lt,.42)+t*.0006;hm.rotation.z=-u*12*6.283;hh.rotation.z=-u*6.283;
      const b=o.boots,r=b?kf(b.rot,lt)*Math.PI/180:0;bt.visible=!!b;if(b){bt.rotation.y=-r;bt.position.z=-1.44-kf(b.back,lt)}
      wg.visible=!!b&&!!b.wedge&&Math.abs(r)>.004;if(wg.visible)fan(wg.geometry,-.05,-1.44,.42,.82,-Math.PI/2-.0,-Math.PI/2-r,.03);
      ring.visible=!!b&&b.ring!=null&&lt>=b.ring;if(ring.visible)ring.quaternion.copy(cam.quaternion),ring.scale.setScalar(1+.14*Math.sin(t*9)+Math.max(0,1-(lt-b.ring)/.25)*1.5);
      const A=o.arc!=null?cl((lt-o.arc)/.5):0;aw.visible=A>0;if(A>0)fan(aw.geometry,-.65,-.06,1.12,1.3,0,ss(A)*2,.025);
      ru.visible=o.ruler!=null&&lt>=o.ruler;PN.set(o.panel,lt)}}}
