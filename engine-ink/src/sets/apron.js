// Set: Flughafen-Vorfeld (eigene Gestaltung, keine echten Airline-Logos). Ein Set, vier Looks über state.look:
//  'london' (Nebel, Hangars, Schild LONDON AIRPORT), 'bombay' (Mittagshitze, Palmen, Hitzeflimmern, Schild BOMBAY),
//  'perth' (Nacht, Flutlicht, Schild PERTH), 'air' (Flug über einem Wolkenmeer; Wolken-Shader nach vanta.js "clouds", MIT, umgebaut für eine Himmelskuppel).
// Weitere Zustände: crate (Kiste auf dem Gepäckwagen), flip (0..1 Kiste wird auf den Kopf gedreht), cartX (Wagen-Versatz), planeX (Flugzeug-Versatz in x),
// clock (0..1 Uhrzeiger drehen einen Tag), lid/perth/cod (an die Kiste), land (0..1 Flugzeug setzt auf, nur Perth)
import * as THREE from 'three';
import {box,cyl,sph,at,outline,paint,tex,rng,dabs,grime,signTex,planeWith,glow,noAO,blob} from '../common.js';
import {makeCrate,CR} from './crate.js';
export const CART={x:.6,z:.9,top:.62};

const CLOUD_FS=`uniform float iTime;uniform vec3 skyColor;uniform vec3 cloudColor;uniform vec3 cloudShadowColor;uniform vec3 sunColor;uniform vec3 sunlightColor;varying vec3 vDir;
float hash(float p){p=fract(p*0.011);p*=(p+7.5);p*=(p+p);return fract(p);}
float noise(vec3 x){vec3 p=floor(x);vec3 f=fract(x);f=f*f*(3.0-2.0*f);float n=p.x+p.y*57.0+113.0*p.z;
 return mix(mix(mix(hash(n),hash(n+1.0),f.x),mix(hash(n+57.0),hash(n+58.0),f.x),f.y),mix(mix(hash(n+113.0),hash(n+114.0),f.x),mix(hash(n+170.0),hash(n+171.0),f.x),f.y),f.z);}
float mapC(vec3 p,int oct){vec3 q=p-vec3(0.5,0.01,1.0)*0.35*(iTime+1000.0);float f=0.5*noise(q);q*=2.02;f+=0.25*noise(q);q*=2.03;if(oct>2){f+=0.125*noise(q);q*=2.01;}if(oct>3){f+=0.0625*noise(q);}
 return clamp(1.5-p.y-2.0+1.75*f,0.0,1.0);}
vec3 sundir=normalize(vec3(-1.0,0.25,-1.0));
vec4 integ(vec4 sum,float dif,float den,vec3 bg,float t){vec3 lin=cloudColor*1.4+sunlightColor*dif;vec4 col=vec4(mix(vec3(1.0,0.95,0.8),cloudShadowColor,den),den);col.xyz*=lin;col.xyz=mix(col.xyz,bg,1.0-exp(-0.003*t*t));col.a*=0.4;col.rgb*=col.a;return sum+col*(1.0-sum.a);}
float fbm(vec3 q){float f=0.5*noise(q);q*=2.02;f+=0.25*noise(q);q*=2.03;f+=0.125*noise(q);q*=2.01;f+=0.0625*noise(q);return f;}
void main(){vec3 rd=normalize(vDir);float sun=clamp(dot(sundir,rd),0.0,1.0);
 vec3 bg=mix(vec3(0.98,0.86,0.70),skyColor,smoothstep(-0.05,0.25,rd.y));bg+=0.35*sunColor*pow(sun,12.0);
 vec3 col=bg;
 if(rd.y<-0.015){float t=-1.0/rd.y;vec2 uv=rd.xz*t*0.9+vec2(iTime*0.06,iTime*0.02);
  float d=fbm(vec3(uv,0.7));float d2=fbm(vec3(uv+vec2(0.08,0.05),0.7));
  float cov=smoothstep(0.30,0.44,d);float lit=clamp(0.35+(d-d2)*7.0+(d-0.36)*2.2,0.0,1.0);float rim=0.0;vec3 cc=mix(cloudShadowColor,vec3(1.0,0.97,0.92),lit);cc=mix(cc,sunlightColor,0.18*pow(sun,4.0));
  vec3 under=vec3(0.62,0.70,0.88);
  vec3 c=mix(under,cc,cov);c=mix(c,cloudShadowColor*0.7,rim*0.6);float haze=1.0-exp(-0.012*t*t);col=mix(c,bg,clamp(haze,0.0,1.0));}
 col+=0.12*sunColor*pow(sun,3.0);gl_FragColor=vec4(pow(col,vec3(2.2))*0.55,1.0);}`;

