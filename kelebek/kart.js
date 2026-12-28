(()=>{
const $=(s,k=document)=>k.querySelector(s),$$=(s,k=document)=>[...k.querySelectorAll(s)];
const K=$('#k'),Y=$('#yol'),UC=$('#uc'),SOL=$('#sol'),SAG=$('#sag'),GOL=$('#golge'),CV=$('#suru'),C=CV.getContext('2d');
const sakin=matchMedia('(prefers-reduced-motion:reduce)').matches;
const kis=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),lerp=(a,b,t)=>a+(b-a)*t,yum=(a,b,v)=>{v=kis((v-a)/(b-a));return v*v*(3-2*v)};
let W=0,H=0,D=1,p=0,hiz=0,dur=0,saat=0;
const Z=$$('.z');

/* ---------- ölçü ---------- */
const kapak={};
function olc(){
  W=K.clientWidth;H=K.clientHeight;D=Math.min(devicePixelRatio||1,2);CV.width=W*D;CV.height=H*D;
  const s=Math.max(W/1290,H/2853),ox=(W-1290*s)/2,ust=Math.min(0,Math.max(H-2853*s,H*.585-1584*s)),im=$('#z0 img');
  im.style.cssText=`width:${1290*s}px;left:${ox}px;top:${ust}px`;
  kapak.x=ox+654*s;kapak.y=ust+1584*s;kapak.o=s*1290/1400/.86;
  gokOlc();gunKoy(gunNo,true);ayYer();
}

/* ---------- arka resimler ---------- */
function yukle(i){const z=Z[i];if(!z||z.hazir)return;z.hazir=1;$$('img[data-s]',z).forEach(m=>{m.src=m.dataset.s});if(i==1)gunYukle();if(i==3)gokYukle();if(i==8)dortKur();if(i==9)agacKur()}
let eski=-1;
function arka(){
  const i=Math.floor(p+.0001);
  if(i!==eski){eski=i;[i,i+1,i-1,i+2].forEach(yukle)}
  Z.forEach((z,n)=>{
    const f=p-n;let o=0;
    if(f<=-1||f>=1.02)o=0;else if(f<0)o=yum(-.8,-.22,f);else o=1;
    const g=o>.003;z.style.visibility=g?'visible':'hidden';if(!g)return;
    z.style.opacity=o;const b=f>0?1+.2*f:1+.1*(-f);z.style.transform=n==3||n==7||n==0&&f<=0?'none':`scale(${b.toFixed(4)})`;
  });
}

/* ---------- uçan kelebek ---------- */
// [sayfa, x, y, boy, yatma, yön, çırpma, görünürlük]
const YOL=[
 [0,0,0,1,0,32.4,0,1],[.1,0,0,1.02,0,32,.35,1],[.45,.62,.40,1.25,20,10,1,1],[.85,1.3,-.12,1.15,34,38,1,1],[.9,1.6,-.4,1,34,38,0,0],
 [1.25,-.5,1.1,1.1,50,44,0,0],[1.35,-.3,.98,1.1,50,44,1,1],[1.7,.34,.66,.86,54,22,1,1],[2,.5,.5,.62,56,0,.5,1],
 [2.5,.58,.54,.56,58,-10,1,1],[3,.5,.565,.5,58,0,.5,1],[3.45,.44,.46,.32,50,-22,1,1],[3.8,.38,.26,.12,46,-26,1,0],
 [5.2,1.35,.9,.9,44,-46,1,0],[5.3,1.2,.86,.86,44,-44,1,1],[5.7,.66,.62,.5,48,-28,1,1],[6,.4,.47,.36,48,-12,.55,1],
 [6.55,.5,.36,.24,20,-60,1,1],[7,0,0,.13,0,200,.5,1],[7.4,.2,.3,.2,10,300,1,1],[7.75,-.4,.2,.4,30,300,1,0],
 [8.2,1.4,.1,.6,20,-60,0,0],[8.3,1.3,.12,.6,20,-60,1,1],[9,0,0,.36,0,-10,.04,1],[9.4,.7,.2,.5,30,20,1,1],[9.8,1.4,-.2,.7,34,30,1,0],
 [10.2,.5,1.4,1.2,40,0,0,0],[10.35,.5,1.25,1.2,40,0,1,1],[11,.5,.47,.66,34,0,.55,1],[12,.5,.47,.66,34,0,.55,1]];
const sabit={};                                  // 7: harita, 9: ağaç yeri buraya yazılır
function hedef(q){
  let i=0;while(i<YOL.length-2&&YOL[i+1][0]<=q)i++;
  const a=YOL[i],b=YOL[i+1],t=yum(a[0],b[0],q),yer=k=>k[0]<=.1?[kapak.x,kapak.y]:k[0]==7&&sabit.harita?sabit.harita:k[0]==9&&sabit.agac?sabit.agac:[k[1]*W,k[2]*H];
  const A=yer(a),B=yer(b),oa=k=>k[0]<=.1?kapak.o*k[3]:k[0]==9&&sabit.agacBoy?sabit.agacBoy:W/1204*k[3];
  return{x:lerp(A[0],B[0],t),y:lerp(A[1],B[1],t),s:lerp(oa(a),oa(b),t),t:lerp(a[4],b[4],t),r:lerp(a[5],b[5],t),c:lerp(a[6],b[6],t),o:lerp(a[7],b[7],t)};
}
const U={x:0,y:0,s:1,t:0,r:32,ilk:true};let faz=0,guc=0,aci=6,dokun=0,yalpa=0;
function ucur(dt){
  const h=hedef(p),k=U.ilk?1:1-Math.exp(-dt*(9+Math.min(14,Math.abs(hiz)*6)));U.ilk=false;
  if(p>2.6&&p<3.4){const e=yum(2.6,2.95,p)*(1-yum(3.05,3.4,p));h.x+=pus.sap*W*.36*e;h.r+=pus.sap*62*e;h.y+=Math.abs(pus.sap)*H*.05*e}
  if(p>6.6&&p<7.4&&sabit.harita)h.r=lerp(h.r,harYon,yum(6.7,6.98,p)*(1-yum(7.05,7.35,p)));
  for(const n of['x','y','s','t','r'])U[n]+=(h[n]-U[n])*k;
  dokun=Math.max(0,dokun-dt*.7);
  const kos=kis(Math.abs(hiz)*1.6),ara=h.c>.3?.32+.68*yum(.05,.5,Math.sin(saat*1.05)+.35*Math.sin(saat*2.3)):1;
  const ist=kis(Math.max(h.c*ara,kos*(h.c>.02||p>.02?1:0),dokun));guc+=(ist-guc)*(1-Math.exp(-dt*7));
  let a;if(guc<.07&&!sakin){a=9+11*Math.sin(saat*1.25)}else{faz+=dt*6.283*(1.5+4.2*guc);a=20+(16+42*guc)*Math.sin(faz)}
  if(sakin)a=10;aci+=(a-aci)*(1-Math.exp(-dt*30));
  yalpa=sakin?0:Math.sin(saat*.9)*5*guc;const zip=sakin?0:-Math.cos(faz)*guc*16*U.s*2+Math.sin(saat*.7)*6*guc;
  UC.style.opacity=h.o;UC.style.visibility=h.o>.01?'visible':'hidden';
  UC.style.transform=`translate3d(${U.x.toFixed(2)}px,${(U.y+zip).toFixed(2)}px,0) scale3d(${U.s.toFixed(4)},${U.s.toFixed(4)},${U.s.toFixed(4)}) rotateX(${U.t.toFixed(2)}deg) rotateZ(${U.r.toFixed(2)}deg) rotateY(${yalpa.toFixed(2)}deg)`;
  SOL.style.transform=`rotateY(${aci.toFixed(2)}deg)`;SAG.style.transform=`rotateY(${(-aci).toFixed(2)}deg)`;
  const g=p<.75?1-yum(.05,.6,p):0,yk=yum(0,.45,p);GOL.style.opacity=g*.75;if(g>0)GOL.style.transform=`translate3d(${kapak.x+(6+yk*70)*W/393}px,${kapak.y+(8+yk*120)*W/393}px,0) scale(${kapak.o*4*(1+yk*.35)}) rotate(32.4deg)`;
  $('#km').style.opacity=p>1.55&&p<6.5?1:0;const km=Math.round(kis((p-1.8)/4.2)*400)*10;$('#km b').textContent=km.toLocaleString('tr-TR');
}
Y.addEventListener('pointerdown',e=>{dok={x:e.clientX,y:e.clientY,t:performance.now()}});let dok=null;
Y.addEventListener('pointerup',e=>{if(!dok)return;const r=K.getBoundingClientRect(),d=Math.hypot(e.clientX-dok.x,e.clientY-dok.y);if(d<9&&Math.hypot(e.clientX-r.left-U.x,e.clientY-r.top-U.y)<Math.max(60,U.s*430))dokun=1.4;dok=null});

/* ---------- parmakla yana sürükleme ---------- */
function yana(el,fn,bas){
  let b=null;el.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;b={x:e.clientX,y:e.clientY,s:false}});
  el.addEventListener('pointermove',e=>{if(!b)return;if(!b.s&&Math.abs(e.clientX-b.x)>7&&Math.abs(e.clientX-b.x)>Math.abs(e.clientY-b.y)){b.s=true;bas&&bas()}if(b.s)fn((e.clientX-K.getBoundingClientRect().left)/W)});
  for(const o of['pointerup','pointercancel','pointerleave'])el.addEventListener(o,()=>{b=null});
}

