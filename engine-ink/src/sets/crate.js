// Gemeinsames Requisit: Holzkiste (ca. 5 x 3 x 2,5 Fuß), in der Reg reist. Vorne Schablonen-Schrift (FRAGILE, PERTH, THIS SIDE UP, C.O.D.),
// Luftlöcher. Rechte Stirnseite ist eine Tür mit Holzriegeln (von innen zu öffnen).
// Zustände über set(o): build (0..1 Bauzustand), lid (0 zu .. 1 offen), door (0..1 Stirntür auf), cod (Stempel C.O.D. sichtbar),
// perth (Ziel-Schrift sichtbar, 0..1 Sprühfortschritt), empty (Inhalt weg), tins (Dose+Flasche innen sichtbar)
import * as THREE from 'three';
import {box,cyl,at,outline,paint,tex,rng,dabs,inkLine,grime,jit} from '../common.js';
export const CR={L:1.52,W:.92,H:.78,T:.035};

function plankTex(w,h,seed,draw){const r=rng(seed);return tex(w,h,(x,W,H)=>{x.fillStyle='#c9965a';x.fillRect(0,0,W,H);
  const n=5;for(let i=0;i<n;i++){x.fillStyle=jit('#c9965a',r,.09);x.fillRect(0,i*H/n,W,H/n-3);
    for(let k=0;k<6;k++){x.strokeStyle='rgba(110,70,35,.35)';x.lineWidth=2;x.beginPath();const y=i*H/n+r()*H/n;x.moveTo(0,y);x.bezierCurveTo(W*.3,y+(r()-.5)*10,W*.6,y+(r()-.5)*10,W,y+(r()-.5)*8);x.stroke()}
    inkLine(x,[[0,i*H/n],[W,i*H/n]],r,3,.7)}
  // Querlatten + Nägel
  x.fillStyle='#a8763f';x.fillRect(0,0,W*.06,H);x.fillRect(W*.94,0,W*.06,H);inkLine(x,[[W*.06,0],[W*.06,H]],r,3,.8);inkLine(x,[[W*.94,0],[W*.94,H]],r,3,.8);
  x.fillStyle='#3a3430';for(let i=0;i<n;i++)for(const xx of [W*.03,W*.97]){x.beginPath();x.arc(xx,i*H/n+H/n/2,4,0,7);x.fill()}
  dabs(x,0,0,W,H,'#c9965a',Math.round(W*H/300),r,[.03,.08]);grime(x,W,H,Math.round(W*H/2000),r,'#6a4a2a');
  if(draw)draw(x,W,H);x.strokeStyle='#231a17';x.lineWidth=10;x.strokeRect(0,0,W,H)})}
const STEN=(x,t,px,cx,cy,col='#231a17',rot=0)=>{x.save();x.translate(cx,cy);x.rotate(rot);x.font=`900 ${px}px Poppins`;x.textAlign='center';x.textBaseline='middle';x.fillStyle=col;x.globalAlpha=.88;x.fillText(t,0,0);x.restore()};

