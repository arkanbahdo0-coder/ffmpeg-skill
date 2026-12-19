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
