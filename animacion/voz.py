"""Locución con VoxCPM2 y las voces fijas de la serie (animacion/voz-*.wav, diseñadas por IA: no imitan a nadie), boca y tiempos.
Uso: python animacion/voz.py <carpeta de VoxCPM2> <episodio-XX/planos.json> <carpeta de trabajo>"""
import json,re,sys,os,unicodedata,difflib,numpy as np,soundfile as sf
from scipy.signal import resample_poly,butter,sosfilt
modelo,EP,W=sys.argv[1:4];os.makedirs(W,exist_ok=True);FPS=30;SR=sr=48000
G=json.load(open(EP));P=G['planos']
VOCES=G.get('voces') or {'prota':{'ref':'animacion/voz-protagonista.wav','texto':'Día 1. La temperatura ha caído a menos 50 grados. Si quieres sobrevivir, empieza a prepararte ahora mismo.'}}
nor=lambda s:re.sub('[^a-z0-9]','',unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode())
M=A=None
def locuta(clave,x,quien='prota',estilo=None):
    """Hasta 4 tomas; se queda la que el transcriptor entiende mejor. Devuelve audio y [inicio,fin] de cada palabra."""
    global M,A
    f=f'{W}/{clave}'
    if os.path.exists(f+'.json'): return np.load(f+'.npy'),json.load(open(f+'.json'))
    import torch
    if not M:
        if not hasattr(torch.jit,'script'): torch.jit.script=lambda g:g
        from voxcpm import VoxCPM
        from faster_whisper import WhisperModel
        torch.set_num_threads(4);M=VoxCPM.from_pretrained(modelo,load_denoiser=False,optimize=False);A=WhisperModel('small',device='cpu',compute_type='int8')
    V=VOCES[quien];ref=[nor(w) for w in x.split()];mejor=None
    for i in range(4):
        torch.manual_seed(100+i);a=np.asarray(M.generate(text=f'({estilo}){x}' if estilo else x,reference_wav_path=V['ref'],cfg_value=2.0,inference_timesteps=10,**({} if estilo else dict(prompt_wav_path=V['ref'],prompt_text=V['texto']))),dtype=np.float32)
        k=np.where(np.abs(a)>.02*np.abs(a).max())[0];a=a[max(0,k[0]-int(.03*sr)):k[-1]+int(.08*sr)]
        s,_=A.transcribe(resample_poly(a,1,3).astype('float32'),language='es',word_timestamps=True,beam_size=3);w=[y for z in s for y in z.words];h=[nor(y.word) for y in w]
        sm=difflib.SequenceMatcher(None,ref,h,autojunk=False);ok=sm.ratio();ritmo=len(x)/(len(a)/sr);nota=ok-(.2 if not (9 if quien!='prota' or estilo else 11)<ritmo<21 else 0)
        if not mejor or nota>mejor[0]:
            t=[None]*len(ref)
            for m in sm.get_matching_blocks():
                for j in range(m.size): t[m.a+j]=w[m.b+j].start
            t[0]=0;pos=np.cumsum([0]+[len(q)+1 for q in x.split()]);v=[j for j in range(len(ref)) if t[j] is not None]
            ini=np.interp(pos[:-1],[pos[j] for j in v]+[pos[-1]],[t[j] for j in v]+[len(a)/sr]).tolist();mejor=(nota,a,ini,h)
        if nota>.985: break
    print(f'{mejor[0]:.2f} {len(mejor[1])/sr:.1f}s',x if mejor[0]>.985 else x+'  >> '+' '.join(mejor[3]),flush=True)
    a=mejor[1];a=a*(.09/np.sqrt((a[np.abs(a)>.02]**2).mean()));np.save(f+'.npy',a);json.dump(mejor[2],open(f+'.json','w'));return a,mejor[2]
