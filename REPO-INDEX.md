# REPO-INDEX (Stand 22.12.2026, abgeglichen mit allen 63 Repos von arkanbahdo0-coder)
**Regel:** Vor jedem Video 2–5 passende Repos mit Urteil „nutzen“ wählen, laden und wirklich einsetzen. Im Bericht steht: Repo, Datei, was es gebracht hat. Nur nennen zählt nicht. „Lesen“ heißt nur nachlesen und zählt nicht als Einsatz.
Lokal: `A=/home/user/arkanbahdo0-coder`, Engine: `K=/home/user/koepenick-film`. Laden: `git clone --depth 1 <Link> $A/<name>`; die meisten holt `bash $K/tools/setup_workspace.sh`. Messwerte: REPOS.md auf dem Engine-Branch. „(ungetestet)“ = hier noch nie eingesetzt.

| Repo | Wofür | Datei oder Befehl | Lizenz | Urteil |
|---|---|---|---|---|
| **1 FIGUREN** | | | | |
| [claudeanimationbase](https://github.com/arkanbahdo0-coder/claudeanimationbase) | Bewegungsregeln: Reads, Takes, Ursache vor Reaktion | `$A/claudeanimationbase/ANIMATION_GUIDE.md`; Figur Clawd nie benutzen | MIT | nutzen (nur Regeln) |
| [cartoon-shorts-kit](https://github.com/arkanbahdo0-coder/cartoon-shorts-kit) | Technik flacher Figuren: Kontur, Licht, Füße | Code lesen; Motor, Figuren und Sets verboten | MIT | nur nachlesen |
| [Animal_Models](https://github.com/arkanbahdo0-coder/Animal_Models) | Formen für Tiere (Auerochse, Mufflon, Huhn) | `.b3d`/`.blend` als Vorlage; Tiere bleiben flach 2D | CC0 (README) | nur nachlesen |
| [anime](https://github.com/arkanbahdo0-coder/anime) | 2D-Tweens im Browser | npm `animejs` (ungetestet) | MIT | nur nachlesen |
| **2 UMGEBUNG / BLENDER** | | | | |
| [EL4CTEO/blender-skills](https://github.com/EL4CTEO/blender-skills) | **Werkzeug** für Blender ohne Oberfläche: Gelände, Stimmung, Backen, GLB | `BLENDER_EXE=/usr/local/bin/blender5 python3 $A/blender-skills-el/skills/blender-core/scripts/run_in_blender.py --list`; getestet: `terrain`, `scene_mood`, `render_batch`, `bake_maps`, `export_asset` | MIT | **nutzen** |
| [blender-skills](https://github.com/arkanbahdo0-coder/blender-skills) (arjun988) | Checklisten für Licht, Set, Bildabgleich | `$A/blender-skills/.claude/skills/references/visual-match-checklist.md` | MIT | nur nachlesen |
| [three.js](https://github.com/arkanbahdo0-coder/three.js) | Basis der Engine (npm 0.187) | `cd $K/engine-ink && PATH=/opt/node24/bin:$PATH npm ci`; Add-ons Sky, GLTFLoader, BokehPass | MIT | nutzen (Pflicht, zählt nicht zu den 2–5) |
| [threejs-game-skills](https://github.com/arkanbahdo0-coder/threejs-game-skills) | Sets und Material dichter machen | `$A/threejs-game-skills/skills/threejs-aaa-graphics-builder/references/shader-cookbook.md` | MIT | **nutzen** |
| [react-three-rapier](https://github.com/arkanbahdo0-coder/react-three-rapier) → rapier3d-compat | Physik vorberechnen: fallende Kisten, Steine | `/home/user/rapier/node_modules/@dimforge/rapier3d-compat` in Node, Ergebnis als Keyframes | MIT / Apache-2.0 | nutzen (Rechentest ok, noch in keinem Film) |
| Poly Haven (kein Repo) | Texturen, Himmel | `python3 $K/tools/polyhaven.py search textures rock` | CC0 | nutzen |
| [mcp-for-blender](https://github.com/arkanbahdo0-coder/mcp-for-blender) | Blender mit Oberfläche, hat Telemetrie | – | GPL-3 | nicht nutzen |
| **3 VFX** | | | | |
| [threejs-game-skills](https://github.com/arkanbahdo0-coder/threejs-game-skills) | Staub, Partikel, Glühen | `skills/threejs-aaa-vfx-builder/references/vfx-shaders-and-textures.md`; fertig: `$K/engine-ink/src/dust.js` | MIT | **nutzen** |
| [vanta](https://github.com/arkanbahdo0-coder/vanta) | Wolken-Shader (in `src/sets/apron.js`); Nebel verworfen | `src/vanta.clouds.js` | MIT | nutzen bei Himmel |
| [pmndrs/postprocessing](https://github.com/pmndrs/postprocessing) | Kantenglättung | `"smaa":true` in film.json | Zlib | nutzen |
| [inkworks-skill](https://github.com/arkanbahdo0-coder/inkworks-skill) | Tusche-Kanten, Wirkung klein | übernommen in `src/featureEdges.js` | MIT | nur nachlesen |
| [pixelfx](https://github.com/arkanbahdo0-coder/pixelfx) | Pixel-Look, passt nicht zum Stil | – | MIT | nicht nutzen |
| **4 KAMERA / SCHNITT** | | | | |
| [claude-animation-skills](https://github.com/arkanbahdo0-coder/claude-animation-skills) | Karten-Route, Erklär-Schema | `$A/claude-animation-skills/skills/map-route/build.py` | MIT | **nutzen** |
| [hyperframes](https://github.com/arkanbahdo0-coder/hyperframes) | Zähler, Etiketten als 2D-Overlay | `bash $K/tools/hf_overlay/overlay.sh <html> <film> <start_s> <out>` | Apache-2.0 | **nutzen**, sparsam |
| [reverse-video](https://github.com/arkanbahdo0-coder/reverse-video) | Referenz-Short zerlegen (lokale MP4 nötig) | `$A/reverse-video/scripts/measure.py`, `strips.py` | MIT | nutzen mit Referenz |
| [PySceneDetect](https://github.com/Breakthrough/PySceneDetect) | Schnittrate messen | `scenedetect -i film.mp4 detect-adaptive list-scenes` | BSD-3 | nutzen |
| [claude-animate-skills](https://github.com/arkanbahdo0-coder/claude-animate-skills) | graph, map-route; Teile brauchen Bezahldienste | nur `graph` und `map-route` | MIT | nur nachlesen |
| [animation-engine](https://github.com/arkanbahdo0-coder/animation-engine) | Wortzeiten von ElevenLabs, braucht eigenen API-Schlüssel | – | Apache-2.0 | nur nachlesen |
| **5 TON / MUSIK** | | | | |
| [sfx-kit](https://github.com/arkanbahdo0-coder/sfx-kit) | 320 Geräusche mit Pegel und Sync-Punkt | `$A/sfx-kit/sounds.json`, Suche in `catalogue.md` | CC0 | **nutzen** |
| [Tone.js](https://github.com/Tonejs/Tone.js) | eigene Musik | `films/<thema>/audio/score_tone.js`, `node tests/tone_render.mjs` | MIT | **nutzen** |
| [librosa](https://github.com/arkanbahdo0-coder/librosa) | Geräusch-Einsätze prüfen | läuft in `$K/tools/qa_short.py` | ISC | nutzen |
| [matchering](https://github.com/sergree/matchering) | Musik an eine Referenz angleichen | `import matchering` | GPL-3 (nur Werkzeug) | nutzen |
| [Kokoro](https://github.com/hexgrad/kokoro) ([Modell und Stimmen](https://huggingface.co/hexgrad/Kokoro-82M)) | kostenlose Stimme `am_fenrir`, rund 32 s Rechenzeit für 8 s Ton | Python 3.12 mit `torch==2.8.0` (CPU) und `kokoro`; `KPipeline(lang_code="a")`, danach `atempo` rund 1,15 | Apache-2.0 | nutzen, sobald ich die Stimme wähle |
| [Qwen3-TTS](https://github.com/QwenLM/Qwen3-TTS) ([Modell und Stimmen](https://huggingface.co/Qwen/Qwen3-TTS-12Hz-1.7B-CustomVoice)) | kostenlose Stimme `Ryan` mit Regieanweisung, rund 50–170 s für 8–9 s Ton | `pip install qwen-tts`; `generate_custom_voice(…, instruct="Calm male documentary narrator …")`, danach `atempo` rund 1,4 | Apache-2.0 | nutzen, sobald ich die Stimme wähle |
| [voicestudio](https://github.com/arkanbahdo0-coder/voicestudio) | Stimme lokal, Ersatz für ElevenLabs (ungetestet) | README | AGPL-3 | nur nachlesen |
| **6 UNTERTITEL** | | | | |
| [ffmpeg-skill](https://github.com/arkanbahdo0-coder/ffmpeg-skill) (main) | SRT-Spur einbetten | `python3 /home/user/ffmpeg-skill/scripts/caption.py in.mp4 --mode mux --srt x.srt:eng -o out.mp4` | MIT | nutzen (Pflicht) |
| [style-short](https://github.com/arkanbahdo0-coder/style-short) | Wortzeiten lokal | `$A/style-short/kit/scripts/words.py` (ungetestet); bewährt: faster-whisper „small“ | MIT | nutzen |
| **7 PRÜFUNG** | | | | |
| [ffmpeg-skill](https://github.com/arkanbahdo0-coder/ffmpeg-skill) (main) | Endkontrolle, Lautheit | `scripts/check.py film.mp4 --platform youtube-shorts`, `scripts/loudness.py … --overwrite` | MIT | nutzen (Pflicht) |
| [style-short](https://github.com/arkanbahdo0-coder/style-short) | Details, dunkle Stellen | `$A/style-short/kit/scripts/detail.py`, `look.py` | MIT | **nutzen** |
| [claude-video](https://github.com/arkanbahdo0-coder/claude-video) | Schlüsselbilder, wenig Nutzen | `/home/user/claude-video/skills/watch/scripts/watch.py` | MIT | nur nachlesen |
| **8 TOKENS SPAREN / SUCHE** | | | | |
| [context-mode](https://github.com/arkanbahdo0-coder/context-mode), [caveman](https://github.com/arkanbahdo0-coder/caveman), [ponytail](https://github.com/arkanbahdo0-coder/ponytail) | kürzere Ausgaben und Antworten | laufen automatisch (Setup-Skript der Umgebung) | Elastic-2.0 / Apache-2.0 / MIT | nutzen (zählt nicht zu den 2–5) |
| [vercel-labs/skills](https://github.com/vercel-labs/skills) | Skill find-skills, gelesen: nur Text, kein Code | Installation und Suche: TAGESABLAUF.md, Schritt 1 und 4 | MIT | nutzen, nur wenn etwas fehlt |

**Nicht nutzen** (Link: `https://github.com/arkanbahdo0-coder/<name>`):
- Bezahldienst oder KI-Generator: Open-Higgsfield-AI (MIT), skills von Scenario (MIT), 3DCellForge (MIT), 3d-model-generator (keine Lizenz).
- Lizenz fehlt oder verbietet es: three-scope-map-skill (Summer Restriction), cad-skill (nicht kommerziell), LeetCodeAnimation, 3D-City-Model-Generator, 3d-portfolio, claude-memory-compiler, HelloGitHub (keine Lizenzdatei). 3D-Models-Animals (CC-BY, nur mit Nennung). blender-shorts von Lutacyt (keine Lizenz).
- Kein Nutzen für Videos: openproject, Egregoria (GPL-3), atv-bilibili-demo (GPL-2), basic-memory, appflowy, free-claude-code (AGPL-3), chatwoot, cap (gemischt), CodePilot (BSL 1.1), graphify, MGM, Pixel2Mesh (Apache-2.0), o3de (Apache-2.0/MIT), armory (zlib), physim-dataset-generator (BSD-2), openwhispr, AgentPilot, open-seo, obsidian-skills, t3code, cal.diy, horizon, SMALify, the-book-of-secret-knowledge, Awesome-Design-Tools (MIT).
