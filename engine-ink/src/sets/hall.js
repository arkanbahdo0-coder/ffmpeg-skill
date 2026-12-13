// Set: Schulfestsaal 1945 mit Bühne, Vorhang, Banner, Girlanden, Stuhlreihen. Dominant: Bordeaux/Holz, Akzent: Gold.
import * as THREE from 'three';
import {box,cyl,sph,at,outline,paint,tex,rng,dabs,signTex,planeWith,glow,room,wallTex,planksTex,frame,noAO} from '../common.js';
import {particles} from '../fx.js';
export const R={x0:-4,x1:4,z0:-3.2,z1:4,h:4.4};
export const STAGE_Y=.5;
export function buildHall(scene,origin,opts={}){
  const G=new THREE.Group();G.position.copy(origin);scene.add(G);const r=rng(6161);const W=R.x1-R.x0,D=R.z1-R.z0;
  const wm=k=>new THREE.MeshStandardMaterial({map:wallTex(k==='B'||k==='F'?W+.3:D,R.h,{B:91,L:92,R:93,F:94}[k],{top:'#e6d3b0',bottom:'#7a3b2e',band:1.2,bricks:false,pattern:'stripes',P:160}),roughness:.85});
  room(G,R,{wallMat:wm,floorMat:new THREE.MeshStandardMaterial({map:planksTex(W,D,95,{base:'#a06a3c',pw:.18,P:150}),roughness:.5}),ceilMat:paint('#d8ccb4',{seed:96}),
    holes:{}});
  // Bühne
  const wood=paint('#7a4a26',{seed:97,rough:.55});const st=box(6.6,STAGE_Y,2.4,paint('#8a5634',{seed:98,rough:.5}),{bevel:.03});at(st,0,STAGE_Y/2,-2.0);G.add(st);
  const lip=box(6.7,.08,.1,paint('#c9a14a',{seed:99,metal:.6,rough:.35}),{bevel:.02});at(lip,0,STAGE_Y-.04,-.78);G.add(lip);
  for(const sx of [-1,1]){const steps=box(.8,.25,.5,wood,{bevel:.02});at(steps,sx*2.6,.125,-.55);G.add(steps)}
  // Vorhang (Falten) hinten und seitlich, Schabracke
  const cur=new THREE.MeshStandardMaterial({map:tex(512,512,(x,w,h)=>{x.fillStyle='#8e1f2a';x.fillRect(0,0,w,h);dabs(x,0,0,w,h,'#8e1f2a',500,rng(100));for(let i=0;i<24;i++){const g=x.createLinearGradient(i*w/24,0,(i+1)*w/24,0);g.addColorStop(0,'rgba(0,0,0,.35)');g.addColorStop(.5,'rgba(255,200,200,.12)');g.addColorStop(1,'rgba(0,0,0,.35)');x.fillStyle=g;x.fillRect(i*w/24,0,w/24,h)}}),roughness:.85,side:THREE.DoubleSide});
  const cg=new THREE.PlaneGeometry(7.4,R.h-.2,96,1);const cp=cg.attributes.position;for(let i=0;i<cp.count;i++)cp.setZ(i,Math.sin(cp.getX(i)*8.2)*.07);cg.computeVertexNormals();
  const back=new THREE.Mesh(cg,cur);back.receiveShadow=true;at(back,0,(R.h-.2)/2,R.z0+.25);G.add(back);
  for(const sx of [-1,1]){const g=new THREE.PlaneGeometry(1.1,R.h-.3,24,1);const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,Math.sin(p.getX(i)*14)*.08);g.computeVertexNormals();
    const m=new THREE.Mesh(g,cur);m.castShadow=m.receiveShadow=true;at(m,sx*3.1,(R.h-.3)/2+.05,-.9);G.add(m)}
  const val=box(7.6,.6,.2,paint('#7a1a24',{seed:101}),{bevel:.04});at(val,0,R.h-.45,-.85);G.add(val);
  for(let i=0;i<16;i++){const t=cyl(.04,.0,.12,paint('#d8b54a',{seed:102,metal:.6}),6);at(t,-3.6+i*.48,R.h-.82,-.74);G.add(t)}
  // Banner (eigener Text, keine echten Symbole)
  const ban=planeWith(signTex(opts.banner||[['FRIENDSHIP',150,.42],['· DAY OF GIFTS · 1945 ·',62,.8,700]],{bg:'#f4ecd9',fg:'#8e1f2a',w:1400,h:380,accent:'#d8b54a',seed:103}),3.4,.92);at(ban,0,3.0,R.z0+.3);G.add(ban);
  const banb=box(3.5,.06,.06,paint('#5b3620',{seed:104}),{bevel:.01});at(banb,0,3.48,R.z0+.32);G.add(banb);
  // Girlande mit bunten Wimpeln
  const cols=['#f28a2e','#f5c518','#2fb5a6','#ef8fb3','#2f5fd0','#4caf50'];
  for(const [z0,y0] of [[-.6,3.5],[R.z0+.35,3.7]])for(let i=0;i<22;i++){const x=-3.4+i*.32;const y=y0-Math.sin(i/21*Math.PI)*.45;
    const f=new THREE.Mesh(new THREE.ConeGeometry(.09,.2,3),paint(cols[i%6],{seed:105+i%6}));f.rotation.x=Math.PI;at(f,x,y-.08,z0);f.rotation.z=Math.PI;f.castShadow=true;G.add(f)}
  // Rednerpult mit Mikrofon, Blumen, Flügel, Kinderbilder, Uhr, Stuhlreihen, Fenster mit Abendlicht
  const pod=box(.6,1.05,.45,paint('#6b3d22',{seed:106}),{bevel:.03});at(pod,-1.9,STAGE_Y+.525,-1.6);G.add(pod);
  const mic=cyl(.008,.008,.35,paint('#3b3f47',{seed:107,metal:.7}),6);at(mic,-1.9,STAGE_Y+1.2,-1.5,0,-.4);G.add(mic);const mh=sph(.03,paint('#3b3f47',{seed:107,metal:.7}));at(mh,-1.9,STAGE_Y+1.36,-1.43);G.add(mh);
  for(const sx of [-1,1]){const vase=cyl(.12,.09,.4,paint('#2f5fd0',{seed:108,rough:.3}),16);at(vase,sx*2.4,STAGE_Y+.2,-1.5);G.add(outline(vase,1.05,.8,{boil:false}));
    for(let i=0;i<9;i++){const fl=sph(.07,paint(['#d9342b','#f5c518','#ef8fb3','#ffffff'][i%4],{seed:109+i%4}));at(fl,sx*2.4+Math.sin(i*1.9)*.15,STAGE_Y+.55+(i%3)*.09,-1.5+Math.cos(i*1.9)*.12);G.add(fl)}
    const leaves=sph(.18,paint('#3d7a45',{seed:113}));leaves.scale.set(1.4,.6,1.2);at(leaves,sx*2.4,STAGE_Y+.45,-1.5);G.add(leaves)}
  const piano=new THREE.Group();const pb=box(1.5,1.2,.6,paint('#231a17',{seed:114,rough:.3,metal:.1}),{bevel:.03});pb.position.y=.6;piano.add(pb);
  const keys=box(1.3,.04,.2,paint('#f4efe6',{seed:115}),{bevel:.005});keys.position.set(0,.75,.38);piano.add(keys);for(let i=0;i<18;i++){const k=box(.035,.03,.12,paint('#231a17',{seed:116}),{bevel:.003});k.position.set(-.6+i*.072,.78,.34);piano.add(k)}
  const can=cyl(.03,.035,.25,paint('#c9a14a',{seed:117,metal:.7}),10);can.position.set(-.55,1.32,0);piano.add(can);at(piano,-3.2,0,.6,Math.PI/2);G.add(piano);
  const kidArt=(seed,c1)=> (x,w,h)=>{x.fillStyle='#fbf8ef';x.fillRect(0,0,w,h);const rr=rng(seed);x.strokeStyle='#231a17';x.lineWidth=6;x.fillStyle=c1;x.beginPath();x.arc(w*.75,h*.25,h*.12,0,7);x.fill();x.stroke();
    x.fillStyle='#d9342b';x.beginPath();x.moveTo(w*.2,h*.6);x.lineTo(w*.35,h*.4);x.lineTo(w*.5,h*.6);x.fill();x.stroke();x.fillStyle='#f5c518';x.fillRect(w*.22,h*.6,w*.26,h*.25);x.strokeRect(w*.22,h*.6,w*.26,h*.25);
    x.fillStyle='#4caf50';x.fillRect(0,h*.85,w,h*.15);for(let i=0;i<4;i++){x.beginPath();x.moveTo(w*(.55+i*.1),h*.85);x.lineTo(w*(.55+i*.1),h*.7);x.stroke()}};
  [[-3.97,2.1,-.2,'#f5c518'],[-3.97,2.0,1.4,'#f28a2e'],[3.97,2.15,.2,'#ef8fb3'],[3.97,2.0,1.7,'#2fb5a6']].forEach(([x,y,z,c],i)=>frame(G,.7,.55,kidArt(120+i,c),{x:x+(x<0?.03:-.03),y,z,ry:x<0?Math.PI/2:-Math.PI/2,frameCol:'#c9a14a'}));
  const clock=cyl(.22,.22,.05,new THREE.MeshStandardMaterial({map:tex(256,256,(x)=>{x.fillStyle='#fbf6ea';x.fillRect(0,0,256,256);x.strokeStyle='#231a17';x.lineWidth=8;x.beginPath();x.arc(128,128,110,0,7);x.stroke();
    x.lineWidth=9;x.beginPath();x.moveTo(128,128);x.lineTo(128,60);x.stroke();x.beginPath();x.moveTo(128,128);x.lineTo(185,150);x.stroke()}),roughness:.4}),32);clock.rotation.z=Math.PI/2;at(clock,R.x1-.04,3.3,2.2);G.add(clock);
  const chairM=paint('#5b3620',{seed:124,rough:.6});
  for(let row=0;row<4;row++)for(let c=0;c<8;c++){if(c===3||c===4)continue;const ch=new THREE.Group();const s=box(.42,.05,.4,chairM,{bevel:.01});s.position.y=.45;ch.add(s);const b=box(.42,.45,.04,chairM,{bevel:.01});b.position.set(0,.7,.2);ch.add(b);
    for(const [lx,lz] of [[-.18,-.17],[.18,-.17],[-.18,.17],[.18,.17]]){const l=box(.035,.45,.035,chairM,{bevel:.008});l.position.set(lx,.225,lz);ch.add(l)}at(ch,-3.1+c*.88,0,.9+row*.8);G.add(ch)}
  // hohe Fenster links (Abendhimmel), Wandleuchten
  for(const zz of [.4,2.4]){const sky=new THREE.Mesh(new THREE.PlaneGeometry(1.0,1.8),new THREE.MeshBasicMaterial({map:tex(128,256,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#3a4a8a');g.addColorStop(1,'#f2a46a');x.fillStyle=g;x.fillRect(0,0,w,h)}),color:new THREE.Color(1.4,1.4,1.4)}));
    sky.position.set(R.x0+.01,2.6,zz);sky.rotation.y=Math.PI/2;sky.userData.noAO=true;G.add(sky);const fr=box(.06,1.9,1.1,paint('#efe6d2',{seed:125}),{bevel:.01});at(fr,R.x0+.02,2.6,zz);fr.material=paint('#efe6d2',{seed:125});
    const bars=box(.04,1.8,.05,paint('#efe6d2',{seed:125}),{bevel:.005});at(bars,R.x0+.04,2.6,zz);G.add(bars);const bh=box(.04,.05,1.0,paint('#efe6d2',{seed:125}),{bevel:.005});at(bh,R.x0+.04,2.6,zz);G.add(bh)}
  for(const [x,z,ry] of [[R.x1-.06,.6,-Math.PI/2],[R.x1-.06,2.8,-Math.PI/2],[R.x0+.06,1.4,Math.PI/2]]){const sc=new THREE.Group();const b=box(.06,.3,.18,paint('#c9a14a',{seed:126,metal:.6}),{bevel:.02});sc.add(b);
    const bulb=sph(.07,glow('#ffd59a',6));bulb.position.set(0,.2,0);bulb.userData.noAO=true;sc.add(bulb);at(sc,x,2.4,z,ry);G.add(sc)}
  // sichtbarer Spot-Kegel
  const cone=new THREE.Mesh(new THREE.ConeGeometry(1.5,4.2,40,1,true),new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,
    uniforms:{op:{value:.022}},vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 vUv;uniform float op;void main(){float f=smoothstep(0.,1.,vUv.y)*.6+.4;float e=pow(sin(3.14159*fract(vUv.x)),.8);gl_FragColor=vec4(vec3(1.,.9,.7)*op*e*(1.-vUv.y*.4),1.);}`}));
  cone.userData.noAO=true;const SP=new THREE.Vector3(0,R.h-.1,.8),TG=new THREE.Vector3(0,STAGE_Y,-1.7);cone.position.copy(SP).lerp(TG,.5);cone.lookAt(TG);cone.rotateX(-Math.PI/2);G.add(cone);
  const lampHead=cyl(.15,.2,.3,paint('#231a17',{seed:127,metal:.5}),16);at(lampHead,SP.x,SP.y,SP.z);lampHead.lookAt(TG.clone().add(origin));G.add(lampHead);
  const dust=particles(G,{min:new THREE.Vector3(-1.3,STAGE_Y+.2,-2.2),max:new THREE.Vector3(1.3,3.6,.2),n:220,size:.008,color:[1.4,1.25,1],opacity:.7,seed:128});
  return {G,R,origin,
    lighting:{'stage-spot':{spot:{pos:SP.toArray(),target:TG.toArray(),angle:.4},keyI:110,ambI:.55,practicals:[{pos:[R.x1-.3,2.6,.6],color:'#ffcf8a',intensity:1.4,distance:4},{pos:[R.x1-.3,2.6,2.8],color:'#ffcf8a',intensity:1.4,distance:4},{pos:[R.x0+.3,2.6,1.4],color:'#ffcf8a',intensity:1.4,distance:4},{pos:[0,3.2,1.5],color:'#ffb27a',intensity:2,distance:7}]}},
    apply(o,t){dust.update(t)}};
}
