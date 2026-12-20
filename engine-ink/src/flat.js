// Flache 2D-Figuren für „The Bear Who Guarded the Honey“ (cast.flat = true): gefüllte Formen mit Tuschekontur,
// Schattenband und Lichtkante statt Strichfiguren. Nutzt die Posen-Arme aus character.js und drawMouth für den Mund.
// Zustand wie drawChar: pose.armL/armR, face {eyes,brows,mouth}, cast {color,hair,hat,extras}.
import {drawMouth} from './character.js';

const CW=1280,CH=1920,FX=640,FEET=1860,INK='#2a1d18';
const shade=(hex,f)=>{const n=parseInt(hex.slice(1),16);const c=[n>>16,n>>8&255,n&255].map(v=>Math.max(0,Math.min(255,Math.round(v*f))));return '#'+c.map(v=>v.toString(16).padStart(2,'0')).join('')};
function shape(x,fill,lw=12){x.fillStyle=fill;x.strokeStyle=INK;x.lineWidth=lw;x.fill();x.stroke()}

function limb(x,sx,sy,off,col){ // Arm: Schulter + Kontrollpunkt + Ende (Offsets aus POSES)
  const [a,b,c]=off;const p0=[sx+a[0],sy+a[1]],p1=[sx+b[0],sy+b[1]],p2=[sx+c[0],sy+c[1]];
  x.lineCap='round';x.strokeStyle=INK;x.lineWidth=86;x.beginPath();x.moveTo(...p0);x.quadraticCurveTo(...p1,...p2);x.stroke();
  x.strokeStyle=col;x.lineWidth=66;x.beginPath();x.moveTo(...p0);x.quadraticCurveTo(...p1,...p2);x.stroke();
  x.fillStyle=INK;x.beginPath();x.arc(p2[0],p2[1],44,0,7);x.fill();
  x.fillStyle='#f7d7b5';x.beginPath();x.arc(p2[0],p2[1],36,0,7);x.fill();
}

