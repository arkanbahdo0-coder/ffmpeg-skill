"""Komplette QS eines fertigen Shorts in einem Lauf, mit Zielwerten und Urteil: films/<slug>/QA.md (+ QA.json).

python3 tools/qa_short.py <slug> <film.mp4> [--skip-geo]

Bündelt, was bisher einzeln lief (PLAYBOOK §7, „Repo-Tests“):
  ffmpeg-skill check.py --platform youtube-shorts (Ziel 0 Fehler, 0 Warnungen)
  tools/analyze2.py (Kanten ~15 %, Schwarz < 15 %)          style-short detail.py (Median; Spiers 2,6 %, Havasu 3,9 %)
  style-short look.py (3-s-Abschnitte „dark“)               Kanten/Luma je Shot aus der MP4 (film.json)
  PySceneDetect (Schnitte/min 15–21; Whip/Dissolve werden nicht erkannt)
  librosa: kurze Geräusche (sfx_cues.json kind=hit) als Einsatz in sfx_only*.wav gefunden, Pegel relativ zum Mix
  Tonnachweis: Korrelation MP4-Ton gegen audio/mix.wav (> 0,99) und Zeitstempel mix_raw < mix.wav < MP4
  True-Peak-Ort in der MP4, falls > −1 dBTP          tests/geo.mjs (jedes 15. Bild), außer --skip-geo
Pfade: ffmpeg-skill unter /home/user/ffmpeg-skill, style-short unter /home/user/arkanbahdo0-coder/style-short.
"""
import sys, os, json, subprocess, re, glob, time
import numpy as np, cv2
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); ENG = f'{ROOT}/engine-ink'
FS = '/home/user/ffmpeg-skill/scripts'; SS = '/home/user/arkanbahdo0-coder/style-short/kit/scripts'
a = sys.argv[1:]
if len(a) < 2: sys.exit(__doc__)
slug, mp4 = a[0], os.path.abspath(a[1]); FD = f'{ENG}/films/{slug}'; AUD = f'{FD}/audio'
film = json.load(open(f'{FD}/film.json')); R = {}; V = []
def run(cmd, **k): return subprocess.run(cmd, capture_output=True, text=True, **k)
def verdict(name, ok, val, target): V.append((name, 'OK' if ok else ('WARN' if ok is None else 'FEHLER'), val, target))
# 1 Plattform
r = run([sys.executable, f'{FS}/check.py', mp4, '--platform', 'youtube-shorts'])
m = re.search(r'(\d+) checks, (\d+) failed, (\d+) warnings', r.stdout + r.stderr)
fails, warns = (int(m.group(2)), int(m.group(3))) if m else (99, 99)
lu = re.search(r'loudness\s+(-?[\d.]+) LUFS', r.stdout); tp = re.search(r'true peak\s+(-?[\d.]+) dBTP', r.stdout)
R['check'] = dict(fails=fails, warns=warns, lufs=float(lu.group(1)) if lu else None, tp=float(tp.group(1)) if tp else None)
verdict('check.py youtube-shorts', fails == 0 and warns == 0, f'{fails} Fehler, {warns} Warnungen', '0 / 0')
dur = film['duration']; verdict('Länge', dur >= 61, f'{dur:.2f} s', '≥ 61 s')
# 2 Bild
r = run([sys.executable, f'{ROOT}/tools/analyze2.py', mp4]).stdout
k = re.search(r'Kanten\s+([\d.]+)%', r); s = re.search(r'Schwarz\s+([\d.]+)%', r)
R['analyze2'] = r.strip(); ke, sw = float(k.group(1)), float(s.group(1))
verdict('Kanten (analyze2)', ke >= 13, f'{ke:.1f} %', '~15 %'); verdict('Schwarz (analyze2)', sw < 15, f'{sw:.1f} %', '< 15 %')
r = run([sys.executable, f'{SS}/detail.py', mp4]).stdout; d = re.search(r'median ([\d.]+)% \(p10 ([\d.]+)', r)
R['detail'] = r.strip(); verdict('Detail-Median (detail.py)', float(d.group(1)) >= 3.0, f'{d.group(1)} % (p10 {d.group(2)})', '≥ 3 % (Spiers 2,6)')
r = run([sys.executable, f'{SS}/look.py', mp4]).stdout; dark = [l.split('luma')[0].strip() for l in r.splitlines() if re.search(r'dark ([1-9]\d*)/(\d+)', l) and int(re.search(r'dark (\d+)/(\d+)', l).group(1)) * 2 > int(re.search(r'dark (\d+)/(\d+)', l).group(2))]
R['look'] = r.strip(); verdict('dunkle 3-s-Abschnitte (look.py)', not dark, ', '.join(dark) or 'keine', 'keine')
cap = cv2.VideoCapture(mp4); per = []
for sh in film['shots']:
    vals = []
    for u in (.25, .5, .75):
        cap.set(cv2.CAP_PROP_POS_FRAMES, int((sh['t0'] + u * (sh['t1'] - sh['t0'])) * 30)); ok, im = cap.read()
        if not ok: continue
        lum = (im[..., ::-1].astype(np.float32) / 255) @ np.array([.2126, .7152, .0722], np.float32)
        g = cv2.cvtColor(im, cv2.COLOR_BGR2GRAY); vals.append((lum.mean(), (cv2.Canny(g[:int(g.shape[0] * .62)], 80, 160) > 0).mean() * 100))
    L, E = np.mean([v[0] for v in vals]), np.mean([v[1] for v in vals]); per.append(dict(shot=sh['id'], set=sh['set'], luma=round(float(L), 2), edges=round(float(E), 2)))
