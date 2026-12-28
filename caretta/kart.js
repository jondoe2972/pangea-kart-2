'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Kapak", "Jean-Lou Justine, CC BY-SA 4.0, Wikimedia Commons"], ["Yumurta", "Jean-Lou Justine, CC BY-SA 4.0, Wikimedia Commons"], ["Kumdaki yavru", "Jean-Lou Justine, CC BY-SA 4.0, Wikimedia Commons"], ["Ay ışığı", "Lewis Medina"], ["Oyunun kumu", "Annie Spratt"], ["İlk dalga", "Jean-Lou Justine, CC BY-SA 4.0, Wikimedia Commons"], ["Yavru", "Jean-Lou Justine, CC BY-SA 4.0, Wikimedia Commons"], ["Gece denizi", "Nick de Partee"], ["Son sayfa", "Jean-Lou Justine, CC BY-SA 4.0, Wikimedia Commons"]],OY=4;
const S=[
['kapak','<h1 aria-label="Caretta"><i>c</i><i>a</i><i>r</i><i>e</i><i>t</i><i>t</i><i>a</i></h1><p>Birkaç dakika önce yumurtadan çıktı. Denizi hiç görmedi ama oraya gitmesi gerektiğini biliyor.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button>','a','linear-gradient(#0000 40%,#1b2935f0 76%)'],
['yumurta','<h2>Anneyi hiç görmezler</h2><p>Anne kaplumbağa kuma 80-120 yumurta bırakır, üstünü örter ve denize döner. Yavrular yuvadan kendi başlarına çıkar.</p>','a','linear-gradient(#0000 48%,#1c262ff2 77%)'],
['kum','<h2>Sıcak kum kız yapar</h2><p>Yavrunun kız mı erkek mi olacağını kumun sıcaklığı belirler. Kum ısındıkça daha çok dişi çıkar.</p>','a','linear-gradient(#0000 50%,#18222cf2 78%)'],
['ay','<h2>Yolu ışık gösterir</h2><p>Yavrular gece çıkar ve en parlak yere yürür. Eskiden orası hep ay ışığı vuran denizdi. Şimdi oteller ondan daha parlak.</p>','a','linear-gradient(#0000 56%,#021a1cf0 80%)'],
['','','a',''],
['dalga','<h2>İlk dalga</h2><p>Suya değdiği an yüzmeye başlar. İlk gün neredeyse hiç durmaz, kıyıdaki tehlikelerden uzaklaşmaya çalışır.</p>','a','linear-gradient(#0000 52%,#152a3cf2 79%)'],
['bin','<h2>Binde bir</h2><p>Denize ulaşan yolculuğun daha başındadır. Bin yavrudan yaklaşık biri büyüyüp yetişkin olur.</p>','a','linear-gradient(#0000 52%,#18222cf2 79%)'],
['don','<h2>Doğduğu kumsala döner</h2><p>Yıllar sonra, 20-30 yaşında ilk yumurtalarını bırakmaya aynı kıyıya gelir. Yolunu Dünya’nın manyetik alanıyla bulur.</p>','a','linear-gradient(#0000 60%,#05070aee 82%)'],
['kum','<h2>Merak edilenler</h2><dl><div><dt>Türkiye’de nerede?</dt><dd>İztuzu, Patara, Belek ve Çıralı en bilinen kumsalları.</dd></div><div><dt>Yavru görürsem ne yapayım?</dt><dd>Dokunma, ışık tutma, önünü açık bırak. Denize kendi yürümesi gerekir.</dd></div><div><dt>İztuzu’na neden otel yok?</dt><dd>1980’lerde yapılacaktı. Karşı çıkanlar durdurdu, kumsal 1988’de koruma altına alındı.</dd></div></dl>','u','linear-gradient(#16212bf2,#16212be0 60%,#16212b40)'],
['son','<h2>Yaz gecesi ışığı kapat</h2><p>Kumsalda söndürdüğün tek bir lamba bile bir yavrunun yolunu düzeltebilir.</p><div class="ikili"><button data-git="4">Yine kurtar</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','linear-gradient(#0000 46%,#18222cf2 75%)']];
const sah=$('#sahne'),yol=$('#yol'),L=[];
S.forEach(([f,h,yer,g],i)=>{const z=document.createElement('section'),m=i===OY?document.createElement('canvas'):new Image;if(i===OY)m.id='oyun';else m.alt='';z.className=yer;z.style.zIndex=20-i;if(g)z.style.setProperty('--g',g);z.append(m);
  const t=document.createElement('article');t.innerHTML=i===OY?$('#oyunyazi').innerHTML:h;z.append(t);sah.append(z);L.push({z,m,f,t});yol.append(document.createElement('i'))});
