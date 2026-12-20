import sys,json,subprocess,soundfile as sf
from faster_whisper import WhisperModel
subprocess.run(["ffmpeg","-loglevel","error","-y","-i",sys.argv[1],"-ar","16000","-ac","1","/tmp/claude-0/tr16.wav"],check=True)
a,_=sf.read("/tmp/claude-0/tr16.wav",dtype="float32")
m=WhisperModel("small",device="cpu",compute_type="int8")
segs,_=m.transcribe(a,word_timestamps=True,language="en")
W=[]
for s in segs:
    for w in s.words: W.append({"w":w.word.strip(),"s":round(w.start,3),"e":round(w.end,3)})
json.dump(W,open(sys.argv[2],"w"),indent=0)
print(len(W)); print(" ".join(f"{x['w']}@{x['s']:.1f}" for x in W[:25])); print(" ".join(f"{x['w']}@{x['s']:.1f}" for x in W[-8:]))
