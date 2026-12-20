// Set: Daves Badezimmer (Spit, Don't Rinse, Heimat-Set). Dominant: Türkis-Fliesen + Senfgelb oben, Akzent: Orange/Rot (Waschtisch, Badematte) + warme Spiegelleuchte.
// Kamera schaut auf die Rückwand (−z): Waschtisch mit Becken, runder Spiegel, Leuchtleiste, Ablage (Tube, Becher, Sanduhr), Fenster rechts (Abend/Nacht), Duschvorhang links.
// Zustände: night (0..1, Fenster Abend → Nachtblau), swirl (0..1, Strudel im Becken), bigCup (0..1, riesiger Zahnputzbecher vorn auf dem Waschtisch), tube (Text auf dem Etikett)
import * as THREE from 'three';
import {box,cyl,sph,at,outline,paint,tex,rng,planeWith,glow,room,frame} from '../common.js';
export const R={x0:-2.2,x1:2.2,z0:-1.6,z1:3.2,h:2.7};
export const SINK={x:.35,z:-1.25,y:.9};

function tileTex(wM,hM,{a='#2fb5a6',b='#37c2b3',grout='#164a52',s=.15,upper='#e6b24a',split=1.35,P=240}={},seed=1){const r=rng(seed);
  return tex(Math.round(wM*P),Math.round(hM*P),(c,W,H)=>{const S=s*P,ys=H-split*P;
    c.fillStyle=upper;c.fillRect(0,0,W,ys);
    // Tapete oben: Rauten-Muster in dunklerem Senf
    c.strokeStyle='rgba(120,70,10,.8)';c.lineWidth=5;for(let x=-H;x<W+H;x+=56){c.beginPath();c.moveTo(x,0);c.lineTo(x+ys,ys);c.stroke();c.beginPath();c.moveTo(x+ys,0);c.lineTo(x,ys);c.stroke()}
    c.fillStyle='rgba(255,240,190,.8)';for(let x=28;x<W;x+=56)for(let y=28;y<ys;y+=56){c.beginPath();c.arc(x,y,6,0,7);c.fill()}
    for(let y=ys;y<H;y+=S)for(let x=((y-ys)/S%2)*0;x<W;x+=S){c.fillStyle=r()<.5?a:b;c.fillRect(x,y,S,S);c.fillStyle='rgba(255,255,255,.18)';c.fillRect(x+6,y+6,S*.35,6)}
    c.strokeStyle=grout;c.lineWidth=6;for(let y=ys;y<=H;y+=S){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}for(let x=0;x<=W;x+=S){c.beginPath();c.moveTo(x,ys);c.lineTo(x,H);c.stroke()}
    // Abschlussleiste
    c.fillStyle='#e0713a';c.fillRect(0,ys-14,W,20);c.strokeStyle='#1c1614';c.lineWidth=6;c.strokeRect(-4,ys-14,W+8,20)})}

