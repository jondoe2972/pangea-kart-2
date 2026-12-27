'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Kapaktaki döner", "engin akyurt, Unsplash"], ["Adana kebabı", "Suad Kamardeen, Unsplash"], ["Köz üstünde yatık şiş", "Kürşad Ç., Unsplash"], ["Dönerci, 1855", "James Robertson, Kamu malı, Wikimedia Commons"], ["Döner ve bıçak", "Carlos Torres, Unsplash"], ["İskender kebap, Bursa", "Derbrauni, CC BY 4.0, Wikimedia Commons"], ["Berlin döneri", "Sarazyn, düzenleyen Itzuvit, CC BY 2.5, Wikimedia Commons"], ["Yunan gyrosu", "Bruna Santos, Unsplash"], ["Meksika takosu", "Tai's Captures, Unsplash"], ["Geçişteki dilimler", "Jonathunder, CC BY-SA 3.0, Wikimedia Commons"], ["Geçişteki bıçak", "Richard Iwaki, Unsplash"]],OY=-1,NOT='Yemeklerin hepsi gerçek fotoğraftır. Geçişte düşen dilimler de gerçek bir döner fotoğrafından tek tek kesildi, bıçağın üstündeki marka silindi. Bazı fotoğraflar biraz aydınlatıldı, üst ve alt kısımları kendi renkleriyle uzatıldı.';
const OK0='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>',AL='linear-gradient(#0a1a4a00 36%,#0a1a4ae0 51%,#0a1a4a 61%)';
const S=[
['kapak','<h1><span>Kebap</span><span>ve Döner</span></h1><div class="alt"><b>Bugün bütün dünyanın yediği döner, Osmanlı topraklarında doğdu.</b><button id="kaydir" data-git="1">'+OK0+'Yukarı kaydır</button></div>','x','none'],
['adana','<h2>Döner de bir kebaptır</h2><p>Kebap Arapçadan gelen bir söz, ateşte pişmiş et demek. Yani şiş de Adana da döner de kebaptır.</p><p>Aralarındaki fark etin nasıl kesildiği ve ateşin nerede durduğu. Adana’da kıyma şişe sarılır, dönerde ince et yaprakları üst üste dizilir.</p>','a',AL],
['yatay','<h2>Önce yatık dönüyordu</h2><p>Osmanlı’da et en az 1600’lerden beri yatık şişte, ateşin üstünde çevriliyordu.</p><p>Erzurum’un cağ kebabı bugün de böyle pişer. Odun ateşinde döner, pişen yeri kesilip küçük bir şişe geçirilir.</p><p>Cağ, işte o küçük şişin adı.</p>','a',AL],
['mavi','<h2>1855’ten bir dönerci</h2><p>Bilinen en eski döner fotoğrafı bu. İngiliz fotoğrafçı James Robertson Osmanlı topraklarında çekti.</p><p>Ortadaki dik şişe bak. Et 170 yıl önce de bugünkü gibi diziliyordu.</p><img class="rob" src="doner/robertson.webp" alt="1855’te çekilmiş dönerci fotoğrafı">','x','none'],
['koyu','<h2>Şişi dikine kim çevirdi?</h2><p>Kesin bilinmiyor. Kastamonu’da 1830’larda Hamdi Usta’nın yaptığı anlatılır, Bursa’da ise İskender Efendi’nin.</p><p>Neden işe yaradığı belli. Ateş yanda durunca eriyen yağ közün içine damlamaz. Etin üstünden süzülür ve onu kurutmadan pişirir.</p>','a',AL],
['mavi','<h2>İskender bir insanın adı</h2><p>İskender Efendi Bursa’da kebapçıydı. Ailesi dükkânın 1867’de açıldığını anlatıyor.</p><p>Döneri pidenin üstüne yatırdı, yanına yoğurt koydu, üstüne kızgın tereyağı döktü. Torunları bugün de aynı tabağı yapıyor.</p><img class="tabak" src="doner/k-isk.webp" alt="Bir tabak İskender kebap">','x','none'],
['sumak','<img class="ber" src="doner/k-berlin.webp" alt="Ekmek arası Berlin döneri"><h2>Berlin’de ekmeğe girdi</h2><p>1970’lerde Berlin’deki Türk işçiler döneri ayakta yensin diye ekmeğin arasına koydu. İlkini Kadir Nurman’ın 1972’de sattığı söylenir, ama aynı şeyi söyleyen başka ustalar da var.</p><p>İlk hâlinde yalnız et, soğan ve biraz salata vardı. Sosu ve mor lahanası sonradan geldi.</p>','a','none'],
['acik','<h2>Gittiği yerde adı değişti</h2><img class="gyr" src="doner/k-gyros.webp" alt="Yunan gyrosu"><p>Yunanistan’da adı gyros. O da dönmek demek.</p><p>Arap ülkelerinde şavurma dendi. Bu söz Türkçe “çevirme”den geliyor.</p><p>Lübnanlılar onu Meksika’ya götürdü. Orada mısır ekmeğine sarıldı, tako oldu.</p><div class="ikili"><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div><img class="tac" src="doner/k-taco.webp" alt="Bir tabak Meksika takosu">','x','none']];
/* ortak iskelet: sayfalar, kaydırma, künye. Her kart kendi kes() ve ust() geçişini verir */
const sah=$('#sahne'),yol=$('#yol'),L=[],KLS=document.currentScript.src.replace(/^.*\/([^/]+)\/kart\.js.*$/,'$1');
S.forEach(([f,h,yer,g],i)=>{const z=document.createElement('section'),m=i===OY?document.createElement('canvas'):new Image;if(i===OY)m.id='oyun';else m.alt='';z.className=yer;z.style.zIndex=20-i;if(g)z.style.setProperty('--g',g);z.append(m);
  const t=document.createElement('article');t.innerHTML=i===OY?$('#oyunyazi').innerHTML:h;z.append(t);sah.append(z);L.push({z,m,f,t});yol.append(document.createElement('i'))});
