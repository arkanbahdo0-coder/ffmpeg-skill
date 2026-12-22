# Startprompt für den nächsten Chat (neuer Short, Stand 22.12.2026, Corrupted Blood in Arbeit)

> **Startsatz zum Einfügen** (genügt allein):
> `Hol das Repo arkanbahdo0-coder/ffmpeg-skill, Branch projekt-corrupted-blood, nach /home/user/koepenick-film, lies dort NEXT-CHAT-PROMPT.md vollständig mit dem Read-Werkzeug (nicht mit cat) und führe ihn genau aus.`

> **Vollständig lesen:** Das Plugin context-mode kürzt Bash-Ausgaben über etwa 4 KB („Cut, … B“). Diese Datei (≈ 31 KB) darum mit dem Read-Werkzeug lesen, bei Bedarf in Teilen (offset/limit), nie mit `cat`. Prüfe, dass du alle Abschnitte gesehen hast: Nische, Auftrag, Umgebung, Ablauf (Schritte 1–10), KI-Horizont, Qualitätsregeln (1–29), Pflicht-Checks (1–5, Punkt 5 City-Cine-Standard), Besser als Dutch Reach (1–8), Technische Lehren, Fakten, Werkzeuge und Lizenzen, Vorlagen, Feste Regeln. Fehlt einer, weiterlesen statt nachfragen. Gleiches gilt für PLAYBOOK.md (≈ 75 KB).

> **Pflicht aus CLAUDE.md:** Lies zusätzlich `CLAUDE.md`, `PLAYBOOK.md` und `VIRAL-REFERENZEN.md`. Themen-Check vor dem Skript, Viral-Vergleich nach den ersten Standbildern. Vor meinem Okay zum Vergleich keine weiteren Szenen und kein ganzes Video. Widerspricht hier etwas, gilt CLAUDE.md.

Du arbeitest für meinen faceless YouTube-Shorts-Kanal **„Die seltsame Seite von Games“** (Nische seit 21.12.2026, Abschnitt „Nische“ unten). Antworte mir auf Deutsch, kurz; Skript, Stimme, Untertitel, Einblendungen, Titel, Beschreibung und Hashtags sind Englisch. Sag mir zuerst in einem Satz, was du vorhast.

## Nische (Nutzer, 21.12.2026) – verbindlich, ersetzt „wahre Geschichten / Fantasy / What-if / Life-Hack“
**Kanal:** Die seltsame Seite von Games. **Zielgruppe:** englischsprachige Gamer; Sprechertext, Titel, Untertitel, Einblendungen, Beschreibung und Hashtags auf Englisch.
**Themen** (jedes Video genau eins):
1. Bugs, Glitches und Lags mit einer guten Geschichte
2. Hidden Features und versteckte Regeln
3. Mysterien und ungelöste Rätsel
4. Easter Eggs und Geheimnisse

**Feste Regeln für jedes Video:**
- Ein bekanntes Spiel und ein konkreter Moment. Keine Listen, nichts Allgemeines wie „Games secretly help you“.
- Das Spiel ist in den ersten 2 Sekunden klar (Name im ersten Satz und erkennbar im Bild über eigene Welt, Farben, Formen; ohne Originalmodelle und Logos).
- Dave (feste Figur) erlebt es selbst als kleine Geschichte.
- Aufbau: Hook mit Folge → Problem wird schlimmer → Wendung → echte Erklärung → Loop zum Anfang.
- Länge: **kurz 35–45 s** oder **lang 65–70 s**.
- Jede Behauptung braucht eine Quelle mit Link. Nichts erfinden. Bei Mysterien klar trennen und im Skript markieren: **bestätigt**, **Theorie** oder **Fan-Mythos**.
- Eigene Welt und eigene Figuren, keine Originalmodelle, Logos oder fremdes Gameplay (keine Spielaufnahmen, keine Original-Musik oder -Sounds).
- Keine Leaks und keine Anleitungen zum Cheaten.

Animationsstil, Figur (Dave), Assets, Stimme und Render-Code bleiben wie bisher.

## Auftrag
Ein neuer Short, **kurz 35–45 s oder lang 65–70 s** (Nische, Nutzer 21.12.2026; ersetzt die frühere Regel „mindestens 61 s“), 1080x1920, 30 fps, **im Kino-Stil von City-Cine** (Nutzer, 21.12.2026: „Der Stil von diesem Video gefällt mir, die nächsten Chats sollen es auch so machen“, verbindlich; Vorbild `engine-ink/films/city-cine/`; **das Vorbild-Video `engine-ink/films/city-cine/city-cine.mp4` vor dem Storyboard ansehen**: Kontaktbogen `films/city-cine/contact_0.5s.jpg` mit dem Read-Werkzeug, für Details eigene Bögen per ffmpeg aus der MP4): Menschen-Figuren nach dem Design-Sheet des Nutzers (`cast.body='human'`, `src/human.js`, Hauptfigur Dave) in **echten 3D-Sets mit Geometrie** (Häuser mit Fenstern, Straßen, Verkehr, Fahrzeuge mit Innenraum), dicke Tusche-Konturen, satte Farben, Schlagschatten. **Die Kamera erzählt:** Luftbild-Establishing, Mitfahrt beim Laufen, Untersicht mit Sprung und Erschütterung, Orbit um eine Handlung, Blick durch eine Scheibe, Kranfahrt hoch ins Luftbild, Überblendung in einen Nacht-Look; Kamera fährt statt zu schneiden. **Figur greift wirklich:** Tür dreht am Scharnier, Hände am Lenkrad über 3D-Griffpunkte (`grip`), Sitzen frontal (`sitDir:0`), Gurt (`belt`). Shots als `storyboard.json` mit `engine-ink/storyboard.py`, Anleitung `engine-ink/CINEMATIC.md`. **Alle Regeln dieser Datei gelten weiter** (mindestens 61 s, Schnittband, Qualitätsregeln, Pflicht-Checks, Fakten, Ton, QS); die Demo ist nur 18 s lang, ohne Stimme und mit 16,7 Schnitten/min unter dem Story-Band: das übernimmst du nicht. **Vor dem ersten Schritt `engine-ink/characters/dave/README.md` lesen und die Bilder in `characters/dave/ref/` und `renders/` mit dem Read-Werkzeug ansehen** (Design-Sheets, Schuh-Sheet, Vergleich, Posen, festgelegte Wünsche des Nutzers). Keine Strichmännchen, keine Blob-Figuren, keine anderen Stile mehr.
**Thema: drei Vorschläge, dann warten.** Wenn ich kein Thema nenne, schlag genau 3 Ideen aus 3 verschiedenen Themen der Nische und 3 verschiedenen Spielen vor. Pro Idee: Titel (EN), Hook-Satz (EN), Spiel und Fakt in einem Satz mit Quellenlink, Geschichte in 3–4 Sätzen, Länge (kurz/lang), vorhandene und fehlende Assets, größtes Risiko; prüfen, ob es das Thema schon als Short gibt, und sagen, was bei uns anders ist (kann ich es nicht prüfen, sage ich das). Am Ende meine Empfehlung mit Grund. Dann auf meine Wahl warten: kein Skript, keine Szenen, kein Render davor. Schon gemacht (alte Nische, nicht wiederholen): Hauptmann von Köpenick, Emu War, Nappuccino, Train Seat, Dutch Reach. Danach vom Branch `projekt-corrupted-blood` den Branch `projekt-<thema>` abzweigen (enthält die Engine-Fixes von Train Seat, das Kino-Upgrade und die Stadt-Erweiterungen von Dutch Reach), Ordner `engine-ink/films/<thema>/`.

