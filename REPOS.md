# Repos für die Blob-Welt-Shorts (Stand 13.12.2026)

Lokal klonen nach `/home/user/arkanbahdo0-coder/<name>` (`git clone --depth 1 <link>`). Messwerte und Details: PLAYBOOK, Abschnitt „Repo-Tests“.

## Eigene Repos (arkanbahdo0-coder), Top 10
| Repo | Link | Urteil |
|---|---|---|
| style-short | https://github.com/arkanbahdo0-coder/style-short | **nutzen**: `kit/scripts/detail.py` (Kanten pro Sekunde), Verbesserungs-Ablauf |
| inkworks-skill | https://github.com/arkanbahdo0-coder/inkworks-skill | Idee übernommen (`src/featureEdges.js`), Wirkung klein |
| claude-animation-skills | https://github.com/arkanbahdo0-coder/claude-animation-skills | **nutzen**: map-route, Musik-Instrumente (`score_code.py`) |
| ffmpeg-skill | https://github.com/arkanbahdo0-coder/ffmpeg-skill | **Pflicht**: check.py, loudness.py, caption.py --mode mux |
| threejs-game-skills | https://github.com/arkanbahdo0-coder/threejs-game-skills | **nutzen**: Staub-Effekt (`src/dust.js`) in Totalen |
| reverse-video | https://github.com/arkanbahdo0-coder/reverse-video | nur mit Referenz-Shorts; ohne torch (download.pytorch.org gesperrt) |
| librosa | https://github.com/arkanbahdo0-coder/librosa | **nutzen** (`pip install librosa`): Geräusch-QS, Onsets |
| vanta | https://github.com/arkanbahdo0-coder/vanta | Wolken-Shader in apron.js; Nebel-Overlay verworfen |
| claude-video | https://github.com/arkanbahdo0-coder/claude-video | wenig Nutzen |
| pixelfx | https://github.com/arkanbahdo0-coder/pixelfx | verworfen (Pixel-Look passt nicht) |

## Fremde Repos (getestet, nicht geforkt)
| Repo | Link | Lizenz | Urteil |
|---|---|---|---|
| pmndrs/postprocessing | https://github.com/pmndrs/postprocessing | Zlib | **nutzen**: SMAA (`"smaa":true`) |
| PySceneDetect | https://github.com/Breakthrough/PySceneDetect | BSD-3 | **nutzen** (`pip install scenedetect`): Schnittrate |
| Tone.js | https://github.com/Tonejs/Tone.js | MIT | **Standard-Musik** (`score_tone.js`, `tests/tone_render.mjs`) |
| matchering | https://github.com/sergree/matchering | GPL-3 (nur Werkzeug) | **nutzen** (`pip install matchering`): Musik an Referenz angleichen |
| meshline | https://github.com/pmndrs/meshline | MIT | nur Nebel-Totalen (`feat=30&featw=3`) |
| webgl-outlines | https://github.com/OmarShehata/webgl-outlines | MIT | Schalter `geo`, Wirkung klein |
| n8ao | https://github.com/N8python/n8ao | CC0 | Schalter `n8ao`, kein Gewinn |
| pedalboard | https://github.com/spotify/pedalboard | GPL-3 (nur Werkzeug) | Schalter `PB=1`, kein Gewinn |
| theatre | https://github.com/theatre-js/theatre | Apache 2.0 | nicht übernommen (Wert liegt im Editor) |
| three-good-godrays | https://github.com/Ameobea/three-good-godrays | Zlib | in unserer Kette nicht lauffähig |

