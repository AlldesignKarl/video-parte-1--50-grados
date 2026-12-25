// Utilidades de dibujo y personaje. Todo es función del tiempo: mismo t, mismo fotograma.
const W=1080,H=1920,INK='#14151b';
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,k)=>a+(b-a)*k;
const ez=k=>{k=cl(k);return k*k*(3-2*k)},pop=k=>{k=cl(k);return k===0?0:1+2.2*Math.pow(k-1,3)+1.2*Math.pow(k-1,2)};
const rnd=s=>{let a=s*1831565813|0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const wob=(t,s=1)=>Math.sin(t*2.1*s)*.5+Math.sin(t*3.7*s+1.3)*.3+Math.sin(t*6.1*s+.7)*.2;
let c; // contexto activo
function box(x,y,w,h,r,fill,lw=7,ink=INK){c.beginPath();c.roundRect(x,y,w,h,r);if(fill){c.fillStyle=fill;c.fill()}if(lw){c.lineWidth=lw;c.strokeStyle=ink;c.stroke()}}
function poly(p,fill,lw=7,ink=INK){c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath();if(fill){c.fillStyle=fill;c.fill()}if(lw){c.lineWidth=lw;c.strokeStyle=ink;c.lineJoin='round';c.stroke()}}
function path(d,fill,lw=7,ink=INK){const p=new Path2D(d);if(fill){c.fillStyle=fill;c.fill(p)}if(lw){c.lineWidth=lw;c.strokeStyle=ink;c.lineJoin=c.lineCap='round';c.stroke(p)}}
function ell(x,y,a,b,fill,lw=7,ink=INK,rot=0){c.beginPath();c.ellipse(x,y,Math.abs(a),Math.abs(b),rot,0,7);if(fill){c.fillStyle=fill;c.fill()}if(lw){c.lineWidth=lw;c.strokeStyle=ink;c.stroke()}}
function line(p,col,w){c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.strokeStyle=col;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke()}
function lg(x0,y0,x1,y1,...s){const g=c.createLinearGradient(x0,y0,x1,y1);s.forEach((q,i)=>g.addColorStop(i/(s.length-1),q));return g}
function rg(x,y,r,...s){const g=c.createRadialGradient(x,y,0,x,y,r);s.forEach((q,i)=>g.addColorStop(i/(s.length-1),q));return g}
function glow(x,y,r,col,a=1){c.save();c.globalAlpha*=a;c.globalCompositeOperation='lighter';c.fillStyle=rg(x,y,r,col,'rgba(0,0,0,0)');c.fillRect(x-r,y-r,2*r,2*r);c.restore()}
function at(x,y,s,r,f){c.save();c.translate(x,y);if(r)c.rotate(r);if(Array.isArray(s))c.scale(...s);else c.scale(s,s);f();c.restore()}
function txt(s,x,y,size,fill='#fff',o=.16,al='center',w=900){c.font=`${w} ${size}px Inter`;c.textAlign=al;c.textBaseline='middle';c.lineJoin='round';if(o){c.strokeStyle=INK;c.lineWidth=size*o*2;c.strokeText(s,x,y)}c.fillStyle=fill;c.fillText(s,x,y)}
// fondos en caché, con margen para mover la cámara sin perder nitidez
const cache={};
function bg(name,draw,blur=0){const k=name+blur;if(!cache[k]){const q=1.25,cv=new OffscreenCanvas(W*q,H*q),old=c;c=cv.getContext('2d');c.scale(q,q);draw();c=old;if(blur){const b=new OffscreenCanvas(W*q,H*q),x=b.getContext('2d');x.filter=`blur(${blur}px)`;x.drawImage(cv,-blur*2,-blur*2,W*q+blur*4,H*q+blur*4);cache[k]=b}else cache[k]=cv}c.drawImage(cache[k],0,0,W,H)}
function cam(z,x,y,r,f){c.save();c.translate(W/2,H/2);c.rotate(r||0);c.scale(z,z);c.translate(-x,-y);f();c.restore()}
// ---- nieve
function nieve(t,n,vx,vy,size,al=.9,seed=1,streak=0){const r=rnd(seed);c.save();c.lineCap='round';for(let i=0;i<n;i++){const z=.35+r()*.65,x0=r()*1300,y0=r()*2100,ph=r()*7;const x=((x0+vx*z*t+Math.sin(t*2+ph)*18)%1300+1300)%1300-110,y=((y0+vy*z*t)%2100+2100)%2100-90;c.globalAlpha=al*z;const s=size*z;if(streak){line([[x,y],[x-vx*z*streak,y-vy*z*streak]],'#fff',s*1.3)}else{c.fillStyle='#fff';c.beginPath();c.arc(x,y,s,0,7);c.fill()}}c.restore()}
function rafaga(t,al=.35,seed=3,dir=1){const r=rnd(seed);c.save();for(let i=0;i<7;i++){const y=250+r()*1500,sp=900+r()*700,x=((r()*2600+sp*t)%2600)-900,h=60+r()*150;c.globalAlpha=al*(.4+r()*.6);const X=dir>0?x:W-x;const g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'rgba(235,245,255,.9)');g.addColorStop(1,'rgba(235,245,255,0)');c.save();c.translate(X,y+Math.sin(t*2+i)*30);c.scale(520,h);c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()}c.restore()}
function vinetas(col='rgba(5,10,30,.62)'){const g=c.createRadialGradient(540,860,560,540,960,1250);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,col);c.fillStyle=g;c.fillRect(0,0,W,H)}
function escarcha(al=1){c.save();c.globalAlpha=al;const r=rnd(77);for(let i=0;i<70;i++){const e=i%4,p=r(),x=e==0?p*W:e==1?W:e==2?p*W:0,y=e==1||e==3?p*H:e==0?0:H,R=60+r()*110;c.fillStyle=rg(x,y,R,'rgba(225,242,255,.42)','rgba(225,242,255,0)');c.fillRect(x-R,y-R,2*R,2*R)}c.restore()}
// ---- personaje
// Reparto fijo de la serie: cada personaje conserva siempre estos colores y rasgos
const REPARTO={
 prota:{PIEL:'#f6f3ee',PELO:'#4a2d1c',PELO2:'#6a452d',CEJA:'#2f1a0e',CHAQ:'#2b2e38',CHA:'#363a46',CHB:'#1d2029',CHAQ2:'#40444f',QA:'#15171e',QB:'#50566a',BUF:'#8d97a8',BUF2:'#6c7688',GORRO:'#e2702c',GORRO1:'#f08a45',GORRO2:'#b9531a',PANT:'#1f2230',barba:'corta',pompon:1,abrigo:'plumas',ceja:14,ojo:1},
 vecino:{PIEL:'#f8efe4',PELO:'#1d1b22',PELO2:'#34313c',CEJA:'#121016',CHAQ:'#c22f2b',CHA:'#df4a40',CHB:'#96201f',CHAQ2:'#a52623',QA:'#7c1716',QB:'#ee7a6c',BUF:'#7c1d1c',BUF2:'#5c1212',GORRO:'#848b97',GORRO1:'#a1a8b4',GORRO2:'#646b78',PANT:'#33415f',barba:'no',pompon:0,abrigo:'plumas',ceja:11,ojo:1.08},
 anciano:{PIEL:'#f3e6d8',PELO:'#dfe3e8',PELO2:'#b4bcc6',CEJA:'#f4f6f8',CHAQ:'#74502f',CHA:'#8c6440',CHB:'#573a20',CHAQ2:'#5d3f25',QA:'#4a3019',QB:'#a27a52',BUF:'#4d6b52',BUF2:'#36503c',GORRO:'#3f5a72',GORRO1:'#56748f',GORRO2:'#2c4156',PANT:'#3b332e',barba:'larga',pompon:0,abrigo:'lana',ceja:17,ojo:.82},
 vega:{PIEL:'#fbeee4',PELO:'#93401f',PELO2:'#c2673a',CEJA:'#6d2c14',CHAQ:'#6b4c9e',CHA:'#8362ba',CHB:'#4e3578',CHAQ2:'#5a3e88',QA:'#3f2a63',QB:'#a78ad6',BUF:'#e8b64c',BUF2:'#b9842a',GORRO:'#ece2d0',GORRO1:'#fbf5e8',GORRO2:'#cdbfa6',PANT:'#2d3550',barba:'nada',pompon:1,abrigo:'plumas',ceja:9,ojo:1.12,largo:1}};
