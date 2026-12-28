'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Kapak", "Yucong Cai, Unsplash"], ["Bell’in defteri, 10 Mart 1876", "Alexander Graham Bell, Wikimedia Commons, Public domain"], ["1875 denemesi", "Jvjvjvjv, Wikimedia Commons, CC BY-SA 4.0"], ["Çevrilen kadran", "R Sull / Dhscommtech at English Wikipedia, Wikimedia Commons, CC BY-SA 3.0"], ["Santral görevlileri", "Internet Archive Book Images, Wikimedia Commons, No restrictions"], ["Kulaklıklı görevli", ", Wikimedia Commons, Public domain"], ["Martin Cooper, 2007", "Rico Shen, Wikimedia Commons, CC BY-SA 3.0"], ["Duvar telefonu", "Wilhelm Gunkel, Unsplash"], ["Son sayfa", "Miryam León, Unsplash"], ["Mühürlü mektup", "Olha Vilkha 🇺🇦, Unsplash"], ["Kollu telefon", "Emma Fernandez, Unsplash"], ["Ayaklı telefon", "Vanburn Gonsalves, Unsplash"], ["Kırmızı telefon", "Mike Gattorna, Unsplash"], ["İlk cep telefonları", "Nastya Dulhiier, Unsplash"], ["Mavi cep telefonu", "Mohammad Javad Asgharikolahi, Unsplash"], ["Yeşil ekran", "Johnny OP, Unsplash"], ["Renkli telefonlar", "Mingwei Lim, Unsplash"], ["Işıklı ekran", "Akshar Dave🌻, Unsplash"]],OY=3,NOT='Defter Bell’in kendi defteridir. Santraldeki kulaklıklı görevli Emma Nutt değildir. Cep telefonu sayfasındaki fotoğraf 2007’de çekildi, Cooper’ın elindeki eski modeldir. Arşiv fotoğrafları iki renge boyandı. Kadran gerçek bir telefonun fotoğrafıdır, tekerleği ayrılıp döndürüldü. Oyundaki dönem telefonları o yılların havasını gösterir, tam o yılın modeli olmayabilir.';
const S=[
['kapak','<h1>Telefon</h1><p>Telefon, insan sesini ilk kez kilometrelerce öteye taşıdı.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button>','a','linear-gradient(#0000 46%,#14060af2 78%)'],
['defter','<svg id="sat" viewBox="0 0 1080 2340" aria-hidden="true"><path pathLength="1" d="M282 1202 C420 1192 560 1209 700 1198 S900 1194 1012 1198"/></svg><div class="alt def"><h2>İlk cümle bu deftere yazıldı</h2><p class="soz">“Bay Watson, buraya gelin. Sizi görmek istiyorum.”</p><p>Bell 10 Mart 1876’da bu cümleyi yan odadaki yardımcısına telefondan söyledi. Watson odaya girdi ve cümleyi kelimesi kelimesine tekrarladı.</p><p>Telefondan geçen ilk anlaşılır cümle buydu.</p></div>','x','none'],
['alet','<h2>Ses telden nasıl geçer?</h2><p>Konuşunca telefondaki ince zar titrer. Mıknatıs bu titreşimi elektriğe çevirir. Elektrik telden gider ve karşıdaki zarı aynı biçimde titretir.</p><p>Bell’in 1875’teki denemesi böyle görünüyordu. Sesi taşıdı, ama sözler anlaşılmadı. İlk anlaşılır cümle için aylar geçmesi gerekti.</p>','a','linear-gradient(#0000 45%,#14060ac8 57%,#14060af7 67%)'],
['','','a',''],
['santral','<h2>Numaraları bir salgına borçluyuz</h2><p>İlk yıllarda telefon numarası yoktu. Santrale aradığın kişinin adını söylüyordun, görevli seni ona bağlıyordu.</p><p>1879’da Amerika’nın Lowell kentinde kızamık yayıldı. Bir doktor, görevliler hastalanırsa yerlerine gelenlerin kimseyi tanımayacağını düşündü. Herkese bir numara verilmesini o istedi.</p>','a','linear-gradient(#0000 45%,#14060ac8 57%,#14060af7 67%)'],
['emma','<h2>İlk görevliler çok kabaydı</h2><p>Santrallerde önce genç erkekler çalışıyordu. Arayanlarla dalga geçiyor, onlara küfrediyorlardı.</p><p>1 Eylül 1878’de Boston’da Emma Nutt işe alındı. Arayanlar onun sakin sesini çok sevdi ve santraller kısa sürede kadınlara geçti.</p>','a','linear-gradient(#0000 45%,#14060ac8 57%,#14060af7 67%)'],
['cep','<h2>İlk cep telefonu rakibini aradı</h2><p>3 Nisan 1973’te Martin Cooper, New York’ta kaldırımda durup dünyanın ilk cep telefonu aramasını yaptı. Karşısındaki kişi, aynı telefonu yapmaya çalışan rakip mühendisti.</p><p>Telefon bir kilodan ağırdı ve pili 20 dakika dayanıyordu. Cooper bunu sorun etmedi, çünkü kimse onu 20 dakika kulağında tutamazdı.</p><p>On yıl sonra 3.995 dolara satışa çıktı.</p>','a','linear-gradient(#0000 45%,#14060ac8 57%,#14060af7 67%)'],
['soru','<div class="kor"><dl><div><dt>Telefonu kim buldu?</dt><dd>Patenti Bell aldı. Elisha Gray aynı gün başvurmuştu. Antonio Meucci ise beş yıl önce başvurdu, ama yenileme parasını bulamadı.</dd></div><div><dt>Neden “alo” deriz?</dt><dd>Bell “ahoy” denmesini istiyordu. Edison “hello” dedi ve o tuttu. “Alo” bize Fransızcadan geçti.</dd></div><div><dt>Bize ne zaman geldi?</dt><dd>1881’de İstanbul’a geldi.</dd></div><div><dt>Bugün kaç hat var?</dt><dd>9,5 milyar cep telefonu hattı var. Bu, insan sayısından fazla.</dd></div></dl></div>','x','none'],
['son','<h2>Bütün telefonlar bir dakika sustu</h2><p>Bell 2 Ağustos 1922’de öldü. İki gün sonra toprağa verilirken Amerika’daki 13 milyon telefon bir dakika kapatıldı.</p><p>Annesi de eşi de işitme engelliydi. Bell işitme engellilere konuşma öğreten bir öğretmendi ve telefona giden yolu ses üzerine çalışırken buldu.</p><div class="ikili"><button data-git="3">Başka bir yılı ara</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','linear-gradient(#14060ab0,#0000 15%,#0000 42%,#14060af7 66%)']];
/* geçiş: kadranın on deliği döner, büyür, yeni sayfa deliklerden görünür */
const del=(e,W,H)=>{const D=Math.hypot(W/2,H/2),R=Math.min(W,H*.6)*.335,q=e*e*(3-2*e),h=R*.27*Math.min(1,e*5)+Math.pow(q,2.1)*D*1.12,a0=-.85+q*2.7,o=[];for(let k=0;k<10;k++){const a=a0-k*.5236;o.push([W/2+Math.cos(a)*R*(1+q*.25),H*.46+Math.sin(a)*R*(1+q*.25),h])}return o};
function kes(z,yeni,e,n,W,H){if(!yeni){z.style.setProperty('--k',e*.55);return}z.style.clipPath=`path("${del(e,W,H).map(([x,y,r])=>`M${(x-r).toFixed(1)} ${y.toFixed(1)}a${r.toFixed(1)} ${r.toFixed(1)} 0 1 1 ${(2*r).toFixed(1)} 0a${r.toFixed(1)} ${r.toFixed(1)} 0 1 1 ${(-2*r).toFixed(1)} 0Z`).join('')}")`}
function ust(c,e,n,W,H){const s=1-sin(0,1,(e-.38)/.16);if(s<=0||e<=0)return;for(const[x,y,r]of del(e,W,H)){c.globalAlpha=s*Math.min(1,e*8);const g=c.createLinearGradient(x-r,y-r,x+r,y+r);g.addColorStop(0,'#fff');g.addColorStop(.45,'#6d6468');g.addColorStop(1,'#e9dfe1');c.strokeStyle=g;c.lineWidth=4;c.beginPath();c.arc(x,y,r+1.5,0,7);c.stroke()}c.globalAlpha=1}
/* ortak iskelet: sayfalar, kaydırma, künye. Her kart kendi kes() ve ust() geçişini verir */
const sah=$('#sahne'),yol=$('#yol'),L=[],KLS=document.currentScript.src.replace(/^.*\/([^/]+)\/kart\.js.*$/,'$1');
S.forEach(([f,h,yer,g],i)=>{const z=document.createElement('section'),m=i===OY?document.createElement('canvas'):new Image;if(i===OY)m.id='oyun';else m.alt='';z.className=yer;z.style.zIndex=20-i;if(g)z.style.setProperty('--g',g);z.append(m);
  const t=document.createElement('article');t.innerHTML=i===OY?$('#oyunyazi').innerHTML:h;z.append(t);sah.append(z);L.push({z,m,f,t});yol.append(document.createElement('i'))});
