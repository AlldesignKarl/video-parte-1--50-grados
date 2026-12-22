// Cada plano: (t, d, v) con t segundos desde el inicio, d duración, v={boca,ancho,f(i)} donde f = avance de la locución 0..1
const E={};
const talk=(v,o)=>Object.assign({boca:v.boca,ancho:v.ancho},o);
const FRIO={nieve:1,frost:1,guantes:1,viento:1};
function tiembla(t,a=5){return[wob(t,1.6)*a,wob(t+9,1.9)*a]}
E['1a']=(t,d)=>{const z=1.0+ez(t/d)*.2,[a,b]=tiembla(t,9);cam(z,540+a,900+b-ez(t/d)*20,wob(t)*.006,()=>{bg('calle',calle);letrero(t);
  // semáforo de emergencia: periódicos volando
  for(let i=0;i<3;i++){const k=(t*.55+i*.37)%1;at(-100+k*1400,1250-i*130+Math.sin(t*5+i)*60,.7,t*4+i,()=>{box(-34,-24,68,48,4,'#efe9dc',5);line([[-22,-8],[20,-8]],'#888',4);line([[-22,6],[10,6]],'#888',4)})}});
 rafaga(t,.5);nieve(t,150,1100,420,6,.95,2,.02);nieve(t,26,1700,600,17,.75,6,.018);escarcha(1);
 const k=pop((t-.25)/.4);if(k>0)at(540,1420,k,-.03,()=>txt('DÍA 1',0,0,250,'#fff',.09))};
E['1b']=(t,d,v)=>{const [a,b]=tiembla(t,7),e=pop(t/.45),apunta=v.f>.18&&v.f<.6;cam(1.04+t*.008,540+a,960+b,wob(t)*.005,()=>{cam(1.12,560,900,0,()=>{bg('calle',calle,3);letrero(t)});rafaga(t,.35,5);
  const q=ez((v.f-.16)/.07)*(1-ez((v.f-.56)/.07)),m=ez((v.f-.62)/.07);
  hombre(talk(v,{x:470,y:2010+(1-e)*900,s:1.72,...FRIO,look:lerp(.12,.55,q),inclina:Math.sin(t*2.4)*.03+q*.05,humor:v.f<.6?'preocupado':'serio',cabY:Math.sin(t*5)*2,
   izq:[-150,-250],der:q>.02?[lerp(130,190,q),lerp(-260,-560,q)]:[lerp(130,120,m),lerp(-260,-390+Math.sin(t*7)*14,m)],mDer:q>.4?'dedo':m>.4?'palma':'puno',bD:q>.02?1:-1,derDelante:1}),t);vaho(560,900,t,.4+v.boca,1,1.5)});
 nieve(t,110,1000,420,7,.9,2,.02);nieve(t,14,1700,600,20,.6,6,.018);escarcha(1)};
E['1c']=(t,d,v)=>{const [a,b]=tiembla(t,7);cam(1+ez(t/d)*.1,540+a,960+b,wob(t)*.006,()=>{cam(1.5,430,860,0,()=>bg('calle',calle,7));rafaga(t,.4,6,-1);
  hombre(talk(v,{x:540,y:2650,s:2.75,...FRIO,look:v.f>.93?.8:Math.sin(t)*.08,inclina:-.04+Math.sin(t*3)*.03,humor:'enfado',izq:[-140,-240],der:[120,-420+Math.sin(t*8)*12*(v.boca>.1?1:0)],mDer:'dedo',ojos:1.05,derDelante:0}),t);vaho(640,1190,t,.4+v.boca,1,2)});
 nieve(t,90,-1100,420,8,.9,3,.02);nieve(t,14,-1700,600,24,.6,7,.018);escarcha(1)};
