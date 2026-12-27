'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Kavalcı Çeşmesi’ndeki heykel (kapak)", "Illustratedjc, Wikimedia Commons, CC BY-SA 4.0"], ["Kate Greenaway’in çizimi", "The British Library, Wikimedia Commons, kamu malı"], ["Fare", "Roland zh, Wikimedia Commons, CC BY-SA 3.0"], ["Hameln’deki Kavalcı Evi", "Bush6984, Wikimedia Commons, CC BY-SA 4.0"], ["Kate Greenaway’in çizdiği çocuklar", "The British Library, Wikimedia Commons, kamu malı"], ["Hameln’de eski bir sokak", "Ymblanter, Wikimedia Commons, CC BY-SA 4.0"], ["Renkli giysili manken", "Illustratedjc, Wikimedia Commons, CC BY-SA 4.0"], ["Sokak tabelası", "Ewkena, Wikimedia Commons, CC BY-SA 4.0"], ["Yaya ışığındaki kavalcı", "Axel Hindemith, Wikimedia Commons, CC BY-SA 3.0"], ["Kavalcı saati", "Robert Hösle, Wikimedia Commons, CC BY-SA 4.0"], ["50 feniklik kâğıt para, 1922", "Peter August Böckstiegel, Wikimedia Commons, kamu malı"], ["Fareler müzikali", "Hameln Marketing und Tourismus GmbH, Wikimedia Commons, CC BY-SA 3.0"], ["Kavalcı heykeli (oyunda)", "Illustratedjc, Wikimedia Commons, CC BY-SA 4.0"], ["Fare (oyunda)", "Davidvraju, Wikimedia Commons, CC0"], ["Ahşap (geçişte)", "Lionel Allorge, Wikimedia Commons, CC BY-SA 3.0"]],OY=2,NOT='';
const S=[
['kapak','<h1><span>Fareli</span><span>Köyün</span><span>Kavalcısı</span></h1><div class="alt"><p>Bu masaldaki 130 çocuk, eski kasaba kayıtlarında da geçiyor.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button></div>','x',''],
['masal','<h2>Masal şöyle anlatılır</h2><p>Kasabayı fareler basar. Renkli giysili bir adam gelir ve kaval çalarak hepsini <b>nehre çeker</b>.</p><p>Kasabalı ona parasını vermez. Adam geri döner, kavalını yine çalar ve bu kez <b>çocukları</b> götürür.</p>','a',''],
['oyun','','say','mavi'],
['fare','<h2>İlk anlatılarda hiç fare yok</h2><p>Eski yazılarda yalnız bir kavalcı ve 130 çocuk var.</p><p>Fareler hikâyeye 1560 civarında, yani olaydan <b>yaklaşık 275 yıl sonra</b> eklendi.</p>','a',''],
['ev','<h2>Günü bile yazılı</h2><p>Almanya’nın Hameln kasabasındaki bu evin yan kirişinde bir tarih var: <b>26 Haziran 1284</b>.</p><p>Yazıya göre o gün renkli giysili bir kavalcı, kasabada doğmuş 130 çocuğu götürdü.</p>','a',''],
['kayit','<h2>“Çocuklarımız gideli 100 yıl oldu”</h2><p>Kasabanın defterine <b>1384’te</b> bu cümlenin yazıldığı aktarılıyor.</p><p>Kasabalının unutamadığı bir şey yaşandığı belli ama ne olduğunu kimse kesin bilmiyor.</p>','a',''],
['nereye','<h2>Çocuklar nereye gitti?</h2><p>En güçlü tahmin göç. “Çocuklar” belki de doğuda <b>toprak vaat edilen gençlerdi</b>.</p><p>Berlin yakınlarındaki bazı köylerde Hameln’deki aile adlarına sık rastlanıyor.</p>','a',''],
['manken','<h2>Neden rengârenk giyiniyor?</h2><p>Orta Çağ’da kasaba kasaba gezen çalgıcılar <b>alacalı giysiler</b> giyerdi.</p><p>Masalın İngilizce adı “Pied Piper” da alacalı kavalcı demek.</p>','a',''],
['tabela','<h2>Bu sokakta müzik yasak</h2><p>Çocukların en son bu sokakta görüldüğü anlatılır. Adı <b>“davulsuz sokak”</b> demek.</p><p>Burada bugün de çalgı çalınmıyor.</p>','a',''],
['isik','<h2>Yeşil yanınca kavalcı yürüyor</h2><p>Hameln’de bu yaya ışığında yürüyen adam yerine <b>kavalcı</b> var.</p><p>Kaldırım taşlarında da küçük fareler göreceksin.</p>','a',''],
['saat','<h2>Saat masalı oynatıyor</h2><p>Meydandaki binanın kapakları <b>günde üç kez</b> açılıyor. Kavalcı önden, fareler arkadan çıkıyor.</p>','a',''],
['para','<h2>Fareleri paraya da bastılar</h2><p>Kasaba 1922’de kendi kâğıt parasını çıkardı. Bu <b>50 feniklik</b> paranın üstünde evleri basan dev fareler var.</p>','a',''],
['sorular','<h2>Merak edilenler</h2><dl><div><dt>Kavalcı gerçekten yaşadı mı?</dt><dd>Bilinmiyor. Adını veren hiçbir eski kayıt yok.</dd></div><div><dt>Çocuklar vebadan mı öldü?</dt><dd>Pek sanılmıyor. Büyük veba Avrupa’ya bu tarihten 60 yıl kadar sonra geldi.</dd></div><div><dt>Masalı kim yazdı?</dt><dd>Halk arasında anlatılıyordu. Grimm Kardeşler 1816’da kitaplarına aldı.</dd></div><div><dt>Hiç dönen oldu mu?</dt><dd>Grimm’in anlatımında iki çocuk geç kalıp döner. Biri görmüyor, öteki konuşamıyordur.</dd></div></dl>','u','mavi'],
['son','<h2>Hameln masalı hâlâ oynuyor</h2><p>Kasabalılar her yaz bu hikâyeyi sokakta <b>oyun ve müzikal</b> olarak sahneliyor.</p><div class="ikili"><button data-git="2">Kavalı çal</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','']];
const kos=(a,b,x)=>Math.min(b,Math.max(a,x)),yu=x=>x*x*(3-2*x),kad=(a,b,x)=>yu(kos(0,1,(x-a)/(b-a)));
/* geçiş: Hameln evlerinin ahşap çatkısı kurulur, bölmeler tek tek yeni sayfaya açılır */
const TAU=Math.PI*2,KR=new Image();KR.src='kavalci/kiris.webp';
const SX=[0,.335,.665,1],SY=[0,.25,.5,.75,1],SR=[5,1,9,3,11,0,7,4,10,2,8,6];
/* kirişler: x0,y0,x1,y1,girişin başı */
const KI=[...SX.map((x,i)=>i%2?[x,0,x,1,.03*i]:[x,1,x,0,.03*i]),...SY.map((y,i)=>i%2?[0,y,1,y,.10+.02*i]:[1,y,0,y,.10+.02*i]),[0,.25,.335,0,.22],[1,.25,.665,0,.23],[0,.75,.335,1,.24],[1,.75,.665,1,.25],[.335,.5,.665,.75,.24],[.665,.5,.335,.75,.26]].sort((a,b)=>b[4]-a[4]);
function kes(z,yeni,e,n,W,H){const s=z.style;s.setProperty('--k','0');if(!yeni)return;if(e>=.74){s.clipPath='none';return}if(e<=.34){s.clipPath='inset(0 0 100% 0)';return}
 let d='';for(let j=0;j<4;j++)for(let i=0;i<3;i++){const b=.35+SR[j*3+i]*.021,q=kad(b,b+.14,e);if(q<=0)continue;const mx=(SX[i]+SX[i+1])/2*W,my=(SY[j]+SY[j+1])/2*H,w=(SX[i+1]-SX[i])*W/2*q+.5,h=(SY[j+1]-SY[j])*H/2*q+.5;d+=`M${(mx-w).toFixed(1)} ${(my-h).toFixed(1)}h${(2*w).toFixed(1)}v${(2*h).toFixed(1)}h${(-2*w).toFixed(1)}Z`}
 s.clipPath=d?`path("${d}")`:'inset(0 0 100% 0)'}
