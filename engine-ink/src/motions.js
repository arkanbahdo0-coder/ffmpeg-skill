// Bewegungs-Bibliothek (22.12.2026). Jede Bewegung ist ein Aufruf, nichts ist als Bild gespeichert:
//   actor.moves:[{move:'walk',at:0,dur:2,speed:1,dir:0,amp:1,seed:3}, ...]
// at/dur = Sekunden ab Shotbeginn, speed = Tempo, dir = Grad (0 = rechts/+x, 90 = zur Kamera/+z, 180 = links), amp = Stärke, seed = Zufallswert.
// Regeln: Eine neue Körperbewegung beendet die vorige (sie bremst rechtzeitig ab). Stehen mit Atmen und Blinzeln läuft immer darunter.
// Füße: Schritte sind feste Fußabdrücke im Set. plantFeet() rechnet sie in jedem Bild über die Kamera in die Figur zurück, deshalb rutscht nichts.
// Zufall: seed wird immer mit Figur-Name und Platz in der Liste gemischt, zwei Figuren bewegen sich also auch bei gleichem Aufruf verschieden.
// shortcut: Fußabdrücke kann nur body 'human' (Dave und Statisten); andere Körper nutzen den alten Laufzyklus.
import * as THREE from 'three';
import {POSES} from './character.js';
import {rng} from './common.js';

const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t,ss=x=>{x=cl(x);return x*x*(3-2*x)};
const oback=x=>{x=cl(x);return 1+2.70158*Math.pow(x-1,3)+1.70158*Math.pow(x-1,2)};
const lerpP=(A,B,t)=>A.map((p,i)=>p.map((v,j)=>lerp(v,B[i][j],t)));
const mix=(A,B,t)=>t<=0?A:t>=1?B:{...(t>.5?B:A),armL:lerpP(A.armL,B.armL,t),armR:lerpP(A.armR,B.armR,t)};
const hash=(...v)=>{let h=2166136261;for(const c of v.join('|')){h=Math.imul(h^c.charCodeAt(0),16777619)}h^=h>>>13;h=Math.imul(h,1274126177);return (h^h>>>16)>>>0};
const vec=d=>[Math.cos(d*Math.PI/180),Math.sin(d*Math.PI/180)];

const PPM=820,GETUP=.45;
// Schrittlänge (m bei Größe 1) und Überlappung e: <0 = beide Füße kurz am Boden (gehen), >0 = kurze Flugphase (rennen)
const GAIT={walk:{speed:1,L:.27,e:-.06,lift:.07},run:{speed:2.6,L:.6,e:.2,lift:.17}};
const DUR={walk:2,run:1.5,idle:1e9,startle:.95,fall:.65,lookAround:2.4};
export const MOTIONS=Object.keys(DUR);
const isGait=m=>m.move in GAIT,isBody=m=>isGait(m)||m.move==='startle'||m.move==='fall';

// ---- Ablauf einmal vorbereiten: Kürzen, Aufstehen, Tempo an den Nahtstellen ----
const CACHE=new WeakMap();
function plan(moves){let P=CACHE.get(moves);if(P)return P;
  for(const m of moves)if(!(m.move in DUR))throw new Error(`Bewegung "${m.move}" gibt es nicht (${MOTIONS.join(', ')})`);
  const all=moves.map((m,k)=>({k,amp:1,seed:0,...m,at:m.at||0,dur:m.dur??DUR[m.move]/(isGait(m)||m.move==='idle'?1:m.speed||1)})).sort((a,b)=>a.at-b.at);
  const body=all.filter(isBody),idle=all.filter(m=>m.move==='idle');
  for(const f of body)if(f.move==='fall')f.up=all.find(m=>m!==f&&m.at>f.at&&m.move!=='lookAround')?.at;   // Zeitpunkt des Aufstehens
  body.forEach((m,i)=>{const n=body[i+1];if(n)m.dur=Math.min(m.dur,n.at-m.at);const p=body[i-1];if(p&&p.move==='fall'){m.at+=GETUP;m.dur=Math.max(.05,m.dur-GETUP)}});
  const J=(a,b)=>a&&b&&isGait(a)&&isGait(b)&&b.at-(a.at+a.dur)<.02&&vec(a.dir||0)[0]*vec(b.dir||0)[0]+vec(a.dir||0)[1]*vec(b.dir||0)[1]>.5;
  body.forEach((m,i)=>{if(!isGait(m))return;const g=GAIT[m.move],p=body[i-1],n=body[i+1];m.v=m.speed??g.speed;m.r=Math.min(.28,m.dur/3);m.jp=J(p,m);m.pr=m.jp?p.move==='run':m.move==='run';m.jn=J(m,n);
    const sp=q=>q.speed??GAIT[q.move].speed;m.v0=m.jp?(sp(p)+m.v)/2:0;m.v1=m.jn?(sp(n)+m.v)/2:0;
    m.S=m.v*m.dur-m.r*(m.v-m.v0)/2-m.r*(m.v-m.v1)/2});
  P={all,body,idle,look:all.filter(m=>m.move==='lookAround')};CACHE.set(moves,P);return P}

