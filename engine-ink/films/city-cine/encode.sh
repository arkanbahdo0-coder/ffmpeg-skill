#!/bin/bash
# Encode City-Cine: Frames + audio/mix.wav -> MP4 (bt709). Frames: node render.mjs <von> <bis> ../../out/city-cine "film=city-cine"
set -e; cd "$(dirname "$0")"; FR=${1:-../../out/city-cine}
ffmpeg -v error -y -framerate 30 -i $FR/f_%04d.jpg -i audio/mix.wav \
  -vf "scale=in_color_matrix=bt601:in_range=pc:out_color_matrix=bt709:out_range=tv,format=yuv420p" \
  -c:v libx264 -preset slow -crf 20 -profile:v high -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv \
  -c:a aac -b:a 192k -ar 48000 -movflags +faststart -shortest $FR/city-cine.mp4
