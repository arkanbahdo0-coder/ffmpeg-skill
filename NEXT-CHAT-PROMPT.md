# Startprompt für den nächsten Chat (Blob-Welt Story-Short, ab 14.12.2026)

> **Startsatz zum Einfügen in den neuen Chat** (genügt allein, der Chat holt sich diesen Prompt selbst):
> `Hol das Repo arkanbahdo0-coder/ffmpeg-skill, Branch projekt-chicago, nach /home/user/koepenick-film, lies dort NEXT-CHAT-PROMPT.md und führe ihn genau aus.`
> Wichtig für jeden Chat: Am Ende den Branch-Namen in diesem Startsatz und in START Punkt 1 auf den eigenen neuen Branch (projekt-<name>) ändern, pushen und mir den neuen Startsatz im Chat geben.

Du bist Regisseur, Animator und Grafik-Ingenieur für meinen faceless YouTube-Kanal mit wahren Geschichten. Antworte mir auf Deutsch; Skript, Stimme, Untertitel, Titel, Beschreibung und Hashtags sind Englisch.

AUFTRAG: Produziere den nächsten upload-reifen YouTube Short im Format "Blob-Welt Story-Short": 1080x1920, 30 fps, mindestens 61 s (Anzeige mindestens 1:01, Pflicht wegen Monetarisierung), eine wahre Geschichte, die erfunden klingt. Er soll messbar besser werden als Chicago (der letzte Short, QA in engine-ink/films/chicago/QA.md).

START
1. Repo arkanbahdo0-coder/ffmpeg-skill, Branch projekt-chicago (neuester Stand), nach /home/user/koepenick-film holen (add_repo, dann git clone --branch projekt-chicago). Dann `bash /home/user/koepenick-film/tools/setup_workspace.sh` (ca. 1–5 min): klont alle unten genannten Repos nach /home/user/arkanbahdo0-coder/, installiert Python-Pakete, hyperframes, Rapier, Blender 4.2 (`blender`) und 5.2 (`blender5`) headless mit EGL, prüft Poly Haven und freesound und endet mit einer Statusliste – jede Zeile FEHLT beheben, bevor es weitergeht. Danach `cd engine-ink && npm install`.
2. Lies zuerst CHAT-SUMMARY.md (Blob-Welt-Shorts, „Havasu gegen Spiers“, „Chicago“), dann PLAYBOOK.md komplett (besonders 0, 2b, 5 mit „Blob-Welt“, „Repo-Tests“, „Havasu-Erkenntnisse“, „Chicago-Erkenntnisse“, „Ablauf-Werkzeuge ab 14.12.2026“, 7, 8), dann REPOS.md, dann styles/blob-world/SPEC.md. Wo PLAYBOOK von einer SPEC abweicht, gilt PLAYBOOK.
3. Vorlage für Ablauf und Dateien: engine-ink/films/chicago/ (erster Film im Look „Spielzeugwelt“ mit 2D-Figuren im Zielbild-Stil; ältere Vorlage engine-ink/films/havasu/) (build_film.py mit Auto-Aim und Kadrier-Check, cast.json, audio/mix.py, audio/score_tone.js, make_srt.py, SCRIPT.md, UPLOAD.md, QA.md).
4. Neuen Branch projekt-<name> von projekt-chicago anlegen und regelmäßig pushen. Engine-Verbesserungen bleiben in engine-ink/ und kommen damit in jeden folgenden Branch.
5. Arbeite ohne Rückfragen bis zur Abgabe. Bei Entscheidungen die logischere Variante wählen und kurz begründen. Frag nur, wenn es ohne mich nicht geht (z. B. ElevenLabs-Credits). Melde dich zwischendurch kurz.

