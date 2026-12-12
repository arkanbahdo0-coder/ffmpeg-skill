import json,base64,os,subprocess,re
H=os.path.dirname(os.path.abspath(__file__));VO=os.environ.get('VO_DIR',os.path.join(H,'..','vo'));PLAN=os.environ.get('PLAN_DIR',os.path.join(H,'..','plan'))
W0=json.load(open(f'{VO}/vo_full_words.json'))['words'];END=round(W0[-1]['end']+1.6,2)
BEAT=[0]+[r['t'] for r in json.load(open(os.path.join(PLAN,'beats.json')))]
# Zahlwörter als Ziffern
REP=[('nineteen oh six','1906'),('nineteen oh eight','1908'),('nineteen ten','1910'),('eighteen forty-nine','1849'),('fifty-four','54'),('Four thousand and two','4,002'),('fifty-seven-year-old','57-year-old'),('fifty-seven','57'),('fifteen','15'),('fourteen','14'),('forty','40')]
W=[];i=0
while i<len(W0):
  hit=None
  for ph,rp in REP:
    n=len(ph.split());seg=' '.join(re.sub(r'[,.]','',x['text']) for x in W0[i:i+n])
    if seg.lower()==ph.lower(): hit=(n,rp);break
  if hit:
    n,rp=hit;tail=W0[i+n-1]['text'][-1] if W0[i+n-1]['text'][-1] in ',.' else ''
    W.append({'text':(('In ' if i==1 else '')+rp+tail),'start':W0[i]['start'],'end':W0[i+n-1]['end'],'p':1});i+=n
  else: W.append(W0[i]);i+=1
if W[0]['text']=='In' and W[1]['text'].startswith('In '): W=W[1:];W[0]['start']=0
subs=[];i=0
while i<len(W):
  g=[W[i]];p=W[i]['text'][-1] in ',.?!' or W[i].get('p')
  if not p and i+1<len(W) and len(W[i]['text'])+len(W[i+1]['text'])<17 and W[i+1]['start']-W[i]['end']<.25 and not W[i+1].get('p'): g.append(W[i+1])
  subs.append([round(g[0]['start'],2),' '.join(x['text'] for x in g)])
  nx=W[i+len(g)]['start'] if i+len(g)<len(W) else END
  if nx-g[-1]['end']>.45: subs.append([round(g[-1]['end']+.15,2),''])
  i+=len(g)
CARDS=[[r[0],r[1],r[2]] for r in [[32.46,'CHAPTER 2','The Paper Prison'],[BEAT[50]+.05,'CHAPTER 3','The Costume'],[BEAT[72]+.05,'CHAPTER 4','The Borrowed Army'],[BEAT[96]+.05,'CHAPTER 5','The Town Hall'],[BEAT[128]+.05,'CHAPTER 6','The Laughing Empire'],[BEAT[152]+.05,'CHAPTER 7','The Reveal']]]
os.makedirs(f'{H}/audio',exist_ok=True);os.makedirs(f'{H}/out',exist_ok=True)
if not os.path.exists(f'{H}/audio/vo.mp3'): subprocess.run(['ffmpeg','-v','error','-y','-i',f'{VO}/vo_full.wav','-c:a','libmp3lame','-b:a','96k',f'{H}/audio/vo.mp3'],check=True)
data=f"const END={END},SUBEND={END};\nconst SUBS={json.dumps(subs)};\nconst BEAT={json.dumps([round(x,3) for x in BEAT])};\nwindow.CARDS={json.dumps(CARDS)};"
html=open(f'{H}/template.html').read().replace('%%TITLE%%','The Uniform That Arrested a Mayor').replace('%%AUDIO%%',base64.b64encode(open(f'{H}/audio/vo.mp3','rb').read()).decode())
html=html.replace('%%DATA%%',data).replace('%%CODE%%',''.join(open(f'{H}/parts/'+n).read()+'\n' for n in sorted(os.listdir(f'{H}/parts'))))
open(f'{H}/out/film.html','w').write(html);print('ok',round(os.path.getsize(f'{H}/out/film.html')/1e6,2),'MB',len(subs),'subs END',END)
json.dump(subs,open(f'{H}/out/subs.json','w'),ensure_ascii=False)
