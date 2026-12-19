"""Short: Pausen kürzen + atempo + Reinigung; Wortzeiten mitführen (Variante von tighten_lf.py).
usage: tighten_short.py in.wav words.json out_prefix tempo [beat_word_idx,…] [idx:min_pause,…]
Optional: Mindestpausen nach Wort idx (s); fehlende Stille wird als digitale Stille eingefügt (z. B. vor der Pointe).
Pausen: Satzende 0.20 s, Komma 0.08 s, sonst 0.04 s; nach den Wort-Indizes in BEAT_IDX 0.36 s (Kunstpause)."""
import json,re,subprocess,sys
src,wj,out,tempo=sys.argv[1],sys.argv[2],sys.argv[3],float(sys.argv[4])
BEAT_IDX=set(int(x) for x in (sys.argv[5].split(",") if len(sys.argv)>5 and sys.argv[5] else []))
SENT,COMMA,BEAT=0.20,0.08,0.36
CHAP=1.2
words=[w for w in json.load(open(wj))['words'] if w.get('type','word')=='word']
BEATS_AFTER=set()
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
    if i in BEAT_IDX and e-s>BEAT: return BEAT
    if re.search(r'[.?!]"?$',t): return SENT
    if re.search(r'[,:;]"?$',t): return COMMA
    return 0.04
keep=[];cur=0.0
for s,e in zip(st,en):
    if s<=0.01: cur=e;continue
    if e>=dur-0.01: keep.append((cur,s));cur=None;break
    c=cap_for(s,e)
    if e-s>c:
        keep.append((cur,s+c/2)); cur=e-c/2
if cur is not None: keep.append((cur,dur))
# Mindestpausen: Stille an der Wortgrenze einfügen (Quellzeit T = Mitte zwischen Wortende und nächstem Wortanfang)
MINP={int(k):float(v) for k,v in (x.split(':') for x in (sys.argv[6].split(',') if len(sys.argv)>6 and sys.argv[6] else []))}
INS=[]
for i,mp in MINP.items():
    T=(words[i]['end']+words[i+1]['start'])/2
    # vorhandene (gekürzte) Pause nach Wort i messen: Lücke im keep-Raster zwischen end_i und start_i+1
    have=0.0
    for a,b in keep:
        lo,hi=max(a,words[i]['end']),min(b,words[i+1]['start'])
        if hi>lo: have+=hi-lo
    if mp>have: INS.append((T,mp-have))
INS.sort()
segs=[]
for a,b in keep:
    cuts=[(T,d) for T,d in INS if a<T<b]
    x=a
    for T,d in cuts: segs.append(('a',x,T));segs.append(('s',d,None));x=T
    segs.append(('a',x,b))
def mapt(t,start=False):
    # start=True: a word start exactly at an inserted silence maps after it
    acc=0.0
    for k,a,b in segs:
        if k=='s': acc+=a;continue
        if t<=a: return acc/tempo
        if t<b or (t==b and not start): return (acc+t-a)/tempo
        acc+=b-a
    return acc/tempo
fl=[];parts=[]
for i,(k,a,b) in enumerate(segs):
    if k=='s': fl.append(f"aevalsrc=0:d={a:.4f}:s=44100,aformat=sample_fmts=fltp:channel_layouts=mono[s{i}]")
    else: fl.append(f"[0:a]aresample=44100,aformat=sample_fmts=fltp:channel_layouts=mono,atrim={a:.4f}:{b:.4f},asetpts=PTS-STARTPTS,afade=t=in:d=0.010:curve=qsin,afade=t=out:st={max(0,b-a-0.010):.4f}:d=0.010:curve=qsin[s{i}]")
    parts.append(f"[s{i}]")
clean="highpass=f=70,deesser=i=0.4:m=0.5:f=0.5,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120:makeup=2,alimiter=limit=0.89:level=false"
fl.append("".join(parts)+f"concat=n={len(segs)}:v=0:a=1,atempo={tempo:.4f},{clean}[o]")
open(out+'_filter.txt','w').write(";\n".join(fl))
subprocess.run(['ffmpeg','-y','-hide_banner','-loglevel','error','-i',src,'-filter_complex_script',out+'_filter.txt','-map','[o]','-ar','44100','-ac','1',out+'.wav'],check=True)
nw=[{'text':w['text'],'start':round(mapt(w['start'],True),3),'end':round(mapt(w['end']),3)} for w in words]
json.dump({'tempo':tempo,'words':nw},open(out+'_words.json','w'),indent=0)
L=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',out+'.wav']))
print(f"orig {dur:.1f}s -> {L:.1f}s ({L/60:.2f} min) | words {len(nw)} | pace {len(nw)/nw[-1]['end']:.2f} w/s | first word {nw[0]['start']:.2f}s")
