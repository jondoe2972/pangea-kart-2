'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Palmiyelerin üstünde şimşek (kapak)", "Fernando Flores from Caracas, Venezuela, Wikimedia Commons, CC BY-SA 2.0"], ["Kıyıya düşen yıldırım", "Fernando Flores from Caracas, Venezuela, Wikimedia Commons, CC BY-SA 2.0"], ["Göl üstünde yıldırım", "Ruzhugo27, Wikimedia Commons, CC BY-SA 3.0"], ["Uzaktan yıldırım", "Ruzhugo27, Wikimedia Commons, CC BY-SA 3.0"], ["Kıyıdan yıldırım", "Karen Gutierrez Sarmiento, Wikimedia Commons, CC BY-SA 3.0"], ["Dallanan şimşek", "Fernando Flores from Caracas, Venezuela, Wikimedia Commons, CC BY-SA 2.0"], ["Bulutlar arasında şimşek", "Fernando Flores from Caracas, Venezuela, Wikimedia Commons, CC BY-SA 2.0"], ["Su kıyısındaki ev", "Fernando Flores from Caracas, Venezuela, Wikimedia Commons, CC BY-SA 2.0"], ["Mor gökyüzünde yıldırım", "Ruzhugo27, Wikimedia Commons, CC BY-SA 3.0"], ["Çift yıldırım", "Fernando Flores from Caracas, Venezuela, Wikimedia Commons, CC BY-SA 2.0"], ["Göl kıyısında yıldırım", "Fernando Flores from Caracas, Venezuela, Wikimedia Commons, CC BY-SA 2.0"], ["Tek yıldırım (oyunda)", "Fernando Flores from Caracas, Venezuela, Wikimedia Commons, CC BY-SA 2.0"]],OY=3,NOT='Fotoğrafların hepsi Maracaibo Gölü çevresinde çekildi. Oyundaki gök gürültüsü telefonda üretiliyor, uzaklıklar yaklaşıktır.';
const S=[
['kapak','<h1 aria-label="Catatumbo Şimşekleri"><span>Catatumbo</span><span>Şim<i id="hs">ş</i>ek<i id="hl">l</i>eri</span></h1><div class="alt"><p>Dünyada en çok şimşek çakan yer Venezuela’daki Maracaibo Gölü.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button></div>','x',''],
['gece','<h2>Yılda yaklaşık 300 fırtınalı gece</h2><p>NASA’nın uydusu bunu <b>16 yıl boyunca</b> saydı. Fırtına bazı geceler dokuz saat sürüyor.</p><p>En canlı anlarında dakikada 16 ile 40 kez şimşek çakıyor.</p>','a',''],
['neden','<h2>Neden hep aynı yerde?</h2><p>Gölün suyu sıcak, <b>üç yanı da dağ</b>. Gece dağlardan inen serin hava gölün üstünde buluşuyor.</p><p>Sıcak ve nemli havayı yukarı itiyor. Yükselen hava dev bir fırtına bulutuna dönüşüyor.</p>','a',''],
['oyun','','say',''],
['sessiz','<h2>Uzaktan bakınca sesi yok</h2><p>Gök gürültüsü genellikle <b>15 kilometreden</b> uzağa ulaşmıyor. Işık ise çok daha uzaktan görünüyor.</p><p>Bu yüzden uzaktakiler sessizce yanıp sönen bir gökyüzü görüyor.</p>','a',''],
['fener','<h2>Denizcilerin bedava feneri</h2><p>Eskiden gemiciler yönünü bu ışığa bakarak buluyordu. Ona <b>Maracaibo Feneri</b> adını verdiler.</p><p>Göldeki balıkçılar bugün de geceleri onun ışığından yararlanıyor.</p>','a',''],
['fark','<h2>Şimşek mi, yıldırım mı?</h2><p>Elektrik bulutların arasında kalırsa adı <b>şimşek</b>, yere inerse <b>yıldırım</b>.</p><p>Catatumbo’da çakanların çoğu bulutların içinde kalıyor. Bu fotoğrafta ikisi bir arada.</p>','a',''],
['durdu','<h2>2010’da birden sustu</h2><p>Ocaktan marta kadar hiç şimşek çakmadı. Birçok kişi onun <b>sonsuza dek bittiğinden</b> korktu.</p><p>Sebep büyük olasılıkla kuraklıktı. Yağmurlar dönünce şimşekler de geri geldi.</p>','a',''],
['ev','<h2>Fırtınanın altında yaşıyorlar</h2><p>Bazı balıkçı köyleri suya çakılmış <b>kazıkların üstünde</b> duruyor.</p><p>Anlatılana göre kâşif Vespucci 1499’da bu evleri Venedik’e benzetti. Venezuela adı da “Küçük Venedik”ten geldi.</p>','a',''],
['korsan','<h2>Meşhur korsan hikâyesi yanlış</h2><p>İnternette, 1595’te Francis Drake’in gece baskınını bu şimşeklerin ele verdiği yazıyor.</p><p>Oysa hikâyenin dayandığı eski şiir başka bir yeri anlatıyor. Gökyüzünü aydınlatan şey <b>yanan gemilerdi</b>.</p>','a',''],
['bayrak','<h2>Şimşek bayrağa da girdi</h2><p>Göl, Venezuela’nın Zulia eyaletinde. Eyaletin <b>bayrağında ve armasında</b> bir şimşek var.</p><p>Eyalet marşı bile bu ışıktan söz ediyor.</p>','a',''],
['sorular','<h2>Merak edilenler</h2><dl><div><dt>Catatumbo ne demek?</dt><dd>Bölgedeki Barí halkının dilinde “gök gürültüsünün evi” demek.</dd></div><div><dt>Ozon tabakasını onarıyor mu?</dt><dd>Şimşekler bol ozon üretiyor. Ama bunun yukarıdaki ozon tabakasına ulaştığı kanıtlanmadı.</dd></div><div><dt>Önceden bilinebiliyor mu?</dt><dd>Evet. Bilim insanları şimşeklerin çok olacağı ayları birkaç ay önceden tahmin edebiliyor.</dd></div><div><dt>İkinci sırada kim var?</dt><dd>Afrika’daki Kongo Demokratik Cumhuriyeti’nden Kabare bölgesi.</dd></div></dl>','u','pembe'],
['son','<h2>Fırtınada sen de say</h2><p>Şimşekle ses arası <b>30 saniyeden kısaysa</b> yıldırım sana ulaşabilir. Hemen bir binaya ya da arabaya gir.</p><p>Son gürültüden sonra yarım saat bekle.</p><div class="ikili"><button data-git="3">Uzaklığını bul</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','']];
const kos=(a,b,x)=>Math.min(b,Math.max(a,x)),yu=x=>x*x*(3-2*x),kad=(a,b,x)=>yu(kos(0,1,(x-a)/(b-a)));
/* geçiş: yağmur damlaları camdan süzülür, izlerinde yeni sayfa görünür */
const TAU=Math.PI*2,NS=13;let rr=23;const rs=()=>(rr=(rr*16807)%2147483647)/2147483647;
const DM=Array.from({length:NS},(_,i)=>({x:(i+.5)/NS,d:[.10,.26,.02,.20,.31,.06,.24,.14,.30,.0,.18,.28,.08][i],f:rs()*TAU,g:.8+rs()*.5,h:.55+rs()*.1})),KU=Array.from({length:60},()=>[rs(),rs(),rs(),1+rs()*3]);
const izx=(m,y,H,W,a)=>m.x*W+(Math.sin(y/H*7+m.f)*6+Math.sin(y/H*17+m.f*2)*3)*a*W/390;
const bas_=(m,e)=>{const u=kos(0,1,(e-m.d)/m.h);return u*u*(1.6-.6*u)};
function kes(z,yeni,e,n,W,H){const s=z.style;s.setProperty('--k','0');if(!yeni)return;if(e>=.985){s.clipPath='none';return}
 const g=kad(.42,.94,e),a=1-g,sp=W/NS;let p='';
 for(const m of DM){const y1=bas_(m,e)*(H+90)-40;if(y1<=0)continue;const w=(7*m.g*W/390)*(1-g)+sp*.74*g,L=[],R=[],k=14;
  for(let i=0;i<=k;i++){const y=-12+(y1+12)*i/k,x=izx(m,y,H,W,a),q=w*(.78+.22*i/k);L.push(`${(x-q).toFixed(1)} ${y.toFixed(1)}`);R.push(`${(x+q).toFixed(1)} ${y.toFixed(1)}`)}
  const xe=izx(m,y1,H,W,a);p+=`M${L.join('L')}Q${xe.toFixed(1)} ${(y1+w*1.9).toFixed(1)} ${R.reverse().join('L')}Z`}
 s.clipPath=p?`path("${p}")`:'inset(0 0 100% 0)'}
