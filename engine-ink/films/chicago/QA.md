# QS chicago – chicago.mp4 (15.12.2026 15:12)

| Prüfung | Urteil | Wert | Ziel |
|---|---|---|---|
| check.py youtube-shorts | OK | 0 Fehler, 0 Warnungen | 0 / 0 |
| Länge | OK | 65.67 s | ≥ 61 s |
| Kanten (analyze2) | OK | 14.1 % | ~15 % |
| Schwarz (analyze2) | OK | 2.0 % | < 15 % |
| Detail-Median (detail.py) | OK | 3.81 % (p10 2.05) | ≥ 3 % (Spiers 2,6) |
| dunkle 3-s-Abschnitte (look.py) | OK | keine | keine |
| schwache Shots (Luma < 0,3 / Kanten < 2 %) | WARN | s20( K1.7) | keine |
| Schnitte/min (PySceneDetect) | FEHLER | 22.8 (geplant 20.1) | 15–21 (Spiers ~28) |
| Geräusche als Einsatz gefunden (librosa) | OK | 44/47 | ≥ 85 % |
| leisestes Geräusch relativ zum Mix | FEHLER | -32.4 dB (tick @ 50.29 s) | > −25 dB |
| Ton im MP4 = mix.wav | OK | Korrelation 0.9995, Zeitstempel ok | > 0,99 |
| geo.mjs (jedes 15. Bild) | WARN | s14 pullman Kopf verdeckt von PlaneGeometry: 9× (Frames 1065–1185); s20 Kamera in Wand/außerhalb: 5× (Frames 1620–1680) | keine (Wand-Hinterkamera im Bild unsichtbar) |

## Shots
| Shot | Set | Luma | Kanten % |
|---|---|---|---|
| s01 | chi | 0.38 | 2.55 |
| s02 | chi | 0.37 | 3.08 |
| s03 | chi | 0.38 | 4.0 |
| s04 | chi | 0.51 | 2.71 |
| s05 | chi | 0.36 | 11.09 |
| s06 | chi | 0.33 | 10.37 |
| s07 | chi | 0.32 | 5.08 |
| s08 | chi | 0.31 | 2.07 |
| s09 | chi | 0.31 | 5.27 |
| s10 | chi | 0.39 | 5.54 |
| s11 | chi | 0.34 | 6.26 |
| s12 | chi | 0.34 | 2.79 |
| s13 | chi | 0.4 | 10.96 |
| s14 | chi | 0.41 | 4.1 |
| s15 | chi | 0.36 | 3.78 |
| s16 | chi | 0.38 | 6.28 |
| s17 | chi | 0.34 | 2.9 |
| s18 | chi | 0.42 | 2.83 |
| s19 | chi | 0.38 | 2.57 |
| s20 | tre | 0.36 | 1.69 |
| s21 | chi | 0.3 | 7.81 |
| s22 | chi | 0.37 | 2.75 |
| s23 | chi | 0.36 | 6.07 |
