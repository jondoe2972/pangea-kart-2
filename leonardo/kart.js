(()=>{
const $=(s,k=document)=>k.querySelector(s),$$=(s,k=document)=>[...k.querySelectorAll(s)];
const K=$('#k'),CV=$('#cv'),C=CV.getContext('2d'),R=Math.random,PI=Math.PI;
const sakin=matchMedia('(prefers-reduced-motion:reduce)').matches;
const kis=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),lerp=(a,b,t)=>a+(b-a)*t,yum=(a,b,v)=>{v=kis((v-a)/(b-a));return v*v*(3-2*v)};
const SON_S=11,S=Array.from({length:12},(_,n)=>$('#s'+n)),MUR='#2a1c15',KIR='#9a2412';
let W=0,H=0,D=1,saat=0,son=0;
const yaz=(e,t)=>{if(e.textContent!==t)e.textContent=t};
const resim=(s,f)=>{const m=new Image;m.alt='';if(f)m.onload=f;m.src=s;return m};
const bos=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c};
const KAG=resim('leonardo/kagit.avif');
// sayfa tuvalleri
const T={};function tuv(n){const e=$('canvas',S[n]);if(!T[n]){T[n]=e.getContext('2d')}if(e.width!==Math.round(W*D)||e.height!==Math.round(H*D)){e.width=Math.round(W*D);e.height=Math.round(H*D)}const c=T[n];c.setTransform(D,0,0,D,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';c.clearRect(0,0,W,H);c.lineCap=c.lineJoin='round';c.strokeStyle=c.fillStyle=MUR;return c}
// elle çizilmiş gibi, hafif titrek çizgi
const tit=(a,b)=>{const v=Math.sin(a*12.9898+b*78.233)*43758.5453;return v-Math.floor(v)-.5};
function ciz(c,x1,y1,x2,y2,k=1.3,o=1,t=1.6){c.lineWidth=k;c.globalAlpha=o;c.beginPath();c.moveTo(x1,y1);c.quadraticCurveTo((x1+x2)/2+tit(x1,y2)*t*2,(y1+y2)/2+tit(y1,x2)*t*2,x2,y2);c.stroke();c.globalAlpha=1}

/* ---------- ses ---------- */
let AC=null;
function ac(){try{AC??=new(window.AudioContext||webkitAudioContext);AC.resume();return AC}catch(e){return null}}
addEventListener('pointerdown',()=>ac(),{capture:true});
function cin(f,sure,guc,tip='sine',ne=0){if(!AC)return;const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+ne;o.type=tip;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(guc,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+sure);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+sure+.05)}
function hisir(sure,guc,f1,f2,q=.8,tip='bandpass',ne=0){if(!AC)return;const n=AC.sampleRate*sure|0,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++){const t=i/n;d[i]=(R()*2-1)*Math.sin(PI*Math.pow(t,.6))*(.55+.45*Math.sin(i/310+R()*.4))}const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain(),z=AC.currentTime+ne;s.buffer=b;f.type=tip;f.Q.value=q;f.frequency.setValueAtTime(f1,z);f.frequency.exponentialRampToValueAtTime(f2,z+sure);g.gain.value=guc;s.connect(f).connect(g).connect(AC.destination);s.start(z)}
const kagitSes=()=>hisir(.5,.5,900,3600,.5);

/* ---------- defter: köşesinden tutulan sayfa kıvrılıp döner ---------- */
const def={p:0,h:0,sur:0};
const RECT=()=>[[0,0],[W,0],[W,H],[0,H]];
function bol(P,mx,my,nx,ny,ic){const o=[];for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],da=((a[0]-mx)*nx+(a[1]-my)*ny)*ic,db=((b[0]-mx)*nx+(b[1]-my)*ny)*ic;if(da>=0)o.push(a);if(da*db<0){const t=da/(da-db);o.push([lerp(a[0],b[0],t),lerp(a[1],b[1],t)])}}return o}
const yol=(c,P)=>{c.beginPath();P.forEach((a,i)=>i?c.lineTo(a[0],a[1]):c.moveTo(a[0],a[1]));c.closePath()};
function kivir(sayfa,q){
  // köşe M noktasına gider; kat yeri köşe ile M'nin tam ortasından geçer
  const kose=46*(1-q),kal=Math.sin(PI*q),mx=W-2*W*q-kose,my=H-kal*H*.13-kose,dx=W-mx,dy=H-my,u=Math.hypot(dx,dy)||1,nx=dx/u,ny=dy/u,ox=(W+mx)/2,oy=(H+my)/2;
  const kalan=bol(RECT(),ox,oy,nx,ny,-1),don=bol(RECT(),ox,oy,nx,ny,1),ters=don.map(([x,y])=>{const d=2*((x-ox)*nx+(y-oy)*ny);return[x-d*nx,y-d*ny]});
  sayfa.style.clipPath=kalan.length>2?`polygon(${kalan.map(a=>a[0].toFixed(1)+'px '+a[1].toFixed(1)+'px').join(',')})`:'polygon(0 0,0 0,0 0)';
  if(don.length<3)return;const c=C;c.save();
  // alttaki sayfaya düşen gölge
  yol(c,don);c.save();c.clip();const gen=Math.min(u*.42,W*.26),g=c.createLinearGradient(ox,oy,ox+nx*gen,oy+ny*gen);g.addColorStop(0,'rgba(20,12,8,.5)');g.addColorStop(.35,'rgba(20,12,8,.2)');g.addColorStop(1,'rgba(20,12,8,0)');c.fillStyle=g;c.fillRect(0,0,W,H);c.restore();
  // dönen yaprağın arkası
  c.save();c.shadowColor='rgba(20,12,8,.5)';c.shadowBlur=(10+kal*26)*D;c.shadowOffsetX=-3*D;c.shadowOffsetY=5*D;yol(c,ters);c.fillStyle='#c6cfac';c.fill();c.restore();
  yol(c,ters);c.clip();if(KAG.complete&&KAG.naturalWidth){c.save();c.translate(ox,oy);const a=Math.atan2(ny,nx);c.rotate(a);c.scale(-1,1);c.rotate(-a);c.translate(-ox,-oy);c.drawImage(KAG,0,0,W,H);c.restore()}
  const b=u/2+W*.05,h=c.createLinearGradient(ox,oy,ox-nx*b,oy-ny*b);h.addColorStop(0,'rgba(30,18,12,.46)');h.addColorStop(.10,'rgba(30,18,12,.12)');h.addColorStop(.26,'rgba(255,255,240,.42)');h.addColorStop(.55,'rgba(60,45,30,.05)');h.addColorStop(1,'rgba(40,26,18,.20)');c.fillStyle=h;c.fillRect(-W,0,W*2,H);c.restore();
}
function git(i){i=kis(Math.round(i),0,SON_S);if(i!==def.h){def.h=i;kagitSes()}if(sakin)def.p=i}

