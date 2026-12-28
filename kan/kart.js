'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Kan Şelalesi (kapak)", "National Science Foundation/Peter Rejcek, Wikimedia Commons, kamu malı"], ["Buz mağarasında Taylor ve Wright, 1911", "Herbert Ponting, Wikimedia Commons, kamu malı"], ["Taylor Buzulu’nun buz duvarı (oyunda)", "Warren B. Hamilton, Wikimedia Commons, kamu malı"], ["Kızıl suyun yakından görünüşü", "Peter Rejcek, NSF, Wikimedia Commons, kamu malı"], ["Şelaleye havadan bakış", "US Embassy New Zealand, Wikimedia Commons, kamu malı"], ["Buzulun üstü", "U.S. Department of State from United States, Wikimedia Commons, kamu malı"], ["Buzulun önünde iki kişi", "Mike Martoccia from Boise, United States, Wikimedia Commons, CC BY-SA 2.0"], ["Araştırmacılar şelalenin dibinde", "Peter Rejcek, NSF, Wikimedia Commons, kamu malı"], ["Jüpiter’in uydusu Europa", "NASA/JPL-Caltech/SETI Institute, NASA"], ["Taylor Vadisi", "Peter Rejcek, NSF, Wikimedia Commons, kamu malı"], ["Helikopter", "Jill Mikucki/University of Tennessee Knoxville, Wikimedia Commons, CC BY 2.0"], ["Şelalenin karşısında kamp", "Mike Martoccia, Wikimedia Commons, CC BY-SA 2.0"]],OY=2,NOT='Oyundaki buz duvarı gerçek fotoğraf. Akan su çizim, gerçekte renk çok daha yavaş değişir.';
const S=[
['kapak','<h1><span>Kan</span><span>Şelalesi</span></h1><div class="alt"><p>Antarktika’daki bu buzuldan kan kırmızısı su akar.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button></div>','x',''],
['berg','<h2>Onu 1911’de bir jeolog buldu</h2><p><b>Griffith Taylor</b> Antarktika’da bugün kendi adını taşıyan vadiyi geziyordu. Bembeyaz buzun üstünde kıpkırmızı bir leke gördü.</p><p>Rengi kırmızı yosunların verdiği sanıldı. Bu yanlıştı. Yukarıda buzun içinde duran iki kişiden biri Taylor.</p>','a',''],
['oyun','','catla',''],
['yakin','<h2>Akan şey kan değil, paslı su</h2><p>Buzun altındaki suda çok fazla <b>demir</b> var. Su dışarı çıkınca demir havayla buluşur ve paslanır.</p><p>Bahçede unutulan bir çivi neden kızarıyorsa bu buz da o yüzden kızarıyor.</p>','a',''],
['hava','<h2>Buzun altında eski bir deniz saklı</h2><p>Milyonlarca yıl önce deniz bu vadiye kadar geliyordu. Deniz çekilince geride tuzlu su kaldı ve <b>buzul onun üstünü kapattı</b>.</p><p>Bilim insanlarına göre bu su en az 1,5 milyon yıldır gün ışığı görmedi.</p>','a',''],
['buzul','<h2>Su 400 metre buzun altından geliyor</h2><p>Kaynağı şelaleden <b>kilometrelerce uzakta</b>. Ne kadar büyük olduğunu hâlâ kimse bilmiyor.</p><p>Araştırmacılar buzun içini radarla taradı ve suyun izlediği gizli yolu buldu.</p>','a',''],
['buz','<h2>Eksi 7 derecede bile donmuyor</h2><p>Çünkü bu su <b>denizden 2-3 kat daha tuzlu</b>. Kışın yollara tuz dökülmesinin nedeni de budur. Tuzlu su çok daha zor donar.</p>','a',''],
['insan','<h2>Karanlıkta yaşayan canlılar var</h2><p>Suda <b>en az 17 çeşit mikrop</b> bulundu. Hiç güneş görmüyorlar ve neredeyse hiç oksijenleri yok.</p><p>Yaşamak için sudaki demiri ve kükürtlü tuzları kullanıyorlar.</p>','a',''],
['europa','<h2>Uzayda yaşam arayanlar burayı inceliyor</h2><p>Bu kızıl çizgiler Jüpiter’in uydusu <b>Europa’nın buzunda</b>. Onun da buzunun altında tuzlu bir okyanus olduğu düşünülüyor.</p><p>Antarktika’da buzun altında yaşam varsa orada da olabilir mi? Bunu henüz bilmiyoruz.</p>','a',''],
['vadi','<h2>Çevresi buzlu değil, çöl gibi</h2><p>Şelale, Antarktika’nın <b>Kuru Vadiler</b> denen yerinde. Burası dünyanın en kurak yerlerinden biri.</p><p>Dağlar buzun yolunu keser, sert rüzgâr da yağan karı süpürür. Geriye çıplak toprak kalır.</p>','a',''],
['heli','<h2>Oraya helikopterle gidiliyor</h2><p>Bilim insanları en yakın büyük üsten kalkıp <b>yaklaşık 45 dakika</b> uçuyor.</p><p>Şelale koruma altında. İzinsiz girmek yasak.</p>','a',''],
['sorular','<h2>Merak edilenler</h2><dl><div><dt>Sürekli akıyor mu?</dt><dd>Hayır. Arada bir akıyor, sonra yine duruyor.</dd></div><div><dt>Çıkarken de kırmızı mı?</dt><dd>Hayır. Buzdan berrak çıkıyor, havada kızarıyor.</dd></div><div><dt>İçilir mi?</dt><dd>İçilmez. Deniz suyundan bile çok daha tuzlu.</dd></div><div><dt>Sırrı ne zaman çözüldü?</dt><dd>Demirin payı uzun süredir biliniyordu. Rengi asıl verenin, kandaki alyuvarlardan bile 100 kat küçük demir kürecikler olduğu 2023’te duyuruldu.</dd></div></dl>','u','kizil'],
['bitis','<h2>Buzun altında daha neler var?</h2><p>Antarktika’da buzul altından gelen suyun <b>yüzeye çıktığı bilinen tek yer burası</b>. Gerisi kilometrelerce buzun altında bekliyor.</p><div class="ikili"><button data-git="2">Buzu çatlat</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','']];
const kos=(a,b,x)=>Math.min(b,Math.max(a,x)),yu=x=>x*x*(3-2*x),kad=(a,b,x)=>yu(kos(0,1,(x-a)/(b-a)));
/* geçiş: ekran kenardan donar, sonra üstüne düşen tuz buzu delik delik eritir */
const TAU=Math.PI*2,BW_=156,BH_=337,GUR=new Float32Array(BW_*BH_),DON=new Float32Array(BW_*BH_),ERI=new Float32Array(BW_*BH_),MSK=document.createElement('canvas'),ORT=document.createElement('canvas'),BUZ=new Image();BUZ.src='kan/buzdoku.avif';MSK.width=BW_;MSK.height=BH_;const mc=MSK.getContext('2d'),mi=mc.createImageData(BW_,BH_),oc=ORT.getContext('2d');let TUZ=[];
{let r=11;const rs=()=>(r=(r*16807)%2147483647)/2147483647,izg=(n,m)=>{const g=Array.from({length:(n+1)*(m+1)},rs);return(u,v)=>{const x=u*n,y=v*m,i=Math.min(n-1,x|0),j=Math.min(m-1,y|0),a=yu(x-i),b=yu(y-j),q=j*(n+1)+i;return(g[q]*(1-a)+g[q+1]*a)*(1-b)+(g[q+n+1]*(1-a)+g[q+n+2]*a)*b}},A=izg(5,11),B=izg(13,28),C=izg(34,74);
 for(let i=0;i<26;i++)TUZ.push([(i%4+.5+(rs()-.5)*.8)/4,((i/4|0)+.5+(rs()-.5)*.8)/6.6,.10*rs()+(i*7%26)/26*.42]);
 for(let y=0;y<BH_;y++)for(let x=0;x<BW_;x++){const k=y*BW_+x,u=x/BW_,v=y/BH_,g=A(u,v)*.5+B(u,v)*.32+C(u,v)*.18;GUR[k]=g;/* tüy gibi donma: kenardan içeri */
  const ke=Math.min(u,1-u)*1.0,kv=Math.min(v,1-v)*1.7;DON[k]=kos(0,1,Math.min(ke,kv)*1.35+(g-.5)*.75+Math.abs(Math.sin((u*3+v*7+g*3)*9))*.07+.05);
  let m=9;for(const t of TUZ){const dx=u-t[0],dy=(v-t[1])*2.163,d=Math.hypot(dx,dy)*(1+(g-.5)*1.1);m=Math.min(m,t[2]*.9+d*1.9)}ERI[k]=m}
 let a=0;for(const q of ERI)a=Math.max(a,q);for(let i=0;i<ERI.length;i++)ERI[i]/=a}