## Kurztest 14.12.2026 (die 6 aussichtsreichsten übrigen)
| Repo | Lizenz | Test | Urteil |
|---|---|---|---|
| hyperframes (HeyGen) | Apache 2.0 | npm `hyperframes@0.10.43`; 4-s-Preiszähler über Havasu s09: deckend 36 s, transparent (VP9-WebM mit Alpha) 15 s, zwei Läufe bitgleich; Overlay per ffmpeg in den Film gelegt | **nutzen** für animierte 2D-Overlays (Zähler, Etiketten, Routen-Linien): `tools/hf_overlay/overlay.sh`. Sparsam: Requisiten im Raum bleiben besser. Telemetrie aus (`DO_NOT_TRACK=1 HYPERFRAMES_NO_TELEMETRY=1`). GSAP kommt per CDN. |
| react-three-rapier → `@dimforge/rapier3d-compat` | Apache 2.0 | Node: 12 fallende Steine, 180 Schritte in 144 ms, zwei Läufe identisch | **nächster Kandidat**: Physik in build_film.py vorberechnen und als Keyframes in film.json schreiben (fallende Steine, Kisten, Staub-Zeitpunkte). Noch nicht im Film. |
| blender-skills | MIT | Inhalt gesichtet (190 Skills, u. a. cartoon-shape-language, npr-rendering, ink-tone); Blender nicht installiert | nur als **Nachschlagewerk** für Formsprache/NPR beim Set- und Figurendesign; kein Blender-Umstieg |
| context-mode | Elastic-2.0 | braucht Node ≥ 24.15 (hier 22), Claude-Code-Plugin | nicht übernommen: hilft den Sitzungen, nicht den Shorts; Lizenz eingeschränkt |
| basic-memory | AGPL-3 | README/Install gesichtet | nicht übernommen: Gedächtnis doppelt zu PLAYBOOK/CHAT-SUMMARY, drängt zu Cloud-Abo |
| claude-memory-compiler | – | Code gesichtet: Hooks rufen zusätzlich `claude_agent_sdk` auf | nicht übernommen: doppelt zu PLAYBOOK/CHAT-SUMMARY, zusätzliche Claude-Aufrufe |

Aus **style-short** zusätzlich übernommen: `look.py` (dunkle 3-s-Abschnitte, fand den dunklen Ratssaal) in `tools/qa_short.py`. Noch offen: `words.py` (lokale Wortzeiten via faster-whisper, braucht Modell-Download von Hugging Face) als Ersatz, wenn Scribe ausgelastet ist; `side.py` für Vergleiche mit Referenz-Shorts.

## Restliche eigene Repos (nicht nützlich für Shorts)
blender-skills, three-scope-map-skill (Lizenz verbietet Weiterverwendung), skills (Scenario, kostenpflichtig), Open-Higgsfield-AI, react-three-rapier, 3DCellForge, 3d-model-generator, cad-skill, obsidian-skills, basic-memory, claude-memory-compiler, MGM, Pixel2Mesh, 3D-City-Model-Generator, 3d-portfolio, t3code, o3de, armory, physim-dataset-generator, atv-bilibili-demo. Alle unter https://github.com/arkanbahdo0-coder/<name>.

### blender-skills neu bewertet (14.12.2026, Blender 4.2 jetzt installiert)
- Inhalt: 95 Fach-Anleitungen (Markdown, MIT) plus gemeinsame Referenzen; keine einzige Python-Datei. Gedacht für Blender mit MCP-Addon (laufende Blender-Oberfläche + Socket); hier nicht nötig, Blender-Python-Skripte laufen headless direkt (`blender -b -P skript.py`).
- Nützlich als Checklisten: `references/reference-image-match.md` + `visual-match-checklist.md` (Ablauf Referenzanalyse → Kamera → Silhouette → Material → Licht → Vergleich, max. 3 Runden; passt für den Abgleich mit hero_target.jpg), `lighting` (Schlüssel-/Füll-/Kantenlicht, Farbtemperaturen), `environment-artist`, `set-dressing`, `cartoon-style`, `cozy-wholesome-mood`, `export-pipeline` (GLB für three.js), `texture-workflow` (Backen).
- Urteil: Nachschlagewerk, kein Werkzeug. Bringt Arbeitsdisziplin für Blender-Sets, aber keinen Code. Ob der Weg Blender → gebackenes Licht → GLB → three.js den Look verbessert, ist ungetestet (erster Test im nächsten Video).