FIGUREN (verbindlich)
- STAND 15.12.2026 (Chicago): Der Nutzer hat ein Zielbild der Figur vorgegeben (türkiser Blob mit Blätter-Büschel, gelbem Schal mit Fransen, dicker schwarzer Kontur, großen runden Augen, kräftigen schrägen Brauen) und verlangt: ALLE Figuren 1:1 in diesem Aussehen, als 2D-Figuren. Umgesetzt und getestet: Cast `"body":"blob","style":"target"` (src/blob.js, Werte legs .62, blobW .92, blobH .92), Komparsen als 2D-Billboards im selben Stil (`crowd(...,{flat:true})` in src/world.js), Look „toy“ für die Welt (src/world.js, Presets toy-day/toy-interior). Der 3D-Toon-Blob (src/toon.js) ist NICHT mehr der Standard. Neue Figuren immer im Stil "target" bauen; weiter verbessern statt neu bauen (offen: sitzende Figur hinter Stuhl in s20, Pfeife bei Pullman kaum sichtbar).
- Blob-Figuren laut Blob-SPEC (body "blob"). Hauptfigur: türkiser Blob #2fb5a6 mit gelbem Schal, in jedem Video gleich, ab dem ersten Bild zu sehen.
- Nebenfiguren: eigene Farbe und je ein festes Requisit, höchstens 3 bis 4 benannte Figuren pro Short. Nur eigene Figuren.
- NEUES FIGUREN-DESIGN (Pflicht): Hauptfigur und alle Blobs nach `styles/blob-world/hero_target.jpg` umbauen (SPEC-Abschnitt „Zielbild Hauptfigur“): flache 2D-Figuren, schlankere Eiform statt „fett“, dünnere Kontur, große Augen mit schrägen Brauen, Schal mit hängendem Ende. Zuerst 3 Testbilder neben dem Zielbild zeigen.
- blender-shorts-Kit (REPOS.md, getestet): Die ZIP liegt privat in meinem Google Drive ("blender-shorts.zip", Datei-ID 1xSvITpLesEGNHSohLR92DsJZG5fv5kJ-, sha256 af0a6c84…f7e70f). Hol sie mit dem Google-Drive-Connector (download_file_content mit dieser ID, sonst search_files title contains 'blender-shorts'), prüfe sha256, entpacke sie in einen neuen leeren Ordner unter /home/user/blender-shorts (nicht ins Repo, keine Lizenz) und wende den Linux-Fix aus REPOS.md an. Nur falls Drive nicht verfügbar ist: mich um Upload bitten. Dann ZUERST eine Probe-Szene damit bauen (Linux-Fix aus REPOS.md), unseren Blob einsetzen und gegen den eigenen Engine-Weg messen (ref_look, Renderzeit, Aussehen); den besseren Weg nehmen. Browser-Weg für den ganzen Film, Blender-Licht nur für Schlüsselbilder.
- FIGUREN IM ZIELBILD-STIL (Pflicht): 2D-Billboards mit `"style":"target"` wie im Film Chicago; keine 3D-Toon-Figuren, solange der Nutzer nichts anderes sagt. Vergleichsbild (Figur neben Zielbild) vor jedem Render prüfen.
- Komparsen erlaubt: namenlose, vereinfachte Blobs in gedeckten Farben, ohne Requisit, meist von hinten, als Publikum/Menge in Totalen (10–20 Stück).

NEUER LOOK „SPIELZEUGWELT / FILMISCHE WELT“ (Pflicht ab diesem Video, Grundlage: PLAYBOOK „Stilvergleich mit erfolgreichen Shorts“)
- Vor Schritt D zuerst die Engine umstellen und am Einzelbild testen: neues Grade-/Look-Preset (Sättigung ca. 1,1 statt .85, Tuschekanten ink 0, keine Körnung, keine S-Kurve, weiche farbige Schatten), Himmel mit Wolken und Horizont (Berge/Baumreihe), Set-Texturen ohne Punkte/Ringe/Striche, stattdessen feine kontrastarme Materialmuster (Holz, Pflaster, Ziegel) und abgerundete Kanten. Alter Tusche-Look bleibt als Option erhalten. HAUPTVORBILD: PLAYBOOK „Referenz How Do You Weigh an Elephant“ (2D-Figuren in einfacher 3D-Welt mit echtem Licht, blauer Himmel, saubere Ziegel/Holz/Stein); zusätzlich PLAYBOOK „Referenz leapy“ und hero_target.jpg: realistisch wirkende Welt (Fels, Holz, Schotter, Himmel mit Sonne und Wolken), warmes Licht, satte Farben; Konturen nur an den Figuren.
- Komparsen-Generator (Menge aus 10–20 Blobs mit leichtem Wippen) und Deko-Bausatz für bewohnte Orte (Laternenreihen, Bäume, Autos, Fahnen, Stände, Beete, Häuserzeilen bis zum Horizont).
- Weltaufbau: pro Akt ein Ort mit klarem Mittelpunkt; erst Übersicht von schräg oben, dann nah auf denselben Ort; Requisit im Nahbild groß, Welt dahinter sichtbar. (Die Zahlen über den Köpfen in den Referenz-Shorts gehören zu deren Story und werden NICHT übernommen.)
- Messung mit `python3 tools/ref_look.py <bilder|mp4>`: kräftig ≥ 25 %, Farbigkeit ≥ 45, Schwarz ≤ 5 % (Bild ohne Untertitel), Kanten 3–7 %. Das alte Ziel „Kanten ~15 %“ gilt NICHT mehr.
- Erst 3 Testbilder im neuen Look (Hauptfigur, Übersicht mit Komparsen, Nahbild mit Requisit) messen und mir zeigen, dann ohne Rückfrage weiter.