weak = [f"{p['shot']}({'L%.2f' % p['luma'] if p['luma'] < .3 else ''}{' K%.1f' % p['edges'] if p['edges'] < 2 else ''})" for p in per if p['luma'] < .3 or p['edges'] < 2]
R['shots'] = per; verdict('schwache Shots (Luma < 0,3 / Kanten < 2 %)', None if weak else True, ', '.join(weak) or 'keine', 'keine')
# 3 Schnitte
sd = f'/tmp/qa_sd_{slug}'; run(['rm', '-rf', sd]); run(['scenedetect', '-i', mp4, '-o', sd, 'detect-adaptive', 'list-scenes', '-q'])
csv_files = glob.glob(f'{sd}/*.csv')
# Schnittzeiten aus der PySceneDetect-CSV (Spalte „Start Time (seconds)“), erster Start ist kein Schnitt
import csv as _csv
starts = []
if csv_files:
    rows = list(_csv.reader(open(csv_files[0])))
    h = next(i for i, r in enumerate(rows) if r and r[0].strip() == 'Scene Number')
    col = rows[h].index('Start Time (seconds)')
    starts = [float(r[col]) for r in rows[h + 1:] if r and r[0].strip().isdigit()]
cuts = [t for t in starts[1:]]
n = len(cuts) if csv_files else -1
# Regel seit 18.12.2026: Hook (0–30 s) 15–21 Schnitte/min, danach 10–16 Schnitte/min
hook_n = sum(1 for t in cuts if t < 30); rest_n = n - hook_n
hook_len = min(30.0, dur); rest_len = max(dur - 30.0, 1e-6)
hook_cpm = hook_n / hook_len * 60 if hook_len > 0 else 0.0
rest_cpm = rest_n / rest_len * 60 if dur > 30 else 0.0
cpm = n / dur * 60 if dur > 0 else 0.0; planned = (len(film['shots']) - 1) / dur * 60
R['cuts'] = dict(detected=n, per_min=round(cpm, 1), planned_per_min=round(planned, 1),
                 hook_per_min=round(hook_cpm, 1), rest_per_min=round(rest_cpm, 1), hook_s=30)
