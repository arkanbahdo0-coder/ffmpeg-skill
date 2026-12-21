// City-Cine-Underscore: eigener Groove (Tone.js, MIT), offline gerendert mit tests/tone_render.mjs. Vorlage films/nappuccino/audio/score_tone.js.
// 112 BPM, A-Moll, Am – F – C – G (eigene Muster). Ereignisse aus storyboard.json: Schnitt 3.6 | Sprung-Landung 7.05 | Schock 11.2 (Musik bricht ab) |
// Abfahrt 12.4 (Musik setzt wieder ein) | Nacht 15.2 (Tiefpass, nur Pad).
const Tone=globalThis.Tone;
export async function render(DUR=18){
  const buf=await Tone.Offline(async({transport})=>{
    const comp=new Tone.Compressor({threshold:-18,ratio:3,attack:.01,release:.2}).toDestination();
    const lp=new Tone.Filter(9000,'lowpass').connect(comp);const verb=new Tone.Freeverb({roomSize:.6,dampening:3500,wet:.16}).connect(lp);
    const main=new Tone.Gain(1).connect(lp);const bus=new Tone.Gain(.8).connect(verb);
    const kick=new Tone.MembraneSynth({pitchDecay:.03,octaves:5,envelope:{attack:.001,decay:.3,sustain:0,release:.1},volume:-7}).connect(main);
    const hat=new Tone.NoiseSynth({noise:{type:'white'},envelope:{attack:.001,decay:.03,sustain:0},volume:-27}).connect(new Tone.Filter(7000,'highpass').connect(main));
    const clap=new Tone.NoiseSynth({noise:{type:'pink'},envelope:{attack:.002,decay:.12,sustain:0},volume:-17}).connect(new Tone.Filter(1800,'bandpass').connect(bus));
    const bass=new Tone.MonoSynth({oscillator:{type:'square'},filter:{Q:2,type:'lowpass'},filterEnvelope:{attack:.01,decay:.15,sustain:.3,baseFrequency:120,octaves:2.5},envelope:{attack:.005,decay:.2,sustain:.5,release:.1},volume:-15}).connect(main);
    const pluck=new Tone.PolySynth(Tone.Synth,{oscillator:{type:'triangle'},envelope:{attack:.005,decay:.25,sustain:.1,release:.3},volume:-17}).connect(bus);
    const pad=new Tone.PolySynth(Tone.Synth,{oscillator:{type:'sawtooth'},envelope:{attack:.8,decay:.5,sustain:.7,release:2},volume:-27}).connect(new Tone.Filter(1400,'lowpass').connect(bus));
    const hum=new Tone.Noise('brown').connect(new Tone.Filter(300,'lowpass').connect(new Tone.Gain(.05).connect(comp)));hum.start(0);   // Stadtrauschen
    transport.bpm.value=112;const B=60/112;const CH=[['A2','A3','C4','E4'],['F2','F3','A3','C4'],['C2','C3','E3','G3'],['G2','G3','B3','D4']];
    const on=t=>!(t>11.2&&t<12.4)&&t<15.2;
    for(let t=0,i=0;t<DUR;t+=B/2,i++){const bar=Math.floor(i/8)%4,c=CH[bar],st=i%8;
      if(!on(t))continue;
      if(st%4===0)kick.triggerAttackRelease('A1',.2,t);if(st===4&&t>3.6)clap.triggerAttackRelease(.1,t);if(t>3.6)hat.triggerAttackRelease(.03,t+B/4);
      bass.triggerAttackRelease(st%2?c[0].replace('2','3'):c[0],B/2*.9,t);
      if(t>3.6&&[0,3,6].includes(st))pluck.triggerAttackRelease(c[1+(st/3|0)],.18,t)}
    for(let t=0;t<DUR;t+=B*4){const c=CH[Math.floor(t/(B*4))%4];pad.triggerAttackRelease(c.slice(1),B*3.8,t)}
    lp.frequency.setValueAtTime(9000,15.0);lp.frequency.linearRampToValueAtTime(900,15.8);
    transport.start(0)},DUR,2);
  return [buf.getChannelData(0),buf.getChannelData(1)]}
