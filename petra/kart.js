(()=>{
const $=(s,k=document)=>k.querySelector(s),$$=(s,k=document)=>[...k.querySelectorAll(s)];
const K=$('#k'),Y=$('#yol'),CV=$('#cv'),C=CV.getContext('2d'),R=Math.random;
const sakin=matchMedia('(prefers-reduced-motion:reduce)').matches;
const kis=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),lerp=(a,b,t)=>a+(b-a)*t,yum=(a,b,v)=>{v=kis((v-a)/(b-a));return v*v*(3-2*v)};
let W=0,H=0,D=1,p=0,son=0,saat=0;
const SON_S=12,ZN=[1,4,5,6,7,8,9,10,11,12],Z=Object.fromEntries(ZN.map(n=>[n,$('#z'+n)]));
const yaz=(e,t)=>{if(e.textContent!==t)e.textContent=t};
const yaz2=(e,t)=>{if(e.dataset.t===t)return;e.dataset.t=t;e.innerHTML=t.split('|').join('<br>')};
const resim=s=>{const m=new Image;m.alt='';m.src=s;return m};

/* ---------- ses: hepsi kodla üretilir, yalnız dokununca çalar ---------- */
let AC=null;
function ac(){try{AC??=new(window.AudioContext||webkitAudioContext);AC.resume();return AC}catch(e){return null}}
function vur(sure,frek,guc,tip='lowpass',q=1,yanki=0){
  const A=ac();if(!A)return;const n=A.sampleRate*sure|0,b=A.createBuffer(1,n,A.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(R()*2-1)*Math.pow(1-i/n,3);
  const s=A.createBufferSource(),f=A.createBiquadFilter(),g=A.createGain();s.buffer=b;f.type=tip;f.frequency.value=frek;f.Q.value=q;g.gain.value=guc;s.connect(f).connect(g).connect(A.destination);
  if(yanki){const e=A.createDelay(1),h=A.createGain(),l=A.createBiquadFilter();e.delayTime.value=.19;h.gain.value=yanki;l.type='lowpass';l.frequency.value=700;g.connect(e);e.connect(l).connect(h).connect(e);h.connect(A.destination)}
  s.start()}
let suSes=null;
function su(a){const A=ac();if(!A)return;if(!suSes){const n=A.sampleRate*3,b=A.createBuffer(1,n,A.sampleRate),d=b.getChannelData(0);let e=0,o=0;for(let i=0;i<n;i++){o+=.12*((R()*2-1)-o);if(R()<.0009)e=1;e*=.9988;d[i]=o*(.6+2.2*e)}const s=A.createBufferSource(),f=A.createBiquadFilter();suSes=A.createGain();s.buffer=b;s.loop=true;f.type='bandpass';f.frequency.value=900;f.Q.value=.6;suSes.gain.value=0;s.connect(f).connect(suSes).connect(A.destination);s.start()}suSes.gain.linearRampToValueAtTime(a,A.currentTime+.8)}

/* ---------- oda: yarık, Hazine, iki kaya duvarı ---------- */
const oda={t:0},SA=[1600,2408];
const YAR=$('#yarik'),HZ=$('#hazine'),SOL=$('#sol'),SAG=$('#sag'),ODA=$('#oda'),HZN=$('#hzn');
[[YAR,1600,2408],[SOL,1600,2408],[SAG,1600,2408],[HZ,1600,2400]].forEach(([m,w,h])=>{m.style.width=w+'px';m.style.height=h+'px'});
const HK={};
function odaCiz(dt){
  const gor=p<4;ODA.style.visibility=gor?'visible':'hidden';if(!gor)return;
  const h=p<1?0:kis(p-1);oda.t+=(h-oda.t)*(sakin?1:1-Math.exp(-dt*(h>oda.t?2.5:6)));const t=oda.t<.002?0:oda.t>.998?1:oda.t,e=yum(0,1,t);
  const s=Math.max(W/SA[0],H/SA[1]),dw=SA[0]*s,ox=kis(W*.4-880*s,W-dw,0),oy=(H-SA[1]*s)/2;
  const yk=1+.05*yum(0,.9,p<1?p:0);                       // kapakta kaydırınca hafifçe ileri
  const zx=880*s+ox,zy=H*.72,T=(m,x,y,q)=>{m.style.transform=`translate3d(${(zx+(x-zx)*yk).toFixed(1)}px,${(zy+(y-zy)*yk).toFixed(1)}px,0) scale(${(q*yk).toFixed(4)})`};
  T(YAR,ox,oy,s);
  const a=s*1.2,ax=ox+(735-1060*1.2)*s*1.204,ay=oy+(1280-1200*1.2)*s*1.204,bs=HK.s,q=yum(.05,1,t);
  HZ.style.opacity=yum(0,.22,t);T(HZ,lerp(ax,HK.x,q),lerp(ay,HK.y,q),a*Math.pow(bs/a,q));
  const by=zy+(oy-zy)*yk-e*.68*H*1.1,z=(s*yk*(1+e*1.1)).toFixed(4),bx=zx+(ox-zx)*yk;
  SOL.style.transform=`translate3d(${(bx-e*W*1.3).toFixed(1)}px,${by.toFixed(1)}px,0) scale(${z})`;
  SAG.style.transform=`translate3d(${(bx+e*W*.35).toFixed(1)}px,${by.toFixed(1)}px,0) scale(${z})`;
  SOL.style.visibility=SAG.style.visibility=t>=1?'hidden':'inherit';
  ODA.style.setProperty('--g',(yum(.5,1,t)).toFixed(2));
}

/* ---------- 1: yarıkta yürüyüş ---------- */
// [resim, en, boy, kaçış noktası x, y]
const ADIM=[['yol1',1267,1900,.45,.71],['yol2',1782,1800,.45,.86],['yol3',1267,1900,.54,.71],['yol4',1267,1900,.49,.86]];
const yur={w:0,bas:false,v:0,adim:0,m:[],bitti:false};
const SOZ=[[0,'Şehrin kapısı yok. Girişi, dağdaki bu yarık.'],[260,'Dağ burada ikiye ayrılmış. Duvarlar 90 ile 180 metre arası yükselir.'],[560,'En dar yerinde iki duvarın arası yalnız 3 metre.'],[880,'Işık değişti. Sona yaklaştın.'],[1195,'Geldin.']];
function yurKur(){if(yur.m.length)return;ADIM.forEach((a,i)=>{const m=resim(`petra/${a[0]}.avif`);m.style.zIndex=9-i;m.style.width=a[1]+'px';m.style.height=a[2]+'px';Z[1].append(m);yur.m.push(m)})}
function yurCiz(dt){
  if(yur.bas&&!yur.bitti){yur.v+=(150-yur.v)*(1-Math.exp(-dt*3))}else yur.v*=Math.exp(-dt*6);
  yur.w=kis(yur.w+yur.v*dt,0,1200);if(yur.v>25&&(yur.adim+=dt*yur.v/68)>1){yur.adim=0;vur(.13,480+R()*260,.5,'bandpass',.8,.34)}
  const w=yur.w/1200*4;
  yur.m.forEach((m,i)=>{const f=w-i,a=ADIM[i],o=f<-1?0:f>1?0:f>.62?1-yum(.62,1,f):1;m.style.visibility=o>0&&f>-.45?'inherit':'hidden';if(o<=0||f<=-.45)return;
    const s0=Math.max(W/a[1],H/a[2]),bx=kis(W/2-a[3]*a[1]*s0,W-a[1]*s0,0),by=kis(H*.6-a[4]*a[2]*s0,H-a[2]*s0,0),vx=bx+a[3]*a[1]*s0,vy=by+a[4]*a[2]*s0,sal=sakin?0:Math.sin(yur.w/11)*2.2*kis(yur.v/80);
    const zz=s0*Math.pow(2.3,Math.max(0,f+.4));m.style.opacity=o;m.style.transform=`translate3d(${(vx-a[3]*a[1]*zz).toFixed(1)}px,${(vy-a[4]*a[2]*zz+sal).toFixed(1)}px,0) scale(${zz.toFixed(4)})`});
  yaz($('#metre b'),(Math.round(yur.w/10)*10).toLocaleString('tr-TR'));$('#yuru i').style.transform=`scaleX(${yur.w/1200})`;
  let k=0;SOZ.forEach((q,i)=>{if(yur.w>=q[0])k=i});yaz($('#yyaz'),SOZ[k][1]);
  if(yur.w>=1199&&!yur.bitti){yur.bitti=true;yur.bas=false;$('#yuru').classList.remove('bas');yaz($('#yuru span'),'Baştan yürü');setTimeout(()=>{if(Math.round(p)===1)git(2)},900)}
}
{const b=$('#yuru'),bas=e=>{e.preventDefault();if(yur.bitti){yur.bitti=false;yur.w=0;yaz($('#yuru span'),'Basılı tut, yürü')}ac();yur.bas=true;b.classList.add('bas')},bir=()=>{yur.bas=false;b.classList.remove('bas')};
b.addEventListener('pointerdown',e=>{bas(e);try{b.setPointerCapture(e.pointerId)}catch(_){}});for(const o of['pointerup','pointercancel','lostpointercapture','blur'])b.addEventListener(o,bir);
b.addEventListener('keydown',e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat)bas(e)});b.addEventListener('keyup',bir);b.addEventListener('contextmenu',e=>e.preventDefault())}

