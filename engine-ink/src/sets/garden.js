// Set: Garten mit Zaun (Spit, Don't Rinse, Analogie „Zaun streichen, dann nass abspritzen“). Look toy-day: Himmel kommt aus der Welt (Kuppel).
// Dominant: Grün (Rasen, Hecke) + Ziegelrot (Hauswand), Akzent: frisch blauer Zaun + Schild WET PAINT.
// Zustände: painted (0..1, Anteil der Latten blau von links), wash (0..1, Farbe läuft ab: Latten blass, Tropfspuren, Pfütze)
import * as THREE from 'three';
import {box,cyl,sph,at,outline,paint,tex,rng,planeWith,dabs} from '../common.js';
export const FENCE={z:-.6,x0:-1.8,x1:1.8,h:1.05};

export function buildGarden(scene,origin,opts={}){
  const G=new THREE.Group();G.position.copy(origin);scene.add(G);const r=rng(9501);
  const ol=(m,s=1.03)=>{G.add(m);outline(m,s,.9,{boil:false});return m};
  // Rasen mit Grasbüscheln und Gänseblümchen (Detail im unteren Drittel)
  const grass=new THREE.Mesh(new THREE.PlaneGeometry(30,24),new THREE.MeshStandardMaterial({map:tex(1024,1024,(c,w,h)=>{c.fillStyle='#55a347';c.fillRect(0,0,w,h);dabs(c,0,0,w,h,'#55a347',900,rng(951));
      c.strokeStyle='#2f7a35';c.lineWidth=4;for(let k=0;k<900;k++){const x=r()*w,y=r()*h;c.beginPath();c.moveTo(x,y);c.lineTo(x-4,y-14);c.moveTo(x,y);c.lineTo(x+5,y-12);c.stroke()}
      for(let k=0;k<120;k++){const x=r()*w,y=r()*h;c.fillStyle='#ffffff';for(let a=0;a<5;a++){c.beginPath();c.arc(x+Math.cos(a*1.26)*5,y+Math.sin(a*1.26)*5,4,0,7);c.fill()}c.fillStyle='#f2c230';c.beginPath();c.arc(x,y,3,0,7);c.fill()}},{repeat:[10,8]}),roughness:.95}));
  grass.rotation.x=-Math.PI/2;grass.position.set(0,0,-4);grass.receiveShadow=true;G.add(grass);
  // Hauswand hinten (Ziegel) mit Fenster, Regenrinne
  const brT=tex(1400,700,(c,w,h)=>{c.fillStyle='#b8573a';c.fillRect(0,0,w,h);const bw=70,bh=30;for(let y=0;y<h;y+=bh)for(let x=-(y/bh%2)*bw/2;x<w;x+=bw){c.fillStyle=r()<.3?'#a34a30':r()<.5?'#c46446':'#b8573a';c.fillRect(x+3,y+3,bw-6,bh-6)}
    c.strokeStyle='#e8d6bf';c.lineWidth=5;for(let y=0;y<=h;y+=bh){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke()}});
  const wall=box(9,4.2,.3,new THREE.MeshStandardMaterial({map:brT,roughness:.9}),{bevel:.02});at(wall,0,2.1,-4.2);ol(wall,1.005);
  const wT=tex(400,400,(c,w,h)=>{c.fillStyle='#ffe7a6';c.fillRect(0,0,w,h);c.fillStyle='#e8262b';c.fillRect(0,0,w*.18,h);c.fillRect(w*.82,0,w*.18,h);c.strokeStyle='#f4f1ea';c.lineWidth=26;c.strokeRect(13,13,w-26,h-26);c.beginPath();c.moveTo(w/2,0);c.lineTo(w/2,h);c.moveTo(0,h/2);c.lineTo(w,h/2);c.stroke()});
  for(const x of [-2.2,1.6]){const wi=planeWith(wT,1.0,1.0,{emissive:.25});wi.position.set(x,2.3,-4.04);G.add(wi);const sb=box(1.15,.08,.18,paint('#f4f1ea',{seed:952}),{bevel:.02});at(sb,x,1.76,-3.98);ol(sb,1.03)}
  // Hecke hinter dem Zaun, Bäume
  for(let i=0;i<9;i++){const h=sph(.55,paint(i%2?'#2f8a4a':'#3a9a50',{seed:953+i}));h.scale.set(1.2,.9,.8);at(h,-4+i,.55,-2.6);ol(h,1.03)}
  for(const [tx,tz,s] of [[-3.2,-3.5,1.2],[3.4,-3.3,1.4]]){G.add(at(cyl(.12*s,.15*s,1.6*s,paint('#6b4228',{seed:956}),8),tx,.8*s,tz));const cr=sph(.95*s,paint('#2f8a4a',{seed:957}));ol(at(cr,tx,2.1*s,tz),1.04);
    for(let k=0;k<5;k++){const ap=sph(.08,paint('#e8262b',{seed:958}));at(ap,tx+Math.cos(k*1.3)*.7*s,2.0*s+Math.sin(k*2)*.4,tz+.6*s);ol(ap,1.1)}}
  // Zaun: Latten mit Spitzen, zwei Querriegel
  const wood=paint('#c9a06a',{seed:960,rough:.8}),blue=new THREE.MeshStandardMaterial({color:'#2e7be0',roughness:.35}),pale=new THREE.MeshStandardMaterial({color:'#8fb4d8',roughness:.7});
  for(const y of [.3,.8]){const rail=box(FENCE.x1-FENCE.x0+.2,.08,.05,wood,{bevel:.015});at(rail,0,y,FENCE.z-.05);ol(rail,1.01)}
  const pick=[];const N=22;for(let i=0;i<N;i++){const x=FENCE.x0+(i+.5)*(FENCE.x1-FENCE.x0)/N;const g=new THREE.Group();
    const b=box(.11,FENCE.h,.035,wood,{bevel:.01});b.position.y=FENCE.h/2;g.add(b);outline(b,1.05,.9,{boil:false});
    const tip=new THREE.Mesh(new THREE.ConeGeometry(.078,.12,4),wood);tip.rotation.y=Math.PI/4;tip.position.y=FENCE.h+.06;tip.scale.z=.45;g.add(tip);
    g.position.set(x,0,FENCE.z);G.add(g);pick.push({x,b,tip})}
  // Tropfspuren + Pfütze (Zustand wash)
  const dripT=tex(256,512,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='rgba(46,123,224,.9)';for(let k=0;k<6;k++){const x=20+k*40,l=200+((k*97)%260);c.fillRect(x,0,14,l);c.beginPath();c.arc(x+7,l,12,0,7);c.fill()}});
  const drips=[];for(let i=0;i<N;i+=2){const d=new THREE.Mesh(new THREE.PlaneGeometry(.12,.6),new THREE.MeshBasicMaterial({map:dripT,transparent:true,depthWrite:false}));d.position.set(pick[i].x,.55,FENCE.z+.025);d.userData.noAO=true;G.add(d);drips.push(d)}
  const pud=new THREE.Mesh(new THREE.CircleGeometry(1,40),new THREE.MeshStandardMaterial({color:'#4a8fe8',roughness:.05,transparent:true,opacity:.8}));pud.rotation.x=-Math.PI/2;pud.scale.set(1.6,.35,1);pud.position.set(-.4,.008,FENCE.z+.35);G.add(pud);
  // Schild WET PAINT auf Pfahl, Farbeimer, Gießkanne, Blumenbeet vorn (Vordergrund)
  const sT=tex(600,300,(c,w,h)=>{c.fillStyle='#fffaf0';c.fillRect(0,0,w,h);c.strokeStyle='#1c1614';c.lineWidth=20;c.strokeRect(10,10,w-20,h-20);c.fillStyle='#e8262b';c.font='800 110px Poppins';c.textAlign='center';c.fillText('WET',w/2,130);c.fillText('PAINT',w/2,250)});
  const post=cyl(.03,.03,1.3,paint('#8a5a34',{seed:961}),8);at(post,1.25,.65,FENCE.z+.35);G.add(post);const sg=planeWith(sT,.5,.25);sg.position.set(1.25,1.2,FENCE.z+.37);G.add(sg);
  const sgb=box(.54,.29,.03,paint('#1c1614',{seed:962}),{bevel:.01});at(sgb,1.25,1.2,FENCE.z+.35);G.add(sgb);
  const can=cyl(.16,.15,.3,paint('#c9d3dc',{seed:963,metal:.35}),20);at(can,-1.05,.15,FENCE.z+.55);ol(can,1.04);const pt=new THREE.Mesh(new THREE.CircleGeometry(.15,20),blue);pt.rotation.x=-Math.PI/2;pt.position.set(-1.05,.302,FENCE.z+.55);G.add(pt);
  const lbl=planeWith(tex(256,128,(c,w,h)=>{c.fillStyle='#2e7be0';c.fillRect(0,0,w,h);c.fillStyle='#fffaf0';c.font='800 54px Poppins';c.textAlign='center';c.fillText('BLUE',w/2,82)}),.24,.12);lbl.position.set(-1.05,.16,FENCE.z+.711);G.add(lbl);
  for(let i=0;i<14;i++){const x=-2.2+i*.34,z=1.6+(i%2)*.2;const st=cyl(.01,.01,.3,paint('#2f7a35',{seed:964}),5);at(st,x,.15,z);G.add(st);
    const f=sph(.07,paint(['#e8262b','#f2c230','#ff7aa8','#7a3fb0'][i%4],{seed:965+i%4}));f.scale.set(1,.6,1);at(f,x,.32,z);ol(f,1.1)}
  const bed=box(5,.12,.5,paint('#6b4228',{seed:969}),{bevel:.03});at(bed,-.0,.06,1.7);ol(bed,1.01);
  const hoseReel=cyl(.22,.22,.08,paint('#3fae4f',{seed:970}),20);hoseReel.rotation.x=Math.PI/2;at(hoseReel,2.0,.3,FENCE.z+.3,0,Math.PI/2);ol(hoseReel,1.05);
  return {G,origin,
    lighting:{'toy-day':{toLight:[.45,.8,.6],center:[0,1,-1],extent:6}},
    apply(o){const p=o.painted??1,w=o.wash||0;const k=Math.round(p*N);pick.forEach((q,i)=>{const m=i<k?(w>.5?pale:blue):wood;q.b.material=m;q.tip.material=m});
      drips.forEach((d,i)=>{d.visible=w>0&&i*2<k;d.scale.y=Math.max(.01,w);d.position.y=.85-.3*w});pud.visible=w>0;pud.scale.set(1.6*w+.01,.35*w+.01,1)}};
}
