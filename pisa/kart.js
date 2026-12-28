'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Kapak ve oyun", "Shainee Fernando"], ["Kule", "Tommy Fogelberg"], ["Sütunlar", "Lucia Yarushkina"], ["Üst katlar", "Redd Francisco"], ["Kurşun ağırlıklar, 1998", "Rolf Gebhardt, CC BY-SA 3.0, Wikimedia Commons"], ["Meydan", "Giulia Hetherington"], ["Gece", "Riccardo Cervia"], ["Siyah beyaz", "Jose Manuel Esp"], ["Katedral", "Siegfried Poepperl"]],OY=5;
const S=[
['kapak','<p>Dünyanın en ünlü hatası.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button>','a','linear-gradient(#fff0 74%,#2a1704e0 95%)'],
['ilk','<h2>Daha yapılırken eğildi</h2><p>Yapımı 1173’te başladı. Birkaç yıl sonra, daha alt katlardayken zemin bir yandan çöktü. Altında yumuşak kil vardı.</p>','a','linear-gradient(#fff0 52%,#1c1a0ff0 82%)'],
['sutun','<h2>Onu savaş kurtardı</h2><p>Pisa savaşa girince inşaat neredeyse yüz yıl durdu. O arada kil sıkışıp sertleşti. Hiç durmasalar kule büyük ihtimalle devrilecekti.</p>','a','linear-gradient(#0000 44%,#1b1d26f0 76%)'],
['muz','<h2>Muz gibi kavisli</h2><p>Ustalar üst katları eğime ters yönde, biraz daha dik koydu. Dikkatli bakınca kulenin hafifçe büküldüğü görülür.</p>','u',''],
['kursun','<h2>1990’da kapıya kilit</h2><p>Eğim 5,5 dereceye varınca kuleyi kapattılar. Önce kalkan tarafına yüzlerce ton kurşun astılar. Bu fotoğraf 1998’den.</p>','a','linear-gradient(#0000 50%,#14161af5 80%)'],
['','','u',''],
['meydan','<h2>Bilerek eğik bıraktılar</h2><p>Kulenin altından 38 metreküp toprak çekildi, tepesi 45 santim geri geldi. Daha fazla düzeltmediler. Dümdüz bir Pisa Kulesi’ni kim görmeye gelir?</p>','u','linear-gradient(#0f3a68d8,#0f3a6800 46%)'],
['gece','<h2>Depremler yıkamadı</h2><p>1280’den beri en az dört güçlü deprem gördü, hiçbirinde hasar almadı. Onu eğen yumuşak toprak, sarsıntının kuleyi sallamasını da önlüyor.</p>','a','linear-gradient(#0000 56%,#0a0e1ff2 82%)'],
['soru','<h2>Merak edilenler</h2><dl><div><dt>Bu kule ne işe yarıyor?</dt><dd>Yanındaki katedralin çan kulesi.</dd></div><div><dt>Hâlâ eğiliyor mu?</dt><dd>Hayır. 2008’de ilk kez tamamen durduğu ölçüldü.</dd></div><div><dt>İçine girilir mi?</dt><dd>Evet. Merdiveni çıkarken eğimi ayağında hissedersin.</dd></div></dl>','u','linear-gradient(#111d,#111c 46%,#1110 68%)'],
['son','<h2>Katedralden ünlü çan kulesi</h2><p>Kule aslında bu katedralin çanları için yapılmıştı.</p><div class="ikili"><button data-git="5">Yine kurtar</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','linear-gradient(#0000 48%,#0d1c14f0 80%)']];
const sah=$('#sahne'),yol=$('#yol'),L=[];
S.forEach(([f,h,yer,g],i)=>{const z=document.createElement('section'),m=i===OY?document.createElement('canvas'):new Image;if(i===OY)m.id='oyun';else m.alt='';z.className=yer;z.style.zIndex=20-i;if(g)z.style.setProperty('--g',g);z.append(m);
  if(!i){const h1=document.createElement('h1');h1.setAttribute('aria-label','Pisa');h1.innerHTML='<i>P</i><i>I</i><i>S</i><i>A</i>';z.append(h1)}
  const t=document.createElement('article');t.innerHTML=i===OY?$('#oyunyazi').innerHTML:h;z.append(t);sah.append(z);L.push({z,m,f,t});yol.append(document.createElement('i'))});
