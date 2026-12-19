// Sets für „The Emu War“ (Western Australia 1932; eigene Gestaltung, Look „Spielzeugwelt“, keine echten Marken/Abzeichen).
// buildWheat: Heimat-Set. Feldweg entlang x (z=0, rote Erde), Zaun bei z=-2,2 (Pfosten + Draht), dahinter Weizenfeld bis z≈-70,
//   Farmhaus (Wellblechdach, Veranda, Wassertank) links hinten, Windrad rechts hinten, Eukalyptusbäume, niedrige Hügel am Horizont.
//   Zustände: guns (Liste [x,z,yaw] für Lewis-MGs auf Dreibein), hero ({x,z,pose,eyes,dir} = einzelner Emu mit Mimik),
//   wall (Emu-Wand am Horizont ein/aus), flock ('graze'|'run'|'scatter'), crate (Munitionskiste [x,z] mit Aufschrift „10,000“).
import * as THREE from 'three';
import {skyDome,horizon,earthMat,flat,rbox,put,cylm,plankMat,tree,hex} from '../world.js';
import {rng,tex} from '../painted.js';
import {makeEmu,makeFlock} from '../emu.js';
export const WB={FENCE:-2.2,FIELD:-2.8};

// Weizenbüschel: Textur mit Halmen, Ähren und Tuschelinien; als gekreuzte Ebenen instanziert
function wheatTex(seed){return tex(256,256,(x,W,H)=>{x.clearRect(0,0,W,H);const r=rng(seed);
  for(let i=0;i<44;i++){const bx=W*(.05+r()*.9),lean=(r()-.5)*36,top=H*(.05+r()*.25),col=['#e8b84a','#d9a63a','#f0c75e','#c99632'][i%4];
    x.strokeStyle=col;x.lineWidth=2.6;x.beginPath();x.moveTo(bx,H);x.quadraticCurveTo(bx+lean*.3,H*.6,bx+lean,top+26);x.stroke();
    // Ähre: Körner als kleine Ellipsen, dunkle Kontur
    for(let k=0;k<7;k++){const px=bx+lean,py=top+24-k*5;x.fillStyle=col;x.beginPath();x.ellipse(px+(k%2?2.6:-2.6),py,3,5.2,(k%2?.5:-.5),0,7);x.fill();
      x.strokeStyle='rgba(78,58,50,.7)';x.lineWidth=1.2;x.stroke()}
    x.strokeStyle='rgba(78,58,50,.5)';x.lineWidth=1.5;x.beginPath();x.moveTo(bx+lean,top-16);x.lineTo(bx+lean+(r()-.5)*10,top-34);x.stroke()}});}
function wheatField(G,{x0,x1,z0,z1,step,h=.95,seed=5,skip=null}){const r=rng(seed);const P=[];
  for(let z=z0;z<z1;z+=step)for(let x=x0;x<x1;x+=step){const px=x+(r()-.5)*step*.8,pz=z+(r()-.5)*step*.8;if(skip&&skip(px,pz))continue;P.push([px,pz,r()])}
  const geo=new THREE.PlaneGeometry(1.1,h);geo.translate(0,h/2,0);const g2=geo.clone().rotateY(Math.PI/2);
  const wt=wheatTex(seed);const mat=new THREE.MeshStandardMaterial({map:wt,alphaTest:.45,side:THREE.DoubleSide,roughness:.85,emissive:'#ffffff',emissiveMap:wt,emissiveIntensity:.42}); // Gegenlicht: Halme leuchten durch
  for(const gg of [geo,g2]){const im=new THREE.InstancedMesh(gg,mat,P.length);const M=new THREE.Matrix4(),q=new THREE.Quaternion(),s=new THREE.Vector3();
    P.forEach(([px,pz,k],i)=>{q.setFromAxisAngle(new THREE.Vector3(0,1,0),k*3);const sc=.8+k*.45;s.set(sc,sc*(.85+k*.3),sc);M.compose(new THREE.Vector3(px,0,pz),q,s);im.setMatrixAt(i,M)});
    im.castShadow=false;im.receiveShadow=true;G.add(im)}}

