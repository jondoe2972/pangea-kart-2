(()=>{
const $=(s,k=document)=>k.querySelector(s),$$=(s,k=document)=>[...k.querySelectorAll(s)];
const K=$('#k'),F=$('#film'),M=$('#masa'),sakin=matchMedia('(prefers-reduced-motion:reduce)').matches;
const kis=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),lerp=(a,b,t)=>a+(b-a)*t,yum=(a,b,v)=>{v=kis((v-a)/(b-a));return v*v*(3-2*v)},PI=Math.PI,TAU=PI*2,R=Math.random;
const sayi=(v,n=0)=>v.toFixed(n).replace('.',',');
const AN=$$('#film>.s'),N=AN.length,ARA=14;
let W=0,H=0,D=1,ku=0,cur=AN[0],mesgul=0;
const SN={};

/* ---------- yeşil rakamlar: hem saat hem bilgisayar bunları kullanır ---------- */
const SG=['M1.6 .3h8.800l-2.300 2.500H3.900z','M11.500 1.100l-2.300 2.400v5.600l1.300 1.300 1-.9z','M11.500 12.500l-1-.9-1.300 1.300v5.600l2.300 2.400z','M3.900 19.200h4.200l2.300 2.500H1.600z','M.5 12.500l1-.9 1.300 1.300v5.600L.5 20.900z','M.5 1.100l2.300 2.400v5.600L1.500 10.400.5 9.500z','M2.100 11l1.300-1.250h5.200L9.900 11l-1.300 1.250H3.400z'];
const RK={0:'012345',1:'12',2:'01643',3:'01623',4:'5612',5:'05623',6:'056432',7:'012',8:'0123456',9:'012356','-':'6'};
const DG='<svg viewBox="0 0 12 22" aria-hidden="true">'+SG.map(d=>`<path d="${d}"/>`).join('')+'</svg>';
const yak=(g,c)=>{const k=RK[c]||'';for(let j=0;j<7;j++)g.children[j].classList.toggle('y1',k.includes(j))};
const SA=$('#saat');let saS='',saB='';
function saatYaz(s){if(s===saS)return;saS=s;const b=[...s].map(c=>c==':'?':':'0').join('');if(b!==saB){saB=b;SA.innerHTML=[...s].map(c=>c==':'?'<svg class="n" viewBox="0 0 5 22"><path class="y1" d="M1.200 6h2.600v2.600H1.200zM1.200 13.400h2.600V16H1.200z"/></svg>':DG).join('')}[...SA.children].forEach((g,i)=>{if(s[i]!=':')yak(g,s[i])})}
const sn2=s=>{const e=s[0]=='-',p=s.replace('-','').split(':').map(Number);return(e?-1:1)*(p[0]*3600+p[1]*60+p[2])},pd=(v,n)=>String(v).padStart(n,'0');
const zmn=v=>{const e=v<0;v=Math.abs(Math.round(v));return(e?'-':'')+pd(v/3600|0,3)+':'+pd((v/60|0)%60,2)+':'+pd(v%60,2)};
let saG=null;
function saatGit(s){if(s===saS)return;if(sakin||!saS){saatYaz(s);return}saG={a:saS,b:s,t:0}}
function saatYur(dt){if(!saG)return;const g=saG;g.t+=dt/.62;if(g.t>=1){saatYaz(g.b);saG=null;return}if(g.a.includes(':')&&g.b.includes(':'))saatYaz(zmn(lerp(sn2(g.a),sn2(g.b),yum(0,1,g.t))));else saatYaz([...g.b].map((c,i)=>c==':'||g.t>.35+i*.07?c:String(R()*10|0)).join(''))}

/* ---------- sesler: deklanşör, tuş, alarm burada üretilir; insan sesleri NASA kaydı ---------- */
let AC=null;const ses=()=>{try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();AC.resume?.()}catch(e){}return AC};
let GUR=null;const gurultu=()=>{if(GUR)return GUR;GUR=AC.createBuffer(1,AC.sampleRate*.5|0,AC.sampleRate);const d=GUR.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=R()*2-1;return GUR};
function vur(t,f,q,s,g,tip='bandpass'){const b=AC.createBufferSource(),x=AC.createBiquadFilter(),v=AC.createGain();b.buffer=gurultu();x.type=tip;x.frequency.value=f;x.Q.value=q;v.gain.setValueAtTime(g,t);v.gain.exponentialRampToValueAtTime(.0004,t+s);b.connect(x).connect(v).connect(AC.destination);b.start(t,R()*.3,s+.02)}
function klik(){if(!ses())return;const t=AC.currentTime+.005;vur(t,2300,1.200,.03,.34);vur(t+.004,520,1.500,.05,.3);vur(t+.085,1700,1.400,.035,.26);for(let i=0;i<9;i++)vur(t+.13+i*.030,980+i*34,3,.022,.075)}
function tik(){if(!ses())return;const t=AC.currentTime+.003;vur(t,1500,1.800,.02,.26);vur(t+.004,420,1.500,.03,.2)}
function bip(n=1){if(!ses())return;const t=AC.currentTime+.01;for(let i=0;i<n*8;i++){const o=AC.createOscillator(),g=AC.createGain();o.type='square';o.frequency.value=i%2?400:750;g.gain.setValueAtTime(.0001,t+i*.1);g.gain.exponentialRampToValueAtTime(.028,t+i*.1+.012);g.gain.setValueAtTime(.028,t+i*.1+.085);g.gain.exponentialRampToValueAtTime(.0001,t+i*.1+.099);o.connect(g).connect(AC.destination);o.start(t+i*.1);o.stop(t+i*.1+.1)}}
const SES={geri:$('#a-geri'),inis:$('#a-inis'),temas:$('#a-temas'),adim:$('#a-adim')};
const sus=()=>{for(const a of Object.values(SES))if(!a.paused)a.pause()};
let geriOk=0;const geriAc=z=>{if(geriOk||!z&&(ku<1||ku>2)||SN.s2.bas||SN.s2.durum=='uc'||SN.s2.durum=='say')return;geriOk=1;const a=SES.geri;a.muted=true;const p=a.play();if(p)p.then(()=>{if(!SN.s2.bas){a.pause();a.currentTime=SN.s2.durum=='durdu'?SN.s2.t:0}a.muted=false;geriOk=2}).catch(()=>{a.muted=false;geriOk=0})};
['touchend','click','keydown'].forEach(n=>document.addEventListener(n,()=>geriAc(),{passive:true}));

/* ---------- resimler sırası gelince ---------- */
const yuklen=s=>{if(!s||s.dataset.h)return;s.dataset.h=1;$$('[data-s]',s).forEach(m=>{m.src=m.dataset.s;m.decode?.().catch(()=>{})});SN[s.id]?.kur?.()};
function komsu(){[ku,ku+1,ku-1,ku+2].forEach((i,n)=>setTimeout(()=>yuklen(AN[i]),n*160));clearTimeout(komsu.t);komsu.t=setTimeout(()=>{AN.forEach((s,i)=>{const o=SN[s.id];if(o.ac){if(Math.abs(i-ku)>1)o.birak();else if(!mesgul)o.ac()}})},620)}
const taze=c=>{const y=c.cloneNode();c.replaceWith(y);return y};

/* ---------- film: kareler yan yana, çekince makara görünür ---------- */
const NO=[0,1].map(()=>{const e=document.createElement('p');e.className='no';e.setAttribute('aria-hidden','true');F.append(e);return e});
let DX=0,OL=1,KM=null;
function yerlestir(){F.style.transform=OL>.9995&&!DX?'':`scale(${OL.toFixed(4)}) translate3d(${DX.toFixed(2)}px,0,0)`}
const kareNo=s=>s.dataset.no+'   ▸ '+(AN.indexOf(s)+1);
function komsuAc(y){const i=ku+y,b=AN[i];if(!b)return null;yuklen(b);b.classList.add('acik');b.style.transform=`translate3d(${y*(W+ARA)}px,0,0)`;SN[b.id].goster?.();const e=NO[1];e.textContent=kareNo(b);e.style.transform=`translate3d(${y*(W+ARA)}px,0,0)`;return b}
function cekBas(){M.classList.add('cekiliyor');NO[0].textContent=kareNo(cur);NO[0].style.transform=''}
function cekBit(){M.classList.remove('cekiliyor');DX=0;OL=1;yerlestir();AN.forEach(s=>{if(s!==cur){s.classList.remove('acik');s.style.transform=''}});KM=null}
let AN0=null;const canlan=(ms,f,son)=>{if(sakin)ms=1;AN0={t:0,ms,f,son}};
function var_(i){const a=cur;if(a!==AN[i])SN[a.id].cik?.();cur=AN[i];ku=i;cur.style.transform='';cekBit();mesgul=0;K.dataset.i=i;$('#cek-ip').hidden=true;SN[cur.id].gir?.();saatGit(cur.dataset.saat);cur.style.transform='';komsu();history.replaceState?.(null,'','#s'+i)}
function kay(y,hiz=0){ // sürüklemeden bırakınca
  mesgul=1;const d0=DX,s0=OL,h=-y*(W+ARA);canlan(y?300:240,t=>{const e=1-Math.pow(1-t,3);DX=lerp(d0,h,e);OL=lerp(s0,1,yum(.35,1,t));yerlestir()},()=>{y?var_(ku+y):(cekBit(),mesgul=0)})}
