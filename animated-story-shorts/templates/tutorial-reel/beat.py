# the approved tutorial-reel beat: light pop, 122 BPM, kick + clap + soft shaker, no notes
# usage: python3 beat.py [seconds]  -> beat.wav  (mix at volume 0.1, sidechain-ducked under the voiceover)
import sys
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
SR=44100; rng=np.random.default_rng(11)
def hp(x,f): return sosfilt(butter(2,f,'hp',fs=SR,output='sos'),x)
def lp(x,f): return sosfilt(butter(2,f,'lp',fs=SR,output='sos'),x)
def bp(x,a,b): return sosfilt(butter(2,[a,b],'bp',fs=SR,output='sos'),x)
def T(d): return np.arange(int(d*SR))/SR
def add(buf,x,t0,g=1.0):
    i=int(t0*SR)
    if i>=len(buf): return
    n=min(len(x),len(buf)-i); buf[i:i+n]+=x[:n]*g
def kick(f0=55,f1=150,dec=9,dur=.3):
    t=T(dur); return np.sin(2*np.pi*np.cumsum(f0+f1*np.exp(-t*35))/SR)*np.exp(-t*dec)
def snare(tone=190,dec=18,dur=.22,bright=2500):
    t=T(dur); n=hp(rng.standard_normal(len(t)),bright)*np.exp(-t*dec); s=np.sin(2*np.pi*tone*t)*np.exp(-t*30)
    return n*0.7+s*0.5
def hat(dec=110,dur=.05,f=8000):
    t=T(dur); return hp(rng.standard_normal(len(t)),f)*np.exp(-t*dec)
def shaker(dur=.06):
    t=T(dur); env=np.minimum(1,t/0.012)*np.exp(-t*60); return bp(rng.standard_normal(len(t)),5000,11000)*env
def render(name,bpm,pattern,dur=21,swing=0.0):
    B=60/bpm; S=B/4; y=np.zeros(int(dur*SR)); bar=0; t0=0
    while t0<dur:
        for step in range(16):
            ts=t0+step*S+(swing*S if step%2==1 else 0)
            for inst,steps,g in pattern(bar):
                if step in steps: add(y,inst(),ts,g)
        t0+=16*S; bar+=1
    y=np.tanh(y*1.2); y/=np.abs(y).max()/0.9
    sf.write(name,np.stack([y,y],1),SR)
# light pop groove: kick on 1 and the "and" of 2, clap on 2 and 4, shaker 16ths
def patC(bar):
    return [(lambda: kick(55,140,10,.28),[0,6,8],0.8),(lambda: snare(240,24,.18,1500),[4,12],0.55),(lambda: shaker(),list(range(16)),0.10)]
render('beat.wav',122,patC,dur=float(sys.argv[1]) if len(sys.argv)>1 else 42)
print('ok')
