// Flache Tusche-Strichfigur: per Frame in eine Canvas-Textur gezeichnet, als Y-Billboard im 3D-Raum,
// plus unsichtbare Schatten-Silhouette, die zum Licht zeigt.
import * as THREE from 'three';
const INK='#231a17', HEAD='#fbfbf9', SHADE='#d8d9e2';
export const CW=1280, CH=1920, PPM=820;       // Canvas-Größe, Pixel pro Meter
const FX=CW/2, FY=1860;                       // Fußpunkt im Canvas
const H=380;                                  // Kopfdurchmesser in Canvas-Pixeln (~0.46 m)
const LW=11, LIMB=10;                         // Umriss- und Gliedstärke

function bez(x,a,c,b,w){x.lineWidth=w;x.lineCap='round';x.strokeStyle=INK;x.beginPath();x.moveTo(...a);x.quadraticCurveTo(...c,...b);x.stroke()}
function dot(x,p,r,spark=true){x.fillStyle=INK;x.beginPath();x.arc(p[0],p[1],r,0,7);x.fill();
  if(spark){x.fillStyle='#fff';x.beginPath();x.arc(p[0]-r*.35,p[1]-r*.35,3,0,7);x.fill()}}
const shade=(hex,f)=>{const c=new THREE.Color(hex);c.multiplyScalar(f);return '#'+c.getHexString()};

