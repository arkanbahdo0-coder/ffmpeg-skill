// Flache Tusche-Strichfigur: per Frame in eine Canvas-Textur gezeichnet, als Y-Billboard im 3D-Raum,
// plus unsichtbare Schatten-Silhouette, die zum Licht zeigt. Erweitert: Cast-Definition (Frisur, Hut, Extras),
// Laufzyklus, Lippen-Formen, Handrequisiten.
import * as THREE from 'three';
import {rng} from './common.js';
import {eagleTextures} from './eagle.js';
import {drawBlob} from './blob.js';
import {drawHuman,setHumanInk} from './human.js';
let INK='#231a17';const HEAD='#fbfbf9', SHADE='#d8d9e2';
export function setInk(c){if(c){INK=c;setHumanInk(c)}}   // Film-Option FILM.ink (Bike Lanes: helleres Braun gegen Schwarzanteil)
export const CW=1280, CH=1920, PPM=820;
const FX=CW/2, FY=1860;
const H=380;
const LW=11, LIMB=10;

function bez(x,a,c,b,w){x.lineWidth=w;x.lineCap='round';x.strokeStyle=INK;x.beginPath();x.moveTo(...a);x.quadraticCurveTo(...c,...b);x.stroke()}
function dot(x,p,r,spark=true){x.fillStyle=INK;x.beginPath();x.arc(p[0],p[1],r,0,7);x.fill();
  if(spark){x.fillStyle='#fff';x.beginPath();x.arc(p[0]-r*.35,p[1]-r*.35,3.2,0,7);x.fill()}}
const shade=(hex,f)=>{const c=new THREE.Color(hex);c.multiplyScalar(f);return '#'+c.getHexString()};

// ---- Posen: Arm-Offsets relativ zur Schulter [root, ctrl, end] (Bildschirm-Pixel im Canvas) ----
const m=a=>a.map(p=>[-p[0],p[1]]);
const A={down:[[0,0],[-60,120],[-22,225]],hip:[[0,0],[-95,70],[-20,150]],up:[[0,0],[-90,-70],[-150,-250]],out:[[0,0],[-120,30],[-235,-30]],
  fwd:[[0,0],[-40,110],[60,150]],chest:[[0,0],[-30,120],[110,90]],ear:[[0,0],[-120,-20],[-40,-190]],give:[[0,0],[-60,90],[90,60]],
  read:[[0,0],[-40,130],[120,40]],swingUp:[[0,0],[-60,-80],[-40,-260]],swingDn:[[0,0],[-140,40],[-250,130]],shrug:[[0,0],[-120,20],[-170,-90]],
  point:[[0,0],[-140,-40],[-270,-110]],thumb:[[0,0],[-60,90],[-120,-40]],chin:[[0,0],[-30,130],[110,-40]],hold:[[0,0],[-80,40],[-150,-60]]};
export const POSES={
  stand:{armL:A.down,armR:m(A.down)},hip:{armL:A.hip,armR:m(A.hip)},shock:{armL:A.up,armR:m(A.up)},
  wave:{armL:A.down,armR:m(A.up)},point:{armL:A.down,armR:m(A.point)},shrug:{armL:A.shrug,armR:m(A.shrug)},
  give:{armL:A.give,armR:m(A.give)},hold:{armL:A.chest,armR:m(A.chest)},read:{armL:A.read,armR:m(A.read)},
  raise:{armL:A.up,armR:m(A.up)},listen:{armL:A.ear,armR:m(A.fwd)},listen2:{armL:A.ear,armR:m(A.ear)},
  swingUp:{armL:A.down,armR:m(A.swingUp)},swingDn:{armL:A.down,armR:m(A.swingDn)},
  thumb:{armL:A.down,armR:m(A.thumb)},think:{armL:A.chest,armR:m(A.chin)},talk:{armL:A.down,armR:m(A.out)},
  holdUp:{armL:A.down,armR:m(A.hold)},phone:{armL:A.down,armR:m(A.ear)},hang:{armL:A.up,armR:m(A.up)},
  sweep:{armL:A.chest,armR:m(A.out)},sit:{armL:A.fwd,armR:m(A.fwd)},walk:{armL:A.down,armR:m(A.down)},
  // Mensch-Figur (Design-Sheet 20.12.2026); hand*: fist|palm|point|thumb|peace, backR: rechter Arm hinter dem Kopf
  crossArms:{armL:[[0,0],[-34,120],[168,96]],armR:m([[0,0],[-34,104],[150,80]])},
  shrugPalms:{armL:[[0,0],[-36,126],[-170,84]],armR:m([[0,0],[-36,126],[-170,84]]),handL:'palm',handR:'palm'},
  thinkChin:{armL:[[0,0],[-30,124],[120,120]],armR:m([[0,0],[-20,150],[95,-90]]),handR:'fist'},
  drink:{armL:[[0,0],[-60,120],[-22,225]],armR:[[0,0],[150,60],[-20,-50]]},
  drive:{armL:[[0,0],[-120,66],[-76,8]],armR:m([[0,0],[-120,66],[-76,8]]),handL:'fist',handR:'fist'},
  reachAcross:{armL:A.down,armR:[[0,0],[-70,160],[-250,130]],handR:'fist'},   // Dutch Reach: rechte Hand greift quer über den Körper (ferne Hand)  // Hände am Lenkrad (10 und 2 Uhr), mit sitDir:0
  thumbsUp:{armL:A.down,armR:m([[0,0],[-30,150],[-96,10]]),handR:'thumb'},
  scratch:{armL:A.down,armR:m([[0,0],[-150,-60],[-30,-300]]),backR:true},
  peace:{armL:A.down,armR:m([[0,0],[-70,110],[-120,-70]]),handR:'peace'},
  present:{armL:A.down,armR:m([[0,0],[-50,130],[-200,70]]),handR:'palm'},
  pointYou:{armL:A.hip,armR:m([[0,0],[-60,120],[-120,70]]),handR:'point'},
  pointUp:{armL:A.down,armR:m([[0,0],[-90,60],[-120,-170]]),handR:'point'}};

// Figuren aus dem Zielbild des Nutzers (tools/make_target_sprites.py): Körper+Büschel+Schal als Bild, Gesicht/Arme/Beine zeichnet die Engine
export const SPR={meta:null,img:{},filter:'saturate(.8) brightness(1.06)'};
export async function loadSprites(set='target'){const m=await (await fetch(`sprites/${set}/sprites.json`)).json();SPR.meta=m;
  await Promise.all(['hero',...Object.keys(m.variants)].map(n=>new Promise((res,rej)=>{const i=new Image();i.onload=()=>res();i.onerror=rej;i.src=`sprites/${set}/${n}.webp`;SPR.img[n]=i})))}
let BOIL=null;
function boilCanvas(){if(BOIL)return BOIL;BOIL=document.createElement('canvas');BOIL.width=CW;BOIL.height=CH;
  const NS='http://www.w3.org/2000/svg';const svg=document.createElementNS(NS,'svg');svg.setAttribute('width','0');svg.setAttribute('height','0');svg.style.position='absolute';
  svg.innerHTML=[0,1,2].map(i=>`<filter id="inkboil${i}" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="2" seed="${7+i*13}"/><feDisplacementMap in="SourceGraphic" scale="5" xChannelSelector="R" yChannelSelector="G"/></filter>`).join('');
  document.body.appendChild(svg);return BOIL}