const kopuk=document.createElement('canvas'),kx=kopuk.getContext('2d');kopuk.id='kopuk';sah.append(kopuk);
const KB=window.KB={p:-1,git(i,yumusak){yol.scrollTo({top:i*yol.clientHeight,behavior:yumusak?'smooth':'instant'})}};
const sin=(a,b,x)=>Math.min(b,Math.max(a,x)),rast=n=>{const s=Math.sin(n*127.1+31.7)*43758.5453;return s-Math.floor(s)};let son=-1,hazir=()=>{};
/* geçiş: dalga kumsala çıkar gibi alttan gelir, köpüğün ardında yeni sayfa kalır */
const KAB=Array.from({length:230},(_,i)=>[rast(i),Math.pow(rast(i+300),2.2),.6+rast(i+600)*3.4,.25+rast(i+900)*.6]);
const kenar=(x,e,n,W,H)=>H*(1.09-e*1.2)+Math.sin(x/W*4.2+n*2.1+e*2)*H*.035+Math.sin(x/W*9.5+n+e*4)*H*.014+Math.sin(x/W*23+n*5)*H*.004;
function ciz(){
  const H=yol.clientHeight,W=yol.clientWidth,p=yol.scrollTop/H;if(p===KB.p)return;KB.p=p;const n=Math.floor(p+1e-4),e=sin(0,1,p-n),g=e>.001;
  L.forEach((l,i)=>{if(Math.abs(i-p)<2.2&&i!==OY&&!l.m.src)l.m.src=`caretta/${l.f}.avif`;const ac=i===n||i===n+1&&g;l.z.style.visibility=ac?'visible':'hidden';if(!ac)return;const y=i===n+1;l.z.style.zIndex=y?40:20-i;
    if(y){const q=[];for(let k=0;k<=30;k++){const x=W*k/30;q.push(x.toFixed(1)+'px '+(kenar(x,e,n,W,H)+20).toFixed(1)+'px')}l.z.style.clipPath=`polygon(${q.join()},100% 101%,0 101%)`}else l.z.style.clipPath='none';l.z.style.setProperty('--k',y?0:e*.35)});
  kopuk.hidden=!g;if(g){const d=Math.min(1.5,devicePixelRatio||1);if(kopuk.width!==Math.round(W*d)||kopuk.height!==Math.round(H*d)){kopuk.width=Math.round(W*d);kopuk.height=Math.round(H*d)}kx.setTransform(d,0,0,d,0,0);kx.clearRect(0,0,W,H);
    const cz=(o,f)=>{kx.beginPath();for(let k=0;k<=60;k++){const x=W*k/60;kx.lineTo(x,kenar(x,e,n,W,H)+o+f*Math.sin(x/11+n)*2.4+f*Math.sin(x/5.3)*1.3)}},bant=(a,b,c)=>{cz(a,1);for(let k=60;k>=0;k--){const x=W*k/60;kx.lineTo(x,kenar(x,e,n,W,H)+b)}kx.closePath();kx.fillStyle=c;kx.fill()};
    bant(-26,-8,'#0f28381c');bant(-15,62,'#bfe0ea66');bant(-8,40,'#e6f5f988');bant(-6,16,'#ffffffe6');kx.fillStyle='#fff';for(const[a,b,r,o]of KAB){const x=a*W,y=kenar(x,e,n,W,H)+10+b*88;kx.globalAlpha=o*(1-b*.75);kx.beginPath();kx.ellipse(x,y,r*2.1,r,0,0,7);kx.fill()}kx.globalAlpha=1}
  const s=Math.round(p);if(s!==son){son=s;L.forEach((l,i)=>{l.z.classList.toggle('on',i===s);l.t.inert=i!==s});hazir(s)}
}
addEventListener('resize',()=>{KB.p=-1});
document.addEventListener('click',e=>{const b=e.target.closest('[data-git]');if(b)KB.git(+b.dataset.git,Math.abs(+b.dataset.git-KB.p)<1.5)});
$('#kac').onclick=()=>{const k=$('#kunye');k.hidden=false;k.innerHTML='<h2>Fotoğraflar</h2><p>Yavruların hepsi gerçek Caretta caretta. Kare fotoğraflar telefona sığsın diye kumu uzatıldı. Kaynağı yazmayanlar Unsplash’ten.</p><ul></ul>';FOT.forEach(f=>{const l=document.createElement('li');l.textContent=f[0]+': '+f[1];$('ul',k).append(l)})};
$('#kapat').onclick=()=>{const k=$('#kunye');if(!k.hidden){k.hidden=true;return}if(parent!==window)parent.postMessage('kart-kapat','*');else if(history.length>1)history.back();else location.href='index.html'};
/* ---- gece kumsalı, tepeden: yavrular en parlak yere yürür. Lambalara dokun, söndür ---- */
const O=L[OY].m,ox=O.getContext('2d'),K=L[OY].t,im=a=>{const i=new Image;i.src=`caretta/${a}.avif`;return i},GECE=im('gece'),ILIK=im('ilik');
const ADET=60,U=KB.u={mod:'bekle',y:[],l:[],t:0,var:0,yor:0,sira:0};let W=0,H=0,gd=1,iz,ix,sD=0;
// yerleşim: x ve y ekran oranı, etki yarıçapı, tür
const YER=[[.17,.90,1.05,'ev'],[.50,.93,1.05,'ev'],[.83,.90,1.05,'ev'],[.13,.52,.8,'sem'],[.88,.60,.8,'sem'],[.80,.38,.7,'sem']];
function olc(){gd=Math.min(2,devicePixelRatio||1);W=yol.clientWidth;H=yol.clientHeight;O.width=W*gd;O.height=H*gd;sD=H*.2;iz=document.createElement('canvas');iz.width=W*gd;iz.height=H*gd;ix=iz.getContext('2d');ix.scale(gd,gd);kur(U.mod==='bekle')}
const ort=(c,i)=>{const k=Math.max(W/i.naturalWidth,H/i.naturalHeight);c.drawImage(i,(W-i.naturalWidth*k)/2,(H-i.naturalHeight*k)/2,i.naturalWidth*k,i.naturalHeight*k)};
function kur(ornek){U.l=YER.map(([x,y,r,t],i)=>({x:x*W,y:y*H,r:r*W*.52,t,on:1,g:1,kap:0,i}));U.t=U.var=U.yor=0;U.sira=3.4;U.y=[];for(let i=0;i<ADET;i++){const a=rast(i)*6.28,r=Math.sqrt(rast(i+70))*W*.055;U.y.push({x:W*.5+Math.cos(a)*r,y:H*.70+Math.sin(a)*r*.7,a:-1.57+(rast(i+140)-.5)*2.4,v:H*(.030+rast(i+210)*.020),c:rast(i+280)*6,b:i*.2+rast(i+350)*.8,e:27,h:.45+rast(i+490)*1.25,m:(rast(i+560)-.5)*.75,d:0,s:.85+rast(i+420)*.35,o:0})}if(ix)ix.clearRect(0,0,W,H);U.ornek=ornek}
/* ekrandan bağımsız adım */
function adimla(U,d,kapat){U.t+=d;for(const l of U.l){l.g+=((l.on?1:0)-l.g)*Math.min(1,d*9)}
  if(!U.ornek&&U.t>U.sira){const k=U.l.filter(l=>!l.on&&U.t-l.kap>1.2);if(k.length){const l=k[Math.floor(Math.random()*k.length)];l.on=1;l.yan=U.t}U.sira=U.t+Math.max(.8,1.7-U.t*.035)}
  for(const q of U.y){if(q.d||U.t<q.b)continue;q.o=Math.min(1,q.o+d*2);let vx=0,vy=-.62-.5*sin(0,1,1-(q.y-sD)/(H*.3));for(const l of U.l){if(l.g<.05)continue;const dx=l.x-q.x,dy=l.y-q.y,m=Math.hypot(dx,dy)||1,k=q.h*l.g*1.15/(1+Math.pow(m/l.r,3));vx+=dx/m*k;vy+=dy/m*k;if(m<24){q.e-=d*.6;vx+=-dy/m*k*1.4;vy+=dx/m*k*1.4}}
    const he=Math.atan2(vy,vx)+Math.sin(U.t*1.3+q.c)*.3+q.m*sin(0,1,(q.y-sD)/(H*.42));let f=he-q.a;f=Math.atan2(Math.sin(f),Math.cos(f));q.a+=f*Math.min(1,d*2.6);const v=q.v*(.72+.28*Math.sin(U.t*9+q.c));q.x=sin(6,W-6,q.x+Math.cos(q.a)*v*d);q.y=Math.min(H*.985,q.y+Math.sin(q.a)*v*d);q.f=(q.f||0)+v*d;q.e-=d;
    if(q.y<kiyi(q.x,U.t)-4){q.d=1;U.var++}else if(q.e<0){q.d=2;U.yor++}}
}
const kiyi=(x,t)=>sD+Math.sin(x/W*5+t*.35)*7+Math.sin(x/W*11-t*.5)*4+Math.sin(t*.8)*9;KB.sim={adimla,kur};
/* ---- çizim ---- */
const YAV=(()=>Array.from({length:4},(_,k)=>{const c=document.createElement('canvas');c.width=c.height=72;const x=c.getContext('2d'),s=Math.sin(k/4*6.28);x.translate(36,36);x.scale(3,3);const yz=(px,py,a,u,g)=>{x.save();x.translate(px,py);x.rotate(a);x.fillStyle='#3a4854';x.beginPath();x.ellipse(u/2,0,u/2,g,0,0,7);x.fill();x.strokeStyle='#c4d2d988';x.lineWidth=.3;x.stroke();x.restore()};
  for(const y of[-1,1]){yz(2.6,y*2.4,y*(1.15+s*.55*y),7,1.35);yz(-3.6,y*2.2,y*(2.35-s*.4*y),3.4,1)}x.fillStyle='#53626d';x.beginPath();x.ellipse(6.1,0,2.3,1.75,0,0,7);x.fill();x.fillStyle='#0b1016';for(const y of[-1,1]){x.beginPath();x.arc(6.9,y*1.05,.42,0,7);x.fill()}
  const g=x.createRadialGradient(.8,-1,.4,0,0,6);g.addColorStop(0,'#b3c1c8');g.addColorStop(.6,'#7f909a');g.addColorStop(1,'#46545f');x.fillStyle=g;x.beginPath();x.ellipse(0,0,5.4,4.1,0,0,7);x.fill();x.strokeStyle='#e2ecf0aa';x.lineWidth=.45;x.stroke();x.strokeStyle='#17202a99';x.lineWidth=.4;x.beginPath();x.moveTo(-5,0);x.lineTo(5,0);for(const q of[-2.4,0,2.4]){x.moveTo(q,-3.6);x.lineTo(q*.8,0);x.lineTo(q,3.6)}x.stroke();return c}))();
