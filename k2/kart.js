'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Bulutların üstünde K2 (kapak)", "Muhammadbinmasood, Wikimedia Commons, CC BY-SA 4.0"], ["Buz dokusu (kapaktaki harfler)", "Adha65, Wikimedia Commons, CC BY-SA 3.0"], ["Montgomerie’nin çizimi, 1856", "Thomas Montgomerie (1830-1878), Wikimedia Commons, kamu malı"], ["Concordia’dan K2", "Sallahuddin shah, Wikimedia Commons, CC BY-SA 4.0"], ["K2, akşam ışığı", "Çeken bilinmiyor, Wikimedia Commons, CC BY 2.0"], ["İkinci kamp", "Adha65, Wikimedia Commons, CC BY-SA 3.0"], ["Darboğaz’ın üstündeki buz", "Rolf Zemp, Wikimedia Commons, CC BY-SA 3.0"], ["Son metreler", "Adha65, Wikimedia Commons, CC BY-SA 3.0"], ["Zirve, 1954", "Achille Compagnoni, Wikimedia Commons, kamu malı"], ["Üçüncü kampta gün doğumu", "Adha65, Wikimedia Commons, CC BY-SA 3.0"], ["Dağın gölgesi", "Adha65, Wikimedia Commons, CC BY-SA 3.0"], ["Muhammed Ali Sadpara zirvede", "Rao Ahmad, Wikimedia Commons, CC BY-SA 4.0"], ["Omuzda yürüyen dağcı", "Adha65, Wikimedia Commons, CC BY-SA 3.0"], ["Zirvede dinlenen dağcı", "Adha65, Wikimedia Commons, CC BY-SA 3.0"]],OY=5,NOT='';
const S=[
['kapak','<h1 aria-label="K2"><span class="tam"><img src="k2/g_harf.webp" alt=""><img src="k2/g_on.webp" alt=""></span></h1><div class="alt"><p>Dünyanın en yüksek ikinci dağı, tırmanması Everest’ten çok daha zor.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button></div>','x',''],
['ad','<h2>Adı bir harita notu</h2><p>1856’da bir İngiliz subayı uzaktan iki zirve gördü ve <b>bu çizimi yaptı</b>. Birine K1, ötekine K2 yazdı. K, Karakurum dağları demek.</p><p>K1’in yerel adı bulundu, haritaya o yazıldı. K2’nin adı hiç değişmedi.</p>','u',''],
['zor','<h2>Kolay tarafı yok</h2><p>Everest’ten yalnız 238 metre alçak. Ama <b>her yanı dik</b>, havası da daha sert.</p><p>2023 yazına kadar yaklaşık 800 kişi zirveye çıktı, 96 kişi hayatını kaybetti. <b>Sekiz çıkışa bir ölüm</b> düşüyor.</p>','a',''],
['kamp','<h2>Çadırın yanı uçurum</h2><p>Zirve yolunda dört kamp kurulur. Düz yer yok, çadırlar <b>kaya çıkıntılarına</b> sıkıştırılır.</p><p>Gece rüzgâr çadırı uçurmasın diye her şey iplerle dağa bağlanır.</p>','u',''],
['dar','<h2>En korkulan yer: Darboğaz</h2><p>8.200 metrede, başının üstünde <b>apartman boyunda buz</b> asılı duruyor. Ne zaman kopacağını kimse bilemez.</p><p>Ağustos 2008’de koptu, ipleri de götürdü. İki günde <b>11 dağcı</b> öldü.</p>','a',''],
['oyun','','say','acik'],
['ilk','<h2>Zirveden kalan fotoğraf</h2><p>İlk çıkış 31 Temmuz 1954’te oldu. İki İtalyan, zirvede <b>çantalarını karın üstüne bırakıp</b> bu fotoğrafı çekti.</p><p>Oksijen tüplerini onlara taşıyan iki kişi ise geceyi 8.100 metrede <b>çadırsız</b> geçirdi. Pakistanlı Emir Mehdi ayak parmaklarını kaybetti.</p>','a',''],
['kis','<h2>Kışın en son o dayandı</h2><p>8.000 metreyi geçen 14 dağ var. <b>On üçüne kışın çıkıldı</b>, K2’ye kimse çıkamıyordu.</p><p>16 Ocak 2021’de on Nepalli dağcı bunu başardı. Son metrelerde birbirlerini bekleyip zirveye birlikte yürüdüler.</p>','a',''],
['golge','<h2>Gölgesi ufka uzanıyor</h2><p>Güneş alçalınca dağın gölgesi <b>gökyüzünde dev bir üçgen</b> gibi görünür. Ufuktaki sivri koyu leke o.</p><p>Fotoğraf zirveden dönerken, sekiz bin metrede çekildi. Arkada kalan her şey K2’den alçak.</p>','u',''],
['ali','<h2>Bu dağların çocuğu</h2><p>Muhammed Ali Sadpara, K2’ye yakın Skardu’da doğdu. <b>Bayrağını bu zirveye</b> taşıdı.</p><p>Şubat 2021’de K2’ye kışın çıkmaya çalışırken iki arkadaşıyla kayboldu. Onları yazın dağda buldular.</p>','a',''],
['sorular','<h2>Merak edilenler</h2><dl><div><dt>Hangi ülkede?</dt><dd>Pakistan ile Çin sınırında. Tırmanışların çoğu Pakistan’dan başlar.</dd></div><div><dt>Yerel adı var mı?</dt><dd>Çogori diyenler var. Yörenin dilinde büyük dağ demek.</dd></div><div><dt>Tırmanılmamış yeri kaldı mı?</dt><dd>Evet, doğu yüzüne hâlâ kimse çıkamadı. Oradaki kar ve buz çok kararsız.</dd></div><div><dt>Everest’ten yüksek sanıldı mı?</dt><dd>Evet. 1986’da yanlış bir ölçüm yapıldı, bir yıl sonra düzeltildi.</dd></div></dl>','u',''],
['son','<h2>Zirvede bir mola</h2><p>Buraya gelmek haftalar sürüyor. <b>Asıl zor kısım bundan sonra</b>, çünkü yorgun hâlde aynı yoldan inmek gerekiyor.</p><div class="ikili"><button data-git="5">Son metreleri yürü</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','']];
const kos=(a,b,x)=>Math.min(b,Math.max(a,x)),yu=x=>x*x*(3-2*x),kad=(a,b,x)=>yu(kos(0,1,(x-a)/(b-a)));
/* geçiş: çadırın fermuarı aşağıdan yukarı açılır */
const TAU=Math.PI*2,sy=(e,H)=>H*(1.06-2.12*e),yari=(y,e,W,H)=>{const t=kos(0,1.2,(y-sy(e,H))/H);return t<=0?0:W*.54*Math.pow(t,.72)};
function kes(z,yeni,e,n,W,H){const s=z.style;s.setProperty('--k','0');if(!yeni)return;if(e>=.985){s.clipPath='none';return}const a=Math.max(0,sy(e,H));if(a>=H){s.clipPath='inset(100% 0 0 0)';return}
 const l=[],r=[];for(let i=0;i<=22;i++){const y=a+(H+2-a)*i/22,h=yari(y,e,W,H);r.push(`${(W/2+h).toFixed(1)}px ${y.toFixed(1)}px`);l.unshift(`${(W/2-h).toFixed(1)}px ${y.toFixed(1)}px`)}s.clipPath=`polygon(${r.concat(l).join()})`}
