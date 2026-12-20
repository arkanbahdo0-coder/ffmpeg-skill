// Spit-Underscore: eigener, verspielter Groove (Tone.js, MIT), offline gerendert mit tests/tone_render.mjs. Gerüst aus films/nappuccino/audio/score_tone.js.
// 100 BPM, G-Dur, Akkorde Gmaj7 – Em7 – Cmaj7 – D7 (eigene Folge), weiche Kick, Snap, Shaker, E-Piano (FM), Sub-Bass, Glocken-Motiv. Alles eigene Muster.
// Zeiten aus vo/vo_words.json: best 3.90 | Glass 7.25 | gone 8.62 | Minty 12.29 | Still 14.46 | Gone 17.23/17.66/18.07 | Then 20.66 | sighed 22.97
// spit 26.32 | Toothpaste 27.20 | Rinsing 31.59 | Like 33.98 | wet 36.45 | So 37.15 | ppm 43.15 | rinse 47.12 | Love 47.82 | So yes 50.91 | spit 56.52
const Tone=globalThis.Tone;
export async function render(DUR=57.8){
  const buf=await Tone.Offline(async({transport})=>{
    const comp=new Tone.Compressor({threshold:-20,ratio:3,attack:.01,release:.2}).toDestination();
    const lp=new Tone.Filter(5200,'lowpass').connect(comp);           // Lo-Fi-Höhenabsenkung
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
    const PROG=[[31,[55,59,62,66]],[28,[52,55,59,62]],[24,[52,55,59,64]],[26,[54,57,60,62]]];
    const motif=[[0,74],[1,79],[2,78],[3,74],[4,71],[6,74]];          // 8tel-Raster, Glocke
    function groove(t0,t1,{g=1,drums=true,mel=false,bassOn=true,keysOn=true}={}){
      let bar=Math.floor(t0/BAR);let t=bar*BAR;while(t<t1-.05){const [r,ch]=PROG[bar%4],tt=t;
        for(let s=0;s<16;s++){const ts=tt+s*S16+(s%2?S16*.12:0);if(ts<t0-.01||ts>=t1-.02)continue;   // leichter Swing
          if(drums&&(s===0||s===10))at(ts,x=>kick.triggerAttackRelease(N(31),.3,x,.8*g));
          if(drums&&(s===4||s===12))at(ts,x=>snap.triggerAttackRelease(.06,x,.7*g));
          if(drums&&s%2===0)at(ts,x=>shaker.triggerAttackRelease(.04,x,(s%4?.4:.7)*g));
          if(bassOn&&(s===0||s===7||s===10))at(ts,x=>bass.triggerAttackRelease(N(s===7?r+12:r),s===0?.5:.22,x,.8*g))}
        if(keysOn){at(Math.max(t0,tt),x=>keys.triggerAttackRelease(ch.map(N),B*2,x,.5*g));if(tt+B*2.5>=t0&&tt+B*2.5<t1-.05)at(tt+B*2.5,x=>keys.triggerAttackRelease(ch.slice(1).map(N),B,x,.35*g))}
        if(mel)for(const [e,m] of motif){const ts=tt+e*B/2;if(ts>=t0&&ts<t1-.05)at(ts,x=>bell.triggerAttackRelease(N(m+(bar%2?0:-2)),.4,x,.45*g))}
        t+=BAR;bar++}}
    const hit=(t,top=[72,77])=>at(t,x=>{kick.triggerAttackRelease(N(31),.4,x,1);bass.triggerAttackRelease(N(31),.7,x,.9);bell.triggerAttackRelease(top.map(N),1,x,.55)});
    const sag=(t,from=67)=>[0,1,2].forEach(k=>at(t+k*.22,x=>keys.triggerAttackRelease([N(from-k*2),N(from-k*2-4)],k<2?.2:.8,x,.45)));   // müdes Absacken
    const ding=(t,m=[84,88])=>at(t,x=>bell.triggerAttackRelease(m.map(N),1.2,x,.6));
    // 1 Hook: Groove, Stille auf „sleep“, Glocke + Einsatz auf „sharper“
    const drain=(t)=>[0,1,2,3].forEach(k=>at(t+k*.09,x=>bell.triggerAttackRelease(N(84-k*3),.15,x,.4)));   // Wasser läuft ab (abwärts)
    // 1 Hook: Groove mit Motiv, Glocke auf „best part“
    groove(0,3.85,{g:.85,mel:true});ding(3.90,[83,86]);groove(4.0,7.2,{g:.8});
    // 2 Stufe 1: Pause, Abfluss-Läufer auf „gone“, Groove zum Refrain
    groove(7.25,8.6,{g:.6,drums:false});drain(8.62);groove(9.2,11.2,{g:.9,mel:true});
    // 3 Stufe 2 Mundspülung: ohne Drums, Abfluss auf „Still gone“
    groove(11.23,14.4,{g:.7,drums:false});drain(14.6);
    // 4 Stufe 3 Duschkopf: voll, drei Treffer auf „Gone, gone, gone!“, Refrain
    groove(15.52,17.2,{g:.95});hit(17.23,[79,83]);hit(17.66,[76,79]);hit(18.07,[74,79]);groove(18.8,20.6,{g:.9,mel:true});
    // 5 Wendung Zahnärztin: Pad, Absacken auf „sighed“, Glocke auf „spit“
    at(20.66,x=>pad.triggerAttackRelease([55,59,62].map(N),2.2,x,.5));sag(22.97,67);groove(24.1,26.2,{g:.6,drums:false,bassOn:false});ding(26.32,[86,91]);
    // 6 Erklärung Zahnmodell: ruhiger Groove, Absacken auf „Rinsing dilutes“
    groove(27.20,31.5,{g:.7});sag(31.59,71);groove(32.4,33.9,{g:.6,drums:false});
    // 7 Zaun-Analogie: verspielt, Riser zum „wet“
    groove(33.98,35.1,{g:.85,mel:true});at(35.12,x=>riser.triggerAttackRelease(1.2,x,.6));at(35.12,x=>riserF.frequency.rampTo(4200,1.2,x));drain(36.45);
    // 8 Ratschläge: voll, Treffer auf „ppm“ und „rinse“
    groove(37.15,47.0,{g:.9,mel:true});hit(43.15,[79,86]);hit(47.12,[74,83]);
    // 9 Mundspülung nach dem Mittag: leicht
    groove(47.82,50.8,{g:.75,drums:false});
    // 10 Schleife: Groove wie am Anfang, Glocke auf „spit“, offenes Ende
    groove(50.91,56.4,{g:.85,mel:true});hit(56.52,[79,83,86]);
    transport.start(0)},DUR,2);
  return [buf.getChannelData(0),buf.getChannelData(1)]}