## Umgebung (Setup-Skript der Default-Umgebung)
Beim Start prüfen und in einem Satz melden: Plugins context-mode, caveman, ponytail (`claude plugin list`); Node 24 unter `/opt/node24`; `/home/user/arkanbahdo0-coder/sfx-kit`, `style-short`; Python librosa, scenedetect, opencv, playwright, faster-whisper, soundfile; MCP-Server `gemini-media` (`claude mcp list`, Code unter `/opt/gemini-mcp`). Fehlt etwas: Zeilen aus dem Setup-Skript von Hand nachholen. Für `tools/qa_short.py` ffmpeg-skill **main** nach `/home/user/ffmpeg-skill` klonen (`git clone --depth 1`).
- **Gemini (verfügbar, Schlüssel liegt als Netzwerk-Secret in der Default-Umgebung):** Werkzeug `analyze_media(source, prompt)` des MCP-Servers `gemini-media`; `source` = lokale Bild-/Videodatei (≤ 100 MB) oder YouTube-Link. Fehlt das Werkzeug, direkt aufrufen: `GEMINI_API_KEY=proxy python3 -c "import sys; sys.path.insert(0,'/opt/gemini-mcp'); import server; print(server.analyze_media('<pfad-oder-link>','<frage>'))"`. Modell `gemini-3.5-flash` (ältere sind für neue Nutzer gesperrt). Nie nach dem Schlüssel im Chat fragen.
  - **Einsatz:** (1) Zu Beginn die Vorbild-Shorts (Links unten) mit dem Vergleichs-Prompt auswerten und neue Punkte in die Qualitätsregeln übernehmen. (2) Probe-Frame und fertigen Render von Gemini gegen die Qualitätsregeln und ein Vorbild prüfen lassen. (3) Vom Nutzer hochgeladene Videos zusätzlich zur eigenen Prüfung (Einzelbilder + Transkript) auswerten lassen. Geminis Zeitstempel und Zahlen stichprobenartig selbst nachprüfen.

## Ablauf
1. **Skript** `films/<thema>/SCRIPT.md`: Tabelle Zeit | Bild | Sprache (EN) | Quelle. Jede Zeile belegt, Artikel vollständig lesen; nicht Belegtes steht im Abschnitt „Was NICHT im Skript steht“. Mir zeigen, Freigabe abwarten.
2. **Struktur (Nische):** Hook mit Folge (Spielname und Dave in den ersten 2 s) → Problem wird schlimmer (Steigerung nur mit belegten Ereignissen) → Wendung → echte Erklärung (Mechanik, mit Quelle) → Loop zum Anfang (letzter Satz führt in den ersten). Bei Mysterien jede Aussage als bestätigt / Theorie / Fan-Mythos kennzeichnen. Rund 3 Wörter/s.
3. **Look und Motor:** Shots als `films/<thema>/storyboard.json` (Beats auf Wortzeiten über `w0`/`w1`, Felder `words` und `vo`), `python3 storyboard.py films/<thema>/storyboard.json` schreibt `film.json` und die Planwerte (Schnitte/min, Shot-Median, Anteil bewegter Kamera). Set wählen: `city` vorhanden; fehlt ein Ort, ein neues Set mit echter Geometrie nach dem Muster von `src/sets/city.js` bauen (Instanzen, `ZONES`/`camSafe`, Licht-Presets je Weite). Eigene Engine `engine-ink/` (three.js r187, `src/{painted,character,set_records,post,main}.js`, `render.mjs`), Menschen-Figuren (`cast.body='human'`, Aussehen je Figur in `cast.json`, Posen und Gesichter in `src/human.js`/`src/character.js`). Vorlage für Aufbau eines Films: `engine-ink/films/nappuccino/` (`build_film.py` erzeugt `film.json` aus Wortzeiten, `cast.json`, `encode.sh`, `audio/mix.py`), Sets in `src/sets/`. PLAYBOOK.md vorher lesen (Workflow, Auto-Aim, `tools/shot_preflight.py`). Neue Sets nach dem Muster der bestehenden Sets in `src/sets/` bauen; keine Fremdfiguren, keine echten Logos.
4. **Probe-Frame** des ersten Bilds und zwei weitere Standbilder rendern, damit den **Viral-Vergleich** machen (PLAYBOOK.md, Abschnitt „Viral-Vergleich“), vorher/nachher zeigen, Freigabe abwarten. Bis dahin nur Standbilder und kurze Testclips. Aussehen der Hauptfigur nach meinen Angaben/Fotos.
5. **Lebendig, nach den Qualitätsregeln unten:** viele Einstellungen (Totale, Nah, Insert, Draufsicht), Requisiten, die die Geschichte erzählen (Strafzettel, Zähler, Pult), Gesichtsmimik auf Wörtern, Slapstick-Aktion, Statisten, Verkehr. Einblendungen nur Englisch.
6. **Stimme** nach meiner Freigabe: ElevenLabs, Stimme pNInz6obpgDQGcFmaJgB als „sped up“-Fassung: normal aufnehmen, dann Tempo und Tonhöhe zusammen um Faktor 1,28 anheben (`ffmpeg -af "asetrate=44100*1.28,aresample=44100"` auf die Rohaufnahme, vor Wortzeiten und Pausen-Kürzen; kein formanterhaltendes Pitch-Shift, das klang dem Nutzer zu hoch). Nutzer, 21.12.2026, nach Hörprobe 1,25/1,32/1,38: „zwischen dem ersten und zweiten“. Vorher eGSd0uV8dNQnZuEEX9lu, eleven_v4, schnelles Shorts-Tempo; Wortzeiten mit faster-whisper → `words.ts`. Untertitel Wort für Wort.
7. **Render:** nach `build_film.py` erst `tools/shot_preflight.py <slug>` (dunkle/detailarme Shots beheben), dann `cd engine-ink && node render.mjs <von> <bis> out/frames` (4 Prozesse mit Teilbereichen), Kontaktbogen prüfen, `encode.sh` (BT.709 + englische SRT-Spur).
8. **Geräusche** aus sfx-kit (CC0, Pegel nach `under_voiceover_db`), `audio/sfx_cues.json` anlegen, damit qa_short die Geräusch-Prüfung macht. **Musik zuletzt**: eigener Beat (Tone.js, `audio/beat.html` als Vorlage). Fremde Musik nur, wenn ich sie liefere und das Content-ID-Risiko kenne; nie ins Repo.
9. **QS:** Qualitätsregeln abhaken, `tools/qa_short.py`, check.py 0 Fehler/0 Warnungen, −14 LUFS, ≤ −1 dBTP. Bekannt: PySceneDetect zählt Einblendungen als Schnitte, Länge-Regel: kurz 35–45 s oder lang 65–70 s; liegt die fertige Stimme außerhalb, wird das Skript angepasst und neu aufgenommen, nicht das Video gestreckt oder gestaucht. Mir das Video zeigen.
10. **Upload-Paket** `UPLOAD.md`: Titel (+ Alternative), Beschreibung mit Quellenliste, bei Vorwürfen der Satz „All allegations are charges or reports. No conviction.“, Hashtags, Tags.

