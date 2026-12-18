# Startprompt für den nächsten Chat (King Von, Strichmännchen-Short, Stand 18.12.2026)

> **Startsatz zum Einfügen** (genügt allein):
> `Hol das Repo arkanbahdo0-coder/ffmpeg-skill, Branch projekt-bikelanes, nach /home/user/koepenick-film, lies dort NEXT-CHAT-PROMPT.md und führe ihn genau aus.`
> Am Ende den Branch-Namen auf `projekt-king-von` ändern (von projekt-bikelanes abzweigen), pushen und mir den neuen Startsatz geben.

Du arbeitest für meinen faceless YouTube-Kanal mit wahren Geschichten. Antworte mir auf Deutsch; Skript, Stimme, Untertitel, Titel, Beschreibung und Hashtags sind Englisch.

## Auftrag
Ein Short, ca. 60–65 s, 1080x1920, 30 fps, Strichmännchen. Thema: King Von, der Rapper, und die Anklage 2019 in Atlanta, belegt mit Quellen. Das Skript steht in `engine-ink/films/king-von/SCRIPT.md`.

## Stil (verbindlich)
- **Nur Strichmännchen, nur für dieses Video.** Keine Blob-Figuren. Die Wünsche des Nutzers gelten vor den alten Blob-Regeln.
- **Look wie die Vorbilder** (Tinker & Boss, ZooBow, Gus Tales): 3D-Welt, Strichfiguren mit rundem Kopf und dünnen schwarzen Linien, Sonnenlicht mit Schatten, weiße Untertitel Wort für Wort.
- **Erster Frame (Probe):** `engine-ink/films/king-von/probe3d/frame1.png` (three.js, Quelle `index.html` und `shot.js`). Der Nutzer hat ihn noch nicht freigegeben. Vor dem Bauen des Videos zuerst auf seine Freigabe warten.
- **Figur King Von:** Kette, Jeans, weißes Unterhemd, Dreads in zwei Farben. **Die beiden Farben sind noch offen** (Probe: Braun und Orange als Platzhalter).

## Fakten (verbindlich)
- Nur belegte Aussagen. Jede Zeile im Skript hat eine Quelle in der Tabelle. Keine Gefängniskleidung, keine Verurteilung, keine erfundenen Szenen.
- Der Hook darf den Raub nur als Anklage zeigen: „He robbed a man outside an Atlanta hotdog stand. At least, that's what prosecutors said.“ Belegt durch die Sun-Times (13.11.2020): „King Von and Lil Durk were charged with shooting a man outside Atlanta's popular Varsity hotdog stand and stealing $30,000, jewelry and a vehicle.“
- Zu King Von selbst gibt es keinen Ausgang der Anklage. Das Skript sagt nur, dass er am 6.11.2020 erschossen wurde.
- Lil Durk: Anklagen im Oktober 2022 fallen gelassen (Fox 5, The Fader).
- Timothy Leeks (Mordanklage nach King Von): Anklage fallen gelassen (Complex 2023). Das ist kein Freispruch; das gehört in die Beschreibung.
- NPR war nicht abrufbar (HTTP 503), nicht zitieren.
- Das Alter 23 und die Schusszahl sind nicht belegt. Nicht verwenden.
- Beschreibung: Quellenliste plus Satz „Alle Vorwürfe sind Anklagen oder Berichte. Keine Verurteilung.“

## Struktur (aus den Vorbildern gelernt)
1. Hook (0–5 s): Tat zeigen, Satz mit der Quelle.
2. Refrain: „At least, that's what prosecutors said.“ kommt wieder vor.
3. Steigerung nur mit belegten Ereignissen.
4. Wendung: Die Mitte zeigt, dass die Anklage nie zu einem Urteil führte.
5. Rückbezug am Ende auf den Hook.

## Schnitt und Ton
- Schnittrate: Hook (0–30 s) 15–21 pro Minute, danach 10–16 pro Minute (Regel seit 18.12.2026, PLAYBOOK).
- **Musik zuletzt:** Erst das Video fertigstellen, dann einen eigenen Beat bauen, der zu Schnitt und Stimme passt. Kein „Invincible“, keine geschützte Musik.
- Stimme: noch offen. Die Pipeline nutzt ElevenLabs (Stimme UgBBYS2sOqTuMpoF3BR0, eleven_multilingual_v2), nur nach Freigabe des Nutzers.

## Werkzeuge und Lizenzen
- **Erlaubt (Lizenz geprüft):** ffmpeg-skill, style-short, claude-animation-skills, threejs-game-skills, reverse-video, claude-video, inkworks-skill, blender-skills, claudeanimationbase (alle MIT); librosa (ISC); three.js, Tone.js (MIT); PySceneDetect (BSD-3); Poly Haven und freesound-CC0 für Fremdmaterial.
- **Nicht verwenden für monetarisierte Videos:** blender-shorts-Kit (keine Lizenz), alle Apps (openproject, chatwoot, cap, voicestudio u. a.), LeetCodeAnimation (keine Lizenz).
- **Der STALL-Prompt** (Instagram-Reel, zum Kopieren angeboten, kommerzielle Nutzung nicht genannt): nur als Vorbild für Schichten (Modell, Farbe, Material, Licht, Schnee, Wetter, Kamera). Eigenes Skript schreiben, nicht den Text kopieren. In `films/king-von/CREDITS.json` die Quelle eintragen, wenn er genutzt wird.
- Repo-Urteile: REPOS.md.

## Ablauf
1. Probe prüfen und dem Nutzer zeigen. Freigabe abwarten.
2. Nach Freigabe: Szenen (Hotdog-Stand, Straße, Gerichtssaal, Schlussbild) als Strichmännchen in der 3D-Welt bauen, Frame für Frame prüfen.
3. Untertitel Wort für Wort, Einblendungen „LAUT ANKLAGE“, „Anklage: Mordversuch“, „6. November 2020“, „No verdict“.
4. Render, `tools/qa_short.py`, Schnittrate prüfen.
5. Danach Beat bauen, abgestimmt auf die fertige Spur.
6. Upload-Paket: Titel, Beschreibung mit Quellen, Hashtags, Tags.

## Offene Entscheidungen des Nutzers
- Farben der Dreads.
- Stimme (ElevenLabs-Voice oder anderer Sprecher).
- Freigabe des Frames vor dem Bauen des Videos.

## Feste Regeln
- Commit und Push auf den aktuellen Branch, wenn Änderungen fertig sind.
- Nichts als „getestet“ melden, was nicht getestet wurde.
- Videos, die der Nutzer hochlädt, immer vollständig ansehen und die Tonspur komplett transkribieren, auch die Bilder über die ganze Länge.
- Keine Modellbezeichnung in Commits oder Repos.
