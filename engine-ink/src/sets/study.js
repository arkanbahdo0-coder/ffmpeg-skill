// Set: Arbeitszimmer des Botschafters. Dominant: Tannengrün/Holz, Akzent: Rot (Vorhänge) + Gold.
// Zustände über apply(o,t): eagle ('wall'|'desk'|'floor'|'held'), hole (0..1, Putz abgeschlagen), year ('1945'|'1952'), lamp (an/aus), explode, xray, wobble, antGlow
import * as THREE from 'three';
import {box,cyl,sph,at,outline,paint,tex,rng,dabs,grime,inkLine,crack,signTex,planeWith,glow,room,wallTex,planksTex,books,frame,blob,noAO} from '../common.js';
import {makeEagle,makePencil,makeCapsule} from '../eagle.js';
import {godrays,debris,particles,soundRings} from '../fx.js';
export const R={x0:-2.6,x1:2.6,z0:-2.4,z1:2.8,h:3.3};
const WIN={y0:.95,y1:2.85,z0:-1.95,z1:-.35};
export const EAGLE_POS=new THREE.Vector3(0,2.08,R.z0+.06);

export function buildStudy(scene,origin){
  const G=new THREE.Group();G.position.copy(origin);scene.add(G);const r=rng(5151);
  const W=R.x1-R.x0,D=R.z1-R.z0;
  const wmats={};const wm=k=>wmats[k]||(wmats[k]=new THREE.MeshStandardMaterial({map:wallTex(k==='B'||k==='F'?W+.3:D,R.h,{B:31,L:32,R:33,F:34}[k],{top:'#dccb9f',bottom:'#2f5a46',band:1.05,bricks:false,pattern:'damask'}),roughness:.85}));
  const floorMat=new THREE.MeshStandardMaterial({map:planksTex(W,D,35,{base:'#8f5a33',pw:.16}),roughness:.45,metalness:.05});
  const ceilMat=new THREE.MeshStandardMaterial({map:tex(512,512,(x,w,h)=>{x.fillStyle='#e9e2d0';x.fillRect(0,0,w,h);dabs(x,0,0,w,h,'#e9e2d0',300,rng(36))}),roughness:.9});
  room(G,R,{wallMat:wm,floorMat,ceilMat,holes:{R:[{a0:WIN.z0,a1:WIN.z1,y0:WIN.y0,y1:WIN.y1}],L:[{a0:1.2,a1:2.2,y0:0,y1:2.3}]}});
  // Stuckleiste oben
  const cm=paint('#efe6d2',{seed:37,rough:.7});for(const [w,d,x,z,ry] of [[W,.12,0,R.z0+.06,0],[D,.12,R.x0+.06,(R.z0+R.z1)/2,Math.PI/2],[D,.12,R.x1-.06,(R.z0+R.z1)/2,Math.PI/2]]){const b=box(w,.14,d,cm,{bevel:.02});at(b,x,R.h-.07,z,ry);G.add(b)}
  // Fenster rechts: Rahmen, Sprossen, Nachthimmel/Tag dahinter, Vorhänge
  const fr=paint('#efe6d2',{seed:38,rough:.5});const wx=R.x1+.02;
  for(const zz of [WIN.z0,WIN.z1]){const m=box(.22,WIN.y1-WIN.y0+.1,.08,fr,{bevel:.02});at(m,wx,(WIN.y0+WIN.y1)/2,zz);G.add(m)}
  for(const yy of [WIN.y0,WIN.y1,(WIN.y0+WIN.y1)/2]){const m=box(.24,.07,WIN.z1-WIN.z0+.1,fr,{bevel:.015});at(m,wx,yy,(WIN.z0+WIN.z1)/2);G.add(m)}
  {const m=box(.2,WIN.y1-WIN.y0,.05,fr,{bevel:.01});at(m,wx,(WIN.y0+WIN.y1)/2,(WIN.z0+WIN.z1)/2);G.add(m)}
  const skyDay=tex(256,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#9cc4ff');g.addColorStop(1,'#fff3dc');x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='rgba(255,255,255,.7)';x.beginPath();x.ellipse(80,150,70,22,0,0,7);x.fill();x.fillStyle='#8a9bb5';for(let i=0;i<8;i++)x.fillRect(i*34,h-90-((i*53)%60),30,200)});
  const skyNight=tex(256,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0b1030');g.addColorStop(1,'#2a3a6a');x.fillStyle=g;x.fillRect(0,0,w,h);const rr=rng(39);x.fillStyle='#fff';for(let i=0;i<60;i++){x.globalAlpha=.4+rr()*.6;x.fillRect(rr()*w,rr()*h*.6,2,2)}x.globalAlpha=1;
    x.fillStyle='#fff6d8';x.beginPath();x.arc(180,90,26,0,7);x.fill();x.fillStyle='#1a1f36';for(let i=0;i<8;i++)x.fillRect(i*34,h-110-((i*53)%60),30,200);x.fillStyle='#ffcf6a';for(let i=0;i<14;i++)x.fillRect(8+(i*47)%240,h-80+((i*29)%60),8,10)});
  const skyMat=new THREE.MeshBasicMaterial({map:skyDay,color:new THREE.Color(2.2,2.2,2.2)});
  const sky=new THREE.Mesh(new THREE.PlaneGeometry(3.2,2.6),skyMat);sky.position.set(R.x1+.9,1.9,(WIN.z0+WIN.z1)/2);sky.rotation.y=-Math.PI/2;sky.userData.noAO=true;G.add(sky);
  const curt=paint('#9e2a2b',{seed:40,rough:.85});
  for(const [zz,s] of [[WIN.z0-.25,1],[WIN.z1+.25,-1]]){const g=new THREE.PlaneGeometry(.55,R.h-.3,24,1);const p=g.attributes.position;for(let i=0;i<p.count;i++){p.setZ(i,Math.sin(p.getX(i)*30)*.04)}g.computeVertexNormals();
    const m=new THREE.Mesh(g,curt);m.material.side=THREE.DoubleSide;m.castShadow=m.receiveShadow=true;at(m,R.x1-.12,(R.h-.3)/2+.05,zz,-Math.PI/2);G.add(m)}
  const rod=cyl(.025,.025,WIN.z1-WIN.z0+1.3,paint('#c9a14a',{seed:41,metal:.8,rough:.3}),10);rod.rotation.x=Math.PI/2;at(rod,R.x1-.14,R.h-.22,(WIN.z0+WIN.z1)/2,0,Math.PI/2);G.add(rod);
  // Heizkörper
  const rm=paint('#e0d8c6',{seed:42,rough:.45,metal:.3});for(let i=0;i<10;i++){const fin=box(.1,.55,.06,rm,{bevel:.025});at(fin,R.x1-.14,.45,-1.6+i*.085);G.add(fin)}
  // Rückwand: Adler (Held), Bücherregale links/rechts
  const eagle=makeEagle({R:.3});eagle.position.copy(EAGLE_POS);G.add(eagle);
  const nail=cyl(.012,.012,.03,paint('#3b3f47',{seed:43,metal:.7}),8);nail.rotation.x=Math.PI/2;nail.position.set(0,2.4,R.z0+.02);G.add(nail);
  const wood=paint('#5b3620',{seed:44,rough:.6});
  for(const sx of [-1,1]){const cx=sx*1.72;const side=box(1.25,2.7,.36,wood,{bevel:.02});at(side,cx,1.35,R.z0+.18);G.add(side);
    const inner=box(1.13,2.5,.05,paint('#3a2214',{seed:45}),{bevel:.005});at(inner,cx,1.35,R.z0+.025+.03);G.add(inner);
    for(let k=0;k<5;k++){const sh=box(1.15,.04,.33,wood,{bevel:.008});at(sh,cx,.18+k*.5,R.z0+.2);G.add(sh);
      if(k<4)books(G,cx-.54,cx+.54-(k===2?.35:0),.2+k*.5,R.z0+.2,r)}
    // kleine Deko im Regal
    const v=cyl(.05,.07,.16,paint(sx>0?'#2f5fd0':'#c9a14a',{seed:46+sx,rough:.35,metal:sx>0?0:.6}),16);at(v,cx+.38,1.28,R.z0+.2);G.add(v)}
  const globe=new THREE.Group();const gs=sph(.2,new THREE.MeshStandardMaterial({map:tex(512,256,(x,w,h)=>{x.fillStyle='#5a8fb0';x.fillRect(0,0,w,h);const rr=rng(47);x.fillStyle='#d8c48a';for(let i=0;i<14;i++){x.beginPath();x.ellipse(rr()*w,40+rr()*(h-80),20+rr()*50,12+rr()*30,rr()*3,0,7);x.fill()}
    x.strokeStyle='rgba(35,26,23,.4)';x.lineWidth=2;for(let i=1;i<6;i++){x.beginPath();x.moveTo(0,i*h/6);x.lineTo(w,i*h/6);x.stroke()}}),roughness:.5}));gs.position.y=.95;globe.add(outline(gs,1.04,.8,{boil:false}));
  const gst=cyl(.02,.02,.75,paint('#c9a14a',{seed:48,metal:.7,rough:.3}),8);gst.position.y=.4;globe.add(gst);const gb=cyl(.18,.22,.05,wood,20);gb.position.y=.03;globe.add(gb);at(globe,-1.15,0,-1.35);G.add(globe);
  // Schreibtisch mit Requisiten
  const desk=new THREE.Group();const dw=paint('#6b3d22',{seed:49,rough:.5});
  const top=box(1.7,.07,.8,dw,{bevel:.02});at(top,0,.76,0);desk.add(top);
  for(const sx of [-1,1]){const ped=box(.5,.72,.74,dw,{bevel:.02});at(ped,sx*.55,.36,0);desk.add(ped);for(let k=0;k<3;k++){const dr=box(.42,.19,.02,paint('#7a4a2c',{seed:50}),{bevel:.008});at(dr,sx*.55,.14+k*.22,.38);desk.add(dr);
      const kn=sph(.016,paint('#c9a14a',{seed:51,metal:.8,rough:.3}));at(kn,sx*.55,.15+k*.22,.4);desk.add(kn)}}
  const blot=box(.7,.01,.45,paint('#2d5a3e',{seed:52,rough:.9}),{bevel:.003});at(blot,0,.8,.05);desk.add(blot);
  // Bankerlampe (grüner Schirm)
  const lamp=new THREE.Group();const brass=paint('#c9a14a',{seed:53,metal:.8,rough:.3});const lb=cyl(.07,.08,.03,brass,20);lamp.add(lb);const ls=cyl(.012,.012,.3,brass,8);ls.position.y=.16;lamp.add(ls);
  const shadeG=new THREE.CylinderGeometry(.06,.12,.1,24,1,true,0,Math.PI);const shade=new THREE.Mesh(shadeG,new THREE.MeshStandardMaterial({color:0x1f7a4a,roughness:.3,metalness:.2,side:THREE.DoubleSide,emissive:0x0d4a2a,emissiveIntensity:.4}));shade.rotation.z=Math.PI/2;shade.rotation.x=Math.PI/2;shade.position.set(0,.33,0);shade.castShadow=true;lamp.add(shade);
  const bulb=new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,.16,10),glow('#ffe2a8',0));bulb.rotation.z=Math.PI/2;bulb.position.set(0,.31,.02);bulb.userData.noAO=true;lamp.add(bulb);
  at(lamp,-.55,.8,-.18,0);desk.add(lamp);
  const lampLight=new THREE.PointLight(0xffc27a,0,3.6,1.5);lampLight.position.set(-.55,1.05,-.05);desk.add(lampLight);
  // Telefon (Wählscheibe)
  const ph=new THREE.Group();const blk=paint('#231a17',{seed:54,rough:.35});const pb=box(.2,.08,.22,blk,{bevel:.03});pb.position.y=.04;ph.add(pb);
  const dial=cyl(.06,.06,.01,paint('#e8e2d6',{seed:55}),20);dial.rotation.x=-.5;dial.position.set(0,.08,.07);ph.add(dial);const hs=box(.26,.05,.06,blk,{bevel:.02});hs.position.set(0,.12,-.02);ph.add(hs);
  at(ph,.55,.8,-.15,-.3);desk.add(outline(ph,1.04,.8,{boil:false}));
  // Papiere, Tintenfass, Namensschild, Ablage
  const paper=paint('#fbf8ef',{seed:56,rough:.9,grm:.1});
  for(let i=0;i<4;i++){const p=box(.22,.004,.3,paper,{bevel:.001});at(p,.12+i*.03,.81+i*.004,.08,.2-i*.15);desk.add(p)}
  const stack=box(.28,.1,.22,paper,{bevel:.008});at(stack,.6,.85,.15,.1);desk.add(stack);
  const ink=cyl(.035,.04,.05,paint('#1d2b45',{seed:57,rough:.2}),14);at(ink,-.2,.83,-.2);desk.add(ink);const pen=cyl(.004,.004,.18,paint('#c9a14a',{seed:58,metal:.7}),6);at(pen,-.18,.9,-.2,0,0,.5);desk.add(pen);
  const npl=planeWith(signTex([['AMBASSADOR',150,.52]],{bg:'#2a1a10',fg:'#e6c04a',w:900,h:200,accent:null,seed:59}),.36,.08);const nb=box(.38,.1,.04,paint('#2a1a10',{seed:60}),{bevel:.01});at(nb,0,.84,.3,0,-.35);desk.add(nb);at(npl,0,.85,.322,0,-.35);desk.add(npl);
  const pencil=makePencil();pencil.position.set(.2,.81,.26);pencil.rotation.y=.3;desk.add(pencil);pencil.visible=false;
  const cap2w=new THREE.Group(),cap2=makeCapsule();cap2.scale.setScalar(1.4);cap2.rotation.x=-Math.PI/2.6;cap2w.add(cap2);cap2w.position.set(.17,.81+.034,.17);cap2w.rotation.y=.3-Math.PI/2;desk.add(cap2w);cap2.visible=false;
  at(desk,0,0,-1.2);G.add(desk);
  // Sessel hinter dem Tisch, zwei Besucherstühle
  const leather=paint('#5a2a1e',{seed:61,rough:.5});
  const chair=new THREE.Group();const cs=box(.6,.12,.55,leather,{bevel:.05});cs.position.y=.5;chair.add(cs);const cb=box(.62,.8,.14,leather,{bevel:.06});cb.position.set(0,.92,-.24);chair.add(cb);
  for(const sx of [-1,1]){const arm=box(.1,.22,.5,leather,{bevel:.04});arm.position.set(sx*.3,.65,0);chair.add(arm)}const cst=cyl(.03,.03,.4,paint('#231a17',{seed:62}),8);cst.position.y=.24;chair.add(cst);
  at(chair,0,0,-1.95);G.add(chair);
  for(const sx of [-1,1]){const vc=new THREE.Group();const s=box(.5,.1,.5,paint('#2d5a3e',{seed:63,rough:.6}),{bevel:.04});s.position.y=.45;vc.add(s);const b=box(.52,.55,.1,paint('#2d5a3e',{seed:63}),{bevel:.04});b.position.set(0,.75,.22);vc.add(b);
    for(const [lx,lz] of [[-.2,-.2],[.2,-.2],[-.2,.2],[.2,.2]]){const l=box(.05,.42,.05,wood,{bevel:.01});l.position.set(lx,.21,lz);vc.add(l)}at(vc,sx*.75,0,-.25,sx*-.35);G.add(vc)}
  // Teppich
  const rug=new THREE.Mesh(new THREE.PlaneGeometry(3.2,2.3),new THREE.MeshStandardMaterial({map:tex(1024,736,(x,w,h)=>{x.fillStyle='#7d2326';x.fillRect(0,0,w,h);const rr=rng(64);dabs(x,0,0,w,h,'#7d2326',500,rr);
    x.strokeStyle='#d8b54a';x.lineWidth=14;x.strokeRect(40,40,w-80,h-80);x.strokeStyle='#1d2b45';x.lineWidth=26;x.strokeRect(80,80,w-160,h-160);
    x.fillStyle='#d8b54a';for(let i=0;i<5;i++)for(let j=0;j<3;j++){x.save();x.translate(220+i*150,200+j*170);x.rotate(.785);x.fillRect(-30,-30,60,60);x.restore()}}),roughness:.95}));
  rug.rotation.x=-Math.PI/2;rug.position.set(0,.005,-.35);rug.receiveShadow=true;G.add(rug);
  // linke Wand: Kamin mit Sims, Uhr, Bild, Tür
  const stone=paint('#cfc3ad',{seed:65,rough:.8});const fp=new THREE.Group();const fb=box(.4,1.15,1.5,stone,{bevel:.03});fb.position.y=.575;fp.add(fb);
  const hole=box(.1,.62,.8,paint('#1a1210',{seed:66}),{bevel:.02,cast:false});hole.position.set(.17,.36,0);fp.add(hole);const mant=box(.5,.08,1.7,paint('#e8dcc4',{seed:67}),{bevel:.02});mant.position.y=1.18;fp.add(mant);
  const fireGlow=new THREE.Mesh(new THREE.PlaneGeometry(.7,.45),glow('#ff8a3a',0));fireGlow.position.set(.225,.3,0);fireGlow.rotation.y=Math.PI/2;fireGlow.userData.noAO=true;fp.add(fireGlow);
  for(const zz of [-.6,.6]){const cand=cyl(.03,.035,.2,paint('#c9a14a',{seed:68,metal:.7}),10);cand.position.set(.05,1.32,zz);fp.add(cand)}
  at(fp,R.x0+.2,0,-.6);G.add(fp);
  const clock=new THREE.Group();const cf=cyl(.18,.18,.05,new THREE.MeshStandardMaterial({map:tex(256,256,(x)=>{x.fillStyle='#fbf6ea';x.fillRect(0,0,256,256);x.strokeStyle='#231a17';x.lineWidth=6;
    for(let i=0;i<12;i++){const a=i/12*Math.PI*2;x.beginPath();x.moveTo(128+Math.sin(a)*96,128-Math.cos(a)*96);x.lineTo(128+Math.sin(a)*112,128-Math.cos(a)*112);x.stroke()}
    x.lineWidth=9;x.beginPath();x.moveTo(128,128);x.lineTo(170,100);x.stroke();x.lineWidth=6;x.beginPath();x.moveTo(128,128);x.lineTo(120,40);x.stroke()}),roughness:.4}),40);cf.rotation.z=Math.PI/2;clock.add(outline(cf,1.06,.85,{boil:false}));at(clock,R.x0+.04,2.25,-.6);G.add(clock);
  frame(G,.9,.6,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#f2c48a');g.addColorStop(1,'#7aa0c8');x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='#3d6b45';x.beginPath();x.moveTo(0,h);x.lineTo(w*.3,h*.45);x.lineTo(w*.55,h*.7);x.lineTo(w*.8,h*.35);x.lineTo(w,h);x.fill();dabs(x,0,0,w,h,'#c09060',200,rng(69))},{x:R.x0+.03,y:1.95,z:.75,ry:Math.PI/2});
  // Tür (geschlossen) in der linken Wandöffnung
  const door=box(.06,2.25,1.0,paint('#6b3d22',{seed:70,rough:.55}),{bevel:.02});at(door,R.x0-.06,1.125,1.7);G.add(door);
  for(const [yy,h] of [[.6,.8],[1.6,.8]]){const pan=box(.03,h,.7,paint('#5b3420',{seed:71}),{bevel:.02});at(pan,R.x0-.01,yy,1.7);G.add(pan)}
  const dk=sph(.035,brass);at(dk,R.x0+.02,1.05,1.32);G.add(dk);
  const dfr=paint('#efe6d2',{seed:72});for(const zz of [1.17,2.23]){const p=box(.1,2.35,.08,dfr,{bevel:.01});at(p,R.x0+.03,1.175,zz);G.add(p)}{const p=box(.1,.1,1.14,dfr,{bevel:.01});at(p,R.x0+.03,2.33,1.7);G.add(p)}
  // Kalender (Jahr wechselt), Garderobe, Beistelltisch mit Karaffe, Schreibmaschine, Pflanze, Papierkorb, Aktenschrank
  const calT={};for(const y of ['1945','1952'])calT[y]=signTex([['JULY',70,.2,800,'#c9342b'],[y,150,.55,800,'#231a17'],['· · · · · · ·',50,.85,700,'#231a17']],{bg:'#fbf8ef',fg:'#231a17',w:400,h:520,accent:null,seed:73});
  const cal=planeWith(calT['1945'],.32,.42);at(cal,R.x0+.02,1.75,-1.85,Math.PI/2);G.add(cal);
  const rack=new THREE.Group();const rp=cyl(.025,.025,1.8,paint('#3b2414',{seed:74}),10);rp.position.y=.9;rack.add(rp);const coat=box(.34,.75,.16,paint('#3b3f47',{seed:75}),{bevel:.07});coat.position.set(0,1.3,.05);rack.add(coat);
  const hat=cyl(.13,.15,.12,paint('#231a17',{seed:76}),20);hat.position.y=1.82;rack.add(hat);const hb=cyl(.2,.2,.01,paint('#231a17',{seed:76}),20);hb.position.y=1.77;rack.add(hb);at(rack,R.x1-.45,0,2.2);G.add(rack);
  const st=new THREE.Group();const stt=box(.6,.05,.45,wood,{bevel:.01});stt.position.y=.68;st.add(stt);for(const [lx,lz] of [[-.25,-.18],[.25,-.18],[-.25,.18],[.25,.18]]){const l=box(.04,.66,.04,wood,{bevel:.01});l.position.set(lx,.33,lz);st.add(l)}
  const tray=cyl(.2,.2,.015,brass,24);tray.position.y=.71;st.add(tray);const dec=new THREE.Mesh(new THREE.SphereGeometry(.08,16,12),new THREE.MeshStandardMaterial({color:0xb5652a,roughness:.05,metalness:.1,transparent:true,opacity:.75}));dec.position.y=.8;st.add(dec);
  for(const gx of [-.12,.12]){const gl=cyl(.03,.025,.07,new THREE.MeshStandardMaterial({color:0xdfe8f0,roughness:.05,transparent:true,opacity:.5}),12);gl.position.set(gx,.75,.08);st.add(gl)}
  at(st,R.x1-.5,0,.4,-Math.PI/2);G.add(st);
  const tw=new THREE.Group();const twb=box(.34,.12,.3,paint('#2b2b2b',{seed:77,rough:.4,metal:.3}),{bevel:.03});twb.position.y=.06;tw.add(twb);for(let i=0;i<12;i++){const k=cyl(.012,.012,.01,paint('#e8e2d6',{seed:78}),8);k.position.set(-.12+(i%6)*.048,.125,.08-Math.floor(i/6)*.05);tw.add(k)}
  at(tw,R.x1-.5,.71,1.3,-Math.PI/2);G.add(tw);
  const pot=cyl(.17,.13,.32,paint('#b5652a',{seed:79,rough:.7}),18);at(pot,-1.95,.16,1.9);G.add(outline(pot,1.04,.8,{boil:false}));
  for(let i=0;i<9;i++){const l=new THREE.Mesh(new THREE.SphereGeometry(.16,10,8),paint(i%2?'#3d7a45':'#2f6a3a',{seed:80+i%2}));l.scale.set(1,.55,.8);l.castShadow=true;at(l,-1.95+Math.sin(i*2.1)*.18,.55+i*.1,1.9+Math.cos(i*2.1)*.18,i,0,.5);G.add(l)}
  const bin=cyl(.14,.12,.3,paint('#3b2414',{seed:81}),18,{open:true});bin.material.side=THREE.DoubleSide;at(bin,.95,.15,-1.75);G.add(bin);
  const fc=box(.5,1.3,.55,paint('#7c8b7a',{seed:82,rough:.55,metal:.25}),{bevel:.03});at(fc,1.9,.65,1.0,-Math.PI/2);G.add(fc);
  for(let d=0;d<4;d++){const dr=box(.45,.27,.03,paint('#7c8b7a',{seed:83}),{bevel:.01});at(dr,1.9-.28,.18+d*.31,1.0,-Math.PI/2);G.add(dr)}
  // Mauerloch (Putz ab, Ziegel sichtbar) hinter dem Adler + Trümmer
  const holeT=tex(512,512,(x,w,h)=>{const rr=rng(84);x.clearRect(0,0,w,h);x.save();x.beginPath();for(let i=0;i<=24;i++){const a=i/24*Math.PI*2,rad=w*.42*(.75+rr()*.3);x.lineTo(w/2+Math.cos(a)*rad,h/2+Math.sin(a)*rad*.9)}x.closePath();x.clip();
    x.fillStyle='#4a2a1c';x.fillRect(0,0,w,h);const bw=90,bh=42;for(let row=0;row*bh<h;row++)for(let c=-1;c*bw<w;c++){x.fillStyle=['#a8553a','#b5603f','#93462f'][(row+c+3)%3];x.fillRect(c*bw+(row%2?bw/2:0)+4,row*bh+4,bw-8,bh-8)}
    dabs(x,0,0,w,h,'#9a4a32',200,rr);x.restore();x.strokeStyle='#e8dcc4';x.lineWidth=14;x.beginPath();for(let i=0;i<=24;i++){const a=i/24*Math.PI*2;const rr2=rng(84);x.lineTo(w/2+Math.cos(a)*w*.43,h/2+Math.sin(a)*w*.38)}x.stroke()});
  const holeM=new THREE.Mesh(new THREE.PlaneGeometry(1.0,1.0),new THREE.MeshStandardMaterial({map:holeT,transparent:true,alphaTest:.3,roughness:.9}));holeM.position.set(0,1.95,R.z0+.012);holeM.receiveShadow=true;G.add(holeM);holeM.visible=false;
  const deb=debris(G,{origin:new THREE.Vector3(0,1.9,R.z0+.15),n:30,seed:85});
  const pile=new THREE.Group();{const rr=rng(86);for(let i=0;i<22;i++){const b=box(.12,.06,.07,paint(['#a8553a','#b5603f','#e8dcc4'][i%3],{seed:87+i%3}),{bevel:.01});at(b,(rr()-.5)*.9,.03+(i>14?.06:0),R.z0+.25+rr()*.5,rr()*3);pile.add(b)}}
  G.add(pile);pile.visible=false;
  // Tag-Lichtstrahl durchs Fenster + Raumstaub
  const toSun=new THREE.Vector3(1,.74,-.35).normalize();
  const corners=[[WIN.z0,WIN.y0],[WIN.z1,WIN.y0],[WIN.z1,WIN.y1],[WIN.z0,WIN.y1]].map(([z,y])=>new THREE.Vector3(R.x1,y,z));
  const rays=godrays(G,corners,toSun.clone().negate(),{opacity:.1});
  const raysN=godrays(G,corners,new THREE.Vector3(-1,-.55,.15).normalize(),{opacity:.12,col:[.55,.65,1],dust:200,seed:88});
  const dust=particles(G,{min:new THREE.Vector3(-2.2,.3,-2.3),max:new THREE.Vector3(2.2,2.9,-.8),n:140,size:.007,color:[1.2,1.1,.9],opacity:.5,seed:89});
  const rings=soundRings(G,{n:5});
  return {G,R,origin,eagle,pencil,toSun,
    lighting:{'day-interior-window':{toLight:[1,.74,-.35],center:[0,1,-.8],extent:3.6},
      'night-lamp':{toLight:[1,.55,-.15],center:[0,1,-.8],extent:3.6,practicals:[{pos:[-.55,1.15,-1.15],color:'#ffc27a',intensity:4.5,distance:4.5},{pos:[R.x0+.6,.4,-.6],color:'#ff8a3a',intensity:1.2,distance:3}]}},
    apply(o,t,preset,cam,lt){const night=preset!=='day-interior-window';skyMat.map=night?skyNight:skyDay;skyMat.color.setScalar(night?1.6:2.2);
      rays.mesh.visible=rays.pts.visible=!night;raysN.mesh.visible=raysN.pts.visible=night;
      bulb.material.emissiveIntensity=night||o.lamp?7:0;fireGlow.material.emissiveIntensity=night?2.5:0;
      cal.material.map=calT[o.year||'1945'];
      const st=o.eagle||'wall';eagle.visible=st!=='held'&&st!=='none';
      if(st==='wall'){eagle.position.copy(EAGLE_POS);eagle.position.y-=o.eagleDrop||0;eagle.rotation.set(0,0,o.eagleTilt||0)}
      else if(st==='floor'){eagle.position.set(.85,.31,R.z0+.25);eagle.rotation.set(-.12,0,0)}
      else if(st==='desk'){eagle.position.set(0,.835,-1.15);eagle.rotation.set(-Math.PI/2,0,0)}
      else if(st==='hover'){eagle.position.set(0,1.35,-1.15);eagle.rotation.set(-.2,0,0)}
      eagle.userData.update({explode:o.explode||0,xray:o.xray||0,wobble:o.wobble||0,antGlow:o.antGlow||0,t});
      holeM.visible=(o.hole||0)>0;holeM.scale.setScalar(Math.max(.01,o.hole||0));pile.visible=(o.hole||0)>=1;
      deb.update(o.debrisT!=null?o.debrisT:-1);pencil.visible=!!o.pencil;cap2.visible=!!o.capsule;cap2.userData.antGlow(o.capGlow||0);
      if(o.rings){const f=new THREE.Vector3(...o.rings).add(origin),to=EAGLE_POS.clone().add(origin);rings.update(lt,f,to,cam)}else rings.update(-1);
      rays.update(t);raysN.update(t);dust.update(t)}};
}
