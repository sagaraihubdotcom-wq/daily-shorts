from snd import *
D=9.9;start(D);CK=[.5,1.25,1.85,2.3,2.66,2.95,3.18,3.37,3.53,3.67,3.80,3.92,4.03,4.13,4.23,4.32,4.41,4.50,4.59,4.67];ACC=6.35;LAND=6.86;CUP=7.15;OUT=8.95
for i,q in enumerate(CK):
    d=max(.13,.26-.012*i);put(click(1+.015*i),q,.34 if i<8 else .2);put(rip(d),q+.01,.62);put(flut(.42),q+.14,.20,(-.4 if i%2 else .4));put(whoosh(.3),q+.06,.09)
put(thunk(300),4.84,.32);put(metal(420,.5),4.84,.05)
put(womp(196,185,.28),5.12,.13);put(womp(165,138,.62),5.44,.15);put(tick(),6.05,.08);put(click(.85),ACC,.45);put(whoosh(.45,False),ACC+.1,.30)
b=thunk(66);big(np.concatenate([b,np.zeros(200)])+0,LAND,.62);put(paper(.2,1),LAND,.5);put(metal(610,.4),LAND+.02,.08)
t=T(.5);put(bp([400,1900],'band',nz(t),1)*(1-t/.5)**1.4*(.7+.3*np.sin(2*np.pi*31*t)),CUP+.02,.22,.5);put(metal(1350,.4),CUP+.5,.13,.4);put(metal(1600,.3),CUP+.62,.06,.4)
t=T(.42);put(bp([400,1900],'band',nz(t),1)*(t/.42)**1.2*np.minimum(1,(.42-t)/.05),OUT,.18,.5);put(tick(),9.5,.08)
finish(.42)
