"""Extra effects for this story, built from the same small tools as the kit's own (scripts/sound.py)."""
import numpy as np
def fx(s):
    T,N,E,bp,lp,sweep,lay,SR=s.T,s.N,s.E,s.bp,s.lp,s.sweep,s.lay,s.SR
    def fade(x,a=.08,b=.25):
        n=len(x);i=min(n//2,int(a*SR));o=min(n//2,int(b*SR));x=x.copy();x[:i]*=np.linspace(0,1,i);x[n-o:]*=np.linspace(1,0,o);return x
    def bub(k,d,seed): # rising blips
        r=np.random.default_rng(seed);return lay(d,[(o,sweep(f,f*1.9,.07)*E(.07,.004,.03)*g) for o,f,g in zip(np.sort(r.uniform(0,d-.1,k)),r.uniform(260,900,k),r.uniform(.25,1,k))])
    ring=lambda f,d,r:sum(np.sin(2*np.pi*f*m*T(d))*a for m,a in((1,1),(2.76,.5),(5.4,.25)))*E(d,.001,r)
    return {'flap':lambda:lay(1.1,[(i*.042,bp(N(.035),1500,5200)*E(.035,.0005,.007)*(.6+.4*(i%2))) for i in range(25)])*.42,
    'shing':lambda:(ring(1900,.9,.22)*.12+bp(N(.9),4200,9500)*E(.9,.02,.1)*.3),
    'rainbed':lambda:fade(bp(N(1.35),900,6500)*.075+lp(N(1.35),420)*.1,.1,.3),
    'plunge':lambda:lay(.9,[(0,lp(N(.7),700)*E(.7,.01,.17)*1.5),(.03,sweep(190,55,.4)*E(.4,.005,.12)*.7)]),
    'bubbles':lambda:lp(bub(22,1.2,5),1900)*.42,
    'knock':lambda:(lp(N(.14),420)*E(.14,.001,.03)*1.7+sweep(170,90,.14)*E(.14,.001,.04)*.5),
    'engine':lambda:fade((np.sign(np.sin(2*np.pi*np.cumsum(np.linspace(46,92,int(1.45*SR)))/SR))*.16+lp(N(1.45),260)*.5)*np.linspace(.1,1,int(1.45*SR))**1.6,.05,.22),
    'clink':lambda:lay(.5,[(0,ring(2600,.4,.07)*.2),(.06,ring(3100,.35,.05)*.13),(.1,ring(2250,.3,.04)*.09)]),
    'boing':lambda:np.sin(2*np.pi*np.cumsum(150+70*np.sin(2*np.pi*17*T(.5))*np.exp(-T(.5)/.2)+60*T(.5))/SR)*E(.5,.003,.16)*.6,
    'splash':lambda:lay(1.1,[(0,lp(N(.9),1500)*E(.9,.004,.16)*1.1),(.05,bp(N(1.),1800,8000)*E(1.,.03,.24)*.42),(0,sweep(130,42,.4)*E(.4,.002,.12)*.9)])}
