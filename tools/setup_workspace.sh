#!/bin/bash
# Richtet die komplette Arbeitsumgebung ein (Stand 14.12.2026). Idempotent: Vorhandenes wird übersprungen.
# Aufruf: bash /home/user/koepenick-film/tools/setup_workspace.sh   (danach: cd engine-ink && npm install)
# Am Ende steht eine Statusliste; jede Zeile mit FEHLT bitte prüfen.
R=$(cd "$(dirname "$0")/.." && pwd)
W=${WORK:-/home/user/work}
A=/home/user/arkanbahdo0-coder          # eigene Forks + getestete Fremd-Repos
export DO_NOT_TRACK=1 HYPERFRAMES_NO_TELEMETRY=1 HYPERFRAMES_SKIP_SKILLS=1 DISABLE_TELEMETRY=true
mkdir -p "$W/kit" "$A"

# ---------- 1. Alte Pfade der Köpenick-/Ink-Kits ----------
[ -e "$W/koepenick" ] || ln -s "$R" "$W/koepenick"
[ -e "$W/kit/cheval_kit" ] || ln -s "$R/kit" "$W/kit/cheval_kit"
[ -e "$W/tools" ] || ln -s "$R/kit/tools" "$W/tools"
[ -f "$R/vo/vo_full.wav" ] || { [ -f "$R/vo/vo_full.flac" ] && ffmpeg -v error -i "$R/vo/vo_full.flac" "$R/vo/vo_full.wav"; }

# ---------- 2. Repos klonen (flach) ----------
clone() { [ -d "$2/.git" ] || git clone -q --depth 1 "$1" "$2" 2>/dev/null || echo "Klonen fehlgeschlagen: $1"; }
# Pflicht-Werkzeuge
clone https://github.com/arkanbahdo0-coder/ffmpeg-skill /home/user/ffmpeg-skill          # check.py, loudness.py, caption.py, look.py
clone https://github.com/arkanbahdo0-coder/claude-video /home/user/claude-video          # /watch Video-Analyse
clone https://github.com/arkanbahdo0-coder/style-short $A/style-short                    # detail.py, look.py, words.py, side.py
clone https://github.com/arkanbahdo0-coder/reverse-video $A/reverse-video                # Referenz-Shorts zerlegen (ohne torch)
clone https://github.com/arkanbahdo0-coder/threejs-game-skills $A/threejs-game-skills    # Staub/Partikel in Totalen
clone https://github.com/arkanbahdo0-coder/claude-animation-skills $A/claude-animation-skills  # Karten-Route, Instrumente
clone https://github.com/arkanbahdo0-coder/inkworks-skill $A/inkworks-skill              # alter Tusche-Look (Referenz)
clone https://github.com/arkanbahdo0-coder/claudeanimationbase $A/claudeanimationbase    # ANIMATION_GUIDE.md: Reads, Takes, Regeln
clone https://github.com/arkanbahdo0-coder/blender-skills $A/blender-skills              # arjun988: 95 Blender-Anleitungen (Checklisten)
clone https://github.com/EL4CTEO/blender-skills $A/blender-skills-el                     # 45 Headless-Blender-Werkzeuge (Terrain, Mood, Bake, GLB)
clone https://github.com/arkanbahdo0-coder/mcp-for-blender $A/mcp-for-blender            # nur Referenz (Poly-Haven-Code), nicht installieren
clone https://github.com/arkanbahdo0-coder/hyperframes $A/hyperframes                    # Quelle; benutzt wird das npm-Paket

# ---------- 3. Python ----------
python3 -c "import librosa,cv2,scenedetect,matchering,pedalboard" 2>/dev/null || pip install -q librosa opencv-python-headless scenedetect matchering pedalboard 2>/dev/null