/* ---------- parmak: önce oyuna sorulur, o istemezse sayfa çevrilir ---------- */
const OYUN={};                                                          // n:{tut(x,y),git(x,y,dx,dy),birak(),eksen:'y'|0}
let el=null;const yerel=e=>{const r=K.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
K.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.target.closest('#kapat,#kunye'))return;const[x,y]=yerel(e),n=Math.round(def.p),o=OYUN[n],d=e.target.closest('button');el={x0:x,y0:y,x,y,t:performance.now(),p0:def.h,o:!d&&o&&Math.abs(def.p-n)<.05&&o.tut(x,y)?o:null,mod:0,v:0};if(el.o&&!el.o.eksen){el.mod='oyun';el.o.git(x,y,0,0,1);try{K.setPointerCapture(e.pointerId)}catch(_){}}});
K.addEventListener('pointermove',e=>{
  if(!el||!e.isPrimary)return;const L=e.getCoalescedEvents?.()||[e];for(const q of L.length?L:[e]){const[x,y]=yerel(q),dx=x-el.x,dy=y-el.y,X=x-el.x0,Y=y-el.y0;
    if(!el.mod&&Math.hypot(X,Y)>8){el.mod=el.o&&Math.abs(Y)>Math.abs(X)*1.1?'oyun':Math.abs(Y)>Math.abs(X)*1.5?'sayfa':'yok';if(el.mod==='sayfa'){el.dik=Math.abs(Y)>Math.abs(X);def.sur=1;kagitSes()}try{K.setPointerCapture(e.pointerId)}catch(_){}}
    if(el.mod==='oyun')el.o.git(x,y,dx,dy);else if(el.mod==='sayfa'){const f=el.dik?-Y/(H*.55):-X/(W*.95);def.p=kis(el.p0+kis(f,-1,1),0,SON_S);el.v=lerp(el.v,el.dik?-dy:-dx,.4)}
    el.x=x;el.y=y}
});
function birak(){if(!el)return;const q=el;el=null;if(q.mod==='oyun')q.o.birak?.();else if(q.mod==='sayfa'){def.sur=0;const f=def.p-q.p0;def.h=kis(q.p0+(f>.2||(f>.03&&q.v>2.5)?1:f<-.2||(f<-.03&&q.v<-2.5)?-1:0),0,SON_S)}else if(q.o&&q.o.eksen)q.o.dokun?.(q.x,q.y)}
for(const o of['pointerup','pointercancel'])K.addEventListener(o,birak);
let tek=0;K.addEventListener('wheel',e=>{if(e.target.closest('#kunye'))return;e.preventDefault();const v=Math.abs(e.deltaY)>Math.abs(e.deltaX)?e.deltaY:e.deltaX;if(performance.now()<tek||Math.abs(v)<8)return;tek=performance.now()+650;git(def.h+Math.sign(v))},{passive:false});
$('#kose').onclick=()=>git(def.h+1);

/* ---------- 0: portre solak taramasıyla çizilir ---------- */
const por={v:[],i:0,m:resim('leonardo/oto.avif')};
function porKur(){if(!W)return;por.w=Math.min(W*1.02,H*.70*1150/1727);por.h=por.w*1727/1150;por.x=(W-por.w)/2;por.y=H*.005;por.ms=bos(por.w*D/2,por.h*D/2);por.ok=bos(por.w*D,por.h*D);por.v=[];for(let i=0;i<1500;i++){const x=R(),y=R(),d=Math.hypot((x-.60)*1.1,(y-.31)*1.25);por.v.push([x,y,d+R()*.16])}por.v.sort((a,b)=>a[2]-b[2]);por.i=por.bas=0;por.son=0}
function porCiz(dt){
  const c=tuv(0);if(!por.m.complete||!por.ms)return;if(sakin||por.son){c.drawImage(por.m,por.x,por.y,por.w,por.h);$('#ad').classList.add('duz');return}
  por.bas+=dt;const h=Math.min(por.v.length,Math.floor(por.v.length*Math.pow(kis((por.bas-.15)/4.2),1.25))),m=por.ms.getContext('2d'),s=por.ms.width;m.lineCap='round';m.strokeStyle='#000';for(;por.i<h;por.i++){const[x,y]=por.v[por.i],b=s*(.10+R()*.07),X=x*s,Y=y*por.ms.height;m.globalAlpha=.75;m.lineWidth=s*(.018+R()*.016);m.beginPath();m.moveTo(X-b*.5,Y-b*.62);m.lineTo(X+b*.5,Y+b*.62);m.stroke()}
  const o=por.ok.getContext('2d');o.globalCompositeOperation='source-over';o.clearRect(0,0,por.ok.width,por.ok.height);o.drawImage(por.ms,0,0,por.ok.width,por.ok.height);o.globalCompositeOperation='source-in';o.drawImage(por.m,0,0,por.ok.width,por.ok.height);c.globalAlpha=.15;c.drawImage(por.m,por.x,por.y,por.w,por.h);c.globalAlpha=1;c.drawImage(por.ok,por.x,por.y,por.w,por.h);
  if(por.i<por.v.length&&por.i>0){const q=por.v[por.i-1],X=por.x+q[0]*por.w,Y=por.y+q[1]*por.h;c.strokeStyle=KIR;for(let i=0;i<4;i++){const z=por.v[Math.max(0,por.i-1-i*3)];ciz(c,por.x+z[0]*por.w-9,por.y+z[1]*por.h-11,por.x+z[0]*por.w+9,por.y+z[1]*por.h+11,1.3,.5)}}
  if(por.bas>3.1)$('#ad').classList.add('duz');if(por.i>=por.v.length)por.son=1;
}

/* ---------- 1: el aynası ---------- */
const ayn={x:.52,y:.30,m:resim('leonardo/yazi.avif')};
function aynKat(){const k=ayn.k=bos(W*D,H*D),c=k.getContext('2d');c.scale(D,D);if(KAG.complete&&KAG.naturalWidth)c.drawImage(KAG,0,0,W,H);const w=W*.90;c.drawImage(ayn.m,W*.06,H*.125,w,w*ayn.m.height/(ayn.m.width||1));c.save();c.translate(W/2,0);c.scale(-1,1);c.fillStyle=KIR;c.textAlign='center';c.font=`400 ${Math.min(W*.082,H*.044)}px Fondamento,serif`;['Okudun işte!','Şifre değil bu,','yalnız ters yazı.'].forEach((s,i)=>c.fillText(s,0,H*.615+i*Math.min(W*.098,H*.052)));c.restore();ayn.hz=ayn.m.complete&&KAG.complete}
OYUN[1]={tut:(x,y)=>Math.hypot(x-ayn.x*W,y-ayn.y*H)<W*.33||(Math.abs(x-ayn.x*W)<W*.12&&y>ayn.y*H&&y<ayn.y*H+W*.62),git(x,y,dx,dy,b){if(b)return;ayn.x=kis(ayn.x+dx/W,.2,.8);ayn.y=kis(ayn.y+dy/H,.18,.72);ayn.el=1;if(ayn.y>.52&&Math.abs(ayn.x-.5)<.16&&!ayn.bit){ayn.bit=1;yaz($('#ayaz'),'Gizlemek için yapmıyordu. Sol eliyle böyle yazmak ona kolay geliyordu, büyük ihtimalle mürekkep de dağılmıyordu.');cin(1320,1.6,.05);cin(1980,1.3,.03,'sine',.09)}}};
function aynCiz(dt){
  const c=tuv(1);if(!ayn.k||ayn.k.width!==Math.round(W*D)||!ayn.hz)aynKat();c.drawImage(ayn.k,0,0,W,H);if(!ayn.el&&!sakin){ayn.x=.5+Math.sin(saat*.6)*.12;ayn.y=.27+Math.sin(saat*.43)*.03}
  const x=ayn.x*W,y=ayn.y*H,r=W*.30;c.save();c.translate(x,y);
  // sap
  c.save();c.shadowColor='#2a1c1570';c.shadowBlur=16*D;c.shadowOffsetY=9*D;const g=c.createLinearGradient(-W*.03,0,W*.03,0);g.addColorStop(0,'#5a3a22');g.addColorStop(.35,'#b98a55');g.addColorStop(.6,'#8a5f38');g.addColorStop(1,'#3f2616');c.fillStyle=g;c.beginPath();c.moveTo(-W*.016,r);c.bezierCurveTo(-W*.05,r+W*.065,-W*.012,r+W*.11,-W*.03,r+W*.195);c.quadraticCurveTo(0,r+W*.235,W*.03,r+W*.195);c.bezierCurveTo(W*.012,r+W*.11,W*.05,r+W*.065,W*.016,r);c.fill();c.beginPath();c.arc(0,0,r+W*.028,0,7);c.fill();c.restore();
  c.save();c.beginPath();c.arc(0,0,r,0,7);c.clip();c.scale(-1,1);c.drawImage(ayn.k,-x,-y,W,H);c.scale(-1,1);const p=c.createLinearGradient(-r,-r,r,r);p.addColorStop(0,'#eef6ff70');p.addColorStop(.32,'#dfeaf530');p.addColorStop(.42,'#ffffff80');p.addColorStop(.5,'#dfeaf520');p.addColorStop(1,'#8fa3b550');c.fillStyle=p;c.fillRect(-r,-r,r*2,r*2);c.restore();
  c.strokeStyle='#2a1c1580';c.lineWidth=1.5;c.beginPath();c.arc(0,0,r,0,7);c.stroke();c.strokeStyle='#e6c08c90';c.beginPath();c.arc(0,0,r+W*.020,3.4,5.4);c.stroke();c.restore();
}

