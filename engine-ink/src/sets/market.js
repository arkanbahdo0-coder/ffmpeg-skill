// Set: Markt in der Karoo-Stadt. Dominant: Ocker/Weiß (Kapholländische Giebel), Akzent: bunte Markisen + Obst.
// Ochsenwagen fährt entlang x (Zustand wagonX), Jack sitzt auf dem Kutschbock: SEAT relativ zum Wagen.
import * as THREE from 'three';
import {box,cyl,sph,at,outline,paint,tex,rng,dabs,signTex,planeWith,glow,noAO} from '../common.js';
import {sky,ground,rock,bush,aloe,acacia} from './karoo.js';
export const SEAT={dx:1.25,y:1.45,z:0};      // Kutschbock relativ zum Wagenmittelpunkt (Wagen fährt nach +x)
export const WAGON_Z=1.2;

function gable(G,x,z,{w=6,h=4,col='#f4efe6',trim='#2f6a58',seed=1,label=null,ry=0}){const g=new THREE.Group();const r=rng(seed);
  const wall=new THREE.MeshStandardMaterial({map:tex(512,512,(c,W,H)=>{c.fillStyle=col;c.fillRect(0,0,W,H);dabs(c,0,0,W,H,col,500,r,[.04,.1]);c.fillStyle='rgba(120,90,60,.25)';c.fillRect(0,H*.9,W,H*.1)}),roughness:.9});
  const body=box(w,h,3,wall,{bevel:.05});body.position.y=h/2;g.add(body);
  // geschwungener Giebel (Kapholländisch) als Extrusion
  const s=new THREE.Shape();s.moveTo(-w*.32,0);s.bezierCurveTo(-w*.32,.5,-w*.2,.5,-w*.2,.9);s.lineTo(-w*.12,1.4);s.bezierCurveTo(-.3,1.9,.3,1.9,w*.12,1.4);s.lineTo(w*.2,.9);s.bezierCurveTo(w*.2,.5,w*.32,.5,w*.32,0);s.lineTo(-w*.32,0);
  const gm=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:.25,bevelEnabled:false}),wall);gm.position.set(0,h,1.25);gm.castShadow=true;g.add(outline(gm,1.02,.9,{boil:false}));
  const roof=box(w+.2,.15,3.3,paint('#5a4a3e',{seed:seed+1}),{bevel:.03});roof.position.y=h+.05;g.add(roof);
  const tm=paint(trim,{seed:seed+2,rough:.6});
  for(const dx of [-w*.3,w*.3]){const sh=box(.9,1.4,.08,tm,{bevel:.02});sh.position.set(dx,h*.62,1.52);g.add(sh);const wn=box(.7,1.2,.04,new THREE.MeshStandardMaterial({color:0x2a3340,roughness:.3}),{bevel:.01});wn.position.set(dx,h*.62,1.55);g.add(wn)}
  const door=box(1.1,2.1,.08,tm,{bevel:.03});door.position.set(0,1.05,1.52);g.add(door);
  if(label){const sg=planeWith(signTex([[label,150,.55,800]],{bg:'#231a17',fg:'#f2c230',w:1024,h:256,accent:null,seed:seed+3}),w*.55,w*.55/4);sg.position.set(0,h-.35,1.56);g.add(sg)}
  at(g,x,0,z,ry);G.add(g);return g}

function stall(G,x,z,{col='#c9342b',col2='#f4efe6',seed=1,goods='fruit',ry=0}){const g=new THREE.Group();const r=rng(seed);const wood=paint('#8a5a33',{seed:seed+10});
  const tab=box(2.2,.1,1,wood,{bevel:.02});tab.position.y=.85;g.add(tab);for(const [dx,dz] of [[-1,-.4],[1,-.4],[-1,.4],[1,.4]]){const l=box(.07,.85,.07,wood,{bevel:.01});l.position.set(dx,.42,dz);g.add(l)}
  for(const dx of [-1.05,1.05]){const p=box(.07,2.4,.07,wood,{bevel:.01});p.position.set(dx,1.2,-.45);g.add(p)}
  const aw=tex(512,256,(c,W,H)=>{for(let i=0;i<8;i++){c.fillStyle=i%2?col2:col;c.fillRect(i*W/8,0,W/8,H)}c.fillStyle='rgba(0,0,0,.15)';c.fillRect(0,H*.85,W,H*.15)});
  const awn=new THREE.Mesh(new THREE.PlaneGeometry(2.5,1.4),new THREE.MeshStandardMaterial({map:aw,roughness:.85,side:THREE.DoubleSide}));awn.rotation.x=-Math.PI/2+.45;awn.position.set(0,2.25,.1);awn.castShadow=true;g.add(awn);
  const val=new THREE.Mesh(new THREE.PlaneGeometry(2.5,.25),new THREE.MeshStandardMaterial({map:aw,roughness:.85,side:THREE.DoubleSide}));val.position.set(0,1.85,.75);g.add(val);
  const FR={fruit:['#ff8a1e','#e8322b','#f2c230'],veg:['#6bbf3a','#e8322b','#7d4fc9'],melon:['#3f9a3a','#6bbf3a','#f2c230']}[goods];
  for(let k=0;k<3;k++){const cr=box(.6,.25,.5,paint('#c08a52',{seed:seed+20+k}),{bevel:.02});cr.position.set(-.7+k*.7,1.02,0);g.add(cr);const m=paint(FR[k],{seed:seed+30+k,rough:.45});
    for(let i=0;i<9;i++){const f=sph(goods==='melon'?.12:.075,m);f.position.set(-.7+k*.7+(i%3-1)*.17,1.17+(i>5?.06:0),(Math.floor(i/3)-1)*.13);g.add(f)}}
  const sack=sph(.3,paint('#d9c09a',{seed:seed+40}));sack.scale.set(1,1.2,1);sack.position.set(1.5,.32,.2);g.add(outline(sack,1.04,.85,{boil:false}));
  at(g,x,0,z,ry);G.add(g);return g}