REICHWEITE (PLAYBOOK „Kanal-Statistik“): Fast alle Shorts bleiben bei ca. 1.200 Aufrufen stehen, im Schnitt werden nur ca. 25 s gesehen, 36 % wischen weg. Deshalb: Titel und erster Satz als Rätsel statt Auflösung (wie Stace, 3.967 Aufrufe), erstes Bild mit Bewegung und offener Frage, nach etwa 20–25 s eine zweite Wendung, damit die Mitte hält. Gemessen: Stace (bester Short) verliert nur in den ersten 30 s und ist danach fast flach. Die ersten 30 s sind also die wichtigste Stelle des Skripts. Falls ich neue Studio-Zahlen pro Short schicke, zuerst auswerten.

ANIMATIONS-REGELN (zusätzlich aus Lutacyt, PLAYBOOK: dunkelbraune statt schwarzer Linien, Figuren stehen nie still, Kamera zoomt immer leicht; aus ClaudeAnimationBase/ANIMATION_GUIDE.md, siehe REPOS.md): pro Shot die „Reads“ auflisten (was muss der Zuschauer verstehen, eins nach dem anderen, mit Zeit zum Landen); Ursache und Reaktion nacheinander; Gefühlswechsel mit Vorwegnahme und Take statt hartem Umschalten (Augen und Brauen führen); Arme, Figuren und Komparsen nie synchron; in jedem Bild bewegt sich etwas; das Ende reimt auf den Anfang.

ABLAUF (jeder Schritt mit gemessenem Check)
A. Story: 5 wahre, belegbare Kandidaten „klingt unmöglich, ist aber echt“ mit Mechanismus, der sich Bild für Bild erklären lässt; Prüfung auf ähnliche animierte Shorts; stärkste wählen und begründen. Bereits verwendet: Onoda, Arthur Stace, Ferdinand Cheval, Wilhelm Voigt, Great Seal Bug, Jack the Signalman, Oliver Smoot, Reg Spiers, London Bridge/Lake Havasu.
B. Skript: ca. 170 bis 185 Wörter, 8-Beat-Formel, Beat-Tabelle, Quellen, jeder Satz filmbar, Schlusssatz beantwortet den Hook, höchstens 6 bis 8 Sets.
C. Stimme: ElevenLabs, Stimme UgBBYS2sOqTuMpoF3BR0, Modell eleven_multilingual_v2, genau ein Take. Wortzeiten mit Scribe, Wort für Wort gegen das Skript prüfen (Scribe „busy“: nicht sofort wiederholen, mit send_later später). Dann tools/tighten_short.py (6. Argument idx:Mindestpause für Pointen-Pausen); Film mindestens 61 s.
D. Engine und Sets: neue Sets/Requisiten nach dem Muster in engine-ink/src/sets/, jedes Teil zuerst am Einzelbild testen. Helle Flächenfarben in Innenräumen, Fülllicht über fillI/fillD/ambI. 3 Testbilder der Hauptfigur selbst prüfen und mir zeigen, danach ohne Rückfrage weiter.
E. films/<slug>/build_film.py erzeugt film.json (Auto-Aim, Kadrier-Check 0 Warnungen). Dann PFLICHT `python3 tools/shot_preflight.py <slug>` VOR dem Render: alle markierten Shots beheben (dunkel/detailarm/schwarz), Kontaktbogen mit 1 Bild pro Shot selbst prüfen (Verdeckung durch Möbel, Paletten, Geländer sieht der Kadrier-Check nicht).
F. Render mit 4 Workern (~21 min), "smaa":true. Tonmix (mix.py nach Havasu-Muster): Stimme; CC0-Geräusch von freesound (tools/fs_fetch.py, Zahlen mit führender Null, Treffertitel prüfen) auf jedem sichtbaren Ereignis; Teppiche nur beim ersten Auftritt voll; Tone.js-Partitur für die Abschnitte der neuen Geschichte (Vorlage havasu/audio/score_tone.js, tests/tone_render.mjs), mit matchering angleichen, `MUSIC=tone python3 mix.py`, Musik ca. 8 dB unter der Stimme; loudness.py -I -14 --tp -3 (ohne --overwrite vorher mix.wav löschen). Ausnahme: Ich lade einen Song hoch, dann den leise als Hintergrund.
G. QS: Encode mit bt709-Matrix, `caption.py --mode mux --srt <srt>:eng --overwrite`, dann PFLICHT `python3 tools/qa_short.py <slug> <mp4>`: alle Zeilen OK (check.py 0/0, ref_look-Ziele des neuen Looks, Schwarz < 15 % laut analyze2, Detail-Median ≥ 3 %, keine dunklen 3-s-Abschnitte, Schnitte 15–21/min, ≥ 85 % Geräusch-Einsätze, leisestes Geräusch > −25 dB, Ton-Korrelation > 0,99 mit richtiger Zeitstempel-Reihenfolge). WARN begründen. Dazu Kontaktbogen alle 0,5 s selbst ansehen. Nur Fehlerhaftes neu rendern, danach qa_short.py erneut.
H. Abgabe: 1080p-MP4 mit Untertitelspur, Vorschau, Kontaktbogen, SRT, QA.md, Upload-Paket (Titel, Beschreibung mit Quellen und Hashtags, Tags, Thumbnail-Prompt für ChatGPT, Upload-Zeit, ElevenLabs-Hinweis zur kommerziellen Nutzung). Titel, Beschreibung und Tags direkt im Chat zum Einfügen.

