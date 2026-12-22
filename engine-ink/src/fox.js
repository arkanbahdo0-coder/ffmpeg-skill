// Fuchs als flache 2D-Figur mit dicker Kontur (Billboard im 3D-Set, dreht sich zur Kamera, wirft Schatten).
// pose 'run' | 'stand' | 'sit' (Seitenansicht) | 'away' (von hinten, rennt von der Kamera weg) | 'front' (sitzt, schaut in die Kamera)
// eyes 'dot' | 'wide' | 'smug' | 'closed'     phase = Laufzyklus     dir +1/-1 = Blick nach rechts/links
import * as THREE from 'three';
const W=1000,H=800,FOOT=770,MH=1.15;const INK='#231a17',OR='#ff7a1c',DK='#d9540f',CR='#fff1dc',SO='#3a2420';const CACHE=new Map();
export function drawFox(x,{pose='stand',eyes='dot',phase=0}={}){
  x.clearRect(0,0,W,H);x.lineJoin=x.lineCap='round';const S=(f,w=17)=>{x.fillStyle=f;x.fill();x.strokeStyle=INK;x.lineWidth=w;x.stroke()};
  const limb=(pts,col,w=46)=>{for(const[c,l]of[[INK,w+32],[col,w]]){x.strokeStyle=c;x.lineWidth=l;x.beginPath();x.moveTo(...pts[0]);x.quadraticCurveTo(...pts[1],...pts[2]);x.stroke()}
    for(const[c,l]of[[SO,w]]){const[a,b,e]=pts,q=t=>[(1-t)**2*a[0]+2*t*(1-t)*b[0]+t*t*e[0],(1-t)**2*a[1]+2*t*(1-t)*b[1]+t*t*e[1]];x.strokeStyle=c;x.lineWidth=l;x.beginPath();x.moveTo(...q(.62));x.lineTo(...q(.8));x.lineTo(...q(1));x.stroke()}};
  const tail=(a,c1,c2,e,w)=>{  // buschiger Schwanz mit heller Spitze
    const P=t=>[0,1].map(i=>(1-t)**3*a[i]+3*t*(1-t)**2*c1[i]+3*t*t*(1-t)*c2[i]+t**3*e[i]);const wd=t=>w*(.28+1.05*Math.sin(Math.PI*Math.min(1,t*.86+.05)));
    for(const[f,k]of[[INK,17],[OR,0]]){x.fillStyle=f;for(let t=0;t<=1.001;t+=.02){const p=P(t);x.beginPath();x.arc(p[0],p[1],wd(t)+k,0,7);x.fill()}}
    x.fillStyle=CR;for(let t=.74;t<=1.001;t+=.02){const p=P(t);x.beginPath();x.arc(p[0],p[1],wd(t),0,7);x.fill()}};
  const eye=(ex,ey,R=27)=>{if(eyes==='closed'){x.strokeStyle=INK;x.lineWidth=12;x.beginPath();x.arc(ex,ey-4,R*.8,.2,Math.PI-.2);x.stroke();return}
    const r=eyes==='wide'?R*1.3:R;x.beginPath();x.arc(ex,ey,r,0,7);S('#fff',10);x.fillStyle=INK;x.beginPath();x.arc(ex+(eyes==='wide'?-4:6),ey+2,eyes==='wide'?10:14,0,7);x.fill();
    if(eyes==='smug'){x.beginPath();x.rect(ex-r-6,ey-r-6,2*r+12,r+2);x.save();x.clip();x.beginPath();x.arc(ex,ey,r+1,0,7);x.fillStyle=OR;x.fill();x.restore();x.lineWidth=10;x.beginPath();x.moveTo(ex-r,ey-4);x.lineTo(ex+r,ey-4);x.stroke()}};
  const frontHead=(cx,cy,k=1)=>{x.save();x.translate(cx,cy);x.scale(k,k);
    for(const s of[-1,1]){x.beginPath();x.moveTo(s*48,-88);x.lineTo(s*138,-226);x.lineTo(s*160,-40);x.closePath();S(OR);x.beginPath();x.moveTo(s*88,-96);x.lineTo(s*127,-172);x.lineTo(s*138,-70);x.closePath();x.fillStyle=SO;x.fill()}
    x.beginPath();x.moveTo(-160,-50);x.quadraticCurveTo(-120,-128,0,-122);x.quadraticCurveTo(120,-128,160,-50);x.quadraticCurveTo(178,30,60,110);x.quadraticCurveTo(0,160,-60,110);x.quadraticCurveTo(-178,30,-160,-50);S(OR);
    x.save();x.clip();for(const s of[-1,1]){x.beginPath();x.ellipse(s*98,64,92,70,s*.5,0,7);x.fillStyle=CR;x.fill()}x.restore();x.beginPath();x.moveTo(-160,-50);x.quadraticCurveTo(-120,-128,0,-122);x.quadraticCurveTo(120,-128,160,-50);x.quadraticCurveTo(178,30,60,110);x.quadraticCurveTo(0,160,-60,110);x.quadraticCurveTo(-178,30,-160,-50);x.strokeStyle=INK;x.lineWidth=17;x.stroke();
    eye(-62,-10,30);eye(62,-10,30);x.fillStyle=INK;x.beginPath();x.ellipse(0,84,25,18,0,0,7);x.fill();x.lineWidth=9;x.beginPath();x.moveTo(-26,120);x.quadraticCurveTo(0,eyes==='wide'?108:136,26,120);x.stroke();x.restore()};
  if(pose==='away'){const s=Math.sin(phase),c=Math.cos(phase),b=-Math.abs(s)*34;
    for(const k of[-1,1]){const up=Math.max(0,k*s)*90;limb([[500+k*66,560+b],[500+k*92,650+b],[500+k*78,FOOT-26-up]],DK,50)}
    for(const k of[-1,1]){x.beginPath();x.moveTo(500+k*40,292+b);x.lineTo(500+k*112,150+b);x.lineTo(500+k*142,330+b);x.closePath();S(OR);x.beginPath();x.moveTo(500+k*92,212+b);x.lineTo(500+k*112,150+b);x.lineTo(500+k*124,226+b);x.closePath();x.fillStyle=SO;x.fill()}
    x.beginPath();x.ellipse(500,360+b,140,110,0,0,7);S(OR);x.beginPath();x.ellipse(500,520+b,138,140,0,0,7);S(OR);
    tail([500,570+b],[500+c*60,470+b],[500+c*190,430+b],[500+c*225,250+b],66);return}
  if(pose==='front'){tail([420,700],[210,740],[130,620],[190,470],58);x.beginPath();x.moveTo(500,330);x.bezierCurveTo(330,430,350,700,372,FOOT-14);x.lineTo(628,FOOT-14);x.bezierCurveTo(650,700,670,430,500,330);S(OR);
    x.beginPath();x.ellipse(500,520,82,118,0,0,7);x.fillStyle=CR;x.fill();limb([[452,600],[446,690],[448,FOOT-28]],OR,44);limb([[548,600],[554,690],[552,FOOT-28]],OR,44);frontHead(500,270,1.15);return}
  const run=pose==='run',sit=pose==='sit',s=Math.sin(phase),bob=run?-Math.abs(Math.cos(phase))*44:0,by=(run?470:490)+bob;
  if(sit){tail([350,690],[190,760],[90,650],[150,500],60);x.beginPath();x.moveTo(600,360);x.bezierCurveTo(430,400,300,560,330,FOOT-14);x.lineTo(660,FOOT-14);x.bezierCurveTo(690,600,700,430,600,360);S(OR);limb([[610,560],[640,660],[640,FOOT-28]],OR,44)}
  else{const a=run?s:0;const leg=(hx,o,col)=>{const p=run?Math.sin(phase+o):0,l=run?Math.max(0,Math.cos(phase+o)):0;limb([[hx,by+50],[hx+p*70-20,by+150],[hx+p*165,FOOT-28-l*90]],col,run?42:46)};
    leg(355,2.6,DK);leg(650,.5,DK);
    if(run)tail([300,by-10],[210,by-70+a*30],[110,by-40-a*40],[45,by-90-a*50],58);else tail([300,by],[180,by+30],[110,by+150],[60,by+90],58);
    x.beginPath();x.moveTo(285,by-40);x.bezierCurveTo(380,by-118,600,by-110,705,by-70);x.bezierCurveTo(760,by+20,700,by+90,620,by+86);x.bezierCurveTo(500,by+60,420,by+100,330,by+88);x.bezierCurveTo(250,by+60,250,by,285,by-40);S(OR);
    x.save();x.clip();x.beginPath();x.ellipse(690,by+82,120,60,-.3,0,7);x.fillStyle=CR;x.fill();x.restore();leg(330,0,OR);leg(680,3.6,OR)}
  // Kopf in Seitenansicht, spitze Schnauze
  const hx=sit?640:740,hy=sit?290:by-140;x.save();x.translate(hx,hy);if(run)x.rotate(.08*s);
  x.beginPath();x.moveTo(-14,-80);x.lineTo(12,-216);x.lineTo(76,-84);x.closePath();S(DK);
  const head=()=>{x.beginPath();x.moveTo(-100,20);x.bezierCurveTo(-120,-90,10,-128,90,-70);x.quadraticCurveTo(140,-28,214,4);x.quadraticCurveTo(222,34,180,44);x.bezierCurveTo(90,84,-60,130,-100,20)};head();S(OR);x.save();x.clip();x.beginPath();x.ellipse(60,76,170,56,-.12,0,7);x.fillStyle=CR;x.fill();x.restore();head();x.strokeStyle=INK;x.lineWidth=17;x.stroke();
  x.beginPath();x.moveTo(-84,-50);x.lineTo(-74,-206);x.lineTo(20,-92);x.closePath();S(OR);x.beginPath();x.moveTo(-60,-78);x.lineTo(-56,-160);x.lineTo(-10,-96);x.closePath();x.fillStyle=SO;x.fill();
  x.fillStyle=INK;x.beginPath();x.ellipse(206,8,24,20,0,0,7);x.fill();eye(52,-22,30);x.strokeStyle=INK;x.lineWidth=9;x.beginPath();x.moveTo(170,44);x.quadraticCurveTo(128,eyes==='wide'?44:66,96,48);x.stroke();x.restore()}
