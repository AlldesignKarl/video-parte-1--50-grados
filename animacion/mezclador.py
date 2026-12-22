"""Piezas comunes del sonido: viento, golpes, pasos... todo sintetizado, y mezcla final con la voz."""
import json,sys,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,sosfiltfilt
W=sys.argv[1];SR=48000;D=json.load(open(f'{W}/tl.json'));N=int(D['total']*SR);R=np.random.default_rng(4);P={p['id']:p for p in D['planos']}
bp=lambda x,a,b,o=2:sosfilt(butter(o,[a,b],'band',fs=SR,output='sos'),x);lp=lambda x,f,o=2:sosfilt(butter(o,f,fs=SR,output='sos'),x)
ru=lambda n:R.standard_normal(n);mix=np.zeros((N,2));t=np.arange(N)/SR
def pon(s,T,g=1,pan=0):
    k=int(T*SR);s=s[:max(0,N-k)]
    if len(s): mix[k:k+len(s),0]+=s*g*(1-max(0,pan));mix[k:k+len(s),1]+=s*g*(1+min(0,pan))
def len_(s):return int(s*SR)
def env(n,a,d):e=np.exp(-np.arange(n)/SR/d);k=int(a*SR);e[:k]*=np.linspace(0,1,k) if k else 1;return e
# viento: soplido grave + silbido que sube y baja; dentro de casa llega apagado
def viento(sem):
    r=np.random.default_rng(sem);x=r.standard_normal(N);lento=np.interp(t,np.arange(0,D['total']+2,.7),r.random(int((D['total']+2)/.7)+1)[:len(np.arange(0,D['total']+2,.7))])
    return bp(x,90,520)*(.6+lento)*2.2+bp(x,480,900,3)*lento**2*2.6+bp(x,1100,1500,3)*lento**3*1.7
v=np.stack([viento(1),viento(2)],1);dentro=np.stack([lp(v[:,i],330) for i in(0,1)],1)
def ambiente(ext,gi):
    global mix
    ge=np.zeros(N);gd=np.zeros(N)
    for p in D['planos']:
        a,b=int(p['T']*SR),int((p['T']+p['d'])*SR)
        if p['id'] in ext: ge[a:b]=ext[p['id']]
        else: gd[a:b]=gi.get(p['id'],.55)
    k=np.hanning(int(.12*SR));k/=k.sum();ge=np.convolve(ge,k,'same');gd=np.convolve(gd,k,'same')
    mix+=(v*ge[:,None]*.16+dentro*gd[:,None]*.30)
paso=lambda f=1:(bp(ru(len_(.2)),500,5200)*env(len_(.2),.012,.05)*(.5+.5*np.abs(lp(ru(len_(.2)),90)*9).clip(0,1))+bp(ru(len_(.2)),90,260)*env(len_(.2),.004,.05)*1.6)*f
golpe=lambda f,d:np.sin(2*np.pi*f*np.arange(len_(.5))/SR*(1+.5*np.exp(-np.arange(len_(.5))/SR*30)))*env(len_(.5),.002,d)
clic=lambda f=2600:(bp(ru(len_(.06)),f*.6,f*1.6)*env(len_(.06),.0005,.008))*1.5
plop=lambda f=520:np.sin(2*np.pi*np.cumsum(f*(1+.9*np.linspace(0,1,len_(.11))))/SR)*env(len_(.11),.004,.035)
fuera=lambda d=.35:bp(ru(len_(d)),400,3800)*np.sin(np.linspace(0,np.pi,len_(d)))**2
def T(i,f): p=P[i];return p['T']+p['off']+p.get('voz',p['d'])*f
def puerta(x): pon(golpe(85,.10),x,.55);pon(bp(ru(len_(.2)),200,1500)*env(len_(.2),.001,.03),x,.5);pon(clic(1800),x+.05,.4)
def acaba():
    global mix
    voz,_=sf.read(f'{W}/voz.wav');voz=np.pad(voz,(0,max(0,N-len(voz))))[:N]
    voz=sosfilt(butter(2,85,'high',fs=SR,output='sos'),voz);# ecualización: menos caja (250-600 Hz) y más claridad y aire; sin graves añadidos, para que suene cercana y abierta
    F=np.fft.rfft(voz);fq=np.fft.rfftfreq(len(voz),1/SR);F*=10**(np.interp(np.log10(fq+1),np.log10([1,90,160,300,550,1000,1800,3000,5000,8000,13000,24000]),[0,0,.5,-2,-2,0,.8,2,2,1,1,0])/20);voz=np.fft.irfft(F,len(voz))
    # suaviza las eses para que no silben
    s_=bp(voz,5500,10000);es=np.sqrt(lp(s_**2,40,1).clip(1e-12));um=np.percentile(es[es>1e-4],93);voz-=s_*(1-np.minimum(1,um/np.maximum(es,1e-9)))*.7
    v2=np.sqrt(lp(voz**2,12,1).clip(1e-9));voz*=np.minimum(1,(.10/v2))**.35;voz/=np.percentile(np.abs(voz),99.95);voz=np.clip(voz,-1,1)
    # la mezcla baja cuando habla
    e=lp(np.abs(voz),5);e=np.clip(e/np.percentile(e,90),0,1);mix*=(1-.68*e)[:,None]
    final=mix+voz[:,None]*.82;q=len_(.9);final[-q:]*=np.linspace(1,0,q)[:,None]
    final=np.tanh(final*.95);sf.write(f'{W}/mezcla.wav',final,SR)
    i=np.abs(voz)>.05;print('voz rms',round(float(np.sqrt((voz[i]**2).mean())*.82),3),'fondo rms durante voz',round(float(np.sqrt((mix[i]**2).mean())),3),'pico',round(float(np.abs(final).max()),2))
