'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Sigiriya kayası (kapak, yağmur sahnesi)", "dronepicr, Wikimedia Commons, CC BY 2.0"], ["Sigiriya ve çevresi", "dronepicr, Wikimedia Commons, CC BY 2.0"], ["Kayanın tepesi", "dronepicr, Wikimedia Commons, CC BY 2.0"], ["Aslan kapısı", "Himam123, Wikimedia Commons, CC BY-SA 4.0"], ["Aslan patisi", "Michael Gunther, Wikimedia Commons, CC BY-SA 4.0"], ["Duvar resimleri (geçişteki sıva da bundan)", "Prof Ranga Sai, Wikimedia Commons, CC BY-SA 4.0"], ["Duvar resmi", "Cherubino, Wikimedia Commons, CC BY-SA 3.0"], ["Bahçeler", "Çeken bilinmiyor, Wikimedia Commons, CC BY-SA 3.0"], ["Kayalar ve merdiven", "Dan Lundberg, Wikimedia Commons, CC BY-SA 2.0"], ["Tepeye çıkan ziyaretçiler", "Dan Lundberg, Wikimedia Commons, CC BY-SA 2.0"]],OY=7,NOT='Yağmur sahnesinde Sigiriya’nın gerçek fotoğrafı akşam rengine boyandı. Havuz, yağmur ve fıskiyeler canlandırmadır.';
const S=[
['kapak','<h1>Sigiriya</h1><div class="onde"></div><div class="alt"><p>Sri Lanka ormanının ortasında 180 metre yükselen bir kayanın tepesine kurulmuş, 1.500 yıllık bir saray şehridir.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button></div>','x',''],
['neden','<h2>Kral neden kayaya taşındı?</h2><p>Kaşyapa 477’de babasını devirdi ve tahtı ele geçirdi. Tahtın asıl adayı olan <b>üvey kardeşi</b> Hindistan’a kaçtı.</p><p>Kaşyapa başkenti bırakıp bu dik kayaya yerleşti. Kardeşinin bir gün orduyla döneceğini biliyordu.</p>','a',''],
['tepe','<h2>Tepede bir saray vardı</h2><p>Kayanın üstü düzdür. Kral oraya odalar, teraslar ve bahçeler yaptırdı. Ortadaki <b>büyük havuz</b> kayanın içine oyuldu.</p><p>Havuz bugün de su tutuyor. Fotoğraftaki kırmızı çizgiler sarayın tuğla temelleri.</p>','a',''],
['aslan','<h2>Saraya aslanın içinden girilirdi</h2><p>Merdivenin başında tuğladan dev bir <b>aslan</b> oturuyordu. Ziyaretçiler aslanın içinden geçerek yukarı çıkardı.</p><p>Sigiriya adı da buradan gelir ve “aslan kayası” demektir.</p>','a',''],
['bas','<h2>Aslanın başına ne oldu?</h2><p>Başı ve gövdesi yüzyıllar içinde <b>çöktü.</b> Geriye bir insandan daha yüksek iki pati kaldı.</p><p>Patiler uzun süre toprağın altındaydı. Arkeolog H. C. P. Bell onları 1898’deki kazıda buldu.</p>','a',''],
['kiz','<h2>Kaya bir resim duvarıydı</h2><p>Kayanın batı yüzüne bulutların arasından çıkan <b>kadınlar</b> çizildi. Eski yazılarda 500 kadından söz edilir.</p><p>Bugün yirmi kadarı duruyor. Boyaları 1.500 yıl sonra bile canlı.</p>','a',''],
['yuz','<h2>Bu kadınlar kimdi?</h2><p>Kimse kesin bilmiyor. Kralın eşleri, saray görevlileri ya da <b>hayali kadınlar</b> olabilirler.</p><p>1967’de birileri resimlerin üstüne boya döktü. Uzmanlar resimleri ancak aylar süren bir çalışmayla kurtardı.</p>','a',''],
['oyun','','sulu',''],
['bahce','<h2>Bahçesi cetvelle çizilmiş gibi</h2><p>Kayanın önünde havuzlar ve yollar <b>iki yana eşit</b> dizilir. Dünyanın en eski düzenli bahçelerinden biridir.</p><p>Su yerin altındaki kanallardan akar. Bazı fıskiyeler yağmur mevsiminde bugün de fışkırıyor.</p>','a',''],
['orman','<h2>Hikâye kötü bitti</h2><p>Kardeşi 495’te orduyla geri döndü. Kaşyapa kayadan inip savaştı ama <b>askerleri onu yalnız bıraktı.</b></p><p>Yeni kral başkenti eski yerine taşıdı. Saray, yapılışından yaklaşık 18 yıl sonra boşaldı.</p>','a',''],
['cikis','<h2>Bugün tepeye çıkılıyor</h2><p>Yukarı yaklaşık <b>1.200 basamak</b> var. Çıkıp inmek çoğu kişinin bir iki saatini alır.</p><p>Yolun bir bölümü kayaya asılı demir merdivenlerden geçer. Kalabalık ve sıcak yüzünden sabah erken gitmek en iyisidir.</p>','a',''],
['sorular','<h2>Merak edilenler</h2><dl><div><dt>Nerede?</dt><dd>Sri Lanka’nın ortasında, ormanla kaplı bir ovada.</dd></div><div><dt>Ne kadar yüksek?</dt><dd>Çevresindeki ormandan 180 metre yükselir. Tepesi denizden 349 metre yukarıdadır.</dd></div><div><dt>Nasıl yeniden bulundu?</dt><dd>İngiliz subay Jonathan Forbes 1831’de at sırtında dönerken çalılarla kaplı tepeyi gördü.</dd></div><div><dt>Ayna duvar nedir?</dt><dd>Kralın yanından geçerken kendini görebildiği, çok parlak sıvalı bir duvardı. Eski ziyaretçiler üstüne yüzlerce şiir yazdı.</dd></div></dl>','u','sef'],
['bitis','<h2>Bir kralın korkusu geride kaldı</h2><p>Kaşyapa burayı kardeşinden saklanmak için yaptırdı. Bugün aynı kayaya her yıl <b>yüz binlerce insan</b> tırmanıyor.</p><div class="ikili"><button data-git="7">Yağmur yağdır</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','']];
const kos=(a,b,x)=>Math.min(b,Math.max(a,x)),yu=x=>x*x*(3-2*x),kad=(a,b,x)=>yu(kos(0,1,(x-a)/(b-a)));
/* geçiş: eski sıva parça parça dökülür, altından yeni sayfa çıkar */
const TAU=Math.PI*2,SV=new Image();SV.src='sigiriya/siva.webp';
const NX=5,NY=9,RS=(a,b)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s)},KN=[];
{const N=(i,j)=>[(i+(i>0&&i<NX?(RS(i,j)-.5)*.74:0))/NX,(j+(j>0&&j<NY?(RS(j+9,i+4)-.5)*.74:0))/NY],ar=(a,b,s)=>{const L=[];for(let q=1;q<4;q++){const u=q/4,d=(RS(s,q)-.5)*.055;L.push([a[0]+(b[0]-a[0])*u+(b[1]-a[1])*d*2,a[1]+(b[1]-a[1])*u-(b[0]-a[0])*d*2])}return L};
 const Y={},ke=(i,j,k,l)=>{const s=`${i},${j},${k},${l}`;return Y[s]||(Y[s]=ar(N(i,j),N(k,l),i*7+j*13+k*3+l*5))};
 for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const P=[N(i,j),...ke(i,j,i+1,j),N(i+1,j),...ke(i+1,j,i+1,j+1),N(i+1,j+1),...[...ke(i,j+1,i+1,j+1)].reverse(),N(i,j+1),...[...ke(i,j,i,j+1)].reverse()];let x=0,y=0;for(const p of P){x+=p[0];y+=p[1]}KN.push({P,x:x/P.length,y:y/P.length,t:.03+.50*(1-(j+.5)/NY)+(RS(i+2,j+5)-.5)*.16,d:RS(j,i)-.5,s:RS(i+31,j+7)})}}
