// Escenarios
const PJ=(X,Y,Z,hy=830,cy=2.1,f=900)=>[540+X*f/Z,hy-(Y-cy)*f/Z];
function cieloTormenta(){c.fillStyle=lg(0,0,0,1000,'#1c2b57','#3b5792','#7f9fce','#c3d6ee');c.fillRect(0,0,W,H);const r=rnd(21);for(let i=0;i<16;i++){const x=r()*W,y=r()*620,R=130+r()*240;c.fillStyle=rg(0,0,1,'rgba(20,30,66,.34)','rgba(20,30,66,0)');c.save();c.translate(x,y);c.scale(R*1.8,R*.5);c.beginPath();c.arc(0,0,1,0,7);c.fillStyle=rg(0,0,1,'rgba(20,30,66,.36)','rgba(20,30,66,0)');c.fill();c.restore()}}
function fachada(lado,z0,z1,alt,col,sem){const X=lado*7,r=rnd(sem),q=(z,y,xx=X)=>PJ(xx,y,z);const osc=cl((z0-4)/60);
 poly([q(z0,0),q(z0,alt),q(z1,alt),q(z1,0)],col,6);
 const n=Math.max(2,Math.round((z1-z0)/3)),pis=Math.floor((alt-4)/3.1);
 // bajos comerciales
 for(let i=0;i<n;i++){const a=z0+(z1-z0)*(i+.12)/n,b=z0+(z1-z0)*(i+.88)/n;poly([q(a,.2),q(a,2.9),q(b,2.9),q(b,.2)],i%2?'#26324d':'#4b5874',4);for(let k=1;k<6;k++)line([q(a,.2+k*.45),q(b,.2+k*.45)],'rgba(255,255,255,.12)',2);poly([q(a,3),q(a,3.35),q(b,3.35),q(b,3)],'#eef5ff',3)}
 for(let p=0;p<pis;p++)for(let i=0;i<n;i++){const y=4.3+p*3.1,a=z0+(z1-z0)*(i+.24)/n,b=z0+(z1-z0)*(i+.76)/n,luz=r()<.36;
  poly([q(a,y),q(a,y+1.9),q(b,y+1.9),q(b,y)],luz?'#ffcf7a':'#2b3a62',4);const m=(a+b)/2;line([q(m,y),q(m,y+1.9)],INK,3);if(!luz)poly([q(a,y+.9),q(a,y+1.9),q(m,y+1.9)],'rgba(190,215,255,.25)',0);
  const Xb=X-lado*.7;if((i+p)%2==0){poly([q(a,y-.1),q(a,y-.1,Xb),q(b,y-.1,Xb),q(b,y-.1)],'#5a6583',3);poly([q(a,y-.1,Xb),q(a,y+.8,Xb),q(b,y+.8,Xb),q(b,y-.1,Xb)],'rgba(45,55,85,.75)',3);line([q(a,y+.85,Xb),q(b,y+.85,Xb)],'#f3f9ff',Math.max(3,240/a));
   for(let k=0;k<5;k++){const zz=lerp(a,b,(k+.5)/5),s=q(zz,y-.1,Xb),e=q(zz,y-.35-r()*.5,Xb),w=60/zz;poly([[s[0]-w,s[1]],[s[0]+w,s[1]],e],'#dff0ff',2)}}else line([q(a,y-.05),q(b,y-.05)],'#f3f9ff',Math.max(3,200/a))}
 poly([q(z0,alt-.1,X-lado*.4),q(z0,alt+.6,X-lado*.4),q(z1,alt+.6,X-lado*.4),q(z1,alt-.1,X-lado*.4)],'#f4faff',5);
 // niebla por distancia
 c.save();c.globalAlpha=osc*.75;poly([q(z0,0),q(z0,alt+.6),q(z1,alt+.6),q(z1,0)],'#a9c1e2',0);c.restore()}