### EL4CTEO/blender-skills (Kurztest 14.12.2026) – ÜBERNEHMEN als Blender-Werkzeugkasten
- MIT, Version 2.0.0, 32 Skills + 45 echte Headless-Werkzeuge (121 Python-Dateien), braucht Blender 5.2 LTS oder 5.3 (5.2.5 installiert als `blender5`). Aufruf: `BLENDER_EXE=/usr/local/bin/blender5 python3 skills/blender-core/scripts/run_in_blender.py --blend X.blend --tool NAME -- …`; `-- --help` liefert JSON-Optionen.
- Getestet (alles headless, JSON-Ergebnis mit ok/Warnungen):
  - `terrain --type ridged --erosion 20 --material --flatten 0 0 12`: Gebirge mit Erosion und automatischem Fels/Gras/Schnee-Material, 131 Tsd. Dreiecke, Sekunden.
  - `scene_mood --time afternoon --mood desert`: physikalischer Himmel + Sonne + Höhennebel + Belichtung + Grade in einem Aufruf.
  - `render_batch --engine CYCLES --samples 32 --device CPU`: 540x960 in 27 s pro Bild.
  - `bake_maps --low Terrain --maps combined --res 1024`: Licht und Schatten in 32 s in eine Textur gebacken.
  - `export_asset --preset web`: GLB 768 KB mit meshopt-Kompression (three.js braucht MeshoptDecoder). Die gebackene Textur steckt NICHT automatisch im GLB (images 0) – in three.js separat laden oder Material vorher auf die Textur umstellen.
- Ergebnis Look: technisch sauber, aber Standard-Material (grau-weiß mit Schnee) und dunstiger Himmel – für den Canyon-Look aus hero_target.jpg müssen Farben/Material eigens gesetzt werden. Nicht getestet: toon_setup, scatter, environment kits, weather_fx, camera_frame.
- Vergleich: arjun988/blender-skills = nur Anleitungen; EL4CTEO = Werkzeuge. Für uns EL4CTEO als Werkzeug, arjun988 nur als Checkliste.

### JohnHeibel/ClaudeAnimationBase (Kurztest 14.12.2026) – nur die Regeln übernehmen
- MIT; p5.js + p5.brush, flache 2D-Aquarell-Animation der Figur „Clawd“ (Maskottchen einer echten Firma → Figur NICHT verwenden, Regel „nur eigene Figuren“). 16:9-Demo, 9–16 s pro Bild ohne Grafikkarte (`--soft-gl`), Kontaktbogen funktioniert.
- Look (Aquarell auf Papier, flache Hügel) passt nicht zur neuen Richtung „filmische Welt“; Engine nicht übernehmen.
- Wertvoll ist ANIMATION_GUIDE.md (Regeln, kein Code nötig): „Reads“ (pro Shot auflisten, was der Zuschauer verstehen muss, eins nach dem anderen, jedes mit Zeit zum Landen), Ursache → Reaktion nacheinander, Gefühlswechsel mit Vorwegnahme/Blinzeln/Take statt Umschalten, kein Zwilling-Bewegen (Arme, Figuren, Komparsen phasenversetzt), Figur groß (Halbtotale ≈ 20–28 % Bildbreite pro Figurenbreite), nichts steht je still, jede Naht mit passendem Übergang, Ende reimt auf den Anfang, Liste typischer Fehler.
- 31 Emotionen als Datensatz (Augen, Mund, Farbe, eigene Idle-Bewegung, Take-Größe) – Vorbild für unser Gesichtssystem mit Augenbrauen nach hero_target.jpg.

