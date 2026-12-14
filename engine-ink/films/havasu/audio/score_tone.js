// Havasu-Underscore mit Tone.js (MIT), offline gerendert (tests/tone_render.mjs). Vorlage: films/spiers/audio/score_tone.js.
// Abschnitte nach der Geschichte (Zeiten = Shot-Anfänge aus film.json):
//  0–7.0 Hook (G-Dur, neugierig, Pizzicato + Glocke)  | 7.0–12.9 London im Nebel (e-Moll-Fläche, langsames "Sinken" in der Basslinie)
//  12.9–23.7 Idee + Skeptiker (Schleich-Motiv)        | 23.7–31.5 Preis (steigendes Arpeggio, jede Zahl eine Stufe höher)
//  31.5–41.4 Abbau + Reise (treibendes Ostinato)       | 41.4–52.2 Wüste + Mechanismus (karge Fläche, Uhrwerk-Pizz, Glocke bei "skin")
//  52.2–56.6 Graben + Flutung (Crescendo, Glissando bei "rush") | 56.6–60.4 Eröffnung (volles G-Dur) | 60.4–64.7 Auflösung
const Tone=globalThis.Tone;
export async function render(DUR=64.72){
  const buf=await Tone.Offline(async({transport})=>{
    const verb=new Tone.Freeverb({roomSize:.74,dampening:3400,wet:.22}).toDestination();
    const bus=new Tone.Gain(.8).connect(verb);
    const pizz=new Tone.PolySynth(Tone.FMSynth,{harmonicity:2,modulationIndex:3,envelope:{attack:.002,decay:.28,sustain:0,release:.2},modulationEnvelope:{attack:.002,decay:.12,sustain:0,release:.1},volume:-10}).connect(bus);
    const bass=new Tone.MonoSynth({oscillator:{type:'triangle'},filter:{Q:1,type:'lowpass'},filterEnvelope:{baseFrequency:180,octaves:2,attack:.01,decay:.3,sustain:.2},envelope:{attack:.005,decay:.4,sustain:.3,release:.3},volume:-9}).connect(bus);
    const glock=new Tone.PolySynth(Tone.FMSynth,{harmonicity:3.01,modulationIndex:14,envelope:{attack:.001,decay:1.1,sustain:0,release:1},modulationEnvelope:{attack:.001,decay:.3,sustain:0,release:.3},volume:-20}).connect(bus);
    const str=new Tone.PolySynth(Tone.Synth,{oscillator:{type:'fatsawtooth',count:3,spread:22},envelope:{attack:.7,decay:.2,sustain:.8,release:1.2},volume:-24});
    const lp=new Tone.Filter(1400,'lowpass').connect(bus);str.connect(lp);
    const reed=new Tone.MonoSynth({oscillator:{type:'square'},filter:{type:'lowpass',Q:2},filterEnvelope:{baseFrequency:500,octaves:1.5,attack:.01,decay:.15,sustain:.3},envelope:{attack:.01,decay:.15,sustain:.1,release:.1},volume:-22}).connect(bus);
    const brass=new Tone.PolySynth(Tone.Synth,{oscillator:{type:'fatsquare',count:2,spread:12},envelope:{attack:.04,decay:.2,sustain:.6,release:.4},volume:-27});
    const blp=new Tone.Filter(1800,'lowpass').connect(bus);brass.connect(blp);
    const B=60/104,N=m=>Tone.Frequency(m,'midi').toFrequency();
    const GM=[[43,[67,71,74]],[48,[67,72,76]],[50,[66,69,74]],[43,[67,71,74]]];       // G C D G
    const EM=[[40,[64,67,71]],[36,[64,67,72]],[43,[62,67,71]],[42,[63,66,71]]];       // e C G H
    const motif=[[0,79],[.5,83],[1,86],[2,84],[2.5,83],[3,81]];
    const at=(t,fn)=>{if(t<DUR-.05)transport.schedule(fn,t)};
    function playful(t0,t1,P,g=1,gl=true,stabs=true){let t=t0,bar=0;while(t<t1-.05){const [r,ch]=P[bar%4],tt=t;
      at(tt,x=>bass.triggerAttackRelease(N(r),.45,x,.8*g));at(tt+2*B,x=>bass.triggerAttackRelease(N(r+7),.45,x,.6*g));
      if(stabs)for(const bt of[1,3])at(tt+bt*B,x=>pizz.triggerAttackRelease(ch.map(m=>N(m-12)),.2,x,.35*g));
      if(gl&&bar%2==0)for(const[bt,m]of motif)if(tt+bt*B<t1)at(tt+bt*B,x=>glock.triggerAttackRelease(N(m),.9,x,.6*g));
      t+=4*B;bar++}}
    function sneak(t0,t1,g=1){const st=[40,40,43,42,41,40,38,39];let t=t0,i=0;while(t<t1-.05){const m=st[i%8],tt=t;at(tt,x=>{reed.triggerAttackRelease(N(m+12),.18,x,.8*g);pizz.triggerAttackRelease(N(m),.25,x,.5*g)});t+=B;i++}}
    function ostinato(t0,t1,root,g=1){let t=t0,i=0;const p=[0,7,12,7];while(t<t1-.05){const m=root+p[i%4],tt=t;at(tt,x=>pizz.triggerAttackRelease(N(m),.15,x,.55*g));if(i%4==0)at(tt,x=>bass.triggerAttackRelease(N(root-12),.3,x,.7*g));t+=B/2;i++}}
    const pad=(ms,t,d,g)=>at(t,x=>str.triggerAttackRelease(ms.map(N),d-1,x,g));
    // 1 Hook
    playful(0,7.0,GM,.7,true);
    // 2 London im Nebel: e-Moll, Bass sinkt in Halbtönen
    pad([52,59,64],7.0,6.0,.5);[40,39,38,37,36].forEach((m,k)=>at(7.3+k*1.1,x=>bass.triggerAttackRelease(N(m),.8,x,.55)));
    // 3 Idee + Skeptiker
    sneak(12.95,23.7,.8);pad([52,59,64],12.95,10.7,.28);at(16.16,x=>glock.triggerAttackRelease([76,79,83].map(N),1.0,x,.55));  // "sell"
    // 4 Preis: jede Zahl eine Stufe höher
    pad([55,62,67],23.75,7.8,.35);
    [[25.68,67],[28.24,71],[28.95,74],[30.34,76],[30.83,79]].forEach(([t,m])=>at(t,x=>{glock.triggerAttackRelease(N(m+12),.8,x,.55);pizz.triggerAttackRelease([m-12,m-5].map(N),.3,x,.45)}));
    for(let k=0;k<Math.floor(7.6/B);k++)at(23.8+k*B,x=>bass.triggerAttackRelease(N(k%2?50:43),.25,x,.45));
    // 5 Abbau + Reise
    ostinato(31.55,35.9,43,.7);ostinato(35.95,41.4,45,.8);pad([55,62,67],31.55,4.4,.3);pad([57,64,69],35.95,5.4,.35);
    // 6 Wüste + Mechanismus
    pad([52,59,62,67],41.4,5.4,.4);for(let k=0;k<Math.floor(10.6/(B*2));k++)at(41.6+k*B*2,x=>bass.triggerAttackRelease(N(40),.3,x,.45));
    for(let k=0;k<Math.floor(5.0/(B/2));k++)at(47.6+k*B/2,x=>pizz.triggerAttackRelease(N(k%2?71:74),.12,x,.25+k*.01));     // Uhrwerk: Stein für Stein
    [71,74,79,83,86].forEach((m,k)=>at(49.14+k*.2,x=>glock.triggerAttackRelease(N(m),.8,x,.5+k*.05)));                          // "skin"
    // 7 Graben + Flutung
    pad([48,55,60,64],52.2,3.4,.45);ostinato(52.2,55.6,48,.75);[60,62,64,67,69,71,72,74,76,79].forEach((m,k)=>at(55.5+k*.06,x=>glock.triggerAttackRelease(N(m+12),.5,x,.4+k*.03)));
    // 8 Eröffnung: volles G-Dur mit Fanfare
    playful(56.64,60.4,GM,.9);[[56.9,[67,71,74]],[58.0,[69,72,76]],[59.55,[71,74,79]]].forEach(([t,c])=>at(t,x=>brass.triggerAttackRelease(c.map(N),.6,x,.6)));
    // 9 Auflösung: "The bridge came first." Pause, "The water came second." Schlussakkord
    pad([55,62,67,71],60.45,1.6,.45);at(60.45,x=>glock.triggerAttackRelease([79,83].map(N),1.0,x,.4));
    pad([48,55,64,67],61.95,1.1,.35);
    at(62.66,x=>{pizz.triggerAttackRelease([43,50,55,59].map(N),.9,x,.6);glock.triggerAttackRelease([79,83,86,91].map(N),1.4,x,.5);str.triggerAttackRelease([55,62,67,71].map(N),1.4,x,.5)});
    transport.start(0)},DUR,2);
  return [buf.getChannelData(0),buf.getChannelData(1)]}
