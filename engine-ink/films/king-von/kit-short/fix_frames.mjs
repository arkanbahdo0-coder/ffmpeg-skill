import {openBrowser, renderStill, selectComposition} from '@remotion/renderer';
import fs from 'fs';
const SP='/tmp/claude-0/s/701032284251/scratchpad';
const bad=JSON.parse(fs.readFileSync(SP+'/bad.json'));
const serveUrl=process.cwd()+'/out/bundle';
const b=await openBrowser('chrome',{browserExecutable:'/opt/pw-browsers/chromium',chromiumOptions:{gl:'swiftshader'}});
const composition=await selectComposition({serveUrl,id:'KingVonNoCaptions',puppeteerInstance:b,chromiumOptions:{gl:'swiftshader'}});
for(const f of bad){await renderStill({composition,serveUrl,frame:f,output:`${SP}/fix/${f}.png`,puppeteerInstance:b,chromiumOptions:{gl:'swiftshader'}});}
await b.close({silent:true}); console.log('done',bad.length);
