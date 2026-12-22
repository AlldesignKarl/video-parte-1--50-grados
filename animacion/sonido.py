"""Viento, pasos, agua, puertas... todo sintetizado, y mezcla con la voz. Uso: python animacion/sonido.py <trabajo>"""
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
ext={'1a':1.25,'1b':.72,'1c':.72,'3a':.7,'3b':.72,'3c':.7};gi={'5a':1.5,'5b':.8,'5c':.95,'4b':.95,'2b':.4}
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
# golpe grave del título
pon(golpe(48,.33)*1.0,.27,.85);pon(fuera(.3),.03,.28)
puerta(P['2a']['T']+.03)
for i in range(4): pon(golpe(120,.04),P['2a']['T']+i*.235+.05,.32)
for f in(.33,.47,.62,.72): pon(plop(430+f*300),T('2a',f),.2)
# hielo, tubería que revienta y agua
for i in range(16): pon(clic(3000+R.random()*2500),P['2b']['T']+.2+i*.075+R.random()*.04,.12+i*.012)
c=T('2b',.27);pon(golpe(70,.12),c,.9);pon(bp(ru(len_(.3)),700,7000)*env(len_(.3),.001,.05),c,.7)
n=len_(T('2b',.52)-c);pon(bp(ru(n),900,6500)*np.linspace(1,.7,n),c,.17)
n=len_(P['2c']['T']-T('2b',.52));g=bp(ru(n),350,2600)*(.7+.3*np.abs(lp(ru(n),14)*30).clip(0,1));pon(g*np.minimum(1,np.arange(n)/2000),T('2b',.52),.15)
for i in range(9): pon(plop(300+i*45+R.random()*60),T('2b',.54)+i*.22,.10)
for i in range(6): pon(bp(ru(len_(.12)),700,3000)*np.hanning(len_(.12)),T('2c',.45)+i*.25,.14)
# móvil vibrando y avisos
for i in range(2): n=len_(.32);pon(np.sign(np.sin(2*np.pi*155*np.arange(n)/SR))*np.hanning(n)*.3+np.sin(2*np.pi*930*np.arange(n)/SR)*np.hanning(n)*.4,P['2d']['T']+.25+i*.45,.22)
for f in(.30,.43,.56): pon(plop(700),T('2d',f),.18)
puerta(P['3a']['T']+.02);pon(golpe(60,.16),T('3a',.62),.6)
x=P['3b']['T'];z=T('3b',.36)
while x<z: pon(paso(),x,.55,R.random()*.4-.2);x+=np.pi/15
pon(golpe(65,.15),T('3b',.17),.6);n=len_(.24);pon(np.sign(np.sin(2*np.pi*140*np.arange(n)/SR))*env(n,.01,.4),T('3b',.17),.10)
x=T('3b',.36)
while x<T('3b',.66): pon(clic(1700),x,.10);x+=.075
x=T('3b',.68)
while x<P['3c']['T']-.1: pon(paso(1.15),x,.62,R.random()*.4-.2);x+=np.pi/4.6
for f in(.72,): pon(plop(620),T('3b',f),.24);pon(plop(930),T('3b',f)+.1,.24)
for i,f in enumerate((.10,.42,.53,.68)): pon(plop(520+i*90),T('3c',f),.22)
pon(bp(ru(len_(.35)),600,3200)*np.hanning(len_(.35)),T('3c',.82),.3)
puerta(P['4a']['T']+.5)
for i in range(4): pon(golpe(120,.04),P['4a']['T']+i*.24+.05,.28)
pon(golpe(130,.05),T('4b',.29),.6);pon(clic(2000),T('4b',.31),.7)
pon(bp(ru(len_(.9)),400,2400)*np.hanning(len_(.9)),T('4b',.5),.22)
pon(bp(ru(len_(.2)),200,1500)*np.hanning(len_(.2)),T('4c',.02),.5)
for i in range(3): m=np.arange(len_(.25))/SR;pon((np.sin(2*np.pi*1850*m)+.6*np.sin(2*np.pi*2930*m))*env(len(m),.001,.05),T('4c',.25)+i*.11,.13)
pon(clic(2400),T('4c',.73),.9)
n=len_(P['5a']['T']-T('4c',.88));pon((bp(ru(n),900,4200)*.5+np.sin(2*np.pi*(880+160*np.sin(np.arange(n)/SR*9))*np.arange(n)/SR)*.10)*np.minimum(1,np.arange(n)/3000),T('4c',.88),.22)
for a,b,g in((P['5a']['T'],P['5b']['T'],.24),(P['5b']['T'],P['5c']['T'],.08)):
    x=a+.15
    while x<b: pon(bp(ru(len_(.05)),180,1500)*env(len_(.05),.001,.012)*max(0,np.sin((x-a)*3.1)+.2),x,g*2.4);x+=.045+R.random()*.03
# tensión final
a=P['5a']['T'];n=N-len_(a);m=np.arange(n)/SR;s=(np.sin(2*np.pi*55*m)+.7*np.sin(2*np.pi*58.3*m)+.35*np.sin(2*np.pi*110.6*m))*np.minimum(1,m/7);pon(s,a,.085)
f=P['5c']['T']+P['5c']['dv'];pon(golpe(45,.4),f+.35,1.0);pon(golpe(45,.4),f+1.1,.8)
for i in range(30): pon(clic(3200),f+1.6+i*.025,.12)
voz,_=sf.read(f'{W}/voz.wav');voz=np.pad(voz,(0,max(0,N-len(voz))))[:N]
voz=sosfilt(butter(2,85,'high',fs=SR,output='sos'),voz);# ecualización: menos caja (250-600 Hz) y más claridad y aire; sin graves añadidos, para que suene cercana y abierta
F=np.fft.rfft(voz);fq=np.fft.rfftfreq(len(voz),1/SR);F*=10**(np.interp(np.log10(fq+1),np.log10([1,90,160,300,550,1000,1800,3000,5000,8000,13000,24000]),[0,0,-1.5,-4.5,-4,-.5,2.5,5.5,6.5,7,6,0])/20);voz=np.fft.irfft(F,len(voz))
# suaviza las eses para que no silben
s_=bp(voz,5500,10000);es=np.sqrt(lp(s_**2,40,1).clip(1e-12));um=np.percentile(es[es>1e-4],93);voz-=s_*(1-np.minimum(1,um/np.maximum(es,1e-9)))*.7
v2=np.sqrt(lp(voz**2,12,1).clip(1e-9));voz*=np.minimum(1,(.10/v2))**.35;voz/=np.percentile(np.abs(voz),99.95);voz=np.clip(voz,-1,1)
# la mezcla baja cuando habla
e=lp(np.abs(voz),5);e=np.clip(e/np.percentile(e,90),0,1);mix*=(1-.68*e)[:,None]
final=mix+voz[:,None]*.82;q=len_(.9);final[-q:]*=np.linspace(1,0,q)[:,None]
final=np.tanh(final*.95);sf.write(f'{W}/mezcla.wav',final,SR)
i=np.abs(voz)>.05;print('voz rms',round(float(np.sqrt((voz[i]**2).mean())*.82),3),'fondo rms durante voz',round(float(np.sqrt((mix[i]**2).mean())),3),'pico',round(float(np.abs(final).max()),2))
