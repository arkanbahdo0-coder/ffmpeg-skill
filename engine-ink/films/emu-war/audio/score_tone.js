// Emu-War-Underscore: eigener, verspielter Militärmarsch (Tone.js, MIT), offline gerendert mit tests/tone_render.mjs. Vorlage films/bikelanes/audio/score_tone.js.
// 116 BPM, B-Dur, Marschtrommel (Snare-Wirbel), Tuba-Bass (Rechteck, tiefpassgefiltert), Piccolo-Motiv (Dreieck). Tonart, Akkorde, Melodie und Muster sind eigene.
// Abschnitte nach vo/vo_words.json: "birds?!" 2.90 | "won" 4.79 | 1932 5.52 | farmers 10.92 | Day one 15.69 | fires 17.48 | Day three 19.40 | jams 23.74
// truck 24.37 | win 27.62 / Again 28.22 | falls apart 29.21 | laughs 33.68 | Nope 36.89 | Wait 39.56 | You see 42.52 | 986 49.19 | 10 51.20 | stay 55.41 | verdict 56.27 | tanks 60.13 | So yes 60.88
const Tone=globalThis.Tone;
export async function render(DUR=64.7){
  const buf=await Tone.Offline(async({transport})=>{
    const comp=new Tone.Compressor({threshold:-18,ratio:3,attack:.01,release:.15}).toDestination();
    const verb=new Tone.Freeverb({roomSize:.55,dampening:3600,wet:.12}).connect(comp);
    const bus=new Tone.Gain(.8).connect(verb);
    const kick=new Tone.MembraneSynth({pitchDecay:.05,octaves:5,envelope:{attack:.001,decay:.32,sustain:0,release:.1},volume:-6}).connect(comp);
    const snHP=new Tone.Filter(1800,'highpass').connect(bus);
    const snare=new Tone.NoiseSynth({noise:{type:'white'},envelope:{attack:.001,decay:.11,sustain:0,release:.04},volume:-13}).connect(snHP);
    const snBody=new Tone.MembraneSynth({pitchDecay:.015,octaves:2,envelope:{attack:.001,decay:.08,sustain:0},volume:-18}).connect(bus);
    const cymHP=new Tone.Filter(6500,'highpass').connect(comp);
    const cym=new Tone.NoiseSynth({noise:{type:'white'},envelope:{attack:.001,decay:.5,sustain:0,release:.2},volume:-26}).connect(cymHP);
    const tubaLP=new Tone.Filter(700,'lowpass').connect(comp);
    const tuba=new Tone.MonoSynth({oscillator:{type:'square'},filter:{type:'lowpass',Q:1},filterEnvelope:{baseFrequency:200,octaves:1.5,attack:.02,decay:.2,sustain:.3},envelope:{attack:.02,decay:.25,sustain:.4,release:.12},volume:-12}).connect(tubaLP);
    const brassLP=new Tone.Filter(2200,'lowpass').connect(bus);
    const brass=new Tone.PolySynth(Tone.Synth,{oscillator:{type:'sawtooth'},envelope:{attack:.03,decay:.3,sustain:.35,release:.25},volume:-24}).connect(brassLP);
    const picc=new Tone.PolySynth(Tone.Synth,{oscillator:{type:'triangle'},envelope:{attack:.004,decay:.16,sustain:.15,release:.12},volume:-14}).connect(bus);
    const bell=new Tone.PolySynth(Tone.FMSynth,{harmonicity:3.5,modulationIndex:10,envelope:{attack:.001,decay:1,sustain:0,release:.8},modulationEnvelope:{attack:.001,decay:.25,sustain:0},volume:-21}).connect(bus);
    const riserF=new Tone.Filter({frequency:400,type:'bandpass',Q:2}).connect(bus);
    const riser=new Tone.NoiseSynth({noise:{type:'pink'},envelope:{attack:1.6,decay:.1,sustain:1,release:.1},volume:-26}).connect(riserF);
    const N=m=>Tone.Frequency(m,'midi').toFrequency();
    const BPM=116,B=60/BPM,S16=B/4,BAR=4*B;
    const at=(t,fn)=>{if(t>=0&&t<DUR-.05)transport.schedule(fn,t)};
    // B-Dur: Bb – F – Gm – F (Marsch, eigene Folge); Tuba auf 1 und 3 (Grundton/Quinte), Blech-Nachschläge auf 2 und 4
    const PROG=[[34,[62,65,70]],[29,[60,65,69]],[31,[62,67,70]],[29,[60,65,69]]];
    const motif=[[0,77],[.5,79],[1,81],[2,82],[3,81],[3.5,79],[4,77],[6,74]];   // 8tel, Piccolo
    function march(t0,t1,{g=1,roll=true,tuba:tb=true,brass:br=true,mel=false,kickOn=true}={}){
      let bar=Math.round(t0/BAR);let t=bar*BAR;while(t<t1-.05){const [r,ch]=PROG[bar%4],tt=t;
        for(let s=0;s<16;s++){const ts=tt+s*S16;if(ts<t0-.01||ts>=t1-.02)continue;
          if(kickOn&&(s===0||s===8))at(ts,x=>kick.triggerAttackRelease(N(34),.3,x,.85*g));
          if(s===4||s===12)at(ts,x=>{snare.triggerAttackRelease(.1,x,.8*g);snBody.triggerAttackRelease(N(55),.06,x,.5*g)});
          if(roll&&(s===14||s===15||(bar%4===3&&s===13)))at(ts,x=>snare.triggerAttackRelease(.05,x,.35*g));
          if(tb&&(s===0||s===8))at(ts,x=>tuba.triggerAttackRelease(N(s?r+7:r),.28,x,.8*g));
          if(br&&(s===4||s===12))at(ts,x=>brass.triggerAttackRelease(ch.map(N),.14,x,.45*g))}
        if(mel)for(const [e,m] of motif){const ts=tt+e*B/2;if(ts>=t0&&ts<t1-.05)at(ts,x=>picc.triggerAttackRelease(N(m+(bar%2?0:2)),.18,x,.5*g))}
        t+=BAR;bar++}}
    const stop=(t,top=[70,77])=>at(t,x=>{kick.triggerAttackRelease(N(34),.4,x,1);tuba.triggerAttackRelease(N(34),.6,x,.9);cym.triggerAttackRelease(.5,x,.7);bell.triggerAttackRelease(top.map(N),1,x,.5)});
    const wah=(t,from=58)=>[0,1,2,3].forEach(k=>at(t+k*.28,x=>brass.triggerAttackRelease([N(from-k)],k<3?.24:.7,x,.5)));   // „wah-wah-wah-waaah“, absteigend
    // 1 Hook (0–4.8): Marsch läuft an, harter Stopp auf "birds?!", dann Wah-Posaune auf "won"
    march(0,2.85,{g:.85,mel:true});stop(2.90,[74,82]);wah(4.5);
    // 2 1932 / 20.000 Emus (5.5–10.9): nur Trommel + Tuba, wird voller; Becken auf "20,000"
    march(5.52,10.85,{g:.75,brass:false});at(7.33,x=>cym.triggerAttackRelease(.5,x,.6));
    // 3 Farmer rufen die Armee (10.9–15.7): voller Marsch mit Piccolo
    march(10.92,15.6,{g:.95,mel:true});
    // 4 Tag 1 (15.7–19.4): Marsch, Stopp auf "fires", leise Pizzicato-Tropfen auf "out of range"
    march(15.69,17.4,{g:.9});stop(17.48,[70,74]);[[18.4,74],[18.6,72],[18.8,70]].forEach(([t,m])=>at(t,x=>picc.triggerAttackRelease(N(m),.2,x,.35)));
    // 5 Tag 3 (19.4–24.4): Spannung, Riser bis "jams", Stopp
    march(19.40,23.6,{g:.85,brass:false,mel:false});at(21.6,x=>riser.triggerAttackRelease(2.0,x,.6));at(21.6,x=>riserF.frequency.rampTo(4500,2.0,x));stop(23.74,[69,75]);
    // 6 Laster (24.4–29.2): schnell, Piccolo, Stopp auf "win", Glocke auf "Again"
    march(24.37,27.5,{g:1,mel:true});stop(27.62,[70,77]);at(28.22,x=>bell.triggerAttackRelease([77,82].map(N),.9,x,.5));
    // 7 Abzug (29.2–35.7): Moll-Akkorde langsam, Kicherer auf "laughs", Abgang
    [[29.21,[62,67,70]],[31.13,[60,63,67]],[33.0,[58,62,67]]].forEach(([t,c])=>at(t,x=>brass.triggerAttackRelease(c.map(N),1.6,x,.4)));
    at(29.21,x=>tuba.triggerAttackRelease(N(31),1.5,x,.6));at(31.13,x=>tuba.triggerAttackRelease(N(24),1.5,x,.6));
    [0,1,2,3,4].forEach(k=>at(33.68+k*.11,x=>picc.triggerAttackRelease(N(86-k*(k%2?3:1)),.08,x,.4)));wah(34.6,55);
    // 8 Rückkehr (35.7–39.5): Marsch zurück, Stopp auf "Nope"
    march(35.69,36.8,{g:.85,brass:false});stop(36.89,[74,82]);march(37.49,39.45,{g:.9,mel:true});
    // 9 Warum (39.5–48.4): Ratlos (nur Tuba + Piccolo-Frage), dann leiser Marsch zu den Murmeln
    at(39.56,x=>tuba.triggerAttackRelease(N(29),.5,x,.6));[[40.2,77],[40.5,79],[40.8,82],[41.9,83]].forEach(([t,m])=>at(t,x=>picc.triggerAttackRelease(N(m),.25,x,.45)));
    march(42.52,48.3,{g:.75,mel:true,brass:false});
    // 10 Bericht (48.4–55.9): Marsch, Glocken auf 986 und 10, Becken auf "stay"
    march(48.37,55.3,{g:.85});at(49.19,x=>bell.triggerAttackRelease([77,82].map(N),.9,x,.5));at(51.20,x=>bell.triggerAttackRelease([82,86].map(N),.9,x,.55));stop(55.41,[70,77]);
    // 11 Urteil (56.3–60.9): Trommelwirbel leise, großer Schlag auf "tanks"
    for(let k=0;k<Math.floor((60.0-56.4)/S16);k++)at(56.4+k*S16,x=>snare.triggerAttackRelease(.05,x,.18+.25*k/40));
    at(60.13,x=>{kick.triggerAttackRelease(N(34),.6,x,1);tuba.triggerAttackRelease(N(22),1.2,x,1);brass.triggerAttackRelease([58,62,65,70].map(N),1.2,x,.6);cym.triggerAttackRelease(1,x,.8)});
    // 12 Schleife (60.9–Ende): Marsch wie am Anfang, endet offen (Loop in den Hook)
    march(60.88,DUR-.1,{g:.85,mel:true});
    transport.start(0)},DUR,2);
  return [buf.getChannelData(0),buf.getChannelData(1)]}
