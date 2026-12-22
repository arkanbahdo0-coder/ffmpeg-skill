#!/bin/bash
# Vorschau (540x960) oder voll: ./encode.sh <frames-ordner> <out.mp4> [breite]   Ton: audio/mix_raw.wav auf −14 LUFS
set -e; W=${3:-540}; D="$(cd "$(dirname "$0")" && pwd)"
G=$(ffmpeg -hide_banner -nostats -i "$D/audio/mix_raw.wav" -af loudnorm=print_format=summary -f null - 2>&1 | awk '/Input Integrated/{print -14-$3}')
ffmpeg -v error -y -i "$D/audio/mix_raw.wav" -af "volume=${G}dB,alimiter=limit=0.84:level=false" -ar 48000 "$D/audio/mix.wav"
ffmpeg -v error -y -framerate 30 -i "$1/f_%04d.jpg" -i "$D/audio/mix.wav" \
 -vf "scale=$W:-2:in_color_matrix=bt601:in_range=pc:out_color_matrix=bt709:out_range=tv,format=yuv420p" -colorspace bt709 -color_primaries bt709 -color_trc bt709 \
 -c:v libx264 -preset slow -crf 20 -c:a aac -b:a 192k -ar 48000 -movflags +faststart -shortest "$2"
ffmpeg -hide_banner -nostats -i "$2" -af ebur128=peak=true -f null - 2>&1 | grep -E "^ +(I|Peak):"; ffprobe -v error -show_entries format=duration,size -of csv=p=0 "$2"
