'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Rosetta Taşı", "Hans Hillewaert, CC BY-SA 4.0, Wikimedia Commons"], ["Demotik yazının yakını", "Cristian Bortes from Cluj-Napoca, Romania, CC BY 2.0, Wikimedia Commons"], ["Mezar duvarında hiyeroglif", "Suzi Kim, Unsplash"], ["Merak edilenler", "Suzi Kim, Unsplash"]],OY=5,NOT='Oyundaki taş yüzeyi bilgisayarda yapıldı, gerisi gerçek fotoğraf.';
const G='linear-gradient(#0000 44%,#121416f0 76%)',S=[
['kapak','<h1 aria-label="Rosetta Taşı"><span>Rosetta</span><span>Taşı</span></h1><p>Kimsenin okuyamadığı bir yazının anahtarı bu kırık taştı.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button>','a','linear-gradient(#0000 48%,#121416f2 76%)'],
['uc','<h2>Bir metin, üç yazı</h2><p>Üstte hiyeroglif, ortada halkın kullandığı demotik, altta Yunanca var. Üçü de aynı kararı anlatır.</p>','a',G],
['bul','<h2>Bir kale onarımında çıktı</h2><p>1799’da Mısır’daki Fransız askerleri Reşit’te buldu. İki yıl sonra İngilizlere geçti, 1802’den beri British Museum’da.</p>','a',G],
['demotik','<h2>Yunanca kısmı okunuyordu</h2><p>Bilginler Yunanca metni biliyordu. Aynı sözleri öbür iki yazıda aramaya başladılar.</p>','a',G],
['ses','<h2>Resim değil, ses</h2><p>Champollion 1822’de işaretlerin çoğunun ses verdiğini gösterdi. İpucu, oval halkalar içine yazılan kral adlarıydı.</p>','a',G],
['','','a',''],
['metin','<h2>Peki ne yazıyor?</h2><p>MÖ 196’da rahiplerin aldığı bir karar. On üç yaşlarındaki Kral V. Ptolemaios’u över ve tapınaklarda onurlandırılmasını ister.</p>','a',G],
['soru','<h2>Merak edilenler</h2><dl><div><dt>Taşın kalanı nerede?</dt><dd>Bulunamadı. Hiyeroglif bölümünden yalnızca son 14 satır kaldı.</dd></div><div><dt>Ne kadar ağır?</dt><dd>Yaklaşık 760 kilo.</dd></div><div><dt>Adım gerçekten böyle mi yazılırdı?</dt><dd>Yaklaşık olarak. Mısırlılar ünlü harfleri çoğu zaman yazmazdı. Türkçedeki bazı seslerin de tam karşılığı yok.</dd></div></dl>','u','linear-gradient(#121416f7,#121416ea 62%,#12141640)'],
['son','<h2>Anahtar hâlâ camın ardında</h2><p>Bir şeyi çözmenin en iyi yolu, bazen aynı şeyin başka dilde yazılmışını bulmaktır.</p><div class="ikili"><button data-git="5">Yine kaz</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','linear-gradient(#0000 46%,#121416f2 74%)']];
/* geçiş: taşı kâğıda basar gibi mürekkep merdanesi yuvarlanır, ardında yeni sayfa kalır */
const kenar=(e,H)=>H*(1.06-e*1.13);
function kes(z,yeni,e,n,W,H){const y=kenar(e,H);z.style.clipPath=yeni?`inset(${Math.max(0,y)}px 0 0 0)`:'none';z.style.setProperty('--k',yeni?0:e*.4)}
const LEKE=Array.from({length:260},(_,i)=>{const s=Math.sin(i*91.7)*43758.5,a=s-Math.floor(s),t=Math.sin(i*37.3)*24634.6,b=t-Math.floor(t);return[a,b*b,.6+((i*7)%10)*.28]});
function ust(c,e,n,W,H){const y=kenar(e,H),R=Math.max(30,H*.05);let g=c.createLinearGradient(0,y,0,y+H*.2);g.addColorStop(0,'#08090ae0');g.addColorStop(.3,'#08090a70');g.addColorStop(1,'#08090a00');c.fillStyle=g;c.fillRect(0,y,W,H*.2);c.fillStyle='#050607';for(const[a,b,r]of LEKE){c.globalAlpha=(1-b)*.8;c.beginPath();c.ellipse(a*W,y+R*.6+b*H*.2,r*2.4,r,0,0,7);c.fill()}c.globalAlpha=1;
  g=c.createLinearGradient(0,y-R*2.6,0,y-R*1.6);g.addColorStop(0,'#0000');g.addColorStop(1,'#000a');c.fillStyle=g;c.fillRect(0,y-R*2.6,W,R*1.2);g=c.createLinearGradient(0,y-R*1.5,0,y+R*.5);g.addColorStop(0,'#1a1c1f');g.addColorStop(.22,'#7d858c');g.addColorStop(.32,'#cfd6da');g.addColorStop(.42,'#4a4f55');g.addColorStop(.8,'#0c0d0f');g.addColorStop(1,'#020303');c.fillStyle=g;c.fillRect(0,y-R*1.5,W,R*2);
  c.fillStyle='#0b0c0e';for(let i=0;i<70;i++){const q=LEKE[i],a=((q[0]*7+e*3.4)%1),t=a*3.1416,yy=y-R*.5-Math.cos(t)*R;c.globalAlpha=.5*Math.sin(t);c.fillRect(LEKE[i+90][0]*W,yy,6+(i%5)*6,1.6+2.4*Math.sin(t))}c.globalAlpha=1}