let PIEL,PELO,PELO2,CEJA,CHAQ,CHA,CHB,CHAQ2,QA,QB,BUF,BUF2,GORRO,GORRO1,GORRO2,PANT,RG;
function viste(q){RG=REPARTO[q];({PIEL,PELO,PELO2,CEJA,CHAQ,CHA,CHB,CHAQ2,QA,QB,BUF,BUF2,GORRO,GORRO1,GORRO2,PANT}=RG)}viste('prota');
function persona(q,o,t){viste(q);hombre(o,t);viste('prota')}
function miembro(S,M,l1,l2,bend,w,col){let dx=M[0]-S[0],dy=M[1]-S[1],d=Math.hypot(dx,dy)||1,mx=l1+l2-2;if(d>mx){M=[S[0]+dx/d*mx,S[1]+dy/d*mx];dx=M[0]-S[0];dy=M[1]-S[1];d=mx}
 const a=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-a*a))*bend,E=[S[0]+dx/d*a-dy/d*h,S[1]+dy/d*a+dx/d*h];
 const tr=()=>{c.beginPath();c.moveTo(...S);c.quadraticCurveTo(E[0]+(E[0]-(S[0]+M[0])/2)*.45,E[1]+(E[1]-(S[1]+M[1])/2)*.45,...M)};
 c.lineCap='round';tr();c.strokeStyle=INK;c.lineWidth=w+15;c.stroke();tr();c.strokeStyle=col;c.lineWidth=w;c.stroke();return{M,E,ang:Math.atan2(M[1]-E[1],M[0]-E[0])}}
