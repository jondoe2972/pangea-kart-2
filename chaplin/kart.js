'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Yumurcak filmi, 1921 (kapak)", "First National, Wikimedia Commons, kamu malı"], ["Yumurcak filminden sarılma sahnesi", "Çeken bilinmiyor, Wikimedia Commons, kamu malı"], ["Şapka, baston ve ayakkabılar (kapaktaki şapka da)", "Waltramp, Wikimedia Commons, kamu malı"], ["Müzedeki baston (kapakta ve geçişte)", "TwoWings, Wikimedia Commons, CC BY-SA 4.0"], ["Chaplin, 1916 dolayları", "Unknown photographer, Wikimedia Commons, kamu malı"], ["Venice’te Çocuk Arabası Yarışı, 1914", "Keystone Studios, Wikimedia Commons, kamu malı"], ["Altına Hücum’un çekimi", "Charles Chaplin Productions, Wikimedia Commons, kamu malı"], ["Bot yeme sahnesi, 1925", "United Artists (work for hire), Wikimedia Commons, kamu malı"], ["Şehir Işıkları, 1931", "Still from City Lights , produced by the film studio United Artists ., Wikimedia Commons, kamu malı"], ["Modern Zamanlar, 1936", "Taste of Cinema, Wikimedia Commons, kamu malı"], ["Modern Zamanlar’dan makine sahnesi", "United Artists, Wikimedia Commons, kamu malı"], ["Büyük Diktatör, 1940", "United Artists, Wikimedia Commons, kamu malı"], ["İsviçre’deki evi", "Domaine du Manoir de Ban, Wikimedia Commons, CC BY-SA 4.0"], ["Oscar töreni, 1972", "Associated Press photographer, Wikimedia Commons, kamu malı"], ["Yumurcak filminden polis sahnesi", "Charlie Chaplin, Wikimedia Commons, kamu malı"], ["Çatal (oyunda)", "66doom66, Wikimedia Commons, CC BY-SA 4.0"], ["Ekmek (oyunda)", "Roy Zuo, Wikimedia Commons, CC BY-SA 4.0"]],OY=7,NOT='';
const S=[
['kapak','<h1 aria-label="Charlie Chaplin"><small>Charlie</small><span>Chap<i class="l"><img src="chaplin/g_harf.webp" alt=""></i><i class="i">ı<img src="chaplin/g_sapka.webp" alt=""></i>n</span></h1><div class="alt"><p>Sinemanın sesi yokken bütün dünyayı tek kelime etmeden güldürdü.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button></div>','x',''],
['cocuk','<h2>Çocukluğu hiç komik değildi</h2><p>Londra’da doğdu. Babası evi terk etmişti. Annesi geçinemeyince Charlie <b>yedi yaşında yoksullar evine</b> gönderildi.</p><p>Bu sahne, yoksul bir çocuğu anlattığı Yumurcak filminden.</p>','a',''],
['kilik','<h2>Her şeyi ters olsun istedi</h2><p><b>Pantolon bol, ceket dar, şapka küçük, ayakkabı kocaman.</b> 1914’te bu kılığı kendisi buldu.</p><p>Giyindiği anda o adamın kim olduğunu bildiğini anlatır.</p>','a',''],
['yuz','<h2>Bıyığı takmaydı</h2><p>Yirmili yaşlarında, bıyıksız hâli böyleydi. Bıyığı <b>yaşlı görünmek</b> için takıyordu.</p><p>Yüzünün ifadesi kapanmasın diye özellikle küçüğünü seçti.</p>','a',''],
['ilk','<h2>Dünya onu ilk burada gördü</h2><p>7 Şubat 1914. Filmde bir yarış çekiliyor, o da <b>inatla kameranın önüne</b> geçiyor.</p><p>Arkadakiler oyuncu değil. Yarışı izlemeye gelen insanlar.</p>','a',''],
['kam','<h2>İki yılda servet kazandı</h2><p>26 yaşında yılda <b>670 bin dolar</b> alıyordu. Dünyada en çok kazanan insanlardan biriydi.</p><p>Filmlerini kendi yazdı, yönetti, oynadı ve çoğunun müziğini de yaptı.</p>','a',''],
['ayakkabi','<h2>Bu tabaktaki bir ayakkabı</h2><p>Altına Hücum filminde açlıktan botunu haşlayıp yer. Bot <b>meyan kökü şekerinden</b>, çivileri de şekerdendi.</p><p>Sahne altmıştan fazla kez çekildi. Yedikleri şeker sonunda midesini bozdu.</p>','a',''],
['oyun','','say','acik'],
['cit','<h2>Bir sahne 342 kez çekildi</h2><p>Görmeyen çiçekçi kız, karşısındaki yoksul adamı <b>zengin sanmalıydı</b>. Chaplin bunu nasıl anlatacağını bir türlü bulamadı.</p><p>Çözüm bir araba kapısının sesi oldu.</p>','a',''],
['ses','<h2>Sesli filme yıllarca direndi</h2><p>1936’da herkes konuşuyordu, o hâlâ susuyordu. Modern Zamanlar’da <b>sesi ilk kez duyuldu</b>.</p><p>Ama söylediği şarkının sözleri uydurma, hiçbir anlamı yok.</p>','a',''],
['dik','<h2>Hitler’le dalga geçti</h2><p>1940’ta Büyük Diktatör’ü çekti ve ilk kez uzun uzun konuştu. <b>Dünyayla oynayan bir diktatörü</b> canlandırdı.</p><p>İkisi 1889’da aynı hafta doğmuştu.</p>','a',''],
['ev','<h2>Amerika’ya geri alınmadı</h2><p>1952’de gemiyle Londra’ya giderken <b>dönüş izni iptal edildi</b>. Komünistlere yakın olmakla suçlanıyordu.</p><p>İsviçre’de bu eve yerleşti ve ölene kadar burada yaşadı.</p>','a',''],
['osc','<h2>12 dakika alkışlandı</h2><p>Yirmi yıl sonra, 1972’de Oscar almak için Amerika’ya döndü. Salon ayağa kalktı ve <b>12 dakika</b> alkışladı.</p><p>82 yaşındaydı ve elinde yine o şapka vardı.</p>','a',''],
['sorular','<h2>Merak edilenler</h2><dl><div><dt>Tabutu gerçekten çalındı mı?</dt><dd>Evet. 1978’de iki kişi fidye için çaldı. Tabut 11 hafta sonra bir mısır tarlasında bulundu.</dd></div><div><dt>Kendine benzeyenler yarışmasını kaybetti mi?</dt><dd>Çok anlatılır ama kesin kanıtı yok.</dd></div><div><dt>Neden Şarlo diyoruz?</dt><dd>Fransızlar ona Charlot derdi. Bize oradan geldi.</dd></div><div><dt>Kaç çocuğu vardı?</dt><dd>11. Son çocuğu doğduğunda 73 yaşındaydı.</dd></div></dl>','u','gece'],
['son','<h2>Hangisiyle başlamalı?</h2><p>İlk kez izleyeceksen <b>Yumurcak</b> filmini seç. Bir saat kadar sürer, hem güldürür hem ağlatır.</p><div class="ikili"><button data-git="7">Ekmekleri oynat</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','']];
const kos=(a,b,x)=>Math.min(b,Math.max(a,x)),yu=x=>x*x*(3-2*x),kad=(a,b,x)=>yu(kos(0,1,(x-a)/(b-a)));
/* geçiş: ters inen baston yeni sayfayı kancasıyla takıp yukarı çeker */
const TAU=Math.PI*2,GB=new Image();GB.src='chaplin/g_baston.webp';
const KX=.46,tut=(e,H)=>{const a=kad(0,.24,e),q=kos(0,1,(e-.24)/.74);let t=1-Math.pow(1-q,2.3);return{y:e<.24?-H*.1+a*H*1.09:H*(.99-1.12*t),q,t}};
const kenar=(x,e,W,H)=>{const o=tut(e,H),gec=kos(0,1,(e-.3)/.68),ta=H*(1-Math.pow(gec,1.55)*1.18),d=(x/W-KX)/.17;return Math.max(-2,e<.24?H+2:Math.min(H,Math.max(o.y,ta-(ta-o.y)*Math.exp(-Math.abs(d)*.95-(d*d)*.06))))};
function kes(z,yeni,e,n,W,H){const s=z.style;s.setProperty('--k','0');if(!yeni)return;if(e>=.985){s.clipPath='none';return}if(e<=.24){s.clipPath='inset(0 0 100% 0)';return}
 let d=`M0 ${H}`;for(let i=0;i<=40;i++)d+=`L${(i*W/40).toFixed(1)} ${kenar(i*W/40,e,W,H).toFixed(1)}`;s.clipPath=`path("${d}L${W} ${H}Z")`}
