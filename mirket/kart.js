'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Nöbetteki mirket (kapak, oyun ve geçişte)", "Bernard DUPONT, Wikimedia Commons, CC BY-SA 4.0"], ["Kalahari’de mirket", "Giles Laurent, Wikimedia Commons, CC BY-SA 4.0"], ["Gökyüzüne bakan nöbetçi (oyunda ve geçişte de)", "Bernard DUPONT, Wikimedia Commons, CC BY-SA 4.0"], ["Nöbet tutan aile", "Alastair Rae from London, United Kingdom, Wikimedia Commons, CC BY-SA 2.0"], ["Yakından mirket", "RubenVanKuik, Wikimedia Commons, CC BY 4.0"], ["Kum akrebi", "Ryan van Huyssteen, Wikimedia Commons, CC BY-SA 4.0"], ["Bir şey yiyen mirket", "no rights reserved, Wikimedia Commons, CC0"], ["Toprağı kazan mirket", "Ranjith-chemmad, Wikimedia Commons, CC BY-SA 4.0"], ["Güneşlenen mirket", "Thomas Hirsch, Wikimedia Commons, CC BY-SA 2.0"], ["Üç yavrusuyla mirket", "Charles J. Sharp, Wikimedia Commons, CC BY-SA 4.0"], ["Üst üste uyuyan mirketler", "Simon Samtleben, Wikimedia Commons, CC BY 3.0"], ["Namibya’da üç mirket", "Sara&Joachim, Wikimedia Commons, CC BY-SA 2.0"], ["Bozkır kartalı (oyunda)", "Valentina Storti, Wikimedia Commons, CC BY 2.0"], ["Leylek (oyunda)", "4028mdk09, Wikimedia Commons, CC BY-SA 3.0"]],OY=4,NOT='';
const S=[
['kapak','<h1 aria-label="Mirket">M<i><u></u><img src="mirket/g_m2.webp" alt=""></i>rket</h1><div class="alt"><p>Mirketler sırayla nöbet tutar ve tehlikeyi bağırarak bütün aileye haber verir.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button></div>','x',''],
['boy','<h2>Bir kilo bile gelmiyor</h2><p>Ayağa kalkınca boyu <b>30 santim</b> kadar. Afrika’nın güneyindeki kurak topraklarda yaşıyor.</p><p>Kediye benzemez, firavun faresinin akrabasıdır.</p>','a',''],
['nobet','<h2>Biri yemez, gökyüzüne bakar</h2><p>Ötekiler yerde böcek ararken nöbetçi en yüksek yere çıkar.</p><p>Her şey yolundaysa <b>sürekli hafifçe öter</b>. Aile bu sesi duydukça rahat rahat yer.</p>','a',''],
['alarm','<h2>Her düşmanın ayrı sesi var</h2><p>Nöbetçi yerden gelen tehlike için ayrı, <b>gökten gelen için ayrı</b> bağırır.</p><p>Aile sese göre ne yapacağını bilir ve en yakın deliğe koşar.</p>','a',''],
['oyun','','say','acik'],
['goz','<h2>Gözünün çevresi neden siyah?</h2><p>Siyah tüyler güneşin <b>parıltısını azaltır</b>. Böylece parlak gökyüzünde kartalı seçebilir.</p><p>Toprağı kazarken de gözünü ince bir zarla kapatır.</p>','a',''],
['akrep','<h2>Zehirli akrebi yer</h2><p>Akrebi yakalar, <b>iğnesini koparır</b> ve yer.</p><p>Zehre bir ölçüde dayanıklıdır ama kıskaçlar yine de canını yakar.</p>','a',''],
['okul','<h2>Yavrular akrep dersi alır</h2><p>Büyükler en küçüklere önce <b>ölü akrep</b> getirir.</p><p>Yavru büyüdükçe iğnesi koparılmış canlı akrep verirler. En sonunda sağlam akreple baş etmeyi öğrenir.</p>','a',''],
['yuva','<h2>Evinin 15 kapısı var</h2><p>Yuva, yerin altında <b>iki üç katlı</b> tünellerden oluşur. Dışarısı kavrulurken içerisi serin kalır.</p><p>Çoğu zaman yer sincaplarının kazdığı yuvaya yerleşirler.</p>','a',''],
['gunes','<h2>Sabah karnını güneşe açar</h2><p>Çöl geceleri soğuktur. Mirket sabah ilk iş dışarı çıkıp <b>güneşlenir</b>.</p><p>Karnındaki tüy ince, altındaki deri koyu olduğu için çabuk ısınır.</p>','a',''],
['aile','<h2>Yavruya bütün aile bakar</h2><p>Bir seferde çoğunlukla <b>üç dört yavru</b> doğar.</p><p>Anne yemek ararken ablalar, ağabeyler ve öteki büyükler sırayla yuvada bekler.</p>','a',''],
['uyku','<h2>Gece üst üste uyurlar</h2><p>Bir ailede <b>30’a yakın</b> mirket olabilir.</p><p>Hava soğuyunca birbirlerine sokulup tek bir yumak gibi uyurlar.</p>','a',''],
['sorular','<h2>Merak edilenler</h2><dl><div><dt>Kaç yıl yaşar?</dt><dd>Hayvanat bahçelerinde yaklaşık 10 yıl.</dd></div><div><dt>Kim onu avlar?</dt><dd>En çok kartallar ve çakallar.</dd></div><div><dt>Yılandan kaçar mı?</dt><dd>Hayır. Bütün aile toplanıp yılanın üstüne yürür.</dd></div><div><dt>Su içer mi?</dt><dd>İçmeden de yaşar. Suyunu köklerden ve yabani kavundan alır.</dd></div><div><dt>Aslan Kral’daki Timon mirket mi?</dt><dd>Evet.</dd></div></dl>','u','gece'],
['son','<h2>Evde beslenmez</h2><p>Mirket yabani bir hayvandır ve <b>kalabalık ailesi</b> olmadan yaşayamaz.</p><p>İyi haber de var: Soyu tehlikede değil.</p><div class="ikili"><button data-git="4">Nöbet tut</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','']];
const kos=(a,b,x)=>Math.min(b,Math.max(a,x)),yu=x=>x*x*(3-2*x),kad=(a,b,x)=>yu(kos(0,1,(x-a)/(b-a)));
/* geçiş: beş mirket sırayla dikilir, her biri yeni sayfanın bir şeridini yukarı kaldırır */
const TAU=Math.PI*2,M1=new Image(),M2=new Image();M1.src='mirket/g_m1.webp';M2.src='mirket/g_m2.webp';
const MS=[.10,.30,.0,.36,.18],MF=[1,0,1,1,0],MY=[.92,1.06,1,.9,1.08];
const mh=W=>W*.52,tepeY=(i,e,W,H)=>{const q=kos(0,1,(e-MS[i])/.62),g=q<.42?.36*yu(q/.42):q<.56?.36:.36+.64*yu((q-.56)/.44);return (H+mh(W)*MY[i])*(1-g)};
function kes(z,yeni,e,n,W,H){const s=z.style;s.setProperty('--k','0');if(!yeni)return;if(e>=.985){s.clipPath='none';return}if(e<=.004){s.clipPath='inset(0 0 100% 0)';return}
 let d='';for(let i=0;i<5;i++){const y=Math.max(0,tepeY(i,e,W,H));if(y<H)d+=`M${(i*W/5-.5).toFixed(1)} ${y.toFixed(1)}h${(W/5+1).toFixed(1)}V${H}h${(-W/5-1).toFixed(1)}Z`}
 s.clipPath=d?`path("${d}")`:'inset(0 0 100% 0)'}