/* ortak iskelet: sayfalar, kaydırma, künye. Her kart kendi kes() ve ust() geçişini verir */
const sah=$('#sahne'),yol=$('#yol'),L=[],KLS=document.currentScript.src.replace(/^.*\/([^/]+)\/kart\.js.*$/,'$1');
S.forEach(([f,h,yer,g],i)=>{const z=document.createElement('section'),m=i===OY?document.createElement('canvas'):new Image;if(i===OY)m.id='oyun';else m.alt='';z.className=yer;z.style.zIndex=20-i;if(g)z.style.setProperty('--g',g);z.append(m);
  const t=document.createElement('article');t.innerHTML=i===OY?$('#oyunyazi').innerHTML:h;z.append(t);sah.append(z);L.push({z,m,f,t});yol.append(document.createElement('i'))});
const gec=document.createElement('canvas'),kx=gec.getContext('2d');gec.id='gec';sah.append(gec);
const KB=window.KB={p:-1,git(i,yumusak){yol.scrollTo({top:i*yol.clientHeight,behavior:yumusak?'smooth':'instant'})}};
const sin=(a,b,x)=>Math.min(b,Math.max(a,x)),rast=n=>{const s=Math.sin(n*127.1+31.7)*43758.5453;return s-Math.floor(s)},yum=x=>x*x*(3-2*x);let son=-1,hazir=()=>{};
function ciz(){
  const H=yol.clientHeight,W=yol.clientWidth,p=yol.scrollTop/H;if(p===KB.p)return;KB.p=p;const n=Math.floor(p+1e-4),e=sin(0,1,p-n),g=e>.001;
  L.forEach((l,i)=>{if(Math.abs(i-p)<2.2&&i!==OY&&!l.m.src)l.m.src=`${KLS}/${l.f}.avif`;const ac=i===n||i===n+1&&g;l.z.style.visibility=ac?'visible':'hidden';if(!ac)return;const y=i===n+1;l.z.style.zIndex=y?40:20-i;l.z.style.clipPath=l.z.style.transform='none';l.z.style.opacity=1;if(g)kes(l.z,y,e,n,W,H)});
  gec.hidden=!g;if(g){const d=Math.min(1.5,devicePixelRatio||1);if(gec.width!==Math.round(W*d)||gec.height!==Math.round(H*d)){gec.width=Math.round(W*d);gec.height=Math.round(H*d)}kx.setTransform(d,0,0,d,0,0);kx.clearRect(0,0,W,H);ust(kx,e,n,W,H)}else L[n].z.style.setProperty('--k',0);
  const s=Math.round(p);if(s!==son){son=s;L.forEach((l,i)=>{l.z.classList.toggle('on',i===s);l.t.inert=i!==s});hazir(s)}
}
addEventListener('resize',()=>{KB.p=-1});
document.addEventListener('click',e=>{const b=e.target.closest('[data-git]');if(b)KB.git(+b.dataset.git,Math.abs(+b.dataset.git-KB.p)<1.5)});
$('#kac').onclick=()=>{const k=$('#kunye');k.hidden=false;k.innerHTML=`<h2>Fotoğraflar</h2><p>${NOT}</p><ul></ul>`;FOT.forEach(f=>{const l=document.createElement('li');l.textContent=f[0]+': '+f[1];$('ul',k).append(l)})};
$('#kapat').onclick=()=>{const k=$('#kunye');if(!k.hidden){k.hidden=true;return}if(parent!==window)parent.postMessage('kart-kapat','*');else if(history.length>1)history.back();else location.href='index.html'};
const OK_='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>';
/* ---- adını taşa kaz: işaretler tek tek oyulur, ışık parmağı izler ---- */
const O=L[OY].m;let ox=O.getContext('2d');const K=L[OY].t,GR=new Image;GR.src='rosetta/granit.avif';
const HARF={a:['𓄿','akbaba'],b:['𓃀','bacak'],c:['𓍿','ip'],ç:['𓍿','ip'],d:['𓂧','el'],e:['𓇋','kamış yaprağı'],f:['𓆑','boynuzlu yılan'],g:['𓎼','testi altlığı'],ğ:['𓎼','testi altlığı'],h:['𓉔','avlu'],ı:['𓇋','kamış yaprağı'],i:['𓇋','kamış yaprağı'],j:['𓆓','kobra'],k:['𓎡','sepet'],l:['𓃭','aslan'],m:['𓅓','baykuş'],n:['𓈖','su'],o:['𓍯','kement'],ö:['𓍯','kement'],p:['𓊪','tabure'],q:['𓈎','yamaç'],r:['𓂋','ağız'],s:['𓋴','katlı kumaş'],ş:['𓈙','havuz'],t:['𓏏','ekmek'],u:['𓅱','bıldırcın yavrusu'],ü:['𓅱','bıldırcın yavrusu'],v:['𓆑','boynuzlu yılan'],w:['𓅱','bıldırcın yavrusu'],y:['𓇌','çift kamış'],z:['𓊃','kapı sürgüsü']};
const ORN=[['𓊪','p'],['𓏏','t'],['𓍯','o'],['𓃭','l'],['𓐝','m'],['𓇌','y'],['𓋴','s']].map(([g,h])=>({g,h,ad:''}));
const U=KB.u={mod:'bekle',i:ORN,t:0,bas:-99,lx:.2,ly:.12,hx:.2,hy:.12,k:[]};let W=0,H=0,gd=1,m1,m2,hal=null;
const SIRA=.4;
function olc(){gd=Math.min(1.6,devicePixelRatio||1);W=yol.clientWidth;H=yol.clientHeight;O.width=W*gd;O.height=H*gd;m1=document.createElement('canvas');m2=document.createElement('canvas');for(const m of[m1,m2]){m.width=W*gd;m.height=H*gd}yer()}
/* halka ve işaret yerleri */
function yer(){const n=U.i.length||1,cift=n>5,r=cift?Math.ceil(n/2):n,ust=H*.075,alt=U.mod==='bekle'?H*.60:H*.685,b=Math.min((alt-ust-H*.07)/r,W*(cift?.27:.36)),gw=cift?b*2.5:b*1.55,gh=b*r+b*.62,cy=(ust+alt)/2;hal={x:W/2-gw/2,y:cy-gh/2,w:gw,h:gh,r:gw*(cift?.3:.5)};U.i.forEach((s,i)=>{const y=cift?i>>1:i,tek=cift&&i===n-1&&n%2;s.x=W/2+(cift&&!tek?(i%2?1:-1)*b*.52:0);s.y=cy-b*r/2+b*(y+.5);s.b=b*.96})}
function yaz(ad){const o=[];for(const h of ad.toLocaleLowerCase('tr')){const a=h==='x'?['k','s']:h==='â'?['a']:h==='î'?['i']:h==='û'?['u']:[h];for(const q of a)if(HARF[q])o.push({g:HARF[q][0],h:q,ad:HARF[q][1]})}return o}
const acik=(s,i)=>sin(0,1,(U.t-U.bas-.55-i*SIRA)/.34);
/* oyuk maskesi: k = 0 her işaret tam, yoksa kazılma oranı */
function maske(c){c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,W*gd,H*gd);c.setTransform(gd,0,0,gd,0,0);c.fillStyle=c.strokeStyle='#fff';const hk=sin(0,1,(U.t-U.bas)/.6),h=hal,c2=2*Math.PI*h.r+2*(h.h-2*h.r)+2*(h.w-2*h.r);c.lineWidth=Math.max(5,W*.017);c.setLineDash([c2*hk,c2]);c.beginPath();c.roundRect(h.x,h.y,h.w,h.h,h.r);c.stroke();c.setLineDash([]);if(hk>.95){c.lineCap='round';c.beginPath();c.moveTo(h.x+h.w*.02,h.y+h.h+W*.022);c.lineTo(h.x+h.w*.98,h.y+h.h+W*.022);c.stroke()}
  c.textAlign='center';c.textBaseline='middle';U.i.forEach((s,i)=>{const a=acik(s,i);if(a<=0)return;c.font=`${s.b}px "Noto Sans Egyptian Hieroglyphs"`;const o=c.measureText(s.g),w=o.width,k=Math.min(1,s.b*1.12/w),ky=(o.actualBoundingBoxAscent-o.actualBoundingBoxDescent)/2;c.save();c.beginPath();c.rect(s.x-s.b,s.y-s.b*.7,s.b*2,s.b*1.4*a);c.clip();c.translate(s.x,s.y+ky*k);c.scale(k,k);c.fillText(s.g,0,0);c.lineWidth=s.b*.034/k;c.lineJoin='round';c.strokeText(s.g,0,0);c.restore()})}
