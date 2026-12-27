'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Dev aletin içi (kapak)", "Thomas Taylor Hammond (1920-1993), Wikimedia Commons, CC BY-SA 4.0"], ["Timur, 1436’da yapılmış resim", "1436 painting, Wikimedia Commons, kamu malı"], ["Registan Meydanı, Semerkant", "Kraftabbas, Wikimedia Commons, CC BY-SA 4.0"], ["Uluğ Bey’in okulu", "XayrinisoJorayeva, Wikimedia Commons, CC BY-SA 4.0"], ["Dev alet bugün", "Benjamin Goetzinger, Wikimedia Commons, CC BY-SA 4.0"], ["Dev alet (oyunda)", "Igor Pinigin, Wikimedia Commons, CC BY-SA 4.0"], ["Gözlemevinin maketi", "Abdullayev uz, Wikimedia Commons, CC BY-SA 4.0"], ["Dönen yıldızlar, Atacama", "European Southern Observatory, Flickr, CC BY 2.0"], ["Gözlemevindeki güneş saati", "xiquinhosilva, Flickr, CC BY 2.0"], ["Timur’un ve Uluğ Bey’in mezarının olduğu yapı", "LBM1948, Wikimedia Commons, CC BY-SA 4.0"], ["Gözlemevinden kalan yer", "Blcksprt, Wikimedia Commons, CC BY-SA 4.0"], ["Ay’daki Uluğ Bey krateri", "James Stuby based on NASA image, Wikimedia Commons, CC0"]],OY=5,NOT='Oyundaki yer, Uluğ Bey’in aletinin bugün ayakta kalan gerçek parçası. Güneş ışığı oyun için çizildi.';
const S=[
['kapak','<h1><span>Uluğ</span><span>Bey</span></h1><div class="alt"><p>Teleskop yokken binden fazla yıldızın yerini hesaplatan bir hükümdardı.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button></div>','x',''],
['timur','<h2>Dedesi ünlü komutan Timur’du</h2><p>1394’te doğdu. Çocukluğu <b>dedesinin ordusuyla</b> sefer sefer gezerek geçti.</p><p>Bir seferde yıkık bir gözlemevi gördü. Gökyüzü merakının o gün başladığı düşünülüyor.</p>','a',''],
['meydan','<h2>Uluğ Bey aslında onun lakabı</h2><p>Gerçek adı <b>Muhammed Taragay</b>. Lakabı “büyük bey” demek.</p><p>Daha 15-16 yaşındayken babası ona Semerkant’ı verdi. O da şehri bir bilim merkezine çevirdi.</p>','a',''],
['medrese','<h2>Şehrin meydanına bir okul yaptırdı</h2><p>1420’de biten okulda matematik ve gökbilim öğretiliyordu. <b>Bina bugün hâlâ ayakta.</b></p><p>Orada çalışan bir bilgin, Uluğ Bey’in at üstünde giderken bile zor gök hesapları yaptığını yazıyor.</p>','a',''],
['alet','<h2>Tepeyi oyup dev bir alet kurdu</h2><p>Teleskop daha icat edilmemişti. O da ölçümü kesinleştirmek için aleti büyüttü: <b>yarıçapı yaklaşık 40 metre</b>.</p><p>Bir bölümü kayanın içine kazıldı. Gördüğün mermer yol o günden kaldı.</p>','a',''],
['oyun','','gun',''],
['maket','<h2>Gözlemevi 30 metre yüksekliğindeydi</h2><p>Üç katlı, yuvarlak ve çinilerle kaplıydı. Burada <b>60’tan fazla bilim insanı</b> çalıştı.</p><p>Gördüğün maket binanın ortadan kesilmiş hâli. Dev alet tam ortadaki yarıkta duruyordu.</p>','a',''],
['yildiz','<h2>Yıldızları yıllarca tek tek ölçtüler</h2><p>1437’de biten kitapta <b>1.018 yıldızın yeri</b> yazıyordu. Bin yıldan uzun süredir böylesi yapılmamıştı.</p><p>Teleskop ancak 170 yıl kadar sonra kullanılacaktı.</p>','a',''],
['gunes','<h2>Bir yılı 1 dakikadan az hatayla buldu</h2><p>Sonuç: 365 gün, 5 saat, 49 dakika, 15 saniye. Gerçeğinden <b>yarım dakika bile</b> şaşmıyor.</p><p>Bunu mermer yola düşen Güneş ışığını yıllarca izleyerek buldular.</p>','a',''],
['mezar','<h2>Onu kendi oğlu öldürttü</h2><p>Babası ölünce tahta geçti ama ülkeyi elinde tutamadı. Oğlu Abdüllatif isyan etti ve <b>1449’da babasını öldürttü</b>.</p><p>Gözlemevi yıkıldı, bilim insanları dağıldı. Mezarı bugün dedesi Timur’un ayak ucunda.</p>','a',''],
['bina','<h2>Yeri yüzyıllarca unutuldu</h2><p>1908’de arkeolog Vasili Vyatkin tepeyi kazdı ve <b>dev aletin yeraltında kalan parçasını</b> buldu.</p><p>Bugün üstünü bu uzun kemer koruyor.</p>','a',''],
['sorular','<h2>Merak edilenler</h2><dl><div><dt>Yüzünü biliyor muyuz?</dt><dd>Büyük ölçüde. 1941’de mezarı açıldı ve yüzü kafatasına bakılarak yeniden yapıldı.</dd></div><div><dt>İstanbul’la ne ilgisi var?</dt><dd>En ünlü öğrencisi Ali Kuşçu, Fatih Sultan Mehmed’in yanına geldi ve İstanbul’da ders verdi.</dd></div><div><dt>Yıldız kitabı ne oldu?</dt><dd>1665’te Oxford’da basıldı ve Avrupa’da da okundu.</dd></div><div><dt>Kaç dil biliyordu?</dt><dd>Türkçe, Farsça, Arapça ve Moğolca konuştuğu, biraz da Çince bildiği anlatılıyor.</dd></div></dl>','u','cini'],
['krater','<h2>Ay’da onun adı yazıyor</h2><p>Bu krater 1830’da çizilen Ay haritasından beri <b>Uluğ Bey’in adını</b> taşıyor. Sultanlığı iki yıl sürdü, ama adı hâlâ gökyüzünde.</p><div class="ikili"><button data-git="5">Güneş’i yakala</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','']];
const kos=(a,b,x)=>Math.min(b,Math.max(a,x)),yu=x=>x*x*(3-2*x),kad=(a,b,x)=>yu(kos(0,1,(x-a)/(b-a)));
/* geçiş: gökyüzü döner, yıldızların izi yeni sayfayı halka halka çizer */
const TAU=Math.PI*2,HN=15,HAL=[];{let r=23;const rs=()=>(r=(r*16807)%2147483647)/2147483647;for(let i=0;i<HN;i++)HAL.push({a:rs()*TAU,b:.22*rs()+.012*i*(i%2),s:.62+.14*rs(),n:1+(rs()*2|0),r:rs()})}
const mrk=(W,H)=>[W*.56,H*.31],dis=(W,H)=>Math.hypot(W*.56,H*.69)+4;
/* i. halkanın dolan açısı; n yay birlikte döner */
const acik=(h,e)=>{const t=kos(0,1,(e-h.b)/(h.s));return yu(t)*TAU/h.n*1.002};
const nk=(X,Y,r,a)=>(X+Math.cos(a)*r).toFixed(1)+' '+(Y+Math.sin(a)*r).toFixed(1);
function kes(z,yeni,e,n,W,H){const s=z.style;s.setProperty('--k','0');if(!yeni)return;if(e>=.985){s.clipPath='none';return}if(e<=.004){s.clipPath='inset(0 0 100% 0)';return}
 const[X,Y]=mrk(W,H),R=dis(W,H);let d='';for(let i=0;i<HN;i++){const h=HAL[i],r0=R*i/HN,r1=R*(i+1)/HN+.8,q=acik(h,e);if(q<=.002)continue;const tam=q>=TAU/h.n-.004;
  if(tam){d+=`M${nk(X,Y,r1,0)}A${r1} ${r1} 0 1 1 ${nk(X,Y,r1,Math.PI)}A${r1} ${r1} 0 1 1 ${nk(X,Y,r1,0)}Z`;if(i)d+=`M${nk(X,Y,r0,0)}A${r0} ${r0} 0 1 0 ${nk(X,Y,r0,Math.PI)}A${r0} ${r0} 0 1 0 ${nk(X,Y,r0,0)}Z`;continue}
  for(let k=0;k<h.n;k++){const a=h.a+k*TAU/h.n,b=a+q,u=q>Math.PI?1:0;d+=`M${nk(X,Y,r0,a)}L${nk(X,Y,r1,a)}A${r1} ${r1} 0 ${u} 1 ${nk(X,Y,r1,b)}L${nk(X,Y,r0,b)}`+(i?`A${r0} ${r0} 0 ${u} 0 ${nk(X,Y,r0,a)}`:'')+'Z'}}
 s.clipPath=d?`path("${d}")`:'inset(0 0 100% 0)'}
