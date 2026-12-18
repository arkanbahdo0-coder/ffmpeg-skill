const { chromium } = require('/opt/node-tools/node_modules/playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const root = __dirname;
const srv = http.createServer((q,res)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]).replace(/^\//,''));fs.readFile(f,(e,d)=>{if(e){res.writeHead(404);res.end();return;}const t={'.html':'text/html','.js':'text/javascript'}[path.extname(f)]||'application/octet-stream';res.writeHead(200,{'Content-Type':t});res.end(d);});}).listen(8765);
(async()=>{
  const b = await chromium.launch({executablePath:'/opt/pw-browsers/chromium',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox']});
  const p = await b.newPage({viewport:{width:540,height:960},deviceScaleFactor:2});
  p.on('console',m=>console.log('console:',m.text())); p.on('pageerror',e=>console.log('err:',e.message));
  await p.goto('http://localhost:8765/index.html');
  await p.waitForFunction(()=>window.__ready===true,{timeout:60000});
  await p.waitForTimeout(500);
  await p.screenshot({path:path.join(root,'frame1.png')});
  await b.close(); srv.close(); console.log('ok');
})().catch(e=>{console.error(e);srv.close();process.exit(1);});
