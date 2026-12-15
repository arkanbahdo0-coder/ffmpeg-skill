// Blob-Welt-Figur (styles/blob-world/SPEC.md): ein weicher, kopfloser Körper mit Gesicht, Stick-Arme/-Beine mit Knie-IK.
// Wird von drawChar() aufgerufen, wenn cast.body==='blob'. Gleiche Canvas-Geometrie wie die Strichmännchen
// (Fuß bei FY; Gesichtsmitte ~0,86 m über dem Fuß bei Skala 1 = BLOB_FACE), damit Kadrierung (med()) und Schatten unverändert gelten.
import * as THREE from 'three';
let INK='#231a17';
export const BLOB_FACE=0.86;  // Gesichtsmitte über dem Fuß in m (Skala 1, Standardproportionen)
const shade=(hex,f)=>{const c=new THREE.Color(hex);c.multiplyScalar(f);return '#'+c.getHexString()};
const mix=(a,b,t)=>{const c=new THREE.Color(a).lerp(new THREE.Color(b),t);return '#'+c.getHexString()};

// Zwei-Knochen-IK: Knie zwischen Hüfte h und Fuß f, Beugung zur Seite bend (+1 = Bildschirm rechts)
function knee(h,f,L1,L2,bend){const dx=f[0]-h[0],dy=f[1]-h[1];let d=Math.hypot(dx,dy);const dd=Math.min(d,L1+L2-1);
  const a=(L1*L1-L2*L2+dd*dd)/(2*dd),hh=Math.sqrt(Math.max(0,L1*L1-a*a));const ux=dx/d,uy=dy/d;
  return [h[0]+ux*a-uy*hh*bend*-1,h[1]+uy*a+ux*hh*bend*-1]}
function limb(x,a,k,b,w,col=INK){if(TT){const m=[(k[0]+b[0])/2,(k[1]+b[1])/2],c2=[b[0]+(k[0]-b[0])*.15,b[1]+(k[1]-b[1])*.15];brush(x,qpts(a,k,m).concat(qpts(m,c2,b).slice(1)),u=>w*(1.18-.36*u),col);return}x.lineCap='round';x.lineJoin='round';x.strokeStyle=col;x.lineWidth=w;x.beginPath();x.moveTo(...a);
  // leicht gummiartig: Knie als weiche Kurve
  x.quadraticCurveTo(k[0],k[1],(k[0]+b[0])/2,(k[1]+b[1])/2);x.quadraticCurveTo(b[0]+(k[0]-b[0])*.15,b[1]+(k[1]-b[1])*.15,b[0],b[1]);x.stroke()}

// Zeichentrick-Pinsel: Linie als gefüllte Form mit veränderlicher Breite wf(u), u=0..1 entlang der Punkte
let TT=false;
const qpts=(a,c,b,n=14)=>Array.from({length:n+1},(_,i)=>{const t=i/n,m=1-t;return [m*m*a[0]+2*m*t*c[0]+t*t*b[0],m*m*a[1]+2*m*t*c[1]+t*t*b[1]]});
function brush(x,pts,wf,col=INK){const L=[],Rr=[],n=pts.length;
  for(let i=0;i<n;i++){const p=pts[i],q=pts[Math.min(i+1,n-1)],o=pts[Math.max(i-1,0)];let dx=q[0]-o[0],dy=q[1]-o[1];const d=Math.hypot(dx,dy)||1;dx/=d;dy/=d;const w=wf(i/(n-1))/2;L.push([p[0]-dy*w,p[1]+dx*w]);Rr.push([p[0]+dy*w,p[1]-dx*w])}
  x.fillStyle=col;x.beginPath();x.moveTo(...L[0]);for(let i=1;i<n;i++)x.lineTo(...L[i]);for(let i=n-1;i>=0;i--)x.lineTo(...Rr[i]);x.closePath();x.fill();
  for(const [p,w] of [[pts[0],wf(0)],[pts[n-1],wf(1)]]){x.beginPath();x.arc(p[0],p[1],w/2,0,7);x.fill()}}
