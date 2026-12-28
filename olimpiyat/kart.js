'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Koşucular ve vazo", "Matthias Kabel, Wikimedia Commons, CC BY 2.5"], ["Dönüp bakan koşucu", "Marie-Lan Nguyen, Wikimedia Commons, Public domain"], ["Zeytin dalı", "Susana Bartolome, Unsplash"], ["Heykel kaideleri", "Mark Landon, Wikimedia Commons, CC BY 4.0"], ["Atina stadyumu", "Dmitry Limonov, Unsplash"], ["Olimpiya pisti", "Anna Tziaki, Wikimedia Commons, CC BY-SA 4.0"]],OY=2,NOT='Vazo fotoğraflarında küçük ayrıntılar sadeleştirildi, kapaktaki koşucular hareketlendirildi. Oyundaki koşucu, Louvre Müzesi’ndeki 2.500 yıllık vazodan alındı. Rakiplerin süreleri oyuna aittir.';
const S=[
['kapak','<h1>İlk Olimpiyat Oyunları</h1><p>Bilinen ilk Olimpiyat’ta tek bir yarış vardı ve onu bir aşçı kazandı.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button>','a','linear-gradient(#0000 46%,#100b09f2 78%)'],
['vazo2','<h2>Tek yarış, tek kazanan</h2><p>Yıl MÖ 776’ydı. Olimpiya’da yalnızca 192 metrelik bir koşu yapıldı. Yarışı Elis kentinden aşçı Koroibos kazandı.</p><p>Oyunlar dört yılda bir, bin yıldan uzun süre yapıldı. Zamanla güreş, boks ve at arabası yarışları da eklendi.</p>','a','linear-gradient(#100b09b0,#0000 15%,#0000 45%,#100b09c8 57%,#100b09f7 67%)'],
['','','a',''],
['dal','<h2>Ödülü bir zeytin dalıydı</h2><p>Birinciye yabani zeytin dalından bir taç verilirdi. Altın madalya yoktu.</p><p>Asıl ödül evde beklerdi. Atina, Olimpiyat şampiyonlarına ömür boyu her gün bedava yemek verirdi.</p>','a','linear-gradient(#100b09b0,#0000 15%,#0000 45%,#100b09c8 57%,#100b09f7 67%)'],
['hile','<h2>Hilecinin parası heykele giderdi</h2><p>MÖ 388’de boksör Eupolos üç rakibine rüşvet verdi. Hepsine para cezası kesildi ve bu parayla tunç heykeller dikildi.</p><p>Fotoğraftaki taşlar o heykellerin kaideleri. Hile yapanların adı kaidelere yazılırdı. Heykeller, herkes görsün diye stadyumun girişine kondu.</p>','a','linear-gradient(#100b09b0,#0000 15%,#0000 45%,#100b09c8 57%,#100b09f7 67%)'],
['atina','<h2>1.500 yıl sonra geri döndü</h2><p>İlk modern oyunlar 1896’da Atina’daki bu mermer stadyumda yapıldı. 14 ülkeden 241 sporcu yarıştı.</p><p>Birinciler altın değil, gümüş madalya aldı. Maratonu da Spiridon Luis adlı bir sucu kazandı.</p>','a','linear-gradient(#0000 45%,#100b09c8 57%,#100b09f7 67%)'],
['pist','<h2>İlk pist hâlâ yerinde</h2><p>Olimpiya’daki koşu pistini ve taştan başlangıç çizgisini bugün gezebilirsin.</p><dl><div><dt>Kadınlar yarışabilir miydi?</dt><dd>Hayır, evli kadınların izlemesi bile yasaktı. Spartalı Kyniska yine de şampiyon oldu, çünkü at arabası yarışında ödül atların sahibine verilirdi.</dd></div><div><dt>Meşale o zaman da taşınır mıydı?</dt><dd>Hayır. Meşale koşusu ilk kez 1936’da, Berlin oyunlarında yapıldı.</dd></div><div><dt>Oyunlar neden bitti?</dt><dd>Roma imparatoru Theodosius’un 393 dolayında yasakladığı düşünülüyor.</dd></div></dl><div class="ikili"><button data-git="2">Tekrar koş</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','linear-gradient(#0000 42%,#100b09f7 66%)']];
/* geçiş: iç içe geçen Yunan meandrı. kiremit rengi soldan, siyah sağdan dolar; aynı yoldan açılır */
const MD=['AAAAAB','ABBBAB','ABAAAB','ABBBBB','AAAAAA','BBBBBB'];
function kes(z,yeni,e,n,W,H){z.style.opacity=yeni?(e<.5?0:1):(e<.5?1:0)}
function ust(c,e,n,W,H){if(e<=0||e>=1)return;const s=W/18,nx=18,ny=Math.ceil(H/s),A=new Path2D,B=new Path2D,k=e<.5?e*2:(1-e)*2,ac_=e>=.5;for(let j=0;j<ny;j++){const g=ac_?1-j/ny:j/ny,q=Math.max(0,Math.min(1,k*1.55-g*.5))*1.04,R=MD[j%6];for(let i=0;i<nx;i++){const a=R[i%6]==='A',u=(a!==ac_)?i/nx:1-(i+1)/nx,w=Math.max(0,Math.min(1,(q-u)*nx));if(w<=0)continue;const d=(a!==ac_)?0:s*(1-w);(a?A:B).rect(i*s+d-.4,j*s-.4,s*w+.8,s+.8)}}c.fillStyle='#100b09';c.fill(B);c.fillStyle='#d2602f';c.fill(A)}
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
const K=L[OY].t,C=L[OY].m,U=KB.u={mod:'bekle',d:0,v:0,t:0,p:0},SU=$('#sure'),KA=$('#kal'),AS=$('#as'),AG=$('#ag');C.style.display='none';
const tuv=i=>{const c=document.createElement('canvas');c.className='tuv';L[i].m.after(c);return c};
const CV=tuv(OY),x_=CV.getContext('2d'),YOLU=192;
const mod=m=>{U.mod=m;K.dataset.mod=m;const o=m==='oyna';yol.style.overflowY=o?'hidden':'';yol.style.touchAction=o?'none':'';if(o)KB.git(OY)};
const resim=(s,f)=>{const m=new Image;m.onload=()=>f(m);m.src='olimpiyat/'+s+'.avif';return m};
/* vazodaki koşucu: gövde, iki kol, iki bacak. ölçüler 950 birimlik çizimden */
const PR={
 b1:[[540,650],[560,560],[612,480],[700,520],[800,600],[795,650],[770,680],[700,680],[620,680]],
 s1:[[700,640],[720,610],[800,600],[800,680],[880,860],[870,890],[770,890]],
 b2:[[360,570],[400,520],[560,520],[570,620],[440,840],[400,900],[330,870],[340,780]],
 s2:[[0,940],[120,900],[250,800],[345,800],[400,830],[400,890],[300,930],[60,1090],[0,1090]],
 k1:[[0,360],[200,360],[300,215],[400,150],[455,150],[470,200],[440,265],[330,330],[240,400],[180,520],[0,520]],
 k2:[[640,20],[830,20],[830,280],[690,270],[655,230],[665,165],[700,150]],
 g:[[430,90],[470,30],[640,30],[650,130],[640,165],[700,170],[700,260],[660,300],[625,480],[640,560],[600,640],[540,660],[470,670],[410,650],[375,600],[375,520],[470,460],[480,420],[420,260],[395,250],[395,170],[450,150]]};
