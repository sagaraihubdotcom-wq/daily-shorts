import json,numpy as np,soundfile as sf,subprocess
from scipy.signal import butter,sosfilt
SR=48000;D=10.9;N=int(SR*D);rng=np.random.default_rng(11);T=lambda d:np.arange(int(d*SR))/SR
bp=lambda f,k,x,o=2:sosfilt(butter(o,f,k,fs=SR,output='sos'),x);L=np.zeros(N+SR*3);R=L.copy()
def put(y,t,g=1,pan=0):
    i=int(t*SR);n=len(y);L[i:i+n]+=y*g*(1-max(0,pan));R[i:i+n]+=y*g*(1+min(0,pan))
def click(lo=1):
    t=T(.07);a=bp([1500*lo,7000],'band',rng.standard_normal(len(t)))*np.exp(-t*240);b=np.sin(2*np.pi*190*lo*t)*np.exp(-t*70)*.7;y=a+b;j=int(.055*SR);z=np.zeros(int(.14*SR));z[:len(y)]+=y;z[j:j+len(y)]+=a*.45;return z
def tick():t=T(.03);return np.sin(2*np.pi*2300*t)*np.exp(-t*190)
def motor(d,rev=False):
    t=T(d);u=np.minimum(1,t/.22)*np.minimum(1,(d-t)/.16).clip(0);f=92*(.72+.28*u)*(1.12 if rev else 1)+2.2*np.sin(2*np.pi*3.1*t);ph=2*np.pi*np.cumsum(f)/SR
    h=sum(np.sin(ph*k+k)/k**.9 for k in(1,2,3,4,6,8));h=bp([70,1500],'band',h)*.16;w=bp([1700,3600],'band',rng.standard_normal(len(t)))*.05*(1+.5*np.sin(ph/2));return (h+w)*u
def crunch(d,dens=95):
    t=T(d);y=np.zeros(len(t)+2000)
    for _ in range(int(d*dens)):
        i=int(rng.uniform(0,d-.05)*SR);n=int(rng.uniform(.006,.034)*SR);k=np.arange(n)/SR;fr=rng.uniform(1300,5200);g=bp([fr*.6,min(fr*1.9,11000)],'band',rng.standard_normal(n),1)*np.exp(-k*rng.uniform(90,260));y[i:i+n]+=g*rng.uniform(.25,1)
    c=bp([2200,9000],'band',rng.standard_normal(len(t)))*(.35+.65*np.abs(np.sin(2*np.pi*13*t+2*np.sin(2*np.pi*1.7*t))));y=y[:len(t)]*.55+c*.10;return y*np.minimum(1,t/.08)*np.minimum(1,(d-t)/.12).clip(0)
def flut(d,seed):
    t=T(d);r=np.random.default_rng(seed);return bp([900,5200],'band',r.standard_normal(len(t)),1)*np.sin(np.pi*t/d)**1.5*(.5+.5*np.sin(2*np.pi*(r.uniform(15,24))*t))
def whoosh(d,up=True):
    t=T(d);n=rng.standard_normal(len(t));k=t/d if up else 1-t/d;return (bp([300,1400],'band',n,1)*(1-k)+bp([1500,7000],'band',n,1)*k)*np.sin(np.pi*t/d)**1.4
def thunk(f=120):t=T(.3);return np.sin(2*np.pi*(f*t+2.2*(1-np.exp(-t*40))))*np.exp(-t*17)+.25*bp([700,4000],'band',rng.standard_normal(len(t)))*np.exp(-t*70)
def bell(ns,d=1.4):t=T(d);return sum(np.sin(2*np.pi*440*2**((n-69)/12)*t+.6*np.exp(-t*9)*np.sin(2*np.pi*880*2**((n-69)/12)*t))*np.exp(-t*(3.6+i*.8))*(t>=i*.07) for i,n in enumerate(ns))/len(ns)*np.minimum(1,t/.004)

