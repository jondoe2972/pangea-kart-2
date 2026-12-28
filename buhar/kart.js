'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Buharlı lokomotif (kapak)", "Villy Fink Isaksen, Wikimedia Commons, CC BY-SA 3.0"], ["Eski maden kazanı", "Andy Dingley, Wikimedia Commons, CC BY-SA 3.0"], ["Heron’un topu, benzetme", "Gts-tg, Wikimedia Commons, CC BY-SA 4.0"], ["Newcomen makinesi modeli", "Kinkreet, Wikimedia Commons, CC BY-SA 3.0"], ["James Watt", "Henry Howard, Wikimedia Commons, kamu malı"], ["Rocket’ın tekerleği (ocak sayfası)", "Oxyman, Wikimedia Commons, CC BY 2.5"], ["Boulton ve Watt makinesinin dişlisi", "Andy Mabbett, Wikimedia Commons, CC BY-SA 4.0"], ["Old Bess", "geni, Wikimedia Commons, CC BY-SA 4.0"], ["Rocket", "Oxyman, Wikimedia Commons, CC BY 2.5"], ["Mallard", "BWard 1997, Wikimedia Commons, CC BY 3.0"], ["Santral türbini", "Siemens Pressebild, http://www.siemens.com, Wikimedia Commons, CC BY-SA 3.0"], ["Lokomotif tekerlekleri", "Petar Milošević, Wikimedia Commons, CC BY-SA 3.0"], ["Puffing Billy", "Les Chatfield from Brighton, England, Wikimedia Commons, CC BY 2.0"]],OY=5,NOT='';
const S=[
['kapak','<h1 aria-label="Buhar Makinesi"><span class="tam"><i></i><i></i><i></i><img src="buhar/g_harf.avif" alt=""><img src="buhar/g_mak.avif" alt=""></span></h1><div class="alt"><p>Kaynayan suyun gücüyle fabrikalar çalıştı, trenler yürüdü.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button></div>','x',''],
['kazan','<h2>Bir bardak sudan 1.600 bardak buhar</h2><p>Su kaynayıp buhara dönünce yaklaşık <b>1.600 kat</b> fazla yer kaplar. Kapalı kazanda sıkışır ve önüne ne gelirse iter.</p><p>Çaydanlığın kapağını tıkırdatan güç, <b>treni yürüten</b> güçle aynı.</p>','a',''],
['heron','<h2>2.000 yıl önce oyuncaktı</h2><p>İskenderiyeli Heron’un anlattığı top, içine dolan buhar iki borudan fışkırınca <b>kendi kendine dönüyordu</b>.</p><p>Gören şaşırdı ama kimse onu bir işe koşmadı. Buharın çalışmaya başlaması için <b>1.600 yıldan fazla</b> geçti.</p>','a',''],
['newc','<h2>İlk işi maden kurutmaktı</h2><p>Kömür madenlerini su basıyordu. Thomas Newcomen 1712’de o suyu <b>dışarı çeken</b> bir makine kurdu.</p><p>Fakat her harekette aynı silindiri ısıtıp soğutuyordu. Yaktığı kömürün <b>çoğu boşa</b> gidiyordu.</p>','a',''],
['watt','<h2>James Watt onu icat etmedi</h2><p>Eline tamir için bir Newcomen modeli geçti ve ısının nerede kaybolduğunu gördü. Çözüm 1765’te <b>parkta yürürken</b> aklına geldi.</p><p>Buharı ayrı bir kapta soğuttu. Aynı iş için gereken kömür <b>dörtte bire</b> indi.</p>','a',''],
['oyun','','say','ocak'],
['disli','<h2>Beygir gücü bir satış numarasıydı</h2><p>Watt, işini atlarla gören müşterilere makine satmak istiyordu. Bir atın ne kadar iş yaptığını ölçtü ve “bu makine <b>şu kadar atın</b> yerini tutar” dedi.</p><p>Arabalarda hâlâ kullanıyoruz. Ampuldeki “watt” da <b>onun soyadı</b>.</p>','a',''],
['bess','<h2>71 yıl boyunca çalıştı</h2><p>Bu makineye “İhtiyar Bess” diyorlardı. <b>1777’de</b> çalışmaya başladı, 1848’de durdu.</p><p>Böyle makineler yayılınca fabrikaların akarsu kenarında olması gerekmedi. Sanayi <b>şehirlere</b> taşındı.</p>','a',''],
['rocket','<h2>Yarışı kazanan lokomotif</h2><p>1829’da İngiltere’de lokomotifler yarıştı. <b>Rocket</b> kazandı ve saatte 48 kilometreye kadar çıkabildi.</p><p>O güne dek karada en hızlı yolculuk <b>at sırtındaydı</b>. Bir yıl sonra Liverpool ile Manchester arasında tren çalışıyordu.</p>','a',''],
['mallard','<h2>Saatte 203 kilometre</h2><p>Mallard bu hıza 1938’de ulaştı. Buharlı trenlerin rekoru <b>hâlâ onda</b>.</p><p>Zorlanan bir parçası aşırı ısındığı için o gün yolu bitiremedi ve tamire gitti.</p>','a',''],
['turbin','<h2>Lambanı hâlâ buhar yakıyor</h2><p>Kömür, doğal gaz ve nükleer santrallerin çoğu aynı işi yapar: <b>su kaynatır</b>. Çıkan buhar bu dev pervaneyi döndürür.</p><p>Dünyadaki elektriğin <b>çoğu</b> böyle üretiliyor.</p>','a',''],
['sorular','<h2>Merak edilenler</h2><dl><div><dt>Kim icat etti?</dt><dd>Tek kişi değil. Heron, Savery, Newcomen ve Watt birer adım ekledi.</dd></div><div><dt>Kazanı patlar mıydı?</dt><dd>Evet, eskiden sık olurdu. Fazla buharı dışarı atan kapak bu yüzden var.</dd></div><div><dt>Bacadan çıkan duman mı, buhar mı?</dt><dd>İkisi birden. Siyahı kömür dumanı, beyazı su.</dd></div><div><dt>Neden bırakıldı?</dt><dd>Dizel ve elektrikli trenler daha az bakım istiyor.</dd></div></dl>','u',''],
['son','<h2>En yaşlı lokomotifle göz göze</h2><p>Adı <b>Puffing Billy</b>. 1813-1814’te yapıldı ve bugüne kalan en eski buharlı lokomotif o.</p><p>Bir insanın yürüyüşünden biraz hızlı gidiyordu. Ondan sonra dünya <b>bir daha yavaşlamadı</b>.</p><div class="ikili"><button data-git="5">Kazanı yeniden yak</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','']];
const kos=(a,b,x)=>Math.min(b,Math.max(a,x)),yu=x=>x*x*(3-2*x),kad=(a,b,x)=>yu(kos(0,1,(x-a)/(b-a)));
/* geçiş: piston iki vuruşta aşağıdan yukarı iter */
const TAU=Math.PI*2,PH=74;
const pis=(e,H)=>{const t=kos(0,1,e/.97),a=kad(0,.46,t)*.56-kad(.44,.58,t)*.05+kad(.55,1,t)*.49;return H+PH-a*(H+PH*2+10)};
function kes(z,yeni,e,n,W,H){const s=z.style;s.setProperty('--k','0');if(!yeni)return;if(e>=.985){s.clipPath='none';return}s.clipPath=`inset(${kos(0,H,pis(e,H)+PH*.5).toFixed(1)}px 0 0 0)`}
const temiz=()=>{};
const PF=new Image();PF.src='buhar/g_puf.avif';
function ust(c,e,n,W,H){if(e<=.004||e>=.985)return;const y=pis(e,H),m=(a,b,r)=>{const g=c.createLinearGradient(a,0,b,0);r.forEach((q,i)=>g.addColorStop(i/(r.length-1),q));return g};c.save();
 /* kol */const kw=W*.13,kx=W/2-kw/2;c.fillStyle='rgba(6,16,26,.35)';c.fillRect(kx+5,-10,kw+4,y+10);c.fillStyle=m(kx,kx+kw,['#3c4851','#cfd9df','#ffffff','#8c99a2','#2b353d']);c.fillRect(kx,-10,kw,y+12);
 c.fillStyle=m(kx-22,kx+kw+22,['#4d3312','#d9a24c','#ffe6a8','#b67a2c','#45290c']);c.fillRect(kx-22,y-22,kw+44,24);
 /* baş */c.fillStyle='rgba(6,16,26,.4)';c.fillRect(0,y+PH,W,9);c.fillStyle=m(0,W,['#1f282f','#7c8a94','#e6edf1','#aab6be','#5c6972','#161d23']);c.fillRect(0,y,W,PH);c.fillStyle='rgba(255,255,255,.55)';c.fillRect(0,y,W,2);
 for(let i=0;i<3;i++){const a=y+14+i*18;c.fillStyle=m(0,W,['#5a3a12','#d9a24c','#ffeab4','#c98d3a','#4a2c0c']);c.fillRect(0,a,W,8);c.fillStyle='rgba(10,20,30,.55)';c.fillRect(0,a+8,W,3)}
 for(let i=0;i<5;i++){c.fillStyle='#2a343c';c.beginPath();c.arc(W*(.1+.2*i),y-1,0,0,TAU);c.fill()}
 /* kenardan kaçan buhar */if(PF.naturalWidth){const g=Math.sin(e*Math.PI);for(let i=0;i<7;i++){const f=(e*5.5+i*.37)%1,b=W*(.16+.42*f),sg=i%2?1:-1,x=W/2+sg*W*(.52-.04*(i%3)),yy=y+PH*.6+(i-3)*16+f*60;c.globalAlpha=.85*(1-f)*Math.min(1,g*2.2);c.drawImage(PF,x-b/2-sg*f*30,yy-b/2,b,b)}}c.restore()}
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
/* ---- ocak: kömür at, basıncı sarı bölgede tut, tekerlek dönsün ---- */
const C=L[OY].m,c2=C.getContext('2d'),R_=ad=>{const i=new Image();i.src='buhar/'+ad+'.avif';return i},BG=R_('oyun'),TK=R_('g_tek');
const YN=$('#yn'),yaz=t=>{$('#ps').innerHTML=t},ILK=$('#ps').textContent,A0=.62,A1=.86,HEDEF=8000;
let ts=0,P_=0,ib=0,aci=0,sure=0,bit=0,basl=0,alev=0,puf=[],kiv=[],pat=0,durum='',yol_=0;
const soyle=(d,t)=>{if(durum!==d){durum=d;yaz(t)}};
const bas_=()=>{P_=0;sure=0;bit=0;basl=0;alev=0;puf=[];kiv=[];pat=0;durum='';YN.hidden=true;yaz(ILK)};
const at=()=>{const z=performance.now();if(bit||z-pat<900)return;basl=1;P_+=.088;alev=1;navigator.vibrate?.(9);for(let j=0;j<14;j++)kiv.push([540+(Math.random()-.5)*420,2040,(Math.random()-.5)*260,-240-Math.random()*520,z])};
let by_=null;$('#adm').addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button)return;by_=[e.clientX,e.clientY]});$('#adm').addEventListener('pointerup',e=>{if(by_&&Math.hypot(e.clientX-by_[0],e.clientY-by_[1])<14)at();by_=null});$('#adm').addEventListener('pointercancel',()=>{by_=null});$('#adm').addEventListener('keydown',e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();e.stopPropagation();at()}});YN.addEventListener('click',bas_);
const GX=540,GY=900,GR=176,ac_=p=>Math.PI*(.80+1.40*p);
function oyunCiz(z){const W=yol.clientWidth,H=yol.clientHeight,d=Math.min(2,devicePixelRatio||1),w=Math.round(W*d),h=Math.round(H*d);if(!BG.naturalWidth||!TK.naturalWidth)return;const dt=Math.min(50,z-ts);ts=z;if(C.width!==w||C.height!==h){C.width=w;C.height=h}
 const yes=P_>=A0&&P_<=A1;
 if(!bit){P_=Math.max(0,P_-dt*(.000125+.00007*P_));if(yes)sure+=dt;if(P_>=1){pat=z;P_=.40;navigator.vibrate?.([50,40,90]);soyle('pat','<b>Fazla geldi!</b> Emniyet kapağı açıldı ve buhar kaçtı. Daha yavaş at.');for(let j=0;j<16;j++)puf.push([GX+(Math.random()-.5)*120,GY-150,(Math.random()-.5)*700,-300-Math.random()*500,z+j*16,1.5+Math.random()*1.6])}
  else if(basl&&z-pat>1800){if(yes)soyle('iyi','<b>Tam böyle.</b> İbreyi sarı bölgede tut.');else if(P_>A1)soyle('cok','Basınç çok yükseldi. <b>Biraz bekle.</b>');else soyle('az','Buhar az. <b>Kömür at.</b>')}
  if(sure>=HEDEF){bit=1;durum='';yaz('<b>Treni sen yürüttün.</b> Ateşçiler bunu yolculuk boyunca, saatlerce ve kürekle yapardı.');YN.hidden=false}}
 else P_+=(.74+Math.sin(z/700)*.02-P_)*.04;
 ib+=(P_-ib)*.16;const hiz=kos(0,60,ib/.74*48);aci+=dt*hiz*.00016;yol_+=dt*hiz*.028;alev*=Math.exp(-dt/420);
 const c=c2,k=Math.max(W/1080,H/2340);c.setTransform(d*k,0,0,d*k,d*(W-1080*k)/2,d*(H-2340*k)/2);c.drawImage(BG,0,0);
 /* ateş */const ti=.25+.55*ib+.5*alev,g0=c.createRadialGradient(540,2260,40,540,2260,760);g0.addColorStop(0,`rgba(255,196,96,${Math.min(.95,ti)})`);g0.addColorStop(.35,`rgba(236,104,34,${.6*Math.min(1,ti)})`);g0.addColorStop(1,'rgba(160,50,16,0)');c.fillStyle=g0;c.fillRect(0,1480,1080,860);
 /* ray */const RY=1972;c.fillStyle='#1b2530';c.fillRect(0,RY+26,1080,70);for(let i=-1;i<9;i++){const x=((i*150-yol_*4.4)%1350+1350)%1350-135;c.fillStyle='#3a2c22';c.fillRect(x,RY+30,92,54);c.fillStyle='#59442f';c.fillRect(x,RY+30,92,8)}c.fillStyle='#8f9ca6';c.fillRect(0,RY,1080,26);c.fillStyle='#e8eef2';c.fillRect(0,RY,1080,5);c.fillStyle='#46525c';c.fillRect(0,RY+20,1080,6);
 /* tekerlek */const R=398,TY=RY-R+4,tt=Math.min(1,hiz/48);c.save();c.translate(540,TY+(hiz>2?Math.sin(z/45)*1.6*tt:0));c.fillStyle='rgba(6,14,22,.55)';c.beginPath();c.arc(0,0,R-6,0,TAU);c.fill();c.save();c.rotate(aci);c.drawImage(TK,-R*1.045,-R*1.045,R*2.09,R*2.09);c.restore();
 /* kol */const px=Math.cos(aci+Math.PI*1.03)*R*.32,py=Math.sin(aci+Math.PI*1.03)*R*.32,sx=720+px*.9;c.lineCap='round';c.lineWidth=40;c.strokeStyle='#28323a';c.beginPath();c.moveTo(px,py);c.lineTo(sx,-30);c.stroke();c.lineWidth=28;c.strokeStyle='#a9b6bf';c.stroke();c.lineWidth=7;c.strokeStyle='#eef4f7';c.beginPath();c.moveTo(px,py-7);c.lineTo(sx,-37);c.stroke();c.fillStyle='#28323a';c.beginPath();c.arc(px,py,40,0,TAU);c.fill();c.fillStyle='#d9a24c';c.beginPath();c.arc(px,py,27,0,TAU);c.fill();c.fillStyle='#ffe9b4';c.beginPath();c.arc(px-7,py-8,9,0,TAU);c.fill();c.restore();
 /* tekerlek her yarım turda bir buhar atar */const y2=Math.floor(aci/Math.PI);if(y2!==oyunCiz.y){oyunCiz.y=y2;if(hiz>3)puf.push([1010,TY+150,-260-160*Math.random(),-60,z,1.5])}
 /* gösterge */c.save();c.translate(GX,GY);c.fillStyle='rgba(6,14,22,.45)';c.beginPath();c.arc(0,12,GR+34,0,TAU);c.fill();let g=c.createLinearGradient(-GR,-GR,GR,GR);g.addColorStop(0,'#ffe9b4');g.addColorStop(.45,'#c98d3a');g.addColorStop(1,'#6a4214');c.fillStyle=g;c.beginPath();c.arc(0,0,GR+28,0,TAU);c.fill();c.fillStyle='#f4f7f8';c.beginPath();c.arc(0,0,GR+6,0,TAU);c.fill();
 c.lineCap='butt';c.lineWidth=36;c.strokeStyle='#cdd7de';c.beginPath();c.arc(0,0,GR-30,ac_(0),ac_(1));c.stroke();c.strokeStyle='#f2b32a';c.beginPath();c.arc(0,0,GR-30,ac_(A0),ac_(A1));c.stroke();c.strokeStyle='#c4281c';c.beginPath();c.arc(0,0,GR-30,ac_(A1+.05),ac_(1.03));c.stroke();c.strokeStyle='#26384a';for(let i=0;i<=10;i++){const a=ac_(i/10),u=i%5?14:24;c.lineWidth=i%5?3:6;c.beginPath();c.moveTo(Math.cos(a)*(GR-6),Math.sin(a)*(GR-6));c.lineTo(Math.cos(a)*(GR-6-u),Math.sin(a)*(GR-6-u));c.stroke()}
 c.save();c.rotate(ac_(Math.min(1.02,ib))+(ib>.02?Math.sin(z/37)*.008:0));c.fillStyle='#1b2c3c';c.beginPath();c.moveTo(-34,-9);c.lineTo(GR-22,-2);c.lineTo(GR-22,2);c.lineTo(-34,9);c.fill();c.restore();c.fillStyle='#c98d3a';c.beginPath();c.arc(0,0,19,0,TAU);c.fill();
 c.textAlign='center';c.fillStyle='#1b2c3c';c.font='400 58px "Ultra",serif';c.fillText(Math.round(hiz),0,104);c.font='700 25px "Archivo",sans-serif';c.fillText('km/saat',0,138);
 /* tamamlanan süre */c.lineWidth=12;c.lineCap='round';if(sure>60){c.strokeStyle='#fff';c.beginPath();c.arc(0,0,GR+46,-Math.PI/2,-Math.PI/2+TAU*Math.min(1,sure/HEDEF));c.stroke()}c.restore();
 kiv=kiv.filter(q=>z-q[4]<800);for(const q of kiv){const t=(z-q[4])/1000;c.fillStyle=`rgba(255,${210-t*120|0},110,${1-t/.8})`;c.beginPath();c.arc(q[0]+q[2]*t,q[1]+q[3]*t+520*t*t,5,0,TAU);c.fill()}
 puf=puf.filter(q=>z-q[4]<1700);if(PF.naturalWidth)for(const q of puf){const t=(z-q[4])/1700;if(t<0)continue;const b=(150+420*t)*q[5]*.62,v=1-(1-t)*(1-t);c.globalAlpha=.85*(1-t)*Math.min(1,t*9);c.drawImage(PF,q[0]+q[2]*v*.8-b/2,q[1]+q[3]*v*.8-b/2,b,b)}c.globalAlpha=1;
 if(!basl){const t=(z%1200)/1200;c.strokeStyle=`rgba(255,210,127,${1-t})`;c.lineWidth=7;c.beginPath();c.arc(540,2130,40+70*t,0,TAU);c.stroke();c.fillStyle='#ffd27f';c.beginPath();c.arc(540,2130,34,0,TAU);c.fill()}}
hazir=i=>{$('#k').classList.add('ak');L[i].z.classList.add('gor');if(i!==OY&&(basl||bit))bas_()};
(function don(){ciz();if(Math.abs(KB.p-OY)<1)oyunCiz(performance.now());requestAnimationFrame(don)})();
yol.focus({preventScroll:true});