const temiz=()=>{};
function ust(c,e,n,W,H){if(e<=.004||e>=.985||!M1.naturalWidth||!M2.naturalWidth)return;
 for(const i of[1,3,0,4,2]){const y=tepeY(i,e,W,H);if(y>H+mh(W)*1.1||y<=-4)continue;const m=MF[i]?M1:M2,h=mh(W)*MY[i],w=h*m.naturalWidth/m.naturalHeight,q=kos(0,1,(e-MS[i])/.62);c.save();c.translate((i+.5)*W/5,y+2);c.rotate(Math.sin(q*13+i)*.035);if(i>2)c.scale(-1,1);c.drawImage(m,-w/2,-h,w,h);c.restore()}}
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
/* ---- nöbet: kartalı görünce alarm ver ---- */
const C=L[OY].m,c2=C.getContext('2d'),KU=new Image(),LE=new Image(),KM=new Image();KU.src='mirket/g_kartal.webp';LE.src='mirket/g_leylek.webp';KM.src='mirket/g_kum.webp';
const YN=$('#yn'),yaz=t=>{$('#ps').textContent=t},ILK=$('#ps').textContent;
let on='',B=null,sira=0,iyi=0,hal=0,sak=0,skz=-9e9,zb=0,ac=null,ara=0;
const ses=(f,n,u,a=.13)=>{try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume?.();for(let i=0;i<n;i++){const t=ac.currentTime+i*u,g=ac.createGain(),o=ac.createOscillator();g.connect(ac.destination);g.gain.setValueAtTime(a,t);g.gain.exponentialRampToValueAtTime(.001,t+u*.8);o.type='triangle';o.frequency.setValueAtTime(f*1.25,t);o.frequency.exponentialRampToValueAtTime(f*.8,t+u*.8);o.connect(g);o.start(t);o.stop(t+u)}}catch(_){}};
/* kuş sırası: leylek, kartal, leylek, kartal, kartal */
const KS=[0,1,0,1,0,0,1,1];
const kus=z=>{B={k:KS[sira%KS.length],z,y:sira%2?-1:1,u:3600-Math.min(3,sira)*250,v:0};sira++};
const saklan=z=>{sak=1;skz=z};
$('#nob').addEventListener('click',()=>{const z=performance.now();if(hal===2||!B||B.v||sak)return;const t=(z-B.z)/B.u;if(t<.06||t>.95)return;ses(1250,4,.09);navigator.vibrate?.([20,30,20]);saklan(z);B.v=z;
 if(B.k){iyi++;B.d=1;if(iyi>=2){hal=2;yaz('Alarmın işe yaradı, kartal iki kez eli boş döndü. Aile sana güveniyor.');YN.hidden=false}else yaz('Kartalı gördün! Herkes yuvaya kaçtı. Nöbete devam et.')}
 else{B.d=0;yaz('O bir leylekti. Herkes boşuna saklandı. Kartalı bekle.')}});
