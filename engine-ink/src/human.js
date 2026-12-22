// Mensch-Figur nach dem Nutzer-Referenzbild (Dave, 20.12.2026): Beanie tief bis auf die Brauen, breites Gesicht,
// eng stehende große Augen mit dickem Oberlid, keine Nase, Haarbüschel unter der Mütze, kastiges T-Shirt mit kurzen Ärmeln,
// dicke Arme, große Fäuste, dicke Hosenbeine, Ellbogen und Knie ohne sichtbare Gelenk-Scheiben, sehr große weiße Sneaker.
// Wird von drawChar() aufgerufen, wenn cast.body==='human'. Gleiche Canvas-Geometrie wie die Strichfiguren
// (Fuß bei FY, Gesichtsmitte ≈ 939 px = 1,145 m über dem Fuß), damit Kadrierung (med()) und Schatten unverändert gelten.
// Maße aus dem Referenzbild (Höhe 1175 px) auf 1230 px Figurhöhe skaliert (Faktor 1,047).
// Cast-Felder: color (Shirt), pants, skin, shoes, socks, hair{style:'messy'|'short'|'long'|'none',color}, hat{type:'beanie',color},
// extras{shades, glasses, mustache, tag, badge}. Gesicht: eyes dot|smug|side|wide|happy|sleep|squint|shades, brows flat|raised|worried|angry|oneup.
// Pose-Felder zusätzlich zu armL/armR: handL/handR fist|palm|point|thumb|peace, backR (rechter Arm hinter dem Kopf). s.turn ±1 = Halbprofil.
import * as THREE from 'three';
let INK='#1c1614';
export function setHumanInk(c){if(c)INK=c}
const shade=(hex,f)=>{const c=new THREE.Color(hex);c.multiplyScalar(f);return '#'+c.getHexString()};
const OL=12;                                   // Konturbreite
// Höhen über FY in px (PPM 820)
const HIP=523, SHO=800, CHIN=830, HEADC=966, RX=154, RY=136, SOCK=208;
const ARMSCALE=1.12;

function joint(a,b,L1,L2,bend){const dx=b[0]-a[0],dy=b[1]-a[1];const d=Math.max(1,Math.hypot(dx,dy));const dd=Math.min(d,L1+L2-1);
  const p=(L1*L1-L2*L2+dd*dd)/(2*dd),h=Math.sqrt(Math.max(0,L1*L1-p*p));const ux=dx/d,uy=dy/d;
  return [a[0]+ux*p-uy*h*bend,a[1]+uy*p+ux*h*bend]}
function limb(x,pts,w,col,cap='round'){x.lineCap=cap;x.lineJoin='round';
  for(const [lw,st] of [[w+OL*2,INK],[w,col]]){x.lineWidth=lw;x.strokeStyle=st;x.beginPath();x.moveTo(...pts[0]);for(const p of pts.slice(1))x.lineTo(...p);x.stroke()}}
function disc(x,p,r,fill,lw=OL){x.fillStyle=fill;x.strokeStyle=INK;x.lineWidth=lw;x.beginPath();x.arc(p[0],p[1],r,0,7);x.fill();if(lw)x.stroke()}