/* ---------- 1: otuz gün ---------- */
const EVRE=[[1,4,'Yumurta','Toplu iğne başı kadar. Annesi yumurtaları tek tek, ipek otu yapraklarına bırakır.'],[5,17,'Tırtıl','İpek otundan başka bir şey yemez. İki haftada ağırlığı 2.000 katına çıkar.'],[18,18,'Askıda','Baş aşağı asılıp J harfi gibi kıvrıldı. Derisini son kez atacak.'],[19,27,'Krizalit','İçeride bedeninin çoğu çözülür, baştan kurulur. Altın beneklerin ne işe yaradığı hâlâ bilinmiyor.'],[28,29,'Saydam','Kabuk cam gibi oldu. İçinde katlanmış kanat görünüyor.'],[30,30,'Kelebek','Kanatlarını asılı kurutuyor. Birkaç saat sonra uçacak.']];
let gunNo=1,gunEvre=-1,gunRes=[],gunOto=0;
function gunYukle(){const z=Z[1];for(let i=1;i<7;i++){const m=new Image;m.alt='';m.decoding='async';m.src=`kelebek/gun${i}.avif`;m.style.cssText='opacity:0;transition:opacity .45s';z.append(m);gunRes.push(m)}gunKoy(gunNo,true)}
function gunKoy(g,zor){
  gunNo=kis(Math.round(g),1,30);const e=EVRE.findIndex(v=>gunNo<=v[1]);$('#gsay').textContent=gunNo;$('#gsur').value=gunNo;
  const c=$('.cetvel');c.style.setProperty('--x',((gunNo-1)/29*(c.clientWidth-2)).toFixed(1)+'px');
  if(e!==gunEvre||zor){gunEvre=e;$('#gad').textContent=EVRE[e][2];$('#gyaz').textContent=EVRE[e][3];gunRes.forEach((m,i)=>m.style.opacity=i<=e?1:0)}
}
$('#gsur').addEventListener('input',e=>{gunOto=-1;gunKoy(+e.target.value)});
yana($('#s1'),x=>gunKoy(1+29*kis((x-.06)/.88)),()=>gunOto=-1);