const temiz=()=>{};
function ust(c,e,n,W,H){if(e<=.004||e>=.985||!GB.naturalWidth)return;
 if(e>.24){c.save();c.beginPath();for(let i=0;i<=40;i++){const x=i*W/40,y=kenar(x,e,W,H);i?c.lineTo(x,y):c.moveTo(x,y)}c.lineWidth=5;c.strokeStyle='#14100c';c.stroke();c.restore()}
 const o=tut(e,H),h=H*1.16,w=h*GB.naturalWidth/GB.naturalHeight;c.save();c.translate(KX*W,o.y+w*.32);c.rotate(Math.PI+Math.sin(e*9)*.03);c.shadowColor='rgba(0,0,0,.35)';c.shadowBlur=9;c.shadowOffsetX=5;c.drawImage(GB,-w*.42,0,w,h);c.restore()}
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
/* ---- ekmek dansı: çatallar bacak, ekmekler ayakkabı ---- */
const C=L[OY].m,c2=C.getContext('2d'),CT=new Image(),EK=new Image(),SP=new Image();CT.src='chaplin/g_catal.webp';EK.src='chaplin/g_ekmek.webp';SP.src='chaplin/g_sapka.webp';
const YN=$('#yn'),yaz=t=>{$('#ps').textContent=t},ILK=$('#ps').textContent;
/* Offenbach'ın kankanı, 1858 */
const N={C:523.25,D:587.33,E:659.25,F:698.46,G:783.99,A:880,B:987.77,c:1046.5},EZ='CDFEDGGGAEFDDDFEDCcBAGFEDCDFEDGGGAEFDDDFEDCGDEC';
let on='',ni=0,hal=0,sz=-9e9,son_=0,seri=0,ac=null,el=[];
const B=[{t:-9e9,n:0},{t:-9e9,n:0}];
const cal=(f,u=.26,a=.13)=>{try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume?.();const t=ac.currentTime;[[1,'triangle',a],[2,'sine',a*.4],[3.01,'sine',a*.12]].forEach(([k,y,v])=>{const g=ac.createGain(),o=ac.createOscillator();o.type=y;o.frequency.value=f*k;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+u);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+u+.02)})}catch(_){}};
const alkis=()=>{try{const n=ac.sampleRate*2.4,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<420;i++){const p=Math.random()*n*.86|0,a=.25+Math.random()*.5;for(let j=0;j<420&&p+j<n;j++)d[p+j]+=(Math.random()*2-1)*a*Math.exp(-j/85)}const s=ac.createBufferSource(),g=ac.createGain(),f=ac.createBiquadFilter();f.type='bandpass';f.frequency.value=1500;f.Q.value=.6;g.gain.setValueAtTime(.16,ac.currentTime);g.gain.linearRampToValueAtTime(.001,ac.currentTime+2.4);s.buffer=b;s.connect(f);f.connect(g);g.connect(ac.destination);s.start()}catch(_){}};
const vur=k=>{const z=performance.now();if(hal===2)return;B[k].t=z;B[k].n++;cal(N[EZ[ni%EZ.length]]);navigator.vibrate?.(8);ni++;sz=z;if(!hal){hal=1;yaz('Sol, sağ, sol, sağ. Şarkı sen dokundukça çalar.')}
 if(ni>=EZ.length){hal=2;setTimeout(()=>{alkis();yaz('Berlin’de seyirci bu dansı o kadar alkışladı ki sahneyi geri sarıp bir daha oynattılar.');YN.hidden=false},420)}};
