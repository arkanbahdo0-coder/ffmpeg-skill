#!/bin/bash
# Encode The Nappuccino: Frames + audio/mix.wav -> MP4 (bt709), englische Untertitel-Spur muxen
set -e; cd "$(dirname "$0")"; FR=../../out/nap
ffmpeg -v error -y -framerate 30 -i $FR/f_%04d.jpg -i audio/mix.wav \
  -vf "scale=in_color_matrix=bt601:in_range=pc:out_color_matrix=bt709:out_range=tv,format=yuv420p" \
  -c:v libx264 -preset slow -crf 21 -profile:v high -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv \
  -c:a aac -b:a 192k -ar 48000 -movflags +faststart -shortest $FR/nappuccino_nosubs.mp4
python3 /home/user/ffmpeg-skill/scripts/caption.py $FR/nappuccino_nosubs.mp4 --mode mux --srt nappuccino.srt:eng -o $FR/nappuccino.mp4 --overwrite
