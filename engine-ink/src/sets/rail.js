// Set: Bahnhof mit Weiche in roter Felslandschaft (Karoo/Canyon, 1880er). Dominant: Ocker/Rot, Akzent: Türkis-Blau der Bahnfarben.
// Zustände: trainX (Lokspitze x), chug (Rauch), whistles [lt…] (Pfiff-Zeiten im Shot), sig1/sig2 (Signalflügel 0..1), pts (Weiche 0..1),
// golden (Abendhimmel), keyOut (Schlüssel am Brett weg), boxLever (Hebel im Stellwerk sichtbar gezogen)
import * as THREE from 'three';
import {box,cyl,sph,at,outline,paint,tex,rng,dabs,grime,inkLine,signTex,planeWith,glow,wallTex,planksTex,wallWithHoles,noAO,blob} from '../common.js';
import {sky,ground,rock,bush,aloe,acacia,track,steam} from './karoo.js';

export const BOX={x:-3,z:-6.5,floor:2.45};           // Stellwerk (Obergeschoss-Boden)
export const TRAIN_LEN={loco:5.5,tender:3.0,car:6.0,van:4.4,gap:.45};
// Fahrzeug-Offsets (Mitte, relativ zur Lokspitze) – auch für build_film (Mitfahrer)
export function consist(){const o=[];let x=0;for(const [k,L] of [['loco',5.5],['tender',3.0],['car',6.0],['van1',4.4],['van2',4.4]]){o.push([k,x-L/2,L]);x-=L+.45}return o}

