// Nappuccino-Underscore: eigener, ruhiger Lo-Fi-Groove (Tone.js, MIT), offline gerendert mit tests/tone_render.mjs. Vorlage films/emu-war/audio/score_tone.js.
// 88 BPM, F-Dur, Akkorde Fmaj7 – Em7 – Dm7 – Cmaj7 (eigene Folge), weiche Kick, Snap, Shaker, E-Piano (FM), Sub-Bass, Glocken-Motiv. Alles eigene Muster.
// Zeiten aus vo/vo_words.json: sleep 2.54 | sharper 3.62 | First 8.29 | Nothing 10.09 | long nap 11.15 | Groggy 13.43 | just coffee 14.23 | Then two 17.34 | weird 19.41
// Coffee first 20.14 | sleep 21.49 | Driving 23.43 | nine 24.81 | Why 28.11 | right 33.16 | Like 34.44 | rings 37.03 | Another 38.70 | It doesn't 43.10 | So yes 46.90 | sleep 50.26
const Tone=globalThis.Tone;
export async function render(DUR=51.4){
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
    const BPM=88,B=60/BPM,S16=B/4,BAR=4*B;
    const at=(t,fn)=>{if(t>=0&&t<DUR-.05)transport.schedule(fn,t)};
    const PROG=[[29,[57,60,64,65]],[28,[55,59,62,64]],[26,[53,57,60,62]],[24,[52,55,59,64]]];
    const motif=[[0,72],[1.5,76],[2,74],[3,72],[4,69],[6,67]];          // 8tel-Raster, Glocke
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
    // 1 Hook: Groove, Stille auf „sleep“, Glocke + Einsatz auf „sharper“
    groove(0,2.5,{g:.8,mel:true});sag(2.54,65);ding(3.62);groove(3.62,8.2,{g:.85});
    // 2 Stufe 1 Pause: nur Keys + Shaker, Absacken auf „Nothing“
    groove(8.29,10.0,{g:.7,bassOn:false});sag(10.09);
    // 3 Stufe 2 langes Nickerchen: Pad, schräg, „Groggy“ verstimmt
    at(10.81,x=>pad.triggerAttackRelease([53,57,60].map(N),2.4,x,.5));at(13.43,x=>keys.triggerAttackRelease([N(54),N(59),N(61)],1,x,.4));
    // 4 Stufe 3 nur Kaffee: Groove an, Absacken auf „drifting“
    groove(14.23,16.6,{g:.85});sag(16.66,64);
    // 5 Brücke Labor: Riser bis „weird“, Glocke
    groove(17.34,19.4,{g:.75,drums:false});at(17.6,x=>riser.triggerAttackRelease(1.8,x,.6));at(17.6,x=>riserF.frequency.rampTo(4200,1.8,x));ding(19.41,[79,84]);
    // 6 Wendung: Groove, auf „sleep“ dumpf (Licht aus), wieder auf bei „Driving“
    groove(20.14,23.3,{g:.9,mel:true});at(21.49,x=>lp.frequency.rampTo(700,.4,x));at(23.30,x=>lp.frequency.rampTo(5200,.3,x));
    // 7 Ergebnis: Riser bis „nine“, Treffer; leiser bis „Why“
    groove(23.43,24.7,{g:.7,drums:false});at(23.43,x=>riser.triggerAttackRelease(1.3,x,.6));at(23.43,x=>riserF.frequency.rampTo(4500,1.3,x));hit(24.81,[77,84]);groove(25.2,28.0,{g:.75});
    // 8 Erklärung: ruhiger Groove ohne Snap-Spitzen, Glocke auf „right“
    groove(28.11,34.4,{g:.7});ding(33.16,[81,86]);
    // 9 Pizza-Analogie: verspielt mit Motiv (Türklingel kommt als Geräusch)
    groove(34.44,38.6,{g:.85,mel:true});
    // 10 zweite Studie: voll, Treffer auf „beat“
    groove(38.70,43.0,{g:.95,mel:true});hit(41.08,[76,81]);
    // 11 Sicherheit: nur Pad + Keys, ruhig
    at(43.10,x=>pad.triggerAttackRelease([53,57,60,64].map(N),3.6,x,.5));groove(45.4,46.8,{g:.6,drums:false,bassOn:false});
    // 12 Schleife: Groove wie am Anfang, Absacken auf „sleep“, offenes Ende
    groove(46.90,50.2,{g:.85,mel:true});sag(50.26,65);
    transport.start(0)},DUR,2);
  return [buf.getChannelData(0),buf.getChannelData(1)]}
