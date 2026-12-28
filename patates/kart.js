'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Mor patatesler, Peru’da bir pazar (kapak)", "Thayne Tuason, Wikimedia Commons, CC BY 4.0"], ["And Dağları, Taquile Adası", "Unukorno, Wikimedia Commons, CC BY 3.0"], ["Patates tezgâhları, Huancayo, Peru", "Thayne Tuason, Wikimedia Commons, CC BY 4.0"], ["Oyundaki patates ve geçişteki kabuk", "HaJunkiyada, Wikimedia Commons, CC BY-SA 4.0"], ["Patates bitkisinin meyvesi", "Chris Range, iNaturalist, CC BY 4.0"], ["Patates çiçeği", "Ezhuttukari, Wikimedia Commons, CC BY-SA 3.0"], ["Patates Yiyenler, Van Gogh, 1885", "Vincent van Gogh, Wikimedia Commons, kamu malı"], ["Kıtlık Anıtı, Dublin", "Bernd Thaller from Graz, Austria, Wikimedia Commons, CC BY 2.0"], ["Filizlenen patates", "Gitartha.bordoloi, Wikimedia Commons, CC BY-SA 4.0"], ["Uzay için kurulan ışıklı bitki kutusu", "NASA"], ["Patates kızartması", "Fumikas Sagisavas, Wikimedia Commons, CC0"], ["Topraktaki küçük yumrular", "Andrey Larin, Wikimedia Commons, CC BY-SA 4.0"]],OY=3,NOT='Oyundaki patates gerçek bir mor patatesin fotoğrafı. Soyulmuş hâli o fotoğraf boyanarak hazırlandı.';
const SONUC='İçi de mor! Bu rengi, yaban mersinini mor yapan maddenin aynısından alır.';
const S=[
['kapak','<h1>Patates</h1><div class="alt"><p>Pirinç ve buğdaydan sonra dünyada en çok insanı doyuran bitkidir.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button></div>','x',''],
['and','<h2>Anavatanı And Dağları</h2><p>Köylüler onu Titicaca Gölü’nün çevresinde <b>7.000 yıldan</b> uzun süre önce yetiştirmeye başladı.</p><p>Avrupa ve Anadolu patatesi hiç bilmiyordu. Gemiler onu 1500’lerde Amerika’dan getirdi.</p>','a',''],
['cesit','<h2>4.000’den fazla çeşidi var</h2><p>Moru, kırmızısı, siyahı, muz gibi uzunu, ananas gibi boğum boğum olanı… Çoğu yalnız <b>And Dağları’nda</b> yetişir.</p><p>Bir köylü tek tarlaya onlarca çeşit eker. Biri dondan ölse öbürü dayanır.</p>','a',''],
['oyun','','soy',''],
['korku','<h2>Avrupa onu yemeye korktu</h2><p>Akrabası olan otlar zehirliydi. Bu yüzden birçok yerde uzun süre yalnız <b>hayvanlara</b> yedirildi.</p><p>Korkuları boş değildi. Patatesin yaprağı ve domatese benzeyen bu meyvesi gerçekten zehirlidir.</p>','a',''],
['kral','<h2>Kraliçe çiçeğini saçına taktı</h2><p>Fransız eczacı <b>Parmentier</b> patatesi savaşta esirken yemek zorunda kaldı ve sağlıklı kaldığını gördü.</p><p>Dönünce ünlülere patates sofraları kurdu, krala ve kraliçeye bu çiçeklerden verdi. Çiçek modası patatesi de sevdirdi.</p>','a',''],
['gogh','<h2>Van Gogh onu yiyenleri çizdi</h2><p>1885 tarihli bu tablonun adı <b>Patates Yiyenler.</b> Yüzleri bilerek kaba, elleri nasırlı çizdi.</p><p>Kardeşine yazdığı mektupta, tabağa uzanan ellerin toprağı kazan ellerle aynı olduğunu anlattı.</p>','a',''],
['kitlik','<h2>Bir hastalık bir ülkeyi aç bıraktı</h2><p>İrlanda’da yoksullar neredeyse yalnız patates yiyordu. 1845’te bir hastalık tarladaki patatesleri <b>günler içinde çürüttü.</b></p><p>Kıtlıkta yaklaşık bir milyon insan öldü, bir milyondan fazlası ülkeden göç etti.</p>','a',''],
['filiz','<h2>Yeşeren patatesi yeme</h2><p>Işıkta kalan patates yeşerir ve içinde <b>solanin</b> denen zehir birikir. En çok da filizlerde ve kabukta olur.</p><p>Küçük bir filizi derin kesip atabilirsin. Çok yeşerdiyse ya da acı geliyorsa çöpe at.</p>','a',''],
['uzay','<h2>Uzayda yetişen ilk sebze</h2><p>1995’te Columbia uzay mekiğinde beş küçük patates büyütüldü. Dünyadakilerden <b>pek farkı yoktu.</b></p><p>Bilim insanları uzun yolculuklarda astronotların kendi yemeğini yetiştirmesini istiyor.</p>','a',''],
['kizart','<h2>Kızartmayı kim buldu?</h2><p>Belçika da Fransa da “biz” der ve bu tartışma <b>hâlâ bitmedi.</b></p><p>Cipsi kızgın bir aşçının bulduğu hikâyesi ise yanlış. Tarifi ondan 36 yıl önce bir yemek kitabında basılmıştı.</p>','a',''],
['sorular','<h2>Merak edilenler</h2><dl><div><dt>Patates kök mü?</dt><dd>Hayır. Yer altında şişen bir gövde. Üstündeki gözler filiz verir.</dd></div><div><dt>Tohumdan mı ekilir?</dt><dd>Genelde patatesin kendisi ekilir. Gözü olan bir parçası bile yeter.</dd></div><div><dt>Çiğ yenir mi?</dt><dd>Yenmesi önerilmez. Nişastası çiğken zor sindirilir.</dd></div><div><dt>En çok kim yetiştiriyor?</dt><dd>Çin. Dünyadaki her dört patatesten biri orada yetişir.</dd></div><div><dt>Tatlı patates de patates mi?</dt><dd>Hayır. Adı benziyor ama başka bir bitki ailesinden.</dd></div></dl>','u','mor'],
['bitis','<h2>Çamurlu bir hazine</h2><p>Avrupalılar Amerika’ya altın aramaya gitti. Milyonlarca insanı doyuran şey ise <b>toprağın altındaki bu yumruydu.</b></p><div class="ikili"><button data-git="3">Patates soy</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','']];
const kos=(a,b,x)=>Math.min(b,Math.max(a,x)),yu=x=>x*x*(3-2*x),kad=(a,b,x)=>yu(kos(0,1,(x-a)/(b-a)));
/* geçiş: eski sayfa patates kabuğu gibi şerit şerit soyulur */
const TAU=Math.PI*2,KB_=new Image();KB_.src='patates/kabuk.avif';const SR=6;
const yerS=(e,W,H)=>{const s=Math.min(SR,yu(e)*.35*SR+e*.65*SR+e*.08),k=Math.min(SR-1,Math.floor(s)),u=Math.min(1,s-k),x=k%2?W*(1-u):W*u;return[k,u,x]};
const dl=(k,x,W)=>Math.sin(x/W*5+k*1.9)*W*.02;
function kes(z,yeni,e,n,W,H){const s=z.style;s.setProperty('--k','0');if(!yeni)return;if(e>.985){s.clipPath='none';return}const[k,,x]=yerS(e,W,H),h=H/SR;let p='M0 -50';const alt=(q,a,b)=>{let t='';for(let i=0;i<=8;i++){const X=a+(b-a)*i/8;t+=`L${X.toFixed(1)} ${((q+1)*h+dl(q,X,W)+(q===SR-1?60:0)).toFixed(1)}`}return t};
 if(k%2){p+=`L${W} -50`+alt(k,W,x)+`L${x} ${k*h+dl(k-1,x,W)}`+(k?alt(k-1,x,0):`L0 0`)}else{p+=alt(k,0,x)+`L${x} ${k?k*h+dl(k-1,x,W):-50}`+(k?alt(k-1,x,W):'')+(k?`L${W} -50`:'')}
 s.clipPath=`path("${p}Z")`}
