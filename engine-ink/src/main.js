// Datengetriebener Player: liest films/<slug>/film.json, renderFrame(i) ist eine reine Funktion der Frame-Nummer.
// Shots, Cast, Sets, Licht-Presets, Übergänge (cut, dissolve, whip, snapZoom mit Bewegungsunschärfe), Laufzyklus,
// Lippenbewegung, Ink-Boil, Untertitel aus Wortzeiten, Tinten-Kreis am Ende.
import * as THREE from 'three';
import {makeCharacter,POSES,drawPOV,setInk} from './character.js';
import {makeToon} from './toon.js';
import {makeBike} from './bike.js';
import {makePost} from './post.js';
import {makeLighting} from './lights.js';
import {boilUpdate,blob,rng} from './common.js';
import {buildStudy} from './sets/study.js';
import {featureEdges} from './featureEdges.js';import {makeDust} from './dust.js';import {motionAt,motionOffset,plantFeet} from './motions.js';import {makeStageFX} from './stagefx.js';
const BUILDERS={study:buildStudy};
try{const m=await import('./sets/hall.js');BUILDERS.hall=m.buildHall}catch(e){}
try{const m=await import('./sets/street.js');BUILDERS.street=m.buildStreet}catch(e){}
try{const m=await import('./sets/listen.js');BUILDERS.listen=m.buildListen}catch(e){}
for(const [k,f,fn] of [['rail','rail','buildRail'],['cabin','cabin','buildCabin'],['market','market','buildMarket'],['office','office','buildOffice'],['napoffice','napoffice','buildNapOffice'],['lounge','nap','buildLounge'],['lab','nap','buildLab'],['schema','nap','buildSchema'],['rest','nap','buildRest'],['platform','platform','buildPlatform'],['city','city','buildCity'],['traincar','trainseat','buildTrainCar'],['endstation','trainseat','buildEndStation'],['linemap','trainseat','buildLineMap'],['bridge','bridge','buildBridge'],['frat','frat','buildFrat'],['flat','flat','buildFlat'],['apron','apron','buildApron'],['hold','hold','buildHold'],['shed','shed','buildShed'],['road','road','buildRoad'],['home','home','buildHome'],['map','map','buildMap'],['thames','thames','buildThames'],['havasu','havasu','buildHavasu'],['council','council','buildCouncil'],['tycoon','tycoon','buildTycoon'],['canal','canal','buildCanal'],['chicago','chicago','buildChicago'],['tremont','tremont','buildTremont'],['vernal','vernal','buildVernal'],['brickyard','vernal','buildBrickyard'],['route','vernal','buildRoute'],['avenue','nyc','buildAvenue'],['loft','nyc','buildLoft'],['press','nyc','buildPress'],['wheat','wheatbelt','buildWheat'],['dam','wheatbelt','buildDam'],['chase','wheatbelt','buildChase'],['emudesk','emudesk','buildEmuDesk'],['square','square','buildSquare'],['desert','desert','buildDesert'],['snow','snow','buildSnow'],['station','station','buildStation']]){try{const m=await import(`./sets/${f}.js`);BUILDERS[k]=m[fn]}catch(e){if(!String(e).includes('Failed to fetch'))console.error('set '+k+': '+e)}}

const q=new URLSearchParams(location.search);const slug=q.get('film')||'great-seal';
const FILM=await (await fetch(`films/${slug}/film.json`)).json();
window.FILM=FILM;setInk(FILM.ink);
if(JSON.stringify(FILM.cast||{}).includes('"sprite"')||FILM.spriteCrowd){const {loadSprites}=await import('./character.js');await loadSprites()}
const W=FILM.width||1080,H=FILM.height||1920,FPS=FILM.fps||30;
const WORDS=FILM.words||(await (await fetch(`films/${slug}/${FILM.wordsFile}`)).json()).words;
await document.fonts.load('800 74px Poppins');await document.fonts.load('700 30px Poppins');await document.fonts.load('800 150px Poppins');await document.fonts.ready;
const renderer=new THREE.WebGLRenderer({antialias:false,preserveDrawingBuffer:true});renderer.setPixelRatio(1);const PX=+(q.get('px')||1),RW=Math.round(W*PX),RH=Math.round(H*PX);renderer.setSize(RW,RH);   // ?px=.5 = Vorschau in halber Auflösung
const TOY=FILM.look==='toy';renderer.toneMapping=TOY?THREE.NeutralToneMapping:THREE.ACESFilmicToneMapping;renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.shadowMap.enabled=true;renderer.localClippingEnabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;
document.getElementById('stage').prepend(renderer.domElement);
const scene=new THREE.Scene();scene.background=new THREE.Color(0x101018);
const camera=new THREE.PerspectiveCamera(45,W/H,.05,200);

// ---- Sets + Licht (jedes Set an eigenem Weltursprung, nur das aktive ist sichtbar) ----
const DUST=makeDust(scene),STAGE=makeStageFX(scene);const SETS={},LIGHTS={};const FEAT=q.has('feat')||!!FILM.featureEdges;const FW=+(q.get('featw')||0);const ML=FW?await import('meshline'):null;const MERGE=FW?(await import('three/addons/utils/BufferGeometryUtils.js')).mergeGeometries:null;
FILM.sets.forEach((sd,i)=>{const o=new THREE.Vector3(...(sd.origin||[i*60,0,0]));const s=BUILDERS[sd.type](scene,o,sd.opts||{});if(FEAT)featureEdges(s.G,{angle:+(q.get('feat'))||30,op:+(q.get('featop')||.5),width:FW,ML,merge:MERGE,res:new THREE.Vector2(W,H)});s.G.visible=false;SETS[sd.id]=s;
  for(const [pr,lo] of Object.entries(s.lighting)){LIGHTS[sd.id+'|'+pr]=makeLighting(scene,pr,{origin:o,...lo})}});
