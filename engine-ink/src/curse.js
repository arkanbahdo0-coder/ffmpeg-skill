// Fluch-VFX (Corrupted Blood, 22.12.2026): leuchtender Nebel, springender Bogen, Trefferblitz, Funken, Skelette.
// Alles deterministisch aus t. Zustand (Set square): mist:[{pet|x,z,at,end?,h}], arcs:[{from,to,at,h?}] (Punkte [x,y,z]; from 'pet' = Drache),
// skel:[{x,z,ry,at}], skelFill 0..1, skelAvoid:[[x,z,r]].
import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {rng} from './common.js';
export const TRAVEL=.2,LINGER=.34;                       // Bogen: Flugzeit, Nachleuchten (s)
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const NOISE=`float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n(p);p=p*2.03+vec2(17.,9.);a*=.5;}return s;}`;
const VS='varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
// vormultipliziertes Alpha: Nebel dunkelt den Hintergrund ab und leuchtet zugleich
const premul={transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor};
const FRONT=8;                                            // renderOrder: nach Figuren

// opts.tint: Farbe statt Rot (stagefx.js); ohne tint bleiben die Shader unverändert
const recolor=(m,c)=>{m.uniforms.uTint={value:new THREE.Color(c)};m.fragmentShader='uniform vec3 uTint;'+m.fragmentShader.replace(/\}\s*$/,'float tl=dot(gl_FragColor.rgb,vec3(.8,.1,.1)),tw=min(gl_FragColor.g,gl_FragColor.b);gl_FragColor.rgb=uTint*tl+vec3(tw);}');return m};
export function makeCurseFX(G,{tint=null}={}){const add0=G.add.bind(G);if(tint)G.add=(...o)=>{o.forEach(q=>q.traverse(n=>{if(n.material&&n.material.isShaderMaterial)recolor(n.material,tint);if(n.isPointLight)n.color.set(tint)}));return add0(...o)};
  const plane=new THREE.PlaneGeometry(1,1);
  const mistM=(front)=>new THREE.ShaderMaterial({...premul,uniforms:{t:{value:0},k:{value:0},s:{value:0}},vertexShader:VS,fragmentShader:`uniform float t,k,s;varying vec2 vUv;${NOISE}
   void main(){vec2 p=(vUv-vec2(.5,${front?'.2':'.42'}))*vec2(2.,${front?'3.4':'2.1'});float an=atan(p.y,p.x),r=length(p);vec2 q=vUv*3.2+vec2(s*7.,s*3.-t*.55);vec2 w=vec2(fbm(q+vec2(t*.3,0.)),fbm(q+vec2(5.2,-t*.25)));
   float f=fbm(q+w*2.2);float d=smoothstep(1.02,.12,r+(.5-f)*.95);d*=smoothstep(0.,.1,vUv.y)*smoothstep(0.,.08,vUv.x)*smoothstep(1.,.92,vUv.x)*smoothstep(1.,.9,vUv.y);
   float ed=smoothstep(.35,.95,d*(.45+f));float core=smoothstep(.62,1.02,d*(.55+f*.9));float wisp=smoothstep(.08,.0,abs(f-.5))*d;
   vec3 c=mix(vec3(.018,.0,.003),vec3(.17,.001,.004),ed)+vec3(.24,.0,.003)*wisp*.6+vec3(.75,.07,.05)*core*core*${front?'.1':'.8'};float a=d*${front?'.4':'.92'}*k;gl_FragColor=vec4(c*a,a*${front?'.75':'.95'});}`});
  const mists=[];const getMist=i=>{while(mists.length<=i){const g=new THREE.Group();const a=new THREE.Mesh(plane,mistM(false)),b=new THREE.Mesh(plane,mistM(true));for(const m of [a,b]){m.userData.noAO=true;m.frustumCulled=false;g.add(m)}a.renderOrder=3;b.renderOrder=FRONT;G.add(g);mists.push({g,a,b})}return mists[i]};
  // Bogen: Band zur Kamera, breites Glühen + heller Kern
  const N=40;const ribM=()=>new THREE.ShaderMaterial({...premul,uniforms:{h:{value:0},q:{value:0},k:{value:1}},vertexShader:VS,fragmentShader:`uniform float h,q,k;varying vec2 vUv;
   void main(){float v=abs(vUv.y-.5)*2.;float vis=smoothstep(q-.12,q+.08,vUv.x)*smoothstep(h+.01,h-.03,vUv.x)*k;float glow=exp(-v*v*5.)*(1.-v);float mid=exp(-v*v*55.);float core=exp(-v*v*420.);
   vec3 c=vec3(.75,.01,.02)*glow+vec3(2.6,.22,.10)*mid+vec3(3.2,2.3,1.7)*core;gl_FragColor=vec4(c*vis,(glow*.35+mid*.8)*vis);}`});
  const arcs=[];const getArc=i=>{while(arcs.length<=i){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(N*2*3),3));const uv=new Float32Array(N*2*2),ix=[];for(let j=0;j<N;j++){uv.set([j/(N-1),0,j/(N-1),1],j*4);if(j<N-1)ix.push(j*2,j*2+1,j*2+2,j*2+1,j*2+3,j*2+2)}g.setAttribute('uv',new THREE.BufferAttribute(uv,2));g.setIndex(ix);
    const m=new THREE.Mesh(g,ribM());m.frustumCulled=false;m.renderOrder=FRONT+2;m.userData.noAO=true;G.add(m);
    const f=new THREE.Mesh(plane,new THREE.ShaderMaterial({...premul,uniforms:{k:{value:0},s:{value:0}},vertexShader:VS,fragmentShader:`uniform float k,s;varying vec2 vUv;${NOISE}
     void main(){vec2 p=(vUv-.5)*2.;float r=length(p),a=atan(p.y,p.x);float ray=pow(n(vec2(a*4.2+s*9.,s*5.)),3.)*1.6+.18;float e=smoothstep(ray*(.45+.55*k),0.,r)*smoothstep(1.,.7,r);float c=exp(-r*r*22.);float ring=exp(-pow((r-k*.85)*11.,2.));float o=1.-k;
     vec3 col=vec3(2.8,.5,.25)*e+vec3(4.,3.2,2.6)*c+vec3(1.6,.05,.05)*ring;gl_FragColor=vec4(col*o,clamp(e+c+ring*.5,0.,1.)*o*.8);}`}));f.renderOrder=FRONT+3;f.userData.noAO=true;f.frustumCulled=false;G.add(f);arcs.push({m,f})}return arcs[i]};
  // Funken
  const MAX=900,pg=new THREE.BufferGeometry(),pp=new Float32Array(MAX*3),pa=new Float32Array(MAX*2);pg.setAttribute('position',new THREE.BufferAttribute(pp,3));pg.setAttribute('a',new THREE.BufferAttribute(pa,2));
  const pts=new THREE.Points(pg,new THREE.ShaderMaterial({...premul,vertexShader:`attribute vec2 a;varying float o;void main(){vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=a.x*${(1920*(+new URLSearchParams(location.search).get('px')||1)).toFixed(1)}*projectionMatrix[1][1]*.5/-m.z;o=a.y;}`,
    fragmentShader:'varying float o;void main(){float r=length(gl_PointCoord-.5)*2.;float g=smoothstep(1.,0.,r),c=smoothstep(.45,.1,r);gl_FragColor=vec4((vec3(1.4,.10,.04)*g*g+vec3(3.,1.9,1.)*c)*o,(g*g*.4+c)*o);}'}));pts.frustumCulled=false;pts.renderOrder=FRONT+1;pts.userData.noAO=true;G.add(pts);
  const hit=new THREE.PointLight(0xff3018,0,6,1.5);G.add(hit);
  const P=(A,B,h,u)=>[A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u+h*4*u*(1-u),A[2]+(B[2]-A[2])*u];
  return {update(o,t,lt,cam,origin,pet){let np=0;const cp=cam.position.clone().sub(origin);const spark=(x,y,z,s,a)=>{if(np<MAX&&a>0){pp.set([x,y,z],np*3);pa.set([s,a],np*2);np++}};
      const ml=o.mist||[];ml.forEach((m,i)=>{const M=getMist(i),x=m.pet?pet[0]:m.x,z=m.pet?pet[2]:m.z,H=m.h||1.7;const k=cl((lt-m.at)/.25)*(m.end?1-cl((lt-m.end)/.5):1);M.g.visible=k>0;if(!M.g.visible)return;
        const d=new THREE.Vector3(x-cp.x,0,z-cp.z).normalize();const y=Math.max(H*.62,.05);M.a.position.set(x+d.x*.3,y,z+d.z*.3);M.b.position.set(x-d.x*.32,H*.17,z-d.z*.32);const ry=Math.atan2(-d.x,-d.z);
        for(const q of [M.a,M.b]){q.rotation.set(0,ry,0);const u=q.material.uniforms;u.t.value=t;u.k.value=k*(m.k??1);u.s.value=i*.37+.2}M.a.scale.set(H*1.5,H*1.5,1);M.b.scale.set(H*1.2,H*.34,1);
        for(let j=0;j<16;j++){const r=rng(j*31+i*7+5),v=(t*(.35+r()*.45)+r())%1,a=r()*6.28+t*(r()-.5)*2,R=H*(.2+.32*r());spark(x+Math.cos(a)*R,v*H*1.15,z+Math.sin(a)*R*.6,.018+.022*r(),Math.sin(Math.PI*v)*k*(.6+.4*Math.sin(t*23+j)))}});
      for(let i=ml.length;i<mists.length;i++)mists[i].g.visible=false;
      let li=0;(o.arcs||[]).forEach((a,i)=>{const R=getArc(i),x=lt-a.at,A=a.from==='pet'?pet:a.from,B=a.to,h=a.h??.45;const life=TRAVEL+LINGER;R.m.visible=x>=0&&x<life;const fx=x-TRAVEL;R.f.visible=fx>=-.02&&fx<.22;
        if(R.m.visible){const u=R.m.material.uniforms;u.h.value=cl(x/TRAVEL)*1.04;u.q.value=cl((x-.16)/(life-.16))*1.1-.1;u.k.value=1-cl((x-TRAVEL)/LINGER)**2;const ps=R.m.geometry.attributes.position,st=Math.floor(t*24);const c=[];
          for(let j=0;j<N;j++){const v=j/(N-1),q=P(A,B,h,v),r=rng(st*97+j*13+i*577),e=Math.sin(Math.PI*v)*.05;c.push(new THREE.Vector3(q[0]+(r()-.5)*e+Math.sin(v*11+t*30+i)*e,q[1]+(r()-.5)*e+Math.cos(v*13-t*26)*e,q[2]+(r()-.5)*e))}
          for(let j=0;j<N;j++){const T=c[Math.min(N-1,j+1)].clone().sub(c[Math.max(0,j-1)]);const s=T.cross(cp.clone().sub(c[j])).normalize().multiplyScalar(.2);ps.setXYZ(j*2,c[j].x-s.x,c[j].y-s.y,c[j].z-s.z);ps.setXYZ(j*2+1,c[j].x+s.x,c[j].y+s.y,c[j].z+s.z)}ps.needsUpdate=true;
          const H=P(A,B,h,cl(x/TRAVEL));hit.position.set(H[0],H[1]+.2,H[2]+.4);li=5*(1-cl(fx/LINGER));
          for(let j=0;j<26;j++){const r=rng(j*17+i*91),v=r(),b=x-v*TRAVEL;if(b<0)continue;const q=P(A,B,h,v);spark(q[0]+(r()-.5)*b*1.1,q[1]+(r()*.9)*b-2.2*b*b,q[2]+(r()-.5)*b,.02+.02*r(),1-cl(b/.45))}}
        if(R.f.visible){R.f.position.set(B[0],B[1],B[2]);const d=cp.clone().sub(R.f.position).normalize();R.f.position.addScaledVector(d,.35);R.f.quaternion.copy(cam.quaternion);R.f.scale.setScalar(1.15);R.f.material.uniforms.k.value=cl(fx/.22);R.f.material.uniforms.s.value=i+1}
        if(fx>0&&fx<.6)for(let j=0;j<30;j++){const r=rng(j*37+i*53+3),a=r()*6.28,b=r()*2.6+.6,vy=(r()-.2)*2.4;spark(B[0]+Math.cos(a)*b*fx,Math.max(.03,B[1]+vy*fx-3*fx*fx),B[2]+Math.sin(a)*b*fx*.6,.022+.025*r(),1-fx/.6)}});
      for(let i=(o.arcs||[]).length;i<arcs.length;i++)arcs[i].m.visible=arcs[i].f.visible=false;
      hit.intensity=li;pg.setDrawRange(0,np);pg.attributes.position.needsUpdate=pg.attributes.a.needsUpdate=true}}}