const temiz=()=>{};
function ust(c,e,n,W,H){if(e<=.002||e>=.985||!KB_.naturalWidth)return;const[k,u,x]=yerS(e,W,H),h=H/SR,y=k*h,yon=k%2?-1:1,r=W*.062,s=k+u;
 let g=c.createLinearGradient(x-yon*W*.10,0,x,0);g.addColorStop(0,'#0000');g.addColorStop(1,'#0008');c.fillStyle=g;c.fillRect(Math.min(x,x-yon*W*.10),y,W*.10,h);
 /* sarkan helezon: soyulan kabuk uzadıkça uzar */
 const N=Math.min(4.6,.5+s*.9),A=Math.sin(e*19)*.2*yon,R=W*.088,ADIM=44,sw=h*.36;
 const nok=t=>{const b=t*TAU+1.57;return[x+Math.cos(b)*R*(.75+.25*Math.min(1,t))+Math.sin(A*t*.55)*t*h*.34,y+h*.66+t*h*.37+Math.sin(b)*R*.26]};
 for(const on of[0,1])for(let i=0;i<N*ADIM;i++){const t=i/ADIM,b=t*TAU+1.57;if((Math.sin(b)>=0?1:0)!==on)continue;const a=nok(t),q=nok(t+1/ADIM),X=Math.min(a[0],q[0])-.6,w=Math.abs(q[0]-a[0])+1.4,uc=Math.min(1,(N-t)*2.2),v=sw*(t<.25?.6+t*1.6:1)*(.25+.75*Math.sqrt(uc)),Y=(a[1]+q[1])/2-v/2,ko=1-Math.abs(Math.cos(b));
  if(on){c.drawImage(KB_,(i*16)%800,120,16,300,X,Y,w,v);c.fillStyle=`rgba(16,8,6,${(.62-.55*ko).toFixed(2)})`;c.fillRect(X,Y,w,v)}else{c.fillStyle=`hsl(279 38% ${(24+20*ko).toFixed(0)}%)`;c.fillRect(X,Y,w,v)}}
 /* soyulan kenardaki kıvrım */
 const w=r*2,X=x-(yon>0?r*.35:r*1.65),us=y+dl(k-1,x,W),al=y+h+dl(k,x,W);c.save();c.beginPath();c.moveTo(X,us+7);for(let i=0;i<=10;i++)c.lineTo(X+w*i/10,us+5-Math.sin(i/10*Math.PI)*11+Math.sin(i*2.3+k)*2);for(let i=10;i>=0;i--)c.lineTo(X+w*i/10,al-3+Math.sin(i/10*Math.PI)*13+Math.sin(i*1.9+k)*2.5);c.closePath();c.clip();
 const o=(s*W*.9)%520;c.drawImage(KB_,o,0,260,700,X,us-14,w,h+44);g=c.createLinearGradient(X,0,X+w,0);g.addColorStop(0,'#0d0604e6');g.addColorStop(.3,'#ffe9c926');g.addColorStop(.55,'#0d060433');g.addColorStop(1,'#0d0604f2');c.fillStyle=g;c.fillRect(X,us-16,w,h+50);c.restore()}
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
/* ---- ortak ---- */
S.forEach((s,i)=>{if(s[3])L[i].z.classList.add(s[3])});
/* ---- patates soyma ---- */
const C=L[OY].m,c2=C.getContext('2d'),R_={};for(const a of['tahta','kabuklu','soyulmus']){R_[a]=new Image();R_[a].src='patates/'+a+'.avif'}
const SB=$('#sb'),yaz=t=>{$('#ps').textContent=t},MS=document.createElement('canvas'),mc=MS.getContext('2d'),PB=720;MS.width=MS.height=PB;
let on='',hazirMi=false,son_=null,yolu=[],bitti=false,oran=0,za=0,des=null,bk=0,OR=null;const DUS=[],IZ=new Uint8Array(1024);
const kur=()=>{mc.globalCompositeOperation='source-over';mc.clearRect(0,0,PB,PB);mc.drawImage(R_.kabuklu,0,0,PB,PB);IZ.fill(0);OR=new Uint8Array(1024);const d=mc.getImageData(0,0,PB,PB).data;for(let i=0;i<1024;i++){const x=(i%32+.5)*PB/32|0,y=((i>>5)+.5)*PB/32|0;OR[i]=d[(y*PB+x)*4+3]>120?1:0}oran=0;bitti=false;des=des||c2.createPattern(KB_,'repeat');hazirMi=true};
const yer=()=>{const W=yol.clientWidth,H=yol.clientHeight,B=Math.min(W*.98,H*.47);return[W/2,H*.315,B]};
const kabukAt=()=>{if(yolu.length<3)return;const z=performance.now();DUS.push({p:yolu.slice(),z,v:(Math.random()-.5)*.7,w:(Math.random()-.5)*2.4});yolu=yolu.slice(-1);if(DUS.length>9)DUS.shift()};
const soy=(x,y)=>{if(!hazirMi||bitti)return;const[X,Y,B]=yer(),r=SB.getBoundingClientRect(),a=L[OY].z.getBoundingClientRect(),u=(x-a.left-X)/B+.5,v=(y-a.top-Y)/B+.5;
 if(son_){mc.globalCompositeOperation='destination-out';mc.lineCap='round';mc.lineWidth=PB*.125;mc.beginPath();mc.moveTo(son_[0]*PB,son_[1]*PB);mc.lineTo(u*PB,v*PB);mc.stroke();
  const n=Math.ceil(Math.hypot(u-son_[0],v-son_[1])*40)+1;for(let i=0;i<=n;i++){const p=son_[0]+(u-son_[0])*i/n,q=son_[1]+(v-son_[1])*i/n;for(let j=-2;j<=2;j++)for(let k=-2;k<=2;k++){if(j*j+k*k>5)continue;const gx=Math.floor(p*32)+j,gy=Math.floor(q*32)+k;if(gx>=0&&gy>=0&&gx<32&&gy<32)IZ[gy*32+gx]=1}}
  let t=0,s=0;for(let i=0;i<1024;i++)if(OR[i]){t++;s+=IZ[i]}oran=s/Math.max(1,t)}
 son_=[u,v];if(u>0&&u<1&&v>0&&v<1){yolu.push([u,v]);let l=0;for(let i=1;i<yolu.length;i++)l+=Math.hypot(yolu[i][0]-yolu[i-1][0],yolu[i][1]-yolu[i-1][1]);if(l>.42)kabukAt()}
 if(oran>.86)tamam()};