function mano(M,ang,gl,tipo='puno',f=1){at(M[0],M[1],[1,f],ang,()=>{const col=gl?'#15161d':PIEL,ink=gl?'#000':INK,hi=gl?'#3c4050':null;
 if(tipo==='palma'){for(const a of[-.55,-.2,.15,.5])at(16,0,1,a,()=>box(8,-10,46,20,10,col,6,gl?'#4b5062':INK));at(4,0,1,-1.25,()=>box(6,-9,34,19,9,col,6,gl?'#4b5062':INK));ell(16,0,27,30,col,6,gl?'#4b5062':INK);ell(16,0,22,25,col,0)}
 else if(tipo==='dedo'){box(18,-24,56,21,10,col,6,gl?'#4b5062':INK);ell(16,0,29,28,col,6,gl?'#4b5062':INK)}
 else{ell(15,0,30,28,col,6,gl?'#4b5062':INK);if(!gl){line([[30,-10],[40,-8]],INK,4);line([[32,3],[43,4]],INK,4)}}
 if(gl)box(-20,-27,20,54,8,'#4b5062',6)})}
function cabeza(o,t){const look=o.look||0,ly=o.lookY||0,m=o.boca||0,an=o.ancho??.5,mood=o.humor||'serio';
 at(0,0,1,o.inclina||0,()=>{
 // pelo trasero
 if(RG.largo){const q=Math.sin(t*1.6)*5;path(`M-150 -60 C-196 40 -186 170 ${-150+q} 236 C${-120+q} 216 ${-104+q} 226 ${-84+q} 246 L-70 90 L70 90 L${84+q} 246 C${104+q} 226 ${120+q} 216 ${150+q} 236 C186 170 196 40 150 -60Z`,PELO,8);for(const s of[-1,1])for(let i=0;i<3;i++)path(`M${s*(146-i*19)} ${70+i*22} q${s*10} 70 ${-s*6+q} ${118-i*16}`,null,5,PELO2)}
 path('M-150 -30 C-178 20 -172 72 -140 92 L-128 60 L-116 96 L100 92 L122 62 L138 90 C170 60 172 10 150 -30Z',PELO,8);
 if(o.capucha){path('M-168 70 C-215 -80 -150 -205 0 -208 C150 -205 215 -80 168 70 C150 130 90 160 0 160 C-90 160 -150 130 -168 70Z',CHAQ,9);c.save();c.setLineDash([14,13]);c.lineCap='round';ell(0,-15,176,170,null,20,'#cfc8bb');c.restore()}
 ell(0,0,150,142,o.frio?'#dfe9f5':PIEL,8);
 if(!o.espalda){c.save();c.beginPath();c.ellipse(0,0,146,138,0,0,7);c.clip();
  // sombra y coloretes
  c.fillStyle='rgba(120,135,180,.20)';c.beginPath();c.ellipse(-30,-20,160,150,0,0,7);c.rect(400,-300,-800,600);c.fill('evenodd');
  const X=look*42;ell(X-88,38,30,18,'rgba(236,110,100,.40)',0);ell(X+92,38,30,18,'rgba(236,110,100,.40)',0);
  // barba corta
  if(RG.barba!=='larga'&&RG.barba!=='nada')path(`M-160 20 C-140 34 -128 52 ${X-96} 62 C${X-70} 66 ${X-62} 52 ${X-40} 47 C${X-18} 42 ${X+18} 42 ${X+40} 47 C${X+62} 52 ${X+70} 66 ${X+96} 62 C128 52 140 34 160 20 L170 170 L-170 170Z`,RG.barba==='no'?'rgba(70,60,80,.10)':PELO,RG.barba==='no'?0:6);
  const r=rnd(5);if(RG.barba==='corta')for(let i=0;i<34;i++){const a=(i/33-.5)*2,x=a*125,y=80+(1-a*a)*42*r()+r()*8;line([[x,y],[x+a*5,y+11]],PELO2,4)}
  if(o.frost)for(let i=0;i<40;i++){const a=r()*2-1;ell(a*118,72+r()*62*(1-a*a*.6),2+r()*5,2+r()*4,'rgba(240,248,255,.9)',0)}
  c.restore();
  if(RG.barba==='larga'){const v=Math.sin(t*1.7)*4+(m||0)*7;path(`M-146 16 C-152 90 -120 150 ${-70+v} 196 C${-40+v} 236 ${-16+v} 250 ${v} 262 C${18+v} 248 ${44+v} 234 ${72+v} 196 C120 150 152 90 146 16 C132 40 120 56 ${X+92} 58 C${X+66} 62 ${X+58} 48 ${X+34} 44 C${X+14} 40 ${X-14} 40 ${X-34} 44 C${X-58} 48 ${X-66} 62 ${X-92} 58 C-120 56 -132 40 -146 16Z`,PELO,8);for(let i=-4;i<5;i++)path(`M${i*24+X*.3} ${124-Math.abs(i)*4} q${v+i*1.5} 40 ${v-i*3} ${84-Math.abs(i)*13}`,null,5,PELO2);path(`M${X+look*10} 52 C${X-18} 42 ${X-58} 48 ${X-74} 74 C${X-46} 78 ${X-20} 70 ${X+look*10} 60 C${X+20} 70 ${X+46} 78 ${X+74} 74 C${X+58} 48 ${X+18} 42 ${X+look*10} 52Z`,'#f1f4f7',6);
   for(const s of[-1,1]){path(`M${X+s*34} 36 q${s*17} 9 ${s*34} -2`,null,4,'#c3ab98');path(`M${X+s*88} 2 l${s*17} -7 M${X+s*88} 12 l${s*18} 3`,null,4,'#c3ab98')}}
  // ojos
  const bl=o.guino??((t*1.0+.4)%3.1<.11?0.08:1),es=(o.ojos||1)*RG.ojo;for(const s of[-1,1]){const x=X+s*50+look*6,y=4;at(x,y,[es,es*Math.max(.08,bl)],0,()=>{ell(0,0,15,24,'#111219',0);if(bl>.5){ell(5+look*3,-9+ly*3,5.5,7.5,'#fff',0);ell(-5,9,3,4,'rgba(255,255,255,.55)',0)}});if(RG.largo)for(const [a,b]of[[13,-17],[17,-8]])line([[x+s*a,y+b*Math.max(.3,bl)],[x+s*(a+13),y+(b-9)*Math.max(.3,bl)]],INK,6);
   (o._c=o._c||[]).push(()=>{const b={serio:[7,-3],preocupado:[-13,-9],enfado:[14,1],susto:[-10,-20],calma:[-2,-6]}[mood];line([[x-26,y-41+b[1]+(s<0?-b[0]:b[0])*.6],[x+26,y-41+b[1]+(s<0?b[0]:-b[0])*.6]],CEJA==='#f4f6f8'?INK:CEJA,RG.ceja+(CEJA==='#f4f6f8'?8:0));if(CEJA==='#f4f6f8')line([[x-26,y-41+b[1]+(s<0?-b[0]:b[0])*.6],[x+26,y-41+b[1]+(s<0?b[0]:-b[0])*.6]],CEJA,RG.ceja-3);
   if(o.frost){ell(x-9,y-50+b[1],5,4,'#eef7ff',0);ell(x+8,y-50+b[1],4,4,'#eef7ff',0)}})}
  path(`M${X+look*14-3} 24 q${10*Math.sign(look||1)} 12 ${-2} 15`,null,5);
  if(!o.bufandaArriba){const mx=X+look*10,w=20+an*17,h=2+m*33;if(m<.07)path(mood==='calma'?`M${mx-20} 70 q20 10 40 0`:`M${mx-19} 74 q19 -7 38 0`,null,7,'#160d0a');else{c.beginPath();c.moveTo(mx-w,68);c.quadraticCurveTo(mx,62-m*5,mx+w,68);c.bezierCurveTo(mx+w+3,72+h,mx+w*.5,74+h*1.25,mx,74+h*1.25);c.bezierCurveTo(mx-w*.5,74+h*1.25,mx-w-3,72+h,mx-w,68);c.closePath();c.fillStyle='#5a1420';c.fill();c.save();c.clip();ell(mx,80+h*1.25,w*.75,h*.5,'#e0616a',0);box(mx-w*.75,58,w*1.5,13,4,'#fff',0);c.restore();c.strokeStyle=INK;c.lineWidth=6;c.stroke()}}
  if(o.sudor)for(const [x,y,p]of[[-112,-20,0],[116,-34,.4],[-86,-52,.7]]){const k=(t*1.1+p)%1;c.save();c.globalAlpha=1-k*.6;path(`M${x} ${y+k*60} q-12 20 0 26 q12 -6 0 -26Z`,'#7fc8f5',4);c.restore()}
  // flequillo
  c.save();c.translate(0,-24);path(`M-146 -48 C-150 -20 -146 0 -138 14 L-126 -16 L-108 6 L-98 -34 L${X-52} -28 L${X-46} -52 L${X} -30 L${X+14} -56 L${X+52} -30 L${X+66} -56 L104 -26 L114 4 L128 -18 L140 12 C150 -8 150 -30 146 -48Z`,PELO,7);c.restore();
 } else path(RG.largo?'M-142 -76 C-190 60 -180 190 -140 240 C-60 262 60 262 140 240 C180 190 190 60 142 -76Z':'M-142 -76 C-160 60 -120 130 0 142 C120 130 160 60 142 -76Z',PELO,8);if(o.espalda){const r=rnd(3);for(let i=-7;i<8;i++)path(`M${i*18} -40 q${i*3} 80 ${i*1.5-6+r()*10} ${120+r()*36-i*i*1.3}`,null,5,i%2?CEJA:PELO2)}
 // gorro (algo subido para que se vean las cejas)
 c.save();c.translate(0,-24);
 path('M-150 -58 C-160 -170 -84 -218 0 -218 C84 -218 160 -170 150 -58Z',lg(0,-215,0,-50,GORRO1,GORRO),8);
 c.save();c.clip(new Path2D('M-150 -58 C-160 -170 -84 -218 0 -218 C84 -218 160 -170 150 -58Z'));for(let i=-4;i<5;i++)for(let j=0;j<7;j++)path(`M${i*36-13+look*8} ${-212+j*24} q13 15 26 0`,null,5,GORRO2);c.restore();
 path('M-160 -52 C-90 -84 90 -84 160 -52 C168 -40 168 -22 158 -14 C90 -46 -90 -46 -158 -14 C-168 -22 -168 -40 -160 -52Z',GORRO,8);for(let i=-7;i<8;i++){const x=i*21,y=-68+(x*x)/1500;line([[x,y+4],[x*1.01,y+22]],GORRO2,5)}
 if(RG.pompon)ell(0,-222,34,32,'#f4ece0',7);
 if(o.nieve){path('M-118 -160 C-90 -214 -30 -232 -34 -214 C-10 -204 20 -206 34 -216 C60 -226 104 -196 122 -154 C90 -172 70 -164 52 -178 C20 -168 -20 -170 -46 -178 C-70 -164 -92 -174 -118 -160Z','#f4faff',6)}
 c.restore();if(o._c)for(const f of o._c)f();
 if(o.bufandaArriba){path('M-160 28 C-90 52 90 52 160 28 C176 90 130 165 0 168 C-130 165 -176 90 -160 28Z',BUF,8);for(const y of[72,104,134])path(`M${-140+y*.25} ${y-14} C-60 ${y+14} 60 ${y+14} ${140-y*.25} ${y-14}`,null,5,BUF2)}
 })}