export function drawChar(x,s){
  x.clearRect(0,0,CW,CH);x.save();
  const c=s.cast||{color:s.outfit||'#2fb5a6',hair:s.hair?{style:'side',color:s.hair}:null,extras:{tag:s.tag}}, sq=s.sq||1, sx=1/Math.sqrt(sq);
  x.translate(FX,FY);x.rotate(s.tilt||0);x.scale(sx,sq);x.translate(-FX,-FY);
  // Liegen: lie=0..1 (Übergang Stehen→Liegen), lieDir=-1 Kopf nach links / +1 nach rechts. Drehpunkt = Körpermitte (FY-459), liegt danach auf dem Boden.
  if(s.lie){const u=s.lie,d=s.lieDir||-1,bw=((c.blobW||.86)*(c.blobH||1)*640)/2;const qy=FY-459*(c.blobH||1)**.5;
    x.translate(FX,qy+(FY-bw-8-qy)*u);x.rotate(d*u*Math.PI/2);x.translate(-FX,-qy+(c.body==='human'&&c.hat&&c.hat.type!=='beanie'?u*(c.hat.type==='wizard'?200:140):0))}   // hohe Hüte: Figur mittig legen, sonst schneidet der Canvas-Rand
  if(c.body==='blob'&&c.style==='target'&&!c.sprite&&typeof document!=='undefined'){// Zeichentrick-Zittern: Linien wackeln leicht, neues Muster alle 3 Bilder (wie handgezeichnete Einzelbilder)
    const off=boilCanvas();const o=off.getContext('2d');o.setTransform(1,0,0,1,0,0);o.clearRect(0,0,CW,CH);o.setTransform(x.getTransform());
    drawBlob(o,s,c,{FX,FY,POSES,drawProp,dot,bez,drawMouth,SPR});x.restore();
    const k=Math.floor(((s.t||0)*30)/3)%3;x.save();x.setTransform(1,0,0,1,0,0);x.filter='url(#inkboil'+k+')';x.drawImage(off,0,0);x.filter='none';x.restore();return}
  if(c.body==='human'){drawHuman(x,s,c,{FX,FY,POSES,drawProp,drawMouth});x.restore();return}
  if(c.body==='blob'){drawBlob(x,s,c,{FX,FY,POSES,drawProp,dot,bez,drawMouth,SPR,SPRF:SPR.filter});x.restore();return}
  const bodyH=(c.bodyH||1.05)*H, bodyW=(c.bodyW||.95)*H;
  const L=s.light||0.6;
  // ---- Beine: stehen / gehen / sitzen ----
  const legLen=1.08*H;let drop=0;const legs=[];
  const wk=s.walk;// {phase, dir(-1..1 Bildschirm-x), amp}
  for(const sd of [-1,1]){const hipx=FX+sd*.17*bodyW;let fx=FX+sd*.26*bodyW,fy=FY-12,kx=hipx+sd*14,ky=null;
    if(wk){const p=wk.phase+(sd>0?Math.PI:0),dir=wk.dir;
      if(Math.abs(dir)>.35){fx=FX+sd*.08*bodyW+Math.sin(p)*125*Math.sign(dir)*(wk.amp||1);fy=FY-12-Math.max(0,Math.cos(p))*95*(wk.amp||1);kx=(hipx+fx)/2+Math.sign(dir)*(40+Math.max(0,Math.cos(p))*60)}
      else{fy=FY-12-Math.max(0,Math.cos(p))*80*(wk.amp||1);kx=hipx+sd*(30+Math.max(0,Math.cos(p))*55);fx=FX+sd*.26*bodyW}
      drop=Math.max(drop,0)}
    if(s.sit){fy=FY-12-200;fx=FX+sd*.3*bodyW+90;kx=hipx+120;ky=FY-legLen*.55}
    legs.push([hipx,fx,fy,kx,ky,sd])}
  if(wk)drop=(1-Math.abs(Math.cos(wk.phase)))*14;
  const pd=s.pedal;// Radfahren: {phase, dir(-1..1 Bildschirm-x)}; Kurbel bei (FX+dir*85, FY), Hüfte 330 px darüber (bike.js: Sattel .76 m)
  const hipY=pd?FY-330:FY-legLen+drop, topY=hipY-bodyH+30;
  if(pd){const dr=Math.abs(pd.dir)>.3?Math.sign(pd.dir):0;const cx=FX+dr*85,cy=FY;const seg=205;
    for(const sd of [1,-1]){const a=pd.phase+(sd>0?0:Math.PI);const fx=cx+Math.cos(a)*86*(dr?1:.25)*(dr||1),fy=cy+Math.sin(a)*86;const hipx=FX+(dr?0:sd*.15*bodyW);
      const mx=(hipx+fx)/2,my=(hipY-10+fy)/2;const d=Math.hypot(fx-hipx,fy-hipY+10);const h=Math.sqrt(Math.max(0,seg*seg-d*d/4));
      const nx=-(fy-hipY+10)/d,ny=(fx-hipx)/d;const sgn=dr?(nx*dr>0?1:-1):1;const kx=mx+nx*h*sgn,ky=my+ny*h*sgn;
      x.lineWidth=LIMB+1;x.lineCap='round';x.strokeStyle=sd<0?shade(INK,1.6):INK;x.beginPath();x.moveTo(hipx,hipY-10);x.lineTo(kx,ky);x.lineTo(fx,fy);x.stroke();
      x.fillStyle=INK;x.beginPath();x.ellipse(fx+(dr||sd)*20,fy,32,13,0,0,7);x.fill()}}
  else for(const [hipx,fx,fy,kx,ky,sd] of legs){bez(x,[hipx,hipY-10],[kx,ky??(hipY+fy)/2],[fx,fy],LIMB+1);
    x.fillStyle=INK;x.beginPath();const fd=wk&&Math.abs(wk.dir)>.35?Math.sign(wk.dir):sd;x.ellipse(fx+fd*26,fy,36,14,0,0,7);x.fill()}
  // ---- Körper ----
  const bp=new Path2D();const bt=topY,bb=hipY+18,w2=bodyW/2;
  bp.moveTo(FX,bt);bp.bezierCurveTo(FX+w2*.85,bt,FX+w2*1.02,bt+bodyH*.45,FX+w2*1.0,bb-bodyH*.22);
  bp.bezierCurveTo(FX+w2*.98,bb+6,FX+w2*.45,bb+8,FX,bb+8);bp.bezierCurveTo(FX-w2*.45,bb+8,FX-w2*.98,bb+6,FX-w2*1.0,bb-bodyH*.22);
  bp.bezierCurveTo(FX-w2*1.02,bt+bodyH*.45,FX-w2*.85,bt,FX,bt);
  const g=x.createLinearGradient(0,bt,0,bb);g.addColorStop(0,c.color);g.addColorStop(1,shade(c.color,.88));x.fillStyle=g;x.fill(bp);
  x.save();x.clip(bp);
  const sg=x.createLinearGradient(FX-w2*L,0,FX+w2*L,0);sg.addColorStop(0,'rgba(20,10,40,.28)');sg.addColorStop(.55,'rgba(20,10,40,0)');sg.addColorStop(1,'rgba(255,240,210,.18)');
  x.fillStyle=sg;x.fillRect(FX-w2-20,bt,bodyW+40,bodyH+40);
  x.strokeStyle=INK;x.lineWidth=5;x.lineCap='round';
  const ex=c.extras||{};
  if(c.outfit==='suit'){ // Revers + Hemd + Krawatte
    x.fillStyle='#f4efe6';x.beginPath();x.moveTo(FX-60,bt+8);x.lineTo(FX,bt+150);x.lineTo(FX+60,bt+8);x.fill();
    if(ex.tie){x.fillStyle=ex.tie;x.beginPath();x.moveTo(FX-14,bt+40);x.lineTo(FX+14,bt+40);x.lineTo(FX+22,bt+140);x.lineTo(FX,bt+165);x.lineTo(FX-22,bt+140);x.closePath();x.fill();x.stroke();
      x.beginPath();x.moveTo(FX-16,bt+20);x.lineTo(FX+16,bt+20);x.lineTo(FX+10,bt+42);x.lineTo(FX-10,bt+42);x.closePath();x.fill();x.stroke()}
    x.beginPath();x.moveTo(FX-60,bt+8);x.lineTo(FX-28,bt+120);x.lineTo(FX,bt+175);x.moveTo(FX+60,bt+8);x.lineTo(FX+28,bt+120);x.lineTo(FX,bt+175);x.stroke();
    x.beginPath();x.moveTo(FX,bt+175);x.lineTo(FX,bb);x.stroke();for(let i=0;i<2;i++){x.fillStyle=INK;x.beginPath();x.arc(FX-14,bt+215+i*60,7,0,7);x.fill()}
    x.lineWidth=5;x.beginPath();x.moveTo(FX+w2*.35,bt+120);x.lineTo(FX+w2*.72,bt+120);x.stroke();
  }else if(c.outfit==='overalls'){ // Latz + Träger + Tasche
    x.fillStyle=shade(c.color,.92);x.fillRect(FX-80,bt+120,160,140);x.strokeRect(FX-80,bt+120,160,140);
    x.beginPath();x.moveTo(FX-80,bt+120);x.lineTo(FX-110,bt+10);x.moveTo(FX+80,bt+120);x.lineTo(FX+110,bt+10);x.stroke();
    for(const sd of [-1,1]){x.fillStyle='#e8e2d6';x.beginPath();x.arc(FX+sd*72,bt+132,9,0,7);x.fill();x.stroke()}
    x.strokeRect(FX-40,bt+160,80,55);x.beginPath();x.moveTo(FX-4,bt+160);x.lineTo(FX-4,bt+215);x.stroke();
  }else if(c.outfit==='coat'){ // Mantel mit Gürtel und Knopfleiste
    x.beginPath();x.moveTo(FX-70,bt+10);x.lineTo(FX-10,bt+110);x.lineTo(FX+70,bt+10);x.stroke();x.beginPath();x.moveTo(FX-10,bt+110);x.lineTo(FX-10,bb);x.stroke();
    for(let i=0;i<3;i++){x.fillStyle=INK;x.beginPath();x.arc(FX+20,bt+150+i*60,8,0,7);x.fill()}
    x.fillStyle=shade(c.color,.7);x.fillRect(FX-w2,bt+bodyH*.62,bodyW,30);x.strokeRect(FX-w2,bt+bodyH*.62,bodyW,30);x.fillStyle='#d8b54a';x.fillRect(FX-22,bt+bodyH*.62-4,44,38);x.strokeRect(FX-22,bt+bodyH*.62-4,44,38);
  }else{ // Hemd/Bluse mit Kragen-V und Knöpfen (Kinder, Arbeiter)
    x.fillStyle='#f4efe6';x.beginPath();x.moveTo(FX-44,bt+14);x.lineTo(FX,bt+66);x.lineTo(FX+44,bt+14);x.fill();
    x.beginPath();x.moveTo(FX-70,bt+12);x.lineTo(FX,bt+80);x.lineTo(FX+70,bt+12);x.stroke();
    for(let i=0;i<3;i++){x.fillStyle='#f4efe6';x.beginPath();x.arc(FX,bt+115+i*62,10,0,7);x.fill();x.lineWidth=4;x.stroke()}x.lineWidth=5;
    if(c.pocket!==false)x.strokeRect(FX-w2*.72,bt+120,70,58);
  }
  if(ex.neckerchief){x.fillStyle=ex.neckerchief;x.beginPath();x.moveTo(FX-80,bt+12);x.lineTo(FX+80,bt+12);x.lineTo(FX,bt+120);x.closePath();x.fill();x.stroke();
    x.beginPath();x.arc(FX,bt+40,16,0,7);x.fill();x.stroke();x.beginPath();x.moveTo(FX-8,bt+52);x.lineTo(FX-30,bt+130);x.moveTo(FX+8,bt+52);x.lineTo(FX+30,bt+130);x.lineWidth=14;x.strokeStyle=ex.neckerchief;x.stroke();x.lineWidth=5;x.strokeStyle=INK}
  if(ex.tag){x.save();x.translate(FX+w2*.42,bt+150);x.rotate(-.06);x.fillStyle='#fbf7ee';x.fillRect(-62,-26,124,52);x.lineWidth=4;x.strokeRect(-62,-26,124,52);
    x.fillStyle=INK;x.font='700 30px Poppins';x.textAlign='center';x.textBaseline='middle';x.fillText(ex.tag,0,2);x.restore()}
  if(ex.badge){x.fillStyle='#e6c04a';x.beginPath();x.arc(FX-w2*.45,bt+140,22,0,7);x.fill();x.stroke()}
  x.restore();
  x.lineWidth=LW;x.strokeStyle=INK;x.stroke(bp);
  if(ex.scarf){const sc=ex.scarf,y0=bt+6;x.fillStyle=sc;x.strokeStyle=INK;x.lineWidth=6;// Schal (Kanal-Markenzeichen): Wulst am Hals + hängendes Ende mit Fransen
    const sw=(s.t?Math.sin(s.t*3.1)*10:0);const p=new Path2D();p.moveTo(FX-w2*.78,y0+18);p.quadraticCurveTo(FX,y0-34,FX+w2*.78,y0+18);p.quadraticCurveTo(FX+w2*.82,y0+62,FX+w2*.6,y0+70);p.quadraticCurveTo(FX,y0+40,FX-w2*.6,y0+70);p.quadraticCurveTo(FX-w2*.82,y0+62,FX-w2*.78,y0+18);x.fill(p);x.stroke(p);
    const e=new Path2D();const ex0=FX+w2*.28;e.moveTo(ex0,y0+40);e.lineTo(ex0+58,y0+44);e.lineTo(ex0+64+sw,y0+190);e.lineTo(ex0+8+sw,y0+186);e.closePath();x.fill(e);x.stroke(e);
    x.lineWidth=5;for(let k=0;k<4;k++){const fx=ex0+12+sw+k*15;x.beginPath();x.moveTo(fx,y0+186);x.lineTo(fx+2,y0+212);x.stroke()}
    x.strokeStyle='rgba(0,0,0,.18)';x.lineWidth=8;x.beginPath();x.moveTo(ex0+16,y0+90);x.lineTo(ex0+58+sw*.8,y0+92);x.stroke()}
  if(s.rim){x.save();x.clip(bp);x.strokeStyle=s.rim;x.lineWidth=7;x.globalAlpha=.9;x.beginPath();
    x.ellipse(FX+(L>0?6:-6),(bt+bb)/2,w2-4,bodyH/2,0,L>0?-1.2:1.9,L>0?1.2:4.3);x.stroke();x.restore()}
  // ---- Kopf ----
  const hx=FX+(s.headDX||0), hy=topY-H*.42+(s.headDY||0), hw=H/2, hh=H*.46;
  x.save();x.translate(hx,hy);x.rotate(s.headTilt||0);
  const hp=new Path2D();hp.ellipse(0,0,hw,hh,0,0,7);
  if(ex.headphones){x.fillStyle='#3b3f47';x.lineWidth=8;x.strokeStyle=INK;x.beginPath();x.arc(0,-8,hw*1.05,Math.PI*1.08,Math.PI*1.92);x.lineWidth=24;x.strokeStyle=INK;x.stroke();x.lineWidth=14;x.strokeStyle='#5a5f6a';x.stroke()}
  x.fillStyle=HEAD;x.fill(hp);
  x.save();x.clip(hp);
  const cg=x.createRadialGradient(hw*L*.55,-hh*.25,hw*.55,hw*L*.35,-hh*.1,hw*1.35);cg.addColorStop(0,'rgba(216,217,226,0)');cg.addColorStop(.62,'rgba(216,217,226,0)');cg.addColorStop(1,SHADE);
  x.fillStyle=cg;x.fillRect(-hw,-hh,hw*2,hh*2);
  const hg=x.createRadialGradient(hw*L*.5,-hh*.45,2,hw*L*.5,-hh*.45,hw*.35);hg.addColorStop(0,'rgba(255,255,255,.9)');hg.addColorStop(1,'rgba(255,255,255,0)');
  x.fillStyle=hg;x.fillRect(-hw,-hh,hw*2,hh*2);
  if(ex.blush){x.fillStyle='rgba(239,120,140,.35)';for(const sd of [-1,1]){x.beginPath();x.ellipse(sd*hw*.55,hh*.22,34,18,0,0,7);x.fill()}}
  x.restore();
  drawFace(x,s.face||{},hw,hh,c);
  drawHair(x,c.hair,hw,hh,L);
  x.lineWidth=LW;x.strokeStyle=INK;x.stroke(hp);
  if(c.hair&&c.hair.style==='side')drawHair(x,c.hair,hw,hh,L,true);
  if(ex.glasses){x.strokeStyle=INK;x.lineWidth=7;for(const sd of [-1,1]){x.beginPath();x.arc(sd*hw*.36,-hh*.02,40,0,7);x.stroke()}x.beginPath();x.moveTo(-hw*.36+40,-hh*.04);x.lineTo(hw*.36-40,-hh*.04);x.stroke();
    x.fillStyle='rgba(200,230,255,.18)';for(const sd of [-1,1]){x.beginPath();x.arc(sd*hw*.36,-hh*.02,37,0,7);x.fill()}}
  if(ex.mustache){x.fillStyle=ex.mustache;x.strokeStyle=INK;x.lineWidth=5;x.beginPath();x.moveTo(0,hh*.24);x.bezierCurveTo(40,hh*.16,90,hh*.22,96,hh*.36);x.bezierCurveTo(60,hh*.34,30,hh*.34,0,hh*.31);
    x.bezierCurveTo(-30,hh*.34,-60,hh*.34,-96,hh*.36);x.bezierCurveTo(-90,hh*.22,-40,hh*.16,0,hh*.24);x.fill();x.stroke()}
  if(ex.headphones){for(const sd of [-1,1]){x.fillStyle='#3b3f47';x.strokeStyle=INK;x.lineWidth=8;x.beginPath();x.ellipse(sd*hw*1.0,0,34,58,0,0,7);x.fill();x.stroke();x.fillStyle='#c9342b';x.beginPath();x.ellipse(sd*hw*1.0,0,14,26,0,0,7);x.fill()}}
  drawHat(x,c.hat,hw,hh,L);
  if(s.rim){x.save();x.clip(hp);x.strokeStyle=s.rim;x.lineWidth=8;x.globalAlpha=.85;x.beginPath();x.ellipse(L>0?5:-5,0,hw-5,hh-5,0,L>0?-1.1:2.0,L>0?1.1:4.2);x.stroke();x.restore()}
  // Schweißtropfen
  if(s.sweat!=null){const sx2=hw*.82,sy=-hh*.35+Math.min(s.sweat,40)*4;x.fillStyle='#8fd3ff';x.strokeStyle=INK;x.lineWidth=5;
    x.beginPath();x.moveTo(sx2,sy-34);x.quadraticCurveTo(sx2+24,sy+4,sx2,sy+14);x.quadraticCurveTo(sx2-24,sy+4,sx2,sy-34);x.fill();x.stroke();
    x.fillStyle='#fff';x.beginPath();x.arc(sx2-6,sy+2,4,0,7);x.fill()}
  x.restore();
  if(s.dizzy){const t=s.t||0;for(let k=0;k<3;k++){const a=t*5+k*2.09;const sx=hx+Math.cos(a)*hw*1.15,sy=hy-hh*1.05+Math.sin(a)*hh*.22;x.save();x.translate(sx,sy);x.rotate(t*4+k);
    x.fillStyle='#ffd23f';x.strokeStyle=INK;x.lineWidth=5;x.beginPath();for(let i=0;i<10;i++){const r=i%2?16:38,b=i/10*Math.PI*2-Math.PI/2;x.lineTo(Math.cos(b)*r,Math.sin(b)*r)}x.closePath();x.fill();x.stroke();x.restore()}}
  // ---- Arme, Hände, Requisit ----
  const sh=[FX-w2*.86,topY+bodyH*.28],sr=[FX+w2*.86,topY+bodyH*.28];
  const P=s.pose||POSES.stand;
  let aL=P.armL.map(p=>[sh[0]+p[0],sh[1]+p[1]]),aR=P.armR.map(p=>[sr[0]+p[0],sr[1]+p[1]]);
  if(pd&&!s.freeArms){const dr=Math.abs(pd.dir)>.3?Math.sign(pd.dir):0;// Hände am Lenker (bike.js: +.40 m vor dem Tretlager, .98 m hoch)
    const hy=FY-475+Math.sin((s.t||0)*9)*4;const hx=dr?FX+dr*370:null;
    const arm=(S,side)=>{const ex=hx??(FX+side*190),ey=dr?hy:FY-430;const cx=(S[0]+ex)/2+(dr?0:side*30),cy=(S[1]+ey)/2+60;return [[S[0],S[1]],[cx,cy],[ex+(dr?side*-6:0),ey]]};
    aL=arm(sh,-1);aR=arm(sr,1)}
  const back=s.propBehind;
  if(s.prop&&back)drawProp(x,s.prop,aL[2],aR[2],s.propRot||0,s);
  bez(x,aL[0],aL[1],aL[2],LIMB);bez(x,aR[0],aR[1],aR[2],LIMB);
  if(s.prop&&!back)drawProp(x,s.prop,aL[2],aR[2],s.propRot||0,s);
  dot(x,aL[2],22);dot(x,aR[2],22);
  if(P===POSES.thumb||s.thumb){x.lineWidth=12;x.strokeStyle=INK;x.beginPath();x.moveTo(aR[2][0],aR[2][1]);x.lineTo(aR[2][0],aR[2][1]-42);x.stroke()}
  x.restore();
}