// Lewis-MG auf Dreibein (eigene vereinfachte Form): Kühlmantel, Trommelmagazin, Holzschaft. Mündung zeigt nach -z (lokal).
export function lewisGun(G,x,z,yaw=0){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=yaw;G.add(g);
  const steel=flat('#5d646c',{rough:.32,metal:.45}),dark=flat('#3a3f45',{rough:.4,metal:.35}),wood=flat('#8a5a32',{rough:.7});
  for(let k=0;k<3;k++){const a=k/3*Math.PI*2+.5;const l=cylm(.018,.024,1.05,dark,8);l.position.set(Math.cos(a)*.28,.47,Math.sin(a)*.28);l.rotation.set(Math.sin(a)*.32,0,-Math.cos(a)*.32);l.castShadow=true;g.add(l)}
  put(g,cylm(.05,.06,.12,dark,10),0,.98,0);
  const gun=new THREE.Group();gun.position.set(0,1.08,0);g.add(gun);
  // Kühlmantel mit Rippen-Ringen
  const sh=cylm(.07,.07,.78,steel,18);sh.rotation.x=Math.PI/2;sh.position.z=-.42;gun.add(sh);
  for(let k=0;k<9;k++){const ring=new THREE.Mesh(new THREE.TorusGeometry(.071,.007,5,18),dark);ring.position.z=-.08-k*.085;gun.add(ring)}
  const mz=cylm(.03,.045,.1,dark,10);mz.rotation.x=Math.PI/2;mz.position.z=-.86;gun.add(mz);
  put(gun,rbox(.12,.14,.32,steel,.02),0,0,.06);
  const drum=cylm(.17,.17,.06,dark,24);drum.position.set(0,.11,.0);gun.add(drum);const hub=cylm(.04,.04,.08,steel,10);hub.position.set(0,.13,0);gun.add(hub);
  const st=rbox(.08,.13,.42,wood,.03);st.position.set(0,-.04,.38);st.rotation.x=.12;gun.add(st);put(gun,rbox(.05,.14,.06,wood,.02),0,-.12,.16);
  gun.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});return {g,gun}}

// Farmhaus: Holzverschalung, Wellblechdach, Veranda, Wassertank
function farmhouse(G,x,z,ry=0){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;G.add(g);
  const wall=plankMat({base:'#efe3c4',seed:51,planks:10,tile:1.2,seam:.6,seamW:4});
  put(g,rbox(7,2.9,5,wall,.03),0,1.45,0);
  const tin=tex(512,256,(x,W,H)=>{for(let i=0;i<32;i++){x.fillStyle=i%2?'#b0402f':'#c9553d';x.fillRect(i*W/32,0,W/32,H)}x.fillStyle='rgba(255,230,200,.25)';for(let i=0;i<32;i+=2)x.fillRect(i*W/32+2,0,3,H)},{repeat:[2,1]});
  const rm=new THREE.MeshStandardMaterial({map:tin,roughness:.4,metalness:.3});
  for(const sd of [-1,1]){const p=rbox(7.8,.08,3.4,rm,.01);p.position.set(0,3.55,sd*1.45);p.rotation.x=sd*.5;g.add(p)}
  // Veranda vorn (+z)
  const vr=rbox(7.6,.06,2.2,rm,.01);vr.position.set(0,2.65,3.5);vr.rotation.x=.12;g.add(vr);
  for(const px of [-3.6,-1.2,1.2,3.6])put(g,cylm(.07,.07,2.6,flat('#f2ead6'),8),px,1.3,4.5);
  put(g,rbox(7.6,.12,2.2,plankMat({base:'#9a6a40',seed:52,planks:6,tile:1.2}),.01),0,.06,3.5);
  // Fenster mit warmem Licht + Tür
  for(const px of [-2.2,2.2]){put(g,rbox(1.1,1.1,.06,flat('#2f3a44'),.01),px,1.7,2.52);put(g,rbox(.95,.95,.05,flat('#ffd58a',{emissive:'#ffb24a',ei:.6}),.01),px,1.7,2.54);
    put(g,rbox(1.3,.08,.1,flat('#3f6f4f'),.01),px,2.3,2.56);put(g,rbox(1.3,.08,.1,flat('#3f6f4f'),.01),px,1.1,2.56)}
  put(g,rbox(1,2,.06,flat('#3f6f4f'),.01),0,1,2.52);
  // Wassertank (Wellblech-Zylinder) neben dem Haus
  const tk=cylm(1.1,1.1,2.2,new THREE.MeshStandardMaterial({map:tex(256,128,(x,W,H)=>{for(let i=0;i<14;i++){x.fillStyle=i%2?'#aeb6bd':'#c4ccd2';x.fillRect(0,i*H/14,W,H/14)}}),roughness:.35,metalness:.5}),20);
  tk.position.set(4.9,1.6,1);g.add(tk);put(g,rbox(2.4,.5,2.4,flat('#8a6a48'),.02),4.9,.25,1);
  g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});return g}

