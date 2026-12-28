'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Soyuz roketi rampada, kapak", "Bill Ingalls, Kamu malı, Wikimedia Commons"], ["Baykonur Üssü uzaydan", "Alexander Gerst, CC BY-SA 2.0, Wikimedia Commons"], ["Üste otlayan develer", "Ninaras, CC BY 4.0, Wikimedia Commons"], ["Trenle taşınan Soyuz roketi", "Aubrey Gemignani, Kamu malı, Wikimedia Commons"], ["Rampada bekleyen Soyuz roketi, alttan", "Bill Ingalls, Kamu malı, Wikimedia Commons"], ["Buran, taşıyıcı uçağın üstünde, 1989", "MASTER SGT. DAVE CASEY, Kamu malı, Wikimedia Commons"], ["Bozkıra inen Soyuz kapsülü", "NASA, Kamu malı, Wikimedia Commons"], ["Oyundaki rampa ve roket", "Bill Ingalls, Kamu malı, Wikimedia Commons"], ["Roketin alevi", "Bill Ingalls, Kamu malı, Wikimedia Commons"], ["Baykonur’da gün batımı", "Bill Ingalls, Kamu malı, Wikimedia Commons"]],OY=7,NOT='Fotoğraflar ekrana göre kırpıldı. Kapakta, develerde ve gün batımında gökyüzü yukarı doğru uzatıldı. Oyunda roket, alevi ve rampa üç ayrı parçaya ayrıldı; dumanı bilgisayar çiziyor.';
const S=[
['kapak','<h1>Baykonur</h1><div class="alt"><b>İlk uydu da uzaya çıkan ilk insan da Kazakistan bozkırındaki bu üsten fırlatıldı.</b><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button></div>','x','none'],
['ad','<h2>Adı düşmanı yanıltmak içindi</h2><p>Asıl Baykonur, buradan yaklaşık 320 kilometre uzaktaki küçük bir maden kasabasıydı. Sovyetler üssün yerini gizlemek için onun adını kullandı.</p><p>Çoğu kaynak böyle anlatıyor. Oysa bir Amerikan casus uçağı gerçek yeri daha 1957’de bulup fotoğraflamıştı.</p>','a','linear-gradient(#5a281a00 34%,#5a281ad0 62%)'],
['kira','<h2>Rusya bu üssü kiralıyor</h2><p>Sovyetler Birliği dağılınca üs Kazakistan’da kaldı. Rusya her yıl 115 milyon dolar kira ödüyor. Anlaşma 2050’de bitiyor.</p><p>Yaklaşık 6.700 kilometrekarelik bu alan İstanbul’dan büyük. Rayların yanında develer otluyor, üssün şehrinde Rus polisi de Kazak polisi de var.</p>','u','none'],
['tren','<h2>Roket rampaya trenle gider</h2><p>Soyuz roketi yan yatmış hâlde raylarda taşınır. Rampaya varınca dik duruma getirilir.</p><p>Uçacak astronotlar bu yolculuğu izlemez, çünkü uğursuz sayılır.</p>','a','linear-gradient(#060f3000 45%,#060f30d8 68%)'],
['adet','<h2>Kalkıştan önce hep aynı âdetler</h2><p>Astronotlar uçuştan önce burada bir ağaç diker. Kalkıştan önceki gece de hep aynı eski filmi izlerler.</p><p>Bazıları yolda otobüsün arka tekerleğine çiş yapar. Bunu ilk kez Gagarin’in yaptığı anlatılıyor.</p>','a','linear-gradient(#0b1c2600 42%,#0b1c26e0 66%)'],
['buran','<h2>Tek kez uçan uzay mekiği</h2><div id="bu"><i></i><p>Sovyetlerin uzay mekiği Buran 1988’de içinde kimse yokken uçtu. Dünya’yı iki kez dolaştı ve kendi kendine indi.</p><p>Para bitince proje de bitti. 2002’de hangarın çatısı çöktü, sekiz işçi öldü ve Buran parçalandı.</p><p>Uçmamış iki mekik ise terk edilmiş bir hangarda kaldı.</p></div>','x','none'],
['inis','<h2>Bozkıra gökten inenler</h2><p>Uzaydan dönen astronotlar Kazakistan bozkırına paraşütle iner. Kapsülün dışı bu yolda kavrulur.</p><p>Fırlatılan roketlerin boş parçaları da yere düşer. Köylüler yıllarca bu metalleri toplayıp sattı. Ama bazı parçalarda çok zehirli yakıt kalabiliyordu.</p>','u','none'],
['oyun','','x','none'],
['son','<h2>Hâlâ çalışıyor</h2><p>Gagarin’in kalktığı ünlü rampadan 2019’dan beri roket fırlatılmıyor. Orası müze olacak.</p><p>Kasım 2025’te kullanılan öteki rampa bir kalkışta hasar gördü. Onarıldı ve Mart 2026’da oradan yeniden roket fırlatıldı.</p><div class="ikili"><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','u','none']];
/* geçiş: roket aşağıdan yukarı kalkar, arkasında açılan duman yolundan yeni sayfa görünür */
const RK=new Image,AL=new Image;RK.src='baykonur/r.avif';AL.src='baykonur/a.avif';
const rs=n=>{const s=Math.sin(n*127.1+31.7)*43758.5453;return s-Math.floor(s)};const DM=[0,1,2].map(q=>{const b=document.createElement('canvas'),c=b.getContext('2d');b.width=b.height=160;for(let i=0;i<30;i++){const n=i+q*70,a=rs(n)*6.283,m=Math.sqrt(rs(n+40))*42,x=80+Math.cos(a)*m,y=80+Math.sin(a)*m,r=16+rs(n+90)*22,g=c.createRadialGradient(x-r*.25,y-r*.35,0,x,y,r),v=222+rs(n+9)*30|0;g.addColorStop(0,`rgba(${v+3},${v},${v-4},.62)`);g.addColorStop(.55,`rgba(${v-22},${v-26},${v-30},.34)`);g.addColorStop(1,`rgba(${v-40},${v-44},${v-46},0)`);c.fillStyle=g;c.fillRect(0,0,160,160)}return b});
const taban=(e,H)=>H*1.30-(H*2.02)*Math.pow(e,1.32),yari=(e,y,b,W,H)=>y<b?0:W*Math.sqrt(sin(0,1,(y-b)/(H*.09)))*(.10+.9*Math.pow((y-b)/H,.85)+.5*sin(0,1,(e-.55)/.4));
function kes(z,yeni,e,n,W,H){if(yeni){const b=taban(e,H)+H*.03,s=[],d=[];for(let i=0;i<=16;i++){const y=sin(0,H,b)+(H-sin(0,H,b))*i/16,w=yari(e,y,b,W,H);s.push(`${(W/2-w).toFixed(1)}px ${y.toFixed(1)}px`);d.unshift(`${(W/2+w).toFixed(1)}px ${y.toFixed(1)}px`)}z.style.clipPath=b>=H?'inset(100% 0 0 0)':`polygon(${s.concat(d)})`}else z.style.setProperty('--k',.15*Math.min(1,e*2.4))}
function roket(c,x,b,h,g,ale){/* taban ortası x,b; boy h; alev uzunluğu ale */const w=h/6;if(ale>0){const a=h*.62*ale,q=w*1.28;c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.5;const s=c.createRadialGradient(x,b+h*.06,0,x,b+h*.06,h*.42);s.addColorStop(0,'#ffcf7a');s.addColorStop(1,'#ff8a2000');c.fillStyle=s;c.fillRect(x-h*.42,b-h*.36,h*.84,h*.84);c.restore();c.drawImage(AL,x-q/2-w*.02,b-h*.012,q,a)}c.drawImage(g,x-w*.505,b-h,w,h)}
function ust(c,e,n,W,H){const b=taban(e,H),h=H*.62;if(e>.99)return;
 for(let i=0;i<26;i++)for(const y of[-1,1]){const t=i/25,q=b+H*.05+(H*1.15-b)*t*1.02;if(q<b||q>H*1.15)continue;const w=yari(e,q,b+H*.03,W,H),r=W*(.13+.16*rast(i+y*40))*(.75+.6*sin(0,1,(q-b)/H)),x=W/2+y*(w+r*.05);if(x<-r||x>W+r)continue;c.save();c.translate(x,q+Math.sin(e*9+i)*6);c.rotate(e*y*1.6+i);c.globalAlpha=sin(0,1,(1-e)*7);c.drawImage(DM[i%3],-r,-r,r*2,r*2);c.restore()}
 roket(c,W/2,b,h,RK,1+.05*Math.sin(e*90))}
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
/* ---- geri sayım: 10'dan 6'ya kadar görünür, sonra içinden sayılır; dokununca roket kalkar ---- */
const O=L[OY].m,ox=O.getContext('2d'),K=L[OY].t,U=KB.u={mod:'bekle',t:0,k:0,f:null};let W=0,H=0,gd=1;
const ZM=new Image,DR=new Image;ZM.src=KLS+'/zemin.avif';DR.src=KLS+'/s.avif';
function mod(m){U.mod=K.dataset.mod=m;const o=m==='oyna'||m==='kalk';yol.style.overflowY=o?'hidden':'';yol.style.touchAction=o?'none':'';if(m==='kalk')$('.ust',K).style.display='none';else $('.ust',K).style.display=''}
const say=$('.say',K),ne=$('.not',K);
function basla(){U.t=0;U.k=0;U.f=null;say.textContent='10';say.className='say';ne.textContent='';KB.git(OY);mod('oyna')}
function kalk(gectim){if(U.mod!=='oyna')return;U.f=gectim?null:U.t-10;U.k=0;const f=U.f,a=f===null?0:Math.abs(f);$('.sonuc h2',K).textContent=f===null?'Roket kalktı!':a<.15?'Tam zamanında!':`${a.toFixed(1).replace('.',',')} saniye ${f<0?'erken':'geç'} bastın`;mod('kalk')}
KB.gec=()=>{if(U.mod==='oyna'){kalk(1);return true}if(U.mod==='kalk'){U.k=9;return true}};
K.addEventListener('click',e=>{if(e.target.closest('.basla,.tekrar')){e.stopPropagation();basla()}});
$('#k').addEventListener('pointerdown',e=>{if(U.mod==='oyna'&&U.t>5.2&&!e.target.closest('button'))kalk()});
addEventListener('keydown',e=>{if(U.mod==='oyna'&&(e.key===' '||e.key==='Enter')&&!e.target.closest?.('button')){e.preventDefault();if(U.t>5.2)kalk()}});
function duman(c,x,y,r,i,a,d){c.save();c.globalAlpha=a;c.translate(x,y);c.rotate(i+d);c.drawImage(DM[i%3],-r,-r,r*2,r*2);c.restore()}
function oyunCiz(d,z){const c=ox;if(U.mod==='oyna'){U.t+=d;const n=10-Math.floor(U.t);if(n>=6){say.textContent=n;ne.textContent='Sayıları takip et'}else{if(say.className!=='say sor'){say.textContent='?';say.className='say sor';ne.textContent='İçinden saymaya devam et, sıfırda dokun'}}if(U.t>16)kalk()}
 if(U.mod==='kalk'){U.k+=d;if(U.k>3.6)mod('bitti')}
 const s=Math.max(W/1080,H/2338),X=(W-1080*s)/2,Yy=H-2338*s,k=U.mod==='kalk'?U.k:U.mod==='bitti'?9:0,sar=k>0&&k<2.6?Math.sin(z*.09)*2.2*(1-k/2.6):0;c.setTransform(gd,0,0,gd,0,0);if(!ZM.naturalWidth)return;
 c.save();c.translate(X+sar,Yy);c.scale(s,s);c.drawImage(ZM,0,0,1080,2338);const b=2130-Math.max(0,k-.45)**2.1*430,h=1305;
 if(b>-900)roket(c,540,b,h,k>.05?RK:DR,k>.05?sin(0,1.15,k*1.6)*(1+.06*Math.sin(z*.05)):0);
 /* rampadaki buhar, sonra kalkış dumanı */const g=sin(0,1,(k-.1)/1.5),so=k>8?.55:1;for(let i=0;i<16;i++){const u=rast(i)-.5,o=((z*.00012*(1+rast(i+5))+rast(i+9))%1);if(k<=0||k>8)duman(c,540+u*300+o*70,2215-o*110+rast(i+3)*40,46+o*70,i,.75*Math.sin(o*3.14),o);
  if(g>0){const y=i%2?1:-1,m=g*(.35+.65*rast(i+20));duman(c,540+y*m*620,2235-m*170*rast(i+31),(80+300*g*(.5+.5*rast(i+44))),i,.95*so*Math.min(1,g*2.2),k*.25)}}
 c.restore();
 if(U.mod!=='oyna'){const g=c.createLinearGradient(0,H*.66,0,H);g.addColorStop(0,'#0b131a00');g.addColorStop(.55,U.mod==='bekle'?'#0b131a80':'#0b131ae0');c.globalAlpha=U.mod==='kalk'?sin(0,1,(U.k-2.8)/.8):1;c.fillStyle=g;c.fillRect(0,H*.66,W,H*.34);c.globalAlpha=1}}
hazir=i=>{$('#kapat').style.color=i===6?'#1c1610':'';$('#kapat').style.filter=i===6?'none':'';if((U.mod==='oyna'||U.mod==='kalk')&&i!==OY)mod('bekle')};
document.addEventListener('visibilitychange',()=>{once=0});
function olc(){gd=Math.min(2,devicePixelRatio||1);W=yol.clientWidth;H=yol.clientHeight;O.width=W*gd;O.height=H*gd}
mod('bekle');olc();addEventListener('resize',olc);let once=0;
(function don(z){const d=Math.min(.1,(z-once)/1000||0);once=z;ciz();if(!document.hidden&&Math.abs(KB.p-OY)<1)oyunCiz(d,z||0);requestAnimationFrame(don)})(0);
yol.focus({preventScroll:true});