## KI-Horizont (Test in Emu War 19.12.2026: Nutzer „ist wohl ganz gut“ – beibehalten)
- **Nur ganz hinten:** KI-Bild nur für den fernen Horizont (Himmel, Meer, Skyline, Berge), der sich bei Kamerabewegung nicht mitbewegen muss. Alles davor (Boden, Wände, Möbel, Requisiten) baust du selbst in 3D. Figuren und Tiere sind flache 2D-Figuren im Dave-Stil.
- **Ablauf:** Du schreibst pro Set einen englischen Bildprompt. Der Nutzer erzeugt das Bild in ChatGPT und lädt es hier hoch. Du erzeugst keine Bilder selbst.
- **Jeder Prompt enthält:** Hochformat 9:16; nur ferne Landschaft/Himmel, kein Vordergrund, kein Boden; Stil „hand-painted cartoon background, thick dark ink outlines, rich saturated colors, warm/cool contrast“; Tageszeit und Wetter; Horizont auf der Höhe, die zur Kamera passt; **keine Personen, kein Text, keine Logos, keine Marken**.
- Prompts in `films/<thema>/BG_PROMPTS.md` und zusätzlich im Chat, je Set ein Codeblock zum Kopieren.
- **Zuerst nur den ersten Frame** mit Horizont bauen und zeigen. Erst nach Freigabe weitere Prompts und Sets.
- Gefällt es dem Nutzer, bleibt es so; sonst zurück zu reinem 3D. In `CREDITS.json`: „AI-generated horizon (ChatGPT), prompt in BG_PROMPTS.md“.

## Qualitätsregeln (aus King-Von-Fehlern + Profi-Vergleich, 18.12.2026) – verbindlich
Jede Regel vor dem Probe-Frame und vor dem Vollrender abhaken; im Kontaktbogen prüfen.

**Geschichte**
1. Hook = Rätsel in ≤ 4 s: seltsame Handlung plus Folge, Hauptfigur mit Namen. Die offene Frage trägt bis zur Auflösung bei ~70 % der Länge.
2. Steigerung als Running Gag in drei Stufen, jede Stufe ein eigenes Bild mit Pointe.
3. Ein Heimat-Set, das am Anfang, in der Mitte und am Ende vorkommt. Letztes Bild = erstes Bild, letzter Satz spitzt die Prämisse zu und führt in den ersten (Schleife).
4. Tempo ≈ 3 Wörter/s vor der Beschleunigung. Länge planen: Mit der 1,28×-Stimme und gekürzten Pausen landet man bei etwa 3,6–3,9 Wörtern/s; für kurz (35–45 s) braucht das Skript etwa 130–165 Wörter, für lang (65–70 s) etwa 240–260 Wörter (Dutch Reach: 255 Wörter, 69,8 s). Nach der Aufnahme sofort messen; außerhalb der Spanne → Skript anpassen, bevor Bilder gebaut werden.

**Bild erzählt mit**
5. Text in der Welt statt Einblendungen: Schilder, die Figuren halten oder die hängen, Uhren, Kalender, Dokumente, Zähler. Einblendungen nur, wenn kein Requisit geht; dann Englisch.
6. Bild und Wort synchron: Requisit, Geste oder Zahl erscheint genau auf seinem Wort (Finger zählen mit, Uhr springt auf dem Wort).
7. Requisiten erzählen die Geschichte so, dass man sie ohne Ton versteht.

**Figuren**
8. Jede Hauptfigur tut in jedem Shot etwas mit den Händen (greifen, zeigen, tragen, trinken); nie nur dastehen.
9. Große, klare Mimik mit Augenbrauen und Mundform; Gefühl sofort lesbar und wechselt deutlich mit der Geschichte (Erwartung → Schock → Triumph). Jede Figur hat eine feste Grundstimmung.
10. Jede Figur hat ein Erkennungs-Requisit (Tasse, Uhr, Schild, Mütze).
11. Kleidung mit Details und Tuschelinien: Nähte, Knöpfe, Taschen, Flicken, Muster, Glanzlicht. Keine glatten Farbflächen.
12. Haare als geschlossene Form mit Strähnen-Linien, nicht als Perlenketten.
13. Nebenfiguren mit klarem Kostüm, Gesicht und Haltung; keine dunklen Klumpen, keine leeren Gesichter.