function drawHair(x,h,hw,hh,L,tuftOnly=false){if(!h||h.style==='none')return;x.strokeStyle=INK;x.lineWidth=LW;const col=h.color||'#3a2a22';
  if(h.style==='side'){if(tuftOnly){x.lineWidth=5;x.beginPath();x.moveTo(-hw*.35,-hh*.5);x.quadraticCurveTo(-hw*.3,-hh*.9,-hw*.1,-hh*1.08);x.stroke();return}
    const p=new Path2D();p.moveTo(-hw*1.02,-hh*.05);p.bezierCurveTo(-hw*1.08,-hh*1.15,hw*1.0,-hh*1.25,hw*1.03,-hh*.1);
    p.bezierCurveTo(hw*.7,-hh*.42,hw*.2,-hh*.55,-hw*.15,-hh*.48);p.bezierCurveTo(-hw*.5,-hh*.42,-hw*.8,-hh*.3,-hw*1.02,-hh*.05);
    x.fillStyle=col;x.fill(p);x.save();x.clip(p);x.fillStyle='rgba(255,255,255,.18)';x.beginPath();x.ellipse(hw*.25*L,-hh*.85,hw*.5,hh*.12,-.2,0,7);x.fill();x.restore();x.stroke(p)}
  else if(h.style==='receding'){for(const sd of [-1,1]){const p=new Path2D();p.moveTo(sd*hw*.98,hh*.1);p.quadraticCurveTo(sd*hw*1.1,-hh*.55,sd*hw*.62,-hh*.78);p.quadraticCurveTo(sd*hw*.72,-hh*.3,sd*hw*.86,hh*.12);p.closePath();
      x.fillStyle=col;x.fill(p);x.stroke(p)}x.lineWidth=5;x.beginPath();x.moveTo(-hw*.12,-hh*.98);x.quadraticCurveTo(0,-hh*1.12,hw*.14,-hh*.98);x.stroke()}
  else if(h.style==='tuft'||h.style==='bun'){const p=new Path2D();p.moveTo(-hw*.95,-hh*.3);p.bezierCurveTo(-hw*.9,-hh*1.1,hw*.9,-hh*1.1,hw*.95,-hh*.3);p.bezierCurveTo(hw*.5,-hh*.62,-hw*.5,-hh*.62,-hw*.95,-hh*.3);
    x.fillStyle=col;x.fill(p);x.stroke(p);
    if(h.style==='tuft'){const t=new Path2D();t.moveTo(-hw*.15,-hh*.92);t.quadraticCurveTo(-hw*.05,-hh*1.45,hw*.25,-hh*1.38);t.quadraticCurveTo(hw*.05,-hh*1.25,hw*.18,-hh*.94);t.closePath();x.fill(t);x.stroke(t)}
    else{x.beginPath();x.arc(0,-hh*1.12,hw*.32,0,7);x.fill();x.stroke();x.lineWidth=5;x.beginPath();x.arc(0,-hh*1.12,hw*.16,.5,3.5);x.stroke()}}
  else if(h.style==='buzz'){const p=new Path2D();p.moveTo(-hw*.98,-hh*.25);p.bezierCurveTo(-hw*.95,-hh*1.08,hw*.95,-hh*1.08,hw*.98,-hh*.25);p.bezierCurveTo(hw*.6,-hh*.5,-hw*.6,-hh*.5,-hw*.98,-hh*.25);
    x.fillStyle=col;x.fill(p);x.stroke(p);x.fillStyle='rgba(0,0,0,.25)';for(let i=0;i<40;i++){x.beginPath();x.arc(-hw*.7+(i*37%140)/140*hw*1.4,-hh*.55-(i*53%40)/40*hh*.4,3,0,7);x.fill()}}
  else if(h.style==='pigtails'){const p=new Path2D();p.moveTo(-hw*.95,-hh*.3);p.bezierCurveTo(-hw*.9,-hh*1.1,hw*.9,-hh*1.1,hw*.95,-hh*.3);p.bezierCurveTo(hw*.5,-hh*.62,-hw*.5,-hh*.62,-hw*.95,-hh*.3);
    x.fillStyle=col;x.fill(p);x.stroke(p);for(const sd of [-1,1]){x.beginPath();x.ellipse(sd*hw*1.1,-hh*.05,hw*.2,hh*.36,sd*.3,0,7);x.fill();x.stroke();x.fillStyle=h.ribbon||'#d9342b';x.beginPath();x.arc(sd*hw*1.0,-hh*.38,18,0,7);x.fill();x.stroke();x.fillStyle=col}}}