function kes(z,yeni,e,n,W,H){const s=z.style;s.setProperty('--k','0');if(!yeni)return;let p='';for(const c of KN)if(e>c.t+.05){p+='M'+c.P.map(q=>(q[0]*W).toFixed(1)+' '+(q[1]*H).toFixed(1)).join('L')+'Z'}s.clipPath=e>.999?'none':p?`path("${p}")`:'inset(0 0 100% 0)'}
const temiz=()=>{};let DS=null;
function ust(c,e,n,W,H){if(e<=.002||e>=.998||!SV.naturalWidth)return;if(!DS)DS=c.createPattern(SV,'repeat');
 for(const k of KN){const u=(e-k.t)/.40;if(u<=0||u>=1)continue;const x=k.x*W,y=k.y*H,b=kos(0,1,u/.13),f=kos(0,1,(u-.13)/.87),dy=f*f*H*1.25,dx=k.d*W*.35*f;c.save();c.translate(x+dx,y+dy);c.rotate(k.d*3.2*f);c.scale(1-.14*b,(1-.14*b)*(1-.55*f*Math.abs(Math.sin(f*4+k.s*3))));c.beginPath();k.P.forEach((q,i)=>c[i?'lineTo':'moveTo'](q[0]*W-x,q[1]*H-y));c.closePath();c.globalAlpha=b*.35;c.save();c.translate(3,9);c.fillStyle='#000';c.fill();c.restore();c.globalAlpha=b;DS.setTransform(new DOMMatrix([.55,0,0,.55,-80-k.s*220,-90-(k.d+.5)*200]));c.fillStyle=DS;c.fill();c.fillStyle=k.s>.5?'#a8482a40':'#ffffff1c';c.fill();c.lineWidth=2;c.strokeStyle='#fff6';c.stroke();c.restore()}}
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
/* ---- yağmur yağdır, fıskiyeler yükselsin ---- */
const C=L[OY].m,c2=C.getContext('2d'),MZ=new Image();MZ.src='sigiriya/manzara.webp';
const M=$('#yagdir');let ya=0,yg=0,su=0,on='',za=0,ne=0,yn=-1;const DM=[],FS=[],HL=[];
const YZ=['Parmağını düğmede tut ve bahçeye yağmur yağdır.','Yağmur havuzda toplanıyor. Su yükseldikçe kanala basınç yapıyor.','Fıskiyeleri çalıştıran şey yalnız bu basınç. Motor da pompa da yok.','Yağmur durunca su iner ve fıskiyeler söner. İstersen yeniden dene.'];
const yaz=i=>{if(i===yn)return;yn=i;$('#ys').textContent=YZ[i]};
const bas=ev=>{ya=1;try{M.setPointerCapture(ev.pointerId)}catch(e){}},bir=()=>{ya=0};
M.addEventListener('pointerdown',bas);M.addEventListener('pointerup',bir);M.addEventListener('pointercancel',bir);M.addEventListener('contextmenu',e=>e.preventDefault());M.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){ya=1;e.preventDefault()}});M.addEventListener('keyup',bir);M.addEventListener('blur',bir);
function oyunCiz(z){const W=yol.clientWidth,H=yol.clientHeight,d=Math.min(2,devicePixelRatio||1),w=Math.round(W*d),h=Math.round(H*d);if(!MZ.naturalWidth)return;if(on!==w+'x'+h){on=w+'x'+h;C.width=w;C.height=h}
 const dt=Math.min(50,z-za||16)/1000;za=z;yg+=((ya?1:0)-yg)*Math.min(1,dt*4);su=kos(0,1,su+(ya?dt/6:-dt/16));ne=Math.max(ne,su);
 yaz(ne<.04?0:su>.55?2:ne>.55&&!ya&&su<.34?3:1);
 const c=c2;c.setTransform(d,0,0,d,0,0);c.fillStyle='#081422';c.fillRect(0,0,W,H);
 const ih=Math.max(H*.40,W*1024/1080),iw=ih*1080/1024,ix=(W-iw)/2,cy=H*.40,uy=cy-ih;c.drawImage(MZ,ix,uy,iw,ih);if(uy>0){c.fillStyle='#0c2140';c.fillRect(0,0,W,uy+1)}
 /* havuzdaki yansıma: ince dilimler dalgalanır */
 const by=H*.655,n=54,dh=(by-cy)/n;for(let i=0;i<n;i++){const u=i/n,s=Math.sin(u*46-z*.0026)*(1.2+u*5)*(1+yg*1.3)+Math.sin(u*17+z*.0017)*2,sy=1024*(1-(i+1)/n*.80);c.drawImage(MZ,0,sy,1080,1024*.80/n+1,ix+s,cy+i*dh,iw,dh+1)}
 let g=c.createLinearGradient(0,cy,0,by+H*.03);g.addColorStop(0,'#0a1c3055');g.addColorStop(.7,'#08182acc');g.addColorStop(1,'#081422');c.fillStyle=g;c.fillRect(0,cy,W,H-cy);g=c.createLinearGradient(0,cy-H*.05,0,cy+3);g.addColorStop(0,'#08142200');g.addColorStop(1,'#081422ee');c.fillStyle=g;c.fillRect(0,cy-H*.05,W,H*.05+2);
 /* bulut karanlığı */
 g=c.createLinearGradient(0,0,0,H*.22);g.addColorStop(0,`rgba(6,12,22,${.25+yg*.6})`);g.addColorStop(1,'rgba(6,12,22,0)');c.fillStyle=g;c.fillRect(0,0,W,H*.22);
 /* yağmur */
 if(yg>.03)for(let i=0;i<yg*7;i++)if(DM.length<190)DM.push({x:Math.random()*W*1.1,y:-20-Math.random()*60,h:H*(1.05+Math.random()*.4),b:cy+Math.random()*(by-cy)*.92});
 c.strokeStyle='#cfe6ff66';c.lineWidth=1.3;c.beginPath();for(let i=DM.length;i--;){const p=DM[i];p.y+=p.h*dt;p.x-=p.h*.07*dt;if(p.y>p.b){HL.push({x:p.x,y:p.b,t:0});DM.splice(i,1);continue}c.moveTo(p.x,p.y);c.lineTo(p.x+1.4,p.y-19)}c.stroke();
 /* fıskiyeler: yükseklik havuzdaki suya bağlı */
 const gu=kad(.12,1,su),F=[[.14,.60,.72],[.36,.545,.9],[.64,.545,.9],[.86,.60,.72]];
 for(const[fx,fy,k]of F){const x=W*fx,y=H*fy,yk=H*.30*gu*k,v=Math.sqrt(2*900*yk);c.fillStyle='#1d3346';c.beginPath();c.ellipse(x,y,15*k+4,5*k+1,0,0,7);c.fill();c.fillStyle='#040b14';c.beginPath();c.ellipse(x,y-1,7*k,2.4*k,0,0,7);c.fill();if(gu>.02)for(let i=0;i<3;i++)if(FS.length<1300)FS.push({x,y,vx:(Math.random()-.5)*(26+v*.10),vy:-v*(.90+Math.random()*.12),b:y+(Math.random()-.4)*10,r:.8+Math.random()*1.5,t:0})}
 c.globalCompositeOperation='lighter';for(let i=FS.length;i--;){const p=FS[i];p.t+=dt;p.vy+=900*dt;const ox=p.x,oy=p.y;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.vy>0&&p.y>p.b){if(Math.random()<.12)HL.push({x:p.x,y:p.b,t:0});FS.splice(i,1);continue}c.strokeStyle=p.vy<0?'#d8f2ff8c':'#b4dcf266';c.lineWidth=p.r;c.beginPath();c.moveTo(ox-p.vx*.006,oy-p.vy*.012);c.lineTo(p.x,p.y);c.stroke()}
 c.lineWidth=1;for(let i=HL.length;i--;){const q=HL[i];q.t+=dt*1.7;if(q.t>1||HL.length>240){HL.splice(i,1);continue}const r=3+q.t*13;c.strokeStyle=`rgba(200,230,255,${.34*(1-q.t)})`;c.beginPath();c.ellipse(q.x,q.y,r,r*.32,0,0,7);c.stroke()}c.globalCompositeOperation='source-over'}
hazir=i=>{$('#k').classList.add('ak');L[i].z.classList.add('gor')};
(function don(){ciz();if(Math.abs(KB.p-OY)<1)oyunCiz(performance.now());requestAnimationFrame(don)})();
yol.focus({preventScroll:true});