/* ---------- 2: Hazine'nin parçaları ---------- */
// ad, x, y (fotoğrafın 1333×2000 ölçüsünde), yaklaşma, yazı
const PAR=[['Hazine küpü',680,575,3.1,'İçinde altın var sanıldı. Bedeviler kırmak için kurşun sıktı, izleri duruyor. Küp ise som kaya: içi boş bile değil.'],['Dört kartal',850,540,2.7,'Tepedeki aşınmış dört gövde birer kartaldı. Rüzgâr ve yağmur onları zamanla sildi.'],['Sıra sıra oyuklar',1062,745,3,'Cephenin iki yanından tepeye kadar çıkarlar. Ustalar basamak gibi mi kullandı, iskele mi taktı, kesin bilinmiyor.'],['Kapı',685,1330,2.3,'Ardında süssüz, bomboş bir oda var. 2024’te tam altında, on iki iskeletin yattığı bir mezar bulundu.']];
const HILK='39 metre: on üç katlı bina boyu. Büyük ihtimalle Kral IV. Aretas için, yaklaşık 2.000 yıl önce oyuldu. Parlayan yerlere dokun.';
let hSec=-1;
function parKur(){const n=$('#noktalar');n.innerHTML='';PAR.forEach((v,i)=>{const b=document.createElement('button');b.setAttribute('aria-label',v[0]);b.onclick=()=>parAc(i);n.append(b)});parYer()}
function parYer(){$$('#noktalar button').forEach((b,i)=>{b.style.left=HK.x+PAR[i][1]*1.2*HK.s+'px';b.style.top=HK.y+PAR[i][2]*1.2*HK.s+'px'})}
function parAc(i){hSec=i;const v=PAR[i],z=v[3],x=HK.x+v[1]*1.2*HK.s,y=HK.y+v[2]*1.2*HK.s,tx=kis(W/2-x*z,W*(1-z),0),ty=kis(H*.36-y*z,H*(1-z),0);
  HZN.style.transform=`translate(${tx}px,${ty}px) scale(${z})`;K.classList.add('yakin');const h=$('#hyaz');h.innerHTML='';const b=document.createElement('b'),g=document.createElement('button');b.textContent=v[0];g.textContent='Geri çekil';g.onclick=parKapa;h.append(b,v[4],g);
  clearTimeout(parAc.z);if(!i)parAc.z=setTimeout(()=>{$('#kup').style.cssText=`opacity:1;transform:translate(${-tx/z}px,${-ty/z}px) scale(${1/z})`},650)}
function parKapa(){hSec=-1;clearTimeout(parAc.z);$('#kup').style.opacity=0;HZN.style.transform='';K.classList.remove('yakin');yaz($('#hyaz'),HILK)}
$('#s2').addEventListener('click',e=>{if(hSec>=0&&!e.target.closest('button'))parKapa()});yaz($('#hyaz'),HILK);