E['2a']=(t,d,v)=>{const L=ez(t/.85),x=lerp(-330,430,L),and=t<.85,senal=ez((v.f-.3)/.08);cam(1.03+ez(t/d)*.06,540+wob(t)*3,960+ez(t/d)*30,0,()=>{bg('cocina',cocina);ventanaVida(600,250,400,440,t);
  hombre(talk(v,{x,y:1960,s:1.6,nieve:1,abierta:1,paso:and?t*13:null,look:.25,inclina:and?.06:Math.sin(t*2.3)*.03,lean:and?.07:0,humor:'serio',izq:[-130,-250],der:[lerp(140,205,senal),lerp(-240,-330-Math.sin(t*6)*10,senal)],mDer:'palma',bD:-1,derDelante:1}),t);
  // encimera delante y recipientes que van apareciendo
  box(-20,1400,1120,56,6,'#f0e8dc',8);c.fillStyle=lg(0,1456,0,1920,'#4f7f86','#35595f');c.fillRect(-20,1460,1140,480);
  [[.33,'b'],[.47,'g'],[.62,'o'],[.72,'b']].forEach(([f,k],i)=>{const p=pop((v.f-f)/.05);if(p<=0)return;const X=660+i*110;at(X,1402,[p,p],0,()=>{k==='g'?garrafa(0,0,.62,.02):k==='b'?(path('M-34 0 L-36 -160 C-36 -190 -14 -196 -14 -216 L14 -216 C14 -196 36 -190 36 -160 L34 0Z','rgba(200,232,250,.6)',7),box(-18,-238,36,26,5,'#2f7fd0',6)):(box(-62,-110,124,110,14,'#e2702c',7),box(-70,-126,140,24,8,'#f08a45',7))})})});vinetas('rgba(40,15,0,.45)')};
E['2b']=(t,d,v)=>{const s=v.f<.52?0:1;if(!s){const k=ez(v.f/.30),cr=v.f>.27,u=cl((v.f-.27)/.25),sh=cr?Math.sin(t*70)*9*(1-u):0;cam(1.05+k*.12+(cr?.06:0),540+sh,900+sh*.6,-.05,()=>{bg('tubo',tuberiaFondo);
   line([[-60,860],[1140,860]],INK,212);line([[-60,860],[1140,860]],'#b87342',190);line([[-60,800],[1140,800]],'#e4a877',22);line([[-60,926],[1140,926]],'#8a4f2a',26);for(const x of[150,930]){box(x-46,742,92,236,14,'#c98a54',8);line([[x-20,752],[x-20,968]],'#edc096',9)}
   c.save();c.globalAlpha=k;for(let i=0;i<26;i++){const x=i*46-20,h=34+(i*53%88);poly([[x-20,962],[x+22,962],[x,962+h*k]],'#d9f0ff',5)}path('M-40 770 C100 730 260 776 420 744 C600 720 760 780 1120 746 L1120 800 C800 830 600 780 400 816 C240 836 100 790 -40 820Z','rgba(235,248,255,.92)',5);c.restore();
   if(cr){path('M430 758 L500 812 L470 856 L560 900 L520 968 L600 962 L640 896 L560 846 L596 800 L520 756Z','#0c1420',7);const r=rnd(6);for(let i=0;i<46;i++){const p=(t*1.7+r())%1,a=-Math.PI*r(),V=300+r()*620,X=535+Math.cos(a)*V*p,Y=850+Math.sin(a)*V*p+760*p*p;ell(X,Y,9*(1-p*.5),13*(1-p*.4),i%4?'#8ed0f6':'#eaf7ff',4)}for(let i=0;i<5;i++)path(`M${535+(i-2)*18} 850 Q${535+(i-2)*130} ${520+Math.abs(i-2)*70+Math.sin(t*30+i)*20} ${535+(i-2)*250} ${900+Math.abs(i-2)*60}`,null,18,'rgba(142,208,246,.85)')}});
   if(cr&&u<.9)at(540,430,pop(u/.18),-.07,()=>txt('¡CRAC!',0,0,190,'#ffd84a',.1));if(u<.1&&cr){c.fillStyle='rgba(255,255,255,.6)';c.fillRect(0,0,W,H)}vinetas()}
  else{const q=cl((v.f-.52)/.42),k=ez(q);cam(1.02+q*.07,540,980,0,()=>{bg('freg',fregadero);for(let i=0;i<2;i++)garrafa(130,1332-i*0,.8-i*.0,.93);garrafa(930,1332,.8,.93);
   if(q<.97){path(`M516 364 L564 364 L${560+Math.sin(t*30)*3} 1100 L${520+Math.sin(t*27)*3} 1100Z`,'#8fd3f6',0);line([[532,366],[530+Math.sin(t*22)*4,1100]],'#e6f7ff',9)}
   garrafa(540,1420,1.55,.06+k*.84,0);for(let i=0;i<9;i++){const p=(t*1.8+i/9)%1;ell(540+Math.sin(i*9)*90,1420-p*(.06+k*.84)*560,7,7,'rgba(255,255,255,.7)',0)}
   at(300,1330,1.9,.0,()=>{miembro([-190,190],[62,-20],150,140,-.4,62,CHAQ);mano([62,-20],-.2,0,'palma')});at(790,1330,1.9,0,()=>{miembro([190,190],[-62,-20],150,140,.4,62,CHAQ);mano([-62,-20],Math.PI+.2,0,'palma',-1)});});vinetas('rgba(40,15,0,.4)')}};
