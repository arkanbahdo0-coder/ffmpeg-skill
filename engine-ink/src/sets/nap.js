// Sets für „Nappuccino“ (neben napoffice.js): Pausenecke/Wohnung (lounge), Schlaflabor (lab), Schema-Tafel (schema), Rastplatz (rest).
// Muster wie office.js: build*(scene,origin,opts) → {G,R,origin,lighting,apply(o,t,preset,cam,lt)}.
import * as THREE from 'three';
import {box,cyl,sph,at,outline,paint,tex,rng,dabs,planeWith,glow,room,wallTex} from '../common.js';
const INK='#1c1614';
const ol=(G,m,s=1.03)=>{G.add(outline(m,s,.92,{boil:false}));return m};
// Canvas-Textur, die apply() neu zeichnen kann
function live(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;
  let key=null;return {t,set(k,...a){if(k===key)return;key=k;const x=c.getContext('2d');x.clearRect(0,0,w,h);draw(x,w,h,...a);t.needsUpdate=true}}}
function sign(x,w,h,txt,{bg='#fffaf0',fg=INK,size=.42,bd=INK}={}){x.fillStyle=bg;x.fillRect(0,0,w,h);x.strokeStyle=bd;x.lineWidth=Math.max(8,h*.06);x.strokeRect(x.lineWidth/2,x.lineWidth/2,w-x.lineWidth,h-x.lineWidth);
  x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';const L=txt.split('\n');x.font=`800 ${h*size/Math.max(1,L.length*.8)}px Poppins`;L.forEach((s,i)=>x.fillText(s,w/2,h/2+(i-(L.length-1)/2)*h*size*1.05/Math.max(1,L.length*.8)))}
// Fernkulisse hinter einem Fenster/Horizont (KI-Bild, Seitenverhältnis 941:1672); y0 = Welt-Höhe der Bildmitte-Marke frac
function farPlane(G,url,{W=3.6,x=0,z=-6,eye=1.75,frac=.42,fallback='#ffcf8a'}={}){const H=W*1672/941;let t;
  if(url){t=new THREE.TextureLoader().load(url);t.colorSpace=THREE.SRGBColorSpace}else t=tex(64,64,(c,w,h)=>{c.fillStyle=fallback;c.fillRect(0,0,w,h)});
  const m=new THREE.Mesh(new THREE.PlaneGeometry(W,H),new THREE.MeshBasicMaterial({map:t,toneMapped:false,fog:false}));m.position.set(x,eye-frac*H+H/2,z);m.userData.noAO=true;G.add(m);return m}
const tiles=(a,b,n=8,s=1400)=>tex(s,s,(c,w,h)=>{const q=w/n;for(let i=0;i<n;i++)for(let j=0;j<n;j++){c.fillStyle=(i+j)%2?a:b;c.fillRect(i*q,j*q,q,q);c.strokeStyle='rgba(20,20,30,.45)';c.lineWidth=4;c.strokeRect(i*q,j*q,q,q)}dabs(c,0,0,w,h,a,400,rng(n*7))});

// ---------- Pausenecke / Wohnung: Sofa, Kaffeemaschine, Kühlschrank „BREAK“, Wecker, Duschtür, Haustür ----------
export const LOUNGE={x0:-2.6,x1:2.6,z0:-2.0,z1:3.4,h:2.8};
export function buildLounge(scene,origin,opts={}){
  const G=new THREE.Group();G.position.copy(origin);scene.add(G);const R=LOUNGE,r=rng(7201),W=R.x1-R.x0,D=R.z1-R.z0;
  const wm={};const wallMat=k=>wm[k]||(wm[k]=new THREE.MeshStandardMaterial({map:wallTex(k==='B'||k==='F'?W+.3:D,R.h,{B:721,L:722,R:723,F:724}[k],{top:'#f2c230',bottom:'#c9542b',band:.9,bricks:false,pattern:'damask',P:220}),roughness:.85}));
  const floorMat=new THREE.MeshStandardMaterial({map:tiles('#2f8f8a','#36a39d'),roughness:.8});
  const WIN={a0:-2.0,a1:-.7,y0:1.05,y1:2.35};room(G,R,{wallMat,floorMat,ceilMat:new THREE.MeshStandardMaterial({color:'#f6efe2'}),holes:{B:[WIN]}});
  farPlane(G,opts.bg&&opts.bg.url,{W:3.2,x:-1.35,z:R.z0-2.4});
  const fr=paint('#f4f1ea',{seed:725});const wx=(WIN.a0+WIN.a1)/2;for(const y of [WIN.y0,WIN.y1]){ol(G,at(box(WIN.a1-WIN.a0+.12,.08,.16,fr,{bevel:.015}),wx,y,R.z0))}
  for(const x of [WIN.a0,wx,WIN.a1])G.add(at(box(.08,WIN.y1-WIN.y0,.16,fr,{bevel:.015}),x,(WIN.y0+WIN.y1)/2,R.z0));
  // Teppich mit Rautenmuster vor dem Sofa
  const rugT=tex(800,500,(c,w,h)=>{c.fillStyle='#2f4f7a';c.fillRect(0,0,w,h);c.fillStyle='#f2c230';for(let i=0;i<8;i++)for(let j=0;j<5;j++){c.beginPath();c.moveTo(50+i*100,50+j*100-30);c.lineTo(80+i*100,50+j*100);c.lineTo(50+i*100,80+j*100);c.lineTo(20+i*100,50+j*100);c.fill()}
    c.strokeStyle='#e8262b';c.lineWidth=18;c.strokeRect(14,14,w-28,h-28)});
  const rug=new THREE.Mesh(new THREE.PlaneGeometry(2.6,1.6),new THREE.MeshStandardMaterial({map:rugT,roughness:.95}));rug.rotation.x=-Math.PI/2;rug.position.set(.3,.006,.1);rug.receiveShadow=true;G.add(rug);
  // Sofa (rot) an der Rückwand rechts
  const SF={x:.6,z:-1.35};const red=paint('#d8343a',{seed:726,rough:.7});
  ol(G,at(box(2.0,.42,.85,red,{bevel:.08}),SF.x,.25,SF.z));ol(G,at(box(2.0,.55,.22,red,{bevel:.08}),SF.x,.72,SF.z-.36));
  for(const s of [-1,1])ol(G,at(box(.22,.62,.85,red,{bevel:.08}),SF.x+s*1.0,.38,SF.z));
  for(const [dx,col] of [[-.55,'#f2c230'],[.5,'#36a39d']])ol(G,at(box(.38,.34,.14,paint(col,{seed:727}),{bevel:.07}),SF.x+dx,.66,SF.z-.18,0,-.25,dx*.2));
  const pillow=ol(G,at(box(.5,.12,.32,paint('#fffaf0',{seed:728}),{bevel:.05}),SF.x-.7,.52,SF.z+.05));
  // Beistelltisch mit Wecker (Text per Zustand)
  ol(G,at(cyl(.22,.22,.04,paint('#7a4a2a',{seed:729}),20),SF.x+1.45,.5,SF.z+.05));G.add(at(cyl(.03,.03,.5,paint(INK,{seed:730}),8),SF.x+1.45,.25,SF.z+.05));
  const alarm=live(512,300,(x,w,h,txt,ringing)=>{x.fillStyle=ringing?'#ffe14a':'#1c1614';x.fillRect(0,0,w,h);x.fillStyle=ringing?'#1c1614':'#ff4b3a';x.font='800 150px Poppins';x.textAlign='center';x.textBaseline='middle';x.fillText(txt,w/2,h/2+8)});
  const ab=ol(G,at(box(.34,.22,.14,paint('#e8262b',{seed:731}),{bevel:.04}),SF.x+1.45,.64,SF.z+.05,-.35));
  const af=planeWith(alarm.t,.28,.165,{emissive:.9});af.position.z=.072;ab.add(af);for(const s of [-1,1]){const b=sph(.06,paint('#f2c230',{seed:732,metal:.4}));b.position.set(s*.11,.14,0);ab.add(b)}
  // Küchenzeile links: Theke, Kaffeemaschine, Kühlschrank mit BREAK-Zettel
  const KX=-2.2;ol(G,at(box(.6,.9,1.5,paint('#fffaf0',{seed:733}),{bevel:.02}),KX,.45,.3));ol(G,at(box(.66,.05,1.56,paint('#7a4a2a',{seed:734}),{bevel:.01}),KX,.92,.3));
  const cm=new THREE.Group();ol(cm,box(.3,.4,.3,paint(INK,{seed:735,rough:.35}),{bevel:.03}));const cp=cyl(.07,.07,.05,paint('#9aa0ad',{seed:736,metal:.5}),12);cp.position.set(.12,-.08,0);cm.add(cp);
  const cl=sph(.025,glow('#7dff8a',3));cl.position.set(.16,.12,.06);cm.add(cl);at(cm,KX+.05,1.15,.6,Math.PI/2);G.add(cm);
  ol(G,at(cyl(.06,.05,.1,paint('#e8262b',{seed:737}),12),KX+.12,1.0,.2));
  const fridge=ol(G,at(box(.7,1.85,.7,paint('#dfe7ee',{seed:738,rough:.4}),{bevel:.04}),KX,.93,-1.35));
  const brk=planeWith(tex(400,300,(c,w,h)=>sign(c,w,h,'BREAK',{bg:'#ffe14a'})),.34,.25);brk.position.set(KX+.36,1.25,-1.35);brk.rotation.y=Math.PI/2;brk.rotation.z=.06;G.add(brk);
  G.add(at(box(.03,.5,.04,paint('#9aa0ad',{seed:739,metal:.5}),{bevel:.01}),KX+.36,1.0,-1.62));
  // Duschtür (rechte Wand) und Haustür (rechts vorn) mit Schild
  const door=(z,col,label)=>{const d=ol(G,at(box(.06,2.05,.9,paint(col,{seed:740}),{bevel:.02}),R.x1-.04,1.02,z));const s=planeWith(tex(400,160,(c,w,h)=>sign(c,w,h,label,{bg:'#fffaf0',size:.5})),.4,.16);s.position.set(R.x1-.08,1.7,z);s.rotation.y=-Math.PI/2;G.add(s);
    const k=sph(.04,paint('#f2c230',{seed:741,metal:.6}));k.position.set(R.x1-.09,1.0,z-.32);G.add(k);return d};
  door(-.6,'#36a39d','SHOWER');door(1.3,'#7a4a2a','FRONT DOOR');
  // RING!-Schild an der Haustür (Zustand), Dampfwolke an der Duschtür
  const ring=planeWith(tex(512,256,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='#ffe14a';c.strokeStyle=INK;c.lineWidth=14;c.beginPath();for(let i=0;i<16;i++){const a=i/16*Math.PI*2,rr=i%2?90:125;c.lineTo(w/2+Math.cos(a)*rr*1.8,h/2+Math.sin(a)*rr*.9)}c.closePath();c.fill();c.stroke();
    c.fillStyle=INK;c.font='800 96px Poppins';c.textAlign='center';c.textBaseline='middle';c.fillText('RING!',w/2,h/2+4)}),.7,.35,{transparent:true});ring.material.toneMapped=false;ring.position.set(R.x1-.12,1.9,1.3);ring.rotation.y=-Math.PI/2;G.add(ring);
  const steam=new THREE.Group();for(let i=0;i<5;i++){const s=sph(.12+r()*.08,new THREE.MeshStandardMaterial({color:'#ffffff',transparent:true,opacity:.75}));s.position.set(-.05,1.9+r()*.4,-.6+(r()-.5)*.6);s.userData.noAO=true;steam.add(s)}G.add(steam);
  // Stehlampe hinter dem Sofa (warme Quelle)
  G.add(at(cyl(.02,.02,1.5,paint(INK,{seed:742}),8),SF.x-1.35,.75,SF.z-.2));const ls=ol(G,at(cyl(.12,.2,.26,paint('#f2c230',{seed:743}),16,{open:true}),SF.x-1.35,1.55,SF.z-.2));ls.material.side=THREE.DoubleSide;
  const lb=sph(.06,glow('#ffe2a0',2));lb.position.set(SF.x-1.35,1.5,SF.z-.2);lb.userData.noAO=true;G.add(lb);
  // Pflanze vorn links (Vordergrund)
  ol(G,at(cyl(.18,.14,.36,paint('#fffaf0',{seed:744}),14),-1.4,.18,1.9));for(let i=0;i<8;i++){const a=i/8*Math.PI*2;const lf=sph(.15,paint(i%2?'#2f8a4a':'#3fa85a',{seed:745+i}));lf.scale.set(1,.35,1.6);ol(G,at(lf,-1.4+Math.cos(a)*.22,.6+r()*.5,1.9+Math.sin(a)*.2,a,.5,0),1.06)}
  return {G,R,origin,SOFA:SF,
    lighting:{'toy-interior':{toLight:[.6,.7,.35],center:[0,1,-.3],extent:3.8,practicals:[{pos:[SF.x-1.35,1.5,SF.z-.2],color:'#ffd59a',intensity:1.2,distance:3.5}]}},
    apply(o){alarm.set((o.alarm||'0:00')+(o.ringing?'!':''),o.alarm||'0:00',!!o.ringing);ring.visible=!!o.ring;steam.visible=!!o.steam;pillow.visible=o.pillow!==false}};
}