function drawHat(x,h,hw,hh,L){if(!h)return;x.strokeStyle=INK;x.lineWidth=LW;const col=h.color||'#3b3f47';
  if(h.type==='fedora'){x.fillStyle=col;x.beginPath();x.ellipse(0,-hh*.72,hw*1.25,hh*.16,0,0,7);x.fill();x.stroke();
    const p=new Path2D();p.moveTo(-hw*.75,-hh*.75);p.lineTo(-hw*.68,-hh*1.32);p.quadraticCurveTo(0,-hh*1.15,hw*.68,-hh*1.32);p.lineTo(hw*.75,-hh*.75);p.closePath();x.fill(p);x.stroke(p);
    x.fillStyle='#231a17';x.fillRect(-hw*.74,-hh*.9,hw*1.48,hh*.12)}
  else if(h.type==='police'){const p=new Path2D();p.moveTo(-hw*.9,-hh*.55);p.lineTo(-hw*1.08,-hh*1.12);p.quadraticCurveTo(0,-hh*1.32,hw*1.08,-hh*1.12);p.lineTo(hw*.9,-hh*.55);p.closePath();x.fillStyle=col;x.fill(p);x.stroke(p);
    x.fillStyle='#1a1a22';x.fillRect(-hw*.92,-hh*.68,hw*1.84,hh*.14);x.beginPath();x.ellipse(0,-hh*.52,hw*.95,hh*.1,0,0,Math.PI);x.fill();x.stroke();
    x.fillStyle=h.band||'#e6c04a';x.beginPath();x.moveTo(0,-hh*1.08);x.lineTo(hw*.14,-hh*.92);x.lineTo(0,-hh*.76);x.lineTo(-hw*.14,-hh*.92);x.closePath();x.fill();x.lineWidth=5;x.stroke()}
  else if(h.type==='cap'){const p=new Path2D();p.moveTo(-hw*.98,-hh*.35);p.bezierCurveTo(-hw*.95,-hh*1.2,hw*.95,-hh*1.2,hw*.98,-hh*.35);p.closePath();x.fillStyle=col;x.fill(p);x.stroke(p);
    x.beginPath();x.ellipse(hw*.75*(L>0?1:-1),-hh*.38,hw*.55,hh*.1,0,0,7);x.fill();x.stroke();x.fillStyle='rgba(255,255,255,.2)';x.beginPath();x.ellipse(-hw*.2,-hh*.95,hw*.35,hh*.08,0,0,7);x.fill()}}

function drawFace(x,f,hw,hh,c){
  x.strokeStyle=INK;x.fillStyle=INK;x.lineCap='round';
  const ex=hw*.36, ey=-hh*.02, look=f.look||0;
  const b=f.brows||'flat';x.lineWidth=12;
  for(const sd of [-1,1]){const bx=sd*ex, by=ey-hh*.34;x.beginPath();
    if(b==='flat'){x.moveTo(bx-34,by);x.lineTo(bx+34,by)}
    else if(b==='raised'){x.moveTo(bx-34,by-14);x.quadraticCurveTo(bx,by-40,bx+34,by-14)}
    else if(b==='worried'){x.moveTo(bx-34*sd,by-22);x.lineTo(bx+34*sd,by+4)}
    else if(b==='angry'){x.moveTo(bx-34*sd,by+14);x.lineTo(bx+34*sd,by-10)}
    else if(b==='oneup'){if(sd>0){x.moveTo(bx-34,by-26);x.lineTo(bx+34,by-34)}else{x.moveTo(bx-34,by+2);x.lineTo(bx+34,by+2)}}
    x.stroke()}
  const e=f.eyes||'dot';
  for(const sd of [-1,1]){const cx=sd*ex+look*10, cy=ey;
    if(e==='dot'||e==='smug'||e==='side'){x.fillStyle=INK;x.beginPath();x.ellipse(cx+(e==='side'?16*(f.sideDir||1):0),cy,15,22,0,0,7);x.fill();
      if(e==='smug'){x.fillStyle=HEAD;x.fillRect(cx-30,cy-40,60,38);x.lineWidth=9;x.beginPath();x.moveTo(cx-28,cy-3);x.lineTo(cx+28,cy-3);x.stroke()}}
    else if(e==='wide'){x.fillStyle='#fff';x.lineWidth=8;x.beginPath();x.arc(cx,cy,44,0,7);x.fill();x.stroke();x.fillStyle=INK;x.beginPath();x.arc(cx+look*8,cy+2,10,0,7);x.fill()}
    else if(e==='happy'){x.lineWidth=10;x.beginPath();x.arc(cx,cy+10,22,Math.PI*1.1,Math.PI*1.9);x.stroke()}
    else if(e==='sleep'){x.lineWidth=9;x.beginPath();x.arc(cx,cy-6,20,Math.PI*.15,Math.PI*.85);x.stroke()}
    else if(e==='squint'){x.lineWidth=10;x.beginPath();x.moveTo(cx-20*sd,cy-16);x.lineTo(cx+16*sd,cy);x.lineTo(cx-20*sd,cy+16);x.stroke()}}
  drawMouth(x,f.mouth||'line',hh*.42);
}

export function drawMouth(x,mo,my){x.lineWidth=9;x.strokeStyle=INK;
  if(mo==='line'||mo==='closed'){x.beginPath();x.moveTo(-30,my);x.lineTo(30,my);x.stroke()}
  else if(mo==='smirk'){x.beginPath();x.moveTo(-36,my+4);x.quadraticCurveTo(8,my+16,42,my-14);x.stroke()}
  else if(mo==='smile'){x.beginPath();x.moveTo(-40,my-6);x.quadraticCurveTo(0,my+28,40,my-6);x.stroke()}
  else if(mo==='frown'){x.beginPath();x.moveTo(-38,my+14);x.quadraticCurveTo(0,my-16,38,my+14);x.stroke()}
  else if(mo==='grin'){x.fillStyle='#fff';x.beginPath();x.moveTo(-62,my-12);x.quadraticCurveTo(0,my+70,62,my-12);x.closePath();x.fill();x.stroke();
    x.lineWidth=5;for(const tx of [-30,0,30]){x.beginPath();x.moveTo(tx,my-10);x.lineTo(tx,my+(tx?24:34));x.stroke()}}
  else if(mo==='grimace'){x.fillStyle='#fff';x.beginPath();x.moveTo(-60,my+10);x.lineTo(-48,my-12);x.lineTo(48,my-12);x.lineTo(60,my+10);x.lineTo(48,my+22);x.lineTo(-48,my+22);x.closePath();x.fill();x.stroke();
    x.lineWidth=5;x.beginPath();x.moveTo(-50,my+5);x.lineTo(50,my+5);x.stroke();for(const tx of [-30,-10,10,30]){x.beginPath();x.moveTo(tx,my-12);x.lineTo(tx,my+22);x.stroke()}}
  else if(mo==='o'||mo==='talk-o'){const r=mo==='o'?1:1.15;x.fillStyle='#5a1f1f';x.beginPath();x.ellipse(0,my+6,18*r,24*r,0,0,7);x.fill();x.stroke()}
  else if(mo==='talk-a'){const p=new Path2D();p.moveTo(-40,my-8);p.quadraticCurveTo(0,my-16,40,my-8);p.quadraticCurveTo(36,my+46,0,my+48);p.quadraticCurveTo(-36,my+46,-40,my-8);
    x.fillStyle='#5a1a1a';x.fill(p);x.save();x.clip(p);x.fillStyle='#e0566a';x.beginPath();x.ellipse(0,my+44,26,16,0,0,7);x.fill();x.restore();x.stroke(p)}
  else if(mo==='talk-e'){const p=new Path2D();p.moveTo(-44,my-4);p.quadraticCurveTo(0,my-10,44,my-4);p.quadraticCurveTo(30,my+24,0,my+24);p.quadraticCurveTo(-30,my+24,-44,my-4);
    x.fillStyle='#5a1a1a';x.fill(p);x.save();x.clip(p);x.fillStyle='#fff';x.fillRect(-44,my-12,88,12);x.restore();x.stroke(p)}
  else if(mo==='shout'){const p=new Path2D();p.moveTo(-58,my-26);p.lineTo(58,my-26);p.quadraticCurveTo(60,my+70,0,my+72);p.quadraticCurveTo(-60,my+70,-58,my-26);
    x.fillStyle='#5a1a1a';x.fill(p);x.save();x.clip(p);x.fillStyle='#e0566a';x.beginPath();x.ellipse(0,my+66,40,26,0,0,7);x.fill();
    x.fillStyle='#fff';x.fillRect(-58,my-28,116,16);x.restore();x.stroke(p)}
}

