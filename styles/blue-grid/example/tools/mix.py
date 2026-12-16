"""Blue Grid soundtrack: narration + soft procedural sound effects + a quiet music bed, all made here with numpy.
No samples, no AI audio, no downloads.

  python3 tools/mix.py [project=.]          → data/mix.wav (48 kHz stereo)

Reads data/cues.json (node tools/capture.mjs cues), data/narration.wav if it exists (voice.py or words.py --audio),
and script.json "music": "bed" (the procedural score, default) · "none" · "audio/your-track.mp3" (your own royalty-free
track, any format ffmpeg reads). The music ducks under the voice.

Blue Grid default = "music": "lofi": the reel sound (relaxing lo-fi beat with sub bass, Rhodes chords, vinyl, bright glock
chimes) and a polished, loud master: voice EQ (warmth + presence + air) and compression, music side-chained to the voice,
whole mix normalised to -14 LUFS like the reels it copies. Extra cue types: chime (glock arpeggio), riser, drop (sub boom),
click (soft UI tap), swish (bright cut whoosh), ping (single glock note, "note": 0-4).
Cue types: whoosh slide pop thud sparkle zip tock switch type ding  (+ gain, dur); the older explainer cues (plop gulp boing bubbles sizzle slam alarm) still work
"""
import json, subprocess, sys
from pathlib import Path
import numpy as np
from scipy import signal
from scipy.io import wavfile

P = Path(sys.argv[1] if len(sys.argv) > 1 else '.')
SR = 48000
rng = np.random.default_rng(11)
cj = json.loads((P / 'data/cues.json').read_text())
script = json.loads((P / 'script.json').read_text())
DUR = float(cj['duration'])
N = int(DUR * SR) + SR // 10


def lp(x, f, o=2): b, a = signal.butter(o, min(f, SR / 2 - 100) / (SR / 2), 'low'); return signal.lfilter(b, a, x)
def hp(x, f, o=2): b, a = signal.butter(o, f / (SR / 2), 'high'); return signal.lfilter(b, a, x)
def bp(x, f0, f1, o=2): b, a = signal.butter(o, [f0 / (SR / 2), f1 / (SR / 2)], 'band'); return signal.lfilter(b, a, x)
def db(x): return 10 ** (x / 20)
def tt(d): return np.arange(int(d * SR)) / SR
def env(n, a=0.005, r=None):
    """attack a seconds then exponential release over the rest"""
    e = np.ones(n); na = max(1, int(a * SR)); e[:na] = np.linspace(0, 1, na)
    rest = n - na; e[na:] = np.exp(-np.linspace(0, r or 5, rest)) if rest > 0 else 1; return e
def sweep(f0, f1, d, shape='exp'):
    t = tt(d); f = f0 * (f1 / f0) ** (t / d) if shape == 'exp' else f0 + (f1 - f0) * t / d
    return np.sin(2 * np.pi * np.cumsum(f) / SR)
def noise(d): return rng.standard_normal(int(d * SR))


# ---------- the effects ----------
def whoosh(d=0.38, **_):
    n = noise(d); lo, hi = lp(n, 500), lp(n, 2200)
    k = np.sin(np.pi * np.linspace(0, 1, len(n))); x = (lo * (1 - k) + hi * k) * k ** 1.5
    return x / (np.abs(x).max() + 1e-9) * 0.5
def slide(d=1.0, **_):
    n = lp(noise(d), 700); e = np.sin(np.pi * np.linspace(0, 1, len(n))) ** 2
    return n / (np.abs(n).max() + 1e-9) * e * 0.35 + sweep(260, 120, d) * e * 0.08
def pop(**_): x = sweep(560, 240, 0.11) * env(int(0.11 * SR), 0.002, 6); return lp(x, 3000) * 0.7
def plop(**_): x = sweep(700, 180, 0.14) * env(int(0.14 * SR), 0.002, 5); return lp(x, 2500) * 0.6
def gulp(**_):
    a = sweep(320, 140, 0.16) * env(int(0.16 * SR), 0.01, 4); b = sweep(240, 90, 0.2) * env(int(0.2 * SR), 0.01, 4)
    x = np.concatenate([a, np.zeros(int(0.04 * SR)), b]); return lp(x, 1800) * 0.8