function kes(z,yeni,e){z.style.setProperty('--k','0');if(!yeni)return;z.style.clipPath=e>=.5?'none':'inset(0 0 100% 0)'}
const temiz=()=>{};
function ust(c,e,n,W,H){if(e<=.004||e>=.996)return;const D=mi.data,don=e<.5,p=don?kad(0,.46,e)*1.16:kad(.52,1,e)*1.12;
 for(let i=0,k=0;i<GUR.length;i++,k+=4){let a,ke=0;if(don){a=(p-DON[i])*7;a=a<0?0:a>1?1:a}else{const q=ERI[i]-p;a=q*16;a=a<0?0:a>1?1:a;/* eriyen kenar kızarır */if(p>.01&&q>.012&&q<.062)ke=1-Math.abs(q-.037)/.025;if(ke<0)ke=0}
  D[k]=150-20*ke;D[k+1]=14;D[k+2]=18;D[k+3]=don?a*255:a*255;KEN[i]=ke}
 mc.putImageData(mi,0,0);if(ORT.width!==Math.round(W)){ORT.width=Math.round(W);ORT.height=Math.round(H)}
 oc.globalCompositeOperation='source-over';oc.clearRect(0,0,W,H);oc.imageSmoothingEnabled=true;oc.imageSmoothingQuality='high';oc.drawImage(MSK,0,0,W,H);oc.globalCompositeOperation='source-in';if(BUZ.naturalWidth){const s=Math.max(W/BUZ.naturalWidth,H/BUZ.naturalHeight);oc.drawImage(BUZ,(W-BUZ.naturalWidth*s)/2,0,BUZ.naturalWidth*s,BUZ.naturalHeight*s)}else{oc.fillStyle='#dcebf2';oc.fillRect(0,0,W,H)}
 c.save();if(!don){c.shadowColor='#0b1c2688';c.shadowBlur=16;c.shadowOffsetY=6}c.drawImage(ORT,0,0,W,H);c.restore();
 if(!don){for(let i=0,k=0;i<GUR.length;i++,k+=4){D[k]=158;D[k+1]=16;D[k+2]=20;D[k+3]=KEN[i]*KEN[i]*215}mc.putImageData(mi,0,0);c.drawImage(MSK,0,0,W,H)}
 /* tuz taneleri */
 for(const[i,t]of TUZ.entries()){const z=.40+t[2]*.55*.9,d=kos(0,1,(e-z+.11)/.11),s=kos(0,1,(e-z)/.09);if(d<=0||s>=1)continue;const x=t[0]*W,y=t[1]*H-(1-d*d)*H*.45,b=(5+(i%4)*1.6)*(1-s);for(let j=0;j<5;j++){const a=j*2.4+i,rr=(j?b*1.5:0),X=x+Math.cos(a)*rr,Y=y+Math.sin(a)*rr;c.save();c.translate(X,Y);c.rotate(a+d*4);c.fillStyle='#1d3a4a55';c.fillRect(-b/2+1.5,-b/2+2.5,b,b);c.fillStyle='#fff';c.fillRect(-b/2,-b/2,b,b);c.fillStyle='#b9d3df';c.fillRect(0,-b/2,b/2,b);c.restore()}}}
