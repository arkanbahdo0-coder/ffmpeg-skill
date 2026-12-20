# Messwerte der Vorbilder (20.12.2026)
MP4 vom Nutzer hochgeladen, lokal unter `/mnt/project-files/vorbilder/` (nicht im Repo).
Gemessen mit `tools/analyze2.py`, style-short `detail.py`, ffmpeg `scene>0.3`, OpenCV HSV (1 Bild/s).

| | Gold-Grey | Samurai |
|---|---|---|
| Datei | 720×1280, 63,5 s | 1080×1920, 47,8 s |
| Kanten (analyze2) | 11,6 % | 20,9 % |
| Detail-Median (detail.py) | 2,51 % | 5,34 % |
| Schwarz | 1,2 % | 0,1 % |
| Sättigung (HSV, 0–1) | 0,56 | 0,40 |
| Helligkeit (HSV, 0–1) | 0,57 | 0,54 |
| Kontrast (analyze2) | 53,5 | 47,0 |
| Bewegung Median (analyze2) | 3,6 | 4,3 |
| harte Schnitte (scene>0,3) | 2 (Übergänge meist über Bewegung; Gemini: ca. 29 Shots) | 13 (Gemini: ca. 12 Shots) |

Hinweis: Die Auflösungen sind gegenüber der Angabe des Nutzers vertauscht (Gold-Grey ist 720×1280, Samurai 1080×1920).
Zielwerte für unsere Stills und Renders: Kanten ≥ 15 % (zwischen beiden), Detail ≥ 3 %, Sättigung ≥ 0,45.
