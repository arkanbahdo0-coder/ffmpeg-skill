> **Nische geändert (21.12.2026):** Der Kanal heißt jetzt „Die seltsame Seite von Games“. Regeln: NEXT-CHAT-PROMPT.md, Abschnitt „Nische“. Die Zusammenfassung unten beschreibt die alte Nische (wahre Geschichten).

# Zusammenfassung des bisherigen Chats (Stand 15.12.2026)

**Projekt:** faceless Cartoon-Videos mit wahren Geschichten für YouTube und TikTok. Claude ist Regisseur, Animator und Ingenieur. Mit dem Nutzer wird Deutsch gesprochen; alle Inhalte (Skript, Stimme, Untertitel, Titel) sind Englisch.

**Feste Regeln des Nutzers:**
- keine KI-Offenlegung, die setzt der Nutzer selbst;
- kein Call to Action;
- nie selbst hochladen; die E-Mail des Nutzers bleibt privat;
- „getestet“ und „nur Theorie“ klar trennen;
- bei Fehlern nur das Fehlerhafte neu rendern;
- wenn der Nutzer weg ist, selbst die logischere Variante wählen und begründen;
- TikTok-Outros in Zielvideos ignorieren;
- main bleibt unberührt, alles liegt auf Branches.

## 1. Köpenick-Longform (fertig und vom Nutzer hochgeladen)
- „The Shoemaker Who Arrested a Mayor (The Captain of Köpenick)“, 16:9, 6:23, 7 Kapitel.
- Ablauf: Analyse der Zielvideos → Skript → Stimme (ElevenLabs `UgBBYS2sOqTuMpoF3BR0`, Wortzeiten mit Scribe) → Beat Sheet mit 168 Shots → Look-Test → Render.
- Version 2 brachte eine belebte Außenwelt.
- Version 3 behob die Kritik des Nutzers:
  - Laufen mit Knien;
  - Kamera nie durch Wände (Prüfer für Raumgrenzen und Geometrie);
  - keine schwebende Frau, keine weiße Leere;
  - ruhigere, natürliche Kamera.
- Upload-Paket geliefert: Titel, Beschreibung, Tags und Hashtags, SRT, Thumbnail-Prompt für ChatGPT (mit „RATHAUS“-Korrektur), Upload-Zeit 17–19 Uhr deutscher Zeit, Freitag bis Sonntag.
- Quellen in `film/`; Render-Frames und der 1080p-Master sind nicht im Repo.

## 2. Infrastruktur auf GitHub (`arkanbahdo0-coder/ffmpeg-skill`, Branch `koepenick-film`)
- `PLAYBOOK.md`: Regeln, Zielwerte, Ablauf, Engine, alle Erkenntnisse, QS, Upload-Paket.
- `NEXT-CHAT-PROMPT.md`: Startprompt für den nächsten Chat.
- `tools/`: Einrichtungsskript für neue Sitzungen (`setup_workspace.sh`), Umschalten zwischen 9:16 und 16:9 (`set_format.py`), Frame-Scanner (`scan_frames.py`).
- Verbundene Repos:
  - ffmpeg-skill: Mix und YouTube-Check, im Einsatz;
  - claude-video (`/watch`): für die Analyse von Zielvideos, im Playbook;
  - librosa, pixelfx, react-three-rapier, basic-memory, t3code: verbunden, nicht eingesetzt.
- Verworfen: das Fotorealismus-Paket (vom Nutzer abgelehnt) und die Block-Reels (passen nicht zum Kanal).

## 3. Neuer Short-Standard: „Ink-Stickmen Story-Short“
- Flache 2D-Strichfiguren in gemalten, beleuchteten 3D-Sets, 9:16, **mindestens 61 s (Regel des Nutzers wegen Monetarisierung)**, ca. 170–180 Wörter, ein Wort pro Untertitel.
- Story-Formel in 8 Beats: Paradox als Hook → … → Mechanismus → Schlusssatz greift den Hook auf.
- Im Repo: `styles/ink-stickmen/` (SPEC, Style-Bible-PDF, Referenzbilder) und Playbook-Abschnitt 2b. Abweichungen von der Vorlage: nur wahre Geschichten, eigene Figuren, Playwright, three.js per npm.
- **Look-Test v1 ist vom Nutzer freigegeben** und liegt in `engine-ink/` (three.js r187):
  - Inhalt: Archivbeamter mit Stempel, Lichtstrahl, Staub, echter Schatten, Gesichtswechsel, Snap-Zoom, Untertitel im Stil der Vorlage.
  - Renderzeit: ca. 0,56 s pro Frame mit 4 Workern, also ca. 17 min für einen 60-s-Short.
  - Bildwerte nah an den Referenzen, Kontrast etwas darunter.