const E1=[590,575],D1=[755,640],F1=[835,864],E2=[485,585],D2=[365,850],F2=[38,1066],O1=[440,205],O2=[680,205];
let KU=null,PA={};
/* hazır boyda kesilmiş parçalar; rakipler koyu kiremit */
function parcala(h){const o={};for(const r of[0,1]){o[r]={};for(const k in PR){const c=document.createElement('canvas'),q=h/1060;c.width=Math.ceil(950*q);c.height=Math.ceil(1120*q);const x=c.getContext('2d');x.imageSmoothingQuality='high';x.scale(q,q);x.beginPath();PR[k].forEach(([a,b])=>x.lineTo(a,b));x.closePath();x.clip();x.drawImage(KU,0,0,950,1120);if(r){x.globalCompositeOperation='source-atop';x.fillStyle='#7a2f14';x.globalAlpha=.86;x.fillRect(0,0,950,1120)}o[r][k]=c}}o.h=h;return o}
const AN_=[[68.5,16.7],[46,14],[18,-4],[-6,-30],[-24.4,-67.1],[-4,-98],[32,-84],[60,-34]],RAD=Math.PI/180;
const poz=p=>{p=((p%1)+1)%1*8;const i=Math.floor(p),u=p-i,a=AN_[(i+7)%8],b=AN_[i%8],c=AN_[(i+1)%8],d=AN_[(i+2)%8],f=k=>.5*(2*b[k]+(c[k]-a[k])*u+(2*a[k]-5*b[k]+4*c[k]-d[k])*u*u+(3*b[k]-a[k]-3*c[k]+d[k])*u*u*u);return[f(0),f(1)]};
/* parça kendi ekseninde uzar: vazoda öndeki bacak kısa çizilmiş, yere basarken öbürüyle aynı boya gelir */
const don_=(o,m,a,ax=0,kw=1,kl=1)=>{let x=m[0]-o[0],y=m[1]-o[1],c=Math.cos(-ax),s=Math.sin(-ax);[x,y]=[(x*c-y*s)*kw,(x*s+y*c)*kl];c=Math.cos(a+ax);s=Math.sin(a+ax);return[o[0]+x*c-y*s,o[1]+x*s+y*c]};
const BY1=[1,1.26,1.46,1.46,1.40,1.14,1.02,1],BY2=[.80,.92,1,1,1,.80,.74,.76],boyu=(A,p)=>{p=((p%1)+1)%1*8;const i=Math.floor(p),u=p-i;return A[i%8]+(A[(i+1)%8]-A[i%8])*u*u*(3-2*u)},X1=-68.5*RAD,Y1=-16.7*RAD,X2=24.4*RAD,Y2=67.1*RAD;
/* x: gövdenin ortası, y: yer çizgisi, h: boy */
function kosucu(c,P,r,x,y,h,p,hiz=1){const[a1,b1]=poz(p),[a2,b2]=poz(p+.5),T1=-(a1-68.5)*RAD,S1=-(b1-16.7)*RAD,T2=-(a2+24.4)*RAD,S2=-(b2+67.1)*RAD,k1=boyu(BY1,p),w1=1+(k1-1)*.3,k2=boyu(BY2,p+.5),w2=1-(1-k2)*.3,
 d1=don_(E1,D1,T1,X1,w1,k1),d2=don_(E2,D2,T2,X2,w2,k2),f1=don_(D1,F1,S1,Y1,w1,k1),f2=don_(D2,F2,S2,Y2,w2,k2),
 alt=Math.max(d1[1]+f1[1]-D1[1],d2[1]+f2[1]-D2[1]),uc=(.5+.5*Math.cos(4*Math.PI*p))*34*hiz,q=h/1060,G=P[r];
 c.save();c.translate(x-520*q,y-(alt+uc)*q);c.scale(q,q);const ciz_=(m,o,a,n,ax=0,kw=1,kl=1)=>{c.save();if(n)c.translate(n[0]-o[0],n[1]-o[1]);c.translate(o[0],o[1]);c.rotate(a+ax);c.scale(kw,kl);c.rotate(-ax);c.translate(-o[0],-o[1]);c.drawImage(m,0,0,m.width*1060/P.h,m.height*1060/P.h);c.restore()},sl=Math.sin(2*Math.PI*p)*.2;
 ciz_(G.k2,O2,-sl*.8);ciz_(G.s1,D1,S1,d1,Y1,w1,k1);ciz_(G.b1,E1,T1,0,X1,w1,k1);ciz_(G.s2,D2,S2,d2,Y2,w2,k2);ciz_(G.b2,E2,T2,0,X2,w2,k2);ciz_(G.g,E1,0);ciz_(G.k1,O1,sl);c.restore()}
