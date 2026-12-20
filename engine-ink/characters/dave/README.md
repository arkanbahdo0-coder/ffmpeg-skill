# Hauptfigur Dave und der Menschen-Stil (verbindlich ab 20.12.2026)

Alle Figuren sind ab jetzt Menschen in diesem Stil. Dave ist die Hauptfigur und das Maß für alle anderen.
Erster Film damit: `engine-ink/films/nappuccino/` (vom Nutzer als bisher bestes Video bewertet).

## Vorlagen des Nutzers (`ref/`)
KI-generiert (ChatGPT), vom Nutzer geliefert. Vermerk in `CREDITS.json` jedes Films.
- `design_sheet_1.png`: Mit/ohne Beanie (vorn, seitlich, hinten), 16 Gesichter, Posen, Farbpalette.
- `design_sheet_2_poses.png`: Hauptmodelle, Gehzyklus, Sprech-Animation, Arm-Posen, weitere Gesichter.
- `reference_pose.png`: Dave groß, Hand an der Hüfte, Zeigefinger. Wichtigste Proportions-Vorlage.
- `shoe_sheet.png`: Sneaker aus allen Ansichten (vorn, seitlich, hinten, oben, Sohle, 3/4, Laufpose).
- `ref_front.png`, `ref_expr.png`: Ausschnitte aus Sheet 1 (Vorderansicht, Gesichter) für Vergleiche.

## Stand der Engine (`renders/`)
- `compare_ref_vs_engine.jpg`: links Vorlage, rechts Engine (Endstand).
- `dave_large.jpg`: Dave groß aus `tests/human_cmp.html`.
- `pose_sheet.jpg`: alle Posen und Gesichter aus `tests/humans.html`.
- `shoes_closeup.jpg`: Schuhe in der freigegebenen Größe.
- `cast_nappuccino.jpg`: alle Figuren des Films nebeneinander (Dave, Forscher r1, Forscherin r2). Zeigt, wie Nebenfiguren über `cast.json` entstehen (andere Haare, Haut, Kleidung, gleicher Körper).

Alle Renders am 20.12.2026 aus dem aktuellen Code neu erzeugt (Stand des fertigen Films).

Neu erzeugen:
```
/opt/node24/bin/node tests/page.mjs tests/human_cmp.html out.png
/opt/node24/bin/node tests/page.mjs tests/humans.html out.jpg
/opt/node24/bin/node tests/page.mjs "tests/human_cast.html?film=nappuccino" out.jpg   # Lineup eines Films
```

## Code
- `src/human.js` (`drawHuman`): Figur als 2D-Canvas-Billboard. Konstanten oben (`HIP`, `SHO`, `HEADC`, `RX`, `RY`, `SOCK`, `ARMSCALE`).
- `src/character.js`: `POSES` (u. a. stand, wave, give, raise, holdUp, crossArms, shrugPalms, thinkChin, drink, thumbsUp, scratch, peace, present, pointYou, pointUp), Props (`mug` = rote Tasse).
- Aktiv mit `"body": "human"` in `cast.json`. Beispiel `films/nappuccino/cast.json`:
  - `color` (Shirt), `pants`, `skin`, `hat: {type: "beanie", color}`, `hair: {style: "messy"|"short"|"long", color}`, `extras: {glasses: true}`.
- `main.js`: Actor-Schlüssel `bob:[{at,dy,tilt,frames}]` für Zusammensacken und Kippen.

## Was der Nutzer festgelegt hat (nicht zurückbauen)
**Stand vom 20.12.2026 (Commit 83d1dacf) ist vom Nutzer freigegeben: „Perfekt, so lassen.“ Das Aussehen nicht mehr ändern, außer der Nutzer verlangt es.**

- Look so nah wie möglich an `reference_pose.png`: runder Kopf ohne Nase, große Augen dicht beieinander mit dickem Oberlid, Beanie tief und breit mit Rippen, Haarbüschel seitlich unter der Mütze.
- Torso schmal, abfallende Schultern, leichte Taille (der Nutzer wollte ihn „leicht dünner wie in der Vorlage“).
- Arme dick, große Hände.
- **Keine sichtbaren Gelenke** (Nutzer, 20.12.2026): keine Ellbogen-Kreise, keine Knie-Scheiben. Weicht hier bewusst vom Design-Sheet ab.
- **Knie im Stand gerade.** Nur beim Laufen und Sitzen gebeugt (immer gebeugt sah „goofy“ aus).
- **Schuhe** nach `shoe_sheet.png`: klobige Sneaker, runde Kappe außen, Sohlenkante mit grauer Linie, kleine Zunge, Schaftöffnung grau, weiße Socke mit grauem Bündchen. Größe: nach dem letzten Wunsch etwa 14 % kleiner als die erste Fassung („gut, aber leicht kleiner“). So lassen.
- Hosensaum gerade, Hautstreifen am Knöchel sichtbar.

## Bekannte Grenzen
- Linien gleich dick; im Original schwankt die Pinselstärke.
- Kein echtes Seiten- oder Rückenprofil; Figur schaut immer zur Kamera, beim Laufen nur Halbprofil.
- Gehzyklus noch etwas steif.
