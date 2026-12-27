'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Gece Empire State (kapak)", "Renjie Liu, Wikimedia Commons, CC BY-SA 4.0"], ["Vinç kolundaki işçi", "Preus museum, Wikimedia Commons, kamu malı"], ["Halattaki işçi, 1931", "Lewis Hine, Wikimedia Commons, CC0"], ["Çelik kirişler (oyunda)", "Preus museum, Wikimedia Commons, kamu malı"], ["Kirişte oturan işçi ve Chrysler Binası", "Lewis Hine, Wikimedia Commons, CC0"], ["Işıklı tepe", "Eric Johnson, Wikimedia Commons, CC BY-SA 3.0"], ["1945 yangını", "International News Photos, Wikimedia Commons, kamu malı"], ["Uçağın çarptığı kat, 1945", "International News Photo, Wikimedia Commons, kamu malı"], ["Terastan yıldırım", "Hermann Luyken, Wikimedia Commons, CC BY-SA 3.0"], ["Aşağıdan bina", "John Dillenbeck, Wikimedia Commons, CC0"], ["Yıl sonu ışıkları", "Hakilon, Wikimedia Commons, CC BY-SA 3.0"], ["Akşamdan geceye", "John Cunniff from New York, NY, USA, Wikimedia Commons, CC BY 2.0"], ["Terastan gece New York", "Anthony Marino, Wikimedia Commons, CC BY-SA 3.0"]],OY=3,NOT='Oyunun arkasındaki fotoğraf 1930-31 inşaatından, Lewis Hine çekti. Tuğlalar çizim.';
const S=[
['kapak','<h1><span>Empire</span><span>State</span></h1><div class="alt"><p>102 katlı bu gökdelen 1931’de, yalnız 410 günde bitirildi.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button></div>','x',''],
['vinc','<h2>Haftada dört buçuk kat</h2><p>Çelik iskelet bu hızla yükseldi. En kalabalık günde şantiyede <b>3.439 kişi</b> vardı.</p><p>Bittiğinde dünyanın en yüksek binasıydı ve bu unvanı yaklaşık 40 yıl korudu.</p>','a',''],
['halat','<h2>Altında bütün New York</h2><p>Bu işçi çelik halatı şehrin yüzlerce metre üstünde tutuyor. Fotoğrafçı <b>Lewis Hine</b> onu çekmek için aynı yüksekliğe çıktı.</p><p>Resmî kayıtlara göre inşaatta beş işçi öldü.</p>','a',''],
['oyun','','per',''],
['rakip','<h2>Karşıda rakibi duruyor</h2><p>Arkadaki sivri kule <b>Chrysler Binası</b>. İki bina aynı yıllarda en yüksek olmak için yarıştı.</p><p>Empire State’in sahipleri son anda planı değiştirip kuleyi uzattı ve yarışı kazandı.</p>','a',''],
['tepe','<h2>Tepesine zeplin bağlanacaktı</h2><p>Yolcular Atlantik’i zeplinle geçip <b>102. kattan</b> binaya inecekti. Sivri tepe bunun için yapıldı.</p><p>1931’de küçük bir zeplin denedi. Rüzgâr onu öyle savurdu ki plandan vazgeçildi.</p>','a',''],
['ucak','<h2>1945’te binaya uçak çarptı</h2><p>Bir askerî uçak yoğun siste yolunu kaybetti ve <b>79. kata</b> girdi. 14 kişi öldü.</p><p>Yangın 40 dakikada söndü. Binanın iskeleti sağlam kaldı.</p>','a',''],
['asansor','<h2>75 kat düştü ve yaşadı</h2><p>Asansör görevlisi <b>Betty Lou Oliver</b> o gün yaralandı. Onu indiren asansörün halatları da kazada zarar görmüştü.</p><p>Kabin 75 kat aşağı düştü. Oliver bu düşüşten sağ çıktı. Fotoğraf uçağın girdiği katı gösteriyor.</p>','a',''],
['simsek','<h2>Yılda yaklaşık 25 yıldırım</h2><p>Bina şehrin <b>paratoneri</b> gibi. Tepesindeki çubuk yıldırımı alıp zarar vermeden toprağa indiriyor.</p><p>Bu fotoğraf binanın kendi terasından, uzağa düşen bir yıldırımı gösteriyor.</p>','a',''],
['bos','<h2>Açıldığında bomboştu</h2><p>Kapıları büyük ekonomik krizin ortasında açıldı. Kiracı bulunamadığı için New Yorklular ona <b>“Empty State”</b>, yani “Boş Eyalet” dedi.</p><p>İlk yıl manzara terasının bileti, bütün kiralar kadar para getirdi.</p>','a',''],
['kirmizi','<h2>Işıkları günün rengini alıyor</h2><p>Renkli ışıklar 1976’da başladı. Bu fotoğraftaki <b>kırmızı ve yeşil</b> yıl sonu kutlamaları için yakılmış.</p><p>Tepeye bakınca o gün neyin kutlandığını anlayabilirsin.</p>','a',''],
['ucler','<h2>King Kong da buraya tırmandı</h2><p>1933’teki filmde dev goril bu binanın tepesine çıkıyor. Bina o günden beri <b>250’den fazla</b> film ve dizide göründü.</p><p>Bu üç görüntü hava kararırken arka arkaya çekildi.</p>','a',''],
['sorular','<h2>Merak edilenler</h2><dl><div><dt>Kaç metre?</dt><dd>Çatısı 381 metre. Tepesindeki antenle birlikte 443 metre.</dd></div><div><dt>Hâlâ en yüksek bina mı?</dt><dd>Hayır. Bu unvanı 1970’te yine New York’taki İkiz Kuleler’e kaptırdı.</dd></div><div><dt>Yürüyerek çıkılıyor mu?</dt><dd>102. kata 1.860 basamak var. Her yıl 86. kata kadar koşu yarışı yapılıyor.</dd></div><div><dt>Kendi posta kodu var mı?</dt><dd>Var. Bina o kadar büyük ki ona ayrı bir kod verildi: 10118.</dd></div></dl>','u','seftali'],
['sehir','<h2>Yukarıdan altı eyalet görünüyor</h2><p>Açık bir günde 86. kattaki terastan <b>altı ayrı eyalete</b> bakabilirsin. Gece ise ayaklarının altında ışıklar uzanır.</p><div class="ikili"><button data-git="3">Hızını yeniden dene</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','']];
const kos=(a,b,x)=>Math.min(b,Math.max(a,x)),yu=x=>x*x*(3-2*x),kad=(a,b,x)=>yu(kos(0,1,(x-a)/(b-a)));
/* geçiş: çelik iskelet kat kat yükselir, yeni sayfa katları doldurur */
const TAU=Math.PI*2,BAY=4,KAT=9,OFS=[.5,0,.9,.3];
const dolu=(e,b)=>{const f=(KAT+2)*kos(0,1,(e-.24)/.74)-OFS[b]*(1-kad(.8,.98,e)),i=Math.floor(f);return kos(0,KAT,i+kad(.25,1,f-i))};
function kes(z,yeni,e,n,W,H){const s=z.style;s.setProperty('--k','0');if(!yeni)return;if(e>=.985){s.clipPath='none';return}
 const fh=H/KAT;let p=`0px ${H}px`;for(let b=0;b<BAY;b++){const y=(H-dolu(e,b)*fh).toFixed(1);p+=`,${(b*W/BAY).toFixed(1)}px ${y}px,${((b+1)*W/BAY).toFixed(1)}px ${y}px`}s.clipPath=`polygon(${p},${W}px ${H}px)`}