export function drawHuman(x,s,c,{FX,FY,POSES,drawProp,drawMouth}){
  const skin=c.skin||'#f7c393', shirt=c.color||'#1f5ad6', pants=c.pants||'#585c72', shoes=c.shoes||'#ffffff', socks=c.socks||'#e6e7ee';
  const L=s.light??0.6, ex=c.extras||{};
  // Radfahren (Dutch Reach, 21.12.2026): s.pedal={phase,dir} aus main.js. Figur 263 px tiefer (Hüfte am Sattel, kurze Cartoon-Beine erreichen die Kurbel),
  // Füße kreisen um die Kurbel (95 px), Fäuste am Lenker. Seitenansicht ab |dir|>.3.
  const pd=s.pedal, pdir=pd&&Math.abs(pd.dir)>.3?Math.sign(pd.dir):0;if(pd)x.translate(0,263);
  const wk=s.walk;const turn=s.turn??(pd?pdir:(wk&&Math.abs(wk.dir)>.35?Math.sign(wk.dir):0));
  const drop=wk&&!wk.feet?(1-Math.abs(Math.cos(wk.phase)))*12:0;const hipY=FY-HIP+drop;
  if(c.cape)cape(x,c.cape,FX,FY,s);
  // ---- Beine ----
  const legs=[];
  for(const sd of [-1,1]){const hx=FX+sd*(turn?24:46);let fx=FX+sd*132,fy=FY-SOCK+20,bend=sd*.3,fd=sd;
    if(wk){const p=wk.phase+(sd>0?Math.PI:0),amp=wk.amp||1;
      if(turn){fx=FX+sd*16+Math.sin(p)*120*turn*amp;fy=FY-SOCK+20-Math.max(0,Math.cos(p))*70*amp;bend=-turn;fd=turn}  // Knie zeigt in Laufrichtung (vorher -turn-Fehler: Knie knickte nach hinten)
      else{fy=FY-SOCK+20-Math.max(0,Math.cos(p))*60*amp;bend=sd}}
    const pf=wk&&wk.feet&&wk.feet[sd<0?0:1];if(pf){fx=pf.x;fy=pf.y-SOCK+20;fd=pf.d;bend=turn?-turn:sd*.3}   // feste Fußabdrücke aus motions.js
    if(s.sit&&s.sitDir===0){fx=FX+sd*118;fy=hipY+236;bend=sd;fd=sd}   // frontal sitzend: Knie zur Kamera, nach außen, Unterschenkel hängen
    else if(s.sit){const d=s.sitDir||1;fx=FX+sd*70+170*d;fy=FY-SOCK+20-150;bend=-d;fd=d}   // Knie nach vorn-oben; sitDir -1 = Beine nach links
    if(pd){const an=pd.phase+(sd>0?Math.PI:0),cy=FY-263;
      if(pdir){fx=FX+pdir*85+Math.cos(an)*95*pdir;fy=cy+Math.sin(an)*95;bend=-pdir;fd=pdir}else{fx=FX+sd*58;fy=cy+Math.sin(an)*80;bend=sd;fd=sd}}
    legs.push({sd,hip:[hx,hipY-6],foot:[fx,fy],bend,fd})}
  // Hosenbund (unter dem Shirtsaum)
  x.fillStyle=pants;x.strokeStyle=INK;x.lineWidth=OL;x.beginPath();x.roundRect(FX-104,hipY-50,208,100,34);x.fill();x.stroke();
  for(const g of legs){const LEG=Math.hypot(132-46,(FY-SOCK+20)-(FY-HIP-6))/2+1;const k=joint(g.hip,g.foot,LEG,LEG,g.bend);
    {const lx=g.foot[0]-k[0],ly=g.foot[1]-k[1],ll=Math.hypot(lx,ly)||1;drawShoe(x,g.foot[0],g.foot[1],g.fd,shoes,socks,skin,!!turn&&!s.sit,wk&&wk.feet?wk.feet[g.sd<0?0:1].lift:(FY-SOCK+20)-g.foot[1])}
    limb(x,[g.hip,k],88,pants);limb(x,[k,g.foot],78,pants,'butt');x.fillStyle=pants;x.beginPath();x.arc(k[0],k[1],40,0,7);x.fill();
    x.strokeStyle=shade(pants,.8);x.lineWidth=4;x.lineCap='round';x.beginPath();x.moveTo(g.hip[0]-g.sd*26,g.hip[1]+40);x.lineTo(k[0]-g.sd*22,k[1]-50);x.stroke();
    // Saum, Socke, Schuh
    const [ax,ay]=g.foot;const lx=(g.foot[0]-k[0]),ly=(g.foot[1]-k[1]),ll=Math.hypot(lx,ly)||1;const nx=-ly/ll,ny=lx/ll;
    x.strokeStyle=INK;x.lineWidth=OL;x.beginPath();x.moveTo(ax+nx*50,ay+ny*50);x.lineTo(ax-nx*50,ay-ny*50);x.stroke()}
  // ---- Arme (Pose-Kurve der Strichfigur, skaliert) ----
  const shL=[FX-106,FY-SHO+30],shR=[FX+106,FY-SHO+30];let P=s.pose||POSES.stand;
  if(pd&&!s.freeArms){const H=pdir?[[FX+pdir*290,FY-700],[FX+pdir*250,FY-690]]:[[FX-150,FY-700],[FX+150,FY-700]];   // Lenker: Seitenansicht vorn, frontal links/rechts
    const rel=(sh,h)=>{const dx=(h[0]-sh[0])/ARMSCALE,dy=(h[1]-sh[1])/ARMSCALE;return [[0,0],[dx/2,dy/2+40],[dx,dy]]};
    P={...P,armL:rel(shL,pdir?H[1]:H[0]),armR:rel(shR,pdir?H[0]:H[1]),handL:'fist',handR:'fist'}}
  const arm=(sh,pp)=>{const a=pp.map(p=>[sh[0]+p[0]*ARMSCALE,sh[1]+p[1]*ARMSCALE]);
    const cr=(a[2][0]-a[0][0])*(a[1][1]-a[0][1])-(a[2][1]-a[0][1])*(a[1][0]-a[0][0]);return [a[0],joint(a[0],a[2],134,124,cr>0?1:-1),a[2]]};
  const aL=arm(shL,P.armL),aR=arm(shR,P.armR);
  const drawArm=a=>{limb(x,a,62,skin);};   // keine sichtbaren Gelenke (Nutzer, 20.12.2026)
  const drawSleeve=a=>{const dx=a[1][0]-a[0][0],dy=a[1][1]-a[0][1],dl=Math.hypot(dx,dy)||1,ux=dx/dl,uy=dy/dl,nx=-uy,ny=ux;
    const e=[a[0][0]+ux*Math.min(96,dl*.6),a[0][1]+uy*Math.min(96,dl*.6)];const p=new Path2D();
    p.moveTo(a[0][0]+nx*44-ux*30,a[0][1]+ny*44-uy*30);p.lineTo(e[0]+nx*50,e[1]+ny*50);p.lineTo(e[0]-nx*50,e[1]-ny*50);p.lineTo(a[0][0]-nx*44-ux*30,a[0][1]-ny*44-uy*30);p.closePath();
    x.fillStyle=shirt;x.fill(p);x.strokeStyle=INK;x.lineWidth=OL;x.lineJoin='round';x.stroke(p)};
  if(P.backR){drawArm(aR);drawHand(x,aR,'fist',skin)}
  // ---- Hals + Shirt ----
  x.fillStyle=skin;x.strokeStyle=INK;x.lineWidth=OL;x.beginPath();x.roundRect(FX-34,FY-CHIN-30,68,90,14);x.fill();x.stroke();
  const top=FY-SHO, bot=hipY+14;const tp=new Path2D();
  tp.moveTo(FX-60,top-4);tp.quadraticCurveTo(FX-108,top+4,FX-114,top+46);tp.quadraticCurveTo(FX-104,(top+bot)/2,FX-110,bot-6);tp.quadraticCurveTo(FX-110,bot+4,FX-98,bot+4);
  tp.lineTo(FX+98,bot+4);tp.quadraticCurveTo(FX+110,bot+4,FX+110,bot-6);tp.quadraticCurveTo(FX+104,(top+bot)/2,FX+114,top+46);tp.quadraticCurveTo(FX+108,top+4,FX+60,top-4);tp.closePath();
  x.fillStyle=shirt;x.fill(tp);x.save();x.clip(tp);
  x.fillStyle=L>0?'rgba(10,20,60,.16)':'rgba(255,255,255,.08)';x.fillRect(FX-120,top-10,50,bot-top+30);
  x.fillStyle=L>0?'rgba(255,255,255,.08)':'rgba(10,20,60,.16)';x.fillRect(FX+70,top-10,50,bot-top+30);
  x.strokeStyle=shade(shirt,.72);x.lineWidth=5;x.lineCap='round';
  x.beginPath();x.moveTo(FX-60,top+110);x.quadraticCurveTo(FX-40,top+170,FX-58,top+220);x.moveTo(FX+40,bot-80);x.quadraticCurveTo(FX+20,bot-40,FX+34,bot-8);x.stroke();
  if(ex.tag){x.save();x.translate(FX+48,top+120);x.rotate(-.05);x.fillStyle='#fbf7ee';x.fillRect(-56,-24,112,48);x.lineWidth=5;x.strokeStyle=INK;x.strokeRect(-56,-24,112,48);
    x.fillStyle=INK;x.font='700 28px Poppins';x.textAlign='center';x.textBaseline='middle';x.fillText(ex.tag,0,2);x.restore()}
  if(ex.plus){x.strokeStyle=INK;x.lineWidth=46;x.lineCap='butt';const c=[FX,top+150];x.beginPath();x.moveTo(c[0]-46,c[1]);x.lineTo(c[0]+46,c[1]);x.moveTo(c[0],c[1]-46);x.lineTo(c[0],c[1]+46);x.stroke();x.strokeStyle=ex.plus;x.lineWidth=30;x.beginPath();x.moveTo(c[0]-38,c[1]);x.lineTo(c[0]+38,c[1]);x.moveTo(c[0],c[1]-38);x.lineTo(c[0],c[1]+38);x.stroke()}   // Heiler-Kreuz
  if(ex.badge){x.fillStyle='#e6c04a';x.strokeStyle=INK;x.lineWidth=5;x.beginPath();x.arc(FX-58,top+100,20,0,7);x.fill();x.stroke()}
  if(s.belt){x.lineCap='butt';x.strokeStyle=INK;x.lineWidth=58;x.beginPath();x.moveTo(FX+150,top-30);x.lineTo(FX-130,bot-10);x.stroke();   // Sicherheitsgurt: linke Schulter -> rechte Hüfte
    x.strokeStyle='#2b2e34';x.lineWidth=36;x.stroke()}
  x.restore();x.strokeStyle=INK;x.lineWidth=OL;x.lineJoin='round';x.stroke(tp);
  x.fillStyle=skin;x.beginPath();x.ellipse(FX,top-6,44,22,0,0,Math.PI);x.fill();x.lineWidth=OL-2;x.stroke();   // Rundkragen
  if(s.rim){x.save();x.clip(tp);x.strokeStyle=s.rim;x.lineWidth=9;x.globalAlpha=.85;x.beginPath();x.moveTo(FX+(L>0?110:-110),top+40);x.lineTo(FX+(L>0?106:-106),bot);x.stroke();x.restore()}
  // ---- Kopf ----
  const hx=FX+(s.headDX||0), hy=FY-HEADC+(s.headDY||0);
  x.save();x.translate(hx,hy);x.rotate(s.headTilt||0);
  const capped=!!(c.hat&&c.hat.type==='beanie'), H=c.hair===undefined?{style:'messy'}:c.hair;
  for(const sd of [-1,1]){if(turn&&sd===turn)continue;const ex0=turn?-turn*RX*.6:sd*RX*.97;disc(x,[ex0,20],30,skin);
    x.strokeStyle='rgba(190,100,60,.6)';x.lineWidth=5;x.beginPath();x.arc(ex0,20,13,sd>0?-1.3:1.8,sd>0?1.3:4.4);x.stroke()}
  if(H&&H.style!=='none')hairBack(x,H,capped);
  const hp=new Path2D();hp.ellipse(0,0,RX,RY*1.02,0,0,7);x.fillStyle=skin;x.fill(hp);
  x.strokeStyle=INK;x.lineWidth=OL;x.stroke(hp);
  x.save();if(turn){x.translate(turn*RX*.28,0);x.scale(.86,1)}else if(s.look){x.translate(s.look*RX*.24,0);x.scale(1-.1*Math.min(1,Math.abs(s.look)),1)}face(x,s.face||{},skin,ex,drawMouth);x.restore();
  if(H&&H.style!=='none')hairFront(x,H,capped);
  if(capped)beanie(x,c.hat.color||'#f01616',L);else if(c.hat)fantasyHat(x,c.hat);
  // kein Kopf-Randlicht: lag als Bogen sichtbar im Gesicht (Probe-Frame Nappuccino)
  if(s.sweat!=null){const sx2=RX*.85,sy=-RY*.2+Math.min(s.sweat,40)*4;x.fillStyle='#8fd3ff';x.strokeStyle=INK;x.lineWidth=6;
    x.beginPath();x.moveTo(sx2,sy-34);x.quadraticCurveTo(sx2+24,sy+4,sx2,sy+14);x.quadraticCurveTo(sx2-24,sy+4,sx2,sy-34);x.fill();x.stroke()}
  x.restore();
  // ---- Arme vorne ----
  if(s.prop&&s.propBehind)drawProp(x,s.prop,aL[2],aR[2],s.propRot||0,s);
  drawArm(aL);drawSleeve(aL);if(!P.backR){drawArm(aR);drawSleeve(aR)}
  x.save();x.clip(tp);x.fillStyle=shirt;for(const [p,sd] of [[shL,-1],[shR,1]])if(!(sd>0&&P.backR)){x.beginPath();x.arc(p[0]-sd*14,p[1]+8,46,0,7);x.fill()}x.restore();
  if(s.prop&&!s.propBehind)drawProp(x,s.prop,aL[2],aR[2],s.propRot||0,s);
  drawHand(x,aL,P.handL||'fist',skin);if(!P.backR)drawHand(x,aR,(P===POSES.thumb||s.thumb)?'thumb':(P.handR||'fist'),skin);
  if(s.dizzy){const t=s.t||0;for(let k=0;k<3;k++){const a=t*5+k*2.09;const sx=hx+Math.cos(a)*RX*1.15,sy=hy-RY*1.6+Math.sin(a)*RY*.25;x.save();x.translate(sx,sy);x.rotate(t*4+k);
    x.fillStyle='#ffd23f';x.strokeStyle=INK;x.lineWidth=5;x.beginPath();for(let i=0;i<10;i++){const r=i%2?16:38,b=i/10*Math.PI*2-Math.PI/2;x.lineTo(Math.cos(b)*r,Math.sin(b)*r)}x.closePath();x.fill();x.stroke();x.restore()}}
}

