import json,sys,base64,urllib.request,subprocess
text=open(sys.argv[1]).read().strip()
out=sys.argv[2]; voice=sys.argv[3] if len(sys.argv)>3 else 'Charon'
body={"contents":[{"parts":[{"text":text}]}],"generationConfig":{"responseModalities":["AUDIO"],"speechConfig":{"voiceConfig":{"prebuiltVoiceConfig":{"voiceName":voice}}}}}
for attempt in range(5):
    try:
        req=urllib.request.Request("https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash-tts:generateContent",data=json.dumps(body).encode(),headers={"x-goog-api-key":"dummy","Content-Type":"application/json"})
        d=json.load(urllib.request.urlopen(req,timeout=300)); break
    except Exception as e:
        print("retry",e); import time; time.sleep(20)
p=d["candidates"][0]["content"]["parts"][0]["inlineData"]
open(out+".pcm","wb").write(base64.b64decode(p["data"])); print(p["mimeType"])
subprocess.run(["ffmpeg","-loglevel","error","-y","-f","s16le","-ar","24000","-ac","1","-i",out+".pcm",out],check=True)
