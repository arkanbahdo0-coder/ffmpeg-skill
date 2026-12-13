// Set: Wohnzimmer in Adelaide am Geburtstag der Tochter (eigene Gestaltung). Pastell-Mint-Tapete mit Blümchen, Wimpelkette,
// Banner HAPPY BIRTHDAY, Tisch mit Torte (3 Kerzen), Geschenke, Luftballons, Sofa, Fenster mit Sonnengarten, Haustür rechts.
// Zustände: door (0..1 Haustür öffnet), candles (true = Flammen an), confetti (0..1 fällt)
import * as THREE from 'three';
import {box,cyl,sph,at,outline,paint,tex,rng,dabs,glow,noAO,room,wallTex,planksTex,frame} from '../common.js';
export const R={x0:-2.6,x1:2.6,z0:-2.0,z1:2.8,h:2.7};
export const TABLE={x:-.2,y:.72,z:-.6};
export const DOOR={x:R.x1,z:.9};

export function buildHome(scene,origin){
  const G=new THREE.Group();G.position.copy(origin);scene.add(G);const r=rng(5500);
  const wall=new THREE.MeshStandardMaterial({map:wallTex(R.x1-R.x0,R.h,5501,{top:'#d8f4e6',bottom:'#ff9fb4',band:.9,bricks:false,pattern:'damask'}),roughness:.9});
  const wallS=new THREE.MeshStandardMaterial({map:wallTex(R.z1-R.z0,R.h,5502,{top:'#d8f4e6',bottom:'#ff9fb4',band:.9,bricks:false,pattern:'damask'}),roughness:.9});
  const floor=new THREE.MeshStandardMaterial({map:planksTex(R.x1-R.x0,R.z1-R.z0,5503,{base:'#c98a52'}),roughness:.8});
  room(G,R,{wallMat:k=>k==='B'?wall:wallS,floorMat:floor,ceilMat:paint('#fbf4e2',{seed:5504}),holes:{B:[{a0:-2.2,a1:-.9,y0:.9,y1:2.1}],R:[{a0:DOOR.z-.5,a1:DOOR.z+.5,y0:0,y1:2.1}]}});
  // Fenster hinten links: Garten in der Sonne
  const gard=new THREE.Mesh(new THREE.PlaneGeometry(1.5,1.4),new THREE.MeshBasicMaterial({map:tex(512,480,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#6fb0ff');g.addColorStop(.6,'#cfe8ff');g.addColorStop(.61,'#7fc25a');g.addColorStop(1,'#5a9a3a');x.fillStyle=g;x.fillRect(0,0,w,h);
    x.fillStyle='#fff';for(const [cx,cy] of [[120,80],[380,120]]){for(let k=0;k<5;k++){x.beginPath();x.ellipse(cx+k*22-40,cy+(k%2)*8,34,20,0,0,7);x.fill()}}
    x.fillStyle='#3d6b45';x.beginPath();x.arc(400,270,90,0,7);x.fill();x.fillStyle='#6b4a2e';x.fillRect(390,300,20,120);x.fillStyle='#ffd23f';for(let i=0;i<12;i++){x.beginPath();x.arc(30+i*40,400+(i%3)*14,8,0,7);x.fill()}
    x.strokeStyle='#f4efe6';x.lineWidth=10;for(let i=0;i<w;i+=40){x.beginPath();x.moveTo(i,h*.72);x.lineTo(i,h*.9);x.stroke()}x.fillStyle='#f4efe6';x.fillRect(0,h*.75,w,8)}),fog:false}));
  gard.position.set(-1.55,1.5,R.z0-.2);G.add(noAO(gard));
  const wf=paint('#f4efe6',{seed:5505});for(const [w,h,x,y] of [[1.4,.08,-1.55,.9],[1.4,.08,-1.55,2.1],[.08,1.28,-2.2,1.5],[.08,1.28,-.9,1.5],[.06,1.2,-1.55,1.5],[1.3,.05,-1.55,1.5]]){const b=box(w,h,.1,wf,{bevel:.01});at(b,x,y,R.z0+.02);G.add(b)}
  // Haustür rechts (Pivot)
  const doorP=new THREE.Group();doorP.position.set(DOOR.x-.03,0,DOOR.z-.5);G.add(doorP);const dm=box(.06,2.1,1.0,paint('#2f6fd8',{seed:5506}),{bevel:.02});dm.position.set(0,1.05,.5);doorP.add(outline(dm,1.02,.85,{boil:false}));
  const knob=sph(.04,paint('#e0b04a',{seed:5507,metal:.6,rough:.25}));knob.position.set(-.05,1.0,.88);doorP.add(knob);
  const outside=new THREE.Mesh(new THREE.PlaneGeometry(1.0,2.1),new THREE.MeshBasicMaterial({color:'#fff2c8',fog:false}));outside.rotation.y=-Math.PI/2;outside.position.set(DOOR.x+.2,1.05,DOOR.z);G.add(noAO(outside));
  // Wimpelkette + Banner
  const cols=['#ff5d8f','#ffd23f','#2fb5a6','#2f6fd8','#ff8a3d'];
  for(let k=0;k<2;k++){const z=R.z0+.05,y0=R.h-.25;for(let i=0;i<14;i++){const f=new THREE.Mesh(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-.12,0,0),new THREE.Vector3(.12,0,0),new THREE.Vector3(0,-.28,0)]),new THREE.MeshStandardMaterial({color:cols[i%5],side:THREE.DoubleSide,roughness:.8}));
    const u=i/13;const x=R.x0+.3+u*(R.x1-R.x0-.6);const sag=Math.sin(u*Math.PI)*.25;f.position.set(x,y0-sag-k*.0,z+k*1.8);if(k===1){f.position.set(R.x0+.03,y0-sag,R.z0+.3+u*(R.z1-R.z0-.6));f.rotation.y=Math.PI/2}G.add(noAO(f))}}
  const ban=new THREE.Mesh(new THREE.PlaneGeometry(2.4,.5),new THREE.MeshStandardMaterial({map:tex(1200,250,(x,w,h)=>{x.clearRect(0,0,w,h);x.textAlign='center';x.textBaseline='middle';x.font='900 130px Poppins';const t='HAPPY BIRTHDAY';
    let px=60;for(let i=0;i<t.length;i++){const c=t[i];const cw=x.measureText(c).width;if(c!==' '){x.lineWidth=14;x.strokeStyle='#231a17';x.strokeText(c,px+cw/2,h/2+(i%2?-8:8));x.fillStyle=cols[i%5];x.fillText(c,px+cw/2,h/2+(i%2?-8:8))}px+=cw+4}}),transparent:true,roughness:.8}));
  ban.position.set(.75,1.72,R.z0+.03);G.add(noAO(ban));
  // Tisch mit Torte, Geschenken, Tellern
  const tbl=new THREE.Group();const top=cyl(.75,.75,.05,paint('#f4efe6',{seed:5508}),28);top.position.y=TABLE.y;tbl.add(outline(top,1.02,.85,{boil:false}));const cloth=cyl(.78,.82,.25,paint('#ff8fa8',{seed:5509}),28,{open:true});cloth.position.y=TABLE.y-.12;tbl.add(cloth);
  const leg=cyl(.06,.1,TABLE.y,paint('#8a5a33',{seed:5510}),10);leg.position.y=TABLE.y/2;tbl.add(leg);at(tbl,TABLE.x,0,TABLE.z);G.add(tbl);
  const cake=new THREE.Group();const c1=cyl(.26,.26,.2,paint('#fbf4e2',{seed:5511}),28);c1.position.y=.1;cake.add(outline(c1,1.03,.85,{boil:false}));const c2=cyl(.27,.27,.05,paint('#ff5d8f',{seed:5512}),28);c2.position.y=.2;cake.add(c2);
  for(let i=0;i<12;i++){const a=i/12*6.28;const d=sph(.03,paint(cols[i%5],{seed:5513}));d.position.set(Math.cos(a)*.27,.15,Math.sin(a)*.27);cake.add(d)}
  const flames=[];for(let i=0;i<3;i++){const cx=(i-1)*.1;const cd=cyl(.012,.012,.12,paint(cols[i],{seed:5514+i}),6);cd.position.set(cx,.28,0);cake.add(cd);const fl=new THREE.Mesh(new THREE.SphereGeometry(.025,12,8),new THREE.MeshBasicMaterial({color:'#ff9a1a'}));fl.scale.y=1.7;const fi=new THREE.Mesh(new THREE.SphereGeometry(.013,10,6),new THREE.MeshBasicMaterial({color:'#fff0a0'}));fi.position.y=-.006;fl.add(fi);fl.position.set(cx,.37,0);cake.add(noAO(fl));flames.push(fl)}
  cake.position.set(TABLE.x,TABLE.y+.025,TABLE.z+.05);G.add(cake);
  for(let i=0;i<4;i++){const a=i/4*6.28+.4;const pl=cyl(.1,.1,.012,paint('#f4efe6',{seed:5520}),16);pl.position.set(TABLE.x+Math.cos(a)*.52,TABLE.y+.03,TABLE.z+Math.sin(a)*.52);G.add(pl)}
  for(let i=0;i<4;i++){const s=.25+r()*.15;const gft=box(s,s*.8,s,paint(cols[(i+2)%5],{seed:5530+i}),{bevel:.02});at(gft,1.0+(i%2)*.4,s*.4,-1.5+Math.floor(i/2)*.45,r());G.add(outline(gft,1.03,.85,{boil:false}));
    const rb=box(s*1.02,s*.82,.04,paint('#f4efe6',{seed:5540}),{bevel:.005});at(rb,gft.position.x,gft.position.y,gft.position.z,gft.rotation.y);G.add(rb)}
  // Ballons
  const balls=[];for(let i=0;i<6;i++){const b=sph(.18,paint(cols[i%5],{seed:5550+i,rough:.3}));b.scale.y=1.2;const bx=-2.3+(i%3)*.3+(i>2?3.8:0),bz=-1.6+(i%2)*.3;at(b,bx,1.9+(r()-.5)*.3,bz);G.add(outline(b,1.03,.85,{boil:false}));
    const st=cyl(.003,.003,1.4,paint('#f4efe6',{seed:5560}),3);at(st,bx,1.1,bz);G.add(st);balls.push(b)}
  // Sofa links
  const sofa=new THREE.Group();const sm=paint('#e8a43a',{seed:5570});const sb=box(.9,.45,1.9,sm,{bevel:.1});sb.position.y=.3;sofa.add(outline(sb,1.02,.85,{boil:false}));const sk=box(.25,.5,1.9,sm,{bevel:.1});sk.position.set(-.35,.7,0);sofa.add(sk);
  for(const s of [-1,1]){const arm=box(.9,.3,.22,sm,{bevel:.08});arm.position.set(0,.55,s*.88);sofa.add(arm)}const cu=box(.3,.3,.3,paint('#2fb5a6',{seed:5571}),{bevel:.1});cu.position.set(-.15,.65,.5);cu.rotation.z=.2;sofa.add(cu);
  at(sofa,R.x0+.5,0,.6);G.add(sofa);
  // Bild an der Wand: Papa mit Speer (eigene Zeichnung)
  frame(G,.5,.6,(x,w,h)=>{x.fillStyle='#ffe8b0';x.fillRect(0,0,w,h);x.fillStyle='#2fb5a6';x.beginPath();x.ellipse(w/2,h*.62,w*.26,h*.28,0,0,7);x.fill();x.fillStyle='#f2c230';x.fillRect(w*.26,h*.62,w*.48,h*.06);
    x.fillStyle='#fff';x.beginPath();x.arc(w*.42,h*.55,12,0,7);x.arc(w*.58,h*.55,12,0,7);x.fill();x.strokeStyle='#231a17';x.lineWidth=8;x.beginPath();x.moveTo(w*.2,h*.15);x.lineTo(w*.85,h*.9);x.stroke()},{x:R.x0+.02,y:1.6,z:-.8,ry:Math.PI/2});
  // Konfetti
  const conf=[];for(let i=0;i<80;i++){const c=new THREE.Mesh(new THREE.PlaneGeometry(.04,.025),new THREE.MeshBasicMaterial({color:cols[i%5],side:THREE.DoubleSide}));c.userData.noAO=true;c.userData.s=[r(),r(),r(),r()];G.add(c);conf.push(c)}
  return {G,R,origin,
    lighting:{'day-interior-window':{toLight:[-.35,.7,-.9],center:[0,1,0],extent:4,fillPos:[1.2,2.3,1.8],practicals:[{pos:[TABLE.x,TABLE.y+.5,TABLE.z],color:'#ffb050',intensity:1.0,distance:2.5}]}},
    apply(o,t){doorP.rotation.y=(o.door||0)*1.5;flames.forEach((f,i)=>{f.visible=o.candles!==false;f.scale.set(1+.15*Math.sin(t*17+i),1.6+.3*Math.sin(t*13+i*2),1)});
      balls.forEach((b,i)=>b.position.y+=Math.sin(t*1.2+i)*.0005);
      const k=o.confetti||0;conf.forEach(c=>{const [a,b,cc,d]=c.userData.s;c.visible=k>0;if(!k)return;const y=R.h-.1-((k*1.6+a*.3)%1)*(R.h-.1);c.position.set(-1.4+b*3,y,-1.3+cc*2.6);c.rotation.set(t*3+a*6,t*2+d*6,0)})}};
}
