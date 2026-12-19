# QS emu-war – emu-war.mp4 (19.12.2026 10:13)

| Prüfung | Urteil | Wert | Ziel |
|---|---|---|---|
| check.py youtube-shorts | OK | 0 Fehler, 0 Warnungen | 0 / 0 |
| Länge | OK | 64.64 s | ≥ 61 s |
| Kanten (analyze2) | FEHLER | 11.2 % | ~15 % |
| Schwarz (analyze2) | OK | 0.4 % | < 15 % |
| Detail-Median (detail.py) | OK | 4.67 % (p10 0.76) | ≥ 3 % (Spiers 2,6) |
| dunkle 3-s-Abschnitte (look.py) | OK | keine | keine |
| schwache Shots (Luma < 0,3 / Kanten < 2 %) | WARN | s11( K0.6), s14( K0.7), s16( K0.8), s18( K1.1), s21( K1.9), s22( K0.8), s31( K0.6), s32( K0.8), s33( K0.8), s34( K1.9), s37(L0.26) | keine |
| Schnitte/min Hook 0–30 s (PySceneDetect) | FEHLER | 40.0 (20 Schnitte) | 15–21 |
| Schnitte/min ab 30 s (PySceneDetect) | FEHLER | 29.4 (17 Schnitte; gesamt 34.3, geplant 34.3) | 10–16 |
| Geräusche als Einsatz gefunden (librosa) | OK | 37/42 | ≥ 85 % |
| leisestes Geräusch relativ zum Mix | FEHLER | -35.8 dB (brass @ 52.03 s) | > −25 dB |
| Ton im MP4 = mix.wav | OK | Korrelation 0.9996, Zeitstempel ok | > 0,99 |
| geo.mjs (jedes 15. Bild) | OK | keine Befunde | keine (Wand-Hinterkamera im Bild unsichtbar) |

## Shots
| Shot | Set | Luma | Kanten % |
|---|---|---|---|
| s01 | wb | 0.45 | 5.98 |
| s02 | wb | 0.47 | 3.81 |
| s03 | wb | 0.48 | 6.3 |
| s04 | wb | 0.45 | 5.73 |
| s05 | dk | 0.46 | 5.65 |
| s06 | wb | 0.54 | 8.88 |
| s07 | wb | 0.51 | 8.66 |
| s08 | wb | 0.47 | 6.45 |
| s09 | ch | 0.47 | 2.42 |
| s10 | wb | 0.32 | 5.81 |
| s11 | dk | 0.55 | 0.64 |
| s12 | wb | 0.53 | 6.43 |
| s13 | wb | 0.54 | 7.39 |
| s14 | dk | 0.54 | 0.7 |
| s15 | dm | 0.52 | 3.03 |
| s16 | dk | 0.49 | 0.81 |
| s17 | dm | 0.46 | 2.51 |
| s18 | ch | 0.45 | 1.11 |
| s19 | ch | 0.51 | 3.44 |
| s20 | wb | 0.48 | 5.76 |
| s21 | ch | 0.43 | 1.89 |
| s22 | dk | 0.47 | 0.76 |
| s23 | dk | 0.54 | 2.06 |
| s24 | ch | 0.47 | 2.09 |
| s25 | wb | 0.49 | 6.82 |
| s26 | wb | 0.48 | 4.48 |
| s27 | wb | 0.45 | 6.97 |
| s28 | wb | 0.47 | 6.12 |
| s29 | wb | 0.45 | 21.69 |
| s30 | wb | 0.48 | 2.35 |
| s31 | dk | 0.37 | 0.58 |
| s32 | dk | 0.63 | 0.8 |
| s33 | dk | 0.4 | 0.82 |
| s34 | ch | 0.51 | 1.88 |
| s35 | wb | 0.49 | 5.72 |
| s36 | wb | 0.48 | 4.78 |
| s37 | dk | 0.26 | 2.26 |
| s38 | wb | 0.45 | 5.94 |
