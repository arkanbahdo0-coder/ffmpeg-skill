# Blob-Welt Story-Short: Figuren-SPEC

> **Hinweis (20.12.2026):** Figuren-Stil abgelöst. Es gibt nur noch Menschen-Figuren im Nappuccino-Stil, siehe `PLAYBOOK.md` Abschnitt 2a und `engine-ink/characters/dave/README.md`. Dieses Dokument gilt nur noch für Format, Sets, Licht, Kamera und Ablauf.

Gilt zusätzlich zu `styles/ink-stickmen/SPEC.md`. Es ändert sich nur die Figur, alles andere (Format, Länge, Sets, Licht, Kamera, Untertitel, Story-Formel) bleibt wie in der Stickmen-SPEC und im PLAYBOOK.

## Figur
- Flache 2D-Figur mit dicker schwarzer Tusche-Kontur (wie bisher INK `#231a17`), im 3D-Set als Y-Billboard mit Schatten-Silhouette.
- Ein einziger weicher, runder Körper (Blob), kein separater Kopf. Das Gesicht sitzt im oberen Drittel des Körpers.
- Gesicht: große weiße Augen mit kleinen Pupillen und Glanzpunkt, dicke Augenbrauen, einfacher Mund. Alle Gesichtswechsel (neutral, wütend, überrascht, müde, fröhlich) laufen über die Brauen und den Mund.
- Arme und Beine: dünne Stick-Linien wie bisher, gleiche Posen (`POSES` in `character.js`), Laufzyklus mit Knien.
- Körperform leicht quetschbar (Squash and Stretch über `sq`), Blob wackelt beim Auftreten minimal.

## Hauptfigur
- Farbe türkis `#2fb5a6`, gelber Schal `#f2c230` als festes Erkennungsmerkmal. Der Schal bleibt in jedem Video gleich.
- Der Schal ist ein Extra (`extras.scarf`), der in jeder Pose sichtbar bleiben muss.

## Nebenfiguren
- Eigene Farbe pro Figur, je ein Requisit (Hut, Brille, Tasche, Schleife …) als Erkennungsmerkmal.
- Maximal 3 bis 4 Figuren pro Short.
- Farbtipps (zum Unterscheiden): rosa `#f48fb1`, gelb `#ffd24d`, lila `#b388eb`, orange `#ff8a50`.

## Engine-Umsetzung (Aufgabe für den nächsten Chat)
- `engine-ink/src/character.js`: neuer Modus `cast.body === "blob"` in `drawChar`. Kopf-Teil entfällt, Gesicht wird über `drawFace` auf den Körper gesetzt. Bestehende Stickmen laufen unverändert weiter.
- `cast.json`: `"body": "blob"`, `color`, optional `extras.scarf`, `extras.hat`, `extras.glasses`.
- Erst 3 Einzelbilder testen (Hauptfigur in 3 Sets, 3 Mimiken), dann erst den Film bauen.
- Prüfer wie bisher: Kadrier-Check, `tests/geo.mjs`, Kontaktbogen.

## Verboten
- Keine bekannten Figuren, Marken oder Figuren aus Referenz-Shorts nachbauen.

## Zielbild Hauptfigur ab dem nächsten Video (Nutzer, 14.12.2026)

Referenz: `styles/blob-world/hero_target.jpg` (vom Nutzer, „wenn sie so aussehen, wären sie perfekt“). Nur Stilziel, das Bild selbst nie im Video verwenden.
- Figuren als flache 2D-Figuren (Billboard im 3D-Raum) in einer filmisch-realistischen Welt; die Welt bekommt KEINEN Comicfilter mehr, nur die Figuren haben Konturen.
- „Nicht so fett“: schlankere Eiform, oben etwas schmaler als unten, sichtbar höher als breit (Startwert blobW ca. .74–.78 statt .86, im Test messen). Kein Bauch-Ausbeulen durch den Schal.
- Flache Farbe mit weichem Verlauf und kleinem Glanzlicht, Kontur gleichmäßig und dünner als bisher (Startwert ca. 8 statt 13 bei BH 640, im Test anpassen).
- Große weiße Augen mit Pupillen und dicken, schrägen Augenbrauen als Hauptträger der Gefühle; kleiner Mund.
- Schal gelb mit Knoten und einem hängenden Ende; Arme/Beine schwarze Striche, Hände als Kugeln, Füße als runde schwarze Schuhe; Pose mit Hand in der Hüfte möglich.
- Nebenfiguren und Komparsen im selben Bauprinzip, andere Farben/Requisiten.
- Test vor der Produktion: Hauptfigur in 3 Posen neben hero_target.jpg rendern, mir zeigen, Seitenverhältnis Körper und Konturstärke notieren.

## 3D-Toon-Blob statt flachem Billboard (Nutzer-Beobachtung + Prototyp 14.12.2026)
Nutzer: In den Vorbild-Shorts wirken die Figuren 2D, werden aber 3D, sobald sie auf die Kamera zu oder von ihr weg laufen. Ein flaches Billboard kann sich nicht drehen; deshalb Figuren als echte 3D-Körper, die wie 2D aussehen.
Prototyp `engine-ink/tests/hybrid/blob3d.html` (Aufruf: `cd engine-ink/tests/hybrid && ln -sfn ../../node_modules nm && node shot_blob3d.mjs`), getestet in Vorder-, 3/4- und Rückansicht:
- Körper: LatheGeometry-Eiform (oben schmaler), MeshToonMaterial mit 3-stufigem Gradient (harte Cartoon-Schattierung), Kontur als „inverted hull“ (Kopie, BackSide, Faktor 1,035, Tintenfarbe).
- Gesicht: Canvas-Textur (Augen, schräge Brauen, Mund) auf einem Zylinderausschnitt vor dem Körper → dreht sich mit dem Körper, in 3/4 läuft das Auge über die Silhouette wie im Cartoon; Rückansicht ohne Gesicht.
- Schal als Torus + hängendes Ende, Strich-Arme/-Beine als dünne Zylinder, Hände Kugeln, Schuhe abgeflachte Kugeln; echte weiche Schatten (PCFSoft).
- Schwächen (offen): Körperfarbe nach Tonemapping dunkler als #2fb5a6 (kompensieren oder toneMapped=false prüfen), Gesichtsdecal am Rand leicht unscharf, Arme in Rückansicht steif, Himmel noch weiß (Sky-Werte einstellen), Kontur am Schal fehlt.
Entscheidung: Ab dem nächsten Video Haupt- und Nebenfiguren als 3D-Toon-Blob nach diesem Prototyp und hero_target.jpg; flache Billboards nur noch für ferne Komparsen.
