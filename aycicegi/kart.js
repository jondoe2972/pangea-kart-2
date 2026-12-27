'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Kapak", "Laura Gilchrist, Unsplash"], ["Yakından", "Ajinkya Arun Bhosale, Unsplash"], ["Bulduğun açının çiçeği", "Łukasz Rawa, Unsplash"], ["Sabah ve akşam", "Untitled Photo, Unsplash"], ["Kuruyan baş", "Ed Leszczynskl, Unsplash"], ["Çekirdek", "engin akyurt, Unsplash"], ["Son sayfa", "Pascal Debrunner, Unsplash"]],OY=2,NOT='Çekirdek dizimi hesapla çizilir, sonundaki çiçek gerçek fotoğraftır. Sabah ve akşam çiçeği aynı fotoğrafın iki yöne çevrilmiş hâlidir. Bazı fotoğrafların altı ve üstü uzatıldı.';
const S=[
['kapak','<h1>Ayçiçeği</h1><p>Bu tek bir çiçek değil. Kaç çiçek olduğunu görmek için yaklaş.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button>','a','linear-gradient(#0000 46%,#240a36f2 78%)'],
['yakin','<h2>Her nokta ayrı bir çiçek</h2><p>Büyük bir başta binden fazla minik çiçek olur. Kenardakiler önce açar, sıra her gün biraz daha ortaya gelir. Her biri bir çekirdeğe dönüşür.</p><p>Yaprak sandığın sarılar da birer çiçek. Çekirdek vermezler, işleri arıyı çağırmak.</p>','a','linear-gradient(#0000 26%,#240a36ea 58%,#240a36fa 80%)'],
['','','a',''],
['kapak','<div class="gok"></div><div class="gun"><i></i></div><img class="gc k" src="aycicegi/gonca.webp" alt=""><img class="gc b" src="aycicegi/gonca.webp" alt="Güneşe dönmüş genç ayçiçeği"><b class="sa_">Sabah</b><b class="sa_">Akşam</b><div class="alt"><h2>Genci Güneş’i izler</h2><p>Gündüz doğudan batıya döner. Gece sessizce geri döner, şafağı doğuda karşılar.</p><p>Açılınca durur, yüzü doğuda kalır. Sabah çabuk ısınan çiçeğe daha çok arı gelir.</p></div>','x','none'],
['bas','<h2>Neden boynu bükük?</h2><p>Çekirdekler dolunca baş ağırlaşır, sap eğilir. Tarlada bırakılan kuru baş, kuşların kış sofrasıdır.</p><p>Sapı ve kökü de boş durmaz. Çernobil’den sonra bir göletteki zehirli maddeleri çeksin diye suya ayçiçeği ekildi.</p>','a','linear-gradient(#0000 26%,#240a36ea 58%,#240a36fa 80%)'],
['soru','<h2>Elindeki çekirdek</h2><dl><div><dt>Nereden geldi?</dt><dd>Meksika’dan. Orada 4.600 yıl önce ekiliyordu. Avrupa’ya 1510’da İspanyollar getirdi.</dd></div><div><dt>Ne kadar uzar?</dt><dd>Rekor 10,9 metre. Üç katlı bir evin çatısından bakar.</dd></div><div><dt>Türkiye’de ne kadar var?</dt><dd>2025’te 1,25 milyon ton toplandı. Dünyadaki her 100 çekirdeğin 2’si buradan.</dd></div></dl>','a','linear-gradient(#0000 26%,#240a36ea 58%,#240a36fa 80%)'],
['son','<h2>Yüzü doğuya dönük</h2><p>Bir tarlanın yanından geçersen bak: açmış çiçeklerin hepsi aynı yöne bakar. Pusulan yoksa doğu orasıdır.</p><div class="ikili"><button data-git="2">Yine diz</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','linear-gradient(#0000 42%,#240a36f7 66%)']];
/* geçiş: yeni sayfa bir ayçiçeğinin göbeğinden açılır, taç yaprakları ekranı süpürür */
const ay_=(e,W,H)=>[W/2,H*.44,Math.hypot(W/2,H*.56)*1.04*e*(.35+.65*e)];let TY=null;
function yaprak(W){if(TY&&TY.W===W)return TY;const q=document.createElement('canvas'),w=Math.round(W*.34),h=Math.round(W*.92);q.width=w;q.height=h;q.W=W;const c=q.getContext('2d'),g=c.createLinearGradient(0,h,0,0);g.addColorStop(0,'#d96a00');g.addColorStop(.25,'#ffae00');g.addColorStop(.7,'#ffd21a');g.addColorStop(1,'#ffe766');c.fillStyle=g;c.beginPath();c.moveTo(w*.5,0);c.bezierCurveTo(w*1.02,h*.30,w*1.02,h*.72,w*.62,h);c.lineTo(w*.38,h);c.bezierCurveTo(-w*.02,h*.72,-w*.02,h*.30,w*.5,0);c.fill();c.globalCompositeOperation='source-atop';for(let i=-4;i<5;i++){c.strokeStyle=i&1?'rgba(200,90,0,.22)':'rgba(255,250,190,.28)';c.lineWidth=w*.014;c.beginPath();c.moveTo(w*(.5+i*.02),h);c.bezierCurveTo(w*(.5+i*.10),h*.7,w*(.5+i*.10),h*.3,w*.5,0);c.stroke()}const s=c.createLinearGradient(0,0,w,0);s.addColorStop(0,'rgba(150,60,0,.5)');s.addColorStop(.3,'rgba(150,60,0,0)');s.addColorStop(1,'rgba(255,240,150,.22)');c.fillStyle=s;c.fillRect(0,0,w,h);return TY=q}
function kes(z,yeni,e,n,W,H){if(!yeni){z.style.setProperty('--k',e*.35);return}z.style.zIndex=40;const[x,y,r]=ay_(e,W,H);z.style.clipPath=e>.99?'none':`circle(${r.toFixed(1)}px at ${x}px ${y.toFixed(1)}px)`;z.style.setProperty('--k',0)}
function ust(c,e,n,W,H){const[x,y,r]=ay_(e,W,H),t=yaprak(W),b=Math.min(1,e*3.2)*.95,N=17;for(let k=0;k<2;k++)for(let i=0;i<N;i++){c.save();c.translate(x,y);c.rotate((i+k*.5)*2*Math.PI/N+e*1.1);const h=t.height*b*(k?.86:1),w=t.width*Math.max(b,r*2*Math.PI/N*1.5/t.width);if(k<1)c.globalAlpha=1;c.drawImage(t,-w/2,-r-h+4+r*.03,w,h);c.restore()}}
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
/* ---- çekirdek dizme: açı değiştikçe desen akar, 137,5'te boşluk kalmaz ---- */
const O=L[OY].m,ox=O.getContext('2d'),K=L[OY].t,U=KB.u={mod:'bekle',t:0,a:112,el:false,yk:0,b:0};let W=0,H=0,gd=1;const AL=137.508,N=560;
const GR=new Image;GR.src=KLS+'/gercek.webp';let TH=[];
function tohum(){TH=[['#c6e04a','#5f8a16'],['#ffd93a','#c97a00'],['#ffb01f','#8a3d06'],['#8a4a22','#2c0f0a']].map(([a,b])=>{const q=document.createElement('canvas'),s=96;q.width=q.height=s;const c=q.getContext('2d'),g=c.createRadialGradient(s*.42,s*.36,2,s*.5,s*.5,s*.5);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.beginPath();c.moveTo(s*.97,s*.5);c.bezierCurveTo(s*.80,s*.98,s*.10,s*.98,s*.04,s*.5);c.bezierCurveTo(s*.10,s*.02,s*.80,s*.02,s*.97,s*.5);c.fill();c.strokeStyle='#ffffff55';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(s*.24,s*.36);c.quadraticCurveTo(s*.45,s*.20,s*.68,s*.30);c.stroke();return q})}
function mod(m){U.mod=m;K.dataset.mod=m}
function yaz_(){const y=Math.max(0,1-Math.abs(U.a-AL)/12),e=$('#aci');e.textContent=(U.mod==='bitti'?137.5:U.a).toFixed(1).replace('.',',')+'°';e.style.setProperty('--y',Math.round(y*100)+'%')}
KB.gec=()=>false;let px_=0;
yol.addEventListener('pointerdown',e=>{px_=e.clientX;U.bas=Math.abs(KB.p-OY)<.02});
yol.addEventListener('pointermove',e=>{if(!U.bas||U.mod!=='bekle'||Math.abs(KB.p-OY)>.02)return;const d=e.clientX-px_;px_=e.clientX;if(!d)return;U.el=true;const u=Math.abs(U.a-AL);U.a=sin(90,170,U.a+d*(u<2?.02:u<7?.045:.11))});
for(const q of['pointerup','pointercancel'])yol.addEventListener(q,()=>{U.bas=false});
K.addEventListener('click',e=>{if(e.target.closest('.baska')){U.a=150;U.el=false;U.b=0;U.yk=0;mod('bekle')}});
function ciz_(){const c=ox,x=W/2,y=H*.42,R=Math.min(W*.46,H*.25),s=R/Math.sqrt(N),b=U.b,z=Math.min(1,Math.max(0,(b-.5)/1.5)),e=z*z*(3-2*z),R2=Math.max(W*.62,H*.40),RR=R+(R2*1.0-R)*e;c.setTransform(gd,0,0,gd,0,0);c.fillStyle='#240a36';c.fillRect(0,0,W,H);
const g=c.createRadialGradient(x,y,0,x,y,R*1.9);g.addColorStop(0,'rgba(150,60,190,.55)');g.addColorStop(1,'rgba(150,60,190,0)');c.fillStyle=g;c.fillRect(0,0,W,H);
if(e<1){const a=U.a*Math.PI/180,k=RR/R,q=s*1.02*k*(1+.16*Math.sin(Math.min(1,b*2)*Math.PI));c.globalAlpha=1-Math.max(0,e-.35)/.65;for(let n=N-1;n>=0;n--){const r=s*Math.sqrt(n+.4)*k,f=n*a+U.t*.05,i=n<70?0:n<230?1:n<400?2:3,X=x+r*Math.cos(f),Y=y+r*Math.sin(f),C=Math.cos(f)*gd,S=Math.sin(f)*gd;c.setTransform(C,S,-S,C,X*gd,Y*gd);c.drawImage(TH[i],-q,-q*.86,q*2,q*1.72)}c.setTransform(gd,0,0,gd,0,0);c.globalAlpha=1}
if(e>0&&GR.naturalWidth){const w=RR*2/.86;c.globalAlpha=e*e;c.drawImage(GR,x-w*.505,y-w*.52,w,w);const g2=c.createLinearGradient(0,H*.58,0,H*.80);g2.addColorStop(0,'#240a3600');g2.addColorStop(1,'#240a36');c.fillStyle=g2;c.fillRect(0,H*.58,W,H*.42);c.globalAlpha=1}}
hazir=()=>{};
function olc(){gd=Math.min(2,devicePixelRatio||1);W=yol.clientWidth;H=yol.clientHeight;O.width=W*gd;O.height=H*gd}
tohum();mod('bekle');olc();addEventListener('resize',olc);let once=0;
(function don(z){const d=Math.min(.05,(z-once)/1000||0);once=z;ciz();if(!document.hidden&&Math.abs(KB.p-OY)<1){U.t+=d;if(U.mod==='bekle'){if(!U.el)U.a=118+12*Math.sin(U.t*.35);U.yk=U.el&&Math.abs(U.a-AL)<.35?U.yk+d:0;if(U.yk>.22){U.bas=false;mod('bitti');try{navigator.vibrate?.(30)}catch(_){}}}else{U.a+=(AL-U.a)*(1-Math.exp(-d*9));U.b+=d}yaz_();if(Math.abs(KB.p-OY)<.002||!(U.kare=(U.kare||0)+1&3))ciz_()}requestAnimationFrame(don)})(0);
yol.focus({preventScroll:true});
