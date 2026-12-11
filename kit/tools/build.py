import json, base64, re, subprocess, sys, os
ROOT='/home/user/stace'; NPM='/tmp/claude-0/s/845737129233/scratchpad/npm/node_modules'
out=sys.argv[1] if len(sys.argv)>1 else f'{ROOT}/Stace_v1.html'
words=json.load(open(f'{ROOT}/audio/stace_words.json'))['words']
# Untertitel: von Hand nach Sinneinheiten eingeteilt (SUBS_CHUNKS.txt), hier gegen die Wortzeiten geprüft
norm=lambda t: re.sub(r"[^\w'-]",'',t).lower()
chunks=[c.strip() for c in open(f'{ROOT}/SUBS_CHUNKS.txt').read().strip().split('|')]
subs=[];wi=0
for c in chunks:
    n=len(c.split());ws=words[wi:wi+n]
    assert [norm(w['text']) for w in ws]==[norm(x) for x in c.split()],(c,[w['text'] for w in ws])
    subs.append([round(ws[0]['start'],2),c]);wi+=n
assert wi==len(words),(wi,len(words))
END=round(float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'{ROOT}/audio/stace_voice_embed.mp3'])),2)
subend=round(words[-1]['end']+.25,2)
data=f"const END={END},SUBEND={subend};\nconst SUBS={json.dumps(subs)};"
b64=lambda p: base64.b64encode(open(p,'rb').read()).decode()
html=open(f'{ROOT}/src/template.html').read()
html=html.replace('%%FONT_MONT%%',b64(f'{NPM}/@fontsource/montserrat/files/montserrat-latin-900-normal.woff2'))
html=html.replace('%%FONT_PINYON%%',b64(f'{NPM}/@fontsource/pinyon-script/files/pinyon-script-latin-400-normal.woff2'))
html=html.replace('%%AUDIO%%',b64(f'{ROOT}/audio/stace_mix.mp3'))
html=html.replace('%%THREE%%',open(f'{NPM}/three/build/three.min.js').read())
html=html.replace('%%DATA%%',data).replace('%%CODE%%',open(f'{ROOT}/src/stace.js').read())
open(out,'w').write(html)
print(out, round(os.path.getsize(out)/1e6,2),'MB | END',END,'| subs',len(subs))
