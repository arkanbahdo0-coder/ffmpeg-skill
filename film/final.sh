#!/bin/bash
# final.sh CRF OUT -> ganzer Film aus den Frames 0..11464, Farbkorrektur pro Kapitel, Endmix als Ton
CRF=$1; OUT=$2
E1="eq=saturation=1.45:brightness=0.0:contrast=0.92:enable='lt(t,32.37)'"
E2="eq=saturation=2.0:brightness=0.035:contrast=0.97:enable='between(t,32.37,112.97)'"
E3="eq=saturation=1.6:brightness=0.0:contrast=1.02:enable='between(t,112.97,162.27)'"
E4="eq=saturation=1.75:brightness=-0.06:contrast=1.02:enable='between(t,162.27,209.1)'"
E5="eq=saturation=1.55:brightness=-0.035:contrast=1.0:enable='between(t,209.1,278.5)'"
E6="eq=saturation=1.75:brightness=-0.025:contrast=1.0:enable='gt(t,278.5)'"
ffmpeg -v error -y -framerate 30 -start_number 0 -i out/fr/f_%05d.jpg -i mix/mix_final.wav \
 -vf "$E1,$E2,$E3,$E4,$E5,$E6,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" \
 -map 0:v -map 1:a -c:v libx264 -crf $CRF -preset medium -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 \
 -c:a aac -b:a 256k -ar 48000 -movflags +faststart -frames:v 11465 $OUT
