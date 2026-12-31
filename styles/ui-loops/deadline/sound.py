from snd import *
E=json.load(open('data/ev.json'));D=9.2;start(D);REL=4.3;RST=6.9;boom=[e[0] for e in E if e[1]==60][0]
put(click(),.5,.36);put(click(1.2),1.06,.42)
def pull(d,a,b):                           # the band under load: a taut string that climbs, plus rubber friction
    t=T(d);f=a+(b-a)*(t/d)**1.2+3*np.sin(2*np.pi*9*t);ph=2*np.pi*np.cumsum(f)/SR;y=(np.sin(ph)+.6*np.sin(2*ph)+.4*np.sin(3*ph+.3))*np.sin(np.pi*t/d)**.7;s=bp([700,3600],'band',nz(t),1)*(.5+.5*np.sign(np.sin(2*np.pi*(26+18*t/d)*t)))*np.sin(np.pi*t/d)**.7;return bp([90,3000],'band',y)*.5+s*.35
for a,d,x,y,g in((1.1,.62,95,140,.16),(2.02,.60,130,190,.20),(2.94,.64,180,255,.24),(3.82,.48,240,330,.28)):put(pull(d,x,y),a,g,.3);put(creak(d,x*.5,y*.6),a,g*.35,.3)
for q in(1.55,2.35,3.42):put(blip(76 if q<2 else 79 if q<3 else 83,.14),q,.12);put(tick(),q,.10)
t=T(.36);put(np.sin(2*np.pi*np.cumsum(330+260*t/.36+25*np.sin(2*np.pi*34*t))/SR)*(t/.36)**1.5,3.95,.10,.3)
def twang():t=T(.7);return sum(np.sin(2*np.pi*f*t*(1+.03*np.exp(-t*20)))*np.exp(-t*k) for f,k in((150,6),(300,8),(452,11),(610,15)))*(.7+.3*np.sin(2*np.pi*24*t))*np.minimum(1,(.7-t)/.05)
put(twang(),REL,.40);put(whoosh(.16),REL,.35)
t=T(.9);n=nz(t);big(bp([90,7000],'band',n,1)*np.exp(-t*24)*1.2+np.sin(2*np.pi*(58*t+3*(1-np.exp(-t*28))))*np.exp(-t*8)+bp([700,2600],'band',n,1)*np.exp(-t*11)*.4,boom,.62)
def wood(f):t=T(.16);return (np.sin(2*np.pi*f*t)+.5*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*50))*np.exp(-t*38)+bp([1500,7000],'band',nz(t))*np.exp(-t*170)*.35
last=-1
for t_,v,x,k,b in E:
    if t_<=REL+.02 or v==60 or t_-last<.02 or t_>RST+.6:continue
    last=t_;put(wood(rng.uniform(380,900)),t_,min(1,v/18)*.42,max(-.6,min(.6,(x-540)/600)))
    if b:put(thunk(200),t_,.2)
for i in range(6):put(wood(620+90*i),boom+.02+i*.022,.3,-.3)
put(womp(196,185,.26),5.0,.13);put(womp(165,138,.55),5.3,.14);put(tick(),6.42,.08);put(click(.85),RST-.06,.48)
put(plop(250),RST+.3,.25)
for i in range(8):put(whoosh(.2),RST+.12+i*.075,.07);put(wood(420+45*i),RST+.63+i*.075,.34,-.2)
put(bell((76,83,88),.9),RST+1.25,.09);put(tick(),8.8,.07)
finish(1.34,ui=.74)