/* ---------- 3: kayayı oy ---------- */
const oy={h:0,y:0,oto:0,son:0};let HAM=null,TOZ=[];const KEN=Array.from({length:60},R);
const OSOZ=[[0,'Parmağını aşağı sürükle, kayayı sen oy.'],[.14,'Önce en tepeye çıktılar. İşe çatıdan başlayınca aşağıda dev bir iskeleye gerek kalmaz.'],[.45,'Bu sütunlar buraya taşınmadı. Zaten kayanın içindeydi, etrafı boşaltıldı.'],[.72,'Yanlış bir vuruşun dönüşü yok. Kırılan parça geri konmaz.'],[.97,'Bitti. Tek bir taş eklenmeden.']];
function oyKoy(v){oy.h=kis(v);$('#osur').value=oy.h*100}
function kaya3(dt,o){
  if(!HAM)HAM=resim('petra/ham.avif');if(!HAM.complete||!HAM.naturalWidth)return;
  if(!oy.oto&&p>2.96){oy.oto=1;setTimeout(()=>{if(oy.oto===1)oyKoy(.2)},700)}
  const eski=oy.y;oy.y+=(oy.h-oy.y)*(sakin?1:1-Math.exp(-dt*5));const yy=lerp(-.02,.80,oy.y)*H+(1-o)*H*.35;
  if(oy.y>.985)return tozCiz(dt,o);
  C.save();C.globalAlpha=o;const n=26,ust=i=>yy+(KEN[i]*KEN[i]*15-5),kal=i=>ust(i)+7+KEN[(i*7)%60]*9;
  // keski izleri köşeli basamaklar bırakır: önce cepheye düşen gölge, sonra ışık alan yüz, sonra ham kaya
  const yol=(f,d)=>{C.beginPath();C.moveTo(0,H+2);for(let i=0;i<n;i++){const x0=W*(i+(i?KEN[i+20]*.5-.25:0))/n,x1=W*(i+1+(i<n-1?KEN[i+21]*.5-.25:0))/n;C.lineTo(x0+d,f(i));C.lineTo(x1-d,f(i)+KEN[i+30]*2)}C.lineTo(W,H+2);C.closePath()};
  let g=C.createLinearGradient(0,yy-70,0,yy+12);g.addColorStop(0,'#1a080400');g.addColorStop(1,'#1a0804b8');C.fillStyle=g;C.fillRect(0,yy-70,W,84);
  const s=Math.max(W/HAM.naturalWidth,H/HAM.naturalHeight),ciz=y=>C.drawImage(HAM,(W-HAM.naturalWidth*s)/2,y,HAM.naturalWidth*s,HAM.naturalHeight*s);
  C.save();yol(ust,0);C.clip();ciz(-6);C.fillStyle='#ffd9bd8c';C.fillRect(0,yy-30,W,70);C.restore();
  yol(kal,1.5);C.clip();ciz(0);
  g=C.createLinearGradient(0,yy,0,yy+26);g.addColorStop(0,'#1a0703a0');g.addColorStop(1,'#1a070300');C.fillStyle=g;C.fillRect(0,yy-20,W,60);
  g=C.createLinearGradient(0,yy,0,H);g.addColorStop(0,'#2a0c0600');g.addColorStop(.25,'#2a0c0626');g.addColorStop(1,'#1a0703e6');C.fillStyle=g;C.fillRect(0,yy-20,W,H);C.restore();
  const hiz=(oy.y-eski)/Math.max(dt,.001);
  if(hiz>.04&&!sakin){const k=Math.min(6,1+hiz*7|0);for(let i=0;i<k;i++)TOZ.push({x:R()*W,y:yy+R()*8,vx:(R()-.5)*90,vy:-40-R()*90,b:1.5+R()*R()*9,a:R()*6,d:(R()-.5)*9,o:1,r:R()<.5?'#c8714f':R()<.5?'#e6ab86':'#7e3b2a'});if(saat-oy.son>.13+R()*.09){oy.son=saat;if(AC)vur(.06,2300+R()*1500,.3,'bandpass',5,.22)}}
  tozCiz(dt,o);
}
function tozCiz(dt,o){for(const t of TOZ){t.vy+=620*dt;t.x+=t.vx*dt;t.y+=t.vy*dt;t.a+=t.d*dt;t.o-=dt*.75;C.save();C.globalAlpha=kis(t.o*1.6)*o;C.translate(t.x,t.y);C.rotate(t.a);C.fillStyle=t.r;C.beginPath();C.moveTo(-t.b,-t.b*.5);C.lineTo(t.b*.5,-t.b*.8);C.lineTo(t.b,t.b*.4);C.lineTo(-t.b*.4,t.b*.7);C.fill();C.restore()}TOZ=TOZ.filter(t=>t.o>0&&t.y<H+20)}
{const s=$('#s3');let b=null;
 // Aşağı çekmek kayayı oyar, yukarı itmek sonraki sahneye geçer.
 s.addEventListener('pointerdown',e=>{ac();b={x:e.clientX,y:e.clientY,h:oy.h,k:0};oy.oto=2;try{s.setPointerCapture(e.pointerId)}catch(_){}});
 s.addEventListener('pointermove',e=>{if(!b)return;const d=e.clientY-b.y;if(!b.k&&Math.abs(d)>6)b.k=d>0&&oy.h<1?1:2;if(b.k===1)oyKoy(b.h+d/(H*.62))});
 for(const o of['pointerup','pointercancel'])s.addEventListener(o,e=>{if(b&&b.k===2){const d=e.clientY-b.y;if(Math.abs(d)<Math.abs(e.clientX-b.x)*2);else if(d<-40)git(4);else if(d>40)git(2)}b=null});
 $('#osur').addEventListener('input',e=>{oy.oto=2;oyKoy(e.target.value/100)})}
function oySoz(){let k=0;OSOZ.forEach((q,i)=>{if(oy.y>=q[0])k=i});if(oy.oto===1&&k===1)k=0;yaz($('#oyaz'),OSOZ[k][1])}