voz={};i=0
while i<len(P):
    p=P[i]
    if not p.get('texto'): i+=1;continue
    # una frase repartida en varios planos ("une", o sin punto final) se locuta entera y se corta en el hueco entre palabras
    g=[p];i+=1
    while (g[-1].get('une') or g[-1]['texto'][-1] not in '.:?!') and i<len(P): g.append(P[i]);i+=1
    dice=[q.get('decir',q['texto']) for q in g];a,ini=locuta(''.join(q['id'] for q in g),' '.join(dice),p.get('quien','prota'),p.get('estilo'));a=a*p.get('vol',1);n=k0=0
    for q,x in zip(g,dice):
        m=n+len(x.split());k=len(a)
        if q is not g[-1]:
            c=int(ini[m]*sr);z=int(.14*sr);h=int(.01*sr);k=min(range(c-z,c+int(.04*sr),h),key=lambda o:(a[o:o+h*2]**2).sum())
        b=a[k0:k]
        if q.get('filtro')=='puerta': b=sosfilt(butter(2,1100,fs=sr,output='sos'),b)*1.25  # se oye al otro lado de una puerta
        voz[q['id']]=(b,[max(0,t-k0/sr) for t in ini[n:m]]);n=m;k0=k
for k,e in G.get('efectos',{}).items(): locuta('efecto-'+k,e['texto'],e['quien'],e.get('estilo'))
T=0;planos=[];subs=[];pista=[]
for i,p in enumerate(P):
    ult=i==len(P)-1;q=dict(id=p['id'],T=round(T,4),off=.12)
    if p['id'] in voz:
        a,ini=voz[p['id']];dur=len(a)/sr;t0=T+q['off'];ini=[max(0,t-.04) for t in ini];ws=p['texto'].split()
        pal=[dict(t=w,a=t0+(ini[j] if j else 0),b=t0+(ini[j+1] if j+1<len(ws) else dur)) for j,w in enumerate(ws)];g=[];gs=[]
        for w in pal:
            if g and (sum(len(y['t'])+1 for y in g)+len(w['t'])>20 or g[-1]['t'][-1] in '.:?!' or g[-1]['t'][-1]==',' and len(g)>1): gs.append(g);g=[]
            g.append(w)
        subs+=[(p['id'],g) for g in gs+[g]]
        q['voz']=dur;q['d']=q['off']+dur+(.06 if p.get('une') or p['texto'][-1] not in '.:?!' else .18)+p.get('cola',0)
        h=sr//FPS;env=[]
        for k in range(int(dur*FPS)+1):
            s=a[k*h:k*h+h*2]
            if len(s)<64: env.append([0,.5]);continue
            r=float(np.sqrt(np.mean(s**2)));F=np.abs(np.fft.rfft(s*np.hanning(len(s))));fq=np.fft.rfftfreq(len(s),1/sr);m=(fq>300)&(fq<3500);env.append([r,float((F[m]*fq[m]).sum()/(F[m].sum()+1e-6))])
        E=np.array(env);E[:,0]=np.clip(E[:,0]/np.percentile(E[:,0],93),0,1)**.8;E[:,0][E[:,0]<.1]=0;E[:,1]=np.clip((E[:,1]-900)/1000,0,1)
        E[1:-1,1]=(E[:-2,1]+E[1:-1,1]+E[2:,1])/3;q['env']=[[round(x,2) for x in e] for e in E.tolist()];pista.append((T+q['off'],a))
    else: q['d']=p['seg']
    q['d']=round(q['d']*FPS)/FPS
    if ult: q['dv']=q['d'];q['fin']=4.0;q['d']+=4.0
    planos.append(q);T=round(T+q['d'],4)
S=[];FINP={q['id']:q['T']+q['d'] for q in planos};COL={p['id']:VOCES[p.get('quien','prota')].get('color') for p in P}
for i,(k,g) in enumerate(subs):
    b=g[-1]['b'];nx=subs[i+1][1][0]['a'] if i+1<len(subs) else 1e9;S.append(dict(a=g[0]['a'],b=min(FINP[k],nx if nx-b<.35 else b+.12),w=g,id=k,**({'col':COL[k]} if COL.get(k) else {})))
json.dump(dict(fps=FPS,total=T,planos=planos,subs=S),open(f'{W}/tl.json','w'),ensure_ascii=False)
out=np.zeros(int((T+1)*SR))
for t,a in pista: k=int(t*SR);out[k:k+len(a)]+=a
sf.write(f'{W}/voz.wav',out[:int(T*SR)],SR);print('total',T);print(' '.join(f"{p['id']}={p['d']:.1f}" for p in planos))