// zurückgelegter Weg eines Laufs zur Zeit u ab Start (weich an, weich aus)
function path(m,u){u=cl(u,0,m.dur);const {v,v0,v1,r}=m;if(u<r)return v0*u+(v-v0)*u*u/(2*r);const q=m.dur-u;if(q<r)return m.S-(v1*q+(v-v1)*q*q/(2*r));return v0*r+(v-v0)*r/2+v*(u-r)}
// Erschrecken: Zeitpunkte (s)
const hop=m=>{const s=m.speed||1;return {a:.1/s,b:.4/s}};
function offsetOf(m,lt,sc){const u=lt-m.at;if(u<=0)return [0,0];
  if(isGait(m)){const [x,z]=vec(m.dir||0),b=path(m,u);return [x*b,z*b]}
  if(m.move==='startle'&&m.dir!=null){const h=hop(m),k=cl((u-h.a)/(h.b-h.a))*.2*m.amp*sc,[x,z]=vec(m.dir);return [-x*k,-z*k]}   // Satz weg von der Gefahr, nur in der Luft
  return [0,0]}
// Versatz [x,z] gegenüber actor.pos (auch für Kamera-follow und Effekte an Figuren)
export function motionOffset(moves,lt,sc=1.15){let x=0,z=0;for(const m of plan(moves).body){const o=offsetOf(m,lt,sc);x+=o[0];z+=o[1]}return [x,z]}

// ---- Schritte: Fuß k (abwechselnd) landet bei k*L; Schwungfenster hängt nur am Weg b ----
export function steps(m,u,R,sc){const g=GAIT[m.move],b=path(m,u);const L0=g.L*sc*cl(.72+.28*m.v/g.speed,.7,1.12)*(.94+.12*R(1))*cl(.9+.1*m.amp,.85,1.08);
  const N=Math.max(1,Math.round(m.S/L0)),L=m.S/N,first=R(2)<.5?0:1;const feet=[0,1].map(()=>({pos:0,lift:0,wide:m.jp?0:1,turned:!!m.jp}));
  for(let k=1;k<=N+1;k++){const lo=Math.max(0,(k-1.5-g.e)*L),hi=k>N?m.S:Math.min(m.S,(k-.5+g.e)*L);if(b<=lo)break;const f=feet[(k+first)%2],w=cl((b-lo)/Math.max(1e-6,hi-lo));
    const from=Math.max(0,k-2)*L,to=Math.min(k,N)*L,last=k>=N&&!m.jn,e=ss(w);const wf=k<=2&&!m.jp?1:0;
    f.pos=lerp(from,to,e);f.lift=w<1?Math.sin(Math.PI*w)*g.lift*sc*m.amp*(.85+.3*R(3))*(to-from>.02?1:.4):0;f.wide=lerp(wf,last?1:0,e);f.turned=last?w<.5:w>.35||k>2}
  const q=x=>ss(x),env=(m.jp?1:q(b/(.6*L)))*(m.jn?1:q((m.S-b)/(.6*L)));
  return {b,L,env,feet,swing:Math.cos(Math.PI*(b/L-.5))*(first?1:-1),bounce:Math.cos(2*Math.PI*(b/L-.5))}}   // swing: +1 = Fuß 0 (links) vorn

const flat=(x,y,cx,cy)=>[[0,0],[x/2+cx,y/2+cy],[x,y]];
function gaitPose(run,s,d,amp,j){const arm=(q,sd)=>{if(!d){const y=run?120-55*q:225-34*q*amp,x=sd*(run?52:24);return flat(x,y,sd*(run?90:44),20)}
    return run?flat(d*(40+105*q*amp),95-55*q+j*8,-d*60,60):flat(d*78*q*amp,225-10*Math.abs(q),-d*30,20)};
  return {armL:arm(-s,-1),armR:arm(s,1)}}