// Windrad (Wasserpumpe) mit Gittermast; Rad dreht sich (apply)
function windmill(G,x,z){const g=new THREE.Group();g.position.set(x,0,z);G.add(g);const m=flat('#6a6f76',{rough:.5,metal:.4});
  for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]]){const l=cylm(.05,.05,9.2,m,6);l.position.set(a*.55,4.5,b*.55);l.rotation.set(-b*.06,0,a*.06);g.add(l)}
  for(let y=1.5;y<9;y+=1.6)put(g,rbox(1.2-y*.1,.05,.05,m,.01),0,y,.55-y*.05);
  const hub=new THREE.Group();hub.position.set(0,9.3,.3);g.add(hub);const bl=flat('#d9dde2',{rough:.4,metal:.3});
  for(let k=0;k<16;k++){const v=rbox(.32,1.6,.03,bl,.01);v.position.set(Math.cos(k/16*Math.PI*2)*.95,Math.sin(k/16*Math.PI*2)*.95,0);v.rotation.z=k/16*Math.PI*2-Math.PI/2;v.rotation.y=.35;hub.add(v)}
  put(g,rbox(.2,.2,1.8,m,.02),0,9.3,-.6);put(g,rbox(.05,.9,1,flat('#c9553d'),.01),0,9.3,-1.5);
  g.traverse(o=>{if(o.isMesh)o.castShadow=true});return hub}

// Eukalyptus: heller Stamm, lockere olivgrüne Krone
function gum(G,x,z,s,seed){const r=rng(seed);const g=new THREE.Group();g.position.set(x,0,z);G.add(g);const bark=flat('#e6ddd0',{rough:.8});
  put(g,cylm(.14*s,.22*s,4*s,bark,8),0,2*s,0);for(let k=0;k<3;k++){const b=cylm(.06*s,.1*s,2*s,bark,6);b.position.set((k-1)*.6*s,4.2*s,(r()-.5)*.4*s);b.rotation.z=(k-1)*.5;g.add(b)}
  for(let k=0;k<7;k++){const c=new THREE.Mesh(new THREE.IcosahedronGeometry(1*s*(.6+r()*.5),1),flat(['#7d8f5a','#6b7f4e','#8a9a62'][k%3],{rough:.95}));c.position.set((r()-.5)*2.6*s,4.8*s+r()*1.4*s,(r()-.5)*1.6*s);c.scale.y=.6;c.castShadow=true;g.add(c)}
  g.traverse(o=>{if(o.isMesh)o.castShadow=true});return g}

// Munitionskiste mit Schablonen-Aufschrift
function ammoCrate(G,label){const g=new THREE.Group();G.add(g);put(g,rbox(.7,.42,.42,plankMat({base:'#6f7a4a',seed:61,planks:3,tile:.8}),.02),0,.21,0);
  const t=tex(512,256,(x,W,H)=>{x.clearRect(0,0,W,H);x.fillStyle='#f2ead6';x.textAlign='center';x.textBaseline='middle';x.font='900 110px Poppins';x.fillText(label,W/2,H*.56)});
  const p=new THREE.Mesh(new THREE.PlaneGeometry(.6,.3),new THREE.MeshStandardMaterial({map:t,transparent:true,alphaTest:.3,roughness:.7}));p.position.set(0,.22,.213);p.userData.noAO=true;g.add(p);
  g.traverse(o=>{if(o.isMesh&&o!==p)o.castShadow=true});return g}