const temiz=()=>{};
function ust(c,e,n,W,H){if(e<=.004||e>=.996||!KR.naturalWidth)return;const B=W*.074,iw=KR.naturalWidth,ih=KR.naturalHeight;
 for(let i=0;i<KI.length;i++){const k=KI[i],b=kad(k[4],k[4]+.13,e),a=kad(.76+(i%5)*.02,.90+(i%5)*.02,e);if(b<=a)continue;const x=k[0]*W,y=k[1]*H,X=k[2]*W-x,Y=k[3]*H-y,U=Math.hypot(X,Y),o=B*(i<6?.86:1);
  c.save();c.translate(x,y);c.rotate(Math.atan2(Y,X));c.fillStyle='rgba(12,4,6,.34)';c.fillRect(a*U,-o/2+3,(b-a)*U,o+2);const m=Math.min(1,U/(iw*o/ih)),sx=(i*137%300)/300*(1-m)*iw;c.drawImage(KR,sx+a*m*iw,0,Math.max(1,(b-a)*m*iw),ih,a*U,-o/2,(b-a)*U,o);c.restore()}}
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
/* ---- kavalı çal, fareler gelsin ---- */
const C=L[OY].m,c2=C.getContext('2d'),KA=new Image(),FA=new Image();KA.src='kavalci/g_kaval.webp';FA.src='kavalci/g_fare.webp';
const YN=$('#yn'),yaz=t=>{$('#ps').textContent=t},ILK=$('#ps').textContent,EZ=[587.3,784,880,932.3,880,784,698.5,784,880,587.3,698.5,784],N=EZ.length;
let on='',G=[],zn=-9e9,zs=0,ac=null;
const ses=f=>{try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume?.();const t=ac.currentTime,g=ac.createGain(),o=ac.createOscillator(),o2=ac.createOscillator(),g2=ac.createGain(),v=ac.createOscillator(),vg=ac.createGain();g.connect(ac.destination);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.17,t+.03);g.gain.setValueAtTime(.15,t+.26);g.gain.exponentialRampToValueAtTime(.001,t+.52);o.type='triangle';o.frequency.value=f;o2.frequency.value=f*2;g2.gain.value=.22;v.frequency.value=5.5;vg.gain.value=f*.007;v.connect(vg);vg.connect(o.frequency);o.connect(g);o2.connect(g2);g2.connect(g);for(const q of[o,o2,v]){q.start(t);q.stop(t+.55)}}catch(_){}};
$('#cal').addEventListener('click',()=>{if(G.length>=N)return;const z=performance.now(),i=G.length;ses(EZ[i]);navigator.vibrate?.(10);zn=z;G.push(z);
 if(G.length===N){zs=z+1300;yaz('On iki fare kavalın peşinden nehre koştu. Oysa masalın bu kısmı çok sonra eklendi.');YN.hidden=false}
 else yaz(i<2?'İlk fareler sesi duydu. Çalmaya devam et.':i<7?'Her notada bir fare daha geliyor.':'Kasabada fare kalmadı sayılır. Biraz daha çal.')});
