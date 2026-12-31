from snd import *
G=json.load(open('data/ev.json'));D=9.0;start(D);CK=[.55,1.35,2.05,2.65,3.13,3.53,3.88,4.2];S1=4.86;S2=5.5;RS=7.1;NEW=7.22
def snaplock(f=1500):t=T(.12);y=metal(f,.12)*.6+bp([1800,8000],'band',nz(t))*np.exp(-t*160);z=np.zeros(int(.2*SR));z[:len(y)]+=y*.6;j=int(.055*SR);z[j:j+len(y)]+=y;return z
def links(d=.25):
    y=np.zeros(int((d+.2)*SR))
    for _ in range(int(d*46)):i=int(rng.uniform(0,d)*SR);b=metal(rng.uniform(2300,4800),.07)*rng.uniform(.2,.8);y[i:i+len(b)]+=b
    return y
for i,q in enumerate(CK):put(click(1+.02*i),q,.36);put(blip(64+i*2,.12),q+.1,.07)
for i,q in enumerate(G['add']):put(snaplock(1300+70*(i%5)),q,.30,rng.uniform(-.4,.4));put(links(.22),q+.05,.12);put(thunk(130),q+.12,.16)
last=-1
for t,v,x,b in G['ev']:
    if t-last<.02:continue
    last=t;k=min(1,v/16);pan=(x-540)/800
    put(metal(rng.uniform(900,2100),.22),t,.07+.20*k,pan)
    if b:put(thunk(190),t,.30*k,pan)
for i,q in enumerate(CK[3:]):put(creak(.5,60+10*i,48+8*i),q+.08,.07+.03*i)
put(creak(.55,120,210),4.32,.22)
def snap():t=T(.5);return bp([900,9000],'band',nz(t),1)*np.exp(-t*60)+sum(np.sin(2*np.pi*f*t*(1-.12*t))*np.exp(-t*9) for f in(310,467,742))*.35+np.sin(2*np.pi*90*t)*np.exp(-t*22)
big(snap(),S1,.5);big(snap(),S2,.62);put(links(.5),S2+.03,.3);put(whoosh(.5,False),S2+.1,.25)
put(womp(196,185,.26),6.12,.14);put(womp(165,138,.55),6.42,.15);put(tick(),6.72,.08);put(click(.85),RS,.48);put(whoosh(.35,False),NEW,.2);put(thunk(110),NEW+.32,.4);put(links(.15),NEW+.34,.12);put(bell((79,86),.8),NEW+.4,.09);put(tick(),8.6,.07)
finish(.42)