/* yazı katmanındaki resimler kart açılırken yüklenip çözülür; sayfaya yaklaşınca yeniden çözülür ki hızlı geçişte boş kalmasın */
const ONC=[];sah.querySelectorAll('article img').forEach(x=>{x.decoding='sync';x.fetchPriority='high';const q=new Image;q.fetchPriority='high';q.src=x.src;ONC.push(q);q.decode().catch(()=>{})});
const coz=s=>{for(const i of[s,s+1,s+2,s-1])if(L[i])L[i].t.querySelectorAll('img').forEach(x=>x.decode&&x.decode().catch(()=>{}))};
const gec=document.createElement('canvas'),kx=gec.getContext('2d');gec.id='gec';sah.append(gec);
const KB=window.KB={p:-1,git(i,yumusak){yol.scrollTo({top:i*yol.clientHeight,behavior:yumusak?'smooth':'instant'})}};
const sin=(a,b,x)=>Math.min(b,Math.max(a,x)),rast=n=>{const s=Math.sin(n*127.1+31.7)*43758.5453;return s-Math.floor(s)},yum=x=>x*x*(3-2*x);let son=-1,hazir=()=>{};
function ciz(){
  const H=yol.clientHeight,W=yol.clientWidth,p=yol.scrollTop/H;if(p===KB.p)return;KB.p=p;const n=Math.floor(p+1e-4),e=sin(0,1,p-n),g=e>.001;
  L.forEach((l,i)=>{if(Math.abs(i-p)<2.2&&i!==OY&&!l.m.src)l.m.src=`${KLS}/${l.f}.webp`;const ac=i===n||i===n+1&&g;l.z.style.visibility=ac?'visible':'hidden';if(!ac)return;const y=i===n+1;l.z.style.zIndex=y?40:20-i;l.z.style.clipPath=l.z.style.transform='none';l.z.style.opacity=1;if(g)kes(l.z,y,e,n,W,H)});
  gec.hidden=!g;if(g){const d=Math.min(1.5,devicePixelRatio||1);if(gec.width!==Math.round(W*d)||gec.height!==Math.round(H*d)){gec.width=Math.round(W*d);gec.height=Math.round(H*d)}kx.setTransform(d,0,0,d,0,0);kx.clearRect(0,0,W,H);ust(kx,e,n,W,H)}else L[n].z.style.setProperty('--k',0);
  const s=Math.round(p);if(s!==son){son=s;L.forEach((l,i)=>{l.z.classList.toggle('on',i===s);l.t.inert=i!==s});hazir(s);coz(s)}
}
addEventListener('resize',()=>{KB.p=-1});
document.addEventListener('click',e=>{const b=e.target.closest('[data-git]');if(b)KB.git(+b.dataset.git,Math.abs(+b.dataset.git-KB.p)<1.5)});
$('#kac').onclick=()=>{const k=$('#kunye');k.hidden=false;k.innerHTML=`<h2>Fotoğraflar</h2><p>${NOT}</p><ul></ul>`;FOT.forEach(f=>{const l=document.createElement('li');l.textContent=f[0]+': '+f[1];$('ul',k).append(l)})};
$('#kapat').onclick=()=>{const k=$('#kunye');if(!k.hidden){k.hidden=true;return}if(parent!==window)parent.postMessage('kart-kapat','*');else if(history.length>1)history.back();else location.href='index.html'};
const OK_='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>';
/* geçiş: gerçek döner bıçağı ekranı yukarıdan aşağı üç kesişte dilimler; kesilen yerden döner dilimleri dökülür, altından yeni sayfa çıkar */
const RS=n=>{const m=new Image;m.src='doner/'+n+'.webp';m.decode().catch(()=>{});return m},BC=RS('k-bicak'),DL=[0,1,2,3].map(i=>RS('d'+i));
/* şerit: [sol, sağ, başlangıç] ekran payı; sağdan sola kesilir */
const SR=[[.64,1.04,.02],[.31,.64,.25],[-.04,.31,.48]],SU=.34,EG=.055;
const inis=(i,e,H)=>H*1.16*Math.pow(sin(0,1,(e-SR[i][2])/SU),1.25);
function kes(z,yeni,e,n,W,H){z.style.setProperty('--k',0);if(!yeni||e>.86)return;let s='';SR.forEach(([a,b],i)=>{const y=inis(i,e,H);if(y<=0)return;const g=W*EG;s+=`M${a*W+g} -2L${b*W+g+1} -2L${b*W+g+1-g*2*y/H} ${y*.985}L${a*W+g-g*2*y/H} ${y}Z`});z.style.clipPath=s?`path("${s}")`:'inset(100% 0 0 0)'}
function dilim(c,k,x,y,b,a,al){const m=DL[k&3];if(!m.naturalWidth)return;c.save();c.globalAlpha=al;c.translate(x,y);c.rotate(a);c.shadowColor='#0007';c.shadowBlur=9;c.shadowOffsetY=6;const h=b*m.naturalHeight/m.naturalWidth;c.drawImage(m,-b/2,-h/2,b,h);c.restore()}
function ust(c,e,n,W,H){if(e<.005||e>.995)return;
 SR.forEach(([a,b,t0],i)=>{const y=inis(i,e,H),t=(e-t0)/SU;if(t<=0)return;const g=W*EG,kay=g-g*2*y/H,x0=a*W+kay,w=(b-a)*W;
  /* bıçağın geçtiği yerden kopup düşen dilimler */for(let j=0;j<7;j++){const r=rast(i*31+j*7+n*3),q=.10+j*.13,d=(e-t0)/SU-q;if(d<0)continue;const ys=H*1.16*Math.pow(q,1.25),f=d*d*H*1.5+d*H*.25,X=x0+w*(.25+.55*r)-d*W*.12*(r-.3);if(ys+f>H*1.25)continue;dilim(c,i+j,X,ys+f,W*(.20+.12*rast(j*13+i)),r*6+d*(r>.5?5:-5),Math.min(1,d*14))}
  /* kesik ucunu örten sıra */if(y<H*1.14)for(let j=0;j<4;j++){const r=rast(i*17+j*5);dilim(c,i*2+j,x0+w*(j+.4)/3.6,y-H*.008+(r-.5)*H*.03,W*(.20+.05*r),r*6.28+e*3,1)}});
 /* bıçak */if(!BC.naturalWidth)return;let i=e<SR[1][2]?0:e<SR[2][2]?1:2;const ge=sin(0,1,(e-SR[i][2])/SU),y=inis(i,e,H),L_=H*.92,b=L_*BC.naturalWidth/BC.naturalHeight,x=SR[i][0]*W+W*EG*(1-2*y/H);
 let X=x,Y=y;if(i<2){const g2=sin(0,1,(e-(SR[i+1][2]-.05))/.05);X+=(SR[i+1][0]*W+W*EG-x)*yum(g2)*.6;Y=y-(y)*yum(g2)*.75}const cik=sin(0,1,(e-.82)/.12);
 c.save();c.globalAlpha=1-cik;c.translate(X,Y+H*.05);c.rotate(.13);c.shadowColor='#0009';c.shadowBlur=16;c.shadowOffsetX=8;c.shadowOffsetY=8;c.drawImage(BC,-b*.55,-L_,b,L_);c.restore()}
hazir=s=>{const a=s===7;$('#kapat').style.color=a?'#1c50cc':'';$('#kapat').style.filter=a?'none':''};
(function don(){ciz();requestAnimationFrame(don)})();yol.focus({preventScroll:true});