def boing(**_):
    d = 0.42; t = tt(d); f = 200 * (1 + 0.6 * t / d) * (1 + 0.08 * np.sin(2 * np.pi * 18 * t))
    return lp(np.sin(2 * np.pi * np.cumsum(f) / SR) * env(len(t), 0.004, 4), 2000) * 0.55
def bubbles(d=2.0, **_):
    x = np.zeros(int(d * SR))
    for _ in range(int(d * 7)):
        st = rng.integers(0, max(1, len(x) - int(0.08 * SR))); f = rng.uniform(380, 900); b = sweep(f, f * 1.6, 0.06) * env(int(0.06 * SR), 0.003, 5)
        x[st:st + len(b)] += b * rng.uniform(0.2, 0.5)
    return lp(x, 2500) * 0.5
def sizzle(d=1.0, **_):
    n = bp(noise(d), 1800, 4500); crack = (rng.random(len(n)) < 0.002).astype(float); crack = lp(crack, 300) * 40
    e = np.minimum(1, np.linspace(0, 6, len(n))) * np.linspace(1, 0.2, len(n)); return n * (0.4 + crack) * e * 0.12
def sparkle(d=1.2, **_):
    notes = [784, 880, 1047, 1175, 1319, 1568]; x = np.zeros(int(d * SR) + SR // 2)
    for k, f in enumerate(notes):
        st = int(k * d / len(notes) * SR); n = int(0.4 * SR); t = tt(0.4)
        x[st:st + n] += (np.sin(2 * np.pi * f * t) + 0.3 * np.sin(4 * np.pi * f * t)) * env(n, 0.004, 6) * 0.22
    return lp(x, 4500)
def thud(**_):
    d = 0.35; t = tt(d); x = np.sin(2 * np.pi * (70 + 40 * np.exp(-t * 30)) * t) * env(len(t), 0.002, 7)
    return x * 0.9 + lp(noise(d), 220) * env(len(t), 0.001, 12) * 0.3
def slam(**_):
    d = 0.5; t = tt(d); x = np.sin(2 * np.pi * (60 + 60 * np.exp(-t * 25)) * t) * env(len(t), 0.002, 6)
    return np.tanh(1.6 * (x + lp(noise(d), 1200) * env(len(t), 0.001, 10) * 0.6)) * 0.9
def tock(**_): d = 0.09; t = tt(d); return (np.sin(2 * np.pi * 420 * t) + 0.3 * np.sin(2 * np.pi * 840 * t)) * env(len(t), 0.001, 9) * 0.35
def zip_(**_):
    d = 0.32; n = bp(noise(d), 400, 3000); k = np.linspace(0, 1, len(n))
    return (n / (np.abs(n).max() + 1e-9) * 0.35 + sweep(300, 1100, d) * 0.12) * np.sin(np.pi * k) ** 1.2
def alarm(d=2.0, **_):
    x = np.zeros(int(d * SR)); one = np.sin(2 * np.pi * 150 * tt(0.22)) * env(int(0.22 * SR), 0.02, 5)
    for st in np.arange(0, d - 0.25, 0.5): i = int(st * SR); x[i:i + len(one)] += one
    return lp(x, 900) * 0.55

def inhale(d=1.0, **_):
    n = bp(noise(d), 300, 2600); k = np.linspace(0, 1, len(n)); e = np.sin(np.pi * np.minimum(1, k * 1.15)) ** 1.5 * (0.6 + 0.4 * k)
    return n / (np.abs(n).max() + 1e-9) * e * 0.5
def heartbeat(**_):
    one = lambda d, f: np.sin(2 * np.pi * f * tt(d)) * env(int(d * SR), 0.004, 7)
    x = np.concatenate([one(0.16, 58), np.zeros(int(0.09 * SR)), one(0.2, 52) * 0.75]); return lp(x, 300) * 1.0

def switch(**_):
    """a toggle flipping: two soft, low clicks"""
    def click(f, n=0.05):
        x = lp(noise(0.02), 2200) * env(int(0.02 * SR), 0.0005, 7); b = np.sin(2 * np.pi * f * tt(n)) * env(int(n * SR), 0.001, 8) * 0.8
        out = np.zeros(int(n * SR)); out[:len(x)] += x * 0.9; out += b; return out
    a, b = click(260), click(190); out = np.zeros(int(0.2 * SR)); out[:len(a)] += a; i = int(0.075 * SR); out[i:i + len(b)] += b * 0.8; return out
def type_(d=1.0, **_):
    """soft key thocks at an uneven human rhythm (a text box being typed into)"""
    out = np.zeros(int(d * SR) + int(0.1 * SR)); r = np.random.default_rng(5); t = 0.0
    while t < d:
        n = int(0.06 * SR); k = (lp(noise(0.06), 1700) * env(n, 0.0008, 9) * 0.8 + np.sin(2 * np.pi * (150 + r.random() * 60) * tt(0.06)) * env(n, 0.001, 10) * 0.6)
        i = int(t * SR); out[i:i + n] += k * (0.6 + 0.4 * r.random()); t += 0.055 + r.random() * 0.05
    return out
def ding(**_):
    """a soft notification / success bell"""
    t = tt(1.1); x = (np.sin(2 * np.pi * 880 * t) + 0.5 * np.sin(2 * np.pi * 1318.5 * t) + 0.15 * np.sin(2 * np.pi * 2637 * t)) * env(len(t), 0.004, 5.5)
    return lp(x, 3800) * 0.8


# ---------- reel effects (bright, polished; not low-passed) ----------
GLOCK = [1318.5, 1760.0, 2217.5, 2637.0, 3520.0]          # E6 A6 C#7 E7 A7 (A major, like the reference's chimes)
def _bell(f, d=1.4, g=1.0):
    t = tt(d); x = (np.sin(2 * np.pi * f * t) + 0.35 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t * 9) + 0.12 * np.sin(2 * np.pi * f * 5.4 * t) * np.exp(-t * 16))
    return x * env(len(t), 0.002, 6) * g