E['2c']=(t,d,v)=>{const k=ez((v.f-.42)/.5);cam(1.04+t*.012,540,960,0,()=>{c.fillStyle=lg(0,0,0,H,'#e8cda3','#c99f6d');c.fillRect(0,0,W,H);for(let i=0;i<7;i++)line([[i*180,0],[i*180,1400]],'rgba(120,70,30,.10)',60);radiador(60,560,.72);
   for(let i=0;i<4;i++){const p=(t*.45+i/4)%1;c.save();c.globalAlpha=.6*Math.sin(p*Math.PI);path(`M${120+i*110} ${540-p*200} q24 -34 0 -68 q-24 -34 0 -68`,null,13,'#ff8f3f');c.restore()}
   line([[930,-20],[930,1940]],INK,112);line([[930,-20],[930,1940]],'#b87342',92);line([[906,-20],[906,1940]],'#e4a877',14);
   const y1=lerp(1290,420,k);if(k>.01){box(852,y1,156,1300-y1+30,24,'#79818f',8);for(let y=1290;y>y1+30;y-=74)line([[858,y],[1002,y-26]],'#f2c230',15);box(880,y1+14,16,1300-y1,8,'rgba(255,255,255,.22)',0)}
   const hy=(y1-1960)/1.62;hombre(talk(v,{x:470,y:1960,s:1.62,abierta:1,look:v.f<.4?0:.3,inclina:Math.sin(t*2.2)*.03,humor:'calma',izq:v.f<.4?[-130,-330+Math.sin(t*6)*10]:[-150,-250],mIzq:'palma',der:v.f<.4?[150,-250]:[250,cl(hy+30,-640,-330)],mDer:'palma',bD:-1,derDelante:1}),t);
 });vinetas('rgba(40,15,0,.42)')};
E['2d']=(t,d,v)=>{const e=pop((t-.15)/.5);cam(1.04+t*.01,540,960,0,()=>{bg('salon',salon,4);ventanaVida(250,170,600,620,t);radiador(250,980,1);const vib=v.f<.35?Math.sin(t*60)*7:0;
   at(540+vib,1060+(1-e)*1200,1.0,-.05+Math.sin(t*1.7)*.012,()=>{at(-20,470,2.6,0,()=>{miembro([190,420],[44,-50],260,250,.25,70,CHAQ)});ell(90,330,150,130,PIEL,9);
    box(-270,-520,540,980,66,'#1a1c24',10);box(-240,-486,480,912,44,lg(0,-486,0,426,'#b51f2e','#5f0f1c'),5);box(-70,-470,140,26,13,'#0b0c10',0);
    const p=1+Math.sin(t*8)*.05;at(0,-275,p,0,()=>{poly([[0,-120],[128,96],[-128,96]],'#ffd23c',10);box(-13,-46,26,82,12,INK,0);ell(0,64,15,15,INK,0)});
    txt('AVISO ROJO',0,-110,66,'#fff',0);txt('FRÍO EXTREMO',0,-42,54,'#ffd23c',0);
    [['Quédate en casa',.42],['Protege las tuberías',.55],['Sigue los avisos oficiales',.68]].forEach(([s,f],i)=>{const q=pop((v.f-f+.12)/.06);if(q>0)at(0,58+i*104,q,0,()=>{box(-214,-42,428,84,20,'rgba(255,255,255,.94)',0);ell(-178,0,20,20,'#2ea866',0);line([[-187,1],[-180,8],[-168,-8]],'#fff',6);txt(s,-146,2,28,'#1b1d26',0,'left',800)})});
    for(const y of[90,190,290])at(-262,y+30,1,0,()=>box(-34,-34,78,62,30,PIEL,8))})});vinetas('rgba(40,15,0,.45)')};
