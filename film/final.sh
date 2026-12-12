#!/bin/bash
# final.sh CRF OUT  -> ganzer Film: Kapitel 1 (fertiges Video) + Frames 971..11464 mit Kapitel-Grading + Endmix
CRF=$1; OUT=$2
E2="eq=saturation=2.0:brightness=0.035:contrast=0.97:enable='lt(t,80.6)'"
E3="eq=saturation=1.6:brightness=0.0:contrast=1.02:enable='between(t,80.6,129.9)'"
E4="eq=saturation=1.75:brightness=-0.06:contrast=1.02:enable='between(t,129.9,176.73)'"
E5="eq=saturation=1.55:brightness=-0.035:contrast=1.0:enable='between(t,176.73,246.13)'"
E6="eq=saturation=1.75:brightness=-0.025:contrast=1.0:enable='gt(t,246.13)'"
ffmpeg -v error -y -i ../ch1/kapitel1_v2.mp4 -framerate 30 -start_number 971 -i out/fr/f_%05d.jpg -i mix/mix_final.wav \
 -filter_complex "[0:v]trim=end_frame=971,setpts=PTS-STARTPTS,format=yuv420p[a];[1:v]$E2,$E3,$E4,$E5,$E6,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p[b];[a][b]concat=n=2:v=1:a=0[v]" \
 -map "[v]" -map 2:a -c:v libx264 -crf $CRF -preset medium -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 \
 -c:a aac -b:a 256k -ar 48000 -movflags +faststart -shortest $OUT
