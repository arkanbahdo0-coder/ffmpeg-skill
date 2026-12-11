"""Longform: Pausen kürzen + atempo + Reinigung; Wortzeiten mitführen.
usage: tighten_lf.py in.wav words.json out_prefix tempo
words.json: {"words":[{"text","start","end"}...]} (Scribe auf Rohfassung)
Pausen: Satzende 0.22 s, Komma 0.10 s, sonst 0.04 s; BEATS -> 0.42 s; Kapitelwechsel (Marker '§') -> CHAP s"""
import json,re,subprocess,sys
src,wj,out,tempo=sys.argv[1],sys.argv[2],sys.argv[3],float(sys.argv[4])
CHAP=1.2
words=[w for w in json.load(open(wj))['words'] if w.get('type','word')=='word']
BEATS_AFTER={'gun.','arm.','word.','paperwork.','enough.','coming.','soldiers.','Malzahn.','honor.','back.','laughed.','nowhere.','building.','hands.','money.','Paper.','Denied.','shopping.','it.','obeyed.'}
log=subprocess.run(['ffmpeg','-hide_banner','-i',src,'-af','silencedetect=noise=-50dB:d=0.06','-f','null','-'],capture_output=True,text=True).stderr
st=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',log)]
en=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',log)]
dur=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',src]))
chap_starts=set(json.load(open(wj)).get('chapter_word_idx',[]))
def cap_for(s,e):
    prev=[i for i,w in enumerate(words) if w['start']<s]
    if not prev: return 0.0
    i=prev[-1]; t=words[i]['text']
    if i+1 in chap_starts: return CHAP
    if t in BEATS_AFTER and e-s>0.45: return 0.42
    if re.search(r'[.?!]"?$',t): return 0.22
    if re.search(r'[,:;]"?$',t): return 0.10
    return 0.04
keep=[];cur=0.0
for s,e in zip(st,en):
    if s<=0.01: cur=e;continue
    if e>=dur-0.01: keep.append((cur,s));cur=None;break
    c=cap_for(s,e)
    if e-s>c:
        keep.append((cur,s+c/2)); cur=e-c/2
if cur is not None: keep.append((cur,dur))
def mapt(t):
    acc=0.0
    for a,b in keep:
        if t<=a: return acc/tempo
        if t<=b: return (acc+t-a)/tempo
        acc+=b-a
    return acc/tempo
fl=[];parts=[]
for i,(a,b) in enumerate(keep):
    fl.append(f"[0:a]atrim={a:.4f}:{b:.4f},asetpts=PTS-STARTPTS,afade=t=in:d=0.010:curve=qsin,afade=t=out:st={max(0,b-a-0.010):.4f}:d=0.010:curve=qsin[s{i}]");parts.append(f"[s{i}]")
clean="highpass=f=70,deesser=i=0.4:m=0.5:f=0.5,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120:makeup=2,alimiter=limit=0.89:level=false"
fl.append("".join(parts)+f"concat=n={len(keep)}:v=0:a=1,atempo={tempo:.4f},{clean}[o]")
open(out+'_filter.txt','w').write(";\n".join(fl))
subprocess.run(['ffmpeg','-y','-hide_banner','-loglevel','error','-i',src,'-filter_complex_script',out+'_filter.txt','-map','[o]','-ar','44100','-ac','1',out+'.wav'],check=True)
nw=[{'text':w['text'],'start':round(mapt(w['start']),3),'end':round(mapt(w['end']),3)} for w in words]
json.dump({'tempo':tempo,'words':nw},open(out+'_words.json','w'),indent=0)
L=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',out+'.wav']))
print(f"orig {dur:.1f}s -> {L:.1f}s ({L/60:.2f} min) | words {len(nw)} | pace {len(nw)/nw[-1]['end']:.2f} w/s | first word {nw[0]['start']:.2f}s")
