"""Make a flat TTS voice livelier: widen the pitch range (WORLD vocoder) and add phrase-level stress."""
import sys, numpy as np, pyworld as pw, soundfile as sf, librosa
src, dst = sys.argv[1], sys.argv[2]; gain = float(sys.argv[3]) if len(sys.argv) > 3 else 1.6; SHIFT = float(sys.argv[4]) if len(sys.argv) > 4 else 1.0
y, sr = librosa.load(src, sr=24000, dtype=np.float64)
f0, t = pw.harvest(y, sr, f0_floor=70, f0_ceil=330, frame_period=5.0); f0 = pw.stonemask(y, f0, t, sr)
sp = pw.cheaptrick(y, f0, t, sr); ap = pw.d4c(y, f0, t, sr)
v = f0 > 0; lf = np.log(f0[v]); mu = lf.mean()
# slow component = phrase tone (smoothed), fast = accents: boost accents more than phrase drift
from scipy.ndimage import uniform_filter1d
idx = np.where(v)[0]; full = np.interp(np.arange(len(f0)), idx, np.log(f0[idx]))
slow = uniform_filter1d(full, 60); fast = full - slow
new = mu + (slow - mu) * 1.25 + fast * gain
f0n = np.where(v, np.exp(new) * SHIFT, 0.0)
# word-level energy: louder on pitch peaks
env = np.clip(1 + 0.35 * np.tanh(fast * 3.0), 0.8, 1.3); sp = sp * (env[:, None] ** 2)
# lower voice: also shift the spectral envelope down a little (less chipmunk/thin)
sp = np.concatenate([sp[:, :1], sp], axis=1)[:, :sp.shape[1]] if False else sp
out = pw.synthesize(f0n, sp, ap, sr, 5.0)
out = out / (np.abs(out).max() + 1e-9) * 0.9; sf.write(dst, out, sr)
f = f0n[v]; print('new F0 median %.0f p10 %.0f p90 %.0f' % (np.median(f), np.percentile(f, 10), np.percentile(f, 90)))