export function drawBlob(x,s,c,K){
  const {FX,FY,POSES,drawProp,dot,bez,drawMouth}=K;const T=c.style==='target';TT=T;INK=T?'#0b0806':'#231a17';
  const ex=c.extras||{};const L=s.light||0.6;
  const SP=T&&c.sprite&&K.SPR&&K.SPR.meta&&K.SPR.img[c.sprite]?K.SPR:null;const SB=SP?SP.meta.box:null;
  const BH=(c.blobH||1)*640, BW=SP?BH*(SB[2]-SB[0])/(SB[3]-SB[1]):(c.blobW||.86)*BH, w2=BW/2;
  const legLen=(c.legs||1)*300, LIMB=T?27:11;
  const wk=s.walk;const tro=s.trolley;
  let drop=0;if(wk)drop=(1-Math.abs(Math.cos(wk.phase)))*16*(wk.amp||1);
  let hipY=FY-legLen+drop;if(tro)hipY=FY-250;if(s.sit&&!tro)hipY=FY-legLen*.62;
  const bottom=hipY+22, top=bottom-BH;
  const jig=wk?Math.sin(wk.phase*2)*10:0;
  // Körper-Verformung (nur Bild-Figuren): Stauchen/Strecken, Biegen zur Seite, Bücken, Tanzen, Atmen
  const tt=s.t||0;let SQ=1,LEAN=0;
  if(SP){SQ*=1+.012*Math.sin(tt*2.4);
    if(wk){SQ*=1+.035*Math.cos(wk.phase*2)*(wk.amp||1);LEAN+=.07*Math.sin(wk.phase)*(wk.amp||1)}
    if(s.dance){const ph=tt*5.2;LEAN+=.45*Math.sin(ph);SQ*=1+.09*Math.abs(Math.sin(ph))-.03}
    if(s.bow){SQ*=1-.24*s.bow;LEAN+=.08*s.bow}
    if(s.bend){LEAN+=s.bend.lean||0;SQ*=s.bend.sq||1}
    if(s.lean)LEAN+=s.lean*.5}
  const WS=1/Math.sqrt(SQ);
  const W=(px,py)=>{const u=(py-top)/BH;return [FX+(px-FX)*WS+LEAN*BW*.42*(1-u)*(1-u),bottom-(bottom-py)*SQ]};           // Wackeln beim Auftreten
  const hw=y=>{const u=(y-top)/BH;const m=T?.63:.62;const k=u<m?(u-m)/m:(u-m)/(1-m);return w2*Math.sqrt(Math.max(0,1-k*k))};
  // ---- Trolley (Rollbrett) unter der Figur ----
  if(tro){const py=FY-150,pw=BW*.62;x.fillStyle='#a8743f';x.strokeStyle=INK;x.lineWidth=9;x.beginPath();x.roundRect(FX-pw,py,pw*2,46,10);x.fill();x.stroke();
    x.fillStyle='rgba(60,30,10,.35)';for(let i=1;i<6;i++)x.fillRect(FX-pw+i*pw/3,py+6,4,34);
    const ang=tro.wheel||0;for(const wx of [FX-pw*.72,FX+pw*.72]){x.fillStyle='#3b3f47';x.beginPath();x.arc(wx,FY-58,56,0,7);x.fill();x.stroke();
      x.strokeStyle='#c9ccd3';x.lineWidth=6;for(let k=0;k<4;k++){const a=ang+k*Math.PI/2;x.beginPath();x.moveTo(wx,FY-58);x.lineTo(wx+Math.cos(a)*46,FY-58+Math.sin(a)*46);x.stroke()}
      x.strokeStyle=INK;x.lineWidth=9;x.fillStyle='#c9ccd3';x.beginPath();x.arc(wx,FY-58,12,0,7);x.fill();x.stroke()}
    if(tro.handle){x.lineWidth=12;x.beginPath();x.moveTo(FX+pw*tro.handle,py+10);x.lineTo(FX+pw*tro.handle*1.45,py-170);x.stroke()}}
  // ---- Schwanz (hinter dem Körper) ----
  if(c.tail){const sd=c.tail.side||-1;const ty=bottom-BH*.18,tx=FX+sd*w2*.55;const sw=wk?Math.sin(wk.phase)*20:0;
    const pts=[[tx,ty],[tx+sd*w2*.9,ty+40],[tx+sd*w2*1.05+sw,ty-BH*.35]];
    x.lineCap='round';x.strokeStyle=INK;x.lineWidth=40;x.beginPath();x.moveTo(...pts[0]);x.quadraticCurveTo(...pts[1],...pts[2]);x.stroke();
    x.strokeStyle=c.tail.color||shade(c.color,.8);x.lineWidth=22;x.stroke()}
  // ---- Beine ----
  const pegs=!!ex.pegs;const L1=(legLen+24)/2*1.06;
  const legs=[];
  for(const sd of [-1,1]){const side=wk&&Math.abs(wk.dir)>.35;const h=[FX+sd*BW*(side?.05:(T?.2:.17)),hipY-10];let f=[FX+sd*BW*(T?.2:.23),FY-14],bend=sd*(T?.08:.6),foot=sd;
    if(wk){const p=wk.phase+(sd>0?Math.PI:0),a=wk.amp||1,dir=wk.dir;
      if(Math.abs(dir)>.35){const sg=Math.sign(dir);f=[FX+sd*BW*.03+Math.sin(p)*140*sg*a,FY-14-Math.max(0,Math.cos(p))*115*a];bend=sg*(.5+Math.max(0,Math.cos(p))*.9);foot=sg}
      else{f=[FX+sd*BW*.21,FY-14-Math.max(0,Math.cos(p))*95*a];bend=sd*(.6+Math.max(0,Math.cos(p))*1.2)}}
    if(s.sit&&!tro){f=[h[0]+(s.sitDir||1)*190,FY-14];bend=-(s.sitDir||1)*1.5;foot=s.sitDir||1}
    if(tro){f=[h[0]+(tro.dir||1)*(pegs?150:170),hipY+40];bend=0;foot=tro.dir||1}
    legs.push({h,f,bend,foot,sd})}
  for(const g of legs){
    if(pegs){const k=knee(g.h,g.f,L1,L1,g.bend*.15);x.lineCap='round';x.strokeStyle=INK;x.lineWidth=34;x.beginPath();x.moveTo(...g.h);x.lineTo(...k);x.lineTo(...g.f);x.stroke();
      x.strokeStyle='#c08a52';x.lineWidth=20;x.stroke();x.fillStyle=INK;x.beginPath();x.arc(g.f[0],g.f[1],14,0,7);x.fill();continue}
    const k=knee(g.h,g.f,L1,L1,g.bend);if(s.halo){limb(x,g.h,k,g.f,LIMB+15,s.halo);x.fillStyle=s.halo;x.beginPath();x.ellipse(g.f[0]+g.foot*24,g.f[1]+2,50,25,0,0,7);x.fill()}limb(x,g.h,k,g.f,LIMB+1);
    x.fillStyle=INK;x.beginPath();if(T){const sw=BW*.14,sh=BW*.06,cx0=g.f[0]+g.foot*BW*.05,by=g.f[1]+10;x.moveTo(cx0-sw,by);x.bezierCurveTo(cx0-sw,by-sh*1.9,cx0+sw,by-sh*1.9,cx0+sw,by);x.closePath()}else x.ellipse(g.f[0]+g.foot*24,g.f[1]+2,42,17,0,0,7);x.fill();
    if(!T){x.fillStyle='rgba(255,255,255,.35)';x.beginPath();x.ellipse(g.f[0]+g.foot*30,g.f[1]-12,16,4,0,0,7);x.fill()}}
  // ---- Ohren (Pavian) ----
  if(c.ears){for(const sd of [-1,1]){const ey=top+BH*.3;const exx=FX+sd*(hw(ey)-6);x.fillStyle=c.ears;x.strokeStyle=INK;x.lineWidth=11;x.beginPath();x.arc(exx,ey,BW*.055,0,7);x.fill();x.stroke();
    x.fillStyle=shade(c.ears,.75);x.beginPath();x.arc(exx+sd*4,ey,BW*.026,0,7);x.fill()}}
  // ---- Haarbüschel (oben, hinter dem Körperrand) ----
  if(c.tuft&&!c.hat&&!SP){const tc=c.tuft===true?c.color:c.tuft;x.fillStyle=tc;x.strokeStyle=INK;x.lineWidth=T?8:11;
    const k=BW/850;for(const [dx,ang,len] of (T?[[0,-.25,185],[55,.45,160],[100,1.05,120]]:[[-34,-.55,120],[0,-.05,150],[36,.5,115]])){x.save();x.translate(FX+dx*k+jig,top+30*k);x.scale(k,k);x.rotate(ang);x.beginPath();
      if(T){x.moveTo(-46,10);x.bezierCurveTo(-80,-len*.55,-50,-len*1.02,0,-len);x.bezierCurveTo(50,-len*1.02,80,-len*.55,46,10)}else{x.moveTo(-26,0);x.quadraticCurveTo(-40,-len*.6,0,-len);x.quadraticCurveTo(40,-len*.6,26,0)}x.closePath();x.fill();x.stroke();x.restore()}}
  // ---- Körper ----
  const bp=new Path2D();const tx=FX+jig;
  const q1=T?.6:.64,q2=T?.26:.3,q3=T?.62:.62,q4=T?.9:.9,q5=T?.7:.72;
  bp.moveTo(tx,top);bp.bezierCurveTo(tx+w2*q1,top,FX+w2,top+BH*q2,FX+w2,top+BH*q3);
  bp.bezierCurveTo(FX+w2,top+BH*q4,FX+w2*q5,bottom,FX,bottom);bp.bezierCurveTo(FX-w2*q5,bottom,FX-w2,top+BH*q4,FX-w2,top+BH*q3);
  bp.bezierCurveTo(FX-w2,top+BH*q2,tx-w2*q1,top,tx,top);
  if(SP){const m=SP.meta,sx=BW/(SB[2]-SB[0]),sy=BH/(SB[3]-SB[1]),img=SP.img[c.sprite];const X0=FX-w2-SB[0]*sx,Y0=top-SB[1]*sy,N=110,Hs=m.size[1];
    x.save();x.filter=K.SPRF||'none';
    const cut=c.hat?SB[1]+.05*(SB[3]-SB[1]):-1; // mit Hut: Büschel und Scheitel weglassen, sonst sticht das Büschel durch den Hut
    for(let i=0;i<N;i++){const s0=Math.max(i*Hs/N,cut),s1=(i+1)*Hs/N;if(s1<=s0)continue;const yA=Y0+s0*sy,yB=Y0+s1*sy,ym=(yA+yB)/2;const a=W(FX,yA),b=W(FX,yB),mm=W(FX,ym);
      x.drawImage(img,0,s0,m.size[0],s1-s0,mm[0]-(FX-X0)*WS,a[1],m.size[0]*sx*WS,b[1]-a[1]+.8)}
    x.restore()}
  else if(T){// Zeichentrick: dicke Pinselkontur auf der Schattenseite (versetzte Tuscheform), flache Farbe, harte Schattenfläche, harter Glanzstrich
    x.save();x.translate(BW*.014,BH*.016);x.fillStyle=INK;x.fill(bp);x.restore();x.fillStyle=INK;x.fill(bp);
    x.save();x.clip(bp);x.fillStyle=shade(c.color,.8);x.fill(bp);x.fillStyle=c.color;x.beginPath();x.ellipse(FX-w2*.2,top+BH*.43,w2*1.0,BH*.5,-.12,0,7);x.fill();
    x.strokeStyle=mix(c.color,'#ffffff',.5);x.lineCap='round';x.lineWidth=BW*.032;x.beginPath();x.arc(FX,top+BH*.42,w2*.74,Math.PI*1.13,Math.PI*1.33);x.stroke();
    x.restore();
    x.save();x.clip(bp);x.translate(-BW*.006,-BH*.006);x.restore();x.lineWidth=5;x.strokeStyle=INK;x.stroke(bp);
  }else{
  const g=x.createLinearGradient(0,top,0,bottom);g.addColorStop(0,mix(c.color,'#ffffff',T?.16:.08));g.addColorStop(.6,c.color);g.addColorStop(1,shade(c.color,T?.7:.8));x.fillStyle=g;x.fill(bp);
  x.save();x.clip(bp);
  // Schattensichel auf der lichtabgewandten Seite + Glanzlicht
  const sx=FX+w2*(L>0?1:-1)*.35;const cg=x.createRadialGradient(sx,top+BH*.42,BW*.3,sx,top+BH*.5,BW*.78);
  cg.addColorStop(0,'rgba(30,15,60,0)');cg.addColorStop(.7,'rgba(30,15,60,0)');cg.addColorStop(1,T?'rgba(20,40,40,.22)':'rgba(30,15,60,.38)');x.fillStyle=cg;x.fillRect(FX-w2-10,top,BW+20,BH+30);
  const hl=x.createRadialGradient(FX+w2*.42*L,top+BH*.15,4,FX+w2*.42*L,top+BH*.15,BW*.24);hl.addColorStop(0,T?'rgba(255,255,255,.18)':'rgba(255,255,255,.55)');hl.addColorStop(1,'rgba(255,255,255,0)');
  x.fillStyle=hl;x.fillRect(FX-w2,top,BW,BH*.5);
  if(c.belly){x.fillStyle=c.belly;x.beginPath();x.ellipse(FX,top+BH*.76,w2*.55,BH*.2,0,0,7);x.fill()}
  x.restore();
  x.lineWidth=13;x.strokeStyle=INK;x.stroke(bp);}
  if(s.rim&&!T){x.save();x.clip(bp);x.strokeStyle=s.rim;x.lineWidth=10;x.globalAlpha=.9;x.beginPath();
    x.ellipse(FX+(L>0?8:-8),top+BH*.55,w2-6,BH*.5,0,L>0?-1.2:1.9,L>0?1.2:4.3);x.stroke();x.restore()}
  // ---- Gesicht ----
  const cy=top+BH*.335+(s.headDY||0), fx=FX+(s.headDX||0)+jig*.5;
  if(s.lie){x.save();x.translate(fx,cy);x.rotate(-(s.lieDir||-1)*s.lie*Math.PI/2*.8);x.translate(-fx,-cy)}
  if(SP){const E=SP.meta.eyes,M=SP.meta.mouth,X0=FX-w2+(s.headDX||0)+jig*.5,Y0=top+(s.headDY||0);K.geo={eyes:E.map(e=>{const p=W(X0+e[0]*BW,Y0+e[1]*BH);return [p[0],p[1],e[2]*BW,e[3]*BW]}),mouth:M?W(X0+M[0]*BW,Y0+M[1]*BH):null}}else K.geo=null;
  drawBlobFace(x,s.face||{},fx,cy+(T?-BH*.07:0),BW,c,K);if(s.lie)x.restore();
  // ---- Sprite-Figuren: Fliege / Halstuch, laufen mit der Körperverformung ----
  if(SP&&(ex.bowtie||ex.neckerchief)){const k=BW/850,p=W(FX-w2+.47*BW+jig*.5,top+.56*BH);x.save();x.translate(p[0],p[1]);x.rotate(-LEAN*.2);x.scale(k,k);x.strokeStyle=INK;x.lineWidth=7;x.lineJoin='round';
    const g=(c,a,b)=>{const G=x.createLinearGradient(-a,-b,a,b);G.addColorStop(0,mix(c,'#ffffff',.3));G.addColorStop(.55,c);G.addColorStop(1,shade(c,.6));return G};
    if(ex.neckerchief){const c=ex.neckerchief;x.scale(.7,.7); // Halstuch: Knoten mit kleiner Spitze, weich schattiert
      x.fillStyle=g(c,120,140);x.beginPath();x.moveTo(-95,-10);x.quadraticCurveTo(0,10,95,-10);x.quadraticCurveTo(40,80,8,150);x.quadraticCurveTo(-2,158,-12,148);x.quadraticCurveTo(-45,80,-95,-10);x.closePath();x.fill();x.stroke();
      x.strokeStyle='rgba(0,0,0,.22)';x.lineWidth=5;x.beginPath();x.moveTo(-6,30);x.quadraticCurveTo(0,90,2,140);x.stroke();x.strokeStyle=INK;x.lineWidth=7;
      x.fillStyle=g(c,40,40);x.beginPath();x.ellipse(0,-6,36,30,0,0,7);x.fill();x.stroke();
      x.fillStyle='rgba(255,255,255,.35)';x.beginPath();x.ellipse(-12,-16,12,6,-.4,0,7);x.fill()}
    if(ex.bowtie){const c=ex.bowtie;x.scale(.85,.85);x.fillStyle=g(c,130,60);for(const sd of [-1,1]){x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(sd*60,-60,sd*118,-52);x.quadraticCurveTo(sd*138,0,sd*118,52);x.quadraticCurveTo(sd*60,60,0,0);x.closePath();x.fill();x.stroke()}
      x.strokeStyle='rgba(0,0,0,.2)';x.lineWidth=5;for(const sd of [-1,1]){x.beginPath();x.moveTo(sd*40,-14);x.quadraticCurveTo(sd*80,0,sd*40,14);x.stroke()}x.strokeStyle=INK;x.lineWidth=7;
      x.fillStyle=g(c,30,30);x.beginPath();x.roundRect(-24,-26,48,52,14);x.fill();x.stroke();x.fillStyle='rgba(255,255,255,.35)';x.beginPath();x.ellipse(-70,-28,22,7,-.3,0,7);x.fill()}
    x.restore()}
  // ---- Schal (Hauptfigur, immer sichtbar) ----
  if(ex.scarf&&T&&!SP){const y0=top+BH*.49,th=BW*.17;const a0=hw(y0)+14,a1=hw(y0+th)+14;const k=BW/850;
    const sp=new Path2D();sp.moveTo(FX-a0,y0);sp.quadraticCurveTo(FX,y0+BH*.09,FX+a0,y0-BH*.01);sp.lineTo(FX+a1,y0+th);sp.quadraticCurveTo(FX,y0+th+BH*.1,FX-a1,y0+th*.8);sp.closePath();
    x.fillStyle=ex.scarf;x.fill(sp);x.save();x.clip(sp);x.fillStyle='rgba(150,80,0,.16)';x.fillRect(FX-a1-10,y0+th*.7,a1*2+20,BH*.2);x.restore();x.lineWidth=8;x.strokeStyle=INK;x.stroke(sp);
    // hinterer kurzer Zipfel + ein breites hängendes Ende mit Fransen (rechts)
    const kx=FX+w2*.7,ky=y0+th*.45,sw=Math.sin((s.t||0)*2.2)*.03+(wk?Math.sin(wk.phase)*.06:0);
    for(const [dx,rot,len,wd] of [[95,-.05,150,80],[0,.0,285,150]]){x.save();x.translate(kx+dx*k,ky);x.rotate(rot+sw);x.scale(k,k);
      const ep=new Path2D();ep.moveTo(-wd/2,0);ep.lineTo(wd/2,0);ep.lineTo(wd/2+8,len);ep.lineTo(-wd/2-2,len);ep.closePath();
      x.fillStyle=ex.scarf;x.fill(ep);x.save();x.clip(ep);x.fillStyle='rgba(150,80,0,.18)';x.fillRect(wd*.2,0,wd,len+10);x.restore();
      x.lineWidth=10;x.strokeStyle=INK;x.stroke(ep);x.lineWidth=9;x.beginPath();x.moveTo(-wd/2+6,len*.62);x.lineTo(wd/2+4,len*.62);x.stroke();
      x.lineCap='round';x.lineWidth=9;const nf=wd>100?5:3;for(let i=0;i<nf;i++){const fx2=-wd/2+16+i*(wd-26)/(nf-1);x.beginPath();x.moveTo(fx2,len*.62);x.lineTo(fx2,len+4);x.stroke()}x.restore()}}
  else if(ex.scarf&&!T){const y0=top+BH*.585,th=BW*.1;const a0=hw(y0)+10,a1=hw(y0+th)+10;
    const sp=new Path2D();sp.moveTo(FX-a0,y0);sp.quadraticCurveTo(FX,y0+44,FX+a0,y0);sp.lineTo(FX+a1,y0+th);sp.quadraticCurveTo(FX,y0+th+46,FX-a1,y0+th);sp.closePath();
    x.fillStyle=ex.scarf;x.fill(sp);x.save();x.clip(sp);x.fillStyle='rgba(120,70,0,.22)';x.fillRect(FX-a1-10,y0+th*.62,a1*2+20,60);
    x.fillStyle='rgba(255,255,255,.28)';x.beginPath();x.ellipse(FX+w2*.3*L,y0+22,w2*.4,10,0,0,7);x.fill();x.restore();x.lineWidth=10;x.strokeStyle=INK;x.stroke(sp);
    // hängendes Ende mit Fransen
    const ex0=FX+w2*.34,ey0=y0+th*.55,sw=Math.sin((s.t||0)*2.2)*.03+(wk?Math.sin(wk.phase)*.06:0);
    x.save();x.translate(ex0,ey0);x.rotate(-.05+sw);x.scale(BW/850,BW/850);x.fillStyle=ex.scarf;x.beginPath();x.moveTo(-40,0);x.lineTo(40,0);x.lineTo(48,210);x.lineTo(-30,214);x.closePath();x.fill();
    x.fillStyle='rgba(120,70,0,.2)';x.fillRect(4,10,40,200);x.stroke();
    x.lineWidth=7;for(let i=0;i<5;i++){const fx2=-24+i*17;x.beginPath();x.moveTo(fx2,212);x.lineTo(fx2+2,250);x.stroke()}
    x.lineWidth=6;x.beginPath();x.moveTo(-36,150);x.lineTo(44,148);x.stroke();x.restore();
    x.fillStyle=ex.scarf;x.lineWidth=9;x.beginPath();x.ellipse(ex0,ey0,BW*.047,BW*.038,0,0,7);x.fill();x.stroke()}
  if(ex.chain){const cy0=top+BH*.5,k=BW/850;x.save();x.strokeStyle='#e6b94a';x.lineWidth=14*k;x.setLineDash([22*k,10*k]);x.beginPath();x.moveTo(FX-w2*.62,cy0);x.quadraticCurveTo(FX,cy0+BH*.32,FX+w2*.62,cy0);x.stroke();x.setLineDash([]);
    x.fillStyle='#e6b94a';x.strokeStyle=INK;x.lineWidth=7;x.beginPath();x.arc(FX,cy0+BH*.18,34*k,0,7);x.fill();x.stroke();x.fillStyle='#c9342b';x.beginPath();x.arc(FX,cy0+BH*.18,14*k,0,7);x.fill();x.restore()}
  if(ex.bowtie&&!SP){const by=top+BH*.6,k=BW/850;x.save();x.translate(FX,by);x.scale(k,k);x.fillStyle=ex.bowtie;x.strokeStyle=INK;x.lineWidth=9;x.lineJoin='round';
    for(const sd of [-1,1]){x.beginPath();x.moveTo(0,0);x.lineTo(sd*120,-58);x.quadraticCurveTo(sd*140,0,sd*120,58);x.closePath();x.fill();x.stroke()}
    x.beginPath();x.roundRect(-28,-30,56,60,14);x.fill();x.stroke();x.fillStyle='rgba(255,255,255,.3)';x.fillRect(-90,-34,40,10);x.restore()}
  if(ex.badge){x.fillStyle='#e6c04a';x.strokeStyle=INK;x.lineWidth=8;x.beginPath();x.arc(FX-w2*.45,top+BH*.68,30,0,7);x.fill();x.stroke();x.fillStyle=INK;x.font='800 30px Poppins';x.textAlign='center';x.textBaseline='middle';x.fillText(ex.badge===true?'★':ex.badge,FX-w2*.45,top+BH*.68+2)}
  if(ex.vest){x.save();x.clip(bp);x.fillStyle=ex.vest;x.beginPath();x.moveTo(FX-w2,top+BH*.6);x.lineTo(FX-40,top+BH*.6);x.lineTo(FX-20,bottom);x.lineTo(FX-w2,bottom);x.fill();
    x.beginPath();x.moveTo(FX+w2,top+BH*.6);x.lineTo(FX+40,top+BH*.6);x.lineTo(FX+20,bottom);x.lineTo(FX+w2,bottom);x.fill();x.strokeStyle=INK;x.lineWidth=8;
    x.beginPath();x.moveTo(FX-40,top+BH*.6);x.lineTo(FX-20,bottom);x.moveTo(FX+40,top+BH*.6);x.lineTo(FX+20,bottom);x.stroke();
    for(let i=0;i<3;i++){x.fillStyle='#e6c04a';x.beginPath();x.arc(FX+56,top+BH*.68+i*58,10,0,7);x.fill();x.stroke()}x.restore();x.lineWidth=13;x.strokeStyle=INK;x.stroke(bp)}
  // ---- Hut ----
  {const k=BW/850;const hp=SP?W(FX,top):[FX,top];x.save();x.translate(hp[0]+jig,hp[1]);if(SP)x.rotate(-LEAN*.35);x.scale(k,k);drawBlobHat(x,c.hat,0,0,850,L);x.restore()}
  // Schweißtropfen
  if(s.sweat!=null){const sx2=FX+w2*.62,sy=top+BH*.15+Math.min(s.sweat,40)*4;x.fillStyle='#8fd3ff';x.strokeStyle=INK;x.lineWidth=6;
    x.beginPath();x.moveTo(sx2,sy-40);x.quadraticCurveTo(sx2+28,sy+4,sx2,sy+16);x.quadraticCurveTo(sx2-28,sy+4,sx2,sy-40);x.fill();x.stroke();x.fillStyle='#fff';x.beginPath();x.arc(sx2-7,sy+2,5,0,7);x.fill()}
  // ---- Arme + Requisit ----
  const ay=top+BH*(T?.5:.66);let shL=[FX-hw(ay)+(T?6:14),ay],shR=[FX+hw(ay)-(T?6:14),ay];if(SP){shL=W(...shL);shR=W(...shR)}
  let P=s.pose||POSES.stand;if(T&&P===POSES.stand)P={armL:POSES.hip.armL,armR:POSES.stand.armR};const AS=(c.armScale||1)*1.22;
  const aL=P.armL.map(p=>[shL[0]+p[0]*AS,shL[1]+p[1]*AS]),aR=P.armR.map(p=>[shR[0]+p[0]*AS,shR[1]+p[1]*AS]);
  const PS=c.propScale||1.3;
  const prop=()=>{if(!s.prop)return;x.save();const m=[(aL[2][0]+aR[2][0])/2,(aL[2][1]+aR[2][1])/2];const piv=['paper','secret','receiver','eagle','letter','crate','telegram','plan','sign4x','notice'].includes(s.prop)?m:aR[2];
    x.translate(piv[0],piv[1]);x.scale(PS,PS);x.translate(-piv[0],-piv[1]);drawProp(x,s.prop,aL[2],aR[2],s.propRot||0,s);x.restore()};
  if(s.propBehind)prop();
  if(s.halo){x.strokeStyle=s.halo;x.lineWidth=LIMB+14;x.lineCap='round';for(const a of [aL,aR]){x.beginPath();x.moveTo(...a[0]);x.quadraticCurveTo(...a[1],...a[2]);x.stroke()}
    x.fillStyle=s.halo;for(const a of [aL,aR]){x.beginPath();x.arc(a[2][0],a[2][1],31,0,7);x.fill()}}
  const AW=T?13:LIMB;if(T){for(const a of [aL,aR])brush(x,qpts(a[0],a[1],a[2]),u=>AW*(1.35-.6*u))}else{bez(x,aL[0],aL[1],aL[2],AW);bez(x,aR[0],aR[1],aR[2],AW)}
  if(!s.propBehind)prop();
  if(T){for(const [a,sd] of [[aL,-1],[aR,1]]){const h=a[2];x.fillStyle=INK;x.beginPath();x.ellipse(h[0],h[1]+4,BW*.05,BW*.055,0,0,7);x.fill();x.beginPath();x.ellipse(h[0]-sd*BW*.04,h[1]-BW*.01,BW*.022,BW*.03,-sd*.5,0,7);x.fill()}}else{dot(x,aL[2],24);dot(x,aR[2],24)}
  if(s.thumb){x.lineWidth=13;x.strokeStyle=INK;x.beginPath();x.moveTo(aR[2][0],aR[2][1]);x.lineTo(aR[2][0],aR[2][1]-46);x.stroke()}
}