const temiz=()=>{};
function ust(c,e,n,W,H){if(e<=.004||e>=.985)return;const fh=H/KAT,bw=W/BAY,ce=(KAT+1.2)*kos(0,1,e/.66),son=1-kad(.9,.985,e);
 const kir=(x,y,w,h)=>{const d=w>h;c.fillStyle='#2a1d1a';c.fillRect(x,y,w,h);c.fillStyle='#6b4437';d?c.fillRect(x,y+1,w,h*.34):c.fillRect(x+1,y,w*.34,h);c.fillStyle='#a87a63';d?c.fillRect(x,y+1,w,1.2):c.fillRect(x+1,y,1.2,h)};
 c.globalAlpha=son;
 for(let k=0;k<KAT+1;k++){const g=kos(0,1,ce-k);if(g<=0)break;const y1=H-k*fh,y0=y1-fh,en=Math.min(dolu(e,0),dolu(e,1),dolu(e,2),dolu(e,3));if(k<en-1.02)continue;
  /* kolonlar */
  const ku=kad(0,.55,g);for(let b=0;b<=BAY;b++){const yb=Math.min(b?dolu(e,b-1):9e9,b<BAY?dolu(e,b):9e9);if(k<yb-1)continue;kir(b*bw-5.5,y1-fh*ku,11,fh*ku+4)}
  /* çapraz ve kat kirişi vinçle iner */
  const ki=kad(.45,1,g);if(ki>0)for(let b=0;b<BAY;b++){if(k<dolu(e,b)-1)continue;const dy=(1-ki)*-90,da=(1-ki)*(b%2?.18:-.18);c.save();c.translate((b+.5)*bw,y0+dy);c.rotate(da);c.globalAlpha=son*Math.min(1,ki*2.5);kir(-bw/2,-6,bw,12);if(ki<1){c.strokeStyle='#1d1513';c.lineWidth=1.4;c.beginPath();c.moveTo(-bw*.3,-6);c.lineTo(0,-46);c.lineTo(bw*.3,-6);c.moveTo(0,-46);c.lineTo(0,-H);c.stroke()}c.restore();
   if((k*3+b*5+n)%7===0&&ki>=1){c.save();c.strokeStyle='#2a1d1a';c.lineWidth=7;c.beginPath();c.moveTo(b*bw+5,y1-6);c.lineTo((b+1)*bw-5,y0+6);c.stroke();c.strokeStyle='#6b4437';c.lineWidth=2.4;c.stroke();c.restore()}}
  /* perçinler */
  if(ki>=1){c.fillStyle='#c79a82';for(let b=0;b<=BAY;b++){const yb=Math.min(b?dolu(e,b-1):9e9,b<BAY?dolu(e,b):9e9);if(k<yb-1)continue;for(const[u,v]of[[-9,-2.5],[9,-2.5],[-9,3],[9,3],[0,-13],[0,13]]){c.beginPath();c.arc(b*bw+u,y0+v,1.5,0,TAU);c.fill()}}}}
 /* taze doldurulmuş katın kenarı */
 for(let b=0;b<BAY;b++){const f=dolu(e,b);if(f>.02&&f<KAT){c.fillStyle='#ffc49b';c.fillRect(b*bw,H-f*fh-1.5,bw,3)}}c.globalAlpha=1}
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
/* ---- 10 saniye: ne kadar hızlı basarsan duvar o kadar hızlı yükselir ---- */
const C=L[OY].m,c2=C.getContext('2d'),GO=new Image();GO.src='empire/g_kiris.webp';
const KV=$('#kv'),BS=$('#bs'),yaz=t=>{$('#ps').innerHTML=t},ILK=$('#ps').innerHTML,SUR=10000,TOPL=1e7,SUT_=5,RENK=['#b4614a','#a3513d','#c07257','#96483a','#b96a4c','#8d4436'];
const TR=n=>n.toLocaleString('tr-TR'),gun=r=>Math.max(1,Math.round(TOPL/r/86400));
let on='',say=0,bas0=0,bitt=0,iyi=0,vur=[],toz=[],kay=0,sars=0,gos=0,puls=0;
const sifir=()=>{say=0;bas0=0;bitt=0;vur=[];toz=[];kay=0;gos=0;BS.hidden=true;yaz(ILK)};
const bitir=z=>{const g=say?gun(say/(SUR/1000)):0,rek=g&&(!iyi||g<iyi),es=iyi;bitt=z;bas0=0;if(rek)iyi=g;gos=g;navigator.vibrate?.([30,50,60]);
 yaz(`10 saniyede ${say} tuğla koydun. Bu hızla, hiç uyumadan <b>${TR(g)} günde</b> bitirirsin.`+(!es?' Daha hızlı olabilir misin?':rek?' <b>Yeni rekorun!</b>':` Rekorun ${TR(iyi)} gün.`));BS.textContent=es&&!rek?'Rekorunu kır':'Bir daha dene';setTimeout(()=>{if(bitt===z)BS.hidden=false},650)};