/* ---------- 3: güneş pusulası ---------- */
const YK=[1,1.5,19.8,40,50,40.7,19.8,2],TN=[0,.08,.25,.4,.5,.6,.76,1];
const pus={t:.06,h:.22,sap:0,kapali:false,t0:0,oto:0};let GK=[];
function gokYukle(){for(let i=0;i<8;i++){const m=new Image;m.src=`kelebek/gok${i}.avif`;GK.push(m)}}
function gokOlc(){const u=H*.00775;$$('.gok').forEach(m=>{m.style.width=150*u+'px';m.style.height=130*u+'px'});$('#gunes').style.cssText=`width:${40*u}px!important;height:${40*u}px!important`;$('#ilik').style.width=$('#ilik').style.height=50*u+'px'}
let gA=-1;
function gokCiz(dt){
  if(sakin)pus.t=pus.h;else pus.t+=(pus.h-pus.t)*(1-Math.exp(-dt*5));
  const t=pus.t;let i=0;while(i<6&&TN[i+1]<=t)i++;const f=kis((t-TN[i])/(TN[i+1]-TN[i])),u=H*.00775,yk=lerp(YK[i],YK[i+1],yum(0,1,f)),x=lerp(.1,.9,t)*W,y=H*.62-yk*u,[a,b]=$$('.gok');
  if(i!==gA&&GK.length){gA=i;a.src=GK[i].src;b.src=GK[i+1].src}
  a.style.opacity=1;b.style.opacity=yum(.12,.88,f);const tr=`translate3d(${(x-75*u).toFixed(1)}px,0,0)`;a.style.transform=tr;b.style.transform=tr;
  const al=yum(3,26,yk);$('#gunes').style.opacity=al;$('#gunes').style.transform=`translate3d(${x-20*u}px,${y-20*u}px,0) scale(${.8+.2*al})`;const I=$('#ilik');I.style.opacity=1-al*.92;I.style.transform=`translate3d(${x-25*u}px,${y-25*u}px,0)`;
  const s=pus.kapali?kis((t-pus.t0)*2.4,-1,1):0;pus.sap+=(s-pus.sap)*(1-Math.exp(-dt*3.2));
  const dk=Math.round((6.5+t*12)*6)*10,S=`${String(Math.floor(dk/60)).padStart(2,'0')}.${String(dk%60).padStart(2,'0')}`;if($('#ssaat').textContent!==S)$('#ssaat').textContent=S;
  const q=pus.kapali?(Math.abs(s)<.14?'Duyargadaki saat durdu. Şimdi güneşi sürükle.':'Güneş kaydı, o da peşinden kaydı. Saati olmayan kelebek güneyi bulamaz.'):t<.42?'Güneş solunda. Saatine bakıp hesaplar, yine güneye uçar.':t<.58?'Güneş tam karşısında. Yön aynı: güney.':'Güneş sağına geçti. O yine güneye uçar.';
  const n=$('#syaz');if(n.textContent!==q)n.textContent=q;
}
yana($('#s3'),x=>{pus.oto=-1;pus.h=kis((x-.1)/.8);$('#ssur').value=pus.h*100});
$('#ssur').addEventListener('input',e=>{pus.oto=-1;pus.h=e.target.value/100});
$('#s3').addEventListener('click',e=>{if(e.target.closest('button'))return;const r=K.getBoundingClientRect();if(e.clientY-r.top<H*.62){pus.oto=-1;pus.h=kis(((e.clientX-r.left)/W-.1)/.8)}});
$('#duy').onclick=e=>{pus.kapali=!pus.kapali;pus.t0=pus.t;e.currentTarget.setAttribute('aria-pressed',pus.kapali);e.currentTarget.textContent=pus.kapali?'Duyargasını aç':'Duyargasını kapat';if(pus.kapali&&pus.oto<1){pus.oto=2;setTimeout(()=>{if(pus.oto==2&&pus.kapali)pus.h=pus.t0>.5?.1:.9},900)}};