const KB=window.KB={p:-1,git(i,yumusak){yol.scrollTo({top:i*yol.clientHeight,behavior:yumusak?'smooth':'instant'})}};
const sin=(a,b,x)=>Math.min(b,Math.max(a,x));let son=-1,hazir=()=>{};
function ciz(){
  const H=yol.clientHeight,p=yol.scrollTop/H;if(p===KB.p)return;KB.p=p;const n=Math.floor(p+1e-4),e=sin(0,1,p-n);
  L.forEach((l,i)=>{if(Math.abs(i-p)<2.2&&i!==OY&&!l.m.src)l.m.src=`pisa/${l.f}.avif`;const ac=i===n||i===n+1&&e>.001;l.z.style.visibility=ac?'visible':'hidden';if(!ac)return;
    // sayfa kule gibi devrilir: sağ alt köşesinden, önce ağır ağır, sonra hızlanarak
    if(i===n){l.z.style.transform=e>.001?`rotate(${94*Math.pow(e,2.1)}deg)`:'none';l.z.style.boxShadow=e>.001?'-14px 0 50px #0008':'none'}else{l.z.style.transform='none';l.z.style.boxShadow='none'}
    l.z.style.setProperty('--k',i===n?0:(1-e)*.62)});
  const s=Math.round(p);if(s!==son){son=s;L.forEach((l,i)=>{l.z.classList.toggle('on',i===s);l.t.inert=i!==s});hazir(s)}
}
addEventListener('resize',()=>{KB.p=-1});
document.addEventListener('click',e=>{const b=e.target.closest('[data-git]');if(b)KB.git(+b.dataset.git,Math.abs(+b.dataset.git-KB.p)<1.5)});
$('#kac').onclick=()=>{const k=$('#kunye');k.hidden=false;k.innerHTML='<h2>Fotoğraflar</h2><p>Kurşun ağırlıklar dışında hepsi Unsplash’ten. Oyunda kule fotoğraftan kesildi, arkası ve toprağın içi kodla tamamlandı.</p><ul></ul>';FOT.forEach(f=>{const l=document.createElement('li');l.textContent=f[0]+': '+f[1];$('ul',k).append(l)})};
$('#kapat').onclick=()=>{const k=$('#kunye');if(!k.hidden){k.hidden=true;return}if(parent!==window)parent.postMessage('kart-kapat','*');else if(history.length>1)history.back();else location.href='index.html'};
/* ---- kuleyi doğrult: kalkan tarafın altından toprak çek. Kule geç tepki verir ---- */
const O=L[OY].m,ox=O.getContext('2d'),im=a=>{const i=new Image;i.src=`pisa/${a}.avif`;return i},KULE=im('kule'),ALAN=im('alan'),CIM=im('cim');
const U=KB.u={mod:'bekle',a:5.5,hed:5.5,kalan:5,dus:0,vd:0},HEDEF=3.97,FOTA=3.4;
const BULUT=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,4,64,64,64);g.addColorStop(0,'#e8d3adcc');g.addColorStop(.5,'#dcc39a66');g.addColorStop(1,'#dcc39a00');x.fillStyle=g;x.fillRect(0,0,128,128);return c})();
let W=0,H=0,gd=1,s=1,uf=0,tx=0,X0=0,toprak,kenar,delik,kc,dc,izg,gn,GK=5,toz=[];
const rast=n=>{const s=Math.sin(n*127.1+31.7)*43758.5453;return s-Math.floor(s)},tuval=()=>{const c=document.createElement('canvas');c.width=W*gd;c.height=(H-uf)*gd;const x=c.getContext('2d');x.scale(gd,gd);return[c,x]};
function olc(){gd=Math.min(2,devicePixelRatio||1);W=yol.clientWidth;H=yol.clientHeight;O.width=W*gd;O.height=H*gd;uf=H*.645;s=Math.min(W/1600,(uf-H*.115)/1770);X0=(W-1600*s)/2;tx=X0+666*s;topraKur();sifirla()}
function topraKur(){
  const[c,x]=tuval(),h=H-uf,g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#8a5a2c');g.addColorStop(.3,'#9a6a39');g.addColorStop(.5,'#7f5a3a');g.addColorStop(.62,'#6b625a');g.addColorStop(1,'#45474a');x.fillStyle=g;x.fillRect(0,0,W,h);
  // damarlar, taneler, taşlar
  for(let k=0;k<13;k++){x.strokeStyle=k%2?'#ffffff14':'#00000024';x.lineWidth=1+rast(k)*5;x.beginPath();for(let i=0;i<=W;i+=10){const y=h*(.12+k*.075)+Math.sin(i/70+k*1.7)*6+Math.sin(i/23+k)*2;i?x.lineTo(i,y):x.moveTo(i,y)}x.stroke()}
  for(let i=0;i<4200;i++){const y=rast(i+9e3)*h,r=.4+rast(i+5e3)*1.1;x.fillStyle=rast(i+7e3)>.5?'#00000030':'#ffe3b526';x.fillRect(rast(i)*W,y,r*1.6,r)}
  for(let i=0;i<70;i++){const y=(.06+rast(i+40)*.5)*h,r=1.5+rast(i+80)*4.5,a=rast(i+20)*W;x.fillStyle='#0003';x.beginPath();x.ellipse(a+1,y+1.5,r*1.3,r*.9,rast(i)*3,0,7);x.fill();x.fillStyle=`hsl(${26+rast(i)*14} ${18+rast(i+3)*16}% ${44+rast(i+6)*20}%)`;x.beginPath();x.ellipse(a,y,r*1.3,r*.9,rast(i)*3,0,7);x.fill()}
  toprak=c}
