#!/bin/bash
# Stellt die Arbeitsumgebung so her, wie die Skripte sie erwarten (absolute Pfade unter /home/user/work).
# Aufruf aus dem Repo-Root (Branch koepenick-film):  bash tools/setup_workspace.sh
set -e
R=$(cd "$(dirname "$0")/.." && pwd)
W=${WORK:-/home/user/work}
mkdir -p "$W/kit"
[ -e "$W/koepenick" ] || ln -s "$R" "$W/koepenick"            # Projekt Köpenick = Repo-Root
[ -e "$W/kit/cheval_kit" ] || ln -s "$R/kit" "$W/kit/cheval_kit"  # Ausgangs-Kit (9:16, Cheval)
[ -e "$W/tools" ] || ln -s "$R/kit/tools" "$W/tools"          # Mess-/Schnittwerkzeuge
# Stimme als WAV (mix.py liest vo/vo_full.wav)
[ -f "$R/vo/vo_full.wav" ] || ffmpeg -v error -i "$R/vo/vo_full.flac" "$R/vo/vo_full.wav"
# Haupt-Werkzeuge des ffmpeg-skill (check.py, look.py, audio.py, caption.py, join.py) vom main-Branch
[ -d /home/user/ffmpeg-skill/scripts ] || git clone -q --depth 1 https://github.com/arkanbahdo0-coder/ffmpeg-skill /home/user/ffmpeg-skill
# Video-Analyse-Skill /watch
[ -d /home/user/claude-video ] || git clone -q --depth 1 https://github.com/arkanbahdo0-coder/claude-video /home/user/claude-video
# Fremd-/eigene Repos für die QS (PLAYBOOK „Repo-Tests“): style-short (detail.py, look.py, side.py, words.py)
mkdir -p /home/user/arkanbahdo0-coder
[ -d /home/user/arkanbahdo0-coder/style-short ] || git clone -q --depth 1 https://github.com/arkanbahdo0-coder/style-short /home/user/arkanbahdo0-coder/style-short
# Python-Werkzeuge (librosa: Geräusch-QS, opencv: Bildwerte, scenedetect: Schnittrate, matchering: Musik angleichen)
python3 -c "import librosa,cv2,scenedetect,matchering" 2>/dev/null || pip install -q librosa opencv-python-headless scenedetect matchering pedalboard
# hyperframes (HTML -> deterministische MP4, Apache 2.0) für 2D-Overlays; Telemetrie aus
if [ ! -x /home/user/hf/node_modules/.bin/hyperframes ]; then mkdir -p /home/user/hf && (cd /home/user/hf && npm i -s hyperframes@0.10.43 >/dev/null 2>&1) || echo "hyperframes nicht installiert"; fi
export DO_NOT_TRACK=1 HYPERFRAMES_NO_TELEMETRY=1 HYPERFRAMES_SKIP_SKILLS=1
node -e "require('playwright')" && echo "Playwright ok"
echo "Fertig. Referenzprojekt: $W/koepenick/film"

# Blender 4.2 LTS (headless; Cycles auf CPU, EEVEE über Mesa-Software-EGL) – getestet 14.12.2026
if ! command -v blender >/dev/null 2>&1; then
  mkdir -p /opt/blender-dl && curl -s https://download.blender.org/release/Blender4.2/blender-4.2.23-linux-x64.tar.xz | tar xJ -C /opt/blender-dl \
    && ln -sf /opt/blender-dl/blender-4.2.23-linux-x64/blender /usr/local/bin/blender
  (apt-get update -q && apt-get install -y -q libxi6 libxkbcommon0 libxrender1 libsm6 libgl1 libegl1 libegl-mesa0 libgl1-mesa-dri) >/dev/null 2>&1 || true
fi

# Blender 5.2 LTS + EL4CTEO/blender-skills (45 headless Werkzeuge, MIT) – getestet 14.12.2026
if ! command -v blender5 >/dev/null 2>&1; then
  mkdir -p /opt/blender-dl && curl -s https://download.blender.org/release/Blender5.2/blender-5.2.5-linux-x64.tar.xz | tar xJ -C /opt/blender-dl \
    && ln -sf /opt/blender-dl/blender-5.2.5-linux-x64/blender /usr/local/bin/blender5
fi
[ -d /home/user/arkanbahdo0-coder/blender-skills-el ] || git clone -q --depth 1 https://github.com/EL4CTEO/blender-skills /home/user/arkanbahdo0-coder/blender-skills-el
# Nutzung: BLENDER_EXE=/usr/local/bin/blender5 python3 /home/user/arkanbahdo0-coder/blender-skills-el/skills/blender-core/scripts/run_in_blender.py --list
