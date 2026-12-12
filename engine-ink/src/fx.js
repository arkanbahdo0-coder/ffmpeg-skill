// Prozedurale, deterministische Effekte (seeded, nur Funktion der Zeit)
import * as THREE from 'three';
import {rng,tex,noAO} from './common.js';
let _spr=null;const spr=()=>_spr||(_spr=tex(64,64,(x)=>{const g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64)}));

// Volumetrischer Lichtstrahl durch ein Rechteck-Fenster (corners: 4 Vector3) entlang dir, plus Staub
export function godrays(parent,corners,dir,{len=4.2,opacity=.16,col=[1,.93,.78],dust=420,seed=77}={}){
  const d=dir.clone().normalize();const pos=[],uv=[];const far=corners.map(p=>p.clone().addScaledVector(d,len));
  for(let i=0;i<4;i++){const a=corners[i],b=corners[(i+1)%4],a2=far[i],b2=far[(i+1)%4];
    pos.push(...a.toArray(),...b.toArray(),...b2.toArray(),...a.toArray(),...b2.toArray(),...a2.toArray());
    const u0=i/4,u1=(i+1)/4;uv.push(u0,0,u1,0,u1,1,u0,0,u1,1,u0,1)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  const mat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,
    uniforms:{t:{value:0},op:{value:opacity},col:{value:new THREE.Color(...col)}},
    vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 vUv;uniform float t,op;uniform vec3 col;
      float h(float n){return fract(sin(n)*43758.5453);}
      float noise(float x){float i=floor(x),f=fract(x);return mix(h(i),h(i+1.),f*f*(3.-2.*f));}
      void main(){float along=vUv.y;float fade=smoothstep(0.,.1,along)*(1.-smoothstep(.3,.85,along));
        float e=fract(vUv.x*4.);fade*=pow(sin(3.14159*e),1.6);
        float stripes=.65+.35*noise(vUv.x*40.+t*.6)*noise(vUv.x*13.-t*.3);
        gl_FragColor=vec4(col*op*fade*stripes,1.);}`});
  const m=new THREE.Mesh(g,mat);m.userData.noAO=true;parent.add(m);
  const r=rng(seed),P=new Float32Array(dust*3),base=[];
  for(let i=0;i<dust;i++){const s=r()*len*.7,ci=r(),cj=r();const p=corners[0].clone().lerp(corners[1],ci).add(corners[3].clone().sub(corners[0]).multiplyScalar(cj)).addScaledVector(d,s);base.push([p,r()*6.28,.3+r()*.7])}
  const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(P,3));
  const pts=new THREE.Points(pg,new THREE.PointsMaterial({map:spr(),size:.018,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,color:new THREE.Color(col[0]*1.6,col[1]*1.55,col[2]*1.5)}));pts.userData.noAO=true;parent.add(pts);
  return {mesh:m,pts,update(t){mat.uniforms.t.value=t;for(let i=0;i<dust;i++){const [p,ph,sp]=base[i];
      P[i*3]=p.x+Math.sin(t*.35*sp+ph)*.06;P[i*3+1]=p.y+Math.sin(t*.22*sp+ph*1.7)*.05+((t*.03*sp)%.2);P[i*3+2]=p.z+Math.cos(t*.3*sp+ph)*.06}
    pg.attributes.position.needsUpdate=true}};
}

// Schwebeteilchen in einem Quader (Staub, Schnee)
export function particles(parent,{min,max,n=300,size=.02,color=[1,1,1],fall=0,drift=.05,seed=5,additive=true,opacity=1}){
  const r=rng(seed),P=new Float32Array(n*3),base=[];for(let i=0;i<n;i++)base.push([min.x+r()*(max.x-min.x),min.y+r()*(max.y-min.y),min.z+r()*(max.z-min.z),r()*6.28,.5+r()]);
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));
  const pts=new THREE.Points(g,new THREE.PointsMaterial({map:spr(),size,transparent:true,opacity,depthWrite:false,blending:additive?THREE.AdditiveBlending:THREE.NormalBlending,color:new THREE.Color(...color)}));pts.userData.noAO=true;parent.add(pts);
  const H=max.y-min.y;
  return {pts,update(t){for(let i=0;i<n;i++){const [x,y,z,ph,sp]=base[i];let yy=y-fall*sp*t;yy=min.y+(((yy-min.y)%H)+H)%H;
      P[i*3]=x+Math.sin(t*.4*sp+ph)*drift;P[i*3+1]=yy+Math.sin(t*.3*sp+ph)*drift*.5;P[i*3+2]=z+Math.cos(t*.35*sp+ph)*drift}g.attributes.position.needsUpdate=true}};
}

// Trümmer: Ziegel-/Putzbrocken fliegen ab t0 von origin weg (ballistisch + Aufprall), deterministisch
export function debris(parent,{origin,n=26,seed=9,colors=['#a8553a','#c46a48','#e8e0cf','#8a4632'],dirZ=1}){
  const r=rng(seed);const G=new THREE.Group();parent.add(G);const items=[];
  for(let i=0;i<n;i++){const s=.014+r()*.03;const m=new THREE.Mesh(new THREE.DodecahedronGeometry(s,0),new THREE.MeshStandardMaterial({color:colors[i%colors.length],roughness:.9,flatShading:true}));
    m.castShadow=true;const o=new THREE.Mesh(m.geometry,new THREE.MeshBasicMaterial({color:0x231a17,side:THREE.BackSide}));o.scale.setScalar(1.18);o.userData.noAO=true;m.add(o);G.add(m);
    items.push({m,v:new THREE.Vector3((r()-.5)*1.6,.4+r()*1.4,dirZ*(.6+r()*1.4)),w:new THREE.Vector3(r()*8,r()*8,r()*8),s,delay:Math.floor(r()*3)*.08})}
  G.visible=false;
  return {G,update(tt){G.visible=tt>=0;if(tt<0)return;for(const it of items){const t=Math.max(0,tt-it.delay);let p=origin.clone().addScaledVector(it.v,t);p.y-=4.9*t*t;
      if(p.y<it.s){const tl=(it.v.y+Math.sqrt(it.v.y*it.v.y+2*9.8*Math.max(.001,origin.y-it.s)))/9.8;const pl=origin.clone().addScaledVector(it.v,tl);pl.y=it.s;
        const dt=t-tl;p=pl.addScaledVector(new THREE.Vector3(it.v.x,0,it.v.z),Math.min(dt,.25)*.3);p.y=it.s}
      it.m.position.copy(p);it.m.rotation.set(it.w.x*Math.min(t,.6),it.w.y*Math.min(t,.6),it.w.z*Math.min(t,.6))}}};
}

// Funkstrahl zwischen zwei Punkten: leuchtender Schlauch mit wandernden Ringen. mode 'out' (gleichmäßig, cyan) oder 'back' (moduliert, orange)
export function beam(parent,a,b,{radius=.09,color=[.35,.9,1],mode='out',seed=1}={}){
  const dir=b.clone().sub(a);const L=dir.length();const g=new THREE.CylinderGeometry(radius,radius,L,32,64,true);g.translate(0,L/2,0);g.rotateX(Math.PI/2);
  const mat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,
    uniforms:{t:{value:0},col:{value:new THREE.Color(...color)},prog:{value:1},op:{value:1},mod:{value:mode==='back'?1:0},L:{value:L}},
    vertexShader:`varying vec2 vUv;varying vec3 vN;varying vec3 vV;varying float vD;uniform float t,mod,L;void main(){vUv=uv;vec3 p=position;
      float w=mod*sin(uv.y*L*9.-t*14.)*.45*sin(uv.y*L*2.3-t*4.);p.xy+=normalize(p.xy+1e-5)*w*${radius.toFixed(3)};
      vec4 mv=modelViewMatrix*vec4(p,1.);vN=normalize(normalMatrix*normal);vV=normalize(-mv.xyz);vD=length(mv.xyz);gl_Position=projectionMatrix*mv;}`,
    fragmentShader:`varying vec2 vUv;varying vec3 vN;varying vec3 vV;varying float vD;uniform float t,prog,op,mod,L;uniform vec3 col;
      void main(){float edge=1.-abs(dot(vN,vV));float core=.35+.65*pow(edge,1.6);
        float rings=.45+.55*pow(.5+.5*sin(vUv.y*L*(mod>.5?14.:10.)-t*(mod>.5?-18.:18.)),6.);
        float m=step(vUv.y,prog)*smoothstep(prog,prog-.04,vUv.y+0.0001);float a=core*rings*op*(mod>.5?1.:1.)*smoothstep(0.,.03,vUv.y)*m;
        a*=smoothstep(.6,2.5,vD);gl_FragColor=vec4(col*a*1.0,1.);}`});
  const mesh=new THREE.Mesh(g,mat);mesh.position.copy(a);parent.add(mesh);parent.updateMatrixWorld(true);mesh.lookAt(parent.localToWorld(b.clone()));mesh.userData.noAO=true;
  return {mesh,mat,update(t,prog=1,op=1){mat.uniforms.t.value=t;mat.uniforms.prog.value=prog;mat.uniforms.op.value=op;mesh.visible=op>.001&&prog>.001}};
}

// Schallwellen: Tusche-Ringe (Bögen), die sich von einem Punkt in Richtung dir ausbreiten
export function soundRings(parent,{n=5,color='#ffffff',seed=3}={}){const G=new THREE.Group();parent.add(G);const rings=[];
  const t=tex(256,256,(x)=>{x.strokeStyle='#231a17';x.lineWidth=22;x.beginPath();x.arc(128,128,100,-1.0,1.0);x.stroke();x.strokeStyle=color;x.lineWidth=11;x.stroke()});
  for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false}));m.userData.noAO=true;G.add(m);rings.push(m)}
  G.visible=false;
  return {G,update(tt,from,to,cam){G.visible=tt>=0;if(tt<0)return;const d=to.clone().sub(from);const L=d.length();
    rings.forEach((m,i)=>{const u=((tt*1.1+i/n)%1);m.position.copy(from).addScaledVector(d,u);const s=.12+u*.5;m.scale.setScalar(s);
      m.lookAt(cam.position);const sd=new THREE.Vector3().copy(d).project(cam);m.material.opacity=Math.sin(u*Math.PI);
      // Bogen zeigt in Laufrichtung (Bildschirm)
      const a=from.clone().project(cam),b=to.clone().project(cam);m.rotateZ(Math.atan2(b.y-a.y,b.x-a.x))})}};
}
