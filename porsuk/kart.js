'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Yürüyen bal porsuğu", "Gerhard mauracher, Wikimedia Commons, CC BY-SA 4.0"], ["Ayakta duran porsuk", "Warren Garst, Wikimedia Commons, CC BY-SA 4.0"], ["Cape kobrası", "Ryan van Huyssteen, iNaturalist, CC BY 4.0"], ["Afrika engereği", "Cricket Raspet, iNaturalist, CC BY 4.0"], ["Gevşek deri", "Warren Garst, Wikimedia Commons, CC BY-SA 4.0"], ["Yere eğilen porsuk", "Pål A. Olsvik, iNaturalist, CC BY 4.0"], ["Genç aslan ve porsuk", "Warren Garst, Wikimedia Commons, CC BY-SA 4.0"], ["Leopar ve avı", "Regina Hart from Industry, United States, Wikimedia Commons, CC BY 2.0"], ["Kazan porsuk", "Tim Kirsten, iNaturalist, CC0"], ["Arı yavruları", "blumenbiene, Flickr, CC BY 2.0"], ["Bal kılavuzu kuşu", "Alan Manson, iNaturalist, CC BY 4.0"], ["Anne ve yavrusu", "Derek Keats from Johannesburg, South Africa, Wikimedia Commons, CC BY 2.0"], ["Çöp kovasında", "Michiel de Groot, iNaturalist, CC BY 4.0"], ["Gece avı", "Henry de Lange, iNaturalist, CC BY 4.0"], ["Merak edilenler zemini", "Tim Kirsten, iNaturalist, CC0"], ["Omzunun üstünden bakan", "Rebecca Ryen Stols, iNaturalist, CC BY-SA 4.0"]],OY=4,NOT='Fotoğrafların renkleri sadeleştirildi, kenarları uzatıldı. Çöp kovasındaki hayvan Stoffel değil, Namibya’da çekilmiş başka bir bal porsuğu. Oyunda deri fotoğrafın üstünde esnetiliyor; gerçek hayvana dokunulmaz.';
const TIR='<svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">'+[[2,14,97,5],[0,23,100,14],[4,33,96,25]].map(([a,b,c,d])=>`<path d="M${a} ${b}Q${(a+c)/2} ${(b+d)/2-6} ${c} ${d}"/>`).join('')+'</svg>';
const S=[
['kapak','<div class="tam boya"><h1><svg viewBox="0 0 1080 2340" role="img" aria-label="Bal porsuğu"><g><text transform="translate(44 634) scale(1 1.22)" font-size="560" textLength="992" lengthAdjust="spacingAndGlyphs">BAL</text></g><g><text transform="translate(44 1212) scale(1 1.92)" font-size="268" textLength="992" lengthAdjust="spacingAndGlyphs">PORSUĞU</text></g></svg></h1></div><div class="tam"><img src="porsuk/kapakon.webp" alt=""></div><div class="alt"><p>Zehirli yılanları yiyen ve aslana karşı koyan küçük bir yırtıcıdır.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button></div>','x acik',''],
['boy','<div class="boycizgi"><span class="var">28 CM</span></div><h2>BOYU DİZİNE BİLE GELMEZ</h2><p>Omzuna kadar en fazla 30 santimdir. Ağırlığı 6 ile 14 kilo arasındadır.</p><p>Bir tilki kadar yer kaplar ama <b>hiçbir hayvan</b> ona kolay kolay bulaşmak istemez.</p>','a',''],
['kobra','<h2>KOBRA ONUN AKŞAM YEMEĞİ</h2><p>Bazı bölgelerde yediğinin dörtte biri yılandır. Bu Cape kobrası Afrika’nın en zehirli yılanlarından biridir.</p><p>Kobra zehri normalde sinirlere yapışır ve nefesi durdurur. Bal porsuğunda yapıştığı yer farklıdır. Zehir orada <b>iyi tutunamaz.</b></p>','a',''],
['engerek','<h2>BEŞ SAAT SONRA YENİDEN AVDAYDI</h2><p>Bilim insanı Colleen Begg bunu Kalahari Çölü’nde gözleriyle gördü. Bu engerek, bir porsuğu yüzünden ısırdı.</p><p>Porsuğun yanağı şişti ve canı çok yandı. <b>Beş saat</b> sonra yeniden yılan kovalıyordu.</p><p>Yine de ölümsüz değildir. Zehir onu öldürebilir.</p>','a',''],
['deri','','',''],
['aslan','<div class="yuk"><h2>ASLANDAN KORKAR MI?</h2><p>Korkar. Begg, taze aslan izi koklayınca deliğe kaçan porsuklar gördü.</p><p>Kaçacak yeri kalmazsa saldırıya geçer. Tüylerini kabartır, hırlar ve kuyruğunun altından <b>çok kötü bir koku</b> bırakır. Aslan çoğu zaman vazgeçer.</p></div>','x',''],
['leopar','<h2>LEOPAR BAZEN KAZANIR</h2><p>Bu fotoğrafta dalda asılı duran koyu şey bir bal porsuğu. Leopar onu avlayıp ağaca çıkardı.</p><p>Aslanlar ve leoparlar onu öldürebilir. Doğada çoğu bal porsuğu <b>yedi sekiz yıldan</b> uzun yaşamaz.</p>','a acik',''],
['kazi','<h2>YEMEĞİNİ TOPRAKTAN ÇIKARIR</h2><p>Gözleri zayıftır ama burnu çok keskindir. Fareyi, akrebi ve kertenkeleyi toprağın altından kokuyla bulur.</p><p>Ön pençeleri <b>kürek gibi</b> çalışır. Kendi yuvasını da bununla kazar.</p>','a',''],
['petek','<h2>ASIL ARADIĞI BAL DEĞİL</h2><p>Arı kovanını <b>arı yavruları</b> için dağıtır. Peteğin içindeki tombul yavrular onun için yağ ve et demektir.</p><p>Arılar onu yüzlerce kez sokar. Kalın derisi çoğunu durdurur ama hepsini durduramaz. Kovanda ölen porsuklar da vardır.</p>','a',''],
['kus','<h2>KUŞ ONU BALA GÖTÜRÜR MÜ?</h2><p>Bu kuş insanlara arı yuvasının yerini gösterir. Porsuğa da gösterdiği yıllarca anlatıldı.</p><p>Ünlü görüntü 1974’te bir film için <b>kurgulanmıştı.</b> Kuş doldurulmuştu, porsuk evcildi.</p><p>2023’te 394 bal avcısına soruldu. Çoğu böyle bir şey görmemişti. Tanzanya’daki Hadza halkının yarısından fazlası ise gördüğünü söyledi.</p>','a acik',''],
['yavru','<h2>YAVRUSUNU AĞZINDA TAŞIR</h2><p>Genellikle her seferinde <b>tek yavru</b> doğar. Tüysüzdür ve gözleri bir ay kapalı kalır.</p><p>Baba yardım etmez. Anne yavrusunu bir yıldan uzun süre yanında gezdirir. Avlanmayı, kazmayı ve tırmanmayı ona öğretir.</p><p>Yavruların neredeyse yarısı büyüyemeden ölür.</p>','a',''],
['stoffel','<div class="alt"><h2>STOFFEL HEP KAÇTI</h2><ul class="lis"><li><b>KİLİT'+TIR+'</b><span>Arkadaşı Hammy ile birlikte açtı.</span></li><li><b>AĞAÇ'+TIR+'</b><span>Tırmanıp duvarın üstünden geçti.</span></li><li><b>TAŞ'+TIR+'</b><span>Duvarın dibine yığıp üstüne çıktı.</span></li><li><b>ÇAMUR'+TIR+'</b><span>Yuvarlayıp basamak yaptı.</span></li><li><b>TIRMIK'+TIR+'</b><span>Duvara dayayıp merdiven yaptı.</span></li></ul><p>Güney Afrika’daki bu bal porsuğunu hiçbir bölme tutamadı. Bir kez aslanların yanına girdi ve <b>iki ay tedavi</b> gördü.</p></div>','x',''],
['gece','<div class="yuk"><h2>TEK BAŞINA DEV BİR ÜLKESİ VAR</h2><p>Kalahari’de bir erkek yaklaşık <b>540 kilometrekare</b> alanda dolaşır. Bu, İstanbul’un onda biri kadardır.</p><p>Afrika’nın çoğunda, Arabistan’da, İran’da ve Hindistan’da yaşar. İnsan varsa genellikle gece gezer.</p></div>','x',''],
['sorular','<h2>MERAK EDİLENLER</h2><dl><div><dt>KAÇ YIL YAŞAR?</dt><dd>Doğada genellikle yedi sekiz yıl. Hayvanat bahçesinde 26 yıl yaşayan oldu.</dd></div><div><dt>HANGİ HAYVANLA AKRABA?</dt><dd>Sansar, gelincik ve su samuruyla aynı ailedendir. Bildiğimiz porsuk yalnız uzak akrabasıdır.</dd></div><div><dt>İNSANA SALDIRIR MI?</dt><dd>Durup dururken saldırmaz. Sıkışırsa kendinden büyük her şeye karşı koyar, insana da.</dd></div><div><dt>EVDE BESLENİR Mİ?</dt><dd>Hayır. Stoffel de önce bir çiftlik evinde büyüdü. Evi dağıtınca merkeze verildi.</dd></div><div><dt>SOYU TÜKENİYOR MU?</dt><dd>Dünya genelinde tehlikede sayılmıyor. Ama arıcılar ve çiftçiler onu birçok yerde öldürüyor.</dd></div></dl>','u',''],
['bitis','<h2>CESARETİ BOYUNDAN BÜYÜK</h2><p>Bal porsuğu yenilmez değildir. Yalnız <b>kolay lokma olmamayı</b> herkesten iyi bilir.</p><div class="ikili"><button data-git="4">Yeniden tut</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','']];
const kos=(a,b,x)=>Math.min(b,Math.max(a,x)),yu=x=>x*x*(3-2*x),kad=(a,b,x)=>yu(kos(0,1,(x-a)/(b-a)));
const rnd=n=>{const x=Math.sin(n*127.1+31.7)*43758.5453;return x-Math.floor(x)};
/* geçiş: sağ, sol, sağ pençe sayfayı toprak gibi kazır */
const BAS_=[0,.25,.50],PN=5,NOK=15;
function yarik(i,e,W,H){const k=Math.floor(i/PN),j=i%PN,yon=k%2?1:-1,s=BAS_[k]+j*.012,p=kos(0,1,(e-s)/.27);if(p<=0)return null;const g=kad(s+.10,s+.42,e),son=kad(s+.27,s+.45,e),ar=H*1.20/14,y0=-H*.10+i*ar,x0=yon>0?-W*.42:W*1.42,x1=yon>0?W*1.42:-W*.42,eg=(k===1?-.17:.20)*W,w=ar*(.30+(j===0||j===4?1.75:.95)*g+1.5*son),U=[],A=[];
 for(let n=0;n<=NOK;n++){const t=p*n/NOK,X=x0+(x1-x0)*t,Y=y0+eg*(t-.5)*yon*(-1)+Math.sin(t*3.14)*ar*.55*(k===1?-1:1),ko=Math.min(1,t/.10,(p-t)/.22+.02)**.75,r=(q)=>1+(rnd(i*31+n*7+q)-.5)*.34*(1-g*.6);U.push([X,Y-w/2*ko*r(1)]);A.push([X,Y+w/2*ko*r(2)])}
 const PP=U.concat(A.reverse());if(yon<0)PP.reverse();return{P:PP,g,p,s,uc:U.at(-1),yon,ar}}
