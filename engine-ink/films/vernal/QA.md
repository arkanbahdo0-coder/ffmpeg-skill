# QS vernal – vernal.mp4 (15.12.2026 23:03)

| Prüfung | Urteil | Wert | Ziel |
|---|---|---|---|
| check.py youtube-shorts | OK | 0 Fehler, 0 Warnungen | 0 / 0 |
| Länge | OK | 66.12 s | ≥ 61 s |
| Kanten (analyze2) | FEHLER | 8.8 % | ~15 % |
| Schwarz (analyze2) | OK | 1.9 % | < 15 % |
| Detail-Median (detail.py) | FEHLER | 2.18 % (p10 1.29) | ≥ 3 % (Spiers 2,6) |
| dunkle 3-s-Abschnitte (look.py) | FEHLER | 66-69s | keine |
| schwache Shots (Luma < 0,3 / Kanten < 2 %) | WARN | s03( K1.7), s06( K1.7), s09( K1.4), s11( K1.3), s12( K1.3), s13( K1.9), s14( K1.8), s15( K1.4), s16( K2.0), s22(L0.29) | keine |
| Schnitte/min (PySceneDetect) | OK | 19.1 (geplant 19.1) | 15–21 (Spiers ~28) |
| Geräusche als Einsatz gefunden (librosa) | FEHLER | 23/30 | ≥ 85 % |
| leisestes Geräusch relativ zum Mix | FEHLER | -31.4 dB (paper @ 14.01 s) | > −25 dB |
| Ton im MP4 = mix.wav | OK | Korrelation 0.9995, Zeitstempel ok | > 0,99 |
| geo.mjs (jedes 15. Bild) | OK | keine Befunde | keine (Wand-Hinterkamera im Bild unsichtbar) |

## Shots
| Shot | Set | Luma | Kanten % |
|---|---|---|---|
| s01 | brk | 0.33 | 4.08 |
| s02 | ver | 0.42 | 2.34 |
| s03 | ver | 0.5 | 1.74 |
| s04 | ver | 0.43 | 2.19 |
| s05 | ver | 0.53 | 2.31 |
| s06 | ver | 0.5 | 1.7 |
| s07 | brk | 0.39 | 3.57 |
| s08 | brk | 0.41 | 2.76 |
| s09 | ver | 0.55 | 1.42 |
| s10 | ver | 0.47 | 2.24 |
| s11 | brk | 0.35 | 1.29 |
| s12 | brk | 0.38 | 1.3 |
| s13 | ver | 0.45 | 1.92 |
| s14 | rte | 0.44 | 1.77 |
| s15 | rte | 0.44 | 1.36 |
| s16 | ver | 0.4 | 1.99 |
| s17 | ver | 0.4 | 2.15 |
| s18 | ver | 0.36 | 3.42 |
| s19 | ver | 0.48 | 2.3 |
| s20 | ver | 0.42 | 3.83 |
| s21 | ver | 0.46 | 2.25 |
| s22 | ver | 0.29 | 4.63 |