function cocheTras(x,y,s,col){at(x,y,s,0,()=>{ell(0,6,190,24,'rgba(40,60,110,.35)',0);path('M-160 0 L-165 -92 C-160 -118 -132 -124 -122 -128 L-96 -206 C-88 -222 88 -222 96 -206 L122 -128 C132 -124 160 -118 165 -92 L160 0Z',col,8);path('M-104 -132 L-82 -196 L82 -196 L104 -132Z','#a8c6e8',6);line([[-60,-140],[-30,-190]],'rgba(255,255,255,.7)',9);box(-152,-100,48,30,8,'#a83240',6);box(104,-100,48,30,8,'#a83240',6);box(-46,-72,92,26,5,'#dfe5ee',5);
 path('M-128 -196 C-140 -250 -60 -268 0 -262 C70 -270 140 -246 126 -194 C90 -186 70 -200 40 -190 C10 -182 -30 -200 -60 -190 C-90 -184 -110 -188 -128 -196Z','#f6fbff',7);
 path('M-180 10 C-190 -40 -130 -34 -100 -30 C-50 -50 40 -44 90 -30 C140 -40 190 -36 182 10Z','#eaf3ff',7);for(let i=0;i<9;i++){const X=-140+i*34;poly([[X-7,-122],[X+7,-122],[X,-92-(i*37%26)]],'#e4f3ff',3)}
 poly([[-122,-128],[122,-128],[126,-118],[-126,-118]],'#f6fbff',4)})}
function farola(z,lado){const X=lado*4.6,a=PJ(X,0,z),b=PJ(X,6,z),d=PJ(X-lado*1.3,6.25,z),w=90/z;line([a,b,d],INK,w+7);line([a,b,d],'#4c5a7c',w);line([[b[0],b[1]-w],[d[0],d[1]-w]],'#fff',w*.9);glow(d[0],d[1]+20,900/z,'rgba(255,214,140,.75)');ell(d[0],d[1]+w*.6,w*1.6,w,'#fff0c4',4)}
function calle(){cieloTormenta();
 const r=rnd(8);for(let i=0;i<24;i++){const x=300+i*21,h=70+r()*190;box(x,832-h,26+r()*22,h+20,2,'#8ea9d2',0);if(r()<.5)box(x+7,842-h,5,7,1,'#ffdf9c',0)}
 for(const [z0,z1,a,b,c1,c2,s]of[[46,66,19,17,'#8598bd','#7d90b8',1],[31,45,24,15,'#a08c94','#8f9dbb',2],[21,30,17,22,'#8a93b0','#b39a86',3],[13,20,22,18,'#b0917c','#7f8fb4',4],[4.2,12.4,20,24,'#8c7f96','#a5886f',5]]){fachada(-1,z0,z1,a,c1,s);fachada(1,z0,z1,b,c2,s+20)}
 poly([PJ(-7,0,80),PJ(7,0,80),PJ(7,0,2),PJ(-7,0,2)],lg(0,840,0,1900,'#bcd0ec','#e4eefb','#f6faff','#dfeafa'),0);c.fillStyle=lg(0,1200,0,1920,'#eef5ff','#cfdff5');poly([[0,1250],[1080,1250],[1080,1920],[0,1920]],c.fillStyle,0);
 for(const l of[-1,1])path(`M${540+l*30} 860 C${540+l*300} 960 ${540+l*380} 1120 ${540+l*760} 1500 L${540+l*760} 1030 C${540+l*300} 930 ${540+l*200} 880 ${540+l*30} 850Z`,'#fbfdff',5,'#9db4d8');
 for(const X of[-1.2,1.2]){const p=[];for(let z=60;z>2;z*=.86)p.push(PJ(X+Math.sin(z)*.08,0,z));line(p,'rgba(120,150,205,.45)',9)}
 for(let i=0;i<22;i++){const z=3+r()*24,p=PJ((r()-.5)*9,0,z);ell(p[0],p[1],420/z,40/z,'rgba(140,170,220,.28)',0)}
 farola(34,-1);farola(24,1);farola(15,-1);
 for(const [X,z,k]of[[-4.7,30,'#6d7ea4'],[4.7,26,'#7a6a78'],[-4.6,19,'#4c6fa8'],[4.6,15.5,'#a84848'],[-4.4,11,'#d0a24a']]){const p=PJ(X,0,z);cocheTras(p[0],p[1],4.6/z,k)}
 // farmacia con termómetro
 at(LET[0],LET[1],1,0,()=>{line([[110,-60],[330,-60]],INK,18);line([[110,-60],[330,-60]],'#4c5a7c',8);box(-120,-120,236,196,18,'#10231d',9);box(-104,-104,204,164,10,'#081510',4,'#2c5a48');path('M-22 -100 h40 v26 h26 v36 h-26 v26 h-40 v-26 h-26 v-36 h26Z','#39e08a',4);path('M-128 -118 C-120 -156 -60 -150 -20 -152 C40 -160 118 -156 124 -116 C90 -108 60 -122 20 -112 C-30 -106 -80 -122 -128 -118Z','#f8fcff',6)});
}
const LET=[850,500];
function letrero(t){const x=LET[0]-2,y=LET[1]+46;const on=(t*1.3)%1<.9;glow(x,y-30,210,'rgba(60,255,150,.30)');if(on)txt('-50 °C',x,y+4,50,'#7dffb2',0)}
function ventana(x,y,w,h,noche=0){box(x-26,y-26,w+52,h+52,10,'#e9e4da',8);box(x,y,w,h,4,noche?lg(0,y,0,y+h,'#121d44','#2e4683','#5f7fb8'):lg(0,y,0,y+h,'#4d6ba6','#9db9df','#dbe8f7'),7);
 c.save();c.beginPath();c.rect(x,y,w,h);c.clip();const r=rnd(12);for(let i=0;i<9;i++){const bw=w*.16,bx=x+i*w*.13-10,bh=h*(.25+r()*.35);box(bx,y+h-bh,bw,bh,2,noche?'#1c2a56':'#7189b6',4,noche?'#10183a':'#4b608f');for(let a=0;a<3;a++)for(let b=0;b<5;b++)if(r()<.4)box(bx+10+a*bw*.28,y+h-bh+14+b*32,bw*.15,14,1,'#ffd58a',0)}
 path(`M${x-10} ${y+h+10} L${x-10} ${y+h-60} C${x+w*.2} ${y+h-96} ${x+w*.4} ${y+h-34} ${x+w*.6} ${y+h-52} C${x+w*.8} ${y+h-84} ${x+w} ${y+h-60} ${x+w+10} ${y+h-70} L${x+w+10} ${y+h+10}Z`,'#f4f9ff',5,'#a9bfe0');c.restore()}
