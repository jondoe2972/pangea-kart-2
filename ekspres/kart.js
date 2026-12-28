'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Kapak, gerçek bir Doğu Ekspresi vagonunun arması", "Murdockcrc, CC BY-SA 4.0, Wikimedia Commons"], ["1888 tarihli afiş, Jules Chéret", "Jules Chéret, Kamu malı, Wikimedia Commons"], ["Georges Nagelmackers", "Nadar, Kamu malı, Wikimedia Commons"], ["Eski bir yemekli vagonun içi", "Elimende Inagella, Unsplash"], ["Karda buharlı tren", "Jonas Tebbe, Unsplash"], ["Eski bir salon vagonu", "Florian Marette, Unsplash"], ["Sirkeci Garı", "Esra Afşar, Unsplash"], ["Doğu Ekspresi’nin eski vagonları bugün", "Jour-reveur, CC BY-SA 3.0, Wikimedia Commons"], ["Geçişteki vagon", "Tangopaso, CC BY-SA 3.0, Wikimedia Commons"]],OY=-1,NOT='Yemekli vagon, salon vagonu ve kardaki tren fotoğrafları o günleri göstermek için seçilmiş başka eski trenlerdir. Fotoğraflar ekrana göre kırpıldı, Nagelmackers’in fotoğrafındaki arka plan silindi.';
const OK0='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>';
const S=[
['arma','<h1>Doğu<br>Ekspresi</h1><div class="alt"><b>Bu lüks yataklı tren, yolcularını Paris’ten İstanbul’a götürüyordu.</b><button id="kaydir" data-git="1">'+OK0+'Yukarı kaydır</button></div>','x','linear-gradient(#0d1024 0,#0d1024 28%,#0d102400 38%,#0d102400 66%,#0d1024 80%)'],
['su','<h2>Paris’ten İstanbul’a</h2><p>İlk sefer 4 Ekim 1883’te başladı. Raylar henüz İstanbul’a uzanmıyordu.</p><p>Yolcular Tuna Nehri’ni gemiyle geçti, başka bir trenle Varna’ya gitti, oradan da vapurla İstanbul’a vardı.</p><p>Hiç inmeden gidilen ilk yolculuk 1 Haziran 1889’da yapıldı.</p><img class="af" src="ekspres/afis.avif" alt="1888 tarihli Londra, Paris, İstanbul tren afişi">','x','none'],
['bordo','<h2>Treni kuran adam</h2><img class="ad" src="ekspres/adam.avif" alt="Elinde silindir şapkasıyla Georges Nagelmackers"><p>Georges Nagelmackers, Belçikalı bir bankacının oğluydu.</p><p>Amerika’da yataklı vagonları gördü ve aynısını daha rahat hâliyle Avrupa’ya getirmek istedi.</p><p>O zamanlar sınırlarda tren değiştirmek gerekiyordu.</p><p>O ise vagonlarının ülkeden ülkeye geçmesi için demiryolu şirketleriyle tek tek anlaştı.</p><p>Yolcu, yatağından kalkmadan sınır geçebiliyordu.</p>','x','none'],
['yemek','<h2>Raylarda bir otel</h2><p>Gündüz oturulan koltuk, gece yatağa dönüşüyordu. Vagonlar ahşap, kadife ve deriyle kaplıydı.</p><p>Yemekler trende pişiyordu. 1882’deki deneme yolculuğunun menüsünde istiridye, kalkan balığı, av etleri ve çikolatalı tatlı vardı.</p><p>Bileti pahalıydı. Yolcular arasında krallar, diplomatlar, zengin tüccarlar ve ünlü sanatçılar bulunuyordu.</p>','a','linear-gradient(#0d102400 36%,#0d1024d0 50%,#0d1024)'],
['kar','<h2>Karda mahsur kaldılar</h2><p>1929 kışında tren, İstanbul’a yaklaşık 130 kilometre kala, Çerkezköy yakınında kara saplandı.</p><p>Yolcular beş gün kadar trende bekledi. Bu olayın ünlü bir romana ilham verdiği söylenir.</p>','x','none'],
['salon','<h2>Cinayet romanı</h2><p>Agatha Christie 1934’te “Doğu Ekspresinde Cinayet”i yayımladı. Romanda tren karda kalır ve yolculardan biri öldürülür.</p><p>Christie bu trene kendisi de biniyordu. Bir yolculuğunda sel yüzünden yolda kalmıştı.</p><p>Tren gerçekti, cinayet uydurmaydı. Ama bugün çoğu insan Doğu Ekspresi’ni bu kitaptan tanıyor.</p>','a','linear-gradient(#24080400 34%,#240804d8 54%,#240804)'],
['sirkeci','<h2>Son durak: Sirkeci</h2><p>İstanbul’daki gar 1890’da, bu hattın son durağı olarak açıldı. Yuvarlak pencereleri renkli camlarla süslendi.</p><p>Şehirde bu yolcuların alıştığı türden bir otel yoktu. Onlar için Pera Palas yapıldı.</p><p>Gar hâlâ yerinde. İçinde küçük bir demiryolu müzesi var.</p>','a','linear-gradient(#1c0e0600 40%,#1c0e06d8 58%,#1c0e06)'],
['bugun','<h2>Neden bitti?</h2><p>Uçaklar ucuzladı, tren ise yavaşladı ve eskidi. Paris’ten İstanbul’a doğrudan giden son tren Mayıs 1977’de yola çıktı.</p><p>Kısalan hatlar bir süre daha aynı adı taşıdı. 2009’da o da tarifelerden silindi.</p><p>1982’den beri özel bir şirket, onarılmış eski vagonlarla pahalı geziler düzenliyor.</p><div class="ikili"><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','linear-gradient(#0d102400 32%,#0d1024e0 48%,#0d1024)']];
/* ortak iskelet: sayfalar, kaydırma, künye. Her kart kendi kes() ve ust() geçişini verir */
const sah=$('#sahne'),yol=$('#yol'),L=[],KLS=document.currentScript.src.replace(/^.*\/([^/]+)\/kart\.js.*$/,'$1');
S.forEach(([f,h,yer,g],i)=>{const z=document.createElement('section'),m=i===OY?document.createElement('canvas'):new Image;if(i===OY)m.id='oyun';else m.alt='';z.className=yer;z.style.zIndex=20-i;if(g)z.style.setProperty('--g',g);z.append(m);
  const t=document.createElement('article');t.innerHTML=i===OY?$('#oyunyazi').innerHTML:h;z.append(t);sah.append(z);L.push({z,m,f,t});yol.append(document.createElement('i'))});