await Promise.all(Object.values(SETS).map(s=>s.ready).filter(Boolean));   // asynchrone Set-Bilder (z. B. KI-Horizont) vor dem ersten Frame
// ---- Figuren-Pool ----
const POOL=[];for(let i=0;i<14;i++){const c=makeCharacter(scene,{name:'a'+i});const b=blob(.7,.28,.5);scene.add(b);c.blob=b;c.show(false);b.visible=false;POOL.push(c)}
const HAS_TOON=Object.values(FILM.cast).some(c=>c.body==='toon');const TPOOL=[];if(HAS_TOON)for(let i=0;i<6;i++){const c=makeToon(scene,{name:'t'+i});c.blob=POOL[i].blob;c.show(false);TPOOL.push(c)}
const chFor=(a,i)=>FILM.cast[a.id].body==='toon'?TPOOL[i]:POOL[i];
// POV-Ebene (an der Kamera)
scene.add(camera);const povC=document.createElement('canvas');povC.width=W;povC.height=H;const povX=povC.getContext('2d');const povT=new THREE.CanvasTexture(povC);povT.colorSpace=THREE.SRGBColorSpace;
const povM=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:povT,transparent:true,alphaTest:.5,depthTest:false,depthWrite:false}));povM.renderOrder=999;povM.userData.noAO=true;povM.visible=false;camera.add(povM);
function setPOV(s,t,lig){const p=s.pov;if(!p){povM.visible=false;return}const lt=t-s.t0;const d=.3;const h=2*d*Math.tan(camera.fov*Math.PI/360);povM.scale.set(h*W/H,h,1);povM.position.set(0,0,-d);
  drawPOV(povX,W,H,{prop:p.prop,rot:(p.rot||0)+Math.sin(lt*2.1)*.02,t,sig:p.sig!=null?clamp((lt-p.sig)*3):0,lift:p.lift?E.oback(clamp(lt/.25)):0});povT.needsUpdate=true;povM.material.color.setRGB(...lig.P.tint.map(v=>Math.min(1,v)));povM.visible=true}
const post=makePost(renderer,scene,camera,RW,RH,{ao:q.get('ao')!=='0',bloom:.5,geo:+(q.get('geo')||FILM.geoEdges||0),n8ao:(q.has('n8ao')||FILM.n8ao)?await import('n8ao'):null,n8cfg:JSON.parse(q.get('n8cfg')||'{}')});
if(q.has('smaa')||FILM.smaa)post.useSMAA(await import('postprocessing'));if(post.geoInk&&q.get('geodbg'))post.geoInk.uniforms.dbg.value=1;
const out2=document.createElement('canvas');out2.width=W;out2.height=H;const o2=out2.getContext('2d');
const acc=document.createElement('canvas');acc.width=W;acc.height=H;const ac=acc.getContext('2d');

// ---- Helfer ----
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t;
const E={lin:x=>x,ios:x=>.5-.5*Math.cos(Math.PI*clamp(x)),oback:x=>{x=clamp(x);const c=1.70158,c3=c+1;return 1+c3*Math.pow(x-1,3)+c*Math.pow(x-1,2)},
  oexpo:x=>x>=1?1:1-Math.pow(2,-10*Math.max(0,x)),iexpo:x=>x<=0?0:Math.pow(2,10*clamp(x)-10),
  nat:x=>{const u=clamp(x,-.3,1.3);const c=clamp(u);return .55*(.5-.5*Math.cos(Math.PI*c))+.45*c+(u-c)*.7}};
const V3=a=>new THREE.Vector3(...a);
const lerpA=(A,B,t)=>A.map((a,i)=>Array.isArray(a)?lerpA(a,B[i],t):lerp(a,B[i],t));
const lerpPose=(A,B,t)=>({armL:lerpA(A.armL,B.armL,t),armR:lerpA(A.armR,B.armR,t)});
function keyAt(list,lt){let cur=null;for(const k of list||[])if(lt>=k.at)cur=k;return cur}
SHOTS_PREP();
function SHOTS_PREP(){FILM.shots.forEach((s,i)=>{s.i=i;s.next=FILM.shots[i+1]||null;s.prev=FILM.shots[i-1]||null})}
function shotAt(t){let s=FILM.shots[0];for(const x of FILM.shots)if(t>=x.t0-1e-6)s=x;return s}
const TR_FR={dissolve:10,whip:5};

// ---- Kamera ----
// keys:[{at?,pos,look,fov?}]: Catmull-Rom-Kurve durch alle Punkte, ein Ease über den ganzen Shot (weich an, weich aus).
// at (0..1) optional; fehlt es, richtet sich die Zeit nach der Weglänge (gleichmäßige Geschwindigkeit, kein Ruck an den Punkten).
function camKeys(c,e){if(!c._pc){const K=c.keys;c._pc=new THREE.CatmullRomCurve3(K.map(k=>V3(k.pos)),false,'centripetal');c._lc=new THREE.CatmullRomCurve3(K.map(k=>V3(k.look)),false,'centripetal');
    if(K.some(k=>k.at==null)){let acc=0;const L=[0];for(let i=1;i<K.length;i++){acc+=V3(K[i].pos).distanceTo(V3(K[i-1].pos))+.5*V3(K[i].look).distanceTo(V3(K[i-1].look));L.push(acc)}c._at=L.map(x=>acc?x/acc:0)}else c._at=K.map(k=>k.at)}
  const A=c._at,n=A.length;let i=0;while(i<n-2&&e>A[i+1])i++;const f=clamp((e-A[i])/((A[i+1]-A[i])||1));const u=(i+f)/(n-1);
  const fa=c.keys[i].fov??c.fov??45,fb=c.keys[i+1].fov??fa;return [c._pc.getPoint(u),c._lc.getPoint(u),lerp(fa,fb,E.ios(f))]}
