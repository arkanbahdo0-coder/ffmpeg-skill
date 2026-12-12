// ---------- Wege der Figuren ----------
function wpos(id,e,s,t){const d=t-s.t;if(Array.isArray(e[3])){const P=e[3];if(d<=P[0][0])return[P[0][1],P[0][2]];for(let i=1;i<P.length;i++)if(d<=P[i][0]){const u=(d-P[i-1][0])/(P[i][0]-P[i-1][0]);return[lerp(P[i-1][1],P[i][1],u),lerp(P[i-1][2],P[i][2],u)]}const L=P[P.length-1];return[L[1],L[2]]}return[e[1]+(e[3]||0)*d,e[2]+(e[4]||0)*d]}
// ---------- Kamera: Fahrt von a nach b (h0 bis tl), davor leichtes Anschleichen, danach Drift ----------
function camRaw(s,t){const T0=s.h0||s.t,D=Math.max(.05,s.tl-T0),u=cl01((t-T0)/D),e=s.fast?(u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2):ss(u);
let p=lv(s.a,s.b,e),l=s.l0?lv(s.l0,s.l,e):s.l.slice();
const v=[l[0]-p[0],l[1]-p[1],l[2]-p[2]],d=Math.hypot(...v),f=v.map(q=>q/d),r=[-f[2],0,f[0]],rl=Math.hypot(r[0],r[2])||1;r[0]/=rl;r[2]/=rl;
const mv=(k,a)=>{for(let i=0;i<3;i++){p[i]+=f[i]*k[0]*a+r[i]*k[1]*a;l[i]+=r[i]*k[1]*a}p[1]+=k[2]*a;l[1]+=k[2]*a};
if(t<T0){mv([.9,.5,.05],t-T0)}
if(t>s.tl){const x=t-s.tl,a=x*x/(x+(s.k0||.35));mv(s.dr||[.1,.1,0],a);if(s.orb){const an=s.orb*a,dx=p[0]-l[0],dz=p[2]-l[2],c=Math.cos(an),sn=Math.sin(an);p[0]=l[0]+dx*c-dz*sn;p[2]=l[2]+dx*sn+dz*c}}
// Ab Kapitel 2: ständige Grundbewegung (Orbit + leichter Push), damit kein Shot steht wie im Ziel-Look
if(s.t>=32.3){const x=Math.max(0,t-s.t),sd=Math.round(s.t*10),OD=window.KOUT&&KOUT[s.loc],dd=Math.max(.5,Math.hypot(p[0]-l[0],p[1]-l[1],p[2]-l[2]));
if(!s.calm){const Dn=Math.max(1,(s.e||s.t+2.5)-s.t),u=Math.min(1.2,x/Dn),g=u*(1.25-.25*u)/1.0,sg=hs(sd,7)<.5?-1:1,
 lat=(s.ob!==undefined?s.ob*1.3:(OD?1.1:.6))*Math.min(1.4,Dn/2.4),an=sg*Math.min(.3,lat/dd)*g,dx=p[0]-l[0],dz=p[2]-l[2],c=Math.cos(an),sn=Math.sin(an);p[0]=l[0]+dx*c-dz*sn;p[2]=l[2]+dx*sn+dz*c;
 const k=Math.min(Math.min(.14,.75/dd),(s.pu!==undefined?s.pu*.6:(OD?.1:.08))*Dn*g/2);for(let i=0;i<3;i++)p[i]+=(l[i]-p[i])*k}
// Handkamera: leises, langsames Schweben (mehrere Sinus, je Shot anders), Blickpunkt wandert mit
const ph=hs(sd,3)*6.28,ha=(s.calm?.5:1)*Math.min(.035,.012*dd),hb=Math.min(.05,.008*dd)*(s.calm?.5:1);
p[0]+=ha*(Math.sin(t*1.31+ph)+.5*Math.sin(t*2.17+ph*1.7));p[1]+=ha*.7*(Math.sin(t*1.07+ph*2.3)+.4*Math.sin(t*2.9+ph));p[2]+=ha*.6*Math.sin(t*.83+ph*.6);
l[0]+=hb*Math.sin(t*.71+ph*1.4);l[1]+=hb*.8*Math.sin(t*.93+ph*2.1)}
return{p,l}}
function camAt(t,fi){let si=0;if(fi!==undefined)si=fi;else SH.forEach((s,i)=>{if(t>=s.t)si=i});const s=SH[si],ox=OX[s.loc],C=camRaw(s,t);
const RM=window.ROOMS&&ROOMS[s.loc];if(RM&&!s.free&&s.t>=32.3){const sc=(v,lo,hi,m)=>{const a=lo+2*m,b=hi-2*m;if(v<a)v=a-m*(1-Math.exp(-(a-v)/m));if(v>b)v=b+m*(1-Math.exp(-(v-b)/m));return v};
 C.p[0]=sc(C.p[0],RM.X0+.08,RM.X1-.08,.17);C.p[1]=sc(C.p[1],-50,RM.HH-.1,.15);C.p[2]=sc(C.p[2],RM.Z0+.08,RM.Z1-.1,.17)}
return{si,s,ox,p:[C.p[0]+ox,C.p[1],C.p[2]],l:[C.l[0]+ox,C.l[1],C.l[2]]}}
// ---------- Render nach Zeit t ----------
const hs=(i,k)=>{const v=Math.sin(i*127.1+k*311.7)*43758.5453;return v-Math.floor(v)};
let BRI=1.1,SAT=.94;const _v=new THREE.Vector3(),_w=new THREE.Vector3(),_m=new THREE.Matrix4();let rcP=-1;
function render(t,f){if(!R)return;let si=0;SH.forEach((q,i)=>{if(t>=q.t)si=i});const s0=SH[si];
if(s0.dis&&si>0&&t<s0.t+s0.dis){scene(t,si-1);ov.clearRect(0,0,960,540);ov.drawImage(R.domElement,0,0,960,540);scene(t,si);$('fade').style.opacity=1-ss((t-s0.t)/s0.dis)}else{scene(t,si);$('fade').style.opacity=0}
$('c').style.filter=`brightness(${BRI}) saturate(${SAT})`;
let sub='';for(const q of SUBS){if(t>=q[0])sub=q[1]}if(t>SUBEND)sub='';$('sub').textContent=sub;
let cd=null;for(const q of (window.CARDS||[]))if(t>=q[0]&&t<q[0]+2.4)cd=q;const ce=$('card');if(cd){const u=t-cd[0],k=u<.35?ss(u/.35):u>2.05?1-ss((u-2.05)/.35):1;ce.style.opacity=k;ce.style.transform=`translateX(${(1-k)*(u<1?-1:1)*600}px)`;ce.querySelector('.n').textContent=cd[1];ce.querySelector('.t').textContent=cd[2]}else ce.style.opacity=0}
function scene(t0,si){const S0=SH[si],tt=S0.src!==undefined?S0.src+(t0-S0.t):t0,t=tt;const C=camAt(t0,si);if(S0.src!==undefined){const Q=camAt(tt,S0.srcI);C.p=Q.p;C.l=Q.l;C.s=Q.s;C.ox=Q.ox}const s=C.s,ox=C.ox,A=LIGHT[s.L];
Object.values(G).forEach(g=>g.visible=false);G[s.loc].visible=true;
cam.position.set(...C.p);cam.fov=s.fov;cam.updateProjectionMatrix();cam.up.set(0,1,0);cam.lookAt(...C.l);
S.background.setHex(A.sky);S.fog.color.setHex(A.fog);S.fog.near=A.n;S.fog.far=A.f;skyM.uniforms.top.value.setHex(A.sky);skyM.uniforms.bot.value.setHex(A.skyB);skyD.position.copy(cam.position);
const sd=new THREE.Vector3(...A.sd).normalize();sun.color.setHex(A.sun);sun.intensity=A.i;sun.target.position.set(ox,0,0);sun.position.set(ox+sd.x*30,sd.y*30,sd.z*30);{const b=A.sh||11,sc=sun.shadow.camera;if(sc.right!==b){sc.left=-b;sc.right=b;sc.top=b;sc.bottom=-b;sc.far=b*4+40}sc.updateProjectionMatrix();if(A.sh>20){sun.target.position.set(ox+C.l[0]-ox,0,C.l[2]*.5);sun.position.copy(sun.target.position).addScaledVector(sd,60)}}
hemi.color.setHex(A.hs);hemi.groundColor.setHex(A.hg);hemi.intensity=A.h;
(PL[s.loc]||[]).forEach((q,i)=>{pls[i].position.set(q[0]+ox,q[1],q[2]);pls[i].color.setHex(q[3]);pls[i].intensity=q[4]*(1+.04*Math.sin(t*23+i*2)*Math.sin(t*31));pls[i].distance=q[5]});
chars(t,s,ox);(window.PREH||[]).forEach(f=>f(t,s,ox));
const tc2=new THREE.Color(1,.94,.86);Object.values(CM).forEach(o=>{[o.b,o.h,o.f,...(o.fe?[o.fe]:[]),...(o.pf?[o.pf]:[]),...Object.values(o.L.it),...Object.values(o.R.it)].forEach(q=>q.material.color.copy(tc2))});
fx(t,s,ox,sd);
const tn=A.tn;$('tint').style.background=`rgba(${tn[0]},${tn[1]},${tn[2]},${tn[3]})`;
R.render(S,cam)}
// ---------- Effekte ----------
function fx(t,s,ox,sd){
// Lichtstrahlen: Achse entlang des Sonnenlichts, Fläche zur Kamera gedreht
const dirT=sd.clone().negate(),RY=RAYS[s.loc]||[],DS=DUST[s.loc]||[];RY.forEach((r,i)=>{const b=r.userData.base;_v.set(b[0]+ox,b[1],b[2]).addScaledVector(dirT,3.4);r.position.set(_v.x-ox,_v.y,_v.z);
const n=_w.copy(cam.position).sub(_v);n.addScaledVector(dirT,-n.dot(dirT)).normalize();const xA=new THREE.Vector3().crossVectors(dirT,n).normalize();_m.makeBasis(xA,dirT,n);r.quaternion.setFromRotationMatrix(_m);
r.material.opacity=.15+.05*Math.sin(t*1.3+i*1.7)});
if(RY.length)DS.forEach((d,i)=>{const r=RY[i%RY.length],k=((hs(i,1)+t*.03)%1)*2.6-.4;d.position.copy(r.position).addScaledVector(dirT,k*2.2);d.position.x+=(hs(i,2)-.5)*.6+.05*Math.sin(t*.8+i);d.position.y+=(hs(i,3)-.5)*.5+.04*Math.sin(t*.6+i*2);d.position.z+=(hs(i,4)-.5)*.6;d.material.opacity=.55+.35*Math.sin(t*2+i)});
props.lampGlow.material.opacity=.7+.06*Math.sin(t*19)*Math.sin(t*7);props.hallGlow.material.opacity=.5+.05*Math.sin(t*3);
props.hands[0].rotation.z=-(3.45+t/3600)/12*Math.PI*2;props.hands[1].rotation.z=-(27+t/60)/60*Math.PI*2;
fxu(t,s);
// Unterschrift
const sg=s.k==='sign';props.arm.visible=sg&&!s.noArm;const sT=s.signT??5.58,sD=s.signD??1.15,lT=s.liftT??5.15,p=sg?(s.signed?1:ss(cl01((t-sT)/sD))):0;
if(Math.abs(p-rcP)>.001){const cx=drawReceipt(props.rcX,840,1120,p);props.rcT.needsUpdate=true;rcP=p;props.rcCx=cx}
if(sg){const cx=props.rcCx,cy=(cx<640?868:978)+16*Math.sin(t*38)-(p>=1?60*ss(cl01((t-lT)/.3)):0),lift=p>=1?.03*ss(cl01((t-lT)/.3)):.004*(1+Math.sin(t*38));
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

// ---------- Effekte der Kapitel-Sets ----------
function fxu(t,s){const fl=q=>q&&(q.material.opacity=q.userData.o0||(q.userData.o0=q.material.opacity),q.material.opacity=q.userData.o0*(1+.06*Math.sin(t*17)*Math.sin(t*5.3)));
[FXU.Bglow,FXU.Jglow,FXU.Iglow,FXU.Pglow].forEach(fl);
if(s.loc==='P')DUST.P.forEach((d,i)=>{d.position.set((hs(i,1)-.5)*2.4+.1*Math.sin(t*.4+i),.8+((hs(i,2)+t*.02)%1)*3.2,.3+hs(i,3)*1.2);d.material.opacity=.4+.3*Math.sin(t*1.7+i)});
(FXU.cl||[]).forEach((c,i)=>c.position.x=-60+i*24+t*.6);
(FXU.fl||[]).forEach((f,j)=>{const p=f.geometry.attributes.position,a=f.userData.p0;for(let i=0;i<p.count;i++){const x=a[i*3]+1.5;p.array[i*3+2]=a[i*3+2]+.18*x*Math.sin(x*2.2-t*5+j)}p.needsUpdate=true;f.geometry.computeVertexNormals()});
if(FXU.stamp){const T0=s.stampT||29.6,k=t<T0?0:t<T0+.12?ss((t-T0)/.12):t<T0+.35?1:1-ss((t-T0-.35)/.25);const up=t<T0-.5?0:t<T0?ss((t-T0+.5)/.5):1;
FXU.stamp.position.y=1.05+.32*up*(1-k);FXU.stamp.rotation.z=.12*up*(1-k);}
if(FXU.formM){const FT0=s.fallT||30.38;if(s.loc==='I'&&DOCS[s.doc||'meld'])FXU.formM.material.map=DOCS[s.doc||'meld'];const u=cl01((t-FT0)/.38),e=t<FT0?1:1-Math.pow(1-u,3);FXU.formM.position.y=1.015+.75*(1-e)+(u<1?.02*Math.sin(u*14):0);FXU.formM.rotation.z=(1-e)*.9;FXU.formM.rotation.x=-Math.PI/2+(1-e)*.5;FXU.formM.visible=t>=FT0||!s.fallT}
(window.FXH||[]).forEach(f=>f(t,s))}