function loco(){const g=new THREE.Group();const green=paint('#2f6a58',{seed:501,rough:.45,metal:.25}),black=paint('#232628',{seed:502,rough:.5,metal:.3}),red=paint('#c9342b',{seed:503,rough:.5}),brass=paint('#d9a93e',{seed:504,rough:.3,metal:.45});
  const fr=box(5.3,.22,1.5,black,{bevel:.04});at(fr,-2.7,.95,0);g.add(fr);
  const bb=box(.25,.4,1.7,red,{bevel:.05});at(bb,-.05,.95,0);g.add(outline(bb,1.04,.8,{boil:false}));
  const boiler=cyl(.66,.66,3.4,green,28);boiler.rotation.z=Math.PI/2;at(boiler,-2.5,1.75,0,0,0,Math.PI/2);g.add(outline(boiler,1.02,.85));
  for(const bx of [-1.4,-2.4,-3.4]){const band=cyl(.675,.675,.07,brass,28);at(band,bx,1.75,0,0,0,Math.PI/2);g.add(band)}
  const sbx=cyl(.7,.7,.75,black,28);at(sbx,-.55,1.75,0,0,0,Math.PI/2);g.add(outline(sbx,1.03,.85));
  const door=cyl(.55,.55,.06,black,28);at(door,-.16,1.75,0,0,0,Math.PI/2);g.add(door);const hinge=box(.04,.08,.9,brass,{bevel:.01});at(hinge,-.12,1.75,0);g.add(hinge);
  const chim=new THREE.Mesh(new THREE.CylinderGeometry(.3,.18,.9,20),black);chim.castShadow=true;at(chim,-.6,2.75,0);g.add(outline(chim,1.05,.85));const lip=cyl(.33,.33,.08,brass,20);at(lip,-.6,3.2,0);g.add(lip);
  const dome=sph(.32,brass);dome.scale.y=.8;at(dome,-2.4,2.42,0);g.add(outline(dome,1.05,.8));
  const wh=cyl(.06,.06,.35,brass,10);at(wh,-4.05,3.25,0);g.add(wh);const whTop=sph(.08,brass);at(whTop,-4.05,3.45,0);g.add(whTop);
  const lamp=box(.32,.36,.32,black,{bevel:.04});at(lamp,-.25,2.65,0);g.add(lamp);const lens=cyl(.12,.12,.04,glow('#fff3c0',3),16);at(lens,-.08,2.65,0,0,0,Math.PI/2);lens.userData.noAO=true;g.add(lens);
  // Kuhfänger
  for(let i=-3;i<=3;i++){const b=box(.06,.06,.9,black,{bevel:.01});at(b,.15,.55,i*.2,i*.25,0,.9);g.add(b)}
  // Führerhaus mit offenen Seiten
  const cabM=paint('#2f6a58',{seed:505,rough:.5});const roof=box(1.6,.12,1.9,black,{bevel:.04});at(roof,-4.85,3.08,0);g.add(roof);
  const fw=box(.1,1.85,1.6,cabM,{bevel:.02});at(fw,-4.1,2.1,0);g.add(fw);for(const sz of [-.45,.45]){const pw=cyl(.17,.17,.12,brass,16);at(pw,-4.07,2.55,sz,0,0,Math.PI/2);g.add(pw);const gl=cyl(.13,.13,.13,glow('#a8d8ff',.6),16);at(gl,-4.07,2.55,sz,0,0,Math.PI/2);g.add(gl)}
  for(const [px,pz] of [[-4.15,.75],[-4.15,-.75],[-5.55,.75],[-5.55,-.75]]){const p=box(.1,1.9,.1,cabM,{bevel:.02});at(p,px,2.1,pz);g.add(p)}
  for(const sz of [-1,1]){const lo=box(1.4,.75,.06,cabM,{bevel:.02});at(lo,-4.85,1.55,sz*.78);g.add(lo)}
  const cfl=box(1.5,.08,1.5,planksMat(),{bevel:.01});at(cfl,-4.85,1.22,0);g.add(cfl);
  const nameT=signTex([['No. 7',150,.52,800,'#f2c230']],{bg:'#2f6a58',fg:'#f2c230',w:400,h:200,accent:null,seed:506});for(const sz of [-1,1]){const np=planeWith(nameT,.7,.35);np.position.set(-4.85,1.55,sz*.815);if(sz<0)np.rotation.y=Math.PI;g.add(np)}
  // Räder
  const wheels=[];const wheelT=tex(256,256,(x,w,h)=>{x.fillStyle='#c9342b';x.fillRect(0,0,w,h);x.strokeStyle='#5a1410';x.lineWidth=14;for(let i=0;i<10;i++){const a=i/10*Math.PI*2;x.beginPath();x.moveTo(128,128);x.lineTo(128+Math.cos(a)*120,128+Math.sin(a)*120);x.stroke()}
    x.lineWidth=18;x.strokeStyle='#231a17';x.beginPath();x.arc(128,128,118,0,7);x.stroke();x.fillStyle='#231a17';x.beginPath();x.arc(128,128,26,0,7);x.fill()});
  const wm=[new THREE.MeshStandardMaterial({color:0x2a2a2a,roughness:.5,metalness:.4}),new THREE.MeshStandardMaterial({map:wheelT,roughness:.6}),new THREE.MeshStandardMaterial({map:wheelT,roughness:.6})];
  for(const [wx,r] of [[-.9,.32],[-1.9,.55],[-3.1,.55],[-4.3,.55]])for(const sz of [-.78,.78]){const w=new THREE.Mesh(new THREE.CylinderGeometry(r,r,.12,24),wm);w.castShadow=true;w.rotation.x=Math.PI/2;
    const wg=new THREE.Group();wg.add(w);at(wg,wx,r+.15,sz);g.add(wg);wheels.push([wg,r])}
  const rod=box(2.5,.07,.04,paint('#9aa0a8',{seed:507,metal:.5,rough:.3}),{bevel:.01});for(const sz of [-.86,.86]){const rr=rod.clone();at(rr,-3.1,.75,sz);g.add(rr);wheels.push([rr,-1])}
  return {g,wheels,whistle:new THREE.Vector3(-4.05,3.5,0),chimney:new THREE.Vector3(-.6,3.3,0),cab:new THREE.Vector3(-4.85,1.26,0)}}
let _pm=null;function planksMat(){return _pm||(_pm=new THREE.MeshStandardMaterial({map:planksTex(2,2,508,{base:'#8a5a33',pw:.14}),roughness:.8}))}
function wheelSet(g,xs,r=.4,list){const m=new THREE.MeshStandardMaterial({color:0x2a2a2a,roughness:.5,metalness:.4});for(const wx of xs)for(const sz of [-.72,.72]){const w=cyl(r,r,.1,m,18);w.rotation.x=Math.PI/2;const wg=new THREE.Group();wg.add(w);
  const sp=box(r*1.8,.05,.11,paint('#c9342b',{seed:509}),{bevel:.01});wg.add(sp);at(wg,wx,r+.15,sz);g.add(wg);list.push([wg,r])}}