E.ext=(t,sx=0)=>{cieloTormenta()};
function exterior(t,scroll,z=1){bg('cielo',()=>{cieloTormenta()});
 const capa=(par,y,hs,cols,sem,s)=>{const r=rnd(sem),paso=360*s,off=((scroll*par)%(paso*8)+paso*8)%(paso*8);for(let i=0;i<8;i++){const h=hs*(.75+r()*.5),k=cols[i%cols.length];const lit=[...Array(24)].map(()=>r()<.32);let x=i*paso-off;if(x<-paso-20)x+=paso*8;if(x>W+20)continue;box(x,y-h,paso-6,h+30,4,k,s>.8?7:4);for(let a=0;a<3;a++)for(let b=0;b<Math.min(7,Math.floor(h/150/s));b++){box(x+40*s+a*104*s,y-h+60*s+b*150*s,64*s,92*s,4,lit[a+b*3]?'#ffcf7a':'#2f3f6a',s>.8?6:3);line([[x+34*s+a*104*s,y-h+156*s+b*150*s],[x+110*s+a*104*s,y-h+156*s+b*150*s]],'#f3f9ff',9*s)}path(`M${x-8} ${y-h+14} C${x+paso*.2} ${y-h-34*s} ${x+paso*.4} ${y-h-8} ${x+paso*.6} ${y-h-24*s} C${x+paso*.8} ${y-h-36*s} ${x+paso} ${y-h-14} ${x+paso+2} ${y-h+14}Z`,'#f6fbff',s>.8?6:4)}};
 capa(.2,1250,560,['#8197c4','#7389ba','#8ea3cc'],31,.55);c.fillStyle='rgba(175,200,235,.45)';c.fillRect(0,0,W,1300);capa(.5,1390,980,['#a5796c','#7c87ad','#b0926f','#867694'],33,1);
 c.fillStyle=lg(0,1370,0,1920,'#dbe8f8','#f5faff','#c9dbf2');c.beginPath();c.moveTo(0,1920);for(let x=0;x<=W;x+=30)c.lineTo(x,1392+Math.sin((x+scroll)*.008)*16+Math.sin((x+scroll)*.021)*7);c.lineTo(W,1920);c.closePath();c.fill();c.lineWidth=5;c.strokeStyle='#9db4d8';c.stroke()}
function cocheLado(x,y,s){at(x,y,s,0,()=>{ell(0,12,390,30,'rgba(40,60,110,.3)',0);path('M-380 -30 L-384 -130 C-380 -164 -330 -172 -250 -182 L-150 -290 C-130 -308 120 -308 146 -290 L230 -184 C320 -176 378 -160 380 -120 L382 -30Z','#3f6fb0',10);path('M-214 -182 L-134 -272 L-16 -272 L-16 -182Z','#b9d6f0',8);path('M14 -182 L14 -272 L118 -272 L190 -182Z','#b9d6f0',8);line([[-150,-200],[-90,-258]],'rgba(255,255,255,.8)',12);line([[0,-178],[0,-40]],INK,6);box(-70,-150,48,14,7,'#dfe8f2',5);ell(356,-120,20,24,'#ffe9ae',6);
 for(const X of[-236,232]){ell(X,-26,72,72,'#1c1e26',9);ell(X,-26,36,36,'#aeb9c8',7)}
 path('M-164 -288 C-176 -346 -90 -372 -10 -364 C80 -376 170 -346 156 -286 C110 -272 80 -292 30 -280 C-20 -268 -60 -292 -100 -280 C-130 -274 -150 -278 -164 -288Z','#f6fbff',8);path('M-392 -140 C-396 -190 -330 -206 -250 -204 C-236 -186 -290 -166 -330 -160Z','#f6fbff',7);path('M226 -204 C310 -210 392 -186 392 -140 C340 -150 280 -160 226 -180Z','#f6fbff',7);
 for(let i=0;i<15;i++){const X=-350+i*50;if(Math.abs(X+236)<76||Math.abs(X-232)<76)continue;poly([[X-11,-34],[X+11,-34],[X,-34+30+(i*37%28)]],'#e4f3ff',4)}path('M-430 20 C-420 -40 -330 -50 -290 -20 C-200 -60 -80 -20 20 -40 C120 -60 210 -10 280 -34 C360 -50 430 -30 430 20Z','#eef6ff',7)})}
E['3a']=(t,d,v)=>{const [a,b]=tiembla(t,6),n=ez((v.f-.55)/.1);cam(1.05+t*.015,540+a,960+b,wob(t)*.004,()=>{exterior(t,300);cocheLado(850,1500,.85);rafaga(t,.35,8);
  hombre(talk(v,{x:400,y:2000,s:1.62,...FRIO,capucha:1,look:v.f<.5?.35:.05,inclina:n*Math.sin(t*13)*.07,humor:v.f<.55?'serio':'enfado',izq:[-150,-250],der:v.f<.5?[210,-330]:[225,-440],mDer:v.f<.5?'puno':'palma',oangD:0,angD:v.f<.5?undefined:-1.45,bD:v.f<.5?-1:-1,derDelante:1}),t);vaho(480,960,t,.4+v.boca,1,1.4)});
 nieve(t,120,1000,430,7,.9,2,.02);escarcha(.9);const k=pop((v.f-.62)/.12);if(k>0)at(540,300,k,-.05,()=>txt('¡NO CORRAS!',0,0,138,'#ff4b3e',.11))};
