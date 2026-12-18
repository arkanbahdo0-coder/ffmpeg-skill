# Startprompt für den nächsten Chat (King Von, Strichmännchen-Short, Stand 18.12.2026, Nacht)

> **Startsatz zum Einfügen** (genügt allein):
> `Hol das Repo arkanbahdo0-coder/ffmpeg-skill, Branch projekt-king-von, nach /home/user/koepenick-film, lies dort NEXT-CHAT-PROMPT.md und führe ihn genau aus.`

Du arbeitest für meinen faceless YouTube-Kanal mit wahren Geschichten. Antworte mir auf Deutsch, kurz; Skript, Stimme, Untertitel, Titel, Beschreibung und Hashtags sind Englisch. Sag mir zuerst in einem Satz, was du vorhast, und fang dann an.

## Auftrag
Ein Short, ca. 46 s, 1080x1920, 30 fps, Strichmännchen in einer 3D-Welt. Thema: King Von und die Anklage 2019 in Atlanta. **Das Skript steht fest: `engine-ink/films/king-von/SCRIPT.md`, Fassung 2.** Nicht umschreiben, Fakten und Quellen sind vom Nutzer geprüft.

## Stand (18.12.2026, Nacht) – Short fertig gerendert, Upload-Freigabe offen
- **Fertig:** `engine-ink/films/king-von/out/king_von_en_final.mp4` (41 s, 1080x1920, BT.709, Ton −14,4 LUFS / −2,5 dBTP, englische SRT-Spur). `out/` ist gitignored – liegt nur im Container. Neu bauen: Clean-Render `KingVonNoCaptions` → `kit-short/fix_frames.mjs` + `splice_frames.py` → `KingVonFinal` → ffmpeg BT.709 + SRT → Ton `audio/mix.wav` (Limiter eingebacken).
- **Render-Fehler swiftshader:** Bei `--concurrency=3` kommen ~18 % der Frames kaputt (Bild vertikal gekachelt). Erkennen: Zeilen-Periodizität (Skript in `splice_frames.py`/Scan), dann einzeln als Still nachrendern (`fix_frames.mjs`, ein Browser) und einsetzen. Danach 0 kaputte Frames.
- QA (`QA.md`): check.py 0/0, Detail 5,1 %, Schwarz 1,6 %, Ton = mix.wav (0,9996). FEHLER laut qa_short: Länge 41 s (< 61 s, alte Kanalregel; Skript ist so lang), Kanten 12,9 % (Ziel ~15), Nachtstraße 27–33 s dunkel (gewollt), PySceneDetect zählt Einblendungen als Schnitte (geplante Rate prüft `checks.ts`: PASS). Geräusch-Prüfung übersprungen (keine Stems).
- Stimme `vo/voice_en_take1.mp3` (eGSd0uV8dNQnZuEEX9lu, eleven_v4), Wortzeiten `vo/words_take1.json` (faster-whisper). Upload-Paket: `UPLOAD.md`.
- **Song-Fassung:** Nutzer will ein King-Von-Instrumental (Upload `.mov`, 47,8 s) statt des eigenen Beats, Urheberrecht ihm bewusst (Content-ID-Risiko gesagt). `audio/music_song.wav` (gitignored, nicht ins Repo) → `sound.py --music music_song.wav` → Limiter → `out/king_von_song.mp4`. check.py 0/0, −14,5 LUFS, −2,4 dBTP, Musik 19,4 LU unter der Stimme.
- **v2 (Nutzer: „langweilig, leblos, alles Englisch, Licht von der Seite“):** Einblendungen nur Englisch; Kamera: Linse +14° bei gleicher Figurengröße (`FOV_ADD`), 20 Pushes/Zoom-Hits auf betonten Wörtern (`PUSHES`), Shakes bei Schuss/Hammer, Reveal-Rückfahrt vom Gesicht in f0–26; Ortswechsel: f200–267 Anklagetisch, f650–710 leerer Gerichtssaal; Leben: Hotdog-Verkäufer hinter der Theke (zuckt beim Schuss), Dampf vom Grill, 3 Tauben; Von wechselt Gesicht/Kopfneigung auf Wörtern; Sonne tief und warm von der Seite, Lichtstrahlen durch die Gerichtsfenster. Render mit `--concurrency=1` (~20 min): 0 kaputte Frames. Ergebnis `out/king_von_v2.mp4` (Song-Mix). checks.ts PASS, check.py 0/0.
- Offen: Nutzer-Abnahme des Videos, Sprache der Einblendungen (DE/EN), Reviewer-Durchgang.

