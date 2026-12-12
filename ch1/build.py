import json,base64,os,subprocess
H='/home/user/work/koepenick/ch1';VO='/home/user/work/koepenick/vo'
END=32.4
W=[w for w in json.load(open(f'{VO}/vo_full_words.json'))['words'] if w['start']<END-.3]
# Untertitel: 1-2 Wörter, Bruch nach Satzzeichen
W=[{'text':'In 1906','start':0,'end':1.41,'p':1}]+[w for w in W if w['start']>1.42]
subs=[];i=0
while i<len(W):
  g=[W[i]];p=W[i]['text'][-1] in ',.?!' or W[i].get('p')
  if not p and i+1<len(W) and len(W[i]['text'])+len(W[i+1]['text'])<17 and W[i+1]['start']-W[i]['end']<.25: g.append(W[i+1])
  subs.append([round(g[0]['start'],2),' '.join(x['text'] for x in g)]);
  nx=W[i+len(g)]['start'] if i+len(g)<len(W) else END
  if nx-g[-1]['end']>.45: subs.append([round(g[-1]['end']+.15,2),''])
  i+=len(g)
subprocess.run(['ffmpeg','-v','error','-y','-i',f'{VO}/vo_full.wav','-af',f'atrim=0:{END},afade=t=out:st={END-.1}:d=0.1','-c:a','libmp3lame','-b:a','128k',f'{H}/audio/ch1_vo.mp3'],check=True)
data=f"const END={END},SUBEND={END};\nconst SUBS={json.dumps(subs)};"
html=open(f'{H}/template.html').read().replace('%%TITLE%%','Kapitel 1').replace('%%AUDIO%%',base64.b64encode(open(f'{H}/audio/ch1_vo.mp3','rb').read()).decode())
html=html.replace('%%DATA%%',data).replace('%%CODE%%',''.join(open(f'{H}/parts/'+n).read()+'\n' for n in sorted(os.listdir(f'{H}/parts'))))
open(f'{H}/out/ch1.html','w').write(html);print('ok',round(os.path.getsize(f'{H}/out/ch1.html')/1e6,2),'MB',len(subs),'subs')
json.dump(subs,open(f'{H}/out/subs.json','w'))