**Kulisse, Licht, Farbe**
14. Bild voll: keine leeren Flächen (kein leerer Boden im unteren Drittel); Muster auf Boden, Teppich, Wänden.
15. Drei Ebenen: Vordergrund-Element, Figur in der Mitte, Tiefe dahinter; Figur groß, gern angeschnitten.
16. Licht: warmes Hauptlicht, sichtbare leuchtende Quellen (Lampe, Feuer, Fenster), Glanzlichter, Kontrast warm/kalt. Nie flach und blass. Licht und Kontrast trennen die Hauptaktion vom Rest und markieren Szenenwechsel (z. B. Tag → Nachtblau).
17. Satte Gegenfarben (Rot/Türkis, Gold/Nachtblau) statt gedämpfter Töne.

**Kamera und Schnitt**
18. Wenige Orte (4–6), dafür lebendig: Bildwechsel alle 1–3 s durch Schnitt, Kamerabewegung (Push-in, Schwenk) oder neues Requisit im selben Raum. Harte Schnitte sind wenige; Übergänge gern durch Bewegung (Flug durch Wolken, Schwenk).
19. Untertitel kurz (1–4 Wörter je Einblendung), kontrastreich, in einer festen Lesezone in der Bildmitte, nie über dem Gesicht. Jeder neue Story-Beat bekommt einen Perspektiv- oder Einstellungswechsel.

**Ergänzt aus der Gemini-Analyse (5 Profi-Shorts, 18.12.2026)**
20. Jeder Satz löst eine sichtbare Ursache-Wirkung-Kette aus (etwas passiert, etwas reagiert), nicht nur Bebilderung.
21. Erklärungen als Alltags-Analogie im Bild (z. B. Dartscheibe als Verkaufsautomat, Schuhkarton als Größenvergleich), nicht als Text.
22. Komplizierte Regeln oder Abläufe mit farbigen Markierungen, Pfeilen oder einem einfachen Schema direkt in der Welt zeigen.
23. Geräusche betonen Bewegungen, Treffer und Übergänge (Whoosh beim Schwenk, Impact auf dem Schlüsselwort), nicht nur Atmosphäre.
24. Stimme dynamisch: Betonung auf Schlüsselwörtern, kurze Pausen vor der Pointe, wörtliche Rede mit anderer Färbung; kein gleichmäßiger Vortrag.
25. Gags und Impact-Frames landen exakt auf dem Wort (Frame des Wortbeginns aus den Wortzeiten).

**Schnitt und Kamera nach Vergleich Emu War gegen 5 Vorbilder (Gemini-Shotlisten, 19.12.2026)** – verbindlich, gilt vor Regel 18
Messwerte (Gemini, Rohdaten und Skript in `engine-ink/films/emu-war/review/cmp/`):

| | Schnitte/min | Shot-Median | Shots mit Kamerabewegung | Bewegung im Bild (0–3) |
|---|---|---|---|---|
| Emu War | 32,5 | 1,75 s | 19 % | 1,25 |
| 4 von 5 Vorbildern | 9–17 | 3,1–5,9 s | 0–65 % | 1,6–1,85 |

Eigene Messung Emu War (optischer Fluss): Kamera im Median ≈ 1 px/Frame bei 1080 px, knapp jede zweite Einstellung praktisch still. Unsere „Fahrten“ (0,3–0,7 Einheiten in 1,7 s) sieht man nicht.
26. **Schnittrate nach Format** (Format vor dem Skript festlegen und nennen):
   - **Erklärung** (ruhig, Schema, Ursache-Wirkung): 10–18 Schnitte/min, Shot-Median ≥ 2,8 s. Ein Shot trägt 2–3 Sätze. Schnitt pro Story-Beat.
   - **Story mit Pointen** (Comedy, Fiction, What-if): 20–35 Schnitte/min, Shot-Median 1,8–3 s. Schnitt auf dem Pointenwort ist erlaubt.
   - Für beide: kein Shot unter 1,2 s außer Impact-Inserts (höchstens 3 pro Film). In `build_film.py` nach Story-Beat oder Pointe schneiden, nicht nach jedem Satz.
   - Messwerte: Erklär-Short Samurai (47,9 s): ca. 12 Shots (Gemini). Story-Short Gold-Grey (63 s): ca. 29 Shots (Gemini), Median ca. 2 s.
27. **Bewegung im Bild statt Schnitt:** Innerhalb eines Shots wechselt der Inhalt durch Aktion (Figur läuft rein, Requisit fällt, Zähler springt, Emu rennt durch). Jeder Shot hat mindestens eine Aktion auf einem Schlüsselwort.
28. **Kamera sichtbar oder ganz still:** Entweder klar sichtbare Fahrt (Push-in ≥ 25 % Bildgröße über den Shot, Tracking mit dem Objekt, Zoom-Punch auf dem Wort) oder bewusst ruhig. Keine Mini-Drifts. Ziel: 35–60 % der Shots mit sichtbarer Bewegung.
29. **Vor dem Rendern prüfen:** Planwerte aus `film.json` (Schnitte/min, Shot-Median) ausgeben und mit dem Band des gewählten Formats aus Regel 26 abgleichen; erst dann rendern. qa_short-Fehler „Schnitte/min“ ist ernst zu nehmen, nicht als Messfehler abtun.

**Vorbilder des Nutzers** (Stil gefällt; vor dem Skript ansehen, wenn möglich): 
- https://youtube.com/shorts/v_34pSNZHxY (besonders)
- https://youtube.com/shorts/sdmj29cC3lY
- https://youtube.com/shorts/AHlWXzCO4HI
- https://youtube.com/shorts/OC1PUNLbcHM
- https://youtube.com/shorts/mvdD6aMkxyE
- „The Woman Who Kept Turning Off the Lighthouse“ (vom Nutzer hochgeladen, 18.12.)
- **Hochgeladen 19.12.2026, lokal als Datei** (MP4 nicht im Repo; Transkript und Gemini-Shotlisten im Repo unter `engine-ink/films/emu-war/review/refs/video/`):
  - „The Samurai Who Can Cut Everything“ (`samurai_*`, 47,9 s, **Format: Erklärung**, ruhig, ca. 12 Shots, Hook „This samurai could cut anything in one try.“). Hinweis: unter 61 s, für unsere Shorts gilt trotzdem mindestens 61 s.
  - „The Man Who Painted His Gold Grey“ (`gold-grey_*`, 63,0 s, **Format: Story mit Pointen**, ca. 29 Shots, Refrain „Real money needs a real safe.“ → Schleife „Real money needs a real barbecue.“).
  - Analyse gespeichert: `engine-ink/films/emu-war/review/refs/video/ANALYSE.md` (Kontaktbögen in `sheets/`, Transkripte, Gemini-Shotlisten). Diese Analyse zuerst lesen, nicht neu erzeugen, außer der Nutzer will es.
  - Vor dem Skript: Transkript und Shotliste lesen. Die MP4 liegen lokal im selben Ordner; falls nicht vorhanden, den Nutzer bitten, sie neu hochzuladen.

