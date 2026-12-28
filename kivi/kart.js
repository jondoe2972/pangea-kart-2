'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Kahverengi kivi (kapak)", "Tomáš Divilek, Wikimedia Commons, CC BY-SA 4.0"], ["Gagasıyla arayan kivi", "Genevieve Early, iNaturalist, CC BY 4.0"], ["Kırmızı ışıkta kivi", "Tyler McBeth, iNaturalist, CC0"], ["Yürüyen kivi (oyunda da)", "Genevieve Early, iNaturalist, CC BY 4.0"], ["Kivi ve başka kuşların yumurtaları, 1852", "Joseph Wolf, Wikimedia Commons, kamu malı"], ["Kivi yuvası", "Saryu Mae 前 朝琉, iNaturalist, CC BY 4.0"], ["Kontrol için tutulan kivi", "Henry Hart, iNaturalist, CC0"], ["Kivi tüyü", "Kelvin Perrie, iNaturalist, CC BY 4.0"], ["Elde tutulan yavru kivi", "Kelvin Perrie, iNaturalist, CC BY 4.0"], ["Beyaz kivi", "Michal Klajban, Wikimedia Commons, CC BY-SA 4.0"], ["Karda kivi izleri", "hjcjim, iNaturalist, CC BY 4.0"]],OY=3,NOT='Oyundaki kivi gerçek fotoğraf, karnındaki yumurta çizim. Boyu, yetişkin bir kahverengi kivi ve yaklaşık 12-13 santimlik yumurtasına göre ayarlandı.';
const S=[
['kapak','<h1><span>Kivi</span><span>Kuşu</span></h1><div class="alt"><p>Bu kuş uçamaz, iyi göremez ve yemeğini koklayarak bulur.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button></div>','x',''],
['burun','<h2>Burun delikleri gagasının ucunda</h2><p>Dünyada böyle olan <b>tek kuş</b> kivi. Gagasını toprağa sokuyor ve solucanın kokusunu alıyor.</p><p>Gaganın ucu toprağın altındaki kıpırtıyı da hissediyor. Solucan, böcek ve düşmüş meyve yiyor.</p>','a',''],
['gece','<h2>Yalnız gece ortaya çıkıyor</h2><p>Gözleri çok zayıf. Doğada <b>kör olduğu hâlde</b> sağlıklı yaşayan kiviler bile bulundu.</p><p>Onu görmeye gidenler, kuşu daha az rahatsız etmek için kırmızı ışık kullanıyor.</p>','a',''],
['oyun','','yum',''],
['plaka','<h2>Devekuşunu bile geçiyor</h2><p>Devekuşunun yumurtası kendi ağırlığının yalnız yüzde 2’si. <b>Kivininki yüzde 20’si.</b></p><p>1852’de çizilen bu resimde arkadaki dev yumurta kivinin. Öndekiler başka kuşların.</p>','a',''],
['delik','<h2>Yumurtanın üstünde baba yatıyor</h2><p>Kahverengi kivilerde anne yumurtlayıp gidiyor. Yuva böyle bir çukurun içinde, <b>kuluçka işi babanın</b>.</p><p>Çiftler çoğu zaman ömür boyu birlikte kalıyor.</p>','a',''],
['yavru','<h2>Yavruyu kimse beslemiyor</h2><p>Yumurtadan <b>tüyleri tamam</b> çıkıyor. İlk günlerde karnındaki yumurta sarısıyla doyuyor.</p><p>Beş günlükken yuvadan çıkıp kendi yemeğini aramaya başlıyor.</p>','a',''],
['tuy','<h2>Tüyü kıla benziyor</h2><p>Uçmadığı için tüyleri sert ve düzgün değil, <b>yumuşak ve saçaklı</b>. Kuyruğu yok.</p><p>Kanadı var ama o kadar küçük ki tüylerin arasında görünmüyor.</p>','a',''],
['yan','<h2>Sevimli görünür ama tekme atar</h2><p>Bölgesine gireni kovalıyor, <b>keskin pençeleriyle</b> vuruyor. Araştırmacıların Pete adını taktığı bir kivi, gelenin bacağına vurup kaçmasıyla ünlü.</p><p>Korkunca bir insan kadar hızlı koşuyor.</p>','a',''],
['insan','<h2>En büyük düşmanı sonradan geldi</h2><p>Kivi, yerde avlanan memelilerin olmadığı bir ülkede yaşıyordu. İnsanlar kakım ve köpek getirince savunmasız kaldı.</p><p>Koruma olmayan yerlerde <b>10 yavrudan yalnız 1’i</b> altı ayını doldurabiliyor.</p>','a',''],
['beyaz','<h2>Bembeyaz olanı da var</h2><p>Çok nadir de olsa <b>beyaz tüylü kiviler</b> doğuyor. Bu fotoğraf Yeni Zelanda’daki bir koruma merkezinde çekildi.</p><p>Tüyü beyaz, ama yine normal bir kivi.</p>','a',''],
['sorular','<h2>Merak edilenler</h2><dl><div><dt>Meyveyle ne ilgisi var?</dt><dd>Meyvenin adı kuştan sonra geldi. Yeni Zelandalı bir şirket ona 1959’da “kivi” dedi. Eski adı Çin bektaşi üzümüydü.</dd></div><div><dt>Adı nereden geliyor?</dt><dd>Büyük olasılıkla kendi sesinden. Geceleri “ki\u2011vi” diye öter.</dd></div><div><dt>Nerede yaşıyor?</dt><dd>Doğada yalnız Yeni Zelanda’da.</dd></div><div><dt>Kaç yıl yaşıyor?</dt><dd>25 ile 50 yıl arasında.</dd></div></dl>','u','cekirdek'],
['iz','<h2>Korununca geri geliyor</h2><p>Avcı hayvanların kontrol edildiği yerlerde kiviler çoğalıyor. Coromandel bölgesinde sayıları <b>her on yılda ikiye katlanıyor</b>.</p><div class="ikili"><button data-git="3">Yumurtayı tahmin et</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','']];
const kos=(a,b,x)=>Math.min(b,Math.max(a,x)),yu=x=>x*x*(3-2*x),kad=(a,b,x)=>yu(kos(0,1,(x-a)/(b-a)));
/* geçiş: ışık söner, kırmızı el feneri karanlıkta arar, bulunca büyür */
const TAU=Math.PI*2;
const fen=(e,W,H)=>{const a=kad(.16,.72,e),b=kad(.68,1,e),s=(1-b);return{x:W*(.5+.34*Math.sin(a*8.2+.6)*s*(1-a*.55)),y:H*(.86-.52*a+.05*Math.sin(a*13)*s),r:Math.max(0,(W*.27*kad(.14,.26,e)+W*.012*Math.sin(e*60)*s)*(1+.25*a)+Math.hypot(W,H)*1.02*b*b),b}};
function kes(z,yeni,e,n,W,H){const s=z.style;s.setProperty('--k','0');if(!yeni)return;if(e>=.99){s.clipPath='none';return}const f=fen(e,W,H);s.clipPath=f.r<1?'inset(0 0 100% 0)':`circle(${f.r.toFixed(1)}px at ${f.x.toFixed(1)}px ${f.y.toFixed(1)}px)`}
const temiz=()=>{};
function ust(c,e,n,W,H){if(e<=.004||e>=.99)return;const k=kad(0,.2,e)*.985,f=fen(e,W,H);
 if(f.r<2){c.fillStyle=`rgba(5,3,3,${k})`;c.fillRect(0,0,W,H);return}
 /* dışarısı karanlık, kenarı yumuşak */
 c.save();c.beginPath();c.rect(0,0,W,H);c.arc(f.x,f.y,f.r,0,TAU,true);c.fillStyle=`rgba(5,3,3,${k})`;c.fill();c.restore();
 const al=1-f.b,g=c.createRadialGradient(f.x,f.y,f.r*.05,f.x,f.y,f.r);g.addColorStop(0,`rgba(255,36,28,${.34*al})`);g.addColorStop(.55,`rgba(220,8,14,${.58*al})`);g.addColorStop(.86,`rgba(120,0,8,${.80*al})`);g.addColorStop(1,`rgba(5,3,3,${.985*Math.min(1,al*1.6)})`);c.fillStyle=g;c.beginPath();c.arc(f.x,f.y,f.r+1,0,TAU);c.fill();
 const h=c.createRadialGradient(f.x,f.y,f.r*.96,f.x,f.y,f.r*1.45);h.addColorStop(0,`rgba(255,30,24,${.17*al})`);h.addColorStop(1,'rgba(255,30,24,0)');c.save();c.globalCompositeOperation='lighter';c.fillStyle=h;c.fillRect(f.x-f.r*1.5,f.y-f.r*1.5,f.r*3,f.r*3);c.restore()}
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
/* ---- yumurtanın boyunu tahmin et: basılı tutunca büyür ---- */
const C=L[OY].m,c2=C.getContext('2d'),GO=new Image();GO.src='kivi/govde.avif';
const YU=$('#yu'),yaz=t=>{$('#ps').textContent=t},ILK=$('#ps').textContent,GER=.235;/* gerçek boy, ekran enine göre */
let on='',boy=.05,bas_=0,bit=0,tah=0,sonz=0;
const YUM=document.createElement('canvas');YUM.width=420;YUM.height=280;{const c=YUM.getContext('2d');c.beginPath();for(let i=0;i<=90;i++){const a=i/90*TAU,x=Math.cos(a),y=Math.sin(a);c.lineTo(210+x*200,140+y*130*(1-.13*x))}c.closePath();c.clip();let g=c.createRadialGradient(165,80,10,205,140,215);g.addColorStop(0,'#fffef8');g.addColorStop(.45,'#f2efdf');g.addColorStop(.8,'#b9b69c');g.addColorStop(1,'#6f7257');c.fillStyle=g;c.fillRect(0,0,420,280);let r=5;const rs=()=>(r=(r*16807)%2147483647)/2147483647;for(let i=0;i<900;i++){c.fillStyle=rs()>.5?'#7d785a26':'#ffffff30';c.beginPath();c.arc(rs()*420,rs()*280,rs()*1.7,0,TAU);c.fill()}g=c.createRadialGradient(150,70,0,150,70,70);g.addColorStop(0,'#ffffffcc');g.addColorStop(1,'#fff0');c.fillStyle=g;c.fillRect(0,0,420,280)}
const dur=()=>{if(!bas_)return;bas_=0;bit=performance.now();tah=boy;const v=Math.pow(boy/GER,3),kt=1/v;yaz(v>=.78&&v<=1.28?'Tam isabet! Yumurta gerçekten bu kadar büyük.':v<.78?(kt>=1.95?`Çok küçük kaldı. Gerçeği bunun ${kt>=10?'10 katından da fazla':'yaklaşık '+Math.round(kt)+' katı'}.`:'Az kaldı, gerçeği biraz daha büyük.'):'Biraz abarttın ama kivi de abartıyor.');setTimeout(()=>{if(bit){yaz('Yumurta annenin ağırlığının beşte biri. 60 kiloluk bir anne için bu, 12 kiloluk bebek demek.');$('#ye').hidden=false}},2600)};
YU.addEventListener('pointerdown',e=>{if(bit)return;bas_=performance.now();sonz=0;try{YU.setPointerCapture(e.pointerId)}catch(_){}});for(const t of['pointerup','pointercancel','lostpointercapture'])YU.addEventListener(t,dur);
YU.addEventListener('contextmenu',e=>e.preventDefault());YU.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!bit&&!bas_)bas_=performance.now()}});YU.addEventListener('keyup',dur);
$('#ye').addEventListener('click',()=>{bit=0;boy=.05;$('#ye').hidden=true;yaz(ILK)});
function oyunCiz(z){const W=yol.clientWidth,H=yol.clientHeight,d=Math.min(2,devicePixelRatio||1),w=Math.round(W*d),h=Math.round(H*d);if(!GO.naturalWidth)return;if(on!==w+'x'+h){on=w+'x'+h;C.width=w;C.height=h}
 const dt=sonz?Math.min(60,z-sonz)/1000:0;sonz=z;if(bas_){boy=Math.min(.40,boy+dt*.095);if(boy>=.40)dur()}
 const c=c2,s=Math.max(W/GO.naturalWidth,H/GO.naturalHeight),GW=GO.naturalWidth*s,GH=GO.naturalHeight*s,X=(W-GW)/2,Y=(H-GH)/2;c.setTransform(d,0,0,d,0,0);c.drawImage(GO,X,Y,GW,GH);
 const cx=X+.300*GW,cy=Y+.262*GH,t=bit?(z-bit)/1000:0,k=bit?kad(1,1.8,t):0,b=(boy+(GER-boy)*k)*GW,ti=bas_?Math.sin(z/45)*.012:0;
 /* karnın içi aydınlanır */
 c.save();c.translate(cx,cy);c.rotate(-.30+ti);let g=c.createRadialGradient(0,0,b*.3,0,0,b*1.05+18);g.addColorStop(0,'rgba(255,214,150,.62)');g.addColorStop(1,'rgba(255,170,80,0)');c.save();c.globalCompositeOperation='lighter';c.fillStyle=g;c.fillRect(-b-40,-b-40,b*2+80,b*2+80);c.restore();
 c.globalAlpha=.93;c.drawImage(YUM,-b*.525,-b*.35,b*1.05,b*.70);c.globalAlpha=1;
 const cev=(q,ren,ka,ce)=>{c.beginPath();for(let i=0;i<=60;i++){const a=i/60*TAU,x=Math.cos(a);c.lineTo(x*q/2,Math.sin(a)*q*.325*(1-.13*x))}c.closePath();c.setLineDash(ce);c.lineWidth=ka;c.strokeStyle=ren;c.stroke();c.setLineDash([])};
 if(bit){const G=GER*GW;c.globalAlpha=kad(.25,.7,t);cev(G*1.02,'#fff',2,[6,5]);if(k>0){c.globalAlpha=k*.9;cev(tah*GW,'#ff5a3c',2,[3,4])}c.globalAlpha=1}
 c.restore();
 if(!bas_&&!bit){const q=(z/1600)%1;c.strokeStyle=`rgba(216,243,107,${(1-q)*.9})`;c.lineWidth=3;c.beginPath();c.ellipse(cx,cy,b*.6+q*34,b*.45+q*30,-.3,0,TAU);c.stroke()}}
hazir=i=>{$('#k').classList.add('ak');L[i].z.classList.add('gor')};
(function don(){ciz();if(Math.abs(KB.p-OY)<1)oyunCiz(performance.now());requestAnimationFrame(don)})();
yol.focus({preventScroll:true});
