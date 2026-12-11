// ===== The Stone That Built a Palace: Szene, Figuren, Kamera, Ton =====
const FPS=30,$=id=>document.getElementById(id);
const stage=$('stage');function fit(){const s=Math.min(innerWidth/1080,innerHeight/1920);stage.style.transform=`translate(${-540*s}px,${-960*s}px) scale(${s})`}
addEventListener('resize',fit);fit();
const lerp=(a,b,u)=>a+(b-a)*u,lv=(a,b,u)=>a.map((v,i)=>lerp(v,b[i],u)),cl01=u=>Math.max(0,Math.min(1,u)),ss=u=>{u=cl01(u);return u*u*(3-2*u)};
// ---------- Licht-Stimmungen ----------
// sky, fog, sun-Farbe, i=Sonnenstärke, el=Höhe, hs/hg=Himmel/Boden-Licht, n/f=Nebel, tn=Overlay-Tönung, gr=Farbkorrektur
const LIGHT=[
{sky:0x86c8f4,fog:0xe4e6d6,sun:0xfff2d8,i:1.2,el:.85,hs:0xffffff,hg:0x7a7060,h:.82,n:30,f:170,tn:[255,248,230,.08],gr:[1.04,1.03,1]}, //0 Tag (Drôme, klar)
{sky:0xff9e5e,fog:0xf4b07c,sun:0xff9440,i:1.15,el:.2,hs:0xffd2a0,hg:0x6a4a6a,h:.9,n:20,f:120,tn:[255,120,40,.42],gr:[1.22,.94,.74]}, //1 Abendsonne golden
{sky:0x23306a,fog:0x3e4888,sun:0x9ab0ff,i:.6,el:.5,hs:0x8a9cff,hg:0x3a2f6a,h:1.0,n:12,f:70,tn:[50,60,190,.42],gr:[.72,.78,1.15]}, //2 Mondnacht
{sky:0x96a6e6,fog:0xf2b4b0,sun:0xffc4a2,i:.95,el:.18,hs:0xffd0d8,hg:0x6a5a9a,h:1.0,n:16,f:100,tn:[255,150,170,.28],gr:[1.05,.92,1.0]}, //3 Morgen rosa
{sky:0xf6a8c8,fog:0xffd2b0,sun:0xffe2a8,i:1.0,el:.45,hs:0xffe0f0,hg:0x8a6aa0,h:1.05,n:14,f:110,tn:[255,170,150,.30],gr:[1.08,.95,1.0]}, //4 Traum rosa-gold
{sky:0x3a2a44,fog:0x6a4a44,sun:0xffcf96,i:.7,el:.6,hs:0xffd8a8,hg:0x5a3a5a,h:.95,n:9,f:40,tn:[255,150,60,.3],gr:[1.15,.98,.85]}, //5 warm innen
{sky:0x9aa8c0,fog:0xbcc2d2,sun:0xe8ecf6,i:.8,el:.7,hs:0xe0e6f4,hg:0x5a5a7a,h:.9,n:14,f:85,tn:[140,155,205,.22],gr:[.93,.95,1.05]}, //6 grauer Morgen
{sky:0x5a4c8e,fog:0x9a78a6,sun:0xffa878,i:.75,el:.15,hs:0xc8a8d8,hg:0x4a3a6a,h:1.0,n:12,f:75,tn:[150,90,190,.34],gr:[.95,.86,1.08]}, //7 Dämmerung violett
];
// ---------- Orte (Versatz auf der x-Achse); Garten D und Palast F sind derselbe Ort in zwei Epochen ----------
const OX={A:0,B:200,D:400,F:400,E:600,G:800,H:1000};
// Punktlichter je Ort: [x,y,z, Farbe, Stärke, Reichweite]
const PL={A:[],B:[],D:[],F:[],E:[[0,4,3,0xffe0b0,.8,14]],G:[[1.8,3.6,1.2,0xffc070,1.4,10],[-2,3,-1,0xffa860,.6,9]],H:[]};
// ---------- Shots (aus BEATSHEET.md) ----------
// a/b Kamera Start/Ziel, l0/l Blickpunkt Start/Ziel, tl = Landezeit, L = Licht, ch = Figuren [id,x,z,vx,vz,y]
// k = Schlüssel für Effekte/Requisiten in fx(), pl = eigene Punktlichter
const SH=[
{k:'hook',t:0,loc:'B',a:[-1.15,1.55,6.0],b:[.95,1.45,3.4],l0:[-.55,1.7,2.6],l:[1.2,1.3,-.6],h0:.42,fast:1,fov:44,L:0,tl:1.03,ch:[['NB',-.6,2.7],['CH',1.2,-.6]]},
{k:'mail',t:1.75,loc:'B',a:[4.6,1.7,2.4],b:[4.4,1.65,2.25],l:[4.1,1.35,-1.1],fov:38,L:0,tl:2.08,ch:[['CH',3.5,-1.0]]},
{k:'hills',t:3.55,loc:'A',a:[-4.4,1.9,8.5],b:[-3.2,1.8,8.0],l0:[-3.4,1.4,0],l:[-2.4,1.4,0],fov:46,L:0,tl:4.39,ch:[['CH',-3.8,.2,1.25,0]],leaf:1},
{k:'front',t:5.15,loc:'A',a:[60.2,1.6,4.4],b:[60.1,1.55,4.0],l:[60,1.4,-2],fov:42,L:0,tl:5.53,ch:[['CH',60,-4.6,0,.95]]},
{k:'square',t:6.95,loc:'B',a:[1.6,1.7,7.4],b:[1.2,1.65,7.0],l0:[0,1.5,0],l:[-.2,1.4,.2],fov:42,L:0,tl:7.74,ch:[['NB',1.3,3.0],['BK',-.5,3.6],['CH',-.9,-4.0,1.1,0]]},
{k:'rip',t:8.75,loc:'B',a:[1.0,1.25,6.8],b:[1.1,1.2,6.6],l:[1.2,1.1,3],fov:40,L:0,tl:9.39,ch:[['CH',1.2,3.0]]},
{k:'basket',t:10.05,loc:'A',a:[2.0,1.6,6.4],b:[2.2,1.55,6.0],l:[1.2,1.3,0],fov:44,L:1,tl:10.25,ch:[['CH',.4,0,1.1,0]]},
{k:'barrow',t:10.95,loc:'A',a:[-5.0,1.25,5.2],b:[-5.2,1.2,4.9],l:[-6.9,1.0,0],fov:44,L:1,tl:10.99,ch:[['CH',-7.6,0,1.0,0]]},
{k:'roofs',t:11.8,loc:'B',a:[0,10.5,16],b:[0,8.6,15.4],l:[0,4,-30],fov:46,L:2,tl:12.47,ch:[]},
{k:'night',t:13.55,loc:'D',a:[-9.0,1.7,5.0],b:[-9.6,1.65,4.4],l:[-11.2,1.4,.2],fov:40,L:2,tl:14.46,ch:[['CH',-11.5,.4]],mote:1,pl:[[-10.6,1.1,.9,0xffb860,2.2,9],[-12,3,2,0x7a8aff,.3,10]]},
{k:'away',t:15.7,loc:'A',a:[60,1.85,8],b:[60,1.9,7.5],l:[60,1.3,-6],fov:42,L:3,tl:15.98,ch:[['CH',60,2.6,0,-1.1]]},
{k:'trip',t:17.7,loc:'A',a:[-.9,.6,4.6],b:[-1.1,.6,4.3],l:[-2.3,.8,0],fov:44,L:3,tl:18.35,ch:[['CH',-3.6,0,1.25,0]]},
{k:'stone',t:19.75,loc:'A',a:[1.0,1.95,2.9],b:[.9,1.9,2.7],l:[.75,1.65,0],fov:38,L:3,tl:20.33,ch:[['CH',.75,0]],mote:1},
{k:'dream',t:22.35,loc:'E',a:[.4,1.95,3.6],b:[.3,1.95,3.3],l:[.15,1.75,0],fov:40,L:4,tl:22.81,ch:[['CH',0,0]],mote:2},
{k:'oneman',t:25.3,loc:'D',a:[0,1.2,24],b:[0,1.4,22.5],l:[0,4.8,0],fov:46,L:0,tl:25.54,ch:[['CH',0,9]],prog:0,ghost:1},
{k:'first',t:27.7,loc:'D',a:[-13.2,1.4,5.2],b:[-13.0,1.35,4.9],l:[-11.3,.95,.6],fov:40,L:0,tl:27.93,ch:[['CH',-11.6,.9]],prog:.004},
{k:'lapse',t:28.6,loc:'D',a:[8,6.5,34],b:[7,6.2,33],l:[0,5,-8],fov:46,L:0,Ls:[0,2,0,2,0,2,0,1],tl:29.13,ch:[['CH',-10,1]],prog:[.01,.97]},
{k:'years',t:31.4,loc:'D',a:[8.6,1.8,7.4],b:[8.3,1.8,7.0],l:[5.5,2.4,-2],fov:44,L:1,tl:31.73,ch:[['CG',7.2,3.6]],prog:1},
{k:'sweep',t:32.45,loc:'F',a:[-1,2.2,10],b:[-9,7.5,12],l0:[-2,4.5,-2],l:[-14.5,13,-6],fov:46,L:1,tl:34.56,ch:[['CG',-14.5,-6,0,0,15.2]],prog:1},
{k:'pocket',t:35.2,loc:'F',a:[7.6,1.7,2.6],b:[7.45,1.65,2.3],l:[6.5,1.3,-.6],fov:40,L:1,tl:36.71,ch:[['CG',6.6,-.6]],prog:1},
{k:'laugh',t:37.85,loc:'B',a:[.1,1.6,8.0],b:[.05,1.6,7.7],l:[.1,1.4,3.7],fov:40,L:0,tl:37.93,ch:[['NB',.7,3.6],['BK',-.5,3.8]]},
{k:'gate',t:38.75,loc:'F',a:[11.6,1.5,16],b:[11.4,1.5,15.6],l:[10.6,1.8,9],fov:42,L:0,tl:39.26,ch:[['V1',10.0,10.4],['V2',11.4,10.6]],prog:1},
{k:'niche',t:39.9,loc:'F',a:[14.6,2.0,4.0],b:[14.2,2.0,3.7],l:[12.2,1.8,-1.2],fov:40,L:1,tl:41.85,ch:[['CW',12.6,-.6]],prog:1},
{k:'no',t:42.6,loc:'G',a:[0,1.7,4.2],b:[0,1.65,3.9],l:[0,1.3,-1],fov:42,L:5,tl:43.03,ch:[['MY',0,-1.5]]},
{k:'cemgate',t:43.9,loc:'H',a:[.2,1.5,5.5],b:[.1,1.5,5.0],l:[0,1.3,-4],fov:42,L:6,tl:46.02,ch:[['CW',0,-7.4,0,1.45]]},
{k:'tomb',t:47.75,loc:'H',a:[10.5,2.4,8.5],b:[10.0,2.3,8.0],l:[5.5,1.8,-1],fov:44,L:6,tl:49.04,ch:[['CW',3.9,-4.8]],tprog:[0,1]},
{k:'kepi',t:51.15,loc:'H',a:[8.6,1.7,5.4],b:[8.3,1.65,5.0],l:[5.5,1.2,-1.0],fov:40,L:7,tl:52.15,ch:[],tprog:1,leaf:2},
{k:'today',t:52.95,loc:'F',a:[2,9,40],b:[1.5,8.4,38],l:[-1,5,-6],fov:46,L:0,tl:53.5,ch:[['T1',-2,14,0,-.9],['T2',1,17,0,-.95],['T3',4,12,0,-.8],['T4',-5,18,0,-.9],['T5',6.5,16,0,-.85],['T6',-.5,20,0,-.9]],prog:1,today:1},
{k:'stairs',t:56.2,loc:'F',a:[-9.5,2.5,6],b:[-10,8,5],l0:[-14.4,3,-1],l:[-14.2,9,-2],fov:44,L:0,tl:58.34,ch:[['T1',-12.6,-3.0,0,0,3.2],['T3',-13.6,-1.6,0,0,6.4],['T2',-16.2,-2.2,0,0,9.2]],prog:1,today:1},
{k:'final',t:59.3,loc:'F',a:[-12.6,12.2,.2],b:[-12.8,12.0,-.3],l:[-13.9,10.5,-3.2],fov:34,L:0,tl:60.02,ch:[],prog:1,today:1,mote:1}];
SH.forEach((s,i)=>{s.e=i<SH.length-1?SH[i+1].t:END;s.f=s.fade||4;s.Le=s.Ls?s.Ls[s.Ls.length-1]:s.L});
// Zoom-Begrenzung: Startpose so weit zur Endpose ziehen, dass der Bildmaßstab höchstens ZMAX pro Sekunde wächst/schrumpft
const ZMAX=.075;function zrate(s){let mx=0,prev=null;for(let f=Math.round(s.t*30);f<Math.round(s.e*30);f++){const t=f/30,C=camRaw(s,t);const d=Math.hypot(C.p[0]-C.l[0],C.p[1]-C.l[1],C.p[2]-C.l[2]);const sc=1/(d*Math.tan(s.fov*Math.PI/360));if(prev)mx=Math.max(mx,Math.abs(Math.log(sc/prev))*30);prev=sc}return mx}
SH.forEach(s=>{if(s.fast)return;for(let it=0;it<12;it++){const r=zrate(s);if(r<=ZMAX)break;const k=Math.max(.2,ZMAX/r*.97);s.a=lv(s.b,s.a,k);if(s.l0)s.l0=lv(s.l,s.l0,k)}});
// Posen und Gesichter je Figur [Zeit, Wert]
const PT={CH:[[0,'stuff'],[1.75,'post'],[2.62,'stuff'],[3.55,'walk'],[8.75,'stand'],[10.05,'walk'],[10.95,'push'],[11.8,'stand'],[13.55,'build'],[15.7,'walk'],[18.6,'trip'],[19.35,'stand'],[19.75,'examine'],[21.75,'stuff'],[22.35,'stand'],[25.3,'wide'],[27.7,'build']],
CG:[[0,'pocket'],[32.45,'wide'],[35.2,'stuff']],CW:[[0,'touch'],[43.9,'walk'],[47.75,'build'],[50.0,'cane']],
NB:[[0,'peek'],[6.95,'stand'],[37.85,'belly']],BK:[[0,'temple'],[37.85,'belly']],MY:[[0,'stamp']],V1:[[0,'parasol']],V2:[[0,'camera']],
T1:[[0,'walk'],[56.2,'stand']],T2:[[0,'walk'],[56.2,'phone']],T3:[[0,'walk'],[56.2,'point']],T4:[[0,'walk']],T5:[[0,'walk']],T6:[[0,'walk']]};
const FT={CH:[[0,'focus'],[1.75,'happy'],[3.55,'happy'],[5.15,'tired'],[6.95,'neutral'],[9.45,'shock'],[10.05,'tired'],[10.95,'focus'],[13.55,'focus'],[15.7,'neutral'],[18.6,'shock'],[19.75,'shock'],[20.65,'happy'],[22.35,'neutral'],[22.75,'dream'],[25.3,'happy'],[27.7,'focus']],
CG:[[0,'proud'],[32.45,'happy'],[35.2,'happy']],CW:[[0,'dream'],[43.9,'focus'],[50.0,'proud']],
NB:[[0,'scream'],[.42,'screamR'],[6.95,'worried'],[37.85,'laugh']],BK:[[0,'smug'],[37.85,'laugh']],MY:[[0,'smug'],[42.95,'angry']],V1:[[0,'shock']],V2:[[0,'shock']],
T1:[[0,'happy']],T2:[[0,'neutral']],T3:[[0,'happy']],T4:[[0,'neutral']],T5:[[0,'happy']],T6:[[0,'neutral']]};
let R,S,cam;const READY=(async()=>{
try{await Promise.all([document.fonts.load('900 80px Mont'),document.fonts.load('80px Pinyon')])}catch(e){}
R=new THREE.WebGLRenderer({canvas:$('c'),antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(1080,1920,false);
R.outputEncoding=THREE.sRGBEncoding;R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
S=new THREE.Scene();cam=new THREE.PerspectiveCamera(40,1080/1920,.05,400);S.add(cam);
S.background=new THREE.Color(0x7fc8ff);S.fog=new THREE.Fog(0xdfe8ea,20,150);
build();warm();$('go').disabled=false;$('go').textContent='Play';render(0,0);})();
function tex(w,h,fn,rep){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep[0],rep[1])}return t}
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const INK='#1b1f3b',INKH=0x1b1f3b;