## Pflicht-Checks vor dem Render (Pilot „Laki“, 20.12.2026)
Vor jedem Probe-Frame und Vollrender abhaken. Ein offener Punkt heißt: nicht rendern.
1. **Skript:** Hook ist ein Rätsel mit benannter Hauptfigur. Jeder Satz ergibt einen Sinn (vorlesen lassen). Jede Zahl und Behauptung hat eine Quelle, sonst streichen.
2. **Figur:** Mindestens eine Hauptfigur handelt in jedem Shot (Hände, Mimik), hat ein Erkennungs-Requisit.
3. **Bild:** dicke Konturen, eine Hauptlichtquelle mit Schatten, keine leeren Flächen im unteren Drittel, Karten und Schilder lesbar (nichts am Rand abgeschnitten).
4. **Schnittband** vor dem Skript festlegen (Erklärung 10–18/min, Story 20–35/min) und nach dem Render messen.
5. **City-Cine-Standard für jedes Video** (Nutzer, 21.12.2026: „jedes andere Video soll das gleiche World-Building und Kamera- und Charakter-Movement haben“). `storyboard.py` prüft und bricht mit FEHLER ab, wenn etwas fehlt:
   - **World-Building:** echte 3D-Geometrie für jeden Ort (Häuser, Räume, Fahrzeuge, Verkehr oder Statisten), keine flachen Kulissen; Ort fehlt: neues Set nach `src/sets/city.js` bauen. Fahrzeuge fahren nie durch andere Objekte (Ausparken mit `pullOut`, Figur im Auto mit `seat`).
   - **Kamera:** Luftbild-Establishing am Anfang, mindestens 4 verschiedene Fahrten (establish, track, lowAngle, orbit, pushIn, Kran über `camera.keys` …), mindestens 80 % der Beats mit bewegter Kamera, Wechsel über Fahrt oder Überblendung statt vieler harter Schnitte.
   - **Figuren-Bewegung:** in jedem Beat bewegt sich etwas (Laufen/Rennen, Sprung, Posenwechsel, Greifen mit `grip`, Tür/Objekt über `anim`); Hände und Objekte bewegen sich zusammen; keine Figur steht länger als 2 s still.
   - Nach dem Render den Kontaktbogen im Halbsekunden-Raster auf Durchdringungen prüfen (Auto durch Auto, Figur in Wand, Kamera im Haus).

## Look und Bewegung (Nutzer, 19.12.2026) – verbindlich, Ziel: wie das Samurai-Vorbild
Handwerk übernehmen, keine Figuren, Sets oder Logos kopieren (Regel 2 PLAYBOOK).
30. **Konturen:** dicke, saubere schwarze Linien an Figuren und Requisiten. Kein Zielwert für den Kantenanteil (Nutzer, 22.12.2026): Leerer Boden ist okay, wenn der Blickpunkt klar ist.
31. **Licht und Schatten:** eine starke Hauptlichtquelle mit Schlagschatten, warmer Randlicht-Akzent, Bodenkontakt-Schatten bei jeder Figur.
32. **Tiefe:** drei Ebenen (vorn, Mitte, hinten), damit Kamerabewegung sichtbar wird. Tiefenunschärfe nur in Makro- und Großaufnahmen, nicht als Standard (Renderzeit, PLAYBOOK Look-Test).
33. **Kamera sichtbar bewegen:** Ziel mindestens 25 % Bildgrößenänderung pro Shot, sanft ein- und ausgefahren (ease). Emu War bewegte sich im Median nur etwa 1 px pro Frame: das ist zu still.
34. **Figuren leben:** Mund-Flattern beim Sprechen, Blinzeln, Gewichtsverlagerung. Keine stehenden Figuren über mehr als 2 s, außer bewusst.
35. **Übergänge über Bewegung:** Whip-Pan oder Match-Cut statt hartem Schnitt, wo der Inhalt passt. Bewegungsunschärfe nur bei Whip und Snap, und erst nach dem Renderzeit-Test (noch nicht umgesetzt, PLAYBOOK Abschnitt Noch offen).
36. **Impact-Frames:** kurzer Zoom oder Shake auf Schlüsselwörtern, mit dem Geräusch synchron.
37. **Gemini auf Zwischenstand:** nach dem ersten vollständigen Render Qualitätsprüfung gegen das Vorbild, nicht erst am Ende.

## Übergabe an ChatGPT (Nutzer, 19.12.2026)
Die Ideenpartner-Rolle für ChatGPT steht in `CHATGPT-HANDOVER.md` (Repo-Root). Wenn der Nutzer sie anfordert oder ChatGPT neu einführt, diese Datei zum Einfügen ausgeben. Vorher prüfen, ob Abschnitt 3 (bisherige Videos) und Abschnitt 5 (Regeln) noch zum Stand passen.

## Videos des Nutzers (verbindlich, ab 19.12.2026)
Jedes Video, das der Nutzer hochlädt, wird vollständig angesehen und ausgewertet, bevor du darauf antwortest oder etwas daraus ableitest:
1. Kontaktbogen über die ganze Länge (`fps=1/1.5`, Zeitstempel), bei mehr als 30 s in zwei Bögen. Jeden Bogen mit dem Read-Werkzeug ansehen.
2. Audio komplett transkribieren (faster-whisper small). Die Datei mit `soundfile` laden und als Array übergeben, `av`-Dateiöffnung schlägt in dieser Umgebung fehl.
3. Kategorie festlegen (siehe Themenfrage) und Ergebnis in `engine-ink/films/emu-war/review/refs/video/<name>/ANALYSE.md` ablegen, zusammen mit Bögen und Transkript. Das Video selbst bleibt lokal.
4. Unbelegte Behauptungen im Video werden nicht übernommen. Was du übernimmst, steht dort mit Begründung.
Beispiel: `refs/video/montana/ANALYSE.md` (Life-Hack, Kategorie d).

