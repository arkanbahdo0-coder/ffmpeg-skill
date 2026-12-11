// ---------- Wege der Figuren ----------
function wpos(id,e,s,t){const d=t-s.t;return[e[1]+(e[3]||0)*d,e[2]+(e[4]||0)*d]}
// ---------- Kamera: Fahrt von a nach b (h0 bis tl), davor leichtes Anschleichen, danach Drift ----------
function camRaw(s,t){const T0=s.h0||s.t,D=Math.max(.05,s.tl-T0),u=cl01((t-T0)/D),e=s.fast?(u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2):ss(u);
let p=lv(s.a,s.b,e),l=s.l0?lv(s.l0,s.l,e):s.l.slice();
const v=[l[0]-p[0],l[1]-p[1],l[2]-p[2]],d=Math.hypot(...v),f=v.map(q=>q/d),r=[-f[2],0,f[0]],rl=Math.hypot(r[0],r[2])||1;r[0]/=rl;r[2]/=rl;
const mv=(k,a)=>{for(let i=0;i<3;i++){p[i]+=f[i]*k[0]*a+r[i]*k[1]*a;l[i]+=r[i]*k[1]*a}p[1]+=k[2]*a;l[1]+=k[2]*a};
if(t<T0){mv([.9,.5,.05],t-T0)}
if(t>s.tl){const x=t-s.tl,a=x*x/(x+(s.k0||.35));mv(s.dr||[.1,.1,0],a);if(s.orb){const an=s.orb*a,dx=p[0]-l[0],dz=p[2]-l[2],c=Math.cos(an),sn=Math.sin(an);p[0]=l[0]+dx*c-dz*sn;p[2]=l[2]+dx*sn+dz*c}}
return{p,l}}
function camAt(t){let si=0;SH.forEach((s,i)=>{if(t>=s.t)si=i});const s=SH[si],ox=OX[s.loc],C=camRaw(s,t);
return{si,s,ox,p:[C.p[0]+ox,C.p[1],C.p[2]],l:[C.l[0]+ox,C.l[1],C.l[2]]}}
// ---------- Render nach Zeit t ----------
const hs=(i,k)=>{const v=Math.sin(i*127.1+k*311.7)*43758.5453;return v-Math.floor(v)};
let BRI=1.1,SAT=.94;const _v=new THREE.Vector3(),_w=new THREE.Vector3(),_m=new THREE.Matrix4();let rcP=-1;
function render(t,f){if(!R)return;const C=camAt(t),s=C.s,ox=C.ox,A=LIGHT[s.L];
Object.values(G).forEach(g=>g.visible=false);G[s.loc].visible=true;
cam.position.set(...C.p);cam.fov=s.fov;cam.updateProjectionMatrix();cam.up.set(0,1,0);cam.lookAt(...C.l);
S.background.setHex(A.sky);S.fog.color.setHex(A.fog);S.fog.near=A.n;S.fog.far=A.f;skyM.uniforms.top.value.setHex(A.sky);skyM.uniforms.bot.value.setHex(A.skyB);skyD.position.copy(cam.position);
const sd=new THREE.Vector3(...A.sd).normalize();sun.color.setHex(A.sun);sun.intensity=A.i;sun.target.position.set(ox,0,0);sun.position.set(ox+sd.x*30,sd.y*30,sd.z*30);sun.shadow.camera.updateProjectionMatrix();
hemi.color.setHex(A.hs);hemi.groundColor.setHex(A.hg);hemi.intensity=A.h;
(PL[s.loc]||[]).forEach((q,i)=>{pls[i].position.set(q[0]+ox,q[1],q[2]);pls[i].color.setHex(q[3]);pls[i].intensity=q[4]*(1+.04*Math.sin(t*23+i*2)*Math.sin(t*31));pls[i].distance=q[5]});
chars(t,s,ox);
const tc2=new THREE.Color(1,.94,.86);Object.values(CM).forEach(o=>{[o.b,o.h,o.f,...(o.fe?[o.fe]:[]),...(o.pf?[o.pf]:[]),...Object.values(o.L.it),...Object.values(o.R.it)].forEach(q=>q.material.color.copy(tc2))});
fx(t,s,ox,sd);
const tn=A.tn;$('tint').style.background=`rgba(${tn[0]},${tn[1]},${tn[2]},${tn[3]})`;
R.render(S,cam);$('fade').style.opacity=0;
$('c').style.filter=`brightness(${BRI}) saturate(${SAT})`;
let sub='';for(const q of SUBS){if(t>=q[0])sub=q[1]}if(t>SUBEND)sub='';$('sub').textContent=sub}
// ---------- Effekte ----------
function fx(t,s,ox,sd){
// Lichtstrahlen: Achse entlang des Sonnenlichts, Fläche zur Kamera gedreht
const dirT=sd.clone().negate();props.rays.forEach((r,i)=>{const b=r.userData.base;_v.set(b[0]+ox,b[1],b[2]).addScaledVector(dirT,3.4);r.position.set(_v.x-ox,_v.y,_v.z);
const n=_w.copy(cam.position).sub(_v);n.addScaledVector(dirT,-n.dot(dirT)).normalize();const xA=new THREE.Vector3().crossVectors(dirT,n).normalize();_m.makeBasis(xA,dirT,n);r.quaternion.setFromRotationMatrix(_m);
r.material.opacity=.15+.05*Math.sin(t*1.3+i*1.7)});
props.dust.forEach((d,i)=>{const r=props.rays[i%props.rays.length],k=((hs(i,1)+t*.03)%1)*2.6-.4;d.position.copy(r.position).addScaledVector(dirT,k*2.2);d.position.x+=(hs(i,2)-.5)*.6+.05*Math.sin(t*.8+i);d.position.y+=(hs(i,3)-.5)*.5+.04*Math.sin(t*.6+i*2);d.position.z+=(hs(i,4)-.5)*.6;d.material.opacity=.55+.35*Math.sin(t*2+i)});
props.lampGlow.material.opacity=.7+.06*Math.sin(t*19)*Math.sin(t*7);props.hallGlow.material.opacity=.5+.05*Math.sin(t*3);
props.hands[0].rotation.z=-(3.45+t/3600)/12*Math.PI*2;props.hands[1].rotation.z=-(27+t/60)/60*Math.PI*2;
// Unterschrift
const sg=s.k==='sign';props.arm.visible=sg;const p=sg?ss(cl01((t-5.58)/1.15)):0;
if(Math.abs(p-rcP)>.001){const cx=drawReceipt(props.rcX,840,1120,p);props.rcT.needsUpdate=true;rcP=p;props.rcCx=cx}
if(sg){const cx=props.rcCx,cy=(cx<640?868:978)+16*Math.sin(t*38)-(p>=1?60*ss(cl01((t-5.15)/.3)):0),lift=p>=1?.03*ss(cl01((t-5.15)/.3)):.004*(1+Math.sin(t*38));
_v.set((cx/840-.5)*.42,(.5-cy/1120)*.56,lift);props.rc.updateMatrixWorld(true);props.rc.localToWorld(_v);
const a=props.arm;a.rotation.set(.0,-.55,.25);a.updateMatrixWorld(true);const tip=new THREE.Vector3(-.175,-.133,0).applyEuler(a.rotation);a.position.set(_v.x-ox-tip.x,_v.y-tip.y,_v.z-tip.z)}}
function warm(){SH.forEach(s=>render(s.t+.01,Math.round(s.t*FPS)+1))}
// ---------- Ton ----------
const vo=$('vo');let ctx=null,useA=false;
function initAudio(){if(!ctx){const AC=window.AudioContext||window.webkitAudioContext;ctx=new AC();ctx.createMediaElementSource(vo).connect(ctx.destination)}return ctx.resume()}
let fr=0,acc=0,last=0,run=false;
function tick(n){if(!run)return;if(useA){fr=Math.max(fr,Math.min(Math.floor(vo.currentTime*FPS),Math.round(END*FPS)))}else{acc+=Math.min(n-last,100)/1000;last=n;while(acc>=1/FPS&&fr<END*FPS){acc-=1/FPS;fr++}}
render(fr/FPS,fr);if(fr>=END*FPS||(useA&&vo.ended)){run=false;if(useA)vo.pause()}else requestAnimationFrame(tick)}
const start=async()=>{await READY;fr=0;acc=0;$('go').style.display='none';useA=false;
try{await initAudio();vo.pause();vo.currentTime=0;await vo.play();useA=true}catch(e){}
run=true;last=performance.now();requestAnimationFrame(tick)};
$('go').onclick=start;stage.onclick=()=>{if(!run&&fr>0)start()};
window.__api={READY,render:(t,f)=>render(t,f),camAt,SH,setGrade:(b,s)=>{BRI=b;SAT=s}};
