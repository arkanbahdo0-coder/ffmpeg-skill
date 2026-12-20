// Mensch-Figur im Stil des Nutzer-Design-Sheets (20.12.2026): runder Kopf mit großen Augen und halbem Oberlid,
// Ohren, struppige Haare, optional Beanie, T-Shirt mit kurzen Ärmeln, sichtbare Ellbogen/Knie/Knöchel, Stoffhose, Schuhe.
// Wird von drawChar() aufgerufen, wenn cast.body==='human'. Gleiche Canvas-Geometrie wie die Strichfiguren
// (Fuß bei FY, Kopfmitte 939 px = 1,145 m über dem Fuß), damit Kadrierung (med()) und Schatten unverändert gelten.
// Cast-Felder: color (Shirt), pants, skin, shoes, socks, hair{style:'messy'|'short'|'long'|'none',color}, hat{type:'beanie',color},
// extras{shades, glasses, mustache, beard, tag, badge}. Gesicht: eyes dot|smug|side|wide|happy|sleep|squint|shades, brows wie drawFace.
import * as THREE from 'three';
let INK='#231a17';
export function setHumanInk(c){if(c)INK=c}
const shade=(hex,f)=>{const c=new THREE.Color(hex);c.multiplyScalar(f);return '#'+c.getHexString()};
const OL=9;                       // Konturbreite (dick, Regel 30)
const HIP=430, NECK=735, HEADY=939, R=196;   // px über FY (PPM 820): Hüfte, Schulterlinie, Kopfmitte, Kopfradius

// Zwei-Knochen-IK: Gelenk zwischen a und b, Beugung zur Bildschirmseite bend (+1 rechts)
function joint(a,b,L1,L2,bend){const dx=b[0]-a[0],dy=b[1]-a[1];const d=Math.max(1,Math.hypot(dx,dy));const dd=Math.min(d,L1+L2-1);
  const p=(L1*L1-L2*L2+dd*dd)/(2*dd),h=Math.sqrt(Math.max(0,L1*L1-p*p));const ux=dx/d,uy=dy/d;
  return [a[0]+ux*p-uy*h*bend,a[1]+uy*p+ux*h*bend]}
// Glied: erst Tusche breit, dann Farbe schmaler (ergibt saubere dicke Kontur)
function limb(x,pts,w,col){x.lineCap='round';x.lineJoin='round';
  for(const [lw,st] of [[w+OL*2,INK],[w,col]]){x.lineWidth=lw;x.strokeStyle=st;x.beginPath();x.moveTo(...pts[0]);for(const p of pts.slice(1))x.lineTo(...p);x.stroke()}}
function disc(x,p,r,fill,lw=5){x.fillStyle=fill;x.strokeStyle=INK;x.lineWidth=lw;x.beginPath();x.arc(p[0],p[1],r,0,7);x.fill();x.stroke()}