export function drawChar(x,s){
  // s: {sq, tilt, pose:{armL:[root,ctrl,end],armR:..}, face:{eyes,brows,mouth}, sweat, light(-1..1 Bildschirm-x der Lichtquelle), rim, outfit, hair, tag, prop}
  x.clearRect(0,0,CW,CH);x.save();
  const sq=s.sq||1, sx=1/Math.sqrt(sq);
  x.translate(FX,FY);x.rotate(s.tilt||0);x.scale(sx,sq);x.translate(-FX,-FY);
  const hipY=FY-1.08*H, bodyH=1.05*H, bodyW=.95*H, topY=hipY-bodyH+30;
  const L=s.light||0.6; // >0: Licht kommt von rechts
  // Beine (Gummischlauch) + Füße
  for(const sd of [-1,1]){const hx=FX+sd*.17*bodyW, fx=FX+sd*.26*bodyW;
    bez(x,[hx,hipY-10],[hx+sd*14,(hipY+FY)/2],[fx,FY-12],LIMB+1);
    x.fillStyle=INK;x.beginPath();x.ellipse(fx+sd*26,FY-12,36,14,0,0,7);x.fill()}
  // Arme hinter dem Körper? -> vorne zeichnen wir nach dem Körper
  // Körper: Bohne, unten breiter
  const bp=new Path2D();const bt=topY,bb=hipY+18,w2=bodyW/2;
  bp.moveTo(FX,bt);
  bp.bezierCurveTo(FX+w2*.85,bt,FX+w2*1.02,bt+bodyH*.45,FX+w2*1.0,bb-bodyH*.22);
  bp.bezierCurveTo(FX+w2*.98,bb+6,FX+w2*.45,bb+8,FX,bb+8);
  bp.bezierCurveTo(FX-w2*.45,bb+8,FX-w2*.98,bb+6,FX-w2*1.0,bb-bodyH*.22);
  bp.bezierCurveTo(FX-w2*1.02,bt+bodyH*.45,FX-w2*.85,bt,FX,bt);
  const g=x.createLinearGradient(0,bt,0,bb);g.addColorStop(0,s.outfit);g.addColorStop(1,shade(s.outfit,.86));
  x.fillStyle=g;x.fill(bp);
  x.save();x.clip(bp);// Schatten-/Lichtseite
  const sg=x.createLinearGradient(FX-w2*L,0,FX+w2*L,0);sg.addColorStop(0,'rgba(20,10,40,.28)');sg.addColorStop(.55,'rgba(20,10,40,0)');sg.addColorStop(1,'rgba(255,240,210,.18)');
  x.fillStyle=sg;x.fillRect(FX-w2-20,bt,bodyW+40,bodyH+40);
  // Kleidungs-Details in Tusche
  x.strokeStyle=INK;x.lineWidth=5;x.lineCap='round';
  x.beginPath();x.moveTo(FX-70,bt+12);x.lineTo(FX,bt+80);x.lineTo(FX+70,bt+12);x.stroke();
  x.fillStyle='#f4efe6';x.beginPath();x.moveTo(FX-44,bt+14);x.lineTo(FX,bt+66);x.lineTo(FX+44,bt+14);x.fill();
  x.beginPath();x.moveTo(FX-44,bt+14);x.lineTo(FX,bt+66);x.lineTo(FX+44,bt+14);x.stroke();
  for(let i=0;i<3;i++){x.fillStyle='#f4efe6';x.beginPath();x.arc(FX,bt+115+i*62,10,0,7);x.fill();x.lineWidth=4;x.stroke()}
  x.lineWidth=5;x.strokeRect(FX-w2*.72,bt+120,70,58);
  if(s.tag){x.save();x.translate(FX+w2*.42,bt+150);x.rotate(-.06);x.fillStyle='#fbf7ee';x.fillRect(-62,-26,124,52);x.lineWidth=4;x.strokeRect(-62,-26,124,52);
    x.fillStyle=INK;x.font='700 30px Poppins';x.textAlign='center';x.textBaseline='middle';x.fillText(s.tag,0,2);x.restore()}
  x.restore();
  x.lineWidth=LW;x.strokeStyle=INK;x.stroke(bp);
  if(s.rim){x.save();x.clip(bp);x.strokeStyle=s.rim;x.lineWidth=7;x.globalAlpha=.9;x.beginPath();
    x.ellipse(FX+(L>0?6:-6),(bt+bb)/2,w2-4,bodyH/2,0,L>0?-1.2:1.9,L>0?1.2:4.3);x.stroke();x.restore()}
  // Kopf
  const hx=FX+(s.headDX||0), hy=topY-H*.42+(s.headDY||0), hw=H/2, hh=H*.46;
  x.save();x.translate(hx,hy);x.rotate(s.headTilt||0);
  const hp=new Path2D();hp.ellipse(0,0,hw,hh,0,0,7);
  x.fillStyle=HEAD;x.fill(hp);
  x.save();x.clip(hp);
  const cg=x.createRadialGradient(hw*L*.55,-hh*.25,hw*.55,hw*L*.35,-hh*.1,hw*1.35);cg.addColorStop(0,'rgba(216,217,226,0)');cg.addColorStop(.62,'rgba(216,217,226,0)');cg.addColorStop(1,SHADE);
  x.fillStyle=cg;x.fillRect(-hw,-hh,hw*2,hh*2);
  const hg=x.createRadialGradient(hw*L*.5,-hh*.45,2,hw*L*.5,-hh*.45,hw*.35);hg.addColorStop(0,'rgba(255,255,255,.9)');hg.addColorStop(1,'rgba(255,255,255,0)');
  x.fillStyle=hg;x.fillRect(-hw,-hh,hw*2,hh*2);
  x.restore();
  drawFace(x,s.face,hw,hh,s);
  // Haare: Seitenscheitel-Helm + Tolle
  if(s.hair){const hp2=new Path2D();
    hp2.moveTo(-hw*1.02,-hh*.05);hp2.bezierCurveTo(-hw*1.08,-hh*1.15,hw*1.0,-hh*1.25,hw*1.03,-hh*.1);
    hp2.bezierCurveTo(hw*.7,-hh*.42,hw*.2,-hh*.55,-hw*.15,-hh*.48);hp2.bezierCurveTo(-hw*.5,-hh*.42,-hw*.8,-hh*.3,-hw*1.02,-hh*.05);
    x.fillStyle=s.hair;x.fill(hp2);x.save();x.clip(hp2);x.fillStyle='rgba(255,255,255,.18)';x.beginPath();x.ellipse(hw*.25*L,-hh*.85,hw*.5,hh*.12,-.2,0,7);x.fill();x.restore();
    x.lineWidth=LW;x.strokeStyle=INK;x.stroke(hp2);
    x.lineWidth=5;x.beginPath();x.moveTo(-hw*.35,-hh*.5);x.quadraticCurveTo(-hw*.3,-hh*.9,-hw*.1,-hh*1.08);x.stroke()}
  x.lineWidth=LW;x.strokeStyle=INK;x.stroke(hp);
  if(s.rim){x.save();x.clip(hp);x.strokeStyle=s.rim;x.lineWidth=8;x.globalAlpha=.85;x.beginPath();x.ellipse(L>0?5:-5,0,hw-5,hh-5,0,L>0?-1.1:2.0,L>0?1.1:4.2);x.stroke();x.restore()}
  x.restore();
  // Arme + Hände + Requisit
  const sh=[FX-w2*.86,topY+bodyH*.28],sr=[FX+w2*.86,topY+bodyH*.28];
  const P=s.pose;
  const aL=P.armL.map(p=>[sh[0]+p[0],sh[1]+p[1]]),aR=P.armR.map(p=>[sr[0]+p[0],sr[1]+p[1]]);
  bez(x,aL[0],aL[1],aL[2],LIMB);bez(x,aR[0],aR[1],aR[2],LIMB);
  if(s.prop==='stamp')drawStamp(x,aR[2],s.propRot||0);
  dot(x,aL[2],22);dot(x,aR[2],22);
  // Schweißtropfen
  if(s.sweat!=null){const sx2=hx+hw*.82,sy=hy-hh*.35+s.sweat*4;x.fillStyle='#8fd3ff';x.strokeStyle=INK;x.lineWidth=5;
    x.beginPath();x.moveTo(sx2,sy-34);x.quadraticCurveTo(sx2+24,sy+4,sx2,sy+14);x.quadraticCurveTo(sx2-24,sy+4,sx2,sy-34);x.fill();x.stroke();
    x.fillStyle='#fff';x.beginPath();x.arc(sx2-6,sy+2,4,0,7);x.fill()}
  x.restore();
}
function drawStamp(x,p,rot){x.save();x.translate(p[0],p[1]);x.rotate(rot);x.strokeStyle=INK;x.lineWidth=6;
  x.fillStyle='#8a5a33';x.beginPath();x.ellipse(0,-58,30,26,0,0,7);x.fill();x.stroke();       // Knauf
  x.fillStyle='#a46b3c';x.fillRect(-11,-40,22,46);x.strokeRect(-11,-40,22,46);               // Griff
  x.fillStyle='#c9342b';x.fillRect(-46,6,92,26);x.strokeRect(-46,6,92,26);                    // rote Gummiplatte
  x.fillStyle='#3a2c26';x.fillRect(-52,30,104,10);x.restore()}