export function drawBlobFace(x,f,cx,cy,BW,c,K){
  if(c.style==='target')return drawTargetFace(x,f,cx,cy,BW,c,K);
  const T=c.style==='target';const r=BW*(T?.128:.112), ex=BW*(T?.158:.152), look=f.look||0, e=f.eyes||'dot', b=f.brows||'flat';
  const lid=c.lid||c.color;
  // Schnauze (Pavian) unter den Augen
  let my=cy+r*1.75;
  if(c.muzzle){const mz=new Path2D();mz.ellipse(cx,cy+r*1.75,BW*.2,r*1.25,0,0,7);x.fillStyle=c.muzzle;x.fill(mz);x.lineWidth=10;x.strokeStyle=INK;x.stroke(mz);
    x.fillStyle=INK;for(const sd of [-1,1]){x.beginPath();x.ellipse(cx+sd*20,cy+r*1.25,9,13,sd*.3,0,7);x.fill()}my=cy+r*2.3}
  if((c.extras||{}).blush){x.fillStyle='rgba(239,90,120,.35)';for(const sd of [-1,1]){x.beginPath();x.ellipse(cx+sd*ex*1.55,cy+r*1.2,40,20,0,0,7);x.fill()}}
  for(const sd of [-1,1]){const ox=cx+sd*ex, oy=cy;
    if(e==='happy'){x.strokeStyle=INK;x.lineWidth=14;x.lineCap='round';x.beginPath();x.arc(ox,oy+r*.35,r*.6,Math.PI*1.12,Math.PI*1.88);x.stroke();continue}
    if(e==='sleep'){x.strokeStyle=INK;x.lineWidth=12;x.lineCap='round';x.beginPath();x.arc(ox,oy-r*.1,r*.55,Math.PI*.15,Math.PI*.85);x.stroke();continue}
    if(e==='squint'){x.strokeStyle=INK;x.lineWidth=13;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(ox-r*.55*sd,oy-r*.5);x.lineTo(ox+r*.45*sd,oy);x.lineTo(ox-r*.55*sd,oy+r*.5);x.stroke();continue}
    const big=e==='wide'?1.18:1;const rx=r*.92*big,ry=r*1.06*big;
    const ep=new Path2D();ep.ellipse(ox,oy,rx,ry,0,0,7);x.fillStyle=T?'#faf3ea':'#fff';x.fill(ep);
    // Pupille
    let px=ox+look*r*.35,py=oy+r*.05;if(e==='side')px=ox+(f.sideDir||1)*r*.45;
    if(T){px=ox+look*r*.3+sd*r*.1;py=oy-r*.2;if(e==='side')px=ox+(f.sideDir||1)*r*.42}const pr=e==='wide'?r*(T?.32:.2):r*(T?.44:.3);x.fillStyle=INK;x.beginPath();x.arc(px,py,pr,0,7);x.fill();if(!T){x.fillStyle='#fff';x.beginPath();x.arc(px-pr*.35,py-pr*.4,pr*.33,0,7);x.fill()}
    // Lider (Gefühl): smug = halb zu; angry = innen schräg; worried = außen schräg
    x.save();x.clip(ep);x.fillStyle=lid;
    if(e==='smug'){x.fillRect(ox-rx,oy-ry,rx*2,ry*.95)}
    if(b==='angry'&&e!=='wide'&&!T){x.beginPath();x.moveTo(ox-sd*rx*1.2,oy-ry*1.2);x.lineTo(ox+sd*rx*1.2,oy-ry*1.2);x.lineTo(ox+sd*rx*1.2,oy-ry*.05);x.lineTo(ox-sd*rx*1.2,oy-ry*.75);x.closePath();x.fill()}
    if(b==='worried'&&e!=='wide'&&!T){x.beginPath();x.moveTo(ox-sd*rx*1.2,oy-ry*1.2);x.lineTo(ox+sd*rx*1.2,oy-ry*1.2);x.lineTo(ox+sd*rx*1.2,oy-ry*.8);x.lineTo(ox-sd*rx*1.2,oy-ry*.3);x.closePath();x.fill()}
    x.restore();
    x.strokeStyle=INK;x.lineWidth=T?12:10;x.stroke(ep);
    if(e==='smug'){x.lineWidth=11;x.beginPath();x.moveTo(ox-rx,oy-ry*.05);x.lineTo(ox+rx,oy-ry*.05);x.stroke()}}
  // Brauen: dick, abgerundet
  x.strokeStyle=INK;x.lineCap='round';x.lineWidth=BW*(T?.05:.034);
  for(const sd of [-1,1]){const bx=cx+sd*ex, by=cy-r*(T?1.38:1.42), l=r*(T?1.0:.95);const k=BW/850;x.beginPath();
    if(b==='flat'){x.moveTo(bx-l,by);x.lineTo(bx+l,by)}
    else if(b==='raised'){x.moveTo(bx-l,by-10*k);x.quadraticCurveTo(bx,by-48*k,bx+l,by-10*k)}
    else if(b==='worried'){x.moveTo(bx-l*sd,by-30*k);x.lineTo(bx+l*sd,by+12*k)}
    else if(b==='angry'){x.moveTo(bx-l*sd,by+30*k);x.lineTo(bx+l*sd,by-22*k)}
    else if(b==='oneup'){if(sd>0){x.moveTo(bx-l,by-30*k);x.quadraticCurveTo(bx,by-60*k,bx+l,by-34*k)}else{x.moveTo(bx-l,by+6*k);x.lineTo(bx+l,by+6*k)}}
    x.stroke()}
  // Mund (gleiche Formen wie die Strichmännchen, größer)
  x.save();x.translate(cx,my);x.scale(BW/460,BW/460);K.drawMouth(x,f.mouth||'line',0);x.restore();
  if((c.extras||{}).glasses){x.strokeStyle=INK;x.lineWidth=9;for(const sd of [-1,1]){x.beginPath();x.arc(cx+sd*ex,cy,r*1.22,0,7);x.stroke()}
    x.beginPath();x.moveTo(cx-ex+r*1.22,cy-6);x.quadraticCurveTo(cx,cy-24,cx+ex-r*1.22,cy-6);x.stroke();
    x.fillStyle='rgba(200,230,255,.16)';for(const sd of [-1,1]){x.beginPath();x.arc(cx+sd*ex,cy,r*1.18,0,7);x.fill()}}
  if((c.extras||{}).mustache){x.fillStyle=c.extras.mustache;x.strokeStyle=INK;x.lineWidth=7;const yy=my-r*.55;x.save();x.translate(cx,yy);x.scale(BW/850,BW/850);x.translate(-cx,-yy);x.beginPath();x.moveTo(cx,yy);x.bezierCurveTo(cx+50,yy-14,cx+120,yy-4,cx+130,yy+24);x.bezierCurveTo(cx+80,yy+22,cx+40,yy+20,cx,yy+14);
    x.bezierCurveTo(cx-40,yy+20,cx-80,yy+22,cx-130,yy+24);x.bezierCurveTo(cx-120,yy-4,cx-50,yy-14,cx,yy);x.fill();x.stroke();x.restore()}
}

