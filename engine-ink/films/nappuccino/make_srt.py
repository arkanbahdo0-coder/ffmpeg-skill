# SRT aus Wortzeiten: Phrasen bis Satzzeichen, max. 6 Wörter / 3 s
import json,os
D=os.path.dirname(os.path.abspath(__file__));W=json.load(open(f'{D}/vo/cap_words.json'))['words'];W=[w for w in W if w['text']]
def ts(t):h=int(t//3600);m=int(t%3600//60);s=t%60;return f"{h:02d}:{m:02d}:{int(s):02d},{int(round((s-int(s))*1000)):03d}".replace(',1000',',999')
cues=[];cur=[]
for i,w in enumerate(W):
    cur.append(w);end=w['text'][-1] in '.,?!'
    if end or len(cur)>=6 or cur[-1]['end']-cur[0]['start']>3:cues.append(cur);cur=[]
if cur:cues.append(cur)
out=[]
for k,c in enumerate(cues):
    a=c[0]['start'];b=c[-1]['end']
    if k+1<len(cues):b=min(b+.15,cues[k+1][0]['start'])
    out.append(f"{k+1}\n{ts(a)} --> {ts(b)}\n{' '.join(x['text'] for x in c)}\n")
open(f'{D}/nappuccino.srt','w').write('\n'.join(out));print(len(out),'cues');print('\n'.join(out[:3]))