### three.js (mrdoob/three.js) – unsere Engine, Stand 14.12.2026
- Wir nutzen bereits die neueste Version 0.187 (npm). Bisher genutzte Addons: EffectComposer, RenderPass, UnrealBloomPass, GTAOPass, FXAA, RoundedBoxGeometry; SMAA kommt aus pmndrs/postprocessing.
- NEU getestet (engine-ink/tests/hybrid/, `cd tests/hybrid && ln -s ../../node_modules nm && node shot.mjs`, braucht terrain.glb + T_Terrain_C.png aus dem Blender-Test):
  - GLTFLoader + MeshoptDecoder lädt das Blender-GLB (EL4CTEO export_asset --preset web), gebackene Textur separat geladen (flipY=false, sRGB) auf MeshBasicMaterial: Licht und Schatten aus Cycles sichtbar.
  - Sky.js (physikalischer Himmel) funktioniert; mit ACES und Belichtung .6 noch fast weiß – für blauen Himmel Belichtung/Rayleigh/Sonnenhöhe einstellen.
  - BokehPass (Tiefenunschärfe): Hintergrund weich, Figur scharf – funktioniert unter SwiftShader.
  - Laden + Rendern zusammen 224 ms bei 540x960 → der Hybrid-Weg (Blender backt, three.js rendert) ist schnell genug.
  - 2D-Figur als Sprite: wirkt nach OutputPass etwas blasser → Figuren nach dem Tonemapping einsetzen oder Farbe vorkompensieren (prüfen).
- Noch ungenutzt und passend für die filmische Welt (nur Theorie): Water.js/Water2, GroundedSkybox + HDR-Umgebung (PMREM), Lensflare, PCSS-Schatten, SSRPass, LUTPass für den Farblook.

### ahujasid/mcp-for-blender (Kurzprüfung 14.12.2026, nur gelesen) – NICHT übernehmen
- GPL-3; MCP-Server + Blender-Addon, das in einer laufenden Blender-Oberfläche einen Socket öffnet. Für uns überflüssig: Blender läuft hier headless, Skripte und EL4CTEO-Werkzeuge steuern es direkt.
- Telemetrie: minimaler anonymer Nutzungsdatensatz auch ohne Zustimmung (abschaltbar mit DISABLE_TELEMETRY=true); mit Zustimmung u. a. Prompts, Code, Screenshots.
- Eingebaute Quellen: Poly Haven (CC0), Sketchfab (Lizenzen gemischt), Poly Pizza (hier 403), dazu KI-3D-Generatoren (Hyper3D, Hunyuan3D, Tripo, Meshy, World Labs) → KI-Generatoren verboten (nur eigene Figuren).
- Einziger Nutzen: Poly Haven direkt über api.polyhaven.com erreichbar (getestet: 125 Fels-Texturen, 301 Himmel-HDRIs, alles CC0) – Einsatz in Sets nur nach Freigabe durch den Nutzer (Regel „nur eigene Sets“).

### blender-shorts (ZIP vom Nutzer, 14.12.2026) – GETESTET, stärkster Kandidat für den neuen Look
- Claude-Skill „blender-shorts“ von Lutacyt (YouTube „Claude + Blender - Is it worth it?“, youtu.be/2p41xWBLsxU; kostenlos über Google-Drive-Link in der Beschreibung; Vorbild-Kanal laut Video: „Ricks Clips“). Weiterhin keine Lizenzangabe ( KEINE Lizenzangabe → Code nicht ins öffentliche Repo kopieren; ZIP im neuen Chat erneut hochladen lassen oder Quelle erfragen). three.js 0.187 wie unsere Engine; eine Szenen-Datei `scene.js`, zwei Render-Wege.
- Linux-Fix nötig (Autor testete nur Mac): in `cartoon/make.mjs` nach der darwin-Zeile einfügen
  `if (process.platform === 'linux') flags.splice(1, 0, '--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader');`
  und `CHROME=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome` setzen; vorher `cd web && npm install`.
- Ohne Blender (Browser): Beispiel night-baker, 3 Bilder 1080x1920 in 10,6 s (≈ 3,5 s/Bild). Look = genau die Vorbild-Shorts: flache Figuren mit dunkelbrauner Linie in beleuchteter 3D-Welt, Glühen, Dunst, Tiefenunschärfe, Kamera zoomt immer, Untertitel Wort für Wort. ref_look: kräftig 52 %, Farbigkeit 86, Schwarz 4–11 %, Kanten 1,2 %.
- Mit Blender (`node make.mjs scene.js x.png --at T --handoff out/light`, `blender5 -b --factory-startup -P light.py -- out/light`, `node make.mjs scene.js y.png --at T --lit out/light`): echte Schatten, dunkler/stimmungsvoller (Schwarz 22 %), aber 3,4 min pro Bild auf 4 CPU-Kernen → ganzer Short hier unrealistisch (≈ 100 h); nur für Schlüsselbilder oder über GPU (z. B. Colab). Unveränderte Bilder werden beim erneuten Übergeben wiederverwendet.
- Plan: Look, Licht, Kamera und Szenenaufbau dieses Kits übernehmen; Figuren durch unseren Blob (hero_target.jpg / 3D-Toon-Blob) ersetzen; unsere Kette behalten (Stimme, tighten_short, mix.py, qa_short.py, Untertitel-Mux). Erst Probe-Szene mit Blob, messen, dann entscheiden.