export function drawFlat(x,st){
  const cast=st.cast||{},coat=cast.color||'#c25a7a',hair=(cast.hair&&cast.hair.color)||'#6a4a2a';
  const skin='#fbe3c8',pants=shade(coat,.55);
  x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,CW,CH);x.lineJoin='round';x.lineCap='round';
  // Bodenschatten
  x.fillStyle='rgba(60,30,10,.22)';x.beginPath();x.ellipse(FX,FEET-6,300,38,0,0,7);x.fill();
  // Beine
  for(const lx of [FX-110,FX+110]){x.fillStyle=pants;x.strokeStyle=INK;x.lineWidth=12;x.beginPath();x.roundRect(lx-70,1290,140,520,40);x.fill();x.stroke();
    shape(x,'#3b2a22',12);x.beginPath();x.ellipse(lx+(lx<FX?-18:18),FEET-14,92,44,0,0,7);shape(x,'#3b2a22',12)}
  // Körper: Mantel mit Schattenband unten
  x.beginPath();x.moveTo(FX-215,960);x.quadraticCurveTo(FX-240,1120,FX-200,1310);x.lineTo(FX+200,1310);x.quadraticCurveTo(FX+240,1120,FX+215,960);x.quadraticCurveTo(FX,900,FX-215,960);x.closePath();
  shape(x,coat,14);
  x.save();x.clip();x.fillStyle=shade(coat,.78);x.fillRect(FX-260,1150,520,200);x.restore();
  // Schürze oder Knopfleiste
  if(cast.extras&&cast.extras.apron){x.fillStyle=cast.extras.apron;x.strokeStyle=INK;x.lineWidth=10;x.beginPath();x.moveTo(FX-110,1040);x.quadraticCurveTo(FX,1090,FX+110,1040);x.lineTo(FX+125,1230);x.lineTo(FX-125,1230);x.closePath();x.fill();x.stroke()}
  x.strokeStyle=shade(coat,.6);x.lineWidth=8;x.beginPath();x.moveTo(FX,960);x.lineTo(FX,1300);x.stroke();
  // Arme (Posen aus character.js)
  const P=st.pose||{};const sL=[FX-200,985],sR=[FX+200,985];
  if(P.armL)limb(x,sL[0],sL[1],P.armL,coat);
  if(P.armR)limb(x,sR[0],sR[1],P.armR,coat);
  // Hals und Kopf
  x.fillStyle=shade(skin,.85);x.strokeStyle=INK;x.lineWidth=12;x.beginPath();x.roundRect(FX-42,880,84,110,20);x.fill();x.stroke();
  x.fillStyle=skin;x.strokeStyle=INK;x.lineWidth=14;x.beginPath();x.ellipse(FX,700,190,212,0,0,7);x.fill();x.stroke();
  // Haare (Seitenscheitel, Dutt oder Kurzhaar je nach cast.hair.style)
  const hs=(cast.hair&&cast.hair.style)||'side';
  x.fillStyle=hair;x.strokeStyle=INK;x.lineWidth=12;x.beginPath();
  if(hs==='buzz'){x.ellipse(FX,640,196,140,0,Math.PI,0,true)}
  else{x.moveTo(FX-196,700);x.quadraticCurveTo(FX-200,470,FX,488);x.quadraticCurveTo(FX+200,470,FX+196,700);x.quadraticCurveTo(FX+150,560,FX+40,540);x.quadraticCurveTo(FX-80,580,FX-196,700)}
  x.closePath();x.fill();x.stroke();
  // Wangen
  x.fillStyle='rgba(240,110,110,.35)';x.beginPath();x.ellipse(FX-110,800,34,22,0,0,7);x.fill();x.beginPath();x.ellipse(FX+110,800,34,22,0,0,7);x.fill();
  // Augen
  const f=st.face||{},e=f.eyes||'dot',b=f.brows||'flat';
  for(const sd of [-1,1]){const cx=FX+sd*80,cy=690;
    x.strokeStyle=INK;x.lineWidth=12;x.beginPath();
    if(b==='raised'){x.moveTo(cx-44,cy-70);x.quadraticCurveTo(cx,cy-106,cx+44,cy-70)}
    else if(b==='worried'){x.moveTo(cx-44*sd,cy-86);x.lineTo(cx+44*sd,cy-62)}
    else if(b==='angry'){x.moveTo(cx-44*sd,cy-64);x.lineTo(cx+44*sd,cy-92)}
    else{x.moveTo(cx-44,cy-78);x.lineTo(cx+44,cy-78)}
    x.stroke();
    x.fillStyle=INK;
    if(e==='wide'){x.fillStyle='#fff';x.strokeStyle=INK;x.lineWidth=12;x.beginPath();x.ellipse(cx,cy,46,52,0,0,7);x.fill();x.stroke();x.fillStyle=INK;x.beginPath();x.ellipse(cx,cy+4,20,24,0,0,7);x.fill()}
    else if(e==='happy'){x.strokeStyle=INK;x.lineWidth=14;x.beginPath();x.arc(cx,cy+18,34,Math.PI*1.1,Math.PI*1.9);x.stroke()}
    else if(e==='squint'){x.strokeStyle=INK;x.lineWidth=12;x.beginPath();x.moveTo(cx-34,cy-8);x.lineTo(cx+34,cy+4);x.moveTo(cx-34,cy+6);x.lineTo(cx+34,cy-4);x.stroke()}
    else if(e==='sleep'){x.strokeStyle=INK;x.lineWidth=12;x.beginPath();x.arc(cx,cy,34,Math.PI*.15,Math.PI*.85);x.stroke()}
    else{x.beginPath();x.ellipse(cx,cy,26,34,0,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(cx-8,cy-12,9,0,7);x.fill()}
  }
  // Mund (gemeinsame Formen aus character.js), Koordinaten relativ zur Mitte
  x.save();x.translate(FX,812);drawMouth(x,f.mouth||'line',0);x.restore();
}
