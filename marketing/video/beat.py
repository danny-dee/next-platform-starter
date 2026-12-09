import numpy as np, wave
sr=44100; T=32.0; n=int(sr*T); t=np.arange(n)/sr; out=np.zeros(n)
rng=np.random.default_rng(7)
def add(sig,start):
    i=int(start*sr); j=min(n,i+len(sig)); out[i:j]+=sig[:j-i]
def kick(g=0.9):
    d=0.35; tt=np.arange(int(sr*d))/sr; f=50+90*np.exp(-tt*28)
    return g*np.sin(2*np.pi*np.cumsum(f)/sr)*np.exp(-tt*9)
def hat(g=0.12):
    d=0.06; m=int(sr*d); x=rng.standard_normal(m); x=np.diff(x,prepend=0)
    return g*x*np.exp(-np.arange(m)/sr*70)
def clap(g=0.35):
    d=0.18; m=int(sr*d); x=rng.standard_normal(m); x=np.diff(x,prepend=0)*0.6
    return g*x*np.exp(-np.arange(m)/sr*22)
def whoosh(d=0.45,g=0.25):
    m=int(sr*d); x=rng.standard_normal(m); k=np.ones(25)/25; x=np.convolve(x,k,'same')*3
    env=np.linspace(0,1,m)**2; return g*x*env
def bass(freq,d,g=0.28):
    m=int(sr*d); tt=np.arange(m)/sr; s=np.sin(2*np.pi*freq*tt)+0.3*np.sin(4*np.pi*freq*tt)
    return g*s*np.minimum(1,tt*40)*np.exp(-tt*2.2)
beat=60/116
notes=[55,55,65.4,49]  # A, A, C, G pattern
b=0; x=0.0
while x<30.5:
    intro = x<3.4
    add(kick(0.55 if intro else 0.9),x)
    add(hat(),x+beat/2)
    if not intro and b%2==1: add(clap(),x)
    if not intro and b%2==0: add(bass(notes[(b//4)%4],beat*1.9),x)
    b+=1; x+=beat
for c in [3.4,7.4,10.4,13.8,17.4,21.2,24.8,27.6]: add(whoosh(),c-0.45)
for hit in [7.9,27.65]: add(kick(1.0)*1.2,hit); add(clap(0.5),hit)
fade=np.ones(n); fs=int(sr*1.5); fade[-fs:]=np.linspace(1,0,fs); out*=fade
out/=np.max(np.abs(out))*1.15
with wave.open('beat.wav','wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((out*32767).astype(np.int16).tobytes())