/* ---------- sürü: orman ve harita ---------- */
const KARE=[];let karHaz=false;
function kareKur(){
  if(karHaz||!SOL.complete||!SAG.complete||!SOL.naturalWidth)return;karHaz=true;
  for(const boy of[300,46])for(let n=0;n<10;n++){
    const a=Math.cos((-22+n*10)*Math.PI/180),c=document.createElement('canvas'),s=boy/1130;c.width=boy;c.height=Math.ceil(820*s);const g=c.getContext('2d');g.imageSmoothingQuality='high';g.translate(boy*.44,300*s);g.scale(s,s);
    g.save();g.scale(a,1);g.drawImage(SOL,-498.8,-125.6);g.drawImage(SAG,-24.9,-137.6);g.restore();g.drawImage($('#gv'),-130.7,-289.8);g.globalCompositeOperation='source-atop';g.fillStyle=`rgba(20,10,0,${.08+.32*(1-a)})`;g.fillRect(-900,-600,2200,2000);(boy>100?(KARE[0]??=[]):(KARE[1]??=[])).push(c)}
}
let SU=[],kalk=0;const R=Math.random;
function ormanKur(){SU=[];const n=Math.round(W*H/1900);for(let i=0;i<n;i++)SU.push({b:4+26*Math.pow(R(),3.2),x:R(),y:R()*.75,vx:0,vy:0,a:R()*6.28,f:R()*6.28,h:.7+R()*.7,kos:i<n*.24?1:0,ev:R()<.42?[.05+.24*R(),.62+.3*R()]:[.66+.34*R(),.08+.7*R()],gec:R()*3.2,yak:0})}
function kbCiz(x,y,b,a,k,o=1){const f=KARE[b*D>50?0:1];if(!f)return;const c=f[k];C.globalAlpha=o;C.save();C.translate(x,y);C.rotate(a);const g=b,h=b*c.height/c.width;C.drawImage(c,-g*.44,-h*.36,g,h);C.restore()}
function orman(dt,o){
  if(!SU.length)ormanKur();kareKur();
  for(const s of SU){
    if(!s.kos){if(!kalk||saat-kalk<s.gec)continue;s.kos=1;s.x=s.ev[0];s.y=s.ev[1];s.a=-1.57+(R()-.5)*1.6;s.dog=saat}
    s.a+=(Math.sin(saat*s.h+s.f)*1.5+(R()-.5)*3)*dt;const yk=kalk&&saat-kalk<9?.06:0,v=(.03+(s.yak?.0034:.0018)*Math.min(s.b,90))*s.h;s.x+=Math.cos(s.a)*v*dt*H/W;s.y+=(Math.sin(s.a)*v-yk*(s.dog?1:.3))*dt;
    if(s.x<-.08)s.x=1.07;if(s.x>1.08)s.x=-.07;if(s.y<-.06){if(s.yak){s.yak=0;s.b=8+R()*20}s.y=.8+R()*.15}if(s.y>1)s.a=-1.57;
    s.f+=0;const q=Math.sin(saat*(9+7*s.h)+s.f*3),k=kis(Math.round(4.5+4.5*(Math.sin(saat*.8+s.f)>.35?.55:q)),0,9);kbCiz(s.x*W,s.y*H,s.b,s.a+1.57,k,o*(s.dog?kis((saat-s.dog)*2):1)*(s.b<9?.8:1));
  }
}
let ses=null;
function kanatSesi(){try{const A=ses||(ses=new(window.AudioContext||webkitAudioContext));A.resume();const n=A.sampleRate*7,b=A.createBuffer(1,n,A.sampleRate),d=b.getChannelData(0);let e=0;for(let i=0;i<n;i++){if(R()<.004)e=.3+R()*.7;e*=.9965;d[i]=(R()*2-1)*(e*.8+.1)}const s=A.createBufferSource(),f=A.createBiquadFilter(),h=A.createBiquadFilter(),g=A.createGain();s.buffer=b;f.type='bandpass';f.frequency.value=3400;f.Q.value=.5;h.type='highpass';h.frequency.value=900;g.gain.setValueAtTime(0,A.currentTime);g.gain.linearRampToValueAtTime(.34,A.currentTime+1.4);g.gain.linearRampToValueAtTime(0,A.currentTime+6.8);s.connect(f).connect(h).connect(g).connect(A.destination);s.start()}catch(e){}}
$('#dogsun').onclick=e=>{kalk=saat;SU.forEach((s,i)=>{if(i>SU.length*.2){s.kos=0;s.gec=Math.pow(R(),1.6)*4.2;s.yak=R()<.1?1:0;s.b=s.yak?64+R()*70:5+34*Math.pow(R(),2.4)}});const I=$('#isik');I.classList.remove('vur');void I.offsetWidth;I.classList.add('vur');kanatSesi();dokun=1.4;$('#oyaz').textContent='Güneş dalı ısıtınca hepsi birden havalanır. Orada olanlar sesi hafif bir yağmura benzetir.';e.currentTarget.textContent='Bir daha'};