function ox(){const g=new THREE.Group();const hide=paint('#7a4a2e',{seed:610,rough:.8}),pale=paint('#f0e2cc',{seed:611}),horn=paint('#efe6d2',{seed:612,rough:.4}),dark=paint('#231a17',{seed:613});
  const body=sph(.6,hide);body.scale.set(1.75,.95,.95);body.position.y=1.15;g.add(outline(body,1.03,.9));
  
  const neck=sph(.32,hide);neck.scale.set(1.1,1,.9);neck.position.set(1.05,1.25,0);g.add(neck);
  const head=sph(.3,hide);head.scale.set(1.25,.95,.85);head.position.set(1.45,1.2,0);g.add(outline(head,1.04,.9));
  const snout=sph(.2,pale);snout.scale.set(1,.8,1);snout.position.set(1.72,1.08,0);g.add(snout);
  for(const s of [-1,1]){const h=new THREE.Mesh(new THREE.TorusGeometry(.32,.045,8,18,Math.PI*.8),horn);h.position.set(1.4,1.45,s*.12);h.rotation.set(0,s>0?0:Math.PI,Math.PI*.1);h.rotation.x=s*.3;g.add(outline(h,1.06,.9,{boil:false}));
    const e=sph(.045,dark);e.position.set(1.6,1.27,s*.22);g.add(e);const ear=sph(.1,hide);ear.scale.set(.5,.3,1);ear.position.set(1.35,1.32,s*.32);g.add(ear)}
  const legs=[];for(const [dx,dz] of [[.7,.3],[.7,-.3],[-.7,.3],[-.7,-.3]]){const lg=new THREE.Group();const l=cyl(.1,.08,.8,hide,8);l.position.y=-.4;lg.add(l);const hf=cyl(.09,.1,.1,dark,8);hf.position.y=-.82;lg.add(hf);lg.position.set(dx,.85,dz);g.add(lg);legs.push(lg)}
  const tail=cyl(.025,.02,.7,hide,6);tail.position.set(-1.05,1.0,0);tail.rotation.z=-.2;g.add(tail);
  const yoke=box(.12,.12,1.3,paint('#8a5a33',{seed:614}),{bevel:.02});yoke.position.set(1.15,1.55,0);g.add(yoke);
  g.userData.legs=legs;return g}

function wagon(){const g=new THREE.Group();const wood=paint('#9a6a3e',{seed:620}),dk=paint('#5a3e2a',{seed:621}),red=paint('#c9342b',{seed:622,rough:.5});
  const bed=box(3.2,.45,1.6,wood,{bevel:.04});bed.position.y=1.0;g.add(outline(bed,1.02,.9,{boil:false}));
  for(const s of [-1,1]){const rail=box(3.2,.16,.06,red,{bevel:.02});rail.position.set(0,1.3,s*.78);g.add(rail)}
  // Planenbogen (Tilt) hinten
  const tilt=new THREE.Mesh(new THREE.CylinderGeometry(.9,.9,1.9,20,1,true,0,Math.PI),new THREE.MeshStandardMaterial({map:tex(256,256,(c,W,H)=>{c.fillStyle='#efe4cf';c.fillRect(0,0,W,H);dabs(c,0,0,W,H,'#efe4cf',200,rng(623))}),roughness:.95,side:THREE.DoubleSide}));
  tilt.rotation.z=Math.PI/2;tilt.rotation.y=0;tilt.position.set(-.55,1.25,0);tilt.scale.set(1,1,.95);tilt.castShadow=true;g.add(outline(tilt,1.015,.9,{boil:false}));
  const seat=box(.5,.12,1.5,dk,{bevel:.02});seat.position.set(1.25,1.4,0);g.add(seat);const back=box(.08,.4,1.5,dk,{bevel:.02});back.position.set(1.0,1.6,0);g.add(back);
  const wheels=[];for(const [dx,r0] of [[1.0,.55],[-1.0,.75]])for(const s of [-1,1]){const w=new THREE.Group();const rim=new THREE.Mesh(new THREE.TorusGeometry(r0,.06,8,28),dk);w.add(rim);
    for(let k=0;k<10;k++){const sp=box(.04,r0*2,.04,wood,{bevel:.005});sp.rotation.z=k*Math.PI/10;w.add(sp)}const hub=cyl(.1,.1,.18,dk,10);hub.rotation.x=Math.PI/2;w.add(hub);
    w.position.set(dx,r0,s*.92);g.add(w);wheels.push([w,r0])}
  const pole=box(2.4,.08,.08,dk,{bevel:.01});pole.position.set(2.6,.9,0);g.add(pole);
  // Ladung: Kürbisse + Säcke
  for(let i=0;i<5;i++){const p=sph(.18,paint(i%2?'#ff8a1e':'#f2c230',{seed:624+i,rough:.5}));p.scale.y=.75;p.position.set(-.2-i*.3,1.35,(i%2-.5)*.6);g.add(p)}
  g.userData.wheels=wheels;return g}

