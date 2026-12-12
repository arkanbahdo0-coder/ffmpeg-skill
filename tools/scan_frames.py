import numpy as np,glob,sys
from PIL import Image
from concurrent.futures import ProcessPoolExecutor
fs=sorted(glob.glob((sys.argv[1] if len(sys.argv)>1 else 'out/fr')+'/f_*.jpg'))
def st(f):
    a=np.asarray(Image.open(f).convert('L').resize((96,54)),dtype=np.float32)
    return a
def job(i):
    a=st(fs[i]);return i,float(a.std()),float((a>245).mean()),a
res=[None]*len(fs)
with ProcessPoolExecutor(4) as ex:
    for i,s,w,a in ex.map(job,range(len(fs)),chunksize=64): res[i]=(s,w,a)
low=[i for i,(s,w,a) in enumerate(res) if s<16]
white=[i for i,(s,w,a) in enumerate(res) if w>.35]
print('frames',len(fs),'lowstd',len(low),low[:40])
print('whiteheavy',len(white),white[:60])
# jumps within shots not detectable w/o cuts; report big diffs list count
d=[float(np.abs(res[i][2]-res[i-1][2]).mean()) for i in range(1,len(res))]
print('median diff',np.median(d))