function oyunCiz(d){if(!GR.naturalWidth)return;const c=ox;U.lx+=(U.hx-U.lx)*Math.min(1,d*9);U.ly+=(U.hy-U.ly)*Math.min(1,d*9);const X=U.lx*W,Y=U.ly*H,sar=U.sar>0?Math.sin(U.t*90)*U.sar*3:0;U.sar=Math.max(0,(U.sar||0)-d*5);
  c.setTransform(gd,0,0,gd,0,sar*gd);c.globalAlpha=1;c.drawImage(GR,0,-4,W,H+8);const a=m1.getContext('2d'),b=m2.getContext('2d');maske(a);
  let vx=W/2-X,vy=(hal.y+hal.h/2)-Y;const vm=Math.hypot(vx,vy)||1,de=sin(2.2,W*.017,W*.006+vm*.016);vx=vx/vm*de;vy=vy/vm*de;
  const kat=(renk,dx,dy,ters)=>{b.setTransform(1,0,0,1,0,0);b.globalCompositeOperation='copy';b.drawImage(m1,ters?0:dx*gd,ters?0:dy*gd);b.globalCompositeOperation='destination-out';b.drawImage(m1,ters?dx*gd:0,ters?dy*gd:0);b.globalCompositeOperation='source-in';b.fillStyle=renk;b.fillRect(0,0,W*gd,H*gd);b.globalCompositeOperation='source-over';c.drawImage(m2,0,0,W,H)};
  /* taban, ışığa yakın duvarın gölgesi, uzak duvarın parlaması, dış dudak */
  b.setTransform(1,0,0,1,0,0);b.globalCompositeOperation='copy';b.drawImage(m1,0,0);b.globalCompositeOperation='source-in';b.fillStyle='#14171b';b.fillRect(0,0,W*gd,H*gd);c.globalAlpha=.55;c.drawImage(m2,0,0,W,H);c.globalAlpha=1;
  kat('#ffe9c0',-vx*.42,-vy*.42,true);c.globalAlpha=.92;kat('#050608',vx,vy,true);c.globalAlpha=.4;kat('#ffedc8',vx*.24,vy*.24,false);c.globalAlpha=1;
  c.setTransform(gd,0,0,gd,0,0);c.globalCompositeOperation='multiply';const g=c.createRadialGradient(X,Y,W*.05,X,Y,H*.78);g.addColorStop(0,'#fff6e6');g.addColorStop(.35,'#c9b999');g.addColorStop(1,'#15171c');c.fillStyle=g;c.fillRect(0,0,W,H);c.globalCompositeOperation='lighter';const p=c.createRadialGradient(X,Y,0,X,Y,W*.7);p.addColorStop(0,'#ffcf8240');p.addColorStop(1,'#ffcf8200');c.fillStyle=p;c.fillRect(0,0,W,H);c.globalCompositeOperation='source-over';
  U.i.forEach((s,i)=>{const q=acik(s,i);if(q>0&&q<1&&U.mod==='oyna'){if(!s.ses){s.ses=1;U.sar=1;navigator.vibrate?.(12)}for(let k=0;k<3;k++)U.k.push({x:s.x+(Math.random()-.5)*s.b,y:s.y-s.b*.6+s.b*1.2*q,vx:(Math.random()-.5)*150,vy:-40-Math.random()*120,r:.8+Math.random()*2.6,o:1})}});
  for(const q of U.k){q.vy+=620*d;q.x+=q.vx*d;q.y+=q.vy*d;q.o-=d*.9;if(q.o>0){c.globalAlpha=q.o;c.fillStyle='#b9b6ac';c.fillRect(q.x,q.y,q.r,q.r*.8)}}U.k=U.k.filter(q=>q.o>0&&q.y<H);c.globalAlpha=1;
  if(U.sec&&U.t-U.sec.t<2.4){const s=U.sec.s;c.strokeStyle='#e9c77b';c.lineWidth=1.6;c.globalAlpha=sin(0,1,2.4-(U.t-U.sec.t));c.beginPath();c.roundRect(s.x-s.b*.6,s.y-s.b*.56,s.b*1.2,s.b*1.12,12);c.stroke();c.globalAlpha=1}}
