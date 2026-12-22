#!/bin/bash
# Geräusche (sfx-kit, CC0) und erzeugtes Motorbrummen unter den Testclip legen: clip_audio.sh <stumm.mp4> <out.mp4> <sfx-kit/sounds>
s(){ find "$SND" -name "$1.wav" | head -1; }
SND="$3"
ffmpeg -v error -y -i "$1" -i "$(s whoosh-slow-hard)" -i "$(s impact-heavy-firm)" -i "$(s cinematic-thunder-big)" -i "$(s impact-deep-hard)" \
 -f lavfi -i "aevalsrc='(0.25*sin(2*PI*(78*t+16*t*t))+0.18*sin(2*PI*(156*t+32*t*t))+0.12*sin(2*PI*(312*t+64*t*t)))*(0.65+0.35*sin(2*PI*27*t))*(0.25+0.42*t)':s=48000:d=1.75" \
 -filter_complex "[1]aformat=channel_layouts=stereo,adelay=1200:all=1,volume=0.7[a];[2]aformat=channel_layouts=stereo,adelay=610:all=1,volume=1.1[b];[3]aformat=channel_layouts=stereo,adelay=1739:all=1[c];[4]aformat=channel_layouts=stereo,adelay=1740:all=1,volume=0.9[d];[5]aformat=channel_layouts=stereo,afade=t=out:st=1.7:d=0.05,volume=0.8[e];[a][b][c][d][e]amix=5:normalize=0,alimiter=limit=0.8,apad=whole_dur=4,atrim=0:4,afade=t=out:st=3.7:d=0.3[o]" \
 -map 0:v -map "[o]" -c:v copy -c:a aac -b:a 160k "$2"