function drawFace(x,f,hw,hh,s){
  x.strokeStyle=INK;x.fillStyle=INK;x.lineCap='round';
  const ex=hw*.36, ey=-hh*.02, look=f.look||0;
  // Brauen
  const b=f.brows||'flat';x.lineWidth=12;
  for(const sd of [-1,1]){const bx=sd*ex, by=ey-hh*.34;x.beginPath();
    if(b==='flat'){x.moveTo(bx-34,by);x.lineTo(bx+34,by)}
    else if(b==='raised'){x.moveTo(bx-34,by-14);x.quadraticCurveTo(bx,by-40,bx+34,by-14)}
    else if(b==='worried'){x.moveTo(bx-34*sd,by-22);x.lineTo(bx+34*sd,by+4)}
    else if(b==='angry'){x.moveTo(bx-34*sd,by+14);x.lineTo(bx+34*sd,by-10)}
    else if(b==='oneup'){if(sd>0){x.moveTo(bx-34,by-26);x.lineTo(bx+34,by-34)}else{x.moveTo(bx-34,by+2);x.lineTo(bx+34,by+2)}}
    x.stroke()}
  // Augen
  const e=f.eyes||'dot';
  for(const sd of [-1,1]){const cx=sd*ex+look*10, cy=ey;
    if(e==='dot'||e==='smug'||e==='side'){x.fillStyle=INK;x.beginPath();x.ellipse(cx+(e==='side'?16:0),cy,15,22,0,0,7);x.fill();
      if(e==='smug'){x.fillStyle=HEAD;x.fillRect(cx-30,cy-40,60,38);x.lineWidth=9;x.beginPath();x.moveTo(cx-28,cy-3);x.lineTo(cx+28,cy-3);x.stroke()}}
    else if(e==='wide'){x.fillStyle='#fff';x.lineWidth=8;x.beginPath();x.arc(cx,cy,44,0,7);x.fill();x.stroke();x.fillStyle=INK;x.beginPath();x.arc(cx+look*8,cy+2,10,0,7);x.fill()}
    else if(e==='happy'){x.lineWidth=10;x.beginPath();x.arc(cx,cy+10,22,Math.PI*1.1,Math.PI*1.9);x.stroke()}
    else if(e==='sleep'){x.lineWidth=9;x.beginPath();x.arc(cx,cy-6,20,Math.PI*.15,Math.PI*.85);x.stroke()}
    else if(e==='squint'){x.lineWidth=10;x.beginPath();x.moveTo(cx-20*sd,cy-16);x.lineTo(cx+16*sd,cy);x.lineTo(cx-20*sd,cy+16);x.stroke()}}
  // Mund
  const m=f.mouth||'line', my=hh*.42;x.lineWidth=9;x.strokeStyle=INK;
  if(m==='line'){x.beginPath();x.moveTo(-34,my);x.lineTo(34,my);x.stroke()}
  else if(m==='smirk'){x.beginPath();x.moveTo(-36,my+4);x.quadraticCurveTo(8,my+16,42,my-14);x.stroke()}
  else if(m==='grin'){x.fillStyle='#fff';x.beginPath();x.moveTo(-62,my-12);x.quadraticCurveTo(0,my+70,62,my-12);x.closePath();x.fill();x.stroke();
    x.lineWidth=5;for(const tx of [-30,0,30]){x.beginPath();x.moveTo(tx,my-10);x.lineTo(tx,my+(tx?24:34));x.stroke()}}
  else if(m==='o'){x.fillStyle='#5a1f1f';x.beginPath();x.ellipse(0,my+6,18,22,0,0,7);x.fill();x.stroke()}
  else if(m==='shout'){const p=new Path2D();p.moveTo(-58,my-26);p.lineTo(58,my-26);p.quadraticCurveTo(60,my+70,0,my+72);p.quadraticCurveTo(-60,my+70,-58,my-26);
    x.fillStyle='#5a1a1a';x.fill(p);x.save();x.clip(p);x.fillStyle='#e0566a';x.beginPath();x.ellipse(0,my+66,40,26,0,0,7);x.fill();
    x.fillStyle='#fff';x.fillRect(-58,my-28,116,16);x.restore();x.stroke(p)}
}