const bas_=()=>{G=[];zn=-9e9;zs=0;YN.hidden=true;yaz(ILK)};YN.addEventListener('click',bas_);
function oyunCiz(z){const W=yol.clientWidth,H=yol.clientHeight,d=Math.min(2,devicePixelRatio||1),w=Math.round(W*d),h=Math.round(H*d);if(!KA.naturalWidth||!FA.naturalWidth)return;if(on!==w+'x'+h){on=w+'x'+h;C.width=w;C.height=h}
 const c=c2;c.setTransform(d,0,0,d,0,0);c.fillStyle='#a6dcff';c.fillRect(0,0,W,H);
 const y0=H*.50,t=z-zn,nf=Math.exp(-t/240),kh=Math.min(H*.375,W*.96*KA.naturalHeight/KA.naturalWidth),kw=kh*KA.naturalWidth/KA.naturalHeight,kx_=(W-kw)/2,ky=y0-kh+2;
 /* sesin halkaları */
 if(t<1100){const ax=kx_+kw*.05,ay=ky+kh*.364;c.lineCap='round';for(let i=0;i<3;i++){const r=(t/1000)*W*.30-i*13;if(r<8)continue;c.globalAlpha=.75*(1-t/1100);c.strokeStyle='#7a1530';c.lineWidth=4;c.beginPath();c.arc(ax+16,ay,r+18,Math.PI*.78,Math.PI*1.22);c.stroke()}c.globalAlpha=1}
 c.save();c.translate(kx_+kw*.7,y0);c.rotate(-.022*nf*(t<900?1:0));c.scale(1+.012*nf,1+.012*nf);c.drawImage(KA,-kw*.7,-kh+2,kw,kh);c.restore();
 c.fillStyle='#74bdec';c.fillRect(0,y0,W,H-y0);c.fillStyle='rgba(75,15,30,.16)';c.fillRect(0,y0,W,5);
 const fw=W*.36,fh=fw*FA.naturalHeight/FA.naturalWidth;
 for(let i=0;i<G.length;i++){const s=i>>2,j=i&3,q=(z-G[i])/1000,p=kos(0,1,q/.85),g=1-(1-p)*(1-p),hx=(-.03+j*.235+(s%2?.09:.02))*W,hy=y0+H*(.034+s*.043);let x=W*1.06+(hx-W*1.06)*g,y=hy,a=0;
  if(p<1){y-=Math.abs(Math.sin(q*17))*7;a=Math.sin(q*17)*.05}else y-=nf*(t<900?1:0)*(4+(i%3)*3);
  if(zs&&z>zs+j*60){const u=(z-zs-j*60)/1000;x-=u*u*W*1.1+u*W*.35;y-=Math.abs(Math.sin(u*16+i))*8;a=Math.sin(u*16+i)*.05}
  if(x<-fw*1.2)continue;c.fillStyle='rgba(20,30,60,.20)';c.beginPath();c.ellipse(x+fw*.38,hy+2,fw*.33,5,0,0,TAU);c.fill();c.save();c.translate(x+fw*.4,y);c.rotate(a);c.drawImage(FA,-fw*.4,-fh,fw,fh);c.restore()}}
hazir=i=>{$('#k').classList.add('ak');L[i].z.classList.add('gor');if(i!==OY&&G.length>=N)bas_()};
(function don(){ciz();if(Math.abs(KB.p-OY)<1)oyunCiz(performance.now());requestAnimationFrame(don)})();
yol.focus({preventScroll:true});
