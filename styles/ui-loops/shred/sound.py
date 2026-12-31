import numpy as np,soundfile as sf,subprocess
from scipy.signal import butter,sosfilt
SR=48000;D=9.8;N=int(SR*D);rng=np.random.default_rng(11);T=lambda d:np.arange(int(d*SR))/SR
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
put(tick(),.42,.10);put(click(),.75,.55);put(motor(2.72),.88,.95);put(crunch(2.5),.98,.50)
put(thunk(95),3.55,.42)
for i in range(11):put(flut(.42,i),3.62+i*.075,.075,rng.uniform(-.6,.6))
put(whoosh(.6,False),3.8,.10);put(tick(),5.14,.10);put(click(.85),5.55,.55)
put(whoosh(.62),5.68,.26)
for i in range(17):put(flut(.16,60+i),5.78+i*.034,.10,rng.uniform(-.6,.6));put(tick()*.5,6.08+i*.021,.10,rng.uniform(-.5,.5))
put(thunk(140),6.42,.35);put(motor(1.56,True),6.42,.75);put(crunch(1.4,120)[::-1],6.5,.40)
put(thunk(170),7.95,.42);put(bell((76,83,88)),8.02,.17)
y=np.stack([L,R],1)[:N];t=np.arange(N)/SR
rm=np.zeros_like(y)                      # small room so it feels like one real place
for d,g in((.013,.20),(.021,.16),(.034,.12),(.049,.08)):
    k=int(d*SR);rm[k:]+=y[:-k][:,::-1]*g
y+=bp([250,6000],'band',rm[:,0])[:,None]*.5+rm*.4;y*=np.clip((D-t)/.12,0,1)[:,None]
sf.write('data/m0.wav',y/np.abs(y).max()*.9,SR);subprocess.run('ffmpeg -y -v error -i data/m0.wav -af loudnorm=I=-16:TP=-1.5:LRA=14 -ar 48000 data/mix.wav',shell=True,check=True)