// ---------- Schlaflabor: Fahrsimulator mit Straßenbild + Fehlerbalken, Liege, Sanduhr-Schild, Vergleichstafel ----------
export const LAB={x0:-2.8,x1:2.8,z0:-2.2,z1:3.4,h:3.0};
export function buildLab(scene,origin,opts={}){
  const G=new THREE.Group();G.position.copy(origin);scene.add(G);const R=LAB,r=rng(7301),W=R.x1-R.x0,D=R.z1-R.z0;
  const wm={};const wallMat=k=>wm[k]||(wm[k]=new THREE.MeshStandardMaterial({map:wallTex(k==='B'||k==='F'?W+.3:D,R.h,{B:731,L:732,R:733,F:734}[k],{top:'#e9f2f6',bottom:'#2f6fb0',band:1.1,bricks:false,pattern:'stripes',P:200}),roughness:.8}));
  room(G,R,{wallMat,floorMat:new THREE.MeshStandardMaterial({map:tiles('#d9dde3','#c3c8d2',10),roughness:.6}),ceilMat:new THREE.MeshStandardMaterial({color:'#f4f6f8'})});
  // Deckenleuchten (Lichtquellen sichtbar)
  for(const x of [-1.4,1.4]){const l=box(1.2,.05,.3,glow('#f4fbff',2.2),{bevel:.01});l.userData.noAO=true;at(l,x,R.h-.03,0);G.add(l)}
  // Fahrsimulator: großer Bildschirm an der Rückwand, Sitz, Lenkrad, Pedale
  const road=live(1280,720,(x,w,h,k)=>{const g=x.createLinearGradient(0,0,0,h*.45);g.addColorStop(0,'#4a8ff0');g.addColorStop(1,'#bfe0ff');x.fillStyle=g;x.fillRect(0,0,w,h*.45);
    x.fillStyle='#5fb35a';x.fillRect(0,h*.45,w,h*.55);x.fillStyle='#4a4e5a';x.beginPath();x.moveTo(w*.46,h*.45);x.lineTo(w*.54,h*.45);x.lineTo(w*.95,h);x.lineTo(w*.05,h);x.fill();
    x.strokeStyle='#ffffff';x.lineWidth=10;x.setLineDash([40,50]);x.lineDashOffset=-k*90;x.beginPath();x.moveTo(w/2,h*.46);x.lineTo(w/2,h);x.stroke();x.setLineDash([]);
    for(const [tx,ty,s] of [[.2,.5,1],[.82,.52,.8],[.1,.62,1.4],[.92,.66,1.5]]){x.fillStyle='#2f7a3a';x.beginPath();x.arc(w*tx,h*ty-40*s,40*s,0,7);x.fill();x.strokeStyle=INK;x.lineWidth=6;x.stroke()}});
  const SCR={x:-.2,y:1.55,z:R.z0+.06};ol(G,at(box(2.3,1.38,.08,paint(INK,{seed:735}),{bevel:.03}),SCR.x,SCR.y,R.z0+.02),1.01);
  const scr=planeWith(road.t,2.16,1.22,{emissive:1});scr.position.set(SCR.x,SCR.y,SCR.z+.01);G.add(scr);
  // Fehlerbalken über dem Bildschirm (Zustand: barA, barB in %)
  const bars=live(1024,420,(x,w,h,a,b,cap)=>{x.fillStyle='#fffaf0';x.fillRect(0,0,w,h);x.strokeStyle=INK;x.lineWidth=12;x.strokeRect(6,6,w-12,h-12);
    x.fillStyle=INK;x.font='800 48px Poppins';x.textAlign='center';x.fillText(cap,w/2,62);
    const bar=(cx,v,col,lab)=>{const H=250,y0=h-60;x.fillStyle='#e3e6ee';x.fillRect(cx-90,y0-H,180,H);x.fillStyle=col;x.fillRect(cx-90,y0-H*v/40,180,H*v/40);x.strokeStyle=INK;x.lineWidth=8;x.strokeRect(cx-90,y0-H,180,H);
      x.fillStyle=INK;x.font='800 64px Poppins';x.fillText(Math.round(v)+'%',cx,y0-H*v/40-14<100?130:y0-H*v/40-14);x.font='700 34px Poppins';x.fillText(lab,cx,h-18)};
    bar(w*.3,a,'#e8762b','COFFEE ONLY');bar(w*.7,b,'#2fb5a6','COFFEE + NAP')});
  const bp=planeWith(bars.t,1.5,.62,{emissive:.25});bp.position.set(SCR.x,2.62,R.z0+.06);G.add(bp);
  const seat=new THREE.Group();const sb=paint('#2f4f7a',{seed:736});ol(seat,box(.55,.12,.55,sb,{bevel:.04}));const sbk=box(.55,.75,.12,sb,{bevel:.04});sbk.position.set(0,.4,.28);sbk.rotation.x=-.12;seat.add(sbk);ol(seat,sbk);
  at(seat,SCR.x,.5,-.25);G.add(seat);G.add(at(cyl(.05,.05,.45,paint(INK,{seed:737}),8),SCR.x,.23,-.25));
  const wheel=new THREE.Mesh(new THREE.TorusGeometry(.17,.025,10,32),paint(INK,{seed:738}));at(wheel,SCR.x,.95,-.75,0,-.5);G.add(wheel);G.add(at(cyl(.025,.025,.5,paint('#9aa0ad',{seed:739,metal:.5}),8),SCR.x,.75,-.82,0,.4));
  // Liege rechts mit Kissen und EEG-Kappe
  const COT={x:1.6,z:-1.2};ol(G,at(box(.75,.12,1.9,paint('#36a39d',{seed:740}),{bevel:.04}),COT.x,.5,COT.z,Math.PI/2));for(const dx of [-.8,.8])G.add(at(box(.05,.45,.6,paint('#9aa0ad',{seed:741,metal:.4}),{bevel:.01}),COT.x+dx,.23,COT.z));
  ol(G,at(box(.4,.1,.3,paint('#fffaf0',{seed:742}),{bevel:.04}),COT.x+.72,.61,COT.z));
  const cap=new THREE.Group();const cs=new THREE.Mesh(new THREE.SphereGeometry(.12,16,10,0,Math.PI*2,0,Math.PI/2),paint('#f2c230',{seed:743}));ol(cap,cs,1.05);
  for(let i=0;i<5;i++){const wv=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(Math.cos(i)*.08,.08,Math.sin(i)*.08),new THREE.Vector3(.1+i*.05,-.1,.2),new THREE.Vector3(.3+i*.06,-.3,.1)]),12,.008,5),paint(['#e8262b','#2f4f7a','#3d8f4a','#ffffff','#e8762b'][i],{seed:744}));cap.add(wv)}
  at(cap,SCR.x+.05,1.05,-.15);G.add(cap);
  // EEG-Monitor auf Rollwagen (Wellen)
  const eeg=live(512,320,(x,w,h,k)=>{x.fillStyle='#10221c';x.fillRect(0,0,w,h);x.lineWidth=5;['#5dff8a','#ffe14a','#5ad1ff'].forEach((c,j)=>{x.strokeStyle=c;x.beginPath();for(let i=0;i<w;i+=6)x.lineTo(i,60+j*95+Math.sin(i*.07+k+j)*22*(1+Math.sin(i*.013+j)));x.stroke()})});
  const cart=ol(G,at(box(.5,.9,.4,paint('#fffaf0',{seed:745}),{bevel:.02}),2.35,.45,.2));const em=ol(G,at(box(.5,.34,.06,paint(INK,{seed:746}),{bevel:.015}),2.35,1.12,.2,-.6));
  const ep=planeWith(eeg.t,.44,.28,{emissive:1});ep.position.z=.032;em.add(ep);
  // Sanduhr-Schild „< 15 MIN“ und Vergleichstafel (Shot 12) an der linken Wand
  const hg=planeWith(tex(640,360,(c,w,h)=>{sign(c,w,h,'',{bg:'#ffe14a'});c.fillStyle=INK;c.beginPath();c.moveTo(70,60);c.lineTo(190,60);c.lineTo(130,180);c.lineTo(190,300);c.lineTo(70,300);c.lineTo(130,180);c.closePath();c.fill();
    c.fillStyle='#e8a33a';c.beginPath();c.moveTo(105,250);c.lineTo(155,250);c.lineTo(175,290);c.lineTo(85,290);c.fill();c.font='800 110px Poppins';c.textAlign='left';c.textBaseline='middle';c.fillStyle=INK;c.fillText('< 15',225,135);c.fillText('MIN',245,255)}),.8,.45);
  hg.position.set(COT.x,1.75,R.z0+.04);G.add(hg);
  const cmp=live(1400,900,(x,w,h,win)=>{x.fillStyle='#21443a';x.fillRect(0,0,w,h);x.strokeStyle='#8a5a33';x.lineWidth=30;x.strokeRect(15,15,w-30,h-30);
    const cols=[['LIGHT','#ffe14a'],['FACE\nWASH','#5ad1ff'],['NAP\nONLY','#c9a0ff'],['COFFEE\n+ NAP','#ff6b5a']];x.textAlign='center';
    cols.forEach(([t,c],i)=>{const cx=w*(.14+i*.24);x.fillStyle='#f4f1ea';x.font='800 58px Poppins';t.split('\n').forEach((s,j)=>x.fillText(s,cx,130+j*64));
      const H=[180,200,230,470][i]*(i===3?Math.min(1,win*1.4+.45):1);x.fillStyle=c;x.fillRect(cx-90,h-80-H,180,H);x.strokeStyle='#f4f1ea';x.lineWidth=6;x.strokeRect(cx-90,h-80-H,180,H)});
    if(win>.5){const cx=w*.86,cy=h-80-470-90;x.fillStyle='#f2c230';x.strokeStyle=INK;x.lineWidth=10;x.beginPath();x.moveTo(cx-70,cy-60);x.lineTo(cx+70,cy-60);x.quadraticCurveTo(cx+70,cy+40,cx,cy+50);x.quadraticCurveTo(cx-70,cy+40,cx-70,cy-60);x.fill();x.stroke();
      x.fillRect(cx-14,cy+50,28,30);x.fillRect(cx-50,cy+78,100,22);x.strokeRect(cx-50,cy+78,100,22);x.lineWidth=14;for(const s of [-1,1]){x.beginPath();x.arc(cx+s*78,cy-20,30,s>0?-1.6:1.6,s>0?1.6:4.7,s<0);x.stroke()}}});
  const cb=planeWith(cmp.t,2.1,1.35,{emissive:.15});cb.position.set(R.x0+.04,1.6,.2);cb.rotation.y=Math.PI/2;G.add(cb);
  // Licht aus: dunkle Scheibe direkt vor der Kamera
  const dark=new THREE.Mesh(new THREE.PlaneGeometry(4,4),new THREE.MeshBasicMaterial({color:'#05060c',transparent:true,opacity:0,depthTest:false,toneMapped:false}));dark.renderOrder=999;dark.userData.noAO=true;G.add(dark);
  // Pflanze + Wasserspender als Vordergrund-Elemente
  ol(G,at(cyl(.2,.15,.42,paint('#e8762b',{seed:747}),14),-2.2,.21,1.6));for(let i=0;i<8;i++){const a=i/8*Math.PI*2;const lf=sph(.16,paint(i%2?'#2f8a4a':'#3fa85a',{seed:748+i}));lf.scale.set(1,.35,1.6);ol(G,at(lf,-2.2+Math.cos(a)*.22,.65+r()*.55,1.6+Math.sin(a)*.2,a,.5,0),1.06)}
  return {G,R,origin,SCR,COT,
    lighting:{'day-interior-window':{toLight:[-.5,.8,.35],center:[0,1,-.5],extent:4.2},'toy-interior':{toLight:[-.5,.8,.35],center:[0,1,-.5],extent:4.2}},
    apply(o,t,preset,cam,lt){const k=Math.floor((lt||0)*12);road.set(o.driving===false?0:k,k);eeg.set(k,k*.6);
      bars.set(`${o.barA??34}|${(o.barB??34).toFixed(1)}`,o.barA??34,o.barB??34,'DRIVING MISTAKES');cmp.set((o.win||0).toFixed(2),o.win||0);hg.visible=!!o.hourglass;cap.visible=o.cap!==false;
      const dk=o.dark||0;dark.material.opacity=dk*.82;dark.visible=dk>0;if(cam&&dk>0){dark.position.copy(cam.position).sub(G.position).add(new THREE.Vector3(0,0,-.3).applyQuaternion(cam.quaternion));dark.quaternion.copy(cam.quaternion)}}};
}

