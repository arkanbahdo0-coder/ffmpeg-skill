import sys, time, json
sys.path.insert(0,'/opt/gemini-mcp'); import server
OUT='/tmp/claude-0/s/420547467516/scratchpad/cmp/'
P='''You are a professional animation editor. Watch this entire vertical short frame by frame.
Return ONLY valid JSON (no markdown) with this schema:
{"duration_s": number,
 "shots": [{"start": seconds, "end": seconds, "framing": "wide|medium|close|extreme-close|insert|top-down|pov",
   "camera": "static|slow-push|fast-push|pull|pan|whip|shake|zoom-punch|tracking|other",
   "camera_speed": 0-3 (0 none, 1 slow drift, 2 clearly moving, 3 fast/snappy),
   "motion_in_frame": 0-3 (how much characters/objects move),
   "transition_in": "hard-cut|whip|zoom|match-cut|smash|fade|other",
   "what": "max 10 words"}],
 "editing_notes": "how cuts are timed to voice/beats, any speed ramps, holds, punch-ins (max 80 words)",
 "camera_notes": "typical camera energy, easing, overshoot, shake (max 80 words)",
 "image_quality_notes": "line quality, shading, depth, color, detail density, character acting (max 80 words)"}
Count EVERY hard cut, including quick inserts. Be precise to 0.1 s.'''
srcs=sys.argv[1:]
for s in srcs:
    name=s.rsplit('/',1)[-1].split('.')[0]
    for i in range(8):
        try:
            r=str(server.analyze_media(s,P)); open(OUT+name+'.json','w').write(r); print('ok',name,flush=True); break
        except Exception as e:
            print('retry',name,i,str(e)[:120],flush=True); time.sleep(25)
