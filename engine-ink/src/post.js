import * as THREE from 'three';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {GTAOPass} from 'three/addons/postprocessing/GTAOPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {ShaderPass} from 'three/addons/postprocessing/ShaderPass.js';
import {FXAAShader} from 'three/addons/shaders/FXAAShader.js';
import {SavePass} from 'three/addons/postprocessing/SavePass.js';import {FullScreenQuad} from 'three/addons/postprocessing/Pass.js';
const Grade={uniforms:{tDiffuse:{value:null},lift:{value:new THREE.Vector3(.012,.008,.03)},gamma:{value:new THREE.Vector3(1,1,1)},gain:{value:new THREE.Vector3(1.04,1.03,1.02)},
  sat:{value:.98},contrast:{value:1},scurve:{value:0},charSat:{value:-1},tMask:{value:null},warm:{value:new THREE.Vector3(1.04,1.0,.94)},cool:{value:new THREE.Vector3(.93,.96,1.08)},vig:{value:.3},grain:{value:.022},seed:{value:0}},
  vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform sampler2D tDiffuse,tMask;uniform float charSat;uniform vec3 lift,gamma,gain,warm,cool;uniform float sat,vig,grain,seed,contrast,scurve;varying vec2 vUv;
  float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+seed)*43758.5453);}
  void main(){vec3 c=texture2D(tDiffuse,vUv).rgb;c=c*gain+lift*(1.-c);c=pow(max(c,0.),1./gamma);c=max((c-.42)*contrast+.42,0.);vec3 cc=clamp(c,0.,1.);c=mix(c,cc*cc*(3.-2.*cc),scurve);
    float l=dot(c,vec3(.2126,.7152,.0722));float sm=sat;if(charSat>=0.){float mk=texture2D(tMask,vUv).r;sm=mix(sat,charSat,mk);}c=mix(vec3(l),c,sm);c*=mix(cool,warm,smoothstep(.15,.75,l));
    vec2 d=vUv-.5;d.x*=.5625;c*=1.-vig*smoothstep(.25,.75,length(d)*1.25);
    c+=(h(vUv*1000.)-.5)*grain;gl_FragColor=vec4(c,1.);}`};
// Figuren-Maske: Figuren sind im AO-Pass ausgeblendet; ohne Maske liegt die AO des Hintergrunds auf ihnen (Kanten scheinen durch).
// Lösung: Bild vor dem AO sichern, Figuren-Maske (Layer 2) rendern, nach dem AO dort das ungesicherte Bild zurückmischen.
// Leichte Hintergrund-Unschärfe: alles außer Figuren (Maske) weich, Figuren bleiben scharf. amt = Radius in Pixeln.
const BgBlur={uniforms:{tDiffuse:{value:null},tMask:{value:null},px:{value:new THREE.Vector2()},amt:{value:0}},
  vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform sampler2D tDiffuse,tMask;uniform vec2 px;uniform float amt;varying vec2 vUv;
  void main(){vec4 c0=texture2D(tDiffuse,vUv);if(amt<=0.){gl_FragColor=c0;return;}
    float m=0.;for(int i=0;i<8;i++){float a=float(i)*.785;m=max(m,texture2D(tMask,vUv+vec2(cos(a),sin(a))*px*amt*.6).r);}m=max(m,texture2D(tMask,vUv).r);
    vec4 s=c0;float w=1.;for(int r=1;r<=3;r++){for(int i=0;i<8;i++){float a=float(i)*.785+float(r)*.4;vec2 o=vec2(cos(a),sin(a))*px*amt*float(r)/3.;s+=texture2D(tDiffuse,vUv+o);w+=1.;}}
    gl_FragColor=mix(s/w,c0,smoothstep(.2,.6,m));}`};
const MaskMix={uniforms:{tDiffuse:{value:null},tBeauty:{value:null},tMask:{value:null}},
  vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform sampler2D tDiffuse,tBeauty,tMask;varying vec2 vUv;void main(){float m=texture2D(tMask,vUv).r;gl_FragColor=mix(texture2D(tDiffuse,vUv),texture2D(tBeauty,vUv),m);}`};
// Tusche-Kanten: dunkelt Pixel mit starkem Helligkeitsgradienten (Sobel) leicht ab -> mehr Kanten/Kontrast ohne Schwarz-Absaufen
const Ink={uniforms:{tDiffuse:{value:null},px:{value:new THREE.Vector2(1/1080,1/1920)},amt:{value:0}},
  vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform sampler2D tDiffuse;uniform vec2 px;uniform float amt;varying vec2 vUv;
  float L(vec2 o){return dot(texture2D(tDiffuse,vUv+o*px).rgb,vec3(.299,.587,.114));}
  void main(){vec3 c=texture2D(tDiffuse,vUv).rgb;if(amt<=0.){gl_FragColor=vec4(c,1.);return;}
    float gx=-L(vec2(-1,-1))-2.*L(vec2(-1,0))-L(vec2(-1,1))+L(vec2(1,-1))+2.*L(vec2(1,0))+L(vec2(1,1));
    float gy=-L(vec2(-1,-1))-2.*L(vec2(0,-1))-L(vec2(1,-1))+L(vec2(-1,1))+2.*L(vec2(0,1))+L(vec2(1,1));
    float g=length(vec2(gx,gy));c*=1.-amt*smoothstep(.08,.45,g);gl_FragColor=vec4(c,1.);}`};
