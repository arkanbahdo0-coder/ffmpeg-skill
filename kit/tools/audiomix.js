// Musik+Effekte offline rendern (gleicher Code wie im Player), als WAV speichern
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const [file,out]=process.argv.slice(2);const b=await chromium.launch();const p=await b.newPage();
await p.goto('file://'+require('path').resolve(file));await p.waitForFunction(()=>window.__api&&document.getElementById('go').disabled===false,null,{timeout:120000});
const b64=await p.evaluate(async()=>{const sr=44100,C=new OfflineAudioContext(2,Math.ceil((END+.5)*sr),sr);window.__api.schedule(C,C.destination,0);const buf=await C.startRendering();
const n=buf.length,L=buf.getChannelData(0),R=buf.getChannelData(1),ab=new ArrayBuffer(44+n*4),v=new DataView(ab);const w=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i))};
w(0,'RIFF');v.setUint32(4,36+n*4,true);w(8,'WAVE');w(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,2,true);v.setUint32(24,sr,true);v.setUint32(28,sr*4,true);v.setUint16(32,4,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,n*4,true);
for(let i=0;i<n;i++){v.setInt16(44+i*4,Math.max(-1,Math.min(1,L[i]))*32767,true);v.setInt16(46+i*4,Math.max(-1,Math.min(1,R[i]))*32767,true)}
let s='';const u=new Uint8Array(ab);for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s)});
fs.writeFileSync(out,Buffer.from(b64,'base64'));console.log('wrote',out);await b.close()})();
