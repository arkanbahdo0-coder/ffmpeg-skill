# The Spike Effect (Vorbild, vom Nutzer hochgeladen 21.12.2026)

Quelle: https://youtube.com/shorts/fRiuArwaa5E, 60,2 s, 720x1280, 30 fps. MP4 bleibt lokal (nicht im Repo).
Kontaktbogen: `sheet_0-60s.jpg` (alle 1,5 s), Transkript: `transcript.txt`, Wortzeiten: `words.json` (faster-whisper small).
Kategorie: (c) Erklärung als Geschichte (Peltzman-Effekt / Risikokompensation), Stadt und Verkehrschef sind erfunden (b1-artig).
Aussagen im Video sind nicht belegt; nur Handwerk wird übernommen, keine Fakten, Figuren, Sets oder Zeilen.

## Messwerte
- 224 Wörter in 60 s = 3,7 Wörter/s (passt zu unserer 1,28x-Stimme).
- Harte Schnitte (ffmpeg scene > 0,25): nur 4 (27,0 / 28,0 / 29,1 / 32,3 s). Alles andere: Kamerafahrt oder Überblendung (Geisterbilder im Bogen bei 40–44 s).
- Untertitel: 1 Wort, weiß, dicke schwarze Kontur, untere Bildmitte.

## Bildsprache -> Anforderungen an engine-ink
| Beobachtet | Umsetzung |
|---|---|
| Echte 3D-Stadt: Ziegel- und Türkis-Häuser mit plastischen Fenstern, Markisen, Schildern, Ampeln, Zebrastreifen, Parkplatz, Hochhäuser hinten | `src/sets/city.js` (4x4 Blöcke, instanzierte Fenster mit Rahmen/Sims/Sturz, Läden, Feuerleitern, Dachaufbauten, Ampeln, Verkehr) |
| Luftbilder schräg von oben (~45°), Kran herunter auf die Figur | `storyboard.py` Fahrt `establish` (3-Punkt-Kurve), `flyover`; `camera.keys` in `main.js` |
| Kamera fährt fast immer; Orte wechseln per Fahrt oder Überblendung | `camera.keys` (Catmull-Rom, ein Ease), `follow` (Mitfahrt), Plan-Werte in `storyboard.py` |
| Figuren flach gezeichnet, aber IN der 3D-Welt: sitzen im Auto hinter echtem Lenkrad, stehen hinter Geländern | Heldenauto mit Innenraum, Lenkrad, Armaturen, aufgehender Fahrertür (Zustand `door`) |
| Harte Sonne, Schlagschatten, blauer Himmel; Nachtstraße mit Laternenlicht und hellen Fenstern | Licht `exterior-sunny` / `@wide` (Schatten über die ganze Stadt), `night-street` mit Laternen-Practicals und beleuchteten Fenstern |
| Mimik trägt das Gefühl (Schweißtropfen, Sonnenbrille), Körper die Handlung | vorhanden (faces/poses); neu: `jump`, `walk.run` |
| Jedes Schlüsselwort hat sein Bild (taxi -> Taxi, zero/one/thirty -> Zähler klappt) | Storyboard-Feld `see` je Beat, Beats an Wortzeiten (`w0`/`w1`) |
| Inserts von Objekten (Lenkrad mit Dorn, Handy 5:47) | Fahrt `insert` |
| Luftperspektive: Ferne heller und blauer | Nebel je Licht in `city.js` |
