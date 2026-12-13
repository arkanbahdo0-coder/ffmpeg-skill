// Underscore mit Tone.js (MIT) offline gerendert: gleiche Abschnitte wie score_code.py, aber echte Synths + Hall.
// Laeuft im Browser (tests/tone_render.mjs), gibt Float32-Stereo zurueck.
const Tone=globalThis.Tone;  // UMD-Build (node_modules/tone/build/Tone.js), per <script> geladen
export async function render(DUR=63.5){
  const buf=await Tone.Offline(async({transport})=>{
    const verb=new Tone.Freeverb({roomSize:.72,dampening:3200,wet:.22}).toDestination();
    const bus=new Tone.Gain(.8).connect(verb);
    const pizz=new Tone.PolySynth(Tone.FMSynth,{harmonicity:2,modulationIndex:3,envelope:{attack:.002,decay:.28,sustain:0,release:.2},modulationEnvelope:{attack:.002,decay:.12,sustain:0,release:.1},volume:-10}).connect(bus);
    const bass=new Tone.MonoSynth({oscillator:{type:'triangle'},filter:{Q:1,type:'lowpass'},filterEnvelope:{baseFrequency:180,octaves:2,attack:.01,decay:.3,sustain:.2},envelope:{attack:.005,decay:.4,sustain:.3,release:.3},volume:-9}).connect(bus);
    const glock=new Tone.PolySynth(Tone.FMSynth,{harmonicity:3.01,modulationIndex:14,envelope:{attack:.001,decay:1.1,sustain:0,release:1},modulationEnvelope:{attack:.001,decay:.3,sustain:0,release:.3},volume:-20}).connect(bus);
    const str=new Tone.PolySynth(Tone.Synth,{oscillator:{type:'fatsawtooth',count:3,spread:22},envelope:{attack:.7,decay:.2,sustain:.8,release:1.2},volume:-24});
    const lp=new Tone.Filter(1300,'lowpass').connect(bus);str.connect(lp);
    const reed=new Tone.MonoSynth({oscillator:{type:'square'},filter:{type:'lowpass',Q:2},filterEnvelope:{baseFrequency:500,octaves:1.5,attack:.01,decay:.15,sustain:.3},envelope:{attack:.01,decay:.15,sustain:.1,release:.1},volume:-22}).connect(bus);
    const B=60/100,N=m=>Tone.Frequency(m,'midi').toFrequency();
    const DM=[[38,[62,65,69]],[43,[62,67,71]],[38,[62,65,69]],[45,[61,64,67]]],DMAJ=[[38,[62,66,69]],[43,[62,67,71]],[45,[61,64,69]],[38,[62,66,69]]];
    const motif=[[0,74],[.5,77],[1,81],[2,79],[2.5,77],[3,76]];
    const at=(t,fn)=>{if(t<DUR-.05)transport.schedule(fn,t)};
    function playful(t0,t1,P,g=1,gl=true,stabs=true){let t=t0,bar=0;while(t<t1-.05){const [r,ch]=P[bar%4],tt=t;
      at(tt,x=>bass.triggerAttackRelease(N(r),.45,x,.8*g));at(tt+2*B,x=>bass.triggerAttackRelease(N(r+7),.45,x,.6*g));
      if(stabs)for(const bt of[1,3])at(tt+bt*B,x=>pizz.triggerAttackRelease(ch.map(m=>N(m-12)),.2,x,.35*g));
      if(gl&&bar%2==0)for(const[bt,m]of motif)if(tt+bt*B<t1)at(tt+bt*B,x=>glock.triggerAttackRelease(N(P===DMAJ&&m%12==5?m+1:m),.9,x,.6*g));
      t+=4*B;bar++}}
    function sneak(t0,t1,g=1){const st=[38,38,41,40,39,38,36,37];let t=t0,i=0;while(t<t1-.05){const m=st[i%8],tt=t;at(tt,x=>{reed.triggerAttackRelease(N(m+12),.18,x,.8*g);pizz.triggerAttackRelease(N(m),.25,x,.5*g)});t+=B;i++}}
    const pad=(ms,t,d,g)=>at(t,x=>str.triggerAttackRelease(ms.map(N),d-1,x,g));
    playful(0,6.6,DM,.7,false);
    pad([50,57,62],6.5,11.8,.5);for(let k=0;k<13;k++){const m=[38,45][k%2];at(6.8+k*B*1.5,x=>pizz.triggerAttackRelease(N(m),.4,x,.5))}
    sneak(18.3,28.9,.8);pad([50,56,62],18.3,10.7,.3);
    pad([50,56,61],29.0,8.3,.45);pad([48,55,60],37.1,7.5,.45);for(let k=0;k<Math.floor(15.4/(B*2));k++)at(29.2+k*B*2,x=>bass.triggerAttackRelease(N(38),.3,x,.5));
    [62,65,69,72,74,77,81,84].forEach((m,k)=>at(44.6+k*.25,x=>glock.triggerAttackRelease(N(m),.8,x,.5+k*.05)));
    playful(46.2,53.4,DM,.6,false,false);
    playful(53.5,61.1,DMAJ,.85);pad([50,57,62,66],61.2,2.3,.6);
    at(61.2,x=>{pizz.triggerAttackRelease([50,54,57,62].map(N),.8,x,.6);glock.triggerAttackRelease([74,78,81,86].map(N),1.2,x,.5)});
    transport.start(0)},DUR,2);
  return [buf.getChannelData(0),buf.getChannelData(1)]}