const tamam=()=>{bitti=true;bk=performance.now();SB.style.pointerEvents='none';$('#ye').hidden=false;yaz(SONUC)};
SB.addEventListener('pointerdown',e=>{son_=null;yolu=[];try{SB.setPointerCapture(e.pointerId)}catch(_){}soy(e.clientX,e.clientY)});
SB.addEventListener('pointermove',e=>{if(e.buttons||e.pointerType==='touch'){const q=e.getCoalescedEvents?.()||[];for(const w of q.length?q:[e])soy(w.clientX,w.clientY)}});
for(const t of['pointerup','pointercancel'])SB.addEventListener(t,()=>{kabukAt();son_=null;yolu=[]});
SB.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();if(hazirMi&&!bitti){mc.clearRect(0,0,PB,PB);tamam()}}});
$('#ye').addEventListener('click',()=>{kur();SB.style.pointerEvents='';$('#ye').hidden=true;yaz(BASLA)});
const BASLA=$('#ps').textContent;
function oyunCiz(z){const W=yol.clientWidth,H=yol.clientHeight,d=Math.min(2,devicePixelRatio||1),w=Math.round(W*d),h=Math.round(H*d);if(!R_.tahta.naturalWidth||!R_.kabuklu.naturalWidth||!R_.soyulmus.naturalWidth||!KB_.naturalWidth)return;if(on!==w+'x'+h){on=w+'x'+h;C.width=w;C.height=h}if(!hazirMi)kur();
 const c=c2,[X,Y,B]=yer();c.setTransform(d,0,0,d,0,0);c.drawImage(R_.tahta,0,0,W,H);
 const g=c.createRadialGradient(X+B*.03,Y+B*.10,B*.1,X+B*.03,Y+B*.10,B*.52);g.addColorStop(0,'#000a');g.addColorStop(.62,'#0007');g.addColorStop(1,'#0000');c.fillStyle=g;c.fillRect(X-B*.6,Y-B*.6,B*1.2,B*1.2);
 const s=bitti?1+Math.sin(Math.min(1,(z-bk)/420)*Math.PI)*.045:1;c.save();c.translate(X,Y);c.scale(s,s);c.drawImage(R_.soyulmus,-B/2,-B/2,B,B);if(bitti)c.globalAlpha=Math.max(0,1-(z-bk)/350);c.drawImage(MS,-B/2,-B/2,B,B);c.restore();c.globalAlpha=1;
 /* düşen kabuk şeritleri */
 for(let i=DUS.length-1;i>=0;i--){const q=DUS[i],t=(z-q.z)/1000;if(t>1.5){DUS.splice(i,1);continue}const m=q.p[q.p.length>>1];c.save();c.translate(X+(m[0]-.5)*B+q.v*W*.4*t,Y+(m[1]-.5)*B-H*.10*t+H*.75*t*t);c.rotate(q.w*t);const k=1-.25*Math.min(1,t);c.scale(k,k*(1-.3*Math.min(1,t)));c.lineCap='round';c.lineJoin='round';
  const ciz=(ox,oy,l,st)=>{c.strokeStyle=st;c.lineWidth=l;c.beginPath();q.p.forEach((p,j)=>{const f=(j/(q.p.length-1)-.5),e=Math.min(1,t*1.6);c.lineTo((p[0]-m[0])*B*(1-.45*e)+ox+Math.sin(f*7)*B*.05*e,(p[1]-m[1])*B*(1-.45*e)+oy+Math.cos(f*7)*B*.05*e)});c.stroke()};ciz(3,5,B*.115,'#0005');ciz(0,3,B*.108,'#7d4a96');ciz(0,0,B*.10,des);c.restore()}}
hazir=i=>{$('#k').classList.add('ak');L[i].z.classList.add('gor')};
(function don(){ciz();if(Math.abs(KB.p-OY)<1)oyunCiz(performance.now());requestAnimationFrame(don)})();
yol.focus({preventScroll:true});