/* zemin ve süsler */
let ZE=null;resim('zemin',m=>ZE=m);resim('kukla',m=>{KU=m;PA={}});
function serit(c,W,y,h,kay){const s=h/7,b=s*6;c.save();c.beginPath();c.rect(0,y,W,h);c.clip();c.fillStyle='#100b09';c.fillRect(0,y,W,h);c.fillStyle='#d2602f';const x0=-(((kay%b)+b)%b);c.beginPath();for(let x=x0;x<W;x+=b)for(let j=0;j<5;j++)for(let i=0;i<6;i++)if(MD[j][i]==='A')c.rect(x+i*s-.3,y+s+j*s-.3,s+.6,s+.6);c.fill();c.restore()}
function sutun(c,x,y,h){const g=h*.16;c.fillStyle='#120c0a';c.beginPath();c.moveTo(x-g*.42,y-h*.86);c.lineTo(x+g*.42,y-h*.86);c.lineTo(x+g*.56,y-h*.05);c.lineTo(x-g*.56,y-h*.05);c.fill();c.fillRect(x-g*.75,y-h*.05,g*1.5,h*.05);c.fillRect(x-g*.75,y-h*.97,g*1.5,h*.055);c.beginPath();c.moveTo(x-g*.7,y-h*.92);c.quadraticCurveTo(x-g*.6,y-h*.87,x-g*.42,y-h*.85);c.lineTo(x+g*.42,y-h*.85);c.quadraticCurveTo(x+g*.6,y-h*.87,x+g*.7,y-h*.92);c.fill();c.strokeStyle='#c4683a';c.lineWidth=Math.max(1,h*.005);for(const k of[-.24,0,.24]){c.beginPath();c.moveTo(x+g*k,y-h*.83);c.lineTo(x+g*k*1.3,y-h*.07);c.stroke()}}
const RK=[21.6,24.4,28].map(T=>({T,v:YOLU/(T-.9)})),rkYer=(r,t)=>Math.min(YOLU+14,r.v*(t-.9*(1-Math.exp(-t/.9))));
function sahne(c,W,H,t){const yer=H*.655,h=Math.min(H*.285,W*.62),o=U.mod!=='bekle',d=o?U.d:t/1000*3.1,px=W*.15,mx=W*.45,by=Math.round(h*(c.getTransform().a||1));if(!PA.h||PA.h!==by)PA=parcala(by);
 if(ZE){const z=W*1.5,zh=z*.8125,k=((d*px*.55)%z+z)%z;for(let x=-k;x<W;x+=z)for(let y=0;y<yer;y+=zh)c.drawImage(ZE,x,y,z+1,zh+1)}else{c.fillStyle='#ce5c2e';c.fillRect(0,0,W,yer)}
 if(o){c.fillStyle='#120c0a';c.textAlign='center';c.font=`700 ${h*.2}px "Philosopher"`;for(const m of[50,100,150]){const x=mx+(m-d)*px;if(x>-90&&x<W+90)c.fillText(m+' m',x,yer-h*1.07)}for(const m of[0,YOLU]){const x=mx+(m-d)*px+(m?h*.1:-h*.42);if(x>-90&&x<W+90)sutun(c,x,yer,h*1.12)}}
 c.fillStyle='#100b09';c.fillRect(0,yer,W,H-yer);serit(c,W,yer+2,H*.045,d*px);
 const P=PA;RK.forEach((r,i)=>{const s=o?rkYer(r,U.t):d+[1.25,-1.15,2.9][i]+Math.sin(t/900+i*2)*.12,x=mx+(s-d)*px+(o?[W*.10,-W*.10,W*.2][i]:0);if(x>-W*.5&&x<W*1.5)kosucu(c,P,1,x,yer-H*.004*(i+1),h*.94,o&&!U.t?[.21,.23,.19][i]:s/4.3+i*.31)});
 kosucu(c,P,0,mx,yer,h,o&&!U.t?.2:d/4.3);
 if(o&&U.mod==='oyna'){const y=H*.745,a=W*.08,w=W*.84;c.strokeStyle='#ffffff40';c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(a,y);c.lineTo(a+w,y);c.stroke();RK.forEach(r=>{c.fillStyle='#d2602f';c.beginPath();c.arc(a+w*Math.min(1,rkYer(r,U.t)/YOLU),y,6,0,7);c.fill()});c.fillStyle='#fff';c.beginPath();c.arc(a+w*Math.min(1,d/YOLU),y,9,0,7);c.fill()}}
