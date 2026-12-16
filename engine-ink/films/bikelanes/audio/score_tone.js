// Bike-Lanes-Underscore: eigener Hip-Hop-Beat (Tone.js, MIT), offline gerendert mit tests/tone_render.mjs. Vorlage films/vernal/audio/score_tone.js.
// Nutzer nannte „Invincible“ als Wunsch-Song; der Song selbst ist NICHT im Film (keine Datei erhalten, kein NCS). Nur ein eigenes, ähnliches Gefühl:
// Hip-Hop-Bounce ~94 BPM, Sub-Bass, Snare auf 2 und 4. Tonart, Akkorde, Melodie und Muster sind eigene.
// Abschnitte aus film.json: Hook-Stopp auf dem Aufprall 2,31 | Gelächter 5,65 | Rückblende 7,93 | Strafzettel 12,77 | Streit 19,81 | Entschluss 23,93
// Losfahren 29,69, Stopps auf "Crash" 34,72/36,55/38,67 | Viral 43,37 | Bürgermeister 50,37 (Beat aus) | "agreed" 55,77 | Schluss-Aufprall 62,26
const Tone=globalThis.Tone;
export async function render(DUR=64.4){
  const buf=await Tone.Offline(async({transport})=>{
    const comp=new Tone.Compressor({threshold:-18,ratio:3,attack:.01,release:.15}).toDestination();
    const verb=new Tone.Freeverb({roomSize:.6,dampening:3800,wet:.14}).connect(comp);
    const bus=new Tone.Gain(.8).connect(verb);
    const kick=new Tone.MembraneSynth({pitchDecay:.045,octaves:6,envelope:{attack:.001,decay:.38,sustain:0,release:.1},volume:-4}).connect(comp);
    const snHP=new Tone.Filter(1400,'highpass').connect(bus);
    const snare=new Tone.NoiseSynth({noise:{type:'white'},envelope:{attack:.001,decay:.16,sustain:0,release:.05},volume:-12}).connect(snHP);
    const snBody=new Tone.MembraneSynth({pitchDecay:.02,octaves:2,envelope:{attack:.001,decay:.1,sustain:0},volume:-16}).connect(bus);
    const hatHP=new Tone.Filter(8000,'highpass').connect(comp);
    const hat=new Tone.NoiseSynth({noise:{type:'white'},envelope:{attack:.001,decay:.035,sustain:0,release:.01},volume:-24}).connect(hatHP);
    const ohat=new Tone.NoiseSynth({noise:{type:'white'},envelope:{attack:.001,decay:.22,sustain:0,release:.05},volume:-28}).connect(hatHP);
    const sub=new Tone.MonoSynth({oscillator:{type:'sine'},portamento:.06,filter:{type:'lowpass',Q:.5},filterEnvelope:{baseFrequency:300,octaves:1},envelope:{attack:.005,decay:.5,sustain:.5,release:.2},volume:-7}).connect(comp);
    const keyLP=new Tone.Filter(2600,'lowpass').connect(bus);
    const keys=new Tone.PolySynth(Tone.FMSynth,{harmonicity:1,modulationIndex:2.2,envelope:{attack:.005,decay:.9,sustain:.25,release:.6},modulationEnvelope:{attack:.005,decay:.4,sustain:.1,release:.3},volume:-17}).connect(keyLP);
    const pluck=new Tone.PolySynth(Tone.Synth,{oscillator:{type:'triangle'},envelope:{attack:.002,decay:.22,sustain:0,release:.15},volume:-15}).connect(bus);
    const bell=new Tone.PolySynth(Tone.FMSynth,{harmonicity:3.5,modulationIndex:10,envelope:{attack:.001,decay:1,sustain:0,release:.8},modulationEnvelope:{attack:.001,decay:.25,sustain:0},volume:-22}).connect(bus);
    const riserF=new Tone.Filter({frequency:400,type:'bandpass',Q:2}).connect(bus);
    const riser=new Tone.NoiseSynth({noise:{type:'pink'},envelope:{attack:2,decay:.1,sustain:1,release:.1},volume:-26}).connect(riserF);
    const N=m=>Tone.Frequency(m,'midi').toFrequency();
    const BPM=94,B=60/BPM,S16=B/4,BAR=4*B;
    const at=(t,fn)=>{if(t>=0&&t<DUR-.05)transport.schedule(fn,t)};
    // G-Moll: Gm – Eb – Cm – D (eigene Folge, andere Tonart und andere Melodie als Vernal)
    const PROG=[[43,[67,70,74]],[39,[67,70,75]],[48,[67,72,75]],[50,[66,69,74]]];
    const motif=[[0,79],[1,82],[1.5,81],[3,79],[4,77],[4.5,79],[6,74],[7,77]]; // 8tel, eigene Melodie
    const KICK=[0,7,10],KICK2=[0,3,7,10,13],SN=[4,12];
    function beat(t0,t1,o={}){const {g=1,kickPat=KICK,hats=8,snare:sn=true,bass=true,chords=true,mel=false,ghost=true}=o;
      let bar=Math.round(t0/BAR);let t=bar*BAR;while(t<t1-.05){const [r,ch]=PROG[bar%4],tt=t;
        for(let s=0;s<16;s++){const ts=tt+s*S16;if(ts<t0-.01||ts>=t1-.02)continue;
          if(kickPat.includes(s))at(ts,x=>kick.triggerAttackRelease(N(31),.3,x,.9*g));
          if(sn&&SN.includes(s))at(ts,x=>{snare.triggerAttackRelease(.15,x,.75*g);snBody.triggerAttackRelease(N(52),.08,x,.6*g)});
          if(sn&&ghost&&s===11&&bar%2)at(ts,x=>snare.triggerAttackRelease(.05,x,.22*g));
          if(hats===8&&s%2===0)at(ts,x=>hat.triggerAttackRelease(.03,x,(s%4?.45:.7)*g));
          if(hats===16)at(ts,x=>hat.triggerAttackRelease(.03,x,(s%4?.35:.7)*g));
          if(hats&&s===6&&bar%2===1)at(ts,x=>ohat.triggerAttackRelease(.2,x,.5*g));
          if(bass&&(s===0||s===7||s===10))at(ts,x=>sub.triggerAttackRelease(N(r-12+(s===10?(bar%2?5:0):0)),s?.35:.8,x,.8*g))}
        if(chords){at(Math.max(tt,t0),x=>keys.triggerAttackRelease(ch.map(N),1.4,x,.5*g));at(tt+2.75*B,x=>keys.triggerAttackRelease(ch.map(N),.4,x,.3*g))}
        if(mel&&bar%2===1)for(const [e,m] of motif){const ts=tt+e*B/2;if(ts>=t0&&ts<t1-.05)at(ts,x=>pluck.triggerAttackRelease(N(m),.3,x,.45*g))}
        t+=BAR;bar++}}
    const stop=(t,top=[79,86])=>at(t,x=>{kick.triggerAttackRelease(N(31),.4,x,1);sub.triggerAttackRelease(N(31),.9,x,.9);bell.triggerAttackRelease(top.map(N),1,x,.5)});
    // 1 Hook (0–2.31): Anlauf, harter Stopp auf den Aufprall ("car"), dann Behauptung über Keys
    beat(0,2.28,{g:.85,mel:true,kickPat:KICK2});stop(2.31);
    at(2.9,x=>keys.triggerAttackRelease([67,70,74].map(N),2,x,.4));beat(3.43,5.65,{g:.7,kickPat:[],snare:false});
    // 2 Gelächter (5.65–7.93): verspielte Stabs + Beat
    beat(5.72,7.9,{g:.85,chords:false,kickPat:KICK2});[[5.8,[67,70,74]],[6.12,[69,72,75]],[6.44,[70,74,77]],[7.1,[74,79,82]]].forEach(([t,c])=>at(t,x=>pluck.triggerAttackRelease(c.map(N),.2,x,.5)));
    // 3 Rückblende 2011 (7.93–12.77): nur Keys + leise Hats, gedämpft
    at(7.95,x=>keyLP.frequency.setValueAtTime(900,x));at(12.7,x=>keyLP.frequency.setValueAtTime(2600,x));
    beat(7.99,12.77,{g:.7,kickPat:[],snare:false,bass:false});at(7.99,x=>sub.triggerAttackRelease(N(31),2,x,.5));
    // 4 Strafzettel (12.77–19.81): voller Beat; Akzent auf "fifty dollars"
    beat(12.8,19.75,{g:.9});at(18.82,x=>bell.triggerAttackRelease([74,79].map(N),.8,x,.5));
    // 5 Streit (19.81–23.93): voller Beat mit Melodie, Stopp auf "didn't care."
    beat(19.81,23.2,{g:.95,mel:true});stop(23.3,[74,81]);
    // 6 Entschluss (23.93–29.69): halber Beat + Riser bis "No matter what was in it"
    beat(24.0,28.1,{g:.75,snare:false,mel:true});at(26.0,x=>riser.triggerAttackRelease(2.2,x,.6));at(26.0,x=>riserF.frequency.rampTo(4000,2.2,x));
    [[28.19,74],[28.55,77],[28.9,79],[29.25,82]].forEach(([t,m])=>at(t,x=>pluck.triggerAttackRelease(N(m),.3,x,.45)));
    // 7 Losfahren + Hindernisse (29.69–43.37): treibend, Stopp auf jedem "Crash"
    beat(29.76,34.6,{g:.95,mel:true,kickPat:KICK2,hats:16});stop(34.72);
    beat(35.46,36.5,{g:.9,kickPat:KICK2,hats:16,chords:false});stop(36.55,[77,84]);
    beat(37.39,38.6,{g:.9,kickPat:KICK2,hats:16,chords:false});stop(38.67,[81,86]);
    at(39.79,x=>keys.triggerAttackRelease([66,69,74].map(N),2,x,.35));beat(41.5,43.3,{g:.8,mel:true});
    // 8 Viral (43.37–50.37): Beat voll, Glocken auf den Zahlen
    beat(43.43,50.3,{g:.95,mel:true,kickPat:KICK2});[[44.74,[79,86]],[46.97,[82,86]],[48.7,[86,91]]].forEach(([t,c])=>at(t,x=>bell.triggerAttackRelease(c.map(N),.9,x,.5)));
    // 9 Bürgermeister (50.37–55.77): Beat aus, tiefe Spannung
    stop(50.42,[74,79]);at(51.3,x=>keys.triggerAttackRelease([66,69,72].map(N),3,x,.4));
    for(let k=0;k<8;k++)at(52.17+k*B/2,x=>pluck.triggerAttackRelease(N(k%2?74:73),.15,x,.3));at(54.0,x=>sub.triggerAttackRelease(N(30),1.4,x,.6));
    // 10 "Casey agreed" (55.77–58.83): Beat kommt zurück
    beat(55.84,58.8,{g:.9,mel:true});
    // 11 Schluss (58.83–): Riser auf den Streifenwagen, Stopp auf dem Aufprall, Ausklang
    beat(58.9,62.2,{g:.8,snare:false,hats:16});at(60.0,x=>riser.triggerAttackRelease(2.2,x,.6));at(60.0,x=>riserF.frequency.rampTo(5000,2.2,x));
    at(62.26,x=>{kick.triggerAttackRelease(N(31),.5,x,1);sub.triggerAttackRelease(N(31),1.4,x,.9);keys.triggerAttackRelease([67,70,74,79].map(N),1.6,x,.6);bell.triggerAttackRelease([79,86,91].map(N),1.4,x,.5)});
    transport.start(0)},DUR,2);
  return [buf.getChannelData(0),buf.getChannelData(1)]}