function git(i,cek=0){if(mesgul||i===ku||!AN[i])return;mesgul=1;if(i==1||i==2)geriAc(1);const y=i>ku?1:-1,b=AN[i];yuklen(b);
  AN.forEach(s=>{if(s!==cur&&s!==b){s.classList.remove('acik');s.style.transform=''}});
  b.classList.add('acik');b.style.transform=`translate3d(${y*(W+ARA)}px,0,0)`;SN[b.id].goster?.();NO[1].textContent=kareNo(b);NO[1].style.transform=b.style.transform;cekBas();
  if(cek&&!sakin){const p=$('#perde');p.classList.add('kapa');setTimeout(()=>p.classList.remove('kapa'),85)}
  const h=-y*(W+ARA);canlan(cek?560:480,t=>{OL=1-.13*yum(0,.22,t)*(1-yum(.74,1,t));DX=h*yum(.12,.84,t);yerlestir()},()=>var_(i))}
const ileri=c=>git(ku<N-1?ku+1:0,c),onceki=()=>git(ku-1);

/* ---------- parmak ---------- */
let g=null,cekT=0;
F.addEventListener('pointerdown',e=>{if(mesgul||e.button||g)return;g={id:e.pointerId,x:e.clientX,y:e.clientY,t:performance.now(),dx:0,h:[],k:0}});
addEventListener('pointermove',e=>{if(!g||e.pointerId!==g.id)return;const x=e.clientX-g.x,y=e.clientY-g.y;
  if(!g.k){if(Math.hypot(x,y)<9)return;if(SN[cur.id].kendi?.()||Math.abs(x)<Math.abs(y)*1.150){g=null;return}g.k=1;g.x+=Math.sign(x)*9;cekBas();try{F.setPointerCapture(g.id)}catch(e){}SN[cur.id].cekildi?.()}
  let d=e.clientX-g.x;const yo=d<0?1:-1;if(KM?.y!==yo){if(KM?.b){KM.b.classList.remove('acik');KM.b.style.transform=''}KM={y:yo,b:komsuAc(yo)}}
  if(!KM.b)d*=.28;g.dx=d;g.h.push([performance.now(),d]);if(g.h.length>6)g.h.shift();OL=1-.13*yum(0,W*.22,Math.abs(d));DX=d/OL;yerlestir()});
const birak=e=>{if(!g||e.pointerId!==g.id)return;const q=g;g=null;if(!q.k)return;cekT=performance.now();const a=q.h[0],b=q.h[q.h.length-1],v=a&&b&&b[0]>a[0]?(b[1]-a[1])/(b[0]-a[0]):0,y=q.dx<0?1:-1;
  kay(KM?.b&&e.type!='pointercancel'&&(Math.abs(q.dx)>W*.24||v*-y>.42)?y:0)};
addEventListener('pointerup',birak);addEventListener('pointercancel',birak);
K.addEventListener('click',e=>{if(performance.now()-cekT<320){e.stopPropagation();e.preventDefault()}},true);
K.addEventListener('contextmenu',e=>e.preventDefault());
// sahnenin kendi parmak alanı
function parmak(e,o){let id=null;e.addEventListener('pointerdown',q=>{if(id!==null||q.button)return;if(o.bas(q)===false)return;id=q.pointerId;q.stopPropagation();try{e.setPointerCapture(id)}catch(x){}});e.addEventListener('pointermove',q=>{if(q.pointerId===id)o.gez(q)});const b=q=>{if(q.pointerId===id){id=null;o.birak?.(q)}};e.addEventListener('pointerup',b);e.addEventListener('pointercancel',b)}
const nk=e=>{const r=K.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
const belir=(e,t)=>{if(e.textContent===t)return;e.textContent=t;if(!sakin)e.animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:260,easing:'ease-out'})};

/* ================= 0 kapak: folyo parmağın altında parlar ================= */
SN.s0={x:.2,y:.3,e:0,kare(dt,z){const f=$('#folyo');if(this.e>0)this.e-=dt;else{const t=z*.00042;this.hx=.5+.44*Math.sin(t*1.7);this.hy=.42+.16*Math.sin(t*2.300+1)}const k=1-Math.exp(-dt*(this.e>0?14:3));this.x=lerp(this.x,this.hx,k);this.y=lerp(this.y,this.hy,k);f.style.setProperty('--x',(this.x*100).toFixed(1)+'%');f.style.setProperty('--y',(this.y*100).toFixed(1)+'%')}};
addEventListener('pointermove',e=>{if(cur.id=='s0'){const[x,y]=nk(e);SN.s0.hx=x/W;SN.s0.hy=y/H;SN.s0.e=1.200}});
$('#s0').addEventListener('pointerdown',e=>{const[x,y]=nk(e);SN.s0.hx=x/W;SN.s0.hy=y/H;SN.s0.e=1.600});

/* ================= 1 üç kişi ================= */
SN.s1={sec(i){$$('.adam').forEach((b,j)=>{b.classList.toggle('ac',j===i);b.setAttribute('aria-pressed',j===i)});$('#uclu').classList.toggle('sec',i>=0);$('#s1').classList.toggle('secili',i>=0);belir($('#uc-yaz'),i>=0?VERI.uc[i]:'Hangisi kimdi? Birine dokun.')},goster(){this.sec(-1)}};
$$('.adam').forEach((b,i)=>b.onclick=()=>SN.s1.sec(b.classList.contains('ac')?-1:i));

/* ================= 2 kalkış: basılı tuttukça gerçek geri sayım yürür ================= */
SN.s2={t:0,bas:0,durum:'bekle',c:null,cv:$('#kalk'),n:'',kendi(){return this.bas},
 L:[{f:'k1',a:'a-k1',y:'k0',r:[.305,.44,.36,.36],hz:.62,kv:.055},{f:'k2',a:'a-k2',hz:1.300,kv:.075},{f:'k3',a:'a-k3',hz:2.200,kv:.05},{f:'k4',a:'a-k4',hz:1.700,kv:.10}],
 SY:[[.1,9],[1.350,8],[2.500,7],[3.650,6],[4.550,5],[5.550,4],[6.500,3],[7.500,2],[8.500,1],[9.600,0],[10.900,'']],
 AL:[[0,'Dokuz…'],[1.500,'“Ateşleme başlıyor.”'],[4.400,'Beş motor alev aldı ama roket hâlâ bağlı.'],[10.300,'“Bütün motorlar çalışıyor.”'],[12.400,'“Kalkış!”'],[14.700,'Kuleyi geçmesi yaklaşık on iki saniye sürdü.'],[19.600,'110 metre, yaklaşık 2.900 ton.']],
 ac(){if(this.c)return;this.cv=taze(this.cv);this.c=Canli(this.cv,this.L);this.olc()},birak(){if(this.c){this.c.bitir();this.c=null}},olc(){this.c?.boy(W,H,Math.min(D,2))},
 goster(){this.ac();this.sifir()},gir(){this.ac()},cik(){this.dur();this.sifir()},
 sifir(){this.t=0;this.durum='bekle';this.n='';$('#sayi').textContent='';$('#sayi').style.opacity=0;const s=$('#s2');s.classList.remove('basili','bitti','ucuyor');$('#kalk-yaz').textContent='16 Temmuz 1969. Türkiye’de saat 15.32.';$('#kalk-d').textContent='Basılı tut, geri say';$('#kalk-d').hidden=false;try{if(geriOk!=1)SES.geri.currentTime=0}catch(e){}},
 tut(){if(this.durum=='bitti'){this.sifir()}this.bas=1;this.durum='say';$('#s2').classList.add('basili');$('#s2').classList.remove('bitti');const a=SES.geri;a.muted=false;this.sesli=0;try{if(Math.abs(a.currentTime-this.t)>.25)a.currentTime=this.t}catch(e){}const p=a.play();p?.then(()=>{this.sesli=1;geriOk=2;if(this.durum!='say'&&this.durum!='uc')a.pause()}).catch(()=>{})},
 sal(){this.bas=0;if(this.durum=='say'&&this.t<12.200){SES.geri.pause();this.durum='durdu';$('#kalk-yaz').textContent='Sayım durdu. Basılı tut, sürsün.';$('#kalk-d').textContent='Basılı tut';$('#kalk-d').hidden=false}},
 dur(){this.bas=0;SES.geri.pause()},
 kare(dt,z){const c=this.c;if(!c)return;const a=SES.geri;
  if(this.durum=='say'||this.durum=='uc'){if(this.sesli&&!a.paused&&a.currentTime>this.t-.4)this.t=Math.max(this.t,a.currentTime);else this.t+=dt;
   if(this.t>12.300&&this.durum=='say'){this.durum='uc';$('#kalk-d').hidden=true;$('#s2').classList.add('ucuyor')}
   let n=this.n;for(const[s,v]of this.SY)if(this.t>=s)n=v;if(n!==this.n){this.n=n;const e=$('#sayi');e.textContent=n;e.style.opacity=n===''?0:1;if(!sakin&&n!=='')e.animate([{transform:'scale(1.220)',opacity:0},{transform:'scale(1)',opacity:1,offset:.18},{transform:'scale(.97)',opacity:1}],{duration:900,easing:'ease-out'})}
   let al='';for(const[s,v]of this.AL)if(this.t>=s)al=v;if($('#kalk-yaz').textContent!==al)belir($('#kalk-yaz'),al);
   saatYaz(this.t<10.600?zmn(-(+this.n||0)):zmn(Math.floor(this.t-9.600)));
   if(this.t>21.600){this.durum='bitti';this.bas=0;$('#s2').classList.remove('basili');$('#s2').classList.add('bitti');belir($('#kalk-yaz'),'Beş motor saniyede yaklaşık 13 ton yakıt yaktı.');$('#kalk-d').textContent='Bir daha';$('#kalk-d').hidden=false}}
  else if(this.durum=='bekle'&&!saG)saatYaz('-000:00:09');
  const t=this.t,s=(k)=>sakin?0:k,sx=s(Math.sin(z*.071)+Math.sin(z*.113+2)),sy=s(Math.sin(z*.083+1)+Math.sin(z*.127));let i,q,zm,x,y,g_,sr;
  if(t<12.400){const p=yum(1.300,5.400,t);i=0;zm=Math.exp(lerp(Math.log(2.780),Math.log(1.020),p))*(1+.03*(1-yum(0,1.300,t)));x=lerp(.485,.5,p);y=lerp(.62,.53,p);g_=.12+.5*yum(1.500,4,t)+.5*yum(8,12.400,t);sr=.0006*yum(1.500,5,t)+.0018*yum(8.500,12.400,t);i=0}
  else if(t<14.600){q=(t-12.400)/2.200;i=1;zm=1.180-.13*q;x=.53;y=lerp(.55,.46,q);g_=1.100;sr=.0042}
  else if(t<19.500){q=(t-14.600)/4.900;i=2;zm=1.120-.10*yum(0,1,q);x=.42;y=lerp(.60,.44,yum(0,1,q));g_=1;sr=.0026*(1-q*.6)}
  else{q=kis((t-19.500)/3);i=3;zm=1.200-.18*yum(0,1,q);x=.55;y=.42;g_=1;sr=.0008}
  c.ciz(i,x,y,zm,z*.001,sakin?.25:g_,sx*sr,sy*sr,t<12.400?1:Math.max(1,1.500-(t-(i==1?12.400:i==2?14.600:19.500))*4))}};
{const b=$('#kalk-d');parmak(b,{bas(){SN.s2.tut()},gez(){},birak(){SN.s2.sal()}});
 b.addEventListener('keydown',e=>{if((e.key==' '||e.key=='Enter')&&!e.repeat){e.preventDefault();SN.s2.tut()}});b.addEventListener('keyup',e=>{if(e.key==' '||e.key=='Enter')SN.s2.sal()});b.addEventListener('blur',()=>SN.s2.bas&&SN.s2.sal())}

