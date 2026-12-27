/* kent.js: Lorenzetti'nin Siena freskinde gece. Her pencerenin ışığı freskin kendi rengini aydınlatır, sonra sessizce söner. */
'use strict';
/* pencereler: x, y, en, boy (freskteki yer) ; c: çift kemer */
const PEN=[[84,322,15,66],[118,307,20,66],[155,295,22,70],[220,288,34,84],[280,290,32,80],[335,293,30,72],[82,448,18,72],[118,437,20,74],[155,423,21,74],[218,418,34,82],[280,420,32,80],[335,425,31,72],[371,298,9,70],[390,298,9,70],[442,298,9,72],[461,298,9,72],[511,298,9,72],[530,298,9,72],[582,298,9,72],[601,298,9,72],[371,458,9,72],[390,458,9,72],[442,458,9,72],[461,458,9,72],[511,458,9,72],[530,458,9,72],[582,458,9,72],[601,458,9,72],[215,614,11,58],[234,614,11,58],[276,614,11,58],[295,614,11,58],[403,116,7,22],[563,78,6,16],[900,112,8,26],[900,296,8,28],[257,170,13,26],[672,386,17,38],[718,381,27,42],[765,381,24,42],[720,531,27,54],[781,531,24,54],[661,702,16,82],[859,742,10,54],[160,355,8,20],[212,350,9,18],[158,487,9,20],[210,482,9,20],[943,297,12,38],[755,283,7,38],[45,478,20,60],[812,280,30,46],[62,690,40,60]];
const KI=1080/2346,PX=x=>(x-20)/940,PV=y=>(y+640)/2042,E1={n:80,e:0,s:0,sp:[],L:[],kir:1,uo:[0,0],us:[1,1]};
const kBoyut=(M,im)=>{const c=$('#kt'),o=E1.o=tuval(c,M,2),A=M.W/M.H;E1.us=A>KI?[1,KI/A]:[A/KI,1];E1.uo=[(1-E1.us[0])*.5,(1-E1.us[1])*.5];const W=c.width,H=c.height,yer=(x,y)=>[(x-E1.uo[0])/E1.us[0]*W,(y-E1.uo[1])/E1.us[1]*H],q=W/E1.us[0]/940;
 const g=E1.g=document.createElement('canvas');g.width=W;g.height=H;const b=g.getContext('2d');const iw=im.naturalWidth,ih=im.naturalHeight,sx=E1.uo[0]*iw,sy=E1.uo[1]*ih,sw=E1.us[0]*iw,sh=E1.us[1]*ih;b.drawImage(im,sx,sy,sw,sh,0,0,W,H);
 /* gece: resim lacivert bir camın ardından görünür */
 b.globalCompositeOperation='multiply';b.fillStyle='#3a4668';b.fillRect(0,0,W,H);b.globalCompositeOperation='source-over';
 E1.sp=PEN.map(([x,y,w,h])=>{const[X,Y]=yer(PX(x),PV(y)),r=Math.max(40*o,(54+h*.62)*q),s=document.createElement('canvas'),D=s.width=s.height=Math.ceil(r*2),k=s.getContext('2d'),fx=iw/(W/E1.us[0]);
  k.drawImage(im,sx+(X-r)*fx,sy+(Y-r)*fx,r*2*fx,r*2*fx,0,0,D,D);k.globalCompositeOperation='multiply';k.fillStyle='#ffa95c';k.fillRect(0,0,D,D);
  k.globalCompositeOperation='destination-in';let G=k.createRadialGradient(r,r+h*q*.12,0,r,r+h*q*.12,r);G.addColorStop(0,'#000d');G.addColorStop(.28,'#0008');G.addColorStop(.62,'#0002');G.addColorStop(1,'#0000');k.fillStyle=G;k.fillRect(0,0,D,D);
  k.globalCompositeOperation='lighter';const ew=w*q*.80,eh=h*q*.86,ex=r-ew/2,ey=r-eh/2,yr=Math.min(ew/2,eh/2);k.shadowColor='#ff9a3c';k.shadowBlur=9*o;G=k.createLinearGradient(0,ey,0,ey+eh);G.addColorStop(0,'#c8702c');G.addColorStop(.55,'#ffb963');G.addColorStop(1,'#ffe2a6');k.fillStyle=G;k.globalAlpha=w>28?.62:.86;k.beginPath();k.roundRect?k.roundRect(ex,ey,ew,eh,[yr,yr,1,1]):k.rect(ex,ey,ew,eh);k.fill();
  return{c:s,x:X-r,y:Y-r}});E1.kir=1};
/* ışıkların sırası: önce sönenler (%33), sonra titreyenler (%60'a kadar), geri kalanlar yanar */
const kKur=n=>{const T=PEN.length,a=Math.min(n,T),s=PEN.map((_,i)=>i);let z=n*7+3;const r=()=>(z=(z*16807)%2147483647)/2147483647;for(let i=T-1;i>0;i--){const j=Math.floor(r()*(i+1));[s[i],s[j]]=[s[j],s[i]]}
 const az=Math.round(a*.33),cok=Math.round(a*.6);E1.L=s.map((k,i)=>({k,var:i<a,tur:i<az?1:i<cok?2:0,z:i<az?.6+i/Math.max(1,az)*6.4+r()*.5:i<cok?7.6+(i-az)/Math.max(1,cok-az)*2.6:0,f:r()*9,p:i<a?1:0}));E1.son=10.8;E1.kir=1};
const kCiz=(t,dt)=>{const c=$('#kt'),x=c.getContext('2d');if(!E1.g)return;x.globalAlpha=1;x.globalCompositeOperation='source-over';x.drawImage(E1.g,0,0);x.globalCompositeOperation='lighter';
 for(const l of E1.L){let h=l.var?1:0;if(h&&E1.e&&l.tur){const s=E1.s-l.z;if(s>0){if(l.tur===1){h=s<.5?1-.5*Math.abs(Math.sin(s*19)):Math.max(0,1-(s-.5)*1.7)*.8;if(!l.ses){l.ses=1;Ses.vur(520,.5,.035,.5,'lowpass',.45,120)}}else h=lerp(1,.17+.13*Math.sin(t*2.3+l.f)*Math.sin(t*5.1+l.f*2),kis(s))}}
  l.p=sakin?h:lerp(l.p,h,kis(dt*14||1));if(l.p<.01)continue;const f=sakin?1:.90+.10*Math.sin(t*(2+l.f*.21)+l.f*7)*Math.sin(t*3.7+l.f);const s=E1.sp[l.k];x.globalAlpha=kis(l.p*f);x.drawImage(s.c,s.x,s.y)}
 x.globalAlpha=1;x.globalCompositeOperation='source-over'};