const SHOCKF={eyes:'wide',mouth:'o',brows:'raised'};
// ---- Zustand einer Figur zur Zeit lt. ctx: {id,i,t,sc,side(dirVec)->-1..1 (Bildschirm-Richtung)} ----
export function motionAt(moves,lt,ctx){const P=plan(moves),{sc,t}=ctx;const Rf=m=>{const h=hash(m?m.seed:0,ctx.id,ctx.i,m?m.k:'x');return n=>rng(h+n*7919)()};
  const [ox,oz]=motionOffset(moves,lt,sc);const o={off:[ox,0,oz],tilt:0,headTilt:0,look:0,sq:1,lie:0,lieDir:1,gait:null,turn:0,face:null};
  // 1. Stehen: Atmen, Gewicht, Arme, Blick
  const im=[...P.idle].reverse().find(m=>lt>=m.at),I=im||{amp:1,seed:0,at:0},R=Rf({seed:I.seed,k:'idle'}),sp=(I.speed||1)*(.85+.3*R(1)),am=I.amp??1,ph=R(2)*6.28;
  const breath=Math.sin(t*1.9*sp+ph),sway=Math.sin(t*(.9+.25*R(3))*sp+R(4)*6.28),drift=Math.sin(t*(1.5+.4*R(5))*sp+R(6)*6.28);
  const PN=m=>POSES[m&&m.pose]||POSES.stand,ip=P.idle[P.idle.indexOf(im)-1];
  let pose=mix(PN(ip),PN(im),im?ss((lt-im.at)/.25):1);const fl=(q,s)=>q.map((p,k)=>[p[0]+k*am*(5.5*drift+s*3*breath),p[1]+k*am*(-4.5*breath+3*s*sway)]);
  pose={...pose,armL:fl(pose.armL,-1),armR:fl(pose.armR,1)};
  let w=1;   // Gewicht der Steh-Schwingung
  o.face=im&&im.face||{eyes:'dot',mouth:'smirk',brows:'flat'};const lb=I.dir!=null?cl(ctx.side(vec(I.dir)),-1,1)*.8*ss((lt-I.at)/.25):0;
  // 2. Körperbewegungen
  for(const m of P.body){const u=lt-m.at;if(u<0)continue;const r=Rf(m),d0=ctx.side(vec(m.dir||0)),end=u-m.dur;
    if(isGait(m)){if(end>=0)continue;const run=m.move==='run',G=steps(m,u,r,sc),d=Math.abs(d0)>.35?Math.sign(d0):0,e=G.env,jb=ss(u/.22),rn=lerp(+m.pr,+run,jb);   // rn: 0 gehen .. 1 rennen, weich an der Naht
      const [x,z]=vec(m.dir||0);
      const on=G.feet.some(f=>f.turned);o.turn=on?d:0;
      const feet=G.feet.map(f=>({x:x*(f.pos-G.b),z:z*(f.pos-G.b),lift:f.lift,wide:d?f.wide:1,d:f.turned?d:0}));
      const reach=Math.max(0,...G.feet.map(f=>(1-ss(f.lift/(.05*sc)))*Math.abs(f.pos-G.b)))/sc*PPM*(d?1:.3);const drop=(341-Math.sqrt(353*353-Math.min(230,reach+8)**2))/PPM*sc;
      o.off[1]-=Math.max(0,drop);o.off[1]+=rn*.04*sc*m.amp*G.bounce*e;
      const am2=m.amp*(.85+.3*r(4));const j=r(5)*2-1;pose=mix(pose,mix(gaitPose(false,G.swing,d,am2,j),gaitPose(true,G.swing,d,am2,j),rn),e);
      const ac=m.jn?1:lerp(-.6,1,ss((m.dur-u-.08)/.25));o.tilt+=lerp(.035,.15,rn)*d*e*ac*(.85+.3*r(6))+(d?0:.03*G.swing*e);o.headTilt+=.03*G.bounce*e*lerp(.6,1,rn)*(d||1)-.4*o.tilt;
      o.gait={feet,phase:Math.PI*G.b/G.L,dir:d,amp:run?1.45:1,run};w*=1-.8*e;
      if(run)o.face={eyes:'dot',mouth:'grimace',brows:'raised'}}
    else if(m.move==='startle'){const h=hop(m),out=1-ss((u-(m.dur-.28))/.28);if(end>=0)continue;const k=(u-h.a)/(h.b-h.a);
      if(u<h.a)o.sq*=lerp(1,1-.15*m.amp,ss(u/h.a));else if(k<1){o.off[1]+=.15*m.amp*sc*4*k*(1-k);o.sq*=lerp(1+.1*m.amp,1,ss(k))}else{const q=(u-h.b)/.22;if(q<1)o.sq*=1-.13*m.amp*Math.sin(Math.PI*Math.min(1,q*1.15))*(1-q)}
      const s=out*oback((u-h.a*.6)/.16),tr=Math.exp(-3*Math.max(0,u-h.b))*(u>h.b?1:0)*m.amp;pose=mix(pose,POSES.shock,cl(s,0,1));if(s>1)pose={...pose,armL:lerpP(pose.armL,POSES.shock.armL,s),armR:lerpP(pose.armR,POSES.shock.armR,s)};
      o.tilt+=-.09*m.amp*(m.dir!=null?d0:(r(1)-.5))*ss(u/.15)*out+.022*tr*Math.sin(u*62);o.headTilt+=.05*tr*Math.sin(u*55+1);o.look+=(m.dir!=null?d0:0)*out;w*=1-.7*out;if(u>h.a*.5&&out>.4)o.face=SHOCKF}
    else{const sd=m.dir!=null&&Math.abs(d0)>.2?Math.sign(d0):r(1)<.5?-1:1,D=m.dur,a=.32*D,b=.86*D;if(m.up!=null&&lt>=m.up+GETUP)continue;
      let l=u<a?0:u<b?((u-a)/(b-a))**2:1-.07*m.amp*Math.sin(Math.PI*cl((u-b)/.2));const back=m.up!=null?ss((lt-m.up)/GETUP):0;o.lie=l*(1-back);o.lieDir=sd;
      o.tilt+=-sd*.13*m.amp*Math.sin(Math.PI*cl(u/(a*2)))*(u<a*2?1:0);o.sq*=1-.1*m.amp*Math.sin(Math.PI*cl((u-b)/.16))*(u>b?1:0);
      pose=mix(pose,POSES.shock,ss(u/(a*.8))*(1-ss((u-b)/.25)));pose=mix(pose,POSES.shrug,ss((u-b)/.25)*(1-back));w*=lerp(1,.35,ss(u/.2)*(1-back));
      if(back<.6)o.face=u<b+.12?SHOCKF:{eyes:'sleep',mouth:'o',brows:'worried'}}}
  // 3. Umschauen (Kopf und Blick, geht auch im Gehen)
  for(const m of P.look){const u=lt-m.at;if(u<0||u>=m.dur)continue;const r=Rf(m),n=Math.max(2,Math.round(m.dur*1.25*(m.speed||1))),s0=m.dir!=null?(ctx.side(vec(m.dir))<0?-1:1):r(1)<.5?-1:1;
    const T=k=>k<=0?0:k>=n?m.dur-.2:m.dur*(k+(r(20+k)-.5)*.35)/n,V=k=>k<0||k>=n?0:s0*(k%2?-1:1)*(.65+.35*r(40+k))*m.amp;let k=0;while(k<n&&u>=T(k+1))k++;
    const v=lerp(V(k-1),V(k),ss((u-T(k))/.2)),e=ss(u/.15)*(1-ss((u-m.dur+.15)/.15));o.look+=cl(v,-1,1);o.headTilt+=.07*v*e;o.tilt+=.025*v*e;if(!P.body.some(b=>lt>=b.at&&lt<b.at+b.dur))o.face={eyes:'dot',mouth:'closed',brows:k%2?'raised':'oneup'}}
  o.sq*=1+.013*am*breath*w;o.tilt+=.013*am*sway*w;o.headTilt+=.035*am*drift*w;o.look=cl(o.look+(lb+.1*sway*am)*w,-1.1,1.1);o.pose=pose;
  // 4. Blinzeln: unregelmäßig, ab und zu doppelt
  const bp=2.1+1.1*R(8),n=Math.floor(t/bp),bt=t-n*bp-(.15+.6*R(100+n))*bp;o.blink=(bt>=0&&bt<.12)||(R(300+n)<.22&&bt>=.24&&bt<.34);
  return o}

