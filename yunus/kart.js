'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Karaman’daki Yunus Emre anıtı (kapak)", "Dosseman, Wikimedia Commons, CC BY-SA 4.0"], ["Aynı anıtın öteki yüzü", "Dosseman, Wikimedia Commons, CC BY-SA 4.0"], ["Osmanlı dönemi el yazması (oyunda ve geçişte de)", "Christies.com, Wikimedia Commons, kamu malı"], ["Süslü şiir kitabı", "Francesco Bini, Wikimedia Commons, CC BY-SA 4.0"], ["Zeytinburnu’ndaki Yunus Emre heykeli", "Ollios, Wikimedia Commons, CC BY-SA 3.0"], ["Hama’daki su dolapları", "Vyacheslav Argenberg, Wikimedia Commons, CC BY 4.0"], ["Sırtında odun taşıyan kadınlar", "Raki_Man, Wikimedia Commons, CC BY 3.0"], ["Erik dalı", "Jackson Irvin, iNaturalist, CC BY 4.0"], ["Ulupınar’daki Yunus Emre türbesi", "Buzancar, Wikimedia Commons, CC BY-SA 4.0"], ["Budapeşte’deki Yunus Emre Enstitüsü", "Elekes Andor, Wikimedia Commons, CC BY 4.0"], ["Parktaki Yunus Emre heykeli", "Çokiyi, Wikimedia Commons, CC BY-SA 4.0"]],OY=4,NOT='Oyunun arkasındaki ve geçişteki yazılar gerçek bir el yazmasının fotoğrafıdır. O yazma Yunus Emre’ye ait değildir.';
const S=[
['kapak','<h1 aria-label="Yunus Emre"><i>Yunus</i><i>Emre</i></h1><div class="onde"></div><div class="alt"><p>Kitapların Arapça ve Farsça yazıldığı bir çağda, halkın konuştuğu Türkçeyle şiir söyleyen büyük ozandır.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button></div>','x',''],
['dize','<div class="dz"><p>Gelin tanış olalım,</p><p>işin kolayın tutalım.</p><p>Sevelim, sevilelim,</p><p>dünya kimseye kalmaz.</p></div><div class="alt"><h2>700 yıllık sözü hâlâ anlıyorsun</h2><p>Bu dizeler 1300’lerin başından. Sözlüğe bakmadan okunuyor, çünkü Yunus sarayın diliyle değil <b>köyün diliyle</b> yazdı.</p></div>','x','dizeli'],
['hayat','<h2>Onu bir defter notu ele verdi</h2><p>Yunus Emre’nin ne zaman yaşadığı uzun süre bilinmedi. Bazı kitaplar ölümünü yüz yıl sonraya yazıyordu.</p><p>Sonra İstanbul’daki bir kütüphanede eski bir defter bulundu. İçinde <b>1320’de, 82 yaşında</b> öldüğü yazıyordu.</p>','a',''],
['bas','<h2>En ünlü dizesi yanlış biliniyor</h2><p>Herkes “söz ola <b>kestire başı</b>” diye ezberler. El yazmalarında ise “söz ola <b>bitüre başı</b>” yazar.</p><p>Eski Türkçede “baş” yara, “bitürmek” iyileştirmek demekti. Yani Yunus kelle kesmekten değil, sözün yarayı kapatmasından bahsediyordu.</p>','a',''],
['oyun','','cozme',''],
['odun','<h2>Eğri odun bile getirmedi</h2><p>Halk hikâyesine göre Yunus yıllarca hocası Taptuk Emre’nin evine odun taşıdı. Getirdiği odunların hepsi <b>dümdüzdü.</b></p><p>Hocası nedenini sorunca “Bu kapıdan eğri odun geçmez” dedi. Hikâyenin gerçek olup olmadığını bilmiyoruz.</p>','a',''],
['dolap','<h2>Gıcırdayan su dolabıyla konuştu</h2><p>Eskiden tarlalar tahta su dolaplarıyla sulanırdı. Yunus dolaba neden inlediğini sordu, dolap da anlattı:</p><p><b>“Beni bir dağda buldular, kolum kanadım kırdılar.”</b> O tahta çark bir zamanlar dağda bir ağaçtı.</p>','a',''],
['erik','<h2>Erik ağacından üzüm yedi</h2><p><b>“Çıktım erik dalına, anda yedim üzümü. Bostan ıssı kakıyıp der ne yersin kozumu.”</b></p><p>Yani erik dalında üzüm yiyor, bahçe sahibi de ona cevizimi niye yiyorsun diye kızıyor. Bu bilmece gibi şiiri açıklamak için yüzyıllarca kitap yazıldı.</p>','a',''],
['yol','<h2>Bağdat’tan Azerbaycan’a kadar gezdi</h2><p>Şiirlerinde gördüğü yerleri sayar: Maraş, Kayseri, Tebriz, Nahçıvan, Bağdat, Şam.</p><p>O çağda bu yollar <b>haftalar</b> sürerdi. Yolcular geceyi kale gibi duvarlı kervansaraylarda geçirirdi.</p>','a',''],
['mezar','<h2>Bir ozanın ondan fazla mezarı var</h2><p>Eskişehir, Karaman, Aksaray, Bursa, Manisa, Erzurum, Isparta ve Sivas. Hepsinde <b>“Yunus burada yatıyor”</b> denir.</p><p>Birçok araştırmacı Eskişehir’deki Sarıköy’ü doğru yer sayıyor. Oradaki mezar 1946’da demiryolu yapılırken taşındı.</p>','a',''],
['bugun','<h2>200 liranın arkasına bak</h2><p>Arka yüzdeki kişi Yunus Emre’dir. Yanında da kendi dizesi yazar: <b>“Sevelim, sevilelim.”</b></p><p>Adını taşıyan enstitü 60’tan fazla ülkede Türkçe öğretiyor. Fotoğraftaki bina Budapeşte’de.</p>','a',''],
['sorular','<h2>Merak edilenler</h2><dl><div><dt>Okuma yazma biliyor muydu?</dt><dd>Büyük ihtimalle evet. Şiirleri Arapça ve Farsça da bildiğini gösteriyor.</dd></div><div><dt>Mevlana ile tanıştı mı?</dt><dd>Bir şiirinde onun sohbetinde bulunduğunu söyler. Mevlana öldüğünde Yunus otuzlu yaşlarındaydı.</dd></div><div><dt>Kaç kitabı var?</dt><dd>İki. Biri şiirlerinin toplandığı Divan, öteki 1307’de bitirdiği öğüt kitabı.</dd></div><div><dt>Bütün şiirler onun mu?</dt><dd>Hayır. Aynı adı kullanan başka ozanlar da vardı, şiirleri birbirine karıştı.</dd></div><div><dt>Ailesi var mıydı?</dt><dd>Şiirlerinde oğlundan ve kızından söz eder.</dd></div></dl>','u','sef'],
['bitis','<h2>Söz kaldı</h2><p>Sarayı, ordusu, parası yoktu. Elinde yalnız konuştuğu dil vardı ve o dil <b>700 yıldır</b> onu taşıyor.</p><div class="ikili"><button data-git="4">Kelimeleri çöz</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','']];
const kos=(a,b,x)=>Math.min(b,Math.max(a,x)),yu=x=>x*x*(3-2*x),kad=(a,b,x)=>yu(kos(0,1,(x-a)/(b-a)));
/* geçiş: el yazması satırları sağdan sola yazılır, arkasından yeni sayfa gelir */
const TAU=Math.PI*2,ST=new Image();ST.src='yunus/satir.webp';const SA=13;
const on_=(i,e,W)=>{const d=i/SA*.46,u=kos(0,1,(e-.02-d)/.48);return W*(1.03-1.66*(u<.5?2*u*u:1-2*(1-u)*(1-u)))};
function kes(z,yeni,e,n,W,H){const s=z.style;s.setProperty('--k','0');if(!yeni)return;if(e>.985){s.clipPath='none';return}let p='';for(let i=0;i<SA;i++){const x=Math.max(0,on_(i,e,W)+3);if(x<W)p+=`M${x.toFixed(1)} ${(i*H/SA-.5).toFixed(1)}H${W}V${((i+1)*H/SA+.5).toFixed(1)}H${x.toFixed(1)}Z`}s.clipPath=p?`path("${p}")`:'inset(0 0 100% 0)'}
const temiz=()=>{};
function ust(c,e,n,W,H){if(e<=.002||e>=.985||!ST.naturalWidth)return;const h=H/SA,sh=ST.naturalHeight/SA,w=W*.62;for(let i=0;i<SA;i++){const x=on_(i,e,W);if(x>W||x<-w)continue;c.drawImage(ST,0,((i+n)%SA)*sh,ST.naturalWidth,sh,x,i*h-.4,w,h+.8)}}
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
/* ---- eski kelimeyi çöz ---- */
const C=L[OY].m,c2=C.getContext('2d'),KG=new Image();KG.src='yunus/kagit.webp';let on='',sno=0;
const SZ=[['Çıktım erik dalına,<br><u>anda</u> yedim üzümü.','orada',['orada','o an'],'“Anda” burada “orada” demek. Türkçede “bunda” da “burada” anlamına gelirdi.'],
['Söz ola <u>ağulu</u> aşı<br>bal ile yağ ede bir söz.','zehirli',['ağır','zehirli'],'“Ağu” zehir demekti. Güzel bir söz, zehirli yemeği bile bala çevirir.'],
['<u>Keleci</u> bilen kişinin<br>yüzünü ağ ede bir söz.','Söz',['Söz','Yol'],'“Keleci” söz demekti. Söz söylemeyi bilenin yüzü ak olur.'],
['Şöyle garip<br><u>bencileyin.</u>','benim gibi.',['bana göre','benim gibi'],'“Bencileyin” benim gibi demek. Yunus kendisi kadar yalnız biri var mı diye soruyor.']];
const B=[$('#s0'),$('#s1')],SR=$('#sr'),Y=$('#ys'),BY=$('#by');
const ac=i=>{sno=i;const q=SZ[i];BY.innerHTML=q[0];B.forEach((b,k)=>{b.hidden=false;b.className='';b.textContent=q[2][k]});SR.hidden=true;if(i)Y.textContent=`${i+1}. kelime. Sence hangisi?`};
B.forEach((b,k)=>b.addEventListener('click',()=>{const q=SZ[sno],d=q[1].replace('.','').toLowerCase();if(q[2][k].toLowerCase()!==d){b.className='yan';Y.textContent='O değil. Kelimeyi öteki anlamıyla bir daha oku.';return}
 const u=$('u',BY);u.textContent=q[1];u.classList.add('coz');Y.textContent=q[3];B.forEach(x=>x.hidden=true);SR.hidden=false;SR.textContent=sno<SZ.length-1?'Sıradaki kelime':'Baştan çöz'}));
SR.addEventListener('click',()=>{ac((sno+1)%SZ.length);B[0].focus({preventScroll:true})});ac(0);
function oyunCiz(){const W=yol.clientWidth,H=yol.clientHeight,d=Math.min(2,devicePixelRatio||1),w=Math.round(W*d),h=Math.round(H*d);if(!KG.naturalWidth||on===w+'x'+h)return;on=w+'x'+h;C.width=w;C.height=h;const r=Math.max(w/KG.naturalWidth,h/KG.naturalHeight);c2.drawImage(KG,(w-KG.naturalWidth*r)/2,(h-KG.naturalHeight*r)/2,KG.naturalWidth*r,KG.naturalHeight*r)}
hazir=i=>{$('#k').classList.add('ak');L[i].z.classList.add('gor')};
(function don(){ciz();if(Math.abs(KB.p-OY)<1)oyunCiz();requestAnimationFrame(don)})();
yol.focus({preventScroll:true});
