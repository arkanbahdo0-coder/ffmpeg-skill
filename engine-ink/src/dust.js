// Staubwolken für Aufpralle. Technik nach threejs-game-skills/threejs-aaa-vfx-builder (MIT):
// prozedurale Rauch-Textur (Kreis + fbm, oben heller) und Cel-Rauch-Shader mit Auflösung über die Zeit.
// Im Shot: "dust":[{"at":0.3,"pos":[x,y,z],"size":.6,"n":7,"dur":1.0,"color":"#d8c4a0"}]  (at = Sekunden ab Shotbeginn, pos im Set)
import * as THREE from 'three';
function hash(x,y,s){let n=(x*374761393+y*668265263+s*1442695041)|0;n=Math.imul(n^(n>>>13),1274126177);n^=n>>>16;return (n>>>0)/4294967295}
function noise(x,y,p,s){const fx=Math.floor(x),fy=Math.floor(y),tx=x-fx,ty=y-fy,ux=tx*tx*(3-2*tx),uy=ty*ty*(3-2*ty);
  const x0=((fx%p)+p)%p,x1=(x0+1)%p,y0=((fy%p)+p)%p,y1=(y0+1)%p;const a=hash(x0,y0,s),b=hash(x1,y0,s),c=hash(x0,y1,s),d=hash(x1,y1,s);
  return a+(b-a)*ux+(c-a)*uy+(a-b-c+d)*ux*uy}
function fbm(u,v,p,o,s){let f=0,a=.5,t=0;for(let i=0;i<o;i++){f+=a*noise(u*p*2**i,v*p*2**i,p*2**i,s+i);t+=a;a*=.5}return f/t}
let TEX=null;
function puffTex(size=128){if(TEX)return TEX;const d=new Uint8Array(size*size*4);
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){const nx=x/size*2-1,ny=y/size*2-1,r=Math.hypot(nx,ny),f=fbm(x/size,y/size,4,4,313),ff=fbm(x/size,y/size,8,3,409);
    const edge=Math.max(0,Math.min(1,(1-r)/.3)),shape=Math.max(0,Math.min(1,(1-r)*1.18+(f-.48)*.68))*edge*edge*(3-2*edge),lit=Math.max(0,Math.min(1,.38+(.5+ny*.48)*.48+(ff-.5)*.42)),i=(y*size+x)*4;
    d[i]=lit*255;d[i+1]=f*255;d[i+2]=ff*255;d[i+3]=shape*255}
  TEX=new THREE.DataTexture(d,size,size,THREE.RGBAFormat);TEX.needsUpdate=true;TEX.minFilter=THREE.LinearFilter;TEX.magFilter=THREE.LinearFilter;return TEX}
function mat(color){const c=new THREE.Color(color);return new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,
  uniforms:{uT:{value:puffTex()},uO:{value:1},uD:{value:0},uS:{value:c.clone().multiplyScalar(.62)},uL:{value:c}},
  vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`uniform sampler2D uT;uniform float uO,uD;uniform vec3 uS,uL;varying vec2 vUv;
   void main(){vec4 s=texture2D(uT,vUv);float a=smoothstep(uD,uD+.24,s.a)*uO;if(a<.01)discard;
   vec3 col=mix(uS,uL,smoothstep(.22,.78,s.r));gl_FragColor=vec4(pow(col,vec3(2.2)),a);}`})}
const ease=k=>1-Math.pow(1-k,3);
export function makeDust(scene){const pool=[];const geo=new THREE.PlaneGeometry(1,1);
  function get(i,color){if(!pool[i]){const m=new THREE.Mesh(geo,mat(color));m.renderOrder=5;m.frustumCulled=false;scene.add(m);pool[i]=m}
    pool[i].material.uniforms.uL.value.set(color);pool[i].material.uniforms.uS.value.set(color).multiplyScalar(.62);return pool[i]}
  return{update(s,t,set,camera){let used=0;
    for(const D of s.dust||[]){const lt=t-s.t0-D.at,dur=D.dur||1.0;if(lt<0||lt>dur)continue;const k=lt/dur,n=D.n||7,sz=D.size||.6;
      for(let j=0;j<n;j++){const r1=hash(j,1,D.seed||5),r2=hash(j,2,D.seed||5),r3=hash(j,3,D.seed||5);
        const ang=(j/n)*Math.PI*2+r1*.8,rad=sz*(.25+ease(k)*(.9+r2*.6)),m=get(used++,D.color||'#d8c4a0');
        m.visible=true;m.position.set(set.origin.x+D.pos[0]+Math.cos(ang)*rad,set.origin.y+D.pos[1]+sz*(.15+.35*ease(k)*r3),set.origin.z+D.pos[2]+Math.sin(ang)*rad*.6);
        m.quaternion.copy(camera.quaternion);m.rotateZ(r2*6.28+k*(r1-.5));m.scale.setScalar(sz*(.55+.7*ease(k))*(.7+r3*.5));
        const u=m.material.uniforms;u.uD.value=.05+.85*Math.pow(k,1.4);u.uO.value=Math.min(1,lt/.06)*(D.opacity||.9)}}
    for(let i=used;i<pool.length;i++)pool[i].visible=false}}}
