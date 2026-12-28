'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Puma başlı kamış tekne (kapak)", "Murray Foubister, Wikimedia Commons, CC BY-SA 2.0"], ["Taquile Adası (yükseklik, oyundaki gökyüzü)", "Unukorno, Wikimedia Commons, CC BY 3.0"], ["Uzaydan Titicaca", "NASA"], ["Uros adası (oyundaki ada da bundan)", "Thomas Quine, Wikimedia Commons, CC BY 2.0"], ["Totora kamışları", "bobistraveling, Wikimedia Commons, CC BY 2.0"], ["Kamış teknede kürek çeken kişi", "Murray Foubister, Wikimedia Commons, CC BY-SA 2.0"], ["Kamış tekneler (oyundaki demetler de bundan)", "Murray Foubister, Wikimedia Commons, CC BY-SA 2.0"], ["Tekne ustası", "Adam Jones from Kelowna, BC, Canada, Wikimedia Commons, CC BY-SA 2.0"], ["Taquile Adası’nda kemer", "Tydence Davis, Wikimedia Commons, CC BY 2.0"], ["Gölde akşam", "Ale RaFlo, Wikimedia Commons, CC BY-SA 4.0"], ["Kıyıdaki tekne", "Thomas Quine, Wikimedia Commons, CC BY 2.0"], ["Gölde gün doğumu", "Diego Delso, Wikimedia Commons, CC BY-SA 4.0"]],OY=4,NOT='Oyundaki ada ve kamış demetleri gerçek fotoğraflardan kesildi. Suyun altı canlandırmadır.';
const S=[
['kapak','<h1 aria-label="Titicaca Gölü"><i>Titicaca</i><i>Gölü</i></h1><div class="onde"></div><div class="alt"><p>Büyük gemilerin yüzebildiği dünyanın en yüksek gölüdür ve üstünde insanların kamıştan yaptığı adalar vardır.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button></div>','x',''],
['yuksek','<h2>Dağın tepesinde bir deniz gibi</h2><p>Göl And Dağları’nda, denizden <b>3.812 metre</b> yukarıda durur. Bu, neredeyse Erciyes’in zirvesi kadar yüksektir.</p><p>Hava orada çok incedir. Yeni gelenler merdiven çıkarken bile nefes nefese kalır.</p>','a',''],
['buyuk','<h2>Van Gölü’nün iki katından büyük</h2><p>Uzaydan çekilen bu fotoğrafta gölün tamamı görünüyor. Uzunluğu <b>190 kilometre</b>, en derin yeri 280 metreden fazla.</p><p>Ortasından bir sınır geçer. Batısı Peru’nun, doğusu Bolivya’nındır.</p>','a',''],
['uros','<h2>Bu ada kamıştan yapıldı</h2><p>Uros halkı önce kamış köklerinden yüzen bloklar bağlar. Üstüne <b>kat kat kamış</b> serer ve evlerini kurar.</p><p>Gölde böyle yüzden fazla ada var. Kazıklara iplerle bağlanırlar, yoksa rüzgâr adayı götürür.</p>','a',''],
['oyun','','golde',''],
['saz','<h2>Tek bitkiyle ev, tekne ve yemek</h2><p>Bu kamışın adı <b>totora</b>. Uroslular onunla ada, ev, yatak ve tekne yapar.</p><p>Sapın beyaz dibini soyup yerler. Tadı hafiftir ve bol suludur.</p>','a',''],
['kadin','<h2>Neden suyun üstüne taşındılar?</h2><p>En yaygın açıklama <b>korunmak.</b> Karadan bir tehlike gelince ipleri çözüp adayı uzağa çekebiliyorlardı.</p><p>Bugün çoğu turistlerle ve balıkçılıkla geçiniyor. Evlerin çatısında güneş panelleri var.</p>','a',''],
['tekne','<h2>Teknelerin neden yüzü var?</h2><p>Büyük kamış teknelerin burnuna çoğu zaman <b>puma başı</b> yapılır. Puma bu dağların en güçlü avcısıdır.</p><p>Eskiden tekneler yalnız kamıştandı. Bugün bazılarının içine daha uzun yüzsün diye boş plastik şişe de konuyor.</p>','a',''],
['erkek','<h2>Bu tekneler okyanusu geçti</h2><p>Norveçli gezgin Thor Heyerdahl 1970’te bir saz tekneyle <b>Atlas Okyanusu’nu</b> aştı. Tekneyi Titicaca’dan gelen ustalar yaptı.</p><p>Bir yıl önceki teknesi yolda dağılmıştı. Titicacalı ustaların teknesi karaya ulaştı.</p>','a',''],
['ada','<h2>Burada örgüyü erkekler örer</h2><p>Taquile Adası’nda erkekler örgü örmeyi <b>küçük yaşta</b> öğrenir. Kadınlar ip eğirir ve kemer dokur.</p><p>Bu el işleri UNESCO’nun dünya kültür mirası listesinde yer alıyor.</p>','a',''],
['alti','<h2>Dibinden altın çıktı</h2><p>Dalgıçlar 2013’te bir kayalığın çevresinde <b>altın süsler</b> ve taştan oyulmuş küçük bir puma buldu.</p><p>Eşyalar yaklaşık 1.200 yıllık. Onları İnkalardan önce burada yaşayan Tiwanaku halkı suya bıraktı.</p>','a',''],
['bugun','<h2>Göl nereye gidiyor?</h2><p>Titicaca’ya 25’ten fazla akarsu girer. Suyun yaklaşık <b>yüzde 90’ı</b> ise güneş ve rüzgâr yüzünden buharlaşıp gider.</p><p>Az yağmur yağınca göl hızla alçalıyor. 2023 ve 2024’te su çok düştü, 2025’te bol yağmurla biraz toparladı.</p>','a',''],
['sorular','<h2>Merak edilenler</h2><dl><div><dt>Suyu tatlı mı?</dt><dd>Tatlı su gölü sayılır ama suyu çok hafif tuzludur.</dd></div><div><dt>Ada ayağının altında oynar mı?</dt><dd>Evet, yürürken yumuşak bir yatak gibi çöker.</dd></div><div><dt>Büyük gemiler oraya nasıl çıktı?</dt><dd>Yavari adlı buharlı gemi Londra’da parça parça yapıldı. Katırlar 2.766 parçayı iki gemi için dağa taşıdı. Yavari 1870’te suya indi.</dd></div><div><dt>Gölün en garip hayvanı ne?</dt><dd>Yalnız bu bölgede yaşayan dev su kurbağası. Kat kat derisiyle suyun içinde nefes alır.</dd></div></dl>','u','sef'],
['bitis','<h2>Ayakta kalmak için her gün yeni kamış</h2><p>Uros adaları kendi hâline bırakılırsa <b>çürüyüp batar.</b> Onları yüzyıllardır suyun üstünde tutan şey insanların emeği.</p><div class="ikili"><button data-git="4">Kamış ser</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','']];
const kos=(a,b,x)=>Math.min(b,Math.max(a,x)),yu=x=>x*x*(3-2*x),kad=(a,b,x)=>yu(kos(0,1,(x-a)/(b-a)));
/* geçiş: kamış demetleri bir soldan bir sağdan serilir, serildikleri yerde yeni sayfa görünür */
const TAU=Math.PI*2,DM=[new Image(),new Image()];DM[0].src='titicaca/sari.avif';DM[1].src='titicaca/kirmizi.avif';
const NS=9,ko=(i,e)=>{const t=kos(0,1,(e-(NS-1-i)/(NS-1)*.52)/.48);return t*t*(3-2*t)};
function kes(z,yeni,e,n,W,H){const s=z.style;s.setProperty('--k','0');if(!yeni)return;const h=H/NS;let p='';for(let i=0;i<NS;i++){const u=ko(i,e),x=u*W*2.3-W*1.15;/* demetin ortası */const g=i%2?W-(x+W*.02):x+W*.02,a=i%2?Math.max(0,g):0,b=i%2?W:Math.min(W,g);if(b>a+.5)p+=`M${a.toFixed(1)} ${(i*h-.6).toFixed(1)}H${b.toFixed(1)}V${((i+1)*h+.6).toFixed(1)}H${a.toFixed(1)}Z`}s.clipPath=e>.999?'none':p?`path("${p}")`:'inset(0 0 100% 0)'}
const temiz=()=>{};
function ust(c,e,n,W,H){if(e<=.002||e>=.998||!DM[0].naturalWidth||!DM[1].naturalWidth)return;const h=H/NS,b=W*1.12;
 for(let i=0;i<NS;i++){const u=ko(i,e);if(u<=0||u>=1)continue;const x=u*W*2.3-W*1.15,m=i%2?W-x:x,y=(i+.5)*h+Math.sin(u*9+i*2)*h*.05;c.save();c.translate(m,y);c.rotate((i%2?-1:1)*.022*Math.sin(u*Math.PI));c.fillStyle='#0006';c.fillRect(-b/2+5,-h*.46,b,h*1.06);c.drawImage(DM[i%4==2?1:0],0,3,1080,164,-b/2,-h*.55,b,h*1.1);
  /* uçlardan taşan saplar */
  for(const yo of[-1,1])for(let q=0;q<13;q++){const v=Math.sin(q*7.3+i*3.1),yy=(-.5+q/12)*h*.98,l=(9+6*v+ (q%3)*5);c.fillStyle=i%4==2?(q%2?'#a8283a':'#7d1826'):(q%2?'#d9a044':'#a9762a');c.fillRect(yo<0?-b/2-l:b/2-2,yy,l+2,h/15)}
  c.restore()}}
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
/* ---- alttaki kamış çürür, üste yenisi serilir ---- */
const C=L[OY].m,c2=C.getContext('2d'),R_={};for(const a of['koy','uzak','sari']){R_[a]=new Image();R_[a].src='titicaca/'+a+'.avif'}
const M=$('#ser'),HD=13;let on='',za=0,no=0,yn=0,cu=0,bt=0,ol=0,yk=0,hz=0,bas=0,to=0;const KT=[],DU=[],KO=[],KB_=[];for(let i=0;i<5;i++)KT.push({s:no++,g:.92+.08*Math.sin(i*5.1),x:Math.sin(i*3.7)*.02,t:1});
const YZ=['Alttaki kamışlar suda çürüyüp kopuyor. Düğmeye bas ve üste yeni kamış ser.','Ada yükseliyor. Alttan kopan her katın yerine yenisi gerek.','Ada çok inceldi! Evler ıslanmadan kamış ser.','Ada kalınlaştı ve sağlamlaştı. Gerçek adaların kalınlığı 2 metreyi geçer.'];
const yaz=i=>{if(i===yn)return;yn=i;$('#as').textContent=YZ[i]};
M.addEventListener('click',()=>{bas=1;if(KT.length+DU.length>17)return;DU.push({s:no++,g:.90+.10*Math.random(),x:(Math.random()-.5)*.05,y:0,v:0,a:(Math.random()-.5)*.35})});
function oyunCiz(z){const W=yol.clientWidth,H=yol.clientHeight,d=Math.min(2,devicePixelRatio||1),w=Math.round(W*d),h=Math.round(H*d);if(!R_.koy.naturalWidth||!R_.uzak.naturalWidth||!R_.sari.naturalWidth)return;if(on!==w+'x'+h){on=w+'x'+h;C.width=w;C.height=h}
 const dt=Math.min(50,z-za||16)/1000;za=z;const c=c2;c.setTransform(d,0,0,d,0,0);
 const kh=Math.min(H*.0235,21),aw=Math.min(W*.86,H*.46),su=H*.335;let n=KT.length;
 /* çürüme yalnız oyun başlayınca */
 if(bas&&!bt){cu+=dt;if(cu>1.75&&n>2){cu=0;const k=KT.shift();KO.push({...k,y:yk+kh*n*.0+(n-1)*kh,vy:8,r:0,vr:(Math.random()-.5)*.5})}n=KT.length}
 if(!bt&&n>=HD){bt=1;yaz(3)}else if(!bt&&bas)yaz(n<4?2:1);
 /* ada suya kalınlığına göre oturur: üst yüzey su çizgisinden bu kadar yukarıda */
 const he=su-kh*(n*.30-1.0)+Math.sin(z*.0013)*2.2;if(!yk)yk=he;hz+=((he-yk)*22-hz*4.2)*dt;yk+=hz*dt;const eg=Math.sin(z*.0009)*.006+(n<4?Math.sin(z*.0021)*.018:0);
 /* gökyüzü ve uzak kıyı */
 const uh=Math.max(su*1.0,W*450/1080),uw=uh*1080/450;c.fillStyle='#8fc0e6';c.fillRect(0,0,W,su);c.drawImage(R_.uzak,(W-uw)*.72,su-uh,uw,uh);
 /* suyun altı */
 let g=c.createLinearGradient(0,su,0,H);g.addColorStop(0,'#1f7f96');g.addColorStop(.16,'#0d5a70');g.addColorStop(.36,'#073d4e');g.addColorStop(.55,'#03222e');c.fillStyle=g;c.fillRect(0,su,W,H-su);
 c.save();c.globalCompositeOperation='lighter';for(let i=0;i<6;i++){const x=W*(i/5*1.2-.1)+Math.sin(z*.0003+i*2)*24;g=c.createLinearGradient(0,su,0,su+H*.27);g.addColorStop(0,'rgba(150,230,230,.13)');g.addColorStop(1,'rgba(150,230,230,0)');c.fillStyle=g;c.beginPath();c.moveTo(x,su);c.lineTo(x+20+i%3*10,su);c.lineTo(x+4+i*6,su+H*.27);c.lineTo(x-60+i*6,su+H*.27);c.fill()}c.restore();
 /* kopup batan katlar */
 const kat=(k,x,y,b,ro)=>{const l=aw*k.g;c.save();c.translate(x+k.x*aw,y);if(ro)c.rotate(ro);const sx=(k.s*173)%360;c.drawImage(R_.sari,sx,4,700,162,-l/2,0,l,kh*1.12);if(b>0){c.fillStyle=`rgba(4,34,40,${b})`;c.fillRect(-l/2,0,l,kh*1.12)}
  c.fillStyle=b>.4?'#2c4a3c':'#c08a36';for(const yo of[-1,1])for(let q=0;q<4;q++)c.fillRect(yo<0?-l/2-4-((k.s*7+q*5)%9):l/2-1,q*kh*.27+1,5+((k.s*7+q*5)%9),kh*.17);c.restore()};
 for(let i=KO.length;i--;){const k=KO[i];k.vy+=26*dt;k.y+=k.vy*dt;k.r+=k.vr*dt;k.t-=dt*.42;if(k.t<=0){KO.splice(i,1);continue}c.globalAlpha=kos(0,1,k.t*1.6);kat(k,W/2+Math.sin(k.y*.03)*6,k.y,.72,k.r);if(Math.random()<.25)KB_.push({x:W/2+(Math.random()-.5)*aw*.8,y:k.y,r:1+Math.random()*2.4})}c.globalAlpha=1;
 /* ada */
 c.save();c.translate(W/2,yk);c.rotate(eg);for(let i=0;i<n;i++){const der=n-1-i,y=der*kh,k=KT[i];kat(k,0,y,kos(0,.78,(y+yk-su)/(kh*11)+(i===0&&bas&&!bt?cu/1.75*.35:0)),i===0&&bas&&!bt?Math.sin(z*.01)*.006*cu:0)}
 const kw=aw*1.02,kk=kw/R_.koy.naturalWidth,ky=R_.koy.naturalHeight*kk;c.drawImage(R_.koy,-kw/2,-ky+kh*1.15,kw,ky);c.restore();
 /* düşen yeni demet */
 for(let i=DU.length;i--;){const k=DU[i];k.v+=1500*dt;k.y+=k.v*dt;const hy=yk-kh*.4;if(k.y>=hy){DU.splice(i,1);KT.push(k);hz+=26;to=1;continue}kat(k,W/2,k.y,0,k.a*(1-k.y/hz>0?1-k.y/hy:0))}
 /* su yüzeyi */
 c.save();c.globalAlpha=.62;g=c.createLinearGradient(0,su-3,0,su+10);g.addColorStop(0,'#c8f2f400');g.addColorStop(.3,'#c8f2f4');g.addColorStop(1,'#1f7f9600');c.fillStyle=g;c.beginPath();c.moveTo(0,su+10);for(let x=0;x<=W;x+=8)c.lineTo(x,su-2+Math.sin(x*.045+z*.002)*1.8+Math.sin(x*.11-z*.0014)*1.1);c.lineTo(W,su+10);c.fill();c.restore();
 c.strokeStyle='#d8f6f666';c.lineWidth=1;for(let i=KB_.length;i--;){const b=KB_[i];b.y-=(26+b.r*9)*dt;b.x+=Math.sin(b.y*.08)*.3;if(b.y<su+4||KB_.length>70){KB_.splice(i,1);continue}c.beginPath();c.arc(b.x,b.y,b.r,0,7);c.stroke()}
 /* kalınlık ölçüsü */
 const mx=W*.045,my=su+kh*.2;c.fillStyle='#ffffff2e';c.fillRect(mx,my,5,kh*HD*.92);c.fillStyle=n<4?'#ff8a70':'#f7da7a';c.fillRect(mx,my,5,kh*Math.min(HD,n)*.92)}
hazir=i=>{$('#k').classList.add('ak');L[i].z.classList.add('gor')};
(function don(){ciz();if(Math.abs(KB.p-OY)<1)oyunCiz(performance.now());requestAnimationFrame(don)})();
yol.focus({preventScroll:true});