function tender(list){const g=new THREE.Group();const m=paint('#2f6a58',{seed:510,rough:.5});const b=box(3.0,1.2,1.6,m,{bevel:.06});at(b,0,1.55,0);g.add(outline(b,1.02,.7,{boil:false}));
  const coal=new THREE.Mesh(new THREE.SphereGeometry(.9,12,8),paint('#1a1a1e',{seed:511,rough:.9}));coal.scale.set(1.5,.35,.75);at(coal,.1,2.2,0);g.add(coal);
  const fr=box(3.0,.2,1.5,paint('#232628',{seed:502}),{bevel:.03});at(fr,0,.95,0);g.add(fr);wheelSet(g,[-1,0,1],.38,list);
  const st=signTex([['C.E.L.',110,.5,800,'#f2c230']],{bg:'#2f6a58',w:500,h:200,accent:null,seed:512});for(const sz of [-1,1]){const p=planeWith(st,1.2,.48);p.position.set(0,1.6,sz*.81);if(sz<0)p.rotation.y=Math.PI;g.add(p)}return g}
// Personenwagen mit Fenstern auf beiden Seiten und begehbarem Innenraum (für die Passagierin und den POV-Shot)
function carriage(list){const g=new THREE.Group();const L=6,W=1.9,y0=.95,H=2.1;
  const outT=tex(1024,360,(x,w,h)=>{x.fillStyle='#7a2f2f';x.fillRect(0,0,w,h);x.fillStyle='#efe2c2';x.fillRect(0,h*.18,w,h*.36);dabs(x,0,0,w,h,'#7a2f2f',300,rng(513));
    x.strokeStyle='#e0b04a';x.lineWidth=5;x.strokeRect(8,8,w-16,h-16);x.fillStyle='#e0b04a';x.font='800 44px Poppins';x.textAlign='center';x.fillText('FIRST CLASS',w/2,h*.86)});
  const wm=new THREE.MeshStandardMaterial({map:outT,roughness:.55,side:THREE.DoubleSide});
  const holes=[];for(let i=0;i<5;i++){const a0=-L/2+.45+i*1.12;holes.push({a0,a1:a0+.72,y0:.62,y1:1.4})}
  const sideG=new THREE.Group();for(const sz of [-1,1])wallWithHoles(sideG,wm,{axis:'x',a0:-L/2,a1:L/2,h:H,pos:sz*W/2,T:.08,holes});
  sideG.position.y=y0;g.add(sideG);
  for(const sx of [-1,1]){const e=box(.08,H,W,wm,{bevel:.01});at(e,sx*L/2,y0+H/2,0);g.add(e)}
  const roof=cyl(1.02,1.02,L+.2,paint('#3a3f47',{seed:514,rough:.6}),28);roof.rotation.z=Math.PI/2;roof.scale.set(.28,1,1);roof.position.set(0,y0+H,0);g.add(roof);
  const fl=box(L,.1,W,planksMat(),{bevel:.01});at(fl,0,y0+.05,0);g.add(fl);
  // Innen: Bänke, Gepäckablage, Vorhänge, Lampe
  const seatM=paint('#2f5f8a',{seed:515,rough:.8});for(let i=0;i<4;i++){const sx=-2.2+i*1.45;const s=box(.5,.45,1.6,seatM,{bevel:.08});at(s,sx,y0+.32,0);g.add(s);const bk=box(.12,.7,1.6,seatM,{bevel:.05});at(bk,sx-.2,y0+.75,0);g.add(bk)}
  const curT=paint('#c9a04a',{seed:516});for(const h of holes)for(const sz of [-1,1]){const c=box(.14,.8,.05,curT,{bevel:.02});at(c,h.a0+.02,y0+1.0,sz*(W/2-.08));g.add(c)}
  const inner=new THREE.PointLight(0xffd59a,1.2,4,1.5);inner.position.set(0,y0+1.8,0);g.add(inner);
  const fr=box(L,.2,1.6,paint('#232628',{seed:502}),{bevel:.03});at(fr,0,.85,0);g.add(fr);wheelSet(g,[-2.2,-1.5,1.5,2.2],.38,list);
  return g}
