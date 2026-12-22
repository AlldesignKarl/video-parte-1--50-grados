"""Locución (Piper, voz davefx, CC0), movimiento de boca y tiempos. Uso: python animacion/voz.py <modelo.onnx> <carpeta de trabajo>"""
import json,sys,os,numpy as np,soundfile as sf
from scipy.signal import resample_poly
from piper import PiperVoice,SynthesisConfig
modelo,W=sys.argv[1:3];os.makedirs(W,exist_ok=True);FPS=30;SR=48000
V=PiperVoice.load(modelo);sr=V.config.sample_rate
P=json.load(open('episodio-01/planos.json'))['planos'];np.random.seed(1)
def recorta(a):
    k=np.where(np.abs(a)>.012)[0];return a[max(0,k[0]-int(.02*sr)):k[-1]+int(.06*sr)]
T=0;planos=[];subs=[];pista=[]
import re
for i,p in enumerate(P):
    ult=i==len(P)-1;q=dict(id=p['id'],T=round(T,4),off=.14)
    if p.get('texto'):
        fr=[x for x in re.split(r'(?<=[.:])\s+',p['texto']) if x];fr2=[]
        for x in fr: fr2.append(x)
        a=[];pos=0
        for x in fr2:
            f=f'{W}/{p["id"]}_{len(a)}.npy'
            if not os.path.exists(f): np.save(f,recorta(np.concatenate([z.audio_float_array for z in V.synthesize(x,SynthesisConfig(length_scale=1.08))])))
            s=np.load(f);dur=len(s)/sr
            # reparto de palabras por longitud, con pausa extra en las comas
            ws=x.split();peso=[len(w)+1+(3 if w[-1] in ',.:' else 0) for w in ws];tot=sum(peso);t0=T+q['off']+pos;acc=0;pal=[]
            for w,k in zip(ws,peso): pal.append(dict(t=w,a=t0+dur*acc/tot,b=t0+dur*(acc+k)/tot));acc+=k
            g=[]
            for w in pal:
                if g and (sum(len(y['t'])+1 for y in g)+len(w['t'])>20 or g[-1]['t'][-1] in ',.:' and len(g)>1): subs.append(g);g=[]
                g.append(w)
            subs.append(g);a+=[s,np.zeros(int(.2*sr))];pos+=dur+.2
        a=np.concatenate(a[:-1]);q['voz']=len(a)/sr;q['d']=q['off']+q['voz']+.2+p.get('cola',0)
        n=int(q['voz']*FPS)+1;h=sr//FPS;env=[]
        for k in range(n):
            s=a[k*h:k*h+h*2];
            if len(s)<64: env.append([0,.5]);continue
            r=float(np.sqrt(np.mean(s**2)));F=np.abs(np.fft.rfft(s*np.hanning(len(s))));fq=np.fft.rfftfreq(len(s),1/sr);m=(fq>300)&(fq<3500);cen=float((F[m]*fq[m]).sum()/(F[m].sum()+1e-6));env.append([r,cen])
        E=np.array(env);E[:,0]=np.clip(E[:,0]/np.percentile(E[:,0],93),0,1)**.8;E[:,0][E[:,0]<.1]=0;E[:,1]=np.clip((E[:,1]-900)/1000,0,1)
        E[1:-1,1]=(E[:-2,1]+E[1:-1,1]+E[2:,1])/3;q['env']=[[round(x,2) for x in e] for e in E.tolist()]
        pista.append((T+q['off'],a))
    else: q['d']=p['seg']
    q['d']=round(q['d']*FPS)/FPS
    if ult: q['dv']=q['d'];q['fin']=4.0;q['d']+=4.0
    planos.append(q);T=round(T+q['d'],4)
S=[]
for i,g in enumerate(subs):
    b=g[-1]['b'];nx=subs[i+1][0]['a'] if i+1<len(subs) else 1e9;S.append(dict(a=g[0]['a'],b=nx if nx-b<.35 else b+.12,w=g,id=next(q['id'] for q in reversed(planos) if q['T']<=g[0]['a'])))
json.dump(dict(fps=FPS,total=T,planos=planos,subs=S),open(f'{W}/tl.json','w'),ensure_ascii=False)
out=np.zeros(int((T+1)*SR))
for t,a in pista: b=resample_poly(a,SR,sr) if SR%sr else np.repeat(a,SR//sr);k=int(t*SR);out[k:k+len(b)]+=b
sf.write(f'{W}/voz.wav',out[:int(T*SR)],SR);print('total',T);[print(p['id'],p['T'],round(p['d'],2)) for p in planos]
