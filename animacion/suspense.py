"""Música de suspense y efectos con eco, compartidos por los episodios con reparto."""
from mezclador import *
import mezclador as M
I=lambda i:P[i]['T']
F=lambda i:P[i]['T']+P[i].get('dv',P[i]['d'])
def eco(s,d=1.6,g=.5):  # cola de portal
    n=len_(d);h=bp(ru(n),120,2600)*env(n,.004,d/4);m=len(s)+n;y=np.fft.irfft(np.fft.rfft(s,m)*np.fft.rfft(h,m),m);y*=np.abs(s).max()/np.abs(y).max()*g;y[:len(s)]+=s;return y
def corre(a,b,paso_s,g):
    x=a
    while x<b: pon(paso(1.1),x,g,R.random()*.4-.2);x+=paso_s
def jadea(a,b,g):
    x=a;k=0
    while x<b: n=len_(.23);pon(bp(ru(n),(900,500)[k%2],(3200,2100)[k%2])*np.sin(np.linspace(0,np.pi,n))**2,x,g);x+=.29;k+=1
MUS=.25  # volumen de la música
mus=np.zeros(N+SR*4)
def cuerda(f,d,a=.05,co=900):
    n=len_(d);m=np.arange(n)/SR;s=sum(((f*q*m+p)%1)*2-1 for q,p in((1,0),(1.004,.3),(.996,.6)));e=np.minimum(1,m/a)*np.minimum(1,(d-m)/min(.12,d/3)).clip(0,1);return lp(s*e,co,2)
def m_(s,T0,g):
    k=int(T0*SR)
    if k<N: s=s[:len(mus)-k];mus[k:k+len(s)]+=s*g
D2,F2,G2,A2,Bb2,C3,D3=73.42,87.31,98.0,110.0,116.54,130.81,146.83
AC=[(D2,F2*2,A2*2),(Bb2/2,F2*2,D3*2),(G2/1.0,Bb2*2,D3*2),(A2/1.0,C3*2,A2*3)]
def colchon(x,fin,k=0):  # acordes graves
    while x<fin:
        d=min(4.6,fin-x+.3)
        if d>.8:
            for q,f in enumerate(AC[k%4]): m_(cuerda(f,d,1.1,420 if q else 260),x,.09 if q else .20)
        x+=4.2;k+=1
def ostinato(a,b,g,co):
    x=a;k=0;pa=(1,1,1.189,1,1.498,1,1.335,1.189)
    while x<b-.1: m_(cuerda(D3*pa[k%8],.17,.006,co)*np.exp(-np.arange(len_(.17))/SR*9),x,g*(1.25 if k%4==0 else 1));k+=1;x+=.21
def musica():
    global mus
    mus=mus[:N];M.mix+=np.stack([mus,np.roll(mus,300)],1)*MUS
    print('musica rms',round(float(np.sqrt((mus*MUS)**2).mean()),4))