function van(list,seed){const g=new THREE.Group();const m=new THREE.MeshStandardMaterial({map:planksTex(4.4,2,seed,{base:'#8a5a33',pw:.18}),roughness:.8});
  const b=box(4.3,1.55,1.85,m,{bevel:.05});at(b,0,1.75,0);g.add(outline(b,1.015,.7,{boil:false}));const rf=box(4.5,.1,2.05,paint('#4a3f3a',{seed:517}),{bevel:.03});at(rf,0,2.56,0);g.add(rf);
  const dr=box(1.1,1.2,.04,paint('#6b4228',{seed:518}),{bevel:.01});for(const sz of [-1,1]){const d=dr.clone();at(d,0,1.72,sz*.95);g.add(d)}
  const fr=box(4.4,.2,1.6,paint('#232628',{seed:502}),{bevel:.03});at(fr,0,.85,0);g.add(fr);wheelSet(g,[-1.4,1.4],.38,list);
  const t=signTex([['GOODS',110,.5,800,'#efe2c2']],{bg:'#6b4228',w:500,h:200,accent:null,seed:519});for(const sz of [-1,1]){const p=planeWith(t,1.0,.4);p.position.set(-1.4,1.95,sz*.94);if(sz<0)p.rotation.y=Math.PI;g.add(p)}
  // Trittleiter + Laufbrett auf dem Dach (Bremser!)
  const wb=box(4.3,.05,.4,planksMat(),{bevel:.01});at(wb,0,2.63,0);g.add(wb);
  return g}