/* yazı katmanındaki resimler kart açılırken yüklenip çözülür; sayfaya yaklaşınca yeniden çözülür ki hızlı geçişte boş kalmasın */
const ONC=[];sah.querySelectorAll('article img').forEach(x=>{x.decoding='sync';x.fetchPriority='high';const q=new Image;q.fetchPriority='high';q.src=x.src;ONC.push(q);q.decode().catch(()=>{})});
const coz=s=>{for(const i of[s,s+1,s+2,s-1])if(L[i])L[i].t.querySelectorAll('img').forEach(x=>x.decode&&x.decode().catch(()=>{}))};
const gec=document.createElement('canvas'),kx=gec.getContext('2d');gec.id='gec';sah.append(gec);
const KB=window.KB={p:-1,git(i,yumusak){yol.scrollTo({top:i*yol.clientHeight,behavior:yumusak?'smooth':'instant'})}};
const sin=(a,b,x)=>Math.min(b,Math.max(a,x)),rast=n=>{const s=Math.sin(n*127.1+31.7)*43758.5453;return s-Math.floor(s)},yum=x=>x*x*(3-2*x);let son=-1,hazir=()=>{};
function ciz(){
  const H=yol.clientHeight,W=yol.clientWidth,p=yol.scrollTop/H;if(p===KB.p)return;KB.p=p;const n=Math.floor(p+1e-4),e=sin(0,1,p-n),g=e>.001;
  L.forEach((l,i)=>{if(Math.abs(i-p)<2.2&&i!==OY&&!l.m.src)l.m.src=`${KLS}/${l.f}.avif`;const ac=i===n||i===n+1&&g;l.z.style.visibility=ac?'visible':'hidden';if(!ac)return;const y=i===n+1;l.z.style.zIndex=y?40:20-i;l.z.style.clipPath=l.z.style.transform='none';l.z.style.opacity=1;if(g)kes(l.z,y,e,n,W,H)});
  gec.hidden=!g;if(g){const d=Math.min(1.5,devicePixelRatio||1);if(gec.width!==Math.round(W*d)||gec.height!==Math.round(H*d)){gec.width=Math.round(W*d);gec.height=Math.round(H*d)}kx.setTransform(d,0,0,d,0,0);kx.clearRect(0,0,W,H);ust(kx,e,n,W,H)}else L[n].z.style.setProperty('--k',0);
  const s=Math.round(p);if(s!==son){son=s;L.forEach((l,i)=>{l.z.classList.toggle('on',i===s);l.t.inert=i!==s});hazir(s);coz(s)}
}
addEventListener('resize',()=>{KB.p=-1});
document.addEventListener('click',e=>{const b=e.target.closest('[data-git]');if(b)KB.git(+b.dataset.git,Math.abs(+b.dataset.git-KB.p)<1.5)});
$('#kac').onclick=()=>{const k=$('#kunye');k.hidden=false;k.innerHTML=`<h2>Fotoğraflar</h2><p>${NOT}</p><ul></ul>`;FOT.forEach(f=>{const l=document.createElement('li');l.textContent=f[0]+': '+f[1];$('ul',k).append(l)})};
$('#kapat').onclick=()=>{const k=$('#kunye');if(!k.hidden){k.hidden=true;return}if(parent!==window)parent.postMessage('kart-kapat','*');else if(history.length>1)history.back();else location.href='index.html'};
const OK_='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>';
/* geçiş: iki sıra gerçek vagon ters yönlere geçer; arkalarında yeni sayfa kalır */
const VG=new Image;VG.src='ekspres/vagon.avif';
const hz=x=>x*x*(3-2*x)*.6+x*.4;
/* s=sıra 0 üst (sola), 1 alt (sağa); trenin başı ve sonu, soldan sağa piksel */
const tren=(s,e,W,H)=>{const h=H/2+2,g=h*(VG.naturalWidth/VG.naturalHeight||.75),ara=g*.05,n=Math.ceil(W*1.25/g),u=n*g+(n-1)*ara,x=hz(sin(0,1,(e-s*.05)/.95)),bas=-u-20+(W+u+40)*(1-x);return{h,g,ara,n,u,x:s?W-bas-u:bas,y:s?H/2-1:0}};
function kes(z,yeni,e,n,W,H){if(!yeni){z.style.setProperty('--k',.25*Math.min(1,e*3));return}const a=tren(0,e,W,H),b=tren(1,e,W,H),r=sin(0,W,a.x+a.u-a.g*.3),l=sin(0,W,b.x+b.g*.3),f=v=>v.toFixed(1),m=f(H/2);
z.style.clipPath=e>.99?'none':`polygon(${f(r)}px 0,${W}px 0,${W}px ${m}px,${f(l)}px ${m}px,${f(l)}px ${H}px,0 ${H}px,0 ${m}px,${f(r)}px ${m}px)`;z.style.setProperty('--k',0)}
function ust(c,e,n,W,H){if(!VG.naturalWidth)return;for(const s of[0,1]){const t=tren(s,e,W,H);if(t.x>W||t.x+t.u<0)continue;c.save();c.shadowColor='#000a';c.shadowBlur=24;c.fillStyle='#07080f';c.fillRect(t.x+3,t.y+t.h*.1,t.u-6,t.h*.84);c.restore();
for(let i=0;i<t.n;i++){const x=t.x+i*(t.g+t.ara);if(x>W||x+t.g<0)continue;c.drawImage(VG,x,t.y,t.g,t.h);
let q=c.createLinearGradient(x,0,x+t.g,0);q.addColorStop(0,'#0009');q.addColorStop(.05,'#0000');q.addColorStop(.95,'#0000');q.addColorStop(1,'#0009');c.fillStyle=q;c.fillRect(x,t.y,t.g,t.h);
/* cama vuran ışık */
const k=x+((e*2.6+i*.37)%1)*t.g;q=c.createLinearGradient(k,0,k+t.g*.22,0);q.addColorStop(0,'#fff0');q.addColorStop(.5,'#fff6dc33');q.addColorStop(1,'#fff0');c.save();c.beginPath();c.rect(x,t.y+t.h*.22,t.g,t.h*.26);c.clip();c.fillStyle=q;c.fillRect(k,t.y,t.g*.22,t.h);c.restore()}
const a=c.createLinearGradient(0,t.y+t.h*.82,0,t.y+t.h);a.addColorStop(0,'#0000');a.addColorStop(1,'#000b');c.fillStyle=a;c.fillRect(Math.max(0,t.x),t.y+t.h*.82,Math.min(W,t.x+t.u)-Math.max(0,t.x),t.h*.18)}}
hazir=s=>{const a=[1,4].includes(s);$('#kapat').style.color=a?'#1b1f33':'';$('#kapat').style.filter=a?'none':''};(function don(){ciz();requestAnimationFrame(don)})();yol.focus({preventScroll:true});
