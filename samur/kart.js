'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Sırtüstü yüzen deniz samuru (kapak ve oyunun suyu)", "Marshal Hedin from San Diego, Wikimedia Commons, CC BY-SA 2.0"], ["Yağmurda yüzen samur, Alaska", "Paxson Woelber, Wikimedia Commons, CC BY-SA 4.0"], ["Kabarık kürklü samur", "Mike Baird from Morro Bay, USA ( bairdphotos.com ), Wikimedia Commons, CC BY 2.0"], ["Denizyıldızı yiyen samur, Alaska", "steve b, iNaturalist, CC0"], ["Mor samur kafatası, Kaliforniya", "Alex Heyman, iNaturalist, CC0"], ["Annesinin karnındaki yavru", "Mike Baird from Morro Bay, USA, Wikimedia Commons, CC BY 2.0"], ["İkiz yavrulu anne", "Mike Baird from Morro Bay, USA, Wikimedia Commons, CC BY 2.0"], ["Samur grubu, Kanada", "Charles J. Sharp, Wikimedia Commons, CC BY-SA 4.0"], ["Su altında dev yosunlar", "Gonzalo Bravo, iNaturalist, CC BY 4.0"], ["Karda samur ayak izleri, Alaska", "Erin McKittrick, iNaturalist, CC BY 4.0"], ["Kaliforniya’da bir samur", "Jonathan Eisen, iNaturalist, CC BY 4.0"], ["Ayaklarını kaldıran samur", "Marshal Hedin from San Diego, Wikimedia Commons, CC BY-SA 2.0"], ["Deniz kulağı kabuğu (oyunda)", "Allison Gong, iNaturalist, CC BY 4.0"], ["Kırmızı denizkestanesi (geçişte)", "Braden J. Judson, iNaturalist, CC0"]],OY=2,NOT='Oyundaki deniz kulağı kabuğu ve geçişteki kırmızı denizkestanesi gerçek fotoğraflardan kesildi.';
const S=[
['kapak','<h1><span>Deniz</span><span>samuru</span></h1><div class="onde"></div><div class="alt"><p>Yemeğini karnının üstünde taşla kıran, suda sırtüstü yaşayan bir hayvandır.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button></div>','x',''],
['tas','<h2>Koltuğunun altında cebi var</h2><p>Derisi orada bol ve gevşektir. Dipte topladığı yemeği ve <b>kendi taşını</b> bu cebe koyar.</p><p>Yüzeye çıkınca sırtüstü yatar, taşı karnına yerleştirir ve midyeyi ona vura vura açar. Taşla iş gören çok az hayvandan biridir.</p>','a',''],
['oyun','','vur',''],
['kurk','<h2>Dünyanın en sık kürkü onda</h2><p>Tırnağın kadar bir yerinde <b>150.000’e yakın kıl</b> olabilir. Senin başının tamamında yaklaşık 100.000 tel saç var.</p><p>Kıllar o kadar sıktır ki soğuk su derisine hiç değmez.</p>','a',''],
['yem','<h2>Her gün ağırlığının dörtte birini yer</h2><p>Balinayı ve foku sıcak tutan yağ tabakası onda yoktur. Üşümemek için durmadan yemek zorundadır.</p><p>60 kiloluk bir insan aynısını yapsa günde <b>15 kilo</b> yemek yerdi. Fotoğraftaki samur bir denizyıldızı yakalamış.</p>','a',''],
['mor','<h2>Kemikleri mora boyanır</h2><p>Bu gerçek bir deniz samuru kafatası. Kimse boyamadı.</p><p>Çok <b>mor denizkestanesi</b> yiyen samurun dişleri ve kemikleri zamanla bu renge döner.</p>','a',''],
['yavru','<h2>Yavrusu istese de batamaz</h2><p>Annesi onu saatlerce yalayıp kabartır. Tüylerinin arası havayla dolar ve yavru suyun üstünde <b>mantar gibi</b> yüzer.</p><p>Anne dalarken onu yosuna sarar ki akıntı götürmesin. Döndüğünde aynı yerde bulur.</p>','a',''],
['ikiz','<h2>Burada iki yavru var</h2><p>Bu çok nadir görülür. Yüz doğumun yalnız <b>ikisinde</b> ikiz olur.</p><p>Anne ikisini birden karnında taşıyıp besleyemez. Bu yüzden çoğu zaman yalnız biri büyüyebilir.</p>','a',''],
['elele','<h2>El ele tutuşup uyurlar</h2><p>Akıntı onları ayırmasın diye uyurken yosuna sarılırlar. Bazıları da <b>yanındakinin elini</b> tutar.</p><p>El ele uyuyan iki samurun videosu 22 milyondan fazla izlendi. Birlikte dinlenen grupta 2.000’den fazla samur sayıldığı bile oldu.</p>','a',''],
['orman','<h2>Deniz altındaki ormanı o korur</h2><p>Denizkestaneleri dev yosunları kökünden kemirir. Samur gidince kestaneler çoğalır ve <b>orman biter.</b></p><p>Samur dönünce kestaneleri yer, yosunlar yeniden uzar. Balıklar da geri gelir.</p>','a',''],
['av','<h2>Güzel kürkü başına bela oldu</h2><p>1741’de gemisi parçalanan denizciler bir adada kışı samur avlayarak geçirdi. Kürkler <b>çok pahalıya</b> satılınca büyük av başladı.</p><p>Yaklaşık 170 yılda yüz binlerce samurdan geriye 1.000 ile 2.000 arası kaldı.</p>','a',''],
['bugun','<h2>Az kalsın hiç göremeyecektik</h2><p>1911’de dört ülke avı yasaklayan bir anlaşma yaptı. Samurlar yavaş yavaş çoğaldı ve sayılarının yeniden <b>100.000’i bulduğu</b> tahmin ediliyor.</p><p>Yine de tehlike bitmedi. Petrol kürke bulaşınca hava kaçar ve hayvan soğuktan ölür.</p>','a',''],
['sorular','<h2>Merak edilenler</h2><dl><div><dt>Nerede yaşar?</dt><dd>Kuzey Pasifik kıyılarında. Kaliforniya, Kanada, Alaska, Rusya ve Japonya’da görülür.</dd></div><div><dt>Kaç kilo olur?</dt><dd>Erkekler 22 ile 45, dişiler 14 ile 33 kilo arasındadır.</dd></div><div><dt>Kaç yıl yaşar?</dt><dd>Erkekler 10-15, dişiler 15-20 yıl.</dd></div><div><dt>Düşmanı kim?</dt><dd>Orkalar ve köpekbalıkları. Yavruları kartallar da kapabilir.</dd></div><div><dt>Suyun altında ne kadar kalır?</dt><dd>Çoğu dalışı bir dakika sürer. Nefesini 5 dakikaya kadar tutabilir.</dd></div></dl>','u','mer'],
['bitis','<h2>Küçük patiler, büyük iş</h2><p>Karnında yemek yiyen bu hayvan, farkında olmadan <b>koca bir denizi</b> ayakta tutuyor.</p><div class="ikili"><button data-git="2">Kabuğu kır</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','']];
const kos=(a,b,x)=>Math.min(b,Math.max(a,x)),yu=x=>x*x*(3-2*x),kad=(a,b,x)=>yu(kos(0,1,(x-a)/(b-a)));
/* geçiş: denizkestanesi büyür, dikenlerinin arası yeni sayfaya açılır */
const TAU=Math.PI*2,KE=new Image();KE.src='samur/kestane.webp';
const cap=(e,W,H)=>Math.hypot(W,H)*.60*Math.pow(yu(e),1.15),ac=e=>kad(.10,.42,e);
function kes(z,yeni,e,n,W,H){const s=z.style;s.setProperty('--k','0');if(!yeni)return;if(e>.985){s.clipPath='none';return}
 const R=cap(e,W,H)*ac(e)*1.0,N=46,d=e*.5+n;let p='';for(let i=0;i<N;i++){const a=i*TAU/N+d,r=R*(i%2?.86:1.06+.06*Math.sin(i*2.3));p+=`${i?'L':'M'}${(W/2+r*Math.cos(a)).toFixed(1)} ${(H/2+r*Math.sin(a)).toFixed(1)}`}s.clipPath=`path("${p}Z")`}