// Gesicht im Zielbild-Stil: immer runde Augen mit großen schwarzen Pupillen (nach oben), dicke schräge Balken-Brauen, kleiner dünner Mund.
function drawTargetFace(x,f,cx,cy,BW,c,K){
  let rx=BW*.17,ry=BW*.158;const ex=BW*.19,e=f.eyes||'dot';if(K.geo){const E=K.geo.eyes;rx=(E[0][2]+E[1][2])/2*1.04;ry=(E[0][3]+E[1][3])/2*1.04}let b=f.brows||'flat';const look=f.look||0;
  const map={flat:'det',raised:'raised',worried:'worried',angry:'angry',oneup:'oneup'};b=map[b]||'det';if(e==='happy'&&b==='det')b='raised';
  const k=BW/850;
  const G=K.geo;
  for(const sd of [-1,1]){let ox=cx+sd*ex,oy=cy+(sd<0?BW*.012:0);let erx=rx,ery=ry;if(G){const g=G.eyes[sd<0?0:1];ox=g[0];oy=g[1]}const big=(e==='wide'?1.12:1);const sq=e==='squint'?.62:1;
    const ep=new Path2D();ep.ellipse(ox,oy,erx*big,ery*big*sq,sd*.08,0,7);x.save();x.translate(BW*.004,BW*.008);x.fillStyle=INK;x.fill(ep);x.restore();x.save();x.translate(-1.5,-1.5);x.lineWidth=6;x.strokeStyle=INK;x.stroke(ep);x.restore();x.fillStyle='#fbf6ec';x.fill(ep);
    x.save();x.clip(ep);x.fillStyle='rgba(120,110,90,.18)';x.beginPath();x.ellipse(ox,oy+ry*.9,rx*1.2,ry*.5,0,0,7);x.fill();
    let px=ox+rx*(.22+look*.3),py=oy-ry*.18;if(e==='side')px=ox+(f.sideDir||1)*rx*.45;
    const pw=rx*(e==='wide'?.28:.37),ph=ry*(e==='wide'?.4:.52);x.fillStyle=INK;x.beginPath();x.ellipse(px,py,pw,ph,0,0,7);x.fill();
    if(e==='smug'||e==='sleep'){x.fillStyle=c.color;x.fillRect(ox-rx*1.3,oy-ry*1.3,rx*2.6,ry*(e==='sleep'?2.2:1.25))}
    x.restore();x.strokeStyle=INK;x.lineWidth=4;x.stroke(ep);
    if(e==='smug'||e==='sleep'){x.lineWidth=8;x.beginPath();x.moveTo(ox-rx,oy+ry*(e==='sleep'?.9:-.05));x.lineTo(ox+rx,oy+ry*(e==='sleep'?.9:-.05));x.stroke()}}
  // Brauen: dicke Pinselstriche (Mitte dick, Enden spitz zulaufend)
  const BWd=BW*.058;
  for(const sd of [-1,1]){let bx=cx+sd*(ex+rx*.08),by=cy-ry*.92,l=rx*.95;if(G){const g=G.eyes[sd<0?0:1];bx=g[0]+sd*rx*.08;by=g[1]-ry*.95}let p0,p1,pc;
    if(b==='det'){p0=[bx-l*sd*.9,by+ry*.38];p1=[bx+l*sd,by-ry*.18]}
    else if(b==='angry'){p0=[bx-l*sd*.95,by+ry*.5];p1=[bx+l*sd,by-ry*.2]}
    else if(b==='raised'){p0=[bx-l,by-ry*.25];p1=[bx+l,by-ry*.25];pc=[bx,by-ry*.75]}
    else if(b==='worried'){p0=[bx-l*sd,by-ry*.4];p1=[bx+l*sd,by+ry*.1]}
    else if(b==='oneup'){if(sd>0){p0=[bx-l,by-ry*.35];p1=[bx+l,by-ry*.4];pc=[bx,by-ry*.85]}else{p0=[bx-l,by+ry*.2];p1=[bx+l,by+ry*.05]}}
    pc=pc||[(p0[0]+p1[0])/2,(p0[1]+p1[1])/2-ry*.06];
    brush(x,qpts(p0,pc,p1),u=>BWd*(.45+.75*Math.sin(Math.PI*Math.min(1,.15+u*.85))))}
  // Mund: klein, dünn
  const my=G&&G.mouth?G.mouth[1]:cy+ry*1.22;const mo=f.mouth||'line';
  x.save();x.translate(G&&G.mouth?G.mouth[0]:cx+BW*.02,my);x.scale(BW/720,BW/720);
  if(mo==='line'){x.lineWidth=8;x.strokeStyle=INK;x.lineCap='round';x.beginPath();x.moveTo(-34,10);x.quadraticCurveTo(0,-14,34,10);x.stroke()}
  else K.drawMouth(x,mo,0);x.restore();
  if((c.extras||{}).mustache){x.fillStyle=c.extras.mustache;x.strokeStyle=INK;x.lineWidth=6;const yy=my-ry*.55;x.save();x.translate(cx,yy);x.scale(k,k);x.translate(-cx,-yy);x.beginPath();x.moveTo(cx,yy);x.bezierCurveTo(cx+50,yy-14,cx+120,yy-4,cx+130,yy+24);x.bezierCurveTo(cx+80,yy+22,cx+40,yy+20,cx,yy+14);
    x.bezierCurveTo(cx-40,yy+20,cx-80,yy+22,cx-130,yy+24);x.bezierCurveTo(cx-120,yy-4,cx-50,yy-14,cx,yy);x.fill();x.stroke();x.restore()}
}