const RN=10;function texFor(o){const ph=o.pose==='run'||o.pose==='away'?((Math.round(o.phase/(Math.PI*2)*RN)%RN)+RN)%RN:0,key=[o.pose,o.eyes,ph].join();let t=CACHE.get(key);if(t)return t;
  const c=document.createElement('canvas');c.width=W;c.height=H;drawFox(c.getContext('2d'),{...o,phase:ph/RN*Math.PI*2});t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;CACHE.set(key,t);return t}
const GEO=new THREE.PlaneGeometry(MH*W/H,MH).translate(0,MH/2-(H-FOOT)/H*MH,0);
export function makeFox(G){const g=new THREE.Group();G.add(g);const m=new THREE.MeshBasicMaterial({alphaTest:.5,toneMapped:false,side:THREE.DoubleSide});m.userData.blobToneMap=true;const mesh=new THREE.Mesh(GEO,m);g.add(mesh);
  const sh=new THREE.Mesh(GEO,new THREE.MeshBasicMaterial({alphaTest:.5,colorWrite:false,depthWrite:false}));sh.castShadow=true;sh.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,alphaTest:.5});sh.userData.noAO=true;g.add(sh);
  const mk=new THREE.Mesh(GEO,new THREE.ShaderMaterial({uniforms:{map:{value:null}},side:THREE.DoubleSide,vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform sampler2D map;varying vec2 vUv;void main(){if(texture2D(map,vUv).a<.5)discard;gl_FragColor=vec4(1.);}'}));mk.layers.set(2);mk.userData.noAO=true;mesh.add(mk);
  return{g,set(o){const t=texFor(o);if(m.map!==t){m.map=t;m.needsUpdate=true;mk.material.uniforms.map.value=t;sh.material.map=t;sh.customDepthMaterial.map=t;sh.material.needsUpdate=sh.customDepthMaterial.needsUpdate=true}for(const q of[mesh,sh])q.scale.x=o.dir<0?-1:1}}}
