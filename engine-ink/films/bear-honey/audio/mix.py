"""Mischt vo/vo.flac mit sfx_cues.json (sfx-kit, CC0) zu audio/mix.wav; Ziel −14 LUFS, ≤ −1 dBTP."""
import json,os,subprocess
D=os.path.dirname(os.path.abspath(__file__)); B=os.path.dirname(D)
cues=json.load(open(f'{D}/sfx_cues.json'))
ins=['-i',f'{B}/vo/vo.flac']
parts=['[0:a]aformat=sample_fmts=fltp:channel_layouts=stereo[v0]']
labels=['[v0]']
for i,c in enumerate(cues,1):
    ins+=['-i',f'{D}/{c["file"]}.wav']
    ms=int(c['t']*1000)
    gain=10**(c['db']/20)
    parts.append(f'[{i}:a]aformat=sample_fmts=fltp:channel_layouts=stereo,volume={gain:.4f},adelay={ms}|{ms}[s{i}]')
    labels.append(f'[s{i}]')
parts.append(''.join(labels)+f'amix=inputs={len(labels)}:normalize=0:duration=first,loudnorm=I=-14:TP=-1:LRA=11[out]')
fc=';'.join(parts)
subprocess.run(['ffmpeg','-v','error','-y',*ins,'-filter_complex',fc,'-map','[out]','-ar','48000','-ac','2',f'{D}/mix.wav'],check=True)
print('mix ok')
