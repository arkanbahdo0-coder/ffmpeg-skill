// Korrekturen nach Durchsicht: Fenster für die winkende Schwester, Boden unter dem Kartentisch, Kutschen-Kamera
(window.SETB=window.SETB||[]).push(()=>{
 // ST: Fenster mit Brüstung hinter/vor der Schwester (Shot "sister"), damit sie im Fenster steht statt in der Luft
 {const g=G.ST,fr=M(0xf2ead8),dk=M(0x2a3040),sh=M(0x3a5a7a),X=-14,Z=-6.8,Y=3.55;
  add(g,new THREE.Mesh(new THREE.BoxGeometry(1.5,1.75,.06),dk),X,Y+.95,Z-.17,0);
  [[-.78,0],[.78,0]].forEach(([dx])=>add(g,new THREE.Mesh(new THREE.BoxGeometry(.12,1.9,.3),fr),X+dx,Y+.95,Z-.08,1.04));
  add(g,new THREE.Mesh(new THREE.BoxGeometry(1.7,.14,.32),fr),X,Y+1.88,Z-.08,1.04);
  const br=add(g,new THREE.Mesh(new THREE.BoxGeometry(1.7,.62,.22),M(0xc8a888)),X,Y+.26,Z+.2,1.03);
  add(g,new THREE.Mesh(new THREE.BoxGeometry(1.9,.1,.5),fr),X,Y+.6,Z+.22,1.04);
  [[-1.12],[1.12]].forEach(([dx])=>add(g,new THREE.Mesh(new THREE.BoxGeometry(.62,1.7,.06),sh),X+dx,Y+.95,Z-.1,1.04));
  const fl=add(g,new THREE.Mesh(new THREE.BoxGeometry(1.4,.22,.3),M(0x8a5a3a)),X,Y+.72,Z+.42,1.04)}
 // WK: Holzboden rund um den Kartentisch statt Leere
 {const g=G.WK,f=new THREE.Mesh(new THREE.PlaneGeometry(80,80),M(0xffffff,{map:parquetT([16,16])}));f.rotation.x=-Math.PI/2;f.position.y=-1.1;f.receiveShadow=true;g.add(f)}
});
(window.CHB=window.CHB||[]).push(()=>{const sh=n=>SH.find(q=>Math.abs(q.t-BEAT[n])<.001);
 const c27=sh(26),c28=sh(27),c57=sh(56);if(c27)Object.assign(c27,{a:[.25,1.55,2.35],b:[.25,1.45,1.6],l0:[1.3,1.55,-1],l:[1.4,1.5,-1.1]});if(c28)Object.assign(c28,{a:[.25,1.45,1.3],b:[.3,1.6,2.45],l0:[1.3,1.65,-1],l:[1,1.6,-1]});if(c57)Object.assign(c57,{a:[.3,1.5,2.4],b:[.9,1.45,1],l0:[1.3,1.6,-1],l:[1.4,1.75,-1.1]});
 const k=sh(119);if(k){Object.assign(k,{a:[.7,1.3,.9],l0:[-.1,1.18,-.65],b:[.55,1.32,.85],l:[-.25,1.22,-.65]})}
});