const temiz=()=>{};
const HK=document.createElement('canvas');HK.width=HK.height=760;const hk=HK.getContext('2d');
function ust(c,e,n,W,H){if(e<=.002||e>=.985||!KE.naturalWidth)return;const R=cap(e,W,H),o=ac(e),q=R/.60;
 /* kestane fotoğrafının ortası açılır, kenarda dikenler kalır */
 hk.globalCompositeOperation='source-over';hk.clearRect(0,0,760,760);hk.save();hk.translate(380,380);hk.rotate(e*.5+n);hk.drawImage(KE,-380,-380,760,760);hk.restore();
 if(o>0){const r=380*.60*o;const g=hk.createRadialGradient(380,380,r*.70,380,380,r*1.02+1);g.addColorStop(0,'#000');g.addColorStop(1,'#0000');hk.globalCompositeOperation='destination-out';hk.fillStyle=g;hk.fillRect(0,0,760,760)}
 c.globalAlpha=1-kad(.86,.985,e);c.drawImage(HK,W/2-q,H/2-q,2*q,2*q);c.globalAlpha=1}
/* ortak iskelet: sayfalar, kaydırma, künye. Her kart kendi kes() ve ust() geçişini verir */
const sah=$('#sahne'),yol=$('#yol'),L=[],KLS=document.currentScript.src.replace(/^.*\/([^/]+)\/kart\.js.*$/,'$1');
S.forEach(([f,h,yer,g],i)=>{const z=document.createElement('section'),m=i===OY?document.createElement('canvas'):new Image;if(i===OY)m.id='oyun';else m.alt='';z.className=yer;z.style.zIndex=20-i;if(g)z.style.setProperty('--g',g);z.append(m);
  const t=document.createElement('article');t.innerHTML=i===OY?$('#oyunyazi').innerHTML:h;z.append(t);sah.append(z);L.push({z,m,f,t});yol.append(document.createElement('i'))});