function airliner(){const g=new THREE.Group();const white=paint('#f4f1ea',{seed:901,rough:.4}),teal=paint('#1f8a84',{seed:902,rough:.4}),grey=paint('#9aa0a8',{seed:903,rough:.35,metal:.3}),dark=paint('#3a3f47',{seed:904});
  // Rumpf entlang x, Nase bei +x
  const fus=cyl(.95,.95,15,white,28);fus.rotation.z=Math.PI/2;at(fus,0,2.6,0,0,0,Math.PI/2);g.add(outline(fus,1.015,.85));
  const nose=new THREE.Mesh(new THREE.SphereGeometry(.95,28,16,0,Math.PI*2,0,Math.PI/2),white);nose.scale.set(1,2.0,1);nose.castShadow=true;at(nose,7.5,2.6,0,0,0,-Math.PI/2);g.add(nose);
  const tail=new THREE.Mesh(new THREE.ConeGeometry(.95,3.2,28),white);tail.castShadow=true;at(tail,-9.1,2.75,0,0,0,Math.PI/2);tail.scale.set(1,1,.9);g.add(tail);
  // Zierstreifen + Fensterreihe auf der Kamera-Seite (u=0 zeigt nach +z, kleine u nach oben)
  const bandT=tex(512,2048,(x,w,h)=>{x.fillStyle='#f4f1ea';x.fillRect(0,0,w,h);x.fillStyle='#1f8a84';x.fillRect(0,0,w*.03,h);x.fillRect(w*.985,0,w*.015,h);x.fillStyle='#f2c230';x.fillRect(w*.955,0,w*.03,h);
    x.fillStyle='#2a3a4a';for(let i=4;i<78;i++){x.beginPath();x.roundRect(w*.045,i*26,w*.035,15,4);x.fill()}x.fillStyle='#1f8a84';x.fillRect(w*.47,0,w*.06,h)});
  const band=new THREE.Mesh(new THREE.CylinderGeometry(.955,.955,15.02,40,1,true),new THREE.MeshStandardMaterial({map:bandT,roughness:.4}));at(band,0,2.6,0,0,0,Math.PI/2);g.add(band);
  g.remove(fus);fus.material=paint('#f4f1ea',{seed:901,rough:.4});const fus2=cyl(.94,.94,14.98,white,28);at(fus2,0,2.6,0,0,0,Math.PI/2);g.add(outline(fus2,1.025,.85));
  // Cockpitfenster
  const cw=box(.5,.22,1.4,paint('#2a3a4a',{seed:905,rough:.2}),{bevel:.05});at(cw,7.65,3.05,0,0,0,-.35);g.add(cw);
  // Flügel (gepfeilt) + 4 Triebwerke
  const wingShape=new THREE.Shape();wingShape.moveTo(0,0);wingShape.lineTo(-2.8,7.5);wingShape.lineTo(-4.0,7.5);wingShape.lineTo(-3.4,0);wingShape.closePath();
  for(const s of [-1,1]){const wg=new THREE.Mesh(new THREE.ExtrudeGeometry(wingShape,{depth:.16,bevelEnabled:false}),white);wg.castShadow=wg.receiveShadow=true;at(wg,1.2,2.05,0,0,s>0?Math.PI/2:-Math.PI/2);wg.scale.set(1,1,1);g.add(outline(wg,1.01,.8,{boil:false}));
    for(const k of [2.6,5.0]){const eng=cyl(.34,.3,1.7,grey,18);at(eng,1.2-k*.38+.4,1.55,s*k,0,0,Math.PI/2);g.add(outline(eng,1.04,.85,{boil:false}));const intake=cyl(.26,.26,.04,dark,18);at(intake,1.2-k*.38+1.26,1.55,s*k,0,0,Math.PI/2);g.add(intake);
      const py=box(.6,.5,.12,white,{bevel:.04});at(py,1.2-k*.38+.3,1.85,s*k);g.add(py)}}
  // Leitwerk
  const finS=new THREE.Shape();finS.moveTo(0,0);finS.lineTo(-2.4,3.0);finS.lineTo(-3.4,3.0);finS.lineTo(-3.0,0);finS.closePath();const fin=new THREE.Mesh(new THREE.ExtrudeGeometry(finS,{depth:.14,bevelEnabled:false}),teal);fin.castShadow=true;at(fin,-7.2,3.3,-.07);g.add(outline(fin,1.01,.8,{boil:false}));
  const finT=planeWith(tex(256,256,(x,w,h)=>{x.clearRect(0,0,w,h);x.fillStyle='#f2c230';x.beginPath();x.arc(w/2,h/2,90,0,7);x.fill();x.fillStyle='#1f8a84';x.beginPath();x.moveTo(w*.3,h*.55);x.lineTo(w*.7,h*.4);x.lineTo(w*.55,h*.62);x.closePath();x.fill()}),1.2,1.2,{transparent:true});at(finT,-8.8,4.8,.09);g.add(finT);
  for(const s of [-1,1]){const st=box(2.2,.1,2.8,white,{bevel:.03});at(st,-8.6,3.1,s*1.5,s*.3);g.add(st)}
  // Fahrwerk
  const gear=new THREE.Group();g.add(gear);g.userData.gear=gear;for(const [gx,gz] of [[6,0],[.4,-1.1],[.4,1.1]]){const lg=cyl(.06,.06,1.4,grey,8);at(lg,gx,1.0,gz);gear.add(lg);const wh=cyl(.3,.3,.25,dark,16);at(wh,gx,.3,gz,0,Math.PI/2,0);wh.rotation.x=Math.PI/2;gear.add(wh)}
  // Frachttür (offen) unten am Rumpf
  const door=box(1.5,1.0,.08,white,{bevel:.02});at(door,2.6,2.55,.98,0,-.9,0);door.position.set(2.6,2.2,1.2);gear.add(door);
  const hole=box(1.4,.95,.05,paint('#3a2a20',{seed:906}),{bevel:.01});at(hole,2.6,2.05,.94);gear.add(hole);
  return g}

