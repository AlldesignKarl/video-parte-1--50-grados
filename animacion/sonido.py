"""Sonido del día 1. Uso: python animacion/sonido.py <trabajo>"""
from mezclador import *
ext={'1a':1.25,'1b':.72,'1c':.72,'3a':.7,'3b':.72,'3c':.7};gi={'5a':1.5,'5b':.8,'5c':.95,'4b':.95,'2b':.4}
ambiente(ext,gi)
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
acaba()