E['3b']=(t,d,v)=>{if(v.f<.36){const sc=t*900;cam(1.05,540+wob(t,2)*8,960+Math.abs(Math.sin(t*15))*10,0,()=>{exterior(t,sc);hombre({x:520+wob(t)*20,y:1640,s:1.15,...FRIO,viento:1,paso:t*15,zancada:120,lean:.17,sudor:1,humor:'susto',boca:.5+.3*Math.sin(t*15),ancho:.6,look:.7,izq:[-110+Math.sin(t*15)*95,-330],der:[110-Math.sin(t*15)*95,-330],bD:-1,bI:-1,brazoAtras:1},t);vaho(700,980,t*1.6,1.2,-1,1.3);
    for(let i=0;i<8;i++){const p=(t*2.2+i/8)%1;ell(470-p*260,1640-Math.sin(p*3)*90,16*(1-p)+4,14*(1-p)+4,'#fff',4,'#a9bfe0')}});nieve(t,90,-1400,400,7,.9,2,.02);
    const k=pop((v.f-.17)/.05);if(k>0)at(540,560,k,-.06,()=>{line([[-150,-150],[150,150]],INK,86);line([[150,-150],[-150,150]],INK,86);line([[-150,-150],[150,150]],'#ff3b30',58);line([[150,-150],[-150,150]],'#ff3b30',58)})}
  else if(v.f<.68){const k=ez((v.f-.36)/.25);const sh=Math.sin(t*55)*5;cam(1.04+k*.08,540,960,0,()=>{exterior(t,900);rafaga(t,.4,9,-1);hombre({x:540+sh,y:2060,s:1.8,nieve:1,frost:1,guantes:1,viento:1,mojada:1,frio:1,humor:'preocupado',boca:.18+.12*Math.sin(t*50),ancho:1,inclina:sh*.004,izq:[70,-330],der:[-70,-300],bI:-1,bD:1,derDelante:1,sinBufanda:0},t);vaho(560,980,t,.8,1,1.5)});c.fillStyle=`rgba(40,110,230,${.26*k})`;c.fillRect(0,0,W,H);nieve(t,110,-1000,430,7,.9,2,.02);escarcha(1);
    // termómetro corporal cayendo
    at(930,760,1,0,()=>{box(-38,-300,76,470,38,'#fff',9);ell(0,190,66,66,'#fff',9);const y=lerp(-230,110,k);c.fillStyle=k>.5?'#3a8bea':'#ff4b3e';c.fillRect(-16,y,32,190-y);ell(0,190,46,46,c.fillStyle,0);for(let i=0;i<7;i++)line([[20,-240+i*56],[34,-240+i*56]],INK,5)})}
  else{const u=t,sc=1200+t*150;cam(1.06,540+wob(t)*3,980,0,()=>{exterior(t,sc);hombre({x:500,y:1650,s:1.2,...FRIO,capucha:1,bufandaArriba:1,paso:t*4.6,zancada:58,lean:.05,humor:'serio',look:.7,izq:[-120,-260],der:[190,-590+Math.sin(t*3)*12],mDer:'palma',angD:-1.2,brazoAtras:1,bD:-1,derDelante:1},t);
    path('M-40 1640 C200 1604 380 1650 560 1618 C760 1594 900 1650 1120 1610 L1120 1960 L-40 1960Z','#f3f8ff',5,'#9db4d8')});rafaga(t,.35,8,-1);nieve(t,130,-1100,430,7,.9,2,.02);nieve(t,14,-1700,600,20,.6,6,.018);escarcha(.8);
    const k=pop((v.f-.72)/.05);if(k>0)at(540,360,k,0,()=>{ell(0,0,96,96,'#2ea866',11);line([[-44,4],[-12,38],[48,-34]],'#fff',26)})}};
E['3c']=(t,d,v)=>{const [a,b]=tiembla(t,5),fin=v.f>.93;cam(1.03+t*.01,540+a,960+b,0,()=>{exterior(t,500);cocheLado(880,1480,.8);rafaga(t,.3,8);
  const cub=ez((v.f-.80)/.08);hombre(talk(v,{x:430,y:1960,s:1.5,...FRIO,capucha:1,look:.15,inclina:Math.sin(t*2.4)*.03,humor:'serio',bufandaArriba:cub>.6,izq:cub>.05?[lerp(-150,-90,cub),lerp(-300,-500,cub)]:[-150,-300],der:cub>.05?[lerp(170,90,cub),lerp(-330,-500,cub)]:[175,-340+Math.sin(t*6)*10],mDer:cub>.05?'puno':'palma',mIzq:'puno',derDelante:1,bD:-1}),t);vaho(520,960,t,.3+v.boca,1,1.3)});
 nieve(t,110,1000,430,7,.9,2,.02);escarcha(.8);
 [['CAPAS',.10,0],['GUANTES',.42,1],['BOTAS',.53,2],['PIEL CUBIERTA',.68,3]].forEach(([s,f,i])=>{const k=pop((v.f-f)/.05);if(k>0){const w=i==3?470:350;at(i==3?770:830,250+i*132,k,0,()=>{box(-w/2,-54,w,108,26,'rgba(20,24,38,.92)',7,'#fff');ell(-w/2+52,0,28,28,'#2ea866',0);line([[-w/2+39,1],[-w/2+49,12],[-w/2+67,-11]],'#fff',8);txt(s,-w/2+94,3,i==3?42:46,'#fff',0,'left')})}})};