/* ---------- 2: hava vidası ---------- */
const vid={a:.6,v:0,y:0,vy:0,ip:0,ipH:0,mot:0,m:resim('leonardo/vida.avif')};
OYUN[2]={eksen:'y',tut:(x,y)=>y>H*.2&&y<H*.8,git(x,y,dx,dy){if(vid.mot)return;vid.ipH=kis(vid.ipH+dy/H*3,0,1);if(dy>0&&vid.ipH<1){vid.v=Math.min(11,vid.v+dy*.055);if(AC&&saat-(vid.s||0)>.09){vid.s=saat;hisir(.09,.12,500,700+R()*300,3)}}if(vid.v>5&&!vid.g){vid.g=1;yaz($('#vyaz'),'Dönüyor ama kalkmıyor. İnsan gücü buna yetmez, onun yaptığına dair kanıt da yok.')}},birak(){vid.ipH=0}};
$('#motor').onclick=()=>{ac();if(vid.mot)return;vid.mot=.01;yaz($('#vyaz'),'2022’de Maryland Üniversitesi’nde bir drona pervane yerine bu vidalardan dördünü taktılar. Uçtu.');hisir(3.6,.5,90,420,2,'lowpass');for(let i=0;i<26;i++)hisir(.1,.16,240+i*16,300+i*20,2,'bandpass',.3+i*.11-(i*i)*.0012)};
function vidCiz(dt){
  const c=tuv(2),w=Math.min(W,H*.5),cx=W*.47,R0=w*.34,h=w*.36,e=.27;if(vid.mot){vid.mot+=dt;vid.v+=(17-vid.v)*(1-Math.exp(-dt*1.2));if(vid.mot>1.1&&vid.mot<4.2){vid.vy+=W*.9*dt;vid.y+=vid.vy*dt}if(vid.mot>=4.2){vid.y=lerp(vid.y,0,1-Math.exp(-dt*2));vid.v*=Math.exp(-dt*.8);vid.vy=0;if(vid.y>H*1.1)vid.y=H*1.1;if(vid.mot>7)vid.mot=0}}else{vid.v*=Math.exp(-dt*.55);vid.y=vid.v>4?Math.abs(Math.sin(saat*15))*2.5*(vid.v/11):vid.y*Math.exp(-dt*6)}
  vid.ip+=(vid.ipH-vid.ip)*(1-Math.exp(-dt*(vid.ipH?16:3)));if(vid.v<.25&&!sakin)vid.v=.25;vid.a+=vid.v*dt;
  // kendi çizimi, üstte küçük
  c.globalAlpha=.9;c.drawImage(vid.m,W*.58-w*.31,H*.105,w*.62,w*.62*482/736);c.globalAlpha=1;
  const yer=H*.735,alt=yer-w*.29-vid.y,go=kis(1-vid.y/(H*.4));
  if(!vid.gk||vid.gk.width!==Math.round(W*D)){vid.gk=bos(W*D,W*.4*D);const c=vid.gk.getContext('2d'),yer=W*.2;c.scale(D,D);c.lineCap='round';c.strokeStyle=MUR;const go=1;for(let i=0;i<26;i++){const t=i/25*2-1,b=Math.sqrt(1-t*t)*W*.085;ciz(c,cx+t*R0*1.05+b*.6-W*.02,yer-b*.5,cx+t*R0*1.05+b*.6+b*.9,yer+b*.9,1,.38*go)}}c.globalAlpha=go;c.drawImage(vid.gk,0,yer-W*.2,W,W*.4);c.globalAlpha=1;
  const top=(t,r)=>{const a=2*PI*1.62*t+vid.a,q=R0*(1-.42*t)*r;return[cx+Math.cos(a)*q,alt-h*t+Math.sin(a)*q*e,Math.sin(a),a]};
  // ayaklar ve taban halkası
  const taban=yer-vid.y-W*.03;for(const[rx,k]of[[.60,2],[.52,1],[.30,1.2]]){c.lineWidth=k;c.beginPath();c.ellipse(cx,taban,R0*rx,R0*rx*e,0,0,7);c.stroke()}for(let i=0;i<9;i++){const a=i/9*2*PI+vid.a;ciz(c,cx,alt+W*.03,cx+Math.cos(a)*R0*.56,taban+Math.sin(a)*R0*.56*e,Math.sin(a)>0?2.1:1.1,Math.sin(a)>0?1:.6)}
  c.lineWidth=5;c.beginPath();c.moveTo(cx,taban);c.lineTo(cx,alt);c.stroke();
  // ip: direğe sarılı, ucu parmakta
  const ix=W*.90,iy=yer-W*.30+vid.ip*W*.30,sy=alt+W*.055;if(!vid.mot){c.strokeStyle=KIR;for(let i=0;i<4;i++){c.lineWidth=2.2;c.beginPath();c.ellipse(cx,sy+i*4,7,3,0,0,PI);c.stroke()}c.beginPath();c.moveTo(cx+7,sy+5);c.quadraticCurveTo(lerp(cx,ix,.6),sy+(1-vid.ip)*W*.07,ix,iy);c.stroke();c.lineWidth=5;c.beginPath();c.moveTo(ix-11,iy+2);c.lineTo(ix+11,iy-2);c.stroke();if(!vid.g){const n=(saat*.8)%1;c.globalAlpha=Math.sin(PI*n);c.lineWidth=2.2;c.beginPath();c.moveTo(ix,iy+18+n*16);c.lineTo(ix,iy+44+n*16);c.moveTo(ix-7,iy+36+n*16);c.lineTo(ix,iy+45+n*16);c.lineTo(ix+7,iy+36+n*16);c.stroke();c.globalAlpha=1}c.strokeStyle=MUR}
  // yelken: her yarım tur tek parça; öndeki parça direği örter, arkadaki örtmez
  const TUR=1.62,sn=[0],a0=vid.a%(2*PI);for(let k=Math.ceil(a0/PI+1e-6);(k*PI-a0)/(2*PI*TUR)<1;k++){const t=(k*PI-a0)/(2*PI*TUR);if(t>.004&&t<.996)sn.push(t)}sn.push(1);
  for(let k=0;k<sn.length-1;k++){const t0=sn[k],t1=sn[k+1],n=Math.max(3,Math.round((t1-t0)*60)),arka=top((t0+t1)/2,1)[2]<0,dir=()=>{c.lineWidth=5;c.beginPath();c.moveTo(cx,alt-h*t0+1);c.lineTo(cx,alt-h*t1-1);c.stroke()},K1=[],K0=[];for(let i=0;i<=n;i++){const t=lerp(t0,t1,i/n);K1.push(top(t,1));K0.push(top(t,.05))}if(!arka)dir();
    const g=c.createConicGradient?c.createConicGradient(0,cx,alt-h*(t0+t1)/2):c.createLinearGradient(cx-R0,0,cx+R0,0);for(let i=0;i<=24;i++){const th=i/24*2*PI,A=Math.atan2(Math.sin(th)/e,Math.cos(th)),q=.5+.5*Math.cos(A-2.3);g.addColorStop(i/24,`rgb(${lerp(196,238,q)|0},${lerp(200,240,q)|0},${lerp(170,216,q)|0})`)}c.fillStyle=g;yol(c,[...K1,...K0.reverse()]);c.fill();K0.reverse();
    c.lineWidth=.8;c.globalAlpha=.5;c.beginPath();for(let i=0;i<n;i++){const P=K0[i],Q=K1[i],q=.5+.5*Math.cos(Q[3]-2.3),f=.3+q*.5;if(q<.85){c.moveTo(lerp(P[0],Q[0],f),lerp(P[1],Q[1],f));c.lineTo(Q[0],Q[1])}}c.stroke();c.globalAlpha=1;
    c.lineWidth=1.3;c.beginPath();for(let i=0;i<9;i++){const t=(i+.5)/9;if(t>=t0&&t<t1){const P=top(t,.05),Q=top(t,1);c.moveTo(P[0],P[1]);c.lineTo(Q[0],Q[1])}}c.stroke();
    c.lineWidth=2.3;c.beginPath();K1.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));if(!k){c.moveTo(K0[0][0],K0[0][1]);c.lineTo(K1[0][0],K1[0][1])}if(k===sn.length-2){const l=K1.length-1;c.moveTo(K0[l][0],K0[l][1]);c.lineTo(K1[l][0],K1[l][1])}c.stroke();if(arka)dir()}
  c.lineWidth=5;c.beginPath();c.moveTo(cx,alt-h);c.lineTo(cx,alt-h-W*.045);c.stroke();
  if(vid.mot>1&&vid.mot<4){c.strokeStyle=MUR;for(let i=0;i<14;i++){const a=i/14*2*PI+saat,q=R0*(.7+((saat*1.6+i*.37)%1)*.9);ciz(c,cx+Math.cos(a)*q,yer+Math.sin(a)*q*e,cx+Math.cos(a)*(q+16),yer+Math.sin(a)*(q+16)*e,1.2,.5*go)}}
}