export function makeCharacter(scene,{name='hero'}={}){
  const canvas=document.createElement('canvas');canvas.width=CW;canvas.height=CH;
  const map=new THREE.CanvasTexture(canvas);map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=8;
  const w=CW/PPM,h=CH/PPM;const geo=new THREE.PlaneGeometry(w,h);geo.translate(0,h/2-(CH-FY)/PPM,0);
  const mat=new THREE.MeshBasicMaterial({map,alphaTest:.5,transparent:false,color:0xffffff});
  const mesh=new THREE.Mesh(geo,mat);mesh.userData.noAO=true;mesh.name=name;scene.add(mesh);
  // Schatten-Silhouette (unsichtbar, wirft Schatten, steht quer zum Licht)
  const smat=new THREE.MeshBasicMaterial({map,alphaTest:.5,colorWrite:false,depthWrite:false,shadowSide:THREE.DoubleSide});
  const sh=new THREE.Mesh(geo,smat);sh.castShadow=true;sh.userData.noAO=true;
  sh.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map,alphaTest:.5});
  scene.add(sh);
  return {canvas,ctx:canvas.getContext('2d'),map,mesh,sh,mat,
    place(pos,cam,lightDir){mesh.position.copy(pos);sh.position.copy(pos);
      mesh.rotation.y=Math.atan2(cam.position.x-pos.x,cam.position.z-pos.z);
      sh.rotation.y=Math.atan2(lightDir.x,lightDir.z)},
    draw(state){drawChar(this.ctx,state);map.needsUpdate=true}};
}