// Fernbild-Kulisse: Ebene im Abstand D vor der Kamera, Bild-Horizont (opts.horizon, Anteil von oben) immer auf Augenhöhe;
// Sonnenstrahlen als additive, langsam drehende Strahlen-Scheibe über der gemalten Sonne (opts.sun = [u,v] im Bild).
function backdrop(G,{url,horizon=.5,sun=null,D=140,H=150,aspect=941/1672}){
  const t=new THREE.TextureLoader().load(url);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;
  const ready=new Promise(res=>{const i=new Image();i.onload=res;i.onerror=res;i.src=url});
  const W=H*aspect;const g=new THREE.Group();G.add(g);
  const pl=new THREE.Mesh(new THREE.PlaneGeometry(W,H),new THREE.MeshBasicMaterial({map:t,fog:false,toneMapped:false,depthWrite:false}));pl.renderOrder=-10;pl.userData.noAO=true;g.add(pl);
  let rays=null;if(sun){const rt=tex(512,512,(x,w,h)=>{x.clearRect(0,0,w,h);x.translate(w/2,h/2);
      for(let k=0;k<24;k++){const a=k/24*Math.PI*2,da=Math.PI/24*(k%2?.55:.9);const gr=x.createRadialGradient(0,0,10,0,0,w/2);gr.addColorStop(0,'rgba(255,240,190,.75)');gr.addColorStop(1,'rgba(255,220,140,0)');
        x.fillStyle=gr;x.beginPath();x.moveTo(0,0);x.arc(0,0,w/2,a-da/2,a+da/2);x.closePath();x.fill()}});
    rays=new THREE.Mesh(new THREE.PlaneGeometry(H*.42,H*.42),new THREE.MeshBasicMaterial({map:rt,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false,toneMapped:false}));
    rays.position.set((sun[0]-.5)*W,(.5-sun[1])*H,.5);rays.renderOrder=-9;rays.userData.noAO=true;g.add(rays)}
  return {ready,update(cam,t){const cp=cam.position.clone().sub(G.position);const f=new THREE.Vector3();cam.getWorldDirection(f);f.y=0;f.normalize();
    g.position.set(cp.x+f.x*D,cp.y-(.5-horizon)*H,cp.z+f.z*D);g.rotation.set(0,Math.atan2(-f.x,-f.z),0);
    if(rays){rays.rotation.z=t*.06;rays.material.opacity=.75+.25*Math.sin(t*1.7)}}}}