/* ---------- 3: kanat; çizimin kendisi eğilir ---------- */
const kan={a:0,h:0,n:0,m:resim('leonardo/kanat.avif')};
OYUN[3]={eksen:'y',tut:(x,y)=>y>H*.15&&y<H*.8,git(x,y,dx,dy){kan.el=saat;kan.h=kis(kan.h+dy/H*4.2,-1,1);const y0=Math.sign(dy);if(y0&&y0!==kan.yon&&Math.abs(kan.h)>.35){kan.yon=y0;kan.n++;hisir(.38,.7,380,170,.7,'lowpass');if(kan.n===6)yaz($('#kyaz'),'Yoruldun mu? Kolla çırpmak yetmiyor. Sonra kuşlara bakıp süzülmeyi düşündü.')}}};
function kanCiz(dt){
  const c=tuv(3);if(!kan.m.complete)return;if((!kan.el||saat-kan.el>2.5)&&!sakin)kan.h=Math.sin(saat*1.5)*.55;kan.a+=(kan.h-kan.a)*(1-Math.exp(-dt*9));
  const m=kan.m,G=W*1.72,g=G*1172/1900,x0=-W*.02,y0=H*.27,xj=.392;
  const cek=(a,o,ky)=>{c.globalAlpha=o;const ad=(o<.5?4:1)/D,A=.15*Math.abs(a);for(let px=0;px<W;px+=ad){const X=(px-x0)/G;let s=X,Y=0,b=1;if(X<xj){const d=(xj-X)/xj;let u=d;for(let i=0;i<3;i++)u=d/(1-A*u);if(u>1)continue;s=xj-u*xj;Y=a*Math.pow(u,1.55)*g*.52;b=1-.12*Math.abs(a)*u}if(s<0||s>1)continue;c.drawImage(m,Math.min(s*m.width,m.width-2),0,ad/G*m.width*1.02,m.height,px,y0+Y+ky,ad,g*b)}c.globalAlpha=1};
  cek(kan.a*.8,.13,H*.03);cek(kan.a,1,0);
}