function ventanaVida(x,y,w,h,t,n=70,noche=0){c.save();c.beginPath();c.rect(x+3,y+3,w-6,h-6);c.clip();c.translate(x-100,y-200);nieve(t,n*2.4,900,420,7,.9,4,.022);c.translate(-x+100,-y+200);for(const [ex,ey]of[[x,y],[x+w,y],[x,y+h],[x+w,y+h]]){const R=Math.min(w,h)*.45;c.fillStyle=rg(ex,ey,R,'rgba(235,246,255,.92)','rgba(235,246,255,0)');c.fillRect(ex-R,ey-R,2*R,2*R)}c.restore();line([[x+w/2,y],[x+w/2,y+h]],INK,26);line([[x+w/2,y],[x+w/2,y+h]],'#e9e4da',13);box(x,y,w,h,4,null,7)}
function planta(x,y,s){at(x,y,s,0,()=>{for(const [a,l]of[[-.9,110],[-.5,150],[-.1,170],[.3,155],[.75,115]])at(0,-60,1,a,()=>path(`M0 0 C-34 ${-l*.4} -22 ${-l*.85} 0 ${-l} C22 ${-l*.85} 34 ${-l*.4} 0 0Z`,'#4f8a55',6));path('M-48 -70 L48 -70 L36 6 L-36 6Z','#c0704a',7)})}
function cocina(){c.fillStyle=lg(0,0,0,1300,'#dfb98c','#f0d4aa');c.fillRect(0,0,W,H);
 for(let y=640;y<1120;y+=80)for(let x=-40;x<1120;x+=80)box(x+((y/80)%2)*40,y,78,78,4,(x*7+y*3)%240?'#f3e9d8':'#e3d3b8',3,'#bfa98a');
 ventana(600,250,400,440);
 for(const x of[-60,190]){box(x,120,250,440,8,'#4f7f86',8);box(x+24,146,202,388,6,'#5d9199',5,'#2c5157');box(x+(x<0?196:34),470,14,56,6,'#e9d9b0',4)}
 line([[470,0],[470,150]],INK,8);path('M390 214 C396 130 544 130 550 214Z','#e2702c',8);ell(470,218,34,15,'#fff3c0',5);
 box(-20,1120,1120,46,6,'#f0e8dc',8);c.fillStyle='rgba(80,50,30,.25)';c.fillRect(0,1166,1080,16);
 for(let i=0;i<4;i++){box(-20+i*285,1170,282,800,4,'#4f7f86',8);box(8+i*285,1206,226,700,6,'#5d9199',5,'#2c5157');box(100+i*285,1236,60,14,7,'#e9d9b0',4)}
 // fregadero y grifo
 path('M640 1122 L980 1122 L950 1158 L670 1158Z','#b9c4cc',6);path('M800 1118 L800 960 C800 890 700 890 700 960 L700 990',null,38);path('M800 1118 L800 960 C800 890 700 890 700 960 L700 990',null,22,'#cfd8df');box(774,1090,52,30,6,'#aab5bd',6);
 // tarros
 for(const [x,h,k]of[[60,110,'#e2702c'],[140,86,'#efe2c6'],[212,64,'#b7483e']]){box(x,1120-h,66,h,10,k,6);box(x-4,1108-h,74,20,6,'#8a6642',5)}
 glow(470,230,620,'rgba(255,200,110,.34)')}