## Prozess-Optimierung (Nutzer, 19.12.2026) – gilt ab jetzt
- **Vorbilder nur einmal analysieren.** Ergebnis in `engine-ink/films/<thema>/review/refs/` ablegen; der nächste Chat liest nur. Neue Videos: Nutzer lädt die MP4 hoch (YouTube-Download wird geblockt).
- **Gemini frei nutzen**, auch mehrfach. Parallel laufen lassen (4 Prozesse), mit Wiederholschleife (503 = Überlast). Ergebnis als JSON speichern, Prompt aus `engine-ink/films/emu-war/review/cmp/gemini_shotlist.py` wiederverwenden.
- **Kontaktbogen statt Einzelbilder:** `fps=1/1.5` mit Zeitstempel, `tile`, dann mit Read ansehen.
- **Format zuerst festlegen** (Erklärung oder Story mit Pointen, Regel 26). Daraus folgt die Schnittrate, bevor das Skript steht.
- **Planwerte vor dem Render prüfen:** Schnitte/min und Shot-Median aus `film.json`.
- **Stills vor dem Full-Render:** eine Einstellung pro Set, nicht sofort alle Frames.
- **Ton:** `loudness.py … --overwrite` verwenden und danach immer neu encoden. Geräusche unter 0,1 s vermeiden (QA-Fenster).
- **Stimme:** Kontingent vorher prüfen (`account_get_usage`), dann einen Take.
- **Mechanische Schritte** (Encode, Konvertieren, Zählen) mit einem günstigeren Modell. Skript, Analyse und Regeln bei Opus.

## Besser als Dutch Reach (Nutzer, 21.12.2026: „Nicht schlecht. Es geht aber besser.“) – verbindlich für den nächsten Film
Nach Wirkung sortiert; 1, 3 und 5 bringen am meisten.
1. **Bilddichte:** Dutch Reach hatte 2 % Detail-Median (Ziel 3). Große einfarbige Flächen (rote Autoflächen, Ladenfronten, Gehwege) mit Mustern und Kleinteilen brechen: Plakate, Fugen, Schilder, Pflanzen, Fenstersprossen, Schmutz und Reflexe am Lack. Kein Zielwert für den Kantenanteil (Nutzer, 22.12.2026): Leerer Boden ist okay, wenn der Blickpunkt klar ist.
2. **Licht im Set, nicht im Encode:** Dutch Reach war zu dunkel gerendert und wurde erst durch die Kurve im Encode gerettet. Fülllicht und Belichtung im Set so setzen, dass look.py ohne Nachbearbeitung keine „dark“-Abschnitte meldet. Dämmerung nicht violett und matschig (b12–b16).
3. **Keine Durchdringungen:** Figuren gingen durch Obststand, Autotür, andere Radfahrer, Buch und Asphalt. Stürze, Haufen und Griffe an Requisiten in Stills Frame für Frame prüfen; Positionen mit Abstand setzen (Haufen gestaffelt in Tiefe und Höhe, Hände an Griffpunkten statt im Requisit).
4. **Figuren lebendiger:** Die Figuren sind Billboards, die sich bei Orbit und Kran nicht mitdrehen; extreme Nahaufnahmen zeigen das (Dutch Reach 1:04). Mehr Posen, echte Kopfdrehung, Mimik-Wechsel innerhalb eines Shots; Orbits um Figuren klein halten oder Halbprofil (`twist`) nachführen. Am aufwendigsten, weil es die Figuren-Engine betrifft.
5. **Kernmoment groß:** Die zentrale Aussage bekommt einen eigenen, starken Shot. Bei Dutch Reach fehlte die Großaufnahme Hand am Griff → Kopf zum Spiegel → Radfahrer im Spiegel.
6. **Bildaufbau:** Untertitel nie über Text im Bild legen (in Dutch Reach überdeckte er „INJURED“ auf der Tafel); Tafeln und Schilder nicht am Rand anschneiden; Hauptfigur nicht klein unter einem Schema verschwinden lassen (0:35–0:37); kein Shot endet vor einer leeren Wand.
7. **Hook:** Die Handlung steht im ersten Frame; kein reiner Dächer-Vorlauf (Dutch Reach: erste Sekunde nur Dächer).
8. **Musik:** Keine gleichförmige Schleife; Pointen mit Akzenten setzen (Stopp, Rekord-Kratzer, Stinger vor jedem Gag).

