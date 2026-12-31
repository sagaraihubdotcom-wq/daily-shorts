#!/bin/bash
# new.sh slug : a fresh loop project next to this folder
L=$(cd "$(dirname "$0")"; pwd); P=$L/../$1; mkdir -p $P/src $P/data $P/renders $P/review; cp $L/index.html $P/; cp $L/ui.js $L/matter.min.js $P/src/; cp $L/snd.py $L/make.sh $P/; cp -r $L/../shred/fonts $L/../shred/tools $L/../shred/sheet.sh $P/; echo $P
