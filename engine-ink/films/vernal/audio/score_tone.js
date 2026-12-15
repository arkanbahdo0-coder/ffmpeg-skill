// Vernal-Underscore: eigener Hip-Hop-Beat (Tone.js, MIT), offline gerendert mit tests/tone_render.mjs.
// Nur das Gefühl (Tempo ~96 BPM, Bounce, Bass + Snare) ist an die Nutzer-Vorgabe angelehnt; Akkorde, Melodie und Muster sind eigene.
// Abschnitte (Shot-Anfänge aus film.json): 0–6.45 Hook | 6.45–8.55 Gelächter | 8.55–13.8 Rückblende 1916 (nur Keys+Hats, Filter)
// 13.8–22.7 Problem (voller Beat) | 22.7–27.7 Regeln lesen (Riser) | 27.7 Lücke -> Pause | 30.4–39.8 Packen/Verschicken (voller Beat)
// 39.8–45.4 Reise (16tel-Hats) | 45.4–51.1 Telegramm (Beat aus, Spannung) | 51.1–56.7 Nachbarn (Beat zurück) | 56.7–61.6 Bank (voll)
// 61.6–63.7 Regel (leiser) | 63.7– Schluss-Hit auf "bank."
const Tone=globalThis.Tone;
export async function render(DUR=66.2){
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
    const BPM=96,B=60/BPM,S16=B/4,BAR=4*B;
    const at=(t,fn)=>{if(t>=0&&t<DUR-.05)transport.schedule(fn,t)};
    // F-Moll: Fm – Db – Bbm – C (i – VI – iv – V), eigene Folge
    const PROG=[[41,[65,68,72]],[37,[65,68,73]],[46,[65,70,73]],[48,[64,67,72]]];
    const motif=[[0,77],[1.5,80],[2,79],[3,77],[3.5,75],[6,72],[7,75]]; // in 8teln, eigene Melodie
    const KICK=[0,6,10],KICK2=[0,3,6,10,14],SN=[4,12];
    function beat(t0,t1,o={}){const {g=1,kickPat=KICK,hats=8,snare:sn=true,bass=true,chords=true,mel=false,ghost=true}=o;
      let bar=Math.round(t0/BAR);let t=bar*BAR;while(t<t1-.05){const [r,ch]=PROG[bar%4],tt=t;
        for(let s=0;s<16;s++){const ts=tt+s*S16;if(ts<t0-.01||ts>=t1-.02)continue;
          if(kickPat.includes(s))at(ts,x=>kick.triggerAttackRelease(N(29),.3,x,.9*g));
          if(sn&&SN.includes(s))at(ts,x=>{snare.triggerAttackRelease(.15,x,.75*g);snBody.triggerAttackRelease(N(52),.08,x,.6*g)});
          if(sn&&ghost&&s===15&&bar%2)at(ts,x=>snare.triggerAttackRelease(.05,x,.25*g));
          if(hats===8&&s%2===0)at(ts,x=>hat.triggerAttackRelease(.03,x,(s%4?.45:.7)*g));
          if(hats===16)at(ts,x=>hat.triggerAttackRelease(.03,x,(s%4?.35:.7)*g));
          if(hats&&s===14&&bar%2===0)at(ts,x=>ohat.triggerAttackRelease(.2,x,.5*g));
          if(bass&&(s===0||s===10))at(ts,x=>sub.triggerAttackRelease(N(r-12+(s===10?(bar%2?3:0):0)),s?.45:.8,x,.8*g))}
        if(chords){at(Math.max(tt,t0),x=>keys.triggerAttackRelease(ch.map(N),1.4,x,.5*g));at(tt+2.5*B,x=>keys.triggerAttackRelease(ch.map(N),.5,x,.3*g))}
        if(mel&&bar%2===0)for(const [e,m] of motif){const ts=tt+e*B/2;if(ts>=t0&&ts<t1-.05)at(ts,x=>pluck.triggerAttackRelease(N(m),.3,x,.45*g))}
        t+=BAR;bar++}}
    const stop=(t)=>at(t,x=>{kick.triggerAttackRelease(N(29),.4,x,1);sub.triggerAttackRelease(N(29),.9,x,.9);bell.triggerAttackRelease([77,84].map(N),1,x,.5)});
    // 1 Hook (0–6.45): Beat ohne Snare-Ghosts, Melodie; harter Stopp auf "bank."
    beat(0,5.8,{g:.85,mel:true});stop(5.84);
    // 2 Gelächter (6.45–8.55): verspielte Stabs + Beat
    beat(6.45,8.5,{g:.8,chords:false,kickPat:KICK2});[[6.55,[65,68,72]],[6.85,[67,70,73]],[7.16,[68,72,75]],[7.81,[72,77,80]]].forEach(([t,c])=>at(t,x=>pluck.triggerAttackRelease(c.map(N),.2,x,.5)));
    // 3 Rückblende 1916 (8.55–13.8): nur Keys + leise Hats, gedämpft
    at(8.55,x=>keyLP.frequency.setValueAtTime(900,x));at(13.7,x=>keyLP.frequency.setValueAtTime(2600,x));
    beat(8.6,13.8,{g:.7,kickPat:[],snare:false,bass:false,hats:8});at(8.6,x=>sub.triggerAttackRelease(N(29),2,x,.5));
    // 4 Problem (13.8–22.7): voller Beat; Akzent auf "four times"
    beat(13.81,22.6,{g:.9});at(20.62,x=>bell.triggerAttackRelease([72,76].map(N),.8,x,.45));
    // 5 Regeln lesen (22.7–27.7): halber Beat + Riser bis "Nobody"
    beat(22.68,27.6,{g:.75,snare:false,mel:true});at(25.3,x=>riser.triggerAttackRelease(2.3,x,.6));at(25.3,x=>riserF.frequency.rampTo(4000,2.3,x));
    // 6 Lücke (27.7–30.4): Beat fällt weg, nur Pluck-Fragen
    [[27.7,72],[28.07,75],[28.66,77],[29.39,80]].forEach(([t,m])=>at(t,x=>pluck.triggerAttackRelease(N(m),.3,x,.45)));at(27.7,x=>sub.triggerAttackRelease(N(29),1.5,x,.5));
    // 7 Packen und Verschicken (30.4–39.8): voller Beat mit Melodie; Akzent "half the freight price"
    beat(30.4,39.8,{g:.95,mel:true,kickPat:KICK2});at(35.27,x=>bell.triggerAttackRelease([77,81,84].map(N),1,x,.5));
    // 8 Reise (39.8–45.4): treibende 16tel-Hats
    beat(39.82,45.35,{g:.9,hats:16,mel:false});
    // 9 Telegramm (45.4–51.1): Beat aus, tiefer Ton + Spannung
    stop(45.46);at(46.4,x=>keys.triggerAttackRelease([64,67,70].map(N),3,x,.4));
    for(let k=0;k<8;k++)at(47.66+k*B/2,x=>pluck.triggerAttackRelease(N(k%2?72:71),.15,x,.3));at(49.81,x=>sub.triggerAttackRelease(N(28),1.2,x,.6));
    // 10 Nachbarn (51.1–56.7): Beat kommt zurück
    beat(51.16,56.6,{g:.9,mel:true});
    // 11 Bank steht (56.7–61.6): voll + Glocken pro "brick"
    beat(56.73,61.5,{g:1,mel:true,kickPat:KICK2});[[57.74,80],[58.27,82],[58.61,84]].forEach(([t,m])=>at(t,x=>bell.triggerAttackRelease(N(m),.8,x,.5)));
    // 12 Regel (61.6–63.7): leiser, ohne Kick
    beat(61.62,63.6,{g:.65,kickPat:[]});
    // 13 Schluss: Hit auf "bank." und Ausklang
    at(63.68,x=>kick.triggerAttackRelease(N(29),.3,x,.8));
    at(64.49,x=>{kick.triggerAttackRelease(N(29),.5,x,1);sub.triggerAttackRelease(N(29),1.4,x,.9);keys.triggerAttackRelease([65,68,72,77].map(N),1.5,x,.6);bell.triggerAttackRelease([77,84,89].map(N),1.4,x,.5)});
    transport.start(0)},DUR,2);
  return [buf.getChannelData(0),buf.getChannelData(1)]}