/* ---------- 4: kaya yeniden kum olur (WebGL) ---------- */
const kum={nx:40,ny:84};
function kumKur(){
  const c=$('#kum'),g=c.getContext('webgl',{alpha:false,antialias:false});if(!g)return;const m=resim('petra/kaya.avif');m.onload=()=>{
  const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);return o},P=g.createProgram();
  g.attachShader(P,sh(g.VERTEX_SHADER,'attribute vec2 a;varying vec2 u;void main(){u=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}'));
  g.attachShader(P,sh(g.FRAGMENT_SHADER,`precision highp float;varying vec2 u;uniform sampler2D r,d;uniform vec4 k;uniform vec2 b;uniform float t;
  float h(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}
  void main(){vec4 v=texture2D(d,u);vec2 e=(v.xy*255.-128.)/127.*.34;float m=clamp(length(e)*7.,0.,1.);
  vec2 n=floor(u*b/2.4);float z=h(n),z2=h(n+7.3);vec2 s=(vec2(z,z2)-.5)*m*.020;
  vec2 q=clamp(u-e+s,0.002,.998);vec3 c=texture2D(r,q*k.xy+k.zw).rgb;
  c*=1.+m*((z-.5)*.42+.05);c+=m*step(.985,h(n+floor(t*3.)))*.22;gl_FragColor=vec4(c,1.);}`));
  g.linkProgram(P);if(!g.getProgramParameter(P,g.LINK_STATUS))return;g.useProgram(P);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const a=g.getAttribLocation(P,'a');g.enableVertexAttribArray(a);g.vertexAttribPointer(a,2,g.FLOAT,false,0,0);
  const U=n=>g.getUniformLocation(P,n),dok=i=>{const t=g.createTexture();g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t);for(const[x,y]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,x,y)};
  dok(0);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,m);dok(1);g.uniform1i(U('r'),0);g.uniform1i(U('d'),1);
  Object.assign(kum,{g,c,U:{k:U('k'),b:U('b'),t:U('t')},e:new Float32Array(kum.nx*kum.ny*2),p:new Uint8Array(kum.nx*kum.ny*4),iw:m.naturalWidth,ih:m.naturalHeight,ok:true})};
}
function kumIt(x,y,dx,dy){if(!kum.ok)return;const{nx,ny,e}=kum,r=.13,o=W/H;for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=(i+.5)/nx-x,b=((j+.5)/ny-y)/o,q=Math.exp(-(a*a+b*b)/(r*r));if(q<.01)continue;const k=(j*nx+i)*2;e[k]=kis(e[k]+dx*q,-.32,.32);e[k+1]=kis(e[k+1]+dy*q,-.32,.32)}}
function kumCiz(dt){
  if(!kum.ok)return;const{g,c,e,p:px,nx,ny}=kum;if(c.width!==Math.round(W*D)||c.height!==Math.round(H*D)){c.width=Math.round(W*D);c.height=Math.round(H*D);g.viewport(0,0,c.width,c.height)}
  const k=Math.exp(-dt*(sakin?9:.42));for(let i=0;i<nx*ny;i++){e[i*2]*=k;e[i*2+1]*=k;px[i*4]=128+127*e[i*2]/.34;px[i*4+1]=128+127*e[i*2+1]/.34;px[i*4+3]=255}
  g.activeTexture(g.TEXTURE1);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,nx,ny,0,g.RGBA,g.UNSIGNED_BYTE,px);
  const a=(W/H)/(kum.iw/kum.ih),kx=Math.min(1,a),ky=Math.min(1,1/a);g.uniform4f(kum.U.k,kx,ky,(1-kx)*.5,(1-ky)*.5);g.uniform2f(kum.U.b,c.width,c.height);g.uniform1f(kum.U.t,saat);g.drawArrays(g.TRIANGLES,0,3);
}
{const s=$('#s4');let b=null;const yer=e=>{const r=K.getBoundingClientRect();return[(e.clientX-r.left)/W,(e.clientY-r.top)/H]};
 s.addEventListener('pointerdown',e=>{b=yer(e)});s.addEventListener('pointermove',e=>{if(!b)return;const q=yer(e);kumIt(q[0],q[1],(q[0]-b[0])*.75,(q[1]-b[1])*.75);if(AC&&R()<.12)vur(.18,2600,.05,'highpass',.4);b=q});
 for(const o of['pointerup','pointercancel','pointerleave'])s.addEventListener(o,()=>b=null)}

/* ---------- 5: su oluğu ---------- */
// Oluğun su hattı: x (ekran boyunun .4617'si genişlikte), üst kenar, alt kenar
const OL=[[.86,.349,.354],[.80,.367,.385],[.73,.389,.414],[.66,.413,.436],[.58,.432,.456],[.50,.450,.474],[.43,.466,.489],[.37,.478,.499],[.31,.491,.511],[.25,.512,.536],[.20,.532,.566],[.165,.556,.600],[.13,.582,.632],[.09,.606,.660],[.045,.630,.686],[-.02,.652,.706]];
const suy={a:0,ac:false};
function suCiz(dt,o){
  suy.a=kis(suy.a+(suy.ac?dt*.34:-dt*.9));if(suy.a<=0)return;
  const s=Math.max(W/1200,H/2000),gw=1200*s*.7695,gh=2000*s,gy=(H-gh)/2,P=OL.map(q=>[q[0]*gw,gy+q[1]*gh,gy+q[2]*gh]),n=P.length-1,u=suy.a*n;
  const L=[];for(let i=0;i<=Math.min(n,Math.ceil(u));i++){if(i<=u)L.push(P[i]);else{const f=u-(i-1);L.push(P[i-1].map((v,j)=>lerp(v,P[i][j],f)))}}
  C.save();C.beginPath();L.forEach((q,i)=>C[i?'lineTo':'moveTo'](q[0],q[1]+(q[2]-q[1])*.30+Math.sin(saat*2+i)*.6));for(let i=L.length-1;i>=0;i--)C.lineTo(L[i][0],L[i][2]);C.closePath();
  const g=C.createLinearGradient(W*.9,H*.35,0,H*.68);g.addColorStop(0,'#5fb7bd');g.addColorStop(.35,'#1f7482');g.addColorStop(1,'#073844');C.fillStyle=g;C.globalAlpha=o*.86;C.fill();C.clip();
  // duvarın suya düşen gölgesi, sonra akan parıltılar
  C.globalAlpha=o*.55;C.strokeStyle='#04161b';C.lineWidth=H*.012;C.beginPath();L.forEach((q,i)=>C[i?'lineTo':'moveTo'](q[0],q[1]+(q[2]-q[1])*.30));C.stroke();
  C.globalCompositeOperation='screen';C.lineCap='round';C.lineJoin='round';
  for(let k=0;k<11;k++){const f=.25+.75*(k+.5)/11;C.strokeStyle=k%3?'#58bcc6':'#e2ffff';C.globalAlpha=o*(k%3?.30:.55);C.lineWidth=k%3?2.6:1;C.setLineDash([5+(k*13)%23,16+(k*29)%41,2+(k*5)%7,24+(k*17)%31]);C.lineDashOffset=-saat*(62+(k*37)%50);C.beginPath();L.forEach((q,i)=>{const w=q[2]-q[1],y=q[1]+w*f+Math.sin(saat*3.1+i*1.1+k*2)*w*.045;if(!i)C.moveTo(q[0],y);else{const a=L[i-1],b=a[1]+(a[2]-a[1])*f;C.quadraticCurveTo(a[0],b,(a[0]+q[0])/2,(b+y)/2);if(i===L.length-1)C.lineTo(q[0],y)}});C.stroke()}
  C.restore();
  if(suy.a>.97&&!suy.soz){suy.soz=1;yaz($('#syaz'),'Kaynak 14 kilometre ötedeydi. Su bu olukla, sonra da toprak borularla şehre aktı. Yağmur suyu kayaya oyulmuş mahzenlerde saklandı: 20 bin kişiye yetti.')}
}
$('#suac').onclick=e=>{suy.ac=!suy.ac;su(suy.ac?.5:0);e.currentTarget.textContent=suy.ac?'Suyu kes':'Suyu bırak'};

