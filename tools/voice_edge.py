"""Indian Hinglish voice via Microsoft Edge neural TTS (free, no key; unofficial endpoint, needs `pip install edge-tts`).
python3 tools/voice_edge.py <project>  -> data/narration.wav + data/lines.json (same format as voice_hi.py).
script.json: "edge_voice" (default hi-IN-MadhurNeural), "edge_rate" (default +8%), lines use "say" (Devanagari) if present.
Falls back with a non-zero exit if the service is unreachable, so the caller can use voice_hi.py (Kokoro) instead."""
import asyncio, json, os, subprocess, sys, tempfile
from pathlib import Path
import numpy as np
from scipy.io import wavfile
try:
    import certifi, os
    if os.path.exists('/root/.ccr/ca-bundle.crt'): certifi.where = lambda: '/root/.ccr/ca-bundle.crt'
except Exception: pass
import edge_tts
SR = 24000
FX_MASTER = 'highpass=f=70,rubberband=pitch=0.96:formant=preserved,equalizer=f=140:t=q:w=1:g=2.5,equalizer=f=320:t=q:w=1.2:g=-2.5,equalizer=f=3200:t=q:w=1:g=2.5,highshelf=f=9000:g=-3,acompressor=threshold=-21dB:ratio=3.2:attack=6:release=90:makeup=5,aecho=0.8:0.9:28:0.10,alimiter=limit=0.92'
P = Path(sys.argv[1]); S = json.loads((P / 'script.json').read_text())
voice = S.get('edge_voice', 'hi-IN-MadhurNeural'); rate = S.get('edge_rate', '+8%'); pitch = S.get('edge_pitch', '+0Hz')
tmp = Path(tempfile.mkdtemp())
async def one(i, text):
    f = tmp / f'{i}.mp3'
    for _ in range(3):
        try:
            await edge_tts.Communicate(text, voice, rate=rate, pitch=pitch).save(str(f))
            if f.stat().st_size > 2000: return f
        except Exception as e: err = e
        await asyncio.sleep(1.5)
    raise SystemExit(f'edge-tts failed on line {i}: {err}')
def load(f):
    w = tmp / (f.stem + '.wav'); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(f), '-ac', '1', '-ar', str(SR), str(w)], check=True)
    sr, x = wavfile.read(w); x = x.astype(np.float64) / 32768
    a = np.where(np.abs(x) > 0.01)[0]; return x[a[0]:a[-1] + 1] if len(a) else x
async def main():
    out = [np.zeros(int(S.get('lead', 0.3) * SR))]; t = len(out[0]) / SR; lines = []
    for i, ln in enumerate(S['lines']):
        x = load(await one(i, ln['text'] if S.get('edge_roman') else (ln.get('say') or ln['text'])))
        lines.append({'i': i, 'text': ln['text'], 'start': round(t, 3), 'end': round(t + len(x) / SR, 3)})
        gap = float(ln.get('gap', S.get('gap', 0.22))); out += [x, np.zeros(int(gap * SR))]; t += len(x) / SR + gap
        print(f'{i:2d} {lines[-1]["start"]:6.2f}-{lines[-1]["end"]:6.2f} {ln["text"]}', flush=True)
    out.append(np.zeros(int(S.get('outro', 0.9) * SR))); y = np.concatenate(out); y = y / (np.abs(y).max() + 1e-9) * 0.9
    (P / 'data').mkdir(exist_ok=True); wavfile.write(P / 'data/narration.wav', SR, (y * 32767).astype(np.int16))
    fx = S.get('fx', FX_MASTER)
    if fx:   # broadcast-style chain, duration unchanged
        raw = P / 'data/narration_raw.wav'; os.replace(P / 'data/narration.wav', raw)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(raw), '-af', fx, '-ar', str(SR), '-ac', '1', str(P / 'data/narration.wav')], check=True)
    (P / 'data/lines.json').write_text(json.dumps({'duration': round(len(y) / SR, 3), 'voice': voice, 'speed': 1.0, 'lines': lines}, indent=1))
    print(f'data/narration.wav ({len(y) / SR:.2f} s, {voice} {rate})')
asyncio.run(main())