function manta(x,y,w,h,k){box(x,y,w,h,h*.48,k,8);line([[x+w-h*.7,y+h*.5],[x+22,y+h*.5]],'rgba(0,0,0,.22)',6)}
E['4a']=(t,d,v)=>{const L=ez(t/.9),and=t<.9;cam(1.04+ez(t/d)*.06,540,970,0,()=>{bg('dorm',dormitorio);ventanaVida(590,240,380,480,t,60,1);lampara(960,1296,1);
  const bob=and?Math.abs(Math.sin(t*12))*8:0;hombre(talk(v,{x:lerp(170,500,L),y:1950,s:1.58,nieve:.0,abierta:1,paso:and?t*12:null,look:.1,inclina:Math.sin(t*2.3)*.03,humor:'serio',izq:[-120,-360],der:[120,-360],mIzq:'palma',mDer:'palma',bI:1,bD:-1,derDelante:1}),t);
  const X=lerp(170,500,L);[['#d8574a',0],['#3f7fa8',1],['#e9b35c',2]].forEach(([k,i])=>manta(X-215+i*14,1410-i*66-bob+(v.boca*4),430-i*28,74,k));for(const s of[-1,1])at(X+s*196,1430-bob,1.45,s>0?Math.PI:0,()=>mano([-8,0],0,0,'palma',s))});c.fillStyle='rgba(20,20,70,.10)';c.fillRect(0,0,W,H);vinetas()};
E['4b']=(t,d,v)=>{const cie=ez(v.f/.3),to=ez((v.f-.48)/.35);cam(1.1+t*.02,540+Math.sin(t*40)*4*(1-cie),930,0,()=>{c.fillStyle=lg(0,0,0,H,'#46507e','#77759f');c.fillRect(0,0,W,H);ventana(140,220,800,900,1);ventanaVida(140,220,800,900,t,110,1);
   // hoja que se cierra
   const g=(1-cie)*170;if(g>2){c.fillStyle='#0f1838';c.fillRect(540-g,232,g*2,876);c.save();c.beginPath();c.rect(540-g,232,g*2,876);c.clip();nieve(t,90,500,900,10,1,8,.02);c.restore();box(540-g-22,220,30,900,4,'#e9e4da',7);box(540+g-8,220,30,900,4,'#e9e4da',7);for(let i=0;i<8;i++){const p=(t*1.6+i/8)%1;c.save();c.globalAlpha=.7*(1-p)*(1-cie);path(`M540 ${380+i*90} q${120+p*120} -50 ${240+p*330} 0`,null,10,'#e6f3ff');c.restore()}}
   at(566,690,1,lerp(-1.4,0,cie),()=>{box(-13,-16,26,120,12,'#cfd4dc',7)});
   box(70,1130,940,70,8,'#f1ebe0',9);
   const fr=1-to;for(let i=0;i<7;i++){const p=(t*1.3+i/7)%1;c.save();c.globalAlpha=.8*fr*Math.sin(p*3.1);path(`M${190+i*115} 1150 q-26 ${50+p*60} 0 ${100+p*120}`,null,10,'#dff1ff');c.restore()}
   if(to>0){const w=780*to;box(150,1070,w,86,42,'#e2702c',9);for(let x=190;x<150+w-30;x+=62)line([[x,1082],[x+14,1144]],'#b9531a',8);at(150+w,1118,1,0,()=>{ell(0,0,30,43,'#f08a45',8);ell(0,0,13,20,null,6)})}
   const hx=cie<1?620:150+780*to-70,hy=cie<1?770:1060;at(hx,hy,2.3,0,()=>{miembro([230,600],[6,20],330,330,.3,62,CHAQ);mano([6,20],-2.1,0,'palma')})});vinetas()};
