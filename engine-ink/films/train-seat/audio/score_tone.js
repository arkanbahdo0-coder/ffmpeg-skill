// Train-Seat-Underscore: eigener, verspielter Pendler-Groove (Tone.js, MIT), offline gerendert mit tests/tone_render.mjs. Gerüst aus films/nappuccino/audio/score_tone.js.
// 100 BPM, A-Moll/G-Dur, eigene Folge Am7 – D7 – Gmaj7 – Cmaj7, eigenes Glocken-Motiv. Zeiten aus vo/vo_words.json (Take 1, gekürzt).
const Tone=globalThis.Tone;
export async function render(DUR=58.1){
  const buf=await Tone.Offline(async({transport})=>{
    const comp=new Tone.Compressor({threshold:-20,ratio:3,attack:.01,release:.2}).toDestination();
    const lp=new Tone.Filter(5200,'lowpass').connect(comp);           // Lo-Fi-Höhenabsenkung, für „Licht aus“ automatisiert
    const verb=new Tone.Freeverb({roomSize:.7,dampening:3000,wet:.18}).connect(lp);
    const bus=new Tone.Gain(.8).connect(verb);
    const kick=new Tone.MembraneSynth({pitchDecay:.04,octaves:4,envelope:{attack:.001,decay:.35,sustain:0,release:.1},volume:-8}).connect(lp);
    const snapHP=new Tone.Filter(2500,'highpass').connect(bus);
    const snap=new Tone.NoiseSynth({noise:{type:'pink'},envelope:{attack:.001,decay:.07,sustain:0,release:.03},volume:-17}).connect(snapHP);
    const shHP=new Tone.Filter(7000,'highpass').connect(lp);
    const shaker=new Tone.NoiseSynth({noise:{type:'white'},envelope:{attack:.004,decay:.05,sustain:0},volume:-31}).connect(shHP);
    const bass=new Tone.MonoSynth({oscillator:{type:'sine'},filter:{type:'lowpass'},filterEnvelope:{baseFrequency:180,octaves:1},envelope:{attack:.01,decay:.3,sustain:.5,release:.2},volume:-9}).connect(lp);
    const keys=new Tone.PolySynth(Tone.FMSynth,{harmonicity:2,modulationIndex:3,envelope:{attack:.01,decay:1.2,sustain:.25,release:1},modulationEnvelope:{attack:.005,decay:.4,sustain:.1},volume:-23}).connect(bus);
    const bell=new Tone.PolySynth(Tone.FMSynth,{harmonicity:3.5,modulationIndex:8,envelope:{attack:.001,decay:1.1,sustain:0,release:.8},modulationEnvelope:{attack:.001,decay:.2,sustain:0},volume:-19}).connect(bus);
    const pad=new Tone.PolySynth(Tone.Synth,{oscillator:{type:'triangle'},envelope:{attack:.6,decay:.5,sustain:.7,release:1.4},volume:-27}).connect(bus);
    const riserF=new Tone.Filter({frequency:300,type:'bandpass',Q:2}).connect(bus);
    const riser=new Tone.NoiseSynth({noise:{type:'pink'},envelope:{attack:1.5,decay:.1,sustain:1,release:.1},volume:-27}).connect(riserF);
    const N=m=>Tone.Frequency(m,'midi').toFrequency();
    const BPM=100,B=60/BPM,S16=B/4,BAR=4*B;
    const at=(t,fn)=>{if(t>=0&&t<DUR-.05)transport.schedule(fn,t)};
    const PROG=[[33,[57,60,64,67]],[26,[54,57,60,64]],[31,[55,59,62,66]],[24,[52,55,59,64]]];
    const motif=[[0,76],[1,79],[2,76],[3.5,74],[4,72],[5,74],[6,69]];          // 8tel-Raster, Glocke
    function groove(t0,t1,{g=1,drums=true,mel=false,bassOn=true,keysOn=true}={}){
      let bar=Math.floor(t0/BAR);let t=bar*BAR;while(t<t1-.05){const [r,ch]=PROG[bar%4],tt=t;
        for(let s=0;s<16;s++){const ts=tt+s*S16+(s%2?S16*.12:0);if(ts<t0-.01||ts>=t1-.02)continue;   // leichter Swing
          if(drums&&(s===0||s===10))at(ts,x=>kick.triggerAttackRelease(N(29),.3,x,.8*g));
          if(drums&&(s===4||s===12))at(ts,x=>snap.triggerAttackRelease(.06,x,.7*g));
          if(drums&&s%2===0)at(ts,x=>shaker.triggerAttackRelease(.04,x,(s%4?.4:.7)*g));
          if(bassOn&&(s===0||s===7||s===10))at(ts,x=>bass.triggerAttackRelease(N(s===7?r+12:r),s===0?.5:.22,x,.8*g))}
        if(keysOn){at(Math.max(t0,tt),x=>keys.triggerAttackRelease(ch.map(N),B*2,x,.5*g));if(tt+B*2.5>=t0&&tt+B*2.5<t1-.05)at(tt+B*2.5,x=>keys.triggerAttackRelease(ch.slice(1).map(N),B,x,.35*g))}
        if(mel)for(const [e,m] of motif){const ts=tt+e*B/2;if(ts>=t0&&ts<t1-.05)at(ts,x=>bell.triggerAttackRelease(N(m+(bar%2?0:-2)),.4,x,.45*g))}
        t+=BAR;bar++}}
    const hit=(t,top=[72,77])=>at(t,x=>{kick.triggerAttackRelease(N(29),.4,x,1);bass.triggerAttackRelease(N(29),.7,x,.9);bell.triggerAttackRelease(top.map(N),1,x,.55)});
    const sag=(t,from=67)=>[0,1,2].forEach(k=>at(t+k*.22,x=>keys.triggerAttackRelease([N(from-k*2),N(from-k*2-4)],k<2?.2:.8,x,.45)));   // müdes Absacken
    const ding=(t,m=[84,88])=>at(t,x=>bell.triggerAttackRelease(m.map(N),1.2,x,.6));
    // 1 Hook + Refrain: Groove mit Motiv, Stopp auf „Except“, Glocke auf „Dave's.“
    groove(0,5.4,{g:.85,mel:true});ding(5.8,[81,88]);groove(6.68,9.3,{g:.8});
    // 2 Greg sprintet, steht, Tinas Stuhl: treibend, Absacken auf „stands.“ und „eat it.“
    groove(9.37,12.7,{g:.95});sag(12.79,69);groove(13.82,16.0,{g:.85,mel:true});sag(16.08,67);
    // 3 Bob im Depot: Nacht, Pad dumpf, Glocke tief auf „depot.“, Absacken auf „in.“
    at(16.75,x=>lp.frequency.rampTo(900,.3,x));at(16.75,x=>pad.triggerAttackRelease([57,60,64].map(N),3.4,x,.5));ding(19.43,[69,76]);sag(20.39,64);at(20.9,x=>lp.frequency.rampTo(5200,.2,x));
    // 4 Refrain
    groove(20.98,22.6,{g:.9});ding(22.68,[81,88]);
    // 5 Greg schleicht: nur Bass + Shaker, Riser bis „Dave“ (Wendung), Treffer
    groove(23.31,27.0,{g:.7,keysOn:false});at(25.3,x=>riser.triggerAttackRelease(1.8,x,.6));at(25.3,x=>riserF.frequency.rampTo(4200,1.8,x));hit(27.13,[76,83]);groove(27.5,30.5,{g:.8});
    // 6 „Wrong way, Dave!“ Treffer, dann Linienplan mit Motiv, Glocke auf „Empty.“
    hit(30.6,[79,84]);groove(31.89,35.9,{g:.8,mel:true});ding(35.96,[84,91]);
    // 7 leerer Zug, Dave winkt: voller Groove
    groove(36.75,40.6,{g:.95,mel:true});ding(40.0,[83,88]);
    // 8 Gerücht verbreitet sich: Riser lang bis „explodes.“, großer Treffer
    groove(40.71,46.7,{g:.9});at(44.4,x=>riser.triggerAttackRelease(3.1,x,.7));at(44.4,x=>riserF.frequency.rampTo(5000,3.1,x));hit(47.63,[76,84]);
    // 9 leerer Bahnsteig: nur Pad, still
    at(49.09,x=>pad.triggerAttackRelease([55,59,62,66].map(N),2.5,x,.5));
    // 10 letzter Refrain, Schleife: Groove wie am Anfang, Glocke auf „one.“
    groove(51.7,53.6,{g:.8});ding(53.69,[81,88]);groove(54.22,57.9,{g:.85,mel:true});ding(56.95,[88,93]);
    transport.start(0)},DUR,2);
  return [buf.getChannelData(0),buf.getChannelData(1)]}