## 4. Erster Ink-Short „The Great Seal Bug“ (fertig, Branch `projekt-great-seal`)
- Story: Holzadler von Sowjetkindern (1945) mit passiver Wanze, 7 Jahre unentdeckt.
- 61,6 s, 30 Shots, 4 Sets (Arbeitszimmer Tag/Nacht, Festsaal, Straße, Abhörraum).
- Stimme ElevenLabs, 1 Take (943 Credits), Tempo 1,0.
- QS: `check.py` 0 Fehler, −14,1 LUFS, TP −1,1 dBTP. Upload-Paket in `engine-ink/films/great-seal/UPLOAD.md`.
- Engine jetzt datengetrieben: `films/<slug>/build_film.py` → `film.json` → `render.mjs` (4 Worker, ~16 min) → `audio/mix.py` → Encode mit Farbkorrektur → `loudness.py --tp -1` → `check.py`.
- Prüfer: Kadrier-Check im Builder, `tests/geo.mjs` (Wand, Füße, Schatten, Verdeckung), `tests/stills.mjs` (Kontaktbogen).
- Bekannte Schwächen: Sättigung zu hoch (im Encode auf 114 gesenkt, Referenz 86), Kontrast/Kanten unter Referenz, Hammer in s17 kaum sichtbar, Kapsel wirkt wie Dose, steife Laufbeine.

## Offen (nächster Chat laut `NEXT-CHAT-PROMPT.md`)
- Nächster Short nach demselben Ablauf, mindestens 61 s.
- Bereits verwendet: Onoda, Arthur Stace, Ferdinand Cheval, Wilhelm Voigt, Great Seal Bug.
- Vorher ElevenLabs-Credits prüfen (~1.000 pro Short, gemessen: 943).

## Blob-Welt-Shorts (Stand 13.12.2026)
Format „Blob-Welt Story-Short“: 9:16, mindestens 61 s, Blob-Figuren (`body: "blob"` in cast.json, `src/blob.js`), Held türkis #2fb5a6 mit gelbem Schal. Ablauf A–H wie in PLAYBOOK §5 „Blob-Welt“.

| Short | Branch | Länge | Stand |
|---|---|---|---|
| „Jack the Signalman“ (Pavian als Weichensteller) | `projekt-jack` | 67,5 s | fertig, Upload-Paket geliefert |
| „The Human Ruler“ (Oliver Smoot, MIT 1958) | `projekt-smoot` | 69,4 s | fertig, Upload-Paket geliefert |
| „The Man Who Posted Himself“ (Reg Spiers, 1964) | `projekt-spiers` | 63,5 s | fertig, Upload-Paket geliefert (MP4 nicht im Repo, 95 MB) |
| „The Bridge That Moved to the Desert“ (London Bridge, Lake Havasu, 1968–71) | `projekt-havasu` | 64,7 s | fertig, v2 nach qa_short.py geliefert (Ratssaal heller, Ticken hörbar; MP4 nicht im Repo) |
| „The Hotel That Climbed Out of the Mud“ (Raising of Chicago, Tremont House 1861) | `projekt-chicago` | 65,7 s | erster Film im Look „Spielzeugwelt“; Figuren-Körper direkt aus dem Nutzer-Zielbild (Sprites, ESRGAN), Körper biegt/tanzt (MP4 nicht im Repo) |

Vorlage für den nächsten Short: `engine-ink/films/havasu/` auf `projekt-havasu` (mit Auto-Aim im build_film.py, Tone.js-Partitur, Belichtung je Set) (build_film.py, cast.json, audio/mix.py, make_srt.py, SCRIPT.md, UPLOAD.md).

