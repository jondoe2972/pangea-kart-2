'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Kapak", "Hassan Pasha, Unsplash"], ["Ordu", "Felix Mittermeier, Unsplash"], ["Şah mat", "GR Stocks, Unsplash"], ["Atomdan çok", "amirali mirhashemian, Unsplash"], ["Buğday", "Hassan Pasha, Unsplash"], ["Merak edilenler", "Ravi Kumar, Unsplash"], ["Son sayfa", "Fatima Shahid, Unsplash"]],OY=4,NOT='Bulmacalardaki dizilişler bu kart için kuruldu, tahtayı ve taşları bilgisayar çiziyor.';
const G='linear-gradient(#0000 44%,#0a0a0cf0 76%)',S=[
['kapak','<h1>Satranç</h1><p>64 kare, 32 taş ve hâlâ bitirilememiş bir oyun.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button>','a','linear-gradient(#0000 52%,#0a0a0cf2 82%)'],
['ordu','<h2>Hindistan’da bir ordu</h2><p>Atası yaklaşık 1.500 yıl önceki çaturanga. Adı ordunun dört kolunu anlatır: piyade, süvari, fil ve savaş arabası.</p>','a',G],
['mat','<h2>Şah mat ne demek?</h2><p>Farsçadan gelir: şah çaresiz. İranlı oyuncular şahı sıkıştırınca “şah”, kaçacak yer bırakmayınca “şah mat” derdi.</p>','a',G],
['cok','<h2>Atomdan çok oyun</h2><p>Oynanabilecek oyunların sayısı en az 1’in yanına 120 sıfır koyunca çıkan sayı. Evrendeki atomlar için 80 sıfır yetiyor.</p>','a',G],
['','','a',''],
['bugday','<h2>Bir buğdayla başla</h2><p>İlk kareye bir tane, sonrakine iki, sonra dört koy. 64. karede toplam, dünyanın bugünkü yıllık buğday üretiminin 1.400 katını geçer.</p>','a','linear-gradient(#0000 36%,#0a0a0cf2 70%)'],
['soru','<h2>Merak edilenler</h2><dl><div><dt>Vezir hep bu kadar güçlü müydü?</dt><dd>Hayır. Bugünkü hareketini 15. yüzyılın sonunda, Avrupa’da kazandı.</dd></div><div><dt>Bilgisayar ilk ne zaman yendi?</dt><dd>1997’de Deep Blue, dünya şampiyonu Kasparov’u bir maçta geçti.</dd></div><div><dt>Buğday hikâyesi gerçek mi?</dt><dd>Bir efsane. Bilinen en eski yazılı hâli 1256’dan.</dd></div></dl>','u','linear-gradient(#0a0a0cf5,#0a0a0cd8 58%,#0a0a0c30)'],
['son','<h2>Sıra sende</h2><p>Kuralları bir öğleden sonrada öğrenilir. Gerisi bir ömür sürer.</p><div class="ikili"><button data-git="4">Bir mat daha</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','linear-gradient(#0000 42%,#0a0a0cf4 72%)']];
/* geçiş: önce beyaz kareler, sonra siyahlar yeni sayfaya döner */
const KA=(e,W,H)=>{const n=5,w=W/n,m=Math.ceil(H/w),h=H/m,o=[];for(let y=0;y<m;y++)for(let x=0;x<n;x++){const s=(x+y)&1,g=s*.40+(m-1-y)/m*.30,k=Math.max(0,Math.min(1,(e-g)/.30));o.push([x*w,y*h,w,h,k*k*(3-2*k),s])}return o};
function kes(z,yeni,e,n,W,H){if(yeni){let s='';for(const[x,y,w,h,k]of KA(e,W,H))if(k>.005)s+=`M${(x+w/2*(1-k)).toFixed(1)} ${(y-.6).toFixed(1)}h${(w*k+.8).toFixed(1)}v${(h+1.2).toFixed(1)}h${(-w*k-.8).toFixed(1)}Z`;z.style.zIndex=40;z.style.clipPath=`path("${s||'M0 0Z'}")`;z.style.setProperty('--k',0)}else z.style.setProperty('--k',e*.2)}
function ust(c,e,n,W,H){for(const[x,y,w,h,k,s]of KA(e,W,H)){if(k<=0||k>=1)continue;const a=1-Math.abs(k*2-1),d=w*(1-k)/2;c.fillStyle=s?`rgba(14,14,18,${a})`:`rgba(240,236,226,${a})`;c.fillRect(x+d-1,y,w*k+2,h)}}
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
/* ---- kurallar: tahta 64 harf, 0=a8 ---- */
const kur_=f=>{const b=[];for(const c of f.replace(/\//g,''))/\d/.test(c)?b.push(...'.'.repeat(+c)):b.push(c);return b},bey=c=>c!=='.'&&c<'a',dus=(a,b)=>b!=='.'&&a!=='.'&&bey(a)!==bey(b),YN={n:[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]],b:[[1,1],[1,-1],[-1,1],[-1,-1]],r:[[1,0],[-1,0],[0,1],[0,-1]]};YN.q=YN.k=YN.b.concat(YN.r);
function gider(b,i,sald){const c=b[i],t=c.toLowerCase(),x=i%8,y=i>>3,o=[],ic=(a,d)=>a>=0&&a<8&&d>=0&&d<8;if(t==='p'){const d=bey(c)?-1:1;for(const s of[-1,1])if(ic(x+s,y+d)&&(sald||dus(c,b[i+s+8*d])))o.push(i+s+8*d);if(!sald&&ic(x,y+d)&&b[i+8*d]==='.'){o.push(i+8*d);if(y===(bey(c)?6:1)&&b[i+16*d]==='.')o.push(i+16*d)}return o}
  for(const[a,d]of YN[t]){let p=x+a,q=y+d;while(ic(p,q)){const j=q*8+p;if(b[j]==='.')o.push(j);else{if(sald||dus(c,b[j]))o.push(j);break}if(t==='n'||t==='k')break;p+=a;q+=d}}return o}
const oyna=(b,i,j)=>{const n=b.slice();n[j]=n[i];n[i]='.';if(n[j]==='P'&&j<8)n[j]='Q';if(n[j]==='p'&&j>55)n[j]='q';return n},sahta=(b,w)=>{const k=b.indexOf(w?'K':'k');return b.some((c,i)=>c!=='.'&&bey(c)!==w&&gider(b,i,1).includes(k))},yasal=(b,i)=>gider(b,i).filter(j=>!sahta(oyna(b,i,j),bey(b[i]))),hepsi=(b,w)=>b.flatMap((c,i)=>c!=='.'&&bey(c)===w?yasal(b,i).map(j=>[i,j]):[]),mat=(b,w)=>sahta(b,w)&&!hepsi(b,w).length;
const BUL=['6rk/6pp/8/4N3/2B5/1q6/5PPP/3Q2K1','2kr3r/p2p1ppp/2p5/8/5B2/8/PP2BPPP/2K4R','3rkr2/p6p/Q4n2/8/8/2N5/5PPP/6K1','5rk1/p5p1/1p4P1/7Q/8/2r5/5PPP/6K1','7k/R7/5N1p/8/1b6/8/5PPP/6K1','3r2k1/5ppp/8/8/1n6/2q5/5PPP/3RR1K1'];
/* ---- tahta: gerçek bakışla çizilir ---- */
const O=L[OY].m,ox=O.getContext('2d'),K=L[OY].t,U=KB.u={mod:'bekle',t:0,g:0,no:0,sec:-1,yol:[],h:null,b:[],kip:0},TAS={};let W=0,H=0,gd=1;
const yuk=Promise.all([...'wb'].flatMap(r=>[...'prnbqk'].map(t=>{const m=TAS[r+t]=new Image;m.src=`${KLS}/tas-${r}${t}.avif`;return m.decode().catch(()=>{})})));
function olc(){gd=Math.min(2,devicePixelRatio||1);W=yol.clientWidth;H=yol.clientHeight;O.width=W*gd;O.height=H*gd;U.zem=null}
const SE=.788,CE=.616,DD=14;
const kam=(w,yb)=>{const f=w*.925/8*DD;return(x,y)=>{const z=DD+y*CE;return[w/2+f*(x-4)/z,yb-f*y*SE/z,f/z]}};      // x 0-8 sol-sağ, y 0-8 yakın-uzak
const mer=i=>[i%8+.5,7.5-(i>>3)];
function zemin(c,w,h,yb){const k=kam(w,yb),g=c.createRadialGradient(w*.36,yb-w*.36,0,w*.5,yb-w*.2,w*1.25);g.addColorStop(0,'#3a3a44');g.addColorStop(.5,'#17171c');g.addColorStop(1,'#0a0a0c');c.fillStyle=g;c.fillRect(0,0,w,h);
  const dor=(a,b,d,e)=>{c.beginPath();for(const[p,q]of[[a,b],[d,b],[d,e],[a,e]])c.lineTo(...k(p,q).slice(0,2));c.closePath()};
  const s=k(4,-.32),al=k(-.32,-.32),sg=k(8.32,-.32);c.fillStyle='#000a';c.beginPath();c.ellipse(w/2,s[1]+w*.045,w*.53,w*.05,0,0,7);c.fill();c.fillStyle='#1c1512';c.fillRect(al[0],al[1]-1,sg[0]-al[0],w*.036);c.fillStyle='#ffffff14';c.fillRect(al[0],al[1]-1,sg[0]-al[0],1.5);dor(-.32,-.32,8.32,8.32);let q=c.createLinearGradient(0,k(4,8.3)[1],w,s[1]);q.addColorStop(0,'#4a3427');q.addColorStop(1,'#251a15');c.fillStyle=q;c.fill();
  for(let y=0;y<8;y++)for(let x=0;x<8;x++){dor(x,y,x+1,y+1);c.fillStyle=(x+y)&1?'#d9d2c3':'#2f2a2c';c.fill();c.save();c.clip();for(let n=0;n<5;n++){const a=k(x+rast(x*9+y*71+n),y),b=k(x+rast(x*9+y*71+n)+.12*(rast(n+x)-.5),y+1);c.strokeStyle=(x+y)&1?'#a99c8424':'#ffffff0b';c.lineWidth=w*.004*rast(n*3+y);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}c.restore()}
  dor(0,0,8,8);q=c.createRadialGradient(w*.30,k(2,7)[1],0,w*.45,k(4,4)[1],w*.75);q.addColorStop(0,'#fff6e238');q.addColorStop(.4,'#0000');q.addColorStop(1,'#000000a0');c.fillStyle=q;c.fill();c.strokeStyle='#0009';c.lineWidth=w*.003;c.stroke()}
function tasCiz(c,k,ch,x,y,z,o=1){const m=TAS[(bey(ch)?'w':'b')+ch.toLowerCase()];if(!m?.naturalWidth)return;const[X,Y,s]=k(x,y),e=s/166.4*1.03,w=300*e,h=560*e;c.globalAlpha=o;
  c.save();c.globalAlpha=.17*o;c.translate(X,Y+s*.18);c.scale(1,-.55);c.drawImage(m,-w/2,-h*.86,w,h);c.restore();
  c.globalAlpha=.5*o*(1-Math.min(.6,z));c.fillStyle='#000';c.save();c.translate(X+s*(.20+z*.3),Y+s*.02);c.rotate(.12);c.beginPath();c.ellipse(0,0,s*.58,s*.24,0,0,7);c.fill();c.restore();
  c.globalAlpha=o;c.drawImage(m,X-w/2,Y-h*.86-z*s,w,h);c.globalAlpha=1}
function isaret(c,k,i,r,dolu){const[x,y]=mer(i);c.beginPath();for(const[a,b]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]])c.lineTo(...k(x+a,y+b).slice(0,2));c.closePath();c.fillStyle=r;if(dolu)c.fill();else{const[X,Y,s]=k(x,y);c.beginPath();c.ellipse(X,Y,s*.17,s*.17*SE,0,0,7);c.fill()}}
function tahta(c,w,h,yb,b,an){const k=kam(w,yb);if(an){if(U.iz)for(const i of U.iz)isaret(c,k,i,'#ffcf5a55',1);if(U.sec>=0)isaret(c,k,U.sec,'#ffcf5a88',1);for(const j of U.yol)isaret(c,k,j,b[j]==='.'?'#ffcf5acc':'#ff7a4aa0',b[j]!=='.');if(U.kirmizi>=0)isaret(c,k,U.kirmizi,`rgba(255,70,50,${.45+.2*Math.sin(U.t*8)})`,1)}
  const l=[];b.forEach((ch,i)=>{if(ch==='.')return;let[x,y]=mer(i),z=0,o=1;if(an&&U.h&&U.h.j===i){const e=yum(sin(0,1,U.h.e)),[a,d]=mer(U.h.i);x=a+(x-a)*e;y=d+(y-d)*e;z=Math.sin(Math.PI*e)*(U.h.at?1.1:.55)}if(an&&U.sec===i)z=.16+.04*Math.sin(U.t*5);if(an&&U.kirmizi===i&&U.mod==='bitti'){}l.push([y,x,z,ch,o])});if(an&&U.h?.al&&U.h.e<1){const[x,y]=mer(U.h.j);l.push([y+.01,x,0,U.h.al,1-U.h.e])}
  l.sort((a,b)=>b[0]-a[0]).forEach(q=>tasCiz(c,k,q[3],q[1],q[0],q[2],q[4]))}
const YB=()=>Math.min(H*.565,H*.30+W*.60);
function oyunCiz(){const c=ox;c.setTransform(gd,0,0,gd,0,0);c.imageSmoothingQuality='high';if(!U.zem){U.zem=document.createElement('canvas');U.zem.width=O.width;U.zem.height=O.height;const z=U.zem.getContext('2d',{willReadFrequently:true});z.scale(gd,gd);zemin(z,W,H,YB())}c.drawImage(U.zem,0,0,W,H);tahta(c,W,H,YB(),U.b,1)}
let AC=null;function tik(a=1){if(!AC)return;const t=AC.currentTime,n=AC.createBufferSource(),b=AC.createBuffer(1,AC.sampleRate*.07,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.exp(-i/180);n.buffer=b;const f=AC.createBiquadFilter(),g=AC.createGain();f.type='bandpass';f.frequency.value=760;f.Q.value=2.2;g.gain.value=1.1*a;n.connect(f).connect(g).connect(AC.destination);n.start(t)}
/* ---- akış ---- */
function mod(m){U.mod=m;K.dataset.mod=m;$('#el').hidden=m!=='oyna';yol.style.overflowY=m==='oyna'?'hidden':''}
function diz(){U.ilk=kur_(BUL[U.no%BUL.length]);U.b=U.ilk.slice();U.sec=-1;U.yol=[];U.h=null;U.iz=null;U.kirmizi=-1;U.kip=0;U.hata=0;U.bekle=0}
function sifirla(){diz();mod('bekle')}
const soz=s=>$('.ust span',K).textContent=s;
function basla(){try{AC??=new AudioContext;AC.resume()}catch(_){}diz();U.g=0;soz('Beyaz taşa dokun, sonra karesine');mod('oyna')}
function hamle(i,j){U.h={i,j,e:0,al:U.b[j]==='.'?null:U.b[j],at:'nN'.includes(U.b[i])};U.b=oyna(U.b,i,j);U.iz=[i,j];U.sec=-1;U.yol=[]}
const cozum=()=>hepsi(U.ilk,true).find(([i,j])=>mat(oyna(U.ilk,i,j),false));
function yerles(){tik();U.h=null;if(U.kip===1){if(mat(U.b,false)){U.kirmizi=U.b.indexOf('k');U.kip=9;U.bekle=.9;return}const c=hepsi(U.b,false),k=U.b.indexOf('k'),s=U.iz[1],q=c.find(([i,j])=>j===s)||c.find(([i])=>i===k)||c[0];U.hata++;soz(q&&q[1]===s?'O taş yendi. Tekrar dene':sahta(U.b,false)?'Şah kurtuldu. Tekrar dene':'Bu mat değil. Tekrar dene');if(q){U.cevap=q;U.kip=2;U.bekle=.25}else{U.kip=3;U.bekle=.8}}else if(U.kip===2){U.kip=3;U.bekle=1}}
function bitir(){const s=Math.max(1,Math.round(U.g));$('.sonuc h2',K).textContent=U.gec?'Çözüm buydu':'Şah mat!';$('.sonuc p',K).textContent=U.gec?'Şahın kaçacak yeri kalmadı. Bakalım arkadaşın bulabilecek mi?':`${s} saniyede buldun${U.hata?`, ${U.hata} yanlış denemeyle`:', hem de ilk denemede'}.`;U.sn=s;mod('bitti')}
KB.gec=()=>{if(U.mod!=='oyna'||U.kip===9)return false;U.gec=1;const[i,j]=cozum();U.b=U.ilk.slice();U.kirmizi=-1;hamle(i,j);U.kip=1;U.bekle=0;soz('');return true};
K.addEventListener('click',e=>{if(e.target.closest('.basla')){U.gec=0;basla()}if(e.target.closest('.baska')){U.no++;U.gec=0;basla()}if(e.target.closest('.paylas'))resim()});
$('#el').onpointerdown=e=>{if(U.mod!=='oyna'||U.kip)return;const r=O.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top,k=kam(W,YB());let en=[1e9,-1];
  const yak=(i,g)=>{const[X,Y,s]=k(...mer(i));return g?Math.min(Math.hypot(x-X,y-Y),Math.hypot(x-X,y-Y+s*.55)):Math.hypot(x-X,(y-Y)*1.15)};
  if(U.sec>=0){for(const j of U.yol){const d=yak(j,U.b[j]!=='.');if(d<en[0])en=[d,j]}const oz=Math.min(...U.b.map((c,i)=>bey(c)&&i!==U.sec?yak(i,1):1e9));if(en[0]<W*.075&&en[0]<oz+4){hamle(U.sec,en[1]);U.kip=1;return}en=[1e9,-1]}
  U.b.forEach((c,i)=>{if(!bey(c))return;const d=yak(i,1);if(d<en[0])en=[d,i]});if(en[0]<W*.085&&en[1]!==U.sec){U.sec=en[1];U.yol=yasal(U.b,en[1]);tik(.35);soz(U.yol.length?'Nereye?':'Bu taş oynayamıyor')}else{U.sec=-1;U.yol=[]}};
async function resim(){const c=document.createElement('canvas');c.width=1080;c.height=1920;const x=c.getContext('2d'),yb=1370;x.imageSmoothingQuality='high';zemin(x,1080,1920,yb);tahta(x,1080,1920,yb,U.ilk,0);x.textAlign='center';x.fillStyle='#fff';x.font='800 170px "Big Shoulders Display"';x.fillText('Tek hamlede mat',540,250,980);x.font='600 52px Barlow';x.fillStyle='#ffcf5a';x.fillText('Sıra beyazda. Bulabilir misin?',540,340,980);x.fillStyle='#fff';x.font='800 84px "Big Shoulders Display"';x.fillText(U.gec?'Ben bulamadım, sıra sende':`Ben ${U.sn} saniyede buldum`,540,1650,980);x.font='600 42px Barlow';x.fillStyle='#bdbac2';x.fillText('Pangea’da dene',540,1725);await KB.paylas(c,{dosya:'tek-hamlede-mat',metin:'Tek hamlede mat var. Bulabilir misin?',alt:'Satranç bulmacası: sıra beyazda, tek hamlede mat'})}
hazir=i=>{if(i!==OY&&U.mod!=='bekle')sifirla()};
olc();sifirla();document.fonts.load('800 40px "Big Shoulders Display"','Aağşİ');document.fonts.load('600 42px Barlow','Aağşİ');addEventListener('resize',olc);
let once=0;(function don(z){const d=Math.min(.05,(z-once)/1000||0);once=z;ciz();if(Math.abs(KB.p-OY)<1&&!document.hidden){U.t+=d;if(U.mod==='oyna'){if(U.kip!==9&&!U.gec){U.g+=d;const s=U.g.toFixed(0)+' sn';if($('.var',K).textContent!==s)$('.var',K).textContent=s}if(U.h){U.h.e+=d*2.6;if(U.h.e>=1)yerles()}else if(U.bekle>0){U.bekle-=d;if(U.bekle<=0){if(U.kip===2)hamle(...U.cevap);else if(U.kip===3){U.b=U.ilk.slice();U.iz=null;U.kip=0}else if(U.kip===9)bitir()}}}if(Math.abs(KB.p-OY)<.002||!(U.kare=(U.kare||0)+1&3))oyunCiz()}requestAnimationFrame(don)})(0);
yol.focus({preventScroll:true});
