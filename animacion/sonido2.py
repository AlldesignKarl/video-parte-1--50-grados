"""Sonido y música del día 2. Uso: python animacion/sonido2.py <trabajo>"""
from suspense import *
ext={k:.72 for k in 'b1 b2 b3 b4 b5 b6 b7 c1 c2 c3 d1 d3 e1 e2 e3 e4'.split()};ext.update(a2=.85,a3=.95,b3=.9,b4=.9,c1=.6,c2=.55,c3=.55,d1=.5,d3=.5,e0=1.25)
ambiente(ext,dict(a1=.9,d2=.6,d4=.5,d5=.45,f1=.7,f2=.35,f3=.35,f4=.3))
# ---- escena 1
g=np.load(f'{W}/efecto-grito.npy');g=lp(g,750,3);pon(g/np.abs(g).max(),I('a1')+.55,.55,-.2)
x=I('a1')+.5
while x<F('a1')-.2: pon(lp(paso(),900),x,.35,-.4+(x-I('a1'))*.3);x+=np.pi/17
puerta(I('a2'));pon(fuera(.6),I('a2')+.05,.5)
corre(I('a3')+.05,F('a3'),np.pi/14,.5);corre(I('b1'),F('b1'),np.pi/15,.16);corre(I('b2')+.05,F('b2')+.5,np.pi/15,.5)
# ---- escena 2: el tropiezo
c=T('b2',.42);pon(golpe(58,.22),c,.8);pon(golpe(80,.12),T('b2',.76),.5)
pon(fuera(.5),I('b3')+.42,.7);c=I('b3')+.85;pon(golpe(55,.2),c,1.1);pon(bp(ru(len_(.6)),200,3800)*env(len_(.6),.002,.13),c,.9);jadea(c+.45,F('b3'),.35)
pon(plop(420),T('b5',.62),.3);pon(plop(520),T('b5',.62)+.13,.3);jadea(I('b6'),F('b6'),.13)
for f in(.5,.74): pon(plop(500),T('b6',f),.28)
n=len_(1.6);m=np.arange(n)/SR;pon(np.sin(2*np.pi*np.cumsum(900-380*m)/SR)*np.hanning(n),T('b7',.3),.05)
# ---- escena 3: puerta que chirría, consejos
n=len_(1.25);m=np.arange(n)/SR;fr=310+90*np.sin(m*3.2)+40*np.sin(m*11);ch=bp(np.sign(np.sin(2*np.pi*np.cumsum(fr)/SR))*(.5+.5*np.sin(2*np.pi*23*m)),500,2600)*np.hanning(n);pon(ch,I('c1')+.2,.17);pon(clic(1500),I('c1')+.15,.9)
for i in range(3): pon(paso(),I('c3')+.05+i*.24,.6)
for f in(.15,.29,.43): pon(golpe(110,.06),T('d2',f),.7);pon(clic(1700),T('d2',f)+.02,.6)
pon(bp(ru(len_(.4)),500,2600)*np.hanning(len_(.4)),T('d2',.78),.35)
for f in(.17,.40,.60): pon(plop(480),T('d4',f),.28);pon(golpe(75,.1),T('d4',f+.10),.75)
n=len_(P['d5']['d']);m=np.arange(n)/SR;pon((bp(ru(n),2500,6500)*.5)*np.hanning(n),I('d5'),.05)
for i in range(4): pon(np.sin(2*np.pi*2900*np.arange(len_(.12))/SR)*np.hanning(len_(.12)),T('d5',.55)+i*.2,.05)
# ---- escena 4
corre(I('e0')+.1,F('e0'),.62,.35)
for f in(.10,.48): pon(plop(520),T('e3',f),.28)
# ---- escena 5: el golpe
B=I('f1')+.95;b=(golpe(38,.45)*1.6)[:len_(.5)]+(bp(ru(len_(.5)),60,900)*env(len_(.5),.001,.10))*1.8;pon(eco(b,2.6,.7),B,1.0)
for i in range(7): pon(clic(1900+R.random()*1500),B+.12+R.random()*1.1,.35,R.random()-.5)
n=len_(1.6);m=np.arange(n)/SR;pon(bp(np.sign(np.sin(2*np.pi*(150+14*np.sin(m*9))*m)),300,1500)*np.exp(-m*2)*(np.sin(2*np.pi*1.1*m)**2),B+.2,.10)
x=B+1.2;k=0
while x<F('f4'): pon(golpe(52,.07),x,.38);pon(golpe(48,.06),x+.17,.25);x+=.92-.03*min(k,9);k+=1
for a in(I('f3')+.5,): pon(eco(golpe(70,.08),1.8,.8),a,.35)
# ---- música de suspense (sintetizada)
fin5=I('f1')+.6;colchon(.2,fin5)
ostinato(I('a2'),I('b1'),.30,1500);ostinato(I('b1'),I('b3')+.8,.22,1100);ostinato(I('b4'),I('c1'),.17,900);ostinato(I('d3'),I('e0'),.13,700);ostinato(I('e4'),fin5,.13,800)
x=I('a2')
while x<I('b3')+.7: m_(golpe(50,.13),x,.42);x+=.84
n=len_(1.5);m=np.arange(n)/SR;m_(np.sin(2*np.pi*np.cumsum(180+500*(m/1.5)**2)/SR)*(m/1.5)**2,B-1.55,.10)
a=B+.9;n=N-len_(a);m=np.arange(n)/SR;s=(np.sin(2*np.pi*55*m)+.8*np.sin(2*np.pi*58.3*m)+.25*np.sin(2*np.pi*622*m)*(.5+.5*np.sin(m*5))*.4+.22*np.sin(2*np.pi*659*m)*.4)*np.minimum(1,m/5);s[max(0,int((F('f4')-a)*SR)):]=0;m_(s,a,.12)
z=F('f4');m_(eco(golpe(41,.5),2.5,.6),z+.02,1.0);m_(eco(golpe(45,.4),1.5,.5),z+1.15,.9);m_(cuerda(D2,3.4,.02,300),z+.35,.35);m_(cuerda(D2*1.0595,2.4,.02,300),z+1.35,.25)
for i in range(30): pon(clic(3200),z+1.75+i*.02,.12)
musica()
acaba()
