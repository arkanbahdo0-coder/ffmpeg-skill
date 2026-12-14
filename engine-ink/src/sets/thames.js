// Set: London 1968 an der Themse, eigene Gestaltung. Die alte London Bridge im Nebel, Ufermauern mit Laternen und Geländer,
// Häuserzeilen und eine ferne Kuppel, Lastkahn, Pegellatte am Pfeiler. Dunkle Vordergrundobjekte (Laterne, Poller, Geländer)
// statt Nebel-Overlays (PLAYBOOK Repo-Tests).
// Zustände: sink (m), gauge 0..1 (Marke wandert nach unten), traffic (bool), skin 0..1 (Abbau von oben), numbers, crane (bool),
//   barge 0..1 (Ladung auf dem Kahn), pallets (bool)
import * as THREE from 'three';
import {box,cyl,sph,at,outline,paint,tex,rng,dabs,jit,noAO,signTex,planeWith,glow} from '../common.js';
import {makeBridge,LB,ARCH,PIERS,stoneTex} from './lbridge.js';
export const TH={waterY:.35,bankX:LB.L/2-.6,quayY:1.6};

function brickTex(seed,base){const r=rng(seed);return tex(512,512,(x,w,h)=>{x.fillStyle=base;x.fillRect(0,0,w,h);const bh=16,bw=44;
  for(let y=0;y<h;y+=bh)for(let xx=-(y/bh%2)*bw/2;xx<w;xx+=bw){x.fillStyle=jit(base,r,.12);x.fillRect(xx+1,y+1,bw-2,bh-2)}
  x.strokeStyle='rgba(30,22,18,.35)';x.lineWidth=1.5;for(let y=0;y<h;y+=bh){x.beginPath();x.moveTo(0,y);x.lineTo(w,y);x.stroke()}},{repeat:[1,1]})}
function facadeTex(seed,base,floors,cols){const r=rng(seed);return tex(cols*96,floors*128,(x,w,h)=>{x.fillStyle=base;x.fillRect(0,0,w,h);dabs(x,0,0,w,h,base,200,r,[.05,.12]);
  for(let f=0;f<floors;f++)for(let c=0;c<cols;c++){const X=c*96+22,Y=f*128+26;x.fillStyle='#e8e0cc';x.fillRect(X-6,Y-6,64,88);
    x.fillStyle=r()<.25?'#f6d28a':'#3a4656';x.fillRect(X,Y,52,76);x.strokeStyle='#231a17';x.lineWidth=4;x.strokeRect(X,Y,52,76);x.beginPath();x.moveTo(X+26,Y);x.lineTo(X+26,Y+76);x.moveTo(X,Y+38);x.lineTo(X+52,Y+38);x.stroke()}
  x.fillStyle='rgba(255,255,255,.25)';for(let f=1;f<floors;f++)x.fillRect(0,f*128-4,w,6);x.strokeStyle='#231a17';x.lineWidth=6;x.strokeRect(3,3,w-6,h-6)})}
function house(G,x,z,w,h,d,seed,col){const r=rng(seed);const floors=Math.max(2,Math.round(h/2.2)),cols=Math.max(2,Math.round(w/1.4));
  const m=new THREE.MeshStandardMaterial({map:facadeTex(seed,col,floors,cols),roughness:.9});const side=new THREE.MeshStandardMaterial({map:brickTex(seed+1,col),roughness:.9});
  const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),[side,side,paint('#5a4a48',{seed}),side,m,m]);b.position.set(x,TH.quayY+h/2,z);b.castShadow=b.receiveShadow=true;G.add(outline(b,1.01,.8,{boil:false}));
  const roof=new THREE.Mesh(new THREE.CylinderGeometry(.01,d*.62,1.2,4,1),paint('#4a4652',{seed:seed+2}));roof.rotation.y=Math.PI/4;roof.scale.set(w/d*1.0,1,1);roof.position.set(x,TH.quayY+h+.6,z);G.add(roof);
  for(let k=0;k<2;k++){const ch=box(.35,.9,.35,paint('#8a4a38',{seed:seed+3}),{bevel:.02});ch.position.set(x-w/3+k*w*.6,TH.quayY+h+.9,z);G.add(ch)}}