- Ablage blender-shorts.zip: privat im Google Drive des Nutzers, Datei-ID 1xSvITpLesEGNHSohLR92DsJZG5fv5kJ-, sha256 af0a6c84db41294a04ef3125b2049c05e6a30edc7239fec1d5a2205a9cf7e70f (Upload und Rückdownload am 14.12.2026 geprüft). Nicht ins Repo kopieren.
- Probe-Szene mit unserem Blob (15.12.2026, Chicago): Browser 3,0 s/Bild, mit Blender-Licht 2,2 min/Bild (eigene Engine 2,8 s/Bild). ref_look gleich (Farbigkeit 87, Schwarz 1 %), Blender nur etwas weichere Kontaktschatten. Figuren im Kit sind 2D-Ausschnitte nur von vorn → **Entscheidung: eigener Motor (3D-Toon-Blob, `src/toon.js`) für den ganzen Film**, Kit nur als Vorbild für Kamera-Regeln.

## Neue Forks (Prüfung 15.12.2026, flach geklont, nur gelesen)
| Repo | Lizenz | Inhalt | Urteil |
|---|---|---|---|
| free-claude-code | AGPL-3 | Proxy, um Claude Code mit fremden Modellen zu nutzen | irrelevant |
| HelloGitHub | Liste | chinesische Projektliste | irrelevant |
| Egregoria | GPL-3 | Städtebau-Spiel in Rust | irrelevant (keine Assets übernehmbar) |
| the-book-of-secret-knowledge | MIT (Liste) | Admin-/Sicherheits-Linkliste | irrelevant |
| SMALify | MIT | Forschung: Tier-Formen aus Bildern rekonstruieren | irrelevant |
| 3D-Models-Animals | CC-BY („creative attribution“) | Jaguar-FBX | nur mit Namensnennung als Requisit; derzeit kein Bedarf |
| Animal_Models | CC0 | Minetest-Tiere (Auerochse, Mufflon, Dschungelhuhn), b3d/blend | **brauchbar als CC0-Requisiten** (Tiere im Hintergrund), noch nicht eingesetzt |
| Awesome-Design-Tools | MIT (Liste) | Linkliste Design-Werkzeuge | irrelevant |
| three.js (Fork) | MIT | unsere Engine-Basis | bereits im Einsatz (npm 0.187) |


### Prüfung 16.12.2026 (Vernal)
`list_repos`: 43 Repos des Nutzers, alle schon oben verzeichnet, keine neuen. blender-shorts-Kit nicht erneut geprüft (für Chicago schon getestet, Browser-Weg war besser; Vernal bleibt beim Browser-Weg).

## Prüfung 16.12.2026 (Bike Lanes)
list_repos: 43 Repos von arkanbahdo0-coder, alle schon in dieser Liste – keine neuen Forks zu prüfen. Neu genutzt: nichts Fremdes außer freesound-CC0 (CREDITS.json).

