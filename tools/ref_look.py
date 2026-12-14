#!/usr/bin/env python3
"""Farb-/Look-Messung für Einzelbilder oder Videos (Stilvergleich mit Referenz-Shorts).

Nutzung:
  python3 tools/ref_look.py bild1.png bild2.jpg ...        # Screenshots/Stills
  python3 tools/ref_look.py film.mp4 --every 2             # 1 Bild alle 2 s
  --phone   Handy-Screenshot: oberen 12 % und unteren 30 % sowie rechten 15 % (YouTube-UI) abschneiden

Messwerte (gleiche Methode wie Stilvergleich 14.12.2026 im PLAYBOOK):
  Luma (Rec.709), Sat (HSV-Mittel), kräftig = Anteil Pixel mit Sättigung > .5,
  Farbigkeit = Hasler-Süsstrunk, Schwarz = Luma < .06, Kanten = Canny 80/160.
Ziel Look „Spielzeugwelt“: kräftig >= 25 %, Farbigkeit >= 45, Schwarz <= 5 %, Kanten 3–7 %.
"""
import sys, argparse, cv2, numpy as np

T = dict(kraeftig=25.0, farb=45.0, schwarz=5.0, kmin=3.0, kmax=7.0)


def measure(im, phone=False):
    if phone:
        h, w = im.shape[:2]
        im = im[int(h * .12):int(h * .70), :int(w * .85)]
    hsv = cv2.cvtColor(im, cv2.COLOR_BGR2HSV).astype(float)
    b, g, r = [im[:, :, i].astype(float) for i in range(3)]
    rg, yb = r - g, .5 * (r + g) - b
    farb = np.hypot(rg.std(), yb.std()) + .3 * np.hypot(rg.mean(), yb.mean())
    L = (.2126 * r + .7152 * g + .0722 * b) / 255
    sat = hsv[:, :, 1] / 255
    e = cv2.Canny(cv2.cvtColor(im, cv2.COLOR_BGR2GRAY), 80, 160).mean() / 255 * 100
    return dict(luma=L.mean(), sat=sat.mean(), kraeftig=(sat > .5).mean() * 100,
                farb=farb, schwarz=(L < .06).mean() * 100, kanten=e)


def verdict(m):
    bad = []
    if m['kraeftig'] < T['kraeftig']: bad.append('blass')
    if m['farb'] < T['farb']: bad.append('farbarm')
    if m['schwarz'] > T['schwarz']: bad.append('schwarz')
    if not T['kmin'] <= m['kanten'] <= T['kmax']: bad.append('kanten')
    return 'OK' if not bad else 'WARN ' + ','.join(bad)


def frames(path, every):
    cap = cv2.VideoCapture(path)
    fps = cap.get(cv2.CAP_PROP_FPS) or 30
    n = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
    for f in range(0, n, max(1, int(round(fps * every)))):
        cap.set(cv2.CAP_PROP_POS_FRAMES, f)
        ok, im = cap.read()
        if ok:
            yield f'{path}@{f / fps:5.1f}s', im


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('files', nargs='+')
    ap.add_argument('--every', type=float, default=2.0)
    ap.add_argument('--phone', action='store_true')
    a = ap.parse_args()
    rows = []
    for p in a.files:
        src = frames(p, a.every) if p.lower().endswith(('.mp4', '.mov', '.webm', '.mkv')) else [(p, cv2.imread(p))]
        for name, im in src:
            if im is None:
                print(f'{name}: nicht lesbar'); continue
            m = measure(im, a.phone); rows.append(m)
            print(f"{name[-40:]:40s} Luma {m['luma']:.2f} Sat {m['sat']:.2f} kräftig {m['kraeftig']:4.1f}% "
                  f"Farbigkeit {m['farb']:5.1f} Schwarz {m['schwarz']:4.1f}% Kanten {m['kanten']:4.1f}%  {verdict(m)}")
    if len(rows) > 1:
        med = {k: float(np.median([r[k] for r in rows])) for k in rows[0]}
        print(f"{'MEDIAN':40s} Luma {med['luma']:.2f} Sat {med['sat']:.2f} kräftig {med['kraeftig']:4.1f}% "
              f"Farbigkeit {med['farb']:5.1f} Schwarz {med['schwarz']:4.1f}% Kanten {med['kanten']:4.1f}%  {verdict(med)}")


if __name__ == '__main__':
    main()