let isik=[];
function isikKur(){isik=YER.map(([x,y,r])=>{const R=r*W*.52*1.25,c=document.createElement('canvas');c.width=c.height=Math.ceil(R*2);const q=c.getContext('2d');q.translate(-(x*W-R),-(y*H-R));ort(q,ILIK);q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='destination-in';const g=q.createRadialGradient(R,R,0,R,R,R);g.addColorStop(0,'#000');g.addColorStop(.25,'#000c');g.addColorStop(.6,'#0004');g.addColorStop(1,'#0000');q.fillStyle=g;q.fillRect(0,0,R*2,R*2);return[c,R]})}
function lamba(c,l,t){const k=l.g,x=l.x,y=l.y,tit=l.on&&l.yan&&U.t-l.yan<.35?.5+.5*Math.sin(t*60):1;c.save();c.translate(x,y);
  if(l.t==='sem'){const R=23;c.fillStyle='#0007';c.beginPath();c.ellipse(5,8,R,R,0,0,7);c.fill();for(let i=0;i<8;i++){c.fillStyle=i%2?`rgb(${70+165*k},${78+150*k},${92+110*k})`:`rgb(${40+165*k},${50+45*k},${66-6*k})`;c.beginPath();c.moveTo(0,0);c.arc(0,0,R,i*.785+.2,(i+1)*.785+.2);c.fill()}c.fillStyle=k>.3?'#fff6d6':'#8792a0';c.beginPath();c.arc(0,0,4,0,7);c.fill()}
  else{const w=W*.27,h=H*.2;c.fillStyle='#0b121b';c.fillRect(-w/2,-14,w,h);c.fillStyle='#1b2733';c.fillRect(-w/2,-14,w,5);for(let i=0;i<4;i++)for(let j=0;j<3;j++){const a=-w/2+w*(.09+i*.225),b=2+j*24,yn=rast(i*7+j*3+l.i*31)>.22;c.fillStyle=yn&&k>.05?`rgba(255,${200+rast(i+j)*36|0},${120+rast(j*5+i)*50|0},${.12+.88*k*tit})`:'#141e29';c.fillRect(a,b,w*.14,14)}}
  c.globalCompositeOperation='lighter';const R=l.t==='sem'?60:92,g=c.createRadialGradient(0,0,0,0,0,R);g.addColorStop(0,`rgba(255,196,110,${.55*k*tit})`);g.addColorStop(1,'rgba(255,170,80,0)');c.fillStyle=g;c.fillRect(-R,-R,R*2,R*2);c.restore()}
