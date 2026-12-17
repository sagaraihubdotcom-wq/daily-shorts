#!/usr/bin/env bash
# Sagar's voice for a project: Kokoro Hindi (hm_omega) -> livelier pitch (WORLD) -> OpenVoice tone of Sagar's own voice -> soft clean master.
# usage: bash tools/make_voice.sh <project>   (writes data/narration.wav + data/lines.json, line times exact)
# Needs: tools/setup_openvoice.sh done once; voice/myvoice2.wav (Sagar's own recording, used with his consent).
set -e
P="$1"; R="$(cd "$(dirname "$0")/.." && pwd)"; PY="$HOME/.faceless-shorts/venv/bin/python"
"$PY" "$R/tools/voice_hi.py" "$P"
cd "$P/data"
cp narration.wav base.wav
"$PY" "$R/tools/expressive.py" base.wav ex.wav 1.2 0.93
"$PY" "$R/tools/ov_convert.py" ex.wav "$R/voice/myvoice2.wav" clone.wav 0.1
ffmpeg -v error -y -i clone.wav -af "highpass=f=80,lowpass=f=5600,equalizer=f=200:t=q:w=1:g=2.5,equalizer=f=2500:t=q:w=1:g=-2,equalizer=f=4200:t=q:w=1.2:g=-5,equalizer=f=5200:t=q:w=1.5:g=-4,afftdn=nr=12:nf=-50:tn=1,agate=threshold=0.01:ratio=2:attack=10:release=150,acompressor=threshold=-24dB:ratio=2:attack=15:release=180:makeup=2,loudnorm=I=-16:TP=-2:LRA=8" -ar 24000 -ac 1 narration.wav
echo "voice ready: $(ffprobe -v error -show_entries format=duration -of csv=p=0 narration.wav) s"