const gec=document.createElement('canvas'),kx=gec.getContext('2d');gec.id='gec';sah.append(gec);
const KB=window.KB={p:-1,git(i,yumusak){yol.scrollTo({top:i*yol.clientHeight,behavior:yumusak?'smooth':'instant'})}};
const sin=(a,b,x)=>Math.min(b,Math.max(a,x)),rast=n=>{const s=Math.sin(n*127.1+31.7)*43758.5453;return s-Math.floor(s)},yum=x=>x*x*(3-2*x);let son=-1,hazir=()=>{};
function ciz(){
  const H=yol.clientHeight,W=yol.clientWidth,p=yol.scrollTop/H;if(p===KB.p)return;KB.p=p;const n=Math.floor(p+1e-4),e=sin(0,1,p-n),g=e>.001;
  L.forEach((l,i)=>{if(Math.abs(i-p)<2.2&&i!==OY&&!l.m.src)l.m.src=`${KLS}/${l.f}.webp`;const ac=i===n||i===n+1&&g;l.z.style.visibility=ac?'visible':'hidden';if(!ac)return;const y=i===n+1;l.z.style.zIndex=y?40:20-i;l.z.style.clipPath=l.z.style.transform='none';l.z.style.opacity=1;if(g)kes(l.z,y,e,n,W,H)});
  gec.hidden=!g;if(g){const d=Math.min(1.5,devicePixelRatio||1);if(gec.width!==Math.round(W*d)||gec.height!==Math.round(H*d)){gec.width=Math.round(W*d);gec.height=Math.round(H*d)}kx.setTransform(d,0,0,d,0,0);kx.clearRect(0,0,W,H);ust(kx,e,n,W,H)}else L[n].z.style.setProperty('--k',0);
  const s=Math.round(p);if(s!==son){son=s;L.forEach((l,i)=>{l.z.classList.toggle('on',i===s);l.t.inert=i!==s});hazir(s)}
}
addEventListener('resize',()=>{KB.p=-1});
document.addEventListener('click',e=>{const b=e.target.closest('[data-git]');if(b)KB.git(+b.dataset.git,Math.abs(+b.dataset.git-KB.p)<1.5)});
$('#kac').onclick=()=>{const k=$('#kunye');k.hidden=false;k.innerHTML=`<h2>Fotoğraflar</h2><p>${NOT}</p><ul></ul>`;FOT.forEach(f=>{const l=document.createElement('li');l.textContent=f[0]+': '+f[1];$('ul',k).append(l)})};
$('#kapat').onclick=()=>{const k=$('#kunye');if(!k.hidden){k.hidden=true;return}if(parent!==window)parent.postMessage('kart-kapat','*');else if(history.length>1)history.back();else location.href='index.html'};
const OK_='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>';
/* ---- ortak ---- */
S.forEach((s,i)=>{if(s[3])L[i].z.classList.add(s[3])});
/* ---- kabuk kırma: 5 saniyede kaç vuruş ---- */
const C=L[OY].m,c2=C.getContext('2d'),R_={};for(const a of['su','kabuk']){R_[a]=new Image();R_[a].src='samur/'+a+'.webp'}
const SURE=5000,HED=15,VB=$('#vb'),yaz=t=>{$('#ps').textContent=t};let on='',ev='bos',t0=0,say=0,sars=0,acl=0,za=0,ses=null;const CAT=[],KIR=[],HAL=[];
const tik=()=>{try{ses=ses||new(window.AudioContext||window.webkitAudioContext)();const t=ses.currentTime,o=ses.createOscillator(),g=ses.createGain();o.type='triangle';o.frequency.setValueAtTime(900+Math.random()*250,t);o.frequency.exponentialRampToValueAtTime(190,t+.05);g.gain.setValueAtTime(.32,t);g.gain.exponentialRampToValueAtTime(.001,t+.09);o.connect(g).connect(ses.destination);o.start(t);o.stop(t+.1)}catch(e){}};
/* kabuğun parçaları: ortadan dağılan dilimler */
const PR=[];{const n=11;for(let i=0;i<n;i++){const a=i*TAU/n+Math.sin(i*5.1)*.13,b=(i+1)*TAU/n+Math.sin((i+1)*5.1)*.13;PR.push([a,i===n-1?PR[0][0]+TAU:b])}PR.forEach((p,i)=>{if(i<n-1)p[1]=PR[i+1][0]})}
const vur=()=>{const z=performance.now();if(ev==='son'&&z-t0<1300)return;if(ev!=='say'){ev='say';t0=z;say=0;acl=0;CAT.length=0;yaz('Vur, vur, vur!');VB.setAttribute('aria-label','Kabuğa vur')}
 say++;sars=1;tik();const a=Math.random()*TAU,r=.25+Math.random()*.3;if(CAT.length<PR.length)CAT.push(CAT.length*4%PR.length);HAL.push(z);for(let i=0;i<6;i++){const b=Math.random()*TAU,v=.3+Math.random()*.7;KIR.push([a,r,Math.cos(b)*v,Math.sin(b)*v-.5,z,.6+Math.random()])}};
