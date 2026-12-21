# QS dutch-reach – dutch-reach.mp4 (21.12.2026 12:47)

| Prüfung | Urteil | Wert | Ziel |
|---|---|---|---|
| check.py youtube-shorts | OK | 0 Fehler, 0 Warnungen | 0 / 0 |
| Länge | OK | 69.80 s | ≥ 61 s |
| Kanten (analyze2) | FEHLER | 11.5 % | ~15 % |
| Schwarz (analyze2) | OK | 0.0 % | < 15 % |
| Detail-Median (detail.py) | FEHLER | 1.95 % (p10 1.05) | ≥ 3 % (Spiers 2,6) |
| dunkle 3-s-Abschnitte (look.py) | OK | keine | keine |
| schwache Shots (Luma < 0,3 / Kanten < 2 %) | WARN | b01b( K0.9), b03(L0.28), b06(L0.23 K1.7), b08( K1.3), b09(L0.23 K1.8), b12(L0.28), b13( K1.9), b14( K1.4), b15( K1.4), b17( K1.1), b18( K1.9), b20( K2.0), b21( K2.0), b23( K1.3), b24( K1.8), b25( K1.8), b26( K1.4), b27(L0.28), b28( K1.3), b29(L0.28), b30( K1.0), b31(L0.29) | keine |
| Schnitte/min Hook 0–30 s (PySceneDetect) | FEHLER | 26.0 (13 Schnitte) | 15–21 |
| Schnitte/min ab 30 s (PySceneDetect) | FEHLER | 19.6 (13 Schnitte; gesamt 22.3, geplant 26.6) | 10–16 |
| Geräusche als Einsatz gefunden (librosa) | OK | 59/59 | ≥ 85 % |
| leisestes Geräusch relativ zum Mix | OK | -24.4 dB (hitM @ 21.89 s) | > −25 dB |
| Ton im MP4 = mix.wav | OK | Korrelation 0.9997, Zeitstempel ok | > 0,99 |

## Shots
| Shot | Set | Luma | Kanten % |
|---|---|---|---|
| b01 | c | 0.32 | 3.23 |
| b01b | c | 0.49 | 0.9 |
| b02 | c | 0.52 | 2.65 |
| b03 | c | 0.28 | 2.33 |
| b04 | c | 0.32 | 2.4 |
| b05 | c | 0.38 | 2.55 |
| b06 | c | 0.23 | 1.73 |
| b07 | c | 0.33 | 2.43 |
| b08 | c | 0.44 | 1.31 |
| b09 | c | 0.23 | 1.81 |
| b10 | c | 0.43 | 6.68 |
| b11 | c | 0.3 | 2.88 |
| b12 | c | 0.28 | 2.13 |
| b13 | c | 0.3 | 1.86 |
| b14 | c | 0.34 | 1.41 |
| b15 | c | 0.31 | 1.41 |
| b16 | c | 0.33 | 3.51 |
| b17 | c | 0.3 | 1.09 |
| b18 | c | 0.33 | 1.93 |
| b19 | c | 0.44 | 2.14 |
| b20 | c | 0.47 | 1.97 |
| b21 | c | 0.31 | 1.96 |
| b22 | c | 0.38 | 2.04 |
| b23 | c | 0.32 | 1.34 |
| b24 | c | 0.41 | 1.76 |
| b25 | c | 0.41 | 1.8 |
| b26 | c | 0.45 | 1.38 |
| b27 | c | 0.28 | 2.23 |
| b28 | c | 0.46 | 1.28 |
| b29 | c | 0.28 | 2.15 |
| b30 | c | 0.35 | 1.03 |
| b31 | cn | 0.29 | 3.23 |