// o: {x,y,s,flip,izq:[x,y],der:[x,y],mIzq,mDer,paso,guantes,...}; origen en los pies
function hombre(o,t){const br=Math.sin(t*3.2)*3,wk=o.paso;let by=0,lean=o.lean||0;const Lh=[-38,-232],Rh=[38,-232];let fl=[-46,-14],fr=[46,-14],kl=0,kr=0;
 if(wk!=null){const A=o.zancada||80;fl=[Math.sin(wk)*A,-14-Math.max(0,Math.cos(wk))*(A*.7)];fr=[-Math.sin(wk)*A,-14-Math.max(0,-Math.cos(wk))*(A*.7)];by=-Math.abs(Math.cos(wk))*A*.14}
 const izq=o.izq||[-150,-250+br],der=o.der||[150,-250+br],g=o.guantes;
 at(o.x,o.y,[(o.flip?-1:1)*(o.s||1),o.s||1],0,()=>{
  if(o.sombra!==false)ell(0,2,150,20,'rgba(10,20,50,.28)',0);
  const bota=(p,l)=>at(p[0],p[1],1,wk!=null?Math.max(0,Math.sin(l))*.35:0,()=>{path('M-34 -52 L30 -52 L34 -18 C62 -16 80 -4 78 16 L-38 16Z','#33272a',7);line([[-38,16],[78,16]],'#0c0c10',11);line([[-32,-44],[28,-44]],'#c9bfb2',12)});
  c.save();c.translate(0,by);
  const L1=miembro(Lh,[fl[0],fl[1]-by-44],110,112,wk!=null?-1:.12,54,PANT);bota([fl[0],fl[1]-by],wk||0);miembro(Rh,[fr[0],fr[1]-by-44],110,112,wk!=null?-1:-.12,54,PANT);bota([fr[0],fr[1]-by],(wk||0)+Math.PI);
  c.rotate(lean);
  const brazo=(S,M,b,tipo,item,f)=>{const q=miembro(S,M,116,112,b,58,CHAQ);if(item){c.save();c.translate(...q.M);item();c.restore()}mano(q.M,o['ang'+(f>0?'D':'I')]??q.ang,g,tipo,f)};
  if(o.brazoAtras)brazo([-84,-424],izq,o.bI??1,o.mIzq,o.itemI,-1);
  // torso acolchado
  const lana=RG.abrigo==='lana',T=lana?'M-92 -452 C-122 -400 -128 -250 -132 -128 C-80 -110 80 -110 132 -128 C128 -250 122 -400 92 -452 C50 -474 -50 -474 -92 -452Z':'M-92 -452 C-122 -400 -124 -270 -112 -206 C-70 -190 70 -190 112 -206 C124 -270 122 -400 92 -452 C50 -474 -50 -474 -92 -452Z';
  path(T,lg(-110,0,110,0,CHA,CHAQ,CHB),8);c.save();c.clip(new Path2D(T));if(lana){path('M-70 -470 L-14 -330 L-14 -100 M70 -470 L14 -330',null,7,QA);line([[-14,-330],[14,-330]],QA,6);for(const y of[-300,-240,-180])ell(16,y,10,10,'#d9b98a',5);for(const s of[-1,1])path(`M${s*50} -212 h${s*46} v16 h${-s*46}Z`,CHAQ2,5);const r=rnd(17);for(let i=0;i<46;i++){const x=-125+r()*250,y=-450+r()*330;line([[x,y],[x+7,y+5]],QB,3)}}
  else for(let y=-400;y<-200;y+=52){path(`M-130 ${y} Q0 ${y+20} 130 ${y}`,null,6,QA);path(`M-128 ${y+9} Q0 ${y+29} 128 ${y+9}`,null,3,QB)}
  if(o.abierta){path('M-30 -470 L-26 -190 L30 -190 L34 -470Z','#7a8a6b',6);line([[0,-470],[2,-190]],'#5f6d52',4)}else if(!lana){line([[0,-470],[0,-190]],QA,10);line([[0,-470],[0,-190]],'#9aa3b5',3)}
  if(o.mojada){c.fillStyle='rgba(120,190,255,.33)';c.fillRect(-150,-480,300,300);const r=rnd(9);for(let i=0;i<16;i++)ell(-100+r()*200,-440+r()*220,7,10,'rgba(200,232,255,.85)',0)}
  c.restore();
  if(o.nieve){path('M-100 -442 C-86 -474 -56 -470 -46 -462 C-62 -446 -84 -448 -100 -442Z','#f4faff',5);path('M100 -442 C86 -474 56 -470 46 -462 C62 -446 84 -448 100 -442Z','#f4faff',5)}
  if(!o.brazoAtras)brazo([-84,-424],izq,o.bI??1,o.mIzq,o.itemI,-1);
  if(!o.derDelante)brazo([84,-424],der,o.bD??-1,o.mDer,o.itemD,1);
  if(!o.capucha)path('M-104 -452 C-130 -480 -112 -520 -80 -516 L80 -516 C112 -520 130 -480 104 -452 C60 -430 -60 -430 -104 -452Z',CHAQ2,7);
  if(o.capa)o.capa();
  // bufanda
  if(!o.sinBufanda){const v=o.viento?Math.sin(t*9)*12:0;path(`M44 -462 C60 -430 ${70+v} -390 ${64+v} -340 L${108+v} -346 C${112+v} -400 104 -440 84 -470Z`,BUF,7);for(let i=0;i<4;i++)line([[68+v+i*11,-340],[68+v+i*11,-324]],BUF,6);path('M-104 -488 C-60 -440 60 -440 104 -488 C112 -462 98 -440 70 -430 C30 -416 -30 -416 -70 -430 C-98 -440 -112 -462 -104 -488Z',BUF,8);path('M-80 -458 C-40 -438 40 -438 80 -458',null,5,BUF2)}
  c.save();c.translate((o.cabX||0),-600+br*.6+(o.cabY||0)+(o.boca||0)*-4);cabeza(o,t);c.restore();
  if(o.derDelante)brazo([84,-424],der,o.bD??-1,o.mDer,o.itemD,1);
  c.restore();
 })}
function vaho(x,y,t,al=1,dir=1,s=1){for(let i=0;i<5;i++){const k=((t*.75+i/5)%1);c.save();c.globalAlpha=al*.33*Math.sin(k*Math.PI);const X=x+dir*k*150*s,Y=y-k*55*s,R=(22+k*70)*s;c.fillStyle=rg(X,Y,R,'rgba(240,248,255,1)','rgba(240,248,255,0)');c.fillRect(X-R,Y-R,2*R,2*R);c.restore()}}