function fregadero(){c.fillStyle='#f3e9d8';c.fillRect(0,0,W,H);for(let y=-20;y<1000;y+=140)for(let x=-60;x<1140;x+=140)box(x+((y/140|0)%2)*70,y,137,137,6,(x*3+y)%5?'#f3e9d8':'#e6d8bf',4,'#c4b091');
 path('M720 -20 L720 300 C720 420 540 420 540 330',null,96);path('M720 -20 L720 300 C720 420 540 420 540 330',null,74,'#cbd5dc');path('M700 0 L700 300 C700 370 640 392 600 384',null,14,'#fff');box(486,320,108,46,10,'#aab6bf',9);
 box(-20,1330,1120,60,6,'#efe6d8',9);c.fillStyle=lg(0,1390,0,1920,'#3f6d74','#2f555b');c.fillRect(0,1390,1080,600);line([[0,1392],[1080,1392]],INK,8);glow(200,200,900,'rgba(255,205,130,.22)')}
function garrafa(x,y,s,k,tapa=1,brillo=1){at(x,y,s,0,()=>{const B='M-100 -300 C-110 -340 -60 -372 -36 -386 L-36 -430 L36 -430 L36 -386 C60 -372 110 -340 104 -300 L108 -20 C108 4 -108 4 -104 -20Z';path(B,'rgba(200,232,250,.45)',0);c.save();c.clip(new Path2D(B));const y0=lerp(0,-372,k);c.fillStyle=lg(0,y0,0,0,'#8fd3f6','#4aa5dd');c.fillRect(-130,y0,260,400);ell(0,y0,120,9,'#c8ecfd',0);for(const Y of[-250,-190,-130,-70])path(`M-110 ${Y} Q0 ${Y+18} 110 ${Y}`,null,5,'rgba(30,90,140,.35)');box(-78,-330,22,270,11,'rgba(255,255,255,.6)',0);c.restore();path(B,null,8);if(tapa)box(-44,-458,88,40,8,'#2f7fd0',7);path('M40 -392 C120 -400 140 -330 104 -270',null,20);path('M40 -392 C120 -400 140 -330 104 -270',null,8,'#d7eefb')})}
function tuberiaFondo(){c.fillStyle=lg(0,0,0,H,'#2c3f45','#1c2a30');c.fillRect(0,0,W,H);for(let i=0;i<9;i++)line([[i*135,0],[i*135+14,H]],'rgba(0,0,0,.25)',5);const r=rnd(3);for(let i=0;i<60;i++)ell(r()*W,r()*H,2+r()*5,2+r()*4,'rgba(200,230,255,.13)',0);glow(540,800,800,'rgba(110,170,230,.25)')}
function salon(){c.fillStyle=lg(0,0,0,1300,'#8a5a4c','#c98d68');c.fillRect(0,0,W,H);for(let x=0;x<1080;x+=90)line([[x,0],[x,1350]],'rgba(70,30,20,.16)',30);ventana(250,170,600,620);box(200,806,700,40,8,'#f1ebe0',8);
 c.fillStyle=lg(0,1500,0,1920,'#8b5a3a','#5c3724');c.fillRect(0,1500,1080,440);for(let y=1540;y<1920;y+=70)line([[0,y],[1080,y]],'rgba(40,20,10,.35)',6);box(-20,1460,1120,46,3,'#e9ddcb',7);
 planta(960,1470,1.5);glow(120,360,700,'rgba(255,190,100,.38)')}