// ---------- Schema-Tafel: Zeitleiste mit Tassen-Lieferwagen, Schlafkurve, WAKE-Marke, Wecker ----------
export function buildSchema(scene,origin,opts={}){
  const G=new THREE.Group();G.position.copy(origin);scene.add(G);const R={x0:-2.4,x1:2.4,z0:-1.6,z1:3.2,h:2.9},W=R.x1-R.x0,D=R.z1-R.z0;
  const wm={};const wallMat=k=>wm[k]||(wm[k]=new THREE.MeshStandardMaterial({map:wallTex(k==='B'||k==='F'?W+.3:D,R.h,{B:751,L:752,R:753,F:754}[k],{top:'#e8762b',bottom:'#7a3a22',band:.8,bricks:false,pattern:'stripes',P:200}),roughness:.85}));
  room(G,R,{wallMat,floorMat:new THREE.MeshStandardMaterial({map:tiles('#6b4228','#7a4e30',8),roughness:.7}),ceilMat:new THREE.MeshStandardMaterial({color:'#f6efe2'})});
  // Tafel (Zustand: van 0..1 Position Kaffee-Lieferwagen, curve 0..1 Schlafkurve gezeichnet, alarm 0..1 Wecker, ring)
  const BW=2.6,BH=1.55;const board=live(1700,1000,(x,w,h,van,curve,alarm,ring)=>{x.fillStyle='#21443a';x.fillRect(0,0,w,h);dabs(x,0,0,w,h,'#21443a',300,rng(9));
    const X=m=>140+m/40*(w-260),Y0=420;// Zeitachse 0–40 min
    x.fillStyle='rgba(120,90,200,.45)';x.fillRect(X(30),Y0+20,w-120-X(30),h-Y0-90);x.fillStyle='#e0d0ff';x.font='800 50px Poppins';x.textAlign='center';x.fillText('DEEP SLEEP',(X(30)+w-120)/2,h-110);
    x.strokeStyle='#f4f1ea';x.lineWidth=8;x.beginPath();x.moveTo(X(0),Y0);x.lineTo(w-100,Y0);x.stroke();x.fillStyle='#f4f1ea';x.font='700 40px Poppins';
    for(const m of [0,10,20,30,40]){x.fillRect(X(m)-3,Y0-14,6,28);x.fillText(m+' min',X(m),Y0+62)}
    // WAKE-Marke bei 15 min
    x.strokeStyle='#ffe14a';x.lineWidth=10;x.setLineDash([24,16]);x.beginPath();x.moveTo(X(15),110);x.lineTo(X(15),h-60);x.stroke();x.setLineDash([]);x.fillStyle='#ffe14a';x.font='800 64px Poppins';x.fillText('WAKE',X(15),95);
    // Schlafkurve: fällt ab 0, kommt bei 15 min wieder hoch, bevor DEEP SLEEP beginnt
    if(curve>0){x.strokeStyle='#5ad1ff';x.lineWidth=14;x.lineCap='round';x.beginPath();const N=Math.floor(60*curve);for(let i=0;i<=N;i++){const m=i/60*15;const d=Math.sin(Math.PI*m/15);x.lineTo(X(m),Y0+40+d*300)}x.stroke();
      x.fillStyle='#5ad1ff';x.font='800 46px Poppins';x.textAlign='left';if(curve>.4)x.fillText('SHORT NAP',X(2),Y0+400)}
    x.textAlign='center';
    // Tassen-Lieferwagen auf der Zeitachse (rot, Tasse auf der Ladefläche)
    const vx=X(van*15),vy=Y0-10;x.save();x.translate(vx,vy);x.fillStyle='#e8262b';x.strokeStyle=INK;x.lineWidth=8;x.beginPath();x.roundRect(-120,-110,170,90,14);x.fill();x.stroke();
    x.fillStyle='#ffe7a6';x.beginPath();x.roundRect(50,-80,70,60,12);x.fill();x.stroke();x.fillStyle='#bfe7ff';x.fillRect(66,-70,40,26);x.strokeRect(66,-70,40,26);
    for(const wx of [-80,80]){x.fillStyle=INK;x.beginPath();x.arc(wx,-16,24,0,7);x.fill();x.fillStyle='#9aa0ad';x.beginPath();x.arc(wx,-16,9,0,7);x.fill()}
    x.fillStyle='#fffaf0';x.font='800 34px Poppins';x.fillText('CAFFEINE',-35,-55);x.restore();
    // Wecker läuft unten mit der Kurve mit
    if(alarm>0){const ax=X(alarm*15),ay=Y0+40+Math.sin(Math.PI*alarm)*300-70;x.save();x.translate(ax,ay);if(ring)x.rotate(Math.sin(ring*40)*.18);x.fillStyle='#ff6b5a';x.strokeStyle=INK;x.lineWidth=8;x.beginPath();x.arc(0,0,52,0,7);x.fill();x.stroke();
      x.fillStyle='#fffaf0';x.beginPath();x.arc(0,0,36,0,7);x.fill();x.strokeStyle=INK;x.lineWidth=6;x.beginPath();x.moveTo(0,0);x.lineTo(0,-24);x.moveTo(0,0);x.lineTo(18,6);x.stroke();
      x.fillStyle='#f2c230';for(const s of [-1,1]){x.beginPath();x.arc(s*38,-44,18,0,7);x.fill();x.stroke()}x.restore();
      if(ring){x.fillStyle='#ffe14a';x.font='800 70px Poppins';x.fillText('RING!',ax,ay-90)}}});
  const bf=ol(G,at(box(BW+.16,BH+.16,.06,paint('#8a5a33',{seed:755,rough:.5}),{bevel:.02}),0,1.95,R.z0+.03),1.01);
  const bp=planeWith(board.t,BW,BH,{emissive:.35});bp.position.set(0,1.95,R.z0+.07);G.add(bp);
  // Kreideablage, Lampe darüber, Pult vorn
  ol(G,at(box(BW,.05,.12,paint('#8a5a33',{seed:756}),{bevel:.01}),0,1.15,R.z0+.1));for(let i=0;i<4;i++)G.add(at(box(.08,.02,.02,paint(['#ffffff','#ffe14a','#5ad1ff','#ff6b5a'][i],{seed:757}),{bevel:.005}),-1.0+i*.15,1.19,R.z0+.12));
  const lamp=box(1.6,.06,.18,glow('#fff1d0',2.4),{bevel:.01});lamp.userData.noAO=true;at(lamp,0,2.85,R.z0+.25);G.add(lamp);
  ol(G,at(box(1.2,.95,.55,paint('#d9a86a',{seed:758}),{bevel:.03}),1.35,.48,1.1));ol(G,at(cyl(.06,.05,.11,paint('#e8262b',{seed:759}),12),1.15,1.01,1.0));
  return {G,R,origin,lighting:{'toy-interior':{toLight:[.4,.75,.5],center:[0,1.2,-.8],extent:3.5}},
    apply(o,t,preset,cam,lt){const ring=o.ring?Math.floor((lt||0)*12)/12+.01:0;board.set([o.van,o.curve,o.alarm,ring].map(v=>(+v||0).toFixed(3)).join('|'),+o.van||0,+o.curve||0,+o.alarm||0,ring)}};
}

