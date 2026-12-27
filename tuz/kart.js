'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Ayna gibi göl (kapak)", "Salt Lake, Wikimedia Commons, CC BY-SA 4.0"], ["Boyunlarını birleştiren flamingolar (kapaktaki ö)", "Giles Laurent, Wikimedia Commons, CC BY-SA 4.0"], ["Göl kıyısında kırmızı minibüs", "Livin4wheel livin4wheel, Wikimedia Commons, CC0"], ["Tuzun üstünde yürüyen kişi", "Roberta2507, Wikimedia Commons, CC BY-SA 4.0"], ["Tuzun içinden akan su", "polutropon_95, Wikimedia Commons, CC BY 3.0"], ["Pembe göl ve sandalye", "Tevfik Teker, Wikimedia Commons, CC BY 3.0"], ["Tuz Gölü’nde flamingolar", "MUSTAFA TOR, Wikimedia Commons, CC BY-SA 4.0"], ["Su süzen flamingo (oyun)", "Giles Laurent, Wikimedia Commons, CC BY-SA 4.0"], ["Yavşan Tuzlası vagonları", "Volker Höhfeld, Wikimedia Commons, CC BY-SA 4.0"], ["Uçaktan Tuz Gölü", "NATO E-3A Component, Wikimedia Commons, CC BY 2.0"], ["Havalanan flamingolar", "MUSTAFA TOR, Wikimedia Commons, CC BY-SA 4.0"], ["Tuz tabakası", "Volker Höhfeld, Wikimedia Commons, CC BY-SA 4.0"], ["Göldeki gölgeler", "Yavuz Meyveci, Wikimedia Commons, CC BY-SA 4.0"]],OY=6,NOT='';
const S=[
['kapak','<h1 aria-label="Tuz Gölü"><span class="tam"><img src="tuz/g_yan.webp" alt=""><img src="tuz/g_harf.webp" alt=""><img src="tuz/g_flam.webp" alt=""></span></h1><div class="alt"><p>Türkiye’nin ikinci büyük gölünün üstünde yazın yürünüyor.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button></div>','x',''],
['mavi','<h2>Kocaman ama dizine gelmez</h2><p>Göl yaklaşık <b>1.600 kilometrekare</b>. İstanbul’un üçte birine yakın.</p><p>Yine de çoğu yerde su yarım metreyi bulmaz. En derin yeri bile <b>1,5 metre</b>, yani göğsüne gelir.</p>','a',''],
['yuru','<h2>Ağustosta göl beyaz bir yer olur</h2><p>Yaz sıcağı suyu uçurur, tuz kalır. Geriye ortalama <b>30 santim</b> kalınlığında bir kabuk çıkar.</p><p>Yağmurlar gelince tuzun bir kısmı erir ve göl geri döner. Bu her yıl <b>baştan</b> olur.</p>','a',''],
['dere','<h2>Giren su bir daha çıkamaz</h2><p>Dereler göle akar ama gölden çıkan <b>hiçbir dere yok</b>. Su yalnız buharlaşarak gider, getirdiği tuzu geride bırakır.</p><p>Bu yüzden suyu denizden yaklaşık <b>dokuz kat</b> tuzlu.</p>','a',''],
['pembe','<h2>Göl neden pembe oluyor?</h2><p>Bu kadar tuzda balık yaşayamaz. Ama gözle görülmeyen küçücük canlılar <b>tuza bayılır</b>.</p><p>Güneş kızınca kendilerini korumak için kırmızı bir boya üretirler. Havuca rengini veren boya da <b>aynısı</b>.</p>','a',''],
['suru','<h2>Bir yazda 12.800 yavru</h2><p>Türkiye’nin en büyük flamingo yuvası burası. 2026’da yaklaşık <b>12.800 yavru</b> çıktı, son beş yılın en iyisi.</p><p>Yavrular <b>kreşte</b> büyür. Anne babalar yemek ararken birkaç yetişkin binlercesine birden bakar.</p>','a',''],
['oyun','','say','besle'],
['opus','<h2>Flamingo gri doğar</h2><p>Yavrunun tüyleri gri beyazdır. Pembe, yediği küçük canlılardaki boyadan gelir ve tam rengini alması <b>yıllar sürer</b>.</p><p>Yani göldeki pembe ile kuştaki pembe <b>aynı yerden</b> gelir.</p>','a',''],
['tren','<h2>Sofrandaki tuz buradan olabilir</h2><p>Göldeki üç tuzla, Türkiye’de tüketilen tuzun yaklaşık <b>yüzde 63’ünü</b> çıkarıyor.</p><p>Fotoğraftaki küçük vagonlar tuzu kıyıya taşıyor. Yeri kazmak gerekmez, <b>güneş</b> işin çoğunu yapar.</p>','a',''],
['ucak','<h2>Uydular gözünü burada ayarlıyor</h2><p>Yazın göl o kadar düz, beyaz ve tek renk ki uydular kameralarını <b>ona bakarak</b> ayarlar.</p><p>Dünyada bu iş için seçilen <b>sekiz yerden</b> biri. Fotoğraf uçaktan, aşağıdaki açık renk göl.</p>','a',''],
['kurak','<h2>2021’de su yetmedi</h2><p>Kuraklıkta yuvaların çevresi erkenden kurudu. <b>Binlerce yavru</b> suya ulaşamadan öldü.</p><p>2026’da yağmur iyi yağdı ve kuşlar geri geldi. Gölün geleceği, çevredeki tarlaların <b>ne kadar su çektiğine</b> bağlı.</p>','a',''],
['sorular','<h2>Merak edilenler</h2><dl><div><dt>Nerede?</dt><dd>Ankara, Konya ve Aksaray’ın ortasında. Ankara’dan arabayla yaklaşık iki saat.</dd></div><div><dt>Ne zaman gidilir?</dt><dd>Beyaz tuz için temmuz ve ağustos. Ayna gibi su için yağmurdan sonrası.</dd></div><div><dt>Yüzülür mü?</dt><dd>Hayır, su çok sığ. Çıplak ayakla yürünür, kesik varsa çok yakar.</dd></div><div><dt>Tuzunu alıp yiyebilir miyim?</dt><dd>Yeme. Sofra tuzu önce temizlenir.</dd></div></dl>','u',''],
['son','<h2>Bir gün ayakkabını çıkar</h2><p>Güneş batarken git. Göl önce pembe, sonra mor olur ve gökyüzü <b>ayağının altına</b> iner.</p><div class="ikili"><button data-git="6">Flamingoyu yeniden besle</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','']];
const kos=(a,b,x)=>Math.min(b,Math.max(a,x)),yu=x=>x*x*(3-2*x),kad=(a,b,x)=>yu(kos(0,1,(x-a)/(b-a)));
/* geçiş: kare tuz kristalleri basamak basamak büyür, birleşince yeni sayfa olur */
const TAU=Math.PI*2,KR=[[.5,.93,0,.12],[.14,.86,.05,.5],[.86,.80,.04,-.3],[.34,.70,.12,-.16],[.72,.62,.16,.34],[.08,.58,.2,.1],[.95,.46,.24,-.42],[.44,.47,.26,.55],[.16,.33,.33,-.3],[.7,.31,.35,.14],[.42,.17,.42,-.08],[.9,.14,.46,.4],[.1,.06,.5,.25],[.62,.02,.54,-.35]];
const boy=(e,i,W,H)=>{const t=kos(0,1,(e-KR[i][2]*.9)/.54),n=7,b=Math.floor(t*n),k=(b+yu(kos(0,1,(t*n-b)*1.7)))/n;return k*Math.max(W*.44,H*.215)*(1+.9*kad(.72,1,e))};
const kare=(i,r,W,H)=>{const x=KR[i][0]*W,y=KR[i][1]*H,a=KR[i][3]+Math.PI/4;let s='';for(let j=0;j<4;j++){const o=a+j*Math.PI/2;s+=(j?'L':'M')+(x+Math.cos(o)*r*1.414).toFixed(1)+' '+(y+Math.sin(o)*r*1.414).toFixed(1)}return s+'Z'};
const hep=(e,ek,W,H)=>{let s='';for(let i=0;i<KR.length;i++){const r=boy(e,i,W,H)-ek;if(r>1)s+=kare(i,r,W,H)}return s};
function kes(z,yeni,e,n,W,H){const s=z.style;if(!yeni)return;if(e>=.985){s.clipPath='none';return}const p=hep(e,5,W,H);s.clipPath=p?`path("${p}")`:'inset(100% 0 0 0)'}
const temiz=()=>{};
const ARA=document.createElement('canvas');
function ust(c,e,n,W,H){if(e<=.004||e>=.985)return;const d=1.2;if(ARA.width!==Math.round(W*d)||ARA.height!==Math.round(H*d)){ARA.width=Math.round(W*d);ARA.height=Math.round(H*d)}const x=ARA.getContext('2d');x.setTransform(d,0,0,d,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;x.clearRect(0,0,W,H);
 /* dıştan içe üç basamak: beyaz, gölgeli beyaz, ince pembe */
 for(const[k,r]of[[-7,'rgba(70,40,80,.20)'],[0,'#ffffff'],[7,'#e3dbe8'],[10,'#fdfbfe'],[17,'#d9cfe0'],[20,'#f7f1f8']]){const p=hep(e,k,W,H);if(p){x.fillStyle=r;x.fill(new Path2D(p))}}
 const p=hep(e,27,W,H);if(p){x.globalCompositeOperation='destination-out';x.fill(new Path2D(p));x.globalCompositeOperation='source-over'}
 /* küçükken içinde basamaklar görünür */for(let i=0;i<KR.length;i++){const r=boy(e,i,W,H),a=.6*(1-kad(20,W*.34,r));if(r<8||a<=.02)continue;x.globalAlpha=a;for(let k=30;k<r&&k<96;k+=13){x.strokeStyle='#fff';x.lineWidth=2.4;x.stroke(new Path2D(kare(i,r-k,W,H)))}}
 c.save();c.globalAlpha=1-kad(.86,.98,e);c.drawImage(ARA,0,0,W,H);c.restore()}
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
/* ---- besle: hızlı bastıkça gaga suyu süzer, gri flamingo pembeleşir ---- */
const C=L[OY].m,c2=C.getContext('2d'),R_=ad=>{const i=new Image();i.src='tuz/'+ad+'.webp';return i},BG=R_('oyun'),PM=R_('g_pem');
const A_=$('#adm'),YN=$('#yn'),yaz=t=>{$('#ps').innerHTML=t},ILK=$('#ps').innerHTML,GX=128,GY=1462,LOKMA=50000,SAY=n=>n.toLocaleString('tr-TR',{minimumFractionDigits:1,maximumFractionDigits:1});
let ts=0,renk_=0,gor=0,say=0,bas0=0,bit=0,iyi=0,vur=[],yem=[],hal=[],vurz=0,gos=0;
const saat=r=>{const d=Math.round(LOKMA/r/60);return d<60?d+' dakikada':Math.floor(d/60)+' saat'+(d%60?' '+d%60+' dakikada':'te')};
const yeniYem=(uz)=>{const a=Math.random()*TAU,r=uz?620+Math.random()*160:120+Math.random()*640;return{a,r,h:.25+Math.random()*.5,b:5+Math.random()*6,f:Math.random()*9}};
const bas_=()=>{renk_=gor=say=bas0=bit=gos=0;vur=[];hal=[];yem=Array.from({length:46},()=>yeniYem());YN.hidden=true;yaz(ILK)};
const son_=z=>{const t=(z-bas0)/1000,r=say/t,es=iyi,rek=r>iyi+.04;if(rek)iyi=r;bit=z;gos=r;navigator.vibrate?.([30,50,60]);yaz(`Saniyede <b>${SAY(r)}</b> kez bastın. Flamingo dilini saniyede 5-6 kez pompalar. Günlük 50.000 lokmayı bu hızla <b>${saat(r)}</b> yerdin.`+(es&&rek?' <b>Yeni rekor!</b>':''));YN.textContent=es&&!rek?'Rekorunu kır: '+SAY(iyi):'Daha hızlı dene';setTimeout(()=>{if(bit===z)YN.hidden=false},600)};
const ye=()=>{if(bit)return;const z=performance.now();if(!bas0){bas0=z;yaz('Bas, bas, bas! Yavaşlarsan <b>rengi solar</b>.')}say++;vur.push(z);vurz=z;renk_=Math.min(1,renk_+.021);navigator.vibrate?.(6);hal.push([z]);
 yem.sort((a,b)=>a.r-b.r);for(let i=0;i<2;i++)if(yem[i]&&yem[i].r<330)yem[i].ye=z;for(const q of yem)q.r-=q.ye?0:26;if(renk_>=1)son_(z)};
let by_=null;A_.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button)return;if(bas0)ye();else by_=[e.clientX,e.clientY]});A_.addEventListener('pointerup',e=>{if(!bas0&&by_&&Math.hypot(e.clientX-by_[0],e.clientY-by_[1])<12)ye();by_=null});A_.addEventListener('pointercancel',()=>{by_=null});A_.addEventListener('keydown',e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat){e.preventDefault();e.stopPropagation();ye()}});YN.addEventListener('click',bas_);bas_();
function oyunCiz(z){const W=yol.clientWidth,H=yol.clientHeight,d=Math.min(2,devicePixelRatio||1),w=Math.round(W*d),h=Math.round(H*d);if(!BG.naturalWidth||!PM.naturalWidth)return;const dt=Math.min(50,z-ts);ts=z;if(C.width!==w||C.height!==h){C.width=w;C.height=h}
 if(bas0&&!bit){renk_=Math.max(0,renk_-dt*.00004);if(z-vurz>3500){const i=iyi;bas_();iyi=i}}gor+=((bit?1:renk_)-gor)*.14;
 const c=c2,k=Math.max(W/1080,H/2340);c.setTransform(d*k,0,0,d*k,d*(W-1080*k)/2,d*(H-2340*k)/2);const sal=bas0&&!bit?Math.max(0,1-(z-vurz)/110)*5:0;
 c.drawImage(BG,0,0);c.globalAlpha=yu(kos(0,1,gor));c.drawImage(PM,0,0);c.globalAlpha=1;
 /* gaga ucundan halkalar */hal=hal.filter(q=>z-q[0]<1100);for(const q of hal){const t=(z-q[0])/1100;c.strokeStyle=`rgba(255,240,244,${.42*(1-t)})`;c.lineWidth=4*(1-t)+1;c.beginPath();c.ellipse(GX,GY+4,30+330*t,8+70*t,0,0,TAU);c.stroke()}
 /* suda yüzen küçük pembe canlılar gagaya döner */c.lineCap='round';for(let i=0;i<yem.length;i++){const q=yem[i];if(q.ye){const t=(z-q.ye)/170;if(t>=1){yem[i]=yeniYem(1);continue}q.r*=1-Math.min(.5,dt*.012)}else{q.a+=dt*.0002*q.h*(1+260/Math.max(60,q.r));if(q.r<70)q.r=640}
  const x=GX+Math.cos(q.a)*q.r,y=GY+30+Math.sin(q.a)*q.r*.30+Math.sin(z/500+q.f)*4;if(x<-20||x>1100||y<GY-150)continue;const o=Math.min(1,(700-q.r)/160+.35);c.strokeStyle=`rgba(255,120,120,${.9*o})`;c.lineWidth=q.b;const u=q.b*1.5,yn=q.a+Math.PI/2;c.beginPath();c.moveTo(x-Math.cos(yn)*u,y-Math.sin(yn)*u*.4);c.quadraticCurveTo(x,y+Math.sin(z/90+q.f)*5,x+Math.cos(yn)*u,y+Math.sin(yn)*u*.4);c.stroke();c.fillStyle=`rgba(255,226,220,${o})`;c.beginPath();c.arc(x+Math.cos(yn)*u,y+Math.sin(yn)*u*.4,q.b*.42,0,TAU);c.fill()}
 /* hız */if(bas0){if(!bit){const p=Math.min(1500,Math.max(450,z-bas0)),n=vur.filter(v=>z-v<p).length/(p/1000);gos+=(n-gos)*.14}c.textAlign='right';c.save();c.translate(1000,1890);const q=1+.06*Math.max(0,1-(z-vurz)/120);c.scale(q,q);c.fillStyle='#fff';c.shadowColor='rgba(20,14,0,.55)';c.shadowBlur=18*d*k;c.font='800 250px "Saira Extra Condensed",sans-serif';c.fillText(SAY(gos),0,0);c.shadowBlur=10*d*k;c.fillStyle='#ffc2cf';c.font='800 62px "Saira Extra Condensed",sans-serif';c.fillText('saniyede',0,84);c.restore();
  c.fillStyle='rgba(255,255,255,.22)';c.fillRect(640,2004,360,14);c.fillStyle='#ff8fa6';c.fillRect(640,2004,360*Math.min(1,bit?1:renk_),14)}
 else{const t=(z%1100)/1100;c.strokeStyle=`rgba(255,194,207,${1-t})`;c.lineWidth=8;c.beginPath();c.arc(540,1890,64+110*t,0,TAU);c.stroke();c.fillStyle='#ffc2cf';c.beginPath();c.arc(540,1890,54-7*Math.sin(t*Math.PI),0,TAU);c.fill()}}
hazir=i=>{$('#k').classList.add('ak');L[i].z.classList.add('gor');if(i!==OY&&(bas0||bit))bas_()};
(function don(){ciz();if(Math.abs(KB.p-OY)<1)oyunCiz(performance.now());requestAnimationFrame(don)})();
yol.focus({preventScroll:true});