export function drawHuman(x,s,c,{FX,FY,POSES,drawProp,drawMouth}){
  const skin=c.skin||'#f5b583', shirt=c.color||'#1f4fd6', pants=c.pants||'#5a5c66', shoes=c.shoes||'#fbfbf9', socks=c.socks||'#d9dbe2';
  const L=s.light??0.6, ex=c.extras||{};
  // ---- Beine (Laufen wie Strichfigur, kleinere Schritte; Sitzen: Füße nach vorn/oben) ----
  const wk=s.walk;let drop=wk?(1-Math.abs(Math.cos(wk.phase)))*12:0;const hipY=FY-HIP+drop;
  const legs=[];const turn=s.turn??(wk&&Math.abs(wk.dir)>.35?Math.sign(wk.dir):0);
  for(const sd of [-1,1]){const hx=FX+sd*(turn?22:56);let fx=FX+sd*74,fy=FY-46,bend=sd*.25,fd=sd*.4;
    if(wk){const p=wk.phase+(sd>0?Math.PI:0),dir=wk.dir,amp=wk.amp||1;
      if(Math.abs(dir)>.35){const g=Math.sign(dir);fx=FX+sd*20+Math.sin(p)*105*g*amp;fy=FY-46-Math.max(0,Math.cos(p))*75*amp;bend=g;fd=g}
      else{fy=FY-46-Math.max(0,Math.cos(p))*65*amp;bend=sd}}
    if(s.sit){fx=FX+sd*80+150;fy=FY-46-170;bend=1;fd=1}
    legs.push({sd,hip:[hx,hipY-10],foot:[fx,fy],bend,fd})}
  // Hüftblock der Hose (liegt unter dem Shirtsaum)
  x.fillStyle=pants;x.strokeStyle=INK;x.lineWidth=OL;x.beginPath();x.roundRect(FX-124,hipY-60,248,90,30);x.fill();x.stroke();
  for(const g of legs){const k=joint(g.hip,g.foot,205,205,g.bend);g.knee=k;
    limb(x,[g.hip,k,g.foot],90,pants);
    // Hosennaht + Saum-Linie
    x.strokeStyle=shade(pants,.75);x.lineWidth=4;x.beginPath();x.moveTo(g.hip[0]+g.sd*14,g.hip[1]+20);x.lineTo(k[0]+g.sd*14,k[1]);x.stroke();
    disc(x,k,27,shade(pants,.88),5);x.strokeStyle=shade(pants,.7);x.lineWidth=3;x.beginPath();x.arc(k[0],k[1],11,0,7);x.stroke();
    // Knöchel: Socke
    const ax=g.foot[0],ay=g.foot[1];x.fillStyle=socks;x.strokeStyle=INK;x.lineWidth=6;x.beginPath();x.roundRect(ax-30,ay-8,60,30,8);x.fill();x.stroke();
    x.strokeStyle=shade(socks,.8);x.lineWidth=3;x.beginPath();x.moveTo(ax-18,ay+2);x.lineTo(ax+18,ay+2);x.stroke();
    // Schuh: runde Kappe in Blickrichtung, Sohle, Schnürung
    const d=g.fd;const sx=ax+d*34,sy=ay+32;const sp=new Path2D();
    sp.moveTo(sx-70-d*14,sy+20);sp.quadraticCurveTo(sx-78-d*14,sy-34,sx-20,sy-36);sp.quadraticCurveTo(sx+82+d*20,sy-32,sx+76+d*20,sy+20);sp.closePath();
    x.fillStyle=shoes;x.fill(sp);x.lineWidth=OL-2;x.strokeStyle=INK;x.stroke(sp);
    x.lineWidth=4;x.beginPath();x.moveTo(sx-70-d*14,sy+8);x.lineTo(sx+76+d*20,sy+8);x.stroke();
    x.strokeStyle=shade(shoes,.72);x.lineWidth=3;for(const k2 of [-10,6]){x.beginPath();x.moveTo(sx+k2-6,sy-18);x.lineTo(sx+k2+8,sy-10);x.stroke()}}
  const shL=[FX-118,FY-NECK+48],shR=[FX+118,FY-NECK+48];const P=s.pose||POSES.stand;
  const arm=(sh,pp)=>{const a=pp.map(p=>[sh[0]+p[0],sh[1]+p[1]]);return [a[0],[.25*a[0][0]+.5*a[1][0]+.25*a[2][0],.25*a[0][1]+.5*a[1][1]+.25*a[2][1]],a[2]]};
  const aL=arm(shL,P.armL),aR=arm(shR,P.armR);
  const drawArm=(a,hand)=>{limb(x,a,48,skin);disc(x,a[1],19,shade(skin,.88),4);
    const e=[a[0][0]+(a[1][0]-a[0][0])*.55,a[0][1]+(a[1][1]-a[0][1])*.55];limb(x,[a[0],e],72,shirt);
    x.strokeStyle=shade(shirt,.62);x.lineWidth=4;const nx=-(a[1][1]-a[0][1]),ny=a[1][0]-a[0][0],nl=Math.hypot(nx,ny)||1;
    x.beginPath();x.moveTo(e[0]-nx/nl*30,e[1]-ny/nl*30);x.lineTo(e[0]+nx/nl*30,e[1]+ny/nl*30);x.stroke();if(hand)drawHand(x,a,hand,skin)};
  if(P.backR)drawArm(aR,'fist');
  // ---- Hals ----
  x.fillStyle=shade(skin,.86);x.strokeStyle=INK;x.lineWidth=OL;x.beginPath();x.roundRect(FX-34,FY-NECK-60,68,80,12);x.fill();x.stroke();
  // ---- Shirt ----
  const top=FY-NECK, bot=hipY+12;const tp=new Path2D();
  tp.moveTo(FX-108,top);tp.quadraticCurveTo(FX-146,top+4,FX-144,top+46);tp.lineTo(FX-124,bot-8);tp.quadraticCurveTo(FX-124,bot+6,FX-108,bot+6);
  tp.lineTo(FX+108,bot+6);tp.quadraticCurveTo(FX+124,bot+6,FX+124,bot-8);tp.lineTo(FX+144,top+46);tp.quadraticCurveTo(FX+146,top+4,FX+108,top);tp.closePath();
  x.fillStyle=shirt;x.fill(tp);x.save();x.clip(tp);
  const sg=x.createLinearGradient(FX-130,0,FX+130,0);sg.addColorStop(L>0?0:1,'rgba(10,10,40,.32)');sg.addColorStop(.5,'rgba(10,10,40,0)');sg.addColorStop(L>0?1:0,'rgba(255,240,210,.16)');
  x.fillStyle=sg;x.fillRect(FX-140,top-10,280,bot-top+30);
  x.strokeStyle=shade(shirt,.7);x.lineWidth=4;x.lineCap='round';    // Falten + Saumnaht (Regel 11)
  x.beginPath();x.moveTo(FX-60,bot-70);x.quadraticCurveTo(FX-30,bot-40,FX-50,bot-12);x.moveTo(FX+70,top+120);x.quadraticCurveTo(FX+50,top+160,FX+64,top+200);
  x.moveTo(FX-122,bot-16);x.lineTo(FX+122,bot-16);x.stroke();
  if(ex.tag){x.save();x.translate(FX+50,top+110);x.rotate(-.05);x.fillStyle='#fbf7ee';x.fillRect(-52,-22,104,44);x.lineWidth=4;x.strokeStyle=INK;x.strokeRect(-52,-22,104,44);
    x.fillStyle=INK;x.font='700 26px Poppins';x.textAlign='center';x.textBaseline='middle';x.fillText(ex.tag,0,2);x.restore()}
  if(ex.badge){x.fillStyle='#e6c04a';x.strokeStyle=INK;x.lineWidth=4;x.beginPath();x.arc(FX-55,top+100,18,0,7);x.fill();x.stroke()}
  x.restore();x.strokeStyle=INK;x.lineWidth=OL;x.stroke(tp);
  // Rundkragen
  x.strokeStyle=shade(shirt,.62);x.lineWidth=12;x.beginPath();x.ellipse(FX,top-2,40,20,0,.15,Math.PI-.15);x.stroke();
  x.strokeStyle=INK;x.lineWidth=5;x.beginPath();x.ellipse(FX,top-2,46,26,0,.1,Math.PI-.1);x.stroke();
  if(s.rim){x.save();x.clip(tp);x.strokeStyle=s.rim;x.lineWidth=8;x.globalAlpha=.85;x.beginPath();x.moveTo(FX+(L>0?118:-118),top+30);x.lineTo(FX+(L>0?104:-104),bot);x.stroke();x.restore()}
  // ---- Kopf ----
  const hx=FX+(s.headDX||0), hy=FY-HEADY+(s.headDY||0);
  x.save();x.translate(hx,hy);x.rotate(s.headTilt||0);
  for(const sd of [-1,1]){if(turn&&sd===turn)continue;const ex0=turn?-turn*R*.55:sd*R*.97;disc(x,[ex0,18],36,skin,OL-2);x.strokeStyle=shade(skin,.7);x.lineWidth=4;x.beginPath();x.arc(ex0,18,16,sd>0?-1.2:1.9,sd>0?1.2:4.3);x.stroke()}
  const hp=new Path2D();hp.ellipse(0,0,R,R*.96,0,0,7);x.fillStyle=skin;x.fill(hp);
  x.save();x.clip(hp);const cg=x.createRadialGradient(R*L*.45,-R*.3,R*.5,R*L*.3,-R*.1,R*1.3);cg.addColorStop(0,'rgba(150,60,20,0)');cg.addColorStop(.65,'rgba(150,60,20,0)');cg.addColorStop(1,'rgba(150,60,20,.28)');
  x.fillStyle=cg;x.fillRect(-R,-R,R*2,R*2);
  x.fillStyle='rgba(235,110,110,.22)';for(const sd of [-1,1]){x.beginPath();x.ellipse(sd*R*.6,R*.32,30,16,0,0,7);x.fill()}
  x.restore();x.strokeStyle=INK;x.lineWidth=OL;x.stroke(hp);
  x.save();if(turn){x.translate(turn*R*.3,0);x.scale(.86,1)}face(x,s.face||{},skin,ex,drawMouth);x.restore();
  hair(x,c.hair===undefined?{style:'messy'}:c.hair);
  if(c.hat&&c.hat.type==='beanie')beanie(x,c.hat.color||'#d8242b',L);
  if(s.rim){x.save();x.clip(hp);x.strokeStyle=s.rim;x.lineWidth=8;x.globalAlpha=.85;x.beginPath();x.ellipse(L>0?5:-5,0,R-5,R*.96-5,0,L>0?-1.1:2.0,L>0?1.1:4.2);x.stroke();x.restore()}
  if(s.sweat!=null){const sx2=R*.85,sy=-R*.3+Math.min(s.sweat,40)*4;x.fillStyle='#8fd3ff';x.strokeStyle=INK;x.lineWidth=5;
    x.beginPath();x.moveTo(sx2,sy-34);x.quadraticCurveTo(sx2+24,sy+4,sx2,sy+14);x.quadraticCurveTo(sx2-24,sy+4,sx2,sy-34);x.fill();x.stroke()}
  x.restore();
  // ---- Arme: Pose-Kurve der Strichfigur → Schulter, Ellbogen (Kurvenmitte), Hand ----
  if(s.prop&&s.propBehind)drawProp(x,s.prop,aL[2],aR[2],s.propRot||0,s);
  drawArm(aL);if(!P.backR)drawArm(aR);
  x.save();x.clip(tp);x.fillStyle=shirt;for(const p of [shL,shR]){x.beginPath();x.arc(p[0],p[1]-4,36,0,7);x.fill()}x.restore();
  if(s.prop&&!s.propBehind)drawProp(x,s.prop,aL[2],aR[2],s.propRot||0,s);
  drawHand(x,aL,P.handL||'fist',skin);if(!P.backR)drawHand(x,aR,(P===POSES.thumb||s.thumb)?'thumb':(P.handR||'fist'),skin);
  if(s.dizzy){const t=s.t||0;for(let k=0;k<3;k++){const a=t*5+k*2.09;const sx=hx+Math.cos(a)*R*1.15,sy=hy-R*1.1+Math.sin(a)*R*.22;x.save();x.translate(sx,sy);x.rotate(t*4+k);
    x.fillStyle='#ffd23f';x.strokeStyle=INK;x.lineWidth=5;x.beginPath();for(let i=0;i<10;i++){const r=i%2?16:38,b=i/10*Math.PI*2-Math.PI/2;x.lineTo(Math.cos(b)*r,Math.sin(b)*r)}x.closePath();x.fill();x.stroke();x.restore()}}
}