/* ---------- 4: Haliç köprüsü; 3 sıra 42 taş = 126 ---------- */
const kop={d:0,t:0,is:1,sal:0,tas:[]};
const kopY=()=>({b:H*.535,y:W*.33,x0:W*.03,x1:W*.97});
const kopN=(s,r,q)=>{const x=lerp(q.x0,q.x1,s),k=2*s-1,ic=q.b-q.y*(1-k*k)*.86,kal=W*(.040+.085*k*k);return[x,ic-kal*r/3]};
for(let i=0;i<42;i++)for(let r=0;r<3;r++)kop.tas.push({i,r,k:Math.min(i,41-i)*3+r+R()*4,x:R(),d:(R()-.5)*7,g:R()});
$('#tas').onclick=()=>{ac();const b=$('#tas');if(kop.d===0){kop.d=1;kop.t=0;b.style.opacity=.35;for(let i=0;i<34;i++){const n=.35+i*.088;cin(620+R()*700,.09,.05,'triangle',n);hisir(.05,.3,1500,900,2,'bandpass',n)}}else if(kop.d===2){kop.d=3;kop.t=0;hisir(.8,.6,900,160,.6);yaz($('#pyaz'),'Harç yok, taşlar birbirini sıkıştırarak duruyor.');b.textContent='Deprem yap'}else if(kop.d===3&&kop.sal<=0){kop.sal=2.4;hisir(2.4,1.6,75,55,.5,'lowpass');navigator.vibrate?.([80,40,120,40,90]);yaz($('#pyaz'),'MIT’de küçük bir modelini yapıp zeminini de oynattılar. 126 parça, azıcık eğildi ama yıkılmadı.')}};
function kopCiz(dt){
  const c=tuv(4),q=kopY();kop.t+=dt;if(kop.sal>0)kop.sal-=dt;const sg=kop.sal>0?Math.sin(saat*23)*W*.012*Math.min(1,kop.sal):0,su=q.b+W*.004;
  if(!kop.sb||kop.sb.width!==Math.round(W*D)||kop.sb.height!==Math.round(H*D)){kop.sb=bos(W*D,H*D);kop.tk=bos(W*D,H*D);kop.tas.forEach(t=>t.kn=0);kop.ck=bos(W*D,H*D);kop.ckh=0;{const q=kop.ck.getContext('2d');q.scale(D,D);q.strokeStyle=MUR;q.lineWidth=1.05}const c=kop.sb.getContext('2d');c.scale(D,D);c.lineCap=c.lineJoin='round';c.strokeStyle=MUR;
  // gökyüzü, iki yaka
  
  const kubbe=(x,y,r)=>{c.lineWidth=1.4;c.beginPath();c.arc(x,y,r,PI,0);c.stroke();for(let i=1;i<6;i++)ciz(c,x+r*(i/6),y-r*Math.sqrt(1-(i/6)**2)+2,x+r*(i/6),y-1,.8,.6);ciz(c,x,y-r,x,y-r-7,1.2);c.strokeRect(x-r*1.15,y,r*2.3,r*.7)},min=(x,y,h)=>{ciz(c,x-1.6,y,x-1.6,y-h,1.1);ciz(c,x+1.6,y,x+1.6,y-h,1.1);ciz(c,x-2.5,y-h,x,y-h-9,1.1);ciz(c,x+2.5,y-h,x,y-h-9,1.1);ciz(c,x-3.5,y-h*.72,x+3.5,y-h*.72,1.4)};
  const ty=q.b-W*.13;kubbe(W*.115,ty-W*.015,W*.052);min(W*.030,ty+W*.02,W*.17);min(W*.200,ty+W*.02,W*.15);
  // Galata Kulesi
  const gx=W*.905,gy=ty+W*.02;ciz(c,gx-W*.030,gy,gx-W*.027,gy-W*.145,1.5);ciz(c,gx+W*.030,gy,gx+W*.027,gy-W*.145,1.5);ciz(c,gx-W*.036,gy-W*.145,gx+W*.036,gy-W*.145,1.6);ciz(c,gx-W*.034,gy-W*.147,gx,gy-W*.225,1.5);ciz(c,gx+W*.034,gy-W*.147,gx,gy-W*.225,1.5);for(let i=0;i<14;i++)ciz(c,gx+W*.004+i%2*4,gy-i*W*.0105,gx+W*.026,gy-i*W*.0105-3,.8,.6);
  for(let i=0;i<7;i++){ciz(c,W*(.70+i*.028),ty+W*.02-i%3*4,W*(.712+i*.028),ty+W*.005-i%3*4,1,.6);ciz(c,W*(.712+i*.028),ty+W*.005-i%3*4,W*(.725+i*.028),ty+W*.02-i%3*4,1,.6);ciz(c,W*(.24+i*.02),ty+W*.02-i%2*4,W*(.25+i*.02),ty+W*.008-i%2*4,1,.5)}
  // kıyı
  for(const y of[0,1])for(let i=0;i<20;i++){const x=y?W-i*W*.0085:i*W*.0085,b=(1-i/20);ciz(c,x-6,su-b*W*.045,x+6,su+b*W*.02,1,.55)}
  }
  c.globalAlpha=1;for(let i=0;i<5;i++){const x=W*(.22+i*.14)+Math.sin(saat*.3+i)*9,y=H*(.20+(i*7%5)*.018),k=5+Math.sin(saat*4+i*2)*2;ciz(c,x-10,y-k,x,y,1.2,.7);ciz(c,x,y,x+10,y-k,1.2,.7)}
  c.drawImage(kop.sb,0,0,W,H);
  // su
  for(let i=0;i<24;i++){const y=su+8+i*(H*.715-su)/24,x=W*(((tit(i,7)+.5)+saat*.008*(i%2?1:-1)+9)%1),b=W*(.03+i*.0035);ciz(c,x,y,x+b,y+Math.sin(saat*1.4+i)*1.2,1,.5-i*.006)}
  // gemi
  const gz=kop.d===3?1:0;if(kop.d===3||sakin){const x=((kop.t*.075-.25)%1.4)*W*1,y=su+W*.10+Math.sin(saat*1.6)*1.6,b=W*.075;if(x>-b*2&&x<W+b){c.save();c.translate(x,y);c.rotate(Math.sin(saat*1.6)*.02);c.fillStyle='#dfe6c8';c.lineWidth=1.6;c.beginPath();c.moveTo(-b,-b*.18);c.quadraticCurveTo(-b*.7,b*.36,0,b*.34);c.quadraticCurveTo(b*.9,b*.34,b*1.15,-b*.30);c.quadraticCurveTo(b*.2,b*.02,-b,-b*.18);c.fill();c.stroke();for(let i=0;i<9;i++)ciz(c,-b*.6+i*b*.18,b*.05,-b*.5+i*b*.18,b*.26,.9,.6);ciz(c,0,0,0,-b*1.5,1.8);c.fillStyle='#eef2dc';c.beginPath();c.moveTo(-b*.62,-b*.35);c.quadraticCurveTo(b*.2,-b*.75,b*.18,-b*1.55);c.quadraticCurveTo(b*.95,-b*.8,b*.72,-b*.2);c.quadraticCurveTo(0,-b*.45,-b*.62,-b*.35);c.fill();c.stroke();c.restore()}}
  // iskele
  if(kop.d<3)kop.is=1;else kop.is+=(0-kop.is)*(1-Math.exp(-dt*2.2));if(kop.is>.02){c.save();c.globalAlpha=1;const du=(1-kop.is)*W*.35;for(let i=2;i<21;i++){const s=i/22,a=kopN(s,0,q);ciz(c,a[0],a[1]+du,a[0],su+du,1.5,.6*kop.is);if(i<20){const b=kopN((i+1)/22,0,q);ciz(c,a[0],a[1]+du+6,b[0],su+du-4,.9,.35*kop.is)}}c.restore()}
  // taşlar
  let bit=1;c.lineWidth=1.05;const on=kop.sal<=0,tc=kop.tk.getContext('2d');tc.setTransform(D,0,0,D,0,0);tc.lineCap=tc.lineJoin='round';tc.strokeStyle=MUR;tc.lineWidth=1.05;for(const t of kop.tas){if(on&&t.kn)continue;const o=kop.d===0?0:kop.d===1?yum(0,.62,kop.t-t.k*.045):1;if(o<1)bit=0;const s=t.i/42,u=(t.i+1)/42,P=[kopN(s,t.r,q),kopN(u,t.r,q),kopN(u,t.r+1,q),kopN(s,t.r+1,q)],e=sg*Math.sin(PI*s*2+t.r*.3),mx=(P[0][0]+P[2][0])/2,my=(P[0][1]+P[2][1])/2;
    if(o<=0){if(kop.d===0&&!kop.ckh){const c=kop.ck.getContext('2d');c.globalAlpha=.30;c.setLineDash([3,4]);yol(c,P);c.stroke()}continue}
    const ek=c0=>{const c=c0;c.save();const f=1-o;c.translate(mx+(t.x*W-mx)*f,my+e+(H*1.05-my)*f-Math.sin(PI*o)*W*.18);c.rotate(t.d*f);c.translate(-mx,-my);const z=lerp(214,240,t.g)-t.r*0;c.fillStyle=`rgb(${z|0},${z+2|0},${z-26|0})`;yol(c,P);c.fill();c.stroke();if(s>.5||t.r===0){for(let i=1;i<4;i++)ciz(c,lerp(P[0][0],P[1][0],i/4),P[0][1]-1,lerp(P[0][0],P[1][0],i/4)-2,lerp(P[0][1],P[3][1],.7),.7,t.r===0?.7:.35,0)}c.restore()};if(o>=1&&on){ek(tc);t.kn=1}else ek(c)}if(on)c.drawImage(kop.tk,0,0,W,H);if(kop.d===0){kop.ckh=1;c.drawImage(kop.ck,0,0,W,H)}
  if(kop.d===1&&bit){kop.d=2;const b=$('#tas');b.style.opacity=1;b.textContent='İskeleyi çek'}
}