const say=v=>v.toFixed(1).replace('.',',');
const isaret=()=>{AS.classList.toggle('s',U.son!==0);AG.classList.toggle('s',U.son!==1)};
function basla(){ses();Object.assign(U,{d:0,v:0,t:0,son:-1,bit:0,gecti:0});SU.textContent='0,0';KA.textContent='İlk adımı at, süre başlasın';isaret();mod('oyna')}
function adim(y){if(U.mod!=='oyna'||U.bit)return;const b=y?AG:AS;b.classList.add('bas');setTimeout(()=>b.classList.remove('bas'),90);if(U.son===y)return;U.son=y;if(!U.t)U.t=.001;U.v+=.165*(11.3-U.v);nota(y?96:82,.16,.09,0,'triangle',50);isaret()}
function bitir(){U.bit=1;const s=U.t,yr=RK.filter(r=>r.T<s).length;[392,523,659,784].forEach((f,i)=>nota(f,.05,.5,i*.09,'triangle'));$('#scv').textContent=say(s)+' saniye';$('#scp').textContent=['Birinci oldun, zeytin dalı senin.','İkinci oldun, zeytin dalı kaçtı.','Üçüncü oldun, zeytin dalı kaçtı.','Rakiplerin önde bitirdi.'][yr]+' Usain Bolt 2009’da 200 metreyi 19,19 saniyede koştu.';$('.paylas',K).style.display='';setTimeout(()=>{if(U.bit===1)mod('bitti')},RM?0:650)}
$('#bas').onclick=basla;$('.baska',K).onclick=basla;
yol.addEventListener('pointerdown',e=>{if(U.mod!=='oyna'||e.target.closest('button'))return;adim(yol_yer(e)[0]>yol.clientWidth/2?1:0)});
addEventListener('keydown',e=>{if(U.mod!=='oyna'||e.repeat)return;if(e.key==='ArrowLeft'){adim(0);e.preventDefault()}if(e.key==='ArrowRight'){adim(1);e.preventDefault()}});
KB.gec=()=>{if(U.mod!=='oyna')return false;U.bit=2;$('#scv').textContent='Yarış yarım kaldı';$('#scp').textContent='İyi bir koşu 20 ile 25 saniye arasında sürüyor.';$('.paylas',K).style.display='none';mod('bitti');return true};
$('.paylas',K).onclick=async()=>{const c=document.createElement('canvas');c.width=1080;c.height=1920;const x=c.getContext('2d');await document.fonts.load('700 90px "Philosopher"','Çığşİö');for(let i=0;i<2;i++)for(let j=0;j<3;j++)x.drawImage(ZE,i*900-60,j*731,901,732);serit(x,1080,0,130,40);serit(x,1080,1500,130,40);x.fillStyle='#100b09';x.fillRect(0,1630,1080,290);const P=parcala(780);kosucu(x,P,1,190,1496,740,.31);kosucu(x,P,0,600,1500,780,0,0);x.fillStyle='#120c0a';x.textAlign='center';x.font='700 300px "Philosopher"';x.fillText(say(U.t),540,440);x.font='700 76px "Philosopher"';x.fillText('saniyede 192 metre',540,550);x.fillStyle='#c9d86a';x.font='700 64px "Philosopher"';x.fillText('Sen kaç saniyede koşarsın?',540,1790);KB.paylas(c,{dosya:'olimpiyat-kosum',metin:`İlk Olimpiyat yarışını ${say(U.t)} saniyede koştum. Sen kaç saniyede koşarsın?`,alt:'Koşu süren'})};
/* kapak: koşucular vazonun çevresinde döner */
const C0=tuv(0),V=gl_(C0,`uniform vec2 r;uniform vec4 b;uniform float s,z;uniform sampler2D t0,t1,t2;
void main(){vec2 f=vec2(gl_FragCoord.x,r.y-gl_FragCoord.y),u=(f-b.xy)/b.zw;vec3 c=texture2D(t0,u).rgb;float X=230.+u.x*1250.,Y=u.y*2708.3;
if(Y<1400.){float P=1.96,h0=asin(clamp((X-960.)/905.,-1.,1.))-s,a=texture2D(t2,u).r;h0=mod(h0+1.3,P)-1.3;for(int i=0;i<2;i++){float h=h0-(i==0?0.:P);if(h>-1.5){float w=sin(z*6.2+h*3.6),q=(Y+w*7.-270.)/1020.,x=960.+905.*sin(h)+w*13.*max(0.,q-.45);vec2 k=vec2((x-60.)/1660.,q);if(k.x>0.&&k.x<1.&&q>0.&&q<1.){vec4 m=texture2D(t1,k);c=c*(1.-m.a*a)+m.rgb*a;}}}}
gl_FragColor=vec4(c,1.);}`,(g,u)=>{g.uniform1i(u.t0,0);g.uniform1i(u.t1,1);g.uniform1i(u.t2,2)});
if(V){V.doku(0,'olimpiyat/temiz.avif');V.doku(1,'olimpiyat/kosu.avif',0,1);V.doku(2,'olimpiyat/pano.avif')}
function kapakCiz(t){if(!V||V.hz<3){C0.style.display='none';return}C0.style.display='';const W=yol.clientWidth,H=yol.clientHeight,d=Math.min(2,devicePixelRatio||1),[w,h]=boyut(C0,W,H,d),[X,Y,sw,sh]=sap(W,H),g=V.g,u=V.u,s=RM?0:Math.max(0,t-KT-900)/1000;g.viewport(0,0,w,h);g.uniform2f(u.r,w,h);g.uniform4f(u.b,X(0)*d,Y(0)*d,sw*d,sh*d);g.uniform1f(u.s,s*s/(s+1.2)*.42);g.uniform1f(u.z,s*Math.min(1,s));g.drawArrays(g.TRIANGLE_STRIP,0,4)}
let KT=performance.now(),ON=0;
hazir=i=>{if(i!==OY&&U.mod!=='bekle')mod('bekle')};mod('bekle');
(function don(t){ciz();const dt=Math.min(.05,(t-ON)/1000);ON=t;if(KB.p<1)kapakCiz(t);
 const on_=!U.on&&KU&&ZE&&t-KT>700;if((Math.abs(KB.p-OY)<1||on_)&&KU){if(on_)U.on=1;if(U.mod==='oyna'&&U.t&&!U.bit){U.t+=dt;U.v*=Math.exp(-.32*dt);U.d+=U.v*dt;if(U.d>=YOLU){U.d=YOLU;bitir()}SU.textContent=say(U.t);KA.textContent=Math.ceil(YOLU-U.d)+' metre kaldı'}else if(U.bit===1&&U.d<197.7)U.d+=(197.8-U.d)*dt*2.4;
  const W=yol.clientWidth,H=yol.clientHeight,d=Math.min(2,devicePixelRatio||1),[w,h]=boyut(CV,W,H,d);x_.setTransform(w/W,0,0,h/H,0,0);x_.imageSmoothingQuality='high';sahne(x_,W,H,RM&&U.mod==='bekle'?400:t)}
 requestAnimationFrame(don)})(performance.now());yol.focus({preventScroll:true});
