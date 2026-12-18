# Startprompt für den nächsten Chat (neuer Strichmännchen-Short, Stand 18.12.2026)

> **Startsatz zum Einfügen** (genügt allein):
> `Hol das Repo arkanbahdo0-coder/ffmpeg-skill, Branch projekt-king-von, nach /home/user/koepenick-film, lies dort NEXT-CHAT-PROMPT.md und führe ihn genau aus.`

Du arbeitest für meinen faceless YouTube-Kanal mit wahren Geschichten. Antworte mir auf Deutsch, kurz; Skript, Stimme, Untertitel, Einblendungen, Titel, Beschreibung und Hashtags sind Englisch. Sag mir zuerst in einem Satz, was du vorhast.

## Auftrag
Ein neuer Short, 40–60 s, 1080x1920, 30 fps, Strichmännchen in einer 3D-Welt, im selben Look und mit derselben Kette wie King Von (fertig, siehe unten).
**Thema: frag mich zuerst.** Wenn ich keins nenne, schlag 3 wahre Geschichten vor (je ein Satz Hook plus 2 belegende Quellen) und warte auf meine Wahl. Danach vom Branch `projekt-king-von` den Branch `projekt-<thema>` abzweigen, Ordner `engine-ink/films/<thema>/`.

## Umgebung (Setup-Skript der Default-Umgebung)
Beim Start prüfen und in einem Satz melden: Plugins context-mode, caveman, ponytail (`claude plugin list`); Node 24 unter `/opt/node24`; `/home/user/arkanbahdo0-coder/cartoon-shorts-kit` (mit `node_modules`), `sfx-kit`, `style-short`; Python librosa, scenedetect, opencv, playwright. Fehlt etwas: Zeilen aus dem Setup-Skript von Hand nachholen. Für `tools/qa_short.py` ffmpeg-skill **main** nach `/home/user/ffmpeg-skill` klonen (`git clone --depth 1`).

## Ablauf
1. **Skript** `films/<thema>/SCRIPT.md`: Tabelle Zeit | Bild | Sprache (EN) | Quelle. Jede Zeile belegt, Artikel vollständig lesen; nicht Belegtes steht im Abschnitt „Was NICHT im Skript steht“. Mir zeigen, Freigabe abwarten.
2. **Struktur:** Hook in 0–7 s mit Name, Einsatz und einer Wendung; Refrain, der wiederkommt; Steigerung nur mit belegten Ereignissen; Brücke vor der Mitte („Then … started to fall apart“); Wendung in der Mitte; Ende reimt auf den Hook (Schleife). Rund 2,7 Wörter/s.
3. **Look:** Vorlage ist `engine-ink/films/king-von/kit-short/` (= `shorts/king-von/` im cartoon-shorts-kit). Nach `cartoon-shorts-kit/shorts/<thema>/` kopieren (Importe `../../kit/`), `SKILL.md` und `references/` des Kits lesen. Licht (`lights.ts`, HDR, Sonne tief und warm von der Seite), gemalte Texturen, `inkOutline`, Linse und Kamera so lassen; nur Sets (`sets.ts`), Figuren (`cast.ts`), Text (`words.ts`) und Bewegung (`acting.ts`) neu. Keine glatten Farbflächen. Figuren eigen gebaut, keine Fremdfiguren, keine echten Logos.
4. **Probe-Frame** des ersten Bilds rendern, neben `pirate_ship` (gleicher Frame) legen, mir zeigen, Freigabe abwarten. Aussehen der Hauptfigur nach meinen Angaben/Fotos.
5. **Lebendig (Lehre aus King Von v2, „langweilig, leblos“):** Pushes/Zoom-Hits auf betonten Wörtern, Shakes bei Schlägen/Schüssen, Reveal-Rückfahrt am Anfang, mehrere Ortswechsel, Statisten und Kleinbewegung (Dampf, Vögel, Verkäufer), Gesichtswechsel der Figuren auf Wörtern. Einblendungen nur Englisch.
6. **Stimme** nach meiner Freigabe: ElevenLabs, Stimme eGSd0uV8dNQnZuEEX9lu, eleven_v4, schnelles Shorts-Tempo; Wortzeiten mit faster-whisper → `words.ts`. Untertitel Wort für Wort.
7. **Render:** `--gl=swiftshader --browser-executable=/opt/pw-browsers/chromium --concurrency=1` (bei 3 kamen ~18 % kaputte, vertikal gekachelte Frames; sonst mit `fix_frames.mjs` + `splice_frames.py` finden und ersetzen). Kette wie King Von: Clean-Render → Final mit Untertiteln → ffmpeg BT.709 + englische SRT-Spur → Ton.
8. **Geräusche** aus sfx-kit (CC0, Pegel nach `under_voiceover_db`), `audio/sfx_cues.json` anlegen, damit qa_short die Geräusch-Prüfung macht. **Musik zuletzt**: eigener Beat (Tone.js, `audio/beat.html` als Vorlage). Fremde Musik nur, wenn ich sie liefere und das Content-ID-Risiko kenne; nie ins Repo.
9. **QS:** `checks.ts` des Kits PASS, `tools/qa_short.py`, check.py 0 Fehler/0 Warnungen, −14 LUFS, ≤ −1 dBTP. Bekannt: PySceneDetect zählt Einblendungen als Schnitte, die Länge-Regel ≥ 61 s ist alt (Länge folgt dem Skript). Mir das Video zeigen.
10. **Upload-Paket** `UPLOAD.md`: Titel (+ Alternative), Beschreibung mit Quellenliste, bei Vorwürfen der Satz „All allegations are charges or reports. No conviction.“, Hashtags, Tags.

## Fakten (verbindlich)
Nur belegte Aussagen. Keine Verurteilung behaupten, die es nicht gibt; Anklage ≠ Schuld, fallen gelassen ≠ Freispruch. Nicht abrufbare Quellen nicht zitieren. Keine erfundenen Szenen, keine Gefängniskleidung ohne Beleg.

## Werkzeuge und Lizenzen
Erlaubt: cartoon-shorts-kit, ffmpeg-skill, style-short, claude-animation-skills, threejs-game-skills (MIT); sfx-kit (CC0); librosa (ISC); three.js, Tone.js (MIT); PySceneDetect (BSD-3); Poly Haven, freesound-CC0 (in CREDITS.json). Nicht: blender-shorts-Kit (keine Lizenz), KI-Bild-/Videogeneratoren, App-Repos. Urteile: REPOS.md.

## Vorlage King Von (fertig, 18.12.2026)
`engine-ink/films/king-von/`: SCRIPT.md, film.json, kit-short/, audio/, QA.md, UPLOAD.md. Videos in `out/` sind gitignored. Offen dort nur: meine Abnahme.

## Feste Regeln
- Commit und Push auf den Projekt-Branch, wenn Änderungen fertig sind.
- Nichts als „getestet“ melden, was nicht getestet wurde.
- Videos, die ich hochlade, vollständig ansehen und die Tonspur komplett transkribieren.
- Keine Modellbezeichnung in Commits oder Repos.
- Am Ende NEXT-CHAT-PROMPT.md aktualisieren und mir den Startsatz geben.