// Handrequisiten (2D, gleicher Tuschestil)
export function drawProp(x,p,hl,hr,rot,s){x.save();x.strokeStyle=INK;x.lineWidth=6;x.lineJoin='round';
  const mid=[(hl[0]+hr[0])/2,(hl[1]+hr[1])/2];
  if(p==='paper'||p==='secret'){x.translate(mid[0],mid[1]-40);x.rotate(rot);x.fillStyle='#fbf8ef';x.fillRect(-120,-150,240,300);x.strokeRect(-120,-150,240,300);
    x.fillStyle=INK;for(let i=0;i<7;i++)x.fillRect(-92,-60+i*30,150-(i*37%60),8);
    if(p==='secret'){x.save();x.rotate(-.18);x.strokeStyle='#c9342b';x.lineWidth=8;x.strokeRect(-95,-128,190,58);x.fillStyle='#c9342b';x.font='800 44px Poppins';x.textAlign='center';x.textBaseline='middle';x.fillText('SECRET',0,-97);x.restore()}}
  else if(p==='stone'){x.translate(mid[0],mid[1]-30);x.rotate(rot);const rr=[.92,.98,1.04];x.fillStyle='#c2b6a2';x.lineWidth=8;x.beginPath();x.roundRect(-150,-80,300,160,10);x.fill();x.stroke();
    x.fillStyle='rgba(255,255,255,.3)';x.fillRect(-140,-72,280,12);x.fillStyle='rgba(40,30,25,.3)';for(let k=0;k<60;k++){x.fillRect(-140+((k*53)%280),-70+((k*37)%140),4,4)}
    x.font='900 74px Poppins';x.textAlign='center';x.textBaseline='middle';x.lineWidth=10;x.strokeStyle='rgba(30,22,18,.7)';x.strokeText(s&&s.note||'3·12·07',0,4);x.fillStyle='#fbf6e6';x.fillText(s&&s.note||'3·12·07',0,4)}
  else if(p==='umbrella'){x.translate(hr[0],hr[1]);x.rotate(rot);x.fillStyle='#231a17';x.beginPath();x.moveTo(-22,-40);x.lineTo(22,-40);x.lineTo(8,-300);x.lineTo(-8,-300);x.closePath();x.fill();
    x.strokeStyle='#231a17';x.lineWidth=10;x.beginPath();x.moveTo(0,-30);x.lineTo(0,60);x.arc(-26,60,26,0,Math.PI);x.stroke();x.fillStyle='#e0b04a';x.beginPath();x.arc(0,-305,9,0,7);x.fill()}
  else if(p==='check'){x.translate(mid[0],mid[1]-40);x.rotate(rot);x.fillStyle='#e6f2e0';x.fillRect(-170,-75,340,150);x.strokeStyle='#2f6a48';x.lineWidth=8;x.strokeRect(-170,-75,340,150);
    x.fillStyle='#1d5a3a';x.font='900 58px Poppins';x.textAlign='center';x.textBaseline='middle';x.fillText('$2,460,000',0,-8);x.fillStyle='#231a17';x.fillRect(20,42,130,4);x.font='italic 600 26px Poppins';x.fillText('R. McC.',85,28)}
  else if(p==='hammer'){x.translate(hr[0],hr[1]);x.rotate(rot);x.fillStyle='#a46b3c';x.fillRect(-12,-200,24,230);x.strokeRect(-12,-200,24,230);
    x.fillStyle='#6d717a';x.fillRect(-70,-250,140,62);x.strokeRect(-70,-250,140,62);x.fillStyle='rgba(255,255,255,.3)';x.fillRect(-62,-244,124,10)}
  else if(p==='detector'){x.translate(hr[0],hr[1]);x.rotate(rot);x.fillStyle='#3b3f47';x.fillRect(-10,-40,20,60);x.strokeRect(-10,-40,20,60);
    x.fillStyle='#5a5f6a';x.fillRect(-6,-300,12,262);x.strokeRect(-6,-300,12,262);x.fillStyle='#c9342b';x.beginPath();x.ellipse(0,-320,70,30,0,0,7);x.fill();x.stroke();
    x.fillStyle='#e8e2d6';x.fillRect(-46,-24,92,64);x.strokeRect(-46,-24,92,64);x.strokeStyle='#c9342b';x.lineWidth=5;x.beginPath();x.moveTo(-30,30);x.lineTo(-24,-8);x.stroke()}
  else if(p==='receiver'){x.translate(mid[0],mid[1]-20);x.rotate(rot);x.fillStyle='#4a5a4a';x.fillRect(-110,-80,220,150);x.strokeRect(-110,-80,220,150);
    x.fillStyle='#10261a';x.fillRect(-90,-60,120,80);x.strokeRect(-90,-60,120,80);x.strokeStyle='#5dff9a';x.lineWidth=4;x.beginPath();
    for(let i=0;i<=24;i++){const xx=-86+i*4.8,a=s.sig||0;x.lineTo(xx,-20+Math.sin(i*1.3+(s.t||0)*25)*a*28*Math.sin(i*.4+(s.t||0)*7))}x.stroke();
    x.strokeStyle=INK;x.lineWidth=6;x.fillStyle='#d8c49a';x.beginPath();x.arc(70,-30,22,0,7);x.fill();x.stroke();x.beginPath();x.arc(70,30,16,0,7);x.fill();x.stroke();
    x.beginPath();x.moveTo(90,-80);x.lineTo(150,-240);x.stroke();x.fillStyle=INK;x.beginPath();x.arc(150,-240,9,0,7);x.fill()}
  else if(p==='phone'){x.translate(hr[0],hr[1]);x.rotate(rot);x.fillStyle='#231a17';x.beginPath();x.roundRect(-20,-110,40,170,16);x.fill();x.beginPath();x.ellipse(0,-118,34,22,0,0,7);x.fill();x.beginPath();x.ellipse(0,66,34,22,0,0,7);x.fill()}
  else if(p==='eagle'){const art=eagleTextures().map.image;const R=150;x.translate(mid[0],mid[1]-50);x.rotate(rot);
    x.fillStyle='#7a4a26';x.beginPath();x.arc(0,0,R+10,0,7);x.fill();x.save();x.beginPath();x.arc(0,0,R,0,7);x.clip();x.drawImage(art,-R,-R,R*2,R*2);x.restore();
    x.lineWidth=9;x.beginPath();x.arc(0,0,R+10,0,7);x.stroke()}
  else if(p==='capsule'){x.translate(hr[0],hr[1]-20);x.rotate(rot);x.fillStyle='#b9bcc4';x.fillRect(-22,-60,44,60);x.strokeRect(-22,-60,44,60);x.fillStyle='#d9dde6';x.beginPath();x.ellipse(0,-60,22,8,0,0,7);x.fill();x.stroke();
    x.lineWidth=5;x.beginPath();x.moveTo(0,0);x.lineTo(0,150);x.stroke()}
  else if(p==='suitcase'){x.translate(hr[0],hr[1]);x.rotate(rot);x.lineWidth=9;x.strokeStyle=INK;x.beginPath();x.arc(0,24,30,Math.PI,0);x.stroke();
    x.fillStyle='#8a5a34';x.beginPath();x.roundRect(-120,24,240,170,18);x.fill();x.stroke();x.fillStyle='#6a4224';x.fillRect(-120,90,240,16);x.strokeRect(-120,90,240,16);
    x.fillStyle='#e6c04a';for(const sx of [-80,80]){x.beginPath();x.roundRect(sx-14,30,28,24,5);x.fill();x.stroke()}}
  else if(p==='cup'||p==='mug'){x.translate(hr[0],hr[1]);x.rotate(rot);if(p==='mug')x.scale(1.45,1.45);x.lineWidth=8;x.strokeStyle=INK;x.fillStyle=p==='mug'?'#e8262b':'#f6f1e7';if(p==='cup'){x.beginPath();x.ellipse(0,26,70,14,0,0,7);x.fill();x.stroke()}
    x.beginPath();x.moveTo(-44,-60);x.lineTo(44,-60);x.quadraticCurveTo(44,20,0,20);x.quadraticCurveTo(-44,20,-44,-60);x.closePath();x.fill();x.stroke();
    x.beginPath();x.arc(52,-30,18,-1.3,1.3);x.stroke();x.fillStyle='#7a4a22';x.beginPath();x.ellipse(0,-60,42,9,0,0,7);x.fill()}
  else if(p==='whistle'){x.translate(hr[0],hr[1]);x.rotate(rot);x.lineWidth=7;x.strokeStyle=INK;x.fillStyle='#d9dde3';x.beginPath();x.roundRect(-20,-40,90,46,14);x.fill();x.stroke();
    x.beginPath();x.arc(-10,-17,30,0,7);x.fill();x.stroke();x.fillStyle=INK;x.fillRect(46,-34,14,18)}
  else if(p==='pane'){const cx=(hl[0]+hr[0])/2,cy=(hl[1]+hr[1])/2;x.translate(cx,cy);x.rotate(rot);x.lineWidth=10;x.strokeStyle=INK;
    x.fillStyle='rgba(190,225,240,.55)';x.beginPath();x.rect(-190,-300,380,320);x.fill();x.stroke();x.strokeStyle='rgba(255,255,255,.8)';x.lineWidth=12;
    x.beginPath();x.moveTo(-140,-250);x.lineTo(-60,-170);x.moveTo(-150,-180);x.lineTo(-110,-140);x.stroke()}
  else if(p==='parcel'){x.translate(hr[0],hr[1]-30);x.rotate(rot);x.lineWidth=8;x.strokeStyle=INK;x.fillStyle='#c79a62';x.beginPath();x.roundRect(-100,-58,200,84,8);x.fill();x.stroke();
    x.fillStyle='rgba(255,255,255,.18)';x.fillRect(-92,-50,184,18);x.strokeStyle='#f1e6c8';x.lineWidth=7;x.beginPath();x.moveTo(-20,-58);x.lineTo(-20,26);x.moveTo(-100,-16);x.lineTo(100,-16);x.stroke();
    x.fillStyle='#d14b3c';x.strokeStyle=INK;x.lineWidth=4;x.fillRect(40,-50,40,30);x.strokeRect(40,-50,40,30)}
  else if(p==='brick'){x.translate(hr[0],hr[1]-30);x.rotate(rot);x.lineWidth=8;x.strokeStyle=INK;x.fillStyle='#b9583e';x.beginPath();x.roundRect(-95,-52,190,74,8);x.fill();x.stroke();
    x.fillStyle='#d27a5c';x.beginPath();x.roundRect(-95,-52,190,20,8);x.fill();x.stroke();x.fillStyle='rgba(60,25,15,.25)';for(const [a,b] of [[-60,0],[10,-10],[55,6],[-20,8]]){x.beginPath();x.arc(a,b,5,0,7);x.fill()}}
  else if(p==='crate'){const cx=(hl[0]+hr[0])/2,cy=(hl[1]+hr[1])/2;x.translate(cx,cy+30);x.rotate(rot);x.scale(.8,.8);x.lineWidth=9;x.strokeStyle=INK;x.fillStyle='#c99a5e';x.beginPath();x.roundRect(-150,-110,300,200,10);x.fill();x.stroke();
    x.strokeStyle='#8e6638';x.lineWidth=6;for(const yy of [-45,20]){x.beginPath();x.moveTo(-145,yy);x.lineTo(145,yy);x.stroke()}x.strokeStyle=INK;x.lineWidth=8;x.beginPath();x.moveTo(-150,-110);x.lineTo(150,90);x.stroke();
    x.fillStyle='#f4ecd8';x.beginPath();x.roundRect(-110,-95,150,62,6);x.fill();x.lineWidth=5;x.stroke();x.fillStyle=INK;x.font='800 22px Poppins';x.textAlign='left';x.textBaseline='middle';x.fillText('BRICKS',-100,-77);x.font='700 17px Poppins';x.fillText('VERNAL, UTAH',-100,-52);
    x.fillStyle='#d14b3c';x.beginPath();x.roundRect(62,-95,62,72,4);x.fill();x.stroke();x.fillStyle='#fff';x.font='900 26px Poppins';x.textAlign='center';x.fillText('5¢',93,-58)}
  else if(p==='stamp'){x.translate(hr[0],hr[1]);x.rotate(rot);x.lineWidth=8;x.strokeStyle=INK;x.fillStyle='#7a4a26';x.beginPath();x.ellipse(0,-150,34,30,0,0,7);x.fill();x.stroke();
    x.fillRect(-12,-125,24,90);x.strokeRect(-12,-125,24,90);x.fillStyle='#3a3f48';x.beginPath();x.roundRect(-55,-40,110,46,6);x.fill();x.stroke();x.fillStyle='#c9342b';x.fillRect(-50,6,100,12)}
  else if(p==='telegram'||p==='plan'||p==='sign4x'||p==='notice'){const cx=(hl[0]+hr[0])/2,cy=(hl[1]+hr[1])/2;x.translate(cx,cy+(s&&s.bigProp?-80:40));x.rotate(rot);if(!(s&&s.bigProp))x.scale(.66,.66);x.lineWidth=8;x.strokeStyle=INK;
    const L={telegram:[['#f3e7b8','WESTERN TELEGRAM',['NO MORE THAN','200 LBS A DAY','TO ONE PERSON']]],plan:[['#cfe3f4','BANK OF VERNAL',[]]],sign4x:[['#2f3a33','FREIGHT',['4 × THE','PRICE OF','THE BRICKS']]],notice:[['#f6efdc','NEW RULE',['200 LBS','PER DAY']]]}[p][0];
    const w=p==='plan'?340:300,h=p==='plan'?240:280;x.fillStyle=L[0];x.beginPath();x.roundRect(-w/2,-h/2,w,h,8);x.fill();x.stroke();
    const dark=p==='sign4x';x.fillStyle=dark?'#f4efe6':(p==='plan'?'#1f4f7a':'#7a1f1f');x.textAlign='center';x.textBaseline='middle';x.font='900 30px Poppins';x.fillText(L[1],0,-h/2+36);
    x.fillStyle=dark?'#f2c230':'#231a17';x.font='900 40px Poppins';(L[2]).forEach((t,i)=>x.fillText(t,0,-h/2+100+i*52));
    if(p==='plan'){x.strokeStyle='#1f4f7a';x.lineWidth=6;x.strokeRect(-110,-60,220,150);for(let i=0;i<3;i++){x.strokeRect(-90+i*68,-35,44,50)}x.strokeRect(-25,30,50,60);x.beginPath();x.moveTo(-125,-60);x.lineTo(0,-95);x.lineTo(125,-60);x.stroke()}}
  else if(p==='pen'){x.translate(hr[0],hr[1]);x.rotate(rot);x.lineWidth=7;x.strokeStyle=INK;x.fillStyle='#2b2b33';x.beginPath();x.moveTo(-8,-120);x.lineTo(8,-120);x.lineTo(4,10);x.lineTo(0,26);x.lineTo(-4,10);x.closePath();x.fill();x.stroke();x.fillStyle='#e6f0ff';x.beginPath();x.moveTo(-6,-150);x.quadraticCurveTo(-50,-210,-14,-260);x.quadraticCurveTo(10,-200,6,-150);x.fill();x.stroke()}
  else if(p==='apple'){x.translate(hr[0],hr[1]-40);x.rotate(rot);x.fillStyle='#d8322a';x.lineWidth=7;x.beginPath();x.arc(0,0,46,0,7);x.fill();x.stroke();
    x.fillStyle='rgba(255,255,255,.45)';x.beginPath();x.arc(-16,-16,12,0,7);x.fill();x.strokeStyle=INK;x.lineWidth=6;x.beginPath();x.moveTo(0,-44);x.lineTo(6,-70);x.stroke();x.fillStyle='#3f9a3a';x.beginPath();x.ellipse(24,-60,18,9,-.4,0,7);x.fill();x.stroke()}
  else if(p==='book'){x.translate(mid[0],mid[1]-60);x.rotate(rot);x.fillStyle='#c9342b';x.lineWidth=8;x.fillRect(-130,-170,260,320);x.strokeRect(-130,-170,260,320);x.fillStyle='#fbf8ef';x.fillRect(-130,150,260,22);x.strokeRect(-130,150,260,22);
    x.fillStyle='#f2c230';x.fillRect(-110,-150,220,8);x.fillRect(-110,122,220,8);x.fillStyle='#fbf6e6';x.textAlign='center';x.textBaseline='middle';
    const L=((s&&s.note)||'BOOK').split('|');L.forEach((l,i)=>{x.font=`900 ${l.length>8?40:54}px Poppins`;x.fillText(l,0,-60+i*70-(L.length-1)*20)})}
  else if(p==='key'){x.translate(hr[0],hr[1]);x.rotate(rot);x.fillStyle='#e6b94a';x.lineWidth=7;x.beginPath();x.arc(0,-150,46,0,7);x.fill();x.stroke();x.fillStyle='#7a5a20';x.beginPath();x.arc(0,-150,18,0,7);x.fill();x.stroke();
    x.fillStyle='#e6b94a';x.fillRect(-11,-106,22,140);x.strokeRect(-11,-106,22,140);x.fillRect(11,0,34,16);x.strokeRect(11,0,34,16);x.fillRect(11,-30,26,14);x.strokeRect(11,-30,26,14);
    x.fillStyle='#fbf8ef';x.beginPath();x.moveTo(-40,-196);x.lineTo(-90,-250);x.lineTo(-30,-262);x.closePath();x.fill();x.stroke()}
  else if(p==='bottle'){x.translate(hr[0],hr[1]);x.rotate(rot);x.fillStyle='#5a3a14';x.beginPath();x.moveTo(-34,40);x.lineTo(-34,-90);x.quadraticCurveTo(-34,-130,-12,-150);x.lineTo(-12,-200);x.lineTo(12,-200);x.lineTo(12,-150);x.quadraticCurveTo(34,-130,34,-90);x.lineTo(34,40);x.closePath();x.fill();x.stroke();
    x.fillStyle='#f3ead6';x.fillRect(-30,-80,60,60);x.strokeRect(-30,-80,60,60);x.fillStyle='#c9342b';x.font='800 26px Poppins';x.textAlign='center';x.textBaseline='middle';x.fillText('ALE',0,-50);
    x.fillStyle='rgba(255,255,255,.35)';x.fillRect(-26,-130,8,150)}
  else if(p==='coin'){x.translate(hr[0],hr[1]-40);x.rotate(rot);x.fillStyle='#e6c04a';x.lineWidth=7;x.beginPath();x.arc(0,0,52,0,7);x.fill();x.stroke();x.beginPath();x.arc(0,0,38,0,7);x.stroke();
    x.fillStyle=INK;x.font='800 40px Poppins';x.textAlign='center';x.textBaseline='middle';x.fillText('20',0,3)}
  else if(p==='handbag'){x.translate(hl[0],hl[1]);x.rotate(rot);x.fillStyle='#7d4fc9';x.beginPath();x.arc(0,30,34,Math.PI,0);x.lineWidth=9;x.stroke();x.lineWidth=7;
    x.beginPath();x.roundRect(-62,30,124,96,18);x.fill();x.stroke();x.fillStyle='#e6c04a';x.beginPath();x.arc(0,52,10,0,7);x.fill();x.stroke()}
  else if(p==='letter'){x.translate(mid[0],mid[1]-40);x.rotate(rot);x.fillStyle='#fbf8ef';x.fillRect(-110,-140,220,280);x.strokeRect(-110,-140,220,280);
    x.fillStyle=INK;x.font='800 34px Poppins';x.textAlign='center';x.fillText('COMPLAINT',0,-90);for(let i=0;i<5;i++)x.fillRect(-84,-50+i*34,168-(i*31%50),8);
    x.strokeStyle='#c9342b';x.lineWidth=8;x.beginPath();x.moveTo(-40,110);x.quadraticCurveTo(0,80,50,115);x.stroke()}
  else if(p==='brush'){x.translate(hr[0],hr[1]);x.rotate(rot+(s&&s.propDir===1?-.5:.5));x.fillStyle='#c08a52';x.beginPath();x.roundRect(-14,-170,28,190,10);x.fill();x.stroke();
    x.fillStyle='#b8bcc8';x.fillRect(-26,-215,52,52);x.strokeRect(-26,-215,52,52);x.fillStyle='#3a2a20';x.beginPath();x.moveTo(-30,-215);x.lineTo(30,-215);x.lineTo(24,-290);x.lineTo(-24,-290);x.closePath();x.fill();x.stroke();
    const pc=(s&&s.paintCol)||'#ffd23f';x.fillStyle=pc;x.beginPath();x.moveTo(-26,-262);x.lineTo(26,-262);x.lineTo(24,-292);x.lineTo(-24,-292);x.closePath();x.fill();x.stroke();
    x.beginPath();x.arc(10,-300,10,0,7);x.fill();x.stroke()}
  else if(p==='paintcan'){x.translate(hl[0],hl[1]);x.rotate(rot);x.lineWidth=8;x.beginPath();x.arc(0,40,70,Math.PI,0);x.stroke();x.lineWidth=7;
    x.fillStyle='#c9ccd6';x.beginPath();x.roundRect(-75,40,150,160,10);x.fill();x.stroke();const pc=(s&&s.paintCol)||'#ffd23f';x.fillStyle=pc;x.fillRect(-75,90,150,60);x.strokeRect(-75,90,150,60);
    x.beginPath();x.ellipse(0,40,75,18,0,0,7);x.fill();x.stroke();x.beginPath();x.moveTo(-40,50);x.quadraticCurveTo(-46,110,-36,130);x.quadraticCurveTo(-26,110,-28,50);x.fill()}
  else if(p==='notebook'){x.translate(mid[0],mid[1]-30);x.rotate(rot);x.fillStyle='#2f4f7a';x.fillRect(-95,-125,190,240);x.strokeRect(-95,-125,190,240);x.fillStyle='#fbf8ef';x.fillRect(-80,-110,160,212);
    x.fillStyle=INK;x.font='800 34px Poppins';x.textAlign='center';x.fillText('CRASH',0,-62);x.fillText('AT',0,-22);x.fillStyle='#c9342b';x.font='900 64px Poppins';x.fillText((s&&s.note)||'180',0,48);
    x.strokeStyle='#c9342b';x.lineWidth=6;x.beginPath();x.ellipse(0,30,70,44,0,0,7);x.stroke();x.strokeStyle=INK;x.lineWidth=6;for(let i=0;i<5;i++){x.beginPath();x.arc(-70+i*35,-125,9,0,7);x.stroke()}}
  else if(p==='tape'){x.translate(hr[0],hr[1]);x.rotate(rot);x.fillStyle='#ffd23f';x.lineWidth=8;x.beginPath();x.roundRect(-70,-150,140,130,30);x.fill();x.stroke();
    x.fillStyle='#231a17';x.beginPath();x.arc(0,-85,22,0,7);x.fill();x.fillStyle='#f4f0e0';x.fillRect(66,-60,160,26);x.strokeRect(66,-60,160,26);
    x.lineWidth=4;for(let i=1;i<8;i++){x.beginPath();x.moveTo(66+i*20,-60);x.lineTo(66+i*20,-48);x.stroke()}
    if(s&&s.nope){x.strokeStyle='#e8322b';x.lineWidth=16;x.beginPath();x.arc(40,-80,150,0,7);x.moveTo(-66,26);x.lineTo(146,-186);x.stroke()}}
  else if(p==='reins'){const d=(s&&s.propDir)||-1;x.strokeStyle='#6b4a2e';x.lineWidth=10;x.beginPath();x.moveTo(hl[0],hl[1]);x.quadraticCurveTo(hl[0]+d*200,hl[1]+120,hl[0]+d*420,hl[1]+40);x.moveTo(hr[0],hr[1]);x.quadraticCurveTo(hr[0]+d*200,hr[1]+160,hr[0]+d*420,hr[1]+60);x.stroke()}
  else if(p==='clipboard'){x.translate(mid[0],mid[1]-30);x.rotate(rot);x.fillStyle='#a8743f';x.fillRect(-100,-140,200,270);x.strokeRect(-100,-140,200,270);x.fillStyle='#fbf8ef';x.fillRect(-82,-110,164,226);
    x.fillStyle='#9aa0a8';x.fillRect(-40,-152,80,34);x.strokeRect(-40,-152,80,34);x.strokeStyle='#2f9e44';x.lineWidth=9;
    for(let i=0;i<(s.ticks??4);i++){x.beginPath();x.moveTo(-66,-70+i*50);x.lineTo(-52,-56+i*50);x.lineTo(-30,-86+i*50);x.stroke();x.fillStyle=INK;x.fillRect(-14,-74+i*50,84,8)}}
  else if(p==='javelin'){x.translate(hr[0],hr[1]);x.rotate(rot);x.lineWidth=7;x.fillStyle='#e8d2a0';x.beginPath();x.roundRect(-9,-430,18,620,8);x.fill();x.stroke();
    x.fillStyle='#b9bcc4';x.beginPath();x.moveTo(-10,-430);x.lineTo(0,-520);x.lineTo(10,-430);x.closePath();x.fill();x.stroke();x.fillStyle='#c9342b';x.fillRect(-12,-40,24,60);x.strokeRect(-12,-40,24,60)}
  else if(p==='wallet'){x.translate(mid[0],mid[1]-60);x.rotate(rot);x.lineWidth=8;x.fillStyle='#7a4a2a';x.beginPath();x.roundRect(-130,-70,125,140,14);x.fill();x.stroke();x.beginPath();x.roundRect(5,-70,125,140,14);x.fill();x.stroke();
    x.fillStyle='#3a2416';x.fillRect(-112,-48,90,96);x.fillRect(22,-48,90,96);x.strokeStyle='#e6b94a';x.lineWidth=5;x.setLineDash([12,10]);x.strokeRect(-120,-60,105,120);x.strokeRect(15,-60,105,120);x.setLineDash([]);
    const mt=(s&&s.t)||0;const mx=Math.sin(mt*5)*60,my=-150-((mt*90)%120);x.fillStyle='#d8cfc0';x.strokeStyle=INK;x.lineWidth=5;   // Motte flattert heraus
    const fl=Math.abs(Math.sin(mt*22));for(const sd of [-1,1]){x.beginPath();x.ellipse(mx+sd*26,my,30,14+fl*14,sd*.5,0,7);x.fill();x.stroke()}x.fillStyle=INK;x.beginPath();x.ellipse(mx,my,8,20,0,0,7);x.fill()}
  else if(p==='hammer'){x.translate(hr[0],hr[1]);x.rotate(rot);x.lineWidth=8;x.fillStyle='#c08a52';x.beginPath();x.roundRect(-14,-230,28,250,10);x.fill();x.stroke();
    x.fillStyle='#7d838e';x.beginPath();x.roundRect(-70,-290,140,64,12);x.fill();x.stroke();x.fillStyle='rgba(255,255,255,.45)';x.fillRect(-58,-282,110,10)}
  else if(p==='tin'){x.translate(hr[0],hr[1]);x.rotate(rot);x.lineWidth=7;x.fillStyle='#c9ccd6';x.beginPath();x.roundRect(-58,-150,116,170,10);x.fill();x.stroke();
    x.fillStyle='#d6322b';x.fillRect(-58,-120,116,110);x.strokeRect(-58,-120,116,110);x.fillStyle='#ffd23f';x.font='900 30px Poppins';x.textAlign='center';x.textBaseline='middle';x.fillText('FOOD',0,-78);x.fillText('TIN',0,-42);
    x.beginPath();x.ellipse(0,-150,58,14,0,0,7);x.fillStyle='#e8eaf0';x.fill();x.stroke()}
  else if(p==='water'){x.translate(hr[0],hr[1]);x.rotate(rot);x.lineWidth=7;x.fillStyle='#8fd0f0';x.beginPath();x.moveTo(-38,40);x.lineTo(-38,-100);x.quadraticCurveTo(-38,-140,-14,-155);x.lineTo(-14,-190);x.lineTo(14,-190);x.lineTo(14,-155);x.quadraticCurveTo(38,-140,38,-100);x.lineTo(38,40);x.closePath();x.fill();x.stroke();
    x.fillStyle='#2f6fd8';x.fillRect(-16,-210,32,22);x.strokeRect(-16,-210,32,22);x.fillStyle='rgba(255,255,255,.6)';x.fillRect(-26,-120,10,140);
    x.fillStyle='#fff';x.fillRect(-38,-70,76,60);x.strokeRect(-38,-70,76,60);x.fillStyle='#2f6fd8';x.font='900 22px Poppins';x.textAlign='center';x.textBaseline='middle';x.fillText('WATER',0,-40)}
  else if(p==='saw'){x.translate(hr[0],hr[1]);x.rotate(rot);x.lineWidth=7;x.fillStyle='#7f8a98';x.beginPath();x.moveTo(-20,-40);x.lineTo(-40,-360);x.lineTo(40,-360);x.lineTo(40,-40);x.closePath();x.fill();x.stroke();
    x.beginPath();for(let k=0;k<12;k++){x.lineTo(40+(k%2?14:0),-360+k*27)}x.stroke();x.fillStyle='#c9342b';x.beginPath();x.roundRect(-46,-50,92,80,24);x.fill();x.stroke();x.fillStyle='#231a17';x.beginPath();x.ellipse(0,-10,24,16,0,0,7);x.fill()}
  else if(p==='bill'){x.translate(mid[0],mid[1]-40);x.rotate(rot);x.lineWidth=7;x.fillStyle='#fbf4e2';x.fillRect(-120,-160,240,300);x.strokeRect(-120,-160,240,300);
    x.fillStyle=INK;x.font='800 36px Poppins';x.textAlign='center';x.fillText('FREIGHT',0,-110);x.fillText('BILL',0,-72);x.fillRect(-90,-56,180,6);for(let i=0;i<3;i++)x.fillRect(-90,-30+i*30,150-(i*40%70),7);
    x.save();x.translate(0,80);x.rotate(-.16);x.strokeStyle='#d6322b';x.fillStyle='#d6322b';x.lineWidth=8;x.strokeRect(-104,-40,208,80);x.font='900 46px Poppins';x.fillText('C.O.D.',0,16);x.restore()}
  else if(p==='camcorder'){x.translate(hr[0],hr[1]);x.rotate(rot);x.lineWidth=7;x.strokeStyle=INK;x.fillStyle='#2b2b33';x.beginPath();x.roundRect(-70,-120,150,90,14);x.fill();x.stroke();
    x.fillStyle='#3a3f48';x.beginPath();x.roundRect(80,-110,50,70,10);x.fill();x.stroke();x.fillStyle='#8fc4ea';x.beginPath();x.arc(105,-75,20,0,7);x.fill();x.stroke();
    x.fillStyle='#ff3030';x.beginPath();x.arc(-46,-100,9,0,7);x.fill();x.fillStyle='#5a5f6a';x.fillRect(-60,-30,26,40);x.strokeRect(-60,-30,26,40)}
  else if(p==='ticket'||p==='ticketbook'){const cx=(hl[0]+hr[0])/2,cy=(hl[1]+hr[1])/2;x.translate(p==='ticketbook'?hr[0]:cx,(p==='ticketbook'?hr[1]-60:cy)+(s&&s.bigProp?-90:-10));x.rotate(rot);if(!(s&&s.bigProp))x.scale(.62,.62);x.lineWidth=8;x.strokeStyle=INK;
    x.fillStyle='#fbf1c8';x.beginPath();x.roundRect(-130,-170,260,330,8);x.fill();x.stroke();x.fillStyle='#c9342b';x.fillRect(-130,-170,260,58);x.strokeRect(-130,-170,260,58);
    x.fillStyle='#fff';x.font='900 34px Poppins';x.textAlign='center';x.textBaseline='middle';x.fillText('SUMMONS',0,-140);x.fillStyle=INK;x.font='800 24px Poppins';x.fillText('NOT IN',0,-80);x.fillText('BIKE LANE',0,-50);
    x.fillStyle='#c9342b';x.font='900 84px Poppins';x.fillText('$50',0,30);x.fillStyle=INK;for(let i=0;i<3;i++)x.fillRect(-96,88+i*22,192-(i*50%90),7)}
  else if(p==='mic'){x.translate(hr[0],hr[1]);x.rotate(rot);x.lineWidth=7;x.strokeStyle=INK;x.fillStyle='#2b2b33';x.beginPath();x.roundRect(-14,-120,28,150,10);x.fill();x.stroke();
    x.fillStyle='#5a5f6a';x.beginPath();x.arc(0,-140,34,0,7);x.fill();x.stroke();x.fillStyle='#2f6fd8';x.fillRect(-22,-90,44,34);x.strokeRect(-22,-90,44,34)}
  x.restore()}