// Handformen; Richtung = Unterarm (Ellbogen → Hand)
function drawHand(x,a,type,skin){const [hx,hy]=a[2];const dx=hx-a[1][0],dy=hy-a[1][1],dl=Math.hypot(dx,dy)||1,ux=dx/dl,uy=dy/dl;
  const fing=(ang,len)=>limb(x,[[hx,hy],[hx+Math.cos(ang)*len,hy+Math.sin(ang)*len]],15,skin);const fa=Math.atan2(uy,ux);
  if(type==='palm'){x.save();x.translate(hx,hy);x.rotate(fa);x.fillStyle=skin;x.strokeStyle=INK;x.lineWidth=OL-2;
    for(const k of [-1.5,-.5,.5,1.5]){x.beginPath();x.ellipse(40,k*11-6,18,7,0,0,7);x.fill();x.stroke()}
    x.beginPath();x.ellipse(8,0,34,24,0,0,7);x.fill();x.stroke();x.beginPath();x.ellipse(10,24,16,8,-.6,0,7);x.fill();x.stroke();
    x.strokeStyle=shade(skin,.65);x.lineWidth=3;x.beginPath();x.arc(4,-4,14,.4,2.4);x.stroke();x.restore();return}
  if(type==='point')fing(fa,58);
  if(type==='thumb')fing(-Math.PI/2,52);
  if(type==='peace'){fing(-Math.PI/2-.28,62);fing(-Math.PI/2+.22,62)}
  disc(x,[hx,hy],33,skin,OL-2);x.strokeStyle=INK;x.lineWidth=4;x.beginPath();x.arc(hx,hy-4,15,.3,2.6);x.stroke()}