const koy=()=>{if(bitt)return;const z=performance.now();if(!bas0){bas0=z;yaz('Bas, bas, bas! Yukarıdaki sayı <b>küçüldükçe</b> hızlanıyorsun.')}vur.push(z);say++;sars=1;puls=z;navigator.vibrate?.(7)};
let by_=null;KV.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button)return;if(bas0)koy();else by_=[e.clientX,e.clientY]});KV.addEventListener('pointerup',e=>{if(!bas0&&by_&&Math.hypot(e.clientX-by_[0],e.clientY-by_[1])<12)koy();by_=null});KV.addEventListener('pointercancel',()=>{by_=null});KV.addEventListener('keydown',e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();e.stopPropagation();koy()}});
BS.addEventListener('click',sifir);
function oyunCiz(z){const W=yol.clientWidth,H=yol.clientHeight,d=Math.min(2,devicePixelRatio||1),w=Math.round(W*d),h=Math.round(H*d);if(!GO.naturalWidth)return;if(on!==w+'x'+h){on=w+'x'+h;C.width=w;C.height=h}
 if(bas0&&z-bas0>=SUR)bitir(z);
 const c=c2,s=Math.max(W/GO.naturalWidth,H/GO.naturalHeight)*1.06,GW=GO.naturalWidth*s,GH=GO.naturalHeight*s,TW=W/SUT_,TH=H*.036,ALT=H*.70;
 const sira=Math.floor(say/SUT_),hed=Math.max(0,sira+1-6)*TH;kay+=(hed-kay)*.2;sars*=.8;
 c.setTransform(d,0,0,d,0,0);c.drawImage(GO,(W-GW)/2,(H-GH)/2+Math.min(H*.03,kay*.03),GW,GH);c.fillStyle='rgba(6,34,33,.34)';c.fillRect(0,0,W,H);
 c.save();c.beginPath();c.rect(0,0,W,ALT);c.clip();c.translate(0,sars*2.2);
 const ilk=Math.max(0,Math.floor(kay/TH)-1)*SUT_;for(let i=ilk;i<say;i++){const r=Math.floor(i/SUT_),k=i%SUT_,x=(k-(r%2?.5:0))*TW,yy=ALT+kay-(r+1)*TH,t=i>=say-6?kos(0,1,(z-(vur[i]||0))/95):1,dus=(1-t*t)*H*.16;if(yy>ALT+2)continue;
  const ren=RENK[(i*7+r*3)%6],par=[[x,TW]];if(r%2&&k===0)par.push([W-TW/2,TW]);for(const[a,b]of par){c.fillStyle='#d9c9b4';c.fillRect(a,yy-dus,b,TH);c.fillStyle=ren;c.fillRect(a+1.6,yy+1.6-dus,b-3.2,TH-3.2);c.fillStyle='rgba(255,226,200,.26)';c.fillRect(a+1.6,yy+1.6-dus,b-3.2,2.2);c.fillStyle='rgba(40,8,4,.28)';c.fillRect(a+1.6,yy+TH-4.6-dus,b-3.2,3);c.fillStyle='rgba(50,14,8,.16)';c.fillRect(a+b*(.2+.1*(i%4)),yy+TH*.38-dus,b*.16,1.6);c.fillRect(a+b*(.62-.1*(i%3)),yy+TH*.64-dus,b*.1,1.6)}
  if(t>=1&&i===say-1&&!vur[i+'t']){vur[i+'t']=1;for(let j=0;j<7;j++)toz.push([x+TW*Math.random(),yy+TH,(Math.random()-.5)*130,-30-Math.random()*90,z])}}
 toz=toz.filter(q=>z-q[4]<420);for(const q of toz){const t=(z-q[4])/1000;c.fillStyle=`rgba(255,224,190,${.8*(1-t/.42)})`;c.beginPath();c.arc(q[0]+q[2]*t,q[1]+q[3]*t+260*t*t,2.1,0,TAU);c.fill()}c.restore();
 /* büyük sayı */
 if(bas0){const pen=Math.min(1600,Math.max(500,z-bas0)),n=vur.filter(v=>z-v<pen).length,r=n/(pen/1000);const g=r?gun(r):999;gos=gos?gos+(g-gos)*.16:g}
 c.textAlign='center';c.textBaseline='alphabetic';if(bas0||bitt){const q=1+.05*Math.max(0,1-(z-puls)/120);c.save();c.translate(W/2,H*.235);c.scale(q,q);c.fillStyle='#ffc49b';c.font=`400 ${Math.min(W*.30,H*.135)}px "Fascinate",serif`;c.fillText(gos>=998?'…':TR(Math.max(1,Math.round(gos))),0,0);c.restore();c.fillStyle='#fff';c.font=`400 ${Math.min(W*.075,H*.034)}px "Unica One",sans-serif`;c.fillText('günde biter',W/2,H*.297)}
 else{const t=(z%1100)/1100;c.strokeStyle=`rgba(255,196,155,${1-t})`;c.lineWidth=3;c.beginPath();c.arc(W/2,H*.50,26+44*t,0,TAU);c.stroke();c.fillStyle='#ffc49b';c.beginPath();c.arc(W/2,H*.50,22-3*Math.sin(t*Math.PI),0,TAU);c.fill()}
 if(bas0){const o=1-(z-bas0)/SUR,bw=W*.62;c.fillStyle='rgba(255,255,255,.2)';c.fillRect((W-bw)/2,H*.318,bw,6);c.fillStyle=o<.3?'#fff':'#ffc49b';c.fillRect((W-bw)/2,H*.318,bw*o,6)}}
hazir=i=>{$('#k').classList.add('ak');L[i].z.classList.add('gor');if(i!==OY&&(say||bitt))sifir()};
(function don(){ciz();if(Math.abs(KB.p-OY)<1)oyunCiz(performance.now());requestAnimationFrame(don)})();
yol.focus({preventScroll:true});
