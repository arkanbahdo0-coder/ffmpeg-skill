// 3D-Toon-Blob (styles/blob-world/SPEC.md „3D-Toon-Blob“, Zielbild hero_target.jpg).
// Echter 3D-Körper (Eiform, Lathe) mit weicher 2-Stufen-Toon-Schattierung, dunkelbrauner Kontur (inverted hull),
// Gesicht als Canvas-Textur auf einem Ausschnitt der Körperoberfläche (dreht sich mit), Schal mit Knoten und hängendem Ende,
// Strich-Arme/-Beine als Röhren (Posen aus POSES, Laufzyklus in Blickrichtung mit Knie-IK), Kugelhände, runde Schuhe,
// 3D-Hüte und Handrequisiten. Gleiche Schnittstelle wie makeCharacter (show/place/draw/mesh/mat), damit main.js beides nutzt.
// Proportionen in Canvas-Pixeln wie blob.js (PPM 820, Fuß bei 0) -> Kadrier-Formel face() in build_film.py gilt weiter.
import * as THREE from 'three';
import {drawBlobFace} from './blob.js';
import {drawMouth} from './character.js';
export const TOON_INK=0x2b1d16;           // dunkelbraun statt schwarz (Lutacyt-Regel)
const PPM=820, OW=.011;                    // Konturbreite in m (vor Skalierung)
const px=v=>v/PPM;
let GRAD=null;
function grad(){if(GRAD)return GRAD;const d=new Uint8Array([120,120,120,255, 132,132,132,255, 236,236,236,255, 255,255,255,255]);
  GRAD=new THREE.DataTexture(d,4,1);GRAD.minFilter=GRAD.magFilter=THREE.LinearFilter;GRAD.generateMipmaps=false;GRAD.needsUpdate=true;return GRAD}