/* ---------- 6: kervan ---------- */
const DUR=[['Umman',.20,'Bir ağacın kabuğu çizilir, damlayan reçine kuruyup taş gibi olur. Adı günlük. Yakılınca kokar, dünyanın en pahalı mallarından biriydi.'],['Hegra',.40,'Nebatilerin güneydeki kenti. Develer burada kuyudan içer, yük burada dinlenir.'],['Petra',.577,'Yolların birleştiği yer. Mal burada el değiştirir, vergi burada ödenir. Kayaları oydukları para bu.'],['Gazze',.717,'Çölün bittiği liman. Günlük gemiye yüklenir, Roma’ya doğru yola çıkar.']];
const ker={d:0,x:.12,h:.2};
$('#duraklar').innerHTML=DUR.map((d,i)=>`<button data-i="${i}">${d[0]}</button>`).join('');
function kerSec(i){ker.d=i;ker.h=DUR[i][1];yaz($('#dbas'),DUR[i][0]);yaz($('#dyaz'),DUR[i][2]);$$('#duraklar button').forEach((b,n)=>{b.classList.toggle('on',n===i);b.classList.toggle('gec',n<i);b.setAttribute('aria-current',n===i)})}
$('#duraklar').onclick=e=>{const b=e.target.closest('button');if(b)kerSec(+b.dataset.i)};kerSec(0);
{const s=$('#s6');let b=null;s.addEventListener('pointerdown',e=>{if(!e.target.closest('button'))b={x:e.clientX,y:e.clientY,h:ker.h}});
 s.addEventListener('pointermove',e=>{if(!b)return;const d=e.clientX-b.x;if(Math.abs(d)>8&&Math.abs(d)>Math.abs(e.clientY-b.y))ker.h=kis(b.h-d/(H*1.69),.1,.8)});
 for(const o of['pointerup','pointercancel','pointerleave'])s.addEventListener(o,e=>{if(!b)return;const d=e.clientX-b.x;b=null;kerSec(Math.abs(d)>30?kis(ker.d+(d<0?1:-1),0,3):ker.d)})}
function kerCiz(dt){ker.x+=(ker.h-ker.x)*(sakin?1:1-Math.exp(-dt*3.2));const m=$('#z6 img'),h=H*1.02,w=h*2873/1700,x=kis(W*.5-ker.x*w,W-w,0);m.style.height=h+'px';m.style.width=w+'px';m.style.transform=`translate3d(${x.toFixed(1)}px,${(-H*.13+(sakin?0:Math.sin(saat*2.1)*1.2)).toFixed(1)}px,0)`}

/* ---------- 7: eski çizim ve bugün ---------- */
const cz={x:1.05,h:1.05,oto:0};
function czOlc(){const c=$('#cz img'),f=$('#z7 .hh'),h=H,w=h*1333/2000,s=(h*.754-h*.1656)/940;c.style.width=w+'px';c.style.height=h+'px';c.style.transform=`translateX(${W/2-.452*w}px)`;f.style.width=1333*s+'px';f.style.height=2000*s+'px';f.style.transform=`translate(${W/2-688*s}px,${h*.1656-540*s}px)`}
function czCiz(dt){if(!cz.oto&&p>6.95){cz.oto=1;cz.h=.42}cz.x+=(cz.h-cz.x)*(sakin?1:1-Math.exp(-dt*(cz.oto===2?16:2)));$('#cz').style.clipPath=`inset(0 ${(100-kis(cz.x)*100).toFixed(2)}% 0 0)`;$('#cizgi').style.transform=`translateX(${(cz.x*W).toFixed(1)}px)`}
{const s=$('#s7');let b=null;s.addEventListener('pointerdown',e=>{b={x:e.clientX,y:e.clientY,s:0}});s.addEventListener('pointermove',e=>{if(!b)return;if(!b.s&&Math.abs(e.clientX-b.x)>6&&Math.abs(e.clientX-b.x)>Math.abs(e.clientY-b.y))b.s=1;if(b.s){cz.oto=2;cz.h=kis((e.clientX-K.getBoundingClientRect().left)/W,.02,.98);$('#csur').value=cz.h*100}});for(const o of['pointerup','pointercancel','pointerleave'])s.addEventListener(o,()=>b=null);
$('#csur').addEventListener('input',e=>{cz.oto=2;cz.h=e.target.value/100})}

