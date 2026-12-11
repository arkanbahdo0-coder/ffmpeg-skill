# Echte Tonspur: Stimme + CC0-Geräusche + Musik (freesound.org), offline gemischt.
# Ausgabe: audio/stace_mix.wav (-14 LUFS, TP <= -1.5) und audio/stace_mix.mp3 zum Einbetten.
import numpy as np, subprocess, json, pyloudnorm as pyln, sys
SR = 44100; ROOT = '/home/user/stace'; END = 63.5; TAIL = .5
meter = pyln.Meter(SR)

def load(f):
    b = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True).stdout
    return np.frombuffer(b, np.float32).reshape(-1, 2).copy()

C = {}
def sfx(n):
    if n not in C: C[n] = load(f'{ROOT}/audio/sfx/{n}.mp3')
    return C[n]

N = int((END + TAIL) * SR)
bus = {'amb': np.zeros((N, 2)), 'fx': np.zeros((N, 2)), 'mus': np.zeros((N, 2))}

def lufs(x):
    try:
        v = meter.integrated_loudness(x)
    except Exception:
        v = -70
    if not np.isfinite(v):  # zu kurz für Gating: RMS-Schätzung
        v = 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9) - .7
    return v

def place(name, t, dur, lu, off=0., fi=.03, fo=.08, b='fx', loop=False):
    """Ausschnitt ab off (s) mit Länge dur bei Zeit t, auf lu LUFS normalisiert."""
    src = sfx(name); n = int(dur * SR); o = int(off * SR)
    if loop:
        reps = int(np.ceil((o + n) / len(src))) + 1
        src = np.concatenate([src] * reps)
    seg = src[o:o + n].copy()
    if len(seg) < 10: return
    g = 10 ** ((lu - lufs(seg)) / 20); seg *= g
    k = len(seg); a = min(int(fi * SR), k // 2); z = min(int(fo * SR), k // 2)
    env = np.ones(k)
    if a: env[:a] = np.linspace(0, 1, a)
    if z: env[-z:] = np.minimum(env[-z:], np.linspace(1, 0, z))
    seg *= env[:, None]
    s = int(t * SR); e = min(N, s + k); bus[b][s:e] += seg[:e - s]

# ---------- Einstieg (Hook) ----------
place('gasp_m', 0.0, .58, -21, 0, fi=.005, fo=.1)            # Milchmann schnappt nach Luft
place('amb_dawn', 0, 8.6, -33, 12, fi=.01, fo=.4, b='amb')       # Vögel, Morgengrauen
place('chalk_1', 1.9, 1.6, -23, 0.4, fi=.02, fo=.1)            # lautes Kreidekratzen (Nahaufnahme)
place('impact', 2.84, 2.2, -21, 1.0, fi=.02, fo=1.0)           # Anlauf, Schlag genau auf "Eternity" (3,50)
# ---------- Rest ----------
place('steps', 4.24, 1.4, -30, 4.5, fi=.05, fo=.2)
place('chalk_1', 5.7, .6, -27, 2.4)
place('amb_street', 8.44, 3.0, -31, 20, fi=.15, fo=.3, b='amb')
place('scrub', 8.6, 1.1, -25, .2, fi=.02, fo=.15)
place('scrub', 9.25, .45, -28, 1.0, fi=.02, fo=.15)
place('typewriter', 11.4, 1.8, -32, 3.0, fi=.05, fo=.3, b='amb')
place('paper', 11.45, .9, -27, 3.0, fi=.02, fo=.2)
place('chalk_1', 13.2, .5, -31, 3.5, fi=.05, fo=.2)
place('pencil', 14.6, 1.2, -29, 4.0, fi=.05, fo=.2)
place('murmur', 14.2, 1.7, -34, 5, fi=.1, fo=.2, b='amb')
place('chalk_1', 15.95, 1.55, -28, 4.2)
place('amb_street', 17.85, 3.85, -34, 40, fi=.3, fo=.2, b='amb')
place('run', 20.1, 1.6, -27, 3.4, fi=.03, fo=.3)
place('cell', 21.72 - .44 - .3, 1.8, -22, 0.0 + .44 - .1, fi=.01, fo=.4)  # Gittertür knallt auf Schnitt 21,7
place('amb_street', 23.91, 2.2, -35, 60, fi=.2, fo=.2, b='amb')
place('steps', 25.3, .9, -30, 5.5, fi=.03, fo=.15)
place('church', 26.1, 11.5, -35, 3, fi=.3, fo=.5, b='amb')
place('teacup', 26.55, 1.2, -27, 0.0, fi=.01, fo=.2)
place('amb_street', 37.6, 3.87, -36, 80, fi=.3, fo=.2, b='amb')
place('chalk_1', 40.8, .65, -27, 1.0)
place('amb_dawn', 43.52, 5.47, -35, 40, fi=.3, fo=.3, b='amb')
place('chalk_1', 43.6, 1.3, -30, 5.0)
place('rain', 48.99, 2.95, -27, 5, fi=.15, fo=.6, b='amb')
place('thunder', 49.2 - .3, 3.0, -24, .56, fi=.02, fo=1.0)
place('bell', 53.35 - .33, 3.2, -20, 0, fi=.005, fo=1.2)
place('crowd', 55.3, 8.7, -30, 60, fi=.4, fo=.4, b='amb')
place('fireworks', 55.47, 8.5, -26, 7.4, fi=.05, fo=.5)
# Musik: ein ruhiges Klavierstück, langsam ein, am Ende leicht hoch
place('music_2', 0, END + TAIL, -27, 0, fi=1.5, fo=.6, b='mus')

voice = load(f'{ROOT}/audio/stace_master.wav')[:N]
voice = np.pad(voice, ((0, N - len(voice)), (0, 0)))
# Ducking: Musik und Atmos unter Sprache absenken (Hüllkurve der Stimme, weich)
env = np.abs(voice).max(1); w = int(.12 * SR)
env = np.convolve(env, np.ones(w) / w, mode='same')
act = np.clip(env / (np.percentile(env[env > 1e-4], 50) + 1e-9), 0, 1)
k = int(.25 * SR); act = np.convolve(act, np.ones(k) / k, mode='same')
duck = 10 ** (-8 * act / 20)          # bis -6 dB unter Sprache
mus = bus['mus'] * duck[:, None]
# Musik im Finale etwas anheben
tt = np.arange(N) / SR; boost = 10 ** ((2 * np.clip((tt - 55.3) / 1.5, 0, 1) + 3 * np.clip((tt - 62.7) / .4, 0, 1)) / 20)
mus *= boost[:, None]
amb = bus['amb'] * (10 ** (-7 * act / 20))[:, None]
bus['fx'] = bus['fx'] * (10 ** (-6 * act / 20))[:, None]   # Geräusche weichen der Stimme
fx = .35 * np.tanh(bus['fx'] / .35)   # weicher Begrenzer für Transienten
mix = voice + mus + amb + fx
# Ende ausblenden
fo = int(.35 * SR); mix[-fo:] *= np.linspace(1, 0, fo)[:, None]
import soundfile as sf
sf.write(f'{ROOT}/audio/mix_pre.wav', mix.astype(np.float32), SR, subtype='FLOAT')
# Stimmanteil prüfen (Sprache soll klar vorn liegen)
print('LUFS voice %.1f  mus %.1f  amb %.1f  fx %.1f  mix %.1f' % (lufs(voice), lufs(mus), lufs(amb), lufs(fx), lufs(mix)))