const temiz=()=>{};
function ust(c,e,n,W,H){if(e<=.004||e>=.985)return;const g=kad(.42,.94,e),a=1-g,o=W/390,al=kad(0,.06,e)*(1-kad(.62,.9,e));
 /* camdaki küçük damlacıklar */
 c.globalAlpha=al;for(const[x,y,q,r]of KU){const X=x*W,Y=y*H+q*e*50;c.fillStyle='rgba(12,20,44,.35)';c.beginPath();c.ellipse(X,Y+.8,r*o,r*1.15*o,0,0,TAU);c.fill();c.fillStyle='rgba(235,240,255,.55)';c.beginPath();c.ellipse(X-r*.25,Y-r*.35,r*.45*o,r*.4*o,0,0,TAU);c.fill()}
 for(const m of DM){const y1=bas_(m,e)*(H+90)-40;if(y1<=-30)continue;const w=(7*m.g*o)*(1-g)+W/NS*.74*g;
  /* izin parlak kenarı */
  c.globalAlpha=al*.5;c.strokeStyle='#f3ecff';c.lineWidth=1;c.beginPath();for(let i=0;i<=16;i++){const y=y1*i/16,x=izx(m,y,H,W,a)+w*(.78+.22*i/16);i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();
  c.strokeStyle='#0a1024';c.beginPath();for(let i=0;i<=16;i++){const y=y1*i/16,x=izx(m,y,H,W,a)-w*(.78+.22*i/16);i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();
  /* damlanın başı */
  if(y1<H+20){const x=izx(m,y1,H,W,a),r=9*m.g*o;c.globalAlpha=al;const k=c.createRadialGradient(x-r*.3,y1-r*.2,r*.1,x,y1+r*.3,r*1.5);k.addColorStop(0,'rgba(255,255,255,.55)');k.addColorStop(.5,'rgba(190,200,240,.10)');k.addColorStop(.86,'rgba(10,16,40,.45)');k.addColorStop(1,'rgba(240,235,255,.55)');c.fillStyle=k;c.beginPath();c.moveTo(x,y1-r*1.7);c.bezierCurveTo(x+r*1.1,y1-r*.4,x+r*1.15,y1+r*1.4,x,y1+r*1.4);c.bezierCurveTo(x-r*1.15,y1+r*1.4,x-r*1.1,y1-r*.4,x,y1-r*1.7);c.fill();c.fillStyle='rgba(255,255,255,.9)';c.beginPath();c.ellipse(x-r*.38,y1+r*.05,r*.16,r*.3,.4,0,TAU);c.fill()}}
 c.globalAlpha=1}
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
/* ---- kapak: ş'nin çengeli ve l harfi uzayıp fotoğraftaki gerçek şimşeklere bağlanır ---- */
const YL=document.createElementNS('http://www.w3.org/2000/svg','svg');YL.id='yl';YL.setAttribute('aria-hidden','true');L[0].z.append(YL);
const yildirim=()=>{const W=yol.clientWidth,H=yol.clientHeight,k=Math.max(W/780,H/1690),ox=(W-780*k)/2,oy=(H-1690*k)/2,P=(x,y)=>[ox+x*k,oy+y*k],b0=L[0].z.getBoundingClientRect(),fs=parseFloat(getComputedStyle($('h1 span')).fontSize);
 const uc=(id,a,b)=>{const r=$(id).getBoundingClientRect();return[(r.left+r.right)/2-b0.left+a*fs,r.bottom-b0.top+b*fs]};
 let tx=7;const rs=()=>(tx=tx*16807%2147483647)/2147483647-.5;
 const kir=(A,B,n,g)=>{let p=[A,B];for(let i=0;i<n;i++){const q=[p[0]];for(let j=1;j<p.length;j++){const a=p[j-1],b=p[j],u=Math.hypot(b[0]-a[0],b[1]-a[1]),o=rs()*g*u;q.push([(a[0]+b[0])/2-(b[1]-a[1])/u*o,(a[1]+b[1])/2+(b[0]-a[0])/u*o],b)}p=q}return p};
 /* kalın başlayıp incelen gövde */
 const govde=(p,a,b)=>{const s=[],t=[];p.forEach((q,i)=>{const r=p[Math.max(0,i-1)],u=p[Math.min(p.length-1,i+1)],d=Math.hypot(u[0]-r[0],u[1]-r[1])||1,f=i/(p.length-1),w=(b+(a-b)*Math.pow(1-f,1.7))/2,nx=-(u[1]-r[1])/d*w,ny=(u[0]-r[0])/d*w;s.push([q[0]+nx,q[1]+ny]);t.unshift([q[0]-nx,q[1]-ny])});return'M'+[...s,...t].map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join('L')+'Z'};
 const ln=p=>'M'+p.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join('L');
 const a1=uc('#hl',0,-.16),b1=P(608,622),a2=uc('#hs',-.04,-.08),b2=P(484,540),y1=kir(a1,b1,4,.42),y2=kir(a2,b2,4,.42),d1=kir(y1[6],[y1[6][0]+fs*.52,y1[6][1]+fs*.42],3,.5),d2=kir(y2[7],[y2[7][0]-fs*.5,y2[7][1]+fs*.5],3,.5);
 const G=(id,A,B)=>`<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}"><stop offset="0" stop-color="#f6bdfb"/><stop offset=".45" stop-color="#fff"/></linearGradient>`;
 YL.setAttribute('viewBox',`0 0 ${W} ${H}`);YL.innerHTML=`<defs>${G('yg1',a1,b1)}${G('yg2',a2,b2)}</defs><g fill="none" stroke="#cfd6ff" stroke-linejoin="round"><path d="${ln(y1)}" stroke-width="13" opacity=".13"/><path d="${ln(y1)}" stroke-width="7" opacity=".2"/><path d="${ln(y2)}" stroke-width="11" opacity=".12"/><path d="${ln(y2)}" stroke-width="6" opacity=".18"/><path d="${ln(d1)}M${ln(d2).slice(1)}" stroke="#fff" stroke-width="1.1" opacity=".85"/></g><path d="${govde(y1,fs*.12,2.6)}" fill="url(#yg1)"/><path d="${govde(y2,fs*.11,1.8)}" fill="url(#yg2)"/>`};
document.fonts.ready.then(()=>{yildirim();setTimeout(yildirim,900)});addEventListener('resize',yildirim);
/* ---- şimşekle ses arasını say ---- */
const C=L[OY].m,c2=C.getContext('2d'),AY=new Image(),KR=new Image();AY.src='catatumbo/g_aydin.webp';KR.src='catatumbo/g_kara.webp';
const CB=$('#cb'),SN=$('#sn'),yaz=t=>{$('#ps').textContent=t},ILK=$('#ps').textContent,GEC=[6,3,9,4,7];
let on='',hal=0,tF=0,ge=6,tur=0,duy=0,ac=null,erk=0;
const ses=()=>{try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume?.()}catch(_){ac=null}};
/* gök gürültüsü: süzülmüş gürültü, uzaklaştıkça boğuk */
const gur=u=>{if(!ac)return;try{const t=ac.currentTime,n=ac.sampleRate*4,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);let s=0;for(let i=0;i<n;i++){s=(s+(Math.random()*2-1)*.06)*.985;const q=i/ac.sampleRate;d[i]=s*(Math.exp(-q*1.1)+.55*Math.exp(-Math.pow(q-.9,2)*9)+.4*Math.exp(-Math.pow(q-1.8,2)*5))}
 const k=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();k.buffer=b;f.type='lowpass';f.frequency.value=900/Math.sqrt(u);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(1.6,t+.05);g.gain.linearRampToValueAtTime(0,t+3.9);k.connect(f);f.connect(g);g.connect(ac.destination);k.start()}catch(_){}};