const temiz=()=>{};
const PRL=document.createElement('canvas');PRL.width=PRL.height=96;{const c=PRL.getContext('2d'),g=c.createRadialGradient(48,48,0,48,48,48);g.addColorStop(0,'#fff');g.addColorStop(.08,'#fffbe6');g.addColorStop(.2,'#9fe9ff99');g.addColorStop(.5,'#3f7bff33');g.addColorStop(1,'#3f7bff00');c.fillStyle=g;c.fillRect(0,0,96,96);c.strokeStyle='#ffffffb0';c.lineWidth=1;c.beginPath();c.moveTo(48,14);c.lineTo(48,82);c.moveTo(14,48);c.lineTo(82,48);c.stroke()}
function ust(c,e,n,W,H){if(e<=.004||e>=.985)return;const[X,Y]=mrk(W,H),R=dis(W,H);
 /* gece çöker ve kalkar */
 c.save();c.globalAlpha=.5*Math.sin(Math.PI*kos(0,1,e*1.15))*(1-kad(.7,1,e));c.restore();c.lineCap='round';
 for(let i=0;i<HN;i++){const h=HAL[i],q=acik(h,e),mx=TAU/h.n;if(q<=.002)continue;const son_=kos(0,1,(e-h.b-h.s*.9)/.12),al=1-son_;if(al<=0)continue;
  for(let k=0;k<h.n;k++){const a=h.a+k*mx,b=a+Math.min(q,mx);for(const[f,ren]of[[1,'190,236,255'],[.55,h.r>.6?'255,214,140':'150,196,255']]){const r=R*(i+f)/HN,uz=Math.min(q,1.15);for(let j=0;j<5;j++){c.strokeStyle=`rgba(${ren},${al*(f===1?.95:.5)*Math.pow((j+1)/5,1.7)})`;c.lineWidth=(f===1?1.9:1)*(.5+.5*(j+1)/5);c.beginPath();c.arc(X,Y,r,b-uz*(1-j/5),b-uz*(1-(j+1)/5)+.004);c.stroke()}
    const s=(f===1?44:22)*(.75+.5*h.r),x=X+Math.cos(b)*r,y=Y+Math.sin(b)*r;c.globalAlpha=al;c.drawImage(PRL,x-s/2,y-s/2,s,s);c.globalAlpha=1}}}}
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
/* ---- öğleyi yakala: Güneş ışığı iki mermer yolun ortasından geçerken dokun ---- */
const C=L[OY].m,c2=C.getContext('2d'),HE=new Image();HE.src='ulugbey/hendek.webp';
/* mevsim: ışığın düştüğü yer (ekran oranı), yolun ortası, tutma payı */
const MEV=[['Kış',.420,.507,.058,'Kışın Güneş alçaktan geçer, ışığı yukarıya düşer.'],['İlkbahar',.522,.507,.062,'İlkbaharda Güneş yükseldi, ışık aşağı kaydı.'],['Yaz',.628,.508,.072,'Yazın Güneş tepede, ışık en aşağıda. Işığın aynı yere dönmesi tam bir yıl sürer.']];
const GU=$('#gu'),yaz=t=>{$('#ps').textContent=t},ILK=$('#ps').textContent;let on='',no=0,bas=0,izi=[],dur=0,sure=0;const TUR=3100;
const yer=t=>{const q=((t%TUR)+TUR)%TUR/TUR;return -.12+q*1.24};
GU.addEventListener('click',()=>{const z=performance.now();if(no>2||z<dur)return;const m=MEV[no],x=yer(z-bas),f=x-m[2];if(Math.abs(f)<=m[3]){izi.push({z,no,x:m[2]});yaz((no<2?'Tam öğle! ':'')+m[4]);no++;dur=z+1500;bas=z+1500;if(no>2)$('#ye').hidden=false}else{yaz(f<0?'Biraz erken. Işık daha iki mermer yolun ortasına gelmedi.':'Biraz geç kaldın. Işık birazdan yeniden geçecek.')}});
$('#ye').addEventListener('click',()=>{no=0;izi=[];bas=performance.now();dur=0;$('#ye').hidden=true;yaz(ILK)});
function oyunCiz(z){const W=yol.clientWidth,H=yol.clientHeight,d=Math.min(2,devicePixelRatio||1),w=Math.round(W*d),h=Math.round(H*d);if(!HE.naturalWidth)return;if(on!==w+'x'+h){on=w+'x'+h;C.width=w;C.height=h}if(!bas)bas=z;
 const c=c2,s=Math.max(W/HE.naturalWidth,H/HE.naturalHeight),X=(W-HE.naturalWidth*s)/2;c.setTransform(d,0,0,d,0,0);c.globalCompositeOperation='source-over';c.drawImage(HE,X,0,HE.naturalWidth*s,HE.naturalHeight*s);
 const isik=(x,y,r,al,yas)=>{/* pencereden gelen huzme */const PX=W*.505,PY=H*.082;c.save();c.globalCompositeOperation='lighter';let g=c.createLinearGradient(PX,PY,x,y);g.addColorStop(0,`rgba(255,226,150,${.20*al})`);g.addColorStop(1,`rgba(255,206,110,${.10*al})`);c.fillStyle=g;c.beginPath();c.moveTo(PX-5,PY);c.lineTo(PX+5,PY);c.lineTo(x+r*.95,y);c.lineTo(x-r*.95,y);c.closePath();c.fill();
  c.translate(x,y);c.scale(1,.62);g=c.createRadialGradient(0,0,0,0,0,r*3.2);g.addColorStop(0,`rgba(255,244,205,${al})`);g.addColorStop(.26,`rgba(255,226,140,${.9*al})`);g.addColorStop(.36,`rgba(255,180,70,${.36*al})`);g.addColorStop(1,'rgba(255,140,40,0)');c.fillStyle=g;c.fillRect(-r*3.2,-r*3.2,r*6.4,r*6.4);c.restore()};
 for(const k of izi){const m=MEV[k.no],t=(z-k.z)/1000,x=k.x*W,y=m[1]*H,g=.62*(m[3]*W)+5;isik(x,y,g*.72,t<1.4?1:.42,t);
  const u=kos(0,1,t/.35);c.save();c.strokeStyle='#ffe08a';c.lineWidth=2;c.beginPath();c.moveTo(x-W*.17*u,y);c.lineTo(x+W*.17*u,y);c.stroke();c.fillStyle='#fff3c9';c.font=`400 ${Math.min(24,H*.028)}px Kurale`;c.textAlign='left';c.globalAlpha=u;c.shadowColor='#000';c.shadowBlur=8;c.fillText(m[0],x+W*.19,y+7);if(t<1){c.shadowBlur=0;c.globalAlpha=1-t;c.lineWidth=2.5;c.beginPath();c.ellipse(x,y,g+t*90,(g+t*90)*.62,0,0,TAU);c.stroke()}c.restore()}
 if(no<3&&z>=dur){const m=MEV[no],q=yer(z-bas),x=q*W,ka=Math.abs(q-m[2]),y=m[1]*H-Math.max(0,ka-.10)*H*.16,al=kos(0,1,(q+.12)/.1)*kos(0,1,(1.12-q)/.1);
  /* hedef çizgisi */const p=.55+.45*Math.sin(z/260);c.save();c.strokeStyle=`rgba(255,224,138,${.5+.4*p})`;c.setLineDash([4,5]);c.lineWidth=1.6;c.beginPath();c.moveTo(m[2]*W-m[3]*W,m[1]*H-13);c.lineTo(m[2]*W-m[3]*W,m[1]*H+13);c.moveTo(m[2]*W+m[3]*W,m[1]*H-13);c.lineTo(m[2]*W+m[3]*W,m[1]*H+13);c.stroke();c.restore();
  isik(x,y,.62*(m[3]*W)+4,.96*al,0)}}
hazir=i=>{$('#k').classList.add('ak');L[i].z.classList.add('gor')};
(function don(){ciz();if(Math.abs(KB.p-OY)<1)oyunCiz(performance.now());requestAnimationFrame(don)})();
yol.focus({preventScroll:true});