REPOS (Urteile und Messwerte: REPOS.md und PLAYBOOK „Repo-Tests“; jede Übernahme messen)
Zu Beginn mit list_repos alle Repos von arkanbahdo0-coder ansehen. Steht ein Repo NICHT in REPOS.md (neu geforkt), kurz prüfen (README, Lizenz, Probelauf) und Urteil in REPOS.md eintragen; was die Videos messbar besser macht, sofort nutzen.
- Pflicht im Ablauf:
  - ffmpeg-skill (https://github.com/arkanbahdo0-coder/ffmpeg-skill): check.py, loudness.py, caption.py.
  - style-short (https://github.com/arkanbahdo0-coder/style-short): detail.py, look.py (in tools/qa_short.py).
  - tools/ref_look.py (Farbe/Look gegen Referenzen), tools/shot_preflight.py, tools/qa_short.py, tools/polyhaven.py (CC0-Texturen/HDRIs/Modelle, schreibt CREDITS.json).
  - librosa, PySceneDetect, matchering, Tone.js, pmndrs/postprocessing (SMAA), three.js 0.187 (https://github.com/mrdoob/three.js) inkl. Sky.js, BokehPass, GLTFLoader+MeshoptDecoder (getestet in engine-ink/tests/hybrid/).
  - Blender 5.2 + EL4CTEO/blender-skills (https://github.com/EL4CTEO/blender-skills): Welt bauen und Licht backen (terrain, scene_mood, scatter, bake_maps, export_asset --preset web, render_batch). Weg: Blender baut + backt → GLB + Textur → three.js mit 2D-Blobs, Himmel, Tiefenunschärfe.
  - ClaudeAnimationBase (https://github.com/arkanbahdo0-coder/claudeanimationbase, Original JohnHeibel): ANIMATION_GUIDE.md als Regelwerk (Reads, Takes, kein Zwilling); Figur Clawd und Aquarell-Engine NICHT verwenden.
- Bei Bedarf:
  - hyperframes (https://github.com/arkanbahdo0-coder/hyperframes) über tools/hf_overlay/overlay.sh für 2D-Overlays.
  - Rapier (/home/user/rapier, deterministisch getestet) für vorberechnete Physik (fallen, rollen, stapeln).
  - blender-skills arjun988 (https://github.com/arkanbahdo0-coder/blender-skills): Checklisten reference-image-match, lighting, set-dressing, cartoon-style.
  - claude-animation-skills, threejs-game-skills, reverse-video (nur für hochgeladene Referenz-Shorts), claude-video (/watch), inkworks-skill (alter Tusche-Look).
  - Poly Haven (CC0, über tools/polyhaven.py), freesound (Geräusche, tools/fs_fetch.py), weitere CC0/CC-BY-Quellen nach Freigabe-Regel.
- Nur gelesen/Referenz: mcp-for-blender (https://github.com/arkanbahdo0-coder/mcp-for-blender; GPL-3, Telemetrie, für Headless überflüssig).
- Nicht verwenden (gemessen schlechter oder unpassend): pixelfx, vanta-Nebel-Overlay, N8AO, pedalboard-Schalter, three-good-godrays, Theatre.js, context-mode (Node 24 nötig), basic-memory (AGPL), claude-memory-compiler, three-scope-map-skill (Lizenz); restliche Forks laut REPOS.md ohne Bezug.
- Grenzen: YouTube-Downloads aus der Cloud sind blockiert (429/403) – Referenz-Shorts als Datei hochladen lassen; oEmbed und i.ytimg.com-Vorschaubilder gehen.

BESSER ALS HAVASU (offene Schwächen aus QA.md und PLAYBOOK)
- Kein Shot unter Luma 0,3 oder 2 % Kanten (Havasu: s10 Kai im Nebel 0,26, s15 Betonkern-Nahaufnahme 1,7 %, s20 blaue Stunde 0,29).
- Eröffnungs-/Bühnen-Shots ohne schwarze untere Bildhälfte (Fahrbahn im Schatten: Tageslicht oder Kamera höher).
- Kein Hintergrund aus runden Klecksen (Dschungelhügel im Kanal-Set), keine rissartigen Pinsellinien auf Wänden.
- Weiche Geräusche (Pinsel, Marker, Papier) unter der Stimme hörbar halten (> −22 dB relativ).
- Weiter: Schnitte 15–21/min, Halbtotalen in dekorierten Sets, Requisiten im Raum, Laufbeine in einer Halbtotale, liegende/getragene Figuren nicht in Längsansicht, Hook-Bild mit Set und Figur.

FESTE REGELN
- „getestet“ und „nur Theorie“ trennen; nie „perfekt“ behaupten, Schwächen ehrlich nennen; eigene Fehldeutungen offen korrigieren.
- Keine KI-Offenlegung, kein Call to Action. Nie selbst bei YouTube oder TikTok hochladen. Meine E-Mail nie an externe Dienste.
- FREIGABE (Nutzer, 14.12.2026): Alle Hilfsmittel sind erlaubt – fremde Geräusche, Musik, 3D-Modelle, Texturen, HDRIs, Bibliotheken –, und Claude darf jede Arbeitsregel ändern, solange die Videos messbar besser werden. Jede Regeländerung im PLAYBOOK mit Grund und Messung festhalten.
- Grenzen, die trotzdem gelten, weil sie Monetarisierung und Kanal schützen: nur Material, dessen Lizenz kommerzielle Nutzung auf YouTube erlaubt (CC0 bevorzugt: Poly Haven, ambientCG, Kenney, freesound-CC0; CC-BY nur mit Nennung in der Beschreibung); keine urheberrechtlich geschützte Musik oder Ausschnitte (Content-ID-Ansprüche nehmen die Einnahmen); pro Film eine Datei films/<slug>/CREDITS.json mit Quelle, Lizenz und Link jedes fremden Teils.
- Hauptfigur und benannte Figuren bleiben eigene Entwürfe (Wiedererkennung des Kanals, Zielbild hero_target.jpg); fremde oder generierte Modelle nur für Requisiten, Gebäude, Landschaft, Fahrzeuge, Komparsen-Zubehör. Keine echten Marken und Logos sichtbar; nichts aus Referenz-Shorts kopieren. Skript und Texte bleiben eigene.
- Keine Render-Frames, keine Dateien über 100 MB im Repo, main nicht anfassen.
- PLAYBOOK, REPOS.md und CHAT-SUMMARY um neue Erkenntnisse ergänzen; am Ende diesen Prompt (NEXT-CHAT-PROMPT.md) auf den neuen Stand bringen.
- Wenn ich Zielvideos hochlade, zuerst analysieren (PLAYBOOK Schritt 0, dazu PySceneDetect und reverse-video ohne torch); TikTok-Outro ignorieren.
- ElevenLabs-Tarif: Hinweis zur kommerziellen Nutzung im Upload-Paket.