/* ---------- 7: yıl ---------- */
const AY=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
const AYV=[[-100.3,19.6,.35,3,'Hepsi Meksika’da, birkaç dağın köknarlarında asılı bekliyor.'],[-100.3,19.6,.5,3,'Günler uzuyor. Ayın sonunda çiftleşip kuzeye bakmaya başlarlar.'],[-98.8,28,3,3,'Dönüş başladı. Teksas’ta ipek otu bulan yumurtlar ve ölür.'],[-96.5,32.5,4,0,'Torunların ilki doğdu. 2–6 hafta yaşayacak, kuzeye uçacak.'],[-93,37.5,5,0,'İlk kuşak ipek otunu izleyerek tırmanıyor.'],[-89,41.5,5.5,1,'İkinci kuşak Büyük Göller’e vardı.'],[-85,44.5,6,2,'Üçüncü kuşak Kanada çayırlarında.'],[-82,45,6,3,'Dördüncü kuşak doğuyor. Göç edecek olan bu.'],[-84,41.5,5,3,'Yola çıktılar. Kapaktaki fotoğraf bu ayda çekildi.'],[-97.5,31.5,3.2,3,'Bütün yollar Teksas’ta birleşti, huninin ağzındalar.'],[-100.2,22,1.6,3,'Ormana varıyorlar. Tam Ölüler Günü’nde.'],[-100.3,19.6,.35,3,'Hepsi Meksika’da, birkaç dağın köknarlarında asılı bekliyor.']];
const KUS=[['1. kuşak','2–6 hafta'],['2. kuşak','2–6 hafta'],['3. kuşak','2–6 hafta'],['4. kuşak','8 aya kadar']];
const buAy=new Date().getMonth();let ay=buAy,ayYum=buAy,harYon=200,AS=[];
const mer=f=>Math.log(Math.tan(Math.PI/4+f*Math.PI/360));
function har(lo,la){const s=Math.max(W/1180,H/2214),ox=(W-1180*s)/2,r=34.6*Math.PI/180/1180;return[(lo+107.3)/34.6*1180*s+ox,(1.0492650808947102-mer(la))/r*s]}
const AL=$('#aylar');AL.innerHTML=AY.map((a,i)=>`<button role="option" data-i="${i}">${a}</button>`).join('');
$('#kusak').innerHTML=KUS.map(k=>`<span>${k[0]}<br>${k[1]}</span>`).join('');
function ayYaz(i){if(i===ay&&AL.dataset.y)return;AL.dataset.y=1;ay=i;$$('button',AL).forEach((b,n)=>{b.classList.toggle('on',n===i);b.setAttribute('aria-selected',n===i)});$('#ayaz').textContent=(i===buAy?'Şu an: ':'')+(i===buAy?AYV[i][4][0].toLocaleLowerCase('tr')+AYV[i][4].slice(1):AYV[i][4]);$$('#kusak span').forEach((s,n)=>s.classList.toggle('on',n===AYV[i][3]))}
function ayYer(){if(!W)return;AL.scrollLeft=ay*.46*W;ayYaz(ay)}
AL.addEventListener('scroll',()=>{const i=kis(Math.round(AL.scrollLeft/(.46*W)),0,11);if(i!==ay)ayYaz(i)});
AL.addEventListener('click',e=>{const b=e.target.closest('button');if(b)AL.scrollTo({left:b.dataset.i*.46*W,behavior:'smooth'})});
AL.addEventListener('keydown',e=>{const d=e.key=='ArrowRight'?1:e.key=='ArrowLeft'?-1:0;if(d){e.preventDefault();AL.scrollTo({left:kis(ay+d,0,11)*.46*W,behavior:'smooth'})}});
const ROTA=[[-79.6,44.7],[-82.5,42],[-87,39],[-92,35.5],[-97.5,31.5],[-100.3,27],[-100.6,23],[-100.3,19.6]];
function harita(dt,o){
  kareKur();ayYum+=(ay-ayYum)*(1-Math.exp(-dt*3.4));const i=Math.floor(ayYum),f=ayYum-i,A=AYV[i],B=AYV[Math.min(11,i+1)],lo=lerp(A[0],B[0],f),la=lerp(A[1],B[1],f),ya=lerp(A[2],B[2],f),m=har(lo,la);
  if(sabit.harita){const dx=m[0]-sabit.harita[0],dy=m[1]-sabit.harita[1];if(Math.hypot(dx,dy)>.35){let y=Math.atan2(dy,dx)*57.3+90;while(y-harYon>180)y-=360;while(y-harYon<-180)y+=360;harYon+=(y-harYon)*(1-Math.exp(-dt*5))}}sabit.harita=m;
  C.globalAlpha=o*.9;C.strokeStyle='#fff';C.lineWidth=2;C.setLineDash([2,8]);C.lineCap='round';C.lineDashOffset=-saat*10;C.beginPath();ROTA.map(q=>har(...q)).forEach((q,n,L)=>{if(!n)C.moveTo(...q);else{const e=L[n-1];C.quadraticCurveTo(...e,(e[0]+q[0])/2,(e[1]+q[1])/2);if(n==L.length-1)C.lineTo(...q)}});C.stroke();C.setLineDash([]);
  if(!AS.length)for(let n=0;n<170;n++)AS.push({a:R()*6.28,r:Math.sqrt(-2*Math.log(1-R()*.97))*.55,f:R()*6.28,h:.6+R()*.8,b:9+R()*8});
  const br=har(-100,30)[0]-har(-101,30)[0];
  for(const s of AS){const r=Math.max(7,ya*br)*s.r,x=m[0]+Math.cos(s.a+saat*.05*s.h)*r+Math.sin(saat*s.h+s.f)*4,y=m[1]+Math.sin(s.a+saat*.05*s.h)*r*1.15+Math.cos(saat*s.h*1.2+s.f)*4;kbCiz(x,y,s.b,(harYon+Math.sin(saat*s.h+s.f)*40)*Math.PI/180,kis(Math.round(4.5+4.5*Math.sin(saat*(8+6*s.h)+s.f)),0,9),o)}
}

