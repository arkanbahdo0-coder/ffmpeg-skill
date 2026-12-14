"""Vorab-Prüfung pro Shot, VOR dem großen Render: 1–3 Einzelbilder je Shot (tests/stills.mjs), dann je Bild
Helligkeit (Rec.709-Luma, wie style-short look.py), Schwarzanteil und Kanten (Canny 80/160 auf den oberen 62 %, wie
style-short detail.py). Markiert Shots unter den Zielwerten und schreibt einen Kontaktbogen mit den Werten.

python3 tools/shot_preflight.py <film-slug> [--per 1|3] [--only s05,s08] [--out dir]

Grenzen (aus Havasu/Spiers gemessen): Kanten < 2 % = detailarm (Spiers-Inserts 0,8–1,4 %, gute Halbtotalen 5–10 %),
Luma < 0,30 = dunkel (look.py nennt 3-s-Abschnitte mit Luma < 0,3 „dark“), Schwarz (Luma < 0,06) > 30 % (Tinten-Konturen und Schatten zählen mit; analyze2 misst anders).
Warum: Bei Havasu fiel der dunkle Ratssaal erst nach dem 21-min-Render auf; hier kostet die Prüfung ~1 min.
"""
import sys, os, json, subprocess, glob
import numpy as np, cv2
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ENG = f'{ROOT}/engine-ink'
a = sys.argv[1:]
if not a or a[0].startswith('-'): sys.exit(__doc__)
slug = a[0]
per = int(a[a.index('--per') + 1]) if '--per' in a else 1
only = set(a[a.index('--only') + 1].split(',')) if '--only' in a else None
out = a[a.index('--out') + 1] if '--out' in a else f'/tmp/preflight_{slug}'
os.makedirs(out, exist_ok=True)
film = json.load(open(f'{ENG}/films/{slug}/film.json'))
pick = []
for s in film['shots']:
    if only and s['id'] not in only: continue
    us = (.5,) if per == 1 else (.2, .5, .8)
    for u in us: pick.append((s['id'], s['set'], s.get('size', ''), int((s['t0'] + u * (s['t1'] - s['t0'])) * film.get('fps', 30))))
for f in glob.glob(f'{out}/pf_*.jpg'): os.remove(f)
frames = ','.join(str(p[3]) for p in pick)
r = subprocess.run(['node', 'tests/stills.mjs', slug, f'{out}/pf.jpg', frames, '5'], cwd=ENG, env={**os.environ, 'FULL': '1'}, capture_output=True, text=True)
if r.returncode: sys.exit(r.stdout[-2000:] + r.stderr[-2000:])
def measure(p):
    im = cv2.imread(p); rgb = im[..., ::-1].astype(np.float32) / 255
    lum = rgb @ np.array([.2126, .7152, .0722], np.float32)
    g = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY); top = g[:int(g.shape[0] * .62)]
    return dict(luma=round(float(lum.mean()), 3), black=round(float((lum < .06).mean() * 100), 1),
                edges=round(float((cv2.Canny(top, 80, 160) > 0).mean() * 100), 2))
rows = []; bad = 0
for sid, st, sz, fr in pick:
    m = measure(f'{out}/pf_{fr}.jpg'); flags = []
    if m['edges'] < 2: flags.append('detailarm')
    if m['luma'] < .30: flags.append('dunkel')
    if m['black'] > 30: flags.append('schwarz')
    bad += bool(flags); rows.append(dict(shot=sid, set=st, size=sz, frame=fr, **m, flags=flags))
    print(f"{sid:5s} {st:8s} {sz:11s} f{fr:<5d} luma {m['luma']:.2f}  schwarz {m['black']:5.1f} %  kanten {m['edges']:5.2f} %  {' '.join(flags)}")
E = [x['edges'] for x in rows]; L = [x['luma'] for x in rows]
print(f"Shots/Bilder {len(rows)} | Kanten Median {np.median(E):.2f} % (Spiers-Film 2,6, Havasu 3,9) | Luma Median {np.median(L):.2f} | auffällig: {bad}")
json.dump(rows, open(f'{out}/preflight.json', 'w'), indent=1)
# Kontaktbogen mit Werten
cells = []
for x in rows:
    im = cv2.resize(cv2.imread(f"{out}/pf_{x['frame']}.jpg"), (270, 480))
    col = (60, 60, 230) if x['flags'] else (60, 200, 60)
    cv2.rectangle(im, (0, 0), (269, 44), (0, 0, 0), -1)
    cv2.putText(im, f"{x['shot']} L{x['luma']:.2f} K{x['edges']:.1f}", (6, 20), cv2.FONT_HERSHEY_SIMPLEX, .55, col, 2)
    cv2.putText(im, ' '.join(x['flags']) or 'ok', (6, 40), cv2.FONT_HERSHEY_SIMPLEX, .5, col, 1)
    cells.append(im)
C = 6; blank = np.zeros_like(cells[0])
while len(cells) % C: cells.append(blank)
sheet = np.vstack([np.hstack(cells[i:i + C]) for i in range(0, len(cells), C)])
cv2.imwrite(f'{out}/preflight_sheet.jpg', sheet, [cv2.IMWRITE_JPEG_QUALITY, 85]); print('Kontaktbogen', f'{out}/preflight_sheet.jpg')
