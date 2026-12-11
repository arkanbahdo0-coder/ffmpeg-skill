// Echtzeit-Test der HTML: Start klicken, 12 s laufen lassen, Bildzeit gegen Audiozeit vergleichen
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await p.goto('file://'+require('path').resolve(process.argv[2]));await p.waitForFunction(()=>document.getElementById('go').disabled===false,null,{timeout:120000});
await p.click('#go');const out=[];for(let i=0;i<6;i++){await p.waitForTimeout(2000);out.push(await p.evaluate(()=>{const v=document.getElementById('vo');return {audio:+v.currentTime.toFixed(2),paused:v.paused,dur:+v.duration.toFixed(2)}}))}
console.log(JSON.stringify(out));console.log(errs.length?errs.join('\n'):'keine Fehler');await b.close()})();