const km=s=>(s/3).toFixed(1).replace('.0','').replace('.',',');
const bitir=s=>{hal=2;const n=Math.max(1,Math.round(s));SN.textContent=n;yaz(`${n} saniye saydın. Üçe bölünce yıldırım yaklaşık ${km(n)} kilometre uzakta demek.`);CB.textContent='Bir daha dene'};
CB.addEventListener('click',()=>{const z=performance.now();if(hal!==1){ses();ge=GEC[tur++%GEC.length];hal=1;tF=z+350;duy=0;erk=0;SN.textContent='0';yaz('Işığı gördün. Şimdi sesi bekle.');CB.textContent='Sesi duydum';return}
 if(!duy){if(z>tF){erk=1;yaz('Daha gelmedi. Gürültüyü ve sarsıntıyı bekle.')}return}bitir((z-tF)/1000)});
function oyunCiz(z){const W=yol.clientWidth,H=yol.clientHeight,d=Math.min(2,devicePixelRatio||1),w=Math.round(W*d),h=Math.round(H*d);if(!AY.naturalWidth||!KR.naturalWidth)return;if(on!==w+'x'+h){on=w+'x'+h;C.width=w;C.height=h}
 const c=c2,s=Math.max(W/AY.naturalWidth,H/AY.naturalHeight)*1.03,GW=AY.naturalWidth*s,GH=AY.naturalHeight*s,t=(z-tF)/1000;
 if(hal===1){if(!duy&&t>=ge){duy=z;gur(ge);navigator.vibrate?.([60,40,120,60,200]);yaz('Ses geldi! Düğmeye dokun.')}if(t>0&&!duy){const n=''+Math.floor(t);if(SN.textContent!==n)SN.textContent=n}if(duy&&z-duy>5000)bitir(ge)}
 const sa=duy?Math.exp(-(z-duy)/420):0,sx=sa>.01?Math.sin(z/17)*7*sa:0,sy=sa>.01?Math.cos(z/23)*5*sa:0;
 c.setTransform(d,0,0,d,0,0);const X=(W-GW)/2+sx,Y=(H-GH)/2+sy;c.drawImage(KR,X,Y,GW,GH);
 /* tek, yumuşak parlama */
 let p=.0;if(hal===1&&t>0)p=t<.12?t/.12:Math.exp(-(t-.12)/.95);if(hal===2)p=.42;if(hal===0)p=.10;if(p>.004){c.globalAlpha=p;c.drawImage(AY,X,Y,GW,GH);c.globalAlpha=1}}
hazir=i=>{$('#k').classList.add('ak');L[i].z.classList.add('gor');if(i!==OY&&hal){hal=0;duy=0;SN.textContent='';CB.textContent='Şimşeği çaktır';yaz(ILK)}};
(function don(){ciz();if(Math.abs(KB.p-OY)<1)oyunCiz(performance.now());requestAnimationFrame(don)})();
yol.focus({preventScroll:true});