## Älterer Stand (18.12.2026, spät)
- **Probe-Frame Beat 1 gebaut, Freigabe offen:** `engine-ink/films/king-von/probe-kit/kv_probe_frame120.png` (1080x1920) und `strip.png` (Frames 26/120/155).
- Code: `engine-ink/films/king-von/kit-short/` = Ordner `shorts/king-von/` im cartoon-shorts-kit. Zum Weiterarbeiten nach `/home/user/arkanbahdo0-coder/cartoon-shorts-kit/shorts/king-von/` kopieren (Importe `../../kit/`).
  Still: `npx remotion still shorts/king-von/index.ts KingVon out/x.png --frame=120 --scale=0.5 --gl=swiftshader --browser-executable=/opt/pw-browsers/chromium --timeout=180000`
- Umgesetzt nach Nutzer-Foto: Haut `#8E5B3D` (cartoon), Dreads fast schwarz `#1B1411` mit honigblonden Twists `#D9A864`, Kette **Silber** (iced Cuban), Dreads wackeln bei Kopfdrehung (`dreads.ts`, Feder-Simulation, reine Funktion des Frames; eigenes Modul, `kit/` unverändert).
- **Version 2 (nach Nutzer-Kritik „flach, verwaschen“):** `probe-kit/kv_f120_v2.png` und `vergleich_kv_pirat_f120.png` (neben Pirat). Licht 1:1 `lights.ts` aus pirate_ship (HDR, Sonne von hinten, weiche Schatten), gemalte Texturen statt flatPaint, `inkOutline` aufs ganze Set (Pirat-Werte), Linse 50°→44°, Kamera 1,26–1,32 m, Figuren näher zusammen (Von ~46 % Bildhöhe). Auto ist in Frame 120 außerhalb des Bilds (enge Linse).
- **Version 3 (Nutzer: „Dreads zu lang, vorne ein paar über die Augen“):** Seiten-Dreads kürzer (Spitzen knapp unterm Kinn), 3 Strähnen vom Scheitel über die Augen (`front: true` in `dreads.ts`, über der Gesichtsebene gezeichnet: renderOrder 10, ohne Tiefentest). Bilder: `probe-kit/kv_f120_v3.png`, `v3_pair.png` (Frames 26/120).
- **Version 4:** Dreads dünner (Perle 0,048 D), mehr (8 vorn über die ganze Stirn inkl. Schläfen, 24 im Kranz), Stimme freigegeben: `vo/voice_en_take1.mp3`. Bild: `probe-kit/kv_f120_v4.png`.
- Zweite Figur (Durk) nur von hinten, schwarze Dreads, Hoodie. Auto vorn links, fährt ab Frame 150 nach links weg. Einblendung „LAUT ANKLAGE“ ab Frame 150.
- Wortzeiten in `words.ts` sind Platzhalter (gleichmäßig verteilt) bis zur Stimme.
- Noch nicht gemacht: `checks.ts` (Kamera/Kontakte) für diesen Short, Reviewer-Durchgang, Szenen 2–7.

## Was vom alten Stand gilt und was nicht
- **Verworfen:** der alte Probe-Frame `engine-ink/films/king-von/probe3d/` (Kamera im Hotdog-Stand, keine Figur) und alles, was ein früheres, schwaches Modell gebaut hat. Nicht weiterverwenden.
- **Gilt:** nur `SCRIPT.md` (Fassung 2) und die Regeln unten.

## Umgebung (Setup-Skript der Default-Umgebung, ungeprüft im neuen Chat)
Beim Start prüfen, ob da ist, und kurz melden:
- Token-Sparer: Plugins **context-mode** (Werkzeuge `ctx_*`), **caveman**, **ponytail** (`claude plugin list`), Node 24 unter `/opt/node24`. Große Ausgaben (Logs, Render-Ausgaben) über `ctx_execute` laufen lassen.
- `/home/user/arkanbahdo0-coder/cartoon-shorts-kit` (mit `node_modules`), `sfx-kit`, `style-short`; Python: librosa, scenedetect, opencv, playwright.
- Fehlt etwas: die Zeilen aus dem Setup-Skript von Hand nachholen.
- Für `tools/qa_short.py` zusätzlich ffmpeg-skill **main** nach `/home/user/ffmpeg-skill` klonen (`git clone --depth 1`).

