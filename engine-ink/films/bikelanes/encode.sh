#!/bin/bash
# Encode Bike Lanes: Frames + mix.wav -> MP4 (bt709), Untertitel-Spur muxen
set -e; cd "$(dirname "$0")"
ffmpeg -v error -y -framerate 30 -i out/frames/f_%04d.jpg -i audio/mix.wav \
  -vf "scale=in_color_matrix=bt601:in_range=pc:out_color_matrix=bt709:out_range=tv,format=yuv420p" \
  -c:v libx264 -preset slow -crf 18 -profile:v high -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv \
  -c:a aac -b:a 192k -ar 48000 -movflags +faststart -shortest out/bikelanes_nosubs.mp4
python3 /home/user/ffmpeg-skill/scripts/caption.py out/bikelanes_nosubs.mp4 --mode mux --srt bikelanes.srt:eng -o out/bikelanes.mp4 --overwrite