const temiz=()=>{};
function ust(c,e,n,W,H){if(e<=.004||e>=.985)return;const s=sy(e,H),K_=yon=>{c.beginPath();for(let i=0;i<=30;i++){const y=Math.max(s,-10)+(H+20-Math.max(s,-10))*i/30,x=W/2+yon*yari(y,e,W,H);i?c.lineTo(x,y):c.moveTo(x,y)}};
 c.save();c.lineCap='butt';
 for(const yon of[-1,1]){c.save();c.shadowColor='rgba(0,0,0,.45)';c.shadowBlur=16;c.lineWidth=26;c.strokeStyle='#c3202c';c.translate(yon*13,0);K_(yon);c.stroke();c.restore();c.save();c.translate(yon*23,0);c.lineWidth=1.2;c.setLineDash([5,4]);c.strokeStyle='rgba(255,255,255,.55)';K_(yon);c.stroke();c.restore();
  c.save();c.translate(yon*3.5,0);c.setLineDash([4,4]);c.lineDashOffset=yon>0?4:0;c.lineWidth=10;c.strokeStyle='#e8edf4';K_(yon);c.stroke();c.restore()}
 if(s>-20){c.fillStyle='#c3202c';c.fillRect(W/2-20,-5,40,s+5);c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=1.2;c.setLineDash([5,4]);for(const q of[-16,16]){c.beginPath();c.moveTo(W/2+q,0);c.lineTo(W/2+q,s);c.stroke()}
  c.lineWidth=11;c.setLineDash([4,4]);c.strokeStyle='#e8edf4';c.beginPath();c.moveTo(W/2-3,0);c.lineTo(W/2-3,s);c.stroke();c.lineDashOffset=4;c.strokeStyle='#c4cedb';c.beginPath();c.moveTo(W/2+3,0);c.lineTo(W/2+3,s);c.stroke();c.setLineDash([])}
 c.translate(W/2,s);c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=10;c.shadowOffsetY=4;const g=c.createLinearGradient(-20,0,20,0);g.addColorStop(0,'#8d99a8');g.addColorStop(.45,'#f7fafc');g.addColorStop(1,'#7d8997');c.fillStyle=g;c.beginPath();c.moveTo(-19,-20);c.quadraticCurveTo(0,-30,19,-20);c.lineTo(13,20);c.quadraticCurveTo(0,28,-13,20);c.closePath();c.fill();
 c.rotate(Math.sin(e*16)*.16);c.fillStyle='#14233f';c.beginPath();c.roundRect(-7,4,14,62,7);c.fill();c.shadowColor='transparent';c.fillStyle='#ffd338';c.beginPath();c.roundRect(-5,34,10,29,5);c.fill();c.restore()}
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
/* ---- son sekiz metre: halka dolunca bir adım. Erken basarsan nefesin yetmez ---- */
const C=L[OY].m,c2=C.getContext('2d'),BG=new Image();BG.src='k2/oyun.webp';
const YN=$('#yn'),yaz=t=>{$('#ps').innerHTML=t},ILK=$('#ps').textContent,MT=$('#mt'),SUR=2150;
let hal=0,ad_=0,t0=0,ts=0,hata=-9e9,yak=1.55,ac=null,gec_=0;
const nefes=(iyi,s=.9)=>{try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume?.();const n=ac.sampleRate*s|0,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(Math.sin(i/n*Math.PI),1.6);const q=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();f.type='bandpass';f.frequency.setValueAtTime(iyi?620:1300,ac.currentTime);f.frequency.linearRampToValueAtTime(iyi?360:700,ac.currentTime+s);f.Q.value=1.1;g.gain.value=.3;q.buffer=b;q.connect(f);f.connect(g);g.connect(ac.destination);q.start()}catch(_){}};
const met=()=>{MT.textContent=(8603+ad_).toLocaleString('tr-TR')+' m'};
const bas_=()=>{hal=0;ad_=0;YN.hidden=true;yaz(ILK);met()};
const bas2=()=>{const z=performance.now();if(hal===2)return;if(!hal){hal=1;t0=z;ad_=0;yaz('Halka dolunca bir adım at. Acele edersen nefesin yetmez.');nefes(1);return}
 const p=(z-t0)/SUR;if(p>=.93){ad_++;t0=z;met();navigator.vibrate?.(12);if(ad_>=8){hal=2;nefes(1,1.8);yaz('<b>Zirvedesin.</b> Ciğerlerine giren oksijen, deniz kıyısındakinin yaklaşık üçte biri kadardı.');YN.hidden=false}else{nefes(1);yaz(['Bir adım. Şimdi yine nefes al.','Güzel. Acele yok.','Bacakların ağırlaştı.','Yarısı bitti.','Zirve göründü.','Az kaldı, bekle.','Son bir adım.'][ad_-1])}}
 else{hata=z;t0=z+260;nefes(0,.5);yaz('Nefesin yetmedi. Halkanın dolmasını bekle.')}};
