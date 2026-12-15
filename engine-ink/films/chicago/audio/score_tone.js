// Chicago-Underscore mit Tone.js (MIT), offline gerendert (tests/tone_render.mjs). Vorlage: films/havasu/audio/score_tone.js.
// Abschnitte (Shot-Anfänge aus film.json): 0–12.5 Hook (C-Dur, neugierig, Glocke steigt mit jeder Stufe) | 12.5–15.9 Twist (Arpeggio aufwärts)
// 15.9–23.3 Sumpf/Cholera (a-Moll, Schleichen) | 23.3–26.2 Entschluss (Tonleiter) | 26.2–32.1 Rohre/Aufschüttung (Ostinato)
// 32.1–42.5 Tremont/Pullman (Fanfare, verspielt) | 42.5–53.9 Mechanismus (Uhrwerk, jede Halbdrehung eine Stufe) | 53.9–56.5 Frühstück | 56.5– Auflösung
const Tone=globalThis.Tone;
export async function render(DUR=65.67){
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
    const B=60/100,N=m=>Tone.Frequency(m,'midi').toFrequency();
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
    const CM=[[48,[64,67,72]],[53,[65,69,72]],[55,[62,67,71]],[48,[64,67,72]]];   // C F G C
    const AM=[[45,[64,69,72]],[41,[65,69,72]],[40,[64,68,71]],[45,[64,69,72]]];   // a F E a
    // 1 Hook (0–12.5): neugierig, leise; jede neue Stufe ein Glockenton höher
    playful(0,12.45,CM,.55,false,true);
    [[6.59,72],[7.30,74],[9.13,76],[10.14,79]].forEach(([t,m])=>at(t,x=>glock.triggerAttackRelease(N(m+12),.7,x,.5)));
    pad([60,64,67],10.77,1.7,.25);
    // 2 Twist (12.5–15.9): das ganze Hotel steigt -> aufsteigendes Arpeggio + Blechakzent
    at(12.49,x=>brass.triggerAttackRelease([60,64,67].map(N),.5,x,.55));
    [60,64,67,72,76,79,84].forEach((m,k)=>at(13.2+k*.28,x=>glock.triggerAttackRelease(N(m),.6,x,.35+k*.03)));
    ostinato(12.49,15.9,48,.55);pad([55,60,64,67],12.49,3.4,.35);
    // 3 Sumpf, Schlamm, Cholera (15.9–23.3): a-Moll, Schleichen
    pad([57,64,69],15.93,7.4,.3);sneak(15.93,23.3,.65);at(20.88,x=>bass.triggerAttackRelease(N(33),1.2,x,.7));
    // 4 Entschluss (23.3–26.2): Tonleiter aufwärts
    [60,62,64,65,67,69,71,72].forEach((m,k)=>at(23.4+k*.3,x=>pizz.triggerAttackRelease(N(m),.2,x,.5)));pad([60,64,67],23.33,2.9,.35);at(24.55,x=>glock.triggerAttackRelease([72,76,79].map(N),1,x,.5));
    // 5 Rohre und Aufschüttung (26.2–32.1): Arbeits-Ostinato
    ostinato(26.25,29.8,43,.7);ostinato(29.81,32.1,45,.6);pad([55,62,67],26.25,3.6,.25);pad([57,60,64],29.81,2.3,.3);
    // 6 Tremont + Pullman (32.1–42.5): kurze Fanfare, dann selbstsicher verspielt
    [[32.36,[60,64,67]],[32.78,[65,69,72]],[34.48,[67,71,74]]].forEach(([t,c])=>at(t,x=>brass.triggerAttackRelease(c.map(N),.5,x,.5)));
    playful(35.0,42.45,CM,.7,true,true);at(38.34,x=>glock.triggerAttackRelease([84,88].map(N),1,x,.5));   // "pane"
    // 7 Mechanismus (42.5–53.85): Uhrwerk; jede Halbdrehung eine Stufe höher
    pad([48,55,60],42.48,11.3,.3);for(let k=0;k<Math.floor(11.2/(B/2));k++)at(42.6+k*B/2,x=>pizz.triggerAttackRelease(N(k%2?67:72),.1,x,.22));
    for(let k=0;k<Math.floor(11.2/(B*2));k++)at(42.6+k*B*2,x=>bass.triggerAttackRelease(N(36),.3,x,.5));
    [[48.68,72],[50.29,74],[51.58,76],[52.82,79]].forEach(([t,m])=>at(t,x=>{glock.triggerAttackRelease(N(m+12),.6,x,.5);pizz.triggerAttackRelease([m-12,m-5].map(N),.2,x,.45)}));
    // 8 Frühstück (53.85–56.5): leicht, Walzer
    for(let k=0;k<Math.floor(2.6/(B))*1;k++){const tt=53.9+k*B;at(tt,x=>(k%3==0?bass.triggerAttackRelease(N(48),.3,x,.45):pizz.triggerAttackRelease([64,67].map(N),.15,x,.3)))}
    // 9 Auflösung (56.5–60.6): volles C-Dur mit Fanfare
    playful(56.48,60.6,CM,.9,true,true);[[57.28,[60,64,67]],[58.5,[62,65,69]],[59.62,[64,67,72]]].forEach(([t,c])=>at(t,x=>brass.triggerAttackRelease(c.map(N),.6,x,.6)));
    // 10 Schluss: Echo des Anfangs, Schlussakkord auf "move"
    pad([60,64,67,71],60.63,1.9,.4);at(61.96,x=>glock.triggerAttackRelease([72,79].map(N),1,x,.4));
    at(64.05,x=>{pizz.triggerAttackRelease([48,55,60,64].map(N),.9,x,.6);glock.triggerAttackRelease([79,84,88,91].map(N),1.4,x,.5);str.triggerAttackRelease([60,64,67,72].map(N),1.4,x,.5)});
    transport.start(0)},DUR,2);
  return [buf.getChannelData(0),buf.getChannelData(1)]}