// Sneaker nach Nutzer-Schuhsheet (20.12.2026): runde Zehenkappe nach außen (Richtung d), eigene Sohlenkante mit grauer Linie,
// hochstehende Zunge, graue Schaftöffnung (Socke läuft hinein), Bogennaht Zunge→Sohle, Ferse mit Kerbe.
// (ax,ay) = Hosensaum; darunter Hautstreifen + Socke. Lokal: Sohle y=0, Ferse x≈-78, Spitze x≈+132; Welt-x = ox + d*lx.
// side: Seitenansicht (Halbprofil beim Laufen, länger); lift: Fuß über dem Boden (px) → Schuh kippt über den Ballen, Profil sichtbar.
function drawShoe(x,ax,ay,d,shoes,socks,skin,side=false,lift=0){const sole=ay+188, ox=ax+d*34, K=1.0, SX=side?1.22:1;
  const GR='#8d91a8';const tilt=Math.min(1,Math.max(0,lift/80))*.5;
  // Knöchel (Haut) + Socke mit Bündchen
  x.fillStyle=skin;x.strokeStyle=INK;x.lineWidth=OL;x.beginPath();x.roundRect(ax-27,ay-30,54,56,4);x.fill();x.stroke();
  const sock=()=>{x.fillStyle=socks;x.strokeStyle=INK;x.lineWidth=OL;x.beginPath();x.roundRect(ax-30,ay+18,60,160,6);x.fill();x.stroke();
    x.strokeStyle='rgba(120,125,145,.55)';x.lineWidth=6;x.beginPath();x.moveTo(ax-24,ay+30);x.lineTo(ax+24,ay+30);x.stroke()};
  sock();
  x.save();x.translate(ox,sole);x.scale(d*K,K);if(tilt){x.translate(70*SX,0);x.rotate(-tilt);x.translate(-70*SX,0)}
  const L=OL/K, X=v=>v*SX;
  // Oberteil
  const up=new Path2D();up.moveTo(X(-76),-20);up.lineTo(X(-78),-92);up.quadraticCurveTo(X(-78),-112,X(-58),-110);
  up.quadraticCurveTo(X(-44),-100,X(-30),-100);up.lineTo(X(16),-88);up.quadraticCurveTo(X(118),-112,X(130),-20);up.closePath();
  x.fillStyle=shoes;x.fill(up);x.save();x.clip(up);
  x.fillStyle='rgba(120,128,160,.16)';x.beginPath();x.ellipse(X(-70),-50,X(24),56,0,0,7);x.fill();               // Schatten Fersenseite
  x.fillStyle='rgba(255,255,255,.9)';x.beginPath();x.ellipse(X(84),-70,X(26),12,-.5,0,7);x.fill();x.restore();     // Glanz Kappe
  x.strokeStyle=INK;x.lineWidth=L;x.lineJoin='round';x.stroke(up);
  // Schaftöffnung (grau) + Socke steckt drin
  x.fillStyle=GR;x.beginPath();x.ellipse(X(-36),-101,X(30),12,0,0,7);x.fill();x.lineWidth=L*.6;x.stroke();
  x.restore();
  x.save();x.beginPath();x.rect(ax-40,ay,80,sole-101*K-ay+(tilt?-20:0));x.clip();sock();x.restore();
  x.save();x.translate(ox,sole);x.scale(d*K,K);if(tilt){x.translate(70*SX,0);x.rotate(-tilt);x.translate(-70*SX,0)}
  // Zunge (vor der Socke), leicht zur Spitze geneigt
  x.save();x.translate(X(-22),-90);x.rotate(.1);const tg=new Path2D();tg.roundRect(-25,-40,50,50,15);x.fillStyle=shoes;x.fill(tg);
  x.fillStyle='rgba(120,128,160,.16)';x.fillRect(-25,-40,12,50);x.strokeStyle=INK;x.lineWidth=L;x.stroke(tg);x.restore();
  // Bogennaht Zunge → Sohle
  x.strokeStyle=INK;x.lineWidth=L*.7;x.lineCap='round';x.beginPath();x.moveTo(X(4),-86);x.quadraticCurveTo(X(40),-64,X(50),-22);x.stroke();
  // Sohle: eigene Kante, graue Linie; gekippt mit Profil
  const so=new Path2D();so.moveTo(X(-80),-26);so.lineTo(X(124),-26);so.quadraticCurveTo(X(140),-24,X(138),-10);so.quadraticCurveTo(X(136),2,X(120),2);
  so.lineTo(X(-74),2);so.quadraticCurveTo(X(-84),2,X(-84),-10);so.quadraticCurveTo(X(-84),-24,X(-80),-26);so.closePath();
  x.fillStyle=tilt>.25?'#b9bccb':shoes;x.fill(so);
  if(tilt>.25){x.save();x.clip(so);x.strokeStyle=GR;x.lineWidth=5;for(let i=-70;i<130;i+=16){x.beginPath();x.moveTo(X(i),-26);x.lineTo(X(i+6),2);x.stroke()}x.restore()}
  x.strokeStyle=GR;x.lineWidth=5;x.beginPath();x.moveTo(X(-76),-20);x.lineTo(X(128),-20);x.stroke();
  x.strokeStyle=INK;x.lineWidth=L;x.stroke(so);
  x.restore()}