function lata(x,y,s,k){at(x,y,s,0,()=>{path('M-54 -128 L-54 0 C-54 24 54 24 54 0 L54 -128Z','#cdd5de',7);path('M-54 -104 L-54 -20 C-54 2 54 2 54 -20 L54 -104 C54 -84 -54 -84 -54 -104Z',k,6);ell(0,-128,54,17,'#e9eef4',7);ell(0,-128,36,10,null,4);ell(0,-48,19,17,'#fff',4)})}
E['4c']=(t,d,v)=>{const lin=v.f>.72,p=f=>pop((v.f-f)/.05);cam(1.07+t*.012,540,1010,0,()=>{bg('rincon',rincon);
   hombre({x:540,y:1440,s:1.42,abierta:1,humor:'calma',look:Math.sin(t*1.8)*.4,lookY:.5,inclina:Math.sin(t*2)*.05,boca:0,izq:[-150,-250+Math.sin(t*6)*16],der:[150,-250-Math.sin(t*6)*16],mIzq:'palma',mDer:'palma'},t);
   path('M130 1190 C300 1130 780 1130 950 1190 L990 1420 C760 1470 320 1470 90 1420Z','#7a4a8c',9);path('M150 1236 C320 1190 760 1190 932 1236',null,8,'#a974bd');
   garrafa(130,1250,.62,.93);garrafa(955,1250,.62,.93);
   at(300,1420,p(.02),0,()=>{manta(-190,-76,380,76,'#3f7fa8');manta(-176,-146,352,72,'#d8574a');manta(-162,-212,324,70,'#e9b35c')});
   at(690,1400,p(.24),0,()=>{lata(-90,0,1,'#c43d3d');lata(40,0,1,'#3f8f5b');lata(170,0,1,'#d59a2c');lata(-26,-128,1,'#3f7fa8')});
   const l=p(.72);if(l>0){c.save();c.globalAlpha=.85*cl(l);c.globalCompositeOperation='lighter';const g=lg(420,0,1080,0,'rgba(255,236,160,.75)','rgba(255,236,160,0)');poly([[420,1558],[1140,1400],[1140,1740],[420,1602]],g,0);c.restore();at(300,1580,l,0,()=>{box(-150,-34,200,68,14,'#e2702c',8);path('M50 -36 L112 -60 L112 60 L50 36Z','#33363f',8);ell(112,0,16,56,'#fff3b8',6);box(-70,-46,44,16,6,'#15161d',5)})}
   const r=p(.88);if(r>0)at(800,1650,r,Math.sin(t*30)*.012,()=>{line([[110,-150],[190,-300]],INK,14);line([[110,-150],[190,-300]],'#c6ced8',6);box(-170,-150,340,190,22,'#a6483a',9);ell(-80,-54,62,62,'#2a2c35',7);for(let i=-2;i<3;i++)line([[-80+i*20,-88+Math.abs(i)*8],[-80+i*20,-20-Math.abs(i)*8]],'#70778a',6);box(10,-124,136,50,8,'#ffe3a0',6);line([[60+Math.sin(t)*30,-122],[60+Math.sin(t)*30,-78]],'#d22',6);ell(46,-20,22,22,'#e9d9b0',6);ell(112,-20,22,22,'#e9d9b0',6);for(let i=1;i<4;i++){c.save();c.globalAlpha=1-((t*1.4+i/3)%1);const R=40+((t*1.4+i/3)%1)*90;c.beginPath();c.arc(190,-300,R,-2.2,-.6);c.lineWidth=9;c.strokeStyle='#fff';c.stroke();c.restore()}})});
 if(lin)glow(780,1560,520,'rgba(255,225,140,.28)');vinetas()};
function interiorNoche(t,z,x,y,blur){cam(z,x,y,0,()=>{bg('salonN',salonNoche,blur);if(!blur)ventanaVida(250,170,600,620,t,90,1);else ventanaVida(250,170,600,620,t,90,1)})}
function salonNoche(){salon();ventana(250,170,600,620,1);c.fillStyle='rgba(14,18,60,.50)';c.fillRect(0,0,W,H);glow(960,1100,620,'rgba(255,170,80,.42)')}
E['5a']=(t,d)=>{const g=Math.max(0,Math.sin(t*3.1))*6;cam(1.0+ez(t/d)*.13,540+Math.sin(t*47)*g*.6,900,0,()=>{interiorNoche(t,1.25,550,860,0);
   c.save();const h=ez(t/d);path(`M184 ${880-h*46} C300 ${820-h*70} 420 ${880-h*50} 540 ${836-h*66} C680 ${800-h*60} 800 ${880-h*60} 926 ${846-h*56} L926 905 L184 905Z`,'#eef5ff',5,'#a9bfe0');c.restore();
   hombre({x:560,y:2120,s:1.75,espalda:1,inclina:Math.sin(t*1.2)*.02,abierta:0,izq:[-140,-240],der:[140,-240]},t)});rafaga(t,.12,8);vinetas('rgba(3,5,25,.75)')};
