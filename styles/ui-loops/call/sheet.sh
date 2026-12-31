#!/bin/bash
# sheet.sh out.jpg "t1,t2,..." : full-colour contact sheet of chosen moments
rm -rf review/f; node tools/capture.mjs frames review/f "$2" >/dev/null 2>&1
python3 - "$1" <<'P'
import glob,sys,subprocess
f=sorted(glob.glob('review/f/*.jpg'),key=lambda p:float(p.split('/t')[-1][:-4]));c=7;r=-(-len(f)//c)
import os;open('review/l.txt','w').write(''.join(f"file '{os.path.abspath(x)}'\nduration 1\n" for x in f))
subprocess.run(['ffmpeg','-y','-v','error','-f','concat','-safe','0','-i','review/l.txt','-vf',f'scale=360:-1,tile={c}x{r}:padding=5','-frames:v','1','-q:v','3',sys.argv[1]])
P
