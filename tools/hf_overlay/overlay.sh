#!/bin/bash
# 2D-Overlay mit hyperframes (Apache 2.0) rendern und über einen Teil des fertigen Films legen.
#   bash tools/hf_overlay/overlay.sh <overlay.html> <film_nosub.mp4> <start_s> <out.mp4>
# overlay.html: 1080x1920, transparenter Hintergrund, GSAP-Timeline in window.__timelines["main"], data-duration = Länge.
# Getestet (Havasu s09, Preiszähler): 4 s Overlay in 15 s, bitgleich bei Wiederholung, Alpha in VP9-WebM.
# Danach wie immer: Ton bleibt (-c:a copy), dann caption.py --mode mux und qa_short.py.
set -e
HTML=$(realpath "$1"); IN=$(realpath "$2"); T0=$3; OUT=$4
export DO_NOT_TRACK=1 HYPERFRAMES_NO_TELEMETRY=1 HYPERFRAMES_SKIP_SKILLS=1
HF=/home/user/hf/node_modules/.bin/hyperframes; [ -x "$HF" ] || HF="npx -y hyperframes@0.10.43"
W=$(mktemp -d); cp "$HTML" "$W/index.html"; echo '{}' > "$W/hyperframes.json"
(cd "$W" && $HF render . -o ov.webm --format webm -q delivery >/dev/null)
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$W/ov.webm")
ffmpeg -v error -y -i "$IN" -c:v libvpx-vp9 -i "$W/ov.webm" -filter_complex "[1:v]setpts=PTS+$T0/TB[o];[0:v][o]overlay=0:0:eof_action=pass:enable='between(t,$T0,$T0+$D)'" \
  -map 0:a? -c:a copy -c:v libx264 -preset slow -crf 20 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -movflags +faststart "$OUT"
rm -rf "$W"; echo "ok $OUT (Overlay $D s ab $T0 s)"