// Position einer Figur im Shot zur Zeit lt (für follow), gleiche Rechnung wie setupActors ohne Laufzyklus
function actorPosAt(s,id,lt){const a=(s.actors||[]).find(x=>x.id===id);if(!a)return new THREE.Vector3();if(a.moves){const o=motionOffset(a.moves,lt,(a.scale||FILM.cast[id].scale||1)*1.15);return V3(a.pos).add(new THREE.Vector3(o[0],0,o[1]))}if(!a.walk)return V3(a.pos);const [w0,w1]=a.walk.t;const k=clamp((lt-w0)/(w1-w0));
  return V3(a.walk.from).lerp(V3(a.walk.to),a.walk.ease?E[a.walk.ease](k):k)}
function camFor(s,t){const c=s.camera,lt=t-s.t0,D=s.t1-s.t0;const u=lt/D;const e=(E[c.ease]||E.nat)(u);
  let p,l,fov;
  if(c.keys){[p,l,fov]=camKeys(c,e)}   // Kamerafahrt über mehrere Punkte (Kran, Drohne, Flug über die Stadt)
  else{p=V3(c.from).lerp(V3(c.to||c.from),e);l=V3(c.look).lerp(V3(c.lookTo||c.look),e);fov=lerp(c.fov||45,c.fovTo||c.fov||45,e)}
  // Mitfahren: Kamera und Blickpunkt folgen der Bewegung einer Figur (Tracking), lag in s glättet den Start
  if(c.follow){const f=c.follow;const d=actorPosAt(s,f.actor,Math.max(0,lt-(f.lag??.15))).sub(actorPosAt(s,f.actor,0));const k=f.k??1;p.addScaledVector(d,k);l.addScaledVector(d,f.lookK??1)}
  // Bogen (orbit) um den Blickpunkt
  if(c.arc){const ang=(e-.5)*c.arc*Math.PI/180;const d=p.clone().sub(l);d.applyAxisAngle(new THREE.Vector3(0,1,0),ang);p.copy(l).add(d)}
  if(c.snap){const k=(lt-c.snap.at)/((c.snap.frames||4)/FPS);if(k>=0){const se=E.oexpo(k);fov=lerp(fov,c.snap.fov,se);if(c.snap.look)l.lerp(V3(c.snap.look),se);if(c.snap.pos)p.lerp(V3(c.snap.pos),se)}}
  // Erschütterung auf dem Schlüsselwort: shake:[{at,amp,dur}], abklingend, nur Position und Blick (kein Bildsprung)
  for(const k of c.shake||[]){const x=lt-k.at,du=k.dur??.45;if(x>=0&&x<du){const a=(k.amp??.06)*Math.pow(1-x/du,2);p.x+=Math.sin(x*71)*a;p.y+=Math.sin(x*53+1)*a*.7;l.x+=Math.sin(x*61+2)*a*.6}}
  const hh=c.handheld??1;const sd=s.i*1.37;
  p.x+=(Math.sin(t*1.7+sd)*.006+Math.sin(t*3.1+sd*2)*.003)*hh;p.y+=Math.sin(t*2.3+1+sd)*.005*hh;l.x+=Math.sin(t*1.1+sd)*.004*hh;
  return {p,l,fov,roll:c.roll||0}}