def chime(d=0.6, **_):
    x = np.zeros(int((d + 1.4) * SR))
    for k, f in enumerate(GLOCK[:4]):
        i = int(k * d / 4 * SR); b = _bell(f, 1.4, 0.8 - k * 0.1); x[i:i + len(b)] += b[:len(x) - i]
    return x * 0.5
def ping(note=2, **_): return _bell(GLOCK[int(note) % 5], 1.2) * 0.6
def riser(d=0.8, **_):
    n = hp(noise(d), 800); t = np.linspace(0, 1, len(n)); x = bp(n, 1500, 9000) * t ** 2.5 + sweep(300, 1800, d) * t ** 3 * 0.25
    return x / (np.abs(x).max() + 1e-9) * 0.6
def drop(**_):
    t = tt(0.9); x = np.sin(2 * np.pi * np.cumsum(70 * np.exp(-t * 3) + 38) / SR) * env(len(t), 0.003, 4)
    return x + lp(noise(0.9), 300) * env(len(t), 0.001, 25) * 0.3
def click(**_):
    t = tt(0.06); return (np.sin(2 * np.pi * 2400 * t) * 0.5 + bp(noise(0.06), 2000, 7000)) * env(len(t), 0.0005, 14) * 0.5
def swish(d=0.32, **_):
    n = noise(d); k = np.sin(np.pi * np.linspace(0, 1, len(n))) ** 1.6; x = bp(n, 900, 9000) * k
    return x / (np.abs(x).max() + 1e-9) * 0.55