// Hände groß (Referenz: Faust ≈ Kopfbreite/3,5); Richtung = Unterarm
function drawHand(x,a,type,skin){const [hx,hy]=a[2];const dx=hx-a[1][0],dy=hy-a[1][1],dl=Math.hypot(dx,dy)||1,ux=dx/dl,uy=dy/dl;const fa=Math.atan2(uy,ux);
  const fing=(ang,len,ox=0,oy=0)=>limb(x,[[hx+ox,hy+oy],[hx+ox+Math.cos(ang)*len,hy+oy+Math.sin(ang)*len]],22,skin);
  if(type==='palm'){x.save();x.translate(hx,hy);x.rotate(fa);x.fillStyle=skin;x.strokeStyle=INK;x.lineWidth=OL-3;
    for(const k of [-1.5,-.5,.5,1.5]){x.beginPath();x.ellipse(52,k*15-8,24,10,0,0,7);x.fill();x.stroke()}
    x.beginPath();x.ellipse(10,0,44,32,0,0,7);x.fill();x.stroke();x.beginPath();x.ellipse(12,32,22,11,-.6,0,7);x.fill();x.stroke();
    x.strokeStyle='rgba(190,100,60,.6)';x.lineWidth=4;x.beginPath();x.arc(4,-6,18,.4,2.4);x.stroke();x.restore();return}
  if(type==='point')fing(fa,84,Math.cos(fa)*10,Math.sin(fa)*10-8);
  if(type==='thumb')fing(-Math.PI/2,66,0,-14);
  if(type==='peace'){fing(-Math.PI/2-.3,80,-6,-16);fing(-Math.PI/2+.2,80,8,-16)}
  disc(x,[hx,hy],40,skin,OL-2);
  x.strokeStyle=INK;x.lineWidth=5;x.lineCap='round';x.beginPath();x.moveTo(hx-14,hy-8);x.quadraticCurveTo(hx-4,hy+8,hx+16,hy+2);x.stroke();
  x.beginPath();x.moveTo(hx-22,hy+14);x.quadraticCurveTo(hx-6,hy+24,hx+12,hy+20);x.stroke()}