# ---------- 4. Node-Pakete außerhalb der Engine ----------
if [ ! -x /home/user/hf/node_modules/.bin/hyperframes ]; then mkdir -p /home/user/hf && (cd /home/user/hf && npm i -s hyperframes@0.10.43 >/dev/null 2>&1); fi
if [ ! -d /home/user/rapier/node_modules/@dimforge ]; then mkdir -p /home/user/rapier && (cd /home/user/rapier && npm i -s @dimforge/rapier3d-compat >/dev/null 2>&1); fi
if [ ! -d $A/claudeanimationbase/node_modules ]; then (cd $A/claudeanimationbase && npm install --silent >/dev/null 2>&1); fi

# ---------- 5. Blender 4.2 LTS und 5.2 LTS (headless) ----------
if ! command -v blender >/dev/null 2>&1; then
  mkdir -p /opt/blender-dl && curl -s https://download.blender.org/release/Blender4.2/blender-4.2.23-linux-x64.tar.xz | tar xJ -C /opt/blender-dl \
    && ln -sf /opt/blender-dl/blender-4.2.23-linux-x64/blender /usr/local/bin/blender
fi
if ! command -v blender5 >/dev/null 2>&1; then
  mkdir -p /opt/blender-dl && curl -s https://download.blender.org/release/Blender5.2/blender-5.2.5-linux-x64.tar.xz | tar xJ -C /opt/blender-dl \
    && ln -sf /opt/blender-dl/blender-5.2.5-linux-x64/blender /usr/local/bin/blender5
fi
# Bibliotheken für Blender und EEVEE (Software-EGL)
ls /usr/lib/x86_64-linux-gnu/libEGL.so.1 >/dev/null 2>&1 || (apt-get update -q && apt-get install -y -q libxi6 libxkbcommon0 libxrender1 libsm6 libgl1 libegl1 libegl-mesa0 libgl1-mesa-dri) >/dev/null 2>&1

# ---------- 6. Statusliste ----------
st() { if eval "$2" >/dev/null 2>&1; then echo "OK     $1"; else echo "FEHLT  $1"; fi; }
echo "------ Status ------"
st "ffmpeg"                       "command -v ffmpeg"
st "Playwright (global)"          "test -d /opt/node22/lib/node_modules/playwright"
st "ffmpeg-skill/scripts"         "test -f /home/user/ffmpeg-skill/scripts/check.py"
st "claude-video"                 "test -d /home/user/claude-video"
st "style-short"                  "test -f $A/style-short/kit/scripts/detail.py"
st "reverse-video"                "test -d $A/reverse-video"
st "threejs-game-skills"          "test -d $A/threejs-game-skills"
st "claude-animation-skills"      "test -d $A/claude-animation-skills"
st "claudeanimationbase"          "test -f $A/claudeanimationbase/ANIMATION_GUIDE.md"
st "blender-skills (arjun988)"    "test -d $A/blender-skills/.claude/skills"
st "blender-skills (EL4CTEO)"     "test -f $A/blender-skills-el/skills/blender-core/scripts/run_in_blender.py"
st "Python librosa/cv2/scenedetect/matchering/pedalboard" "python3 -c 'import librosa,cv2,scenedetect,matchering,pedalboard'"
st "hyperframes (npm)"            "test -x /home/user/hf/node_modules/.bin/hyperframes"
st "Rapier (npm)"                 "test -d /home/user/rapier/node_modules/@dimforge/rapier3d-compat"
st "Blender 4.2 (blender)"        "blender -b --version"
st "Blender 5.2 (blender5)"       "blender5 -b --version"
st "EGL für EEVEE"                "test -e /usr/lib/x86_64-linux-gnu/libEGL.so.1"
st "Poly Haven API (CC0)"         "curl -sf -o /dev/null https://api.polyhaven.com/types"
st "freesound (Geräusche)"        "curl -s -o /dev/null https://freesound.org"
echo "Nutzung Blender-Werkzeuge: BLENDER_EXE=/usr/local/bin/blender5 python3 $A/blender-skills-el/skills/blender-core/scripts/run_in_blender.py --list"
echo "Danach: cd $R/engine-ink && npm install"
