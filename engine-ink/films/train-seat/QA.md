# QS train-seat – train-seat.mp4 (20.12.2026 22:02)

| Prüfung | Urteil | Wert | Ziel |
|---|---|---|---|
| check.py youtube-shorts | OK | 0 Fehler, 0 Warnungen | 0 / 0 |
| Länge | FEHLER | 58.09 s | ≥ 61 s |
| Kanten (analyze2) | OK | 20.3 % | ~15 % |
| Schwarz (analyze2) | OK | 0.6 % | < 15 % |
| Detail-Median (detail.py) | FEHLER | 2.90 % (p10 1.33) | ≥ 3 % (Spiers 2,6) |
| dunkle 3-s-Abschnitte (look.py) | OK | keine | keine |
| schwache Shots (Luma < 0,3 / Kanten < 2 %) | WARN | s05( K1.9), s06( K1.5), s07(L0.27 K1.0), s08(L0.28 K1.4), s11(L0.26 K1.9), s12( K1.9), s13( K1.3), s14( K1.9), s18( K1.9) | keine |
| Schnitte/min Hook 0–30 s (PySceneDetect) | FEHLER | 22.0 (11 Schnitte) | 15–21 |
| Schnitte/min ab 30 s (PySceneDetect) | FEHLER | 21.4 (10 Schnitte; gesamt 21.7, geplant 20.7) | 10–16 |
| Geräusche als Einsatz gefunden (librosa) | OK | 39/41 | ≥ 85 % |
| leisestes Geräusch relativ zum Mix | OK | -23.4 dB (popS @ 35.01 s) | > −25 dB |
| Ton im MP4 = mix.wav | OK | Korrelation 0.9996, Zeitstempel ok | > 0,99 |
| geo.mjs (jedes 15. Bild) | WARN | Messwerte: stehende Figuren mit Weltbewegung 0 Frames, max. Rutschen 0.0 px; Kamera max. Beschleunigung 0.0× Median, max. Drehung 0.00°/Frame; s04 x3 Kopf verdeckt von PlaneGeometry: 2× (Frames 285–300); s04 x6 Kopf verdeckt von PlaneGeometry: 2× (Frames 285–300); s04 x9 Kopf verdeckt von PlaneGeometry: 2× (Frames 285–300); s04 x9 Kopf verdeckt von RoundedBoxGeometry: 1× (Frames 315–315); s04 greg Kopf verdeckt von PlaneGeometry: 4× (Frames 330–375); s07 bob Füße nicht am Boden (y=-0.3, Boden 0): 4× (Frames 510–555); s10 leere Welt (Mittelstrahl trifft nichts): 3× (Frames 780–810); s18 greg Kopf verdeckt von RoundedBoxGeometry: 5× (Frames 1410–1470); s18 tina Kopf verdeckt von PlaneGeometry: 5× (Frames 1410–1470); s18 bob Kopf verdeckt von PlaneGeometry: 5× (Frames 1410–1470); s18 x1 Kopf verdeckt von PlaneGeometry: 5× (Frames 1410–1470); s18 x6 Kopf verdeckt von CylinderGeometry: 5× (Frames 1410–1470) | keine (Wand-Hinterkamera im Bild unsichtbar) |

## Shots
| Shot | Set | Luma | Kanten % |
|---|---|---|---|
| s01 | pl | 0.39 | 3.37 |
| s02 | tc | 0.39 | 2.98 |
| s03 | tc | 0.36 | 3.11 |
| s04 | pl | 0.4 | 2.75 |
| s05 | tc | 0.36 | 1.86 |
| s06 | pl | 0.38 | 1.46 |
| s07 | tn | 0.27 | 1.03 |
| s08 | tn | 0.28 | 1.4 |
| s09 | tc | 0.37 | 3.82 |
| s10 | pl | 0.46 | 2.53 |
| s11 | pl | 0.26 | 1.87 |
| s12 | pl | 0.4 | 1.95 |
| s13 | lm | 0.48 | 1.3 |
| s14 | es | 0.45 | 1.92 |
| s15 | tc | 0.34 | 3.1 |
| s16 | pl | 0.41 | 3.69 |
| s17 | es | 0.46 | 4.3 |
| s18 | es | 0.47 | 1.89 |
| s19 | pl | 0.41 | 2.78 |
| s20 | tc | 0.38 | 3.85 |
| s21 | pl | 0.38 | 2.95 |
