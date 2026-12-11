"""Pausen kürzen + Tempo anpassen, Wortzeiten mitführen.
usage: python3 tighten.py in.mp3 words.json out_prefix target_speech_s"""
import json, re, subprocess, sys, os
STRETCH=os.environ.get('STRETCH','rubberband=tempo={k:.5f}:pitch=1.0:transients=crisp:detector=soft:phase=laminar:formant=preserved:pitchq=quality')
src, wj, out, target = sys.argv[1], sys.argv[2], sys.argv[3], float(sys.argv[4])
words = [w for w in json.load(open(wj))['words'] if w['type']=='word']
log = subprocess.run(['ffmpeg','-hide_banner','-i',src,'-af','silencedetect=noise=-50dB:d=0.06','-f','null','-'],capture_output=True,text=True).stderr
st = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', log)]
en = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', log)]
dur = float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',src]))
sil = list(zip(st, en))
def cap_for(s):
    # Pause nach Satzende länger halten als nach Komma/innerhalb
    prev = [w for w in words if w['start'] < s]
    if not prev: return 0.0
    t = prev[-1]['text']
    if len(prev)>1 and (prev[-2]['text'],t) in BEATS: return 0.42
    if re.search(r'[.?!]"?$', t): return 0.20
    if re.search(r'[,:;]"?$', t): return 0.10
    return 0.04
BEATS={('oil','lamp.'),('was','no.'),('tripped','him.')}  # dramaturgische Pausen
keep = []  # Segmente (a,b) der Quelle, die bleiben
cur = 0.0
for s,e in sil:
    if s <= 0.01:   # Stille am Anfang komplett weg -> Sprache ab 0.00
        cur = e; continue
    c = cap_for(s)
    if e >= dur-0.01:   # Stille am Ende weg
        keep.append((cur, s)); cur = None; break
    if e - s > c:
        mid_cut_a = s + c/2; mid_cut_b = e - c/2
        keep.append((cur, mid_cut_a)); cur = mid_cut_b
if cur is not None: keep.append((cur, dur))
tight = sum(b-a for a,b in keep)
k = tight/target
def mapt(t):
    acc = 0.0
    for a,b in keep:
        if t <= a: return acc/k
        if t <= b: return (acc + t-a)/k
        acc += b-a
    return acc/k
# Audio schneiden (kurze Fades gegen Klicks) und strecken
parts=[]; fl=[]
for i,(a,b) in enumerate(keep):
    fl.append(f"[0:a]atrim={a:.4f}:{b:.4f},asetpts=PTS-STARTPTS,afade=t=in:d=0.010:curve=qsin,afade=t=out:st={max(0,b-a-0.010):.4f}:d=0.010:curve=qsin[s{i}]")
    parts.append(f"[s{i}]")
fl.append("".join(parts)+f"concat=n={len(keep)}:v=0:a=1,highpass=f=60,{STRETCH.format(k=k)}[o]")
open(out+'_filter.txt','w').write(";\n".join(fl))
subprocess.run(['ffmpeg','-y','-hide_banner','-loglevel','error','-i',src,'-filter_complex_script',out+'_filter.txt','-map','[o]','-ar','44100','-ac','1',out+'_raw.wav'],check=True)
nw = [{'text':w['text'],'start':round(mapt(w['start']),3),'end':round(mapt(w['end']),3)} for w in words]
json.dump({'tempo':k,'tight_s':tight,'words':nw}, open(out+'_words.json','w'), indent=0)
print(f"orig {dur:.2f}s | pauses cut -> {tight:.2f}s | tempo x{k:.3f} -> speech {target:.2f}s | words {len(nw)} | pace {len(nw)/nw[-1]['end']:.2f} w/s")
