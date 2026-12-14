"""Channel voice: Sagar's own voice, cloned with F5-Hindi (SPRING Lab, IIT Madras; CC-BY-4.0) from voice/sagar_ref.wav.
Usage:  python tools/voice_f5.py <project>      (script.json lines need "text" (Roman, captions) and "say" (Devanagari, spoken))
Writes data/narration.wav + data/lines.json in the same format as the skill's voice.py, one line at a time so line timings are exact.
Needs once per workspace: pip install f5-tts, and huggingface.co reachable (downloads SPRINGLab/F5-Hindi-24KHz + charactr/vocos-mel-24khz, ungated).
CPU speed: about 6 s of compute per second of (reference + line) audio, so a 35 s video takes ~10-12 minutes.
script.json options: "gap" (pause after a line, default 0.22; sentence ends get +0.12), "lead", "outro", "nfe" (quality steps, default 48), "cfg" (default 1.5, lower = smoother), "f5_speed" (default 1.0)."""
import json, re, sys, time

# Say acronyms letter by letter: the model reads "एआई" as "आई", so spell it out with a space (timing is unaffected).
ACRO = {'एआई': 'ए आई', 'ए-आई': 'ए आई', 'ए.आई.': 'ए आई', 'एसईओ': 'एस ई ओ', 'सीटीए': 'सी टी ए', 'सीआरएम': 'सी आर एम', 'डीएम': 'डी एम', 'एफएक्यू': 'एफ ए क्यू', 'आरओआई': 'आर ओ आई', 'सीटीआर': 'सी टी आर'}
def spoken(t):
    for k, v in ACRO.items(): t = re.sub(rf'(?<![\u0900-\u097F]){re.escape(k)}(?![\u0900-\u097F])', v, t)
    return t
from pathlib import Path
import numpy as np, soundfile as sf, torch
from huggingface_hub import snapshot_download

HERE = Path(__file__).resolve().parent.parent
SR = 24000

def trim(x, thr=0.012, pad=0.04):
    a = np.abs(x); k = int(0.01 * SR); env = np.convolve(a, np.ones(k) / k, 'same'); idx = np.where(env > 0.03 * max(env.max(), 1e-6))[0]
    if not len(idx): return x
    s = max(0, idx[0] - int(pad * SR)); e = min(len(x), idx[-1] + int(pad * SR)); return x[s:e]

def main():
    P = Path(sys.argv[1]).resolve(); S = json.loads((P / 'script.json').read_text())
    torch.set_num_threads(max(1, torch.get_num_threads()))
    from f5_tts.api import F5TTS
    snap = snapshot_download('SPRINGLab/F5-Hindi-24KHz'); voc = snapshot_download('charactr/vocos-mel-24khz')
    tts = F5TTS(model='F5TTS_Small', ckpt_file=f'{snap}/model_2500000.safetensors', vocab_file=f'{snap}/vocab.txt', vocoder_local_path=voc, device='cpu')
    ref = str(HERE / 'voice/sagar_ref.wav'); ref_text = (HERE / 'voice/sagar_ref.txt').read_text().strip()
    nfe = int(S.get('nfe', 48)); cfg = float(S.get('cfg', 1.5)); spd = float(S.get('f5_speed', 1.0))
    for i, ln in enumerate(S['lines']):
        if not ln.get('say'): sys.exit(f'line {i} has no "say" (Devanagari) text')
        if len(ln['say'].split()) != len(ln['text'].split()): print(f'WARNING line {i}: say has {len(ln["say"].split())} words, text has {len(ln["text"].split())}; keep them equal')
    out = [np.zeros(int(float(S.get('lead', 0.35)) * SR))]; t = len(out[0]) / SR; lines = []
    for i, ln in enumerate(S['lines']):
        t0 = time.time()
        wav, sr, _ = tts.infer(ref_file=ref, ref_text=ref_text, gen_text=spoken(ln['say']), nfe_step=nfe, cfg_strength=cfg, speed=spd, seed=7 + i, show_info=lambda *a, **k: None)
        x = trim(np.asarray(wav, dtype=np.float32)); n = len(x) / SR
        lines.append({'i': i, 'text': ln['text'], 'start': round(t, 3), 'end': round(t + n, 3)})
        print(f'{i:2d} {t:6.2f}-{t + n:6.2f}  ({time.time() - t0:4.0f}s)  {ln["text"]}', flush=True)
        g = float(ln.get('gap', S.get('gap', 0.22))) + (0.12 if re.search(r'[.?!।]["\')]*$', ln['say'].strip()) else 0)
        out += [x, np.zeros(int(g * SR))]; t += n + g
    out.append(np.zeros(int(float(S.get('outro', 1.0)) * SR)))
    y = np.concatenate(out); y = y / (np.abs(y).max() + 1e-9) * 0.9
    (P / 'data').mkdir(exist_ok=True); sf.write(P / 'data/narration_raw.wav', y, SR)
    # smoothing: remove clicks and hiss, soften harsh "s" sounds, even out loudness (same length, so timings stay valid)
    import subprocess
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(P / 'data/narration_raw.wav'), '-af',
        'adeclick,highpass=f=70,lowpass=f=11000,afftdn=nr=8:nf=-50,deesser=i=0.5,equalizer=f=3500:t=q:w=1.5:g=-2.5,'
        'acompressor=threshold=-22dB:ratio=2.5:attack=8:release=120:makeup=2,alimiter=limit=0.89',
        '-ar', str(SR), '-ac', '1', str(P / 'data/narration.wav')], check=True)
    dur = len(y) / SR
    (P / 'data/lines.json').write_text(json.dumps({'duration': round(dur, 3), 'voice': 'sagar-f5', 'speed': spd, 'lines': lines}, indent=1))
    print(f'data/narration.wav ({dur:.2f} s, Sagar voice) + data/lines.json')

if __name__ == '__main__':
    main()
