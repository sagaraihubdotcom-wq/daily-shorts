from snd import *
D=10.4;start(D);ACC=.5;FIX=6.15;FLY=6.75;BACK=6.85;OK=7.9
PUSH=[1.15,1.95,2.65,3.25,3.8,4.35];EJ=[4.02,4.36,4.55,4.74]
put(click(),ACC,.45);put(plop(300),ACC+.03,.35);put(bell((79,86),.7),ACC+.05,.07)
def stretch(i):                            # thick jelly being pulled: low wet wobble plus a rubber groan
    d=.5;t=T(d);f=(95+14*i)*(1+.5*np.exp(-5*t)*np.cos(9*2*t))+30*t/d;ph=2*np.pi*np.cumsum(f)/SR;y=(np.sin(ph)+.5*np.sin(2*ph+.4)+.25*np.sin(3*ph))*np.minimum(1,t/.02)*np.exp(-t*4.2);return bp([70,1600],'band',y)+bp([500,2600],'band',nz(t),1)*np.exp(-t*12)*.16*(.6+.4*np.sin(2*np.pi*23*t))
for i,q in enumerate(PUSH):
    put(stretch(i),q,.40+.05*i);put(creak(.42,55+9*i,90+16*i),q+.04,.04+.018*i)
    for k in range(3+i):put(blip(58+[0,3,1,5,2,4,0,3][k%8]+i,.09),q+.10+k*.075,.05,rng.uniform(-.3,.3))     # people talking, far away
for q in (2.1,2.75,3.35,3.6,3.95,4.15,4.35):put(click(1.1),q,.26)
for i,q in enumerate(EJ):
    y=metal(520+130*i,.4)*.5;t=T(.4);y=y+np.sin(2*np.pi*(900*t-700*t*t+i*60*t))*np.exp(-t*9);put(y,q,.34,(.5 if i%2==0 else -.5));put(whoosh(.35),q,.14,(.6 if i%2==0 else -.6))
big(stretch(6)+0,4.80,.42)
put(tick(),5.78,.08);put(click(.9),FIX,.5)
for i in range(6):put(paper(.1),FIX+.1+i*.075,.40,rng.uniform(-.3,.3))
put(flut(.4),FIX+.1,.2);put(bell((84,),.5),FLY-.12,.10);put(whoosh(.75),FLY,.42,.3)
for i in range(4):put(thunk(170+22*i),BACK+.2+i*.08,.26,(-.3 if i%2 else .3));put(plop(280+40*i),BACK+.22+i*.08,.16)
put(bell((76,83,88),1.0),BACK+.62,.10);put(plop(340),OK+.02,.2);put(blip(84,.2),OK+.1,.16);put(blip(79,.2),OK+.22,.13);put(tick(),9.95,.08)
finish(.42)
