#!/bin/bash
# Encode Dutch Reach (Kurve hebt Mitten und Kanten, b12/b13 extra Gamma; sonst look.py „dark“): Frames + audio/mix.wav -> MP4 (bt709), englische Untertitel-Spur muxen
set -e; cd "$(dirname "$0")"; FR=${1:-../../../out/dutch-reach}
ffmpeg -v error -y -framerate 30 -i $FR/f_%04d.jpg -i audio/mix.wav \
  -vf "curves=all='0/0 0.2/0.3 0.6/0.74 1/1',eq=gamma=1.25:enable='between(t,22.7,27.5)',scale=in_color_matrix=bt601:in_range=pc:out_color_matrix=bt709:out_range=tv,format=yuv420p" \
  -c:v libx264 -preset slow -crf 20 -profile:v high -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv \
  -c:a aac -b:a 192k -ar 48000 -movflags +faststart -shortest $FR/dutch-reach_nosubs.mp4
python3 /home/user/ffmpeg-skill/scripts/caption.py $FR/dutch-reach_nosubs.mp4 --mode mux --srt dutch-reach.srt:eng -o $FR/dutch-reach.mp4 --overwrite