## Prüfung 18.12.2026 (13 Forks ohne Urteil, nur gelesen: Lizenz, README, Zweck; nicht ausgeführt)
| Repo | Lizenz | Inhalt | Urteil |
|---|---|---|---|
| anime (anime.js) | MIT | JS-Animationsbibliothek v5 | **Kandidat** für 2D-Bewegung im Browser (Tweens für Figuren-Overlays). Ungetestet; unsere Engine läuft auf three.js, Nutzen unklar. |
| voicestudio | AGPL-3 | Sprach-Studio (Stimme erzeugen) | nur Theorie. Alternative zu ElevenLabs, nicht getestet. AGPL verpflichtet bei Netzbetrieb zur Quelloffenlegung. |
| horizon | MIT | Forschung: lokale LLMs mit Prüfschicht | nicht für Videos |
| graphify | Apache-2.0 | Wissensgraph für Code und Doku, Claude-Code-Plugin | nicht für Videos |
| caveman | Apache-2.0 | Tool für kurze Agenten-Antworten | nicht für Videos; die Einsparung „21 % vs Codex“ ist Werbeangabe, nicht belegt |
| ponytail | MIT | Entwickler-Helfer | nicht für Videos |
| openproject | GPL-3 | Projektmanagement-Web-App | nicht für Videos |
| cap | gemischt („Portions licensed“) | Screen-Recorder-App | nicht für Videos; Lizenz nicht eindeutig |
| chatwoot | MIT (Community), Enterprise separat | Kundensupport-Plattform | nicht für Videos |
| openwhispr | MIT | Diktier-App | nicht für Videos |
| AgentPilot | MIT | Agenten-Plattform | nicht für Videos |
| open-seo | MIT | SEO-Werkzeug | nicht für Videos |
| LeetCodeAnimation | keine Lizenzdatei | chinesische LeetCode-Erklär-Animationen | nicht übernehmen: Lizenz fehlt, Inhalt fremd |

Hinweis: Das blender-shorts-Kit (Lutacyt) hat keine Lizenz. Der Prompt in NEXT-CHAT-PROMPT.md verlangt es trotzdem als Look-Vorlage. Für monetarisierte Videos ist das nicht freigegeben, bis eine Lizenz vorliegt.

## Prüfung 18.12.2026 abends (King Von)
| Repo | Lizenz | Test | Urteil |
|---|---|---|---|
| cartoon-shorts-kit | MIT | install, fetch-assets, typecheck, `npm run check` PASS; Bild 19 s, 60 Bilder 1080x1920 in 103 s | **Motor für Strichmännchen-Shorts**, Look wie die Vorbilder; im Setup-Skript |
| sfx-kit | CC0 | 320 WAVs, Prüfsummen alle OK, Metadaten (Sync, Pegel unter Stimme) | **nutzen** für Geräusche; im Setup-Skript |
| claude-animate-skills | MIT | stick-figure rendert (Python-Playwright) | nur graph/map-route bei Bedarf; stick-figure 2D, zachdfilms braucht Higgsfield |
| context-mode | Elastic-2.0 | Node 24, Release selbst gebaut, MCP-Server meldet 9 Werkzeuge, wirkt in der Sitzung | **Token-Sparer**, im Setup-Skript |
| caveman | MIT/Apache-2.0 | Plugin installiert und aktiv | **Token-Sparer**, im Setup-Skript |
| ponytail | MIT | Plugin installiert und aktiv | **Token-Sparer**, im Setup-Skript |
| graphify, claude-memory-compiler, CodePilot, horizon, free-claude-code | – | README gelesen | nicht übernommen (kein Sparen in Claude Code oder Mehrverbrauch) |
Die Einsparungsangaben der Token-Sparer stammen von den Autoren, nicht nachgemessen.

## Nachtrag 18.12.2026 (Nacht)
- **cartoon-shorts-kit: Motor, Figuren und Sets nicht verwenden; seit 22.12.2026 nur Technik-Vorlage für flache Figuren.** Laut Nutzer hat es die Videos schlechter gemacht (King Von schwächer als Bike Lanes). Aus dem Setup-Skript entfernt.
- **Gemini** (`tools/gemini_mcp/`, eigener MCP-Server, Modell gemini-3.5-flash): **nutzen** für Video-Analyse (Dateien und YouTube-Links). Getestet: YouTube-Short und hochgeladenes MP4 richtig erkannt. Im Setup-Skript (lädt `server.py` vom Branch projekt-king-von nach `/opt/gemini-mcp`).