export function buildMarket(scene,origin){
  const G=new THREE.Group();G.position.copy(origin);scene.add(G);const r=rng(6301);
  const SK=sky(G,{R:110,seed:631});ground(G,{seed:632,base:'#d29a62'});
  // Häuserzeile hinten
  [['#f4efe6','#2f6a58','GENERAL STORE'],['#f6d9a8','#7a2f2f',null],['#f4efe6','#2f4f7a','POST'],['#e9c9a0','#2f6a58',null],['#f4efe6','#7a2f2f','HOTEL']].forEach(([c,t,l],i)=>gable(G,-14+i*7,-7.5,{w:6,h:3.6+(i%2)*.6,col:c,trim:t,seed:640+i*7,label:l}));
  // Kirche mit Turm (Silhouette)
  const tw=box(1.6,7,1.6,paint('#f4efe6',{seed:690}),{bevel:.04});at(tw,20,3.5,-9);G.add(tw);const sp=new THREE.Mesh(new THREE.ConeGeometry(1.2,2.4,4),paint('#5a4a3e',{seed:691}));at(sp,20,8.2,-9,Math.PI/4);G.add(sp);
  // Marktstände
  stall(G,-6,-2.6,{col:'#c9342b',seed:700,goods:'fruit'});stall(G,-1.5,-3.2,{col:'#2f6fd8',seed:710,goods:'veg'});stall(G,3.2,-2.7,{col:'#f2c230',col2:'#2f6a58',seed:720,goods:'melon'});stall(G,8,-3.4,{col:'#7d4fc9',seed:730,goods:'fruit'});
  // Fässer, Kisten, Hühnerkorb
  for(const [x,z] of [[-8.5,-.8],[6,-1.2],[11,-1.5]]){const b=cyl(.35,.3,.9,paint('#8a5a33',{seed:740}),14);at(b,x,.45,z);G.add(outline(b,1.04,.85,{boil:false}))}
  for(const [x,z] of [[-3.6,-1.2],[1.2,-1.6]]){const c=box(.6,.5,.6,paint('#c08a52',{seed:741}),{bevel:.03});at(c,x,.25,z,.3);G.add(c)}
  // Felsen + Vegetation im Hintergrund
  [[-30,-40,{w:12,h:16,d:9,seed:751}],[-8,-48,{w:16,h:12,d:10,seed:752,kind:'mesa'}],[18,-42,{w:6,h:20,d:6,seed:753,kind:'spire'}],[36,-34,{w:14,h:14,d:10,seed:754}],[48,-10,{w:10,h:12,d:8,seed:755}],[-44,-12,{w:10,h:14,d:8,seed:756}]].forEach(([x,z,o])=>rock(G,x,z,{...o,w:o.w*1.4,h:o.h*1.4,d:o.d*1.4}));
  for(let i=0;i<10;i++){const x=-24+r()*48,z=-12-r()*14;if(i%3===0)acacia(G,x,z,1+r()*.4,760+i);else bush(G,x,z,1+r()*.5,770+i)}
  aloe(G,-10,1.5,1,781);aloe(G,12,2,1.1,782);bush(G,-12,3,1.2,783);
  // Ochsengespann
  const team=new THREE.Group();const W=wagon();team.add(W);const oxen=[];for(const [dx,dz] of [[4.6,.55],[4.6,-.55],[6.9,.55],[6.9,-.55]]){const o=ox();o.position.set(dx,0,dz);o.scale.setScalar(.78);team.add(o);oxen.push(o)}
  const reins=[];team.position.set(0,0,WAGON_Z);G.add(team);
  return {G,origin,outdoor:true,team,fog:{day:[0xd8c8b0,35,170],gold:[0xe8a070,30,150]},
    lighting:{'exterior-sunny':{toLight:[.5,.85,.6],center:[0,1,-1],extent:14}},
    apply(o,t,preset,cam,lt){SK.set(false,1.15);const wx=o.wagonX??0;team.position.x=wx;team.visible=o.wagon!==false;
      for(const [w,rr] of W.userData.wheels)w.rotation.z=-wx/rr;
      oxen.forEach((ox,i)=>ox.userData.legs.forEach((l,k)=>{l.rotation.z=Math.sin(wx*3.2+k*Math.PI*.5+i)*.35*(o.wagonMoving?1:0)}))}};
}