/* ---------- 8: hangisi kral ---------- */
const DORT=[['vali','Vali kelebeği','Kral değil, ikizi. Arka kanadını boydan boya kesen siyah çizgiye bak: kralda yok. Onun da tadı kötüdür.'],['kralice','Kraliçe kelebeği','Kral değil, yakın akrabası. Kanadı daha koyu, siyah damarları neredeyse yok. O da ipek otuyla büyür, o da zehirli.'],['kral','Kral kelebeği','Buldun. Tırtılken yediği ipek otunun zehrini hâlâ taşır. Yiyen kuş kusar ve turuncuya bir daha dokunmaz.'],['sultan','Sultan kelebeği','Kral değil, Türkiye’deki akrabası. Kanat ucundaki beyaz banttan tanınır. En çok ekimde, Mersin ve Adana kıyısında görülür.']];
let secD=-1;
function dortKur(){
  const d=$('#dort');d.innerHTML=DORT.map((v,i)=>`<button data-i="${i}" aria-label="${i+1}. kelebek"><img src="kelebek/b-${v[0]}.avif" alt="">${i?'':'<svg viewBox="0 0 1180 1180"><path d="M285 655Q312 700 340 712T385 740 420 770"/><path d="M472 770Q500 750 560 720T640 682 712 635"/></svg>'}</button>`).join('');
  d.onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i,y=$('#dyaz');y.className='';
    if(secD===i){b.classList.remove('buyuk');secD=-1;y.textContent='Birine daha dokun.';return}
    $$('button',d).forEach(q=>q.classList.toggle('buyuk',q===b));b.classList.toggle('sars',i==2);secD=i;y.innerHTML='';const h=document.createElement('b');h.textContent=DORT[i][1];y.append(h,DORT[i][2])};
}