function bus(seed){const g=new THREE.Group();const red=paint('#c9342b',{seed,rough:.5}),cream=paint('#f4efe6',{seed:seed+1}),gl=paint('#2b3a4a',{seed:seed+2,rough:.2}),dk=paint('#231a17',{seed:seed+3});
  const body=box(3.0,1.7,1.0,red,{bevel:.12});body.position.y=1.15;g.add(outline(body,1.02,.9,{boil:false}));
  for(const y of [.95,1.65]){const w=box(2.6,.38,1.02,gl,{bevel:.04});w.position.set(.05,y,0);g.add(w)}const band=box(3.02,.12,1.03,cream,{bevel:.02});band.position.y=1.32;g.add(band);
  for(const x of [-1.0,1.0])for(const z of [-.5,.5]){const wh=cyl(.24,.24,.16,dk,14);wh.rotation.x=Math.PI/2;wh.position.set(x,.26,z);g.add(wh)}
  g.traverse(c=>{if(c.isMesh)c.castShadow=true});return g}
function car(seed,col){const g=new THREE.Group();const m=paint(col,{seed,rough:.5}),dk=paint('#231a17',{seed:seed+1}),gl=paint('#2b3a4a',{seed:seed+2,rough:.2});
  const b=box(1.5,.45,.75,m,{bevel:.12});b.position.y=.42;g.add(outline(b,1.03,.9,{boil:false}));const c=box(.8,.35,.7,m,{bevel:.1});c.position.set(-.1,.78,0);g.add(c);const w=box(.82,.22,.72,gl,{bevel:.05});w.position.set(-.1,.8,0);g.add(w);
  for(const x of [-.5,.5])for(const z of [-.36,.36]){const wh=cyl(.16,.16,.1,dk,12);wh.rotation.x=Math.PI/2;wh.position.set(x,.18,z);g.add(wh)}g.traverse(c=>{if(c.isMesh)c.castShadow=true});return g}
function lamp(G,x,z,y,dark=true){const m=paint(dark?'#1e2226':'#2b3a36',{seed:700,metal:.3,rough:.5});const g=new THREE.Group();
  const base=cyl(.16,.22,.5,m,10);base.position.y=.25;g.add(base);const post=cyl(.06,.09,2.6,m,10);post.position.y=1.8;g.add(post);
  const arm=box(.7,.06,.06,m,{bevel:.01});arm.position.set(0,3.0,0);g.add(arm);for(const sd of [-1,1]){const l=box(.22,.32,.22,paint('#f4e6b8',{seed:701,emissive:'#ffd27a',ei:.6}),{bevel:.02});l.position.set(sd*.35,2.78,0);g.add(l)}
  const top=sph(.09,m);top.position.y=3.15;g.add(top);g.traverse(c=>{if(c.isMesh)c.castShadow=true});at(g,x,y,z);G.add(g);return g}
function lattice(G,len,w,mat,axis='y'){const g=new THREE.Group();const N=Math.round(len/w);const ch=new THREE.CylinderGeometry(.03,.03,1,5);const im=new THREE.InstancedMesh(ch,mat,4+N*8);let i=0;
  const m4=new THREE.Matrix4(),q=new THREE.Quaternion(),s=new THREE.Vector3(),p=new THREE.Vector3(),Y=new THREE.Vector3(0,1,0);
  const seg=(a,b)=>{const d=new THREE.Vector3().subVectors(b,a);s.set(1,d.length(),1);q.setFromUnitVectors(Y,d.clone().normalize());p.addVectors(a,b).multiplyScalar(.5);m4.compose(p,q,s);im.setMatrixAt(i++,m4)};
  const C=[[-1,-1],[1,-1],[1,1],[-1,1]].map(c=>[c[0]*w/2,c[1]*w/2]);const V=(t,c)=>axis==='y'?new THREE.Vector3(c[0],t,c[1]):new THREE.Vector3(t,c[0],c[1]);
  for(const c of C)seg(V(0,c),V(len,c));for(let k=0;k<N;k++){const t0=k*w,t1=(k+1)*w;for(let j=0;j<4;j++){const a=C[j],b=C[(j+1)%4];seg(V(t1,a),V(t1,b));seg(k%2?V(t0,a):V(t0,b),k%2?V(t1,b):V(t1,a))}}
  im.count=i;im.castShadow=true;g.add(im);G.add(g);return g}

