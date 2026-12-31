import numpy as np,soundfile as sf,subprocess
from scipy.signal import butter,sosfilt
SR=48000;D=8.9;N=int(SR*D);rng=np.random.default_rng(11);T=lambda d:np.arange(int(d*SR))/SR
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

CK=[.55,1.3,1.95,2.5,2.96,3.34,3.66,3.94];POP=4.1;UN=5.95;BACK=6.1;DONE=7.15
def blow(k):                               # air going in + rubber squeak that climbs as it gets tight
    d=.34+.012*k;t=T(d);u=t/d;air=bp([500+90*k,2600+420*k],'band',rng.standard_normal(len(t)),1)*np.sin(np.pi*u)**.7*.30
    f=(170+62*k)*(1+.55*u+.05*np.sin(2*np.pi*(17+2*k)*t));ph=2*np.pi*np.cumsum(f)/SR;sq=(np.sin(ph)+.5*np.sin(2.01*ph)+.3*np.sin(3.02*ph))*np.sin(np.pi*u)**.8*(.10+.022*k)*(.6+.4*np.sign(np.sin(2*np.pi*(38+6*k)*t)));return air+bp([200,5200],'band',sq)
def blip(n,d=.16):t=T(d);f=440*2**((n-69)/12);return (np.sin(2*np.pi*f*t)+.35*np.sin(4*np.pi*f*t)*np.exp(-t*40))*np.exp(-t*26)*np.minimum(1,t/.003)
def bang():
    t=T(1.1);n=rng.standard_normal(len(t));return bp([120,11000],'band',n,1)*np.exp(-t*34)*1.5+np.sin(2*np.pi*(62*t+3.0*(1-np.exp(-t*30))))*np.exp(-t*9)*1.0+bp([300,2600],'band',n,1)*np.exp(-t*6)*.12
for i,q in enumerate(CK):put(click(1+.03*i),q,.42);put(blow(i),q+.02,.24+.022*i);put(blip(72+i*2),([.77,1.46,2.09,2.62,3.06,3.46]+[9,9])[i] if i<6 else q,.16 if i<6 else 0)
t=T(.42);put(bp([900,6000],'band',np.sin(2*np.pi*np.cumsum(700+900*t/.42+60*np.sin(2*np.pi*46*t))/SR))*(t/.42)**1.5*.30,3.68,.55)
for i in range(26):put(flut(.22,i),POP+.12+rng.uniform(0,1.2)**1.2,.06,rng.uniform(-.7,.7))
for i in range(6):put(thunk(rng.uniform(150,260)),POP+.55+i*.09,.05,rng.uniform(-.5,.5))
put(blip(64),POP+.62,.24);put(blip(62),POP+1.18,.24);put(tick(),UN-.32,.09);put(click(.85),UN,.5)
put(whoosh(.55),UN+.1,.26)
for i in range(12):put(tick(),BACK+.2+i*.045,.10,rng.uniform(-.5,.5));put(thunk(190+i*9),BACK+.24+i*.045,.10,rng.uniform(-.4,.4))
put(blip(88,.3),BACK+.62,.12);put(bell((76,83,88),1.0),DONE,.12);put(blip(76),DONE+.02,.14);put(blip(72),DONE+1.12,.2);put(tick(),8.6,.0)
y=np.stack([L,R],1)[:N];t=np.arange(N)/SR
rm=np.zeros_like(y)                      # small room so it feels like one real place
for d,g in((.013,.20),(.021,.16),(.034,.12),(.049,.08)):
    k=int(d*SR);rm[k:]+=y[:-k][:,::-1]*g
y+=bp([250,6000],'band',rm[:,0])[:,None]*.5+rm*.4;
y=np.tanh(y/np.abs(y).max()*2.2)*.52        # the interface, kept close and even
b=bang();b=np.tanh(b/np.abs(b).max()*1.8)*.62;k=int(POP*SR);y[k:k+len(b)]*=.45;y[k:k+len(b)]+=b[:,None]
y=np.roll(y,-int(.42*SR),0);y=np.stack([sosfilt(butter(4,15000,'low',fs=SR,output='sos'),y[:,q]) for q in(0,1)],1);y*=.78/np.abs(y).max()
sf.write('data/mix.wav',y,SR,subtype='PCM_24')
