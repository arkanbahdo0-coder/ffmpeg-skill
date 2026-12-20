// Set: Hütte am Hügel über Thistlebrook (Fiktion, The Bear Who Guarded the Honey). Holzwände, Honigregal mit Gläsern,
// Schild GUS'S HONEY, Tisch mit Krug, Fenster hinten links, Tür rechts.
// Zustände: door (0..1 Tür öffnet), sign (true = Schild sichtbar, false = SHARED-Schild)
import * as THREE from 'three';
import {box,cyl,sph,at,outline,paint,tex,rng,noAO,room,wallTex,planksTex,frame,signTex} from '../common.js';
import {makeBear} from '../bear.js';
export const R={x0:-2.4,x1:2.4,z0:-2.0,z1:2.4,h:2.8};
export const TABLE={x:-.5,y:.72,z:-.4};
export const DOOR={x:R.x1,z:.6};
export const SHELF={x0:-.6,x1:1.2,y:1.45};

export function buildHut(scene,origin){
  const G=new THREE.Group();G.position.copy(origin);scene.add(G);const r=rng(7700);
  const wall=new THREE.MeshStandardMaterial({map:wallTex(R.x1-R.x0,R.h,7701,{top:'#ffe9a8',bottom:'#7fd3c4',band:.9,bricks:false,pattern:'planks'}),roughness:.9});
  const wallS=new THREE.MeshStandardMaterial({map:wallTex(R.z1-R.z0,R.h,7702,{top:'#ffe9a8',bottom:'#7fd3c4',band:.9,bricks:false,pattern:'planks'}),roughness:.9});
  const floor=new THREE.MeshStandardMaterial({map:planksTex(R.x1-R.x0,R.z1-R.z0,7703,{base:'#e9b878'}),roughness:.45,metalness:0});
  room(G,R,{wallMat:k=>k==='B'?wall:wallS,floorMat:floor,ceilMat:paint('#fff6dc',{seed:7704}),holes:{B:[{a0:-2.1,a1:-1.0,y0:1.0,y1:2.0}],R:[{a0:DOOR.z-.5,a1:DOOR.z+.5,y0:0,y1:2.1}]}});
  // Fenster hinten links: Hügel und Himmel
  const view=new THREE.Mesh(new THREE.PlaneGeometry(1.2,1.1),new THREE.MeshBasicMaterial({map:tex(480,440,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#8fd0ff');g.addColorStop(.6,'#d9f0ff');g.addColorStop(.61,'#6fa84f');g.addColorStop(1,'#4d8a3a');x.fillStyle=g;x.fillRect(0,0,w,h);
    x.fillStyle='#3d6b45';x.beginPath();x.arc(w*.7,h*.6,h*.3,Math.PI,0);x.fill();x.fillStyle='#fff';x.beginPath();x.ellipse(w*.3,h*.25,50,22,0,0,7);x.fill()}),fog:false}));
  view.position.set(-1.55,1.5,R.z0-.2);G.add(noAO(view));
  const wf=paint('#5a3a22',{seed:7705});for(const [w,h,x,y] of [[1.3,.08,-1.55,.95],[1.3,.08,-1.55,2.05],[.08,1.2,-2.1,1.5],[.08,1.2,-1.0,1.5],[.06,1.1,-1.55,1.5]]){const b=box(w,h,.1,wf,{bevel:.01});at(b,x,y,R.z0+.02);G.add(b)}
  // Tür rechts (Pivot)
  const doorP=new THREE.Group();doorP.position.set(DOOR.x-.03,0,DOOR.z-.5);G.add(doorP);const dm=box(.06,2.1,1.0,paint('#6b4a2e',{seed:7706}),{bevel:.02});dm.position.set(0,1.05,.5);doorP.add(outline(dm,1.02,.85,{boil:false}));
  const knob=sph(.04,paint('#e0b04a',{seed:7707,metal:.6,rough:.25}));knob.position.set(-.05,1.0,.88);doorP.add(knob);
  const outside=new THREE.Mesh(new THREE.PlaneGeometry(1.0,2.1),new THREE.MeshBasicMaterial({color:'#fff2c8',fog:false}));outside.rotation.y=-Math.PI/2;outside.position.set(DOOR.x+.2,1.05,DOOR.z);G.add(noAO(outside));
  // Honigregal hinten rechts mit sechs Gläsern
  const shelfM=paint('#e0566b',{seed:7708});const sh=box(SHELF.x1-SHELF.x0,.08,.32,shelfM,{bevel:.01});at(sh,(SHELF.x0+SHELF.x1)/2,SHELF.y,R.z0+.2);G.add(outline(sh,1.02,.85,{boil:false}));
  const jars=[];for(let i=0;i<6;i++){const jx=SHELF.x0+.2+i*.3;const j=cyl(.1,.1,.24,paint(['#ffb703','#ff6f91','#8ecae6','#ffd23f','#b8f2a0','#ff9f1c'][i],{seed:7720+i,rough:.25}),18);at(j,jx,SHELF.y+.16,R.z0+.2);G.add(outline(j,1.03,.85,{boil:false}));jars.push(j);
    const lid=cyl(.095,.095,.04,paint('#f4efe6',{seed:7740+i}),18);at(lid,jx,SHELF.y+.3,R.z0+.2);G.add(lid)}
  // Schild über dem Regal
  const sign=new THREE.Mesh(new THREE.PlaneGeometry(1.5,.45),new THREE.MeshStandardMaterial({map:signTex([["GUS'S HONEY",150,.55,800,'#ffd23f']],{bg:'#3a2616',fg:'#ffd23f',w:1024,h:300,accent:null,seed:7750}),roughness:.8}));
  sign.position.set(.3,2.2,R.z0+.03);G.add(noAO(sign));
  const shared=new THREE.Mesh(new THREE.PlaneGeometry(1.5,.45),new THREE.MeshStandardMaterial({map:signTex([['SHARED',150,.55,800,'#ffd23f']],{bg:'#3a2616',fg:'#ffd23f',w:1024,h:300,accent:null,seed:7751}),roughness:.8}));
  shared.position.set(.3,2.2,R.z0+.035);shared.visible=false;G.add(noAO(shared));
  // Tisch mit Krug
  const tbl=new THREE.Group();const top=cyl(.6,.6,.05,paint('#c79a6a',{seed:7760}),24);top.position.y=TABLE.y;tbl.add(outline(top,1.02,.85,{boil:false}));
  const leg=cyl(.06,.09,TABLE.y,paint('#6b4a2e',{seed:7761}),10);leg.position.y=TABLE.y/2;tbl.add(leg);at(tbl,TABLE.x,0,TABLE.z);G.add(tbl);
  // Teppich unter dem Tisch, Pflanze in der Ecke, Hängelampe
  const rug=box(1.8,.012,1.2,paint('#a8452f',{seed:7800}),{bevel:.005});at(rug,TABLE.x,.006,TABLE.z+.1);G.add(rug);
  const rugEdge=box(1.84,.014,1.24,paint('#f2d28a',{seed:7801}),{bevel:.005});at(rugEdge,TABLE.x,.005,TABLE.z+.1);G.add(rugEdge);
  const pot=cyl(.18,.14,.36,paint('#c0653a',{seed:7802}),16);at(pot,1.9,.18,-1.5);G.add(outline(pot,1.02,.85,{boil:false}));
  for(let i=0;i<7;i++){const lf=sph(.2+r()*.08,paint(['#3aa76d','#4cc27a','#2e8b57'][i%3],{seed:7810+i}));lf.scale.set(.7,1.5,.7);at(lf,1.9+(r()-.5)*.25,.7+r()*.35,-1.5+(r()-.5)*.25);G.add(lf)}
  const cord=cyl(.006,.006,.8,new THREE.MeshBasicMaterial({color:'#2a2a2a'}),4);at(cord,TABLE.x,2.4,TABLE.z);G.add(cord);
  const shade=new THREE.Mesh(new THREE.ConeGeometry(.32,.22,20,1,true),new THREE.MeshStandardMaterial({color:'#f6e3b4',side:THREE.DoubleSide,roughness:.6}));shade.position.set(TABLE.x,2.0,TABLE.z);G.add(shade);
  const bulb=new THREE.Mesh(new THREE.SphereGeometry(.07,12,10),new THREE.MeshBasicMaterial({color:'#fff3c4'}));bulb.position.set(TABLE.x,1.97,TABLE.z);G.add(bulb);
  // Tellerwabe: Honigwabe mit sechseckigen Zellen auf dem Tisch, tropft am Rand
  const comb=new THREE.Mesh(new THREE.CylinderGeometry(.34,.34,.14,40),new THREE.MeshStandardMaterial({map:tex(512,512,(x,w,h)=>{
    x.fillStyle='#8a4a00';x.fillRect(0,0,w,h);const hx=34,hy=30;
    for(let row=-1;row<h/hy+1;row++)for(let col=-1;col<w/hx+1;col++){const cx=col*hx*1.5,cy=row*hy*2+(col%2?hy:0);
      x.beginPath();for(let k=0;k<6;k++){const a=Math.PI/3*k+Math.PI/6;x.lineTo(cx+w/2+Math.cos(a)*15+.5,cy+h/2+Math.sin(a)*15)}x.closePath();
      const g=x.createRadialGradient(cx+w/2,cy+h/2,2,cx+w/2,cy+h/2,15);g.addColorStop(0,'#ffd23f');g.addColorStop(1,'#d9860a');x.fillStyle=g;x.fill()}}),roughness:.35,emissive:'#5a3000',emissiveIntensity:.25}));
  comb.position.set(TABLE.x,TABLE.y+.12,TABLE.z);G.add(comb);
  const honeyMat=new THREE.MeshStandardMaterial({color:'#ffa000',roughness:.08,transparent:true,opacity:.95,emissive:'#4a2200',emissiveIntensity:.3});
  const drips=[];for(let i=0;i<7;i++){const a=i/7*Math.PI*2+.3;const dg=new THREE.CylinderGeometry(.024,.016,1,10);dg.translate(0,-.5,0);const dm=new THREE.Mesh(dg,honeyMat);
    dm.position.set(TABLE.x+Math.cos(a)*.345,TABLE.y+.15,TABLE.z+Math.sin(a)*.345);G.add(dm);drips.push({dm,ph:i*.23})}

  // Wanddeko: Bild mit Bär-Skizze
  frame(G,.5,.6,(x,w,h)=>{x.fillStyle='#f0dcb0';x.fillRect(0,0,w,h);x.fillStyle='#6b4a2e';x.beginPath();x.arc(w/2,h*.55,w*.3,0,7);x.fill();x.fillStyle='#ffd23f';x.beginPath();x.arc(w/2,h*.2,w*.06,0,7);x.fill()},{x:R.x0+.02,y:1.6,z:-.8,ry:Math.PI/2});
  const gus=makeBear(G,{x:.6,z:.1,s:1.1,pose:'stand',eyes:'angry'});
  return {G,R,origin,
    lighting:{'day-interior-window':{toLight:[-.35,.7,-.9],center:[0,1,0],extent:4,fillPos:[1.2,2.3,1.8],practicals:[{pos:[TABLE.x,TABLE.y+.5,TABLE.z],color:'#ffb050',intensity:1.0,distance:2.5}]}},
    apply(o,t){for(const d of drips){const f=(t*.22+d.ph)%1;const L=.08+.34*f*f;d.dm.scale.y=L}
      doorP.rotation.y=(o.door||0)*1.5;const s=o.sign!==false;sign.visible=s;shared.visible=!s;gus.set({pose:o.gusPose||'stand',eyes:o.gusEyes||'angry',x:o.gusX??.6,z:o.gusZ??.1,t})}};
}
