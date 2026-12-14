# QS havasu – havasu.mp4 (14.12.2026 11:18)

| Prüfung | Urteil | Wert | Ziel |
|---|---|---|---|
| check.py youtube-shorts | OK | 0 Fehler, 0 Warnungen | 0 / 0 |
| Länge | OK | 64.72 s | ≥ 61 s |
| Kanten (analyze2) | OK | 15.4 % | ~15 % |
| Schwarz (analyze2) | OK | 7.8 % | < 15 % |
| Detail-Median (detail.py) | OK | 3.90 % (p10 1.97) | ≥ 3 % (Spiers 2,6) |
| dunkle 3-s-Abschnitte (look.py) | FEHLER | 12-15s, 24-27s | keine |
| schwache Shots (Luma < 0,3 / Kanten < 2 %) | WARN | s05(L0.18 K1.9), s07(L0.26), s08(L0.18 K2.0), s10(L0.26), s15( K1.7), s20(L0.29) | keine |
| Schnitte/min (PySceneDetect) | OK | 15.8 (geplant 17.6) | 15–21 (Spiers ~28) |
| Geräusche als Einsatz gefunden (librosa) | OK | 38/41 | ≥ 85 % |
| leisestes Geräusch relativ zum Mix | FEHLER | -57.6 dB (tick @ 23.8 s) | > −25 dB |
| Ton im MP4 = mix.wav | FEHLER | Korrelation 0.9995, Zeitstempel FALSCHE REIHENFOLGE | > 0,99 |
| geo.mjs (jedes 15. Bild) | WARN | s06 Kamera in Wand/außerhalb: 10× (Frames 525–660); s20 mcc Kopf verdeckt von RoundedBoxGeometry: 5× (Frames 1875–1935); s20 mayor Kopf verdeckt von RoundedBoxGeometry: 5× (Frames 1875–1935) | keine (Wand-Hinterkamera im Bild unsichtbar) |

## Shots
| Shot | Set | Luma | Kanten % |
|---|---|---|---|
| s01 | havasu | 0.63 | 5.33 |
| s02 | havasu | 0.57 | 10.09 |
| s03 | thames | 0.45 | 8.42 |
| s04 | thames | 0.42 | 5.64 |
| s05 | council | 0.18 | 1.85 |
| s06 | tycoon | 0.38 | 2.3 |
| s07 | council | 0.26 | 2.72 |
| s08 | council | 0.18 | 1.98 |
| s09 | tycoon | 0.37 | 3.84 |
| s10 | thames | 0.26 | 2.6 |
| s11 | thames | 0.39 | 3.91 |
| s12 | canal | 0.52 | 9.84 |
| s13 | road | 0.44 | 3.28 |
| s14 | havasu | 0.57 | 8.58 |
| s15 | havasu | 0.36 | 1.74 |
| s16 | havasu | 0.51 | 5.52 |
| s17 | havasu | 0.62 | 10.26 |
| s18 | havasu | 0.66 | 8.86 |
| s19 | havasu | 0.46 | 2.49 |
| s20 | havasu | 0.29 | 5.65 |