## Technische Lehren (18.12.2026)
- **Transkription lokal:** faster-whisper „small“, int8 auf CPU. Audio vorher mit ffmpeg nach 16 kHz mono WAV, mit `soundfile` als Array laden und übergeben (Dateipfad scheitert an der installierten `av`-Version).
- **Einzelbilder:** `ffmpeg -i v.mp4 -vf "fps=1,scale=180:-1,drawtext=text='%{pts\:hms}':x=4:y=4:fontsize=18:fontcolor=white:box=1:boxcolor=black@0.6,tile=10x4" -frames:v 1 sheet.jpg` (dann ab `-ss 40` weiter) – ganze Länge ansehen.
- **Harte Schnitte zählen:** `ffmpeg -i v.mp4 -vf "select='gt(scene,0.3)',showinfo" -an -f null -` (PySceneDetect zählt Einblendungen mit).
- **Große Ausgaben** (Logs, Renders, JSON) über `ctx_execute` von context-mode laufen lassen und nur das Ergebnis ausgeben.
- **Gemini hört kein reines Audio** („Kein Bild oder Video“): Ton in schwarzes MP4 packen (`ffmpeg -f lavfi -i color=c=black:s=360x640:r=10 -i vo.mp3 -shortest -c:v libx264 -c:a aac x.mp4`). Bei 503 mit Wiederholschleife (20 s Pause) arbeiten.
- **Fußrutschen und Kamera-Ruck (20.12.2026):** `node tests/geo.mjs <film> 1 <von> <bis>` (nur mit Schritt 1) meldet stehende Figuren, die im Bild > 2 px wandern, und Kamera-Spitzen (Beschleunigung > 4× Median der Einstellung, Drehsprünge). Die Zeile „Messwerte“ zeigt die Höchstwerte. Ganzer Film dauert > 15 min: in 4 Bereichen parallel laufen lassen. Nappuccino: keine Befunde, Kamera max. 1,5× Median, Drehung max. 0,1°/Frame.
- **Wortzeiten direkt von ElevenLabs (geprüft 20.12.2026, nocodehack/animation-engine):** Das ElevenLabs-MCP (`creative_generate_speech`) liefert keine Zeitstempel; der API-Endpunkt `with-timestamps` bräuchte einen eigenen API-Schlüssel, den die Sitzung nicht hat. Darum bleibt faster-whisper. Erst umstellen, wenn der Nutzer einen Schlüssel für api.elevenlabs.io hinterlegt (über request_credential, nie im Chat).
- **ElevenLabs:** vor der Stimme `account_get_usage` prüfen; Text ohne Tags ≈ 1.100 Zeichen, mit Tags ≈ 1.300. Free-Tier hat 10.000/Monat.
- **Pausen straffen:** `tools/tighten_short.py raw.flac words.json vo <tempo> <pausen-idx> <idx:sekunden>` (Emu War: SCRIPT.md, Abschnitt Stimme). Danach Whisper-Gegenprobe.
- **Ton-Master:** `loudness.py … --overwrite` (sonst bleibt das alte mix.wav stehen und encode.sh nimmt es). MP4 > 100 MB: `-crf 21` in encode.sh.
- **qa_short „leisestes Geräusch“:** misst 150 ms ab Cue-Zeit, mix.py setzt aber 30 ms vorher ein. Sehr kurze Klicks (< 0,1 s) fallen dadurch fast ganz aus dem Fenster und melden −40…−80 dB, obwohl hörbar. Längere Dateien nehmen oder Messwert direkt nachprüfen.
- **Engine-Pakete (Dutch Reach, 21.12.2026):** In einem frischen Klon fehlt `engine-ink/node_modules`; ohne `PATH=/opt/node24/bin:$PATH npm ci` in `engine-ink` laufen Stills und Render in einen TimeoutError.
- **Kamera-Winkel in storyboard.py:** `angle` = Richtung Motiv→Kamera, 0 = +z, 90 = +x (Front des Heldenautos), 180 = −z (Fahrerseite). Bei `camera.keys` nie den Blickpunkt von vorn nach hinten durch die Kamera-Position wandern lassen (linear interpoliert: Bild zeigt kurz Karosserie oder Schwarz); Zwischen-Key mit Blick zur Seite setzen. Rad- und Fußwege nie zwischen Kamera und Figur kreuzen lassen, außer als Vordergrund-Wisch mit ≥ 1 m Abstand. Im Hochformat sind bei 3–4 m Abstand nur ca. 1,8 m Breite sichtbar: zwei Figuren nebeneinander höchstens 1,2 m auseinander, besser in der Tiefe versetzt.
- **Look im Encode statt Neurender:** `curves=all='0/0 0.2/0.3 0.6/0.74 1/1'` vor der Farbraum-Umrechnung hob in Dutch Reach Kanten 10,6 → 11,7 % (MP4) und beseitigte alle „dark“-Abschnitte von look.py; reines `eq=gamma` hellt auf, senkt aber die Kanten. Einzelne Shots per `eq=gamma=1.25:enable='between(t,a,b)'`. Varianten vorher auf jedem 10. Frame messen (Kanten wie analyze2, Luma je 3 s).
- **Gemini:** Das MCP-Werkzeug bricht bei einem 70-s-Video nach 60 s ab; dann direkt per Python (Zeile oben, `GEMINI_API_KEY=proxy`) mit Wiederholschleife.
- **qa_short-Schnittband:** prüft noch 15–21 (Hook) / 10–16 (Rest). Für Format Story gilt laut Regel 26 das Band 20–35; Dutch Reach liegt mit 22,3/min darin, qa_short meldet trotzdem FEHLER.
- **Push:** Wenn GitHub 403 meldet, das Repo mit `add_repo` (Schreibzugriff) an die Sitzung hängen lassen; Push mit `git -c push.negotiate=true push`.

## Fakten (verbindlich)
**Games (Nische ab 21.12.2026):** jede Behauptung mit Quelle und Link (bevorzugt Entwickler, offizielle Wikis, Patch Notes, Interviews, seriöse Fachpresse), Quellen in SCRIPT.md und in der Beschreibung. Nicht abrufbare Quellen nicht zitieren. Nichts erfinden. Mysterien: jede Aussage als **bestätigt**, **Theorie** oder **Fan-Mythos** kennzeichnen, im Skript und, wo nötig, im Sprechertext. Daves Erlebnis ist die Inszenierung; die Mechanik dahinter muss stimmen. Keine Leaks, keine Cheat-Anleitungen, keine Originalmodelle, Logos, Spielaufnahmen oder Original-Sounds. Reale Entwickler nicht als erfundene Figuren darstellen.

## Werkzeuge und Lizenzen
**Werkzeuge (Nutzer, 19.12.2026):** Erlaubt ist alles mit Lizenz, die gewerbliche Nutzung und Monetarisierung erlaubt. Prüfe die Lizenz im Repo (LICENSE) und notiere sie in `CREDITS.json`. blender-shorts-Kit bleibt verboten (Qualität, nicht Lizenz). cartoon-shorts-kit (MIT) dient seit 22.12.2026 nur als Technik-Vorlage für flache Figuren: weiche Konturen, Schatten passend zum Szenenlicht, Gesichtswechsel, feste Füße. Seine Figuren, Sets und sein Motor werden nicht benutzt; wird Code übernommen, kommen die MIT-Hinweise mit ins Repo. KI-Figuren: vorerst nicht, soll im nächsten Versuch getestet werden. Lizenz vorher prüfen; Tencent Hunyuan 3D schließt die EU aus und ist für Veröffentlichung in Deutschland ungeeignet.
Erlaubt: ffmpeg-skill, style-short, claude-animation-skills, threejs-game-skills (MIT); sfx-kit (CC0); librosa (ISC); three.js, Tone.js (MIT); PySceneDetect (BSD-3); Poly Haven, freesound-CC0 (in CREDITS.json). Nicht: blender-shorts-Kit (keine Lizenz), KI-Videogeneratoren, KI-Figuren, App-Repos. KI-Horizont nur im Test oben. Urteile: REPOS.md.

