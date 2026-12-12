// Gemalte Canvas2D-Texturen (deterministisch, seeded)
import * as THREE from 'three';
export function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const _c=new THREE.Color();
export function jit(hex,r,amt=.06){_c.set(hex);const h={};_c.getHSL(h);
  _c.setHSL(h.h+(r()-.5)*amt*.25,Math.min(1,Math.max(0,h.s+(r()-.5)*amt)),Math.min(1,Math.max(0,h.l+(r()-.5)*amt*1.4)));return '#'+_c.getHexString()}
export function dabs(x,X,Y,W,H,base,n,r,a=[.03,.08],sz=[.015,.06]){
  for(let i=0;i<n;i++){x.globalAlpha=a[0]+r()*(a[1]-a[0]);x.fillStyle=jit(base,r,.12);
    const rx=(sz[0]+r()*(sz[1]-sz[0]))*Math.max(W,H);x.beginPath();
    x.ellipse(X+r()*W,Y+r()*H,rx,rx*(.3+r()*.5),r()*Math.PI,0,7);x.fill()}x.globalAlpha=1}
export function grime(x,W,H,n,r,col='#2b1f1a'){
  for(let i=0;i<n;i++){const y=H*(1-Math.pow(r(),2.2)*.45);x.globalAlpha=.03+r()*.05;x.fillStyle=col;
    const rx=(.01+r()*.05)*W;x.beginPath();x.ellipse(r()*W,y,rx,rx*.4,0,0,7);x.fill()}x.globalAlpha=1}
export function inkLine(x,pts,r,w=2,a=.55){x.strokeStyle=`rgba(35,26,23,${a})`;x.lineWidth=w;x.lineCap='round';x.lineJoin='round';
  x.beginPath();pts.forEach((p,i)=>{const jx=p[0]+(r()-.5)*2,jy=p[1]+(r()-.5)*2;i?x.lineTo(jx,jy):x.moveTo(jx,jy)});x.stroke()}
export function crack(x,X,Y,len,r){let px=X,py=Y,ang=r()*7;const pts=[[px,py]];
  for(let i=0;i<6;i++){ang+=(r()-.5)*1.2;px+=Math.cos(ang)*len/6;py+=Math.sin(ang)*len/6;pts.push([px,py])}inkLine(x,pts,r,1.6,.45)}
export function tex(w,h,draw,{repeat=null,aniso=8}={}){const c=document.createElement('canvas');c.width=w;c.height=h;
  const x=c.getContext('2d');draw(x,w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=aniso;
  if(repeat){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(repeat[0],repeat[1])}return t}
const cache={};
// einfacher gemalter Materialfarbton (für Requisiten)
export function paint(color,{seed=1,rough=.8,metal=0,n=420,grm=.5,emissive=null,ei=0,size=256}={}){
  const k=[color,seed,rough,metal,emissive,ei].join('|');if(cache[k])return cache[k];const r=rng(seed*977+color.length);
  const map=tex(size,size,(x,W,H)=>{x.fillStyle=color;x.fillRect(0,0,W,H);dabs(x,0,0,W,H,color,n,r);
    if(grm)grime(x,W,H,Math.round(60*grm),r)});
  const m=new THREE.MeshStandardMaterial({map,roughness:rough,metalness:metal});
  if(emissive){m.emissive=new THREE.Color(emissive);m.emissiveIntensity=ei}
  return cache[k]=m}
