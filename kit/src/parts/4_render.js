// ---------- Wege der Figuren ----------
const LAPSE=[[-11.5,1.0],[-6,1.4],[-2,1.2],[3.5,1.0],[8.5,1.3],[13,1.1],[-9,1.6],[6,1.5]];
function wpos(id,e,s,t){const d=t-s.t;let px=e[1]+(e[3]||0)*d,pz=e[2]+(e[4]||0)*d;
if(s.k==='trip'&&id==='CH')px=Math.min(px,-2.5);
if(s.k==='lapse'&&id==='CH'){const q=LAPSE[Math.floor(t*3.4)%LAPSE.length];px=q[0];pz=q[1]}
if(s.k==='tomb'&&id==='CW'&&t<50){const q=[[3.6,-.6],[7.4,-.4],[4.2,.4],[6.6,.6]][Math.floor(t*3)%4];px=q[0];pz=q[1]}
return[px,pz]}
// ---------- Kamera ----------
function camRaw(s,t){const T0=s.h0||s.t,D=Math.max(.05,s.tl-T0),u=cl01((t-T0)/D),e=s.fast?u*u*(3-2*u):ss(u);let p=lv(s.a,s.b,e),l=s.l0?lv(s.l0,s.l,e):s.l.slice();
if(s.tl>=s.e-.01){const k=cl01((t-s.t)/(s.e-s.t));p=lv(s.a,s.b,k);l=s.l0?lv(s.l0,s.l,k):s.l.slice()}
// Nach dem Landen treibt die Kamera langsam weiter: 1,6 %/s heran, 3 % Bildbreite/s seitlich, weich anlaufend
if(t>s.tl&&s.tl<s.e-.01){const x=t-s.tl,a=x*x/(x+.35),v=[l[0]-p[0],l[1]-p[1],l[2]-p[2]],d=Math.hypot(v[0],v[1],v[2]);
for(let i=0;i<3;i++)p[i]+=v[i]*.016*a;const sl=Math.hypot(v[0],v[2])||1,w=2*d*Math.tan(s.fov*Math.PI/360)*.5625*.03*a*((SH.indexOf(s)%2)?1:-1);
p[0]+=v[2]/sl*w;l[0]+=v[2]/sl*w;p[2]-=v[0]/sl*w;l[2]-=v[0]/sl*w}
return{p,l}}
function camAt(t){let si=0;SH.forEach((s,i)=>{if(t>=s.t)si=i});const s=SH[si],ox=OX[s.loc],C=camRaw(s,t);
if(s.k==='no'&&t>42.98&&t<43.4){const k=t-42.98,A=.03*Math.exp(-k*10);C.p[1]+=A*Math.sin(k*80);C.l[1]+=A*Math.sin(k*80)}
return{si,s,ox,p:[C.p[0]+ox,C.p[1],C.p[2]],l:[C.l[0]+ox,C.l[1],C.l[2]]}}
// ---------- Render nach Zeit t ----------
const cA=new THREE.Color(),cB=new THREE.Color();let snap=false;
function render(t,f){if(!R)return;const C=camAt(t),s=C.s,si=C.si,ox=C.ox,u=cl01((t-s.t)/(s.e-s.t));
Object.values(G).forEach(g=>g.visible=false);G[s.loc].visible=true;
cam.position.set(...C.p);cam.fov=s.fov;cam.updateProjectionMatrix();cam.up.set(0,1,0);cam.lookAt(...C.l);
let ia=si?SH[si-1].Le:s.L,ib=s.L,b=si?Math.min(1,(t-s.t)/.25):1;if(s.L===5)b=1;if(s.Ls){const q=u*(s.Ls.length-1),k=Math.min(s.Ls.length-2,Math.floor(q));ia=s.Ls[k];ib=s.Ls[k+1];b=ss((q-k)*1.6)}
if(SH[si-1]&&SH[si-1].loc!==s.loc&&!s.Ls)b=1,ia=ib;
const A=LIGHT[ia],B=LIGHT[ib],mix=(a,c)=>cA.setHex(a).lerp(cB.setHex(c),b).clone(),mn=(p)=>lerp(A[p],B[p],b);
const sky=mix(A.sky,B.sky),fg=mix(A.fog,B.fog),sc=mix(A.sun,B.sun),el=mn('el');
S.background.copy(sky);S.fog.color.copy(fg);S.fog.near=mn('n');S.fog.far=s.fogF||mn('f');skyM.uniforms.top.value.copy(sky);skyM.uniforms.bot.value.copy(fg);cm.color.copy(fg).lerp(new THREE.Color(1,1,1),.4);
const night=(ia===2?1-b:0)+(ib===2?b:0);
clouds.forEach(c=>{c.visible=!'GE'.includes(s.loc)&&night<.5;c.position.set(cam.position.x+((c.userData.x+t*1.5+160)%320)-160,c.userData.y,cam.position.z-170)});
sun.color.copy(sc);sun.intensity=1.6*mn('i');hemi.color.copy(mix(A.hs,B.hs));hemi.groundColor.copy(mix(A.hg,B.hg));hemi.intensity=mn('h');
const dv=new THREE.Vector3(-.45,el,-1).normalize();sun.target.position.set(cam.position.x,0,cam.position.z-8);sun.position.set(cam.position.x+dv.x*60,dv.y*60,cam.position.z-8+dv.z*60);
sunSp.visible=!'GE'.includes(s.loc)&&el<.5&&night<.5;sunSp.position.set(cam.position.x+dv.x*200,dv.y*200,cam.position.z+dv.z*200);skyD.position.copy(cam.position);
moonSp.visible=night>.5&&s.loc!=='G';moonSp.position.set(cam.position.x+60,70,cam.position.z-200);
(s.pl||PL[s.loc]||[]).forEach((q,i)=>{pls[i].position.set(q[0]+ox,q[1],q[2]);pls[i].color.setHex(q[3]);pls[i].intensity=q[4]*(1+.05*Math.sin(t*23+i*2)*Math.sin(t*31));pls[i].distance=q[5]});
for(let i=(s.pl||PL[s.loc]||[]).length;i<2;i++)pls[i].intensity=0;
chars(t,s,ox);
const gr=lv(A.gr,B.gr,b),tc2=new THREE.Color(1,1,1).lerp(sc,.25).lerp(fg,.1).multiplyScalar(.82+.18*Math.min(1,el*1.6));if(s.loc==='G')tc2.setRGB(1,.92,.82);if(s.loc==='E')tc2.setRGB(1,.94,.92);if(s.k==='night')tc2.setRGB(.95,.82,.7);
Object.values(CM).forEach(o=>{[o.b,o.h,o.f,...(o.fe?[o.fe]:[]),...(o.pf?[o.pf]:[]),...(o.ho?[o.ho]:[]),...Object.values(o.L.it),...Object.values(o.R.it)].forEach(q=>q.material.color.copy(tc2))});
fx(t,s,ox,u);
const tn=lv(A.tn,B.tn,b);$('tint').style.background=`rgba(${tn[0]|0},${tn[1]|0},${tn[2]|0},${tn[3].toFixed(2)})`;
R.render(S,cam);
let fo=0;SH.forEach((q,i)=>{if(!i)return;const cf=Math.round(q.t*FPS);if(f>=cf-2&&f<cf&&!q.sn){ov.drawImage($('c'),0,0,540,960);snap=true;q.sn=true}if(snap&&f>=cf&&f<cf+q.f)fo=1-(f-cf)/q.f});$('fade').style.opacity=fo;
$('c').style.filter=`brightness(${BRI}) saturate(${SAT})`;
let sub='';for(const q of SUBS){if(t>=q[0])sub=q[1]}if(t>SUBEND)sub='';$('sub').textContent=sub}
let BRI=.9,SAT=1.18;
// ---------- Effekte je Shot ----------
const hs=(i,k)=>{const v=Math.sin(i*127.1+k*311.7)*43758.5453;return v-Math.floor(v)};
function progOf(p,u){if(p===undefined)return 1;if(Array.isArray(p))return lerp(p[0],p[1],u<.06?0:ss((u-.06)/.94));return p}
function reveal(list,pr){list.forEach(m=>{const o=m.userData.ord;const k=cl01((pr-o)/.02);m.visible=k>0;if(m.visible){if(m.userData.sy===undefined)m.userData.sy=m.scale.y;m.scale.y=m.userData.sy*Math.max(.05,k)}})}
function fx(t,s,ox,u){
// Schwebeteilchen vor der Kamera
if(!props.motes){const N=70,g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(N*3),3));props.motes=new THREE.Points(g,new THREE.PointsMaterial({size:.034,map:props.glowT,color:0xfff0d0,transparent:true,opacity:.55,depthWrite:false,blending:THREE.AdditiveBlending,fog:false,sizeAttenuation:true}));props.motes.frustumCulled=false;cam.add(props.motes)}
props.motes.visible=!!s.mote;if(s.mote){const pa=props.motes.geometry.attributes.position;
for(let i=0;i<70;i++){const z=.45+hs(i,1)*1.6,fy=(hs(i,4)+t*(.03+.04*hs(i,5)))%1;pa.setXYZ(i,((hs(i,2)-.5)*.85+.06*Math.sin(t*.7+i))*z,((fy-.5)*1.5)*z,-z)}pa.needsUpdate=true;props.motes.material.opacity=s.mote===2?.5:.75}
if(CM.NB&&CM.NB.grip&&s.k!=='hook')CM.NB.grip.visible=false;
// --- A: Landstraße ---
if(s.loc==='A'){const lf=s.leaf===1;props.leafA.forEach((l,i)=>{l.visible=lf;if(lf){l.position.set(-1.6+[-1.3,-.6,.5,1.4,.9][i],3.25+[.2,-.15,.1,-.1,.3][i]+.04*Math.sin(t*1.3+i),7.7);l.rotation.set(-.2,.3*i,.5*(i-2)+.06*Math.sin(t*1.6+i))}});
props.trip.visible=s.k==='trip';
props.letters.forEach((l,i)=>{const k=t-18.62;l.visible=s.k==='trip'&&k>0;if(l.visible){const vx=(hs(i,1)-.4)*2.2,vy=2.6+hs(i,2)*1.6;l.position.set(-2.3+vx*k,Math.max(.03,1.25+vy*k-4.2*k*k),.15+(hs(i,3)-.5)*.6);l.rotation.set(k*(3+i),k*(2+hs(i,4)*4),k*2)}});
props.barrow.visible=s.k==='barrow';if(props.barrow.visible){const c=CM.CH,dir=1,p=c.m.position;props.barrow.position.set(p.x-ox+dir*1.25,0,p.z+.02);props.barrow.scale.setScalar(1.08);props.barrowWheel.rotation.y=0;props.barrowWheel.rotation.x=Math.PI/2;props.barrowWheel.rotation.z=-(p.x)/.3}}
// --- B: Dorf ---
if(s.loc==='B'){props.farLamp.visible=props.farLamp2.visible=s.L===2;props.farLamp.material.opacity=.8+.15*Math.sin(t*9)*Math.sin(t*13);
props.spout.scale.y=1+.06*Math.sin(t*30);
const dS=props.dropStone;if(s.k==='rip'&&t>9.5){const k=t-9.5,p=CM.CH.m.position;const y=Math.max(.12,.95-4.9*k*k*1.6);dS.position.set(p.x-ox+.5+.25*k,y+(y<=.12?.08*Math.abs(Math.sin(k*14))*Math.exp(-k*3):0),p.z+.25);dS.rotation.z=-k*6}else dS.position.y=-5}
// --- D/F: Garten, Palast ---
if(s.loc==='D'||s.loc==='F'){const pr=progOf(s.prog,u);reveal(PAL,pr);props.siteD.visible=s.loc==='D';props.siteF.visible=!!s.today;
props.ghost.visible=!!s.ghost;if(s.ghost)props.ghost.userData.gm.opacity=.32+.08*Math.sin(t*3);
props.lampGlow.visible=s.L===2;props.lamp.children[1].material.color.setHex(s.L===2?0xffe0a0:0xb8a890);
props.fall.material.map.offset.y=-t*1.4;
if(!props.ray){props.ray=new THREE.Mesh(new THREE.PlaneGeometry(1.2,9),new THREE.MeshBasicMaterial({map:props.glowT,color:0xfff0c0,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));props.ray.position.set(-13.9,15.0,-3.35);props.ray.rotation.z=.35;G.F.add(props.ray)}
props.ray.visible=s.k==='final'||s.k==='stairs';props.ray.material.opacity=s.k==='final'?.55+.1*Math.sin(t*1.7):.3;
if(!props.stoneGlow){props.stoneGlow=glowS(0xfff0c0,.9,.7);props.stoneGlow.position.copy(props.terrace);G.F.add(props.stoneGlow)}props.stoneGlow.visible=s.k==='final';props.stoneGlow.material.opacity=.35+.25*ss(cl01((t-59.9)/.6));
// Mörtel-Spritzer beim Bauen
if(!props.spl){props.spl=[...Array(8)].map(()=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.035,6,4),new THREE.MeshBasicMaterial({color:0xf4f0e6}));G.D.add(m);return m})}
props.spl.forEach((m,i)=>{const on=(s.k==='night'||s.k==='first');m.visible=on;if(on){const c=CM.CH.m.position,k=(t*2.5+i/8)%1;m.position.set(c.x-ox+.75+(hs(i,1)-.5)*.5*k,1.05+.6*k-1.2*k*k,c.z+.3+(hs(i,2)-.5)*.4*k)}})}
// --- E: Traum ---
if(s.loc==='E'){props.dreamClouds.forEach((c,i)=>{c.position.x=c.userData.p.x+Math.sin(t*.25+i)*1.5;c.position.y=c.userData.p.y+(t-22.35)*.25*(1+hs(i,3))});
const k=ss(cl01((t-24.5)/.45));props.dreamPal.visible=k>0;props.dreamPal.userData.gm.opacity=k*.95;props.dreamPal.position.y=2.5+(1-k)*-3;props.dreamRays.forEach((r,i)=>{r.material.opacity=k*(.22+.08*Math.sin(t*2+i))})}
// --- G: Rathaus ---
if(s.loc==='G'){const k=cl01((t-43.0)/.08);props.xMark.visible=k>0;props.xMark.scale.setScalar(k>0?1+.25*Math.exp(-(t-43.0)*12):1);props.flag.rotation.y=.12*Math.sin(t*1.7);
props.dust.forEach((d,i)=>{d.position.set(-3.4+(hs(i,1)-.5)*1.8,1.2+((hs(i,2)+t*.05)%1)*2.6,-2.4+hs(i,3)*1.5)})}
// --- H: Friedhof ---
if(s.loc==='H'){reveal(TOMB,progOf(s.tprog,u));props.kepi.visible=s.k==='kepi';props.candle.visible=s.k==='kepi';props.candle.material.opacity=.75+.2*Math.sin(t*17)*Math.sin(t*11);
props.cgate.forEach((g,i)=>g.rotation.y=(i?-1:1)*1.2);
const lf=s.leaf===2;props.leafH.forEach((l,i)=>{l.visible=lf;if(lf){l.position.set(7.0+[-.9,.8,-.3,1.1][i],2.25+[.35,.25,-.6,-.45][i]+.03*Math.sin(t*1.2+i),-1.25+[0,.1,.05,-.05][i]);l.rotation.set(-.1,.2*i+.4,.6*(i-1.5)+.07*Math.sin(t*1.4+i))}})}}
function warm(){SH.forEach((s,i)=>{render(s.t+.01,Math.round(s.t*FPS)+1)});SH.forEach(q=>q.sn=false);snap=false}
// ---------- Ton: eingebettete Spur (Stimme + Musik + CC0-Geräusche, offline gemischt) ist die Uhr ----------
const vo=$('vo');let ctx=null,useA=false;
function initAudio(){if(!ctx){const AC=window.AudioContext||window.webkitAudioContext;ctx=new AC();ctx.createMediaElementSource(vo).connect(ctx.destination)}return ctx.resume()}
let fr=0,acc=0,last=0,run=false;
function tick(n){if(!run)return;if(useA){fr=Math.max(fr,Math.min(Math.floor(vo.currentTime*FPS),Math.round(END*FPS)))}else{acc+=Math.min(n-last,100)/1000;last=n;while(acc>=1/FPS&&fr<END*FPS){acc-=1/FPS;fr++}}
render(fr/FPS,fr);if(fr>=END*FPS||(useA&&vo.ended)){run=false;if(useA)vo.pause()}else requestAnimationFrame(tick)}
const start=async()=>{await READY;fr=0;acc=0;snap=false;SH.forEach(q=>q.sn=false);$('go').style.display='none';useA=false;
try{await initAudio();vo.pause();vo.currentTime=0;await vo.play();useA=true}catch(e){}
run=true;last=performance.now();requestAnimationFrame(tick)};
$('go').onclick=start;stage.onclick=()=>{if(!run&&fr>0)start()};
window.__api={READY,render:(t,f)=>render(t,f),camAt,SH,setGrade:(b,s)=>{BRI=b;SAT=s}};
