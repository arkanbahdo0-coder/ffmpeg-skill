import json,re,sys,collections
sys.path.insert(0,'/home/user/work/koepenick/plan'); from shots import S
d=json.load(open('/home/user/work/koepenick/vo/vo_full_words.json')); W=d['words']; END=W[-1]['end']+0.8
norm=lambda s:re.sub(r"[^a-z0-9äöü'-]","",s.lower())
toks=[norm(w['text']) for w in W]
pos=0;rows=[]
for i,(ph,anc,loc,L,cam,desc,tags) in enumerate(S):
    p=[norm(x) for x in ph.split()]
    k=next(j for j in range(pos,len(toks)) if toks[j:j+len(p)]==p)
    a=next(j for j in range(k,len(toks)) if toks[j]==norm(anc) or toks[j].startswith(norm(anc)))
    t0=0.0 if i==0 else round(W[k]['start']-0.10,2)
    rows.append(dict(n=i+1,ch=W[k]['ch'],t=t0,anchor=anc,land=round(W[a]['start']-9/30,2),loc=loc,L=L,cam=cam,desc=desc,tags=tags));pos=k+1
for i,r in enumerate(rows): r['e']=rows[i+1]['t'] if i+1<len(rows) else round(END,2); r['d']=round(r['e']-r['t'],2)
json.dump(rows,open('/home/user/work/koepenick/plan/beats.json','w'),indent=0,ensure_ascii=False)
D=[r['d'] for r in rows]
print(f"Shots {len(rows)} | Länge {END:.1f}s | Ø {sum(D)/len(D):.2f}s | min {min(D):.2f} | max {max(D):.2f}")
print("zu lang >6s:",[(r['n'],r['d']) for r in rows if r['d']>6]); print("zu kurz <0.8s:",[(r['n'],r['d'],r['desc'][:30]) for r in rows if r['d']<0.8])
print("Orte:",len(set(r['loc'] for r in rows)),"| Lichtstimmungen:",sorted(set(r['L'] for r in rows)))
print("CU mit Schrift:",sum('CU' in r['tags'] for r in rows),"| BUILD:",sum('BUILD' in r['tags'] for r in rows),"| Übergänge WIPE/DISS:",sum(('WIPE' in r['tags']) or ('DISS' in r['tags']) for r in rows))
c=collections.Counter(r['loc'] for r in rows); print("Shots je Ort:",c.most_common())