/* ---- akış ---- */
function mod(m){U.mod=m;K.dataset.mod=m;$('#el').hidden=m!=='oyna';yol.style.overflowY=m==='oyna'?'hidden':''}
const ornek=()=>{U.i=ORN;U.bas=-99;U.sec=null;U.hx=.2;U.hy=.12;mod('bekle');yer()};
K.addEventListener('submit',e=>{e.preventDefault();const g=$('#ad'),s=yaz(g.value);if(!s.length){g.focus();g.placeholder='Önce adını yaz';return}g.blur();U.i=s;U.bas=U.t;U.sec=null;mod('oyna');yer();$('.var',K).textContent=g.value.trim();$('.ust p',K).textContent='Parmağınla ışığı gezdir. Bir işarete dokun, ne olduğunu öğren.'});
K.addEventListener('click',e=>{if(e.target.closest('.baska')){ornek();$('#ad').value=''}});
const el=$('#el');let bs=null;const isik=e=>{const r=O.getBoundingClientRect();U.hx=(e.clientX-r.left)/W;U.hy=e.clientY/H;U.elde=U.t};
el.onpointerdown=e=>{e.preventDefault();el.setPointerCapture?.(e.pointerId);bs=[e.clientX,e.clientY];isik(e)};el.onpointermove=e=>{if(bs)isik(e)};
el.onpointerup=e=>{if(bs&&Math.hypot(e.clientX-bs[0],e.clientY-bs[1])<10){const x=U.hx*W,y=U.hy*H,s=U.i.find((s,i)=>acik(s,i)>=1&&Math.abs(x-s.x)<s.b*.6&&Math.abs(y-s.y)<s.b*.56);if(s){U.sec={s,t:U.t};$('.ust p',K).textContent=`${s.ad[0].toLocaleUpperCase('tr')+s.ad.slice(1)} resmi. Burada “${s.h}” sesi için duruyor.`;U.hx=s.x/W-.28;U.hy=s.y/H-.1}}bs=null};
/* ---- paylaşma: aynı taş 1080×1920 resme bir kez çizilir ---- */
const PAY=document.createElement('div');PAY.id='pay';PAY.hidden=true;PAY.innerHTML='<img alt=""><p></p><div><button class="yolla">Gönder</button><button class="kapa">Kapat</button></div>';($('#kapat')?.parentNode||document.body).append(PAY);let dosya=null;
async function resim(ad){await document.fonts.load('400 60px "Marcellus"',ad+'ğş').catch(()=>0);const es=[ox,W,H,gd,m1,m2,hal,U.lx,U.ly,U.hx,U.hy,U.sec,U.bas,U.k,U.sar,U.i.map(s=>[s.x,s.y,s.b])],c=document.createElement('canvas');c.width=1080;c.height=1920;ox=c.getContext('2d');W=390;H=1920/(1080/390);gd=1080/390;m1=document.createElement('canvas');m2=document.createElement('canvas');m1.width=m2.width=1080;m1.height=m2.height=1920;U.lx=U.hx=.17;U.ly=U.hy=.13;U.sec=null;U.bas=-999;U.k=[];U.sar=0;
  try{yer();oyunCiz(0);const x=ox;x.setTransform(gd,0,0,gd,0,0);const g=x.createLinearGradient(0,H*.66,0,H);g.addColorStop(0,'#0b0c0e00');g.addColorStop(.5,'#0b0c0ed9');g.addColorStop(1,'#0b0c0e');x.fillStyle=g;x.fillRect(0,H*.66,W,H*.34);x.textAlign='center';x.textBaseline='alphabetic';x.fillStyle='#fff';let b=52;do{x.font=`400 ${b}px "Marcellus"`}while(x.measureText(ad).width>W*.84&&--b>20);x.fillText(ad,W/2,H*.845);x.font='500 16px "Work Sans"';x.fillStyle='#e9c77b';x.fillText('Mısır hiyeroglifleriyle',W/2,H*.845+30);x.font='700 15px "Work Sans"';x.fillStyle='#fff';x.fillText('Seninki nasıl görünür? Pangea’da yaz.',W/2,H*.95)}
  finally{let y;[ox,W,H,gd,m1,m2,hal,U.lx,U.ly,U.hx,U.hy,U.sec,U.bas,U.k,U.sar,y]=es;U.i.forEach((s,i)=>{[s.x,s.y,s.b]=y[i]})}
  return new Promise(r=>c.toBlob(r,'image/jpeg',.92))}
