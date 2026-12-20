# QS nappuccino – nappuccino.mp4 (20.12.2026 14:52)

| Prüfung | Urteil | Wert | Ziel |
|---|---|---|---|
| check.py youtube-shorts | OK | 0 Fehler, 0 Warnungen | 0 / 0 |
| Länge | FEHLER | 51.40 s | ≥ 61 s |
| Kanten (analyze2) | FEHLER | 12.3 % | ~15 % |
| Schwarz (analyze2) | OK | 0.4 % | < 15 % |
| Detail-Median (detail.py) | FEHLER | 1.78 % (p10 1.20) | ≥ 3 % (Spiers 2,6) |
| dunkle 3-s-Abschnitte (look.py) | OK | keine | keine |
| schwache Shots (Luma < 0,3 / Kanten < 2 %) | WARN | s02( K1.5), s04( K1.8), s07( K1.7), s08( K1.4), s09( K1.2), s10( K1.5), s11( K1.5), s12( K2.0), s13( K1.2) | keine |
| Schnitte/min Hook 0–30 s (PySceneDetect) | OK | 16.0 (8 Schnitte) | 15–21 |
| Schnitte/min ab 30 s (PySceneDetect) | OK | 14.0 (5 Schnitte; gesamt 15.2, geplant 15.2) | 10–16 |
| Geräusche als Einsatz gefunden (librosa) | OK | 40/40 | ≥ 85 % |
| leisestes Geräusch relativ zum Mix | OK | -24.8 dB (applause @ 41.18 s) | > −25 dB |
| Ton im MP4 = mix.wav | OK | Korrelation 0.9997, Zeitstempel ok | > 0,99 |

## Shots
| Shot | Set | Luma | Kanten % |
|---|---|---|---|
| s01 | of | 0.36 | 2.95 |
| s02 | of | 0.37 | 1.49 |
| s03 | lo | 0.45 | 2.01 |
| s04 | lo | 0.36 | 1.84 |
| s05 | of | 0.33 | 2.25 |
| s06 | lb | 0.46 | 2.09 |
| s07 | lb | 0.45 | 1.68 |
| s08 | lb | 0.42 | 1.35 |
| s09 | sc | 0.31 | 1.18 |
| s10 | sc | 0.31 | 1.49 |
| s11 | lo | 0.3 | 1.52 |
| s12 | lb | 0.39 | 1.99 |
| s13 | rs | 0.33 | 1.17 |
| s14 | of | 0.37 | 2.71 |