// ---- Figuren je Shot ----
function lightSide(toL){const right=new THREE.Vector3(1,0,0).applyQuaternion(camera.quaternion);return clamp(right.dot(toL)*1.4,-.9,.9)||.6}
function toonGain(lig){if(lig._tg!=null)return lig._tg;let Ih=0;lig.G.traverse(o=>{if(o.isHemisphereLight)Ih+=o.intensity});const I=lig.key.intensity;const E=(lig.P.exposure)*((FILM.grade||{}).exposure||1);lig._tg=Math.PI/((I+Ih*.8)*E)*((FILM.grade||{}).toonGain||1);return lig._tg}
const BIKES=[];
function setupActors(s,t,lig,set){POOL.forEach(c=>{c.show(false);c.blob.visible=false});TPOOL.forEach(c=>c.show(false));BIKES.forEach(b=>b.G.visible=false);
  const lt=t-s.t0;(s.actors||[]).forEach((a,i)=>{const ch=chFor(a,i);const cast=FILM.cast[a.id];const sc=(a.scale||cast.scale||1)*1.15;
    let pos=V3(a.pos);let walk=null;let wdist=0;let walkYaw=null;
    // Bewegungs-Bibliothek: a.moves (motions.js); ohne a.moves läuft alles wie bisher
    const mo=a.moves?motionAt(a.moves,lt,{id:a.id,i,t,sc,side:([x,z])=>clamp(new THREE.Vector3(1,0,0).applyQuaternion(camera.quaternion).dot(new THREE.Vector3(x,0,z))*1.6,-1,1)}):null;let ground=null;
    if(mo){pos.x+=mo.off[0];pos.z+=mo.off[2];ground=pos.clone().add(set.origin);pos.y+=mo.off[1]}
    if(a.walk){const [w0,w1]=a.walk.t;const k=clamp((lt-w0)/(w1-w0));const ek=a.walk.ease?E[a.walk.ease](k):k;pos=V3(a.walk.from).lerp(V3(a.walk.to),ek);
      const dist=V3(a.walk.from).distanceTo(V3(a.walk.to))*ek;wdist=dist;const moving=lt>w0&&lt<w1;
      if((moving||a.walk.always)&&!a.walk.ride&&!a.bike){const sp=V3(a.walk.to).sub(V3(a.walk.from));const pr=sp.clone().project(camera).x-new THREE.Vector3().project(camera).x;
        const cr=new THREE.Vector3(1,0,0).applyQuaternion(camera.quaternion);const sdir=clamp(cr.dot(sp.clone().normalize())*1.6,-1,1);
        const run=!!a.walk.run;walk={phase:dist/((run?.8:.55)*sc)*Math.PI,dir:Math.abs(sdir)>.35?sdir:0,amp:run?1.45:1,run};walkYaw=Math.atan2(sp.x,sp.z)}}
    // ---- Fahrrad (Bike Lanes): pos/walk = Boden unter dem Tretlager; Fahrer sitzt .12 m dahinter auf .30 m; Sturz mit crash:{at,dist,h,dur,roll} ----
    let pedal=null,bikeLie=null,bikeTilt=0;
    if(a.bike){const yaw=a.walk?Math.atan2(-(a.walk.to[2]-a.walk.from[2]),a.walk.to[0]-a.walk.from[0]):((a.bike.yaw||0)*Math.PI/180);
      const hd=new THREE.Vector3(Math.cos(yaw),0,-Math.sin(yaw));const bd=wdist+(a.bike.d0||0)+(a.walk?0:lt*(a.bike.spin||0));
      while(BIKES.length<=i)BIKES.push(makeBike(scene,{col:'#d9483b'}));const bk=BIKES[i];
      const cr=a.crash;let roll=0,k=0;if(cr&&lt>=cr.at){k=clamp((lt-cr.at)/(cr.dur||.5));roll=E.ios(clamp((lt-cr.at)/.45))*1.3*(cr.roll||1)}
      bk.set(pos.clone().add(set.origin),yaw,bd,roll,cr&&lt>=cr.at?-.12*Math.sin(Math.PI*clamp((lt-cr.at)/.25)):0);
      const crx=new THREE.Vector3(1,0,0).applyQuaternion(camera.quaternion);const sdir=clamp(crx.dot(hd)*1.6,-1,1);
      pos=pos.clone().addScaledVector(hd,-.12);pos.y+=.30;
      if(cr&&lt>=cr.at){const ek=E.ios(k);pos.addScaledVector(hd,(cr.dist??1.2)*ek);if(cr.side)pos.z+=cr.side*ek;pos.y=pos.y*(1-ek)+(cr.land||0)*ek+(cr.h??.7)*4*k*(1-k);bikeLie=ek;bikeTilt=0}
      else pedal={phase:bd/.29*.55,dir:sdir}}
    const wp=pos.clone().add(set.origin);
    // bob: [{at,dy,tilt,frames}] – Absacken/Nicken (Höhe in m, Neigung in rad), weich überblendet
    let btl=a.tilt||0,bdy=0;if(a.bob){let pdy=0,ptl=btl;for(const k of a.bob){if(lt<k.at)break;const e=E.ios(clamp((lt-k.at)/((k.frames||6)/FPS)));const ndy=k.dy??pdy,ntl=k.tilt??ptl;
      bdy=lerp(pdy,ndy,e);btl=lerp(ptl,ntl,e);pdy=ndy;ptl=ntl}wp.y+=bdy}
    // Pose (Snap über 4 Frames mit easeOutBack)
    const pk=a.poses||[{at:0,pose:a.pose||(mo?'auto':'stand')}];const PO=n=>mo&&n==='auto'?mo.pose:POSES[n]||POSES.stand;let pi=-1;for(let k=0;k<pk.length;k++)if(lt>=pk[k].at)pi=k;pi=Math.max(0,pi);
    const P1=PO(pk[pi].pose);let pose=P1;
    if(pi>0){const P0=PO(pk[pi-1].pose);const k=(lt-pk[pi].at)/((pk[pi].frames||4)/FPS);if(k<1)pose=lerpPose(P0,P1,E.oback(k))}
    if(walk&&(pk[pi].pose==='walk'||!a.poses)){const sw=Math.sin(walk.phase)*60;pose={armL:[[0,0],[-60+sw*.5,120],[-22+sw,225]],armR:[[0,0],[60-sw*.5,120],[22-sw,225]]}}
    // Leben (film.idle): Kopf, Arme und Gewicht pendeln leicht, damit niemand einfriert; a.still:true schaltet es für einen Gag ab
    if(mo)btl+=mo.tilt;const alive=FILM.idle&&!a.still&&!a.lie&&!mo?1:0,ph=t*2.1+i*1.9;let headTilt=alive*.045*Math.sin(ph*.8)+(mo?mo.headTilt:0);
    if(alive&&!walk){const w=Math.sin(ph)*13,v=Math.cos(ph*1.1)*9,mv=q=>q.map((p,k)=>[p[0]+w*k*.6,p[1]+v*k*.6]);pose={...pose,armL:mv(pose.armL),armR:mv(pose.armR)};btl+=.014*Math.sin(ph*.7)}
    // gaze:[{at,x,frames}] – Blick/Kopfdrehung -1 (links im Bild) .. 1 (rechts), weich überblendet
    let look=alive*.1*Math.sin(ph*.45),gp=0;for(const k of a.gaze||[]){if(lt<k.at)break;const e=E.ios(clamp((lt-k.at)/((k.frames||8)/FPS)));const v=lerp(gp,k.x,e);if(e<1){gp=v;break}gp=k.x}look+=gp;if(mo)look+=mo.look;
    // Gesicht (Sofortwechsel), Blinzeln
    const fk=keyAt(a.faces,lt)||(mo&&mo.face)||{eyes:'dot',mouth:'line'};const face={look:look*1.5,...fk};
    const bs=rng(i*31+s.i*7)();const bp=2.6+bs*1.2;if((mo?mo.blink:((lt+bs*2)%bp)<2/FPS)&&['dot','smug','side'].includes(face.eyes))face.eyes='sleep';
    // Lippenbewegung: in talk-Fenstern wechselt der Mund ~9x/s (deterministisch, vokal/konsonant-artig)
    for(const [a0,a1] of a.talk||[])if(lt>=a0&&lt<a1){const k=Math.floor((lt-a0)*9);const rr=rng(k*13+i*101+s.i*977)();face.mouth=['talk-a','talk-e','talk-o','closed','talk-a','closed'][Math.floor(rr*6)]}
    // Squash: Atmen + Aufprall/Hit
    let sq=mo?mo.sq:1+.015*Math.sin(lt*2*Math.PI*.4+i);const jy0=wp.y;
    for(const h of a.hits||[]){const f=(lt-h)*FPS;if(f>=0&&f<2)sq=.86;else if(f>=2&&f<6)sq=lerp(1.08,sq,(f-2)/4)}
    for(const h of a.pops||[]){const f=(lt-h)*FPS;if(f>=0&&f<3)sq=lerp(1,1.14,f/3);else if(f>=3&&f<8)sq=lerp(1.14,sq,E.oback((f-3)/5))}
    // Rennen: Vorlage in Laufrichtung + Hüpfen im Schrittakt
    if(walk&&walk.run){btl+=-.13*(walk.dir||0);wp.y+=Math.abs(Math.sin(walk.phase))*.06*sc}
    // Sprung: jump:[{at,h,dur}] – Ausholen (Stauchen, 0,12 s), Flug (Parabel, gestreckt), Landung (Stauchen, Nachfedern)
    for(const j of a.jump||[]){const x=lt-j.at,du=j.dur??.6,ant=.12;
      if(x>=-ant&&x<0)sq=Math.min(sq,lerp(1,.8,E.ios((x+ant)/ant)));
      else if(x>=0&&x<du){const k=x/du;wp.y+=(j.h??.6)*4*k*(1-k);sq=lerp(1.12,.98,k)}
      else if(x>=du&&x<du+.25){const k=(x-du)/.25;sq=k<.3?lerp(.8,1,0):lerp(.8,1,E.oback((k-.3)/.7))}}
    // seat:'driver'|'passenger': Figur sitzt im Heldenauto des Sets und fährt mit (Position, Ausscheren, Drehung)
    if(a.seat&&set.hero&&set.hero.seat){const q=set.hero.seat[a.seat];set.hero.g.updateWorldMatrix(true,false);const v=set.hero.g.localToWorld(new THREE.Vector3(q[0],0,q[1]));wp.x=v.x;wp.z=v.z}
    const prk=keyAt(a.props,lt);
    ch.show(true);let yaw=a.yaw||0;if(a.turn){yaw=a.turn[0].yaw;for(let k=1;k<a.turn.length;k++){const q=a.turn[k];if(lt>=q.at)yaw=lerp(a.turn[k-1].yaw,q.yaw,E.ios(clamp((lt-q.at)/((q.frames||8)/FPS))))}}
    ch.place(wp,camera,lig.preset==='stage-spot'?lig.key.position.clone().sub(wp).normalize():lig.toLight,sc,{yaw,abs:a.abs,walkYaw:a.faceWalk===false?null:walkYaw});
    if(mo&&mo.gait){ground.y+=wp.y-jy0;walk={...mo.gait,feet:plantFeet(ch.mesh,camera,ground,mo.gait,btl,sq)}}
    const gk=Array.isArray(a.grip)?(keyAt(a.grip,lt)||{}).grip:a.grip;   // grip:'wheel' oder [{at,grip}] (Pose-Wechsel im Shot)
    if(gk&&set.grips&&set.grips[gk])pose=gripPose(ch.mesh,camera,set.grips[gk],pose);
    const P=lig.P;const isB=cast.body==='blob';if(!ch.isToon){if(ch.mat.toneMapped===isB){ch.mat.toneMapped=!isB;ch.mat.needsUpdate=true}
    if(TOY&&isB)ch.mat.color.setScalar((FILM.grade||{}).blobGain||1);else ch.mat.color.setRGB(...P.tint.map(v=>v*(isB?(P.blobTint??.62):1)));
    const gl=set.tune&&a.id!=='dave'?(stateAt(s,lt).gloom||0):0;if(gl){const q=a.curse!=null&&lt>=a.curse?.8:.5;ch.mat.color.multiply(new THREE.Color().setRGB(lerp(1,q*.85,gl),lerp(1,q*.9,gl),lerp(1,q*1.15,gl)))}}   // Ausbruch: Statisten dunkler und kühler, Dave bleibt hell
    let lie=0;if(a.lie!=null){if(typeof a.lie==='number')lie=a.lie;else{let v=0;for(const k of a.lie){if(lt<k.at)break;const fr=(k.frames||8)/FPS;const u=clamp((lt-k.at)/fr);v=lerp(k.from??v,k.v,E.ios?E.ios(u):u);if(u<1){break}}lie=v}}
    if(mo&&mo.lie){lie=mo.lie}
    if(bikeLie!=null){lie=bikeLie;if(a.lieDir==null)a.lieDir=1}
    ch.draw({look,headTilt,curse:a.curse!=null&&lt>=a.curse?.75+.25*Math.sin((lt-a.curse)*14):0,dissolve:a.dissolve?clamp((lt-a.dissolve.at)/(a.dissolve.dur||.6)):0,pedal,dizzy:a.dizzy!=null&&lt>=a.dizzy,freeArms:a.freeArms,cast,sq,lie,lieDir:a.lieDir??(mo&&mo.lie?mo.lieDir:undefined),halo:a.halo??set.halo??null,trolley:a.trolley?{dir:a.trolley.dir||1,handle:a.trolley.handle??-1,wheel:wdist/.07}:null,tilt:btl,pose,face,walk,sit:a.sit,light:lightSide(lig.toLight),rim:a.rim===false?null:P.rim,
      prop:prk?prk.prop:a.prop,propDir:a.propDir,paintCol:a.paintCol,note:(prk&&prk.note)||a.note,turn:a.twist&&lt>=a.twist[0].at?Math.sign(a.twist[0].deg):mo&&mo.gait?mo.turn:undefined,bigProp:a.bigProp,nope:a.nope&&lt>=a.nope,sitDir:a.sitDir,belt:a.belt,propRot:prk?prk.rot||0:a.propRot||0,propBehind:a.propBehind,
      sweat:a.sweat!=null&&lt>=a.sweat?(lt-a.sweat)*FPS:null,sig:a.sig?clamp((lt-a.sig)*3):0,t,thumb:a.thumb&&lt>=a.thumb,lean:a.lean||0,armFwd:a.armFwd||0,dance:a.dance?(a.danceT==null||lt>=a.danceT):false,bow:a.bow?Math.min(1,Math.max(0,(lt-(a.bowT||0))*2.5))*(a.bow===true?1:a.bow):0,bend:a.bend||null});if(ch.isToon)ch.setGain(toonGain(lig));
    ch.blob.visible=a.blob!==false;ch.blob.position.set(wp.x,set.origin.y+(a.floorY||0)+.006,wp.z);ch.blob.scale.setScalar(sc);if(a.curse!=null&&lie)ch.blob.scale.set(sc*(1+1.5*lie),sc*(1+.4*lie),sc);if(a.dissolve&&lt>=a.dissolve.at)ch.blob.scale.multiplyScalar(1-.45*clamp((lt-a.dissolve.at)/(a.dissolve.dur||.6)))})}