FX = dict(chime=chime, ping=ping, riser=riser, drop=drop, click=click, swish=swish, switch=switch, type=type_, ding=ding, inhale=inhale, heartbeat=heartbeat, whoosh=whoosh, slide=slide, pop=pop, plop=plop, gulp=gulp, boing=boing, bubbles=bubbles, sizzle=sizzle,
          sparkle=sparkle, thud=thud, slam=slam, tock=tock, zip=zip_, alarm=alarm)
LEVEL = dict(chime=-17, ping=-18, riser=-21, drop=-12, click=-20, swish=-19, switch=-13, type=-18, ding=-15, inhale=-15, heartbeat=-8, whoosh=-17, slide=-19, pop=-14, plop=-15, gulp=-11, boing=-15, bubbles=-21, sizzle=-18, sparkle=-17,
             thud=-11, slam=-9, tock=-18, zip=-14, alarm=-17)


# ---------- the music bed: soft pad + plucked arpeggio, 100 BPM, I–vi–IV–V ----------
def music_bed():
    bpm = 100; beat = 60 / bpm; bar = beat * 4
    chords = [[261.6, 329.6, 392.0], [220.0, 261.6, 329.6], [174.6, 220.0, 261.6], [196.0, 246.9, 293.7]]
    x = np.zeros(N)
    nb = int(np.ceil(DUR / bar)) + 1
    for b in range(nb):
        ch = chords[b % 4]; st = int(b * bar * SR); n = int(bar * SR)
        if st >= N: break
        t = tt(bar); e = np.minimum(1, t / 0.4) * np.minimum(1, (bar - t) / 0.4)
        pad = sum(np.sin(2 * np.pi * f / 2 * t) + 0.25 * np.sin(2 * np.pi * f * t) for f in ch) * e * 0.10
        x[st:st + n] += pad[:max(0, min(n, N - st))]
        for k in range(8):                                                       # eighth-note pluck arpeggio
            f = ch[[0, 1, 2, 1, 2, 0, 1, 2][k]] * (2 if k % 4 == 2 else 1); ps = st + int(k * beat / 2 * SR); pn = int(0.5 * SR)
            if ps + pn >= N: continue
            pt = tt(0.5); pl = (np.sin(2 * np.pi * f * pt) + 0.35 * np.sin(4 * np.pi * f * pt)) * env(pn, 0.003, 7) * 0.12
            x[ps:ps + pn] += pl
    x = lp(x, 3200)
    fade = np.ones(N); fo = int(1.2 * SR); fade[-fo:] = np.linspace(1, 0, fo)
    return x / (np.abs(x).max() + 1e-9) * fade