const KEN=new Float32Array(BW_*BH_);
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
/* ---- buzu çatlat, su aksın ve kızarsın ---- */
const C=L[OY].m,c2=C.getContext('2d'),DV=new Image();DV.src='kan/duvar.avif';
const CA=$('#ca'),yaz=t=>{$('#ps').textContent=t},SOZ=['Bak, su berrak çıktı. Havaya değdikçe kızarıyor.','Buzun içinde ne kadar demir varsa su o kadar kızarır. Bir çatlak daha aç.','İşte Kan Şelalesi böyle oluşuyor. İçindeki demir havada paslanıyor.'];
const DIP=.555;let on='',cat=[],bas=0;const TR=document.createElement('canvas'),tc=TR.getContext('2d');
let tohum=5;const rs=()=>(tohum=(tohum*16807)%2147483647)/2147483647;
CA.addEventListener('click',e=>{const b=CA.getBoundingClientRect();let x=e.clientX?(e.clientX-b.left)/b.width:.5,y=e.clientX?(e.clientY-b.top)/b.height:.3;x=kos(.1,.9,x);y=kos(.08,.8,y);const Y=y*DIP*.98;if(cat.length>=9)cat.shift();
 const kol=[];for(let j=0;j<3;j++){let a=[-2.3,-.75,1.5][j]+(rs()-.5)*.7,px=0,py=0,p=[[0,0]];for(let q=0;q<6;q++){a+=(rs()-.5)*1.1;const u=.012+rs()*.016;px+=Math.cos(a)*u;py+=Math.sin(a)*u;p.push([px,py])}kol.push(p)}
 const ak=[],n=20;for(let j=0;j<n;j++){const p=[],o=(j+.5)/n-.5;let xx=x+o*.055+(rs()-.5)*.010,yy=Y+.012*Math.sin(j*1.7),yon=0;const son_=DIP-.012+rs()*.045,ac=o*.0026+(rs()-.5)*.0008;while(yy<son_){p.push([xx,yy]);yy+=.007;yon=yon*.86+(rs()-.5)*.0022;xx+=yon+ac}if(p.length<3)continue;ak.push({p,hiz:(.07+rs()*.13)*(1-Math.abs(o)*.6),kal:.007+rs()*rs()*.030,gec:.2+rs()*.7+Math.abs(o)*1.3,ton:rs()*.42-.12,o_:.35+rs()*.45})}
 cat.push({x,y:Y,z:performance.now(),kol,ak});yaz(SOZ[Math.min(2,cat.length-1)]);$('#ye').hidden=cat.length<3});