// ---- ein Skelettmodell, instanziert (liegt auf dem Rücken, Kopf Richtung -z) ----
function skeletonGeo(){const parts=[];const add=(g,c)=>{g=g.index?g.toNonIndexed():g;const n=g.attributes.position.count,a=new Float32Array(n*3),k=new THREE.Color(c);for(let i=0;i<n;i++)a.set([k.r,k.g,k.b],i*3);g.setAttribute('color',new THREE.BufferAttribute(a,3));g.deleteAttribute('uv');parts.push(g)};
  const W='#fff6e2',D='#2a1a1c';const bone=(x0,y0,z0,x1,y1,z1,r=.024)=>{const a=new THREE.Vector3(x0,y0,z0),b=new THREE.Vector3(x1,y1,z1),d=b.clone().sub(a);const g=new THREE.CylinderGeometry(r,r,d.length(),6,1);g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.clone().normalize()));g.translate(...a.clone().add(b).multiplyScalar(.5).toArray());add(g,W);
    for(const p of [a,b]){const s=new THREE.SphereGeometry(r*1.65,6,4);s.translate(p.x,p.y,p.z);add(s,W)}};
  const sk=new THREE.SphereGeometry(.17,12,9);sk.scale(1,.86,1.02);sk.translate(0,.15,-.62);add(sk,W);const jw=new THREE.BoxGeometry(.17,.11,.13);jw.translate(0,.17,-.45);add(jw,W);
  for(const s of [-1,1]){const e=new THREE.SphereGeometry(.046,8,6);e.scale(1,.35,1.15);e.translate(s*.066,.288,-.59);add(e,D)}const no=new THREE.SphereGeometry(.02,5,4);no.translate(0,.275,-.525);add(no,D);for(const k of [-.045,0,.045]){const l=new THREE.BoxGeometry(.01,.02,.07);l.translate(k,.222,-.43);add(l,D)}
  bone(0,.06,-.4,0,.06,.16,.026);for(let i=0;i<4;i++){const g=new THREE.TorusGeometry(.15-.012*i,.02,5,9,Math.PI);g.scale(1,.8,1);g.translate(0,.05,-.33+i*.095);add(g,W)}
  bone(-.2,.09,-.38,.2,.09,-.38,.022);bone(-.12,.07,.18,.12,.07,.18,.04);bone(-.2,.09,-.38,-.34,.05,-.14);bone(-.34,.05,-.14,-.26,.05,.12);bone(.2,.09,-.38,.38,.05,-.46);bone(.38,.05,-.46,.5,.05,-.68);
  bone(-.1,.07,.2,-.17,.06,.5,.03);bone(-.17,.06,.5,-.13,.05,.8,.027);bone(.1,.07,.2,.24,.09,.44,.03);bone(.24,.09,.44,.17,.05,.74,.027);bone(-.13,.05,.8,-.21,.05,.84);bone(.17,.05,.74,.26,.05,.78);
  return mergeGeometries(parts)}