function deniz(c,t){const yo=(o)=>{c.beginPath();c.moveTo(0,-5);for(let x=0;x<=W;x+=8)c.lineTo(x,kiyi(x,t)+o);c.lineTo(W+9,kiyi(W,t)+o);c.lineTo(W+9,-5);c.closePath()};c.fillStyle='#0a1a2666';yo(16);c.fill();const g=c.createLinearGradient(0,0,0,sD+20);g.addColorStop(0,'#0a2238');g.addColorStop(.7,'#16415a');g.addColorStop(1,'#3a7186');c.fillStyle=g;yo(0);c.fill();
  c.save();yo(0);c.clip();c.globalCompositeOperation='lighter';for(let i=0;i<230;i++){const y=rast(i)*sD*1.02,b=.25+.75*y/sD,x=W*.5+(rast(i+200)-.5)*W*(.16+.5*(1-y/sD)),o=Math.max(0,Math.sin(t*(1+rast(i+400)*2)+i*2.1));c.fillStyle=`rgba(214,232,240,${o*.62})`;c.beginPath();c.ellipse(x,y,9*b*(.4+rast(i+77)),.7+b,0,0,7);c.fill()}c.restore();
  for(const[o,a,w]of[[-22,.22,2],[-10,.4,2],[0,.92,3.4]]){c.strokeStyle=`rgba(235,246,250,${a})`;c.lineWidth=w;c.beginPath();for(let x=0;x<=W;x+=6)c.lineTo(x,kiyi(x+o*4,t+o*.05)+o+Math.sin(x/7+o)*1.6);c.stroke()}}