// Geometrie-Kanten nach webgl-outlines (MIT, Omar Shehata): Kanten aus Normalen- und Tiefenpuffer statt aus Helligkeit.
// Findet Knicke und Ueberlappungen auch auf gleich gefaerbten Flaechen. Figuren (Maske) bleiben unberuehrt.
const GeoInk={uniforms:{tDiffuse:{value:null},tN:{value:null},tD:{value:null},tMask:{value:null},px:{value:new THREE.Vector2()},amt:{value:0},dbg:{value:0},nr:{value:.05},fr:{value:200},ink:{value:new THREE.Color(0x231a17)}},
  vertexShader:`varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`#include <packing>
  uniform sampler2D tDiffuse,tN,tD,tMask;uniform vec2 px;uniform float amt,dbg,nr,fr;uniform vec3 ink;varying vec2 vUv;
  float dep(vec2 o){float z=texture2D(tD,vUv+o*px).x;return perspectiveDepthToViewZ(z,nr,fr);}
  vec3 nor(vec2 o){return texture2D(tN,vUv+o*px).rgb;}
  void main(){vec3 c=texture2D(tDiffuse,vUv).rgb;if(amt<=0.){gl_FragColor=vec4(c,1.);return;}
    float d0=dep(vec2(0));float dd=0.;vec3 n0=nor(vec2(0));float nd=0.;
    for(int i=0;i<4;i++){vec2 o=i==0?vec2(1,0):i==1?vec2(-1,0):i==2?vec2(0,1):vec2(0,-1);dd+=abs(dep(o)-d0);nd+=distance(nor(o),n0);}
    float e=max(smoothstep(.02,.06,dd/max(-d0,.1)),smoothstep(.35,.8,nd));
    float m=texture2D(tMask,vUv).r;e*=1.-smoothstep(.02,.3,m);
    if(dbg>0.){gl_FragColor=vec4(e,abs(n0.x),dd/max(-d0,.1)*10.,1.);return;}gl_FragColor=vec4(mix(c,ink,e*amt),1.);}`};
export const MASK_LAYER=2;
export function makePost(renderer,scene,camera,W,H,{ao=true,bloom=.45,geo=0,n8ao=null,n8cfg={}}={}){
  const comp=new EffectComposer(renderer);comp.setSize(W,H);comp.addPass(new RenderPass(scene,camera));
  const maskRT=new THREE.WebGLRenderTarget(W/2,H/2,{type:THREE.HalfFloatType});let save=null,mm=null;
  if(ao){save=new SavePass(new THREE.WebGLRenderTarget(W,H,{type:THREE.HalfFloatType}));comp.addPass(save)}
  let gtao=null;
  if(ao&&n8ao){// N8AO (CC0, N8python) statt GTAO: rendert die Szene selbst und legt AO darueber
    gtao=new n8ao.N8AOPass(scene,camera,W,H);Object.assign(gtao.configuration,{aoRadius:1.2,distanceFalloff:1,intensity:3,aoSamples:16,denoiseSamples:8,denoiseRadius:12,gammaCorrection:false,halfRes:false},n8cfg);
    comp.addPass(gtao);mm=new ShaderPass(MaskMix);mm.uniforms.tBeauty.value=save.renderTarget.texture;mm.uniforms.tMask.value=maskRT.texture;comp.addPass(mm)}
  else if(ao){gtao=new GTAOPass(scene,camera,W,H);gtao.blendIntensity=.7;gtao.updateGtaoMaterial({radius:.35,distanceExponent:1.5,thickness:1,scale:1,samples:12});
    gtao.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:4,rings:2,samples:8});
    const ov=gtao._overrideVisibility.bind(gtao);
    gtao._overrideVisibility=function(){ov();scene.traverse(o=>{if(o.userData.noAO&&o.visible){o.visible=false;this._visibilityCache.push(o)}})};
    comp.addPass(gtao);mm=new ShaderPass(MaskMix);mm.uniforms.tBeauty.value=save.renderTarget.texture;mm.uniforms.tMask.value=maskRT.texture;comp.addPass(mm)}
  const bl=new UnrealBloomPass(new THREE.Vector2(W/2,H/2),bloom,.5,1.6);comp.addPass(bl);
  comp.addPass(new OutputPass());
  let gi=null,nRT=null;const nM=new THREE.MeshNormalMaterial();
  if(geo>0){nRT=new THREE.WebGLRenderTarget(W,H,{type:THREE.HalfFloatType,depthTexture:new THREE.DepthTexture(W,H)});
    gi=new ShaderPass(GeoInk);const u=gi.uniforms;u.tN.value=nRT.texture;u.tD.value=nRT.depthTexture;u.tMask.value=maskRT.texture;u.px.value.set(1/W,1/H);u.amt.value=geo;comp.addPass(gi)}
  const ink=new ShaderPass(Ink);ink.uniforms.px.value.set(1/W,1/H);comp.addPass(ink);
  const bgb=new ShaderPass(BgBlur);bgb.uniforms.tMask.value=maskRT.texture;bgb.uniforms.px.value.set(1/W,1/H);comp.addPass(bgb);
  const grade=new ShaderPass(Grade);grade.uniforms.tMask.value=maskRT.texture;comp.addPass(grade);
  const fx=new ShaderPass(FXAAShader);fx.material.uniforms.resolution.value.set(1/W,1/H);comp.addPass(fx);
  const black=new THREE.Color(0);const occM=new THREE.MeshBasicMaterial({color:0x000000});
  function renderMask(){if(!mm)return;const bg=scene.background,l=camera.layers.mask;scene.background=black;camera.layers.set(MASK_LAYER);
    const cc=renderer.getClearColor(new THREE.Color()),ca=renderer.getClearAlpha();renderer.setClearColor(0x000000,1);
    renderer.setRenderTarget(maskRT);renderer.clear();renderer.setClearColor(cc,ca);
    // Tiefen-Vorpass: Kulisse (ohne Figuren) schwarz, damit Gegenstände vor einer Figur die Maske verdecken
    const hid=[];scene.traverse(o=>{if(o.isMesh&&o.visible&&o.material&&((o.material.userData&&o.material.userData.blobToneMap)||o.material.colorWrite===false||o.material.transparent)){o.visible=false;hid.push(o)}});
    camera.layers.set(0);scene.overrideMaterial=occM;renderer.render(scene,camera);
    if(gi){renderer.setRenderTarget(nRT);scene.background=black;scene.overrideMaterial=nM;renderer.setClearColor(0x000000,1);renderer.clear();renderer.render(scene,camera);
      renderer.setClearColor(cc,ca);gi.uniforms.nr.value=camera.near;gi.uniforms.fr.value=camera.far;renderer.setRenderTarget(maskRT)}
    scene.overrideMaterial=null;hid.forEach(o=>o.visible=true);
    camera.layers.set(MASK_LAYER);const ac=renderer.autoClear;renderer.autoClear=false;scene.background=null;renderer.render(scene,camera);renderer.autoClear=ac;
    renderer.setRenderTarget(null);camera.layers.mask=l;scene.background=bg}
  // SMAA aus pmndrs/postprocessing (Zlib) statt FXAA: unser Bild wird in den Eingang ihres Composers kopiert.
  let pp=null;const copyQ=new FullScreenQuad(new THREE.MeshBasicMaterial());
  function useSMAA(PP){fx.enabled=false;comp.renderToScreen=false;const c2=new PP.EffectComposer(renderer,{frameBufferType:THREE.HalfFloatType});
    c2.setSize(W,H);c2.addPass(new PP.EffectPass(camera,new PP.SMAAEffect({preset:PP.SMAAPreset.ULTRA,edgeDetectionMode:PP.EdgeDetectionMode.COLOR})));pp=c2}
  return {comp,grade,ink,bgBlur:bgb,geoInk:gi,bloom:bl,gtao,useSMAA,render(){renderMask();comp.render();
    if(pp){copyQ.material.map=comp.readBuffer.texture;renderer.setRenderTarget(pp.inputBuffer);copyQ.render(renderer);renderer.setRenderTarget(null);const oc=renderer.outputColorSpace;renderer.outputColorSpace=THREE.LinearSRGBColorSpace;pp.render();renderer.outputColorSpace=oc}}};
}