const gec=document.createElement('canvas'),kx=gec.getContext('2d');gec.id='gec';sah.append(gec);
const KB=window.KB={p:-1,git(i,yumusak){yol.scrollTo({top:i*yol.clientHeight,behavior:yumusak?'smooth':'instant'})}};
const sin=(a,b,x)=>Math.min(b,Math.max(a,x)),rast=n=>{const s=Math.sin(n*127.1+31.7)*43758.5453;return s-Math.floor(s)},yum=x=>x*x*(3-2*x);let son=-1,hazir=()=>{};
function ciz(){
  const H=yol.clientHeight,W=yol.clientWidth,p=yol.scrollTop/H;if(p===KB.p)return;KB.p=p;const n=Math.floor(p+1e-4),e=sin(0,1,p-n),g=e>.001;
  L.forEach((l,i)=>{if(Math.abs(i-p)<2.2&&i!==OY&&!l.m.src){l.m.src=`${KLS}/${l.f}.avif`;l.m.decode?.().catch(()=>{})}const ac=i===n||i===n+1&&g;l.z.style.visibility=ac?'visible':'hidden';if(!ac)return;const y=i===n+1;l.z.style.zIndex=y?40:20-i;l.z.style.clipPath=l.z.style.transform='none';l.z.style.opacity=1;if(g)kes(l.z,y,e,n,W,H)});
  gec.hidden=!g;if(g){const d=Math.min(1.5,devicePixelRatio||1);if(gec.width!==Math.round(W*d)||gec.height!==Math.round(H*d)){gec.width=Math.round(W*d);gec.height=Math.round(H*d)}kx.setTransform(d,0,0,d,0,0);kx.clearRect(0,0,W,H);ust(kx,e,n,W,H)}else L[n].z.style.setProperty('--k',0);
  const s=Math.round(p);if(s!==son){son=s;L.forEach((l,i)=>{l.z.classList.toggle('on',i===s);l.t.inert=i!==s});hazir(s);if(L[s+1])L[s+1].t.querySelectorAll('img').forEach(r=>r.decode?.().catch(()=>{}))}
}
addEventListener('resize',()=>{KB.p=-1});
document.addEventListener('click',e=>{const b=e.target.closest('[data-git]');if(b)KB.git(+b.dataset.git,Math.abs(+b.dataset.git-KB.p)<1.5)});
$('#kac').onclick=()=>{const k=$('#kunye');k.hidden=false;k.innerHTML=`<h2>Fotoğraflar</h2><p>${NOT}</p><ul></ul>`;FOT.forEach(f=>{const l=document.createElement('li');l.textContent=f[0]+': '+f[1];$('ul',k).append(l)})};
$('#kapat').onclick=()=>{const k=$('#kunye');if(!k.hidden){k.hidden=true;return}if(parent!==window)parent.postMessage('kart-kapat','*');else if(history.length>1)history.back();else location.href='index.html'};
const OK_='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>';
/* kartların ortak araçları: ses, nota, webgl, boyut */
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
let SE=null,HS=null;const ses=()=>{if(SE){SE.resume?.();return SE}try{SE=new(window.AudioContext||webkitAudioContext);const n=SE.sampleRate*2,b=SE.createBuffer(1,n,SE.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;const q=SE.createBufferSource(),f=SE.createBiquadFilter();HS=SE.createGain();q.buffer=b;q.loop=true;f.type='bandpass';f.frequency.value=2600;f.Q.value=.7;HS.gain.value=0;q.connect(f).connect(HS).connect(SE.destination);q.start()}catch(e){}return SE};
function nota(f,g,s,t0=0,tip='sine',f1){if(!SE)return;const t=SE.currentTime+t0,o=SE.createOscillator(),k=SE.createGain();o.type=tip;o.frequency.setValueAtTime(f,t);if(f1)o.frequency.exponentialRampToValueAtTime(f1,t+s*.7);k.gain.setValueAtTime(1e-4,t);k.gain.exponentialRampToValueAtTime(g,t+.012);k.gain.exponentialRampToValueAtTime(1e-4,t+s);o.connect(k).connect(SE.destination);o.start(t);o.stop(t+s+.03)}
/* küçük webgl yardımcısı: bir parça gölgelendirici, adları hazır */
function gl_(cv,fs,ek){const g=cv.getContext('webgl',{alpha:false,antialias:false});if(!g)return null;const T={g,u:{},hz:0,D:[]};
 T.kur=()=>{T.hz=0;const pr=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'],[g.FRAGMENT_SHADER,'precision highp float;'+fs]]){const h=g.createShader(t);g.shaderSource(h,s);g.compileShader(h);if(!g.getShaderParameter(h,g.COMPILE_STATUS)&&!g.isContextLost())console.error(g.getShaderInfoLog(h));g.attachShader(pr,h)}g.linkProgram(pr);g.useProgram(pr);T.u={};for(let i=0,c=g.getProgramParameter(pr,g.ACTIVE_UNIFORMS)||0;i<c;i++){const a=g.getActiveUniform(pr,i).name;T.u[a]=g.getUniformLocation(pr,a)}
  g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),g.STATIC_DRAW);const a=g.getAttribLocation(pr,'a');g.enableVertexAttribArray(a);g.vertexAttribPointer(a,2,g.FLOAT,false,0,0);ek?.(g,T.u);T.D.forEach(yuk)};
 const yuk=([i,m,pow,pre])=>{if(!m.naturalWidth||g.isContextLost())return;const t=g.createTexture();g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!!pre);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,m);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);if(pow)g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,pow?g.LINEAR_MIPMAP_LINEAR:g.LINEAR);const w=pow===2?g.MIRRORED_REPEAT:g.CLAMP_TO_EDGE;g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,w);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,w);T.hz++};
 T.doku=(i,src,pow,pre)=>{const m=new Image,d=[i,m,pow,pre];T.D.push(d);m.onload=()=>yuk(d);m.src=src};
 // ekran kartı görüntüyü bırakırsa (arka plana atılınca olur) kendini yeniden kurar
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();T.hz=0});cv.addEventListener('webglcontextrestored',()=>T.kur());T.kur();return T}
const boyut=(cv,W,H,d)=>{const w=Math.round(W*d),h=Math.round(H*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}return[w,h]};
const sap=(W,H)=>{const s=Math.max(W/1080,H/2340);return[u=>(u-.5)*1080*s+W/2,v=>(v-.5)*2340*s+H/2,1080*s,2340*s]};
const yol_yer=e=>{const r=yol.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
/* dokunma: kaydırma değilse çağırır */
const dokun=(sayfa,f)=>{let b=null;yol.addEventListener('pointerdown',e=>{b=Math.abs(KB.p-sayfa)<.02?[...yol_yer(e),performance.now()]:null});yol.addEventListener('pointerup',e=>{if(!b)return;const[x,y]=yol_yer(e);if(Math.hypot(x-b[0],y-b[1])<12&&performance.now()-b[2]<600)f(x,y);b=null});yol.addEventListener('pointercancel',()=>{b=null})};
/*+ortak2*/
/* oyun: gerçek kadran parmakla çevrilir, aranan yıl telefonu açar */
const K=L[OY].t,C=L[OY].m,U=KB.u={mod:'bekle',n:[],a:0,git:0},DE=$('#de'),YL=[...document.querySelectorAll('#yil b')],SIL=$('#sl');
const mod=m=>{U.mod=m;K.dataset.mod=m;const o=m==='oyna';yol.style.overflowY=o?'hidden':'';yol.style.touchAction=o?'none':'';if(o)KB.git(OY)};
const YR={s: 0.52734375, ust: 613, cx: 998, cy: 1197, dl: [[1, 1348, 800], [2, 1115, 672], [3, 840, 672], [4, 600, 808], [5, 465, 1053], [6, 470, 1330], [7, 625, 1570], [8, 874, 1705], [9, 1158, 1700], [0, 1392, 1556]], durak: [1390, 1310, 410, 250]};
/* parçalar: gövde fotoğrafın kendisi, üstünde dönen tekerlek ve parmak durağı */
C.style.display='none';const KT=document.createElement('div');KT.style.cssText='position:absolute;inset:0;background:url(telefon/kadran.avif) 50% 50%/cover';const CK=new Image,DR=new Image;CK.className=DR.className='kt';CK.alt=DR.alt='';CK.src='telefon/cark.avif';DR.src='telefon/durak.avif';const DN=document.createElement('div');DN.id='dnm';KT.append(CK,DR);C.after(KT,DN);
/* parçalar kapaktayken çözülür: oyun sayfası takılmadan gelir */
[CK,DR].forEach(m=>m.decode?.().catch(()=>{}));for(const a of['kadran','d6']){const m=new Image;m.src=`telefon/${a}.avif`;m.decode?.().catch(()=>{});U[a]=m}KT.style.willChange='transform';
let M=[0,0,1];const yerles=()=>{const[X,Y,sw]=sap(yol.clientWidth,yol.clientHeight),b=sw/1080,k=b*YR.s,x=X(YR.cx*YR.s/1080),y=Y((YR.ust+YR.cy*YR.s)/2340),r=760*k;M=[x,y,k];CK.style.cssText=`left:${x-r}px;top:${y-r}px;width:${2*r}px;height:${2*r}px;transform:rotate(${U.a}deg)`;const[u,v,w,h]=YR.durak;DR.style.cssText=`left:${X(u*YR.s/1080)}px;top:${Y((YR.ust+v*YR.s)/2340)}px;width:${w*k}px;height:${h*k}px`};
yerles();addEventListener('resize',yerles);
const ACI={},YOL={};for(const[d,x,y]of YR.dl){ACI[d]=Math.atan2(y-YR.cy,x-YR.cx)*57.29578;YOL[d]=((13-ACI[d])%360+360)%360}
/* sesler */
const tik=(g=.03,f=2300)=>{if(SE)nota(f,g,.016,0,'square',f*.5)};
function zil(n=2){if(!SE)return;for(let k=0;k<n;k++)for(let i=0;i<16;i++)nota(i&1?1480:1180,.035,.11,k*1.5+i*.055,'triangle')}
function cevir(t0,s,g=.045){nota(440,g,s,t0);nota(480,g,s,t0)}
/* bir rakam çevrilir: parmak deliği durağa götürür, bırakınca yay geri çeker ve rakam yazılır */
let P=null;
function tut(d,oto){if(U.mod!=='oyna'||P||U.bek||U.n.length>3)return;P={d,ulas:0,son:null,top:0,oto,geri:0,tk:0};DE.textContent=''}
function birak(){if(!P||P.geri)return;P.geri=1;if(P.top>=YOL[P.d]-16){P.ok=1;yaz_(P.d)}else if(P.top>14)DE.textContent='Durağa kadar çevir'}
function yaz_(d){U.n.push(d);const b=YL[U.n.length-1];b.textContent=d;b.className='d';SIL.classList.add('ac')}
yol.addEventListener('pointerdown',e=>{if(U.mod!=='oyna'||KB.p!==OY)return;const[x,y]=yol_yer(e),dx=(x-M[0])/M[2],dy=(y-M[1])/M[2],r=Math.hypot(dx,dy);if(r<390||r>735)return;const a=Math.atan2(dy,dx)*57.29578;let m=99,d=-1;for(const k in ACI){const f=Math.abs(((a-ACI[k])%360+540)%360-180);if(f<m){m=f;d=+k}}if(m>15.5)return;tut(d);if(P&&!P.geri){P.son=a;P.id=e.pointerId;P.t=performance.now();P.bas=[x,y];try{yol.setPointerCapture(e.pointerId)}catch(_){}}});
yol.addEventListener('pointermove',e=>{if(!P||P.id!==e.pointerId||P.geri||P.oto)return;const[x,y]=yol_yer(e),a=Math.atan2(y-M[1],x-M[0])*57.29578,f=((a-P.son)%360+540)%360-180;P.son=a;P.top=sin(0,YOL[P.d],P.top+f);if(P.top>=YOL[P.d]-.5&&!P.ulas){P.ulas=1;tik(.09,900);navigator.vibrate?.(12)}});
const kalk=e=>{if(!P||P.id!==e.pointerId||P.oto)return;const[x,y]=yol_yer(e);if(e.type==='pointerup'&&performance.now()-P.t<320&&Math.hypot(x-P.bas[0],y-P.bas[1])<12){P.oto=1;return}birak()};yol.addEventListener('pointerup',kalk);yol.addEventListener('pointercancel',kalk);
SIL.onclick=()=>{if(U.mod!=='oyna'||U.bek||!U.n.length)return;U.n.pop();const b=YL[U.n.length];b.textContent='';b.className='';if(!U.n.length)SIL.classList.remove('ac')};
function carkCiz(dt){if(P){if(P.oto&&!P.geri){P.top=Math.min(YOL[P.d],P.top+dt*620);if(P.top>=YOL[P.d]){tik(.09,900);birak()}}
  if(P.geri){P.top=Math.max(0,P.top-dt*430)}const k=Math.floor(P.top/(P.geri?15:9));if(k!==P.tk){P.tk=k;tik(P.geri?.035:.018,P.geri?1500:2600)}
  U.a=P.top;if(P.geri&&P.top<=0){P=null;U.a=0;tik(.06,700);if(U.n.length>3)ara()}CK.style.transform=`rotate(${U.a}deg)`}}
/* her dönemin sesi: [ilk yıl, fotoğraf, söz] */
const BU=new Date().getFullYear(),DV=[[0,'d0','Bu yılı arayamazsın, çünkü telefon henüz icat edilmedi. Haberler mektupla, atla ve gemiyle gidiyor.'],
[1876,'d1','Alo? Bell ilk cümlesini bu yıl telefondan söyledi. Şimdilik beni arayabilecek çok az kişi var.'],
[1877,'d1','Alo? Bende kadran yok. Ahizeyi kaldırıyorsun ve santraldeki görevli seni bağlıyor.'],
[1915,'d2','Alo? New York ile San Francisco artık telefonla konuşabiliyor. Bu, o güne kadarki en uzun hat.'],
[1927,'d2','Alo? Londra ile New York arasında telefon açıldı. Üç dakikası 75 dolar.'],
[1956,'d3','Alo? Okyanusun altına ilk telefon kablosu döşendi. Amerika ile Avrupa artık net konuşuyor.'],
[1973,'d3','Alo? İlk cep telefonu araması yapıldı, ama satışta değil. Biz hâlâ evdeki kadranı çeviriyoruz.'],
[1984,'d4','Alo? Cep telefonu mağazalarda. Bir tuğla kadar büyük ve fiyatı 3.995 dolar.'],
[1992,'d5','Alo? Dünyanın ilk kısa mesajı gönderildi. İçinde yalnız “Mutlu Noeller” yazıyordu.'],
[1994,'d5','Alo? Türkiye’de ilk cep telefonu görüşmesi yapıldı.'],
[1997,'d6','Alo? Yılan oyunu telefonlara geldi. Kimse elinden bırakamıyor.'],
[2000,'d7','Alo? Fotoğraf çeken ilk telefonlar çıktı. Herkes birbirine melodi yolluyor.'],
[2007,'d8','Alo? İlk iPhone satışa çıktı. Tuşlar birer birer kayboluyor.'],
[2009,'d8','Alo? WhatsApp açıldı. Kısa mesajın sonu yaklaşıyor.'],
[2018,'d8','Alo? Dünyada artık insandan çok cep telefonu hattı var.']];
const donem=y=>y>BU?[y,'son','Hat meşgul. Bu yıl daha gelmedi.']:DV.filter(q=>q[0]<=y).pop();
function ara(){U.bek=1;U.y=+U.n.join('');U.D=donem(U.y);new Image().src=`telefon/${U.D[1]}.avif`;SIL.classList.remove('ac');DE.textContent='Çalıyor…';$('#yil').classList.add('cl');const me=U.y>BU;U.z=[];if(SE)me?[0,.5,1,1.5].forEach(t=>nota(425,.05,.28,t)):(cevir(0,.8),cevir(1.15,.8));U.z.push(setTimeout(()=>{$('#yil').classList.remove('cl');if(SE&&!me){tik(.12,500);HS.gain.setTargetAtTime(.02,SE.currentTime,.05);HS.gain.setTargetAtTime(0,SE.currentTime+1.4,.3)}bitti()},RM?600:2050))}
function bitti(){(U.z||[]).forEach(clearTimeout);P=null;U.a=0;yerles();$('#yil').classList.remove('cl');DN.style.backgroundImage=`url(telefon/${U.D[1]}.avif)`;DN.classList.add('ac');$('#syil').textContent=U.y;$('#scev').textContent=U.D[2];U.bek=0;mod('bitti')}
function sifirla(){(U.z||[]).forEach(clearTimeout);U.n=[];U.bek=0;P=null;U.a=0;YL.forEach(b=>{b.textContent='';b.className=''});SIL.classList.remove('ac');$('#yil').classList.remove('cl');DE.textContent='';DN.classList.remove('ac');yerles()}
function basla(){sifirla();ses();$('#ynl').textContent='Aradığın yıl';DE.textContent='Rakamı durağa kadar çevir';mod('oyna');if(SE)nota(425,.03,1.1)}
KB.gec=()=>{if(U.mod!=='oyna')return false;if(!U.D||!U.bek){U.y=U.n.length===4?+U.n.join(''):1998;U.D=donem(U.y)}bitti();return true};
$('#bas').onclick=basla;$('.baska',K).onclick=basla;
$('.paylas',K).onclick=async()=>{const c=document.createElement('canvas');c.width=1080;c.height=1920;const x=c.getContext('2d'),m=await new Promise(r=>{const i=new Image;i.onload=()=>r(i);i.onerror=()=>r(null);i.src=`telefon/${U.D[1]}.avif`});await document.fonts.load('400 200px "Righteous"','19');x.fillStyle='#14060a';x.fillRect(0,0,1080,1920);if(m)x.drawImage(m,0,-60);const g=x.createLinearGradient(0,900,0,1300);g.addColorStop(0,'#14060a00');g.addColorStop(1,'#14060a');x.fillStyle=g;x.fillRect(0,900,1080,1020);
 x.textAlign='center';x.font='400 330px "Righteous"';x.fillStyle='#ff5347';x.fillText(U.y,540,1450);x.fillStyle='#fff';x.font='400 46px "Jost"';let s='',y=1550;for(const w of U.D[2].split(' ')){if(x.measureText(s+w).width>900){x.fillText(s.trim(),540,y);y+=60;s=''}s+=w+' '}x.fillText(s.trim(),540,y);x.font='600 48px "Jost"';x.fillStyle='#ff8a7f';x.fillText('Sen hangi yılı ararsın?',540,1850);KB.paylas(c,{dosya:'aradigim-yil',metin:'Eski bir telefonla '+U.y+' yılını aradım. Sen hangi yılı ararsın?',alt:'Aranan yıl '+U.y})};
/* kapak: telefon ara ara çalar */
const CA=document.createElement('div'),HA=document.createElement('div');CA.id='cal';HA.id='hal';HA.innerHTML='<i></i><i></i><i></i>';CA.style.backgroundImage='url(telefon/kapak.avif)';L[0].m.after(CA,HA);let CT=[];
function cal(){CT.forEach(clearTimeout);HA.className='';void HA.offsetWidth;CA.className=HA.className='c';CT=[setTimeout(()=>{CA.className=''},900),setTimeout(()=>{HA.className='';if(KB.p===0)cal()},RM?9e6:4200)]}
dokun(0,(x,y)=>{if(y<yol.clientHeight*.62){ses();cal();zil(1)}});
const SA=$('#sat'),satYer=()=>{const[X,Y,sw,sh]=sap(yol.clientWidth,yol.clientHeight);SA.style.cssText=`width:${sw}px;height:${sh}px;margin:${-sh/2}px 0 0 ${-sw/2}px`};satYer();addEventListener('resize',satYer);
hazir=i=>{SA.classList.toggle('c',i===1);if(i===0)cal();else{CT.forEach(clearTimeout);CA.className=HA.className=''}if(i!==OY&&U.mod!=='bekle'){sifirla();mod('bekle')}};
mod('bekle');cal();
(function don(t){ciz();const dt=Math.min(.05,(t-(U.son||t))/1e3);if(KB.p===OY)carkCiz(dt);U.son=t;requestAnimationFrame(don)})(performance.now());yol.focus({preventScroll:true});
