# CC0-Geräusche von freesound.org: Suche (nur CC0), Auswahl nach Downloads und Dauer, Download der HQ-Vorschau (mp3)
import re,sys,json,urllib.request,urllib.parse,html,os
OUT='/home/user/cheval/audio/sfx';os.makedirs(OUT,exist_ok=True)
def search(q,page=1):
    u='https://freesound.org/search/?'+urllib.parse.urlencode({'q':q,'f':'license:"Creative Commons 0"','page':page})
    import subprocess;h=subprocess.run(['curl','-s','--max-time','40',u],capture_output=True).stdout.decode('utf8','ignore')
    res=[]
    for m in re.finditer(r'data-sound-id="(\d+)"\s+data-username="([^"]*)".*?data-mp3="([^"]*)".*?data-title="([^"]*)"\s+data-duration="([\d.]+)".*?data-num-downloads="(\d+)"',h,re.S):
        sid,user,mp3,title,dur,dl=m.groups();res.append(dict(id=int(sid),user=html.unescape(user),mp3=mp3.replace('-lq.mp3','-hq.mp3'),title=html.unescape(title),dur=float(dur),dl=int(dl)))
    return res
def pick(name,q,dmin,dmax,n=1,avoid=()):
    r=[x for x in search(q) if dmin<=x['dur']<=dmax and not any(a in x['title'].lower() for a in avoid)]
    r.sort(key=lambda x:-x['dl']);sel=r[:n];out=[]
    for k,x in enumerate(sel):
        fn=f'{OUT}/{name}{"" if n==1 else "_"+str(k)}.mp3'
        import subprocess;subprocess.run(['curl','-s','--max-time','120','-o',fn,x['mp3']],check=True);x['file']=os.path.basename(fn);x['query']=q;out.append(x)
    return out
if __name__=='__main__':
    spec=json.load(open(sys.argv[1]));allx=[]
    for s in spec:
        try:
            got=pick(**s);allx+=got
            for g in got: print(f"{s['name']:12s} <- #{g['id']} '{g['title']}' {g['dur']:.1f}s dl {g['dl']} by {g['user']}")
            if not got: print(f"{s['name']:12s} !! nichts gefunden für '{s['q']}'")
        except Exception as e: print(s['name'],'FEHLER',e)
    json.dump(allx,open(f'{OUT}/sources.json','w'),indent=1)
