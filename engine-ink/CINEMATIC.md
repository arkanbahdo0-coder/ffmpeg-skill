# Kino-Upgrade (21.12.2026): Stadt, Kamerafahrten, Storyboard

Ziel: Shorts mit Dave so inszeniert wie das Vorbild „The Spike Effect“ (Analyse: `films/emu-war/review/refs/video/spike-effect/ANALYSE.md`):
echte 3D-Welt, Kamera fliegt statt zu schneiden, Figur handelt in der Welt (Auto, Tür, Lenkrad). Daves Aussehen ist unverändert (`characters/dave/README.md`).
Demo: `films/city-cine/` (18 s, ohne Stimme): Kranflug über die Stadt, Mitfahrt beim Rennen, Sprung in Untersicht, Orbit mit aufgehender Autotür,
Dave hinter dem Lenkrad durch die Frontscheibe, Abfahrt mit Kran in die Totale, Nacht unter der Laterne.

## Neu in der Engine
| Teil | Datei | Was |
|---|---|---|
| Stadt-Set | `src/sets/city.js` (`type: "city"`, `opts.night`) | 4x4 Blöcke, Häuser mit plastischen Fenstern (Rahmen, Glas, Sims, Sturz, instanziert), Läden mit Markise und Schild, Feuerleitern, Dachaufbauten, Hochhäuser hinten, Ampeln (`signal`), Laternen, Bäume, Bänke, geparkte Autos, Verkehr, Heldenauto |
| Heldenauto | `city.js` `heroCar` | Innenraum (Sitze, Lenkrad, leuchtende Armaturen), Fahrertür links (-z) mit Scharnier: Zustand `door` 0..1; `heroX/heroZ/heroYaw`, Räder drehen mit `heroX`, `heroCar:false` blendet aus. Fahrersitz: Auto-Mitte + (-0,05, -0,42), Figur `sit:true`, `pos.y` 0,2, `scale` 0,9. Fahren: `sitDir:0` (frontal sitzend), `grip:"wheel"` (Fäuste folgen den 3D-Griffpunkten am Lenkrad, auch beim Lenken über Zustand `steer`), `belt:true` (Sicherheitsgurt) |
| Licht | `city.js` lighting | `exterior-sunny` (Straße, scharfe Schatten), `exterior-sunny@wide` (Luftbild, Schatten über die ganze Stadt), `golden-hour`, `night-street` (Laternen-Practicals, helle Fenster mit `opts.night`); Nebel je Licht = Luftperspektive |
| Kamera-Kurve | `main.js` `camera.keys:[{pos,look,fov,at?}]` | Catmull-Rom durch alle Punkte, ein Ease über den Shot; ohne `at` gleichmäßige Geschwindigkeit nach Weglänge |
| Mitfahrt | `main.js` `camera.follow:{actor,lag,k,lookK}` | Kamera und Blick folgen der Laufbewegung einer Figur |
| Erschütterung | `main.js` `camera.shake:[{at,amp,dur}]` | abklingend, auf dem Schlüsselwort (mit Impact-Geräusch) |
| Kamera-Schutz | `set.camSafe(p,l)` (city) | Kamera in einem Häuserblock rückt zum Blickpunkt heraus, Warnung `camera inside geometry` im Render-Log. Log immer prüfen: ein Treffer heißt Einstellung umbauen |
| Sprung | Actor `jump:[{at,h,dur}]` | Ausholen (Stauchen), Parabel (gestreckt), Landung (Stauchen, Nachfedern) |
| Rennen | Actor `walk.run:true` | längere Schritte, Vorlage, Hüpfen |
| Fernsicht | `set.far` | Kamera-Fernebene je Set (Stadt 900 m) für Luftbilder |
| Licht-Optionen | `lights.js` `dist`, `far`, `mapSize` | Schattenkamera für große Sets |
| Verkehr | `city.js` | Autos verschwinden statt durch die Linse zu fahren |

## Storyboard statt Koordinaten (`storyboard.py`)
`python3 storyboard.py films/<slug>/storyboard.json` schreibt `film.json` und druckt die Planwerte (Schnitte/min, Shot-Median, Anteil bewegter Kamera, Regel 26/28/29).
Ein Beat = ein Story-Moment: `see` (was man sieht), `set`, `light`, `move` (Fahrt), `subject` (Blickziel), `size`, `angle`, Aktion der Figuren.
Beats an Wortzeiten: `w0`/`w1` (Wort-Index) statt `t0`/`t1`, `words` = Wortzeiten-Datei.
Fahrten: `establish` (Kran/Drohne herunter), `flyover`, `pushIn`, `pullOut`, `orbit`, `lowAngle`, `highAngle`, `track` (seitliche Mitfahrt, `follow`), `insert`, `still`, `raw` (eigene `camera`).
`angle` = Richtung von der Figur zur Kamera in Grad (0 = +z, 180 = -z). In der Stadt: Figuren auf dem Gehweg Süd (z 6..10) von der Straße aus filmen (`angle` 160–220), sonst steht die Kamera im Haus.

## Ablauf für einen Film mit dem Upgrade
1. Skript, Stimme, Wortzeiten wie bisher (NEXT-CHAT-PROMPT, Schritte 1–6).
2. `storyboard.json`: jeder Satz mit sichtbarer Handlung (`see`), Kamera als Fahrt; `python3 storyboard.py …` bis die Planwerte im Band liegen.
3. Stills je Beat: `node tests/stills.mjs <slug> out.jpg <frames> 5` ansehen (Kamera im Haus? Figur verdeckt? Requisit durch die Linse?).
4. Render in 4 Teilen (`render.mjs`), Log auf `camera inside` prüfen, Kontaktbogen im Halbsekunden-Raster ansehen.
5. Ton: `audio/score_tone.js` (Tone.js) + `audio/mix.py` (sfx-kit auf jedem Ereignis, −14 LUFS), Encode.

## Grenzen (ehrlich)
- Figuren bleiben 2D-Billboards wie im Vorbild. Wenn sie sitzen, ragen die Beine nach vorn in Geometrie: Kamera so stellen, dass Beine verdeckt sind oder außerhalb des Bilds liegen.
- Die Stadt ist ein Set-Typ. Fabrik, Labor, Landschaft usw. brauchen eigene Sets nach demselben Muster (Instanzen, `camSafe`, Licht mit `dist`/`far`).
- Rechenzeit ohne GPU (SwiftShader): Stadt ≈ 2–3 s pro Frame, 18 s Film ≈ 8 min auf 4 Prozessen.
- Keine Geräusche für Motor und Verkehr im sfx-kit; Stadtrauschen kommt aus Tone.js (braunes Rauschen).
