#!/bin/bash
# make.sh Name duration cover_time : sound, 60 fps render in two halves, final MP4 + cover
D=$2; H=$(python3 -c "print(round($D/2*60)/60)"); PY=python3; for q in ~/.cosmic-tech/venv/bin/python ~/.faceless-shorts/venv/bin/python; do [ -x $q ] && PY=$q && break; done
$PY sound.py || exit 1
I=$(ffmpeg -hide_banner -i data/mix.wav -af ebur128 -f null - 2>&1 | grep ' I:' | tail -1 | grep -oE '[-0-9.]+' | head -1); GAIN=$(python3 -c "print(min(0,-15.5-($I)))")
[ "$4" = audio ] || \
(FPS=60 node tools/capture.mjs video renders/a.mp4 0 $H & FPS=60 node tools/capture.mjs video renders/b.mp4 $H $D & wait) 2>&1 | tail -c 80
printf "file a.mp4\nfile b.mp4\n" > renders/l.txt
ffmpeg -y -v error -f concat -safe 0 -i renders/l.txt -i data/mix.wav -map 0:v -map 1:a -c:v libx264 -crf 16 -preset slow -r 60 -pix_fmt yuv420p -af volume=${GAIN}dB -c:a aac -b:a 192k -t $D -movflags +faststart $1.mp4
ffmpeg -y -v error -ss $3 -i $1.mp4 -frames:v 1 -q:v 2 $1-Cover.jpg
echo; ffprobe -v error -show_entries stream=width,height,duration,nb_frames -show_entries format=size -of csv $1.mp4; ffmpeg -hide_banner -i $1.mp4 -af ebur128=peak=true -f null - 2>&1 | grep -E " I:|Peak:"|tail -2
