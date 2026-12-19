#!/bin/bash
# Encode The Emu War: Frames + audio/mix.wav -> MP4 (bt709), englische Untertitel-Spur muxen
set -e; cd "$(dirname "$0")"; FR=../../out/emu-war
ffmpeg -v error -y -framerate 30 -i $FR/frames/f_%04d.jpg -i audio/mix.wav \
  -vf "scale=in_color_matrix=bt601:in_range=pc:out_color_matrix=bt709:out_range=tv,format=yuv420p" \
  -c:v libx264 -preset slow -crf 21 -profile:v high -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv \
  -c:a aac -b:a 192k -ar 48000 -movflags +faststart -shortest $FR/emu-war_nosubs.mp4
python3 /home/user/ffmpeg-skill/scripts/caption.py $FR/emu-war_nosubs.mp4 --mode mux --srt emu-war.srt:eng -o $FR/emu-war.mp4 --overwrite