// ---- Hände an 3D-Griffpunkte (z. B. Lenkrad): Punkt -> Strahl von der Kamera -> Billboard-Ebene -> Canvas-Pixel -> Arm-Pose ----
// Schulter und ARMSCALE wie in human.js (FX 640, FY 1860, SHO 800, Schulter ±106, +30)
function gripPose(mesh,cam,pts,pose){mesh.updateWorldMatrix(true,false);const C=mesh.worldToLocal(cam.position.clone());
  const hs=pts.map(o=>{const G=mesh.worldToLocal(o.getWorldPosition(new THREE.Vector3()));const k=C.z/((C.z-G.z)||1e-6);
    return [640+(C.x+(G.x-C.x)*k)*820,1860-(C.y+(G.y-C.y)*k)*820]}).sort((u,v)=>u[0]-v[0]);
  const sy=1860-800+30,arm=(h,sx)=>{const x=(h[0]-sx)/1.12,y=(h[1]-sy)/1.12,n=x<0?[y,-x]:[-y,x];   // Ellbogen-Hinweis: Seite der Linie Schulter-Hand, die nach unten zeigt
    return [[0,0],[x/2+(n[1]>=0?n[0]:-n[0]),y/2+Math.abs(n[1])],[x,y]]};
  if(hs.length===1){const near=hs[0][0]<640?'L':'R',far=pts.far,s=(near==='L')!==!!far?'L':'R';   // ein Griff (Türgriff): nahe Hand, mit pts.far die ferne Hand quer über den Körper
    return {...pose,['arm'+s]:arm(hs[0],640+(s==='L'?-106:106)),['hand'+s]:'fist'}}
  return {...pose,armL:arm(hs[0],640-106),armR:arm(hs[1],640+106)}}