$('#adm').addEventListener('click',bas2);YN.addEventListener('click',bas_);
function oyunCiz(z){const W=yol.clientWidth,H=yol.clientHeight,d=Math.min(2,devicePixelRatio||1),w=Math.round(W*d),h=Math.round(H*d);if(!BG.naturalWidth)return;const dt=Math.min(60,z-ts);ts=z;if(C.width!==w||C.height!==h){C.width=w;C.height=h}
 const p=hal===1?kos(0,1,(z-t0)/SUR):hal===2?1:.5+.5*Math.sin(z/900),hh=z-hata<420?1-(z-hata)/420:0,he=hal?1.42-ad_*.052:1.42;yak+=(he-yak)*(1-Math.exp(-dt/420));
 const c=c2,k=Math.max(W/1080,H/2340),px=330,py=1570;c.setTransform(d,0,0,d,0,0);c.save();const ne=1+(hal===2?0:.006*Math.sin(p*Math.PI));c.translate(W/2+Math.sin(z/28)*5*hh,H/2);c.scale(k*yak*ne,k*yak*ne);const f=(yak-1)/.42;c.translate(-540+(540-px)*f*.75,-1170+(1170-py)*f*.42);c.drawImage(BG,0,0);c.restore();
 /* soluk daralması */
 const g=c.createRadialGradient(W/2,H*.60,W*.30,W/2,H*.60,H*.62);g.addColorStop(0,'rgba(5,16,42,0)');g.addColorStop(1,`rgba(5,16,42,${(.62-.34*p+.25*hh).toFixed(3)})`);c.fillStyle=g;c.fillRect(0,0,W,H);
 if(hal===2)return;const x=W/2,y=H*.845,r=Math.min(W*.155,H*.072),dol=hal===1&&p>=.93;
 c.lineWidth=7;c.strokeStyle='rgba(255,255,255,.35)';c.fillStyle=dol?'#ffd338':'rgba(8,28,66,.72)';c.beginPath();c.arc(x,y,r*(dol?1.06+.03*Math.sin(z/90):1),0,TAU);c.fill();c.stroke();if(hal===1&&z>t0){c.strokeStyle=dol?'#fff':'#ffd338';c.lineCap='round';c.beginPath();c.arc(x,y,r*(dol?1.06:1),-TAU/4,-TAU/4+TAU*p);c.stroke()}
 if(hal!==1){c.strokeStyle='rgba(255,211,56,.9)';c.beginPath();c.arc(x,y,r*(1.1+.12*p),0,TAU);c.lineWidth=3;c.stroke()}
 c.fillStyle=dol?'#081c42':'#fff';c.font=`700 ${Math.round(r*.42)}px "Encode Sans",sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(hal===1?(dol?'Adım':'Nefes al'):'Başla',x,y+1)}
met();
hazir=i=>{$('#k').classList.add('ak');L[i].z.classList.add('gor');if(i!==OY&&hal)bas_()};
(function don(){ciz();if(Math.abs(KB.p-OY)<1)oyunCiz(performance.now());requestAnimationFrame(don)})();
yol.focus({preventScroll:true});