/* ---------- 9: soy ağacı ---------- */
// ad, resim, x%, y%, boy(cqw), gövde ekseni, bilgi
const YAP=[['Kral kelebeği','',23,80,0,0,'Kanada’dan Meksika’ya 4.000 km göç eder. Yolu birkaç kuşak birlikte tamamlar.'],['Mavi morfo','mor',77.5,80,38,[.425,.35,.2577,.5147,.893],'Mavisi boya değil: kanat pullarındaki minik kırışıklar ışığı kırar. Orta ve Güney Amerika’da yaşar.'],['Kserkes mavisi','cok',23,48,32,0,'San Francisco’nun kum tepelerinde yaşardı. Kent tepeleri kapladı, 1940’larda son kelebek de öldü.',1],['Çokgözlü mavi','cok',77.5,48,34,[.5419,.2486,.4605,.9097,.72],'Türkiye çayırlarının en sık görülen mavisi. Tırtılını karıncalar korur.'],['Kırlangıçkuyruk','kir',23,16,40,[.289,.2203,.475,.7568,.753],'Türkiye’de de uçar. Tırtılı rezene ve havuç yaprağı yer.'],['Kuş kanatlı','kus',77.5,16,29,0,'Kuzeni Kraliçe Alexandra dünyanın en büyük kelebeği: kanat açıklığı 28 cm’yi bulur.']];
const DUG=[['Fırça\nayaklılar',50,76,'En kalabalık kelebek ailesi. Ön bacakları küçülüp fırçaya dönmüş.'],['Mavi\nkelebekler',50,44,'Küçük ve çoğu mavi. Tırtılları karıncalarla birlikte yaşar.'],['Kırlangıç\nkuyruklar',50,12,'Arka kanadında kuyruk gibi uzantısı olan iri kelebekler.']];
function agacKur(){
  const A=$('#agac'),dal=(x1,y1,x2,y2)=>`<path d="M${x1} ${y1}C${x1} ${y1-7} ${x2} ${(y1+y2)/2+5} ${x2} ${y2}"/>`;
  A.innerHTML=`<svg class="dal" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="dl" x1="0" y1="1" x2="0" y2="0"><stop stop-color="#8d6b45"/><stop offset="1" stop-color="#c7ab78"/></linearGradient></defs><g fill="none" stroke="url(#dl)" stroke-linecap="round" style="vector-effect:non-scaling-stroke"><path stroke-width="6" d="M49.6 101C51.5 84 48.6 66 50.4 46S49 20 50 13" vector-effect="non-scaling-stroke"/>${DUG.map(d=>[23,77.5].map(x=>dal(50,+d[2]+9,x,+d[2]+3)).join('')).join('').replace(/<path/g,'<path stroke-width="3" vector-effect="non-scaling-stroke"')}</g></svg>`;
  DUG.forEach((d,i)=>{const b=document.createElement('button');b.className='dugum';b.style.cssText=`left:${d[1]}%;top:${d[2]+5}%`;b.textContent=d[0];b.onclick=()=>sec(b,d[0].replace('\n',d[0][0]=='K'?'':' '),d[3]);A.append(b)});
  YAP.forEach((y,i)=>{const b=document.createElement('button');b.className='yap'+(y[7]?' yok':'');b.style.cssText=`left:${y[2]}%;top:${y[3]}%`;
    const kb=document.createElement('span');kb.className='kb';
    if(y[1]){const im=new Image;im.src=`kelebek/a-${y[1]}.avif`;const or=y[1]=='kus'?600/459:y[1]=='mor'?536/600:y[1]=='cok'?432/600:452/600,w=y[4],ek=y[5];
      const yap=(kl)=>{const s=document.createElement('span');s.style.cssText=`width:${w}cqw;height:${w*or}cqw;left:${-w/2}cqw;top:${-w*or/2}cqw`;const m=im.cloneNode();m.alt='';if(kl)m.style.clipPath=kl;s.append(m);kb.append(s);return s};
      if(ek){const[ax,ay,bx,by]=ek,dx=bx-ax,dy=by-ay,u=(k)=>[ax+dx*k,ay+dy*k],P=u(-6),Q=u(6),n=k=>`${(k[0]*100).toFixed(1)}% ${(k[1]*100).toFixed(1)}%`,yan=s=>[Q[0]-dy*s*9/or,Q[1]+dx*s*9*or];const nx=-dy,ny=dx;
        for(const s of[1,-1]){const v=yap(`polygon(${n(P)},${n(Q)},${n([Q[0]+nx*s*12,Q[1]+ny*s*12])},${n([P[0]+nx*s*12,P[1]+ny*s*12])})`),L=Math.hypot(dx,dy*or);v.style.transformOrigin=`${ax*100}% ${ay*100}%`;SAL.push({v,x:dx/L,y:dy*or/L,s,f:i*1.7})}}
      else{const v=yap('');v.style.transformOrigin='50% 90%';if(y[7])v.style.cssText+=';filter:brightness(0) opacity(.5)';else SAL.push({v,x:.3,y:1,s:.35,f:i*1.7})}
    }
    b.append(kb);if(y[7]){const g=document.createElementNS('http://www.w3.org/2000/svg','svg');g.setAttribute('viewBox','0 0 24 24');g.style.cssText='position:absolute;left:50%;top:41%;width:30px;height:30px;margin:-15px;fill:none;stroke:#fff;stroke-width:1.7;stroke-linejoin:round;stroke-linecap:round';g.innerHTML='<path d="M6 3h12M6 21h12M7 3c0 5 4 6 5 9-1 3-5 4-5 9M17 3c0 5-4 6-5 9 1 3 5 4 5 9M10 19h4"/>';b.append(g)}
    const e=document.createElement('em');e.textContent=y[0];if(y[7]){const s=document.createElement('small');s.textContent='soyu tükendi';e.append(s)}if(!i){const s=document.createElement('small');s.textContent='bu kart';e.append(s)}b.append(e);b.onclick=()=>{sec(b,y[0],y[6]);if(!i)dokun=1.2;SAL.forEach(q=>{if(b.contains(q.v))q.k=1})};A.append(b)});
  sec(null,'Kelebekler','Dallardaki altı kelebeğe dokun. En yakın akraba aynı dalda oturur.');agacOlc();
}
const SAL=[];
function agacOlc(){sabit.agac=[W*.23,H*(.175+.64*.80)-H*.0275];sabit.agacBoy=W*.36/1130}
function sec(b,a,t){$$('#agac .sec').forEach(q=>q.classList.remove('sec'));b&&b.classList.add('sec');const y=$('#tyaz');y.innerHTML='';const h=document.createElement('b');h.textContent=a+'. ';y.append(h,t)}
function agac(dt){for(const q of SAL){q.k=Math.max(0,(q.k||0)-dt*.6);q.g=(q.g||0)+dt*(1.3+q.k*22);const a=sakin?0:(15+13*Math.sin(q.g+q.f)+q.k*16*Math.sin(q.g))*q.s;q.v.style.transform=`rotate3d(${q.x.toFixed(3)},${q.y.toFixed(3)},0,${a.toFixed(1)}deg)`}}

/* ---------- 10: tohumlar ---------- */
const SOR=[['Adı neden kral?','İngilizcesi monarch, yani hükümdar. Bir görüşe göre turuncu rengi yüzünden İngiltere kralı Orange’lı William’ın adı verildi.'],['Kışladığı yeri kim buldu?','Kanadalı Fred Urquhart on yıllarca kanatlara minik etiketler yapıştırdı. 1975’te gönüllüleri Meksika dağlarındaki ormanı buldu.'],['Onu kim yiyebilir?','Kış ormanında iki kuş: bir sarıasma ve bir kocabaş. Zehrine dayanırlar. Bir kışta yüz binlerce kral yedikleri olur.'],['Neden azalıyor?','1996 kışında ormanda 18 hektar yer kaplıyorlardı. 2023’te 1 hektarın altına indiler, geçen kış 3 hektara döndüler. Tarlalarda ipek otu azalıyor.'],['Uçmayı başka kim buldu?','Pterozor, kuş ve yarasa. Dördü akraba değil, kanadı ayrı ayrı buldular. Kelebeğinki ince bir zar, yarasanınki parmak arasına gerili deri.'],['Başka nerede yaşar?','19. yüzyılda Pasifik adalarına, Avustralya’ya, Yeni Zelanda’ya ve İspanya’nın güneyine yerleşti. Oralarda uzun göç yapmıyor.']];
function soruListe(){const s=$('#sorular');s.innerHTML='';SOR.forEach((q,i)=>{const b=document.createElement('button');b.innerHTML='<img src="kelebek/ucus.avif" alt="">';b.append(q[0]);b.onclick=()=>{const u=$('#ucan');u.classList.remove('git');void u.offsetWidth;u.classList.add('git');s.innerHTML='';const d=document.createElement('div'),h=document.createElement('b'),t=document.createElement('p'),g=document.createElement('button');h.textContent=q[0];t.textContent=q[1];g.textContent='Öbür tohumlar';g.onclick=soruListe;d.append(h,t,g);s.append(d);g.focus({preventScroll:true})};s.append(b)})}
soruListe();