export function buildWheat(scene,origin,opts={}){
  const G=new THREE.Group();G.position.copy(origin);scene.add(G);const r=rng(1932);
  // KI-Horizont (Test 18.12.2026): gemaltes Fernbild als Kulisse, die mit der Kamera mitwandert; sonst 3D-Himmel + Hügel
  const BG=opts.bg?backdrop(G,opts.bg):null;
  if(!BG){skyDome(G,{seed:32,clouds:12,sun:[.3,.2],zen:'#2a6fe0',mid:'#6fb0f6',hor:'#cfe6f7'});
    horizon(G,{R:150,seed:33,hills:true,layers:[['#8f9a5a',.55,1],['#9fb0a0',.4,1.12],['#a9bfd8',.3,1.25]]})}
  // rote Erde, Feldweg mit Fahrspuren
  const dirt=new THREE.Mesh(new THREE.PlaneGeometry(400,400).rotateX(-Math.PI/2),earthMat({base:'#b8653c',wet:'#9a5232',seed:34,tile:6,ruts:false}));dirt.receiveShadow=true;G.add(dirt);
  const track=new THREE.Mesh(new THREE.PlaneGeometry(300,3.2).rotateX(-Math.PI/2),earthMat({base:'#c97a4a',wet:'#a85e38',seed:35,tile:4,ruts:true}));track.position.set(0,.004,0);track.receiveShadow=true;G.add(track);
  // Fahrspuren (dunklere Streifen) und trockene Grasbüschel auf dem Weg
  const rutM=new THREE.MeshStandardMaterial({color:'#8e4a2a',roughness:1});for(const z of [-.65,.65]){const ru=new THREE.Mesh(new THREE.PlaneGeometry(300,.32).rotateX(-Math.PI/2),rutM);ru.position.set(0,.006,z);ru.receiveShadow=true;G.add(ru)}
  wheatField(G,{x0:-40,x1:40,z0:-1.4,z1:1.6,step:.9,h:.32,seed:9,skip:(x,z)=>Math.abs(Math.abs(z)-.65)<.35||r()<.45});
  // goldener Feldboden unter dem Weizen (damit keine rote Erde durchscheint)
  const fieldGround=new THREE.Mesh(new THREE.PlaneGeometry(300,160).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#c99a42',roughness:.95}));fieldGround.position.set(0,.003,-82);fieldGround.receiveShadow=true;G.add(fieldGround);
  wheatField(G,{x0:-45,x1:45,z0:-30,z1:WB.FIELD,step:.7,seed:5});
  wheatField(G,{x0:-110,x1:110,z0:-75,z1:-30,step:1.5,h:1.0,seed:6});
  wheatField(G,{x0:-18,x1:18,z0:2.2,z1:9,step:.6,h:.7,seed:7,skip:(x,z)=>Math.abs(x-.2)<(z<3.4?.75:1.1)});              // Vordergrund-Weizen (unteres Bilddrittel)
  // Zaun: Holzpfosten + drei Drähte
  const post=flat('#7a5a3a',{rough:.9}),wire=flat('#9aa0a6',{rough:.4,metal:.6});
  for(let x=-60;x<=60;x+=2.4){const p=cylm(.06,.07,1.25,post,7);p.position.set(x,.62,WB.FENCE);p.rotation.z=(r()-.5)*.06;p.castShadow=true;G.add(p)}
  for(const y of [.45,.75,1.05])put(G,rbox(120,.012,.012,wire,.002),0,y,WB.FENCE);
  // Farm, Windrad, Bäume, Heuballen-Reihe
  farmhouse(G,-13,-17,.25);const wheel=windmill(G,7,-26);
  for(const [x,z,s] of [[-4.2,-6.5,1.05],[-24,-26,1.2],[-14,-38,1],[19,-40,1.3],[30,-20,1.1],[-34,-14,1.15],[44,-46,1.4],[-48,-44,1.3]])gum(G,x,z,s,x*7+z);
  // Requisiten: zwei MGs, Munitionskiste, Emus
  const GUNS=[lewisGun(G,0,0,0),lewisGun(G,0,0,0)];
  const CR=ammoCrate(G,'10,000');
  const ink=(window.FILM&&window.FILM.ink)||'#4e3a32';
  const HERO=makeEmu(G,{x:1,z:-2,ink,pose:'peek',eyes:'wide'});
  const WALL=makeFlock(G,{n:110,x0:-26,x1:26,z0:-30,z1:-20,seed:11,ink,s:1});
  G.traverse(o=>{if(o.isMesh&&o.castShadow===undefined)o.castShadow=true});
  const L0={toLight:opts.toLight||[-.55,.62,.55],extent:12,...(opts.ambI?{ambI:opts.ambI}:{})};
  return {G,origin,outdoor:true,
    ready:BG&&BG.ready,
    fog:opts.fog?{'toy-day':opts.fog,'hot-noon':opts.fog,'golden-hour':opts.fog}:{'toy-day':[0xcfe2f0,80,280],'hot-noon':[0xcfe2f0,80,280],'golden-hour':[0xf0c890,70,260]},
    lighting:{'toy-day':{...L0,center:[0,1,-1]},'hot-noon':{...L0,center:[0,1,-1]},'golden-hour':{toLight:[-.7,.42,.45],extent:12,center:[0,1,-1]}},
    apply(o,t,preset,cam,lt){
      const gs=o.guns||[];GUNS.forEach((gn,i)=>{const p=gs[i];gn.g.visible=!!p;if(p){gn.g.position.set(p[0],0,p[1]);gn.g.rotation.y=p[2]||0}});
      CR.visible=!!o.crate;if(o.crate){CR.position.set(o.crate[0],0,o.crate[1]);CR.rotation.y=o.crate[2]||0}
      const h=o.hero;HERO.g.visible=!!h;if(h)HERO.set({x:h.x,z:h.z,pose:h.pose||'stand',eyes:h.eyes||'dot',dir:h.dir||1,phase:(h.run?t*9:0)});
      WALL.list.forEach(b=>b.e.g.visible=!!o.wall);if(o.wall)WALL.update(t,{mode:o.flock||'graze',from:o.flockT||0});
      wheel.rotation.z=t*1.6;if(BG)BG.update(cam,t)}};
}

// ---------- gemeinsame Teile der Außen-Sets ----------
function outdoorSky(G,opts,{hor='#cfe6f7',hills=[['#8f9a5a',.55,1],['#9fb0a0',.4,1.12],['#a9bfd8',.3,1.25]],seed=32}={}){
  const BG=opts.bg?backdrop(G,opts.bg):null;
  if(!BG){skyDome(G,{seed,clouds:12,sun:[.3,.2],zen:'#2a6fe0',mid:'#6fb0f6',hor});horizon(G,{R:150,seed:seed+1,hills:true,layers:hills})}return BG}
function scrub(G,x,z,s,seed){const r=rng(seed);const g=new THREE.Group();g.position.set(x,0,z);G.add(g);
  for(let k=0;k<5;k++){const b=new THREE.Mesh(new THREE.IcosahedronGeometry(.45*s*(.7+r()*.5),1),flat(['#6f7f48','#7d8c52','#5f6f3f'][k%3],{rough:.95}));b.position.set((r()-.5)*1.1*s,.35*s+r()*.3*s,(r()-.5)*.8*s);b.scale.y=.75;b.castShadow=true;b.receiveShadow=true;g.add(b)}return g}
function result(G,origin,opts,BG,center,extra){const L0={toLight:opts.toLight||[-.55,.62,.55],extent:14,center,...(opts.ambI?{ambI:opts.ambI}:{})};
  const fog=opts.fog||[0xcfe2f0,80,280];
  return {G,origin,outdoor:true,ready:BG&&BG.ready,fog:{'toy-day':fog,'hot-noon':fog,'golden-hour':fog},lighting:{'toy-day':L0,'hot-noon':L0,'golden-hour':L0},...extra}}

// Armeelaster um 1930 (eigene vereinfachte Form, olivgrün, ohne Abzeichen): Haube, offenes Führerhaus, Pritsche mit Bordwänden.
// Vorderachse bei +x. MG-Halterung auf der Pritsche (gun). set(x,z,t,{bump}) fährt ihn, Räder drehen, Holpern hebt die Pritsche.
export function armyTruck(G){const g=new THREE.Group();G.add(g);const body=new THREE.Group();g.add(body);
  const olive=flat('#62703c',{rough:.6}),dark=flat('#2c2f2a',{rough:.7}),wood=plankMat({base:'#8a6a44',seed:71,planks:5,tile:1}),chrome=flat('#c9ccd2',{rough:.3,metal:.6});
  put(body,rbox(1.5,.7,1.3,olive,.12),1.55,1.05,0);                         // Motorhaube
  put(body,rbox(.06,.55,1.1,chrome,.02),2.32,1.0,0);                          // Kühlergrill
  for(const sd of [-1,1]){const fe=rbox(1.1,.18,.38,olive,.08);fe.position.set(1.7,.78,sd*.72);fe.rotation.z=-.12;body.add(fe);
    const lp=cylm(.11,.11,.1,chrome,12);lp.rotation.z=Math.PI/2;lp.position.set(2.3,1.25,sd*.5);body.add(lp)}
  put(body,rbox(1.0,1.05,1.5,olive,.08),.45,1.35,0);                          // Führerhaus
  put(body,rbox(.04,.45,1.2,new THREE.MeshStandardMaterial({color:'#3d5a78',roughness:.15,metalness:.2}),.01),.96,1.72,0);
  put(body,rbox(1.1,.08,1.6,olive,.03),.45,1.92,0);                           // Dach
  put(body,rbox(2.6,.14,1.8,wood,.02),-1.35,.9,0);                            // Pritschenboden
  for(const sd of [-1,1])put(body,rbox(2.6,.42,.06,wood,.01),-1.35,1.18,sd*.88);put(body,rbox(.06,.42,1.8,wood,.01),-2.62,1.18,0);
  put(body,rbox(4.8,.14,.9,dark,.02),0,.62,0);                                // Rahmen
  const W=[];for(const x of [1.6,-1.6])for(const sd of [-1,1]){const w=new THREE.Group();w.position.set(x,.45,sd*.82);g.add(w);
    const tyre=new THREE.Mesh(new THREE.TorusGeometry(.33,.12,10,24),dark);w.add(tyre);const hub=cylm(.2,.2,.14,olive,14);hub.rotation.x=Math.PI/2;w.add(hub);
    for(let k=0;k<6;k++){const sp=rbox(.05,.36,.05,chrome,.01);sp.rotation.z=k/6*Math.PI;w.add(sp)}W.push(w)}
  const mount=new THREE.Group();mount.position.set(-1.1,.97,0);body.add(mount);put(mount,cylm(.06,.08,.6,dark,10),0,.3,0);
  const gun=lewisGun(mount,0,0,0);gun.g.children.filter(c=>c.geometry&&c.geometry.type==='CylinderGeometry'&&c.position.y>.4&&c.position.y<.6).forEach(c=>c.visible=false); // Dreibein-Beine weg
  gun.g.position.y=-.45;
  g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});
  return {g,gun,set(x,z,t,{bump=1,yaw=0}={}){g.position.set(x,0,z);g.rotation.y=yaw;W.forEach(w=>w.rotation.z=-x/.45);
    body.position.y=bump*(Math.abs(Math.sin(t*11))*.05+Math.abs(Math.sin(t*4.3))*.04);body.rotation.z=bump*Math.sin(t*7)*.025;body.rotation.x=bump*Math.sin(t*5.1)*.02}}}