export function buildBath(scene,origin,opts={}){
  const G=new THREE.Group();G.position.copy(origin);scene.add(G);const r=rng(8101);const W=R.x1-R.x0,D=R.z1-R.z0;
  const wm={};const wallMat=k=>wm[k]||(wm[k]=new THREE.MeshStandardMaterial({map:tileTex(k==='B'||k==='F'?W+.3:D,R.h,{},{B:811,L:812,R:813,F:814}[k]),roughness:.6}));
  // Boden: kleine Schachbrettfliesen Creme/Terrakotta mit dunklen Fugen
  const floorMat=new THREE.MeshStandardMaterial({map:tex(1200,1300,(c,w,h)=>{const n=24,s=w/n;for(let i=0;i<n;i++)for(let j=0;j<Math.ceil(h/s);j++){c.fillStyle=(i+j)%2?'#f3e3c3':'#d9603b';c.fillRect(i*s,j*s,s,s)}
      c.strokeStyle='#4a2a1e';c.lineWidth=4;for(let i=0;i<=n;i++){c.beginPath();c.moveTo(i*s,0);c.lineTo(i*s,h);c.stroke()}for(let j=0;j*s<=h;j++){c.beginPath();c.moveTo(0,j*s);c.lineTo(w,j*s);c.stroke()}}),roughness:.7});
  const ceilMat=new THREE.MeshStandardMaterial({color:'#f6efdc',roughness:.95});
  room(G,R,{wallMat,floorMat,ceilMat});
  const ol=(m,s=1.03)=>{G.add(m);outline(m,s,.9,{boil:false});return m};

  // Waschtisch: oranger Unterschrank mit zwei Türen und goldenen Knöpfen, weiße Platte, Becken
  const cab=paint('#e0713a',{seed:815,rough:.55});const cb=box(1.3,.82,.55,cab,{bevel:.03});at(cb,SINK.x,.41,SINK.z);ol(cb,1.02);
  for(const dx of [-.32,.32]){const d=box(.58,.66,.02,paint('#ec8a52',{seed:816}),{bevel:.012});at(d,SINK.x+dx,.42,SINK.z+.285);ol(d,1.03);
    const k=sph(.025,paint('#f2c230',{seed:817,metal:.4}));at(k,SINK.x+dx*(dx<0?.2:.2)-(dx<0?-.18:.18),.5,SINK.z+.31);ol(k,1.12)}
  const top=box(1.42,.06,.62,paint('#fbf7ee',{seed:818,rough:.3}),{bevel:.02});at(top,SINK.x,SINK.y-.03,SINK.z+.01);ol(top,1.015);
  const basin=cyl(.26,.2,.04,paint('#dfe9ef',{seed:819,rough:.2}),32);basin.scale.set(1,1,.7);at(basin,SINK.x,SINK.y+.003,SINK.z+.03);G.add(basin);
  const rim=new THREE.Mesh(new THREE.TorusGeometry(.26,.018,8,40),paint('#ffffff',{seed:820}));rim.rotation.x=-Math.PI/2;rim.scale.set(1,.7,1);rim.position.set(SINK.x,SINK.y+.006,SINK.z+.03);ol(rim,1.08);
  const drain=new THREE.Mesh(new THREE.CircleGeometry(.03,20),paint('#3a3f48',{seed:821}));drain.rotation.x=-Math.PI/2;drain.position.set(SINK.x,SINK.y+.008,SINK.z+.03);G.add(drain);
  // Strudel (Zustand swirl): Spirale aus Wasser
  const swT=tex(512,512,(c,w,h)=>{c.clearRect(0,0,w,h);c.translate(w/2,h/2);const g=c.createRadialGradient(0,0,10,0,0,250);g.addColorStop(0,'rgba(20,90,170,.95)');g.addColorStop(.7,'rgba(70,170,235,.8)');g.addColorStop(1,'rgba(120,210,255,0)');c.fillStyle=g;c.beginPath();c.arc(0,0,250,0,7);c.fill();for(let k=0;k<3;k++){c.strokeStyle=['rgba(90,200,255,.95)','rgba(200,240,255,.95)','rgba(40,140,220,.9)'][k];c.lineWidth=18-k*4;c.beginPath();
      for(let a=0;a<14;a+=.08){const rr=8+a*16;c.lineTo(Math.cos(a+k*2.1)*rr,Math.sin(a+k*2.1)*rr)}c.stroke()}});
  const swirl=new THREE.Mesh(new THREE.PlaneGeometry(.48,.34),new THREE.MeshBasicMaterial({map:swT,transparent:true,depthWrite:false,toneMapped:false}));swirl.rotation.x=-Math.PI/2;swirl.position.set(SINK.x,SINK.y+.026,SINK.z+.03);swirl.userData.noAO=true;G.add(swirl);
  // Wasserhahn (Chrom, Metall ≤ .45)
  const chrome=paint('#c9d3dc',{seed:822,metal:.4,rough:.25});const fb=cyl(.03,.035,.18,chrome,14);at(fb,SINK.x,SINK.y+.09,SINK.z-.22);ol(fb,1.08);
  const sp=box(.04,.04,.16,chrome,{bevel:.015});at(sp,SINK.x,SINK.y+.17,SINK.z-.15);ol(sp,1.08);
  for(const dx of [-.14,.14]){const h=cyl(.03,.03,.05,paint(dx<0?'#e8262b':'#3d86e8',{seed:823}),12);at(h,SINK.x+dx,SINK.y+.03,SINK.z-.22);ol(h,1.1)}

  // Runder Spiegel mit Goldrahmen + Leuchtleiste mit 3 warmen Kugeln
  const mirT=tex(512,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#bfe8f2');g.addColorStop(1,'#6fb6cc');c.fillStyle=g;c.fillRect(0,0,w,h);
    c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=22;c.beginPath();c.moveTo(w*.2,h*.45);c.lineTo(w*.45,h*.2);c.stroke();c.lineWidth=12;c.beginPath();c.moveTo(w*.28,h*.58);c.lineTo(w*.58,h*.28);c.stroke()});
  const mir=new THREE.Mesh(new THREE.CircleGeometry(.42,48),new THREE.MeshStandardMaterial({map:mirT,roughness:.15}));mir.position.set(SINK.x,1.62,R.z0+.03);G.add(mir);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.43,.035,10,56),paint('#d9a536',{seed:824,metal:.35,rough:.35}));ring.position.set(SINK.x,1.62,R.z0+.04);ol(ring,1.06);
  const bar=box(.9,.07,.08,paint('#1c1614',{seed:825}),{bevel:.02});at(bar,SINK.x,2.14,R.z0+.06);G.add(bar);
  const bulbs=[];for(const dx of [-.32,0,.32]){const b=sph(.06,glow('#ffd88a',2.2));b.userData.noAO=true;at(b,SINK.x+dx,2.06,R.z0+.12);G.add(b);bulbs.push(b)}

  // Glasablage unter dem Spiegel: Tube, Zahnputzbecher mit Bürsten, Seife, Flaschen
  const shelf=box(.95,.025,.16,new THREE.MeshStandardMaterial({color:'#bfeaf0',roughness:.1,transparent:true,opacity:.8}),{bevel:.008});at(shelf,SINK.x,1.12,R.z0+.1);ol(shelf,1.02);
  let tubeTxt='';const tubeC=document.createElement('canvas');tubeC.width=512;tubeC.height=200;const tubeT=new THREE.CanvasTexture(tubeC);tubeT.colorSpace=THREE.SRGBColorSpace;
  const drawTube=s=>{const c=tubeC.getContext('2d');c.fillStyle='#ffffff';c.fillRect(0,0,512,200);c.fillStyle='#3d86e8';c.fillRect(0,0,512,46);c.fillStyle='#e8262b';c.fillRect(0,154,512,46);
    c.fillStyle='#1c1614';c.font='800 50px Poppins';c.textAlign='center';c.textBaseline='middle';c.fillText('FLUORIDE',256,82);c.font='800 44px Poppins';c.fillText(s,256,128);tubeT.needsUpdate=true};
  const tube=new THREE.Group();const tb=box(.36,.09,.1,new THREE.MeshStandardMaterial({map:tubeT,roughness:.5}),{bevel:.03});tube.add(tb);
  const cap=cyl(.03,.03,.05,paint('#e8262b',{seed:826}),12);cap.rotation.z=Math.PI/2;cap.position.x=.2;tube.add(cap);at(tube,SINK.x+.5,SINK.y+.045,SINK.z+.05,-.25);G.add(tube);outline(tb,1.04,.9,{boil:false});
  const cup=cyl(.05,.04,.12,paint('#f2c230',{seed:827}),16);at(cup,SINK.x-.25,1.195,R.z0+.1);ol(cup,1.08);
  for(const [dx,col] of [[-.015,'#3fae4f'],[.018,'#ff7aa8']]){const b=cyl(.007,.007,.2,paint(col,{seed:828}),6);at(b,SINK.x-.25+dx,1.27,R.z0+.1,0,0,dx*9);G.add(b)}
  for(const [dx,h,col] of [[.1,.18,'#e8262b'],[.2,.24,'#3d86e8'],[.31,.14,'#ff7aa8']]){const b=cyl(.035,.04,h,paint(col,{seed:829+h*100}),14);at(b,SINK.x+dx,1.125+h/2,R.z0+.1);ol(b,1.06);
    const c2=cyl(.015,.015,.04,paint('#f4f1ea',{seed:832}),8);at(c2,SINK.x+dx,1.125+h+.02,R.z0+.1);G.add(c2)}
  const soap=box(.1,.04,.07,paint('#ff9ec4',{seed:833}),{bevel:.015});at(soap,SINK.x-.52,SINK.y+.02,SINK.z+.15,.3);ol(soap,1.05);
  // Sanduhr-Schild „2 MIN“ an der Wand links neben dem Spiegel
  const hgT=tex(320,420,(c,w,h)=>{c.fillStyle='#fffaf0';c.fillRect(0,0,w,h);c.strokeStyle='#1c1614';c.lineWidth=14;c.strokeRect(7,7,w-14,h-14);
    c.fillStyle='#f2c230';c.beginPath();c.moveTo(80,60);c.lineTo(240,60);c.lineTo(160,180);c.closePath();c.fill();c.stroke();c.beginPath();c.moveTo(160,180);c.lineTo(80,300);c.lineTo(240,300);c.closePath();c.fill();c.stroke();
    c.fillStyle='#1c1614';c.font='800 78px Poppins';c.textAlign='center';c.fillText('2 MIN',w/2,385)});
  const hg=planeWith(hgT,.3,.39);hg.position.set(SINK.x+.72,1.5,R.z0+.02);G.add(hg);

  // Obere Wand: Wandregal mit Pflanzen und Gläsern, gerahmte Bilder (Fisch, Zahn), Hängepflanze
  const shf=paint('#8a5a34',{seed:850,rough:.6});const ws=box(.8,.04,.2,shf,{bevel:.01});at(ws,-1.05,2.02,R.z0+.1);ol(ws,1.02);
  for(const dx of [-.33,.33]){const k=box(.03,.12,.16,shf,{bevel:.008});at(k,-1.05+dx,1.95,R.z0+.08);G.add(k)}
  for(const [dx,h,col] of [[-.28,.16,'#e8262b'],[-.12,.22,'#bfe8f2'],[.05,.12,'#f4f1ea'],[.22,.18,'#7a3fb0']]){const j=cyl(.045,.045,h,paint(col,{seed:851+h*50,rough:.3}),12);at(j,-1.05+dx,2.04+h/2,R.z0+.1);ol(j,1.07)}
  const pp=cyl(.07,.055,.12,paint('#e0713a',{seed:855}),12);at(pp,-.72,2.1,R.z0+.1);ol(pp,1.06);
  for(let i=0;i<6;i++){const lf=sph(.06,paint(i%2?'#2f8a4a':'#3fa85a',{seed:856+i}));lf.scale.set(.6,.25,1.6);at(lf,-.72+Math.cos(i)*.05,2.12-i*.06,R.z0+.13,i,0,.9-i*.3);ol(lf,1.08)}
  frame(G,.32,.26,(c,w,h)=>{c.fillStyle='#7fd0ff';c.fillRect(0,0,w,h);c.fillStyle='#f2c230';c.strokeStyle='#1c1614';c.lineWidth=8;c.beginPath();c.ellipse(w*.45,h*.5,w*.25,h*.22,0,0,7);c.fill();c.stroke();
    c.beginPath();c.moveTo(w*.68,h*.5);c.lineTo(w*.85,h*.3);c.lineTo(w*.85,h*.7);c.closePath();c.fill();c.stroke();c.fillStyle='#1c1614';c.beginPath();c.arc(w*.32,h*.45,8,0,7);c.fill();
    c.strokeStyle='#ffffff';c.lineWidth=5;for(const [bx,by] of [[.15,.25],[.2,.12]]){c.beginPath();c.arc(w*bx,h*by,10,0,7);c.stroke()}},{x:-.45,y:2.2,z:R.z0+.03,frameCol:'#1c1614'});
  frame(G,.26,.32,(c,w,h)=>{c.fillStyle='#ffe7f0';c.fillRect(0,0,w,h);c.fillStyle='#ffffff';c.strokeStyle='#1c1614';c.lineWidth=9;c.beginPath();c.moveTo(w*.2,h*.2);c.quadraticCurveTo(w*.5,h*.05,w*.8,h*.2);
    c.lineTo(w*.75,h*.6);c.lineTo(w*.65,h*.85);c.lineTo(w*.55,h*.55);c.lineTo(w*.45,h*.55);c.lineTo(w*.35,h*.85);c.lineTo(w*.25,h*.6);c.closePath();c.fill();c.stroke();
    c.fillStyle='#1c1614';c.beginPath();c.arc(w*.4,h*.32,6,0,7);c.arc(w*.6,h*.32,6,0,7);c.fill();c.lineWidth=5;c.beginPath();c.arc(w*.5,h*.38,12,.2,2.9);c.stroke()},{x:1.1,y:2.25,z:R.z0+.03,frameCol:'#e8262b'});
  const hp=cyl(.1,.07,.13,paint('#f4f1ea',{seed:862}),14);at(hp,.95,2.3,-.6);ol(hp,1.05);const hc=cyl(.004,.004,.38,paint('#1c1614',{seed:863}),4);at(hc,.95,2.55,-.6);G.add(hc);
  for(let i=0;i<9;i++){const a=i/9*Math.PI*2;const lf=sph(.05,paint(i%3?'#2f8a4a':'#3fa85a',{seed:864+i}));lf.scale.set(.7,.3,1.4);at(lf,.95+Math.cos(a)*.1,2.22-(i%3)*.1,-.6+Math.sin(a)*.1,a,.8,0);ol(lf,1.08)}

  // Fenster rechts in der Rückwand (gemalt): Abend → Nachtblau (Zustand night)
  const winC=document.createElement('canvas');winC.width=400;winC.height=520;const winT=new THREE.CanvasTexture(winC);winT.colorSpace=THREE.SRGBColorSpace;let winN=-1;
  const drawWin=n=>{const c=winC.getContext('2d');const g=c.createLinearGradient(0,0,0,520);const mix=(a,b)=>'#'+new THREE.Color(a).lerp(new THREE.Color(b),n).getHexString();
    g.addColorStop(0,mix('#ff9a5a','#1a2a6c'));g.addColorStop(1,mix('#ffd27a','#3d5aa8'));c.fillStyle=g;c.fillRect(0,0,400,520);
    c.fillStyle=n>.5?'#fff3c4':'#fff0b0';c.beginPath();c.arc(280,120,40,0,7);c.fill();if(n>.5){c.fillStyle=mix('#ff9a5a','#1a2a6c');c.beginPath();c.arc(300,108,36,0,7);c.fill()}
    c.fillStyle=mix('#7a3d6a','#141c3c');for(const [x,y,w2] of [[0,360,120],[110,320,90],[190,380,130],[310,340,90]]){c.fillRect(x,y,w2,200);c.fillStyle=n>.5?'#ffd86a':mix('#7a3d6a','#141c3c');for(let yy=y+20;yy<520;yy+=46)c.fillRect(x+16,yy,16,22);c.fillStyle=mix('#7a3d6a','#141c3c')}
    winT.needsUpdate=true};
  const WX=1.55,WY=1.75;const win=new THREE.Mesh(new THREE.PlaneGeometry(.62,.8),new THREE.MeshBasicMaterial({map:winT,toneMapped:false}));win.position.set(WX,WY,R.z0+.02);win.userData.noAO=true;G.add(win);
  const wf=paint('#f4f1ea',{seed:834,rough:.5});for(const [w2,h2,x,y] of [[.74,.07,WX,WY+.43],[.74,.07,WX,WY-.43],[.07,.86,WX-.34,WY],[.07,.86,WX+.34,WY],[.05,.8,WX,WY]]){const b=box(w2,h2,.08,wf,{bevel:.012});at(b,x,y,R.z0+.04);ol(b,1.03)}
  const sill=box(.86,.05,.18,wf,{bevel:.015});at(sill,WX,WY-.47,R.z0+.09);ol(sill,1.03);
  // Kaktus + Gummiente auf der Fensterbank
  const pot=cyl(.06,.05,.1,paint('#e0713a',{seed:835}),12);at(pot,WX-.22,WY-.4,R.z0+.09);ol(pot,1.06);const cac=cyl(.035,.04,.18,paint('#3f9a52',{seed:836}),10);at(cac,WX-.22,WY-.26,R.z0+.09);ol(cac,1.08);
  const duck=sph(.07,paint('#f2c230',{seed:837}));duck.scale.set(1.2,.9,1);at(duck,WX+.16,WY-.39,R.z0+.09);ol(duck,1.06);const dh=sph(.045,paint('#f2c230',{seed:837}));at(dh,WX+.2,WY-.3,R.z0+.09);ol(dh,1.08);
  const bk=box(.05,.02,.03,paint('#e0713a',{seed:838}),{bevel:.008});at(bk,WX+.25,WY-.3,R.z0+.1);G.add(bk);

  // Handtuchhalter links an der Rückwand mit gestreiftem Handtuch
  const twT=tex(300,500,(c,w,h)=>{c.fillStyle='#fffaf0';c.fillRect(0,0,w,h);for(let y=40;y<h;y+=90){c.fillStyle='#e8262b';c.fillRect(0,y,w,26);c.fillStyle='#2f4f7a';c.fillRect(0,y+34,w,10)}
    c.strokeStyle='rgba(0,0,0,.25)';c.lineWidth=3;for(let x=10;x<w;x+=14){c.beginPath();c.moveTo(x,h-30);c.lineTo(x,h);c.stroke()}});
  const towel=box(.42,.7,.04,new THREE.MeshStandardMaterial({map:twT,roughness:.95}),{bevel:.02});at(towel,-1.05,1.15,R.z0+.08);ol(towel,1.02);
  const rod=cyl(.015,.015,.6,chrome,8);rod.rotation.z=Math.PI/2;at(rod,-1.05,1.52,R.z0+.1,0,0,Math.PI/2);ol(rod,1.1);

  // Duschvorhang links (Längswand), gestreift mit Fischen, an Stange; Duschkopf
  const curT=tex(800,900,(c,w,h)=>{for(let x=0;x<w;x+=80){c.fillStyle=(x/80)%2?'#ffffff':'#ffd23f';c.fillRect(x,0,80,h)}
    c.fillStyle='#2f4f7a';c.strokeStyle='#1c1614';c.lineWidth=6;for(let k=0;k<14;k++){const x=60+((k*173)%680),y=80+((k*257)%760);c.beginPath();c.ellipse(x,y,34,18,0,0,7);c.fill();c.stroke();c.beginPath();c.moveTo(x+30,y);c.lineTo(x+56,y-16);c.lineTo(x+56,y+16);c.closePath();c.fill();c.stroke()}
    c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=5;for(let x=40;x<w;x+=80){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke()}});
  const cur=new THREE.Mesh(new THREE.PlaneGeometry(1.5,1.9,24,1),new THREE.MeshStandardMaterial({map:curT,roughness:.9,side:THREE.DoubleSide}));
  const pa=cur.geometry.attributes.position;for(let i=0;i<pa.count;i++)pa.setZ(i,Math.sin(pa.getX(i)*14)*.05);pa.needsUpdate=true;cur.geometry.computeVertexNormals();
  cur.rotation.y=Math.PI/2;cur.position.set(R.x0+.75,1.2,.05);cur.castShadow=true;G.add(cur);
  const crod=cyl(.015,.015,1.7,chrome,8);crod.rotation.x=Math.PI/2;crod.position.set(R.x0+.75,2.17,.05);ol(crod,1.1);
  const sh=new THREE.Group();const sarm=cyl(.015,.015,.35,chrome,8);sarm.rotation.z=Math.PI/2;sarm.position.x=.17;sh.add(sarm);const head=cyl(.09,.05,.06,chrome,16);head.position.set(.34,-.03,0);sh.add(head);
  sh.position.set(R.x0,2.0,-.45);G.add(sh);outline(head,1.08,.9,{boil:false});

  // Badematte vor dem Waschtisch (gestreift, Fransen)
  const matT=tex(700,400,(c,w,h)=>{c.fillStyle='#e0713a';c.fillRect(0,0,w,h);for(let y=30;y<h;y+=70){c.fillStyle='#fff3d6';c.fillRect(30,y,w-60,22)}c.strokeStyle='#1c1614';c.lineWidth=10;c.strokeRect(20,20,w-40,h-40);
    c.lineWidth=4;for(let x=30;x<w-30;x+=16){c.beginPath();c.moveTo(x,0);c.lineTo(x,20);c.stroke();c.beginPath();c.moveTo(x,h-20);c.lineTo(x,h);c.stroke()}});
  const mat=new THREE.Mesh(new THREE.PlaneGeometry(1.1,.62),new THREE.MeshStandardMaterial({map:matT,roughness:.95}));mat.rotation.x=-Math.PI/2;mat.position.set(SINK.x-.1,.006,-.45);mat.receiveShadow=true;G.add(mat);
  // Vordergrund rechts: Wäschekorb (Korbgeflecht), Hocker mit Handtuchstapel
  const wickT=tex(512,256,(c,w,h)=>{c.fillStyle='#c98a43';c.fillRect(0,0,w,h);c.strokeStyle='#7a4a1e';c.lineWidth=6;for(let y=0;y<h;y+=18){c.beginPath();for(let x=0;x<w;x+=8)c.lineTo(x,y+Math.sin(x/12+y)*5);c.stroke()}
    for(let x=0;x<w;x+=32){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke()}});
  const bask=cyl(.28,.24,.6,new THREE.MeshStandardMaterial({map:wickT,roughness:.9}),24);at(bask,1.55,.3,1.4);ol(bask,1.03);
  const cloth=sph(.22,paint('#3d86e8',{seed:839}));cloth.scale.set(1,.4,1);at(cloth,1.55,.62,1.4);ol(cloth,1.05);
  const stool=cyl(.2,.2,.05,paint('#3d8f4a',{seed:840}),20);at(stool,-1.45,.5,.9);ol(stool,1.05);for(const a of [0,2.1,4.2]){const l=cyl(.02,.02,.5,paint('#1c1614',{seed:841}),6);at(l,-1.45+Math.cos(a)*.14,.25,.9+Math.sin(a)*.14);G.add(l)}
  for(let i=0;i<3;i++){const t=box(.34,.07,.26,paint(['#ff7aa8','#fffaf0','#f2c230'][i],{seed:842+i}),{bevel:.03});at(t,-1.45,.565+i*.072,.9,(r()-.5)*.2);ol(t,1.03)}
  // Tür rechts (Längswand), Spalt offen, Flur warm dahinter
  const door=box(.06,2.0,.85,paint('#f4f1ea',{seed:843}),{bevel:.02});at(door,R.x1-.05,1.0,.25);ol(door,1.01);
  const knob=sph(.03,paint('#d9a536',{seed:844,metal:.35}));at(knob,R.x1-.11,1.0,-.1);ol(knob,1.12);

  // Riesiger Zahnputzbecher (Zustand bigCup) vorn auf dem Waschtisch: Pokal-Größe, randvoll
  const big=new THREE.Group();const bc=cyl(.16,.12,.42,paint('#2fb5a6',{seed:845,rough:.35}),28);bc.position.y=.21;big.add(bc);outline(bc,1.04,.9,{boil:false});
  const water=new THREE.Mesh(new THREE.CircleGeometry(.155,28),new THREE.MeshStandardMaterial({color:'#8fdcff',roughness:.05,emissive:'#3a8fc0',emissiveIntensity:.25}));water.rotation.x=-Math.PI/2;water.position.y=.415;big.add(water);
  const hl=box(.02,.3,.02,paint('#ffffff',{seed:846}),{bevel:.008});hl.position.set(-.11,.22,.1);big.add(hl);
  for(const [dx,dy] of [[-.06,.12],[.07,.25],[0,.32]]){const b=sph(.02,paint('#f2c230',{seed:847}));b.position.set(dx,dy,.15);big.add(b)}
  at(big,SINK.x+.12,SINK.y,SINK.z+.2);G.add(big);

  return {G,R,origin,
    lighting:{'toy-interior':{toLight:[-.35,.75,.55],center:[0,1,-.6],extent:3.6,practicals:[{pos:[SINK.x,2.0,R.z0+.35],color:'#ffcf80',intensity:1.1,distance:3.4}]},
              'day-interior-window':{toLight:[-.35,.75,.55],center:[0,1,-.6],extent:3.6}},
    apply(o,t){const n=o.night??0;if(Math.abs(n-winN)>.01){drawWin(n);winN=n}
      const s=o.swirl||0;swirl.visible=s>0;swirl.rotation.z=-t*9;swirl.material.opacity=Math.min(1,s);swirl.scale.setScalar(.6+.4*s);
      const b=o.bigCup??1;big.visible=b>0;big.scale.setScalar(Math.max(.001,b));
      const tx=o.tube||'1,450 ppm';if(tx!==tubeTxt){drawTube(tx);tubeTxt=tx}}};
}
