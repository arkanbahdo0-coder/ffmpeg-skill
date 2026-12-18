import subprocess, json, os, numpy as np
from PIL import Image
SP='/tmp/claude-0/s/701032284251/scratchpad'
src='out/kv_clean2.mp4'; dst='out/kv_clean3.mp4'
W,H=1080,1920; N=W*H*3
bad=set(json.load(open(SP+'/bad.json')))
dec=subprocess.Popen(['ffmpeg','-v','error','-i',src,'-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
enc=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r','30','-i','-','-c:v','libx264','-crf','16','-preset','medium','-pix_fmt','yuv420p',dst],stdin=subprocess.PIPE)
i=0; rep=0
while True:
    buf=dec.stdout.read(N)
    if len(buf)<N: break
    if i in bad:
        buf=np.asarray(Image.open(f'{SP}/fix/{i}.png').convert('RGB')).tobytes(); rep+=1
    enc.stdin.write(buf); i+=1
enc.stdin.close(); enc.wait(); print('frames',i,'replaced',rep)