**Feedback des Nutzers zum Ton:**
- Lange, breitbandige Geräusche nerven schnell. Bei Jack war der Zug zu laut. Nach dem ersten Auftritt einen anderen, leiseren Sound nehmen. Pfiff und Dampf waren gut.
- Applaus ist erwünscht, aber nur als saubere, leise Aufnahme. Der alte Applaus (#51743) klang schlecht, ersetzt durch #637159.
- Musik: Der Nutzer hat für Smoot eigene Musik geliefert („Meaningful Love“, aus einem TikTok-Clip). Das Rechte-Risiko bei Content ID ist genannt. Die Musik liegt etwa 8 dB unter der Stimme (Musik −21 im Mix). Das war dem Nutzer recht, vorher war sie ihm zu leise.
- **Fehler bei Smoot:** mix.py schreibt `mix_raw.wav`. Gemuxt wurde dreimal die alte `mix.wav`. Deshalb jede Tonänderung am fertigen MP4 nachweisen.

**Offene Schwächen für die nächste Runde:**
- Kanten etwa 10–11 %, die Referenz liegt bei etwa 15 %.
- Schwarzanteil 17–18 % in Nachtfilmen.
- Liegende Figuren wirken in Längsansicht wie flache Aufsteller.
- Trage-Shots sind eng.
- Einzelne dunkle Shots, z. B. die Baustelle bei Smoot.
- Laufbeine sind kaum in Nahaufnahme zu sehen.

**Hinweis ElevenLabs:** Bisher wurde im Free-Tarif generiert. Vor der Monetarisierung beim Nutzer prüfen lassen.

**Bereits verwendete Geschichten:** Onoda, Arthur Stace, Ferdinand Cheval, Wilhelm Voigt, Great Seal Bug, Jack the Signalman, Oliver Smoot, Reg Spiers, London Bridge/Lake Havasu, Raising of Chicago (Tremont House), Parcel Post Bank Vernal.

**Repos des Nutzers (Dezember 2026):** 18 Repos liegen in der Sitzung unter `/home/user/arkanbahdo0-coder/`. Genutzt für Spiers: vanta (Wolken-Shader, MIT, umgebaut), claude-animation-skills/map-route (Idee für den Karten-Insert, MIT), librosa (Geräusch-QS). pixelfx verworfen (Pixel-Look passt nicht). Seit 13.12. 30 Repos gerankt; Top 10: style-short, inkworks-skill, claude-animation-skills, ffmpeg-skill, threejs-game-skills, reverse-video, librosa, vanta, claude-video, pixelfx. Alle Top 10 sind getestet, dazu 5 neue Empfehlungen (webgl-outlines, pmndrs/postprocessing, theatre, PySceneDetect, pedalboard), lokal geklont unter `/home/user/arkanbahdo0-coder/`. Runde 4 (n8ao, three-good-godrays, meshline, Tone.js, matchering) ebenfalls geklont und getestet. Übernommen: SMAA (Schalter), Staub-Effekt, caption.py mux, PySceneDetect, dicke Kanten für Nebel-Totalen, Musik: Tone.js + matchering, vom Nutzer gewählt, Standard ab jetzt; Spiers damit neu abgemischt. Ergebnisse in PLAYBOOK 5 „Repo-Tests“.

**Havasu gegen Spiers (gemessen am fertigen MP4):** Schnitte 15,8/min (PySceneDetect, 17 erkannte Schnitte; geplant 19, Whip und Dissolve werden nicht erkannt) statt ~28; detail.py-Median 3,90 % statt 2,6 % (p10 1,97 statt 0,9); erstes Bild 1,88 % statt 1,15 %; analyze2 Kanten 15,4 %, Schwarz 7,8 %; check.py 0 Fehler/0 Warnungen (−14,4 LUFS, −2,5 dBTP). Neue Sets: havasu (Wüste, Brücke mit steinweiser Verkleidung, Kanal, Flutung, Eröffnung), thames (Nebel, Pegel, Verkehr, Abbau), council, tycoon (Flipchart-Preis), canal (Panamaschleuse), road mit `look:'arizona'`.

**Workflow ab 14.12.2026:** `tools/shot_preflight.py` vor dem Render, `tools/qa_short.py` nach dem Encode (Bericht QA.md), `tools/hf_overlay/overlay.sh` (hyperframes) für 2D-Overlays. 6 weitere Repos kurz getestet (REPOS.md): hyperframes übernommen, Rapier als nächster Kandidat, blender-skills als Nachschlagewerk, context-mode/basic-memory/claude-memory-compiler nicht. Startprompt für den nächsten Chat: `NEXT-CHAT-PROMPT.md` (Branch projekt-havasu).
Havasu v2 (qa_short.py): check.py 0/0, Kanten 16,3 %, Schwarz 6,9 %, Detail-Median 4,08 %, keine dunklen Abschnitte, 15,8 Schnitte/min, Ton-Korrelation 0,9995. WARN: s10 (0,26), s15 (Kanten 1,7 %), s20 (0,29), s05 (0,29).

### Stilwechsel ab dem nächsten Short (14.12.2026)
Vergleich mit erfolgreichen Roblox-Story-Shorts (Nutzer-Screenshots, PLAYBOOK „Stilvergleich“): unsere Bilder wirken grau und schmutzig (Grade sat .85, Tuschekanten, Punkt-Texturen), die Welt endet am Bildrand. Ab dem nächsten Video: Look „Spielzeugwelt“ (satte saubere Farben, Himmel, keine Konturen, Kanten 3–7 %), Orte mit Mittelpunkt und Übersicht-dann-nah, bewohnte Welt, namenlose Komparsen-Blobs erlaubt. Messen mit `tools/ref_look.py`. Havasu bleibt unverändert.

### Freigabe 14.12.2026
Nutzer: „Du darfst ab jetzt alles verwenden, ob Sounds, Musik oder Modelle; verändere alle Regeln nach Belieben, solange die Videos besser werden.“ Umsetzung und Grenzen (Lizenzen, Content ID, CREDITS.json, eigene Hauptfigur) in NEXT-CHAT-PROMPT „FESTE REGELN“ und PLAYBOOK.

### Chicago (15.12.2026)
- Geschichte: Chicago hebt 1861 das sechsstöckige Tremont House mit Wagenhebern um ca. 6 Fuß, während das Hotel geöffnet bleibt (Pullman, Signal-Pfiff, halbe Drehung je Mann). Skript, Quellen und Vereinfachungen in `engine-ink/films/chicago/SCRIPT.md`.
- Neuer Look „toy“ (`src/world.js`), neue Sets `chicago` und `tremont`.
- Erst mit 3D-Toon-Blob (`src/toon.js`) gebaut. Dann hat der Nutzer ein Zielbild der Figur geschickt und verlangt: alle Figuren 1:1 so, als 2D. Umgesetzt als `style:"target"` (src/blob.js) und 2D-Komparsen (`crowd(...,{flat:true})`). Das ist ab jetzt der Standard für alle Figuren.
- Ton: ElevenLabs-Stimme, 62 CC0-Geräusche, Tone.js-Partitur + matchering, Mix −14 LUFS.
- Vorlage für den nächsten Short: `engine-ink/films/chicago/` auf `projekt-chicago`.
- Danach (Nutzer: „nicht ähnlich genug“, „sieht modelliert aus“, „nimm die Figur vom Vorbild“, „soll sich bücken und beim Tanzen den Körper bewegen, Farbe heller und näher am Original“): Körper sind jetzt Sprites aus dem Zielbild (rembg, Real-ESRGAN ×4, LAB-Umfärbung), in Streifen verformt (Atmen, Gehen, Tanz, Bücken), Farbe mit Canvas-Filter auf das Original abgeglichen (gemessen). Details im PLAYBOOK.

### Vernal (16.12.2026)
- Geschichte: William H. Coltharp lässt 1916 die Ziegel der Bank of Vernal (Utah) per Paketpost schicken, weil die Fracht das Vierfache kostete; danach neue Post-Regel 200 lbs pro Tag und Empfänger. Skript, Quellen, Dramatisierungen in `engine-ink/films/vernal/SCRIPT.md`.
- Hook nach Nutzer-Vorgabe (zwei Referenz-Shorts): „He wrapped fifteen thousand bricks … and told the whole town, ‚The mailman will deliver my bank.‘ They all burst out laughing. You see, back in 1916 …“. Nur der Hook wurde mit einem zweiten Take neu gesprochen und vor den alten Take gesetzt (Credits sparen).
- Neue Sets `vernal` (Main Street, Bank wächst Reihe für Reihe, Postamt mit Veranda), `brickyard`, `route` (Gelände, Schmalspurbahn, Bergstraße mit Postwagen) in `src/sets/vernal.js`; neue Requisiten parcel, brick, crate, stamp, telegram, plan, sign4x, notice, pen; Licht-Alias `toy-day@po`; `bigProp` für Insert-Requisiten.
- Musik: Nutzer schickte einen geschützten Song (50 Cent) als Vorgabe → nicht verwendet; eigener Hip-Hop-Beat (96 BPM, Tone.js). 44 Geräusch-Einsätze (18 CC0-Dateien), Mix −14,3 LUFS.
- Ergebnis (qa_short.py, 16.12.): check.py 0/0, 65,95 s, Detail-Median 3,02 %, keine dunklen Abschnitte, 19,1 Schnitte/min, Geräusche 27/30, leisestes −24,5 dB, Ton-Korrelation 0,9995, geo.mjs ohne Befund. FEHLER: analyze2-Kanten 9,6 % (Chicago 14,1 %). WARN: s12, s15 detailarm. Gegenüber Chicago besser bei Schnitten, Geräuschen, geo; schlechter bei Kanten/Detail (Vernal hat mehr Himmel, Erde und Bretter, weniger Fenster). Abgabe in `engine-ink/films/vernal/review/` (MP4, Vorschau, Kontaktbogen, SRT).

### Bike Lanes (16.12.2026)
- Nutzer wollte eine 2010er-Geschichte eines OG-YouTubers aus den USA, mit Strichmännchen nur für dieses Video, und nannte „Invincible“ als Song (kein NCS, keine Datei geschickt). 5 Ideen vorgeschlagen; Nutzeridee „Raubüberfälle von King Von“ abgeraten (nicht überprüfbar, Verherrlichung, kein YouTuber). Nutzer wählte „2“: Casey Neistat „Bike Lanes“ (2011).
- Skript 182 Wörter, 1 Take (992 Credits), Film 64,4 s. Hook: „He rode his bike straight into a parked police car and told the camera, ‚I'm only obeying the law.‘ Millions of people burst out laughing. You see, back in 2011 …“ (Zitat erfunden, in SCRIPT.md gekennzeichnet).
- Neu: `src/bike.js` (Fahrrad, Pedal-IK, Sturz `crash`), `src/sets/nyc.js` (avenue mit grünem Radweg, Taxi, Hütchen, Lieferwagen, Streifenwagen, Verkehr, Strich-Passanten; loft mit Laptop-Upload/Zähler; press mit Pult und Reportern), Requisiten camcorder/ticket/mic, Polizeimütze, `FILM.ink`, `crowdStyle:'stick'`.
- Musik: eigener Tone.js-Beat (94 BPM, G-Moll, Stopps auf jedem Aufprall); „Invincible“ nicht im Film. 63 Geräusch-Einsätze (21 CC0-Dateien), −14,0 LUFS, AAC-True-Peak −1,9 dBTP.
- QA: check.py 0/0, Detail-Median 3,20 %, Schwarz 1,3 %, keine dunklen Abschnitte, Geräusche 42/48, Korrelation 0,9994. FEHLER: analyze2-Kanten 10,9 % (Vernal 9,6 %), Schnitte 21,4/min (Grenze 21; geplant 20,5). WARN: detailarme Nah-/Insert-Shots, s19 Luma 0,26; geo-Warnungen „Füße nicht am Boden“ sind Fahrer im Sattel bzw. Sturzflug (gewollt).
- Strichfiguren bleiben eine Ausnahme: der nächste Film wieder Blob-Welt (Vorlage vernal).