/* ---------- künye ---------- */
const FOT=[['Kapak, uçan kelebek','Nils'],['Yumurta','Adriana Nelly Correa Sandoval'],['Tırtıl','kimvano'],['Askıdaki tırtıl','Amy Schnebelin'],['Krizalit','Benoit Renaud'],['Saydam krizalit','Sarah Johnson'],['Yeni çıkan kelebek','Doug Miller'],['Okyanus kıyısı','hitchco'],['Teksas','Catherine C. Galley'],['Gece dalı','danygl'],['Kış ormanı','Carlos Domínguez-Rodríguez'],['Kral kelebeği (dörtlü)','John Hibbard'],['Vali kelebeği','Derek'],['Kraliçe kelebeği','Francisco Farriols Sarabia'],['Sultan kelebeği','Haneesh K M'],['Mavi morfo','Karen (with occasional help from Mike)'],['Çokgözlü mavi','Frank Sengpiel'],['Kırlangıçkuyruk','Сергей Неклюдов'],['Kuş kanatlı','Jim Moore (Maryland)'],['İpek otu tohumu','Sandra H Statner']];
$('#kac').onclick=()=>{const k=$('#kunye');k.hidden=false;k.innerHTML='<h3>Fotoğraflar</h3><p>Hepsi doğada çekilmiş gerçek fotoğraf. iNaturalist’te paylaşanlar, CC BY ya da CC0 izniyle. Kapakta kelebeğin altında kalan çiçekler tamamlandı.</p><ul></ul><p>Gökyüzü: Poly Haven. Harita: Natural Earth.</p>';FOT.forEach(f=>{const l=document.createElement('li');l.textContent=f[0]+': '+f[1];$('ul',k).append(l)})};
$('#kapat').onclick=()=>{const k=$('#kunye');if(!k.hidden){k.hidden=true;return}if(parent!==window)parent.postMessage('kart-kapat','*');else if(history.length>1)history.back();else location.href='index.html'};
$$('[data-git]').forEach(b=>b.onclick=()=>git(b.dataset.git==='0'?0:1));
function git(i){Y.scrollTo({top:i*H,behavior:sakin?'auto':'smooth'})}
addEventListener('keydown',e=>{const n=Math.round(p);if(e.target.matches&&e.target.matches('input,[role=listbox]')&&/Left|Right|Up|Down/.test(e.key)&&e.target.type)return;if(e.key=='ArrowDown'||e.key=='PageDown'){e.preventDefault();git(Math.min(11,n+1))}else if(e.key=='ArrowUp'||e.key=='PageUp'){e.preventDefault();git(Math.max(0,n-1))}else if(e.key=='Escape')$('#kapat').click()});

/* ---------- döngü ---------- */
function kare(z){
  const dt=Math.min(.05,(z-dur)/1000||.016);dur=z;saat+=dt;
  const q=Y.scrollTop/H;hiz=lerp(hiz,(q-p)/dt,.35);p=q;arka();ucur(dt);
  if(p>.55&&p<1.45){if(!gunOto&&p>.97)gunOto=.001;if(gunOto>0){gunOto+=dt;const g=gunOto<.6?1:1+(gunOto-.6)*4.6;gunKoy(g);if(g>=30)gunOto=-1}}
  if(p>2.1&&p<3.95){if(!pus.oto&&p>2.97){pus.oto=1;pus.h=.34}gokCiz(dt)}
  const cO=yum(5.35,5.8,p)*(1-yum(6.25,6.6,p)),cH=yum(6.45,6.85,p)*(1-yum(7.15,7.5,p));
  if(cO>0||cH>0||CV.dolu){C.setTransform(1,0,0,1,0,0);C.clearRect(0,0,CV.width,CV.height);C.setTransform(D,0,0,D,0,0);CV.dolu=cO>0||cH>0;if(cO>0)orman(dt,cO);if(cH>0)harita(dt,cH)}
  if(p>8.3&&p<9.8)agac(dt);
  requestAnimationFrame(kare);
}
Y.addEventListener('scroll',()=>{},{passive:true});
let os=0;addEventListener('resize',()=>{const o=Math.round(p);olc();agacOlc();Y.scrollTop=o*H;SU=[]});
olc();yukle(0);yukle(1);yukle(2);const bas=+(location.hash.match(/s(\d+)/)||[])[1];if(bas)Y.scrollTop=bas*H;requestAnimationFrame(kare);
window.KB={git,get p(){return p},pus,gunKoy};
})();
