# Baut Cheval-HTML: Vorlage + Daten (Untertitel aus Wortzeiten) + Code + eingebettete Tonspur
import json, base64, re, subprocess, sys, os
ROOT='/home/user/cheval'
out=sys.argv[1]; audio=sys.argv[2] if len(sys.argv)>2 else f'{ROOT}/audio/voice_final_clean.mp3'
words=json.load(open(f'{ROOT}/audio/voice_final_words.json'))['words']
norm=lambda t: re.sub(r"[^\w'-]",'',t).lower()
subs=[];wi=0
for c in open(f'{ROOT}/plan/SUBS_CHUNKS.txt').read().strip().split('|'):
    spoken,_,disp=c.partition('='); disp=(disp or spoken).strip(); spoken=spoken.strip()
    n=len(spoken.split());ws=words[wi:wi+n]
    assert [norm(w['text']) for w in ws]==[norm(x) for x in spoken.split()],(c,[w['text'] for w in ws])
    assert len(disp.split())<=2,disp
    subs.append([round(ws[0]['start'],2),disp.rstrip('.,')]);wi+=n
assert wi==len(words),(wi,len(words))
END=round(words[-1]['end']+0.70,2); subend=round(words[-1]['end']+.25,2)
data=f"const END={END},SUBEND={subend};\nconst SUBS={json.dumps(subs)};\nconst WORDS={json.dumps([[w['text'],w['start'],w['end']] for w in words])};"
b64=lambda p: base64.b64encode(open(p,'rb').read()).decode()
html=open(f'{ROOT}/src/template.html').read()
html=html.replace('%%TITLE%%','The Stone That Built a Palace').replace('%%AUDIO%%',b64(audio))
html=html.replace('%%DATA%%',data).replace('%%CODE%%',''.join(open(f'{ROOT}/src/parts/'+n).read()+'\n' for n in sorted(os.listdir(f'{ROOT}/src/parts')) if n.endswith('.js')))
open(out,'w').write(html)
print(out, round(os.path.getsize(out)/1e6,2),'MB | END',END,'| subs',len(subs))