/* ---------- 8: mumlar ---------- */
const MUM=[[0.5235,0.593,0.004],[0.5609,0.5918,0.0025],[0.5862,0.5919,0.0025],[0.6221,0.5944,0.0025],[0.0277,0.5959,0.005],[0.6563,0.5961,0.005],[0.5347,0.5954,0.0025],[0.5781,0.5959,0.0035],[0.4684,0.5957,0.0025],[0.4898,0.5971,0.003],[0.593,0.5972,0.0035],[0.6822,0.5977,0.0035],[0.4193,0.598,0.0025],[0.6475,0.6005,0.006],[0.5301,0.5994,0.0035],[0.3994,0.5989,0.0025],[0.4835,0.6024,0.009],[0.5998,0.5998,0.0035],[0.7087,0.6007,0.0065],[0.7329,0.6005,0.0045],[0.3777,0.6019,0.0065],[0.4037,0.6007,0.0025],[0.5522,0.6052,0.008],[0.6929,0.6075,0.0135],[0.6203,0.6053,0.0085],[0.3362,0.6024,0.0025],[0.2705,0.6031,0.0025],[0.2839,0.6044,0.0025],[0.7478,0.6054,0.006],[0.6822,0.6065,0.006],[0.5747,0.6111,0.012],[0.421,0.6071,0.003],[0.3927,0.6073,0.0025],[0.6391,0.6094,0.0055],[0.291,0.6102,0.007],[0.3424,0.6082,0.0025],[0.4916,0.6089,0.0035],[0.5618,0.6103,0.0055],[0.4558,0.6102,0.004],[0.2694,0.6096,0.0025],[0.7739,0.611,0.004],[0.2204,0.6128,0.0055],[0.5291,0.6121,0.004],[0.2415,0.6118,0.0025],[0.4844,0.6137,0.005],[0.404,0.6138,0.004],[0.6491,0.6152,0.007],[0.5937,0.6211,0.016],[0.4267,0.6142,0.003],[0.265,0.6194,0.0105],[0.4513,0.6162,0.005],[0.2267,0.6153,0.0025],[0.5354,0.6175,0.0065],[0.6892,0.6189,0.008],[0.7778,0.6171,0.005],[0.2082,0.616,0.0025],[0.3498,0.6164,0.003],[0.3986,0.6253,0.019],[0.492,0.6182,0.0055],[0.5666,0.6194,0.0075],[0.1923,0.6183,0.004],[0.3704,0.6181,0.003],[0.2184,0.6209,0.0065],[0.4451,0.62,0.0045],[0.4823,0.6226,0.008],[0.1557,0.6199,0.0025],[0.2923,0.6219,0.0055],[0.2035,0.622,0.0045],[0.3632,0.6216,0.0045],[0.16,0.6222,0.004],[0.1849,0.6243,0.0075],[0.3421,0.622,0.0035],[0.4964,0.6348,0.025],[0.2485,0.6238,0.0025],[0.3048,0.6245,0.004],[0.4179,0.6255,0.0055],[0.5408,0.6283,0.009],[0.3504,0.6275,0.007],[0.4492,0.6277,0.007],[0.7853,0.6277,0.0065],[0.3174,0.628,0.006],[0.6842,0.6287,0.0075],[0.2787,0.6318,0.0125],[0.2307,0.6297,0.006],[0.5825,0.633,0.0095],[0.3004,0.6314,0.0055],[0.4416,0.6343,0.006],[0.1417,0.6345,0.0035],[0.5676,0.6387,0.008],[0.1829,0.6376,0.0045],[0.633,0.6427,0.0105],[0.3392,0.6412,0.007],[0.4077,0.6456,0.0115],[0.6848,0.6462,0.0115],[0.8095,0.6448,0.0095],[0.4716,0.6495,0.012],[0.5671,0.6542,0.0135],[0.6438,0.6482,0.0025],[0.6607,0.6602,0.0175],[0.2777,0.6548,0.003],[0.793,0.6641,0.016],[0.3627,0.6658,0.012],[0.6476,0.6673,0.0025],[0.4507,0.675,0.0115],[0.6037,0.6785,0.0175],[0.8057,0.6733,0.0025],[0.1814,0.6794,0.0025],[0.7937,0.6922,0.0225],[0.5623,0.6907,0.0195],[0.6172,0.6873,0.0025],[0.2855,0.6964,0.009],[0.2777,0.6971,0.0095],[0.7737,0.701,0.0035],[0.4384,0.7025,0.0025],[0.8124,0.7032,0.0025],[0.8199,0.7045,0.0025],[0.4436,0.7193,0.0265],[0.4672,0.7314,0.004],[0.4263,0.7315,0.0025],[0.4228,0.7325,0.0025],[0.7285,0.7517,0.0315],[0.7006,0.7614,0.005],[0.7525,0.7637,0.0025],[0.1727,0.7992,0.02],[0.4677,0.8729,0.003],[0.486,0.9223,0.0395],[0.4568,0.9226,0.032]],mm={n:0,sicak:0};let GEC=null,MK=null;
function mumYer(){const s=Math.max(W/1600,H/2000);return{x:(W-1600*s)/2,y:(H-2000*s)/2,w:1600*s,h:2000*s}}
function mumYak(i,g=0){const m=MUM[i];if(m.z!==undefined)return;m.z=saat+g;mm.n++}
function mumDok(cx,cy){const r=K.getBoundingClientRect(),q=mumYer();let e=-1,k=54;MUM.forEach((m,i)=>{const d=Math.hypot(q.x+m[0]*q.w-(cx-r.left),q.y+m[1]*q.h-(cy-r.top));if(d<k){k=d;e=i}});if(e>=0&&MUM[e].z===undefined){mumYak(e);vur(.25,1500,.14,'bandpass',.7)}}
function mumCiz(dt){
  GEC??=resim('petra/gece.avif');if(!GEC.complete||!GEC.naturalWidth)return;MK??=document.createElement('canvas');const c=$('#mum'),q=mumYer(),mw=Math.round(W/3),mh=Math.round(H/3);
  if(c.width!==Math.round(W*D)||c.height!==Math.round(H*D)){c.width=Math.round(W*D);c.height=Math.round(H*D)}if(MK.width!==mw||MK.height!==mh){MK.width=mw;MK.height=mh}
  // yanan mum yanındakileri de yakar
  for(const m of MUM){if(m.z===undefined||m.y||saat<m.z+.22)continue;m.y=1;MUM.map((o,j)=>[Math.hypot((o[0]-m[0])*.8,(o[1]-m[1])*1.5),j]).filter(o=>MUM[o[1]].z===undefined).sort((a,b)=>a[0]-b[0]).slice(0,3).forEach((o,k)=>mumYak(o[1],.08+k*.16+R()*.22))}
  const g=MK.getContext('2d'),x=c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,mw,mh);g.scale(1/3,1/3);
  let y=0;for(const m of MUM)if(m.z!==undefined&&saat>m.z)y+=kis((saat-m.z)*1.6);const f=y/MUM.length;mm.sicak+=(f-mm.sicak)*(1-Math.exp(-dt*3));
  if(y<=0){x.clearRect(0,0,c.width,c.height);return}
  const tit=sakin?1:.965+.035*Math.sin(saat*7.1)*Math.sin(saat*3.3),u=mm.sicak,ust=`rgba(255,255,255,${(kis(u*1.04)*tit).toFixed(3)})`,cz=q.y+q.h*.585;
  g.fillStyle=ust;g.fillRect(0,0,W,cz);const gr=g.createLinearGradient(0,cz-1,0,H);gr.addColorStop(0,ust);gr.addColorStop(1,`rgba(255,255,255,${(Math.pow(u,3)*tit).toFixed(3)})`);g.fillStyle=gr;g.fillRect(0,cz,W,H-cz);
  for(const m of MUM){if(m.z===undefined||saat<m.z)continue;const a=kis((saat-m.z)*2.2),o=(m[1]-.572)/.43,rr=(16+o*150)*(H/844)*(.6+.4*a),mx=q.x+m[0]*q.w;if(mx<-rr||mx>W+rr)continue;g.save();g.translate(mx,q.y+m[1]*q.h);g.scale(1,.62);const z=g.createRadialGradient(0,0,0,0,0,rr);z.addColorStop(0,`rgba(255,255,255,${a})`);z.addColorStop(.45,`rgba(255,255,255,${a*.8})`);z.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=z;g.fillRect(-rr,-rr,rr*2,rr*2);g.restore()}
  x.globalCompositeOperation='copy';x.drawImage(MK,0,0,c.width,c.height);x.globalCompositeOperation='source-in';x.drawImage(GEC,q.x*D,q.y*D,q.w*D,q.h*D);x.globalCompositeOperation='source-over';
  yaz($('#myaz'),f>.97?'Haftanın birkaç gecesi yol gerçekten böyle aydınlatılıyor: binden fazla mum, tek bir lamba yok.':f>.05?'Alev yanındakine geçti…':'Yerdeki kâğıt torbalardan birine dokun.');
}
{const s=$('#s8');let b=0;s.addEventListener('pointerdown',e=>{b=1;ac();mumDok(e.clientX,e.clientY)});s.addEventListener('pointermove',e=>{if(b)mumDok(e.clientX,e.clientY)});for(const o of['pointerup','pointercancel'])s.addEventListener(o,()=>b=0)}