function sifirla(){Object.assign(U,{a:5.5,hed:5.5,kalan:5,dus:0,vd:0,bit:0,kepce:0});[kenar,kc]=tuval();[delik,dc]=tuval();gn=Math.ceil(W/GK);izg=new Uint8Array(gn*Math.ceil((H-uf)/GK));toz=[]}
/* bir parmak darbesi: r yarıçaplı toprağı al, kulenin altına denk gelen kısmı eğimi değiştirir */
function kaz(px,py){const y=py-uf,r=11.5+3.500*rast(Math.round(px/7)+Math.round(py/9)*31),tab=44;if(y<tab||y>H-uf-6)return;let n=0;
  for(let j=Math.floor((y-r)/GK);j<=(y+r)/GK;j++)for(let i=Math.floor((px-r)/GK);i<=(px+r)/GK;i++){if(i<0||i>=gn||j<0)continue;const cx=(i+.5)*GK,cy=(j+.5)*GK;if((cx-px)**2+(cy-y)**2>r*r||cy<tab)continue;const q=j*gn+i;if(izg[q])continue;izg[q]=1;n++;const d=(cx-tx)/(W*.24),w=sin(0,1,1.12-(cy-tab)/190);if(Math.abs(d)<1.05&&Math.abs(d)>.06)U.hed+=(d<0?-1:1)*w*.0092*(390/W)}
  if(!n)return;U.kepce+=n;kc.fillStyle='#d09a5c';kc.beginPath();kc.arc(px,y,r+2.2,0,7);kc.fill();dc.fillStyle='#24150e';dc.beginPath();dc.arc(px,y,r,0,7);dc.fill();dc.fillStyle='#3a2416';for(let k=0;k<3;k++){dc.beginPath();dc.arc(px+(rast(n+k+px)-.5)*r*1.3,y+(rast(n+k*7+y)-.2)*r,1.5+rast(k+n)*2,0,7);dc.fill()}
  for(let k=0;k<2;k++)toz.push({x:px,y:py,vx:(Math.random()-.5)*90,vy:-60-Math.random()*90,o:1,r:1.5+Math.random()*2.5,c:'#b07a45'})}