function face(x,f,skin,ex,drawMouth){
  const e=f.eyes||'dot', EX=64, EY=-4, ER=44, look=f.look||0;
  const lid={dot:.36,side:.36,smug:.56,squint:.62,wide:0}[e];
  if(e==='happy'||e==='sleep'){x.strokeStyle=INK;x.lineWidth=10;x.lineCap='round';
    for(const sd of [-1,1]){x.beginPath();if(e==='happy')x.arc(sd*EX,EY+16,28,Math.PI*1.1,Math.PI*1.9);else x.arc(sd*EX,EY-8,28,Math.PI*.15,Math.PI*.85);x.stroke()}}
  else if(e!=='shades'){
    for(const sd of [-1,1]){const cx=sd*EX,cy=EY;const ep=new Path2D();ep.ellipse(cx,cy,ER,ER*1.05,0,0,7);
      x.fillStyle='#fff';x.fill(ep);const px=cx+look*14+(e==='side'?(f.sideDir||1)*18:0),pr=e==='wide'?12:17;
      x.save();x.clip(ep);x.fillStyle=INK;x.beginPath();x.arc(px,cy+6,pr,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(px-5,cy,4.5,0,7);x.fill();
      if(lid){const ly=cy-ER*1.05+ER*2.1*lid;const tilt=e==='squint'?-sd*10:sd*4;x.fillStyle=skin;x.beginPath();x.moveTo(cx-ER-4,ly+tilt);x.lineTo(cx+ER+4,ly-tilt);x.lineTo(cx+ER+4,cy-ER*1.2);x.lineTo(cx-ER-4,cy-ER*1.2);x.closePath();x.fill();
        x.strokeStyle=INK;x.lineWidth=7;x.beginPath();x.moveTo(cx-ER-4,ly+tilt);x.lineTo(cx+ER+4,ly-tilt);x.stroke()}
      if(e==='squint'){x.fillStyle=skin;x.fillRect(cx-ER,cy+ER*.55,ER*2,ER)}
      x.restore();x.strokeStyle=INK;x.lineWidth=7;x.stroke(ep)}}
  if(e==='shades'||ex.shades){x.fillStyle='#16141a';x.strokeStyle=INK;x.lineWidth=6;for(const sd of [-1,1]){x.beginPath();x.ellipse(sd*EX,EY+4,54,38,0,0,7);x.fill();x.stroke()}
    x.lineWidth=10;x.beginPath();x.moveTo(-EX+50,EY-8);x.lineTo(EX-50,EY-8);x.stroke();x.fillStyle='rgba(255,255,255,.35)';for(const sd of [-1,1]){x.beginPath();x.ellipse(sd*EX-18,EY-10,14,7,-.4,0,7);x.fill()}}
  if(ex.glasses&&e!=='shades'&&!ex.shades){x.strokeStyle=INK;x.lineWidth=6;for(const sd of [-1,1]){x.beginPath();x.arc(sd*EX,EY,ER+10,0,7);x.stroke()}x.beginPath();x.moveTo(-EX+ER+10,EY-4);x.lineTo(EX-ER-10,EY-4);x.stroke()}
  // Brauen: kurze dicke Bögen
  const b=f.brows||'flat';x.strokeStyle=INK;x.lineWidth=11;x.lineCap='round';
  for(const sd of [-1,1]){const bx=sd*EX,by=EY-ER-22;x.beginPath();
    if(b==='raised'){x.moveTo(bx-30,by-6);x.quadraticCurveTo(bx,by-30,bx+30,by-6)}
    else if(b==='worried'){x.moveTo(bx-30*sd,by-18);x.lineTo(bx+30*sd,by+6)}
    else if(b==='angry'){x.moveTo(bx-30*sd,by+14);x.lineTo(bx+30*sd,by-8)}
    else if(b==='oneup'){if(sd>0){x.moveTo(bx-30,by-22);x.lineTo(bx+30,by-30)}else{x.moveTo(bx-30,by+2);x.lineTo(bx+30,by+2)}}
    else{x.moveTo(bx-30,by+2);x.quadraticCurveTo(bx,by-8,bx+30,by+2)}
    x.stroke()}
  // kleine Nase
  x.strokeStyle=shade(skin,.6);x.lineWidth=5;x.beginPath();x.arc(0,EY+58,10,.2,Math.PI-.2);x.stroke();
  if(ex.mustache){x.fillStyle=ex.mustache;x.strokeStyle=INK;x.lineWidth=5;x.beginPath();x.moveTo(0,90);x.bezierCurveTo(36,76,76,84,82,100);x.bezierCurveTo(50,100,24,98,0,96);x.bezierCurveTo(-24,98,-50,100,-82,100);x.bezierCurveTo(-76,84,-36,76,0,90);x.fill();x.stroke()}
  x.save();x.translate(0,112);x.scale(.82,.82);drawMouth(x,f.mouth||'smirk',0);x.restore();
}

function hair(x,h){if(!h||h.style==='none')return;const col=h.color||'#6b3a1e';x.strokeStyle=INK;x.lineWidth=OL;x.lineJoin='round';
  const p=new Path2D();
  if(h.style==='short'){p.moveTo(-R*1.0,-R*.15);p.bezierCurveTo(-R*1.05,-R*1.2,R*1.05,-R*1.2,R*1.0,-R*.15);p.quadraticCurveTo(R*.6,-R*.62,0,-R*.55);p.quadraticCurveTo(-R*.6,-R*.62,-R*1.0,-R*.15)}
  else{// messy/long: Zacken über dem Kopf, Pony-Zacken über der Stirn, Seiten bis zu den Ohren
    const n=13;p.moveTo(-R*1.02,h.style==='long'?R*.55:-R*.02);
    for(let i=0;i<=n;i++){const a=Math.PI*(1.05+.9*i/n),r=R*(i%2?1.2:1.04);p.lineTo(Math.cos(a)*r,Math.sin(a)*r*1.02)}
    p.lineTo(R*1.02,h.style==='long'?R*.55:-R*.02);p.lineTo(R*.86,-R*.2);
    const fr=[[.62,-.48],[.48,-.3],[.3,-.5],[.14,-.33],[-.04,-.52],[-.2,-.34],[-.36,-.52],[-.52,-.32],[-.68,-.5],[-.86,-.2]];
    for(const [fx,fy] of fr)p.lineTo(R*fx,R*fy);p.closePath()}
  x.fillStyle=col;x.fill(p);x.save();x.clip(p);
  x.fillStyle='rgba(255,255,255,.14)';x.beginPath();x.ellipse(-R*.3,-R*.82,R*.4,R*.1,-.3,0,7);x.fill();
  x.strokeStyle=shade(col,.62);x.lineWidth=5;x.lineCap='round';   // Strähnen-Linien (Regel 12)
  for(const [a,b,c2,d] of [[-.6,-.85,-.45,-.55],[-.2,-1.0,-.1,-.6],[.25,-.95,.2,-.62],[.6,-.8,.5,-.5],[-.85,-.5,-.8,-.15],[.85,-.45,.8,-.12]]){x.beginPath();x.moveTo(R*a,R*b);x.quadraticCurveTo(R*(a+c2)/2+12,R*(b+d)/2,R*c2,R*d);x.stroke()}
  x.restore();x.strokeStyle=INK;x.lineWidth=OL;x.stroke(p)}

function beanie(x,col,L){x.strokeStyle=INK;x.lineWidth=OL;x.lineJoin='round';
  const d=new Path2D();d.moveTo(-R*.98,-R*.42);d.bezierCurveTo(-R*1.0,-R*1.42,R*1.0,-R*1.42,R*.98,-R*.42);d.closePath();
  x.fillStyle=col;x.fill(d);x.save();x.clip(d);x.strokeStyle=shade(col,.72);x.lineWidth=5;
  for(let i=-5;i<=5;i++){x.beginPath();x.moveTo(i*R*.17,-R*.45);x.quadraticCurveTo(i*R*.15,-R*.95,i*R*.08,-R*1.25);x.stroke()}
  x.fillStyle='rgba(255,255,255,.22)';x.beginPath();x.ellipse(R*.35*(L>0?1:-1),-R*.95,R*.28,R*.11,-.4,0,7);x.fill();x.restore();x.stroke(d);
  const b=new Path2D();b.roundRect(-R*1.06,-R*.62,R*2.12,R*.36,R*.16);x.fillStyle=shade(col,.9);x.fill(b);
  x.save();x.clip(b);x.strokeStyle=shade(col,.62);x.lineWidth=6;for(let i=-9;i<=9;i++){x.beginPath();x.moveTo(i*R*.112,-R*.64);x.lineTo(i*R*.112,-R*.24);x.stroke()}x.restore();
  x.strokeStyle=INK;x.lineWidth=OL;x.stroke(b)}
