"""Sonido y música del día 3. Uso: python animacion/sonido3.py <trabajo>"""
from suspense import *
# todo ocurre dentro del edificio: el viento se oye fuera, apagado
ambiente({},dict(g1=1.0,g2=.7,g3=.7,g4=.7,h1=.8,h2=.6,i1=.8,i2=.5,l3=.5))
def bum(x,g=1.0,cola=2.6): b=(golpe(38,.45)*1.6)+(bp(ru(len_(.5)),60,900)*env(len_(.5),.001,.10))*1.8;pon(eco(b,cola,.7),x,g)
def toc(x,g=.8): pon(eco(golpe(95,.07)*1.1+bp(ru(len_(.5)),150,1400)*env(len_(.5),.001,.035)*1.2,1.1,.45),x,g)
def cruje(x,g=.12,f0=190):
    n=len_(1.1);m=np.arange(n)/SR;pon(bp(np.sign(np.sin(2*np.pi*np.cumsum(f0+60*np.sin(m*4)+30*np.sin(m*13))/SR))*(.5+.5*np.sin(2*np.pi*17*m)),300,1800)*np.hanning(n),x,g)
def zumba(x,d,g=.05): n=len_(d);m=np.arange(n)/SR;pon(np.sign(np.sin(2*np.pi*100*m))*(R.random(n//2400+1).repeat(2400)[:n]>.45),x,g)
def agua(a,b,g=.16):
    n=len_(b-a);pon((bp(ru(n),900,6500)*.8+bp(ru(n),300,1500)*.5)*np.minimum(1,np.arange(n)/900)*np.minimum(1,np.arange(n)[::-1]/3000),a,g)
def pasos(a,b,p,g):
    x=a
    while x<b: pon(eco(golpe(105,.045)+bp(ru(len_(.5)),700,3000)*env(len_(.5),.001,.02)*.35,.7,.3),x,g,R.random()*.5-.25);x+=p
# ---- escena 1
bum(I('g1')+.12,.75);zumba(I('g1')+.75,.5,.06);bum(I('g1')+2.0,1.0,1.1);zumba(I('g1')+2.05,.6,.05)
cruje(T('g3',.42),.13);zumba(T('g3',.45),.8,.045);pon(eco(golpe(62,.12),1.5,.6),T('g3',.8),.35)
pasos(I('g4')+.02,I('g4')+.8,.21,.55)
# ---- escena 2
pasos(I('h1')+.1,F('h1')-.5,.24,.45)
for k in(.02,.22,.42,1.25,1.42): toc(I('h2')+k,.7)
pon(plop(520),T('h4',.12),.3);pon(plop(640),T('h4',.12)+.1,.3)
for f in(.14,.34,.66): pon(plop(460),T('h5',f),.3);pon(golpe(75,.1),T('h5',f),.6)
n=len_(.9);pon(np.sign(np.sin(2*np.pi*100*np.arange(n)/SR))*(R.random(n//900+1).repeat(900)[:n]>.6),T('h5',.18),.05)
n=len_(max(.3,F('h5')-T('h5',.68)));pon(bp(ru(n),3000,8000)*np.hanning(n),T('h5',.68),.10)
# ---- escena 3: hielo, tubería que revienta y llave de paso
for i in range(18): pon(clic(3000+R.random()*2500),I('i1')+1.0+i*.13+R.random()*.06,.10)
for i in range(12): pon(clic(3000+R.random()*2500),I('i2')+.1+i*.1+R.random()*.04,.12+i*.012)
c=T('i2',.68);pon(golpe(70,.12),c,.9);pon(bp(ru(len_(.3)),700,7000)*env(len_(.3),.001,.05),c,.7);agua(c,F('i2'),.10);agua(I('i3'),F('i3'),.055);pon(golpe(70,.1),T('i3',.66),.6)
for k in(0,.1): pon(plop(560+k*1800),T('j1',.12)+k,.3)
agua(I('j2'),T('j2',.6),.06);cruje(T('j2',.27),.11,330);cruje(T('j2',.5),.09,370);pon(clic(1400),T('j2',.75),1.0);pon(golpe(120,.06),T('j2',.75),.6)
n=len_(1.0);pon(bp(ru(n),250,1600)*(.6+.4*np.sin(2*np.pi*11*np.arange(n)/SR))*np.hanning(n),T('j3',.3),.2);pon(golpe(75,.1),T('j3',.52),.8);pon(golpe(75,.1),T('j3',.72),.6)
# ---- escena 4
toc(T('k1',.55),.3);toc(T('k1',.55)+.2,.25)
for i in range(2):
    for j in range(5): n=len_(.045);pon(np.sin(2*np.pi*(1250 if j%2 else 1000)*np.arange(n)/SR)*np.hanning(n),T('k3',.16)+i*.5+j*.05,.09)
pon(fuera(.25),I('k5'),.4)
for x in(.3,.6,1.35): n=len_(.09);pon(np.sin(2*np.pi*(880 if x<1 else 520)*np.arange(n)/SR)*np.hanning(n),I('k5')+x,.13)
# ---- escena 5: alerta (tono propio, no el oficial), golpe y picaporte
al=I('l1')+.75
for i in range(5):
    n=len_(.24);m=np.arange(n)/SR;pon((np.sin(2*np.pi*740*m)+.6*np.sin(2*np.pi*988*m)+.25*np.sin(2*np.pi*1480*m))*np.minimum(1,m/.01)*np.minimum(1,(.24-m)/.03),al+i*.36,.20)
    n=len_(.26);pon(np.sign(np.sin(2*np.pi*150*np.arange(n)/SR))*np.hanning(n),al+i*.36,.10)
pon(golpe(55,.2),al,.9);pon(golpe(80,.1),al+.55,.5);pon(golpe(80,.1),al+1.35,.6)
bum(I('l2')+1.25,1.0);cruje(I('l3')+.5,.20,260);pon(clic(1300),I('l3')+1.35,1.1);zumba(I('l3')+1.5,.3,.07);pon(eco(clic(900),1.2,.5),I('l3')+1.8,.8)
x=al+2.0;k=0
while x<F('l3'): pon(golpe(52,.07),x,.40);pon(golpe(48,.06),x+.17,.26);x+=.86-.03*min(k,9);k+=1
# ---- música
colchon(.9,al-.1)
ostinato(I('g2'),F('g4'),.13,800);ostinato(I('h3'),F('h5'),.15,900);ostinato(I('i2'),F('i3'),.11,800);ostinato(I('j2'),F('j3'),.09,700);ostinato(I('k1'),F('k2'),.20,1200);ostinato(I('k4'),al-.2,.13,800)
def drone(a,b,g):
    n=len_(b-a);m=np.arange(n)/SR;m_((np.sin(2*np.pi*55*m)+.8*np.sin(2*np.pi*58.3*m)+.10*np.sin(2*np.pi*622*m)*(.5+.5*np.sin(m*5))+.09*np.sin(2*np.pi*659*m))*np.minimum(1,m/2.5)*np.minimum(1,m[::-1]/.08),a,g)
drone(I('h1'),F('h2')+.3,.12);drone(al+.4,F('l3'),.13)
n=len_(1.1);m=np.arange(n)/SR;m_(np.sin(2*np.pi*np.cumsum(180+500*(m/1.1)**2)/SR)*(m/1.1)**2,I('l2')+.12,.10)
z=F('l3');m_(eco(golpe(41,.5),2.5,.6),z+.02,1.0);m_(eco(golpe(45,.4),1.5,.5),z+1.15,.9);m_(cuerda(D2,3.4,.02,300),z+.35,.35);m_(cuerda(D2*1.0595,2.4,.02,300),z+1.35,.25)
for i in range(30): pon(clic(3200),z+1.75+i*.02,.12)
musica()
# el fondo se aparta para que se oiga entera la primera frase
M.mix*=np.interp(t,[0,F('g1')-.35,F('g1')-.02,I('g2')+1.0,I('g2')+1.5],[1,1,.3,.3,1])[:,None]
acaba()