/* ================= 3 yüz on metre: gemi soyula soyula küçülür ================= */
// parçaların roket.avif içindeki yeri: [soldan, üstten, resim genişliği]
const RSP={k2:[0,0,404],k1:[408,0,348],konik:[408,742,248],k3:[760,0,314],hizmet:[760,598,170],kapsul:[760,756,152],kule:[936,598,78]};
SN.s3={n:0,m:110,hm:110,son:1795,
 kur(){const r=$('#roket');for(const k of['k1','k2','k3','konik','hizmet','kapsul','kule']){const[x,y,w,h]=ROKET[k],m=document.createElement('i'),[sx,sy,iw]=RSP[k],q=w/iw;m.id='r-'+k;Object.assign(m.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px',backgroundSize:`${1078*q}px ${1020*q}px`,backgroundPosition:`${-sx*q}px ${-sy*q}px`});r.append(m)}
  const l=new Image;l.src='apollo/lm.avif';l.alt='';l.id='r-lm';Object.assign(l.style,{left:'112px',top:'290px',width:'126px',height:'116px',opacity:0});r.prepend(l)},
 kalan(){const y0=[34,34,164,164,164,164,164][this.n],y1=[1840,1138,1138,682,396,274,210][this.n];return[y0,y1]},
 olc(){this.yerles()},
 yerles(){const s=(H-128)/1806,[a,b]=this.kalan(),ort=(a+b)/2,e=$('#roket'),hy=this.n?H*.44:18+(b-34)*s-(ort-34)*s;this.s=s;
  e.style.transform=`translate3d(${(W*.735-(178+(ort-900)*.038)*s).toFixed(1)}px,${(hy-ort*s).toFixed(1)}px,0) scale(${s.toFixed(4)})`;const u=this.n/6;$('#dunya').style.transform=`translateY(${(sakin?0:u*46).toFixed(1)}%) scale(${(1.180-.18*u).toFixed(3)})`},
 goster(){this.kur1();this.n=0;this.m=this.hm=110;$$('#roket>*').forEach(m=>{m.getAnimations().forEach(a=>a.cancel());m.style.visibility='';m.style.opacity=m.id=='r-lm'?0:1});$('#kapsul-f').classList.remove('ac');$('#s3').classList.remove('bitti');$('#rk-sayi').textContent='110';$('#rk-yaz').textContent='O güne kadar uçan en ağır makine. Ne kadarı eve döndü?';$('#rk-d').textContent='Parçayı bırak';$('#s3').classList.add('tam');this.yerles()},
 kur1(){if(!$('#r-k1'))this.kur()},
 birakP(){if(this.n>=6){this.goster();saatGit('000:02:42');return}const p=VERI.parca[this.n];tik();
  for(const k of p.p){const e=$('#r-'+k),yu=k=='kule';const son=yu?`translate(${240}px,-900px) rotate(34deg)`:`translate(${(this.n%2?-1:1)*60}px,2300px) rotate(${(this.n%2?-1:1)*38}deg)`;const a=e.animate([{transform:'none'},{transform:`translate(0,${yu?-60:70}px)`,offset:.18},{transform:son}],{duration:sakin?1:2100,easing:'cubic-bezier(.5,.02,.8,.5)',fill:'forwards'});a.onfinish=()=>{e.style.visibility='hidden'}}
  if(this.n==4){const l=$('#r-lm');l.style.opacity=1;l.animate([{transform:'none'},{transform:'translate(-330px,150px) rotate(-14deg)',offset:.45},{transform:'translate(-1300px,760px) rotate(-40deg)'}],{duration:sakin?1:3600,easing:'cubic-bezier(.35,.1,.7,.7)',fill:'forwards'})}
  this.n++;this.hm=p.m;$('#s3').classList.remove('tam');belir($('#rk-yaz'),p.b+'. '+p.t);saatGit(p.s);setTimeout(()=>this.yerles(),sakin?0:520);
  if(this.n==6){$('#rk-d').hidden=true;setTimeout(()=>{if(cur.id!='s3'||this.n!=6)return;$('#kapsul-f').classList.add('ac');$('#s3').classList.add('bitti');belir($('#rk-yaz'),'Geriye bu kaldı: üç kişilik, yanık bir koni. Denize indi, uçak gemisine alındı.');$('#rk-d').textContent='Baştan';$('#rk-d').hidden=false},sakin?50:2300)}},
 kare(dt){if(Math.abs(this.m-this.hm)>.04){this.m+=(this.hm-this.m)*(1-Math.exp(-dt*4));if(Math.abs(this.m-this.hm)<.05)this.m=this.hm;$('#rk-sayi').textContent=this.hm%1&&this.m==this.hm?sayi(this.m,1):Math.round(this.m)}}};
$('#rk-d').onclick=()=>SN.s3.birakP();

/* ================= 4 alarm: bilgisayara soruyu sen yaz ================= */
SN.s4={i:0,a:0,SIRA:['VERB','0','5','NOUN','0','9','ENTR'],v:'16',n:'68',r:['00840','-0520','-02900'],
 kur(){const g=$('#bilg-i'),q=(e,b)=>Object.assign(e.style,{left:`calc(${b[0]}*var(--u))`,top:`calc(${b[1]}*var(--u))`,width:`calc(${b[2]}*var(--u))`,height:`calc(${b[3]}*var(--u))`});
  for(const[k,b]of Object.entries(DSKY.lamba)){const e=document.createElement('i');e.className='lmb';e.dataset.l=k;q(e,b);g.append(e)}
  for(const[k,b]of Object.entries(DSKY.tus)){const e=document.createElement('button');e.className='kt';e.dataset.t=k;e.setAttribute('aria-label',k);q(e,b);e.onclick=()=>this.tus(k,e);g.append(e)}
  const e=document.createElementNS('http://www.w3.org/2000/svg','svg');e.id='ekr';e.setAttribute('viewBox','0 0 203 176');q(e,DSKY.ekran);
  const D_=(x,y,k,s=1)=>`<g transform="translate(${x} ${y}) scale(${s}) skewX(-6)" data-k="${k}">${SG.map(d=>`<path d="${d}"/>`).join('')}</g>`,et=(x,y,t,w=52)=>`<rect x="${x}" y="${y}" width="${w}" height="13" rx="1.500" fill="#1f7d56"/><text x="${x+w/2}" y="${y+10}" text-anchor="middle" style="fill:#04130c">${t}</text>`;
  let h=`<rect id="ek-a" x="12" y="8" width="50" height="36" rx="2" fill="#1f7d56"/><text x="37" y="23" text-anchor="middle" style="fill:#04130c">COMP</text><text x="37" y="36" text-anchor="middle" style="fill:#04130c">ACTY</text>`+et(128,6,'PROG')+D_(138,22,'p0')+D_(155,22,'p1')+et(12,48,'VERB')+D_(22,64,'v0')+D_(39,64,'v1')+et(128,48,'NOUN')+D_(138,64,'n0')+D_(155,64,'n1');
  [0,1,2].forEach(j=>{const y=92+j*28;h+=`<path class="cz" d="M12 ${y-3.500}h179v1.400H12z" style="fill:#1f7d56"/>`+[0,1,2,3,4,5].map(i=>D_(48+i*24,y+1,`r${j}${i}`,1)).join('')});e.innerHTML=h;g.append(e)},
 yaz(){const p=(k,c)=>{const g=$(`#ekr [data-k="${k}"]`);if(g)yak(g,c||' ')};p('p0','6');p('p1','3');[0,1].forEach(i=>{p('v'+i,this.v[i]);p('n'+i,this.n[i])});this.r.forEach((s,j)=>{s=s.padStart(6,' ');for(let i=0;i<6;i++)p(`r${j}${i}`,s[i])})},
 lamba(k,c){const e=$(`.lmb[data-l="${k}"]`);if(e)e.className='lmb'+(c?' '+c:'')},
 sirada(){$$('.kt').forEach(b=>b.classList.toggle('sira2',this.a==0&&b.dataset.t===this.SIRA[this.i]))},
 goster(){this.i=0;this.a=0;this.v='16';this.n='68';this.r=['00840','-0520','-02900'];$('#bilg-s').classList.remove('ac');this.lamba('PROG','sonuk');this.lamba('OPR ERR');this.lamba('RESTART');this.yaz();this.sirada();$('#al-bas').textContent='Alarm';$('#al-yaz').textContent='Ay’a 10 kilometre kala PROG lambası yandı. Yanan tuşlara sırayla bas, ne olduğunu sor.'},
 tus(k,e){tik();e.classList.add('bas');setTimeout(()=>e.classList.remove('bas'),110);if(this.a)return;
  if(k!==this.SIRA[this.i]){this.lamba('OPR ERR','yan');clearTimeout(this.h);this.h=setTimeout(()=>this.lamba('OPR ERR'),900);return}
  this.lamba('OPR ERR');if(this.i==0)this.v='';else if(this.i<3)this.v+=k;else if(this.i==3)this.n='';else if(this.i<6)this.n+=k;this.i++;
  if(this.i==7){this.a=1;this.r=['','',''];this.yaz();setTimeout(()=>{if(this.a!=1)return;this.r=['01202','','01202'];this.yaz();bip(2);this.lamba('RESTART','yan');$('#al-bas').textContent='1202';belir($('#al-yaz'),'Bu kodun ne demek olduğunu gemide kimse bilmiyor. Sen olsan?');$('#bilg-s').classList.add('ac')},420)}this.yaz();this.sirada()},
 sec(v){tik();this.a=2;$('#bilg-s').classList.remove('ac');this.lamba('PROG');this.lamba('RESTART');this.v='16';this.n='68';this.r=['00790','-0450','-02700'];this.yaz();saatGit('102:38:53');
  $('#al-bas').textContent=v=='devam'?'Devam':'Dur, daha değil';belir($('#al-yaz'),(v=='devam'?'Houston da öyle dedi, 27 saniyede.':'Houston 27 saniyede “devam” dedi.')+' 24 yaşındaki Jack Garman bütün kodları elle bir kâğıda yazmıştı.')},
 kare(dt,z){const a=$('#ek-a');if(a)a.style.opacity=Math.sin(z*.004)+Math.sin(z*.0071)>.3?1:.12}};
$$('#bilg-s .tus').forEach(b=>b.onclick=()=>SN.s4.sec(b.dataset.v));

/* ================= 5 iniş: gerçek yer, gerçek ses, motor sende ================= */
const ara=(T,v)=>{if(v<=T[0][0])return T[0][1];for(let i=1;i<T.length;i++)if(v<=T[i][0]){const[a,b]=T[i-1],[c,d]=T[i];return lerp(b,d,(v-a)/(c-a))}return T[T.length-1][1]};
SN.s5={c:null,cv:$('#yer'),durum:'hazir',HIZ:[[0,.3],[6,.7],[12,1.1],[20,2.100],[30,3],[50,5],[67,6],[76,7.500],[91,13],[107,16],[122,17.700]],
 kendi(){return this.durum=='uc'},
 ac(){if(this.c)return;this.cv=taze(this.cv);this.hz=0;this.ilk=0;this.c=Inis(this.cv,YER,()=>{this.hz=1;this.kur0()});this.olc()},birak(){if(this.c){this.c.bitir();this.c=null;this.hz=0}},
 olc(){this.q=Math.min(D,1.75);this.c?.boy(W,H,this.q);this.ilk=0;const c=$('#serit canvas');c.width=52*D;c.height=Math.round(H*.34*D)},
 kur0(){this.s=650;this.yan=0;this.vz=-2.700;this.vy=0;this.g=0;this.t=0;this.toz=0;this.eg=0;this.konum();this.P[2]=this.yr+122;this.h=122;this.ek=0},
 konum(){const k=YER.kartal,r=[.342,-.940];const x=k[0]+this.s*.981+this.yan*r[0],y=k[1]+this.s*.193+this.yan*r[1];this.P=[x,y,this.P?this.P[2]:0];this.yr=this.c?.yer?this.c.yer(x,y):0},
 goster(){this.ac();this.durum='hazir';const s=$('#s5');s.className='s acik hazir';$('#in-bas').hidden=false;$('#in-son').hidden=true;$('#in-hiz').textContent='';$('#in-alt').textContent='';$('#toz-o').style.opacity=0;$('#lm').style.opacity=1;if(this.hz)this.kur0()},
 cik(){this.dur();this.durum='hazir'},dur(){SES.inis.pause();SES.temas.pause();clearTimeout(this.z1);clearTimeout(this.z2)},
 basla(){if(!this.hz)return;this.dur();this.kur0();this.durum='uc';this.bas=0;this.dx=0;$('#s5').classList.remove('hazir','bitti');$('#in-bas').hidden=true;$('#in-son').hidden=true;$('#toz-o').style.opacity=0;$('#lm').style.opacity=1;$('#lm').style.transition='';
  const a=SES.inis;try{a.currentTime=3}catch(e){}this.sesli=0;a.play()?.then(()=>{this.sesli=1}).catch(()=>{});const b=SES.temas;b.muted=true;b.play()?.then(()=>{if(this.durum=='uc'){b.pause();b.currentTime=0}b.muted=false}).catch(()=>{b.muted=false})},
 bit(k){this.durum='bit';this.bas=0;SES.inis.pause();const v=Math.abs(this.vz),y=185-this.t,s=$('#in-son'),h=$('h2',s),p=$('p',s),f=$('img',s);
  const T={ok:['Kartal indi',`Saniyede ${sayi(v,1)} metreyle dokundun, ${Math.round(y)} saniyelik yakıtın kaldı. Armstrong yarım metreyle dokunmuştu, onda 45 saniye kalmıştı.`],
   sert:['Sert indin',`Yere saniyede ${sayi(v,1)} metreyle çarptın. Bacaklar yaklaşık 3 metreye kadar denenmişti.`],
   egim:['Yamaca indin','Batı krateri: 180 metre geniş, içi kaya dolu. Armstrong onu görünce üstünden uçup ileri kaydı.'],yakit:['Yakıt bitti','Armstrong’un deposunda 45 saniye kalmıştı. Az daha hızlı in.']}[k];
  h.textContent=T[0];p.textContent=T[1];$('#in-alt').textContent='';$('#in-hiz').textContent='';$('#s5').classList.add('bitti');
  if(k=='ok'){f.hidden=false;const b=SES.temas;b.muted=false;try{b.currentTime=0}catch(e){}b.play()?.catch(()=>{});$('#in-alt').textContent='“Temas ışığı.”';const o=$('#toz-o');o.style.transition='opacity .9s';o.style.opacity=1;this.z1=setTimeout(()=>{$('#in-alt').textContent='';s.hidden=false;if(!sakin)s.animate([{opacity:0},{opacity:1}],{duration:1500,easing:'ease'});$('#in-y').focus?.({preventScroll:true})},sakin?300:1500);this.z2=setTimeout(()=>{o.style.transition='';o.style.opacity=0},3400)}
  else{f.hidden=true;const l=$('#lm');if(!sakin){l.style.transition='transform .9s cubic-bezier(.3,0,.6,1)'}this.dv=(this.yan>0?1:-1)*(k=='egim'?24:9);this.z1=setTimeout(()=>{s.hidden=false;if(!sakin)s.animate([{opacity:0},{opacity:1}],{duration:500})},900)}},
 ciz(dt,z){const c=this.c,P=this.P,u=kis(this.h/122),y0=lerp(-.20,-.02,yum(0,1,u)),t=z*.001,sr=sakin||this.durum!='uc'?0:this.g*.8;c.ciz([P[0],P[1],P[2]],y0,1.500,this.toz,t%60);
  const a=c.nokta(P[0],P[1],P[2]),q=c.nokta(P[0],P[1],P[2]+7.040);if(!a||!q)return;const boy=(a[1]-q[1])*H/.775,en=boy*1180/1064,l=$('#lm');if(this.lb!==boy.toFixed(0)){this.lb=boy.toFixed(0);l.style.width=en.toFixed(1)+'px';l.style.height=boy.toFixed(1)+'px'}
  const eg=this.durum=='bit'?(this.dv||0):kis(this.vy*1.500,-11,11);l.style.transform=`translate3d(${(W/2-en/2-W*.03+Math.sin(z*.09)*sr).toFixed(1)}px,${(a[1]*H-boy*.988+Math.sin(z*.13)*sr).toFixed(1)}px,0) rotate(${eg.toFixed(2)}deg)`},
 kare(dt,z){if(!this.hz||!this.P)return;
  if(this.durum=='hazir'){this.ilk=(this.ilk||0)+1;if(this.ilk<4||this.ilk%3==0){this.s=650+Math.sin(z*.0003)*1.500;this.konum();this.h=122;this.P[2]=this.yr+122+Math.sin(z*.0011)*.5;this.ciz(dt,z)}if(saS!=='102:43:26'&&!saG)saatYaz('102:43:26');return}
  if(this.durum=='uc'){const n=Math.max(1,Math.ceil(dt/.02)),d=dt/n;for(let i=0;i<n;i++){this.t+=d;const gz=this.bas&&this.t<185?1:0;this.g+=(gz-this.g)*(1-Math.exp(-d/.16));let az=lerp(-1.150,1.550,this.g);if(this.t<2.800&&!this.bas&&!this.ek)az=(-2.700-this.vz)*2;this.vz=kis(this.vz+az*d,-9,2.200);
    const vf=ara(this.HIZ,this.h);this.vf=vf;this.s-=vf*d;const hd=this.bas?kis(this.dx/W*2.200,-1,1)*lerp(3,11,yum(0,60,this.h)):0;this.vy+=(hd-this.vy)*(1-Math.exp(-d*1.700));this.yan+=this.vy*d;this.P[2]+=this.vz*d;this.konum();this.h=this.P[2]-this.yr;if(this.h<=0||this.t>=185&&this.h<.2)break}
   this.toz=yum(15,2,this.h)*(.45+.55*this.g);$('#toz-o').style.opacity=(yum(7,.4,this.h)*(.32+.30*this.g)).toFixed(3);
   if(this.h<=0){this.h=0;this.P[2]=this.yr;const e=this.c,x=this.P[0],y=this.P[1],q=2.200,m=Math.atan(Math.hypot(e.yer(x+q,y)-e.yer(x-q,y),e.yer(x,y+q)-e.yer(x,y-q))/(2*q))*180/PI;this.ciz(dt,z);this.gos(0);this.bit(this.vz<-3.100?(m>14?'egim':'sert'):m>14?'egim':'ok');return}
   if(this.t>185&&!this.yb){this.yb=1}if(this.t>185&&this.h>30&&this.vz<-6){this.bit('yakit');return}
   this.ciz(dt,z);this.gos(this.h);
   const a=SES.inis,st=this.sesli&&!a.paused?a.currentTime:this.t+3;this.st=st;let al='';for(const[q,v]of VERI.inis)if(st>=q&&st<q+7)al=v;if(this.vz<-4.500&&this.h<70)al='Çok hızlısın. Basılı tut!';if($('#in-alt').textContent!==al)belir($('#in-alt'),al);saatYaz(zmn(sn2('102:43:26')+this.t));this.serit()}
  else if(this.durum=='bit'){if(!this.P)return;this.toz*=Math.exp(-dt*1.500);if($('#in-son img').hidden||$('#in-son').hidden)this.ciz(dt,z)}},
 gos(h){const b=$('#irt b'),t=h<10?sayi(h,1):String(Math.round(h));if(b.textContent!==t){b.textContent=t;b.classList.toggle('uc3',t.length==3&&!t.includes(','))}const y=Math.max(0,185-this.t),v=-this.vz;const s=`<b${v>3?' class="kotu"':''}>${v>=0?'▼':'▲'} ${sayi(Math.abs(v),1)}</b> m/sn<br>yakıt <b${y<45?' class="kotu"':''}>${Math.round(y)}</b> sn`;if(this.hs!==s){this.hs=s;$('#in-hiz').innerHTML=s}},
 serit(){const c=$('#serit canvas'),x=c.getContext('2d'),w=c.width/D,h=c.height/D;x.setTransform(D,0,0,D,0,0);x.fillStyle='#0d0f10';x.fillRect(0,0,w,h);const Y=m=>h-14-Math.sqrt(kis(m,0,125)/125)*(h-28);x.font='600 13px Jost,sans-serif';x.textBaseline='middle';x.fillStyle='#d9d6cf';for(const m of[0,5,20,50,100]){x.fillRect(0,Y(m)-.75,7,1.500);x.fillText(m,10,Y(m))}
  const k=ara(VERI.hayalet,this.st||3),u=(y,r)=>{x.fillStyle=r;x.beginPath();x.moveTo(w-15,y);x.lineTo(w-1,y-7);x.lineTo(w-1,y+7);x.fill()};u(Y(k),'#f0a83c');u(Y(this.h),'#fff')}};
parmak($('#s5'),{bas(e){const o=SN.s5;if(o.durum!='uc'||e.target.closest('button'))return false;o.bas=1;o.ek=1;o.x0=e.clientX;o.dx=0},gez(e){SN.s5.dx=e.clientX-SN.s5.x0},birak(){SN.s5.bas=0;SN.s5.dx=0}});
$('#in-d').onclick=()=>{tik();SN.s5.basla()};$('#in-y').onclick=()=>{tik();SN.s5.basla()};

/* ---------- resim kutusu: ekranı kaplar, içindeki noktalar resme bağlı kalır ---------- */
const kapla=(e,yk=.5)=>{const o=1180/2214,w=Math.max(W,H*o),h=w/o;Object.assign(e.style,{position:'absolute',width:w+'px',height:h+'px',left:(W-w)/2+'px',top:(H-h)*yk+'px',transform:'none',minWidth:0,aspectRatio:'auto'});return[w,h,(W-w)/2,(H-h)*yk]};

// gökyüzü yukarı uzayan fotoğrafın ekrandaki yeri (CSS'teki .gok ile aynı hesap)
const gokle=e=>{const o=1180/2214;if(W/H<=o)return[W,W/o,0,H-W/o];const h=W/o;return[W,h,0,(H-h)*.5]};

/* ================= 6 televizyon: gerçek yayın, gerçek duvarda ================= */
function dort(e,w,h,P){const[[x0,y0],[x1,y1],[x2,y2],[x3,y3]]=P,a1=x1-x2,a2=x3-x2,a3=x0-x1+x2-x3,b1=y1-y2,b2=y3-y2,b3=y0-y1+y2-y3,d=a1*b2-a2*b1,g_=(a3*b2-a2*b3)/d,q=(a1*b3-a3*b1)/d;const m=[(x1-x0+g_*x1)/w,(y1-y0+g_*y1)/w,0,g_/w,(x3-x0+q*x3)/h,(y3-y0+q*y3)/h,0,q/h,0,0,1,0,x0,y0,0,1];e.style.transform=`matrix3d(${m.map(v=>+v.toFixed(8)).join(',')})`}
SN.s6={olc(){const[w,h]=kapla($('#tvk'),.3);dort($('#tv'),560,420,[[.3899,.2404],[.8591,.2345],[.8554,.4234],[.3964,.4249]].map(p=>[p[0]*w,p[1]*h]))},
 goster(){this.olc();$('#tv-yaz').textContent='Yaklaşık 600 milyon kişi izledi: o gün yaşayan her altı insandan biri.';$('#tv-d').textContent='O cümleyi dinle';this.k=0},
 ara(t){const v=$('#tv'),q=()=>{try{v.currentTime=t}catch(e){}};if(v.readyState<1){v.addEventListener('loadedmetadata',()=>this.ara(t),{once:true});return}if(v.seekable.length&&v.seekable.end(0)>1||this.bl)q();else{this.bl=1;fetch('apollo/tv.mp4').then(r=>r.blob()).then(b=>{v.src=URL.createObjectURL(new Blob([b],{type:'video/mp4'}));v.addEventListener('loadedmetadata',()=>{try{v.currentTime=t}catch(e){}v.play().catch(()=>{})},{once:true});v.load()}).catch(()=>{})}},
 gir(){const v=$('#tv');this.ara(36);v.play().catch(()=>{})},cik(){$('#tv').pause();SES.adim.pause()},
 dinle(){const a=SES.adim,v=$('#tv');if(!a.paused){a.pause();a.currentTime=0;$('#tv-d').textContent='O cümleyi dinle';return}try{a.currentTime=0}catch(e){}this.ara(8);v.play().catch(()=>{});a.play()?.catch(()=>{});saatGit('109:24:23');$('#tv-d').textContent='Sus';belir($('#tv-yaz'),'“Bir insan için küçük bir adım,')}};
{const a=SES.adim;a.addEventListener('timeupdate',()=>{if(cur.id!='s6'||a.paused)return;belir($('#tv-yaz'),a.currentTime<6.200?'“Bir insan için küçük bir adım,':'insanlık için dev bir sıçrama.”')});a.addEventListener('ended',()=>{$('#tv-d').textContent='Bir daha dinle'})}
$('#tv-d').onclick=()=>SN.s6.dinle();

/* ================= 7 toz: yazdığın iz kalır ================= */
SN.s7={c:null,cv:$('#toz'),L:[],z:0,ac(){if(this.c)return;this.cv=taze(this.cv);this.c=Toz(this.cv,'apollo/toz.avif');this.olc();this.bagla()},birak(){if(this.c){this.c.bitir();this.c=null}},
 olc(){this.c?.boy(W,H,Math.min(D,2));if(this.c&&this.L.length)this.yeniden()},yeniden(){this.c.duzle();for(const c of this.L)for(let i=1;i<c.length||i==1;i++){const a=c[i-1],b=c[Math.min(i,c.length-1)];this.c.cizgi(a[0]*W,a[1]*H,b[0]*W,b[1]*H,this.uc())}this.c.ciz()},uc:()=>Math.min(W,520)*.026,
 kur(){try{const s=JSON.parse(localStorage.getItem('apollo-toz')||'[]');if(Array.isArray(s))this.L=s.filter(c=>Array.isArray(c)&&c.length).slice(-60)}catch(e){}},
 sakla(){try{localStorage.setItem('apollo-toz',JSON.stringify(this.L.slice(-60).map(c=>c.map(p=>[+p[0].toFixed(3),+p[1].toFixed(3)]))))}catch(e){}},
 goster(){this.ac();this.yazi()},yazi(){const v=this.L.length>0;$('#toz-d').hidden=!v;$('#toz-yaz').textContent=v?'Rüzgâr yok, yağmur yok. Bıraktığın iz milyonlarca yıl kalır.':'Yanına parmağınla yaz. Bu iz de Aldrin’in ilk denemesi.'},
 bagla(){let p=null,c=null;parmak(this.cv,{bas:e=>{p=nk(e);c=[[p[0]/W,p[1]/H]];this.c.cizgi(p[0],p[1],p[0]+.1,p[1],this.uc());this.c.ciz();$('#s7').classList.add('yaziyor')},gez:e=>{const q=nk(e);if(Math.hypot(q[0]-p[0],q[1]-p[1])<2.500)return;this.c.cizgi(p[0],p[1],q[0],q[1],this.uc());p=q;c.push([q[0]/W,q[1]/H]);this.kirli=1},birak:()=>{this.L.push(c);this.sakla();$('#s7').classList.remove('yaziyor');this.yazi()}})},
 kare(){if(this.c&&this.sl){if(!this.c.sol(.90))this.sl=0;this.c.ciz()}else if(this.kirli){this.kirli=0;this.c.ciz()}}};
$('#toz-d').onclick=()=>{const o=SN.s7;o.L=[];o.sakla();if(sakin)o.c.duzle();else o.sl=1;o.yazi()};

/* ================= 8 vizör: büyüteçle altı şey ================= */
SN.s8={kendi:()=>true,b:new Set,Z:2,olc(){this.K=kapla($('#viz'),.42);const h=$('#viz-h');h.style.backgroundSize=this.K[0]*this.Z+'px '+this.K[1]*this.Z+'px';this.yer()},
 kur(){const d=document.createElement('p');d.id='viz-n';d.setAttribute('aria-hidden','true');d.innerHTML=VERI.viz.map(()=>'<i></i>').join('');$('#s8').append(d);const h=$('#viz-h');h.tabIndex=0;h.setAttribute('role','application');h.setAttribute('aria-label','Büyüteç, ok tuşlarıyla gezer');h.addEventListener('keydown',e=>{const m={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!m)return;e.preventDefault();e.stopPropagation();this.hx+=m[0]*.02;this.hy+=m[1]*.012;this.e=1;this.yer()})},
 goster(){this.hx=.40;this.hy=.36;this.e=0;this.s=null;this.olc();$('#viz-bas').innerHTML='Armstrong<br>nerede?';$('#viz-yaz').textContent='Büyüteci vizörde gezdir. Altı şey saklı.';this.nokta()},
 nokta(){$$('#viz-n i').forEach((e,i)=>e.classList.toggle('ac',this.b.has(i)))},
 yer(){const[w,h]=this.K;this.hx=kis(this.hx,.12,.88);this.hy=kis(this.hy,.16,.64);const e=$('#viz-h'),r=e.offsetWidth/2;e.style.left=this.hx*100+'%';e.style.top=this.hy*100+'%';e.style.backgroundPosition=`${(r-this.hx*w*this.Z).toFixed(1)}px ${(r-this.hy*h*this.Z).toFixed(1)}px`;if(!this.e)return;
  let m=null,md=1;VERI.viz.forEach((v,i)=>{const d=Math.hypot((this.hx-v.x)*w,(this.hy-v.y)*h)/(v.r*w);if(d<md){md=d;m=i}});if(m!==null&&m!==this.s){this.s=m;const v=VERI.viz[m];this.b.add(m);this.nokta();belir($('#viz-bas'),v.b);belir($('#viz-yaz'),v.t+(this.b.size==6?' Altısı da tamam.':''))}},
 kare(dt,z){if(!this.e&&!sakin){this.hx=.42+.10*Math.sin(z*.0007);this.hy=.365+.02*Math.sin(z*.0011);this.yer()}}};
parmak($('#s8'),{bas(e){const o=SN.s8;o.e=1;this.gez(e)},gez(e){const o=SN.s8,[x,y]=nk(e);o.hx=(x-o.K[2])/o.K[0];o.hy=(y-(e.pointerType=='mouse'?0:84)-o.K[3])/o.K[1];o.yer()}});

/* ================= 9 ayna: ışık gerçek hızıyla gider gelir ================= */
SN.s9={t:-1,b:0,D:[.80,-.02],A:[.461,.4585],TS:1.282,olc(){this.K=gokle($('#s9 .f'));const c=$('#lazer');c.width=W*D;c.height=H*D},
 goster(){this.olc();this.t=-1;this.b=0;$('#ay-bas').innerHTML='Ayna<br>bıraktılar';$('#ay-yaz').textContent='Halkanın içindeki ayna, Dünya’dan gelen ışığı geri yollar. Dene.';$('#ay-d').textContent='Lazer gönder';this.ciz(0)},
 at(){tik();this.t=0;this.b=0;$('#ay-yaz').textContent='Lazer Dünya’dan çıktı.'},
 ciz(z){const c=$('#lazer'),x=c.getContext('2d'),[w,h,l,u]=this.K,p=q=>[l+q[0]*w,u+q[1]*h],a=p(this.A),d=[l+this.D[0]*w,-20],s=Math.min(W,520)/393,P=k=>[lerp(d[0],a[0],k),lerp(d[1],a[1],k)];x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);
  const n=this.t<0||this.b?.5+.5*Math.sin(z*.0036):0;if(this.t<0||this.b){x.strokeStyle=`rgba(240,168,60,${.55+.45*n})`;x.lineWidth=2.500*s;x.beginPath();x.arc(a[0],a[1],(24+3*n)*s,0,TAU);x.stroke()}
  if(this.t<0||this.b)return;const T=this.TS,g1=kis(this.t/T),g2=kis((this.t-T)/T),cz=(k0,k1,o)=>{const A=P(k0),B=P(k1);if(Math.hypot(A[0]-B[0],A[1]-B[1])<1)return;const q=x.createLinearGradient(...A,...B);q.addColorStop(0,'rgba(120,255,170,0)');q.addColorStop(1,`rgba(170,255,205,${o})`);x.strokeStyle=q;x.lineCap='round';for(const[e,k]of[[11,.13],[5,.36],[1.800,1]]){x.globalAlpha=k;x.lineWidth=e*s;x.beginPath();x.moveTo(...A);x.lineTo(...B);x.stroke()}x.globalAlpha=1;const r=x.createRadialGradient(...B,0,...B,16*s);r.addColorStop(0,`rgba(235,255,244,${o})`);r.addColorStop(1,'rgba(120,255,170,0)');x.fillStyle=r;x.beginPath();x.arc(...B,16*s,0,TAU);x.fill()};
  if(this.t<T)cz(Math.max(0,g1-.55),g1,1);else{const f=Math.exp(-(this.t-T)*2.600);if(f>.02){const r=x.createRadialGradient(...a,0,...a,70*s);r.addColorStop(0,`rgba(225,255,238,${.95*f})`);r.addColorStop(.25,`rgba(120,255,175,${.45*f})`);r.addColorStop(1,'rgba(120,255,170,0)');x.fillStyle=r;x.beginPath();x.arc(...a,70*s,0,TAU);x.fill()}if(this.t<T*2)cz(1-Math.max(0,g2-.55),1-g2,.8)}},
 kare(dt,z){if(this.t>=0&&!this.b){const o=this.t;this.t+=dt;$('#ay-bas').innerHTML=sayi(Math.min(this.t,this.TS*2),1)+'<br>saniye';if(o<this.TS&&this.t>=this.TS)belir($('#ay-yaz'),'Aynaya çarptı, dönüyor.');if(this.t>=this.TS*2+.05){this.b=1;belir($('#ay-yaz'),'Ay yaklaşık 384.400 kilometre uzakta. Aynalar hâlâ çalışıyor; ölçe ölçe gördük ki Ay her yıl 3,8 santim uzaklaşıyor.');$('#ay-d').textContent='Bir daha'}}this.ciz(z)}};
$('#ay-d').onclick=()=>SN.s9.at();

/* ================= 10 herkes: doğum yılını çevir ================= */
SN.s10={y:1990,h:1990,v:0,E:74,Y0:1930,Y1:2026,kur(){const d=$('#teker div');d.innerHTML=Array.from({length:this.Y1-this.Y0+1},(_,i)=>`<span>${this.Y0+i}</span>`).join('');
  const t=$('#teker');parmak(t,{bas:e=>{this.bs=1;this.x=e.clientX;this.b0=this.h;this.L=[]},gez:e=>{this.h=kis(this.b0-(e.clientX-this.x)/this.E,this.Y0-.4,this.Y1+.4);this.L.push([performance.now(),this.h]);if(this.L.length>5)this.L.shift()},birak:()=>{this.bs=0;const a=this.L[0],b=this.L[this.L.length-1];const v=a&&b&&b[0]>a[0]?(b[1]-a[1])/(b[0]-a[0]):0;this.h=kis(Math.round(this.h+kis(v*780,-26,26)),this.Y0,this.Y1)}});
  t.addEventListener('keydown',e=>{const m={ArrowLeft:-1,ArrowRight:1,ArrowUp:1,ArrowDown:-1,PageUp:10,PageDown:-10}[e.key];if(!m)return;e.preventDefault();e.stopPropagation();this.h=kis(Math.round(this.h)+m,this.Y0,this.Y1)})},
 goster(){this.son=0;this.yaz()},yaz(){const y=Math.round(this.y);if(y===this.son)return;this.son=y;const t=$('#teker');t.setAttribute('aria-valuenow',y);const f=y-1969;belir($('#he-yaz'),(f<0?`O gün ${-f} yaşındaydın. Buradasın.`:f==0?'O yıl doğdun. Belki kundaktaydın, belki yoldaydın.':`Doğmana ${f} yıl var. Ama büyüklerin burada.`)+' Kadrajda olmayan tek kişi, deklanşöre basan Collins.')},
 kare(dt){this.y+=(this.h-this.y)*(1-Math.exp(-dt*(this.bs?40:9)));$('#teker div').style.transform=`translate3d(${(-(this.y-this.Y0)*this.E).toFixed(1)}px,0,0)`;this.yaz()}};

/* ================= 11 gümrük ================= */
SN.s11={kur(){$('#form').innerHTML='<h3>Gümrük bildirimi</h3><dl>'+VERI.form.map(f=>`<dt>${f[0]}</dt><dd>${f[1]}</dd>`).join('')+'</dl><svg id="muhur" viewBox="0 0 150 150" aria-hidden="true"><defs><path id="mh" d="M75 75m-50 0a50 50 0 1 1 100 0a50 50 0 1 1-100 0"/></defs><g fill="none" stroke="currentColor"><circle cx="75" cy="75" r="70" stroke-width="4"/><circle cx="75" cy="75" r="42" stroke-width="2"/></g><text><textPath href="#mh" startOffset="4%" textLength="296">AY’DAN GELDİ, BEYAN ETTİ</textPath></text><path fill="currentColor" d="M75 45c4 8 9 13 9 24l10 12v10l-10-5v7H66v-7l-10 5V81l10-12c0-11 5-16 9-24z"/></svg>'},
 goster(){$('#muhur')?.classList.remove('ac');$('#gu-d').textContent='Mührü bas';$('#gu-bas').innerHTML='Gümrükten<br>geçtiler'},
 bas(){const m=$('#muhur');if(m.classList.contains('ac')){this.goster();return}m.classList.add('ac');if(ses()){const t=AC.currentTime;vur(t,150,1,.16,.7,'lowpass');vur(t,900,1,.04,.25)}if(!sakin)$('#form').animate([{transform:'rotate(-1.200deg)'},{transform:'rotate(-1.200deg) translateY(5px) scale(.992)'},{transform:'rotate(-1.200deg)'}],{duration:240,delay:90});belir($('#gu-bas'),'Sonra 21 gün karantina');$('#gu-d').textContent='Mührü sil'}};
$('#gu-d').onclick=()=>SN.s11.bas();

/* ================= 12 altı iniş ================= */
const YRO={11:[14,-4,8,-24],12:[-15,0,-26,-24],14:[15,2,8,2],15:[-6,-8,-10,-32],16:[4,14,8,2],17:[16,-8,10,-26]};
SN.s12={kur(){const g=$('#ay-n');VERI.ay.forEach((a,i)=>{const b=document.createElement('button');b.className='yr';b.dataset.i=i;b.setAttribute('aria-label','Apollo '+a.n);if(a.e===null){b.classList.add('on3');b.textContent='Apollo 13 inemedi'}else{const la=a.e*PI/180,lo=a.b*PI/180,o=YRO[a.n];b.innerHTML=`<span>${a.n}</span>`;b.style.left=50+49.600*Math.cos(la)*Math.sin(lo)+'%';b.style.top=50-49.600*Math.sin(la)+'%';b.style.marginLeft=-24+o[0]+'px';b.style.marginTop=-24+o[1]+'px';b.style.setProperty('--dx',24-o[0]+'px');b.style.setProperty('--dy',24-o[1]+'px');b.style.setProperty('--sx',o[2]+'px');b.style.setProperty('--sy',o[3]+'px')}b.onclick=()=>this.ac_(i);g.append(b)});
  const d=document.createElement('button');d.className='tus';d.id='ay-kpt';d.textContent='Haritaya dön';d.hidden=true;d.onclick=()=>this.kapa();$('#s12').append(d)},
 goster(){this.kapa(1)},ac_(i){const a=VERI.ay[i],f=$('#ay-f');this.i=i;const m=new Image;m.onload=()=>{if(this.i!==i)return;f.src=m.src;f.classList.add('ac')};m.src='apollo/n'+a.n+UZANTI_(a.n);f.alt='Apollo '+a.n+' fotoğrafı';$('#s12').classList.add('foto');belir($('#ai-bas'),'Apollo '+a.n);belir($('#ai-yaz'),a.a+'. '+a.t);saatGit(a.a.match(/\d{4}/)[0]);$('#ay-kpt').hidden=false},
 kapa(s){this.i=null;$('#ay-f').classList.remove('ac');$('#s12').classList.remove('foto');$('#ai-bas').innerHTML='On iki kişi<br>yürüdü';$('#ai-yaz').textContent='Altı uçuş indi, hepsi üç buçuk yıl içinde. Bir numaraya dokun.';$('#ay-kpt').hidden=true;if(!s)saatGit('1969')}};

/* ================= 13 soy ağacı: makarayı parmak çevirir ================= */
SN.s13={p:0,h:0,i:-1,E:66,kur(){this.sp=new Image;this.sp.src='apollo/soy.avif';this.sp.onload=()=>this.serit();const m=$('#makara');parmak(m,{bas:e=>{this.bs=1;this.x=e.clientX;this.b0=this.h;this.L=[]},gez:e=>{this.h=kis(this.b0-(e.clientX-this.x)/this.E,-.35,VERI.soy.length-.65);this.L.push([performance.now(),this.h]);if(this.L.length>5)this.L.shift()},birak:e=>{this.bs=0;const a=this.L[0],b=this.L[this.L.length-1],v=a&&b&&b[0]>a[0]?(b[1]-a[1])/(b[0]-a[0]):0;if(this.L.length<2){const[x]=nk(e),r=m.getBoundingClientRect(),k=K.getBoundingClientRect();this.h=kis(Math.round(this.h+(x-(r.left-k.left+r.width/2))/this.E),0,VERI.soy.length-1)}else this.h=kis(Math.round(this.h+kis(v*170,-3,3)),0,VERI.soy.length-1)}});
  m.addEventListener('keydown',e=>{const q={ArrowLeft:-1,ArrowRight:1,ArrowUp:1,ArrowDown:-1}[e.key];if(!q)return;e.preventDefault();e.stopPropagation();this.h=kis(Math.round(this.h)+q,0,VERI.soy.length-1)})},
 olc(){const c=$('#makara canvas');this.w=$('#makara').clientWidth;c.width=this.w*D;c.height=70*D;this.serit()},
 goster(){this.p=this.h=0;this.i=-1;this.olc();this.degis(0,1)},
 degis(i,ilk){const s=VERI.soy[i],[a,b]=$$('#sin img'),y=i>this.i?1:-1;this.i=i;const m=new Image;const koy=()=>{if(this.i!==i)return;b.src=m.src;b.alt=s.b;b.style.zIndex=1;a.style.zIndex=0;$('#sin').prepend(b);$('#sin').append(b);b.getAnimations().forEach(q=>q.cancel());a.getAnimations().forEach(q=>q.cancel());if(!sakin&&!ilk){b.animate([{transform:`translateY(${-y*100}%)`},{transform:'translateY(3%)',offset:.72},{transform:'none'}],{duration:300,easing:'cubic-bezier(.3,.1,.3,1)'});a.animate([{transform:'none'},{transform:`translateY(${y*100}%)`}],{duration:230,easing:'cubic-bezier(.3,.1,.3,1)',fill:'forwards'})}};m.onload=koy;m.src='apollo/'+s.f+UZANTI_(s.f);
  belir($('#so-bas'),s.b);belir($('#so-yaz'),s.t);if(!ilk||cur.id=='s13')saatGit(String(s.y));$('#makara').setAttribute('aria-valuenow',s.y);const n=VERI.soy[i+1];if(n){const q=new Image;q.src='apollo/'+n.f+UZANTI_(n.f)}},
 serit(){const c=$('#makara canvas'),x=c.getContext('2d'),w=this.w||1,E=this.E;x.setTransform(D,0,0,D,0,0);x.fillStyle='#15110f';x.fillRect(0,0,w,70);const o=w/2-this.p*E;for(let i=-3;i<VERI.soy.length+3;i++){const l=o+(i-.5)*E;if(l>w||l<-E)continue;x.fillStyle='#fff0cf';for(let j=0;j<4;j++)for(const y of[4,59]){x.beginPath();x.roundRect?x.roundRect(l+4+j*16.500,y,9,7,2):x.rect(l+4+j*16.500,y,9,7);x.fill()}if(this.sp?.naturalWidth&&i>=0&&i<VERI.soy.length)x.drawImage(this.sp,i*132,0,132,88,l+2,14,E-4,42);else{x.fillStyle='#2a2320';x.fillRect(l+2,14,E-4,42)}}
  x.strokeStyle='#f0a83c';x.lineWidth=3;x.strokeRect(w/2-E/2+.5,12.500,E-1,45)},
 kare(dt){const e=this.p;this.p+=(this.h-this.p)*(1-Math.exp(-dt*(this.bs?40:10)));if(Math.abs(e-this.p)>.0004)this.serit();const i=kis(Math.round(this.p),0,VERI.soy.length-1);if(i!==this.i)this.degis(i)}};

/* ================= 14 merak edilenler: lamba yanar, cevap gelir ================= */
SN.s14={kur(){const g=$('#lambalar');VERI.merak.forEach((m,i)=>{const p=PANO[i],b=document.createElement('button');b.className='sr';b.textContent=m[0];Object.assign(b.style,{left:p[0]/3.930+'cqw',width:p[2]/3.930+'cqw',top:`calc(${p[1]}*var(--p))`,height:`calc(${p[3]}*var(--p))`});b.onclick=()=>{tik();const a=b.classList.contains('ac');$$('.sr').forEach(q=>{q.classList.remove('ac');q.setAttribute('aria-pressed','false')});if(!a){b.classList.add('ac');b.setAttribute('aria-pressed','true')}belir($('#me-yaz'),a?'Bir lamba yak.':m[1])};b.setAttribute('aria-pressed','false');g.append(b)})},goster(){$$('.sr').forEach(q=>q.classList.remove('ac'));$('#me-yaz').textContent='Bir lamba yak.'}};
SN.s15={};

/* ---------- kontak baskı, künye, düğmeler ---------- */
const KO=$('#kontak'),KN=$('#kun');
function kontakKur(){const d=$('#kontak>div');if(d.children.length)return;for(let r=0;r<N;r+=4){const s=document.createElement('div');s.className='sira';for(let i=r;i<Math.min(N,r+4);i++){const b=document.createElement('button');b.className='kr';b.innerHTML=`<i style="background-position:${i%4*100/3}% ${(i>>2)*100/3}%"></i><span>${AN[i].dataset.ad}</span>`;b.onclick=()=>{kontakKapat();git(i)};s.append(b)}d.append(s)}}
function kontakAc(){kontakKur();KO.hidden=false;K.classList.add('ustte');$('#menu').setAttribute('aria-expanded','true');$$('.kr').forEach((b,i)=>{$('svg',b)?.remove();if(i===ku){b.setAttribute('aria-current','true');b.insertAdjacentHTML('beforeend','<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M20 14C46 2 84 8 92 34s-6 50-40 54S4 70 8 42 34 6 66 9"/></svg>');b.focus({preventScroll:true})}else b.removeAttribute('aria-current')});if(!sakin)KO.animate([{opacity:0},{opacity:1}],{duration:180})}
function kontakKapat(){KO.hidden=true;K.classList.remove('ustte');$('#menu').setAttribute('aria-expanded','false')}
$('#menu').onclick=()=>{if(mesgul)return;SN.s5.durum=='uc'&&cur.id=='s5'&&SN.s5.goster();sus();kontakAc()};
KO.addEventListener('click',e=>{if(!e.target.closest('.kr'))kontakKapat()});
$('#kun-l').innerHTML='<h2 style="position:static">Fotoğraflar, sesler</h2>'+VERI.kunye.map(k=>`<h3>${k[0]}</h3><p>${k[1]}</p>`).join('');
const kunKapat=()=>{KN.hidden=true;K.classList.remove('ustte')};
$('#kun-ac').onclick=()=>{KN.hidden=false;K.classList.add('ustte');$('#kun-l').scrollTop=0;$('#kun-k').focus({preventScroll:true})};$('#kun-k').onclick=kunKapat;
$('#bastan').onclick=()=>git(0);
$('#cek').onclick=()=>{if(mesgul)return;klik();ileri(1)};
$('#kapat').onclick=()=>{if(!KO.hidden){kontakKapat();return}if(!KN.hidden){kunKapat();return}sus();parent.postMessage('kart-kapat','*')};
addEventListener('keydown',e=>{if(e.key=='Escape'){$('#kapat').click();return}if(!KO.hidden||!KN.hidden)return;if(e.key=='ArrowRight'||e.key=='PageDown'){e.preventDefault();ileri(1)}else if(e.key=='ArrowLeft'||e.key=='PageUp'){e.preventDefault();onceki()}
 else if(cur.id=='s5'&&SN.s5.durum=='uc'&&(e.key==' '||e.key=='ArrowUp')){e.preventDefault();SN.s5.bas=1;SN.s5.ek=1}});
addEventListener('keyup',e=>{if(cur.id=='s5'&&(e.key==' '||e.key=='ArrowUp'))SN.s5.bas=0});
document.addEventListener('visibilitychange',()=>{if(document.hidden){sus();if(SN.s2.durum=='say')SN.s2.sal();if(cur.id=='s5'&&SN.s5.durum=='uc')SN.s5.goster()}else if(cur.id=='s6')$('#tv').play().catch(()=>{})});

/* ---------- döngü ---------- */
let sonZ=0;
function don(z){requestAnimationFrame(don);const dt=kis((z-sonZ)/1000,0,.05);sonZ=z;if(document.hidden)return;
 if(AN0){const a=AN0;a.t+=dt*1000;const t=Math.min(1,a.t/a.ms);a.f(t);if(t>=1&&AN0===a){AN0=null;a.son()}}
 saatYur(dt);if(KO.hidden&&KN.hidden)SN[cur.id].kare?.(dt,z)}

/* ---------- ölçü ve açılış ---------- */
function olc(){W=K.clientWidth;H=K.clientHeight;D=Math.min(devicePixelRatio||1,3);AN.forEach(s=>{if(s.dataset.h)SN[s.id].olc?.()})}
function ac(){olc();const m=location.hash.match(/^#s(\d+)$/);if(m)ku=kis(+m[1],0,N-1);cur=AN[ku];yuklen(cur);cur.classList.add('acik');SN[cur.id].goster?.();SN[cur.id].gir?.();K.dataset.i=ku;$('#cek-ip').hidden=ku>0;saatYaz(cur.dataset.saat);komsu();addEventListener('resize',olc);requestAnimationFrame(z=>{sonZ=z;don(z)})}
let acildi=0;const bir=()=>{if(!acildi){acildi=1;ac()}};
Promise.race([document.fonts.load('700 60px Jost','KİŞİĞÜ'),new Promise(r=>setTimeout(r,2200))]).then(bir,bir);
window.KA={git,SN,AN,get cur(){return cur.id},get mesgul(){return!!mesgul},SES};
})();
