// Feature-Tuschelinien nach inkworks-skill (MIT, exploraX): EdgesGeometry mit Knickwinkel-Schwelle
// zeichnet Linien an allen harten Kanten eines Objekts, nicht nur an der Silhouette.
import * as THREE from 'three';
import {INK} from './common.js';
const CACHE=new Map();
export function featureEdges(root,{angle=30,op=.5,maxTris=12000}={}){
  const mat=new THREE.LineBasicMaterial({color:INK,transparent:true,opacity:op,depthWrite:false});
  const list=[];
  root.traverse(o=>{
    if(!o.isMesh||o.isSkinnedMesh||o.userData.noEdges)return;
    const m=o.material;if(!m||Array.isArray(m)||m.isShaderMaterial||m.isMeshBasicMaterial||m.side===THREE.BackSide||(m.transparent&&m.opacity<.9))return;
    const g=o.geometry;if(!g||!g.attributes.position)return;
    if((g.index?g.index.count:g.attributes.position.count)/3>maxTris)return;
    list.push(o)});
  for(const o of list){let e=CACHE.get(o.geometry.uuid+'|'+angle);if(!e){e=new THREE.EdgesGeometry(o.geometry,angle);CACHE.set(o.geometry.uuid+'|'+angle,e)}
    const l=new THREE.LineSegments(e,mat);l.raycast=()=>{};l.renderOrder=1;o.add(l)}
  return list.length}
