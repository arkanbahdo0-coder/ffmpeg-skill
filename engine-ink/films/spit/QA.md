# QS spit – spit.mp4 (20.12.2026 17:46)

| Prüfung | Urteil | Wert | Ziel |
|---|---|---|---|
| check.py youtube-shorts | OK | 0 Fehler, 0 Warnungen | 0 / 0 |
| Länge | FEHLER | 57.79 s | ≥ 61 s |
| Kanten (analyze2) | OK | 21.1 % | ~15 % |
| Schwarz (analyze2) | OK | 0.9 % | < 15 % |
| Detail-Median (detail.py) | OK | 3.19 % (p10 1.64) | ≥ 3 % (Spiers 2,6) |
| dunkle 3-s-Abschnitte (look.py) | OK | keine | keine |
| schwache Shots (Luma < 0,3 / Kanten < 2 %) | WARN | s02( K1.1), s05( K2.0), s15( K1.9), s19( K1.6) | keine |
| Schnitte/min Hook 0–30 s (PySceneDetect) | FEHLER | 28.0 (14 Schnitte) | 15–21 |
| Schnitte/min ab 30 s (PySceneDetect) | FEHLER | 17.3 (8 Schnitte; gesamt 22.8, geplant 23.9) | 10–16 |
| Geräusche als Einsatz gefunden (librosa) | OK | 37/39 | ≥ 85 % |
| leisestes Geräusch relativ zum Mix | OK | -23.7 dB (popXS @ 6.29 s) | > −25 dB |
| Ton im MP4 = mix.wav | OK | Korrelation 0.9997, Zeitstempel ok | > 0,99 |

## Shots
| Shot | Set | Luma | Kanten % |
|---|---|---|---|
| s01 | ba | 0.41 | 4.34 |
| s02 | ba | 0.45 | 1.15 |
| s03 | ba | 0.37 | 3.34 |
| s04 | ba | 0.35 | 3.47 |
| s05 | ba | 0.59 | 1.98 |
| s06 | ba | 0.38 | 3.05 |
| s07 | ba | 0.39 | 4.25 |
| s08 | ba | 0.58 | 2.21 |
| s09 | ba | 0.42 | 5.22 |
| s10 | ba | 0.58 | 2.17 |
| s11 | ba | 0.37 | 3.16 |
| s12 | de | 0.39 | 4.03 |
| s13 | de | 0.4 | 2.14 |
| s14 | de | 0.34 | 2.23 |
| s15 | de | 0.34 | 1.85 |
| s16 | de | 0.39 | 2.45 |
| s17 | ga | 0.31 | 3.16 |
| s18 | ba | 0.4 | 4.14 |
| s19 | ba | 0.49 | 1.58 |
| s20 | ba | 0.38 | 3.44 |
| s21 | ba | 0.46 | 2.05 |
| s22 | of | 0.34 | 2.93 |
| s23 | ba | 0.41 | 4.32 |
| s24 | ba | 0.35 | 2.71 |
