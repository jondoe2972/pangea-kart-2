'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Karpuz dilimleri (kapak, oyundaki dilim ve çekirdek)", "Harsha K R, Wikimedia Commons, CC BY-SA 2.0"], ["Çöldeki acı karpuz", "Mitch Van Dyke, iNaturalist, CC BY 4.0"], ["Beyaz etli yabani karpuz", "Simon Tonge, iNaturalist, CC0"], ["Stanchi’nin tablosu", "Giovanni Stanchi Dei Fiori, Wikimedia Commons, kamu malı"], ["Kesilmiş karpuz (geçişteki et de bundan)", "Santhoshkumares1971, Wikimedia Commons, CC BY-SA 4.0"], ["Kare karpuz", "Flickr user laughlin from Tokyo, Japan, Wikimedia Commons, CC BY 2.0"], ["Karpuz tezgâhı", "Mishra12krati, Wikimedia Commons, CC BY-SA 4.0"], ["Yarım karpuz", "MBargo, Wikimedia Commons, CC0"], ["Dalında karpuz", "Karen Eichholz, iNaturalist, CC BY 4.0"], ["Sarı karpuz", "Steven Pavlov, Wikimedia Commons, CC BY-SA 3.0"], ["Karpuz tarlası", "Asturio Cantabrio, Wikimedia Commons, CC BY-SA 4.0"], ["Oyundaki tarla", "Yuriy Kvach, Wikimedia Commons, CC BY-SA 4.0"]],OY=6,NOT='Oyundaki dilim, çekirdek ve tarla gerçek fotoğraflardan kesildi. Geçişteki karpuz eti de gerçek fotoğraf.';
const S=[
['kapak','<h1 aria-label="Karpuz"><i style="--i:0">K</i><i style="--i:1">a</i><i style="--i:2">r</i><i style="--i:3">p</i><i style="--i:4">u</i><i style="--i:5">z</i></h1><div class="onde"></div><div class="alt"><p>Yabani hâli acı olan ve insanların binlerce yılda tatlılaştırdığı, neredeyse tamamı su olan yaz meyvesidir.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button></div>','x',''],
['aci','<h2>İlk yenen yeri çekirdeğiydi</h2><p>Libya’da bir kaya sığınağında <b>6.000 yıllık</b> karpuz çekirdekleri bulundu. Üstlerinde insan dişi izleri vardı.</p><p>O zamanki karpuzun içi büyük ihtimalle çok acıydı. İnsanlar etini atıp çekirdeğini yiyordu. Çöldeki bu akrabası hâlâ acıdır.</p>','a',''],
['beyaz','<h2>İçi kırmızı değil, beyazdı</h2><p>Bugünkü karpuza en yakın yabani tür <b>Sudan’da</b> yetişir. İçi beyazdır ve acı değildir.</p><p>Mısır’da 4.300 yıllık bir mezarın duvarında karpuza benzeyen çizgili bir meyve var. Belki o günlerde tatlı türleri çoktan yeniyordu.</p>','a',''],
['tablo','<h2>400 yıl önce böyle görünüyordu</h2><p>Bu tabloyu İtalyan ressam Stanchi 1600’lerde yaptı. Kesik karpuzun içinde <b>beyaz bölmeler</b> ve az kırmızı et var.</p><p>Bazı uzmanlar bunun eski bir tür, bazıları ise iyi olgunlaşmamış bir karpuz olduğunu düşünüyor.</p>','a',''],
['kirmizi','<h2>Kırmızı rengi nereden geliyor?</h2><p>Karpuzu kırmızı yapan madde <b>likopen</b>. Domatesi kırmızı yapan da odur.</p><p>Çiftçiler yüzyıllarca en tatlı ve en kırmızı olanların çekirdeğini ekti. Şeker ve renk böylece birlikte arttı.</p>','a',''],
['kup','<h2>Japonya’da karpuz kare olur</h2><p>Karpuz küçükken <b>şeffaf bir kutuya</b> konur. Büyüdükçe kutuyu doldurur ve köşeli kalır.</p><p>Fikir buzdolabına kolay sığsın diye çıktı. Bugün süs olarak satılıyor, çünkü olgunlaşmadan kesiliyor ve tadı iyi olmuyor.</p>','a',''],
['oyun','','tuku',''],
['sec','<h2>İyi karpuz nasıl seçilir?</h2><p>Altındaki lekeye bak. Karpuzun yere değdiği yer <b>krem sarısı</b> olmalı. Beyazsa erken toplanmıştır.</p><p>Aynı boydaki iki karpuzdan ağır olanı seç. Ağır olan daha suludur.</p>','a',''],
['su','<h2>Yüzde 92’si su</h2><p>Beş kiloluk bir karpuzun <b>4,5 kilosu</b> sudur. Bu yüzden sıcakta bu kadar iyi gelir.</p><p>Güney Afrika’daki Kalahari Çölü’nde yabani karpuz hem insanlar hem hayvanlar için su kaynağıdır.</p>','a',''],
['aile','<h2>Kabağın ve salatalığın akrabası</h2><p>Karpuz yerde sürünen uzun bir dalda büyür. <b>Kabak, kavun ve salatalık</b> ile aynı ailedendir.</p><p>Çiçeğini arılar dolaşmazsa meyve tutmaz. Ekimden hasada kadar yaklaşık üç ay geçer.</p>','a',''],
['cekirdeksiz','<h2>Çekirdeksiz olan nasıl ekiliyor?</h2><p>İki farklı karpuz birbiriyle eşleştirilir. Ondan çıkan tohum büyür ama <b>kendi çekirdeğini yapamaz.</b> Bu yüzden tohumu her yıl yeniden üretilir.</p><p>İçi sarı, turuncu ve beyaz olan karpuzlar da var. Fotoğraftaki sarı karpuz boyalı değil.</p>','a',''],
['cin','<h2>Türkiye karpuzda ilk üçte</h2><p>Dünyadaki karpuzun yarısından fazlası <b>Çin’de</b> yetişir. 2024’te ikinci Hindistan, üçüncü Türkiye oldu.</p><p>Türkiye’de en çok Adana üretir. Diyarbakır ise dev karpuzlarıyla ünlüdür.</p>','a',''],
['sorular','<h2>Merak edilenler</h2><dl><div><dt>Çekirdeğini yutarsam ne olur?</dt><dd>Bir şey olmaz. Karnında karpuz büyümez.</dd></div><div><dt>Beyaz çekirdekler ne?</dt><dd>Gelişmemiş, yumuşak çekirdeklerdir. Rahatça yenir.</dd></div><div><dt>Kabuğu yenir mi?</dt><dd>Evet. Beyaz kısmından reçel ve turşu yapılır.</dd></div><div><dt>En ağırı kaç kiloydu?</dt><dd>2013’te ABD’de tartılan bir karpuz 159 kilo geldi.</dd></div><div><dt>Meyve mi, sebze mi?</dt><dd>Bitki bilimine göre meyvedir, hatta kalın kabuklu bir tür üzümsü meyvedir.</dd></div></dl>','u','sef'],
['bitis','<h2>Her dilimde 6.000 yıl var</h2><p>Acı bir çöl meyvesini tatlıya çeviren şey, en iyi karpuzun <b>çekirdeğini saklayan</b> sayısız çiftçiydi.</p><div class="ikili"><button data-git="6">Çekirdek at</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','']];
const kos=(a,b,x)=>Math.min(b,Math.max(a,x)),yu=x=>x*x*(3-2*x),kad=(a,b,x)=>yu(kos(0,1,(x-a)/(b-a)));
/* geçiş: sayfa karpuz dilimi gibi ısırıla ısırıla biter */
const TAU=Math.PI*2,ET=new Image(),CK=new Image();ET.src='karpuz/et.webp';CK.src='karpuz/cekirdek.webp';
/* her ısırık: orta (x,y), yarıçap, an; kenarında diş izleri */
const IS_=[[.12,1.02,.36,.02],[.62,1.04,.40,.10],[1.02,.86,.34,.19],[.30,.78,.38,.27],[.74,.66,.36,.36],[.04,.56,.34,.44],[.44,.47,.37,.52],[.98,.42,.36,.59],[.16,.27,.38,.66],[.62,.20,.40,.73],[1.02,.08,.36,.80],[.22,-.02,.42,.86]];
const dis=(k,e,W,H)=>{const u=kos(0,1,(e-k[3])/.075);if(u<=0)return null;const r=k[2]*W*(.62+.38*yu(u))*1.04,x=k[0]*W,y=k[1]*H,L=[];const n=11;for(let i=0;i<n;i++){const a=i/n*TAU+k[0]*5;L.push([x+Math.cos(a)*r,y+Math.sin(a)*r,r*.30])}return{x,y,r,L}};
const yol_=(D,ek)=>{let p='';for(const d of D){const c=(x,y,r)=>{p+=`M${(x-r).toFixed(1)} ${y.toFixed(1)}a${r.toFixed(1)} ${r.toFixed(1)} 0 1 0 ${(2*r).toFixed(1)} 0a${r.toFixed(1)} ${r.toFixed(1)} 0 1 0 ${(-2*r).toFixed(1)} 0Z`};c(d.x,d.y,d.r+ek);for(const q of d.L)c(q[0],q[1],q[2]+ek)}return p};
const DL=(e,W,H)=>IS_.map(k=>dis(k,e,W,H)).filter(Boolean);
function kes(z,yeni,e,n,W,H){const s=z.style;s.setProperty('--k','0');if(!yeni)return;const D=e>.002?DL(e,W,H):[];s.clipPath=e>.985?'none':D.length?`path("${yol_(D,0)}")`:'inset(0 0 100% 0)'}
const temiz=()=>{};let DS=null;
function ust(c,e,n,W,H){if(e<=.002||e>=.985||!ET.naturalWidth)return;if(!DS){DS=c.createPattern(ET,'repeat')}const D=DL(e,W,H);if(!D.length)return;
 /* ısırık kenarında karpuzun eti görünür */
 c.save();c.shadowColor='#0007';c.fillStyle=DS;c.fill(new Path2D(yol_(D,13)));c.restore();c.save();c.globalCompositeOperation='destination-out';c.fill(new Path2D(yol_(D,0)));c.restore();
 c.save();c.globalCompositeOperation='source-atop';c.fillStyle='#ffffff1c';c.fill(new Path2D(yol_(D,5)));c.restore();
 /* her ısırıktan bir iki çekirdek düşer */
 if(CK.naturalWidth)IS_.forEach((k,i)=>{for(let q=0;q<2;q++){const u=(e-k[3]-.03)/.34;if(u<=0||u>=1)continue;const s=Math.sin(i*7.7+q*4.1),x=k[0]*W+s*W*.16+s*u*W*.22,y=k[1]*H-Math.sin(u*2.2)*H*.09+u*u*H*.95,b=W*.052;c.save();c.translate(x,y);c.rotate(s*9*u+q);c.drawImage(CK,-b/2,-b*.37,b,b*.73);c.restore()}})}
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
/* ---- çekirdek atma ---- */
const C=L[OY].m,c2=C.getContext('2d'),R_={};for(const a of['tarla','dilim','cekirdek']){R_[a]=new Image();R_[a].src='karpuz/'+a+'.webp'}
const M=$('#tu'),RK=22.91;let on='',za=0,ba=0,gu=0,uc=null,ka=0,eni=0,son_=0,sil=0;const IZ=[];
const sy=x=>x.toFixed(2).replace('.',','),yaz=t=>{$('#ts').textContent=t};
const bas=ev=>{if(uc&&!uc.dur)return;ba=performance.now();uc=null;ka=0;IZ.length=0;try{M.setPointerCapture(ev.pointerId)}catch(e){}},bir=()=>{if(!ba)return;const m=2.2+Math.pow(gu,1.5)*22.4;ba=0;sil=1;uc={m,t:0,T:.95+m*.052,h:.9+m*.16,dur:0};yaz('Çekirdek havada…')};
M.addEventListener('pointerdown',bas);M.addEventListener('pointerup',bir);M.addEventListener('pointercancel',()=>{ba=0;gu=0});M.addEventListener('contextmenu',e=>e.preventDefault());
M.addEventListener('keydown',e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat){bas(e);e.preventDefault()}});M.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter')bir()});
const bitti=m=>{const y=m>eni;eni=Math.max(eni,m);yaz(m>RK?`${sy(m)} metre! Rekoru geçtin. Gerçek rekor 1995’ten beri kırılmadı.`:m>16?`${sy(m)} metre, çok iyi! Rekora ${sy(RK-m)} metre kaldı.`:`${sy(m)} metre gitti.${y&&eni>m?'':' İbre tam tepedeyken bırakmayı dene.'}`)};
function oyunCiz(z){const W=yol.clientWidth,H=yol.clientHeight,d=Math.min(2,devicePixelRatio||1),w=Math.round(W*d),h=Math.round(H*d);if(!R_.tarla.naturalWidth||!R_.dilim.naturalWidth||!R_.cekirdek.naturalWidth)return;if(on!==w+'x'+h){on=w+'x'+h;C.width=w;C.height=h}
 const dt=Math.min(50,z-za||16)/1000;za=z;const c=c2;c.setTransform(d,0,0,d,0,0);const pm=W*.105,yr=H*.53,ax=W*.30,ay=H*.375;
 if(ba){const t=(z-ba)/1000,q=(t*.62)%2;gu=q<1?Math.pow(q,1.15):Math.pow(2-q,1.15)}
 let sx=ax,sy_=ay,ro=0;if(uc){uc.t+=dt;const u=kos(0,1,uc.t/uc.T),X=uc.m*pm;let x=X*u,y=ay+(yr-ay)*u*u-Math.sin(u*Math.PI)*Math.min(H*.27,uc.h*pm*.55);if(u>=1){const v=kos(0,1,(uc.t-uc.T)/.55);y=yr-Math.abs(Math.sin(v*Math.PI*2))*H*.018*(1-v);if(!uc.dur&&v>=1){uc.dur=1;bitti(uc.m)}}sx=ax+x;sy_=y;ro=u*uc.m*1.7;if(u<1)IZ.push([sx,sy_]);const he=Math.max(0,sx-W*.55);ka+=(he-ka)*Math.min(1,dt*7)}
 /* tarla: aynalı döşeme, yavaş kayar */
 const th=H*.56,tw=th*1900/969,o=ka*.8,i0=Math.floor(o/tw);for(let i=i0;i*tw-o<W;i++){c.save();c.translate(i*tw-o,0);if(i&1){c.translate(tw,0);c.scale(-1,1)}c.drawImage(R_.tarla,0,0,tw+1,th);c.restore()}
 let g=c.createLinearGradient(0,H*.50,0,H*.585);g.addColorStop(0,'#a0102600');g.addColorStop(1,'#a01026');c.fillStyle=g;c.fillRect(0,H*.50,W,H*.09);c.fillStyle='#a01026';c.fillRect(0,H*.56,W,H*.44);
 /* metre çubukları */
 c.textAlign='center';for(let m=5;m<=30;m+=5){const x=ax+m*pm-ka;if(x<-40||x>W+40)continue;c.fillStyle='#fff';c.fillRect(x-2,yr-H*.075,4,H*.08);c.font='700 17px "DynaPuff"';c.lineWidth=5;c.strokeStyle='#1c3a12b0';c.lineJoin='round';c.strokeText(m+' m',x,yr-H*.085);c.fillText(m+' m',x,yr-H*.085)}
 {const x=ax+RK*pm-ka;if(x>-90&&x<W+90){const b=Math.sin(z*.004)*4;c.fillStyle='#fff';c.fillRect(x-2.5,yr-H*.19,5,H*.195);c.fillStyle='#c4142f';c.beginPath();c.moveTo(x+2,yr-H*.19);c.lineTo(x+74,yr-H*.178+b);c.lineTo(x+66,yr-H*.160+b);c.lineTo(x+74,yr-H*.142+b);c.lineTo(x+2,yr-H*.145);c.fill();c.fillStyle='#fff';c.font='700 14px "DynaPuff"';c.textAlign='left';c.fillText('Rekor',x+13,yr-H*.160+b)}}
 if(uc){for(const m of[eni]){if(!m||m===uc.m)break;const x=ax+m*pm-ka;c.fillStyle='#dbf7a6';c.beginPath();c.arc(x,yr+4,4,0,7);c.fill()}}
 /* dilim ve çekirdek */
 const dw=Math.min(W*.47,H*.23),dh=dw*552/420,gk=ba?Math.sin(z*.05)*gu*2.2:0,ge=uc&&uc.t<.25?Math.sin(uc.t/.25*Math.PI)*.10:0;c.save();c.translate(ax-W*.045-ka,ay+dh*.38);c.rotate(-.10-gu*.10*(ba?1:0)+ge);c.scale(1+(ba?gu*.05:0),1-(ba?gu*.07:0));c.drawImage(R_.dilim,-dw*.55+gk,-dh*.78,dw,dh);c.restore();
 c.fillStyle='#ffffff';for(let i=0;i<IZ.length;i+=3){c.globalAlpha=.16+.5*i/IZ.length;c.beginPath();c.arc(IZ[i][0]-ka,IZ[i][1],1.9,0,7);c.fill()}c.globalAlpha=1;
 const cb=W*.072;if(uc){c.fillStyle='#0004';c.beginPath();c.ellipse(sx-ka,yr+6,cb*.4,3,0,0,7);c.fill();c.save();c.translate(sx-ka,sy_);c.rotate(ro);c.drawImage(R_.cekirdek,-cb/2,-cb*.37,cb,cb*.73);c.restore();if(sy_<20){c.fillStyle='#fff';c.beginPath();c.moveTo(sx-ka,10);c.lineTo(sx-ka-8,24);c.lineTo(sx-ka+8,24);c.fill()}}
 /* güç ibresi: yarım ay */
 if(ba||(!uc&&!sil)){const x=W*.74,y=H*.40,r=Math.min(W*.17,H*.08),q=ba?gu:.5+.5*Math.sin(z*.0016);c.lineCap='butt';c.lineWidth=r*.34;for(let i=0;i<12;i++){const a=Math.PI*(1+i/12),t=i/11;c.strokeStyle=t<.5?'#f6fbe9':t<.86?'#dbf7a6':'#c4142f';c.beginPath();c.arc(x,y,r,a+.02,a+Math.PI/12-.02);c.stroke()}const a=Math.PI*(1+q);c.strokeStyle='#22330f';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*r*1.08,y+Math.sin(a)*r*1.08);c.stroke();c.fillStyle='#22330f';c.beginPath();c.arc(x,y,8,0,7);c.fill()}
 else if(uc){c.textAlign='center';const m=uc.dur?uc.m:kos(0,uc.m,(sx-ax)/pm);c.font=`700 ${Math.round(Math.min(W*.115,H*.055))}px "DynaPuff"`;c.lineWidth=8;c.lineJoin='round';c.strokeStyle='#12331999';c.fillStyle='#fff';const t=sy(m)+' m';c.strokeText(t,W*.42,H*.075);c.fillText(t,W*.42,H*.075)}}
hazir=i=>{$('#k').classList.add('ak');L[i].z.classList.add('gor')};
(function don(){ciz();if(Math.abs(KB.p-OY)<1)oyunCiz(performance.now());requestAnimationFrame(don)})();
yol.focus({preventScroll:true});