function face(x,f,skin,ex,drawMouth){
  const e=f.eyes||'dot', EX=50, EY=8, ER=44, look=f.look||0;
  const lid={dot:.36,side:.36,smug:.5,squint:.62,wide:.06}[e];
  const b=f.brows||'flat';x.strokeStyle=INK;x.lineWidth=12;x.lineCap='round';   // Brauen dick, knapp unter der Mütze
  for(const sd of [-1,1]){const bx=sd*(EX+10),by=EY-ER-16;x.beginPath();
    if(b==='raised'){x.moveTo(bx-30,by-4);x.quadraticCurveTo(bx,by-30,bx+30,by-4)}
    else if(b==='worried'){x.moveTo(bx-30*sd,by-18);x.lineTo(bx+30*sd,by+6)}
    else if(b==='angry'){x.moveTo(bx-30*sd,by+16);x.lineTo(bx+30*sd,by-6)}
    else if(b==='oneup'){if(sd<0){x.moveTo(bx-30,by-14);x.quadraticCurveTo(bx,by-34,bx+30,by-12)}else{x.moveTo(bx-30,by+2);x.lineTo(bx+30,by)}}
    else{x.moveTo(bx-30,by+4);x.quadraticCurveTo(bx,by-10,bx+30,by+4)}
    x.stroke()}
  if(e==='happy'||e==='sleep'){x.strokeStyle=INK;x.lineWidth=11;
    for(const sd of [-1,1]){x.beginPath();if(e==='happy')x.arc(sd*EX,EY+16,24,Math.PI*1.12,Math.PI*1.88);else x.arc(sd*EX,EY-6,24,Math.PI*.15,Math.PI*.85);x.stroke()}}
  else if(e!=='shades'){
    for(const sd of [-1,1]){const cx=sd*EX,cy=EY;const ep=new Path2D();ep.ellipse(cx,cy,ER,ER*1.08,0,0,7);
      x.fillStyle='#fff';x.fill(ep);const px=cx+look*12+(e==='side'?(f.sideDir||1)*14:0)-sd*3,pr=e==='wide'?13:19;
      x.save();x.clip(ep);x.fillStyle=INK;x.beginPath();x.arc(px,cy+ER*.42,pr,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(px-4,cy+ER*.36,4,0,7);x.fill();
      const ly=cy-ER*1.08+ER*2.16*lid;const tilt=e==='squint'?-sd*8:sd*3;
      x.fillStyle=skin;x.beginPath();x.moveTo(cx-ER-4,ly+tilt);x.lineTo(cx+ER+4,ly-tilt);x.lineTo(cx+ER+4,cy-ER*1.3);x.lineTo(cx-ER-4,cy-ER*1.3);x.closePath();x.fill();
      if(e==='squint')x.fillRect(cx-ER,cy+ER*.62,ER*2,ER);
      x.restore();x.strokeStyle=INK;x.lineWidth=12;x.stroke(ep);
      x.lineWidth=14;x.lineCap='round';x.beginPath();x.moveTo(cx-ER-2,ly+tilt);x.quadraticCurveTo(cx,ly-6,cx+ER+2,ly-tilt);x.stroke()}}   // dickes Oberlid
  if(e==='shades'||ex.shades){x.fillStyle='#16141a';x.strokeStyle=INK;x.lineWidth=7;for(const sd of [-1,1]){x.beginPath();x.ellipse(sd*EX,EY+4,46,32,0,0,7);x.fill();x.stroke()}
    x.lineWidth=11;x.beginPath();x.moveTo(-EX+40,EY-6);x.lineTo(EX-40,EY-6);x.stroke();x.fillStyle='rgba(255,255,255,.35)';for(const sd of [-1,1]){x.beginPath();x.ellipse(sd*EX-14,EY-6,12,6,-.4,0,7);x.fill()}}
  if(ex.glasses&&e!=='shades'&&!ex.shades){x.strokeStyle=INK;x.lineWidth=6;for(const sd of [-1,1]){x.beginPath();x.arc(sd*EX,EY,ER+9,0,7);x.stroke()}}
  if(ex.mustache){x.fillStyle=ex.mustache;x.strokeStyle=INK;x.lineWidth=5;x.beginPath();x.moveTo(0,52);x.bezierCurveTo(30,40,64,46,70,60);x.bezierCurveTo(44,60,20,58,0,56);x.bezierCurveTo(-20,58,-44,60,-70,60);x.bezierCurveTo(-64,46,-30,40,0,52);x.fill();x.stroke()}
  x.save();x.translate(10,RY*.58);x.scale(.62,.62);drawMouth(x,f.mouth||'smirk',0);x.restore();
}

// Haar hinter dem Kopf: Büschel, die seitlich über die Kopfbreite hinausragen; ohne Mütze zusätzlich die zackige Haarkrone
function hairBack(x,h,capped){const col=h.color||'#7a4420';x.fillStyle=col;x.strokeStyle=INK;x.lineWidth=OL;x.lineJoin='round';
  const low=h.style==='long'?RY*1.3:RY*.72;const p=new Path2D();
  // Wellen-Kontur: Spitzen (Faktoren von RX/RY), dazwischen nach innen gezogene Kurven
  const tipsL=[[-.9,-.5],[-1.36,-.36],[-1.12,-.1],[-1.4,.2],[-1.1,.36],[-1.16,low/RY]],tipsR=[[1.1,low/RY*.8],[1.08,.3],[1.36,.12],[1.12,-.12],[1.34,-.34],[.9,-.5]];
  const wave=(pts)=>{for(let i=1;i<pts.length;i++){const [a0,b0]=pts[i-1],[a1,b1]=pts[i];const mx=(a0+a1)/2,my=(b0+b1)/2;const k=mx<0?.82:.82;
    p.quadraticCurveTo(RX*(Math.abs(a0)<Math.abs(a1)?a0:a1),RY*Math.max(b0,b1),RX*a1,RY*b1)}};
  p.moveTo(RX*tipsL[0][0],RY*tipsL[0][1]);wave(tipsL);p.quadraticCurveTo(-RX*.8,RY*.5,-RX*.72,RY*.3);p.lineTo(RX*.72,RY*.3);p.quadraticCurveTo(RX*.84,RY*.4,RX*tipsR[0][0],RY*tipsR[0][1]);wave(tipsR);
  p.closePath();x.fill(p);x.stroke(p);
  x.strokeStyle=shade(col,.6);x.lineWidth=5;x.lineCap='round';   // Strähnen-Linien (Regel 12)
  for(const [a,b,c2,d] of [[-1.15,-.3,-1.08,.1],[-1.08,.05,-1.0,.4],[1.12,-.3,1.05,.0],[1.1,.0,1.02,.3]]){x.beginPath();x.moveTo(RX*a,RY*b);x.lineTo(RX*c2,RY*d);x.stroke()}}
// Pony über der Stirn
function hairFront(x,h,capped){if(h.style==='short')return;const col=h.color||'#7a4420';x.fillStyle=col;x.strokeStyle=INK;x.lineWidth=OL-2;x.lineJoin='round';
  if(!capped){const c=new Path2D();c.moveTo(-RX*1.08,-RY*.05);
    const n=11;for(let i=0;i<=n;i++){const a=Math.PI*(1.0+i/n),r=i%2?1.2:1.06;const px=Math.cos(a)*RX*r,py=-RY*.2+Math.sin(a)*RY*1.05*r;
      const pa=Math.PI*(1.0+(i-.5)/n);c.quadraticCurveTo(Math.cos(pa)*RX*1.0,-RY*.2+Math.sin(pa)*RY*.98,px,py)}
    c.lineTo(RX*1.08,-RY*.05);
    for(const [a,b] of [[.92,-.3],[.78,-.12],[.62,-.4],[.4,-.28],[.2,-.46],[-.05,-.34],[-.28,-.5],[-.5,-.3],[-.66,-.46],[-.84,-.16],[-.96,-.34]])c.quadraticCurveTo(RX*(a+.08),RY*(b-.12),RX*a,RY*b);
    c.closePath();x.fill(c);x.stroke(c);x.save();x.clip(c);x.strokeStyle=shade(col,.6);x.lineWidth=5;x.lineCap='round';
    for(const [a,b,c2,d] of [[-.6,-1.1,-.48,-.6],[-.15,-1.2,-.1,-.6],[.3,-1.15,.26,-.62],[.7,-.95,.62,-.5]]){x.beginPath();x.moveTo(RX*a,RY*b);x.quadraticCurveTo(RX*(a+c2)/2+10,RY*(b+d)/2,RX*c2,RY*d);x.stroke()}
    x.fillStyle='rgba(255,255,255,.12)';x.beginPath();x.ellipse(-RX*.3,-RY*1.0,RX*.35,RY*.08,-.3,0,7);x.fill();x.restore();return}
  const y0=-RY*.55;const p=new Path2D();p.moveTo(-RX*1.0,y0);
  const pts=capped?[[-1.02,.15],[-.9,-.05],[-.84,.25],[-.7,-.12],[-.6,.12],[-.48,-.2],[-.32,-.28],[.2,-.38],[.6,-.34],[.84,-.12],[.9,-.3],[1.0,y0/RY]]
    :[[-.95,-.1],[-.78,-.42],[-.66,.0],[-.5,-.38],[-.34,-.28],[-.2,-.46],[.1,-.5],[.3,-.36],[.5,-.48],[.72,-.34],[.92,-.12],[.98,y0/RY]];
  for(let i=0;i<pts.length;i++){const [a,b]=pts[i],[pa,pb]=i?pts[i-1]:[-1.0,y0/RY];p.quadraticCurveTo(RX*(a+pa)/2,RY*Math.min(b,pb)-6,RX*a,RY*b)}p.closePath();x.fill(p);x.stroke(p);
  x.strokeStyle=shade(col,.6);x.lineWidth=4;x.beginPath();x.moveTo(-RX*.7,y0+8);x.lineTo(-RX*.7,-RY*.2);x.moveTo(-RX*.42,y0+8);x.lineTo(-RX*.46,-RY*.42);x.moveTo(RX*.6,y0+8);x.lineTo(RX*.62,-RY*.42);x.stroke()}

// Umhang hinter dem Körper (cast.cape = Farbe), Saum schwingt beim Laufen; Spange kommt über den Rundkragen
function cape(x,col,FX,FY,s){const w=s.walk?Math.sin(s.walk.phase)*22-(s.walk.dir||0)*50:Math.sin((s.t||0)*1.6)*7;const p=new Path2D(),y0=FY-SHO-14,y1=FY-SOCK-20;
  p.moveTo(FX-120,y0+20);p.quadraticCurveTo(FX-230,FY-520,FX-222+w,y1);for(let i=0;i<5;i++)p.quadraticCurveTo(FX-178+i*89+w,y1+(i%2?6:34),FX-133+i*89+w,y1);p.quadraticCurveTo(FX+230,FY-520,FX+120,y0+20);p.closePath();
  x.fillStyle=col;x.strokeStyle=INK;x.lineWidth=OL;x.lineJoin='round';x.fill(p);x.stroke(p);x.save();x.clip(p);x.strokeStyle=shade(col,.62);x.lineWidth=7;for(const k of [-165,-120,120,165]){x.beginPath();x.moveTo(FX+k*.75,y0+80);x.quadraticCurveTo(FX+k*1.15,FY-480,FX+k*1.1+w,y1+20);x.stroke()}x.restore()}
// Fantasy-Hüte: wizard (Spitzhut), hood (Kapuzenrand), helm (runder Helm ohne Hörner), cap (Händlermütze)
function fantasyHat(x,h){const col=h.color||'#6a4fc0',b=h.band||'#ffd23f';x.strokeStyle=INK;x.lineWidth=OL;x.lineJoin='round';const f=(p,c)=>{x.fillStyle=c;x.fill(p);x.stroke(p)};const p=new Path2D();
  if(h.type==='wizard'){p.moveTo(-RX*.95,-RY*.72);p.quadraticCurveTo(-RX*.5,-RY*1.8,RX*.1,-RY*2.75);p.quadraticCurveTo(RX*.62,-RY*2.7,RX*.72,-RY*2.3);p.quadraticCurveTo(RX*.5,-RY*2.2,RX*.55,-RY*1.9);p.quadraticCurveTo(RX*.8,-RY*1.2,RX*.95,-RY*.72);p.closePath();f(p,col);
    const q=new Path2D();q.moveTo(-RX*.93,-RY*.75);q.lineTo(-RX*.8,-RY*1.08);q.quadraticCurveTo(0,-RY*.92,RX*.82,-RY*1.08);q.lineTo(RX*.93,-RY*.75);q.closePath();f(q,b);const e=new Path2D();e.ellipse(0,-RY*.68,RX*1.45,RY*.2,0,0,7);f(e,col)}
  else if(h.type==='helm'){p.moveTo(-RX*1.1,-RY*.4);p.bezierCurveTo(-RX*1.14,-RY*1.75,RX*1.14,-RY*1.75,RX*1.1,-RY*.4);p.closePath();f(p,col);const q=new Path2D();q.roundRect(-RX*1.16,-RY*.62,RX*2.32,RY*.3,18);f(q,b);const n=new Path2D();n.roundRect(-14,-RY*1.42,28,RY*.85,10);f(n,b);x.fillStyle=INK;for(const k of [-.9,-.5,.5,.9]){x.beginPath();x.arc(RX*k,-RY*.47,7,0,7);x.fill()}}
  else if(h.type==='hood'){p.moveTo(-RX*1.12,RY*.7);p.bezierCurveTo(-RX*1.5,-RY*1.0,-RX*.6,-RY*1.65,0,-RY*1.72);p.bezierCurveTo(RX*.6,-RY*1.65,RX*1.5,-RY*1.0,RX*1.12,RY*.7);p.quadraticCurveTo(RX*1.0,RY*.4,RX*.95,-RY*.1);p.quadraticCurveTo(RX*.75,-RY*.86,0,-RY*.9);p.quadraticCurveTo(-RX*.75,-RY*.86,-RX*.95,-RY*.1);p.quadraticCurveTo(-RX*1.0,RY*.4,-RX*1.12,RY*.7);p.closePath();f(p,col)}
  else{p.moveTo(-RX*1.05,-RY*.6);p.bezierCurveTo(-RX*1.5,-RY*1.9,RX*1.2,-RY*1.9,RX*1.05,-RY*.6);p.closePath();f(p,col);const q=new Path2D();q.roundRect(-RX*1.1,-RY*.8,RX*2.2,RY*.3,20);f(q,b)}}

// Beanie: tief sitzend, breiter gerippter Umschlag, gerippte Kuppel
function beanie(x,col,L){x.strokeStyle=INK;x.lineWidth=OL;x.lineJoin='round';
  const d=new Path2D();d.moveTo(-RX*1.12,-RY*.7);d.bezierCurveTo(-RX*1.16,-RY*2.3,RX*1.16,-RY*2.3,RX*1.12,-RY*.7);d.closePath();
  x.fillStyle=col;x.fill(d);x.save();x.clip(d);x.strokeStyle=shade(col,.68);x.lineWidth=6;
  for(let i=-4;i<=4;i++){x.beginPath();x.moveTo(i*RX*.25,-RY*.7);x.quadraticCurveTo(i*RX*.22,-RY*1.4,i*RX*.1,-RY*1.95);x.stroke()}x.restore();x.stroke(d);
  const b=new Path2D();b.moveTo(-RX*1.24,-RY*.98);b.quadraticCurveTo(0,-RY*1.16,RX*1.24,-RY*.98);b.lineTo(RX*1.2,-RY*.36);b.quadraticCurveTo(0,-RY*.22,-RX*1.2,-RY*.36);b.closePath();
  x.fillStyle=col;x.fill(b);x.save();x.clip(b);x.fillStyle='rgba(120,0,0,.12)';x.fillRect(-RX*1.2,-RY*.8,RX*2.4,RY*.3);
  x.strokeStyle=shade(col,.62);x.lineWidth=6;for(let i=-8;i<=8;i++){x.beginPath();x.moveTo(i*RX*.145,-RY*1.2);x.lineTo(i*RX*.145,-RY*.2);x.stroke()}x.restore();
  x.strokeStyle=INK;x.lineWidth=OL;x.stroke(b)}