/* ---------- 5: Vitruvius ---------- */
const vit={t:0,h:0,m:resim('leonardo/vitruvius.avif')};
const VP={bs:[[[553,882],[730,887],[718,1000],[705,1190],[818,1236],[806,1276],[528,1276],[588,1190],[545,1080]]],
 ks:[[[134,396],[250,414],[400,430],[515,437],[520,492],[390,496],[250,492],[134,478]],[[1168,396],[1050,408],[900,425],[775,437],[775,487],[900,494],[1060,489],[1168,480]]],
 ku:[[[160,245],[260,250],[300,308],[420,350],[515,384],[550,408],[515,436],[395,408],[300,382],[230,344],[162,292]],[[1146,245],[1040,250],[1010,298],[880,353],[790,380],[745,403],[790,438],[905,407],[1000,378],[1090,334],[1152,287]]],
 bu:[[[549,725],[500,830],[485,890],[398,1000],[362,1110],[288,1150],[310,1202],[388,1216],[402,1120],[470,1000],[556,890],[553,760]],[[735,700],[790,820],[806,920],[882,1050],[922,1140],[1012,1150],[1002,1192],[893,1222],[880,1150],[798,1060],[733,890],[735,760]]]};
OYUN[5]={eksen:'y',tut:(x,y)=>y>H*.2&&y<H*.78,git(x,y,dx,dy){vit.h=kis(vit.h-dy/H*3.2);vit.el=1},birak(){vit.h=vit.h>.5?1:0;cin(vit.h?660:440,1.2,.05);vitYaz()},dokun(){vit.h=vit.h>.5?0:1;vit.el=1;cin(vit.h?660:440,1.2,.05);vitYaz()}};
const vitYaz=()=>yaz($('#uyaz'),vit.h?'Kollar kalkıp bacaklar açılınca dairenin içine tam oturuyor. Ortası göbeği.':'Kollar yanda, ayaklar bitişikken kareye oturuyor: Boyun, iki kolunun arası kadar.');
function vitCiz(dt){
  const c=tuv(5);if(!vit.m.complete)return;if(!vit.el&&!sakin)vit.h=saat%6>3?1:0;vit.t+=(vit.h-vit.t)*(1-Math.exp(-dt*5));const t=vit.t,s=Math.min(W*1.03,H*.56)/1300,x0=(W-1300*s)/2,y0=H*.235;
  c.save();c.translate(x0,y0);c.scale(s,s);const kes=(P)=>{yol(c,P);c.clip()};
  c.save();c.beginPath();c.rect(-50,118,1400,1200);for(const k in VP)for(const P of VP[k]){P.forEach((a,i)=>i?c.lineTo(a[0],a[1]):c.moveTo(a[0],a[1]));c.closePath()}c.clip('evenodd');c.drawImage(vit.m,0,0);c.restore();
  const uz=(P,o,ox,oy,a)=>{if(o<.01)return;c.save();c.globalAlpha=o;c.translate(ox,oy);c.rotate(a);c.translate(-ox,-oy);kes(P);c.drawImage(vit.m,0,0);c.restore()},A=.10+.90*(1-yum(.25,.8,t)),B=.10+.90*yum(.2,.75,t);
  uz(VP.ks[0],A,515,455,t*.30);uz(VP.ks[1],A,775,455,-t*.30);uz(VP.ku[0],B,530,415,-(1-t)*.28);uz(VP.ku[1],B,765,415,(1-t)*.28);uz(VP.bs[0],A,643,880,0);uz(VP.bu[0],B,553,760,-(1-t)*.22);uz(VP.bu[1],B,735,760,(1-t)*.22);
  // kırmızı tebeşir: kare ya da daire
  c.strokeStyle=KIR;c.lineCap='round';const kq=1-yum(0,.7,t),dq=yum(.3,1,t);for(let k=0;k<2;k++){c.lineWidth=k?4:9;c.globalAlpha=k?.9:.35;if(kq>.01){c.setLineDash([4120*kq,9999]);c.beginPath();c.moveTo(138,1272+k*3);c.lineTo(138+k*3,258);c.lineTo(1165,256+k*3);c.lineTo(1168-k*3,1270);c.closePath();c.stroke()}if(dq>.01){c.setLineDash([3930*dq,9999]);c.beginPath();c.ellipse(651,653+k*2,623,612,0,-PI/2,PI*1.5);c.stroke()}}c.setLineDash([]);c.globalAlpha=1;c.restore();
}

/* ---------- 6: bebek ---------- */
const beb={on:0,b:0,m:resim('leonardo/bebek.avif')};
$('#kalp').onclick=()=>{ac();beb.on=!beb.on;$('#kalp').textContent=beb.on?'Sustur':'Kalbini duy';if(beb.on)yaz($('#byaz'),'Ama rahmin üstündeki çiçek gibi tutamaklar insanda yok. Onları inekte görmüş, buraya da çizmiş.')};
function bebCiz(dt){
  const c=tuv(6);if(!beb.m.complete)return;if(beb.on){beb.z=(beb.z||0)-dt;if(beb.z<=0){beb.z=60/138;beb.b=1;cin(64,.13,.7);cin(50,.12,.55,'sine',.13);hisir(.10,.35,130,70,.8,'lowpass')}}beb.b*=Math.exp(-dt*7);
  const w=Math.min(W*1.10,H*.60),x=(W-w)/2-W*.01,y=H*.165,g=w*1088/1080,bx=x+w*.545,by=y+g*.51,r=w*.215,n=sakin?0:Math.sin(saat*.9)*.006,k=1+beb.b*.022+n;
  const p=c.createRadialGradient(bx,by,r*.1,bx,by,r*2.1);p.addColorStop(0,`rgba(190,60,30,${.10+beb.b*.30})`);p.addColorStop(1,'rgba(190,60,30,0)');c.fillStyle=p;c.fillRect(0,0,W,H);
  c.save();c.beginPath();c.rect(0,0,W,H);c.arc(bx,by,r,0,7,true);c.clip();c.drawImage(beb.m,x,y,w,g);c.restore();c.save();c.beginPath();c.arc(bx,by,r+.4,0,7);c.clip();c.translate(bx,by);c.rotate(n*1.4);c.scale(k,k);c.translate(-bx,-by);c.drawImage(beb.m,x,y,w,g);c.restore();
  if(beb.on){c.strokeStyle=KIR;c.lineWidth=2.4;c.beginPath();const yy=y+g*1.03;for(let i=0;i<=120;i++){const u=i/120,f=((saat*60/138*0+u*4.2-saat*1.15)%1+1)%1,h=f>.40&&f<.6?Math.sin((f-.4)/.2*PI*2)*Math.sin((f-.4)/.2*PI)*W*.06:Math.sin(u*40)*.6;i?c.lineTo(W*.08+u*W*.78,yy-h):c.moveTo(W*.08,yy-h)}c.stroke()}
}

