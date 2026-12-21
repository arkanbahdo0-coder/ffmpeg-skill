# PLAYBOOK – Faceless-Cartoon-Videos (Shorts 9:16 und Longform 16:9)

Dieses Dokument ist das Gedächtnis des Projekts. Nachschlagewerk: Neue Chats lesen CLAUDE.md und KURZSTART.md und suchen hier nur gezielt nach Abschnitt. Bei Widerspruch gelten CLAUDE.md und KURZSTART.md.
Es fasst alles zusammen, was bei Cheval (Short), Stace (Short) und Köpenick (Longform, 6:23, hochgeladen) gelernt wurde.

---

## 0. Rollen, Sprache, feste Regeln

- **Short-Länge: 35–45 s oder 65–70 s** (Nutzer, 21.12.2026). Ersetzt die frühere Regel „mindestens 61 s“ und alle älteren Längenangaben in dieser Datei und in SPEC.

- **Schnitt und Kamera (Nutzer, 19.12.2026, gilt für jeden Chat):** Schnittrate nach Format: Erklärung 10–18 Schnitte/min (Shot-Median ≥ 2,8 s), Story mit Pointen 20–35 Schnitte/min (Shot-Median 1,8–3 s); Abwechslung durch Aktion im Bild statt Schnitt; Kamera entweder klar sichtbar fahren oder bewusst ruhig, keine Mini-Drifts. Planwerte aus `film.json` vor dem Rendern prüfen. Begründung und Messwerte: Abschnitt „Bestätigung 19.12.2026“ am Ende.

- **Rolle:** Claude ist Regisseur, Animator und Ingenieur.
- **Sprache:** Mit dem Nutzer Deutsch. Skript, Stimme, Untertitel, Titel, Beschreibung und Hashtags auf **Englisch**.
- **Feste Regeln:**
  - **Keine KI-Offenlegung** in Titel, Beschreibung, Hashtags oder Video. Die setzt der Nutzer selbst beim Upload.
  - **Nie selbst bei YouTube oder TikTok hochladen.**
  - **Die E-Mail-Adresse des Nutzers nie an externe Dienste senden.**
  - „**Getestet**“ und „**nur Theorie**“ immer klar trennen. Nie behaupten, etwas sei perfekt.
  - Höchstens **eine Frage pro Antwort**.
  - Wenn der Nutzer „mach einfach weiter“ oder „du darfst alles“ sagt, entscheidet Claude selbst die logischere Variante, nennt kurz die Begründung und fragt nicht mehr.
  - **Bei Fehlern minimal korrigieren:** Ist die Kamera das Problem, nur die Kamera neu setzen. Nur betroffene Frames neu rendern, nie grundlos alles.
  - Bei langen Läufen kurze Statusmeldungen geben.
  - Keine Nachbauten bestehender Spiele oder Filme. Fakten belegt; bei Mysterien bestätigt, Theorie oder Fan-Mythos kennzeichnen (Nische: KURZSTART.md).

## 1. Arbeitsumgebung herstellen (jede neue Sitzung)

```bash
# Repo (Branch koepenick-film) holen, falls nicht vorhanden
git clone -b koepenick-film https://github.com/arkanbahdo0-coder/ffmpeg-skill /home/user/koepenick-film
bash /home/user/koepenick-film/tools/setup_workspace.sh
```

Danach gilt:
- `/home/user/work/koepenick/film` ist die **Referenz-Engine**: der fertige Köpenick-Film mit allen Verbesserungen.
- `/home/user/work/kit/cheval_kit` enthält das alte 9:16-Kit (Cheval).
- `/home/user/ffmpeg-skill/scripts` enthält `check.py`, `look.py`, `audio.py`, `caption.py` und `join.py`.

**Neues Projekt anlegen:**

```bash
P=/home/user/work/<projekt>; mkdir -p $P/{vo,plan}
cp -r /home/user/work/koepenick/film $P/film
rm -rf $P/film/out/fr* $P/film/out/*.mp4
python3 /home/user/koepenick-film/tools/set_format.py $P/film 916   # für Shorts; 169 für Longform
```

Danach die storyspezifischen Teile ersetzen (siehe Abschnitt 4).

**Speicherung:**
- **Was gesichert wird:** Ein neuer Branch pro Projekt im Repo `arkanbahdo0-coder/ffmpeg-skill`, z. B. `projekt-<name>`. Rein kommen Quelltexte, Stimme (FLAC), Plan und Kontaktbögen.
- **Was nicht hinein darf:**
  - **Render-Frames.**
  - **Dateien über 100 MB:** GitHub lehnt den Push sonst mit „pre-receive hook declined“ ab.
- **main-Branch:** nur Regeldateien ändern (CLAUDE.md, KURZSTART.md, REPO-INDEX.md, TAGESABLAUF.md, THEMEN.md, VIRAL-REFERENZEN.md, PLAYBOOK.md, NEXT-CHAT-PROMPT.md), Commit mit `[skip ci]`.
- **Commit-Identität:** `Claude <noreply@anthropic.com>`.

---

## 2. Formate und Zielwerte

| | **Short** | **Longform** |
|---|---|---|
| Format | 9:16, 1080×1920, 30 fps | 16:9, 1920×1080, 30 fps |
| Länge | 35–45 s oder 65–70 s | 6–8 min, gegliedert in 5–7 Kapitel à 45–80 s |
| Wörter | 200–245, 3,6–3,8 Wörter/s | ~1.100–1.300, ~3,0–3,2 Wörter/s |
| Shots | 25–30, neuer Bildausschnitt ~alle 2 s, max. 6 s | ~160–170, Ø ~2,3 s, max. 6 s |
| Orte / Licht | ≥ 6 Orte, ≥ 2 Lichtstimmungen | ~14 Bausets, mehrfach aus vielen Winkeln genutzt |
| Hook | Reaktionsfigur mit extremem Gesicht (erst in die Kamera, dann zur Hauptfigur), dann schneller Push | Gleicher Hook; danach Kapitelkarten mit 1,5 s Musikpause |
| Ende | Letztes Wort = Pointe, 0,4–1,0 s Bild danach, kein Call to Action | Pointe im letzten Kapitel, kein Call to Action |
| Titelformel | „The [Objekt] That [Verb] [Ding]“ oder „Why [Gruppe] [Verb] [Objekt]“ | Hook-Titel plus bekannter Name in Klammern, z. B. „The Shoemaker Who Arrested a Mayor (The Captain of Köpenick)“ |

**Gemeinsame Zielwerte:**
- **Helligkeit:** 150–160.
- **Sättigung:** 110–120.
- **Kontrast:** ≥ 46.
- **Kantendichte:** ≥ 11 %.
- **Farbe:** Kein reines Schwarz, Schatten blau oder violett.
- **Ton:**
  - −14 LUFS, LRA ≤ 3, True Peak ≤ −1 dBTP.
  - Musik etwa 11–14 dB unter der Stimme (Ducking).
  - Echte CC0-Geräusche von freesound, keine synthetischen Töne.
- **Untertitel:**
  - Je 1–2 Wörter, nach Sinn umbrochen.
  - Weiß mit schwarzer Kontur.
  - Position:
    - **16:9:** unten Mitte, `top:905px`.
    - **9:16:** `top:1340px`, also über der UI-Zone.
  - Zahlwörter als Ziffern („1906“).
- **Kamerabewegung:** gemessen mit `motion.py`.
  - Zielvideos: Median 6–8. Köpenick v2: 5,5 (zu unruhig, Kamera fuhr durch Wände). Köpenick v3: 4,1.
  - Der Nutzer hat die natürliche v3-Kamera ausdrücklich gewollt. **Natürlichkeit geht vor dem Zahlenwert.** Für Shorts darf es zügiger sein (≥ 5), aber nie ruckartig.