$('#sol').addEventListener('click',()=>vur(0));$('#sag').addEventListener('click',()=>vur(1));
const bas_=()=>{hal=0;ni=0;YN.hidden=true;yaz(ILK)};YN.addEventListener('click',bas_);
/* tekme eğrisi: hızlı çıkar, yaylanıp iner */
const tek=t=>t<0||t>620?0:t<110?yu(t/110):Math.pow(1-(t-110)/510,1.6)*Math.cos((t-110)/510*5.2)*1;
function oyunCiz(z){const W=yol.clientWidth,H=yol.clientHeight,d=Math.min(2,devicePixelRatio||1),w=Math.round(W*d),h=Math.round(H*d);if(![CT,EK,SP].every(m=>m.naturalWidth))return;if(on!==w+'x'+h){on=w+'x'+h;C.width=w;C.height=h}
 const c=c2;c.setTransform(d,0,0,d,0,0);c.fillStyle='#f6c818';c.fillRect(0,0,W,H);
 const y0=H*.575,u=Math.min(H*.30,W*.66),cx=W/2;
 /* masa */
 c.fillStyle='#14100c';c.fillRect(0,y0,W,H*.052);c.fillStyle='#f6c818';const n=15,g=W/n;for(let i=0;i<=n;i++){c.beginPath();c.roundRect(i*g-g*.29,y0+H*.0125,g*.58,H*.027,4);c.fill()}
 const t0=tek(z-B[0].t),t1=tek(z-B[1].t),bek=hal===0?Math.sin(z/420):0,zip=Math.max(0,(Math.abs(t0)+Math.abs(t1))*.5),gy=y0-u*1.12-zip*u*.10+(hal===2?Math.abs(Math.sin(z/170))*-u*.09*kos(0,1,(1800-(z-sz))/900):0),egil=(t1-t0)*.10+bek*.03;
 const kal=[cx-u*.15,cx+u*.15];
 for(const k of[0,1]){const y=k?1:-1,t=k?t1:t0,ku=t*(.48)*y+bek*.06*(k?1:-1),ex=kal[k]+egil*u*.4,ey=gy+u*.12,L_=u*1.0-Math.max(0,-t)*0,gen=L_*CT.naturalWidth/CT.naturalHeight,yuk=y0-u*.10-(gy+u*.12);
  c.save();c.translate(ex,ey);c.rotate(-(y*.13+ku));const s=yuk/(L_*Math.cos(.13))*1.0;c.drawImage(CT,-gen/2,0,gen,L_*s);
  const ew=u*.52,eh=ew*EK.naturalHeight/EK.naturalWidth;c.translate(0,L_*s-u*.055);c.rotate((y*.13+ku)-t*y*.75);c.scale(y,1);c.shadowColor='rgba(40,25,0,.35)';c.shadowBlur=10;c.shadowOffsetY=6;c.drawImage(EK,-ew*.30,-eh*.46,ew,eh);c.restore()}
 const sw=u*.72,sh=sw*SP.naturalHeight/SP.naturalWidth;c.save();c.translate(cx+egil*u*.4,gy+u*.20);c.rotate(egil*1.6);c.translate(0,-zip*u*.05);c.drawImage(SP,-sw/2,-sh,sw,sh);c.restore();
 /* ilerleme */
 if(hal){const p=ni/EZ.length;c.fillStyle='rgba(20,16,12,.16)';c.fillRect(0,0,W,5);c.fillStyle='#9d1322';c.fillRect(0,0,W*p,5)}}
hazir=i=>{$('#k').classList.add('ak');L[i].z.classList.add('gor');if(i!==OY&&hal===2)bas_()};
(function don(){ciz();if(Math.abs(KB.p-OY)<1)oyunCiz(performance.now());requestAnimationFrame(don)})();
yol.focus({preventScroll:true});
