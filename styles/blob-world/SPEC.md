# Blob-Welt Story-Short: Figuren-SPEC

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
