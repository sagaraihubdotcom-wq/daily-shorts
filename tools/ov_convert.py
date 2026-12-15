"""Tone-colour conversion: keep the prosody of src, change the voice to the speaker in ref (OpenVoice V2, MIT).
usage: ov_convert.py src.wav ref.wav out.wav [tau]   (keeps OpenVoice's inaudible watermark on)"""
import sys, types, torch, time
import os
OV = os.environ.get('OV_DIR', os.path.expanduser('~/.faceless-shorts/openvoice'))
sys.path.insert(0, OV + '/OpenVoice')
stub = types.ModuleType('openvoice.text'); stub.text_to_sequence = lambda *a, **k: None; sys.modules['openvoice.text'] = stub
torch.set_num_threads(2)
from openvoice.api import ToneColorConverter
tc = ToneColorConverter(OV + '/converter/config.json', device='cpu'); tc.load_ckpt(OV + '/converter/checkpoint.pth')
src, ref, out = sys.argv[1:4]; tau = float(sys.argv[4]) if len(sys.argv) > 4 else 0.3
t0 = time.time(); se_t = tc.extract_se(ref); se_s = tc.extract_se(src)
tc.convert(src, se_s, se_t, out, tau=tau); print('converted in', round(time.time() - t0, 1), 's ->', out)