// ---- Fußabdrücke -> Canvas-Pixel: Bodenpunkt, Strahl von der Kamera, Figurenebene; danach Neigung und Stauchung von drawChar herausrechnen ----
export function plantFeet(mesh,cam,ground,gait,tilt,sq){mesh.updateWorldMatrix(true,false);const sc=mesh.scale.x,C=mesh.worldToLocal(cam.position.clone()),right=new THREE.Vector3(1,0,0).applyQuaternion(mesh.quaternion);
  const g0=(ground.y-mesh.position.y)/sc,c=Math.cos(-tilt),s=Math.sin(-tilt),sx=1/Math.sqrt(sq);
  return gait.feet.map((f,k)=>{const sd=k?1:-1;const G=mesh.worldToLocal(ground.clone().add(new THREE.Vector3(f.x,0,f.z)).addScaledVector(right,sd*lerp(16,132,f.wide)/PPM*sc));const q=C.z/((C.z-G.z)||1e-6);
    const X=(C.x+(G.x-C.x)*q)*PPM,Y=-(Math.max(g0,C.y+(G.y-C.y)*q)+f.lift/sc)*PPM;   // nie unter den Boden, sonst schneidet er den Schuh ab
    return {x:640+(X*c-Y*s)/sx,y:1860+(X*s+Y*c)/sq,lift:f.lift/sc*PPM,d:f.d||sd}})}
