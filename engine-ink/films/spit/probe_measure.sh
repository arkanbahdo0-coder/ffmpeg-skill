#!/bin/bash
# Probe-Stills rendern und messen (Regel „Kanten ≥ 15 %, Detail ≥ 3 %“): probe_measure.sh <outdir> <frames,...>
set -e;S=$1;FR=$2;cd "$(dirname "$0")/../.."
rm -f $S/pf*_*.jpg;FULL=1 timeout 900 /opt/node24/bin/node tests/stills.mjs spit $S/pf.jpg $FR 3 2>&1 | tail -1
(cd $S && ffmpeg -v error -y -framerate 1 -pattern_type glob -i 'pf_*.jpg' -vf "fps=30,format=yuv420p" -c:v libx264 -crf 16 probe.mp4)
python3 ../tools/analyze2.py $S/probe.mp4 | grep -oE "Hell.*Schwarz [0-9.]+%"
python3 /home/user/arkanbahdo0-coder/style-short/kit/scripts/detail.py $S/probe.mp4 | grep -oE "median [0-9.]+% \(p10 [0-9.]+"
python3 -c "
import cv2,glob,sys
for f in sorted(glob.glob('$S/pf_*.jpg')):
  im=cv2.imread(f);h=cv2.cvtColor(im,cv2.COLOR_BGR2HSV);print(f.split('/')[-1],'Sätt %.2f Hell %.2f'%(h[...,1].mean()/255,h[...,2].mean()/255))"