const PM=$('p',PAY),PI=$('img',PAY),PY=$('.yolla',PAY);
async function payAc(){const ad=$('.var',K).textContent,b=await resim(ad);dosya=new File([b],'adim-hiyeroglifle.jpg',{type:'image/jpeg'});if(PI.src)URL.revokeObjectURL(PI.src);PI.src=URL.createObjectURL(b);PI.alt=ad+' adı taşa hiyeroglifle kazınmış';payYol=false;try{payYol=!!navigator.canShare?.({files:[dosya]})}catch(_){}payDugme();PAY.hidden=false}
let payYol=false;const BASILI='Olmazsa resme basılı tut, oradan kaydet.',payDugme=()=>{PY.textContent=payYol?'Gönder':'Kaydet';PM.textContent=payYol?'':BASILI};
/* gönderme yoksa kaydet: önizleme panosunda işi üst sayfa yapar */
function kaydet(){if(parent===window){const a=document.createElement('a');a.href=PI.src;a.download=dosya.name;a.click();PM.textContent='Kaydedildi.';return}PM.textContent='Kaydediliyor…';parent.postMessage({kaydet:dosya,ad:dosya.name},'*')}
addEventListener('message',e=>{if(e.source===parent&&e.data?.kayit)PM.textContent=e.data.kayit==='tamam'?'Kaydedildi.':'Buradan kaydedilemedi. Resme basılı tut, oradan kaydet.'});
PY.onclick=async()=>{if(!payYol)return kaydet();try{await navigator.share({files:[dosya],text:'Adım hiyeroglifle böyle yazılıyor. Seninki nasıl?'})}catch(e){if(e.name!=='AbortError'){payYol=false;payDugme()}}};$('.kapa',PAY).onclick=()=>{PAY.hidden=true};KB.resim=resim;KB.gecYok=1;/* altta zaten “Devam” var */
K.addEventListener('click',e=>{if(e.target.closest('.paylas'))payAc()});
hazir=i=>{PAY.hidden=true;if(i!==OY&&U.mod!=='bekle')ornek()};
olc();ornek();addEventListener('resize',()=>{if(document.activeElement?.id!=='ad')olc()});document.fonts.load('40px "Noto Sans Egyptian Hieroglyphs"','𓄿').catch(()=>0);
let once=0;(function don(z){const d=Math.min(.05,(z-once)/1000||0);once=z;ciz();if(Math.abs(KB.p-OY)<1&&!document.hidden){U.t+=d;if(U.mod==='bekle'){U.hx=.5+.42*Math.sin(U.t*.6);U.hy=.16+.1*Math.cos(U.t*.43)}if(Math.abs(KB.p-OY)<.002||!(U.kare=(U.kare||0)+1&3))oyunCiz(d)}requestAnimationFrame(don)})(0);
yol.focus({preventScroll:true});
