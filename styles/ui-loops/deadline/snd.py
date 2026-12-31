# Shared sounds for the UI loops. from snd import *; start(D); put(...); finish(SHIFT)
import json,math,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt
SR=48000;rng=np.random.default_rng(11);T=lambda d:np.arange(int(d*SR))/SR
bp=lambda f,k,x,o=2:sosfilt(butter(o,f,k,fs=SR,output='sos'),x);B={}
def start(D):B.update(D=D,N=int(SR*D),L=np.zeros(int(SR*(D+4))),R=np.zeros(int(SR*(D+4))),hits=[])
def put(y,t,g=1,pan=0):
    i=int(t*SR)
    if i<0:y=y[-i:];i=0
    n=len(y);B['L'][i:i+n]+=y*g*(1-max(0,pan));B['R'][i:i+n]+=y*g*(1+min(0,pan))
def big(y,t,g=.6):B['hits'].append((y,t,g))      # the release: mixed last so that it stays the loudest moment
nz=lambda t:rng.standard_normal(len(t))
def click(lo=1):
    t=T(.07);a=bp([1500*lo,7000],'band',nz(t))*np.exp(-t*240);b=np.sin(2*np.pi*190*lo*t)*np.exp(-t*70)*.7;y=a+b;j=int(.055*SR);z=np.zeros(int(.14*SR));z[:len(y)]+=y;z[j:j+len(y)]+=a*.45;return z
def tick(f=2300):t=T(.03);return np.sin(2*np.pi*f*t)*np.exp(-t*190)
def flut(d,lo=900,hi=5200):t=T(d);return bp([lo,hi],'band',nz(t),1)*np.sin(np.pi*t/d)**1.5*(.5+.5*np.sin(2*np.pi*rng.uniform(15,24)*t))
def whoosh(d,up=True):t=T(d);n=nz(t);k=t/d if up else 1-t/d;return (bp([300,1400],'band',n,1)*(1-k)+bp([1500,7000],'band',n,1)*k)*np.sin(np.pi*t/d)**1.4
def thunk(f=120):t=T(.3);return np.sin(2*np.pi*(f*t+2.2*(1-np.exp(-t*40))))*np.exp(-t*17)+.25*bp([700,4000],'band',nz(t))*np.exp(-t*70)
def bell(ns,d=1.4):t=T(d);return sum(np.sin(2*np.pi*440*2**((n-69)/12)*t+.6*np.exp(-t*9)*np.sin(2*np.pi*880*2**((n-69)/12)*t))*np.exp(-t*(3.6+i*.8))*(t>=i*.07) for i,n in enumerate(ns))/len(ns)*np.minimum(1,t/.004)*np.minimum(1,(d-t)/.05)
def blip(n,d=.16):t=T(d);f=440*2**((n-69)/12);return (np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t)*np.exp(-t*40))*np.exp(-t*26)*np.minimum(1,t/.003)
def plop(f=210):t=T(.22);return np.sin(2*np.pi*(f*t+3.2*(1-np.exp(-t*28))))*np.exp(-t*17)
def womp(a,b,d):t=T(d);q=a+(b-a)*(t/d);ph=2*np.pi*np.cumsum(q*(1+.012*np.sin(2*np.pi*5.5*t)))/SR;return bp([90,1500],'band',np.sin(ph)+.45*np.sin(2*ph)+.28*np.sin(3*ph))*np.minimum(1,t/.02)*np.minimum(1,(d-t)/.14)
def paper(d=.09,v=1):                      # a sheet or an envelope landing flat
    t=T(d);return (bp([500,2600],'band',nz(t),1)*np.exp(-t*60)+bp([2500,9000],'band',nz(t),1)*np.exp(-t*110)*.6+np.sin(2*np.pi*150*t)*np.exp(-t*55)*.35)*np.minimum(1,t/.0015)*v
def rip(d):                                # paper torn: many tiny fibres giving way, faster and faster
    t=T(d);y=np.zeros(len(t)+3000)
    for _ in range(int(d*520)):
        i=int(rng.beta(1.6,1.1)*(d-.02)*SR);n=int(rng.uniform(.002,.008)*SR);k=np.arange(n)/SR;y[i:i+n]+=rng.standard_normal(n)*np.exp(-k*500)*rng.uniform(.2,1)
    return bp([1200,9500],'band',y[:len(t)],1)*np.minimum(1,t/.01)*np.minimum(1,(d-t)/.03)
def creak(d,a,b):                          # wood, rubber or metal under load
    t=T(d);q=a+(b-a)*t/d;ph=np.cumsum(q*(1+.25*np.sin(2*np.pi*3.3*t)+.1*rng.standard_normal(1)))/SR;s=((ph%1)<.12).astype(float);return bp([350,3800],'band',s-np.mean(s))*np.sin(np.pi*t/d)**.6
def metal(f,d=.35):t=T(d);return sum(np.sin(2*np.pi*f*k*t+k)*g*np.exp(-t*(14+9*i)) for i,(k,g) in enumerate(((1,1),(1.51,.6),(2.27,.45),(3.11,.25))))*np.minimum(1,(d-t)/.02)
def finish(SHIFT=0,ui=.52,out='data/mix.wav'):
    N=B['N'];y=np.stack([B['L'],B['R']],1);y[:len(y)-N]+=np.pad(y[N:],((0,max(0,len(y)-N-(len(y)-N))),(0,0)))[:len(y)-N]*1.0;y=y[:N];rm=np.zeros_like(y)
    for d,g in((.013,.20),(.021,.16),(.034,.12),(.049,.08)):k=int(d*SR);rm[k:]+=y[:-k][:,::-1]*g
    y=y+rm*.45;y=np.tanh(y/np.abs(y).max()*2.2)*ui
    for b,t,g in B['hits']:
        b=np.tanh(b/np.abs(b).max()*1.8)*g;k=int(t*SR);n=min(len(b),N-k);y[k:k+n]*=.6;y[k:k+n]+=b[:n,None]
    y=np.roll(y,-int(SHIFT*SR),0);y=np.stack([sosfilt(butter(4,15000,'low',fs=SR,output='sos'),y[:,q]) for q in(0,1)],1);y*=.78/np.abs(y).max();sf.write(out,y,SR,subtype='PCM_24');print('mix',round(float(20*np.log10(np.sqrt((y**2).mean()))),1),'dB rms')
