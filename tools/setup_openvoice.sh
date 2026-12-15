#!/usr/bin/env bash
# One-time (per fresh cloud session): OpenVoice V2 tone-colour converter (MIT) + the python bits the voice chain needs.
set -e
OV="${OV_DIR:-$HOME/.faceless-shorts/openvoice}"; PY="$HOME/.faceless-shorts/venv/bin/python"
mkdir -p "$OV/converter"
[ -d "$OV/OpenVoice" ] || git clone -q --depth 1 https://github.com/myshell-ai/OpenVoice.git "$OV/OpenVoice"
for f in config.json checkpoint.pth; do [ -s "$OV/converter/$f" ] || curl -sL -o "$OV/converter/$f" "https://huggingface.co/myshell-ai/OpenVoiceV2/resolve/main/converter/$f"; done
VIRTUAL_ENV="$HOME/.faceless-shorts/venv" uv pip install --python "$PY" -q wavmark soundfile pyworld "setuptools<81" librosa scipy
echo "openvoice ready: $(ls -la $OV/converter/checkpoint.pth | awk '{print $5}') bytes"