// Fluch: rote, pulsierende Kontur um die ganze Figur + leichter Rotstich (Corrupted Blood, 22.12.2026)
let _cu=null;function curseFx(x,canvas,k){_cu=_cu||Object.assign(document.createElement('canvas'),{width:CW,height:CH});const q=_cu.getContext('2d');q.globalCompositeOperation='copy';q.drawImage(canvas,0,0);q.globalCompositeOperation='source-in';q.fillStyle=k>.8?'#ff4a2c':'#f0201a';q.fillRect(0,0,CW,CH);
  x.save();x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-atop';x.fillStyle=`rgba(255,30,20,${.22*k})`;x.fillRect(0,0,CW,CH);x.globalCompositeOperation='destination-over';const r=9+11*k;for(let i=0;i<20;i++){const a=i/20*6.2832;x.drawImage(_cu,Math.cos(a)*r,Math.sin(a)*r)}x.restore()}
// Auflösen: Rauschschwelle frisst die Figur weg, glühender Rand
let _bn=null;function burnAway(x,k){const w=160,h=240;if(!_bn){const r=rng(99),g=s=>{const c=Math.ceil(w/s)+2,d=[...Array(c*(Math.ceil(h/s)+2))].map(()=>r());return (X,Y)=>{const i=Math.floor(X/s),j=Math.floor(Y/s),f=X/s-i,e=Y/s-j;return (d[j*c+i]*(1-f)+d[j*c+i+1]*f)*(1-e)+(d[(j+1)*c+i]*(1-f)+d[(j+1)*c+i+1]*f)*e}};const a=g(22),b=g(9),c=g(4);_bn={n:Float32Array.from({length:w*h},(_,i)=>{const X=i%w,Y=Math.floor(i/w);return a(X,Y)*.55+b(X,Y)*.3+c(X,Y)*.15}),c:Object.assign(document.createElement('canvas'),{width:w,height:h})}}
  const q=_bn.c.getContext('2d');const th=.12+k*.8;const im=q.createImageData(w,h);const put=(f)=>{for(let i=0;i<w*h;i++)f(_bn.n[i],i*4);q.putImageData(im,0,0)};x.save();x.setTransform(1,0,0,1,0,0);
  put((n,i)=>{const b=n<th+.1;im.data[i]=255;im.data[i+1]=n<th+.045?210:60;im.data[i+2]=n<th+.045?130:20;im.data[i+3]=b?255:0});x.globalCompositeOperation='source-atop';x.drawImage(_bn.c,0,0,CW,CH);
  put((n,i)=>{im.data[i+3]=n<th?255:0});x.globalCompositeOperation='destination-out';x.drawImage(_bn.c,0,0,CW,CH);x.restore()}

export function makeCharacter(scene,{name='actor'}={}){
  const canvas=document.createElement('canvas');canvas.width=CW;canvas.height=CH;
  const map=new THREE.CanvasTexture(canvas);map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=8;map.generateMipmaps=true;
  const w=CW/PPM,h=CH/PPM;const geo=new THREE.PlaneGeometry(w,h);geo.translate(0,h/2-(CH-FY)/PPM,0);
  const mat=new THREE.MeshBasicMaterial({map,alphaTest:.5,transparent:false,color:0xffffff});
  // Blob-Figuren: nicht durch ACES (sonst blasse, entsättigte Flächen), Tönung übernimmt die Szenenfarbe
  mat.userData.blobToneMap=true;
  const mesh=new THREE.Mesh(geo,mat);mesh.userData.noAO=true;mesh.name=name;scene.add(mesh);
  const smat=new THREE.MeshBasicMaterial({map,alphaTest:.5,colorWrite:false,depthWrite:false,shadowSide:THREE.DoubleSide});
  const sh=new THREE.Mesh(geo,smat);sh.castShadow=true;sh.userData.noAO=true;
  sh.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map,alphaTest:.5});
  scene.add(sh);
  // Maske für den AO-Ausgleich (nur Layer 2, folgt dem Mesh)
  const mk=new THREE.Mesh(geo,new THREE.ShaderMaterial({uniforms:{map:{value:map}},vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform sampler2D map;varying vec2 vUv;void main(){if(texture2D(map,vUv).a<.5)discard;gl_FragColor=vec4(1.);}'}));mk.layers.set(2);mk.userData.noAO=true;mesh.add(mk);
  return {canvas,ctx:canvas.getContext('2d'),map,mesh,sh,mat,
    show(v){mesh.visible=sh.visible=v},
    place(pos,cam,lightDir,scale=1){mesh.position.copy(pos);sh.position.copy(pos);mesh.scale.setScalar(scale);sh.scale.setScalar(scale);
      mesh.rotation.y=Math.atan2(cam.position.x-pos.x,cam.position.z-pos.z);
      sh.rotation.y=Math.atan2(lightDir.x,lightDir.z)},
    draw(state){drawChar(this.ctx,state);if(state.curse)curseFx(this.ctx,canvas,state.curse);if(state.dissolve)burnAway(this.ctx,state.dissolve);map.needsUpdate=true}};
}

// POV: Strich-Arme kommen von unten ins Bild und halten ein Requisit (für Ego-Perspektive, SPEC 4.4)
export function drawPOV(x,W,H,{prop='receiver',rot=0,t=0,sig=0,lift=0,scale=2.4}={}){x.clearRect(0,0,W,H);x.save();
  const hy=H*.66-lift*H*.08;const hl=[W*.36,hy],hr=[W*.64,hy];
  x.save();x.translate(W/2,hy);x.scale(scale,scale);x.translate(-W/2,-hy);drawProp(x,prop,[W/2-80,hy],[W/2+80,hy],rot,{t,sig});x.restore();
  x.lineCap='round';x.strokeStyle=INK;x.lineWidth=LIMB*2.4;
  x.beginPath();x.moveTo(W*.12,H+40);x.quadraticCurveTo(W*.18,H*.82,hl[0],hl[1]);x.stroke();
  x.beginPath();x.moveTo(W*.88,H+40);x.quadraticCurveTo(W*.82,H*.82,hr[0],hr[1]);x.stroke();
  dot(x,hl,22*2.4);dot(x,hr,22*2.4);x.restore()}
