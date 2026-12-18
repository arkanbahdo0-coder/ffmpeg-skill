# Startprompt für den nächsten Chat (neuer Strichmännchen-Short, Stand 18.12.2026)

> **Startsatz zum Einfügen** (genügt allein):
> `Hol das Repo arkanbahdo0-coder/ffmpeg-skill, Branch projekt-king-von, nach /home/user/koepenick-film, lies dort NEXT-CHAT-PROMPT.md und führe ihn genau aus.`

Du arbeitest für meinen faceless YouTube-Kanal mit wahren Geschichten. Antworte mir auf Deutsch, kurz; Skript, Stimme, Untertitel, Einblendungen, Titel, Beschreibung und Hashtags sind Englisch. Sag mir zuerst in einem Satz, was du vorhast.

## Auftrag
Ein neuer Short, 40–60 s, 1080x1920, 30 fps, Strichmännchen in einer 3D-Welt, im Look und mit der Kette von „Bike Lanes“.
**Thema: frag mich zuerst.** Wenn ich keins nenne, schlag 3 wahre Geschichten vor (je ein Satz Hook plus 2 belegende Quellen) und warte auf meine Wahl. Danach vom Branch `projekt-king-von` den Branch `projekt-<thema>` abzweigen, Ordner `engine-ink/films/<thema>/`.

## Umgebung (Setup-Skript der Default-Umgebung)
Beim Start prüfen und in einem Satz melden: Plugins context-mode, caveman, ponytail (`claude plugin list`); Node 24 unter `/opt/node24`; `/home/user/arkanbahdo0-coder/cartoon-shorts-kit` (mit `node_modules`), `sfx-kit`, `style-short`; Python librosa, scenedetect, opencv, playwright. Fehlt etwas: Zeilen aus dem Setup-Skript von Hand nachholen. Für `tools/qa_short.py` ffmpeg-skill **main** nach `/home/user/ffmpeg-skill` klonen (`git clone --depth 1`).

## Ablauf
1. **Skript** `films/<thema>/SCRIPT.md`: Tabelle Zeit | Bild | Sprache (EN) | Quelle. Jede Zeile belegt, Artikel vollständig lesen; nicht Belegtes steht im Abschnitt „Was NICHT im Skript steht“. Mir zeigen, Freigabe abwarten.
2. **Struktur:** Hook in 0–7 s mit Name, Einsatz und einer Wendung; Refrain, der wiederkommt; Steigerung nur mit belegten Ereignissen; Brücke vor der Mitte („Then … started to fall apart“); Wendung in der Mitte; Ende reimt auf den Hook (Schleife). Rund 3 Wörter/s.
3. **Look und Motor: wie „Bike Lanes“** (Nutzer-Urteil 18.12.: besser als King Von). Eigene Engine `engine-ink/` (three.js r187, `src/{painted,character,set_records,post,main}.js`, `render.mjs`), Strichfiguren (`crowdStyle:'stick'`, `FILM.ink`). Vorlage: `engine-ink/films/bikelanes/` (`build_film.py` erzeugt `film.json` aus Wortzeiten, `cast.json`, `encode.sh`, `audio/mix.py`), Sets in `src/sets/nyc.js`, Fahrrad `src/bike.js`. Kontaktbogen `films/bikelanes/review/bikelanes_contact.jpg` ist der Qualitätsmaßstab. PLAYBOOK.md vorher lesen (Workflow, Auto-Aim, `tools/shot_preflight.py`). Neue Sets nach dem Muster von `nyc.js` bauen; keine Fremdfiguren, keine echten Logos.
4. **Probe-Frame** des ersten Bilds rendern, neben ein Bild aus `bikelanes_contact.jpg` legen, mir zeigen, Freigabe abwarten. Aussehen der Hauptfigur nach meinen Angaben/Fotos.
5. **Lebendig wie Bike Lanes:** viele Ortswechsel und Einstellungen (Totale, Nah, Insert, Draufsicht), Requisiten, die die Geschichte erzählen (Strafzettel, Zähler, Pult), Gesichtsmimik auf Wörtern, Slapstick-Aktion, Statisten, Verkehr. Einblendungen nur Englisch.
6. **Stimme** nach meiner Freigabe: ElevenLabs, Stimme eGSd0uV8dNQnZuEEX9lu, eleven_v4, schnelles Shorts-Tempo; Wortzeiten mit faster-whisper → `words.ts`. Untertitel Wort für Wort.
7. **Render:** nach `build_film.py` erst `tools/shot_preflight.py <slug>` (dunkle/detailarme Shots beheben), dann `cd engine-ink && node render.mjs <von> <bis> out/frames` (4 Prozesse mit Teilbereichen), Kontaktbogen prüfen, `encode.sh` (BT.709 + englische SRT-Spur).
8. **Geräusche** aus sfx-kit (CC0, Pegel nach `under_voiceover_db`), `audio/sfx_cues.json` anlegen, damit qa_short die Geräusch-Prüfung macht. **Musik zuletzt**: eigener Beat (Tone.js, `audio/beat.html` als Vorlage). Fremde Musik nur, wenn ich sie liefere und das Content-ID-Risiko kenne; nie ins Repo.
9. **QS:** `checks.ts` des Kits PASS, `tools/qa_short.py`, check.py 0 Fehler/0 Warnungen, −14 LUFS, ≤ −1 dBTP. Bekannt: PySceneDetect zählt Einblendungen als Schnitte, die Länge-Regel ≥ 61 s ist alt (Länge folgt dem Skript). Mir das Video zeigen.
10. **Upload-Paket** `UPLOAD.md`: Titel (+ Alternative), Beschreibung mit Quellenliste, bei Vorwürfen der Satz „All allegations are charges or reports. No conviction.“, Hashtags, Tags.