const bas_=()=>{hal=0;B=null;sira=0;iyi=0;sak=0;skz=-9e9;ara=0;YN.hidden=true;yaz(ILK)};YN.addEventListener('click',bas_);
/* mirketler: x, boy, resim, yön */
const MK=[[.19,.215,0,1],[.80,.20,0,-1],[.5,.27,1,1]];
function oyunCiz(z){const W=yol.clientWidth,H=yol.clientHeight,d=Math.min(2,devicePixelRatio||1),w=Math.round(W*d),h=Math.round(H*d);if(![M1,M2,KU,LE,KM].every(m=>m.naturalWidth))return;if(on!==w+'x'+h){on=w+'x'+h;C.width=w;C.height=h}
 const c=c2,y0=H*.45,gor=Math.abs(KB.p-OY)<.02;c.setTransform(d,0,0,d,0,0);c.fillStyle='#ffc9df';c.fillRect(0,0,W,H);
 const kh=W*KM.naturalHeight/KM.naturalWidth;c.drawImage(KM,0,y0-kh*.10,W,kh);
 if(!gor&&B&&!B.v)B=null;if(gor&&!B&&!sak&&hal!==2){if(!ara)ara=z+700;if(z>ara){kus(z);ara=0}}
 /* saklanma */
 const st=z-skz;let g=0;if(sak){g=st<190?yu(kos(0,1,st/190)):st<1700?1:1-yu(kos(0,1,(st-1700)/650));if(st>2350){sak=0;ara=0}}
 MK.forEach((m,i)=>{const im=m[2]?M2:M1,mhh=H*m[1],mw=mhh*im.naturalWidth/im.naturalHeight,x=m[0]*W,y=y0+H*(i<2?.052:.105),rx=mw*.56,ry=rx*.24,gi=kos(0,1,g*1.0);
  c.fillStyle='#3a0d10';c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.fill();c.save();c.beginPath();c.rect(x-W*.5,0,W,y);c.ellipse(x,y,rx,ry,0,0,Math.PI);c.clip();
  c.translate(x,y+ry*.7+mhh*1.08*gi);c.rotate(Math.sin(z/900+i*2)*.014);c.scale(m[3],1);c.drawImage(im,-mw/2,-mhh,mw,mhh);c.restore();
  c.strokeStyle='rgba(120,40,20,.5)';c.lineWidth=3;c.beginPath();c.ellipse(x,y,rx,ry,0,.06,Math.PI-.06);c.stroke()});
 if(B){const t=(z-B.z)/B.u,im=B.k?KU:LE,bw=W*(B.k?.46:.32),bh=bw*im.naturalHeight/im.naturalWidth;let q=t,x,y=H*(.13+.02*Math.sin(t*5)),a=0;x=-bw*.6+(W+bw*1.2)*q;
  /* kartal vurursa dalar, sonra yükselir */
  if(B.k&&(B.v||t>.62)){const b=B.v||B.z+B.u*.62;if(!B.v&&t>.62&&!sak&&!B.kac){B.kac=1;saklan(z);ses(1250,4,.09);yaz('Kartalı kaçırdın ama yan taraftaki nöbetçi gördü. Bir daha dene.')}const p=kos(0,1,(z-b)/1150);y+=Math.sin(p*Math.PI)*H*.27;a=Math.cos(p*Math.PI)*.42*Math.sin(Math.min(1,p*3)*Math.PI/2)*(p<1?1:0)}
  c.save();c.translate(B.y>0?x:W-x,y);c.scale(B.y,1);c.rotate(a);c.scale(1,1-.10*(1+Math.sin(z/150))/2);c.drawImage(im,-bw/2,-bh/2,bw,bh);c.restore();if(t>1.02){B=null;ara=0}}}
hazir=i=>{$('#k').classList.add('ak');L[i].z.classList.add('gor');if(i!==OY&&hal===2)bas_()};
(function don(){ciz();if(Math.abs(KB.p-OY)<1)oyunCiz(performance.now());requestAnimationFrame(don)})();
yol.focus({preventScroll:true});