function oyunCiz(d){const c=ox,t=performance.now()/1000;if(!GECE.naturalWidth||!ILIK.naturalWidth)return;if(!isik.length||isik.W!==W){isikKur();isik.W=W}c.setTransform(gd,0,0,gd,0,0);ort(c,GECE);
  ix.lineWidth=1.5;for(const q of U.y)if(!q.d&&q.o>0&&q.f>5){q.f=0;q.yan=-(q.yan||1);const nx=-Math.sin(q.a),ny=Math.cos(q.a);ix.strokeStyle='#0a121d4d';for(const s of[-1,1]){ix.beginPath();ix.moveTo(q.x+nx*s*3,q.y+ny*s*3);ix.lineTo(q.x+nx*s*7+Math.cos(q.a)*q.yan*s*1.5,q.y+ny*s*7+Math.sin(q.a)*q.yan*s*1.5);ix.stroke()}}
  U.l.forEach((l,i)=>{if(l.g>.02){const[k,R]=isik[i];c.globalAlpha=l.g;c.drawImage(k,l.x-R,l.y-R)}});c.globalAlpha=1;c.setTransform(1,0,0,1,0,0);c.drawImage(iz,0,0);c.setTransform(gd,0,0,gd,0,0);
  const yv=c.createRadialGradient(W/2,H*.7,2,W/2,H*.7,W*.09);yv.addColorStop(0,'#060b12cc');yv.addColorStop(1,'#060b1200');c.fillStyle=yv;c.beginPath();c.ellipse(W/2,H*.7,W*.09,W*.065,0,0,7);c.fill();
  for(const l of U.l)if(l.t==='ev')lamba(c,l,t);
  for(const q of U.y){if(!q.o)continue;if(q.d){q.o-=d*(q.d===1?.9:.25);if(q.o<=.0){q.o=0;continue}}c.save();c.globalAlpha=q.o;c.translate(q.x,q.y);if(!q.d){c.fillStyle='#02060c66';c.beginPath();c.ellipse(1.5,2.5,7*q.s,5*q.s,q.a,0,7);c.fill()}c.rotate(q.a);const b=32*q.s;c.drawImage(YAV[q.d===2?0:Math.floor(U.t*9+q.c*3)&3],-b/2,-b/2,b,b);c.restore()}
  deniz(c,U.t);for(const l of U.l)if(l.t!=='ev')lamba(c,l,t)}
