#!/usr/bin/env python3
"""Stellt ein Film-Projekt (Kopie von film/) auf 16:9 (1920x1080) oder 9:16 (1080x1920) um.
Aufruf: python3 set_format.py <projektordner> 916|169
Ändert template.html, parts/1_core.js, video_range.js, shoot.js (Breite/Höhe, Untertitel- und Kartenposition)."""
import sys,re,pathlib
d=pathlib.Path(sys.argv[1]);fmt=sys.argv[2]
W,H=(1080,1920) if fmt=='916' else (1920,1080)
oW,oH=(1920,1080) if fmt=='916' else (1080,1920)
def sw(s):
    s=re.sub(r'width:%dpx;height:%dpx'%(oW,oH),'width:%dpx;height:%dpx'%(W,H),s)
    s=s.replace('width="%d" height="%d"'%(oW,oH),'width="%d" height="%d"'%(W,H))
    s=s.replace('width="%d" height="%d"'%(oW//2,oH//2),'width="%d" height="%d"'%(W//2,H//2))
    s=re.sub(r'(#sub\{[^}]*?)width:%dpx'%oW,r'\g<1>width:%dpx'%W,s)
    s=re.sub(r'(#card\{[^}]*?)width:%dpx'%oW,r'\g<1>width:%dpx'%W,s)
    s=re.sub(r'(#card[^{]*\{[^}]*?)width:%dpx'%oW,r'\g<1>width:%dpx'%W,s)
    # Untertitel: 16:9 unten (905px), 9:16 im unteren Drittel über der UI-Zone (1340px)
    s=re.sub(r'(#sub\{[^}]*?top:)\d+px',r'\g<1>%dpx'%(1340 if fmt=='916' else 905),s)
    s=re.sub(r'(#card\{[^}]*?top:)\d+px',r'\g<1>%dpx'%(700 if fmt=='916' else 380),s)
    return s
t=d/'template.html';t.write_text(sw(t.read_text()))
c=d/'parts/1_core.js';c.write_text(re.sub(r'VW=\d+,VH=\d+','VW=%d,VH=%d'%(W,H),c.read_text()))
for f in ['video_range.js','shoot.js']:
    p=d/f
    if p.exists():p.write_text(p.read_text().replace('width:%d,height:%d'%(oW,oH),'width:%d,height:%d'%(W,H)))
left=[str(p) for p in [t,c] if re.search(r'\b%d\b'%oW,p.read_text()) and fmt=='916' and '1920' in p.read_text() and False]
print('Format gesetzt:',W,'x',H,'| noch prüfen: final.sh/enc.sh Skalierung, Kamera-fov (9:16 braucht ~10-15° mehr fov)')
