// ===== The Uniform That Arrested a Mayor: Look-Test Stadtkasse =====
const FPS=30,$=id=>document.getElementById(id),VW=1920,VH=1080;
const stage=$('stage');function fit(){const s=Math.min(innerWidth/VW,innerHeight/VH);stage.style.transform=`translate(${-VW/2*s}px,${-VH/2*s}px) scale(${s})`}
addEventListener('resize',fit);fit();
const lerp=(a,b,u)=>a+(b-a)*u,lv=(a,b,u)=>a.map((v,i)=>lerp(v,b[i],u)),cl01=u=>Math.max(0,Math.min(1,u)),ss=u=>{u=cl01(u);return u*u*(3-2*u)};
// Licht-Stimmung WARM innen: Sonne fällt hart durch die Fenster (links), Schatten blauviolett, Lampen warm
// sd = Richtung, aus der die Sonne kommt; tn = Overlay-Tönung; sky = Himmel vor den Fenstern
const LIGHT={WARM:{sky:0xbfe2ff,skyB:0xfff0d0,fog:0x8a78a8,n:14,f:60,sun:0xffd890,i:2.5,sd:[-1,.2,.465],hs:0xc4c8ff,hg:0x7a5a8a,h:.78,tn:[255,170,90,.12]}};
const OX={K:0};
// Punktlichter: [x,y,z, Farbe, Stärke, Reichweite]
const PL={K:[[-1.15,1.75,-1.35,0xffb860,1.1,6],[4.2,2.4,-5.4,0xffd090,1.6,7]]};
// Shots: a/b Kamera Start/Ziel, l0/l Blickpunkt, h0 = Start der Fahrt, tl = Landezeit, dr = Drift nach dem Landen [vor, seitlich, hoch] je s
const SH=[
{k:'hook',t:0,e:2.45,loc:'K',L:'WARM',fov:42,h0:.3,tl:1.28,
 a:[-1.05,1.78,1.15],l0:[-1.55,1.72,-1.6],b:[2.0,1.3,.7],l:[4.25,1.42,-3.85],dr:[.6,0,.06],orb:-.6,k0:.02,
 ch:[['KS',-1.55,-1.62],['VO',4.2,-3.85]]},
{k:'tilt',t:2.45,loc:'K',L:'WARM',fov:38,h0:2.45,tl:2.95,
 a:[3.45,.55,-2.0],l0:[4.15,.6,-3.85],b:[3.62,1.95,-1.75],l:[4.2,1.62,-3.85],dr:[.3,.45,.16],orb:-.5,k0:.05,ch:[['VO',4.2,-3.85]]},
{k:'mayor',t:3.86,loc:'K',L:'WARM',fov:40,h0:3.86,tl:5.2, a:[-2.9,1.62,2.0],l0:[1.6,1.42,-3.0],b:[-2.35,1.58,1.35],l:[2.4,1.45,-3.3],dr:[.5,0,.05],orb:.3,k0:.05,ch:[['KS',-1.55,-1.62],['VO',4.2,-3.85]]},
{k:'sign',t:5.46,e:7.26,loc:'K',L:'WARM',fov:38,h0:5.46,tl:6.6,
 a:[.43,2.25,-.05],l0:[.17,1.11,-.74],b:[.3,1.74,-.18],l:[.25,1.11,-.6],dr:[.14,.1,0],orb:.85,k0:.05,ch:[]}];
SH.forEach((s,i)=>{s.e=s.e||(SH[i+1]?SH[i+1].t:END)});
const PT={VO:[[0,'stand']],KS:[[0,'wide'],[.42,'stand']]};
const FT={VO:[[0,'smug']],KS:[[0,'scream'],[.42,'screamR']]};
let R,S,cam;const READY=(async()=>{
try{await Promise.all([document.fonts.load('900 80px Mont'),document.fonts.load('80px Pinyon')])}catch(e){}
R=new THREE.WebGLRenderer({canvas:$('c'),antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(VW,VH,false);
R.outputEncoding=THREE.sRGBEncoding;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
S=new THREE.Scene();cam=new THREE.PerspectiveCamera(40,VW/VH,.05,400);S.add(cam);
S.background=new THREE.Color(0x7fc8ff);S.fog=new THREE.Fog(0xdfe8ea,20,150);
build();warm();$('go').disabled=false;$('go').textContent='Play';render(0,0);})();
function tex(w,h,fn,rep){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep[0],rep[1])}return t}
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const INK='#1b1f3b',INKH=0x1b1f3b;