const yol2=P=>{let d='';for(let i=0;i<P.length;i++)d+=(i?'L':'M')+P[i][0].toFixed(1)+' '+P[i][1].toFixed(1);return d+'Z'};
let YR=[];
function kes(z,yeni,e,n,W,H){const s=z.style;if(yeni){YR=[];for(let i=0;i<15;i++){const y=yarik(i,e,W,H);if(y)YR.push(y)}s.clipPath=e>.985?'none':YR.length?`path("${YR.map(y=>yol2(y.P)).join('')}")`:'inset(0 0 100% 0)';s.setProperty('--k',(.34*(1-e)).toFixed(3))}else s.setProperty('--k',(.30*yu(e)).toFixed(3))}
const temiz=()=>{};
/* savrulan toprak: her parça kaydırmaya bağlı, geri çekince geri döner */
let TOP=null;function topak(){if(TOP)return TOP;TOP=[];const R=[['#4a382b','#7d6350'],['#3a2b21','#64503f'],['#6b5341','#a08670'],['#2b201a','#524034']];for(let i=0;i<8;i++){const c=document.createElement('canvas');c.width=c.height=48;const x=c.getContext('2d'),[a,b]=R[i%4],g=x.createLinearGradient(8,4,34,44);g.addColorStop(0,b);g.addColorStop(1,a);x.fillStyle=g;x.beginPath();for(let j=0;j<9;j++){const q=j/9*6.283,r=13+rnd(i*17+j)*9;x.lineTo(24+Math.cos(q)*r,24+Math.sin(q)*r*.86)}x.closePath();x.fill();TOP.push(c)}return TOP}
function ust(c,e,n,W,H){for(const y of YR){const a=1-kad(.45,.95,y.g);if(a>.02){c.globalAlpha=a;c.lineJoin='round';const q=new Path2D(yol2(y.P));c.lineWidth=9;c.strokeStyle='rgba(12,8,6,.38)';c.stroke(q);c.lineWidth=3.2;c.strokeStyle='#6b5341';c.stroke(q)}}
 c.globalAlpha=1;const T=topak();for(let i=0;i<15;i++){const k=Math.floor(i/PN),s=BAS_[k]+i%PN*.012,yon=k%2?1:-1;for(let j=0;j<13;j++){const q=i*100+j,t=(j+rnd(q))/13,d=s+t*.27,f=(e-d)/.24;if(f<=0||f>=1)continue;const ar=H*1.20/14,x0=yon>0?-W*.42:W*1.42,X=x0+yon*W*1.84*t,Y=-H*.10+i*ar,hx=yon*W*(.10+.55*rnd(q+3)),hy=-H*(.05+.24*rnd(q+5)),b=(.35+rnd(q+7)**2*1.5)*W/390*.62*(1-f*.35);c.save();c.translate(X+hx*f,Y+hy*f*1.6+H*.62*f*f);c.rotate(rnd(q+9)*6+f*7*(rnd(q+2)-.5));c.globalAlpha=1-kad(.8,1,f);c.scale(b,b);c.drawImage(T[q%8],-24,-24);c.restore()}}c.globalAlpha=1}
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
const KOYU=[1,2,3,4,5,7,8,10,11,12,13,14];
/* ---- oyun: deriyi çek. Fotoğraf parmağın çektiği yöne esner, sonra porsuk döner ve ısırır ---- */
const Z=L[OY].z,C=L[OY].m,K=L[OY].t,EL=$('#el'),IP=$('#ipucu',K);Z.classList.add('derili');K.dataset.mod='bekle';
const IS=new Image;IS.id='isir';IS.alt='';IS.src=KLS+'/isir.webp';Z.insertBefore(IS,K);
const g=C.getContext('webgl',{premultipliedAlpha:false,antialias:false});let PR=null,hazirGl=false;const DR=new Image;
if(g){const mk=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);return o};PR=g.createProgram();
 g.attachShader(PR,mk(g.VERTEX_SHADER,'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}'));
 /* itme: her noktayı çekilen yönün tersinden okur, deri kendi üstüne katlanmaz */
 g.attachShader(PR,mk(g.FRAGMENT_SHADER,`precision highp float;varying vec2 v;uniform sampler2D t;uniform vec4 r;uniform vec2 e,c,d;uniform float R;
 void main(){vec2 p=v*e,q=p-c;float a=max(R*R-dot(q,q),0.),m=dot(d,d),w=a/(a+m+.0001);w*=w;vec2 s=(p-d*w-r.xy)/r.zw;vec3 k=texture2D(t,s).rgb;float l=length(d);
 /* gerilen deride çekme yönünde ışık, dibinde gölge */
 vec2 n=l>0.?d/l:vec2(0.);float o=dot(q,n)/R;float f=a/(R*R);k*=1.+f*f*w*(1.-w)*2.4*clamp(l/R,0.,1.)*o;gl_FragColor=vec4(k,1.);}`));
 g.linkProgram(PR);if(g.getProgramParameter(PR,g.LINK_STATUS)){g.useProgram(PR);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),g.STATIC_DRAW);const a=g.getAttribLocation(PR,'a');g.enableVertexAttribArray(a);g.vertexAttribPointer(a,2,g.FLOAT,false,0,0);
  DR.onload=()=>{g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,DR);for(const[k,v]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,k,v);hazirGl=true};DR.src=KLS+'/deri.webp'}}
