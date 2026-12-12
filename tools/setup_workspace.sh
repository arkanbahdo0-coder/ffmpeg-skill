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
node -e "require('playwright')" && echo "Playwright ok"
echo "Fertig. Referenzprojekt: $W/koepenick/film"