/* ---------- 9: Manastır ---------- */
const mn={z:1,t:0,k:null};
function mnCiz(dt){
  const m=$('#z9 img');mn.k??=(()=>{const k=resim('petra/kapi.avif');k.style.cssText='width:auto;height:auto;object-fit:fill;max-width:none';Z[9].append(k);return k})();
  if(p>8.9&&p<9.1)mn.t+=dt;else if(p<8.3||p>9.7)mn.t=0;const h=mn.t>2.3?1:0;mn.z+=((h?0:1)-mn.z)*(sakin?1:1-Math.exp(-dt*(h?1.15:30)));
  const s0=Math.max(H/1800,W/2700),z=s0*Math.pow(3.12,mn.z),cx=.5185*2700,cy=lerp(.5,.72,mn.z)*1800,x=kis(W/2-cx*z,W-2700*z,0),y=kis(H/2-cy*z,H-1800*z,0);
  m.style.width='2700px';m.style.height='1800px';m.style.transform=`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${z.toFixed(4)})`;
  const k=mn.k;k.style.width=2700*.197+'px';k.style.height=1800*.32+'px';k.style.transform=`translate3d(${(x+2700*.42*z).toFixed(1)}px,${(y+1800*.56*z).toFixed(1)}px,0) scale(${z.toFixed(4)})`;k.style.opacity=yum(.12,.4,mn.z);
  const u=mn.z<.35;yaz2($('#mbas'),u?'Hâlâ|oradalar':'Şu iki kişiyi|görüyor musun?');yaz($('#nyaz'),u?'Burası Manastır: 47 metre boy, 48 metre en. Hazine’den de büyük ama vadinin tepesinde, yolu uzun.':'Yüzlerce basamak çıktılar. Arkalarındaki kapı 8 metre.');
}

/* ---------- 10: dağı oyan başkaları ---------- */
const NIS=[['hegra','Hegra','Suudi Arabistan, 1. yüzyıl','Aynı ustalar, Nebatilerin öbür kenti. Bu mezar yarım kalmış: üstü pürüzsüz, altı hâlâ ham kaya. Yukarıdan aşağı oyduklarının en iyi kanıtı.'],['myra','Myra','Antalya, MÖ 4. yüzyıl','Petra’dan 400 yıl önce Likyalılar oydu. Ahşap evlerini taşa kopyaladılar. 1840’ta bir gezgin gördüğünde hâlâ kırmızı, sarı ve maviydiler.'],['ebu','Ebu Simbel','Mısır, MÖ 13. yüzyıl','Firavun II. Ramses kendini dört kez oydurdu. 1968’de baraj gölü yutmasın diye tapınak parça parça kesilip yukarı taşındı.'],['ellora','Kailasa','Hindistan, 8. yüzyıl','Bina gibi duruyor ama tek parça. Dağın tepesinden başlayıp avluyla birlikte 32 metre aşağı oydular.'],['lalibela','Lalibela','Etiyopya, 12-13. yüzyıl','Yere doğru oyulmuş yapı. Çatısı toprakla aynı hizada, kapısı çukurun dibinde.'],['kapadokya','Kapadokya','Nevşehir','Kayası sertleşmiş volkan külü, kolay yontulur. İçine kiliseler, evler, yer altı şehirleri oydular.']];
function nisKur(){const n=$('#nisler');if(n.children.length)return;NIS.forEach(v=>{const b=document.createElement('button'),s=document.createElement('span'),a=document.createElement('b');s.append(resim(`petra/${v[0]}.avif`));a.textContent=v[1];b.append(s,a);b.onclick=()=>nisAc(v,b);n.append(b)})}
function nisAc(v,b){const o=$('#oda2'),r=$('span',b).getBoundingClientRect(),k=K.getBoundingClientRect();o.innerHTML='';const d=document.createElement('div'),h=document.createElement('h3'),s=document.createElement('small'),t=document.createElement('p'),g=document.createElement('button');h.textContent=v[1];s.textContent=v[2];t.textContent=v[3];g.className='dugme';g.textContent='Oyuktan çık';d.append(h,s,t,g);o.append(resim(`petra/${v[0]}.avif`),d);o.hidden=false;
  const kes=`inset(${r.top-k.top}px ${k.right-r.right}px ${k.bottom-r.bottom}px ${r.left-k.left}px)`;if(!sakin)o.animate([{clipPath:kes},{clipPath:'inset(0px 0px 0px 0px)'}],{duration:520,easing:'cubic-bezier(.3,.75,.2,1)'});
  nisAc.kapa=()=>{const e=()=>{o.hidden=true;b.focus({preventScroll:true})};if(sakin)return e();o.animate([{clipPath:'inset(0px 0px 0px 0px)'},{clipPath:kes}],{duration:380,easing:'cubic-bezier(.4,0,.6,1)'}).onfinish=e};g.onclick=nisAc.kapa;g.focus({preventScroll:true})}

/* ---------- 11: merdiven gibi sorular ---------- */
const SOR=[['Bunları kim oydu?','Nebatiler. Çadırda yaşayan göçebe Araplardı, kervan parasıyla krallık kurdular. Bugünkü Arap yazısı onların yazısından doğdu.'],['Şehir neden boşaldı?','Ticaret gemilere kaydı, kervan azaldı. 363’teki deprem binaları ve su yollarını yıktı.'],['Gerçekten kayıp mıydı?','Bedeviler hep biliyordu. 1812’de Burckhardt adlı bir İsviçreli, kılık değiştirip rehberine yolu göstertti.'],['Evler nerede?','Kayaya oyulanların çoğu mezar. İnsanlar vadide, taştan örülmüş evlerde yaşadı.'],['Indiana Jones burada mı?','1989 filminde kahraman bu kapıdan girer. İçerideki sahneler ise İngiltere’de bir stüdyoda çekildi.']];
const RNK=['#3a0f07','#451409','#50190c','#5a1f10','#632615'];
SOR.forEach((q,i)=>{const s=$('#basamak'),b=document.createElement('button'),y=document.createElement('p'),t=document.createElement('span');for(const e of[b,y]){e.style.setProperty('--i',4-i);e.style.setProperty('--r',RNK[4-i]);e.style.backgroundPosition=`${i*23}% ${12+i*19}%`}b.textContent=q[0];t.textContent=q[1];y.append(t);b.setAttribute('aria-expanded','false');b.onclick=()=>{const a=!y.classList.contains('ac');$$('p',s).forEach(o=>o.classList.remove('ac'));$$('button',s).forEach(o=>o.setAttribute('aria-expanded','false'));y.classList.toggle('ac',a);b.setAttribute('aria-expanded',a);s.classList.toggle('acik',a)};s.append(b,y)});