// ---- Zustand des Sets zum Zeitpunkt (state + anim) ----
function stateAt(s,lt){const st={...(s.state||{})};for(const k of s.stateKeys||[])if(lt>=k.at)Object.assign(st,k.set);
  for(const a of s.anim||[]){const k=clamp((lt-a.t0)/(a.t1-a.t0));st[a.key]=lerp(a.from,a.to,(E[a.ease]||E.ios)(k))}return st}

// ---- einen Shot zum Zeitpunkt t rendern (ohne Untertitel) ----
let curSet=null,curLight=null;
function renderShot(s,t,extra={}){const set=SETS[s.set];const lig=LIGHTS[s.set+'|'+s.lighting];
  if(!lig)throw new Error('no lighting '+s.set+'|'+s.lighting);
  for(const k in SETS)SETS[k].G.visible=(k===s.set);for(const k in LIGHTS)LIGHTS[k].visible=(LIGHTS[k]===lig);
  const c=camFor(s,t);if(set.camSafe&&set.camSafe(c.p,c.l)&&!s._warned){s._warned=1;console.warn('camera inside geometry, pushed out: shot '+s.id+' t='+t.toFixed(2))}const p=c.p.clone().add(set.origin),l=c.l.clone().add(set.origin);
  camera.position.copy(p);camera.fov=c.fov;camera.near=s.near||.05;camera.far=s.far||set.far||200;camera.updateProjectionMatrix();camera.up.set(0,1,0);camera.lookAt(l);
  if(c.roll)camera.rotateZ(c.roll*Math.PI/180);
  if(extra.yaw)camera.rotateY(extra.yaw);
  const lt=t-s.t0;const S0=stateAt(s,lt);set.apply(S0,t,s.lighting,camera,lt);if(set.tune)set.tune(lig,S0);
  setupActors(s,t,lig,set);setPOV(s,t,lig);DUST.update(s,t,set,camera);STAGE.update(s,t,set,camera,actorPosAt);
  if(set.fog){const f=set.fog[s.lighting]||set.fog[s.lighting.split('@')[0]]||(s.lighting==='golden-hour'?set.fog.gold:set.fog.day);if(!scene.fog)scene.fog=new THREE.Fog(f[0],f[1],f[2]);scene.fog.color.set(f[0]);scene.fog.near=f[1];scene.fog.far=f[2]}else scene.fog=null;
  const P=lig.P;const FG=FILM.grade||{};renderer.toneMappingExposure=(s.exposure||P.exposure)*(FG.exposure||1);scene.background=new THREE.Color(P.bg);
  post.bgBlur.uniforms.amt.value=s.dof??FILM.dof??0;
  post.bloom.strength=s.bloom??P.bloom;const gu=post.grade.uniforms;const g=P.grade;
  gu.lift.value.set(...g.lift);gu.gain.value.set(...g.gain);gu.sat.value=g.sat*(FG.sat||1);gu.contrast.value=FG.contrast||1;gu.scurve.value=FG.scurve||0;gu.charSat.value=FG.charSat!=null?g.sat*FG.charSat:-1;gu.gamma.value.setScalar(FG.gamma||1);post.ink.uniforms.amt.value=FG.ink||0;gu.warm.value.set(...g.warm);gu.cool.value.set(...g.cool);gu.vig.value=g.vig;
  if(TOY){gu.grain.value=0}post.render();}