export function buildApron(scene,origin){
  const G=new THREE.Group();G.position.copy(origin);scene.add(G);const r=rng(9101);
  const ground=new THREE.Group();G.add(ground);
  // Himmel (Kuppel mit 3 Texturen)
  const skyTex=(top,mid,bot)=>tex(1024,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h*.55);g.addColorStop(0,top);g.addColorStop(.7,mid);g.addColorStop(1,bot);x.fillStyle=g;x.fillRect(0,0,w,h);const rr=rng(9102);
    x.globalAlpha=.25;x.fillStyle='#fff';for(let i=0;i<20;i++){x.beginPath();x.ellipse(rr()*w,h*(.12+rr()*.3),80+rr()*120,14+rr()*14,0,0,7);x.fill()}x.globalAlpha=1});
  const SK={london:skyTex('#b8c2d0','#d6dbe2','#e6e6e2'),bombay:skyTex('#4a8fe6','#a8d0ff','#ffe2b0'),perth:skyTex('#0c1238','#2a3470','#6a4a7a')};
  const skyM=new THREE.MeshBasicMaterial({map:SK.london,side:THREE.BackSide,fog:false});const sky=new THREE.Mesh(new THREE.SphereGeometry(90,40,20),skyM);sky.userData.noAO=true;ground.add(sky);
  // Beton mit Fugen, gelben Linien, Flecken
  const conc=tex(2048,2048,(x,w,h)=>{x.fillStyle='#b8b4aa';x.fillRect(0,0,w,h);dabs(x,0,0,w,h,'#b8b4aa',6000,rng(9103),[.04,.09]);x.strokeStyle='rgba(60,55,50,.45)';x.lineWidth=4;
    for(let i=0;i<=16;i++){x.beginPath();x.moveTo(i*w/16,0);x.lineTo(i*w/16,h);x.stroke();x.beginPath();x.moveTo(0,i*h/16);x.lineTo(w,i*h/16);x.stroke()}
    x.strokeStyle='#f2c230';x.lineWidth=22;x.setLineDash([90,60]);x.beginPath();x.moveTo(0,h*.62);x.lineTo(w,h*.62);x.stroke();x.setLineDash([]);x.lineWidth=14;x.beginPath();x.moveTo(w*.3,h);x.quadraticCurveTo(w*.35,h*.7,w*.6,h*.62);x.stroke();
    grime(x,w,h,900,rng(9104),'#5a5448');x.fillStyle='rgba(40,35,30,.25)';for(let i=0;i<30;i++){x.beginPath();x.ellipse(rng(9105+i)()*w,rng(9205+i)()*h,30+rng(9305+i)()*80,20+rng(9405+i)()*40,0,0,7);x.fill()}});
  conc.anisotropy=8;const gm=new THREE.Mesh(new THREE.PlaneGeometry(80,80),new THREE.MeshStandardMaterial({map:conc,roughness:.85}));gm.rotation.x=-Math.PI/2;gm.receiveShadow=true;ground.add(gm);
  // Flugzeug
  const plane=airliner();at(plane,-1.0,0,-9.5);G.add(plane);
  // Förderband-Lader an die Frachttür
  const yel=paint('#f2c230',{seed:9106,rough:.5});const ld=new THREE.Group();const lb=box(3.2,.15,.6,yel,{bevel:.03});lb.rotation.z=.42;lb.position.set(0,1.1,0);ld.add(outline(lb,1.02,.85,{boil:false}));
  const belt=box(3.1,.05,.5,paint('#2a2a2a',{seed:9107}),{bevel:.01});belt.rotation.z=.42;belt.position.set(0,1.2,0);ld.add(belt);const lch=box(1.8,.5,.9,yel,{bevel:.05});lch.position.set(-.6,.4,0);ld.add(lch);
  for(const [wx,wz] of [[-1.2,-.4],[-1.2,.4],[.1,-.4],[.1,.4]]){const w=cyl(.18,.18,.12,paint('#231a17',{seed:9108}),12);w.rotation.x=Math.PI/2;w.position.set(wx,.18,wz);ld.add(w)}at(ld,.6,0,-4.6,-.05);G.add(ld);
  // Gepäckwagen mit der Kiste
  const cart=new THREE.Group();const cb=box(1.9,.1,1.15,paint('#2f6a58',{seed:9109}),{bevel:.02});cb.position.y=.52;cart.add(outline(cb,1.02,.85,{boil:false}));
  for(const [wx,wz] of [[-.7,-.45],[-.7,.45],[.7,-.45],[.7,.45]]){const w=cyl(.17,.17,.1,paint('#231a17',{seed:9110}),14);w.rotation.x=Math.PI/2;w.position.set(wx,.17,wz);cart.add(w)}
  const bar=box(.8,.05,.05,paint('#9aa0a8',{seed:9111,metal:.4}),{bevel:.01});bar.position.set(1.3,.35,0);bar.rotation.z=.3;cart.add(bar);
  for(const sx of [-1,1]){const rail=box(.05,.35,1.15,paint('#2f6a58',{seed:9109}),{bevel:.01});rail.position.set(sx*.93,.72,0);cart.add(rail)}
  const crateP=new THREE.Group();crateP.position.set(0,CART.top-.05+CR.H/2,0);cart.add(crateP);const crate=makeCrate({seed:951});crate.g.position.y=-CR.H/2;crateP.add(crate.g);
  at(cart,CART.x,0,CART.z);G.add(cart);const cs=blob(2.2,1.4,.45);cs.position.set(CART.x,.01,CART.z);G.add(cs);
  // Terminal (links hinten) mit Turm, Schild und Uhr
  const term=new THREE.Group();const tw=paint('#e8e0d0',{seed:9112});const body=box(14,4.2,3,tw,{bevel:.1});body.position.y=2.1;term.add(body);
  const glass=planeWith(tex(1024,256,(x,w,h)=>{x.fillStyle='#3a5a7a';x.fillRect(0,0,w,h);x.strokeStyle='#e8e0d0';x.lineWidth=12;for(let i=0;i<=16;i++){x.beginPath();x.moveTo(i*w/16,0);x.lineTo(i*w/16,h);x.stroke()}x.fillStyle='rgba(255,230,160,.5)';for(let i=0;i<16;i+=2)x.fillRect(i*w/16+8,h*.2,w/16-16,h*.6)}),13,1.3,{emissive:.25});glass.position.set(0,2.6,1.52);term.add(glass);
  const tower=cyl(.8,1,4,tw,16);tower.position.set(4.5,6,0);term.add(tower);const cab=cyl(1.3,1.1,1.2,paint('#2a3a4a',{seed:9113,rough:.2}),16);cab.position.set(4.5,8.6,0);term.add(cab);const cabTop=cyl(1.45,1.45,.2,tw,16);cabTop.position.set(4.5,9.3,0);term.add(cabTop);
  const SG={london:signTex([['LONDON AIRPORT',150,.52,800]],{bg:'#1d2b45',fg:'#f4efe6',w:1600,h:260,accent:'#c9342b',seed:9114}),bombay:signTex([['BOMBAY',170,.52,800]],{bg:'#f4efe6',fg:'#1f8a84',w:1600,h:260,accent:'#ff8a1e',seed:9115}),perth:signTex([['PERTH',170,.52,800]],{bg:'#1d2b45',fg:'#ffd23f',w:1600,h:260,accent:'#2fb5a6',seed:9116})};
  const sign=new THREE.Mesh(new THREE.PlaneGeometry(7,1.15),new THREE.MeshStandardMaterial({map:SG.london,emissive:0xffffff,emissiveMap:SG.london,emissiveIntensity:.25,roughness:.6}));sign.position.set(-1.5,4.75,1.53);term.add(sign);
  const clockT=tex(256,256,(x)=>{x.fillStyle='#f4efe6';x.beginPath();x.arc(128,128,124,0,7);x.fill();x.strokeStyle='#231a17';x.lineWidth=12;x.stroke();x.lineWidth=8;for(let i=0;i<12;i++){const a=i/12*Math.PI*2;x.beginPath();x.moveTo(128+Math.cos(a)*96,128+Math.sin(a)*96);x.lineTo(128+Math.cos(a)*116,128+Math.sin(a)*116);x.stroke()}});
  const clock=new THREE.Mesh(new THREE.CircleGeometry(.75,32),new THREE.MeshStandardMaterial({map:clockT,roughness:.5}));clock.position.set(4.2,3.2,1.53);term.add(clock);
  const hH=box(.07,.45,.02,paint('#231a17',{seed:9117}),{bevel:.005});hH.geometry.translate(0,.2,0);hH.position.set(4.2,3.2,1.56);term.add(hH);const hM=box(.05,.62,.02,paint('#c9342b',{seed:9118}),{bevel:.005});hM.geometry.translate(0,.28,0);hM.position.set(4.2,3.2,1.57);term.add(hM);
  at(term,-9,0,-12);ground.add(term);
  // Kulissen-Ring je Look: Hangars (London), Palmen (Bombay), Lichter (Perth)
  const ringT=(look)=>tex(2048,256,(x,w,h)=>{x.clearRect(0,0,w,h);const rr=rng(9120);
    if(look==='london'){x.fillStyle='rgba(120,130,145,.8)';let xx=0;while(xx<w){const bw=120+rr()*160,bh=60+rr()*80;x.beginPath();x.moveTo(xx,h);x.lineTo(xx,h-bh*.6);x.quadraticCurveTo(xx+bw/2,h-bh*1.2,xx+bw,h-bh*.6);x.lineTo(xx+bw,h);x.fill();xx+=bw+40+rr()*80}}
    if(look==='bombay'){for(let i=0;i<46;i++){const px=rr()*w,ph=90+rr()*120;x.strokeStyle='#5a4a30';x.lineWidth=7;x.beginPath();x.moveTo(px,h);x.quadraticCurveTo(px+10,h-ph*.5,px+(rr()-.5)*30,h-ph);x.stroke();
        x.fillStyle=rr()<.5?'#2f7a3a':'#3d8a45';for(let k=0;k<7;k++){const a=k/7*Math.PI*2;x.beginPath();x.ellipse(px+Math.cos(a)*26,h-ph+Math.sin(a)*10+6,34,9,a,0,7);x.fill()}}
      x.fillStyle='rgba(230,200,150,.7)';x.fillRect(0,h-26,w,26)}
    if(look==='perth'){x.fillStyle='#101530';x.fillRect(0,h-60,w,60);for(let i=0;i<160;i++){x.fillStyle=rr()<.7?'#ffcf6a':'#8fd3ff';x.fillRect(rr()*w,h-20-rr()*40,4,4)}}});
  const RT={london:ringT('london'),bombay:ringT('bombay'),perth:ringT('perth')};Object.values(RT).forEach(t=>{t.wrapS=THREE.RepeatWrapping;t.repeat.set(3,1)});
  const ringM=new THREE.MeshBasicMaterial({map:RT.london,transparent:true,side:THREE.BackSide,fog:false});const ring=new THREE.Mesh(new THREE.CylinderGeometry(60,60,12,64,1,true),ringM);ring.position.y=5.5;ring.userData.noAO=true;ground.add(ring);
  // Flutlichtmasten (Perth), Lampen sichtbar
  const masts=new THREE.Group();for(const [mx,mz] of [[-6,-2],[7,-3]]){const p=cyl(.1,.14,9,paint('#6a6e78',{seed:9121}),8);p.position.set(mx,4.5,mz);masts.add(p);const hd=box(1.4,.5,.3,paint('#3a3f47',{seed:9122}),{bevel:.03});hd.position.set(mx,9,mz);masts.add(hd);
    const gl=box(1.2,.35,.05,glow('#fff1c8',6),{bevel:.01});gl.position.set(mx,8.95,mz+.16);gl.userData.noAO=true;masts.add(gl)}ground.add(masts);
  // Kleinkram: Pylonen, Bremsklötze, Gepäckwagen-Zug, Fässer
  const cone=(x,z)=>{const c=new THREE.Mesh(new THREE.ConeGeometry(.16,.5,12),paint('#ff8a1e',{seed:9123}));c.position.set(x,.25,z);c.castShadow=true;ground.add(c);const st=cyl(.13,.13,.06,paint('#f4efe6',{seed:9124}),12,{cast:false});st.position.set(x,.3,z);ground.add(st)};
  cone(-2.4,1.6);cone(2.8,2.4);cone(-3.6,-1.2);cone(4.4,-.6);
  for(let i=0;i<3;i++){const c2=box(1.6,.5,1.0,paint(['#c9342b','#2f4f7a','#2f6a58'][i],{seed:9125+i}),{bevel:.04});c2.position.set(4.2+i*2.0,.55,.2);ground.add(outline(c2,1.02,.8,{boil:false}));
    for(let k=0;k<3;k++){const bag=box(.45,.3,.25,paint(['#7a4a2a','#f2c230','#5a3a22','#8a5cf0'][(i+k)%4],{seed:9130+i*3+k}),{bevel:.05});bag.position.set(3.7+i*2.0+k*.45,.95,.2+(k%2?.2:-.2));ground.add(bag)}}
  for(let i=0;i<3;i++){const d=cyl(.3,.3,.9,paint('#c9342b',{seed:9140+i}),14);d.position.set(-4.5-i*.65,.45,2.6+(i%2)*.4);ground.add(d)}
  // Hitzeflimmern (Bombay): halbtransparente, wabernde Streifen
  const heat=new THREE.Mesh(new THREE.PlaneGeometry(30,2.4),new THREE.MeshBasicMaterial({map:tex(512,128,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'rgba(255,230,180,0)');g.addColorStop(.6,'rgba(255,230,180,.35)');g.addColorStop(1,'rgba(255,230,180,0)');x.fillStyle=g;x.fillRect(0,0,w,h)}),transparent:true,depthWrite:false}));heat.position.set(0,1.0,-14);heat.userData.noAO=true;G.add(heat);
  // Flug-Modus: Wolkenkuppel
  const cloudU={iTime:{value:0},skyColor:{value:new THREE.Color('#6a9ae8')},cloudColor:{value:new THREE.Color('#c8d0e8')},cloudShadowColor:{value:new THREE.Color('#5a6aa0')},sunColor:{value:new THREE.Color('#ffb060')},sunlightColor:{value:new THREE.Color('#ffc890')}};
  const cloudM=new THREE.ShaderMaterial({uniforms:cloudU,side:THREE.BackSide,depthWrite:false,fog:false,vertexShader:'varying vec3 vDir;void main(){vec4 w=modelMatrix*vec4(position,1.0);vDir=w.xyz-cameraPosition;gl_Position=projectionMatrix*viewMatrix*w;}',fragmentShader:CLOUD_FS});
  const clouds=new THREE.Mesh(new THREE.SphereGeometry(80,32,16),cloudM);clouds.userData.noAO=true;clouds.visible=false;G.add(clouds);
  const LK={london:{fogc:0xd0d6de},bombay:{},perth:{}};
  return {G,origin,outdoor:true,halo:null,
    fog:{'fog-day':[0xd4d9e0,6,34],'hot-noon':[0xf2d8a8,30,120],'blue-hour':[0x2a2a5a,20,90],'golden-hour':[0xe8b080,60,200],day:[0xd4d9e0,8,40],gold:[0xe8b080,60,200]},
    lighting:{'fog-day':{toLight:[.4,.8,.5],center:[0,0,-2],extent:12},'hot-noon':{toLight:[.3,.95,.35],center:[0,0,-2],extent:12},
      'blue-hour':{toLight:[-.5,.6,.6],center:[0,0,-2],extent:12,practicals:[{pos:[-6,8.5,-1.6],color:'#fff1c8',intensity:40,distance:22,decay:1.2},{pos:[7,8.5,-2.6],color:'#fff1c8',intensity:40,distance:22,decay:1.2},{pos:[1,3,3],color:'#ffbe70',intensity:6,distance:8}]},
      'golden-hour':{toLight:[.5,.55,.7],center:[0,2.6,-9.5],extent:12}},
    apply(o,t,preset,cam,lt){const look=o.look||'london';const air=look==='air';ground.visible=!air;clouds.visible=air;heat.visible=look==='bombay';masts.visible=look==='perth';
      if(!air){skyM.map=SK[look];ringM.map=RT[look];sign.material.map=SG[look];sign.material.emissiveMap=SG[look];sign.material.emissiveIntensity=look==='perth'?1.1:.25;}
      ld.visible=!air&&o.loader!==false;cart.visible=!air&&o.crate!==false;cs.visible=cart.visible;
      cart.position.x=CART.x+(o.cartX||0);crateP.rotation.z=(o.flip||0)*Math.PI;crate.set(o);
      plane.position.set(-1.0+(o.planeX||0),(o.planeY||0),-9.5+(o.planeZ||0));plane.rotation.set(o.planeRoll||0,o.planeYaw||0,o.planePitch||0);plane.visible=o.plane!==false;plane.userData.gear.visible=!air;
      const ck=o.clock||0;hM.rotation.z=-ck*Math.PI*2*24;hH.rotation.z=-ck*Math.PI*2*2-1.2;
      heat.material.opacity=.8+.2*Math.sin(t*9);heat.position.y=1.0+Math.sin(t*3)*.05;
      if(air){cloudU.iTime.value=t*1.0+(o.cloudT||0);clouds.position.copy(cam.position).sub(G.position)}}};
}
