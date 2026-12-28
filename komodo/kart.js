'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Kapak", "Chandler Cruttenden, Unsplash"], ["Kumsal", "Mitch Hodiono, Unsplash"], ["Dil", "Rasmus Gundorff Sæderup, Unsplash"], ["Diş", "Dennis Schmidt, Unsplash"], ["Öğün", "Joshua J. Cotten, Unsplash"], ["Kayalıkta iki ejder", "Bantar Prakoso, Unsplash"], ["Son sayfa", "altraz, Unsplash"]],OY=-1,NOT='Bazı fotoğraflar hayvanat bahçesinde çekilmiş olabilir. Kumsal fotoğrafının üstü ve altı ekrana sığsın diye uzatıldı.';
const G='linear-gradient(#0000 46%,#171c10f0 78%)',S=[
['kapak','<h1 aria-label="Komodo ejderi"><span>Komodo</span><span>ejderi</span></h1><p>Bugün yaşayan en büyük kertenkele. Endonezya’nın birkaç adasında hüküm sürer.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button>','a','linear-gradient(#0000 48%,#171c10f2 80%)'],
['boy','<h2>Üç metrelik kertenkele</h2><p>Ölçülen en büyükleri 3 metreyi geçti. Yetişkin bir erkek 80 kiloyu bulur.</p>','a',G],
['dil','<h2>Diliyle koklar</h2><p>Çatallı dilini havaya uzatıp kokuyu yakalar. Rüzgâr doğru eserse kilometrelerce ötedeki leşi bulur.</p>','a',G],
['dis','<h2>Dişleri demir kaplı</h2><p>Dişlerinin tırtıklı kenarında turuncu, demirli bir tabaka var. Kenarlar bu sayede keskin kalıyor. Bu, 2024’te anlaşıldı.</p>','a','linear-gradient(#0000 42%,#171c10f2 75%)'],
['ogun','<h2>Bir oturuşta</h2><p>Kendi ağırlığının yüzde 80’i kadar et yiyebilir. 70 kiloluk bir insanın 56 kilo yemesi gibi.</p>','a',G],
['yavru','<h2>Çocukluk ağaçta geçer</h2><p>Büyükler yavruları da yer. Bu yüzden küçükler, ağır yetişkinlerin çıkamadığı ağaçlarda yaşar.</p>','a',G],
['soru','<h2>Merak edilenler</h2><dl><div><dt>Isırığı zehirli mi?</dt><dd>Çenesinde zehir bezleri bulundu. Avına ne kadar etki ettiği hâlâ tartışılıyor.</dd></div><div><dt>Koşar mı?</dt><dd>Kısa bir atakta saatte 20 kilometreye çıkar.</dd></div><div><dt>Babasız yavru olur mu?</dt><dd>Oldu. Hayvanat bahçelerinde tek başına kalan dişiler yumurtladı ve yavrular çıktı.</dd></div></dl>','u','linear-gradient(#171c10f5,#171c10d8 58%,#171c1030)'],
['son','<h2>Üç bin kadar kaldı</h2><p>Doğada yalnız birkaç adada yaşıyor. Nesli tehlikede.</p><div class="ikili"><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','linear-gradient(#0000 46%,#171c10f4 76%)']];
/* geçiş: çatallı dil aşağıdan fırlar, çatalın arası açılınca yeni sayfa görünür */
const DIL=(e,W,H)=>{const a=Math.min(1,e/.42),b=Math.max(0,(e-.30)/.70),q=b*b*(3-2*b),tip=H*(1.02-1.10*(1-(1-a)**3)),dip=H*(.52+.75*q),ac=W*(.02+.98*q)*(b>0?1:0)+W*.05*a;return{tip,dip,ac,q}};
const kol=(d,s,W,H,n=18)=>Array.from({length:n+1},(_,i)=>{const t=i/n,y=d.dip+(d.tip-d.dip)*t;return[W/2+s*d.ac*Math.pow(t,.62)*(1+.12*Math.sin(t*5+d.q*4)),y]});
function kes(z,yeni,e,n,W,H){if(yeni){const d=DIL(e,W,H),a=kol(d,-1,W,H),b=kol(d,1,W,H).reverse();z.style.zIndex=40;z.style.clipPath=e<.3?'polygon(0 0,0 0,0 0)':'polygon('+[...a,[a.at(-1)[0],-9],[b[0][0],-9],...b].map(p=>p[0].toFixed(1)+'px '+p[1].toFixed(1)+'px').join()+')';z.style.setProperty('--k',0)}else z.style.setProperty('--k',e*.4)}
function ust(c,e,n,W,H){const d=DIL(e,W,H);for(const s of[-1,1]){const k=kol(d,s,W,H),kal=t=>W*.034*(1-t*.86)+1;c.beginPath();c.moveTo(W/2,H*1.3);k.forEach((p,i)=>c.lineTo(p[0]-kal(i/18),p[1]));for(let i=18;i>=0;i--)c.lineTo(k[i][0]+kal(i/18),k[i][1]);c.lineTo(W/2+W*.034,H*1.3);c.lineTo(W/2-W*.034,H*1.3);c.closePath();const g=c.createLinearGradient(0,d.tip,0,H);g.addColorStop(0,'#5b3440');g.addColorStop(.35,'#e7a49a');g.addColorStop(1,'#d98a7c');c.fillStyle=g;c.fill()}c.fillStyle='#d98a7c';c.fillRect(W/2-W*.036,d.dip-4,W*.072,H*1.4);c.fillStyle='#f4c3ba90';c.fillRect(W/2-W*.018,d.dip+8,W*.010,H*1.4)}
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
(function don(){ciz();requestAnimationFrame(don)})();yol.focus({preventScroll:true});