// Shot + Übergänge + Bewegungsunschärfe in die 2D-Akkumulation
function blurPass(fn,n){for(let k=0;k<n;k++){fn(k/n);ac.globalAlpha=1/(k+1);ac.drawImage(renderer.domElement,0,0,W,H)}ac.globalAlpha=1}
function composeAt(t,i){const s=shotAt(t);const lt=t-s.t0;const dt=1/FPS;
  // Whip aus diesem Shot heraus (letzte Frames) / in diesen Shot hinein (erste Frames)
  const nx=s.next;const WF=TR_FR.whip/FPS;
  if(nx&&nx.transitionIn==='whip'&&t>nx.t0-WF){const k=(t-(nx.t0-WF))/WF;const dir=nx.whipDir||1;
    blurPass(f=>renderShot(s,t+f*dt,{yaw:-dir*E.iexpo(k+f/TR_FR.whip)*1.0}),5);return}
  if(s.transitionIn==='whip'&&lt<WF){const k=lt/WF;const dir=s.whipDir||1;
    blurPass(f=>renderShot(s,t+f*dt,{yaw:dir*(1-E.oexpo(k+f/TR_FR.whip))*1.0}),5);return}
  // Snap-Zoom: 4 Frames mit Unschärfe
  const sn=s.camera.snap;if(sn&&lt>=sn.at&&lt<sn.at+(sn.frames||4)/FPS){blurPass(f=>renderShot(s,t+f*dt*.35),4);return}
  if(s.blur){blurPass(f=>renderShot(s,t+f*dt),s.blur);return}
  renderShot(s,t);ac.globalAlpha=1;ac.drawImage(renderer.domElement,0,0,W,H);
  // Überblendung: vorheriger Shot läuft weiter und wird ausgeblendet
  const DF=(s.dissolveFrames||TR_FR.dissolve)/FPS;
  if(s.transitionIn==='dissolve'&&s.prev&&lt<DF){const a=1-lt/DF;o2.drawImage(acc,0,0);renderShot(s.prev,t);ac.drawImage(renderer.domElement,0,0,W,H);
    ac.globalAlpha=1-a;ac.drawImage(o2.canvas,0,0);ac.globalAlpha=1}}

// ---- Untertitel ----
const EMPH=new Set(FILM.captions?.emph||[]);
let CAPY=0;function caption(text,scale,col){o2.save();o2.translate(W/2,CAPY||FILM.captions?.y||1344);o2.scale(scale,scale);o2.font='800 74px Poppins';o2.textAlign='center';o2.textBaseline='middle';
  o2.lineJoin='round';o2.lineWidth=18;o2.strokeStyle='#000';o2.shadowColor='rgba(0,0,0,.45)';o2.shadowOffsetY=4;o2.shadowBlur=6;o2.strokeText(text,0,4);
  o2.shadowColor='transparent';o2.fillStyle=col;o2.fillText(text,0,4);o2.restore()}
function wordAt(t){let w=null,wi=-1;WORDS.forEach((x,i)=>{if(t>=x.start-.0001){w=x;wi=i}});if(w&&FILM.captions?.hideAfter!=null&&t>FILM.captions.hideAfter)return [null,-1];return [w,wi]}

// ---- Tinten-Kreis (Iris) ----
function iris(t){const I=FILM.iris;if(!I||t<I.t0)return;const k=clamp((t-I.t0)/I.dur);const s=shotAt(t);const set=SETS[s.set];
  const tp=V3(I.target).add(set.origin).project(camera);const cx=(tp.x*.5+.5)*W,cy=(-tp.y*.5+.5)*H;
  const R0=Math.hypot(Math.max(cx,W-cx),Math.max(cy,H-cy))*1.05;const rad=R0*(1-E.ios(k));
  o2.save();o2.fillStyle='#0d0a09';o2.beginPath();o2.rect(0,0,W,H);
  const r=rng(Math.floor(t*FPS/2)*17);const N=64;for(let j=N;j>=0;j--){const a=j/N*Math.PI*2;const rr=Math.max(0,rad*(1+(r()-.5)*.018));o2.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr)}
  o2.fill('evenodd');if(rad>2){o2.strokeStyle='#231a17';o2.lineWidth=14;o2.beginPath();o2.arc(cx,cy,rad,0,7);o2.stroke()}o2.restore()}

// Server-Neustart: Bild fällt wie ein alter Bildschirm zusammen, Ladebalken, geht wieder an. crt:{off,dark,on,end}
function crt(t,c){if(t<c.off||t>=c.end)return;const im=()=>o2.drawImage(acc,0,0);o2.save();o2.fillStyle='#050608';o2.fillRect(0,0,W,H);
  const k=t<c.dark?1-(t-c.off)/(c.dark-c.off):t>=c.on?(t-c.on)/(c.end-c.on):0;
  if(k>0){const sy=Math.max(.004,E.ios(clamp((k-.35)/.65))),sx=clamp(k/.35);o2.translate(W/2,H*.45);o2.scale(sx,sy);o2.translate(-W/2,-H*.45);im();o2.fillStyle=`rgba(235,250,255,${.9*(1-sy)})`;o2.fillRect(0,0,W,H)}
  else{const u=clamp((t-c.dark)/(c.on-c.dark));o2.strokeStyle='#7dffb0';o2.lineWidth=8;o2.strokeRect(W/2-260,H*.45-28,520,56);o2.fillStyle='#7dffb0';o2.fillRect(W/2-246,H*.45-14,492*u,28)}
  o2.restore()}
