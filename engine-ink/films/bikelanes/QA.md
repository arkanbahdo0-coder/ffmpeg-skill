# QS bikelanes – bikelanes.mp4 (16.12.2026 12:05)

| Prüfung | Urteil | Wert | Ziel |
|---|---|---|---|
| check.py youtube-shorts | OK | 0 Fehler, 0 Warnungen | 0 / 0 |
| Länge | OK | 64.39 s | ≥ 61 s |
| Kanten (analyze2) | FEHLER | 10.9 % | ~15 % |
| Schwarz (analyze2) | OK | 1.3 % | < 15 % |
| Detail-Median (detail.py) | OK | 3.20 % (p10 1.32) | ≥ 3 % (Spiers 2,6) |
| dunkle 3-s-Abschnitte (look.py) | OK | keine | keine |
| schwache Shots (Luma < 0,3 / Kanten < 2 %) | WARN | s02( K1.6), s04( K1.9), s06( K1.7), s07( K1.5), s10( K1.7), s11(L0.29), s13(L0.29), s19(L0.26 K0.9), s20( K1.2) | keine |
| Schnitte/min (PySceneDetect) | FEHLER | 21.4 (geplant 20.5) | 15–21 (Spiers ~28) |
| Geräusche als Einsatz gefunden (librosa) | OK | 42/48 | ≥ 85 % |
| leisestes Geräusch relativ zum Mix | OK | -24.4 dB (pop @ 39.97 s) | > −25 dB |
| Ton im MP4 = mix.wav | OK | Korrelation 0.9994, Zeitstempel ok | > 0,99 |
| geo.mjs (jedes 15. Bild) | WARN | s01 hero Füße nicht am Boden (y=0.3, Boden 0): 5× (Frames 0–60); s04 hero Füße nicht am Boden (y=0.3, Boden 0): 10× (Frames 240–375); s05 hero Füße nicht am Boden (y=0.3, Boden 0): 4× (Frames 390–435); s06 hero Füße nicht am Boden (y=0.3, Boden 0): 6× (Frames 450–525); s11 hero Füße nicht am Boden (y=0.3, Boden 0): 4× (Frames 900–945); s12 hero Füße nicht am Boden (y=0.3, Boden 0): 6× (Frames 960–1035); s13 hero Füße nicht am Boden (y=0.934, Boden 0): 1× (Frames 1050–1050); s14 hero Füße nicht am Boden (y=0.3, Boden 0): 3× (Frames 1065–1095); s14 hero Füße nicht am Boden (y=0.284, Boden 0): 1× (Frames 1110–1110); s15 hero Füße nicht am Boden (y=0.3, Boden 0): 3× (Frames 1125–1155); s15 hero Füße nicht am Boden (y=0.532, Boden 0): 1× (Frames 1170–1170); s19 mayor Kopf verdeckt von PlaneGeometry: 4× (Frames 1515–1560); s19 reporter Kopf verdeckt von PlaneGeometry: 4× (Frames 1515–1560); s22 hero Füße nicht am Boden (y=0.3, Boden 0): 6× (Frames 1770–1845); s23 hero Füße nicht am Boden (y=0.3, Boden 0): 1× (Frames 1860–1860); s23 hero Füße nicht am Boden (y=1.496, Boden 0): 1× (Frames 1875–1875); s23 hero Füße nicht am Boden (y=1.04, Boden 0): 3× (Frames 1890–1920) | keine (Wand-Hinterkamera im Bild unsichtbar) |

## Shots
| Shot | Set | Luma | Kanten % |
|---|---|---|---|
| s01 | av | 0.38 | 3.83 |
| s02 | av | 0.4 | 1.57 |
| s03 | av | 0.39 | 4.75 |
| s04 | av | 0.41 | 1.88 |
| s05 | av | 0.37 | 3.77 |
| s06 | av | 0.38 | 1.68 |
| s07 | av | 0.42 | 1.53 |
| s08 | av | 0.35 | 3.93 |
| s09 | lo | 0.35 | 2.88 |
| s10 | av | 0.35 | 1.66 |
| s11 | av | 0.29 | 3.27 |
| s12 | av | 0.41 | 4.75 |
| s13 | av | 0.29 | 3.06 |
| s14 | av | 0.43 | 4.04 |
| s15 | av | 0.32 | 4.1 |
| s16 | av | 0.31 | 3.32 |
| s17 | lo | 0.34 | 3.3 |
| s18 | lo | 0.46 | 2.15 |
| s19 | pr | 0.26 | 0.94 |
| s20 | pr | 0.34 | 1.21 |
| s21 | av | 0.33 | 3.67 |
| s22 | av | 0.34 | 3.74 |
| s23 | av | 0.37 | 3.86 |