/* ---------- 7: hangi melek ---------- */
const mel={};
function melYer(){const s=Math.max(W/1080,H/2109),w=1080*s,h=2109*s,x=(W-w)*.55,y=(H-h)*.5;$('#s7 img').style.objectPosition='55% 50%';for(const[b,u,v]of[['#m1',.415,.282],['#m2',.63,.285]]){$(b).style.left=x+u*w+'px';$(b).style.top=y+v*h+'px'}}
$('#m1').onclick=()=>{ac();$('#m1').classList.add('sec');yaz($('#mbas'),'Evet, soldaki');yaz($('#myaz'),'Yirmili yaşlarının başındaydı. Derler ki ustası bu figürü görünce bir daha eline fırça almamış.');[523,659,784,1046].forEach((f,i)=>cin(f,1.8,.05,'sine',i*.1))};
$('#m2').onclick=()=>{ac();$('#m2').classList.add('sec','yanlis');if(!$('#m1').classList.contains('sec'))yaz($('#myaz'),'Bu değil. Saçları ışıkta parlayana bak.');cin(220,.5,.06,'triangle')};

/* ---------- 8: çivi ve ipler ---------- */
const civ={t:0,h:0};
OYUN[8]={eksen:'y',tut:()=>true,git(x,y,dx,dy){civ.el=1;const e=civ.h;civ.h=kis(civ.h+dy/H*2.2);if(Math.floor(e*9)!==Math.floor(civ.h*9))cin(300+civ.h*500,.5,.05,'triangle');if(civ.h>.8&&!civ.b){civ.b=1;yaz($('#cyaz'),'Duvarda, ortadaki figürün şakağında küçük bir çivi deliği bulundu. Oraya ip bağlayıp çizgileri çektiği düşünülüyor.')}},birak(){civ.h=civ.h>.45?1:civ.h>.12&&!civ.b?1:0}};
const CIVI=[.4995,.527],IPLER=[[.03,.10],[.31,.12],[.385,.12],[.46,.12],[.54,.12],[.615,.12],[.69,.12],[.97,.10],[.03,.42],[.97,.42]];
function civCiz(dt){
  const c=tuv(8),m=$('#yem');if(!m.naturalWidth)return;civ.t+=(civ.h-civ.t)*(sakin?1:1-Math.exp(-dt*4.5));const o=3300/1794,g1=H*1.02*o*1.12,g2=W*1.0,g=g1*Math.pow(g2/g1,civ.t),h=g/o,nx=lerp(W*.5,W*.4995,civ.t),ny=lerp(H*.46,H*.43,civ.t),x=nx-CIVI[0]*g,y=ny-CIVI[1]*h;
  if(civ.g!==g){civ.g=g;m.style.width=3300+'px';m.style.transform=`translate(${x}px,${y}px) scale(${g/3300})`}const u=y<H*.05&&y+h>H*.9;S[8].classList.toggle('ust',u);
  if(u){const k=c.createLinearGradient(0,0,0,H);k.addColorStop(0,'#120c08b0');k.addColorStop(.22,'#120c0800');k.addColorStop(.66,'#120c0800');k.addColorStop(.86,'#120c08d0');k.addColorStop(1,'#120c08f0');c.fillStyle=k;c.fillRect(0,0,W,H)}
  const q=yum(.12,1,civ.t);IPLER.forEach(([a,b],i)=>{const X=x+a*g-nx,Y=y+b*h-ny,L=Math.hypot(X,Y),r=lerp(0,Math.min(Math.max(L,W*.95),Y<0?(ny-H*.135)/(-Y/L):1e4),yum(i*.03,.7+i*.03,q)),s=civ.el&&Math.abs(civ.h-civ.t)>.01?Math.sin(saat*60+i)*1.2:0;if(r<2)return;c.strokeStyle='#c0371c';ciz(c,nx,ny,nx+X/L*r+s,ny+Y/L*r+s,1.5,.85,0)});
  c.fillStyle='#120c08';c.beginPath();c.arc(nx,ny,lerp(4,2.6,civ.t),0,7);c.fill();c.strokeStyle='#ffdcc0';c.lineWidth=1.2;c.beginPath();c.arc(nx,ny,lerp(9+Math.sin(saat*3)*3,4,civ.t),0,7);c.globalAlpha=1-civ.t*.6;c.stroke();c.globalAlpha=1;
}

/* ---------- 9: Mona Lisa; bakılan yer net, kenarı bulanık (gözün yaptığı gibi) ---------- */
const mon={x:.42,y:.325,hx:.42,hy:.325};
const monGit=(x,y)=>{mon.hx=x/W;mon.hy=y/H;mon.el=1;const a=mon.hy>.425&&mon.hy<.52&&Math.abs(mon.hx-.45)<.26;if(a){mon.d=1;yaz($('#gyaz'),'Dudağına dik bakınca gülüş kaçıyor. Şimdi yeniden gözlerine çık.')}else if(mon.d&&mon.hy<.38)yaz($('#gyaz'),'Gülümsedi. Gülüşü yumuşak gölgelerde saklı: gözün kenarı onu yakalar, tam ortası kaçırır.')};
OYUN[9]={eksen:'y',tut:()=>true,git:monGit,dokun:monGit};
function monCiz(dt){if(!mon.el&&!sakin){mon.hx=.42+Math.sin(saat*.7)*.10;mon.hy=.325}const e=1-Math.exp(-dt*7);mon.x+=(mon.hx-mon.x)*e;mon.y+=(mon.hy-mon.y)*e;const n=$('#net');n.style.maskImage=n.style.webkitMaskImage=`radial-gradient(ellipse ${W*.36}px ${W*.21}px at ${mon.x*W}px ${mon.y*H}px,#000 42%,#0000)`}

/* ---------- 10: notlar, cevap sağdan sola yazılır ---------- */
[['Kaç tablosu var?','Onun olduğu kesin denenler yirmiyi bulmuyor. Defterlerinden ise binlerce sayfa kaldı.'],['Uçan makinesini denedi mi?','Kanıt yok. Defterinde denemeyi düşündüğü yazıyor ama yaptığı bilinmiyor.'],['Mona Lisa neden bu kadar ünlü?','1911’de çalındı, iki yıl kayıptı. Gazeteler durmadan yazdı, yüzünü bütün dünya öğrendi.'],['Kralın kollarında mı öldü?','Öyle anlatılır ama kral o gün büyük ihtimalle başka yerdeydi. 1519’da Fransa’da öldü.'],['Da Vinci soyadı mı?','Hayır, “Vincili” demek. Vinci, doğduğu yerin adı.']].forEach(([s,v])=>{const d=document.createElement('div'),b=document.createElement('button'),q=document.createElement('p'),i=document.createElement('span');b.textContent=s;i.textContent=v;q.append(i);b.setAttribute('aria-expanded','false');b.onclick=()=>{const a=q.classList.contains('ac');$$('#notlar p').forEach(e=>e.classList.remove('ac'));$$('#notlar button').forEach(e=>e.setAttribute('aria-expanded','false'));if(!a){q.classList.add('ac');b.setAttribute('aria-expanded','true');for(let n=0;n<7;n++)hisir(.09,.13,2600+R()*900,3400,2.4,'bandpass',.15+n*.11)}};d.append(b,q);$('#notlar').append(d)});