function oyunCiz(d){
  const c=ox,t=performance.now()/1000;c.setTransform(gd,0,0,gd,0,0);c.fillStyle='#57a09f';c.fillRect(0,0,W,H);const y0=uf-1915*s;
  if(ALAN.naturalWidth){const ya=y0-600*s;c.drawImage(ALAN,X0,ya,1600*s,2667*s);if(X0>0){c.drawImage(ALAN,0,0,8,2667,0,ya,X0+1,2667*s);c.drawImage(ALAN,1592,0,8,2667,W-X0-1,ya,X0+1,2667*s)}if(ya>0){c.drawImage(ALAN,0,0,1600,4,0,0,W,ya+1)}}
  const by=y0+1893*s,aci=(U.a+U.dus-FOTA)*Math.PI/180;
  // çekül ipi: tepeden aşağı, eğimin ne kadar olduğunu gösterir
  if(KULE.naturalWidth){c.save();const dx=U.dus?275*s*Math.min(1,U.dus/30):0;c.translate(tx+dx,by);c.rotate(aci);c.drawImage(KULE,(380-666)*s-dx,(140-1893)*s,620*s,1770*s);c.restore()}
  if(!U.dus){const g=(FOTA+(U.a-FOTA))*Math.PI/180,hx=tx+Math.sin(g)*1500*s+92*s*2.1,hy=by-1330*s;c.strokeStyle='#fff';c.lineWidth=1.4;c.beginPath();c.moveTo(hx,hy);c.lineTo(hx,by-26);c.stroke();c.fillStyle='#fff';c.beginPath();c.moveTo(hx-6,by-28);c.lineTo(hx+6,by-28);c.lineTo(hx,by-10);c.fill();c.beginPath();c.moveTo(hx,hy);c.lineTo(hx-22,hy-7);c.lineTo(hx-22,hy-4);c.fill()}
  if(CIM.naturalWidth){c.drawImage(CIM,X0,y0+1860*s,1600*s,207*s);if(X0>0){c.drawImage(CIM,0,0,8,207,0,y0+1860*s,X0+1,207*s);c.drawImage(CIM,1592,0,8,207,W-X0-1,y0+1860*s,X0+1,207*s)}}
  // toprak kesiti
  const ky=uf+20;c.save();c.beginPath();c.moveTo(0,ky);for(let i=0;i<=W;i+=6)c.lineTo(i,ky+Math.sin(i/9)*1.2+Math.sin(i/31)*2);c.lineTo(W,H);c.lineTo(0,H);c.clip();c.drawImage(toprak,0,uf,W,H-uf);c.drawImage(kenar,0,uf,W,H-uf);c.drawImage(delik,0,uf,W,H-uf);c.restore();
  const g=c.createLinearGradient(0,ky-2,0,ky+16);g.addColorStop(0,'#2d1c08cc');g.addColorStop(1,'#2d1c0800');c.fillStyle=g;c.fillRect(0,ky,W,16);
  // temel
  c.save();c.translate(tx,ky);c.rotate((U.a-3.97)*Math.PI/180);const tw=W*.2;c.fillStyle='#8f7c62';c.beginPath();c.moveTo(-tw,-3);c.lineTo(tw,-3);c.lineTo(tw*1.06,20);c.lineTo(-tw*1.06,20);c.fill();c.strokeStyle='#0000003a';c.lineWidth=1;for(let i=-4;i<5;i++){c.beginPath();c.moveTo(i*tw/4.5,-3);c.lineTo(i*tw/4.3,20);c.stroke()}c.beginPath();c.moveTo(-tw*1.03,9);c.lineTo(tw*1.03,9);c.stroke();c.restore();
  if(U.mod==='kaz'&&U.kalan===5&&!U.kepce){const r=.5+.5*Math.sin(t*3);c.setLineDash([7,7]);c.lineWidth=2.5;c.strokeStyle=`rgba(255,255,255,${.45+r*.5})`;c.beginPath();c.ellipse(tx-W*.13,uf+88,W*.115,30,0,0,7);c.stroke();c.setLineDash([])}
  toz=toz.filter(q=>{q.o-=d*(q.d||1.6);q.vy+=(q.g??420)*d;q.x+=q.vx*d;q.y+=q.vy*d;if(q.b)q.r+=q.b*d;if(q.o<=0)return false;c.globalAlpha=q.o*(q.b?.8:1);if(q.b)c.drawImage(BULUT,q.x-q.r*1.6,q.y-q.r*1.6,q.r*3.2,q.r*3.2);else{c.fillStyle=q.c;c.beginPath();c.arc(q.x,q.y,q.r,0,7);c.fill()}c.globalAlpha=1;return true});
}
const fmt=x=>x.toLocaleString('tr-TR',{minimumFractionDigits:2,maximumFractionDigits:2}),K=L[OY].t;
function mod(m){U.mod=m;K.dataset.mod=m;$('#kaz').hidden=m!=='kaz';yol.style.overflowY=m==='kaz'||m==='bitiyor'||m==='yikil'?'hidden':''}
function goster(){$('.derece',K).textContent=fmt(U.a)+'°';$('.hak',K).innerHTML=Array.from({length:5},(_,i)=>`<i class="${i<U.kalan?'v':''}"></i>`).join('')}
function sonuc(b,m){$('.sonuc h2',K).textContent=b;$('.sonuc p',K).textContent=m;mod('bitti')}
function adim(d){
  if(U.mod==='kaz'||U.mod==='bitiyor'){const e=U.a;U.a+=(U.hed-U.a)*(1-Math.exp(-d/1.15));if(Math.abs(U.a-e)>1e-5)$('.derece',K).textContent=fmt(U.a)+'°';
    if(U.a>6.55){mod('yikil');U.vd=3;return}
    if(U.mod==='bitiyor'&&Math.abs(U.hed-U.a)<.004){const f=Math.abs(U.a-HEDEF),a=fmt(U.a);
      if(f<=.06)sonuc('Usta işi!',`${a} derecede durdurdun. Gerçek mühendisler de 3,97’de bıraktı.`);else if(f<=.3)sonuc('Kuleyi kurtardın',`${a} derecede durdu. Mühendisler 3,97’de bırakmıştı, ${fmt(f)} derece kaldı.`);
      else if(U.a>HEDEF)sonuc('Hâlâ fazla eğik',`${a} derecede kaldı. Hedef 3,97. Sol taraftan biraz daha toprak çekmelisin.`);else sonuc('Fazla düzelttin',`${a} dereceye indi. Böyle giderse kimse gelip elini uzatarak fotoğraf çektirmez.`)}}
  else if(U.mod==='yikil'){U.vd+=(14+U.dus*2.6)*d;U.dus+=U.vd*d;const son=86-U.a;if(U.dus>25&&Math.random()<.5)toz.push({x:tx+Math.random()*W*.3,y:uf-4,vx:(Math.random()-.3)*60,vy:-10-Math.random()*30,g:-8,o:1,d:.45,r:8,b:26,c:'#e6cfa6'});
    if(U.dus>=son){U.dus=son;U.bit+=d;if(U.bit<.12)for(let i=0;i<7;i++)toz.push({x:tx+Math.random()*W*.75,y:uf-6-Math.random()*20,vx:(Math.random()-.4)*120,vy:-20-Math.random()*70,g:-6,o:1,d:.4,r:10+Math.random()*16,b:34,c:Math.random()>.5?'#e6cfa6':'#cdb288'});if(U.bit>1.3)sonuc('Kule devrildi!','Yanlış taraftan kazdın. Kule sağa yatıyor, toprağı soldan çekmen lazım ki geri otursun.')}}
}
K.dataset.mod='bekle';const kz=$('#kaz');let bas=null;
K.addEventListener('click',e=>{if(e.target.closest('.basla')){sifirla();goster();mod('kaz')}if(e.target.closest('.birak')&&U.kalan<5)mod('bitiyor')});
const yerel=e=>{const r=kz.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top+uf]};
kz.onpointerdown=e=>{e.preventDefault();if(U.kalan<1)return;kz.setPointerCapture(e.pointerId);bas=yerel(e);U.kepce=0;kaz(...bas)};
kz.onpointermove=e=>{if(!bas||U.kepce>88)return;const p=yerel(e),n=Math.ceil(Math.hypot(p[0]-bas[0],p[1]-bas[1])/5);for(let i=1;i<=n&&U.kepce<=88;i++)kaz(bas[0]+(p[0]-bas[0])*i/n,bas[1]+(p[1]-bas[1])*i/n);bas=p};
kz.onpointerup=kz.onpointercancel=()=>{if(!bas)return;bas=null;if(U.kepce>3){U.kalan--;goster();if(!U.kalan)mod('bitiyor')}};kz.oncontextmenu=e=>e.preventDefault();
hazir=i=>{if(i!==OY&&U.mod!=='bekle'){sifirla();goster();mod('bekle')}};
olc();goster();addEventListener('resize',olc);
let once=0;(function don(z){const d=Math.min(.04,(z-once)/1000||0);once=z;ciz();if(Math.abs(KB.p-OY)<1){if(!document.hidden)adim(d);oyunCiz(d)}requestAnimationFrame(don)})(0);
yol.focus({preventScroll:true});