def coin(v,big=1):                        # a small coin on coins: a few high, uneven partials, very short
    f0=rng.uniform(3300,5200)*big;d=rng.uniform(.05,.13)+.12*v;t=T(d);y=sum(np.sin(2*np.pi*f0*k*t+k)*g*np.exp(-t*(26+14*q)/(.5+v)) for q,(k,g) in enumerate(((1,1),(1.47,.6),(2.09,.42),(2.56,.25))) if f0*k<15000)
    n=int(.004*SR);y[:n]+=bp([2500,9000],'band',rng.standard_normal(n+64))[:n]*.7;return y*np.minimum(1,(d-t)/.012)
def plop():t=T(.22);return np.sin(2*np.pi*(210*t+3.2*(1-np.exp(-t*28))))*np.exp(-t*17)
def womp(a,b,d):t=T(d);f=a+(b-a)*(t/d);ph=2*np.pi*np.cumsum(f*(1+.012*np.sin(2*np.pi*5.5*t)))/SR;return bp([90,1500],'band',np.sin(ph)+.45*np.sin(2*ph)+.28*np.sin(3*ph))*np.minimum(1,t/.02)*np.minimum(1,(d-t)/.14)
ev=json.load(open('data/ev.json'));last=-1;big=0
for t,v,x,y,l in ev:                      # every hit you see is a hit you hear (thinned when they crowd)
    if l==2:put(plop(),t,.55*min(1,v/900),(x-540)/700);continue
    if t-last<(.012 if y>1300 else .017) or t>7.9:continue
    last=t;k=min(1,v/1500);pan=max(-.7,min(.7,(x-540)/420))
    if y>1340:put(thunk(240),t,.05*k,pan)
    put(coin(k,.86 if l else 1),t,(.085+.2*k)*rng.uniform(.6,1),pan)
import math
eio=lambda p:4*p**3 if p<.5 else 1-(-2*p+2)**3/2
drag=lambda t:0 if t<.95 else .22*eio(min(1,(t-.95)/.8)) if t<1.75 else .22 if t<2.15 else .22+.78*eio(min(1,(t-2.15)/2.0))
put(click(1.1),.8,.42);q=0
for i in range(int(.95*500),int(4.2*500)):       # detents on the slider, rising in pitch
    s_=int(drag(i/500)*20+1e-6)
    if s_>q:q=s_;t=T(.045);put(np.sin(2*np.pi*(620+38*s_)*t)*np.exp(-t*120)+.3*tick()[0]*0,i/500,.16)
put(bell((79,86)),4.16,.11);put(click(.8),4.32,.2);put(tick(),5.1,.09);put(click(),5.4,.55)
put(thunk(78),5.6,.75);put(whoosh(.7,False),5.6,.30);put(thunk(130),5.7,.35);put(whoosh(1.0,False),6.0,.10)
put(thunk(110),7.38,.5);put(click(.7),7.4,.35)
put(womp(233,220,.26),8.32,.085);put(womp(196,164,.6),8.62,.095)
put(tick(),9.44,.09);put(click(.85),9.8,.55);put(plop()[::-1][-int(.09*SR):],9.86,.3);put(bell((84,91),.9),9.92,.10);put(whoosh(.35),9.92,.10)
y=np.stack([L,R],1)[:N];t=np.arange(N)/SR
rm=np.zeros_like(y)                      # small room so it feels like one real place
for d,g in((.013,.20),(.021,.16),(.034,.12),(.049,.08)):
    k=int(d*SR);rm[k:]+=y[:-k][:,::-1]*g
y+=bp([250,6000],'band',rm[:,0])[:,None]*.5+rm*.4;
y=np.roll(y,-int(1.32*SR),0);sf.write('data/m0.wav',y/np.abs(y).max()*.9,SR);subprocess.run('ffmpeg -y -v error -i data/m0.wav -af loudnorm=I=-16:TP=-1.5:LRA=14 -ar 48000 data/mix.wav',shell=True,check=True)