/* ---------- 11: boş sayfa ---------- */
const bosS={y:[],k:null};
OYUN[11]={tut:(x,y)=>y>H*.13&&y<H*.70,git(x,y,dx,dy,b){if(b)bosS.y.push([[x,y,2.6]]);else{const l=bosS.y.at(-1),v=Math.hypot(dx,dy);if(v<1.2)return;l.push([x,y,lerp(l.at(-1)[2],kis(4.6-v*.16,1.3,4.4),.35)]);if(AC&&saat-(bosS.s||0)>.07){bosS.s=saat;hisir(.08,.09,2700,3300,2.2)}}}};
$('#sil').onclick=()=>{bosS.y=[];hisir(.3,.3,1600,2600,.8)};
function bosCiz(){
  const c=tuv(11),L=bosS.y.length||sakin?bosS.y:(()=>{const n=Math.min(60,Math.floor((saat*26)%110)),a=[];for(let i=0;i<=n;i++){const t=i/60;a.push([W*(.12+t*.30),H*.40+Math.sin(t*13)*H*.035*(1-t*.4),1.6+Math.sin(t*13+1)])}return[a]})(),o=bosS.y.length?1:.45;
  c.setLineDash([2,7]);ciz(c,W*.5,H*.14,W*.5,H*.69,1.2,.45,0);c.setLineDash([]);for(const[ay,r]of[[0,MUR],[1,KIR]]){c.strokeStyle=c.fillStyle=r;for(const l of L){if(l.length===1){c.beginPath();c.arc(ay?W-l[0][0]:l[0][0],l[0][1],2,0,7);c.fill()}for(let i=1;i<l.length;i++){const a=l[i-1],b=l[i];c.globalAlpha=o;c.lineWidth=b[2];c.beginPath();c.moveTo(ay?W-a[0]:a[0],a[1]);c.lineTo(ay?W-b[0]:b[0],b[1]);c.stroke()}}}c.globalAlpha=1;
}

/* ---------- künye, kapat, tuşlar ---------- */
const FOT=[["Portre, Torino, 1512 dolayları", "Leonardo da Vinci", "telifsiz"], ["Ters yazı, Kuş Uçuşu Defteri", "Leonardo Da Vinci", "telifsiz"], ["Hava vidası, Paris B defteri", "fotoğraf Luc Viatour", "telifsiz"], ["Kanat, Atlantik Defteri", "Leonardo da Vinci", "telifsiz"], ["Vitruvius Adamı", "Leonardo da Vinci", "telifsiz"], ["Rahimdeki bebek, Windsor", "Leonardo da Vinci", "telifsiz"], ["Verrocchio ve Leonardo’nun ortak tablosu", "Andrea del Verrocchio / Leonardo da Vinci", "telifsiz"], ["Son Akşam Yemeği", "Leonardo da Vinci", "telifsiz"], ["Mona Lisa", "Leonardo da Vinci", "telifsiz"], ["Defterin kâğıdı", "Anna Savina", "Unsplash"]];
$('#kac').onclick=()=>{const k=$('#kunye');k.hidden=false;k.innerHTML='<h3>Görseller</h3><p>Çizimler ve tablolar Leonardo’nun kendi eserleri. Çizgileri kâğıdından ayrılıp bu defterin kâğıdına kondu, bazıları hareketlendirildi. Dönen vida, köprü ve gemi kodla çizildi. Dosyalar Wikimedia Commons ve Unsplash’ten.</p><ul></ul>';FOT.forEach(f=>{const l=document.createElement('li');l.textContent=`${f[0]}: ${f[1]} (${f[2]})`;$('ul',k).append(l)})};
$('#kapat').onclick=()=>{const k=$('#kunye');if(!k.hidden){k.hidden=true;return}beb.on=0;if(parent!==window)parent.postMessage('kart-kapat','*');else if(history.length>1)history.back();else location.href='index.html'};
$$('[data-git]').forEach(b=>b.onclick=()=>git(+b.dataset.git));
addEventListener('keydown',e=>{const n=Math.round(def.p),t=e.key,y=t=='ArrowUp'?1:t=='ArrowDown'?-1:0;if(t=='Escape')$('#kapat').click();else if(t=='ArrowRight'||t=='PageDown')git(def.h+1);else if(t=='ArrowLeft'||t=='PageUp')git(def.h-1);else if(y){e.preventDefault();if(n===1){ayn.el=1;OYUN[1].git(0,0,(.5-ayn.x)*W*.4,-y*H*.06)}if(n===2){OYUN[2].git(0,0,0,40);vid.ipH=0}if(n===3){kan.h=0;OYUN[3].git(0,0,0,-y*H*.2)}if(n===5){vit.el=1;vit.h=y>0?1:0;vitYaz()}if(n===8){OYUN[8].git(0,0,0,-y*H);}if(n===9)monGit(W*.44,H*(y>0?.325:.465))}});

/* ---------- döngü ---------- */
const CIZ=[porCiz,aynCiz,vidCiz,kanCiz,kopCiz,vitCiz,bebCiz,null,civCiz,monCiz,null,bosCiz];
function yukle(n){const z=S[n];if(!z||z.hz)return;z.hz=1;$$('img[data-s]',z).forEach(m=>m.src=m.dataset.s)}
let eski=-1;
function kare(z){
  const dt=Math.min(.05,(z-son)/1000||.016);son=z;saat+=dt;if(!def.sur){const f=def.h-def.p;if(Math.abs(f)>1.01)def.p=def.h-Math.sign(f);def.p+=(def.h-def.p)*(1-Math.exp(-dt*6.5));if(Math.abs(def.h-def.p)<.0012)def.p=def.h}
  const i=Math.min(SON_S,Math.floor(def.p)),q=def.p-i,n=Math.round(def.p);if(n!==eski){eski=n;[n,n+1,n-1,n+2].forEach(yukle);S.forEach((s,k)=>s.inert=k!==n);$('#kapat').classList.toggle('ak',n===7||n===9);$('#kose').hidden=n===SON_S;if(n!==6&&beb.on)$('#kalp').click()}
  if(n===8)$('#kapat').classList.toggle('ak',S[8].classList.contains('ust'));
  S.forEach((s,k)=>{const g=k===i||k===i+1;s.style.visibility=g?'visible':'hidden';if(g){s.style.zIndex=k===i?2:1;if(k!==i)s.style.clipPath='none'}});
  C.setTransform(D,0,0,D,0,0);C.clearRect(0,0,W,H);if(i<SON_S)kivir(S[i],q);else S[i].style.clipPath='none';
  const don=q>.002&&q<.998;for(const k of don?[i,i+1]:[q>.5?i+1:i])if(CIZ[k]&&(!don||!S[k].cz)){CIZ[k](dt);S[k].cz=1}requestAnimationFrame(kare);
}
function olc(){W=K.clientWidth;H=K.clientHeight;D=Math.min(devicePixelRatio||1,2);CV.width=Math.round(W*D);CV.height=Math.round(H*D);S.forEach(s=>s.cz=0);porKur();ayn.k=null;civ.g=0;melYer()}
addEventListener('resize',olc);document.fonts?.load('40px Fondamento','Şğı').then(()=>ayn.k=null);
olc();const bas=+(location.hash.match(/s(\d+)/)||[])[1];if(bas)def.p=def.h=bas;requestAnimationFrame(kare);
window.KB={git:i=>{def.p=def.h=i},cevir:git,get p(){return def.p},def,por,ayn,vid,kan,kop,vit,beb,civ,mon,monGit,bosS};
})();