export function makeCrate({seed=1}={}){const g=new THREE.Group();const {L,W,H,T}=CR;
  const front=(perth,cod)=>plankTex(1024,540,seed,(x,w,h)=>{STEN(x,'FRAGILE',86,w*.3,h*.22,'#c9342b',-.04);
    // Pfeil + THIS SIDE UP
    x.save();x.translate(w*.78,h*.42);x.fillStyle='#231a17';x.globalAlpha=.88;x.beginPath();x.moveTo(0,-120);x.lineTo(60,-40);x.lineTo(22,-40);x.lineTo(22,60);x.lineTo(-22,60);x.lineTo(-22,-40);x.lineTo(-60,-40);x.closePath();x.fill();x.restore();
    STEN(x,'THIS SIDE UP',38,w*.78,h*.66);
    if(perth>0){x.save();x.beginPath();x.rect(0,0,w*.08+w*.62*perth,h);x.clip();STEN(x,'PERTH  W.A.',104,w*.36,h*.56);STEN(x,'AIR FREIGHT',44,w*.36,h*.76);x.restore()}
    if(cod){x.save();x.translate(w*.2,h*.82);x.rotate(-.12);x.strokeStyle='#d6322b';x.lineWidth=9;x.globalAlpha=.9;x.strokeRect(-110,-42,220,84);x.restore();STEN(x,'C.O.D.',58,w*.2,h*.82,'#d6322b',-.12)}
    // Luftlöcher
    x.fillStyle='#120c08';for(const [hx,hy] of [[.1,.12],[.16,.12],[.9,.12],[.6,.12]]){x.beginPath();x.arc(w*hx,h*hy,9,0,7);x.fill()}});
  const FT={};const ftex=(p,c)=>{const k=Math.round(p*4)+'_'+(c?1:0);return FT[k]||(FT[k]=front(Math.round(p*4)/4,c))};
  const side=plankTex(512,540,seed+1,(x,w,h)=>{x.fillStyle='#120c08';for(const hy of [.2,.5,.8]){x.beginPath();x.arc(w*.5,h*hy,10,0,7);x.fill()}});
  const lidT=plankTex(1024,600,seed+2,(x,w,h)=>{STEN(x,'HANDLE WITH CARE',70,w/2,h/2,'#231a17')});
  const inner=paint('#a8763f',{seed:seed+3,rough:.8});
  const mF=new THREE.MeshStandardMaterial({map:ftex(1,true),roughness:.85});const mS=new THREE.MeshStandardMaterial({map:side,roughness:.85});const mL=new THREE.MeshStandardMaterial({map:lidT,roughness:.85});
  const panel=(w,h,d,mat)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),[mat,mat,inner,inner,mat,inner]);m.castShadow=m.receiveShadow=true;return m};
  const bottom=panel(L,T,W,inner);at(bottom,0,T/2,0);g.add(bottom);
  const fw=new THREE.Mesh(new THREE.BoxGeometry(L,H,T),[inner,inner,inner,inner,mF,inner]);fw.castShadow=fw.receiveShadow=true;at(fw,0,H/2,W/2-T/2);g.add(outline(fw,1.012,.9,{boil:false}));
  const bw=new THREE.Mesh(new THREE.BoxGeometry(L,H,T),[inner,inner,inner,inner,inner,mF]);bw.castShadow=bw.receiveShadow=true;at(bw,0,H/2,-W/2+T/2);g.add(bw);
  const lw=new THREE.Mesh(new THREE.BoxGeometry(T,H,W-2*T),[inner,mS,inner,inner,inner,inner]);lw.castShadow=lw.receiveShadow=true;at(lw,-L/2+T/2,H/2,0);g.add(lw);
  // Stirntür rechts: Scharnier an der vorderen Kante (z=+W/2), dreht nach außen
  const doorP=new THREE.Group();at(doorP,L/2-T/2,0,W/2-T);g.add(doorP);
  const dw=new THREE.Mesh(new THREE.BoxGeometry(T,H,W-2*T),[mS,inner,inner,inner,inner,inner]);dw.castShadow=dw.receiveShadow=true;dw.position.set(0,H/2,-(W-2*T)/2);doorP.add(dw);
  const pegM=paint('#6b4228',{seed:seed+4});for(const py of [.2,.58]){const pg=box(.05,.05,.14,pegM,{bevel:.01});pg.position.set(-.03,H*py,-(W-2*T)/2);doorP.add(pg)}
  // Deckel: Scharnier hinten oben
  const lidP=new THREE.Group();at(lidP,0,H,-W/2);g.add(lidP);
  const lid=new THREE.Mesh(new THREE.BoxGeometry(L+.04,T,W+.04),[inner,inner,mL,inner,inner,inner]);lid.castShadow=lid.receiveShadow=true;lid.position.set(0,T/2,W/2);lidP.add(outline(lid,1.01,.9,{boil:false}));
  // Inhalt: Dose, Wasserflasche, Kissen
  const stuff=new THREE.Group();const tin=cyl(.06,.06,.11,paint('#c9ccd6',{seed:seed+5,metal:.3,rough:.35}),14);at(tin,.45,T+.055,.15);stuff.add(tin);
  const tl=cyl(.061,.061,.06,paint('#2f9e44',{seed:seed+6}),14);at(tl,.45,T+.055,.15);stuff.add(tl);
  const bo=cyl(.045,.05,.24,new THREE.MeshStandardMaterial({color:0x8fd3ff,roughness:.15,transparent:true,opacity:.75}),12);at(bo,.55,T+.12,-.15);stuff.add(bo);
  const pil=box(.4,.1,.3,paint('#f4efe6',{seed:seed+7}),{bevel:.05});at(pil,-.5,T+.05,0);stuff.add(pil);g.add(stuff);
  const parts=[bottom,bw,lw,fw,doorP];
  function set(o){const b=o.build??1;parts.forEach((p,i)=>{const k=Math.min(1,Math.max(0,b*5-i));p.visible=k>0;p.scale.set(1,Math.max(.001,k),1)});
    lidP.visible=b>=1;lidP.rotation.x=-(o.lid||0)*1.9;doorP.rotation.y=-(o.door||0)*1.7;
    mF.map=ftex(o.perth??1,o.cod!==false);stuff.visible=!!o.tins&&!o.empty}
  set({});return {g,set};
}