// Kopfkreise je Shot für tests/heads.mjs (ohne Rendern): Bildkoordinaten, Entfernung, Liegen
window.heads=function(i){const t=i/FPS,s=shotAt(t),c=camFor(s,t),lt=t-s.t0;camera.position.copy(c.p);camera.fov=c.fov;camera.updateProjectionMatrix();camera.up.set(0,1,0);camera.lookAt(c.l);camera.updateMatrixWorld();
  const pr=(x,y,z,r)=>{const v=V3([x,y,z]),d=v.distanceTo(c.p);v.project(camera);return {x:(v.x*.5+.5)*W,y:(-v.y*.5+.5)*H,r:r/(d*Math.tan(c.fov*Math.PI/360))*H/2,d}};const S=stateAt(s,lt);
  return {shot:s.id,cap:s.capY||0,heads:(s.actors||[]).map(a=>{const p=actorPosAt(s,a.id,lt),sc=(a.scale||FILM.cast[a.id].scale||1)*1.15;const lie=(Array.isArray(a.lie)?a.lie.some(k=>lt>=k.at):!!a.lie);return {id:a.id,lie,...pr(p.x,p.y+1.33*sc,p.z,.33*sc)}}),pet:(S.petS||0)>.2?pr(S.petX||0,(S.petY||0)+.62*S.petS,S.petZ||0,.32*S.petS):null}};

window.renderFrame=function(i,{noCaption=false}={}){const t0=performance.now();const t=i/FPS;
  boilUpdate(i);post.grade.uniforms.seed.value=i*1.618;
  composeAt(t,i);
  o2.globalAlpha=1;o2.drawImage(acc,0,0);
  if(FILM.flash)for(const f of FILM.flash){const k=(t-f.t)*FPS;if(k>=0&&k<(f.frames||2)){o2.fillStyle=f.color||'#fff';o2.globalAlpha=.85*(1-k/(f.frames||2));o2.fillRect(0,0,W,H);o2.globalAlpha=1}}
  iris(t);
  if(FILM.crt)crt(t,FILM.crt);
  CAPY=FILM.shots.find(q=>t>=q.t0&&t<q.t1)?.capY||0;const [w,wi]=wordAt(t);
  if(w&&!noCaption&&q.get('cap')!=='0'){const f=(t-w.start)*FPS;const em=EMPH.has(wi);const sc=f<4?lerp(.6,1,E.oback(f/4)):1;caption(w.text,sc*(em?1.15:1),em?'#ffd84a':'#fff')}
  window.LASTMS=performance.now()-t0;return out2.toDataURL('image/jpeg',.93)};
window.shotInfo=(i)=>{const s=shotAt(i/FPS);return {id:s.id,set:s.set,lighting:s.lighting,size:s.size}};
window.FILM=FILM;window.FRAMES=Math.round(FILM.duration*FPS);window.READY=true;
// ---- QS-Hilfen (Geometrie) ----
window.qa=function(i){const t=i/FPS;const s=shotAt(t);renderShot(s,t);const set=SETS[s.set];const p=camera.position.clone().sub(set.origin);const R=set.R;
  const inside=R?(p.x>R.x0+.05&&p.x<R.x1-.05&&p.z>R.z0+.05&&p.z<R.z1-.05&&p.y>.05&&p.y<R.h-.05):true;
  const outdoor=!!set.outdoor;const lig=LIGHTS[s.set+'|'+s.lighting];
  const vis=o=>{for(let q=o;q;q=q.parent)if(!q.visible)return false;return true};
  const solid=h=>{const o=h.object,m=o.material;if(!o.isMesh||o.userData.noAO||!vis(o))return false;const ms=Array.isArray(m)?m:[m];return ms.some(x=>x&&!(x.transparent&&x.opacity<.6)&&x.blending!==THREE.AdditiveBlending&&!x.isShaderMaterial)};
  const rc=new THREE.Raycaster();rc.camera=camera;
  const actors=(s.actors||[]).map((a,k)=>{const ch=chFor(a,k);const y=ch.mesh.position.y-set.origin.y;
    const hd=ch.mesh.position.clone().add(new THREE.Vector3(0,(FILM.cast[a.id].body==='blob'||FILM.cast[a.id].body==='toon'?.86*(FILM.cast[a.id].blobH||1)**.5:1.145)*ch.mesh.scale.y,0));const dir=hd.clone().sub(camera.position);const dist=dir.length();rc.set(camera.position,dir.normalize());rc.near=camera.near;rc.far=dist-.25;
    const hit=rc.intersectObject(set.G,true).find(solid);
    const sp=ch.mesh.position.clone().project(camera);
    return {id:a.id,y:+y.toFixed(3),floor:a.floorY||0,vis:ch.mesh.visible,w:[ch.mesh.position.x,ch.mesh.position.z],px:[(sp.x+1)*W/2,(1-sp.y)*H/2],occluder:hit?(hit.object.name||hit.object.geometry.type)+'@'+hit.distance.toFixed(2):null}});
  // leere Welt: Mittelstrahl muss etwas treffen (außen: Himmel zählt)
  rc.set(camera.position,new THREE.Vector3(0,0,-1).applyQuaternion(camera.quaternion));rc.near=0;rc.far=200;const ch0=rc.intersectObject(set.G,true).find(h=>vis(h.object));
  return {shot:s.id,inside:outdoor?true:inside,cam:p.toArray().map(v=>+v.toFixed(2)),camRaw:camera.position.toArray(),camQ:camera.quaternion.toArray(),actors,shadow:lig.key.castShadow&&lig.G.visible,center:ch0?+ch0.distance.toFixed(2):null}};