verdict('Schnitte/min Hook 0–30 s (PySceneDetect)', 15 <= hook_cpm <= 21, f'{hook_cpm:.1f} ({hook_n} Schnitte)', '15–21')
verdict('Schnitte/min ab 30 s (PySceneDetect)', 10 <= rest_cpm <= 16 or dur <= 30, f'{rest_cpm:.1f} ({rest_n} Schnitte; gesamt {cpm:.1f}, geplant {planned:.1f})', '10–16')
# 4 Ton
try:
    import librosa
    cues = json.load(open(f'{AUD}/sfx_cues.json'))
    sfxf = sorted(glob.glob(f'{AUD}/sfx_only*.wav'), key=os.path.getmtime)[-1]; rawf = sorted(glob.glob(f'{AUD}/mix_raw*.wav'), key=os.path.getmtime)[-1]
    y, sr = librosa.load(sfxf, sr=22050, mono=True); mx, _ = librosa.load(rawf, sr=22050, mono=True)
    on = librosa.onset.onset_detect(y=y, sr=sr, units='time')
    hits = [c for c in cues if c.get('kind', 'hit') == 'hit' and c.get('dur', 1) < 2.0]  # lange Ticks/Teppiche: 150-ms-Fenster fällt zwischen Einsätze
    found = [c for c in hits if len(on) and np.min(np.abs(on - c['t'])) < .12]
    db = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9)
    rel = sorted([(round(float(db(y[int(c['t'] * sr):int((c['t'] + .15) * sr)]) - db(mx[int(c['t'] * sr):int((c['t'] + .15) * sr)])), 1), c['t'], c['file']) for c in hits])
    R['sfx'] = dict(hits=len(hits), found=len(found), missing=[(c['t'], c['file']) for c in hits if c not in found], quietest=rel[:5])
    verdict('Geräusche als Einsatz gefunden (librosa)', len(found) >= .85 * len(hits), f'{len(found)}/{len(hits)}', '≥ 85 %')
    verdict('leisestes Geräusch relativ zum Mix', rel[0][0] > -25 if rel else None, f'{rel[0][0]} dB ({rel[0][2]} @ {rel[0][1]} s)' if rel else '-', '> −25 dB')
except Exception as e: verdict('Geräusch-Prüfung', None, f'übersprungen: {e}', '')
def ld(f, sr=8000): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-map', '0:a', '-ac', '1', '-ar', str(sr), '-f', 'f32le', '-'], capture_output=True).stdout, np.float32)
mw = f'{AUD}/mix.wav'; A, B = ld(mw), ld(mp4); nn = min(len(A), len(B)); corr = float(np.corrcoef(A[:nn], B[:nn])[0, 1])
tm = lambda f: os.path.getmtime(f); raws = sorted(glob.glob(f'{AUD}/mix_raw*.wav'), key=tm); raw = raws[-1] if raws else mw; order = tm(raw) <= tm(mw) <= tm(mp4)   # no mix_raw (one-step mixer, e.g. cartoon-shorts-kit sound.py): only mix <= mp4
R['audio_proof'] = dict(corr=round(corr, 4), order_ok=order, mix_raw=time.strftime('%T', time.localtime(tm(raw))), mix=time.strftime('%T', time.localtime(tm(mw))), mp4=time.strftime('%T', time.localtime(tm(mp4))))
verdict('Ton im MP4 = mix.wav', corr > .99 and order, f'Korrelation {corr:.4f}, Zeitstempel {"ok" if order else "FALSCHE REIHENFOLGE"}', '> 0,99')
if R['check']['tp'] is not None and R['check']['tp'] > -1.1:
    x = np.abs(ld(mp4, 192000)); i = int(np.argmax(x)); R['tp_at'] = round(i / 192000, 2)
    V.append(('True-Peak-Ort', 'INFO', f"{R['tp_at']} s – Geräusch mit viel Höhen/hohem Crest prüfen", ''))
# 5 Geometrie
if '--skip-geo' not in a:
    r = run(['node', 'tests/geo.mjs', slug, '15'], cwd=ENG, timeout=1800).stdout; fl = [l.strip() for l in r.splitlines() if '×' in l]
    R['geo'] = fl; verdict('geo.mjs (jedes 15. Bild)', None if fl else True, '; '.join(fl) or 'keine Befunde', 'keine (Wand-Hinterkamera im Bild unsichtbar)')
json.dump(R, open(f'{FD}/QA.json', 'w'), indent=1, default=str)
md = [f'# QS {slug} – {os.path.basename(mp4)} ({time.strftime("%d.%m.%Y %H:%M")})', '', '| Prüfung | Urteil | Wert | Ziel |', '|---|---|---|---|']
md += [f'| {n} | {u} | {v} | {t} |' for n, u, v, t in V]
md += ['', '## Shots', '| Shot | Set | Luma | Kanten % |', '|---|---|---|---|'] + [f"| {p['shot']} | {p['set']} | {p['luma']} | {p['edges']} |" for p in per]
open(f'{FD}/QA.md', 'w').write('\n'.join(md) + '\n')
for n, u, v, t in V: print(f'{u:6s} {n}: {v}  (Ziel {t})')
print('Bericht:', f'{FD}/QA.md')