def music_lofi():
    """relaxing lo-fi reel bed: 88 BPM, Amaj7-F#m9-Dmaj7-E6 Rhodes, sub bass, soft kick/rim/shaker, vinyl, glock answers"""
    bpm = 88; beat = 60 / bpm; bar = beat * 4
    prog = [([220.0, 277.2, 329.6, 415.3], 55.0), ([185.0, 220.0, 277.2, 329.6, 415.3], 46.25), ([146.8, 220.0, 277.2, 370.0], 73.4), ([164.8, 207.7, 246.9, 277.2], 41.2)]
    x = np.zeros(N); kick = np.zeros(N)
    for b in range(int(np.ceil(DUR / bar)) + 1):
        ch, root = prog[b % 4]; st = int(b * bar * SR)
        if st >= N: break
        for hit, off in [(0, 0), (1, 0.62), (2, 1.5)]:                            # Rhodes stabs, lazy swing
            i = st + int(off * beat * SR); d = 1.6; t = tt(d)
            r = sum((np.sin(2 * np.pi * f * t + 0.6 * np.sin(2 * np.pi * f * t) * np.exp(-t * 6)) * (0.9 if j else 1)) for j, f in enumerate(ch)) * env(len(t), 0.004, 3.5) * (0.16 if hit == 0 else 0.09)
            n = max(0, min(len(r), N - i)); x[i:i + n] += r[:n]
        t = tt(bar); bass = np.sin(2 * np.pi * root * t) * np.minimum(1, t / 0.02) * np.exp(-t * 0.45) * 0.8   # sub bass
        n = max(0, min(len(bass), N - st)); x[st:st + n] += bass[:n]
        for k in range(4):                                                        # kick on 1 and 2.5, rim on 2 and 4, shaker 8ths
            ks = st + int(k * beat * SR)
            if k in (0, 2):
                kt = tt(0.35); kk = np.sin(2 * np.pi * np.cumsum(120 * np.exp(-kt * 30) + 45) / SR) * env(len(kt), 0.001, 7) * 0.7
                o = ks + (int(0.5 * beat * SR) if k == 2 else 0); n = max(0, min(len(kk), N - o)); x[o:o + n] += kk[:n]; kick[o:o + n] += np.abs(kk[:n])
            else:
                rt = tt(0.12); rim = bp(noise(0.12), 1500, 5000) * env(len(rt), 0.001, 18) * 0.22; n = max(0, min(len(rim), N - ks)); x[ks:ks + n] += rim[:n]
            for h in range(2):
                hs = ks + int((h * 0.5 + (0.04 if h else 0)) * beat * SR); ht = tt(0.05); sh = hp(noise(0.05), 7000) * env(len(ht), 0.002, 10) * (0.05 if h else 0.035)
                n = max(0, min(len(sh), N - hs)); x[hs:hs + n] += sh[:n]
        if b % 2 == 1:                                                            # glock answer every other bar
            for k, f in enumerate([GLOCK[2], GLOCK[1], GLOCK[3]]):
                i = st + int((2.5 + k * 0.5) * beat * SR); bl = _bell(f, 1.2, 0.13); n = max(0, min(len(bl), N - i)); x[i:i + n] += bl[:n]
    x += hp(lp(noise(DUR + 0.2)[:N], 6000), 900) * 0.012                         # vinyl hiss
    for i in rng.integers(0, N - 200, int(DUR * 3)): x[i:i + 60] += rng.standard_normal(60) * 0.05   # crackle
    pump = 1 - 0.35 * np.clip(signal.lfilter([0.002], [1, -0.998], kick) * 40, 0, 1)
    x = lp(x, 11000) * pump
    fade = np.ones(N); fo = int(1.2 * SR); fade[-fo:] = np.linspace(1, 0, fo)
    return x / (np.abs(x).max() + 1e-9) * fade