E['5b']=(t,d,v)=>{const g=ez((t-.1)/.55);cam(1.0+t*.022,540,940,0,()=>{interiorNoche(t,1.3,620,790,2);
   hombre(talk(v,{x:500,y:2080,s:1.85,look:lerp(1,v.f>.5&&v.f<.62?-.5:.05,g),inclina:lerp(.08,Math.sin(t*1.9)*.03,g),humor:'preocupado',izq:[-140,-240],der:v.f>.45?[110,-380+Math.sin(t*4)*8]:[140,-240],mDer:'palma',angD:v.f>.45?-1.0:undefined,derDelante:1}),t)});
 c.fillStyle=lg(0,0,1080,0,'rgba(50,90,200,.20)','rgba(255,150,60,.13)');c.fillRect(0,0,W,H);vinetas('rgba(3,5,25,.7)')};
E['5c']=(t,d,v,fin)=>{const k=ez(t/d);cam(1+k*.38,540,lerp(960,985,k),Math.sin(t*.7)*.006,()=>{interiorNoche(t,1.7,640,640,5);
   hombre(talk(v,{x:540,y:2560,s:2.6,look:0,inclina:Math.sin(t*1.5)*.02,humor:'preocupado',ojos:1+k*.12,izq:[-140,-240],der:[140,-240],guino:v.f>=1?1:undefined}),t)});
 c.fillStyle=lg(0,0,1080,0,'rgba(50,90,200,.24)','rgba(255,150,60,.10)');c.fillRect(0,0,W,H);escarcha(k*1.1);vinetas(`rgba(3,5,25,${.6+k*.3})`);
 if(fin>0){c.fillStyle=`rgba(6,9,26,${.80*ez(fin/.6)})`;c.fillRect(0,0,W,H);nieve(t,70,500,330,6,.6*ez(fin/.6),2,0);
  const a=pop((fin-.35)/.35);if(a>0)at(540,590,a,-.02,()=>{txt('DÍA 1',0,-92,220,'#fff',.09);txt('COMPLETADO',0,92,122,'#7ddcff',.1)});
  const b=pop((fin-1.1)/.35);if(b>0)at(540,930,b,0,()=>{txt('¿SOBREVIVIRÁS',0,-50,96,'#fff',.1);txt('LOS 29 RESTANTES?',0,60,88,'#ffd84a',.1)});
  for(let i=0;i<30;i++){const q=pop((fin-1.6-i*.025)/.2);if(q>0)at(180+(i%10)*80,1150+(i/10|0)*82,q,0,()=>{box(-32,-32,64,64,14,i?'rgba(255,255,255,.10)':'#ff4b3e',5,i?'rgba(255,255,255,.45)':'#fff');txt(i+1,0,3,28,i?'rgba(255,255,255,.7)':'#fff',0)})}}};
// ---- fotograma final
let TL;
function subtitulos(T){for(const s of TL.subs)if(T>=s.a&&T<s.b){const k=pop((T-s.a)/.14);c.save();c.translate(540,s.id==='4c'?1745:1500);c.scale(.8+.2*k,.8+.2*k);const S=s.w.reduce((a,w)=>a+w.t.length+1,0)>19?78:88;c.font=`900 ${S}px Inter`;const sp=S*.27,ws=s.w.map(w=>c.measureText(w.t).width),tot=ws.reduce((a,b)=>a+b,0)+sp*(ws.length-1);let x=-tot/2;s.w.forEach((w,i)=>{const on=T>=w.a&&T<w.b;txt(w.t,x,0,S,on?(s.col||'#ffd84a'):'#fff',.11,'left');x+=ws[i]+sp});c.restore();break}}
function dibuja(n){const T=n/TL.fps;let p=TL.planos.at(-1);for(const q of TL.planos)if(T<q.T+q.d){p=q;break}
 const t=T-p.T,i=Math.max(0,Math.round((t-p.off)*TL.fps)),v={boca:p.env?.[i]?.[0]||0,ancho:p.env?.[i]?.[1]??.5,f:p.voz?(t-p.off)/p.voz:t/p.d};
 c=document.getElementById('v').getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,W,H);c.save();E[p.id](t,p.dv||p.d,v,p.fin?t-(p.d-p.fin):0);c.restore();subtitulos(T);if(n<3){}}