const U=n=>g.getUniformLocation(PR,n);
const G={tut:0,x:0,y:0,bx:0,by:0,dx:0,dy:0,hx:0,hy:0,sure:0,son:0};
const kare=()=>{const W=yol.clientWidth,H=yol.clientHeight,o=Math.max(W/1080,H/2340);return{W,H,x:(W-1080*o)/2,y:(H-2340*o)/2,w:1080*o,h:2340*o}};
/* sırtın yeri, resmin oranı olarak */
const sirtta=(x,y)=>{const c=kare(),u=(x-c.x)/c.w,v=(y-c.y)/c.h,s=u<.62?.400-.055*Math.sin(kos(0,1,u/.62)*1.5708):.345+.02*(u-.62);return u<.93&&v>s-.03&&v<s+.17};
function mod(m){K.dataset.mod=m;yol.style.overflowY=m==='oyna'?'hidden':'';EL.hidden=m!=='oyna'}
function basla(){Z.classList.remove('isirdi');Object.assign(G,{tut:0,dx:0,dy:0,hx:0,hy:0,sure:0,son:0});IP.textContent='Ensesinden tut ve çek';mod('oyna')}
function isirik(){G.son=1;G.tut=0;IP.textContent='';Z.classList.add('isirdi');setTimeout(()=>{if(G.son)mod('bitti')},900)}
for(const b of K.querySelectorAll('.basla'))b.onclick=basla;
KB.gec=()=>{if(K.dataset.mod!=='oyna')return false;if(!G.son)isirik();return true};
const yr=e=>{const r=yol.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
EL.addEventListener('pointerdown',e=>{if(G.son)return;const[x,y]=yr(e);if(!sirtta(x,y)){IP.textContent='Sırtındaki gri deriden tut';return}try{EL.setPointerCapture(e.pointerId)}catch(_){}G.tut=1;G.bx=x;G.by=y;G.hx=G.hy=0;G.sure=0;IP.textContent='Şimdi çek'});
EL.addEventListener('pointermove',e=>{if(!G.tut)return;const[x,y]=yr(e);G.hx=x-G.bx;G.hy=y-G.by});
for(const t of['pointerup','pointercancel'])EL.addEventListener(t,()=>{if(!G.tut)return;G.tut=0;if(!G.son)IP.textContent='Bırakınca yerine oturdu. Daha çok çek'});
let hizx=0,hizy=0;
function oyunCiz(t,dt){const m=K.dataset.mod;if(!g||!hazirGl){C.style.opacity=0;if(m==='oyna'&&G.tut&&!G.son&&Math.hypot(G.hx,G.hy)>50&&(G.sure+=dt)>.8)isirik();return}
 const c=kare(),d=Math.min(2,devicePixelRatio||1),w=Math.round(c.W*d),h=Math.round(c.H*d);if(C.width!==w||C.height!==h){C.width=w;C.height=h}C.style.opacity=1;
 /* parmağın gittiği kadar değil, gerildikçe zorlaşan esneme; bırakınca yay gibi döner */
 let hx=G.tut?G.hx:0,hy=G.tut?G.hy:0;const l=Math.hypot(hx,hy),mx=c.W*.42;if(l>0){const e=mx*(1-Math.exp(-l/mx));hx*=e/l;hy*=e/l}
 const y=G.tut?420:260,s=G.tut?34:11;for(let i=0;i<2;i++){const q=dt/2;hizx+=((hx-G.dx)*y-hizx*s)*q;hizy+=((hy-G.dy)*y-hizy*s)*q;G.dx+=hizx*q;G.dy+=hizy*q}
 if(m==='bekle'){G.bx=c.x+c.w*.50;G.by=c.y+c.h*.385;const n=Math.max(0,Math.sin(t*1.5))**3;G.dx=0;G.dy=-n*c.W*.035;hizx=hizy=0}
 if(m==='oyna'&&G.tut&&!G.son){const u=Math.hypot(G.dx,G.dy);if(u>c.W*.17){G.sure+=dt;IP.textContent=G.sure>.35?'Dikkat et, dönüyor':'Ne kadar uzadığını gördün mü';if(G.sure>1.05)isirik()}}
 g.viewport(0,0,w,h);g.uniform4f(U('r'),c.x,c.y,c.w,c.h);g.uniform2f(U('e'),c.W,c.H);g.uniform2f(U('c'),G.bx+G.dx,G.by+G.dy);g.uniform2f(U('d'),G.dx,G.dy);g.uniform1f(U('R'),c.W*.44);g.drawArrays(g.TRIANGLE_STRIP,0,4)}
hazir=i=>{$('#k').classList.toggle('ak',KOYU.includes(i));L[i].z.classList.add('gor');if(i!==OY&&K.dataset.mod!=='bekle'){Z.classList.remove('isirdi');G.son=0;G.tut=0;mod('bekle')}};
let once=0,g0=0;(function don(z){const t=z/1000,dt=Math.min(.04,t-once);once=t;ciz();const p=KB.p,q=!gec.hidden;if(g0&&!q)temiz();g0=q;if(Math.abs(p-OY)<1)oyunCiz(t,dt);requestAnimationFrame(don)})(0);
yol.focus({preventScroll:true});