function radiador(x,y,s){at(x,y,s,0,()=>{box(-30,20,660,24,8,'#d6d0c5',7);box(-30,330,660,24,8,'#d6d0c5',7);for(let i=0;i<9;i++){box(i*66,0,58,390,24,'#f6f2ea',8);box(i*66+12,24,12,340,6,'#fff',0);box(i*66+42,24,8,340,4,'#cfc6b8',0)}line([[620,342],[690,342],[690,470]],INK,30);line([[620,342],[690,342],[690,470]],'#c98a4f',17)})}
function dormitorio(){c.fillStyle=lg(0,0,0,1300,'#3c4a78','#6b6f9b');c.fillRect(0,0,W,H);const r=rnd(4);for(let y=60;y<1300;y+=110)for(let x=((y/110)|0)%2*60+20;x<1080;x+=120)ell(x,y,6,6,'rgba(255,255,255,.10)',0);
 ventana(590,240,380,480,1);c.fillStyle='#8b3f3a';for(const [x,d]of[[500,1],[1020,-1]])path(`M${x} 190 C${x+d*70} 420 ${x+d*40} 700 ${x+d*10} 900 L${x-d*70} 900 L${x-d*70} 190Z`,'#a34b42',7);line([[430,190],[1080,190]],INK,24);line([[430,190],[1080,190]],'#d5a45c',12);
 c.fillStyle=lg(0,1330,0,1920,'#8a5d40','#5d3a28');c.fillRect(0,1330,1080,600);for(let y=1390;y<1920;y+=84)line([[0,y],[1080,y]],'rgba(40,20,10,.33)',6);box(-20,1296,1120,40,3,'#d8cfc4',7);
 box(60,230,300,1080,8,'#a8734a',9);for(const y of[270,780])box(96,y,228,y<400?450:470,6,'#b98459',6,'#6a4227');ell(326,800,18,18,'#e8c878',6)}
function lampara(x,y,s){at(x,y,s,0,()=>{line([[0,0],[0,-190]],INK,22);line([[0,0],[0,-190]],'#d5a45c',11);ell(0,2,58,14,'#d5a45c',7);path('M-62 -310 L62 -310 L96 -180 L-96 -180Z','#ffe3a0',8)});glow(x,y-240*s,620*s,'rgba(255,190,90,.5)')}
function rincon(){dormitorioSuelo()}
function dormitorioSuelo(){c.fillStyle=lg(0,0,0,760,'#46507e','#6f709a');c.fillRect(0,0,W,H);for(let y=60;y<700;y+=110)for(let x=((y/110)|0)%2*60+20;x<1080;x+=120)ell(x,y,6,6,'rgba(255,255,255,.10)',0);box(-20,690,1120,46,3,'#d8cfc4',7);c.fillStyle=lg(0,736,0,1920,'#94643f','#5d3a28');c.fillRect(0,736,1080,1200);for(let i=-6;i<16;i++)line([[540+(i-4.5)*95,736],[540+(i-4.5)*260,1920]],'rgba(40,20,10,.33)',6);
 path('M60 1080 L1020 1080 L1120 1660 L-40 1660Z','#b4473c',9);path('M110 1112 L970 1112 L1050 1624 L30 1624Z',null,8,'#e9b35c')}
