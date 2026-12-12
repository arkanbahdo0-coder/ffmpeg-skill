// ===== The Uniform That Arrested a Mayor: Kapitel 1 =====
const FPS=30,$=id=>document.getElementById(id),VW=1920,VH=1080;
const stage=$('stage');function fit(){const s=Math.min(innerWidth/VW,innerHeight/VH);stage.style.transform=`translate(${-VW/2*s}px,${-VH/2*s}px) scale(${s})`}
addEventListener('resize',fit);fit();
const lerp=(a,b,u)=>a+(b-a)*u,lv=(a,b,u)=>a.map((v,i)=>lerp(v,b[i],u)),cl01=u=>Math.max(0,Math.min(1,u)),ss=u=>{u=cl01(u);return u*u*(3-2*u)};
// Licht-Stimmung WARM innen: Sonne fällt hart durch die Fenster (links), Schatten blauviolett, Lampen warm
// sd = Richtung, aus der die Sonne kommt; tn = Overlay-Tönung; sky = Himmel vor den Fenstern
const LIGHT={WARM:{sky:0xbfe2ff,skyB:0xfff0d0,fog:0x8a78a8,n:14,f:60,sun:0xffd890,i:2.5,sd:[-1,.2,.465],hs:0xc4c8ff,hg:0x7a5a8a,h:.78,tn:[255,170,90,.12],sh:11},
LAMPE:{sky:0xa8c8f0,skyB:0xf0d8b8,fog:0x5a4a6a,n:10,f:40,sun:0xc8d0ff,i:1.3,sd:[-1,.25,.4],hs:0x9aa0d8,hg:0x5a3a5a,h:.55,tn:[255,150,70,.15],sh:11},
TAG:{sky:0x4aa0e8,skyB:0xffe8c8,fog:0xa8b8dc,n:70,f:300,sun:0xffe6b8,i:1.75,sd:[-.95,.6,.5],hs:0xb8c8f0,hg:0x7a5a7a,h:.6,tn:[255,180,110,.07],sh:40},
MUS:{sky:0x40506a,skyB:0x6a5a4a,fog:0x2a2a36,n:8,f:30,sun:0xffe0b0,i:.5,sd:[-.3,.5,.8],hs:0x8a90c0,hg:0x3a2a3a,h:.6,tn:[255,170,90,.14],sh:11}};
const OX={K:0,B:100,T:200,A:300,J:400,P:500,E:600,I:700};
// Punktlichter: [x,y,z, Farbe, Stärke, Reichweite]
const PL={K:[[-1.15,1.75,-1.35,0xffb860,1.1,6],[4.2,2.4,-5.4,0xffd090,1.6,7]],B:[[1.05,1.35,-2.75,0xffc070,1.3,5],[3,3,2,0xffd8a0,.5,9]],
T:[[1,5,0,0xffe0b0,.7,10]],J:[[2.2,2.6,-2.4,0xffc070,1.6,6],[-2,2.5,1,0xffb060,.6,6]],P:[[0,3.4,1.6,0xffe0a0,2.4,5]],I:[[-.3,1.3,-2.5,0xffb860,2.0,4.5],[2,3,2,0xffd090,.5,8]]};
const N=(t,c,o)=>Object.assign({t,loc:c},o);
// Shots Kapitel 1 (Zeiten = Wortanfänge aus vo_full_words.json)
const SH=[
N(0,'K',{k:'hook',e:2.45,L:'WARM',fov:42,h0:.3,tl:1.28,a:[-1.05,1.78,1.15],l0:[-1.55,1.72,-1.6],b:[2.0,1.3,.7],l:[4.25,1.42,-3.85],dr:[.6,0,.06],orb:-.6,k0:.02,ch:[['KS',-1.55,-1.62],['VO',4.2,-3.85]]}),
N(2.45,'K',{k:'tilt',L:'WARM',fov:38,h0:2.45,tl:2.95,a:[3.45,.55,-2.0],l0:[4.15,.6,-3.85],b:[3.62,1.95,-1.75],l:[4.2,1.62,-3.85],dr:[.3,.45,.16],orb:-.5,k0:.05,ch:[['VO',4.2,-3.85]]}),
N(3.86,'K',{k:'mayor',L:'WARM',fov:40,h0:3.86,tl:5.2,a:[-2.9,1.62,2.0],l0:[1.6,1.42,-3.0],b:[-2.35,1.58,1.35],l:[2.4,1.45,-3.3],dr:[.5,0,.05],orb:.3,k0:.05,ch:[['KS',-1.55,-1.62],['VO',4.2,-3.85]]}),
N(5.42,'B',{k:'bm',L:'WARM',fov:44,h0:5.42,tl:6.1,a:[-1.6,1.05,3.3],l0:[.5,1.6,-2.6],b:[-1.0,1.0,2.1],l:[.6,1.6,-2.6],dr:[.6,.3,.03],orb:.6,k0:.05,ch:[['LA',0,-3.0],['VO',1.7,-1.1]]}),
N(6.70,'B',{k:'plate',L:'WARM',fov:36,h0:6.70,tl:7.5,a:[-.75,1.22,-1.05],l0:[-.25,1.13,-1.86],b:[.55,1.2,-1.08],l:[.18,1.13,-1.86],dr:[.05,.12,0],k0:.05,ch:[['LA',0,-3.0]]}),
N(7.70,'T',{k:'stairs',L:'WARM',fov:50,h0:7.70,tl:9.2,a:[2.6,.5,3.6],l0:[-1.8,1.1,2.6],b:[2.0,1.5,.9],l:[-1.8,2.3,-.1],dr:[.1,0,0],k0:.3,
 ch:[['VO',-1.8,1.4,0,-.9,1.08,.506],['G1',-1.8,2.4,0,-.9,.52,.506],['G2',-1.8,3.3,0,-.9,.02,.506],['G3',-1.8,4.2,0,-.9,0,.25]]}),
N(9.25,'A',{k:'crane',L:'TAG',fov:62,h0:9.25,tl:11.0,a:[4,1.5,22],l0:[0,4,0],b:[8,12,31],l:[-3,13,0],dr:[.2,.1,0],k0:.3,ch:[['G1',-2.4,2.8],['G2',2.4,2.8],['G3',-5.2,2.8]]}),
N(11.05,'A',{k:'row',L:'TAG',fov:62,h0:11.05,tl:12.6,a:[5,.7,7.2],l0:[1.5,1.8,3],b:[-2.2,.8,7.4],l:[-4,2.0,2.8],dr:[.2,.2,0],k0:.3,ch:[['G1',-2.4,2.8],['G2',2.4,2.8],['G3',-5.2,2.8]]}),
N(12.70,'J',{k:'junk',L:'WARM',fov:44,h0:12.80,tl:13.5,fast:1,a:[1.8,1.6,2.8],l0:[3.4,1.1,-2.6],b:[.95,1.85,-.95],l:[.6,1.85,-3.3],dr:[.8,.15,.06],orb:.7,k0:.05,ch:[]}),
N(15.10,'A',{k:'cross',L:'TAG',fov:46,h0:15.10,tl:17.4,a:[6.6,1.6,14.5],l0:[5.6,1.6,9],b:[2.4,1.6,14.2],l:[1.6,1.7,9],dr:[0,0,0],ch:[['VO',6.2,9,-1.75,0]]}),
N(17.40,'A',{k:'face',L:'TAG',fov:40,h0:17.42,tl:17.9,fast:1,a:[2.2,1.8,13.4],l0:[2.2,1.9,9],b:[2.2,1.95,11.2],l:[2.2,1.98,9],dr:[.45,.12,0],orb:.45,k0:.05,ch:[['VO',2.2,9]]}),
N(18.30,'K',{k:'money',L:'WARM',fov:44,h0:18.30,tl:19.6,a:[-1.25,2.5,-.35],l0:[-1.2,1.15,-.7],b:[-1.22,1.75,-.55],l:[-1.2,1.15,-.68],dr:[.05,0,0],orb:.55,k0:.1,ch:[]}),
N(20.65,'K',{k:'aside',L:'WARM',fov:42,h0:20.65,tl:21.8,a:[.6,1.5,1.4],l0:[-1.2,1.4,-.9],b:[-.2,1.55,1.6],l:[-1.3,1.45,-.9],dr:[.1,0,0],orb:.5,k0:.1,ch:[['VO',-.9,.15],['KS',-1.55,-1.62]]}),
N(22.25,'P',{k:'portrait',L:'MUS',fov:38,h0:22.25,tl:25.8,a:[.2,2.4,1.1],l0:[0,2.4,0],b:[-.4,2.0,5.0],l:[0,2.0,0],dr:[0,0,0],orb:.12,ch:[]}),
N(25.85,'E',{k:'eagle',L:'TAG',fov:70,h0:25.85,tl:28.3,a:[2.5,1.2,15],l0:[0,4,0],b:[1.2,1.0,8.5],l:[0,13,1.9],dr:[0,0,0],ch:[]}),
N(28.40,'I',{k:'gun',L:'LAMPE',fov:40,h0:28.40,tl:29.7,a:[-.7,1.32,-.45],l0:[-.25,1.05,-1.9],b:[-.35,1.28,-.9],l:[.1,1.05,-2.0],dr:[.5,.12,0],orb:.9,k0:.1,ch:[]}),
N(30.40,'I',{k:'form',fallT:30.38,L:'LAMPE',fov:40,h0:30.40,tl:32.4,a:[.2,2.05,-1.85],l0:[.1,1.0,-2.12],b:[.12,1.5,-2.0],l:[.1,1.0,-2.08],dr:[0,0,0],orb:1.0,ch:[]})];
const PT={VO:[[0,'stand'],[5.42,'aimL'],[7.7,'walk'],[9.25,'stand'],[15.1,'walkc'],[17.4,'stand'],[20.65,'touch']],KS:[[0,'wide'],[.42,'stand']],LA:[[0,'wide']],
G1:[[0,'walk'],[9.25,'stand']],G2:[[0,'walk'],[9.25,'stand']],G3:[[0,'walk'],[9.25,'stand']]};
const FT={VO:[[0,'smug']],KS:[[0,'scream'],[.42,'screamR'],[20.65,'worried']],LA:[[0,'shock']],G1:[[0,'focus']],G2:[[0,'neutral']],G3:[[0,'focus']]};
const addT=(T,o)=>Object.entries(o).forEach(([k,v])=>{(T[k]=T[k]||[]).push(...v)});
let R,S,cam;const READY=(async()=>{
try{await Promise.all([document.fonts.load('900 80px Mont'),document.fonts.load('80px Pinyon')])}catch(e){}
R=new THREE.WebGLRenderer({canvas:$('c'),antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(VW,VH,false);
R.outputEncoding=THREE.sRGBEncoding;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
S=new THREE.Scene();cam=new THREE.PerspectiveCamera(40,VW/VH,.05,400);S.add(cam);
S.background=new THREE.Color(0x7fc8ff);S.fog=new THREE.Fog(0xdfe8ea,20,150);
(window.CHB||[]).forEach(f=>f());SH.sort((a,b)=>a.t-b.t);SH.forEach((s,i)=>{s.e=SH[i+1]?SH[i+1].t:END;if(s.e>s.t+30)s.e=s.t+30});SH.forEach(q=>{if(q.src!==undefined){let k=0;SH.forEach((r,i)=>{if(q.src>=r.t&&r.src===undefined)k=i});q.srcI=k}});Object.values(PT).concat(Object.values(FT)).forEach(a=>a.sort((x,y)=>x[0]-y[0]));
build();buildSets();(window.SETB||[]).forEach(f=>f());warm();$('go').disabled=false;$('go').textContent='Play';render(0,0);})();
function tex(w,h,fn,rep){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep[0],rep[1])}return t}
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const INK='#1b1f3b',INKH=0x1b1f3b;
