// Dutch-Reach-Underscore: eigener, verspielter Stadt-Groove (Tone.js, MIT), offline mit tests/tone_render.mjs. Vorlage films/nappuccino/audio/score_tone.js.
// 112 BPM, G-Dur, eigene Folge G – Bm – Em – C, Kick/Snap/Hats, Sub-Bass, E-Piano, Pizzicato-Motiv. Stopps auf den drei „Pop.“, Abbruch bei „fall apart“,
// leise unter den Fakten, volle Rückkehr bei „Monday again“, Ende auf „fly.“.
// Zeiten aus vo/vo_words.json: Pop 8.21 / 13.50 / 19.27 | Then 22.70 | Other 26.50 | That's 34.90 | Since 39.90 | Monday again 57.90 | Far hand 64.00 | fly 68.9
const Tone=globalThis.Tone;
export async function render(DUR=69.8){
  const buf=await Tone.Offline(async({transport})=>{
    const comp=new Tone.Compressor({threshold:-20,ratio:3,attack:.01,release:.2}).toDestination();
    const lp=new Tone.Filter(7000,'lowpass').connect(comp);
    const verb=new Tone.Freeverb({roomSize:.6,dampening:3500,wet:.15}).connect(lp);
    const bus=new Tone.Gain(.8).connect(verb);
    const kick=new Tone.MembraneSynth({pitchDecay:.03,octaves:5,envelope:{attack:.001,decay:.3,sustain:0,release:.1},volume:-7}).connect(lp);
    const snapHP=new Tone.Filter(2200,'highpass').connect(bus);
    const snap=new Tone.NoiseSynth({noise:{type:'pink'},envelope:{attack:.001,decay:.09,sustain:0,release:.03},volume:-15}).connect(snapHP);
    const hatHP=new Tone.Filter(8000,'highpass').connect(lp);
    const hat=new Tone.NoiseSynth({noise:{type:'white'},envelope:{attack:.002,decay:.035,sustain:0},volume:-29}).connect(hatHP);
    const bass=new Tone.MonoSynth({oscillator:{type:'square'},filter:{type:'lowpass'},filterEnvelope:{baseFrequency:220,octaves:1.5},envelope:{attack:.005,decay:.2,sustain:.4,release:.1},volume:-14}).connect(lp);
    const keys=new Tone.PolySynth(Tone.FMSynth,{harmonicity:2,modulationIndex:2.5,envelope:{attack:.005,decay:.6,sustain:.15,release:.5},volume:-24}).connect(bus);
    const pluck=new Tone.PluckSynth({attackNoise:1.2,dampening:4200,resonance:.86,volume:-11}).connect(bus);
    const pad=new Tone.PolySynth(Tone.Synth,{oscillator:{type:'triangle'},envelope:{attack:.8,decay:.5,sustain:.7,release:1.5},volume:-26}).connect(bus);
    const riserF=new Tone.Filter({frequency:400,type:'bandpass',Q:2}).connect(bus);
    const riser=new Tone.NoiseSynth({noise:{type:'pink'},envelope:{attack:1.8,decay:.1,sustain:1,release:.1},volume:-26}).connect(riserF);
    const N=m=>Tone.Frequency(m,'midi').toFrequency();
    const BPM=112,B=60/BPM,S16=B/4,BAR=4*B;
    const at=(t,fn)=>{if(t>=0&&t<DUR-.05)transport.schedule(fn,t)};
    const PROG=[[31,[55,59,62,66]],[35,[54,59,62,66]],[28,[55,59,62,64]],[36,[55,60,64,67]]];   // G – Bm – Em – C (Grundton, Akkord)
    const motif=[[0,74],[1,78],[2,79],[3,78],[4,74],[6,71],[7,74]];
    // Stopps: Musik schweigt kurz auf den Pointen
    const STOPS=[[8.15,8.65],[13.45,13.95],[19.22,19.75],[63.55,64.0]];
    const stopped=t=>STOPS.some(([a,b])=>t>=a&&t<b);
    function groove(t0,t1,{g=1,drums=true,mel=false,bassOn=true,keysOn=true,minor=false}={}){
      let bar=Math.floor(t0/BAR);let t=bar*BAR;while(t<t1-.05){const [r0,ch0]=PROG[bar%4],tt=t;const r=minor?r0-(bar%2?2:0):r0,ch=minor?ch0.map(m=>m-(bar%2?2:0)):ch0;
        for(let s=0;s<16;s++){const ts=tt+s*S16;if(ts<t0-.01||ts>=t1-.02||stopped(ts))continue;
          if(drums&&(s===0||s===6||s===8))at(ts,x=>kick.triggerAttackRelease(N(31),.25,x,.85*g));
          if(drums&&(s===4||s===12))at(ts,x=>snap.triggerAttackRelease(.08,x,.75*g));
          if(drums&&s%2===0)at(ts,x=>hat.triggerAttackRelease(.03,x,(s%4?.45:.8)*g));
          if(bassOn&&(s===0||s===3||s===8||s===11))at(ts,x=>bass.triggerAttackRelease(N(s===11?r+12:r),.18,x,.8*g))}
        if(keysOn)for(const e of [1,3])if(tt+e*B>=t0&&tt+e*B<t1-.05&&!stopped(tt+e*B))at(tt+e*B,x=>keys.triggerAttackRelease(ch.map(N),B*.6,x,.45*g));
        if(mel)for(const [e,m] of motif){const ts=tt+e*B/2;if(ts>=t0&&ts<t1-.05&&!stopped(ts))at(ts,x=>pluck.triggerAttack(N(m+(bar%4===3?-2:0)),x))}
        bar++;t=bar*BAR}}
    function hit(t,g=1){at(t,x=>{kick.triggerAttackRelease(N(24),.5,x,g);snap.triggerAttackRelease(.15,x,.9*g)})}
    groove(0,22.6,{mel:true});                                      // Hook + drei Stufen
    for(const t of [8.21,13.50,19.27])hit(t);
    at(22.7,x=>pad.triggerAttackRelease([55,58,62].map(N),2.4,x,.6));groove(22.7,26.4,{drums:false,keysOn:false,minor:true,g:.8});   // „fall apart“
    at(24.6,x=>riser.triggerAttackRelease(1.9,x,.7));
    groove(26.5,34.8,{mel:false,g:.75});                            // Wendung
    hit(34.9,.9);groove(34.9,39.8,{mel:true});                      // Dutch Reach
    groove(39.9,57.8,{drums:false,mel:false,g:.6});                 // Fakten: nur Bass und Keys
    at(39.9,x=>pad.triggerAttackRelease([55,59,62].map(N),6,x,.4));at(53.3,x=>pad.triggerAttackRelease([52,55,59].map(N),4.5,x,.4));
    at(56.3,x=>riser.triggerAttackRelease(1.6,x,.6));
    groove(57.9,DUR-.6,{mel:true});hit(57.9);hit(64.0,.8);           // Auflösung + Schleife
    at(DUR-.7,x=>{kick.triggerAttackRelease(N(31),.6,x,.9);keys.triggerAttackRelease([55,59,62,67].map(N),1,x,.6)});
    transport.start(0)},DUR,2);
  return [buf.getChannelData(0),buf.getChannelData(1)]}