## Vorlagen
- **City-Cine = Stil-Vorbild für alle neuen Filme** (Nutzer, 21.12.2026). **Kino-Upgrade** (21.12.2026, Vorbild „The Spike Effect“, Analyse `engine-ink/films/emu-war/review/refs/video/spike-effect/ANALYSE.md`): **vor dem Storyboard `engine-ink/CINEMATIC.md` lesen.** Neu: Stadt-Set `city` mit echter Geometrie, Heldenauto mit Tür und Innenraum, Kamera-Kurven (`camera.keys`), Mitfahrt (`follow`), Erschütterung (`shake`), Kamera-Schutz (`camSafe`, Log auf `camera inside` prüfen), `jump`, `walk.run`, und `engine-ink/storyboard.py` (Beats mit benannten Fahrten -> film.json + Planwerte). Demo `engine-ink/films/city-cine/`. Neue Filme bauen ihre Shots als `storyboard.json` statt Koordinaten von Hand; die Kamera fährt, statt zu schneiden (Vorbild: 4 harte Schnitte in 60 s).
- **Dutch Reach** (`engine-ink/films/dutch-reach/`, 21.12.2026, Life-Hack d, 69,8 s, 31 Beats aus `make_storyboard.py` → `storyboard.json`): Stadt-Set mit Radweg (`opts.bikeLane`, Rad-Symbole, Türzone, Asphalt-Flicken, Gullys), Menschen auf Rädern (`bike:{}`, `walk.ride`, Stürze über `crash` mit `side`), Straßen-Requisiten in `src/sets/cityprops.js` (Aufsteller, Obststand mit rollenden Äpfeln, Pizzakartons, Zettel an der Scheibe, Bogen-Pfeil mit Bodenschrift, Sichtkegel, Anzeigetafel mit Zählern, Straßenschild; alle über `state`/`anim`), Türgriff-Griffe `handle`/`handleFar`, Pose `reachAcross`, Griff zeitgesteuert `[{at,grip}]`, `twist` (Halbprofil), Props `apple` und `book` (Text über `note`, Zeilen mit `|`), Heldenauto mit Rennstreifen, Nähten, Spiegeln, Kennzeichen, Armaturen. Encode mit Kurve (siehe Technische Lehren). QA: check.py 0/0, −14,1 LUFS / −4,1 dBTP, keine dunklen Abschnitte, Kanten 11,7 % (Ziel 15 nicht erreicht), Detail-Median 1,99 % (Ziel 3 nicht erreicht); die Pflicht „Sets vor dem Render auf Kanten ≥ 15 % nachrüsten“ wurde trotz Nachrüstung (Stills 8,7 → 9 %) nicht erfüllt. Nahaufnahmen am roten Auto sind die schwächsten Shots.
- **Nappuccino** (`engine-ink/films/nappuccino/`, 20.12.2026, vom Nutzer als bisher bestes Video bewertet): **Menschen-Figuren** (`cast.body='human'`, `src/human.js`, nach dem Design-Sheet des Nutzers; ab jetzt sind alle Figuren Menschen in diesem Stil). Sets `src/sets/napoffice.js` (Büro mit KI-Fensterbild) und `src/sets/nap.js` (Pausenecke, Labor, Schema-Tafel, Rastplatz; Helfer live/sign/farPlane/tiles). Neuer Actor-Schlüssel `bob:[{at,dy,tilt,frames}]` (Zusammensacken, Kippen). Props: Keyframe-Drehung heißt `rot`. `audio/mix.py` muss die Stems `music_only.wav`/`sfx_only.wav` schreiben, sonst scheitert qa_short. tighten_short schreibt `vo.wav`. Offene QA: Kanten 12,3 % (Ziel 15), Detail-Median 1,78 % (Ziel ≥ 3); Labor, Tafel, Rastplatz brauchen mehr Muster und Konturen.
- **Pflicht ab dem nächsten Film (Nutzer, 20.12.2026: „beim nächsten Mal besser“):** Jedes neue Set vor dem Full-Render per Still auf klaren Blickpunkt und Detail ≥ 3 % prüfen (`tools/qa_short.py`-Messung auf den Stills) und nachrüsten (Muster, Konturen, Kleinteile, keine großen glatten Flächen), bevor gerendert wird.
- **Train Seat** (`engine-ink/films/train-seat/`, 21.12.2026, Fantasy b1, 58,1 s, alte Stimme; vom Nutzer so abgenommen, Ausnahme von der 61-s-Regel nur für diesen Film): Engine-Fixes, die jetzt für alle Filme gelten: Knie knicken beim Gehen und Sitzen nach vorn (`src/human.js`); `sitDir` (−1/1) legt die Beine beim Sitzen zur richtigen Seite, `build_film.py` berechnet ihn pro Shot aus der Kamera (Beine zum Gang, nie zur Wand); Hintergrund-Unschärfe `dof` (BgBlur in `src/post.js`, alles außer Figuren-Maske; Nutzer: „leicht verschwommen“, freigegeben: weit 1,5, mittel 3, nah 4); erstes Gesicht jeder Figur braucht eine Zeitangabe, sonst bleibt es neutral (in Train Seat behoben, Nappuccino hat den Fehler noch). Lehren: Kamera nie in Requisiten oder hinter Säulen stellen; schräge Blicke durch Fenster brauchen seitliche Horizont-Flächen; Hauptfigur in Mengen-Shots nicht hinter Statisten verstecken; das ganze Video im Halbsekunden-Raster selbst ansehen, bevor ich es dem Nutzer zeige. Offen geblieben: Mengen-Figuren überschneiden sich (s04, s17), Bobs Beine schweben beim Aufwachen (s08).
- **Emu War** (`engine-ink/films/emu-war/`, 19.12.2026): gleiche Kette plus KI-Horizont, Schreibtisch-Insert-Set `src/sets/emudesk.js` (Karte, Kalender, Zähler, Zeitung, Bericht, Bauplan), Außen-Sets `src/sets/wheatbelt.js`, Emu-Figur `src/emu.js`, eigener Marsch `audio/score_tone.js`. Offene QA-Punkte stehen in `films/emu-war/QA.md` (Schnittrate über PLAYBOOK-Ziel, Kanten 11 %).
- King Von (`engine-ink/films/king-von/`): fertig, aber schwächer (cartoon-shorts-kit, gelöscht); nur Skript-Struktur und Fakten-Regeln übernehmen, nicht den Code.

## Feste Regeln
- Commit und Push auf den Projekt-Branch, wenn Änderungen fertig sind.
- Nichts als „getestet“ melden, was nicht getestet wurde.
- Videos, die ich hochlade, vollständig ansehen und die Tonspur komplett transkribieren.
- Keine Modellbezeichnung in Commits oder Repos.
- Am Ende NEXT-CHAT-PROMPT.md aktualisieren und mir den Startsatz geben.