// buildDam: Wasserloch an einem Erddamm (Tag 3, Hinterhalt). Wasser bei z≈-9 (Radius ~6), Damm-Wall dahinter, Gebüsch als Deckung
// vorn (z≈1), Emu-Schwarm läuft von hinten (z≈-30) auf die Kamera zu. Zustände: guns [[x,z,yaw]], wall, flock ('graze'|'charge'|'scatter'), flockT,
//   hero ({x,z,pose,eyes,dir}), smoke (0..1, Rauch an der Mündung des ersten MGs = Ladehemmung).
export function buildDam(scene,origin,opts={}){
  const G=new THREE.Group();G.position.copy(origin);scene.add(G);const r=rng(1104);
  const BG=outdoorSky(G,opts,{hor:'#bfe6e8',hills:[['#a86a44',.5,1],['#b98c6a',.38,1.12],['#a9bfd8',.3,1.25]],seed:42});
  const dirt=new THREE.Mesh(new THREE.PlaneGeometry(400,400).rotateX(-Math.PI/2),earthMat({base:'#b8653c',wet:'#9a5232',seed:44,tile:6}));dirt.receiveShadow=true;G.add(dirt);
  // Wasser: türkis mit hellen Glanzstreifen, nasser Uferring
  const wt=tex(512,512,(x,W,H)=>{const gr=x.createRadialGradient(W/2,H/2,20,W/2,H/2,W/2);gr.addColorStop(0,'#2a8fa8');gr.addColorStop(1,'#4fb8c4');x.fillStyle=gr;x.fillRect(0,0,W,H);
    const q=rng(45);x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=3;for(let i=0;i<40;i++){const px=q()*W,py=q()*H,l=20+q()*50;x.beginPath();x.moveTo(px,py);x.lineTo(px+l,py);x.stroke()}});
  const water=new THREE.Mesh(new THREE.CircleGeometry(6,48).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({map:wt,roughness:.08,metalness:.25}));water.scale.set(1.4,1,.75);water.position.set(1,.03,-9);water.receiveShadow=true;G.add(water);
  const bank=new THREE.Mesh(new THREE.RingGeometry(5.6,7.4,48).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:'#7a4128',roughness:1}));bank.scale.set(1.4,1,.75);bank.position.set(1,.012,-9);bank.receiveShadow=true;G.add(bank);
  // Erddamm hinter dem Wasser
  const dm=new THREE.Mesh(new THREE.SphereGeometry(1,32,12,0,Math.PI*2,0,Math.PI/2),earthMat({base:'#a85a36',wet:'#8a4a2a',seed:46,tile:3}));dm.scale.set(14,.9,2.4);dm.position.set(1,0,-16);dm.castShadow=dm.receiveShadow=true;G.add(dm);
  // Gebüsch als Deckung (vorn links/rechts, Lücke in der Mitte für das MG), Bäume, trockenes Gras
  for(const [x,z,s] of [[-1.0,2.3,.8],[1.5,2.1,.85],[-2.2,1.1,1.3],[2.4,1.0,1.25],[-3.4,.2,1.2],[4.2,-.6,1.3],[-6,-3,1.4],[7,-4,1.5]])scrub(G,x,z,s,x*13+z*7);
  for(const [x,z,s] of [[-9,-14,1.2],[11,-17,1.3],[-16,-26,1.1],[18,-30,1.4],[-3,-34,1]])gum(G,x,z,s,x*5+z);
  wheatField(G,{x0:-30,x1:30,z0:-40,z1:3,step:1.1,h:.45,seed:47,skip:(x,z)=>((x-1)/8.6)**2+((z+9)/5.4)**2<1||Math.abs(z+16)<2.6||r()<.35});
  const GUNS=[lewisGun(G,0,0,0)];
  const ink=(window.FILM&&window.FILM.ink)||'#4e3a32';
  const HERO=makeEmu(G,{x:0,z:-5,ink});
  const FLOCK=makeFlock(G,{n:160,x0:-12,x1:14,z0:-24,z1:-6,seed:21,ink,s:1});
  // Rauchwolke (Ladehemmung): weiche graue Kugeln an der Mündung
  const smoke=new THREE.Group();G.add(smoke);for(let k=0;k<7;k++){const p=new THREE.Mesh(new THREE.SphereGeometry(.12+k*.03,10,8),new THREE.MeshStandardMaterial({color:'#8c8f94',roughness:1,transparent:true,opacity:.85}));p.userData.k=k;smoke.add(p)}
  G.traverse(o=>{if(o.isMesh&&o.castShadow===undefined)o.castShadow=true});
  return result(G,origin,opts,BG,[0,1,-2],{apply(o,t,preset,cam,lt){
    const gs=o.guns||[];GUNS.forEach((gn,i)=>{const p=gs[i];gn.g.visible=!!p;if(p){gn.g.position.set(p[0],0,p[1]);gn.g.rotation.y=p[2]||0}});
    const h=o.hero;HERO.g.visible=!!h;if(h)HERO.set({x:h.x,z:h.z,pose:h.pose||'stand',eyes:h.eyes||'dot',dir:h.dir||1,phase:(h.run?t*9:0)});
    FLOCK.list.forEach(b=>b.e.g.visible=!!o.wall);if(o.wall)FLOCK.update(t,{mode:o.flock||'graze',from:o.flockT||0});
    const sk=o.smoke||0;smoke.visible=sk>0&&!!gs[0];if(smoke.visible){const p=gs[0],a=p[2]||0;const mx=p[0]-Math.sin(a)*.95,mz=p[1]-Math.cos(a)*.95;
      smoke.children.forEach(c=>{const k=c.userData.k;c.position.set(mx+Math.sin(k*2.1)*.15*sk,1.1+k*.1*sk+sk*.2,mz+Math.cos(k*1.7)*.1*sk);c.scale.setScalar(.4+sk*1.2);c.material.opacity=.85*(1-sk*.5)})}
    if(BG)BG.update(cam,t)}})}

