from snd import *
G=json.load(open('data/ev.json'));D=9.8;start(D);OPEN=.5;VAC=5.5;ZERO=6.98;NEW=8.3
put(click(),OPEN,.5);put(flut(.4),OPEN+.05,.12);put(whoosh(.5,False),1.0,.12)
last=-1
for t,v,x,b in G['ev']:
    if t-last<.016:continue
    last=t;put(paper(.09),t,min(1,v/16)*rng.uniform(.20,.34),(x-540)/800)
    if b:put(thunk(210),t,.08)
for t in G['ts'][1:]:put(flut(.12),t,.05,rng.uniform(-.4,.4))
for i in range(9):put(blip([88,86,91][i%3],.10),1.15+i*.26-(i*i)*.006,.085,rng.uniform(-.5,.5))      # notifications that will not stop
for i in range(14):put(paper(.08),4.3+i*.07,.16,.3)
put(click(.95),VAC-.08,.5)
t=T(1.5);n=nz(t);u=t/1.5;y=(bp([250,1100],'band',n,1)*(1-u)+bp([900,5200],'band',n,1)*u*.8)*np.minimum(1,t/.15)*np.minimum(1,(1.5-t)/.10);put(y,VAC,.42)
for i in range(46):q=i/46;put(plop(260+q*520)[:int(.07*SR)]*np.linspace(1,0,int(.07*SR)),VAC+.32+q*1.08,.20+.12*q,rng.uniform(-.4,.4))
big(thunk(150)[:int(.28*SR)]+.0,ZERO,.5);put(bell((79,86,91),1.1),ZERO+.06,.12)
def cricket(d=.5):t=T(d);return np.sin(2*np.pi*4300*t)*(np.sin(2*np.pi*26*t)>0)*np.sin(np.pi*t/d)**.5
put(cricket(.34),7.42,.07,.5);put(cricket(.34),7.86,.055,.5)
put(blip(91,.22),NEW+.1,.24);put(blip(86,.22),NEW+.22,.2);put(tick(),9.42,.08)
finish(.42)