export function buildThames(scene,origin){
  const G=new THREE.Group();G.position.copy(origin);scene.add(G);const r=rng(9500);
  // Himmel: einfacher Nebel-Verlauf
  const skyT=tex(64,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#9aa6b6');g.addColorStop(.55,'#d4d8dc');g.addColorStop(1,'#e6e2da');x.fillStyle=g;x.fillRect(0,0,w,h)});
  const sk=new THREE.Mesh(new THREE.SphereGeometry(110,32,16),new THREE.MeshBasicMaterial({map:skyT,side:THREE.BackSide,fog:false}));sk.userData.noAO=true;G.add(sk);
  // Fluss
  const wT=tex(512,512,(x,w,h)=>{x.fillStyle='#5f7268';x.fillRect(0,0,w,h);const rr=rng(9501);dabs(x,0,0,w,h,'#5f7268',200,rr);for(let i=0;i<300;i++){x.strokeStyle=`rgba(225,232,228,${.12+rr()*.25})`;x.lineWidth=2+rr()*2;const y=rr()*h,x0=rr()*w;x.beginPath();x.moveTo(x0,y);x.quadraticCurveTo(x0+18,y-5,x0+40,y);x.stroke()}},{repeat:[16,30]});
  const water=new THREE.Mesh(new THREE.PlaneGeometry(LB.L,220),new THREE.MeshStandardMaterial({map:wT,roughness:.35,color:'#e6ece8'}));water.rotation.x=-Math.PI/2;water.position.set(0,TH.waterY,0);water.receiveShadow=true;G.add(water);
  // Ufermauern und Kai beidseits (Brücke läuft entlang x; Ufer bei |x|=L/2)
  const wallMat=new THREE.MeshStandardMaterial({map:tex(512,256,(x,w,h)=>{x.fillStyle='#8a8278';x.fillRect(0,0,w,h);const rr=rng(9502);for(let y=0;y<h;y+=32)for(let xx=-(y/32%2)*40;xx<w;xx+=80){x.fillStyle=jit('#8a8278',rr,.1);x.fillRect(xx+2,y+2,76,28)}
    x.fillStyle='rgba(40,50,40,.45)';x.fillRect(0,h*.72,w,h*.28)},{repeat:[20,1]}),roughness:.9});
  for(const sd of [-1,1]){const quay=new THREE.Mesh(new THREE.BoxGeometry(60,TH.quayY+2.4,220),[wallMat,wallMat,new THREE.MeshStandardMaterial({map:tex(512,512,(x,w,h)=>{const rr=rng(9503);x.fillStyle='#55524e';x.fillRect(0,0,w,h);for(let y=0;y<h;y+=32)for(let xx=-(y/32%2)*24;xx<w;xx+=48){x.fillStyle=jit('#77736c',rr,.12);x.fillRect(xx+2,y+2,44,28)}dabs(x,0,0,w,h,'#77736c',200,rr);x.fillStyle='rgba(40,40,40,.25)';for(let i=0;i<40;i++){x.beginPath();x.ellipse(rr()*w,rr()*h,8+rr()*20,4+rr()*8,0,0,7);x.fill()}},{repeat:[60,180]}),roughness:.9}),wallMat,wallMat,wallMat]);
    quay.position.set(sd*(LB.L/2+30-.4),TH.quayY/2-1.2,0);quay.receiveShadow=true;quay.castShadow=true;G.add(quay);
    // Kai-Geländer (dunkel, Vordergrund) und Poller
    const rail=box(.08,.08,200,paint('#1e2226',{seed:9504,metal:.3}),{bevel:.01});rail.position.set(sd*(LB.L/2-.2),TH.quayY+.95,0);G.add(rail);
    for(let z=-100;z<100;z+=.5){if(Math.abs(z)<LB.W/2+.3)continue;const p=cyl(.025,.025,.95,paint('#1e2226',{seed:9505,metal:.3}),5);p.position.set(sd*(LB.L/2-.2),TH.quayY+.48,z);G.add(p)}
    for(let z=-30;z<30;z+=6){if(Math.abs(z)<4)continue;lamp(G,sd*(LB.L/2+.4),z,TH.quayY)}
    for(let z=-24;z<24;z+=5.5){if(Math.abs(z)<3)continue;const bo=cyl(.14,.18,.5,paint('#1e2226',{seed:9506}),10);bo.position.set(sd*(LB.L/2+1.2),TH.quayY+.25,z+2.2);G.add(bo)}
    // Häuserzeile entlang des Ufers
    for(let k=0;k<9;k++){const z=-34+k*8.5+(r()-.5)*2;if(Math.abs(z)<5)continue;const w=6+r()*2,h=7+r()*6;house(G,sd*(LB.L/2+9+r()*2),z,w,h,6,9510+k+(sd>0?20:0),['#b7a48c','#9c8270','#c6b8a0','#8e7a6e','#a89a8a'][k%5])}
  }
  // ferne Häuser und Kuppel im Dunst (hinter der Brücke, −z)
  for(let k=0;k<18;k++){const x=-45+k*5.4+(r()-.5)*2;const h=6+r()*10;const b=box(4.5,h,4,paint(jit('#8a8c94',r,.1),{seed:9540+k}),{bevel:.05});b.position.set(x,TH.quayY+h/2,-60-r()*15);G.add(b)}
  const dome=sph(5,paint('#8a909a',{seed:9560}));dome.scale.y=.9;dome.position.set(18,TH.quayY+14,-75);G.add(dome);const drum=cyl(4.2,4.4,6,paint('#8a909a',{seed:9561}),20);drum.position.set(18,TH.quayY+10,-75);G.add(drum);
  const lant=cyl(.6,.8,3,paint('#8a909a',{seed:9562}),10);lant.position.set(18,TH.quayY+20,-75);G.add(lant);
  // Brücke
  const BR=makeBridge(G,{core:'#8a7262',seed:9570});
  // Pegellatte am mittleren Pfeiler (Vorderseite)
  const gaugeT=tex(256,1024,(x,w,h)=>{x.fillStyle='#f4efe6';x.fillRect(0,0,w,h);x.fillStyle='#231a17';for(let i=0;i<=20;i++){const y=i*h/20;x.fillRect(0,y-3,i%5===0?w*.6:w*.35,6)}
    x.font='800 64px Poppins';x.textAlign='right';for(let i=0;i<=4;i++)x.fillText(String(4-i),w-14,i*h/4+(i===0?60:i===4?-10:22));x.strokeStyle='#c9342b';x.lineWidth=12;x.strokeRect(6,6,w-12,h-12)});
  const gauge=planeWith(gaugeT,.4,1.6,{rough:.6});gauge.position.set(PIERS[2],TH.waterY+.7,LB.W/2+.92);G.add(gauge);
  const mark=new THREE.Group();const arr=box(.5,.08,.04,paint('#c9342b',{seed:9580,emissive:'#c9342b',ei:.3}),{bevel:.01});mark.add(arr);const tip=new THREE.Mesh(new THREE.ConeGeometry(.1,.2,3),paint('#c9342b',{seed:9580}));tip.rotation.z=Math.PI/2;tip.position.x=-.3;mark.add(tip);G.add(mark);
  const gsign=planeWith(signTex([['1 INCH',110,.34,900,'#231a17'],['EVERY 8 YEARS',70,.74,800,'#c9342b']],{bg:'#f2c230',fg:'#231a17',w:900,h:380,accent:null,seed:9581}),1.3,.55,{emissive:.15});gsign.position.set(PIERS[2]+1.15,TH.waterY+1.2,LB.W/2+.93);G.add(noAO(gsign));
  // Verkehr auf der Brücke (Fahrzeuge fahren in Schlangen, Stoßstange an Stoßstange)
  const VEH=[];const cols=['#2f4f9a','#f2c230','#3d6b45','#7d4fc9','#ff8a3d','#e8e2d4'];
  for(let k=0;k<12;k++){const lane=k%2?-1:1;const v=(k%4===0)?bus(9600+k):car(9600+k,cols[k%cols.length]);v.position.y=LB.D+.06;v.userData={lane,x0:-LB.L/2+k*3.4};if(lane<0)v.rotation.y=Math.PI;G.add(v);VEH.push(v)}
  // Abbau: Kran auf der Brücke, Paletten mit nummerierten Steinen am Kai, Lastkahn
  const crane=new THREE.Group();G.add(crane);const cm=paint('#2b2f36',{seed:9620,metal:.3});const ms=lattice(crane,9,.6,cm);ms.position.set(4,LB.D,0);const jb=lattice(crane,10,.45,cm,'x');jb.position.set(-2,LB.D+9,0);
  const cab=box(.9,.9,.9,paint('#ff8a3d',{seed:9621}),{bevel:.05});cab.position.set(4,LB.D+8.5,0);crane.add(cab);const cable=cyl(.02,.02,6,paint('#231a17',{seed:9622}),4);cable.position.set(-1,LB.D+6,0);crane.add(cable);
  const cl=box(.9,.45,.5,new THREE.MeshStandardMaterial({map:stoneTex('2·14·06',9623),roughness:.85}),{bevel:.02});cl.position.set(-1,LB.D+2.8,0);crane.add(outline(cl,1.03,.9));
  const pals=new THREE.Group();G.add(pals);const codes=['1·01·04','1·02·11','2·06·03','2·07·15','3·10·02','3·11·08','4·05·09','5·01·12'];
  for(let k=0;k<6;k++){const p=new THREE.Group();const base=box(1.2,.14,1.0,paint('#a8783e',{seed:9630}),{bevel:.01});base.position.y=.07;p.add(base);
    for(let j=0;j<4;j++){const s=box(.56,.28,.46,new THREE.MeshStandardMaterial({map:stoneTex(codes[(k*3+j)%codes.length],9640+k*4+j),roughness:.85}),{bevel:.02});s.position.set(j%2?.29:-.29,.28+Math.floor(j/2)*.3,0);p.add(outline(s,1.03,.9,{boil:false}))}
    at(p,LB.L/2+2.2+(k%2)*1.5,TH.quayY,LB.W/2+2+Math.floor(k/2)*1.4,(r()-.5)*.3);p.traverse(c=>{if(c.isMesh)c.castShadow=true});pals.add(p)}
  const barge=new THREE.Group();G.add(barge);const hull=box(7,1.0,2.6,paint('#2e2a2a',{seed:9650}),{bevel:.15});hull.position.y=.3;barge.add(outline(hull,1.02,.9,{boil:false}));
  const deck=box(6.6,.1,2.3,paint('#6b4a2e',{seed:9651}),{bevel:.02});deck.position.y=.82;barge.add(deck);const cargo=[];
  for(let k=0;k<10;k++){const s=box(.6,.3,.5,new THREE.MeshStandardMaterial({map:stoneTex(codes[k%codes.length],9660+k),roughness:.85}),{bevel:.02});s.position.set(-2.6+(k%5)*1.25,1.03,(Math.floor(k/5)-.5)*.9);barge.add(s);cargo.push(s)}
  barge.position.set(PIERS[3]+.3,TH.waterY-.2,LB.W/2+4.2);barge.traverse(c=>{if(c.isMesh)c.castShadow=true});
  return {G,origin,outdoor:true,bridge:BR,
    fog:{'fog-day':[0xd2d4d6,12,70],'golden-hour':[0xe0b090,25,110],day:[0xd2d4d6,12,70],'exterior-sunny':[0xd8dce0,25,110],gold:[0xe0b090,25,110]},
    lighting:{'fog-day':{toLight:[.4,.8,.6],center:[0,2,0],extent:24},'exterior-sunny':{toLight:[.4,.8,.6],center:[0,2,0],extent:24},'golden-hour':{toLight:[.6,.45,.7],center:[0,2,0],extent:24}},
    apply(o,t,preset){BR.set(o,origin.y);wT.offset.set(t*.01,t*.05);
      const g=o.gauge??0;mark.position.set(PIERS[2]-.05,TH.waterY+1.3-g*.5-(o.sink||0),LB.W/2+.96);gauge.position.y=TH.waterY+.7-(o.sink||0);gsign.position.y=TH.waterY+1.2-(o.sink||0);gsign.visible=mark.visible=g>0;
      const tr=o.traffic!==false&&(o.skin??1)>.98;VEH.forEach(v=>{v.visible=tr;const L=LB.L-1.5;let x=v.userData.x0+v.userData.lane*t*(o.jam?.35:1.6);x=((x+L/2)%L+L)%L-L/2;v.position.x=x;v.position.y=LB.D+.06-(o.sink||0);v.position.z=v.userData.lane*.7});
      crane.visible=!!o.crane;pals.visible=!!o.pallets;cable.position.y=LB.D+6;cl.position.y=LB.D+2.8+Math.sin(t*.9)*.3;
      const bl=o.barge??0;barge.visible=o.barge!=null;cargo.forEach((c,i)=>c.visible=i<bl*cargo.length);barge.position.y=TH.waterY-.2-bl*.08+Math.sin(t*1.3)*.03}};
}
