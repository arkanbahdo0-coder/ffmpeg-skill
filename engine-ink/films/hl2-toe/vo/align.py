# Whisper-Wortzeiten auf die Schreibweise des Skripts abbilden. usage: align.py audio out.json
import sys,json,re,difflib,subprocess
import numpy as np
from faster_whisper import WhisperModel
S=open('script.txt').read().split()
m=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=4)
au=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',sys.argv[1],'-ac','1','-ar','16000','-f','f32le','-']),np.float32)
segs,_=m.transcribe(au,language='en',word_timestamps=True,initial_prompt='In Half-Life 2, one guard's toe. Valve. A fraction of a degree. One millimeter.')
W=[w for s in segs for w in s.words]
n=lambda t:re.sub(r'[^a-z0-9]','',t.lower())
a=[n(x) for x in S];b=[n(w.word) for w in W]
T=[None]*len(S)
for i,j,k in difflib.SequenceMatcher(None,a,b,autojunk=False).get_matching_blocks():
    for q in range(k):T[i+q]=(W[j+q].start,W[j+q].end)
miss=[(i,S[i]) for i,t in enumerate(T) if t is None]
i=0
while i<len(T):   # Lücken gleichmäßig zwischen den Nachbarn verteilen
    if T[i] is None:
        j=i
        while j<len(T) and T[j] is None:j+=1
        s=T[i-1][1] if i else 0;e=T[j][0] if j<len(T) else W[-1].end
        for q in range(i,j):T[q]=(s+(e-s)*(q-i)/(j-i),s+(e-s)*(q-i+1)/(j-i))
        i=j
    else:i+=1
json.dump({'words':[{'text':x,'start':round(t[0],3),'end':round(t[1],3),'type':'word'} for x,t in zip(S,T)]},open(sys.argv[2],'w'),indent=0)
print(len(S)-len(miss),'/',len(S),'matched; missing',miss);print('heard:',' '.join(w.word.strip() for w in W))
