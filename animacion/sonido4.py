"""Sonido y música del día 4. Uso: python animacion/sonido4.py <trabajo>"""
from suspense import *
ambiente({},dict(m1=1.0,m2=.8,m3=1.1,m4=.8,m5=.8,q2=.9,r1=.6,r2=.8))
def toc(x,g=.8): pon(eco(golpe(95,.07)*1.1+bp(ru(len_(.5)),150,1400)*env(len_(.5),.001,.035)*1.2,1.1,.45),x,g)
def cruje(x,g=.12,f0=190,d=1.1):
    n=len_(d);m=np.arange(n)/SR;pon(bp(np.sign(np.sin(2*np.pi*np.cumsum(f0+60*np.sin(m*4)+30*np.sin(m*13))/SR))*(.5+.5*np.sin(2*np.pi*17*m)),300,1800)*np.hanning(n),x,g)
def zumba(x,d,g=.05): n=len_(d);m=np.arange(n)/SR;pon(np.sign(np.sin(2*np.pi*100*m))*(R.random(n//2400+1).repeat(2400)[:n]>.45),x,g)
def tirita(a,b,g=.05):  # dientes que castañetean
    x=a
    while x<b:
        if np.sin((x-a)*3.1)>-.3: pon(clic(2300+R.random()*900),x,g)
        x+=.075+R.random()*.02
def portazo(x,g=1.0,cola=1.6): pon(eco(golpe(62,.2)*1.5+bp(ru(len_(.5)),150,2600)*env(len_(.5),.001,.05)*1.6,cola,.6),x,g)
def pop_(x,g=.3): pon(plop(520),x,g);pon(plop(700),x+.09,g*.8)
def no(x,g=.7): pon(golpe(75,.1),x,g)
# ---- escena 1: el picaporte, el cerrojo y la puerta que se abre
zumba(I('m1')+.8,.45,.06);pon(golpe(48,.33),I('m1')+1.0,.6)
for k in range(6): pon(clic(1500+k%2*500),I('m1')+1.38+k*.15,.55);pon(golpe(140,.03),I('m1')+1.38+k*.15,.2)
pon(eco(clic(1100)*1.5+golpe(110,.05)[:len_(.06)],.9,.5),I('m1')+2.3,.9);cruje(I('m1')+2.4,.20,230,1.2);pon(fuera(1.1),I('m1')+2.5,.4)
cruje(I('m3'),.20,200,1.0);portazo(I('m3')+.88,.45);n=len_(2.0);pon(bp(ru(n),200,1500)*np.hanning(n),I('m3')+.1,.28)
tirita(I('m3')+1.1,F('m4'),.06)
for i in range(4): pon(golpe(105,.045)+bp(ru(len_(.5)),700,3000)*env(len_(.5),.001,.02)*.35,T('m5',.4)+i*.23,.35)
# ---- escena 2: primeros auxilios
puerta(I('n1')+.02);tirita(I('n1')+.2,F('n2'),.035)
n=len_(1.4);m=np.arange(n)/SR;pon(np.sin(2*np.pi*np.cumsum(900-380*m)/SR)*np.hanning(n),T('n2',.1),.05);no(T('n2',.22),.8)
no(T('o1',.12),.5);pop_(T('o1',.62));pon(bp(ru(len_(.3)),200,1500)*np.hanning(len_(.3)),T('o1',.6),.3)
for k in range(4): pon(golpe(58,.07),T('o2',.3)+k*.8,.5);pon(golpe(52,.06),T('o2',.3)+k*.8+.17,.35)
pop_(T('o2',.28));no(T('o2',.8),.6)
for f in(.08,.46): pon(plop(460),T('o3',f),.3)
for f in(.2,.66): no(T('o3',f),.8)
for i in range(5): pon(bp(ru(len_(.16)),500,2400)*np.hanning(len_(.16)),T('o3',.47)+i*.12,.12)
pop_(T('o4',.14));pop_(T('o4',.5));m=np.arange(len_(.25))/SR;pon(np.sin(2*np.pi*2300*m)*env(len(m),.001,.05),I('o4')+.6,.10)
tirita(I('o5'),T('o5',.35),.045);no(T('o5',.2),.5);no(T('o5',.74),.9)
# ---- escena 3: teléfono
for i in range(3): n=len_(.16);pon(np.sin(2*np.pi*425*np.arange(n)/SR)*np.minimum(1,np.arange(n)[::-1]/500),I('p1')+.02+i*.3,.07)
no(T('p1',.5),.7)
for i in range(2): n=len_(.5);pon(np.sin(2*np.pi*425*np.arange(n)/SR)*np.hanning(n),T('p2',.1)+i*.9,.05)
pop_(T('p2',.55))
# ---- escena 4: lo que pasó
pon(fuera(.5),I('q2')-.12,.35);cruje(T('q2',.1),.06,240,.9);portazo(I('q2')+.12+P['q2']['d']*.5,.42,.6);pon(clic(1300),I('q2')+.3+P['q2']['d']*.5,.5)
no(T('q3',.27),.6);no(T('q4',.12),.8);pop_(T('q4b',.4));zumba(T('q6',.35),.8,.045)
# ---- escena 5
for i,k in enumerate((.75,1.05,1.35)): toc(I('r1')+k,.95)
zumba(I('r1')+1.42,.8,.05);x=I('r1')+1.9;k=0
while x<F('r2'): pon(golpe(52,.07),x,.42);pon(golpe(48,.06),x+.17,.28);x+=.86-.03*min(k,9);k+=1
pon(clic(2100),I('r2')+1.0,.9)
for i in range(4): pon(eco(golpe(88,.07)+bp(ru(len_(.5)),200,1200)*env(len_(.5),.002,.03)*.5,1.0,.5),I('r2')+1.15+i*.36,.35+i*.12)
pon(clic(1700),I('r2')+2.55,1.0)
# ---- música
colchon(.9,I('r1')+.3)
ostinato(I('m2'),F('m2'),.17,1000);ostinato(I('m5'),F('n2'),.14,900);ostinato(I('o3'),F('o3'),.09,700);ostinato(I('p1'),F('p1'),.18,1100);ostinato(I('q2'),F('q4'),.16,1000)
def drone(a,b,g):
    n=len_(b-a);m=np.arange(n)/SR;m_((np.sin(2*np.pi*55*m)+.8*np.sin(2*np.pi*58.3*m)+.10*np.sin(2*np.pi*622*m)*(.5+.5*np.sin(m*5))+.09*np.sin(2*np.pi*659*m))*np.minimum(1,m/2.0)*np.minimum(1,m[::-1]/.08),a,g)
drone(.6,F('m3')+.2,.12);drone(I('q5'),F('r2'),.13)
z=F('r2');m_(eco(golpe(41,.5),2.5,.6),z+.02,1.0);m_(eco(golpe(45,.4),1.5,.5),z+1.15,.9);m_(cuerda(D2,3.4,.02,300),z+.35,.35);m_(cuerda(D2*1.0595,2.4,.02,300),z+1.35,.25)
for i in range(30): pon(clic(3200),z+1.75+i*.02,.12)
musica()
acaba()
