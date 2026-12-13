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

## Restliche eigene Repos (nicht nützlich für Shorts)
blender-skills, three-scope-map-skill (Lizenz verbietet Weiterverwendung), skills (Scenario, kostenpflichtig), Open-Higgsfield-AI, react-three-rapier, 3DCellForge, 3d-model-generator, cad-skill, obsidian-skills, basic-memory, claude-memory-compiler, MGM, Pixel2Mesh, 3D-City-Model-Generator, 3d-portfolio, t3code, o3de, armory, physim-dataset-generator, atv-bilibili-demo. Alle unter https://github.com/arkanbahdo0-coder/<name>.
