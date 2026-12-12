#!/bin/bash
# enc.sh NAME F0 F1  -> out/NAME.mp4 (Frames F0..F1 inkl., VO-Ausschnitt)
N=$1;F0=$2;F1=$3;C=$((F1-F0+1))
ffmpeg -v error -y -framerate 30 -start_number $F0 -i out/fr/f_%05d.jpg \
 -ss $(python3 -c "print($F0/30)") -t $(python3 -c "print($C/30)") -i ../vo/vo_full.wav \
 -vf "eq=${EQ:-saturation=1.45:brightness=0.0:contrast=0.92},scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" \
 -af "volume=8dB,alimiter=limit=0.8:level=false" -ar 48000 -ac 2 \
 -frames:v $C -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:v libx264 -crf 18 -preset medium -c:a aac -b:a 192k -shortest out/$N.mp4