/* ---------- yarıktaki toz ---------- */
const MOT=Array.from({length:34},()=>({x:R(),y:R(),b:.6+R()*1.5,h:.2+R(),f:R()*6}));
function motCiz(o){C.fillStyle='#ffe3c4';for(const m of MOT){const y=((m.y-saat*.008*m.h)%1+1)%1,x=.28+.34*m.x+Math.sin(saat*.3*m.h+m.f)*.03;C.globalAlpha=o*(.25+.5*Math.abs(Math.sin(saat*.6*m.h+m.f)));C.beginPath();C.arc(x*W,(.12+.72*y)*H,m.b,0,7);C.fill()}C.globalAlpha=1}

/* ---------- künye ---------- */
const U='Unsplash',FOT=[['Kapak, yarıktan görünen Hazine','Snowscat',U],['Yarık','Tommaso Ubezio, Haci, Kristina Tietjen',U],['Hazine','Mauro Lima',U],['Hazine küpü','Dosseman','CC BY-SA 4.0'],['Ham kaya','Gregorio Nuti',U],['Renkli kaya','Laura Seaman, Damir',U],['Su oluğu','Michael Gunther','CC BY-SA 3.0'],['Kervan gölgesi','Xiaoqian Shen',U],['1839 çizimi','David Roberts, taş baskı Louis Haghe. Wellcome Collection','CC BY 4.0'],['Gece ve mumlar','Filippo Cesarini, Dylan Shaw',U],['Manastır','Tommaso Ubezio',U],['Hegra','Following Hadrian','CC BY-SA 2.0'],['Myra','Ignat Kushnarev',U],['Ebu Simbel','Michael Starkie',U],['Kailasa','Vinayaraj','CC BY-SA 4.0'],['Lalibela','Alastair Rae','CC BY-SA 2.0'],['Kapadokya','Jordi Vich Navarro',U]];
$('#kac').onclick=()=>{const k=$('#kunye');k.hidden=false;k.innerHTML='<h3>Fotoğraflar</h3><p>Hepsi gerçek fotoğraf; kenarından kırpıldı. Gecenin mumsuz hâli aynı fotoğrafın karartılmışıdır, oluktaki su çizimdir. CC lisanslılar Wikimedia Commons’tan.</p><ul></ul>';FOT.forEach(f=>{const l=document.createElement('li');l.textContent=`${f[0]}: ${f[1]} (${f[2]})`;$('ul',k).append(l)})};
$('#kapat').onclick=()=>{const k=$('#kunye');if(!k.hidden){k.hidden=true;return}if(!$('#oda2').hidden){nisAc.kapa();return}if(hSec>=0){parKapa();return}if(suSes)su(0);if(parent!==window)parent.postMessage('kart-kapat','*');else if(history.length>1)history.back();else location.href='index.html'};
$$('[data-git]').forEach(b=>b.onclick=()=>git(+b.dataset.git));
function git(i){Y.scrollTo({top:i*H,behavior:sakin||Math.abs(i-p)>3?'auto':'smooth'})}
addEventListener('keydown',e=>{const n=Math.round(p),t=e.target;if(t.matches?.('input')&&/Arrow/.test(e.key))return;if(e.key=='ArrowDown'||e.key=='PageDown'){e.preventDefault();git(Math.min(SON_S,n+1))}else if(e.key=='ArrowUp'||e.key=='PageUp'){e.preventDefault();git(Math.max(0,n-1))}else if(n===6&&/Left|Right/.test(e.key))kerSec(kis(ker.d+(e.key=='ArrowRight'?1:-1),0,3));else if(e.key=='Escape')$('#kapat').click()});

/* ---------- döngü ---------- */
function yukle(n){if(n>=1&&n<=3&&!HZ.src)HZ.src=HZ.dataset.s;if(n==2&&!$('#kup').src)$('#kup').src=$('#kup').dataset.s;const z=Z[n];if(!z||z.hz)return;z.hz=1;$$('img[data-s]',z).forEach(m=>m.src=m.dataset.s);if(n==1)yurKur();if(n==4)kumKur();if(n==8)GEC??=resim('petra/gece.avif');if(n==10)nisKur()}
let eski=-1;
function arka(){
  const i=Math.floor(p+.0001);if(i!==eski){eski=i;[i,i+1,i-1,i+2].forEach(yukle);if(i!==2&&hSec>=0)parKapa();if(suSes)su(i===5&&suy.ac?.5:0)}
  for(const n of ZN){const z=Z[n],f=p-n;let o=f<=-1||f>=1.02?0:f<0?yum(-.8,-.22,f):n===1?1-yum(.03,.3,f):1;const g=o>.003;z.style.visibility=g?'visible':'hidden';if(g)z.style.opacity=o}
}
function kare(z){
  const dt=Math.min(.05,(z-son)/1000||.016);son=z;saat+=dt;p=Y.scrollTop/H;
  arka();odaCiz(dt);C.setTransform(D,0,0,D,0,0);C.clearRect(0,0,W,H);
  if(p<.9)motCiz(1-yum(.2,.9,p));
  if(p>.2&&p<1.4)yurCiz(dt);
  if(p>2.3&&p<4){kaya3(dt,yum(2.35,2.9,p)*(1-yum(3.25,3.8,p)));oySoz()}
  if(p>3.1&&p<5)kumCiz(dt);
  if(p>4.2&&p<6)suCiz(dt,yum(4.3,4.8,p)*(1-yum(5.2,5.7,p)));
  if(p>5.1&&p<7)kerCiz(dt);if(p>6.1&&p<8)czCiz(dt);if(p>7.1&&p<9)mumCiz(dt);if(p>8.1&&p<10)mnCiz(dt);
  requestAnimationFrame(kare);
}
function olc(){W=K.clientWidth;H=K.clientHeight;D=Math.min(devicePixelRatio||1,2);CV.width=W*D;CV.height=H*D;czOlc();
  const s=Math.max(H/2400,W/1600);HK.s=s;HK.x=kis(W/2-826*s,W-1600*s,0);HK.y=(H-2400*s)/2;$('#noktalar').children.length?parYer():parKur()}
addEventListener('resize',()=>{const o=Math.round(p);olc();Y.scrollTop=o*H});
olc();[0,1,2].forEach(yukle);const bas=+(location.hash.match(/s(\d+)/)||[])[1];if(bas){Y.scrollTop=bas*H;oda.t=bas>=2?1:0}requestAnimationFrame(kare);
window.KB={git,get p(){return p},yur,oy,oyKoy,suy,kumIt,cz,MUM,mumYak,mn,parAc,parKapa,kerSec,nisAc};
})();