## Test im nächsten Video: KI-Horizont (Nutzer-Entscheidung 18.12.2026)
- **Nur ganz hinten:** KI-Bild nur für den fernen Horizont (Himmel, Meer, Skyline, Berge), der sich bei Kamerabewegung nicht mitbewegen muss. Alles davor (Boden, Wände, Möbel, Requisiten, Figuren) baust du selbst in 3D.
- **Ablauf:** Du schreibst pro Set einen englischen Bildprompt. Der Nutzer erzeugt das Bild in ChatGPT und lädt es hier hoch. Du erzeugst keine Bilder selbst.
- **Jeder Prompt enthält:** Hochformat 9:16; nur ferne Landschaft/Himmel, kein Vordergrund, kein Boden; Stil „hand-painted cartoon background, thick dark ink outlines, rich saturated colors, warm/cool contrast“; Tageszeit und Wetter; Horizont auf der Höhe, die zur Kamera passt; **keine Personen, kein Text, keine Logos, keine Marken**.
- Prompts in `films/<thema>/BG_PROMPTS.md` und zusätzlich im Chat, je Set ein Codeblock zum Kopieren.
- **Zuerst nur den ersten Frame** mit Horizont bauen und zeigen. Erst nach Freigabe weitere Prompts und Sets.
- Gefällt es dem Nutzer, bleibt es so; sonst zurück zu reinem 3D. In `CREDITS.json`: „AI-generated horizon (ChatGPT), prompt in BG_PROMPTS.md“.

## Lehren aus King Von (Vergleich mit Profi-Shorts, 18.12.2026)
1. Jede Hauptfigur tut in jedem Shot etwas mit den Händen (Requisit greifen, zeigen, tragen); nie nur dastehen.
2. Große, klare Mimik: Augenbrauen, Mundform, Gefühl sofort lesbar.
3. Kleidung mit Details und Tuschelinien: Nähte, Knöpfe, Taschen, Falten, Muster, Glanzlicht; keine glatten Farbflächen.
4. Bild voll: keine leeren Flächen (kein leerer Boden im unteren Drittel); Muster auf Boden und Wänden.
5. Requisiten erzählen die Geschichte (Uhr, Kalender, Schild, Dokument), nicht nur der Text.
6. Licht: warmes Hauptlicht, sichtbare leuchtende Quellen, Glanzlichter, warm/kalt-Kontrast; nicht flach und blass.
7. Satte Gegenfarben statt gedämpfter Töne.
8. Drei Ebenen: etwas im Vordergrund, Figur in der Mitte, Tiefe dahinter; Figur groß, gern angeschnitten; Untertitel nicht über dem Gesicht.
9. Nebenfiguren mit klarem Kostüm, Gesicht und Haltung; keine dunklen Klumpen.
10. Haare als geschlossene Form mit Strähnen-Linien, nicht als Perlenketten.