function toonMat(color,extra={}){const m=new THREE.MeshToonMaterial({color,gradientMap:grad(),...extra});m.userData.blobToneMap=true;m.userData.base=new THREE.Color(color);return m}
function inkMat(){const m=new THREE.MeshBasicMaterial({color:TOON_INK,side:THREE.BackSide});m.userData.blobToneMap=true;
  m.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n transformed += normalize(normal) * '+OW.toFixed(4)+';')};return m}
const LIMB_M=new THREE.MeshBasicMaterial({color:TOON_INK});LIMB_M.userData.blobToneMap=true;
const MASK_M=new THREE.MeshBasicMaterial({color:0xffffff});

export function makeToon(scene,{name='toon'}={}){
  const root=new THREE.Group();root.name=name;scene.add(root);
  const rig=new THREE.Group();root.add(rig);
  const body=new THREE.Group();rig.add(body);         // Körper + Gesicht + Schal + Hut (Squash)
  const limbs=new THREE.Group();rig.add(limbs);
  let built=null;   // Cast-Schlüssel, für den die Geometrie gebaut ist
  let parts={};
  const faceC=document.createElement('canvas');const fx=faceC.getContext('2d');
  const faceT=new THREE.CanvasTexture(faceC);faceT.colorSpace=THREE.SRGBColorSpace;faceT.anisotropy=8;
  const ink=inkMat();
  const dummyMat={toneMapped:false,color:new THREE.Color(1,1,1),needsUpdate:false};
  function mask(m){if(!m.userData.mk){const k=new THREE.Mesh(m.geometry,MASK_M);k.layers.set(2);k.userData.noAO=true;m.add(k);m.userData.mk=k}m.userData.mk.geometry=m.geometry}
  function addMesh(par,geo,mat,{outline=false,cast=true}={}){const m=new THREE.Mesh(geo,mat);m.castShadow=cast;m.receiveShadow=true;m.userData.noAO=false;par.add(m);mask(m);
    if(outline){const o=new THREE.Mesh(geo,ink);o.userData.noAO=true;m.add(o);mask(o);m.userData.ol=o}return m}
  function clear(g){for(const c of [...g.children]){g.remove(c);c.traverse(o=>{if(o.geometry&&!o.userData.keepGeo)o.geometry.dispose()})}}

  // Geometrie aus der Cast-Definition
  function build(c){clear(body);clear(limbs);parts={};
    const BH=px((c.blobH||1)*640), BW=(c.blobW||.76)*BH, w2=BW/2, DZ=c.depth||.86;
    const hw=yb=>{const u=1-yb/BH;const k=u<.62?(u-.62)/.62:(u-.62)/.38;return w2*Math.sqrt(Math.max(0,1-k*k))};   // yb = Höhe über Körperunterkante
    const prof=(y0,y1,n)=>{const p=[];for(let i=0;i<=n;i++){const y=y0+(y1-y0)*(.5-.5*Math.cos(Math.PI*i/n));p.push(new THREE.Vector2(Math.max(hw(y),.0005),y))}return p};
    const bodyGeo=new THREE.LatheGeometry(prof(0,BH,40),56);bodyGeo.scale(1,1,DZ);
    const col=new THREE.Color(c.color||'#2fb5a6');
    const bm=toonMat(col);parts.bodyMat=bm;
    parts.body=addMesh(body,bodyGeo,bm,{outline:true});
    // Glanzlicht (kleiner weicher Fleck oben, leicht seitlich)
    const hlT=new THREE.CanvasTexture((()=>{const k=document.createElement('canvas');k.width=k.height=128;const g=k.getContext('2d');const r=g.createRadialGradient(64,64,2,64,64,62);r.addColorStop(0,'rgba(255,255,255,.75)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,128,128);return k})());
    const hl=new THREE.Mesh(new THREE.PlaneGeometry(BW*.2,BW*.12),new THREE.MeshBasicMaterial({map:hlT,transparent:true,depthWrite:false}));hl.material.userData.blobToneMap=true;
    const hy=BH*.86;hl.position.set(-w2*.38,hy,hw(hy)*DZ*.93);hl.rotation.set(-.5,-.45,.25);hl.userData.noAO=true;body.add(hl);parts.hl=hl;
    // Gesicht: Ausschnitt derselben Oberfläche, etwas größer
    const fc=BH*.665, fy0=fc-BW*.46, fy1=Math.min(BH*.985,fc+BW*.36);const PHI=2.1;
    const fg=new THREE.LatheGeometry(prof(fy0,fy1,24),40,-PHI/2,PHI);fg.scale(1.012,1,DZ*1.012);
    const rF=hw(fc);const arc=PHI*rF*(1+DZ)/2;const P=1500;faceC.width=Math.round(arc*P);faceC.height=Math.round((fy1-fy0)*P);
    parts.faceGeo={P,fc,fy0,fy1,BW,arc};
    const fm=new THREE.MeshToonMaterial({map:faceT,gradientMap:grad(),transparent:true,alphaTest:.5,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});fm.userData.blobToneMap=true;
    parts.face=addMesh(body,fg,fm,{cast:false});
    // Schal
    const ex=c.extras||{};
    if(ex.scarf){const ys=BH*.37, th=BW*.11;const R=hw(ys+th*.3)+.006;
      const sm=toonMat(new THREE.Color(ex.scarf));parts.scarfMat=sm;
      const tg=new THREE.TorusGeometry(R,th*.5,14,56);tg.rotateX(Math.PI/2);tg.scale(1,1,DZ*1.02);tg.translate(0,ys+th*.4,0);
      parts.scarf=addMesh(body,tg,sm,{outline:true});
      const ka=.55;const kx=Math.sin(ka)*R,kz=Math.cos(ka)*R*DZ;
      const kn=addMesh(body,new THREE.SphereGeometry(th*.62,18,14),sm,{outline:true});kn.position.set(kx,ys+th*.4,kz+th*.25);kn.scale.set(1,.85,.8);
      // hängendes Ende: flache, leicht gebogene Bahn mit Fransen
      const tl=new THREE.Group();tl.position.set(kx+th*.1,ys+th*.3,kz+th*.45);body.add(tl);parts.tail=tl;
      const tw=th*.95,tlh=BH*.3;const tg2=new THREE.BoxGeometry(tw,tlh,th*.22,1,6,1);tg2.translate(0,-tlh/2,0);
      const pos=tg2.attributes.position;for(let i=0;i<pos.count;i++){const y=pos.getY(i);pos.setZ(i,pos.getZ(i)+Math.pow(-y/tlh,2)*th*.6);pos.setX(i,pos.getX(i)*(1+(-y/tlh)*.12))}tg2.computeVertexNormals();
      addMesh(tl,tg2,sm,{outline:true});
      const fr=new THREE.Mesh(new THREE.BoxGeometry(tw*.9,th*.35,th*.12),LIMB_M);fr.position.set(0,-tlh-th*.12,th*.6);tl.add(fr);mask(fr);
      const stripe=new THREE.Mesh(new THREE.BoxGeometry(tw*1.01,th*.09,th*.25),LIMB_M);stripe.position.set(0,-tlh*.72,th*.52);tl.add(stripe);mask(stripe)}
    if(ex.bowtie){const bt=toonMat(new THREE.Color(ex.bowtie));const y=BH*.4;const z=hw(y)*DZ+.01;
      for(const sd of [-1,1]){const g=new THREE.ConeGeometry(BW*.09,BW*.16,4);g.rotateZ(sd*Math.PI/2);const m=addMesh(body,g,bt,{outline:true});m.position.set(sd*BW*.075,y,z);m.scale.set(1,1,.4)}
      const k=addMesh(body,new THREE.SphereGeometry(BW*.035,10,8),bt,{outline:true});k.position.set(0,y,z+.005)}
    // Haarbüschel (Hauptfigur) oben
    if(c.tuft&&!c.hat){const tc=toonMat(new THREE.Color(c.tuft===true?c.color:c.tuft));
      for(const [dx,ang,len] of [[-.035,-.5,.11],[0,-.05,.14],[.035,.45,.1]]){const g=new THREE.SphereGeometry(.035,14,10);g.scale(1,len/.07,.55);g.translate(0,len*.5,0);
        const m=addMesh(body,g,tc,{outline:true});m.position.set(dx,BH-.03,.0);m.rotation.z=-ang;m.scale.setScalar(BW/.5)}}
    // Hut
    if(c.hat){const h=c.hat,hc=toonMat(new THREE.Color(h.color||'#3b3f47')),band=toonMat(new THREE.Color(h.band||'#231a17'));const top=BH-.01,k=BW/.47;const hg=new THREE.Group();hg.position.set(0,top-.02*k,0);hg.rotation.z=h.tilt??-.08;body.add(hg);
      const cy=(r1,r2,hh,m,y)=>{const x=addMesh(hg,new THREE.CylinderGeometry(r1*k,r2*k,hh*k,32),m,{outline:true});x.position.y=y*k;return x};
      if(h.type==='tophat'){cy(.17,.17,.014,hc,.008);cy(.095,.1,.24,hc,.13);cy(.102,.102,.04,band,.04)}
      else if(h.type==='bowler'){cy(.16,.16,.012,hc,.006);const d=addMesh(hg,new THREE.SphereGeometry(.105*k,24,14,0,Math.PI*2,0,Math.PI/2),hc,{outline:true});d.scale.y=1.05;cy(.106,.106,.03,band,.02)}
      else if(h.type==='cap'){const d=addMesh(hg,new THREE.SphereGeometry(.12*k,24,12,0,Math.PI*2,0,Math.PI/2),hc,{outline:true});d.scale.y=.55;const v=cy(.09,.09,.012,hc,.004);v.position.z=.1*k;v.scale.z=.8}
      else if(h.type==='flat'){cy(.12,.13,.05,hc,.025);const v=cy(.08,.08,.01,hc,.004);v.position.z=.1*k}}
    // Schuhe, Hände
    const sg=new THREE.SphereGeometry(.05,16,12);sg.scale(1,.62,1.45);sg.userData={};
    parts.shoe=[0,1].map(()=>{const m=new THREE.Mesh(sg,LIMB_M);m.castShadow=true;limbs.add(m);mask(m);m.userData.keepGeo=true;return m});
    const hg=new THREE.SphereGeometry(.028,14,10);parts.hand=[0,1].map(()=>{const m=new THREE.Mesh(hg,LIMB_M);m.castShadow=true;limbs.add(m);mask(m);m.userData.keepGeo=true;return m});
    parts.tubes=[0,1,2,3].map(()=>{const m=new THREE.Mesh(new THREE.BufferGeometry(),LIMB_M);m.castShadow=true;limbs.add(m);mask(m);return m});
    parts.prop=new THREE.Group();limbs.add(parts.prop);parts.propKey=null;
    parts.dims={BH,BW,w2,DZ,hw};
  }
  function tube(i,pts,r){const m=parts.tubes[i];m.geometry.dispose();const cv=new THREE.CatmullRomCurve3(pts);m.geometry=new THREE.TubeGeometry(cv,16,r,8,false);mask(m)}

  // Handrequisiten (3D, im Toon-Stil)
  function propMesh(kind){const g=new THREE.Group();const o={outline:true};
    if(kind==='cup'){const w=toonMat(new THREE.Color('#f4efe6'));const c=addMesh(g,new THREE.CylinderGeometry(.04,.032,.07,20),w,o);c.position.y=.02;
      const cof=new THREE.Mesh(new THREE.CircleGeometry(.036,20),toonMat(new THREE.Color('#5a3418')));cof.rotation.x=-Math.PI/2;cof.position.y=.052;g.add(cof);
      const s=addMesh(g,new THREE.CylinderGeometry(.07,.06,.01,24),w,o);s.position.y=-.018;const hd=addMesh(g,new THREE.TorusGeometry(.018,.006,8,16),w,o);hd.position.set(.045,.025,0)}
    else if(kind==='suitcase'){const b=toonMat(new THREE.Color('#8a4b2a'));const c=addMesh(g,new THREE.BoxGeometry(.3,.21,.09),b,o);c.position.y=-.14;
      const st=toonMat(new THREE.Color('#e0b74a'));for(const x of [-.08,.08]){const s=new THREE.Mesh(new THREE.BoxGeometry(.03,.215,.095),st);s.position.set(x,-.14,0);g.add(s)}
      const h=new THREE.Mesh(new THREE.TorusGeometry(.04,.009,8,16,Math.PI),LIMB_M);h.position.y=-.03;g.add(h)}
    else if(kind==='whistle'){const m=toonMat(new THREE.Color('#d9b54a'));const c=addMesh(g,new THREE.CylinderGeometry(.035,.035,.16,14),m,o);c.rotation.z=Math.PI/2;const b=addMesh(g,new THREE.SphereGeometry(.06,14,10),m,o);b.position.x=.1;const rg=addMesh(g,new THREE.TorusGeometry(.03,.009,6,12),m,o);rg.position.x=-.1}
    else if(kind==='bar'){const m=toonMat(new THREE.Color('#6b6f78'));const c=addMesh(g,new THREE.CylinderGeometry(.012,.012,.55,10),m,o);c.rotation.z=Math.PI/2;c.position.x=-.18}
    else if(kind==='paper'){const m=toonMat(new THREE.Color('#f3ead6'),{side:THREE.DoubleSide});const p=addMesh(g,new THREE.PlaneGeometry(.18,.24),m,o);p.position.set(0,.06,.02)}
    else if(kind==='key'){const m=toonMat(new THREE.Color('#d9b54a'));const r=addMesh(g,new THREE.TorusGeometry(.04,.012,8,14),m,o);const s=addMesh(g,new THREE.BoxGeometry(.016,.12,.012),m,o);s.position.y=-.09;const t=addMesh(g,new THREE.BoxGeometry(.04,.016,.012),m,o);t.position.set(.02,-.14,0);const tag=addMesh(g,new THREE.BoxGeometry(.06,.09,.01),toonMat(new THREE.Color('#c9342b')),o);tag.position.set(-.05,-.05,0)}
    else if(kind==='pane'){const f=toonMat(new THREE.Color('#f4efe6'));for(const [w,h,x,y] of [[.34,.025,0,.22],[.34,.025,0,-.22],[.025,.46,-.16,0],[.025,.46,.16,0]]){const m=addMesh(g,new THREE.BoxGeometry(w,h,.025),f,o);m.position.set(x,y+.05,.03)}
      const gl=new THREE.Mesh(new THREE.PlaneGeometry(.31,.42),new THREE.MeshBasicMaterial({color:'#cfeaff',transparent:true,opacity:.45,side:THREE.DoubleSide,depthWrite:false}));gl.position.set(0,.05,.03);g.add(gl);
      const gs=new THREE.Mesh(new THREE.PlaneGeometry(.04,.3),new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.8,side:THREE.DoubleSide,depthWrite:false}));gs.position.set(-.05,.08,.035);gs.rotation.z=-.6;g.add(gs)}
    else if(kind==='pen'){const m=toonMat(new THREE.Color('#2a2a33'));const c=addMesh(g,new THREE.CylinderGeometry(.006,.006,.12,8),m,o);c.rotation.z=.6}
    return g}

  return {mesh:root,sh:null,mat:dummyMat,isToon:true,
    show(v){root.visible=v},
    // yaw: zusätzliche Drehung (Grad) gegenüber „zur Kamera“; abs: absolute Blickrichtung (Grad, 0 = +z)
    place(pos,cam,lightDir,scale=1,o={}){root.position.copy(pos);root.scale.setScalar(scale);
      let y=Math.atan2(cam.position.x-pos.x,cam.position.z-pos.z);
      if(o.abs!=null)y=o.abs*Math.PI/180;else if(o.walkYaw!=null)y=o.walkYaw;
      root.rotation.set(0,y+(o.yaw||0)*Math.PI/180,0)},
    // Helligkeit der Körperfarbe an das Licht anpassen (Neutral-Tonemapping): lit ≈ Zielfarbe
    setGain(k){if(!built)return;for(const m of [parts.bodyMat,parts.scarfMat])if(m){m.color.copy(m.userData.base).multiplyScalar(k)}
      body.traverse(o=>{if(o.material&&o.material.userData&&o.material.userData.base&&o.material!==parts.bodyMat&&o.material!==parts.scarfMat)o.material.color.copy(o.material.userData.base).multiplyScalar(k)});
      if(parts.face)parts.face.material.color.setScalar(k)},
    draw(s){const c=s.cast;const key=JSON.stringify([c.color,c.blobH,c.blobW,c.extras,c.hat,c.tuft,c.depth]);if(built!==key){build(c);built=key}
      const D=parts.dims,{BH,BW,w2,DZ,hw}=D;const t=s.t||0;
      // ---- Gesicht ----
      const F=parts.faceGeo;fx.clearRect(0,0,faceC.width,faceC.height);
      const cyPx=(F.fy1-F.fc)*F.P;fx.save();drawBlobFace(fx,s.face||{},faceC.width/2,cyPx,F.BW*F.P*.9,{...c,extras:{...(c.extras||{})},lid:c.lid||c.color},{drawMouth});fx.restore();faceT.needsUpdate=true;
      // ---- Beine / Hüfte ----
      const legLen=px((c.legs||1)*300);const wk=s.walk;let drop=0;if(wk)drop=(1-Math.abs(Math.cos(wk.phase)))*px(16)*(wk.amp||1);
      let hipY=legLen-drop;if(s.sit)hipY=legLen*.62;
      const bottom=hipY-px(22);
      const sq=s.sq||1;body.scale.set(1/Math.sqrt(sq),sq,1/Math.sqrt(sq));body.position.y=bottom;
      const jig=wk?Math.sin(wk.phase*2)*.012:0;body.rotation.z=jig+(s.tilt||0);body.rotation.x=(s.lean||0)*Math.PI/180;
      if(parts.tail)parts.tail.rotation.x=-.08+Math.sin(t*2.2)*.05+(wk?Math.sin(wk.phase)*.1:0);
      const L1=px((c.legs||1)*300+24)/2*1.06;
      for(const [i,sd] of [[0,-1],[1,1]]){const h=new THREE.Vector3(sd*BW*.17,hipY+.01,0);let f=new THREE.Vector3(sd*BW*.23,.016,.0);
        if(wk){const p=wk.phase+(sd>0?Math.PI:0),a=wk.amp||1;f.set(sd*BW*.2,.016+Math.max(0,Math.cos(p))*.11*a,Math.sin(p)*.15*a)}
        if(s.sit)f.set(sd*BW*.24,.016,.24);
        // Knie-IK in der Ebene (z,y), Knie nach vorn
        const dz=f.z-h.z,dy=f.y-h.y,d=Math.min(Math.hypot(dz,dy),L1*2-.001);const a=d/2,hh=Math.sqrt(Math.max(0,L1*L1-a*a));const ux=dz/Math.max(d,1e-4),uy=dy/Math.max(d,1e-4);
        const k=new THREE.Vector3((h.x+f.x)/2,h.y+uy*a+ux*hh,h.z+ux*a-uy*hh);if(k.z<h.z-.02)k.z=Math.abs(k.z);
        tube(i,[h,k,f],.0115);const sh=parts.shoe[i];sh.position.set(f.x,f.y+.012,f.z+.035);sh.rotation.set(wk?-Math.max(0,Math.sin(wk.phase+(sd>0?Math.PI:0)))*.4:0,sd*.1,0)}
      // ---- Arme ----
      const P=s.pose||{armL:[[0,0],[-60,120],[-22,225]],armR:[[0,0],[60,120],[22,225]]};const AS=(c.armScale||1)*1.22;
      const ay=BH*.34;const sx=hw(ay)-px(14);
      const zAt=(x,y)=>{const yb=y-bottom;if(yb<0||yb>BH)return .03;const r=hw(yb);if(Math.abs(x)>=r)return .03;return Math.sqrt(1-(x/r)**2)*r*DZ+.035};
      const hands=[];
      for(const [i,arm,sd] of [[2,P.armL,-1],[3,P.armR,1]]){const pts=arm.map(([dx,dy])=>{const x=sd*sx+px(dx)*AS,y=bottom+ay-px(dy)*AS;return new THREE.Vector3(x,y,0)});
        pts.forEach((p,j)=>{p.z=j===0?0:Math.max(zAt(p.x,p.y),j===2?.04:.02)+(s.armFwd||0)});
        const mid=new THREE.Vector3().addScaledVector(pts[0],.25).addScaledVector(pts[1],.5).addScaledVector(pts[2],.25);
        const sw=wk?Math.sin(wk.phase+(sd>0?0:Math.PI))*.09:0;pts[2].z+=sw;mid.z+=sw*.5;
        tube(i,[pts[0],mid,pts[2]],.0105);parts.hand[i-2].position.copy(pts[2]);hands.push(pts[2])}
      // ---- Requisit in der rechten Hand ----
      if(parts.propKey!==(s.prop||null)){clear(parts.prop);parts.propKey=s.prop||null;if(s.prop){parts.prop.add(propMesh(s.prop))}}
      if(s.prop){parts.prop.position.copy(s.prop==='paper'?hands[0].clone().lerp(hands[1],.5):hands[1]);parts.prop.rotation.set(0,0,s.propRot||0)}
    }};
}