// buildChase: gerader Feldweg entlang x durch rote Ebene, vereinzelte Büsche und Zaunpfosten, Laster mit MG, Emus laufen voraus.
// Zustände: truck {x0,x1,t0,t1} (fährt von x0 nach x1), bump (Holpern 0..1), flock 'run' + flockT (Emus laufen +x, schneller als der Laster), wall.
export function buildChase(scene,origin,opts={}){
  const G=new THREE.Group();G.position.copy(origin);scene.add(G);const r=rng(1932+3);
  const BG=outdoorSky(G,opts,{hor:'#f2e2c0',hills:[['#b07a52',.45,1],['#c8a07a',.35,1.12],['#a9bfd8',.28,1.25]],seed:52});
  const dirt=new THREE.Mesh(new THREE.PlaneGeometry(600,400).rotateX(-Math.PI/2),earthMat({base:'#bf6a3e',wet:'#a05634',seed:54,tile:6}));dirt.receiveShadow=true;G.add(dirt);
  const road=new THREE.Mesh(new THREE.PlaneGeometry(600,3.6).rotateX(-Math.PI/2),earthMat({base:'#d08a58',wet:'#b06c42',seed:55,tile:4,ruts:true}));road.position.y=.004;road.receiveShadow=true;G.add(road);
  const rutM=new THREE.MeshStandardMaterial({color:'#9a5532',roughness:1});for(const z of [-.82,.82]){const ru=new THREE.Mesh(new THREE.PlaneGeometry(600,.34).rotateX(-Math.PI/2),rutM);ru.position.set(0,.006,z);G.add(ru)}
  wheatField(G,{x0:-150,x1:250,z0:-40,z1:30,step:1.6,h:.35,seed:56,skip:(x,z)=>Math.abs(z)<2.6||r()<.55});   // trockenes Gras
  for(let x=-140;x<250;x+=9+r()*10)scrub(G,x,(r()<.5?-1:1)*(4+r()*14),.9+r()*.6,x|0);
  const post=flat('#7a5a3a',{rough:.9});for(let x=-150;x<250;x+=3.2){const p=cylm(.06,.07,1.2,post,7);p.position.set(x,.6,-6.5);p.rotation.z=(r()-.5)*.08;p.castShadow=true;G.add(p)}
  put(G,rbox(400,.012,.012,flat('#9aa0a6',{metal:.6}),.002),50,.9,-6.5);
  for(let x=-140;x<250;x+=30+r()*25)gum(G,x,-18-r()*20,1+r()*.4,x|0);
  const TR=armyTruck(G);
  const ink=(window.FILM&&window.FILM.ink)||'#4e3a32';
  const FLOCK=makeFlock(G,{n:40,x0:3,x1:16,z0:-4,z1:3,seed:31,ink,s:1});
  G.traverse(o=>{if(o.isMesh&&o.castShadow===undefined)o.castShadow=true});
  return result(G,origin,opts,BG,[4,1,0],{truck:TR,apply(o,t,preset,cam,lt){
    const tr=o.truck;TR.g.visible=!!tr;if(tr){const k=Math.min(1,Math.max(0,(lt-(tr.t0||0))/((tr.t1||1)-(tr.t0||0))));TR.set(tr.x0+(tr.x1-tr.x0)*k,tr.z||0,t,{bump:o.bump??1})}
    FLOCK.list.forEach(b=>b.e.g.visible=!!o.wall);if(o.wall)FLOCK.update(t,{mode:o.flock||'run',dir:1,speed:o.flockSpeed||9,from:o.flockT||0});
    if(BG)BG.update(cam,t)}})}