- **Stehende Frames:** 0–1 %.
- **Detaildichte:**
  - Sets voll mit Requisiten, Schildern und Beschriftungen.
  - Tusche-Umrisse (#1B1F3B).
  - Mindestens 4 Großaufnahmen von Gegenständen mit lesbarer Schrift (Short), bei Longform viele mehr.

### 2a. Figuren-Stil ab 20.12.2026: nur noch Menschen im Nappuccino-Stil (verbindlich, geht allem Folgenden vor)

Nutzer, 20.12.2026: „Ich will, dass wir nur noch diesen Stil nutzen.“ Alle Figuren sind Menschen nach dem Design-Sheet des Nutzers (`cast.body='human'`, `engine-ink/src/human.js`), in gemalten 3D-Sets mit dicken Tusche-Konturen und satten Farben. Hauptfigur, Vorlagen, Renders und festgelegte Wünsche: `engine-ink/characters/dave/README.md`. Vorlage für einen ganzen Film: `engine-ink/films/nappuccino/`.

Strichmännchen, Blob-Welt, Toon-Blob und Spielzeugwelt-Figuren sind abgelöst. Die Abschnitte dazu (2b, Blob-Welt, Chicago-Erkenntnisse usw.) bleiben nur als Erfahrungswerte für Kamera, Licht, Sets, Ton und QS stehen. Wo sie einen Figuren-Stil vorschreiben, gilt 2a. Die Strichfigur bleibt technisch der Fall „Cast ohne `body`“, wird aber nicht mehr genutzt.

**Tiere und Haustiere (Nutzer, 22.12.2026):** ebenfalls flache 2D-Figuren im Dave-Stil (gleiche Kontur, weiche durchgehende Kurven). Echtes 3D nur für Umgebung und einfache Gegenstände.

### Viral-Vergleich (Pflicht bei jedem Video, nach den ersten Standbildern; Nutzer, 22.12.2026)
1. Zuerst `VIRAL-REFERENZEN.md` lesen, nur Fehlendes suchen. Höchstens 3 virale Shorts mit Link und Aufrufen: gleiches Thema, ähnlicher Stil, starke VFX.
2. Einzelbilder gibt es oft unter `https://i.ytimg.com/vi/VIDEO-ID/hq1.jpg`, `hq2.jpg` und `hq3.jpg`. Kommst du nicht an Shorts oder Bilder, sag es und frag nach Screenshots.
3. Mit 3 eigenen Standbildern vergleichen: Blickpunkt, Licht und Kontrast, VFX, Lesbarkeit am Handy, Untertitel.
4. Die 3 größten Schwächen nennen, in einer Runde verbessern (im täglichen Lauf höchstens 2 Runden), vorher und nachher zeigen. Dann auf das Okay warten: davor keine weiteren Szenen und kein ganzes Video.
5. Nur Wirkung und Prinzip übernehmen, keine fremden Bilder oder Figuren kopieren.
6. Neue Referenzen und Lehren in `VIRAL-REFERENZEN.md` eintragen.

### 2b. (Abgelöst durch 2a, nur noch für Sets und Ablauf) Short-Standard ab Dezember 2026: „Ink-Stickmen Story-Short“

**War bis 20.12.2026 das Standard-Format für alle Shorts.** Für die Figuren gilt jetzt 2a. Die vollständige Spezifikation liegt in `styles/ink-stickmen/SPEC.md`. Sie ist verbindlich, jede Zahl darin ist eine Vorgabe. Die PDF `styles/ink-stickmen/Style-Bible.pdf` enthält dieselbe Spezifikation, alle 21 Referenzbilder mit Zeitstempeln und die Transkripte der beiden Referenz-Shorts. 14 der Bilder liegen auch einzeln in `styles/ink-stickmen/refs/`.

**Look:** flache, gezeichnete 2D-Strichfiguren in gemalten, beleuchteten 3D-Sets.
- Figuren: weißer runder Kopf, Bohnenkörper, Gummischlauch-Glieder, Punkthände.
- Die Figuren werfen echte Schatten und nehmen das Licht der Szene an.
- Gesichter wechseln bei fast jedem Schlüsselwort.

**Zielwerte (überschreiben für diesen Typ die Short-Spalte aus Abschnitt 2):**

| | Wert |
|---|---|
| Format | 1080×1920, 30 fps, **mindestens 61 s (Anzeige 1:01), Ziel 61–63 s** – Nutzerregel ab 12/2026 wegen Monetarisierung, gilt für jeden Short |
| Wörter | 145–170, ca. 2,7 Wörter/s, ein trockener Erzähler in der dritten Person, Präsens |
| Shots | Ø 1,6–2,2 s, max. 3,5 s, ein Teilsatz = ein Shot; Kamera steht nie still |
| Shot-Mix | 35 % Halbnah, 20 % Totale, 20 % Insert/Makro/Grafik-im-Raum, 10 % POV, 15 % große Reveal-Fahrten |
| Untertitel | **Ein Wort**, Poppins ExtraBold 800, 74 px, weiß mit 9 px schwarzer Kontur, Mitte bei 70 % Bildhöhe (y ≈ 1344), Pop-in über 4 Frames, höchstens 3 gelbe Betonungswörter. Ersetzt die 1–2-Wort-Regel aus Abschnitt 2 für diesen Typ |
| Ton | Erzähler-Spitzen −3 dBFS, gesamt −14 LUFS; Musik leise (≈ −28 LUFS) und 4 dB abgesenkt während der Sprache; ein Geräusch auf **jedem** sichtbaren Ereignis |
| Story-Formel | Hook als Paradox (0–4 s) → Regel/Setup → Skeptiker mit Zitat → Aktion → seltsame Folge + Eskalation → „You see…“ → Mechanismus, ein Bild pro Teilsatz → Schlusssatz, der den Hook beantwortet. Letztes Bild: weite Fahrt, dann schließt sich ein Tinten-Kreis |

**Unsere Abweichungen von der SPEC (verbindlich, mit Begründung):**
1. **Nische „Die seltsame Seite von Games“ (seit 21.12.2026), nur belegte Fakten mit Quellen.** Ein bekanntes Spiel, ein konkreter Moment (Bug/Glitch/Lag, Hidden Feature, Mysterium, Easter Egg), Dave erlebt ihn selbst. Jede Behauptung braucht eine Quelle mit Link; bei Mysterien bestätigt / Theorie / Fan-Mythos trennen. Eigene Welt, keine Originalmodelle, Logos oder fremdes Gameplay; keine Leaks, keine Cheat-Anleitungen. Volle Regeln: NEXT-CHAT-PROMPT.md, Abschnitt „Nische“. (Vorher: wahre Geschichten.)
2. **Eigene Figuren, Farben, Markenzeichen.** Die Referenzen stammen von einem bestimmten Kanal mit eigenem Figurendesign. Wir kopieren nur das Handwerk, keine Figuren, Sets, Logos oder Geschichten (SPEC Abschnitt 12). Keine echten Marken, keine echten Flaggen auf Uniformen.
3. **Puppeteer → Playwright.** Hier ist Playwright mit Chromium vorinstalliert, keine Neuinstallation. Für three.js r160+ gilt: kein CDN, also `npm install three` und lokal einbinden. Die Schrift Poppins kommt per `npm install @fontsource/poppins`; fonts.gstatic.com geht notfalls auch.
4. **Kein Call to Action**, keine KI-Offenlegung im Video, auch keine „Teil 2“-Aufforderung.
5. **Einen Look-Test machen, bevor die ganze Engine gebaut wird** (SPEC Abschnitt 14, Schritte 1–4). Eine Einstellung, z. B. eine Zelle mit Lichtstrahl, einer eigenen Figur, einem Gesichtswechsel und einem Untertitel. Dabei die Renderzeit pro Frame mit voller Nachbearbeitung messen: hier gibt es keine GPU, nur SwiftShader. Liegt sie über ~4 s pro Frame, zuerst die teuren Pässe abschwächen (SSAO-Auflösung halbieren, Unschärfe nur in Makro-Shots, Bewegungsunschärfe nur bei Whip/Snap).

**Was aus unserer alten Engine übernommen wird:**
- QS-Werkzeuge: `detect2.js` (Rückseiten/Leere), Kamera-im-Raum-Prüfung, `scan_frames.py`.
- Paralleles Rendern mit 4 Workern.
- Ton: Mix mit `mix/mix.py` bzw. ffmpeg-skill `audio.py`, Stimme über ElevenLabs, Wortzeiten über Scribe.
- Alle Erkenntnisse aus Abschnitt 5, besonders: Kamera nie durch Wände, keine leere Außenwelt, Füße auf dem Boden, nur Fehlerhaftes neu rendern.

**Look-Test v1 (12.12.2026) – gemessen, gilt als Ausgangsbasis:**
- **Code:** `engine-ink/` (three.js r187 lokal per npm, `index.html` mit Importmap, `src/{painted,character,set_records,post,main}.js`, `render.mjs`). Start: `cd engine-ink && npm install`, dann `node render.mjs <von> <bis> out/frames` (4 Prozesse parallel mit Teilbereichen).
- **Renderzeit:** 96 Frames in 54 s mit 4 Workern, also ≈ 0,56 s pro Frame effektiv (≈ 2,1 s pro Frame und Worker), mit GTAO, Bloom, Grade, Vignette, Grain und FXAA bei 1080×1920. **Ein 60-s-Short (1.800 Frames) braucht ≈ 17 min Rendern.** Die Nachbearbeitung muss nicht abgeschwächt werden.
- **Frame-Ausgabe:** im Browser per `toDataURL` als JPEG statt `page.screenshot` (2,7 s → 0 s pro Frame). Untertitel werden in einer 2D-Canvas über das fertige Bild gezeichnet, also nach der Nachbearbeitung.
- **Bildwerte (Mittel über das Video, 180×320):** Helligkeit 98, Sättigung 88, Kontrast 59,7, Kanten 13,9 %. Referenzen: 101 / 86 / 68,1 / 15,3 %. Kontrast und Kantendichte liegen noch etwas darunter.
- **Fallen, die gelöst sind:**
  - three r187 kennt `PCFSoftShadowMap` nicht mehr; stattdessen `PCFShadowMap` mit `shadow.radius` verwenden.
  - Die Schatten-Silhouette braucht `shadowSide: DoubleSide`. Sonst wird sie im Schattenpass weggeschnitten, und die Figur wirft keinen Schatten.
  - Ist das Fenster schmaler als die Figur, schluckt ihr Schatten den ganzen Lichtfleck und ist nicht mehr als Form zu erkennen. Das Fenster muss deutlich größer sein als die Figur, und die Sonne sollte so stehen, dass der Schatten zur Kamera hin fällt.
  - GTAO darf flache Figuren, Lichtstrahl und Glühbirnen nicht sehen (`userData.noAO`). Sonst entstehen dunkle Rechtecke.
  - Pose-Interpolation über Objekte, nicht über Arrays (`lerpP`).
- **Abweichung von der SPEC:** Die Figur wird per Frame in eine 1280×1920-Canvas-Textur gezeichnet statt als Vektor-Mesh. Bei Halbnah und Snap-Zoom ist sie scharf genug. Die Umrissstärke ist daher nicht in Bildschirmpixeln konstant; bei extremen Großaufnahmen nachprüfen.
- **Noch offen:** Ink-Boil, Iris-Ende, Lippenbewegung, Lauf-Zyklus, weitere Licht-Presets und Sets, `film.json`-Steuerung, Bewegungsunschärfe bei Whip/Snap, Ton.

**Gewünschtes Engine-Ziel:** wie in der SPEC, also datengetrieben. Ein neuer Film braucht nur ein neues `film.json` und ggf. neue Set-Bauer. Die Engine gehört in einen eigenen Ordner `engine-ink/` in diesem Branch, damit sie für jeden weiteren Short wiederverwendet wird.

---

## 3. Ablauf (jeder Schritt hat einen Check)

0. **Zielvideos analysieren, falls der Nutzer welche hochlädt.**
   - Zuerst einen schnellen Überblick mit dem `/watch`-Skill: `python3 /home/user/claude-video/skills/watch/scripts/watch.py <datei.mp4> --engine local --detail balanced --no-whisper --out-dir <scratchpad>`. Er liefert Schlüsselbilder mit Zeitstempeln. Getestet mit lokalen Dateien; YouTube- und TikTok-Links gehen hier vermutlich nicht (Netzwerk), deshalb Videos hochladen lassen.
   - Kontaktbogen anlegen.
   - Messen: `motion.py`, `imgstats.py`, `tools/analyze2.py` (Bewegung, stehende Frames, Helligkeit, Sättigung, Kontrast, Kanten, Schnitte).
   - Ein TikTok-Outro am Ende **ignorieren**.
1. **Story:**
   - 5 wahre, dokumentierte Geschichten vorschlagen: eine Person, ein seltsamer physischer Akt mit einem Objekt, ein verborgener Grund, eine Pointe als Bild.
   - Per Websuche prüfen, dass es kein ähnliches animiertes Video gibt.
   - Bevorzugt Orte, die sich als dichte 3D-Welten bauen lassen.
   - Für Longform muss genug Material für 5–7 Kapitel vorhanden sein.
   - Der Nutzer wählt.
   - Schon verwendet: Onoda, Arthur Stace, Ferdinand Cheval, Wilhelm Voigt (Köpenick).
2. **Skript:**
   - Englisch.
   - Satz 1 ist der Akt in der 3. Person mit dem Objekt.
   - Dann Zweifel, „You see,“, Steigerung, Wendung und Enthüllung.
   - Fakten mit Quellen belegen und die Quellen auflisten.
3. **Stimme:** ElevenLabs, siehe Abschnitt 6.
4. **Beat Sheet:**
   - Shots aus den Wortzeiten ableiten (`plan/beats.py`).
   - Die Kamera landet 6–12 Frames vor dem Ankerwort.
4b. **Look-Test (Pflicht):** EIN Shot auf Zielniveau plus eine Großaufnahme, gerendert als MP4. Dazu Kontaktbogen und Messwerte. Weiter erst nach dem Okay des Nutzers.
5. **Bauen:**
   - Longform kapitelweise.
   - Nach jedem Kapitel: Zwischenstand senden, auf den Branch committen und pushen.
6. **Qualitätssicherung (QS), siehe Abschnitt 7:** automatische Prüfer plus Sichtung, bevor irgendetwas als fertig gilt.
7. **Abgabe:**
   - 1080p-MP4 (≤ 400 MiB für SendUserFile; sonst CRF erhöhen).
   - 720p-Vorschau, Kontaktbogen, SRT.
   - Upload-Paket, siehe Abschnitt 8.

---

## 4. Engine (Referenz: `koepenick/film`)

Die Engine besteht aus Three.js r128, einer einzigen HTML-Datei und Software-GL (SwiftShader) mit Playwright/Chromium.

`build.py` setzt `template.html` und `parts/*.js` in **alphabetischer Reihenfolge** zusammen, dazu Stimme (base64), Untertitel und BEAT-Zeiten. Ausgabe ist `out/film.html`.
- Die Pfade sind relativ zu `film/`: `../vo/vo_full_words.json` und `../plan/beats.json`.
- Mit `VO_DIR` und `PLAN_DIR` lassen sie sich überschreiben.

| Teil | Inhalt | Bei neuem Projekt |
|---|---|---|
| `1_core.js` | FPS, VW/VH, SH (Shots, Kapitel 1), PT/FT (Posen/Gesichter), BEAT, Untertitel-Logik, `CHB` (Shot-Builder) | Shots von Kapitel 1 ersetzen, Rest behalten |
| `2_world.js` | Helfer: `M()`, `add()`, `outline()`, `tex()`, `parquetT()`, `wpT()`, `wainT()` … | behalten |
| `3_chars.js` | Figuren (SPEC), Posen, Gesichter, **Beine mit IK** (siehe unten) | behalten, neue Figuren in SPEC |
| `4_render.js` | `camRaw`, `camAt` (Kamera plus Raumbegrenzung), `scene`, Licht-Presets `LIGHT`, render | behalten |
| `5_sets.js` | Sets plus `room()` (geschlossener Raum mit Fenstern, Tür, Vorderwand, Flur hinter der Tür, `ROOMS[k]`) | Sets ersetzen, `room()` behalten |
| `6_c2` … `b_c7` | Kapitel 2–7: je SETB (Set-Bau), CHB (Shots `SHP(beat, loc, {...})`), `addT(PT/FT)` | ersetzen |
| `c_kulisse.js` | Außen-Kulisse: Skyline-Ring, Himmel, Wolken, Rauch, Vögel, Boden-Details, Passanten (X1–X8) entlang `LANES`, **guard()** | Sets und Lanes anpassen |
| `d_fix.js` | Korrekturen nach der Durchsicht (Kamera-Overrides per `SH.find(q=>q.t==BEAT[n])`) | leer anfangen |

**Shot-Format:**

```js
SHP(beat, 'LOC', {k:'name', L:'LICHT', fov, a:[x,y,z], l0:[...], b:[...], l:[...], tl:<Landezeit>, calm:1?, fast:1?, ch:[[id,x,z,(vx|waypoints),vz,yOff,ySlope]]})
```

- **Kamerafahrt:** von `a` nach `b`, der Blick von `l0` nach `l`.
- **`src`:** spielt einen anderen Shot erneut ab (Montage).

**Kamera (v3, vom Nutzer als natürlich bestätigt):**
- **Grundbewegung ab Kapitel 2:** kleiner Orbit von etwa 0,6 m (innen) bzw. 1,1 m (außen) seitlich über die ganze Shotlänge, fast konstante Geschwindigkeit. Dazu ein leichter Push (max. 14 % bzw. 0,75 m).
- **Handkamera-Schweben:** mehrere langsame Sinus pro Shot.
- **Kein ruckartiger Start** am Schnitt. Früher fing `tanh` schnell an und der Orbit war bis zu 34° groß. Das wirkte unnatürlich und schob die Kamera durch Wände.
- **Raumbegrenzung:** In Sets aus `room()` hält `camAt` die Kamera mit einer weichen Begrenzung im Raum (Ausnahme: `s.free`).

**Gehen (v3, vom Nutzer gefordert: „Knie“):**
- Hüfte, Knie und Fuß per **Zwei-Knochen-IK**.
- **Seitenansicht:**
  - Hüftwinkel `cos(p)`.
  - Schwungbein hebt den Fuß an (150 px), das Knie beugt sich nach vorn.
  - Der Standfuß bleibt am Boden, der Körper senkt sich passend (`DROP`) statt eines künstlichen Wippens.
- **Frontansicht:** Das Knie hebt und spreizt sich deutlich, der Fuß hebt sich um 105 px.
- **Kein Fußrutschen:** Die Phase folgt dem zurückgelegten Weg.

---

## 5. Erkenntnisse und Fallen (unbedingt lesen)

**Geometrie:**
- Die häufigste Kritik des Nutzers lautete: „Kamera filmt durch die Wand“, „Hintergrund weiß“, „Person schwebt“.
- **Räume immer geschlossen bauen:** `room()` hat jetzt eine Vorderwand, die nur von innen sichtbar ist, und einen Flur hinter der Tür.
- **Vor jedem Render `detect2.js` laufen lassen**, siehe Abschnitt 7.
- **Figuren mit `yOff`** (in der Höhe, z. B. am Fenster) brauchen sichtbaren Halt: Fenster, Brüstung, Bühne.
- **Partikel nahe der Kamera ausblenden.** Fallende Blätter flogen direkt vor die Linse.

**Licht und Farbe:**
- Farbe zuletzt per ffmpeg-`eq` je Kapitel einstellen, siehe `final.sh`.
- Pro Set ein hartes Hauptlicht mit Schattenmaske und warmen Punktlichtern.

**Außen-Sets:**
- Ohne Kulisse wirkten sie „blank und leer“: nur Häuserreihe und weißer Himmel. Deshalb `c_kulisse.js`:
  - Skyline-Ring mit Dunst, Wolken, Rauch und Vögeln.
  - Pfützen, Laub, Fässer und Karren.
  - Passanten.
- **`guard()`** entfernt jedes Kulissen-Objekt, das die Kamera berührt oder die Sicht verdeckt.

**Ton und Stimme:**
- **ElevenLabs-Credits:**
  - Vorher den Bedarf prüfen, ca. 1 Credit pro Zeichen. 6 min Stimme ≈ 6.300 Credits.
  - Nie eine Generierung wiederholen, um es „nochmal zu versuchen“. Jeder Versuch kostet.
- **Stimme:** Voice-ID `UgBBYS2sOqTuMpoF3BR0`, Modell `eleven_multilingual_v2`, je Kapitel ein Take.
- **Pausen (`tools/tighten_lf.py`):**
  - Stille-Erkennung bei −50 dB.
  - Satzpausen ~0,2 s, Kunstpausen ~0,42 s.
  - Nach Satz 1 0,3 s; das hat der Nutzer so gewünscht, 0,5 s war ihm zu lang.
  - **Falle:** Scribe lässt Wortenden in die Stille reichen. Pausen deshalb im Audio nachmessen.
- **Tempo und Reinigung:** atempo so wählen, dass der Film ≥ 61 s wird (Great Seal: 1,0 bei 170 Wörtern → 61,6 s), Hochpass 70 Hz, De-Esser, Kompressor, Limiter. Für 61 s braucht das Skript ~170–180 Wörter bei Tempo 1,0.
- **Wortzeiten:** per Scribe (`eleven_scribe_v1`). Danach das Transkript Wort für Wort mit dem Skript abgleichen.

**Musik und Geräusche:**
- freesound-Vorschauen (CC0), kurze Suchbegriffe, **Titel der Treffer prüfen**.
- Musik pro Kapitel passend zur Stimmung wählen.
- `film/mix/mix.py` übernimmt Ducking, Geräusche und loudnorm in zwei Durchgängen.

**Rendern:**
- ~6 Frames/s mit 4 parallelen Prozessen (`video_range.js`). Ein ganzer 6-min-Film dauert ~35 min.
- Ein Worker-Neustart kann Renders abbrechen. Vollständigkeit deshalb per Frame-Zählung prüfen.

**Auslieferung:**
- SendUserFile erlaubt max. 400 MiB. CRF 21 ergibt ~355 MB für 6:23.

**Git:**
- Dateien über 100 MB lehnt GitHub ab.
- Ist der Tracking-Ref veraltet, meldet der Stop-Hook „unpushed commits“. Abhilfe: `git fetch origin +refs/heads/<b>:refs/remotes/origin/<b>`, dann mit `git ls-remote` beweisen, dass der Stand stimmt.

**Wikimedia** ist in dieser Umgebung gesperrt. Für Wahrzeichen um Referenzfotos bitten.

**Ink-Engine, erster Film „The Great Seal Bug“ (Dez. 2026):**
- **Workflow:** `films/<slug>/build_film.py` erzeugt `film.json` aus Wortzeiten. Zeiten als `T<n>` = Beginn von Wort n; Shot-Start = Wortbeginn − 2 Frames.
- **Auto-Kadrierung `med()`** (Kopfmitte = Fuß + 1,145 × Skala): Kopf bei ~38 % Bildhöhe, weit über dem Untertitelband (70 %). Hochformat ist schmal: horizontaler Bildwinkel ≈ vertikaler × 0,56. Zwei Figuren nebeneinander brauchen 3 m Abstand; besser hintereinander staffeln.
- **Kadrier-Check im Builder** projiziert jeden Kopf bei u = 0,05/0,5/0,95 und warnt bei x∉[0,1;0,9] oder y∉[0,12;0,62]. Er fand 20 Fehler, bevor ein Bild gerendert war.
- **Geometrie-Prüfer `tests/geo.mjs <film> <step> [von] [bis]`:** prüft Kamera im Raum, Füße am Boden, Schatten an, Mittelstrahl trifft Welt und Kopf verdeckt (Raycast Kamera → Kopf). Er fand einen Stuhl vor dem Gesicht und eine Kamera hinter der Wand. Er ist langsam (~1,7 s/Frame), deshalb Schritt 3 und nur geänderte Bereiche neu prüfen.
- **Sets** stehen je an eigenem Weltursprung (60 m Abstand), nur das aktive ist sichtbar. Licht-Presets sind pro Set `set|preset`.
- **Falle `lookAt` in Gruppen:** Ziel mit `parent.localToWorld()` umrechnen, sonst zeigt der Strahl ins Nichts.
- **Falle additive Strahlen nahe der Kamera:** brennen das Bild weiß. Shader blendet unter 0,6–2,5 m aus; Kamerapfade nie entlang des Strahls legen.
- **Falle Metall ohne Environment-Map** wird schwarz. Metalness ≤ 0,45.
- **Falle Tag-Innenraum grau:** Hemisphären-Himmel warm (#ffe9cc) statt blau, Godrays-Opazität 0,1. Sonst liegt ein grauer Schleier quer über der Rückwand.
- **Falle Makro auf zerlegtem Objekt:** Explosionsteile verdecken die Kamera. Für das Makro lieber eine eigene, ruhig liegende Kopie (`capsule`-Zustand) neben dem Vergleichsgegenstand.
- **Falle JSON:** `.98` ohne führende Null ist ungültig.
- **Stimme zu lang** (74 s Rohtake für 170 Wörter): `tools/tighten_short.py` kürzt Pausen (Satz 0,20 s, Komma 0,08 s, Beat 0,36 s) plus atempo 1,06 → 57 s. **Überholt:** Shorts müssen ≥ 61 s lang sein, daher Tempo 1,0 → 61,6 s. Weil der Film aus den Wortzeiten erzeugt wird, reicht: Stimme neu kürzen → `build_film.py` → `mix.py` → Vollrender.
- **freesound:** `tools/fs_fetch.py spec.json` (SFX_OUT=Zielordner). Lange Suchbegriffe finden oft nichts; 2-Wort-Begriffe nehmen und Titel prüfen (z. B. kam „Kitchen Ambience“ für Straße).
- **Render-Zeit:** 4 Worker ≈ 2 Bilder/s → 58 s Film ≈ 15 min.

#### Blob-Welt (erster Film „Jack the Signalman“, Dezember 2026)
- **Figur:** `body:"blob"` in cast.json schaltet `src/blob.js` ein. Die Strichmännchen bleiben unverändert. Gesichtshöhe über dem Fuß = ((legs·300 − 22) + 0,665·blobH·640)/820 · scale · 1,15 (Wide ≈ 0,86 m). `build_film.py` rechnet das mit `face(id)` für den Kadrier-Check.
- **Falle blasse Blob-Farben:** OutputPass wendet Tonemapping immer an, auch bei `toneMapped=false`. Ausgleich über `blobTint` pro Licht-Preset (0,6–0,66). Damit landet #2fb5a6 im Bild wieder bei Sättigung 86–95.
- **Falle AO scheint durch Figuren:** GTAO blendet Hintergrundkanten über die Billboards. Abhilfe in `post.js`: SavePass direkt nach RenderPass, Figuren-Maske auf Layer 2, MaskMix nach GTAO. Kostet keine Renderzeit. Gilt auch für Strichmännchen.
- **Felsen** als verformte Zylinder (Radialrauschen, Risse, Simse, Geröllkegel), nicht als gestapelte Boxen (die sehen nach Minecraft aus). Schichtstreifen grob halten (UV ~h/10), sonst wirkt es wie Cord. Außen-Sets bekommen `fog` (Tag/Gold), dann bekommt die Ferne Tiefe.
- **Mitfahrer** (Zug, Ochsenwagen, Rollbrett): Actor-`walk` mit `ride:true` und genau derselben Strecke und Zeit wie die Set-Animation (`ease:'lin'` auf beiden Seiten). `shift()` in build_film.py lässt die Kamera mitfahren.
- **Zwei Figuren im Hochformat:** Bei 2,6 m Abstand und FOV 44 ist das Bild nur ±0,6 m breit. Figuren höchstens ~0,7 m auseinander stellen und lieber in der Tiefe staffeln. Erster Kadrier-Check des Films: 30 Warnungen, nach dem Zusammenrücken nur noch gewollte (Snap, Auftritt, Insert).
- **Falle Fenster in Fahrzeugen:** Fenster-x aus der Wandloch-Liste ausrechnen (Wagen: −2,19 / −1,07 / 0,05 / 1,17 / 2,29 relativ zur Wagenmitte). Sonst steht die Figur hinter der Wand.
- **Falle Requisit außerhalb des Bilds:** `holdUp` hält die Requisite seitlich neben dem Körper. Mit `med(..., dx=.2)` verschieben, sonst ist z. B. die Flasche abgeschnitten.
- **Untertitel mit Ziffern:** build_film.py schreibt `vo/cap_words.json` (twenty→20 usw.) und setzt sie als `wordsFile`. Die Wortzeiten bleiben gleich.
- **Ton:** Ambiente-Geräusche (Zug, Wind, Markt) nach RMS pegeln, Einzelgeräusche nach Spitze. Die Geräuschspur vor der Summe weich begrenzen (`tanh`, 0,45), sonst kippt loudnorm aus dem linearen Modus. Danach `ffmpeg-skill/scripts/loudness.py mix_raw.wav -I -14 --tp -1`.
- **Push:** Das Repo muss zuerst mit `add_repo` (Zugriff: push) in die Sitzung, sonst gibt es 403.

---

#### Blob-Welt, zweiter Film „The Human Ruler“ (Oliver Smoot, Dezember 2026)
- **Tonänderung immer am fertigen MP4 nachweisen.** Fehler bei Smoot: mix.py schreibt `mix_raw.wav`, gemuxt wurde dreimal die alte `mix.wav`, die Änderungen kamen nie an. Nach jedem Remix: Datei-Zeitstempel prüfen und die neue Spur per Kreuzkorrelation im MP4 nachweisen (Musik: Korrelation > 0,2).
- **Applaus: Qualität der Aufnahme zählt.** Nutzer-Feedback: Der erste freesound-Applaus (#51743, 3,5 s, übersteuert, dumpf: Spektral-Schwerpunkt 1,6 kHz) klang billig und war zu laut. Ersetzt durch #637159 (Theater-Applaus, 13 s, ohne Clipping). Vor dem Einbau messen: Clipping 0, Dauer ≥ Szenenlänge (kein Loop), Schwerpunkt ≥ 2,5 kHz. Pegel: Applaus-Akzent −34, Saal-Atmo −40 (RMS-Ziel ≈ 16 dB unter der Stimme). Gleiches Muster wie der Zug bei Jack: breitbandige Teppiche sind sofort zu laut.
- **Figuren-Sättigung getrennt vom Hintergrund:** `FILM.grade.charSat` sättigt nur die Figuren (Maske Layer 2), `grade.sat` nur die Kulisse. Ohne diese Trennung wird Türkis (#2fb5a6) mintgrün, sobald die Bild-Sättigung ins Zielband 86–95 gedrückt wird. Werte Smoot: `exposure 1.04, sat .22, charSat .88, contrast 1.1, scurve .6, ink .7, gamma 1.12` → Hell 100, Sätt 92, Kontrast 69,6, Schwarz 13,6 %.
- **Masken-Vorpass mit Verdeckung:** Die Figuren-Maske rendert erst die Kulisse schwarz (Tiefe) und dann die Figuren. Sonst färben Gegenstände vor einer Figur mit (Sofakissen wurden knallrot). Dabei Figuren-Billboards, ihre unsichtbaren Schatten-Quads (`colorWrite:false`) und transparente Flächen im Vorpass ausblenden. Achtung: `scene.background` als Farbe erzwingt in three.js ein Clear (auch der Tiefe), deshalb im zweiten Durchgang `background=null`.
- **Helligkeit hebt man mit `grade.gamma`, nicht mit `exposure`:** Exposure wirkt nicht auf die Figuren (nicht tonemapped) und kaum auf Nachtsets.
- **Kanten-Messwert:** analyze2 misst Kanten auf 90×160 px. Feine Tuschelinien und der Sobel-Ink-Pass (`grade.ink`) bewegen ihn kaum (≈10 %). Mehr Kanten gibt es nur mit kleinteiligeren Hintergründen. Bisher offen.
- **Liegen:** Actor `lie` (Zahl oder Keyframes `[{at|T, v, frames}]`) und `lieDir` (±1 = Kopf links/rechts im Bild). Drehpunkt ist die Körpermitte, die Figur liegt danach auf dem Boden, das Gesicht dreht nur zu 20 % mit. Bei Kameras auf der −z-Seite ist +x links im Bild.
- **Halo um Arme/Beine:** `halo:'rgba(…)'` (pro Actor oder pro Set) legt einen hellen Rand unter die Gliedmaßen. Pflicht auf dunklen Nachtböden, sonst verschwinden die Stick-Beine.
- **Snap-Zoom:** Blur nur noch über 35 % des Frame-Intervalls, `frames:6` und Ziel-FOV ≥ 34. FOV 28–30 schneidet Gesichter an.
- **Bodenschrift** (Plane mit `rotation.x=-π/2`) steht von der Fahrbahnseite aus betrachtet auf dem Kopf; deshalb `rotation.set(-π/2,0,π)`.
- **Freesound:** Die Suche liefert bei gleicher Anfrage nicht immer dieselben Treffer; gezielte IDs mehrfach versuchen. „city night ambience“ lieferte eine Küche, deshalb jeden Treffer am Titel prüfen.


#### Blob-Welt, dritter Film „The Man Who Posted Himself“ (Reg Spiers, Dezember 2026)
- **Tempo für die 61-s-Regel:** `tighten_short.py … 0.965` statt 1,0, wenn der Film sonst unter ~62 s landet (Spiers: 1,0 → 61,3 s Film, 0,965 → 63,5 s). Lieber 2 s Reserve als 0,3 s.
- **Neue Sets (Muster `src/sets/`):** `flat` (Londoner Zimmer, Zeitung mit `cross`, Kalender mit `circle`), `apron` (Vorfeld mit `look` london/bombay/perth/air, Wagen, Kisten-Kippen `flip`, Uhr `clock`, Flugzeug `planeX/Y`), `hold` (Frachtraum, gewölbt), `shed` (Frachtschuppen, Loch `hole` 0..1), `road` (Outback, Schild, Laster `truckX`), `home` (Geburtstag, Tür, Kerzen, Konfetti), `map` (Papier-Weltkarte, Route `route` 0..1 als Tube mit drawRange, Nadeln fallen, Stundenzettel `hours`). Kiste als Modul `crate.js` (`build`, `lid`, `door`, `perth`, `cod`, `tins`, `empty`).
- **Licht-Presets neu:** `fog-day` (heller Nebel, gegen Schwarzanteil) und `hot-noon` (Bombay).
- **Wolkenmeer (aus vanta „clouds“, MIT):** Der Raymarch-Port zeigte nur Beige. Grund: ShaderMaterial wird nicht linearisiert und danach stark belichtet. Lösung: eigene Wolkendecke als Ebenen-Schnitt + fbm-Rauschen, Ausgabe `pow(col,2.2)*0.55`. Ein Frame ≈ 3 s.
- **Karten-Insert (Idee aus claude-animation-skills „map-route“, MIT):** Papierkarte dreht unter Lampenlicht sofort ins Weiße. Map-Licht `keyI ≈ 0,9`, `ambI ≈ 0,45`, Ozean kräftig (#6fbcc4). Kamera folgt der Route; `ll(lon,lat)` gibt es gleich in JS und in build_film.py.
- **Figur in der Kiste:** Actor mit `floorY` = Kistenboden. Soll sie ganz in der Kiste verschwinden (Tür-Insert), `scale ≈ 0,62` am Actor setzen, sonst sticht der Kopf durch den Deckel.
- **Gegenlicht macht Außenschilder und Büsche schwarz:** Bei golden-hour die Sonne von der Kameraseite (`toLight` mit +z) und Schilder mit `emissiveMap` (0,35).
- **Spanten/Pfosten direkt vor der Kamera** bei gewölbten Innenräumen ausdünnen (Frachtraum: nur die hinteren Spanten).
- **Requisiten neu:** `water` (Flasche mit WATER), `tin` (Dose FOOD TIN), `saw`, `bill` (FREIGHT BILL mit C.O.D.), `wallet` (mit Motte), `javelin`, `hammer`; Hut `bow`.
- **Musik „8 dB unter der Stimme“** heißt: Musik während der Sprache ≈ VO − 8 dB (Spiers: VO −24,3, Musik −32,0; Ducking 8 dB). Nicht nur Ducking-Tiefe.
- **loudness.py überschreibt nicht** ohne `--overwrite`. Sonst bleibt die alte mix.wav liegen (Zeitstempel prüfen!).
- **AAC hebt den True Peak:** WAV mit −1,2 dBTP kam im MP4 auf +0,1 dBFS. loudness.py mit `--tp -2` → MP4 −1,1 dBTP (check.py PASS). Immer am MP4 messen, nicht am WAV.
- **Farbmatrix:** JPEG-Frames direkt kodiert = bt470bg (check.py WARN). Mit `scale=in_color_matrix=bt601:in_range=pc:out_color_matrix=bt709:out_range=tv` und bt709-Tags kodieren.
- **Tagfilme werden zu hell/satt** (Spiers roh: Hell 160, Sätt 123). Nachkorrektur beim Kodieren `eq=gamma=0.80:contrast=1.08,hue=s=0.75` → Hell 134, Sätt 108, Kanten 13,0 %, Schwarz 4,7 %. Besser beim nächsten Film direkt in `grade` (gamma/sat) einstellen; `eq=saturation` senkt den Messwert kaum, `hue=s` schon.
- **geo.mjs „Kamera in Wand/außerhalb“** meldet auch Kameras hinter der einseitigen Vorderwand; das ist im Bild unsichtbar. Trotzdem im Kontaktbogen prüfen.
- **Geräusche vor dem Einbau mit librosa messen:** Clipping-Samples, Dauer, Spektral-Schwerpunkt. Der Jack-Stempel hat 16 geclippte Samples → nicht mehr verwenden.

### Repo-Tests (13.12.2026, an Spiers gemessen)
- **style-short `detail.py`** (Kantenanteil pro Sekunde, Canny 80/160 auf den oberen 62 %, volle Größe): Spiers Median 2,6 % (p10 0,9, p90 4,6). Am schwächsten sind die Inserts und Großaufnahmen (Zeitung, Kalender, Rechnung, erstes Bild): 0,8–1,4 %; Halbtotalen im Frachtraum 8–10 %. Mehr Details kommen über die Bildgröße (mehr Halbtotalen, Requisiten im Raum), nicht über mehr Linien. Andere Zahl als `analyze2` „Kanten“: nicht vergleichen.
- **Schnittrate:** ffmpeg-Szenenerkennung findet 30 Schnitte in 63,5 s (~28/min). style-short nennt 5–21/min für seine Referenzen. Nächster Short: Teilsätze zu Kamerafahrten zusammenfassen.
- **inkworks-Feature-Linien** (`src/featureEdges.js`, Schalter `?feat=30` oder `"featureEdges":true` in film.json): Linien an harten Kanten. An den schwachen Shots +0–10 % Kanten, kaum sichtbar. Standard bleibt aus.
- **Musik aus Code** (`films/spiers/audio/score_code.py`, Instrumente nach claude-animation-skills/stick-figure, MIT): Abschnitte folgen der Story. Fast gleiche 4-s-Stellen: Ukulele-Schleife 22,9 %, Code-Musik 0,6 %. `MUSIC=code python3 mix.py` schreibt `mix_raw_code.wav`. Klangqualität muss ein Mensch beurteilen.
- **ffmpeg-skill `caption.py --mode mux --srt datei.srt:eng`** bettet die SRT als Untertitelspur ein, Bild bleibt bitgleich. Danach `check.py`: 0 Warnungen. Ab jetzt Standard bei der Abgabe.
- **Staub-Effekt** (`src/dust.js`, Technik nach threejs-game-skills VFX-Kit, MIT): im Shot `"dust":[{"at":s,"pos":[x,y,z],"size":m}]`. Gut in Totalen (Aufsetzen des Flugzeugs), in Inserts und engen Shots kaum lesbar. Textur-Rand muss ausgeblendet werden (ist eingebaut).
- **claude-video `watch.py --engine local --detail balanced --no-whisper`**: 37 Bilder an Szenenwechseln in 15 s. Liest keine eingebettete Untertitelspur (Transkript leer). Wählt bei Whip-Übergängen viele verwischte Bilder. Brauchbar als schneller zweiter Kontaktbogen, ersetzt `stills.mjs` nicht.
- **librosa: Sitzen die Geräusche?** Onsets in `sfx_only.wav` gegen `sfx_cues.json`: 45 von 53 kurzen Geräuschen gefunden, Versatz median −28 ms (gewollt: mix.py setzt 30 ms vor), p90 55 ms. **Korrektur:** Die erste Deutung „6 Geräusche verdeckt“ war falsch. Papier, Stöhnen, Whoosh und Knarren haben keinen harten Einsatz und werden darum nicht als Onset erkannt. Wirklich verdeckt ist nur der Schlag bei 4,25 s, 0,18 s nach dem Nebelhorn. Lehre: Ein fehlender Onset heißt nicht „unhörbar“; erst prüfen, ob das Geräusch überhaupt einen harten Einsatz hat.
- **vanta-Nebel als Schwaden vor der Kamera**: Kontrast −1 bis −3, Kanten unverändert. Helle Schwaden auf hellem Nebel machen blasse Shots noch blasser. Wieder ausgebaut. Blasse Nebel-Shots über Licht und Farbe lösen (dunklere Vordergrundobjekte, Nebel weiter weg), nicht über Overlays.
- **pixelfx `impacts/hit-spark` als Overlay** (Spritesheet, ×12 nearest-neighbor, per ffmpeg auf den C.O.D.-Stempel): sichtbar, aber Pixel-Stil beißt sich mit dem glatten Blob-Look und ist auf weißem Papier schwach. Nicht übernehmen.
- **reverse-video `measure.py`** (Spiers, ohne torch/demucs, weil download.pytorch.org gesperrt ist; 6 min CPU): 42 Shots, **38,7 Schnitte/min** (zählt Whip-Übergänge mit, darum mehr als ffmpeg mit ~28), Shot-Länge median 1,43 s, 31 % unter 1 s. Kamera 60 % Push-in. Untertitel 1 Wort, 0,25 s, Mitte y 70 %. Lautheit −14,2 LUFS. Ausgefallen: Gesichter (YuNet-Modell 403), Transkript (HF-Xet-Server gesperrt), Bildstreifen (ffmpeg-Option `/filter:v` unbekannt). Der Hauptnutzen kommt erst mit Referenz-Shorts: `compare.py` stellt dann ihre und unsere Zahlen nebeneinander.
- **PySceneDetect** (`scenedetect -i video -o dir detect-adaptive list-scenes`, BSD-3, kein torch): Spiers in 14 s; 27 von 32 geplanten Schnitten getroffen, 1 Fehlalarm, verpasst nur weiche Übergänge (2 Whip, 2 Dissolve). Ab jetzt das Werkzeug für Schnittraten von Referenz-Shorts.
- **pedalboard** (GPL-3, nur als Werkzeug): `PB=1 python3 mix.py` legt Präsenz-EQ und Kompressor auf kurze Geräusche, `DIP=1` senkt Teppiche 4 dB unter jedem kurzen Geräusch. Kein messbarer Gewinn (43/50 → 43/50 bzw. 44/50 Onsets). Beide Schalter sind aus; Standard-Mix unverändert.
- **webgl-outlines** (Normalen- und Tiefenkanten, `?geo=.85` oder `"geoEdges":.85` in film.json, `&geodbg=1` zeigt die Kantenmaske): Kanten +0–5 %. Die Linien liegen fast immer auf Konturen, die es schon gibt; flache Inserts haben keine Knicke. Standard aus.
- **pmndrs/postprocessing SMAA** (`?smaa=1` oder `"smaa":true` in film.json, ersetzt FXAA): gleiche Farben (Bilddiff 0,4–2), Schärfe +10–30 %, Kanten +2–37 % (Rechnung 1,15 → 1,57 %). Echter, kleiner Gewinn; für den nächsten Short einschalten. Falle: Der Composer von pmndrs rechnet am Ende noch einmal nach sRGB um; während `pp.render()` muss `outputColorSpace` linear sein, sonst wird das Bild viel zu hell.
- **Theatre.js** (`@theatre/core`, Apache 2.0): Kamerafahrt mit 4 Wegpunkten läuft ohne Browser in Node und liefert pro Frame dieselben Werte. Mit den Standard-Henkeln bremst die Kamera an jedem Wegpunkt auf 0. Der eigentliche Nutzen ist der visuelle Editor (Studio), den hier niemand bedient. Mehrpunkt-Fahrten gehen auch mit `THREE.CatmullRomCurve3` in `camFor`. Nicht übernommen.
- Korrektur zur Empfehlung: Die Engine hatte schon Kantenglättung (FXAA in `post.js`), nicht „gar keine“.
- **matchering** (GPL-3, nur Werkzeug): gleicht einen Track klanglich an eine Referenz an. Code-Musik gegen die Ukulele-Aufnahme: Bass/Mitte/Präsenz/Höhen danach höchstens 0,9 dB von der Referenz entfernt. Brauchbar, um selbst erzeugte Musik natürlicher klingen zu lassen; mit echten Referenz-Shorts auch für den ganzen Mix.
- **N8AO** (CC0, `?n8ao=1`, Einstellungen über `&n8cfg={...}`): gegenüber GTAO kein Gewinn. Starke Werte dunkeln die Hintergründe ab (Schwarzanteil im ersten Bild 13 → 47 %), schwache ändern fast nichts. Bleibt als Schalter, Standard GTAO.
- **meshline** (MIT, `?feat=30&featw=3&featop=.7`): Feature-Kanten 3 px dick statt 1 px. In blassen Nebel-Totalen sichtbar (Tower: Kanten +11 %, Kontrast +2), bei Inserts und Großaufnahmen nichts. Nur für Nebel- und Totale-Shots einschalten.
- **Tone.js** (MIT): `node tests/tone_render.mjs films/<slug>/audio/score_tone.js out.wav` rendert eine Partitur offline in Chromium (UMD-Build laden; das ESM-Build braucht weitere Pakete). Spiers in 43 s: Wiederholung 0,4 %, tonal sauberer als die Python-Synths, aber dunkler (Schwerpunkt 686 Hz). Mit matchering an die Ukulele angeglichen: `MUSIC=tone python3 mix.py`. Hörprobe `review/spiers_preview_tonejs.mp4`, im MP4 per Korrelation nachgewiesen (0,97). **Vom Nutzer gewählt (13.12.): Tone.js + matchering ist ab jetzt Standard-Musik.** Spiers ist damit neu abgemischt (−14,3 LUFS, −1,9 dBTP, mit `--tp -3` normalisiert, weil AAC die Spitzen um ~2 dB hebt).
- **three-good-godrays** (Zlib): nicht lauffähig in unserer Kette. Schon der Umweg „unser Bild + neu gerenderte Tiefe in einen pmndrs-Composer“ legte einen hellen Schleier über das Bild (auch ganz ohne Strahlen), Ursache nicht gefunden. Wieder ausgebaut. Für Strahlen müsste die ganze Nachbearbeitung auf pmndrs umziehen.

### Havasu-Erkenntnisse (14.12.2026)
- **Auto-Aim in build_film.py:** Nach dem Setzen der Kameras führt ein Durchlauf den Blickpunkt (`look`, `lookTo`, `snap.look`) so nach, dass das Gesicht der ersten Figur (oder `aimAt`) im Bereich x 0,2–0,8 / y 0,2–0,56 liegt; der Kamerapfad bleibt. Schalter je Shot: `noAim`, `aimSkipFrom`. Kadrier-Warnungen 23 → 0. Der Check sieht aber keine Verdeckung: Im ersten Kontaktbogen standen 8 von 20 Figuren hinter Stühlen, Balustraden, Bussen oder Paletten. Kontaktbogen bleibt Pflicht; Figuren nie in Möbel- oder Paletten-Bereiche stellen (Konstanten der Sets nachsehen).
- **Requisiten vor dem Gesicht:** Pose `read` und `give` mit `paper` halten das Blatt vor das Gesicht. Für „liest Zeitung“ lieber die Zeitung auf dem Tisch lassen.
- **Hafenbecken/Schleuse:** Schiffe in einer Schleuse sind unter der Mauerkrone unsichtbar. Wasserstand anheben (`water`) und Kamera hoch und schräg (3/4) statt seitlich; ein 14-m-Schiff passt im Hochformat nicht seitlich ins Bild.
- **Shader-Strings:** Negative Zahlen in Template-Strings klammern (`row-(${v})`), sonst entsteht `row--6.0` (GLSL-Syntaxfehler).
- **Sand:** 8-m-Kachel mit Kieseln und Riffeln statt einer großen Rauschtextur (sah wie Holzmaserung aus).
- **Steinweise Verkleidung:** `onBeforeCompile` mit `discard` je Stein (Reihenfolge reihenweise von unten, zufällig in der Reihe) zeigt „Haut über Betonkern“ Stein für Stein; Aufbau (`build`) über lokale Clipping-Planes (`renderer.localClippingEnabled=true`).
- **tighten_short.py, 6. Argument `idx:min_pause,...`:** fügt digitale Stille nach Wort idx ein, wenn die Pause kürzer ist. Für Schlusssätze mit Pointe (Havasu: 0,55 s / 0,32 s, mit silencedetect nachgemessen).
- **Scribe im Free-Tarif „busy“:** nicht sofort wiederholen; mit send_later ein paar Minuten später erneut, kostet nichts.
- **freesound:** Zahlen in spec.json mit führender Null (`0.3`, nicht `.3`), sonst JSON-Fehler. Treffertitel prüfen: „cartoon laugh“ brachte einen Schrei, „knock concrete“ ein Metallrohr.
- **Render-Zeit:** 4 Worker auf 4 Kernen: 2,2–2,5 s/Bild je Worker, 1942 Bilder in ≈ 21 min. (Korrektur: Meine erste Schätzung von 2 h war falsch, sie stammte aus einem Zwischenstand, während parallel Tone.js und Tests liefen.)
- **Dunkle Innen-Sets messen:** Pro Shot Schwarzanteil und Kanten aus der MP4 (3 Bilder je Shot). Der Ratssaal (dunkelgrüne Vertäfelung) lag bei 0,8 % Kanten und 87–90 % sehr dunklen Pixeln. Hellere Wand (#9cbfa9) und Boden plus `exposure` je Shot (`"exposure":1.6`) → 2,0–2,6 % Kanten. Belichtung allein (1,38 → 2,0) brachte 0 % mehr Kanten; die Farbe der Flächen entscheidet. Film gesamt: Schwarz 14,7 → 7,8 %, Kanten 14,7 → 15,4 % (analyze2), detail-Median 3,44 → 3,90 %.
- **Abendlicht auf der Brückenfahrbahn:** Bei `golden-hour` liegt der Belag im Schatten der Brüstung, die untere Bildhälfte wird schwarz. Für Szenen auf der Fahrbahn Tageslicht nehmen.
- **True Peak nach AAC: Ursache suchen statt nur tiefer normalisieren.** Havasu: WAV −3,4 dBTP → MP4 +1,0 dBTP. Spitze bei 9,86 s = `tick.mp3` (37 % Energie über 12 kHz, Crest 31 dB), als Teppich nach RMS gepegelt. Lösung: Tick nach Spitze pegeln und bei 9 kHz tiefpassfiltern → MP4 −2,5 dBTP bei `--tp -3`. Spitzen in WAV und MP4 per 192-kHz-Dekodierung orten.
- **caption.py überschreibt nicht** ohne `--overwrite` (wie loudness.py). Der Hinweis „pass --overwrite“ kam von caption.py, die MP4 war noch die alte. Immer Zeitstempel und Korrelation (MP4 gegen mix.wav, Ziel > 0,99) prüfen.
- **Verdeckte Geräusche (librosa):** Staub-Schläge unter dem Bagger-Teppich (−24) und ein Pop unter dem Wasserrauschen wurden nicht erkannt. Teppich auf −31 bzw. −25, Schläge auf −14 → 35 von 38 kurzen Geräuschen erkannt (vorher 33). Weiche Geräusche (Pinsel, Marker, Papier) liegen unter Stimme 20–24 dB unter dem Mix; um 7 dB angehoben.

### Ablauf-Werkzeuge ab 14.12.2026 (an Havasu getestet)
- **`tools/shot_preflight.py <slug> [--per 1|3] [--only s05,s08]`** nach build_film.py und VOR dem großen Render: 1 Bild pro Shot, Luma/Schwarz/Kanten, markiert „dunkel“ (Luma < 0,30), „detailarm“ (Kanten < 2 %), „schwarz“ (> 30 %), Kontaktbogen mit Werten. ~1 min für 20 Shots. Markierte Shots beheben (Flächenfarbe, Fülllicht `fillI`/`ambI` in der Lighting-Definition des Sets, Kamera weiter), erneut prüfen, erst dann rendern.
- **`tools/qa_short.py <slug> <film.mp4> [--skip-geo]`** nach Encode + Mux: check.py, analyze2, detail.py, look.py, Werte je Shot, PySceneDetect, librosa (Einsätze und Pegel kurzer Geräusche), Tonnachweis (Korrelation + Zeitstempel), True-Peak-Ort, geo.mjs → `films/<slug>/QA.md`. ~6,5 min mit geo. Fand bei Havasu drei Fehler, die die Einzelprüfung übersehen hatte (dunkler Ratssaal laut look.py, unhörbares Ticken, Zeitstempel). Ziel: alle Zeilen OK; WARN begründen.
- **`tools/hf_overlay/overlay.sh <overlay.html> <film_nosub.mp4> <start> <out.mp4>`** (hyperframes): animierte 2D-Overlays (Zähler, Etiketten) transparent rendern und über den Film legen; danach caption.py mux und qa_short.py. Vorlage `price_counter.html`.
- **Lichtoptionen in Sets:** `lighting:{'day-interior-window':{…,fillPos,fillI,fillD,ambI}}` – Fülllicht-Stärke/Reichweite und Umgebungslicht je Set (Engine `src/lights.js`). Ratssaal: fillI 4,5, fillD 9, ambI 1,6 → Luma 0,18 → 0,29–0,39, Kanten 1,8 → 3–4 %. Eine Lampe (`office-lamp`) machte ihn dunkler.
- **mix.py schreibt `kind` (bed/hit) in sfx_cues.json**, damit qa_short.py Teppiche nicht als kurze Geräusche wertet. Regelmäßig tickende Geräusche (Uhr) nach Spitze pegeln, Tiefpass 9 kHz (AAC-Überschwinger).

### Stilvergleich mit erfolgreichen Shorts (14.12.2026, Nutzer-Screenshots)

Der Nutzer hat 2 Havasu-Screenshots neben 5 Bilder erfolgreicher Roblox-Story-Shorts (110–230 Tsd. Likes) gelegt: „unsere Farben sind zu düster, das World-Building ist anders“. Gemessen mit `tools/ref_look.py --phone` (YouTube-UI abgeschnitten):

| Bild | Luma | kräftig (Sat > .5) | Farbigkeit | Schwarz | Kanten |
|---|---|---|---|---|---|
| Havasu Brücke im Nebel | 0,57 | 10 % | 25 | 7,5 % | 8,4 % |
| Havasu Blob im Sand | 0,63 | 19 % | 52 | 11 % | 8,2 % |
| 5 Referenzen (Spanne) | 0,41–0,54 | 25–49 % | 45–87 | 2–8 % | 3,2–6,4 % |

Erkenntnisse (gemessen):
- „Düster“ heißt bei uns NICHT dunkel (wir sind heller), sondern grau, ausgewaschen und „schmutzig“: Grade `sat=.85`, `ink=.7` (schwarze Tuschekanten), `scurve=.6`, Körnung, Punkt-/Ring-/Strichtexturen auf Stein, Sand, Wasser.
- Die Referenzen haben halb so viele Kanten (3–6 %): Detail kommt aus vielen Gegenständen, nicht aus Linien. Das alte Ziel „Kanten ~15 % (analyze2)“ hat die schmutzigen Texturen gefördert und gilt für den neuen Look nicht mehr.
- Eigene Fehldeutung korrigiert: Ein dominanter Farbton ist kein Problem (Referenz „Axt nah“ ist 81 % Orange und wirkt freundlich). Entscheidend ist sauber gegen verrauscht.
- Ganzer Havasu-Film (alle 4 s): Farbigkeit-Median 57, kräftig 27 % – also nicht überall blass; Problem sind Nebel-/Grau-Shots und Schwarz-Median 17,7 % (Tuschekanten, Untertitel-Kontur, Iris am Ende).

Erkenntnisse zum Weltaufbau (Beobachtung, nicht gemessen):
- Trend ist „Spielzeugwelt“: sehr einfache Formen mit glaubwürdigen, kontrastarmen Materialien (Holzmaserung, Pflaster, Mauerwerk), weiches echtes Licht, blauer Himmel mit Wolken und Bergen, keine Konturen. Unser Blob passt schon dazu, unsere Sets (Radierungs-Look) nicht – Stilbruch zwischen Figur und Welt.
- Ein Ort pro Akt mit klarem Mittelpunkt (z. B. Holzbühne auf dem Marktplatz); zuerst Übersicht von schräg oben, dann nah auf denselben Ort; das Requisit im Nahbild riesig, die Welt bleibt dahinter sichtbar.
- Bevölkert (15–20 Komparsen, meist von hinten) und bewohnt (Autos, Laternen, Bäume, Beete, Fahnen, Stände, Häuserzeilen bis zum Horizont).
- Die schwebenden Zahlen über den Köpfen („610,000 h“) gehören zur Story jenes Kanals (Lebenszeit als Währung) und sind KEIN Stilmittel für uns (Nutzer-Hinweis, eigene Fehldeutung korrigiert).

Entscheidung Nutzer (14.12.2026): Look „Spielzeugwelt“ und namenlose Komparsen-Blobs ohne Requisit (zusätzlich zu höchstens 3–4 benannten Figuren) sind erlaubt – umzusetzen ab dem nächsten Video, Havasu bleibt wie es ist.
Ziele neuer Look (`tools/ref_look.py`): kräftig ≥ 25 %, Farbigkeit ≥ 45, Schwarz ≤ 5 % (Bild ohne Untertitel messen), Kanten 3–7 %.

### Kanal-Statistik (YouTube Studio, letzte 28 Tage bis 14.12.2026, Nutzer-Screenshots)

- 11 Abonnenten, 10.353 Aufrufe, 71,4 h Wiedergabezeit, also im Schnitt ca. 25 s pro Aufruf bei Shorts von 61–65 s (grob 40 % angesehen).
- Angesehen 64,0 %, weggewischt 36,0 %. Quelle 96,7 % Shorts-Feed, Suche 1,1 %. Neue Zuschauer 99,8 %, regelmäßige < 0,1 %.
- Aufrufe pro Short: Arthur Stace „One word kept appearing on Sydney's…“ 3.967; alle anderen eng zusammen bei 1.183–1.355 (Ruler/Smoot 1.355, Cheval 1.350, Great Seal 1.278, Jack 1.232, Havasu 1.301 nach 5 h, Spiers 1.183 nach 19 h).
- Deutung (Hypothese, nicht bewiesen): Jeder Short bekommt eine erste Testgruppe von ca. 1.000–1.300 Zuschauern und danach keine zweite Welle. Engpass ist eher die Bindung (ca. 25 s von über 60 s) als die Reichweite. Nur Stace hat die zweite Welle geschafft; er ist der einzige Titel mit Rätsel statt Auflösung („One word kept appearing…“ statt „He Bought London Bridge“). Bei n = 1 nur als Test für die nächsten Titel verwenden.
- Spiers einzeln (Studio, 13.12.): 672 Engaged Views, 650 einzelne Zuschauer, angesehen 61,8 % / weggewischt 38,2 %, 76 % Mobil, 9 % TV. Die Engaged-Views-Kurve steigt nur in den ersten ca. 6 von 23 Stunden und ist danach flach: bestätigt die Testgruppe ohne zweite Welle.
- Stace einzeln (Studio): angesehen 72,6 % / weggewischt 27,4 %, durchschnittlich 0:44 von ca. 1:04 (69,6 %). Bindungskurve: Start über 100 % (Wiederholungen des Anfangs), steiler Abfall bis ca. 0:30 auf 64 %, danach fast flach bis ca. 55 % am Ende. Folgerung: Wer die ersten 30 s übersteht, bleibt; Verluste entstehen am Anfang. Spiers dagegen 38,2 % weggewischt (erstes Bild nur Gesicht vor dunklem Grund). Skript des Stace-Shorts liegt in keinem Branch.
- Nächste Messung: pro Short „Angesehen/Weggewischt“, durchschnittliche Wiedergabedauer und Bindungskurve (Studio, Inhalte, Video, Analytics), vor allem Stace gegen Havasu.

### Referenz „They thought he was crazy, but they were wrong...“ (leapy, youtube.com/shorts/ROu2x-yKfgc, 14.12.2026)

Video-Download aus der Cloud blockiert (YouTube 429/403), analysiert nur über Titel (oEmbed) und 5 Vorschaubilder (i.ytimg.com oar2/hq1–3). Tempo, Schnitte, Ton und Bindung daher NICHT gemessen.
- Look: sehr einfache 2D-Strichfiguren mit dicken Konturen in einer filmisch-realistischen 3D-Welt (Holzhütte, Schnee an der Tür, Herdfeuer, Dampf, Herbstpark mit Gegenlicht und Lichtstrahlen, Tiefenunschärfe).
- Licht: warme Lichtquellen im Raum (Feuer, Lampe) gegen kaltes Blau draußen; Titelbild Luma 0,24, Schwarz 36 %, kräftig 65 %, Kanten 1,5 %. Also dunkel, aber sehr satt: Bestätigt, dass unser Problem Entsättigung und Schmutz ist, nicht Dunkelheit. Korrektur: Die Zielwerte „Schwarz ≤ 5 %“ und „Kanten 3–7 %“ gelten nur für den hellen Spielzeug-Look; bei Nacht-/Innenszenen mit warmen Lichtquellen ist mehr Schwarz in Ordnung, wenn die Farben satt sind.
- Lebendige Bilder durch bewegte Requisiten: Dampf aus Schalen, Flammen, wehender Schnee, Kette am Fuß.
- Figuren groß im Bild, Zweier-Einstellungen, sehr deutliche Gesichtsausdrücke (Staunen, Grinsen, Mitleid).
- Geschichte mit Gefühl: Gefangener und Wächter, Geste mit Essen, Ende versöhnlich auf einer Parkbank. Titel als Rätsel ohne Auflösung, mit Urteil („They thought he was crazy, but they were wrong“).

### Hook-Muster „He [Verb] … and told … / They all laughed / You see, back …“ (Nutzer-Bildschirmaufnahmen, 15.12.2026)
Quelle: zwei Anfangs-Aufnahmen (4,6 s und 7,9 s) der Shorts „Why They Put Tires on a Train“ (Timeless moments) und „How He Got Rich Selling Water“ (claudeguy). Text aus den eingebrannten Ein-Wort-Untertiteln abgelesen (4 Bilder/s), nicht transkribiert.
- V1: „He ripped the steel wheels [off] a train, put on rubber tires … told his boss: Now everyone …“
- V2: „He cut a block of ice out of his dad's pond and told his rich friends, ‚This is going to make me rich.‘ They all burst out laughing. You see, back …“
Muster (Nutzer: „Die meisten fangen so an“):
1. **Satz 1 = die seltsame Tat**, 3. Person Vergangenheit, „He“ + starkes Verb + konkretes Objekt + konkreter Ort (ripped the steel wheels / cut a block of ice). Erstes Bild: Figur schon mitten in der Tat (Anstrengung, Schweiß, fliegende Teile), Kamera nah.
2. **„… and told [Zuhörer], ‚[kühne Behauptung]‘“**: wörtliche Rede an Chef/Freunde, Schnitt auf die Zuhörer-Gruppe.
3. **Reaktion der Zweifler**: „They all burst out laughing.“ (Lachgesichter, Geld fliegt).
4. **„You see, back [then] …“** ab ca. 6–7 s: erst jetzt Ort/Zeit/Regel.
Tempo V2: ca. 3,3 Wörter/s, Schnitt alle ca. 1–1,5 s in den ersten 8 s (Totale → nah auf Tat → Zuhörer → Held nah → Lacher → Totale). Untertitel 1–2 Wörter, weiß mit schwarzer Kontur.
Anwendung ab „Vernal“: „He wrapped fifteen thousand bricks in brown paper and told the whole town, ‚The mailman will deliver my bank.‘ They all burst out laughing. You see, back in 1916 …“ Der Schlusssatz löst die Behauptung ein („Vernal got its bank.“). Wörtliche Rede und Lachen sind erzählerische Zuspitzung (in SCRIPT.md unter Vereinfachungen vermerkt).

### Vernal-Erkenntnisse (16.12.2026)
- **Ganz brauner/einfarbiger Shot im Preflight (Kanten 0 %)** = Kamera steckt in einem Objekt. In s15 fuhr die Kamera durch einen Telegrafenmast. Prüfen: Debug-Still mit hoher Übersichtskamera (`tests/stills.mjs`), dann Kamerapfad gegen Requisiten-Raster (Masten alle 10 m) prüfen.
- **Licht-Alias** `preset@name` (z. B. `toy-day@po`): gleiche Look-Einstellungen, aber eigene Lichtrichtung pro Set (lights.js schneidet `@…` ab, Nebel fällt auf den Basis-Namen zurück). Damit liegt eine Fassade, die zur Kamera zeigt, nicht im Schatten.
- **Requisiten vor dem Gesicht:** Papier-Requisiten (telegram, plan, sign4x, notice) klein auf Brusthöhe zeichnen; nur im Insert `bigProp:True` (groß, verdeckt das Gesicht bewusst). Tisch-/Bankhöhe ≤ .52, sonst verdeckt die Möbelkante das Gesicht.
- **Veranda-Pfosten / Masten** nur an den Rändern (±3,6), sonst stehen sie in jeder nahen Kamera.
- **Kamerafahrten mit `to` weit weg** (s20: Ende z 9,5) können hinter Häusern landen; Preflight prüft nur ein Bild pro Shot. Endpunkt immer über der Straße halten und den Kontaktbogen im 0,5-s-Raster prüfen; Teil-Render nur der betroffenen Frames reicht.
- **Detail im Spielzeug-Look:** kräftige Bretterfugen (`plankMat({seam:.5,seamW:7})`, `houseRow({plankOpt})`), dichtere Bodentexturen (tile 2,5–4), Hinterhof-Häuser statt leerem Himmel, lose Ziegel/Gras als InstancedMesh. Preflight-Median 2,29 → 3,23 %.
- **Hook-Take nachsprechen statt ganzen Take:** Hook neu erzeugen (239 Credits) und vor den alten Take setzen (12-ms-Überblendung, Pegel angleichen). Klang weicht leicht ab (Schwerpunkt +280 Hz); nur wenn Credits knapp sind.
- **Musik nach Nutzer-Vorgabe:** geschützten Song nie einbauen; Tempo/Helligkeit mit librosa messen und eigenen Beat bauen (`films/vernal/audio/score_tone.js`: Kick/Snare/Hats/Sub/Keys/Pluck, Abschnitte mit Stopps auf Pointen). matchering nur mit passender CC0-Referenz.

### Fahrrad-Erkenntnisse (16.12.2026, nur für Szenen mit Fahrrad)
- **Strichfiguren als Einmal-Stil:** Cast ohne `body` = Ink-Strichfigur (src/character.js); Komparsen mit `FILM.crowdStyle='stick'` (world.js crowdFlat). Standard bleibt Blob-Welt (Nutzerwunsch: „erstmal nur für dieses video“). *Abgelöst: seit 20.12.2026 nur Menschen-Figuren, siehe 2a.*
- **Schwarzanteil bei Strichfiguren:** Konturen/Beine rendern unter Luma .06 → 7–19 % Schwarz. Neue Film-Option `FILM.ink` (character.js `setInk`), hier `#4e3a32` (dunkelbraun, passt zur Lutacyt-Regel), dazu `grade.gamma 1.06`, Feuerleitern `#56606c` → Schwarz Median 10 % → 4,5 %.
- **Fahrrad:** `src/bike.js` (3D-Rad, Speichen drehen mit der Strecke), Actor `bike:{}` + `walk.ride` (Pedal-IK der Beine), `crash:{at,dist,h,land,dur}` (Flug, Landung auf Höhe `land`, z. B. 1,04 = Kofferraum), `dizzy`. Sturz rückwärts mit `dist<0`.
- **Kamera-Fehler im Preflight gefunden:** `med()` mit Azimut ~180° stellt die Kamera auf die Fahrbahn (Autos vor der Linse) bzw. hinter die Loft-Wand; immer Gesichtshöhe als y übergeben (`[x,1.32,z]`), nicht 0 – sonst Kamera auf Kniehöhe, Pult verdeckt das Gesicht.
- **Auto-Aim bei langen Fahrten:** zielt `lookTo` aufs Fahrtende, während die Figur noch steht → Figur verlässt das Bild. Bei Fahrten `noAim` und Kamera mitführen; Verfolger-Einstellung (Kamera hinter dem Fahrer auf der Spur, Blick aufs Hindernis) zeigt Figur und Ziel zugleich.
- **Masten/Bäume vor Pointen:** Laternen- und Baumraster prüfen und an Pointen-Orten (Streifenwagen, Hütchen) aussparen; im 0,5-s-Raster sichtbar, im Preflight (1 Bild/Shot) nicht.
- **Speicher:** 4 Render-Worker × ~480 Bilder → zwei vom OOM-Killer beendet (je ~4,5 GB nach vielen Bildern). Teilbereiche ≤ 200 Bilder pro Worker oder 3 Worker.
- **True Peak nach AAC:** loudnorm wechselt bei leisem Rohmix (−20 LUFS, Spitzen −3,4) in den dynamischen Modus → flach begrenzte Wellenform, AAC +4,5 dB (MP4 +1,3 dBTP, check.py FEHLER). Lösung: vorher `volume=6dB,alimiter=limit=0.5` bei 192 kHz, dann `loudness.py -I -14 --tp -3` → −14,0 LUFS, AAC −1,9 dBTP.

### Blender in der Cloud (getestet 14.12.2026)
Blender 4.2.23 LTS läuft headless (Installation in tools/setup_workspace.sh). Testszene (Ebene, Kugel, Sonne, Himmel) in 1080x1920: Cycles CPU 32 Samples mit Denoiser 27,5 s, EEVEE über Mesa-Software 66 s (inkl. Shader-Kompilierung). Ganze Filme (ca. 1.900 Bilder) damit zu rendern dauert geschätzt 15–50 h und ist zu langsam. Sinnvoll (nur Theorie, ungetestet): Licht/Schatten in Blender in Texturen backen und in three.js verwenden, Hintergrund-Plates oder Himmel/HDRI in Blender rendern, Modelle als glTF exportieren.

### Freigabe aller Hilfsmittel (Nutzer, 14.12.2026)
Der Nutzer erlaubt ab jetzt fremde Geräusche, Musik, Modelle, Texturen und Bibliotheken und überlässt Claude alle Arbeitsregeln, solange die Videos besser werden. Claudes Auslegung: Lizenz muss kommerzielle YouTube-Nutzung erlauben (CC0 bevorzugt, CC-BY mit Nennung), keine geschützte Musik (Content ID), CREDITS.json pro Film, Hauptfigur und benannte Figuren bleiben eigene Entwürfe, keine echten Marken. Unverändert bleiben die Sicherheitsregeln (nie selbst hochladen, E-Mail privat, keine Dateien > 100 MB, auf main nur Regeldateien) und die Ehrlichkeitsregeln.

### Referenz „How Do You Weigh an Elephant“ (Study with Figaro, youtube.com/shorts/XcJhN8CZ4EE, 14.12.2026) – ERREICHBARSTES ZIEL
Nur Titel + 4 Vorschaubilder (Download blockiert). Titelbild: Luma 0,38, kräftig 43 %, Farbigkeit 51, Schwarz 10,8 %, Kanten 3,8 %.
- Aufbau fast wie unsere Engine: flache 2D-Figuren (runde Körper, Strichbeine, dicke Kontur, leichter Glanz auf dem Körper, Kostüme und Hüte je Figur) in einer EINFACHEN 3D-Welt mit echtem Licht: Ziegelmauern, rote Holzbalken, Steinplatten, blauer Himmel mit weichen Wolken, Low-Poly-Bäume, Sonnenlicht mit weichen Schatten. Keine fotorealistischen Texturen nötig, kein Comicfilter auf der Welt.
- Große 2D-Requisiten/Tiere als Billboard (Elefant mit Decke und Kopfschmuck) aus Froschperspektive → Größe und Staunen.
- Figuren groß, Dreier-Gruppe in Halbtotale, sehr klare Mimik (Brauen, Grinsen); Gold-/Requisitenstapel gut lesbar.
- Story-Typ: kluge Lösung eines Rätsels („How do you …?“) – Titel als Frage, Mechanismus Bild für Bild. Passt genau zu unserer Formel. Geschichte selbst (Cao Chong) nicht übernehmen.
- Folgerung: Für diesen Look reichen three.js + Blender-gebackenes Licht + Sky.js + saubere Texturen (Poly Haven) + 2D-Figuren nach hero_target.jpg. Das ist realistischer erreichbar als der fotorealistische leapy-Look.

### Lehren aus Lutacyts „Claude + Blender - Is it worth it?“ (Beschreibung + Kapitel, 14.12.2026; Video selbst nicht ansehbar)
Gleicher 9-s-Cartoon zweimal: Mac M5 1 h mit Blender, 28 s ohne. Die drei Dinge, die den „toten“ KI-Cartoon lebendig machten:
1. Dunkelbraune statt schwarzer Linien.
2. Figuren stehen nie still.
3. Die Kamera zoomt immer (langsames, ständiges Hinein-/Herausfahren).
Blender bringt vor allem nasse Straßen und Spiegelungen; ohne Blender gibt es dafür einen „Pfützen-Trick“. Immer erst ein Testbild (≈ 13 s) statt eine Stunde zu rendern. Vorbild-Kanal: „Ricks Clips“.
Für uns: Konturfarbe der Blobs dunkelbraun (z. B. #2b1d16) statt Schwarz testen; jede Einstellung mit leichtem Dauer-Zoom; Idle-Bewegung für jede Figur in jedem Bild.

### Chicago-Erkenntnisse: Look „Spielzeugwelt“ + 3D-Toon-Blob (15.12.2026)
- **Komparsen-Kleidung statt Schal (Nutzer: „müssen nicht alle nen Schal haben … was zur Story passt“, 15.12.2026):** schallose Sprites `n0–n9`/`pullman_n` (Schal per Polynom-Schattierung nur im Schalbereich ersetzt, Umriss zeilenweise median-geglättet → keine Bein-Spitzen; bilateral vor ESRGAN gegen Flecken). Kleidung je Gruppe in `world.js` (OUT_TOWN/OUT_WORK/OUT_GUEST): Melone, Zylinder, Damenhut, Schleife, Schiebermütze, Fliege, Halstuch. Hut schneidet das Büschel ab. **Fehler:** Komparsen mit `noAO` ließen GTAO/Linien der Kulisse dahinter durchscheinen → Billboards ohne noAO + AO-Maske. Flache Figur dreht sich zur Kamera und ragt bei schräger Kamera hinter Möbel (Stuhl s20) → Kamera gerader, Figur näher an den Tisch. Wege nie durch Requisiten (Held lief in s07 durch den Wagen).
- **Sprite-Figur bewegt sich und passt in der Farbe (Nutzer: „soll sich bücken, beim Tanzen den Körper bewegen … Farbe näher ans Original, heller, sieht billig aus“, 15.12.2026):** (1) Der Sprite-Körper wird in 110 waagerechten Streifen gezeichnet und dabei verformt: `W(px,py)` staucht (SQ) und biegt (LEAN, Ausschlag wächst nach oben quadratisch). Atmen ±1,2 %, Gehen ±3,5 % Stauchung und ±0,07 Biegung, Tanz (`dance`, `danceT`) ±0,45 Biegung, Bücken (`bow`, `bowT`) −24 % Höhe; Augen, Mund, Hut und Schultern laufen durch dasselbe W, damit sie am Körper kleben. Komparsen-Billboards stauchen/schwingen beim Jubeln. (2) „Billig“ lag an weichen, hochgezogenen 280-px-Pixeln: Real-ESRGAN anime6B (ONNX, BSD-3) skaliert ×4, Kontur danach neu gezogen. (3) Farbe: Das Post-Grading sättigte die Sprites; `SPR.filter='saturate(.8) brightness(1.06)'` gleicht aus. Gemessen Körper Render [74,169,149] vs. Original [79,170,150], Schal [245,172,42] vs. [236,169,49]. Umfärben per LAB-Farbtondrehung (vorher additiv → farbige Ränder). (4) Menge lässt um den Helden 1,4 m frei (`chicago.js`), sonst verdeckt sie ihn im Tanz-Shot s09.
- **Figur direkt aus dem Zielbild (Nutzer: „nimm vom Vorbild den Hintergrund weg und verwende die Figur“, 15.12.2026):** `tools/make_target_sprites.py <bild> engine-ink/sprites/target`: rembg (isnet-general-use) stellt frei; Arme/Beine/Hände werden per Öffnen (Scheibe 9/6 px) und Ellipsen-Trim unterhalb des Schals entfernt; Gesicht (Augenweiß + dunkle Teile in einer Box um die Augen) per OpenCV-Inpaint entfernt; Kontur neu gezogen; ×3 hochskaliert; Varianten = LAB-Umfärbung von Körper und Schal (Pullman, e0–e9). Engine: Cast `"sprite":"hero"`, Film `spriteCrowd:true`; Gesicht wird an den gemessenen Augen-/Mundpositionen gezeichnet (`K.geo`). Getestet: Vergleichsbild deckungsgleich bei Körper, Büschel, Schal. Grenzen: nur eine Ansicht (frontal/leicht schräg), Quelle nur ~280 px Körperhöhe (Nahaufnahmen weicher), kleine Reste der Hüft-Hand links.
- **Handgezeichneter Zeichentrick-Look (Nutzer: „sieht modelliert aus, nicht per Hand gezeichnet“, 15.12.2026):** Kontur als versetzte Tuscheform (dünn auf der Lichtseite, dick auf der Schattenseite) + 5-px-Linie; flache Farbe mit harter Schattenfläche statt Verlauf; Arme, Beine, Brauen als spitz zulaufende Pinselformen (`brush()` in src/blob.js); Linien-Zittern per SVG-Filter (feTurbulence + feDisplacementMap, Stärke 5, Muster wechselt alle 3 Bilder = Zeichentrick „auf Zweiern/Dreiern“). Getestet in Headless-Chromium (Canvas `filter='url(#…)'` funktioniert). Werkzeug `tools/char_match.py`: Masken-Deckung Figur ↔ Zielbild (Augenfläche 0,051 → 0,068 bei Ziel 0,084); Körper-/Schal-Werte noch unzuverlässig wegen Hintergrund.
- **Wechsel auf 2D im Zielbild-Stil (Nutzervorgabe, 15.12.2026):** Der Nutzer will alle Figuren 1:1 wie sein Zielbild, als 2D. Grund: Der 3D-Toon-Blob wich in Form, Kontur und Gesicht sichtbar vom Zielbild ab. Umsetzung: `style:'target'` in src/blob.js (Birnenform q1 .56/q2 .4/q3 .68/q4 .98/q5 .88, Kontur #0b0806 13 px, Augen ohne Lider mit massiven Pupillen, Brauen 0,05·BW, Büschel aus 3 runden Blättern, Schal mit zwei Fransen-Enden, Schuhe als flache Ellipsen), Komparsen als vorgerenderte 2D-Billboards (`crowd(...,{flat:true})`, dreht sich per onBeforeRender zur Kamera), im Look toy keine Tönung der 2D-Figuren (`grade.blobGain`, Standard 1). Messung: Vergleichsbild Figur ↔ Zielbild visuell geprüft; Preflight Kanten-Median 4,01 % (vorher 3,61 %), Luma 0,37, 0 Kadrier-Warnungen. Fehlende 2D-Requisiten ergänzt: suitcase, cup, whistle, pane.
- **Neuer Standard-Look** (`"look":"toy"` in film.json, Licht-Presets `toy-day`/`toy-interior`, `src/world.js`): Himmelskuppel mit gemalten Wolken, Horizont-Baumreihe, Materialien Ziegel/Holz/Erde/Stein ohne Tusche an der Welt; grade sat 1,0, ink 0, scurve 0, kein Korn. **Regeländerung:** NeutralToneMapping statt ACES im Look „toy“ (ACES verschob Türkis/Gelb sichtbar; mit Neutral bleibt #2fb5a6 erkennbar). Messung 3 Testbilder: kräftig 64–70 %, Farbigkeit 60–78, Schwarz 1,2–3,8 %, Kanten 2,4/5,8/3,0 % (Ziele ≥25 / ≥45 / ≤5 / 3–7).
- **3D-Toon-Blob** (`src/toon.js`, Cast `"body":"toon"`): Lathe-Ei, MeshToonMaterial mit weichem 4-Stufen-Verlauf, Kontur als invertierte Hülle (onBeforeCompile `transformed += normalize(normal)*w`; `objectNormal` gibt es in MeshBasicMaterial nicht → Shader-Fehler), Gesicht als Canvas auf einem Lathe-Teilstück (drawBlobFace), Schal mit Knoten und hängendem Ende, 3D-Hüte/Requisiten, Röhren-Gliedmaßen mit Knie-IK. Helligkeit: `toonGain = π/((I_key+0,8·I_hemi)·Belichtung)·grade.toonGain` (1,1 im Film) → Körperfarbe trifft die Zielfarbe.
- **Texturen in Metern**: `boxUV()` projiziert UVs nach Normalenrichtung, Materialien nehmen `tile` (Kachelgröße in m). Vorher waren Ziegel auf großen Flächen riesig und auf kleinen winzig.
- **Kamera nie hinter Häuserzeilen**: houseRow hat 6 m Tiefe; Kameras für Übersichten in die Straße (z zwischen den Zeilen) oder hoch über die Dächer. Kontaktbogen hat zwei Kameras in Häusern gefunden.
- **Aufschüttung**: Alles, was auf der Straße steht (Menge, Wagen), muss mit `fill` mitgehoben werden, sonst steckt es im Boden.
- **blender-shorts-Probe**: Browser 3,0 s/Bild, Blender-Licht 2,2 min/Bild, Bildwerte fast gleich → eigener Motor für den ganzen Film (siehe REPOS.md).
- **Preflight Chicago**: Kanten-Median 3,6 % (Havasu 3,9), Luma-Median 0,37; zwei ruhige Bilder (Messlatte s19, Frühstück s20) bleiben bei 1,5–1,6 % Kanten. Schattenseite der Südzeile wird dunkel (Luma 0,27) → Shot-`exposure` 1,3 hilft (0,31).
- **Render-Zeit** im Look „toy“ mit 4096er-Schatten und SMAA: ~16 s pro Bild und Worker (4 Worker ≈ 15 Bilder/min, 1.970 Bilder ≈ 2 h). Havasu war ~2× schneller. Nächstes Mal Schattenkarte 2048 testen.

## 6. Werkzeuge (Kurzreferenz)

| Werkzeug | Zweck |
|---|---|
| `film/build.py` | Zusammenbau zu `out/film.html` |
| `film/shoot.js <html> <outdir> t…` | Standbilder `t_<t>.jpg` |
| `film/sheet.py <out.jpg> t…` | Kontaktbogen aus `out/chk/t_*.jpg` |
| `film/video_range.js <html> <outdir> F0 F1` | Frames rendern (F1 exklusiv) |
| `film/render_v3.sh` | Beispiel für 4 parallele Render-Prozesse mit Fertig-Flag |
| `film/detect2.js <html> STEP F0 F1` | **Geometrie-Prüfer:** pro Probe Anteil Leere (Innen) und Rückseiten (Kamera in oder hinter Geometrie) |
| `film/roomcheck.js <html>` | Kamera außerhalb der Raumgrenzen pro Innen-Shot |
| `film/dumpsh.js <html> si…` | Shot-Daten (inkl. Beat-Nummer) ausgeben |
| `film/walktest.js …` | Testbilder mit fester Kamera, z. B. zur Kontrolle der Laufanimation |
| `film/probe.js`, `probe2.js`, `ranges.js`, `err.js` | Kamera- und Mesh-Sonde, Außen-Bereiche, Seitenfehler (`err.js` braucht einen **absoluten** Pfad) |
| `film/mix/mix.py` | Tonmix |
| `film/final.sh <crf> <out.mp4>` | Endkodierung mit `eq` je Kapitel, BT.709, AAC 256k |
| `tools/set_format.py <film> 916\|169` | Format umstellen (getestet: 9:16-Standbild korrekt) |
| `tools/scan_frames.py <framedir>` | Leere oder fast weiße Frames finden |
| `tools/analyze2.py <mp4>` | Bildmesswerte wie bei den Zielvideos |
| `tools/tighten_lf.py` | Pausen der Stimme kürzen (Longform) |
| `ffmpeg-skill/scripts/check.py <mp4> --platform youtube` | YouTube-Endkontrolle (Ziel: 0 Fehler) |
| `ffmpeg-skill/scripts/look.py <mp4> -o sheet.png --tiles 6x5` | Kontaktbogen des fertigen Videos |
| `claude-video/skills/watch/scripts/watch.py <mp4>` | Schlüsselbilder mit Zeitstempeln aus einem Video (Zielvideo-Analyse, auch zum Durchsehen eigener Fassungen) |
| `kit/tools/*` | Cheval-Werkzeuge: `motion.py`, `imgstats.py`, `footslip*.js`, `tune.js`, `fs_fetch*.py` (freesound) |

---

## 7. Qualitätssicherung vor jeder Abgabe (Pflicht)

1. `node err.js $PWD/out/film.html`: keine Seitenfehler.
2. `node detect2.js out/film.html 5 0 <N>`, auf 4 Bereiche verteilt.
   - **Innen:** Leere > 0,3 % oder Rückseite > 1 % bedeutet, die Kamera ist im Raum falsch.
   - **Außen:** Nur die Rückseiten zählen, denn der Himmel gilt als „leer“.
   - Das schlimmste Frame jedes markierten Shots ansehen, dann **nur die Kamera** korrigieren (`d_fix.js`).
3. `node roomcheck.js out/film.html`: keine Kamera außerhalb der Raumgrenzen.
4. Stichproben-Kontaktbogen über den ganzen Film, etwa alle 7 s ein Bild, und ansehen.
5. Laufanimation in Ganzkörper-Testbildern prüfen (`walktest.js`).
6. Nach dem Render:
   - `tools/scan_frames.py out/fr` laufen lassen.
   - `final.sh` ausführen.
   - `check.py --platform youtube` und `analyze2.py` laufen lassen.
   - Mit `look.py` einen Kontaktbogen erzeugen.
7. Im Bericht klar trennen, was getestet ist und was nur Theorie, und Schwächen ehrlich nennen.

---

## 8. Upload-Paket (liefert Claude, der Nutzer lädt selbst hoch)

- **Titel:** englisch, Hook-Formel, siehe Abschnitt 2.
- **Beschreibung:**
  - 2 kurze Absätze Story-Teaser ohne Spoiler der Pointe.
  - Kapitelmarken `0:00 …` (Longform).
  - Eine Quellenzeile.
  - Am Ende 3–5 Hashtags; die ersten 3 erscheinen über dem Titel.
- **Tags:** im Feld unter *Attribute*, kommagetrennt. Kategorie: Bildung.
- **Untertitel:** SRT unter *Untertitel → Englisch → Datei hochladen → Mit Zeitangaben*.
- **Thumbnail-Prompt für ChatGPT:**
  - 16:9, 1280×720 (Shorts: das Titelbild entsteht aus dem Video oder als 9:16).
  - Gleicher Figurenstil: runde weiße Köpfe, dicke dunkle Umrisse, Strichbeine.
  - Hauptfigur links mit Geste, Reaktionsfigur rechts mit extremem Gesicht.
  - Ein klarer Gegenstand mit Beschriftung.
  - Großer Text (2 Wörter, weiß mit schwarzer Kontur) plus kleine gelbe Zeile.
  - Ecke unten rechts frei lassen (Zeitstempel).
  - Keine Zahl oder kein Wort doppelt.
- **Upload-Zeit (Nutzer in Münster, Publikum USA/UK):** 17–19 Uhr deutscher Zeit, bevorzugt Freitag bis Sonntag. Video 1–2 h vorher als „Geplant“ hochladen. Später nach YouTube Analytics richten.

---

## 9. Projektstand

| Projekt | Format | Status |
|---|---|---|
| Cheval | Short | fertig (kit/) |
| Köpenick „The Shoemaker Who Arrested a Mayor“ | Longform 6:23 | v3 fertig und vom Nutzer hochgeladen. Quellen in `film/`, Frames nicht gesichert |
| „He Drank Coffee, Then Took a Nap“ (`engine-ink/films/nappuccino`, Branch `projekt-nappuccino`) | Short 51,4 s, Menschen-Figuren | **Stil-Vorlage ab 20.12.2026.** Sets napoffice, lounge, lab, schema, rest; Hauptfigur Dave (`engine-ink/characters/dave/`) |
| Ink-Stickmen-Engine (`engine-ink/`) | Short-Standard (bis 20.12.2026) | Look-Test v1 fertig. Datengetriebener Player (`src/main.js`, film.json) mit 4 Sets, Licht-Presets, Übergängen, POV, Prüfern |
| „The Great Seal Bug“ (`engine-ink/films/great-seal`, Branch `projekt-great-seal`) | Short 58 s | erster Ink-Film, siehe Abgabe-Nachricht |
| „The Human Ruler“ (`engine-ink/films/smoot`, Branch `projekt-smoot`) | Short 69,4 s, Blob-Welt | Sets bridge, frat, hall×2; Liegen, Halo, Figuren-Sättigung |
| „Jack the Signalman“ (`engine-ink/films/jack`, Branch `projekt-jack`) | Short 67,5 s, Blob-Welt | erster Blob-Film. Sets rail, cabin, market, office |
| „The Hotel That Climbed Out of the Mud“ (`engine-ink/films/chicago`, Branch `projekt-chicago`) | Short 65,7 s, Look „Spielzeugwelt“ | erster Film mit 2D-Figuren im Zielbild-Stil (Toon-Blob verworfen); Sets chicago, tremont |

## Regeländerung 18.12.2026: Schnittrate gestaffelt
- **Regel:** Im Hook (0–30 s) 15–21 Schnitte/min, danach 10–16 Schnitte/min. Die Mitte bekommt Bewegung in der Einstellung (Kamerafahrt, Zoom, Figur bewegt sich) statt eines Schnitts.
- **Grund (Messung, PySceneDetect `detect-adaptive`, Schwelle wie in tools/qa_short.py):** Drei Referenz-Shorts des Nutzers (Tinker & Boss 63,5 s, ZooBow 67,8 s, Gus Tales 47,8 s) liegen bei 10,4 / 11,5 / 16,3 Schnitten/min (Schwelle 0,2; bei 0,3 zählt man 2 / 4 / 13). Gus Tales im Hook 18/min, danach 13,5/min. Unsere eigenen Shorts lagen bei 15,8 (Havasu), 19,1 (Vernal), 21,4 (Fahrrad-Short), 22,8 (Chicago) über das ganze Video.
- **Einschränkung:** Nur drei Vergleichsvideos, davon einer mit Schnittrate über 15. Die Regel ist eine begründete Arbeitsannahme und wird am nächsten Short gemessen. Ergibt die Messung nichts, wird sie zurückgenommen.
- **Umgesetzt:** `tools/qa_short.py` misst jetzt getrennt Hook (0–30 s) und Rest aus den Schnittzeiten der PySceneDetect-CSV (`Start Time (seconds)`); getestet an Gus Tales: Hook 18,0/min, Rest 13,5/min. NEXT-CHAT-PROMPT.md, Punkt G und die Liste der Regeln, angepasst.
- **Nicht getestet:** Die volle `qa_short.py`-Prüfung braucht ein fertiges Short mit `film.json` und `ffmpeg-skill` unter `/home/user/ffmpeg-skill`; das gab es in dieser Session nicht.


## Bestätigung 19.12.2026: Schnitt und Kamera (Emu War gegen 5 Vorbilder)
- **Messung (Gemini-Shotlisten, Rohdaten in `engine-ink/films/emu-war/review/cmp/`):** Emu War 32,5 Schnitte/min, Shot-Median 1,75 s, 19 % der Shots mit Kamerabewegung, Bewegung im Bild 1,25 von 3. Vier von fünf Vorbildern: 9–17 Schnitte/min, Median 3,1–5,9 s, Bewegung im Bild 1,6–1,85. Eigene Messung (optischer Fluss): Kamera in Emu War im Median ≈ 1 px/Frame bei 1080 px, knapp jeder zweite Shot praktisch still.
- **Folge:** Die Regel vom 18.12. ist bestätigt und wird verschärft (siehe §0 und NEXT-CHAT-PROMPT.md, Regeln 26–29). Ein Schnitt pro Satz ist bei Erklärungen zu viel; bei Pointen-Stories ist er passend. Die Zielwerte gelten je nach Format (Nutzer, 19.12. abends).
- **Einschränkung:** Die Vorbilder hat nur Gemini gezählt (YouTube blockt den Download). Ein Vorbild (sdmj29cC3lY) liegt bei 31 Schnitten/min.

## Look und Bewegung: Regeln 30–37 (Nutzer, 19.12.2026)
Handwerk übernehmen, keine Figuren, Sets oder Logos kopieren (Regel 2 PLAYBOOK).
30. **Konturen:** dicke, saubere schwarze Linien an Figuren und Requisiten. Kantenanteil Ziel ca. 15 % (Emu War: 11 %, zu wenig). Test pro Film in `qa_short`.
31. **Licht und Schatten:** eine starke Hauptlichtquelle mit Schlagschatten, warmer Randlicht-Akzent, Bodenkontakt-Schatten bei jeder Figur.
32. **Tiefe:** drei Ebenen (vorn, Mitte, hinten), damit Kamerabewegung sichtbar wird. Tiefenunschärfe nur in Makro- und Großaufnahmen, nicht als Standard (Renderzeit, PLAYBOOK Look-Test).
33. **Kamera sichtbar bewegen:** Ziel mindestens 25 % Bildgrößenänderung pro Shot, sanft ein- und ausgefahren (ease). Emu War bewegte sich im Median nur etwa 1 px pro Frame: das ist zu still.
34. **Figuren leben:** Mund-Flattern beim Sprechen, Blinzeln, Gewichtsverlagerung. Keine stehenden Figuren über mehr als 2 s, außer bewusst.
35. **Übergänge über Bewegung:** Whip-Pan oder Match-Cut statt hartem Schnitt, wo der Inhalt passt. Bewegungsunschärfe nur bei Whip und Snap, und erst nach dem Renderzeit-Test (noch nicht umgesetzt, PLAYBOOK Abschnitt Noch offen).
36. **Impact-Frames:** kurzer Zoom oder Shake auf Schlüsselwörtern, mit dem Geräusch synchron.
37. **Gemini auf Zwischenstand:** nach dem ersten vollständigen Render Qualitätsprüfung gegen das Vorbild, nicht erst am Ende.