## Look: cartoon-shorts-kit (MIT) als Motor
- Getestet 18.12.2026: `npm run check` → PASS; Bild in 19 s; 60 Bilder 1080x1920 in 103 s (≈ 40 min für 46 s). Render-Aufruf mit `--gl=swiftshader --browser-executable=/opt/pw-browsers/chromium`.
- Trifft die Vorbilder (Tinker & Boss, ZooBow, Gus Tales): Strichfiguren mit rundem Kopf, beleuchtete 3D-Welt, Schatten, Untertitel Wort für Wort. Erst `SKILL.md` und `references/` des Kits lesen und seinem Ablauf folgen (Production Sheet, Set, Figuren, Kamera, Checker).
- Beispielfiguren (Piraten) nicht verwenden: **King Von und Lil Durk neu bauen** mit dem Figuren-System des Kits.
- King Von: Kette, Jeans, weißes Unterhemd, zweifarbige Dreads. Lil Durk bis 17 s nur von hinten oder verdeckt (Enthüllung).
- Sets: Hotdog-Stand (Atlanta, kein echtes Logo/Schriftzug „Varsity“), Straße bei Nacht, leerer Gerichtssaal; Schlussbild = erstes Bild (Schleife).
- Keine Gefängniskleidung, keine Verurteilung, keine erfundenen Szenen.

## Ablauf
1. Umgebung prüfen (siehe oben), in einem Satz melden.
2. **Probe-Frame** des ersten Bilds (0–7 s) mit dem Kit bauen und dem Nutzer zeigen. **Freigabe abwarten**, erst dann weiter.
3. Alle Szenen nach SCRIPT.md bauen, Frame für Frame prüfen, Checker des Kits müssen PASS sein.
4. Einblendungen: „LAUT ANKLAGE“, „Anklage: Mordversuch“, „Oktober 2022“, „6. November 2020, Atlanta“, „No verdict“. Untertitel Wort für Wort (EN).
5. Stimme erst nach Freigabe (siehe offene Entscheidungen), dann Render, `tools/qa_short.py`, Schnittrate prüfen (Hook bis 30 s: 15–21 Schnitte/min, danach 10–16).
6. Geräusche aus **sfx-kit** (CC0): money-notes, impact-*, riser-*, whoosh-*, foley-paper-*; Pegel nach `under_voiceover_db` in sounds.json. Einen Schuss/Richterhammer gibt es dort nicht: eigenes Geräusch aus Impact bauen oder freesound-CC0 (in CREDITS.json eintragen).
7. **Musik zuletzt:** eigener Beat (Tone.js), passend zu Schnitt und Stimme. Keine geschützte Musik.
8. Upload-Paket: Titel, Beschreibung mit Quellenliste aus SCRIPT.md plus Satz „Alle Vorwürfe sind Anklagen oder Berichte. Keine Verurteilung.“, Hashtags, Tags.

## Offene Entscheidungen des Nutzers
- ~~Farben der Dreads~~: erledigt nach Foto (siehe Stand).
- Einblendungen auf Deutsch (z. B. „LAUT ANKLAGE“) bei englischer Stimme/Untertiteln: so lassen oder Englisch („ACCORDING TO PROSECUTORS“)?
- Stimme: ElevenLabs (Stimme UgBBYS2sOqTuMpoF3BR0, eleven_multilingual_v2) oder andere – nur nach Freigabe.
- Freigabe des Probe-Frames.

## Werkzeuge und Lizenzen
- **Erlaubt:** cartoon-shorts-kit, ffmpeg-skill, style-short, claude-animation-skills, threejs-game-skills, inkworks-skill, blender-skills, claudeanimationbase (MIT); sfx-kit (CC0); librosa (ISC); three.js, Tone.js (MIT); PySceneDetect (BSD-3); Poly Haven und freesound-CC0.
- claude-animate-skills (MIT): nur `graph`/`map-route` bei Bedarf; `stick-figure` ist flaches 2D (passt nicht), `zachdfilms` braucht Higgsfield (KI-Generator, verboten).
- **Nicht verwenden:** blender-shorts-Kit (keine Lizenz), App-Repos, LeetCodeAnimation.
- Urteile: REPOS.md.

## Feste Regeln
- Commit und Push auf `projekt-king-von`, wenn Änderungen fertig sind.
- Nichts als „getestet“ melden, was nicht getestet wurde.
- Videos, die der Nutzer hochlädt, immer vollständig ansehen und die Tonspur komplett transkribieren.
- Keine Modellbezeichnung in Commits oder Repos.
- Am Ende NEXT-CHAT-PROMPT.md aktualisieren und mir den Startsatz geben.
