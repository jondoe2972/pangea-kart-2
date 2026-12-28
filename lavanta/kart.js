'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Kapaktaki ve geçişteki lavantalar", "Natalia, Unsplash"], ["Lavanta çiçeği, yakından", "Maksym Potapenko, Unsplash"], ["Kuyucak, Isparta", "Flumen33, CC BY-SA 4.0, Wikimedia Commons"], ["Kazanda lavanta yağı çıkaranlar, Fransa", "Benoît Prieur, CC0, Wikimedia Commons"], ["Lavantada bombus arısı", "Léon McGregor, Unsplash"], ["Provence’ta lavanta tarlası", "Thomas Despeyroux, Unsplash"], ["Elde lavanta demeti", "la crafter, Unsplash"], ["Açmış lavanta çiçeği", "Michelle Tresemer, Unsplash"]],OY=-1,NOT='Kapaktaki ve ikinci sayfadaki lavantaların arka planı silindi. Bazı fotoğraflar ekrana göre kırpıldı, üst ve alt kısımları fotoğrafın kendi renkleriyle uzatıldı.';
const OK0='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>';
const S=[
['leylak','<h1>Lavanta</h1><img class="dmt" src="lavanta/demet.avif" alt="Açmış lavantalar"><div class="zem"></div><div class="alt"><b>Bir kilo lavanta yağı çıkarmak için yaklaşık yüz kilo çiçek gerekir.</b><button id="kaydir" data-git="1">'+OK0+'Yukarı kaydır</button></div>','x','none'],
['nane','<h2>Adı yıkanmaktan mı geliyor?</h2><img class="cck" src="lavanta/cicek.avif" alt="Yakından lavanta çiçeği"><p>Büyük ihtimalle evet. Latincede yıkamak “lavare” demekti.</p><p>Lavanta yüzyıllar boyunca banyo suyuna, sabuna ve çamaşıra koku versin diye kondu.</p><p>Bir lavanta başağı aslında onlarca küçük çiçekten oluşur. Bu çiçeklerin hepsi aynı gün açmaz.</p><p>Kokulu yağ, çiçeği saran minik tüylerin arasındaki bezelerde durur. Dokununca elin bu yüzden kokar.</p>','x','none'],
['koy','<h2>Isparta’nın mor köyü</h2><p>Burası Isparta’nın Kuyucak köyü. Türkiye’deki lavantanın büyük bölümü burada yetişiyor.</p><p>Tarlalar en çok temmuzda morarır. O günlerde köye nüfusunun kat kat üstünde ziyaretçi gelir.</p><p>Lavanta böyle taşlı ve kuru toprağı sever. Saksıda sararıp kuruyorsa sebep çoğu zaman fazla sudur.</p>','a','linear-gradient(#1f0b4500 36%,#1f0b45d8 51%,#1f0b45 66%)'],
['kazan','<h2>Yağı nasıl çıkar?</h2><p>Çiçekler büyük bir kazana doldurulur ve içlerinden sıcak buhar geçirilir. Buhar, kokulu yağı da yanında götürür.</p><p>Sonra buhar soğutulur ve yeniden suya döner. Yağ suya karışmadığı için üstte toplanır, oradan alınır.</p>','a','linear-gradient(#12210f00 40%,#12210fd8 55%,#12210f 70%)'],
['ari','<h2>Tüylü arılar daha hızlı</h2><p>Bu bir bombus arısı. İngiltere’deki bir araştırmada, bir lavanta türüne gelen arıların onda dokuzu bombustu.</p><p>Çünkü bombusun dili uzun. Dar çiçeğin dibindeki bal özüne kolayca uzanır ve bal arısından üç kat hızlı çalışır.</p>','a','linear-gradient(#17260c00 40%,#17260cd8 55%,#17260c 70%)'],
['provans','<h2>Fransa’nın mor tarlaları</h2><p>Provence tarlalarının çoğunda bildiğimiz lavanta değil, “lavandin” denen melezi yetişir. Daha çok yağ verir, kokusu daha keskindir.</p><p>Sabun ve deterjanlardaki lavanta kokusu genellikle ondan gelir.</p><p>En çok lavanta yağı üreten ülke ise Fransa değil, Bulgaristan.</p>','a','linear-gradient(#1f0b4500 38%,#1f0b45d8 53%,#1f0b45 67%)'],
['el','<h2>Neden dolaba konur?</h2><p>Hem çamaşırlar güzel koksun hem de güve gelmesin diye.</p><p>Lavanta yağı güveleri rahatsız edebiliyor. Ama kuru bir kese tek başına kazakları korumaya yetmez, onları temiz ve kapalı saklamak daha işe yarar.</p>','x','none'],
['gece','<h2>Kokusu uyutur mu?</h2><p>Bazı küçük araştırmalarda lavanta koklayanlar daha iyi uyuduğunu söyledi. Ama bilim insanları bunun kesin olmadığını, daha büyük denemeler gerektiğini belirtiyor.</p><p>Evde kedi ya da köpek varsa dikkat. Bitkiyi yerlerse mideleri bozulabilir.</p><div class="ikili"><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','linear-gradient(#1f0b4500 42%,#1f0b45d8 56%,#1f0b45 70%)']];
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
/* geçiş: gerçek lavantalar alttan büyüyüp ekranı örter, yukarı çekilirken altlarından yeni sayfa çıkar */
const DM=new Image;DM.src='lavanta/demet.avif';
/* [x, genişlik, gecikme, ayna, sallanma] arkadan öne */
const KT=[[.5,1.95,.30,0,1],[.1,1.7,.17,1,-1],[.92,1.7,.13,0,1.2],[.46,1.85,0,1,-.8]];
const ust_=(e,H)=>H*(1.02-1.72*(.35*e/.97+.65*yum(sin(0,1,e/.97))));/* ön sıranın çiçek ucu */
function kes(z,yeni,e,n,W,H){z.style.setProperty('--k',yeni?0:.25*Math.min(1,e*2));if(!yeni||e>.985)return;const h=W*1.85*.667,y=ust_(e,H)+h*.8;z.style.clipPath=`inset(${sin(0,H,y).toFixed(1)}px 0 0 0)`}
let KN=null;function kenar(){/* alt kenarı düz bitmesin diye resim aşağı doğru saydamlaşır */const c=document.createElement('canvas');c.width=750;c.height=500;const x=c.getContext('2d');x.drawImage(DM,0,0,750,500);x.globalCompositeOperation='destination-out';const g=x.createLinearGradient(0,380,0,500);g.addColorStop(0,'#0000');g.addColorStop(1,'#000');x.fillStyle=g;x.fillRect(0,380,750,120);return c}
function ust(c,e,n,W,H){if(e<.005||e>.985||!DM.naturalWidth)return;KN=KN||kenar();const y0=ust_(e,H);
KT.forEach(([x,g,d,a,s],i)=>{const w=W*g,h=w*.667,y=y0-H*d*.55*(1-e*.7)+(i<3?H*.02:0),t=Math.sin(e*8+i*1.7)*.022*s;c.save();c.translate(W*x,y+h);c.rotate(t);if(a)c.scale(-1,1);c.drawImage(KN,-w/2,-h,w,h);c.restore()})}
hazir=s=>{const a=[0,1,6].includes(s);$('#kapat').style.color=a?'#4a1a9a':'';$('#kapat').style.filter=a?'none':''};(function don(){ciz();requestAnimationFrame(don)})();yol.focus({preventScroll:true});