VB.addEventListener('pointerdown',vur);VB.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&!e.repeat){e.preventDefault();vur()}});
const bitir=z=>{ev='son';t0=z;yaz(say>=HED?`5 saniyede ${say} vuruş yaptın. Samur aynı sürede 15 kez vurur, onu yakaladın! Ama o bunu suyun altında, nefesini tutarak yapıyor.`:`5 saniyede ${say} vuruş yaptın. Samur aynı sürede 15 kez vurur, üstelik suyun altında ve nefesini tutarak. Bir daha dene.`)};
function oyunCiz(z){const W=yol.clientWidth,H=yol.clientHeight,d=Math.min(2,devicePixelRatio||1),w=Math.round(W*d),h=Math.round(H*d);if(!R_.su.naturalWidth||!R_.kabuk.naturalWidth)return;if(on!==w+'x'+h){on=w+'x'+h;C.width=w;C.height=h}
 const dt=Math.min(50,z-za||16)/1000;za=z;const c=c2;c.setTransform(d,0,0,d,0,0);c.drawImage(R_.su,0,0,W,H);
 if(ev==='say'&&z-t0>=SURE)bitir(z);
 sars*=Math.exp(-dt*16);const kirik=say>=HED;acl+=((kirik?1:0)-acl)*Math.min(1,dt*(kirik?5:12));
 const X=W/2,Y=H*.335,B=Math.min(W*.74,H*.38),k=B/2;
 /* sudaki halkalar */
 for(let i=HAL.length-1;i>=0;i--){const q=(z-HAL[i])/900;if(q>1){HAL.splice(i,1);continue}c.strokeStyle=`rgba(255,255,255,${.42*(1-q)})`;c.lineWidth=2.5*(1-q)+.5;c.beginPath();c.ellipse(X,Y+k*.12,k*(1+q*.8),k*(.92+q*.75),0,0,7);c.stroke()}
 c.save();c.translate(X+(Math.random()-.5)*sars*12,Y+Math.sin(z*.0016)*H*.006+sars*9);c.rotate(Math.sin(z*.0011)*.03);c.scale(1-sars*.035,1-sars*.035);
 for(let i=0;i<PR.length;i++){const[a,b]=PR[i],m=(a+b)/2,u=acl*k*(.42+.22*Math.sin(i*3.7));c.save();c.translate(Math.cos(m)*u,Math.sin(m)*u+acl*acl*k*.12);c.rotate(acl*.5*Math.sin(i*2.9));c.globalAlpha=1-acl*.25;
  if(acl>.004||CAT.length){c.beginPath();const j=[0,.34,.62,1.5];for(let s=0;s<4;s++){const w_=a+Math.sin(i*7+s*2.4)*(s&&s<3?.13:0);c.lineTo(Math.cos(w_)*k*j[s],Math.sin(w_)*k*j[s])}for(let s=3;s>=0;s--){const i2=(i+1)%PR.length,w_=b+Math.sin(i2*7+s*2.4)*(s&&s<3?.13:0);c.lineTo(Math.cos(w_)*k*j[s],Math.sin(w_)*k*j[s])}c.closePath();c.clip()}
  c.drawImage(R_.kabuk,-k-.3,-k-.3,B+.6,B+.6);c.restore()}
 /* çatlaklar */
 if(acl<.5)for(const i of CAT){const a=PR[i][0];c.globalAlpha=1-acl*2;for(const[r,l,q]of[['#1a0a06',3.4,0],['#ffe9dc88',1,1.6]]){c.strokeStyle=r;c.lineWidth=l;c.lineJoin='round';c.beginPath();const j=[0,.34,.62,.80];for(let s=0;s<4;s++){const w_=a+Math.sin(i*7+s*2.4)*(s&&s<3?.13:0);c.lineTo(Math.cos(w_)*k*j[s]+q,Math.sin(w_)*k*j[s]+q)}c.stroke()}}
 c.restore();c.globalAlpha=1;
 for(let i=KIR.length-1;i>=0;i--){const q=KIR[i],t=(z-q[4])/1000;if(t>.8){KIR.splice(i,1);continue}c.fillStyle=`rgba(226,176,150,${1-t/.8})`;const x=X+Math.cos(q[0])*q[1]*k+q[2]*W*.55*t,y=Y+Math.sin(q[0])*q[1]*k+q[3]*H*.34*t+H*.55*t*t;c.save();c.translate(x,y);c.rotate(t*9*q[5]);c.fillRect(-3*q[5],-2,6*q[5],4);c.restore()}
 /* sayaç */
 if(ev!=='bos'){const s=ev==='say'?Math.max(0,1-(z-t0)/SURE):0;c.fillStyle='#fff';c.font=`800 ${Math.round(H*.062)}px "Sour Gummy",sans-serif`;c.textAlign='left';c.textBaseline='top';c.fillText(say,W*.07,H*.028);c.fillStyle='#ffffff40';c.fillRect(W*.07,H*.10,W*.5,6);c.fillStyle='#ffb3a1';c.fillRect(W*.07,H*.10,W*.5*s,6)}}
hazir=i=>{$('#k').classList.add('ak');L[i].z.classList.add('gor')};
(function don(){ciz();if(Math.abs(KB.p-OY)<1)oyunCiz(performance.now());requestAnimationFrame(don)})();
yol.focus({preventScroll:true});