def music_tension():
    """low drone + slow minor pulse, for mysterious / tense explainers (script.json "music": "tension")"""
    t = np.arange(N) / SR; x = np.zeros(N)
    for f, g in [(55, 0.5), (82.4, 0.3), (110, 0.2), (130.8, 0.12)]: x += np.sin(2 * np.pi * f * t + np.sin(t * 0.3) * 0.5) * g
    x *= 0.55 + 0.45 * np.sin(2 * np.pi * t / 8) ** 2
    beat = 60 / 84; ping = lambda f: (np.sin(2 * np.pi * f * tt(1.2)) + 0.3 * np.sin(4 * np.pi * f * tt(1.2))) * env(int(1.2 * SR), 0.01, 5)
    seq = [220.0, 261.6, 196.0, 174.6]
    for k in range(int(DUR / (beat * 2))):
        i = int(k * beat * 2 * SR); pg = ping(seq[(k // 2) % 4]) * 0.35
        if i + len(pg) < N: x[i:i + len(pg)] += pg
    x = lp(x, 2200); fade = np.ones(N); fo = int(1.5 * SR); fade[-fo:] = np.linspace(1, 0, fo); fi = int(0.8 * SR); fade[:fi] *= np.linspace(0, 1, fi)
    return x / (np.abs(x).max() + 1e-9) * fade

def load_audio(f):
    out = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(f), '-f', 'f32le', '-ac', '2', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    a = np.frombuffer(out, dtype=np.float32).reshape(-1, 2).astype(np.float64); return a


mix = np.zeros((N, 2))
# voice
vf = P / 'data/narration.wav'
voice = None
if vf.exists():
    v = load_audio(vf)[:N]; voice = np.zeros((N, 2)); voice[:len(v)] = v
    if script.get('music') == 'lofi' or script.get('reel_voice'):              # reel polish: warmth, presence, air, de-ess, firm compression
        vf2 = P / 'data/voice_polished.wav'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(vf), '-af', 'highpass=f=80,equalizer=f=160:t=q:w=1:g=2.5,equalizer=f=350:t=q:w=1.2:g=-2,equalizer=f=3800:t=q:w=1.2:g=3.5,highshelf=f=9000:g=3,deesser=i=0.45,acompressor=threshold=-24dB:ratio=4:attack=4:release=90:makeup=6,aresample=48000', '-ac', '2', str(vf2)], check=True)
        v = load_audio(vf2)[:N]; voice = np.zeros((N, 2)); voice[:len(v)] = v
    rms = np.sqrt(np.mean(voice ** 2) + 1e-12); voice *= db(-19) / rms
    mix += voice
# music
mus = script.get('music', 'bed')
if mus and mus != 'none':
    m = music_bed() if mus == 'bed' else music_tension() if mus == 'tension' else music_lofi() if mus == 'lofi' else None
    if m is None:
        a = load_audio(P / mus)[:N]; m = np.zeros(N); m[:len(a)] = a.mean(1); m /= np.abs(m).max() + 1e-9
    m = np.stack([m, m], 1) * db((-21 if mus == 'lofi' else -24) if voice is not None else -20)
    if voice is not None:                                                        # duck under the voice
        lev = np.abs(voice.mean(1)); lev = signal.lfilter([1 - 0.9995], [1, -0.9995], lev); lev /= lev.max() + 1e-9
        m *= (1 - (0.4 if mus == 'lofi' else 0.55) * np.clip(lev * 3, 0, 1))[:, None]
    mix += m
# effects
REEL = {'whoosh': 'swish', 'ding': 'chime', 'tock': 'click'} if mus == 'lofi' else {}   # the reel set swaps in brighter cousins
for c in cj['cues']:
    c = dict(c, type=REEL.get(c['type'], c['type']))
    fn = FX.get(c['type'])
    if not fn: print('unknown cue type, skipped:', c['type']); continue
    x = fn(**({'d': c['dur']} if c.get('dur') else {}))
    x = (x if c['type'] in ('chime', 'ping', 'riser', 'click', 'swish') else lp(x, 5000)) * db(LEVEL[c['type']]) * c.get('gain', 1.0) / (np.abs(x).max() + 1e-9) * 0.9
    i = int(c['t'] * SR); n = min(len(x), N - i)
    if n > 0 and i >= 0: pan = c.get('pan', 0.0); mix[i:i + n, 0] += x[:n] * (1 - max(0, pan)); mix[i:i + n, 1] += x[:n] * (1 + min(0, pan))
# master: gentle soft-clip, peak -1 dBFS
mix = np.tanh(mix * 1.2) / 1.2
mix *= db(-1) / (np.abs(mix).max() + 1e-9)
wavfile.write(P / 'data/mix.wav', SR, (mix * 32767).astype(np.int16))
if mus == 'lofi':                                                                 # reel master: -14 LUFS, true peak -1
    tmp = P / 'data/mix_pre.wav'; (P / 'data/mix.wav').replace(tmp)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(tmp), '-af', 'acompressor=threshold=-18dB:ratio=2:attack=10:release=150:makeup=2,loudnorm=I=-14:TP=-1:LRA=6', '-ar', str(SR), str(P / 'data/mix.wav')], check=True)
    tmp.unlink()
print(f"data/mix.wav: {DUR:.2f} s · voice: {'yes' if voice is not None else 'NO (captions-only)'} · music: {mus} · {len(cj['cues'])} cues")
