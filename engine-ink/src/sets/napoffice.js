// Set: modernes Großraumbüro (Nappuccino, Heimat-Set). Dominant: Türkis-Wände + Teppichfliesen, Akzent: Rot (Daves Tasse, Stuhl) + warme Schreibtischlampe.
// Fenster in der Rückwand: Nachmittagslicht; Aussicht = opts.bg (KI-Horizont, BG_PROMPTS.md) oder gemalter Platzhalter.
// Zustände: clock (Stunde, Standard 15), zzz (0..1, Zzz-Schild über der Tastatur), screen ('sheet'|'off')
import * as THREE from 'three';
import {makePanel} from '../panel.js';
import {box,cyl,sph,at,outline,paint,tex,rng,dabs,planeWith,glow,room,wallTex,books,frame} from '../common.js';
export const R={x0:-2.6,x1:2.6,z0:-2.0,z1:3.4,h:2.9};
export const DESK={x:0,z:-.15,y:.74};

export function buildNapOffice(scene,origin,opts={}){
  const G=new THREE.Group();G.position.copy(origin);scene.add(G);const r=rng(7101);const W=R.x1-R.x0,D=R.z1-R.z0;
  const wm={};const wallMat=k=>wm[k]||(wm[k]=new THREE.MeshStandardMaterial({map:wallTex(k==='B'||k==='F'?W+.3:D,R.h,{B:711,L:712,R:713,F:714}[k],{top:'#3fb3a8',bottom:'#1f6f78',band:.9,bricks:false,pattern:'stripes',P:220}),roughness:.85}));
  // Teppichfliesen: graublau mit versetzten Fliesenkanten und Flecken
  const floorMat=new THREE.MeshStandardMaterial({map:tex(1400,1400,(c,w,h)=>{const n=10,s=w/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++){c.fillStyle=(i+j)%2?'#4d5f86':'#56698f';c.fillRect(i*s,j*s,s,s);
      c.strokeStyle='rgba(20,24,40,.55)';c.lineWidth=4;c.strokeRect(i*s,j*s,s,s);c.strokeStyle='rgba(255,255,255,.08)';c.lineWidth=3;for(let k=1;k<5;k++){c.beginPath();if((i+j)%2){c.moveTo(i*s,j*s+k*s/5);c.lineTo(i*s+s,j*s+k*s/5)}else{c.moveTo(i*s+k*s/5,j*s);c.lineTo(i*s+k*s/5,j*s+s)}c.stroke()}}
    dabs(c,0,0,w,h,'#4d5f86',500,rng(715))}),roughness:.95});
  const ceilMat=new THREE.MeshStandardMaterial({color:'#efe9dc',roughness:.95});
  const WIN={a0:.35,a1:2.15,y0:1.05,y1:2.45};
  room(G,R,{wallMat,floorMat,ceilMat,holes:{B:[WIN]}});
  // Fenster: Aussicht ganz hinten (nur Himmel/Ferne), Rahmen, Fensterbank
  let outT;if(opts.bg&&opts.bg.url){outT=new THREE.TextureLoader().load(opts.bg.url);outT.colorSpace=THREE.SRGBColorSpace}
  else outT=tex(1024,1400,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h*.62);g.addColorStop(0,'#3d86e8');g.addColorStop(1,'#ffd9a0');c.fillStyle=g;c.fillRect(0,0,w,h);
    c.fillStyle='#f6c36a';c.beginPath();c.arc(w*.25,h*.4,70,0,7);c.fill();
    const bl=[[0,.5,.14],[.12,.38,.12],[.26,.46,.16],[.44,.3,.13],[.6,.42,.15],[.78,.34,.12],[.9,.48,.1]];for(const [x0,y0,bw] of bl){c.fillStyle='#e58a5c';c.fillRect(x0*w,y0*h,bw*w,h);c.strokeStyle='#2a1d1a';c.lineWidth=8;c.strokeRect(x0*w,y0*h,bw*w,h);
      c.fillStyle='#ffe7a6';for(let yy=y0*h+30;yy<h;yy+=60)for(let xx=x0*w+18;xx<(x0+bw)*w-24;xx+=44)c.fillRect(xx,yy,18,26)}
    c.fillStyle='#3d8f4a';c.fillRect(0,h*.82,w,h*.18)});
  const OW=3.6,OH=OW*1672/941;const out=new THREE.Mesh(new THREE.PlaneGeometry(OW,OH),new THREE.MeshBasicMaterial({map:outT,toneMapped:false,fog:false}));out.position.set(1.6,1.75-.42*OH+OH/2,R.z0-2.6);// Dächer (42 % von unten) auf Augenhöhe
  out.userData.noAO=true;G.add(out);
  const fr=paint('#f4f1ea',{seed:716,rough:.5});const wx=(WIN.a0+WIN.a1)/2,ww=WIN.a1-WIN.a0,wh=WIN.y1-WIN.y0;
  for(const y of [WIN.y0,WIN.y1]){const b=box(ww+.12,.08,.16,fr,{bevel:.015});at(b,wx,y,R.z0,0);G.add(outline(b,1.02,.9,{boil:false}))}
  for(const x of [WIN.a0,wx,WIN.a1]){const b=box(.08,wh,.16,fr,{bevel:.015});at(b,x,(WIN.y0+WIN.y1)/2,R.z0);G.add(b)}
  const sill=box(ww+.3,.05,.3,fr,{bevel:.015});at(sill,wx,WIN.y0-.04,R.z0+.12);G.add(outline(sill,1.02,.9,{boil:false}));
  // Kaktus auf der Fensterbank
  const pot2=cyl(.07,.055,.12,paint('#e0713a',{seed:717}),12);at(pot2,wx+.55,WIN.y0+.04,R.z0+.12);G.add(outline(pot2,1.06,.9,{boil:false}));
  const cac=cyl(.04,.045,.22,paint('#3f9a52',{seed:718}),10);at(cac,wx+.55,WIN.y0+.2,R.z0+.12);G.add(outline(cac,1.08,.9,{boil:false}));
  // Lichtfleck vom Fenster am Boden
  const spotT=tex(256,256,(c,w,h)=>{const g=c.createRadialGradient(w/2,h/2,10,w/2,h/2,w/2);g.addColorStop(0,'rgba(255,214,150,.55)');g.addColorStop(1,'rgba(255,214,150,0)');c.fillStyle=g;c.fillRect(0,0,w,h)});
  const spot=new THREE.Mesh(new THREE.PlaneGeometry(2.4,2.0),new THREE.MeshBasicMaterial({map:spotT,transparent:true,depthWrite:false}));spot.rotation.x=-Math.PI/2;spot.position.set(wx-.2,.006,-1.0);spot.userData.noAO=true;G.add(spot);
  // Wanduhr (Nachmittagstief)
  let clockH=-1;const clockC=document.createElement('canvas');clockC.width=clockC.height=512;const clockT=new THREE.CanvasTexture(clockC);clockT.colorSpace=THREE.SRGBColorSpace;
  const drawClock=h=>{const c=clockC.getContext('2d');c.clearRect(0,0,512,512);c.fillStyle='#fffaf0';c.strokeStyle='#1c1614';c.lineWidth=30;c.beginPath();c.arc(256,256,230,0,7);c.fill();c.stroke();
    c.fillStyle='#1c1614';c.font='800 64px Poppins';c.textAlign='center';c.textBaseline='middle';for(const [n,a] of [[12,0],[3,90],[6,180],[9,270]]){const q=(a-90)*Math.PI/180;c.fillText(n,256+Math.cos(q)*165,256+Math.sin(q)*165)}
    c.lineCap='round';const hand=(a,l,w,col)=>{const q=(a-90)*Math.PI/180;c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(256,256);c.lineTo(256+Math.cos(q)*l,256+Math.sin(q)*l);c.stroke()};
    hand((h%12)*30+((h%1)*30),110,26,'#1c1614');hand((h%1)*360,170,16,'#1c1614');c.fillStyle='#e8262b';c.beginPath();c.arc(256,256,18,0,7);c.fill();clockT.needsUpdate=true};
  const clock=new THREE.Mesh(new THREE.CircleGeometry(.26,40),new THREE.MeshStandardMaterial({map:clockT,roughness:.6,transparent:true}));clock.position.set(-1.15,2.3,R.z0+.05);G.add(clock);
  const crim=cyl(.28,.28,.05,paint('#e8262b',{seed:719,rough:.4}),40);crim.rotation.x=Math.PI/2;crim.position.set(-1.15,2.3,R.z0+.01);G.add(crim);
  // Kalender und Poster
  frame(G,.4,.5,(c,w,h)=>{c.fillStyle='#fffaf0';c.fillRect(0,0,w,h);c.fillStyle='#e8262b';c.fillRect(0,0,w,h*.24);c.fillStyle='#fffaf0';c.font=`800 ${h*.13}px Poppins`;c.textAlign='center';c.fillText('MONDAY',w/2,h*.17);
    c.fillStyle='#1c1614';c.font=`800 ${h*.42}px Poppins`;c.fillText('3',w/2,h*.75);c.strokeStyle='#1c1614';c.lineWidth=6;c.strokeRect(3,3,w-6,h-6)},{x:-1.1,y:1.7,z:R.z0+.03,frameCol:'#1c1614'});
  // Regal links hinten mit Ordnern
  const sh=paint('#f4f1ea',{seed:720,rough:.6});const SX=-2.25;
  for(const y of [.02,.55,1.08,1.6]){const b=box(.36,.04,1.3,sh,{bevel:.01});at(b,SX,y,-1.05);G.add(outline(b,1.02,.9,{boil:false}))}
  for(const z of [-1.7,-.4]){const b=box(.36,1.62,.04,sh,{bevel:.01});at(b,SX,.81,z);G.add(b)}
  for(const y of [.06,.59,1.12]){let z=-1.62;while(z<-.5){const w=.07+r()*.03,h=.34+r()*.1;const b=box(.28,h,w,paint(['#e8262b','#2f4f7a','#f2c230','#3d8f4a','#f4f1ea'][Math.floor(r()*5)],{seed:Math.floor(r()*90)}),{bevel:.008});at(b,SX+.02,y+h/2,z+w/2);G.add(outline(b,1.03,.85,{boil:false}));z+=w+.012}}
  // Pflanze rechts hinten (großes Monstera-Blattwerk)
  const pot=cyl(.2,.15,.4,paint('#f4f1ea',{seed:721}),16);at(pot,2.15,.2,-1.55);G.add(outline(pot,1.04,.9,{boil:false}));
  for(let i=0;i<9;i++){const a=i/9*Math.PI*2,l=.35+r()*.25;const lf=sph(.17,paint(i%2?'#2f8a4a':'#3fa85a',{seed:722+i}));lf.scale.set(1,.35,1.6);
    at(lf,2.15+Math.cos(a)*l*.6,.75+r()*.6,-1.55+Math.sin(a)*l*.5,a,.5,0);G.add(outline(lf,1.06,.9,{boil:false}))}
  // Schreibtisch (helles Holz, weiße Beine)
  const wood=paint('#d9a86a',{seed:723,rough:.5});const top=box(1.8,.06,.8,wood,{bevel:.02});at(top,DESK.x,DESK.y-.03,DESK.z);G.add(outline(top,1.012,.95,{boil:false}));
  for(const [dx,dz] of [[-.84,-.34],[.84,-.34],[-.84,.34],[.84,.34]]){const l=box(.05,DESK.y-.06,.05,paint('#f4f1ea',{seed:724}),{bevel:.01});at(l,DESK.x+dx,(DESK.y-.06)/2,DESK.z+dz);G.add(l)}
  // Monitor (zu Dave gedreht), Bildschirm mit Tabelle
  const mon=new THREE.Group();const mb=box(.62,.4,.04,paint('#1c1614',{seed:726,rough:.4}),{bevel:.015});mon.add(mb);
  const scrT=tex(640,400,(c,w,h)=>{c.fillStyle='#eaf4ff';c.fillRect(0,0,w,h);c.fillStyle='#3d86e8';c.fillRect(0,0,w,46);c.strokeStyle='#9ab4d4';c.lineWidth=2;
    for(let y=46;y<h;y+=30){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke()}for(let x=90;x<w;x+=110){c.beginPath();c.moveTo(x,46);c.lineTo(x,h);c.stroke()}
    c.fillStyle='#2f4f7a';for(let y=56;y<h;y+=30)for(let x=100;x<w;x+=110)c.fillRect(x,y,30+((x*y)%60),10)});
  const scr=planeWith(scrT,.56,.34,{emissive:.9});scr.position.z=-.022;scr.rotation.y=Math.PI;mon.add(scr);
  const neck=box(.05,.2,.05,paint('#9aa0ad',{seed:727,metal:.4}),{bevel:.01});neck.position.y=-.27;mon.add(neck);const foot=box(.22,.02,.16,paint('#9aa0ad',{seed:727,metal:.4}),{bevel:.008});foot.position.y=-.37;mon.add(foot);
  mon.position.set(DESK.x-.48,DESK.y+.38,DESK.z-.05);mon.rotation.y=.55+Math.PI;outline(mb,1.02,.95,{boil:false});G.add(mon);
  // Haftzettel an der Monitorrückseite
  for(const [dx,dy,col] of [[-.18,.1,'#f2c230'],[.15,-.06,'#ff7aa8']]){const n=box(.1,.1,.005,paint(col,{seed:728}),{bevel:.002});n.position.set(dx,dy,.024);mon.add(n)}
  // Tastatur, Maus, Papierstapel, Stiftebecher
  const kb=box(.46,.025,.15,paint('#f4f1ea',{seed:729}),{bevel:.008});at(kb,DESK.x+.05,DESK.y+.012,DESK.z-.1,-.08);G.add(outline(kb,1.03,.9,{boil:false}));
  const keyT=tex(460,150,(c,w,h)=>{c.fillStyle='#f4f1ea';c.fillRect(0,0,w,h);c.fillStyle='#c9ccd6';for(let j=0;j<4;j++)for(let i=0;i<14;i++)c.fillRect(8+i*32,10+j*34,26,26)});
  const keys=planeWith(keyT,.44,.13);keys.rotation.x=-Math.PI/2;keys.position.set(0,.014,0);kb.add(keys);
  const mouse=sph(.035,paint('#f4f1ea',{seed:730}));mouse.scale.set(1,.5,1.4);at(mouse,DESK.x+.42,DESK.y+.015,DESK.z-.08);G.add(outline(mouse,1.08,.9,{boil:false}));
  const stack=new THREE.Group();for(let i=0;i<7;i++){const p=box(.28,.012,.36,paint(i%3?'#fffaf0':'#ffe7a6',{seed:731}),{bevel:.002});p.position.set((r()-.5)*.03,i*.014,(r()-.5)*.03);p.rotation.y=(r()-.5)*.15;stack.add(p)}
  at(stack,DESK.x+.62,DESK.y+.01,DESK.z+.05);G.add(stack);
  const pc=cyl(.045,.04,.11,paint('#2f4f7a',{seed:732}),12);at(pc,DESK.x-.62,DESK.y+.055,DESK.z+.05);G.add(outline(pc,1.08,.9,{boil:false}));
  for(const [dx,col] of [[-.015,'#e8262b'],[.015,'#f2c230'],[0,'#3d8f4a']]){const p=cyl(.007,.007,.16,paint(col,{seed:733}),6);at(p,DESK.x-.62+dx,DESK.y+.13,DESK.z+.05,0,dx*8,dx*10);G.add(p)}
  const noteT=tex(400,500,(c,w,h)=>{c.fillStyle='#fff3a8';c.fillRect(0,0,w,h);c.strokeStyle='#d9c46a';c.lineWidth=3;for(let y=120;y<h;y+=60){c.beginPath();c.moveTo(20,y);c.lineTo(w-20,y);c.stroke()}
    c.fillStyle='#1c1614';c.font='800 70px Poppins';c.fillText('TO DO',30,85);c.font='600 52px Poppins';c.fillText('- report',30,175);c.fillText('- emails',30,235);c.fillText('- stay',30,295);c.fillText('  awake',30,355);
    c.strokeStyle='#e8262b';c.lineWidth=10;c.beginPath();c.ellipse(140,330,135,62,-.05,0,7);c.stroke()});
  const note=planeWith(noteT,.24,.3);note.rotation.set(-Math.PI/2,0,.25);note.position.set(DESK.x-.3,DESK.y+.004,DESK.z+.24);G.add(note);
  const ph=box(.09,.012,.17,paint('#1c1614',{seed:740,rough:.3}),{bevel:.006});at(ph,DESK.x+.08,DESK.y+.007,DESK.z+.3,.4);G.add(outline(ph,1.06,.9,{boil:false}));
  const bagT=tex(300,400,(c,w,h)=>{c.fillStyle='#6b3a22';c.fillRect(0,0,w,h);c.fillStyle='#f4e2c0';c.fillRect(20,110,w-40,170);c.fillStyle='#1c1614';c.font='800 62px Poppins';c.textAlign='center';c.fillText('COFFEE',w/2,190);
    c.font='700 40px Poppins';c.fillText('STRONG',w/2,250);c.fillStyle='#e8262b';c.fillRect(0,0,w,40)});
  const bag=box(.16,.24,.09,new THREE.MeshStandardMaterial({map:bagT,roughness:.8}),{bevel:.015});at(bag,DESK.x+.36,DESK.y+.12,DESK.z+.25,-.35);G.add(outline(bag,1.03,.95,{boil:false}));
  // Schreibtischlampe (warme Lichtquelle, im Bild sichtbar)
  const lm=paint('#f2c230',{seed:734,rough:.35,metal:.2});const lb=cyl(.08,.09,.03,lm,16);at(lb,DESK.x+.72,DESK.y+.015,DESK.z-.25);G.add(outline(lb,1.06,.9,{boil:false}));
  const arm1=cyl(.012,.012,.34,lm,6);at(arm1,DESK.x+.7,DESK.y+.17,DESK.z-.28,0,-.25,.15);G.add(arm1);
  const shade=new THREE.Mesh(new THREE.ConeGeometry(.1,.14,18,1,true),lm);shade.material.side=THREE.DoubleSide;at(shade,DESK.x+.64,DESK.y+.36,DESK.z-.4,0,.5,.35);shade.castShadow=true;G.add(shade);
  const bulb=sph(.035,glow('#ffe2a0',1.6));bulb.userData.noAO=true;at(bulb,DESK.x+.62,DESK.y+.31,DESK.z-.42);G.add(bulb);
  // Bürostuhl hinter Dave (rot)
  const chair=new THREE.Group();const red=paint('#e8262b',{seed:735,rough:.5});const seat=box(.5,.08,.48,red,{bevel:.03});seat.position.y=.5;chair.add(seat);
  const back=box(.5,.6,.07,red,{bevel:.03});back.position.set(0,.88,-.24);chair.add(back);const post=cyl(.03,.03,.4,paint('#1c1614',{seed:736}),8);post.position.y=.26;chair.add(post);
  for(let i=0;i<5;i++){const a=i/5*Math.PI*2;const l=box(.3,.03,.04,paint('#1c1614',{seed:736}),{bevel:.01});l.position.set(Math.cos(a)*.15,.05,Math.sin(a)*.15);l.rotation.y=-a;chair.add(l)}
  at(chair,DESK.x+.05,0,DESK.z-.85);G.add(chair);outline(seat,1.03,.9,{boil:false});outline(back,1.03,.9,{boil:false});
  // Nachbartisch rechts (Tiefe): Trennwand, Monitor, Tasse
  const pw=box(1.4,1.1,.06,paint('#2f4f7a',{seed:737,rough:.9}),{bevel:.02});at(pw,1.7,.55,-.95,-.35);G.add(outline(pw,1.01,.9,{boil:false}));
  const m2=box(.5,.32,.04,paint('#1c1614',{seed:738}),{bevel:.015});at(m2,1.8,1.25,-1.2,-.35);G.add(outline(m2,1.02,.9,{boil:false}));
  // Vordergrund: Wasserspender links vorn (angeschnitten)
  const wc=box(.36,1.0,.36,paint('#f4f1ea',{seed:739}),{bevel:.03});at(wc,-1.25,.5,1.25);G.add(outline(wc,1.02,.95,{boil:false}));
  const jug=cyl(.15,.15,.42,new THREE.MeshStandardMaterial({color:'#8fd3ff',transparent:true,opacity:.75,roughness:.1}),18);at(jug,-1.25,1.22,1.25);G.add(outline(jug,1.04,.9,{boil:false}));
  // Zzz-Schild (Text in der Welt, erscheint beim Einschlafen)
  const zT=tex(512,256,(c,w,h)=>{c.clearRect(0,0,w,h);c.font='800 170px Poppins';c.textAlign='center';c.textBaseline='middle';c.lineWidth=22;c.strokeStyle='#1c1614';c.fillStyle='#ffffff';
    c.save();c.translate(w/2,h/2);c.rotate(-.12);c.strokeText('Zzz',0,0);c.fillText('Zzz',0,0);c.restore()});
  const zzz=new THREE.Mesh(new THREE.PlaneGeometry(.5,.25),new THREE.MeshBasicMaterial({map:zT,transparent:true,depthWrite:false,toneMapped:false}));zzz.userData.noAO=true;G.add(zzz);
  // opts.dev: Entwicklerbüro. Wandbildschirm zeigt eine Tür: state game:[[Sekunde,Öffnung 0..1],...], lock:[[Sekunde,0|1],...], dazu panel (src/panel.js) und clock als Liste [[Sekunde,Stunde],...]
  let dev=null;if(opts.dev){mon.visible=false;const cv=document.createElement('canvas');cv.width=700;cv.height=460;const T=new THREE.CanvasTexture(cv);T.colorSpace=THREE.SRGBColorSpace;const fb=box(1.5,1.02,.08,paint('#1c1614',{seed:760,rough:.4}),{bevel:.03});at(fb,-.8,1.6,R.z0+.08);G.add(outline(fb,1.02,1,{boil:false}));
    const sc=new THREE.Mesh(new THREE.PlaneGeometry(1.38,.9),new THREE.MeshBasicMaterial({map:T,toneMapped:false}));sc.position.set(-.8,1.6,R.z0+.125);sc.userData.noAO=true;G.add(sc);
    const P=makePanel(G),kf=(K,t)=>{let i=0;while(i<K.length-1&&K[i+1][0]<=t)i++;const[a,u]=K[i],n=K[i+1];return n&&t>a?u+(n[1]-u)*(t-a)/(n[0]-a):u};let key='';
    dev=(o,lt)=>{const d=o.game?kf(o.game,lt):0,l=o.lock?kf(o.lock,lt)>.5:true,k=d.toFixed(2)+l;P.set(o.panel,lt);if(k===key)return;key=k;const c=cv.getContext('2d');c.fillStyle='#2f9c94';c.fillRect(0,0,700,460);c.strokeStyle='rgba(20,18,40,.35)';c.lineWidth=4;for(let i=0;i<=700;i+=70){c.beginPath();c.moveTo(i,0);c.lineTo(i,380);c.stroke()}for(let i=0;i<=380;i+=70){c.beginPath();c.moveTo(0,i);c.lineTo(700,i);c.stroke()}
      c.fillStyle='#c9b79a';c.fillRect(0,380,700,80);c.fillStyle='#ff8a2e';c.fillRect(230,90,240,292);c.fillStyle='#d98a4e';c.fillRect(256,116,188,266);c.lineWidth=8;c.strokeStyle='#1c1614';const w=188*(1-d*.8);c.beginPath();c.moveTo(256,116);c.lineTo(256+w,116+d*26);c.lineTo(256+w,382-d*18);c.lineTo(256,382);c.closePath();c.fillStyle='#5f7486';c.fill();c.stroke();c.fillStyle='#ffc62e';c.fillRect(256+w*.78,245,w*.14,16);
      c.fillStyle='#241f2c';c.fillRect(300,26,100,54);c.fillStyle=l?'#ff2f3f':'#4dff6a';c.beginPath();c.arc(350,53,20,0,7);c.fill();T.needsUpdate=true}}
  return {G,R,origin,
    lighting:{'toy-interior':{toLight:[.55,.7,-.45],center:[0,1,-.5],extent:3.8,practicals:[{pos:[DESK.x+.62,DESK.y+.3,DESK.z-.42],color:'#ffd59a',intensity:.9,distance:3.0}]},
              'day-interior-window':{toLight:[.55,.7,-.45],center:[0,1,-.5],extent:3.8}},
    apply(o,t,preset,cam,lt){let h=o.clock??15;if(Array.isArray(h)){const[[a,u],[b,v]]=h,k=Math.min(1,Math.max(0,(lt-a)/(b-a)));h=u+(v-u)*k}if(dev)dev(o,lt);if(h!==clockH){drawClock(h);clockH=h}
      const z=o.zzz||0;zzz.visible=z>0;zzz.position.set(DESK.x+.1,DESK.y+.45+z*.25,DESK.z-.35);zzz.scale.setScalar(.4+.6*Math.min(1,z));if(cam)zzz.quaternion.copy(cam.quaternion);
      scr.visible=o.screen!=='off'}};
}
