# QS train-seat – train-seat.mp4 (20.12.2026 21:04)

| Prüfung | Urteil | Wert | Ziel |
|---|---|---|---|
| check.py youtube-shorts | OK | 0 Fehler, 0 Warnungen | 0 / 0 |
| Länge | FEHLER | 58.09 s | ≥ 61 s |
| Kanten (analyze2) | OK | 19.9 % | ~15 % |
| Schwarz (analyze2) | OK | 0.6 % | < 15 % |
| Detail-Median (detail.py) | FEHLER | 2.83 % (p10 1.33) | ≥ 3 % (Spiers 2,6) |
| dunkle 3-s-Abschnitte (look.py) | OK | keine | keine |
| schwache Shots (Luma < 0,3 / Kanten < 2 %) | WARN | s05( K1.8), s07(L0.25 K0.9), s08(L0.26 K1.3), s11(L0.26 K1.9), s12( K1.9), s13( K1.3), s14( K1.9), s18( K1.9) | keine |
| Schnitte/min Hook 0–30 s (PySceneDetect) | OK | 20.0 (10 Schnitte) | 15–21 |
| Schnitte/min ab 30 s (PySceneDetect) | FEHLER | 21.4 (10 Schnitte; gesamt 20.7, geplant 20.7) | 10–16 |
| Geräusche als Einsatz gefunden (librosa) | OK | 39/41 | ≥ 85 % |
| leisestes Geräusch relativ zum Mix | OK | -23.4 dB (popS @ 35.01 s) | > −25 dB |
| Ton im MP4 = mix.wav | OK | Korrelation 0.9996, Zeitstempel ok | > 0,99 |

## Shots
| Shot | Set | Luma | Kanten % |
|---|---|---|---|
| s01 | pl | 0.39 | 3.37 |
| s02 | tc | 0.39 | 2.93 |
| s03 | tc | 0.36 | 2.95 |
| s04 | pl | 0.37 | 2.93 |
| s05 | tc | 0.36 | 1.78 |
| s06 | pl | 0.38 | 2.04 |
| s07 | tn | 0.25 | 0.9 |
| s08 | tn | 0.26 | 1.32 |
| s09 | tc | 0.36 | 3.45 |
| s10 | pl | 0.46 | 2.54 |
| s11 | pl | 0.26 | 1.87 |
| s12 | pl | 0.4 | 1.95 |
| s13 | lm | 0.48 | 1.3 |
| s14 | es | 0.45 | 1.91 |
| s15 | tc | 0.32 | 2.54 |
| s16 | pl | 0.41 | 3.69 |
| s17 | es | 0.46 | 4.3 |
| s18 | es | 0.47 | 1.89 |
| s19 | pl | 0.41 | 2.8 |
| s20 | tc | 0.38 | 3.53 |
| s21 | pl | 0.38 | 2.95 |