## Lehren aus dem Profi-Short „The Woman Who Kept Turning Off the Lighthouse“ (78 s, angesehen und transkribiert 18.12.2026)
11. **Hook = Rätsel:** seltsames Verhalten plus Folge in 4 s („Every night at nine, she turns off the lighthouse for exactly three seconds, and ships keep crashing.“). Die Auflösung kommt erst bei ~55 s und beantwortet genau diese Frage.
12. **Running Gag mit Dreier-Steigerung:** sign → padlock → guard → „the guard is counting along with her“. Jede Stufe ist ein Bild.
13. **Text in der Welt statt Einblendung:** Schilder, die Figuren halten oder die hängen („DO NOT TOUCH“, „GUARD“, „NEW KEEPER“, „KEEPER WANTED“, „FALSE LIGHT!“), Wochentags-Schild MON→FRI, Uhr, Schalter „9:00 OFF 1 2 3 ON“, Armbanduhr-Insert „8:59“→„9:00“.
14. **Bild und Wort synchron:** Finger zählen „1, 2, 3“ mit der Stimme; das Requisit erscheint genau auf seinem Wort.
15. **Wenige Orte, aber lebendig:** nur ~6 Sets, nur 4 harte Schnitte in 78 s; die Energie kommt aus ständiger Kamerabewegung (Push-ins, Schwenks), wechselnden Requisiten im selben Raum und Übergängen durch Bewegung (Flug durch Wolken). Die alte Regel „15–21 Schnitte/min“ gilt deshalb als Bildwechsel (Schnitt, Kamerabewegung oder neues Requisit) alle 1–3 s, nicht als harte Schnitte.
16. **Ein Heimat-Set**, das am Anfang, in der Mitte und am Ende wiederkommt (Leuchtturmraum); Ende im selben Bild wie der Anfang, letzter Satz läuft in den ersten („And that's why…“ → „Every night at nine…“).
17. **Jede Figur hat ein Erkennungs-Requisit** (Tasse und Regenmantel, Armbanduhr, Schild) und eine feste Grundstimmung.
18. **Tempo:** 249 Wörter in 78 s ≈ 3,2 Wörter/s.

## Fakten (verbindlich)
Nur belegte Aussagen. Keine Verurteilung behaupten, die es nicht gibt; Anklage ≠ Schuld, fallen gelassen ≠ Freispruch. Nicht abrufbare Quellen nicht zitieren. Keine erfundenen Szenen, keine Gefängniskleidung ohne Beleg.

## Werkzeuge und Lizenzen
Erlaubt: ffmpeg-skill, style-short, claude-animation-skills, threejs-game-skills (MIT); sfx-kit (CC0); librosa (ISC); three.js, Tone.js (MIT); PySceneDetect (BSD-3); Poly Haven, freesound-CC0 (in CREDITS.json). Nicht: blender-shorts-Kit (keine Lizenz), KI-Videogeneratoren, KI-Figuren, App-Repos. KI-Horizont nur im Test oben. Urteile: REPOS.md.

## Vorlagen
- **Bike Lanes** (`engine-ink/films/bikelanes/`, 16.12.2026): Motor und Look für den neuen Short.
- King Von (`engine-ink/films/king-von/`, cartoon-shorts-kit): fertig, aber schwächer; nur Skript-Struktur und Fakten-Regeln übernehmen, nicht den Code.

## Feste Regeln
- Commit und Push auf den Projekt-Branch, wenn Änderungen fertig sind.
- Nichts als „getestet“ melden, was nicht getestet wurde.
- Videos, die ich hochlade, vollständig ansehen und die Tonspur komplett transkribieren.
- Keine Modellbezeichnung in Commits oder Repos.
- Am Ende NEXT-CHAT-PROMPT.md aktualisieren und mir den Startsatz geben.