export function buildRail(scene,origin){
  const G=new THREE.Group();G.position.copy(origin);scene.add(G);const r=rng(5201);
  const SK=sky(G,{R:110});ground(G,{});
  // Gleise: 1 = Hauptgleis (z=0), 2 = Abzweig nach hinten, 3 = Abzweig nach vorn
  const sm=(a,b,u)=>{const k=Math.min(1,Math.max(0,(u-a)/(b-a)));return k*k*(3-2*k)};
  track(G,u=>[-45+u,0],90);
  track(G,u=>[2+u,-3.0*sm(0,12,u)],45,{ballast:true});
  track(G,u=>[9+u,3.0*sm(0,12,u)],38,{ballast:true});
  // Weichenzunge (beweglich) + Weichenhebel mit Scheibe
  const blade=box(3.2,.08,.06,new THREE.MeshStandardMaterial({color:0x8a8480,roughness:.3,metalness:.5}),{bevel:.01});const bladeG=new THREE.Group();bladeG.add(blade);blade.position.x=1.6;at(bladeG,2,.22,.5);G.add(bladeG);
  const pl=new THREE.Group();const plb=box(.3,.25,.3,paint('#232628',{seed:520}),{bevel:.03});plb.position.y=.12;pl.add(plb);const plArm=new THREE.Group();const pa=box(.06,.8,.06,paint('#232628',{seed:520}),{bevel:.01});pa.position.y=.4;plArm.add(pa);
  const disc=cyl(.22,.22,.04,paint('#c9342b',{seed:521}),20);disc.rotation.x=Math.PI/2;disc.position.y=.85;plArm.add(outline(disc,1.08,.9));plArm.position.y=.25;pl.add(plArm);at(pl,2.5,0,1.4);G.add(pl);
  // Gleisnummern
  for(const [n,x,z] of [['1',22,0],['2',22,-3],['3',22,3]]){const p=new THREE.Group();const post=box(.1,1.4,.1,paint('#efe6d2',{seed:522}),{bevel:.02});post.position.y=.7;p.add(post);
    const bd=planeWith(signTex([[n,300,.55,800,'#231a17']],{bg:'#f2c230',fg:'#231a17',w:400,h:400,accent:null,seed:523}),.7,.7);bd.position.set(0,1.55,.06);p.add(bd);const bb=box(.76,.76,.05,paint('#231a17',{seed:524}),{bevel:.01});bb.position.set(0,1.55,0);p.add(bb);
    at(p,x,0,z+(z>=0?1.1:-1.1),-Math.PI/2);G.add(p)}
  // Formsignale (Flügel dreht um z)
  const sigs=[];for(const [x,z] of [[10,1.5],[10,-4.6]]){const s=new THREE.Group();const post=cyl(.08,.1,5.2,paint('#e8e2d6',{seed:525}),10);post.position.y=2.6;s.add(post);
    const cap=new THREE.Mesh(new THREE.ConeGeometry(.12,.3,10),paint('#232628',{seed:520}));cap.position.y=5.35;s.add(cap);const lad=box(.3,4.6,.04,paint('#9aa0a8',{seed:526}),{bevel:.01});lad.position.set(0,2.4,.15);s.add(lad);
    const arm=new THREE.Group();const aT=tex(512,96,(x,w,h)=>{x.fillStyle='#c9342b';x.fillRect(0,0,w,h);x.fillStyle='#f4efe6';x.fillRect(w*.72,10,40,h-20);x.strokeStyle='#231a17';x.lineWidth=8;x.strokeRect(4,4,w-8,h-8)});
    const am=box(1.2,.22,.05,new THREE.MeshStandardMaterial({map:aT,roughness:.6}),{bevel:.01});am.position.x=-.6;arm.add(outline(am,1.04,.9));const lampS=sph(.08,glow('#ff4a3a',2.5));lampS.position.set(.12,-.12,.04);lampS.userData.noAO=true;arm.add(lampS);
    arm.position.set(0,4.7,.1);s.add(arm);at(s,x,0,z);G.add(s);sigs.push(arm)}
  // Telegrafenmasten mit Drähten
  for(let x=-40;x<=40;x+=8){const p=cyl(.07,.09,4.2,paint('#5a3e2a',{seed:527}),8);at(p,x,2.1,-1.9);G.add(p);const cb=box(.9,.08,.08,paint('#5a3e2a',{seed:527}),{bevel:.01});at(cb,x,3.9,-1.9);G.add(cb)
    if(x<40)for(const dz of [-.35,.35]){const wr=cyl(.008,.008,8,new THREE.MeshBasicMaterial({color:0x231a17}),4,{cast:false});at(wr,x+4,3.95,-1.9+dz,0,0,Math.PI/2);wr.userData.noAO=true;G.add(wr)}}
  // ---- Stellwerk ----
  const SB=new THREE.Group();const brick=new THREE.MeshStandardMaterial({map:wallTex(3.4,2.4,528,{top:'#b5603f',bottom:'#8a4632',band:.3,bricks:true,P:180}),roughness:.85});
  const base=box(3.4,2.4,2.8,brick,{bevel:.04});at(base,0,1.2,0);SB.add(base);
  const cabT=new THREE.MeshStandardMaterial({map:wallTex(3.6,1.9,529,{top:'#e9dcc0',bottom:'#2f6a58',band:.7,bricks:false,P:180}),roughness:.8,side:THREE.DoubleSide});
  const cg=new THREE.Group();const CW2=3.6,CD=3.0,CH=1.9;
  wallWithHoles(cg,cabT,{axis:'x',a0:-CW2/2,a1:CW2/2,h:CH,pos:CD/2,T:.1,holes:[{a0:-1.55,a1:-.1,y0:.75,y1:1.7},{a0:.1,a1:1.55,y0:.75,y1:1.7}]});
  wallWithHoles(cg,cabT,{axis:'x',a0:-CW2/2,a1:CW2/2,h:CH,pos:-CD/2,T:.1,holes:[{a0:-1.2,a1:1.2,y0:.85,y1:1.7}]});
  wallWithHoles(cg,cabT,{axis:'z',a0:-CD/2,a1:CD/2,h:CH,pos:-CW2/2,T:.1,holes:[{a0:-1.0,a1:1.0,y0:.75,y1:1.7}]});
  wallWithHoles(cg,cabT,{axis:'z',a0:-CD/2,a1:CD/2,h:CH,pos:CW2/2,T:.1,holes:[{a0:-.2,a1:.75,y0:0,y1:1.7},{a0:-1.2,a1:-.45,y0:.75,y1:1.7}]});
  cg.position.y=2.4;SB.add(cg);
  const cfloor=box(CW2,.1,CD,planksMat(),{bevel:.01});at(cfloor,0,2.45,0);SB.add(cfloor);
  const roofM=paint('#3a4f6a',{seed:530,rough:.6});const roof=new THREE.Mesh(new THREE.ConeGeometry(2.9,1.3,4),roofM);roof.rotation.y=Math.PI/4;roof.scale.set(1.0,1,.86);roof.castShadow=true;at(roof,0,4.95,0);SB.add(outline(roof,1.02,.8,{boil:false}));
  const eave=box(4.0,.1,3.4,paint('#efe6d2',{seed:531}),{bevel:.02});at(eave,0,4.32,0);SB.add(eave);
  for(let i=0;i<6;i++){const lv=box(.07,1.0,.07,paint(['#c9342b','#c9342b','#2f5fd0','#231a17','#c9342b','#f2c230'][i],{seed:532+i}),{bevel:.01});at(lv,-1.1+i*.44,3.0,-.6,0,i===1?-.35:0);SB.add(lv)}
  const nb=planeWith(signTex([['SIGNAL BOX',130,.55,800,'#f4efe6']],{bg:'#2f6a58',w:900,h:200,accent:'#f2c230',seed:533}),1.8,.4);nb.position.set(0,4.15,CD/2+.07);SB.add(nb);
  // Treppe außen rechts (+x) nach vorn
  for(let i=0;i<12;i++){const st=box(.9,.08,.3,planksMat(),{bevel:.01});at(st,CW2/2+.55,2.38-i*.2,1.55-i*.25+.0,0);SB.add(st)}
  const rail1=cyl(.03,.03,4.2,paint('#efe6d2',{seed:531}),6);at(rail1,CW2/2+1.0,2.1,.2,0,-.88);rail1.rotation.set(.88,0,0);SB.add(rail1);
  const plat=box(1.0,.1,1.0,planksMat(),{bevel:.01});at(plat,CW2/2+.55,2.45,1.1);SB.add(plat);
  const sbLight=new THREE.PointLight(0xffd59a,1.4,4,1.6);sbLight.position.set(0,3.8,0);SB.add(sbLight);
  // Schlüsselbrett innen + Glocke
  const kb=box(.6,.4,.04,planksMat(),{bevel:.01});at(kb,1.2,3.5,-1.42);SB.add(kb);
  at(SB,BOX.x,0,BOX.z);G.add(SB);
  // ---- Bahnsteig + Bahnhofsgebäude ----
  const platM=new THREE.MeshStandardMaterial({map:wallTex(16,.7,534,{top:'#cdbb9a',bottom:'#9a8a70',band:.1,bricks:true,P:120}),roughness:.9});
  const pf=box(16,.7,2.4,platM,{bevel:.03});at(pf,-13,.35,3.0);G.add(pf);const edge=box(16,.05,.2,paint('#f4efe6',{seed:535}),{bevel:.01});at(edge,-13,.71,1.9);G.add(edge);
  const stT=wallTex(9,3.2,536,{top:'#f1e6cf',bottom:'#b5603f',band:.8,bricks:true,P:120});const stb=box(9,3.2,3,new THREE.MeshStandardMaterial({map:stT,roughness:.85}),{bevel:.05});at(stb,-14,2.3,6.2);G.add(stb);
  const stRoof=new THREE.Mesh(new THREE.CylinderGeometry(.1,2.2,1.4,4,1),paint('#8b2d24',{seed:537,rough:.6}));stRoof.rotation.y=Math.PI/4;stRoof.scale.set(3.2,1,1.05);at(stRoof,-14,4.6,6.2);stRoof.castShadow=true;G.add(stRoof);
  const can=box(9.6,.12,2.0,paint('#2f6a58',{seed:538}),{bevel:.02});at(can,-14,3.4,4.0,0,.18);G.add(can);for(let i=0;i<5;i++){const cp=cyl(.05,.05,2.7,paint('#2f6a58',{seed:538}),8);at(cp,-18+i*2,2.05,3.1);G.add(cp)}
  const town=planeWith(signTex([['UITENHAGE',150,.55,800,'#231a17']],{bg:'#f4efe6',fg:'#231a17',w:1200,h:260,accent:'#2f6a58',seed:539,border:'#231a17'}),2.6,.56);town.position.set(-14,3.0,4.72);G.add(town);
  for(const [x,c] of [[-17.2,'#c9a04a'],[-11,'#2f5fd0']]){const dw=box(.9,1.9,.06,paint('#6b4228',{seed:540}),{bevel:.02});at(dw,x,1.65,4.71);G.add(dw)}
  for(const x of [-16,-12.2]){const w=planeWith(tex(256,256,(x2,w,h)=>{x2.fillStyle='#1a2a44';x2.fillRect(0,0,w,h);x2.fillStyle='rgba(255,220,150,.7)';x2.fillRect(10,10,w-20,h*.4)}),.9,.9,{emissive:.4});w.position.set(x,2.2,4.71);G.add(w)}
  const bench=new THREE.Group();const bs=box(1.5,.07,.42,planksMat(),{bevel:.01});bs.position.y=.45;bench.add(bs);const bk=box(1.5,.35,.06,planksMat(),{bevel:.01});bk.position.set(0,.75,-.18);bench.add(bk);for(const sx of [-.65,.65]){const l=box(.06,.45,.4,paint('#231a17',{seed:541}),{bevel:.01});l.position.set(sx,.22,0);bench.add(l)}
  at(bench,-9.5,.7,3.7,Math.PI);G.add(bench);const b2=bench.clone();at(b2,-16.5,.7,3.7,Math.PI);G.add(b2);
  for(const [x,z] of [[-8,2.3],[-19,2.3]]){const L=new THREE.Group();const p=cyl(.05,.07,2.6,paint('#231a17',{seed:541}),8);p.position.y=1.3;L.add(p);const lb=box(.3,.4,.3,paint('#231a17',{seed:541}),{bevel:.03});lb.position.y=2.7;L.add(lb);const lg=sph(.12,glow('#ffd59a',1.5));lg.position.y=2.7;lg.userData.noAO=true;L.add(lg);at(L,x,.7,z);G.add(L)}
  for(let i=0;i<5;i++){const c=box(.5,.4,.4,paint(['#a8743f','#8a5a33'][i%2],{seed:542+i%2}),{bevel:.03});at(c,-6.6-r()*.6,.9+(i>2?.4:0),3.2+r()*.8,r());G.add(c)}
  // Wasserturm
  const wt=new THREE.Group();const tank=cyl(1.1,1.1,1.6,new THREE.MeshStandardMaterial({map:planksTex(4,2,543,{base:'#6b4a30',pw:.2}),roughness:.8}),20);tank.position.y=4.2;wt.add(outline(tank,1.02,.7,{boil:false}));
  const tr=new THREE.Mesh(new THREE.ConeGeometry(1.25,.6,20),paint('#3a3f47',{seed:544}));tr.position.y=5.3;wt.add(tr);for(const [lx,lz] of [[-.7,-.7],[.7,-.7],[-.7,.7],[.7,.7]]){const l=box(.12,3.4,.12,paint('#5a3e2a',{seed:527}),{bevel:.01});l.position.set(lx,1.7,lz);wt.add(l)}
  const sp=cyl(.08,.08,1.4,paint('#232628',{seed:520}),8);sp.position.set(1.1,3.6,0);sp.rotation.z=.9;wt.add(sp);at(wt,-24,0,-4.2);G.add(wt);
  // ---- Felsen / Canyon-Kulisse, Holzbrücke ----
  const RK=[[-30,-30,14,16,9,'mesa'],[-12,-38,10,22,8,'spire'],[4,-34,16,14,10,'mesa'],[20,-30,9,19,7,'spire'],[34,-22,12,12,9,'wall'],[-44,-14,10,13,8,'wall'],[46,-6,10,15,10,'mesa'],[30,24,14,12,10,'mesa'],[-6,32,16,16,10,'wall'],[-34,22,12,14,9,'mesa'],[12,-52,24,26,12,'mesa'],[-28,-55,22,24,10,'spire'],[50,18,12,18,9,'spire'],[-50,8,12,10,9,'mesa']];
  RK.forEach(([x,z,w,h,d,k],i)=>rock(G,x*1.45,z*1.45,{w:w*1.5,h:h*1.45,d:d*1.5,kind:k,seed:550+i,shade:i%3}));
  const tre=new THREE.Group();const tw=paint('#5a3e2a',{seed:570});for(let i=0;i<9;i++){const x=i*2.6;for(const dz of [-.8,.8]){const l=box(.18,8,.18,tw,{bevel:.02});at(l,x,4,dz,0,dz*.06);tre.add(l)}
    for(let k=0;k<4;k++){const cr=box(2.7,.12,.12,tw,{bevel:.01});at(cr,x+1.3,1.2+k*2,-.85,0,0,(k%2?1:-1)*.6);tre.add(cr);const cr2=cr.clone();cr2.position.z=.85;tre.add(cr2)}}
  const deck=box(23,.35,2.2,tw,{bevel:.03});at(deck,10.4,8.15,0);tre.add(deck);at(tre,-36,0,-24,.25);G.add(tre);
  // Vegetation (abseits der Gleise und Wege)
  let k=0;for(let i=0;i<80;i++){const x=-40+r()*80,z=-22+r()*40;if(Math.abs(z)<3.6||(x>-21&&x<-4&&z>1&&z<9)||(Math.hypot(x-BOX.x,z-BOX.z)<3.5)||(x>-1&&z>-2&&z<4&&x<30))continue;
    const t=r();if(t<.55)bush(G,x,z,.7+r()*.8,600+k);else if(t<.8)aloe(G,x,z,.8+r()*.5,700+k);else acacia(G,x,z,.8+r()*.4,800+k);k++}
  // ---- Zug ----
  const train=new THREE.Group();const wheels=[];const L=loco();train.add(L.g);wheels.push(...L.wheels);const parts={};
  for(const [k2,cx] of consist().slice(1).map(c=>[c[0],c[1]])){const o=k2==='tender'?tender(wheels):k2==='car'?carriage(wheels):van(wheels,580+k2.length);o.position.x=cx;train.add(o);parts[k2]=o}
  for(const c of consist())if(c[0]!=='loco'){const cp=box(.5,.1,.1,paint('#232628',{seed:520}),{bevel:.01});at(cp,c[1]+c[2]/2+.22,.95,0);train.add(cp)}
  G.add(train);
  const smoke=steam(G,{n:30,color:0xdcd6d0,size:.9,rise:1.6,life:2.2,drift:[-.9,0,0]}),wh=steam(G,{n:16,color:0xffffff,size:.55,rise:1.1,life:.9});
  const sunDir=[.55,.8,.55];
  return {G,origin,outdoor:true,train,consist:consist(),fog:{day:[0xd8c8b0,35,170],gold:[0xe8a070,30,150]},
    lighting:{'exterior-sunny':{toLight:sunDir,center:[0,1,-2],extent:16},'golden-hour':{toLight:[.8,.35,.3],center:[0,1,-2],extent:18,practicals:[{pos:[BOX.x,3.8,BOX.z+1.2],color:'#ffc070',intensity:3,distance:6}]}},
    apply(o,t,preset,cam,lt){SK.set(preset==='golden-hour',preset==='golden-hour'?1.05:1.15);
      const tx=o.trainX??-60;train.position.x=tx;train.visible=o.trainX!=null;
      for(const [w,rr] of wheels){if(rr>0)w.rotation.z=-tx/rr;else{const a=-tx/.55;w.position.y=.75+Math.sin(a)*.12;w.position.x=-3.1+Math.cos(a)*.12}}
      const chim=L.chimney.clone().add(train.position),whp=L.whistle.clone().add(train.position);
      const em=[];if(o.chug)for(let e=Math.floor((lt-2.2)/.2)*.2;e<=lt;e+=.2)em.push(e);smoke.update(lt,em,chim);
      const we=[];for(const w0 of o.whistles||[])for(let e=w0;e<w0+.5;e+=.06)we.push(e);wh.update(lt,we,whp);
      sigs[0].rotation.z=-(o.sig1||0)*.7;sigs[1].rotation.z=-(o.sig2||0)*.7;bladeG.rotation.y=-(o.pts||0)*.09;plArm.rotation.z=(o.pts||0)*1.1-.55}};
}