$('#ye').addEventListener('click',()=>{cat=[];$('#ye').hidden=true;yaz(ILK)});const ILK=$('#ps').textContent;
/* su rengi: yaşa göre berraktan pas kırmızısına */
const RNK=[[0,205,232,240,.45],[.22,232,196,150,.55],[.5,214,96,36,.80],[1,140,14,16,.93]],reng=t=>{t=kos(0,1,t);let i=0;while(RNK[i+1][0]<t)i++;const a=RNK[i],b=RNK[i+1],k=(t-a[0])/(b[0]-a[0]);return a.map((v,j)=>v+(b[j]-v)*k).slice(1)};
function oyunCiz(z){const W=yol.clientWidth,H=yol.clientHeight,d=Math.min(2,devicePixelRatio||1),w=Math.round(W*d),h=Math.round(H*d);if(!DV.naturalWidth)return;if(on!==w+'x'+h){on=w+'x'+h;C.width=w;C.height=h;TR.width=w>>1;TR.height=h>>1}
 const c=c2,s=Math.max(W/DV.naturalWidth,H/DV.naturalHeight),X=(W-DV.naturalWidth*s)/2;c.setTransform(d,0,0,d,0,0);c.drawImage(DV,X,0,DV.naturalWidth*s,DV.naturalHeight*s);
 tc.setTransform(d/2,0,0,d/2,0,0);tc.clearRect(0,0,W,H);tc.lineCap=tc.lineJoin='round';
 for(const k of cat){const t=(z-k.z)/1000;for(const a of k.ak){const y=a.p.length,uz=(t-a.gec)*a.hiz*1.25/.007;if(uz<=1)continue;const n=Math.min(y-1,uz);
   /* gövde: parça parça, renk yaşa göre */
   for(let i=0;i<n;i+=2){const i2=Math.min(y-1,i+2.6),p=a.p[i],q=a.p[Math.min(y-1,Math.ceil(i2))],yas=(t-a.gec-i*.007/(a.hiz*1.25)*.35)/5.2,[r,g,b,o]=reng(yas*.8+i/y*.12-a.ton*Math.min(1,t/4)),uc=kos(0,1,(n-i)/5),ka=a.kal*W*(.55+.75*Math.min(1,t/6))*(.45+.55*uc)*(1+.25*Math.sin(i*.55+a.kal*900));tc.strokeStyle=`rgba(${r|0},${g|0},${b|0},${o*a.o_*(.4+.6*uc)*Math.min(1,.05+i/9)})`;tc.lineWidth=Math.max(1,ka);tc.beginPath();tc.moveTo(p[0]*W,p[1]*H);tc.lineTo(q[0]*W,q[1]*H);tc.stroke()}
   /* baş damla */
   if(n<y-1){const p=a.p[n|0],[r,g,b]=reng((t-a.gec)*.10);tc.fillStyle=`rgba(${r|0},${g|0},${b|0},.9)`;tc.beginPath();tc.ellipse(p[0]*W,p[1]*H,a.kal*W*.55,a.kal*W*.85,0,0,TAU);tc.fill()}
   /* yerde birikinti */
   else{const son_=a.p[y-1],v=kos(0,1,(uz-y)/420),[r,g,b]=reng(.35+v);const R=W*(.03+.13*Math.sqrt(v)),g2=tc.createRadialGradient(0,0,0,0,0,R);g2.addColorStop(0,`rgba(${r|0},${g|0},${b|0},.16)`);g2.addColorStop(.7,`rgba(${r|0},${g|0},${b|0},.12)`);g2.addColorStop(1,`rgba(${r|0},${g|0},${b|0},0)`);tc.save();tc.translate(son_[0]*W,son_[1]*H+R*.16);tc.scale(1,.30);tc.fillStyle=g2;tc.beginPath();tc.arc(0,0,R,0,TAU);tc.fill();tc.restore()}}}
 /* buzun dokusu suyun altından görünsün */
 c.save();c.globalCompositeOperation='multiply';c.drawImage(TR,0,0,W,H);c.globalCompositeOperation='source-over';c.globalAlpha=.22;c.drawImage(TR,0,0,W,H);c.restore();
 /* ıslak parıltı */
 for(const k of cat){const t=(z-k.z)/1000;c.save();c.globalAlpha=.22;for(const a of k.ak){const n=Math.min(a.p.length-1,(t-a.gec)*a.hiz*1.25/.007);if(n<4)continue;c.strokeStyle='#fff';c.lineWidth=1.1;const f=(t*9+a.kal*3000)%14;c.beginPath();for(let i=f|0;i<n-2;i+=14){const p=a.p[i],q=a.p[Math.min(a.p.length-1,i+3)],o=-a.kal*W*.22;c.moveTo(p[0]*W+o,p[1]*H);c.lineTo(q[0]*W+o,q[1]*H)}c.stroke()}c.restore();
  /* çatlak */
  const u=kos(0,1,t/.22);c.save();c.translate(k.x*W,k.y*H);for(const[o,ren,kl]of[[1.6,'#ffffffcc',2.2],[0,'#12303fe6',2.6]]){c.strokeStyle=ren;c.lineCap='round';for(const p of k.kol){for(let i=0;i<p.length-1&&i<u*6;i++){c.lineWidth=kl*(1-i/7)+.4;c.beginPath();c.moveTo(p[i][0]*W*1.5+o,p[i][1]*W*1.5+o);c.lineTo(p[i+1][0]*W*1.5+o,p[i+1][1]*W*1.5+o);c.stroke()}}}
  if(t<.5){c.fillStyle=`rgba(255,255,255,${1-t*2})`;for(let i=0;i<14;i++){const a=i*2.4,r=W*(.02+.16*Math.sqrt(t))*(.5+(i%5)/6);c.fillRect(Math.cos(a)*r,Math.sin(a)*r+t*t*160,3,3)}}c.restore()}
 /* ilk ipucu */
 if(!cat.length){const q=(z/1500)%1;c.strokeStyle=`rgba(168,18,28,${(1-q)*.9})`;c.lineWidth=3;c.beginPath();c.arc(W*.5,H*.24,12+q*34,0,TAU);c.stroke();c.fillStyle='#a8121c';c.beginPath();c.arc(W*.5,H*.24,7,0,TAU);c.fill()}}
hazir=i=>{$('#k').classList.add('ak');L[i].z.classList.add('gor')};
(function don(){ciz();if(Math.abs(KB.p-OY)<1)oyunCiz(performance.now());requestAnimationFrame(don)})();
yol.focus({preventScroll:true});
