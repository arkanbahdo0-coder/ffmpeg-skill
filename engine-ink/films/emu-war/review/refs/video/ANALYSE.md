# Analyse: zwei Vorbilder vom Nutzer (hochgeladen 19.12.2026)

Quellen dieser Analyse: Transkripte (faster-whisper small, vollständig), Kontaktbögen (ein Bild alle 1,5 s, `sheets/`), Gemini-Shotlisten (`*_gemini.json`, Prompt aus `../../cmp/run.py`), eigene Zählung mit OpenCV (nur Kontrolle). Die MP4s liegen lokal in diesem Ordner und sind nicht im Repo.

## 1. The Samurai Who Can Cut Everything (47,9 s, Format: Erklärung)

**Transkript** (`samurai_transcript.txt`): Hook „This samurai could cut anything in one try.“ Dann drei Fehlversuche mit Schmiede („sharpened… Stuck again… Stuck even deeper… They made it heavier.“), Wendung „Gus had been watching the samurai's hands. Not his sword.“, Erklärung mit Schema („a straight hit only presses the edge in… a sliding edge cuts with far less force“).

**Bilder** (Kontaktbogen):
- 0–4,5 s: Dorf, Samurai im Kampf-Pose, Ausgangsszene mit Zuschauern. Kamera statisch, weit.
- 4,5–21 s: Schmiede-Montage. Jede Station eine Einstellung, Zuschauer im Hintergrund, Ofen, Amboss. Immer ein Requisit, das die Zeitangabe trägt („seven days“, „again“, „heavier“).
- 22–27 s: Schwertwechsel. Schnitt auf Hände (Nahaufnahme), dann Samurai.
- 28–37 s: Bambus-Test. Aufnahme wie im Kampf, Zuschauer reagieren.
- 33–47 s: Schema-Einstellungen: Klinge, Pfeil (rot/grün), Bambus-Querschnitt, Ziehbewegung. Hier liegt die Erklärung, mit Zeitlupe-artigen Momenten.
- 45–48 s: Schluss mit Bambusstücken am Boden, Zuschauer.

**Gemini**: 12 Shots, 10 statisch, 2 Tracking. Keine Schwenks, Schnitt meist hart.

**Warum es funktioniert (aus Bild und Ton):**
- Ein Requisit pro Einstellung, das das Wort im Ton trägt.
- Untertitel zeigen genau das Wort, das gerade gesprochen wird, in der Bildmitte.
- Das Schema kommt erst, nachdem die Geschichte fertig erzählt ist.
- Ruhige Kamera; Bewegung kommt aus den Figuren.

## 2. The Man Who Painted His Gold Grey (63,0 s, Format: Story mit Pointen)

**Transkript** (`gold-grey_transcript.txt`): Refrain „Real money needs a real safe.“ (bei 13 s und bei 22 s), Schleife am Ende „Real money needs a real barbecue.“ Pointen: „Medium rare?“, „Follow the shiny.“, „It takes so long they get hungry.“, „the sunglasses“.

**Bilder** (Kontaktbogen):
- Jeder Satz ein Bild mit Pointe: Gold-Barren wird grau gesprüht, Grill aus Gold, Pool, Sonnenbrille fällt ins Wasser.
- Steigerung mit Requisiten im Bild: Safe, dann größerer Safe („as big as a fridge“, „as big as a car“), dann Tresor.
- Mitte: Kran hebt den Tresor aus dem Dach. Einstellungen wechseln schnell zwischen Kran, Tresor, Figuren.
- Ende: Ziegel, Morgen, Haus ohne Dach. Schleife über den Refrain.
- Kamera: wechselnd Totale, Schwenk, Zoom-Punch (z. B. bei „money“), Drohnenaufsicht.

**Gemini**: 29 Shots, 14 statisch, 5 Push, 4 Tracking, 2 schnelle Pushes. Schnitt auf jeder Pointe.

**Warum es funktioniert:**
- Jeder Satz hat genau ein sichtbares Bild, das ihn erklärt oder widerlegt.
- Der Refrain kehrt wieder, mit einem Wort geändert („safe“ → „barbecue“).
- Die Figur (Mann mit gelbem Gesicht und Schal) bleibt ruhig, die Pointe kommt aus der Umgebung.
- Schnitt auf dem Pointenwort.

## Vergleich mit unserem Emu War

| | Samurai | Gold-Grey | Emu War |
|---|---|---|---|
| Format | Erklärung | Story mit Pointen | Story mit Pointen |
| Länge | 47,9 s | 63,0 s | 64,6 s |
| Shots (Gemini) | 12 | 29 | 36 |
| Schnitte/min | ca. 15 | ca. 28 | ca. 33 |
| Kamera | ruhig, Tracking bei Aktion | Pushes, Tracking, Zoom-Punch | überwiegend statisch |
| Untertitel | 2–5 Wörter, Mitte | 1 Wort, unten | 1–4 Wörter, Mitte |

**Hauptunterschied zu Emu War:** Gold-Grey hat mehr Kamerabewegung innerhalb der Shots. Emu War hat dieselbe Schnittrate, aber fast alles steht still.

## Regeln, die daraus folgen (für die nächsten Chats)
- Jeder Satz braucht ein sichtbares Bild, das ihn trägt.
- Ein Requisit trägt jedes Zahlen- oder Zeitwort (Zähler, Kalender, Summe).
- Refrain mit einem geänderten Wort als Schleife am Ende.
- Kamera-Bewegung im Shot: Push, Tracking oder Zoom-Punch auf dem Pointenwort; Totalen dürfen still sein.
- Untertitel: genau das Wort, das gesprochen wird.

## Grenzen dieser Analyse
- Kontaktbogen: ein Bild alle 1,5 s. Kurze Einstellungen unter 1,5 s können fehlen. Gemini-Zählung ist die Hauptquelle für Schnitte.
- Meine eigene Schnitterkennung (Histogramm) fand bei Samurai nur 3 Schnitte; das ist unzuverlässig bei Schnitten zwischen ähnlichen Farben. Für Zahlen daher die Gemini-Zählung nehmen.
- Keine Ton-Analyse über das Transkript hinaus (keine Musik- oder Geräuschliste).