export function makeSkeletons(G,area){const geo=skeletonGeo();const og=geo.clone(),p=og.attributes.position,n=og.attributes.normal,co=og.attributes.color;for(let i=0;i<p.count;i++)if(co.getX(i)>.5)p.setXYZ(i,p.getX(i)+n.getX(i)*.014,p.getY(i)+n.getY(i)*.014,p.getZ(i)+n.getZ(i)*.014);
  const spots=[];const r=rng(4242);for(let z=-17;z<4.4;z+=.62)for(let x=-6.4;x<=6.4;x+=.66){const X=x+(r()-.5)*.5,Z=z+(r()-.5)*.45,ry=r()*6.283,y=r()*.1,ti=(r()-.5)*.35,o=r(),s=.92+r()*.22;if(area(X,Z))spots.push({x:X,z:Z,ry,y,ti,o,s})}
  const MAX=spots.length+24;const m=new THREE.InstancedMesh(geo,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.6}),MAX),o=new THREE.InstancedMesh(og,new THREE.MeshBasicMaterial({color:0x1c1416,side:THREE.BackSide}),MAX);
  m.castShadow=m.receiveShadow=true;o.userData.noAO=true;for(const q of [m,o]){q.frustumCulled=false;q.instanceMatrix.setUsage(THREE.DynamicDrawUsage);G.add(q)}const Q=new THREE.Object3D();
  return {n:spots.length,update(s,lt){let k=0;const put=(x,y,z,ry,ti,sc)=>{Q.position.set(x,y,z);Q.rotation.set(ti,ry,ti*.6);Q.scale.setScalar(sc);Q.updateMatrix();m.setMatrixAt(k,Q.matrix);o.setMatrixAt(k,Q.matrix);k++};
    for(const q of s.skel||[]){const u=cl((lt-q.at)/.12);if(u>0)put(q.x,.0,q.z,q.ry||0,0,1.12*(.6+.4*u))}
    const f=s.skelFill||0;if(f>0)for(const q of spots)if(q.o<f&&!(s.skelAvoid||[]).some(([x,z,R])=>Math.hypot(q.x-x,q.z-z)<R))put(q.x,q.y,q.z,q.ry,q.ti,q.s);
    m.count=o.count=k;m.visible=o.visible=k>0;m.instanceMatrix.needsUpdate=o.instanceMatrix.needsUpdate=true}}}