function drawBlobHat(x,h,cx,top,BW,L){if(!h)return;x.strokeStyle=INK;x.lineWidth=8;const col=h.color||'#3b3f47',w=BW*.33;x.lineJoin='round';
  // weicher Verlauf wie beim gemalten Körper (Licht von links oben), statt flacher Farbe
  const HG=x.createLinearGradient(cx-w*1.5,top-220,cx+w*1.5,top+50);HG.addColorStop(0,mix(col,'#ffffff',.28));HG.addColorStop(.5,col);HG.addColorStop(1,shade(col,.62));
  const shine=(y,ww)=>{x.fillStyle='rgba(255,255,255,.22)';x.beginPath();x.ellipse(cx+ww*.3*L,y,ww*.35,9,-.1,0,7);x.fill()};
  if(h.type==='cap'){ // Bahner-Mütze: flache Krone, Band, Schirm, Abzeichen
    const y=top+58;x.fillStyle=HG;x.beginPath();x.moveTo(cx-w*1.05,y);x.lineTo(cx-w*1.2,y-120);x.quadraticCurveTo(cx,y-170,cx+w*1.2,y-120);x.lineTo(cx+w*1.05,y);x.closePath();x.fill();x.stroke();
    x.fillStyle=h.band||'#231a17';x.fillRect(cx-w*1.05,y-44,w*2.1,40);x.strokeRect(cx-w*1.05,y-44,w*2.1,40);
    x.fillStyle=shade(col,.6);x.beginPath();x.ellipse(cx+(h.peak||0)*w*.6,y+6,w*1.0,24,0,0,Math.PI);x.fill();x.stroke();
    x.fillStyle='#e6c04a';x.beginPath();x.arc(cx,y-80,24,0,7);x.fill();x.stroke();shine(y-130,w)}
  else if(h.type==='beanie'){ // College-Mütze: Halbkugel mit Segmenten, kleiner Schirm, Knopf
    const y=top+70;x.fillStyle=HG;x.beginPath();x.moveTo(cx-w*1.15,y);x.bezierCurveTo(cx-w*1.15,y-190,cx+w*1.15,y-190,cx+w*1.15,y);x.closePath();x.fill();x.stroke();
    x.strokeStyle=h.band||'#f4efe6';x.lineWidth=14;for(const k of [-.5,0,.5]){x.beginPath();x.moveTo(cx+k*w*2.1,y-6);x.quadraticCurveTo(cx+k*w*.9,y-120,cx,y-142);x.stroke()}
    x.strokeStyle=INK;x.lineWidth=8;x.fillStyle=shade(col,.65);x.beginPath();x.ellipse(cx+w*.55,y+4,w*.75,20,-.05,0,Math.PI);x.fill();x.stroke();
    x.fillStyle=h.band||'#f4efe6';x.beginPath();x.arc(cx,y-146,22,0,7);x.fill();x.stroke();shine(y-100,w)}
  else if(h.type==='police'){ // Schirmmütze mit hoher Krone und Stern
    const y=top+56;x.fillStyle=HG;x.beginPath();x.moveTo(cx-w*1.0,y);x.lineTo(cx-w*1.45,y-120);x.quadraticCurveTo(cx,y-175,cx+w*1.45,y-120);x.lineTo(cx+w*1.0,y);x.closePath();x.fill();x.stroke();
    x.fillStyle=h.band||'#231a17';x.fillRect(cx-w*1.0,y-40,w*2.0,36);x.strokeRect(cx-w*1.0,y-40,w*2.0,36);
    x.fillStyle=INK;x.beginPath();x.ellipse(cx,y+6,w*1.0,26,0,0,Math.PI);x.fill();
    x.fillStyle='#e6c04a';x.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?14:34;x.lineTo(cx+Math.cos(a)*rr,y-80+Math.sin(a)*rr)}x.closePath();x.fill();x.lineWidth=7;x.stroke();x.lineWidth=8;shine(y-125,w)}
  else if(h.type==='flatcap'){ // Schiebermütze der Arbeiter (1860er): flache, breite Krone, kurzer Schirm nach vorn
    const y=top+52;x.fillStyle=HG;x.beginPath();x.moveTo(cx-w*1.25,y);x.bezierCurveTo(cx-w*1.35,y-95,cx+w*.9,y-120,cx+w*1.55,y-40);x.lineTo(cx+w*1.3,y);x.closePath();x.fill();x.stroke();
    x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=6;x.beginPath();x.moveTo(cx-w*.9,y-60);x.quadraticCurveTo(cx,y-95,cx+w*1.1,y-50);x.stroke();x.strokeStyle=INK;x.lineWidth=8;
    x.fillStyle=shade(col,.6);x.beginPath();x.moveTo(cx+w*.3,y-4);x.quadraticCurveTo(cx+w*1.3,y-22,cx+w*1.75,y+8);x.quadraticCurveTo(cx+w*1.1,y+30,cx+w*.3,y+12);x.closePath();x.fill();x.stroke();
    x.fillStyle=HG;x.beginPath();x.arc(cx+w*.1,y-98,16,0,7);x.fill();x.stroke();shine(y-70,w)}
  else if(h.type==='bowler'){const y=top+46;x.fillStyle=HG;x.beginPath();x.ellipse(cx,y,w*1.45,30,0,0,7);x.fill();x.stroke();
    x.beginPath();x.moveTo(cx-w*.95,y-8);x.bezierCurveTo(cx-w*1.05,y-200,cx+w*1.05,y-200,cx+w*.95,y-8);x.closePath();x.fill();x.stroke();
    x.fillStyle=h.band||'#231a17';x.fillRect(cx-w*.95,y-46,w*1.9,32);shine(y-120,w)}
  else if(h.type==='tophat'){const y=top+46;x.fillStyle=HG;x.beginPath();x.ellipse(cx,y,w*1.4,30,0,0,7);x.fill();x.stroke();
    x.beginPath();x.rect(cx-w*.8,y-250,w*1.6,246);x.fill();x.stroke();x.beginPath();x.ellipse(cx,y-250,w*.8,20,0,0,7);x.fill();x.stroke();
    x.fillStyle=h.band||'#8b2d24';x.fillRect(cx-w*.8,y-60,w*1.6,40);x.strokeRect(cx-w*.8,y-60,w*1.6,40);shine(y-180,w*.6)}
  else if(h.type==='flower'){const y=top+60;x.fillStyle=HG;x.beginPath();x.ellipse(cx,y,w*1.9,44,0,0,7);x.fill();x.stroke();
    x.beginPath();x.moveTo(cx-w*1.0,y-10);x.bezierCurveTo(cx-w*1.0,y-160,cx+w*1.0,y-160,cx+w*1.0,y-10);x.closePath();x.fill();x.stroke();
    x.fillStyle=h.band||'#7d4fc9';x.fillRect(cx-w*1.0,y-52,w*2.0,34);x.strokeRect(cx-w*1.0,y-52,w*2.0,34);
    const fc=h.flower||'#ff6f91';for(let k=0;k<5;k++){const a=k/5*Math.PI*2;x.fillStyle=fc;x.beginPath();x.arc(cx+w*.7+Math.cos(a)*26,y-60+Math.sin(a)*26,22,0,7);x.fill();x.lineWidth=6;x.stroke()}
    x.fillStyle='#ffd24d';x.beginPath();x.arc(cx+w*.7,y-60,16,0,7);x.fill();x.stroke();x.lineWidth=8}
  else if(h.type==='bow'){ // große Haarschleife oben auf dem Körper
    const y=top+30;x.fillStyle=HG;for(const s of [-1,1]){x.beginPath();x.moveTo(cx,y);x.bezierCurveTo(cx+s*w*.5,y-110,cx+s*w*1.15,y-90,cx+s*w*1.05,y-10);x.bezierCurveTo(cx+s*w*1.0,y+60,cx+s*w*.45,y+50,cx,y);x.fill();x.stroke()}
    x.fillStyle=shade(col,.75);x.beginPath();x.ellipse(cx,y,30,34,0,0,7);x.fill();x.stroke();x.fillStyle='rgba(255,255,255,.3)';x.beginPath();x.ellipse(cx-w*.55,y-40,22,10,-.5,0,7);x.fill()}
}