/* ---- akış ---- */
function mod(m){U.mod=m;K.dataset.mod=m;$('#kum').hidden=m!=='oyna';yol.style.overflowY=m==='oyna'?'hidden':''}
const yaz=()=>{$('.var',K).textContent=U.var};
function sonuc(){const n=U.var,q=$('.sonuc',K);$('h2',q).textContent=n===ADET?'Hepsi denizde!':n>=ADET*.8?`${n} yavru denizde`:n?`${n} yavru ulaşabildi`:'Kimse ulaşamadı';$('p',q).textContent=n===ADET?'Altmış yavrunun altmışı da suya kavuştu. Bu kumsalın bekçisi sensin.':`${ADET-n} yavru ışıklara kanıp yoruldu. Yeniden yanan lambayı hemen söndürürsen hepsi yetişir.`;mod('bitti')}
function adim(d){if(U.mod==='bekle'){adimla(U,d);if(U.var+U.yor>=ADET*.9||U.t>40)kur(1)}else if(U.mod==='oyna'){adimla(U,d);yaz();if(U.var+U.yor>=ADET&&(U.bek=(U.bek||0)+d)>.9)sonuc()}}
K.addEventListener('click',e=>{if(e.target.closest('.basla')){kur(0);U.bek=0;yaz();mod('oyna')}});
const km=$('#kum');km.onpointerdown=e=>{e.preventDefault();const r=O.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;let b=null,m=W*.17;for(const l of U.l){const q=l.t==='ev'?Math.hypot(Math.max(0,Math.abs(x-l.x)-W*.13),Math.max(0,l.y-14-y)):Math.hypot(x-l.x,y-l.y)-12;if(l.on&&q<m){m=q;b=l}}if(b){b.on=0;b.kap=U.t;navigator.vibrate?.(8)}};
hazir=i=>{if(i!==OY&&U.mod!=='bekle'){kur(1);mod('bekle')}};
olc();mod('bekle');addEventListener('resize',olc);
let once=0;(function don(z){const d=Math.min(.04,(z-once)/1000||0);once=z;ciz();if(Math.abs(KB.p-OY)<1&&!document.hidden){adim(d);oyunCiz(d)}requestAnimationFrame(don)})(0);
yol.focus({preventScroll:true});