// ---------- Rastplatz: Asphalt, Parkbuchten, Wiese, Schild REST AREA, müdes Auto mit Gesicht ----------
export function buildRest(scene,origin,opts={}){
  const G=new THREE.Group();G.position.copy(origin);scene.add(G);const r=rng(7401);
  farPlane(G,opts.bg&&opts.bg.url,{W:44,x:0,z:-26,eye:1.4,frac:.4});
  const grass=new THREE.Mesh(new THREE.PlaneGeometry(60,40),new THREE.MeshStandardMaterial({map:tex(1024,1024,(c,w,h)=>{c.fillStyle='#4f9a45';c.fillRect(0,0,w,h);dabs(c,0,0,w,h,'#4f9a45',900,rng(761))},{repeat:[8,6]}),roughness:.95}));
  grass.rotation.x=-Math.PI/2;grass.position.set(0,-.005,-8);grass.receiveShadow=true;G.add(grass);
  const asT=tex(1024,1024,(c,w,h)=>{c.fillStyle='#4a4e5a';c.fillRect(0,0,w,h);dabs(c,0,0,w,h,'#4a4e5a',700,rng(762));c.fillStyle='#f4f1ea';for(let i=0;i<5;i++)c.fillRect(80+i*200,500,16,500);c.fillStyle='#ffe14a';c.fillRect(0,440,w,18)});
  const asph=new THREE.Mesh(new THREE.PlaneGeometry(12,8),new THREE.MeshStandardMaterial({map:asT,roughness:.85}));asph.rotation.x=-Math.PI/2;asph.position.set(0,0,0);asph.receiveShadow=true;G.add(asph);
  ol(G,at(box(12,.12,.25,paint('#c9ccd6',{seed:763}),{bevel:.03}),0,.06,-4.0),1.01);
  // Schild REST AREA (blau, P) auf zwei Pfosten
  const sT=tex(900,500,(c,w,h)=>{c.fillStyle='#1d5fb8';c.fillRect(0,0,w,h);c.strokeStyle='#fffaf0';c.lineWidth=18;c.strokeRect(20,20,w-40,h-40);c.fillStyle='#fffaf0';c.font='800 120px Poppins';c.textAlign='center';c.fillText('REST',w*.62,h*.45);c.fillText('AREA',w*.62,h*.75);
    c.fillStyle='#fffaf0';c.fillRect(60,90,230,300);c.fillStyle='#1d5fb8';c.font='800 260px Poppins';c.fillText('P',175,350)});
  for(const dx of [-.7,.7])G.add(at(cyl(.05,.05,2.4,paint('#9aa0ad',{seed:764,metal:.5}),8),-2.3+dx,1.2,-2.4));
  const sp=ol(G,at(box(1.8,1.0,.06,paint('#1d5fb8',{seed:765}),{bevel:.02}),-2.3,2.2,-2.4),1.02);const sf=planeWith(sT,1.72,.94,{emissive:.25});sf.position.z=.032;sp.add(sf);
  // Bank, Mülleimer, Bäume (Tiefe)
  ol(G,at(box(1.4,.08,.4,paint('#8a5a33',{seed:766}),{bevel:.02}),2.8,.45,-3.2));ol(G,at(cyl(.22,.2,.7,paint('#3d8f4a',{seed:767}),14),3.9,.35,-3.0));
  for(const [tx,tz,s] of [[-5,-7,1.3],[-3.5,-9,1],[4.5,-6.5,1.2],[6,-9.5,1.4],[1,-11,1.1]]){G.add(at(cyl(.12*s,.15*s,1.4*s,paint('#6b4228',{seed:768}),8),tx,.7*s,tz));const cr=sph(.9*s,paint('#2f8a4a',{seed:769}));cr.scale.set(1,1.1,1);ol(G,at(cr,tx,1.9*s,tz),1.04)}
  // Auto (türkis) mit müdem Gesicht vorn: Scheinwerfer-Augen mit Lidern (Zustand: carZ, sleepy)
  const car=new THREE.Group();const body=paint('#2fb5a6',{seed:770,rough:.35,metal:.1});
  const lower=box(1.7,.55,3.4,body,{bevel:.12});lower.position.y=.55;car.add(lower);ol(car,lower,1.02);
  const roof=box(1.5,.08,1.9,body,{bevel:.04});roof.position.set(0,1.32,-.25);car.add(roof);ol(car,roof,1.02);
  for(const [px,pz] of [[-.72,.68],[.72,.68],[-.72,-1.18],[.72,-1.18]]){const pl=box(.07,.5,.07,body,{bevel:.02});pl.position.set(px,1.06,pz);car.add(pl)}
  const glass=new THREE.MeshStandardMaterial({color:'#bfe7ff',transparent:true,opacity:.35,roughness:.05});
  const ws=new THREE.Mesh(new THREE.PlaneGeometry(1.32,.46),glass);ws.position.set(0,1.07,.71);ws.rotation.x=-.25;car.add(ws);
  for(const s of [-1,1]){const sw=new THREE.Mesh(new THREE.PlaneGeometry(1.5,.42),glass);sw.position.set(s*.76,1.07,-.25);sw.rotation.y=s*Math.PI/2;car.add(sw)}
  for(const [x,z] of [[-.82,1.1],[.82,1.1],[-.82,-1.1],[.82,-1.1]]){const wl=cyl(.32,.32,.22,paint(INK,{seed:771}),20);wl.rotation.z=Math.PI/2;wl.position.set(x,.32,z);car.add(wl);const hub=cyl(.12,.12,.23,paint('#c9ccd6',{seed:772,metal:.6}),12);hub.rotation.z=Math.PI/2;hub.position.set(x,.32,z);car.add(hub)}
  const eyes=live(800,240,(x,w,h,lid)=>{x.clearRect(0,0,w,h);for(const cx of [150,650]){x.fillStyle='#fffbe0';x.strokeStyle=INK;x.lineWidth=14;x.beginPath();x.ellipse(cx,120,110,90,0,0,7);x.fill();x.stroke();
      x.fillStyle=INK;x.beginPath();x.arc(cx,140,34,0,7);x.fill();x.fillStyle='#2fb5a6';x.fillRect(cx-125,20,250,190*lid);x.strokeStyle=INK;x.lineWidth=16;x.beginPath();x.moveTo(cx-112,20+190*lid);x.lineTo(cx+112,20+190*lid);x.stroke()}
    x.strokeStyle=INK;x.lineWidth=14;x.beginPath();x.moveTo(330,200);x.quadraticCurveTo(400,170,470,200);x.stroke()});
  const ef=new THREE.Mesh(new THREE.PlaneGeometry(1.5,.45),new THREE.MeshStandardMaterial({map:eyes.t,transparent:true,roughness:.5,emissive:0xffffff,emissiveMap:eyes.t,emissiveIntensity:.25}));ef.position.set(0,.62,1.71);car.add(ef);
  const plate=planeWith(tex(400,120,(c,w,h)=>sign(c,w,h,'NAP 15',{bg:'#ffe14a',size:.6})),.5,.15);plate.position.set(0,.32,1.715);car.add(plate);
  const mug=ol(car,at(cyl(.07,.06,.12,paint('#e8262b',{seed:773}),12),.45,1.0,.55));
  G.add(car);
  return {G,origin,CAR:car,
    lighting:{'golden-hour':{toLight:[-.65,.55,.5],center:[0,1,-1],extent:7}},
    apply(o,t,preset,cam,lt){car.position.set(o.carX??.6,0,o.carZ??-.4);car.rotation.y=o.carYaw||0;eyes.set((o.sleepy??.5).toFixed(2),o.sleepy??.5)}};
}
