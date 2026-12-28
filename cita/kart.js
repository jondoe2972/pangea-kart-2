'use strict';
const A=new Av($('#av'));if(!A.g)$('#k').classList.add('glsiz');
/* benzerleri */
const BN={dolu:'<circle cx="24" cy="26" r="11"/><circle cx="60" cy="20" r="9"/><circle cx="44" cy="54" r="12"/><circle cx="74" cy="56" r="8"/><circle cx="16" cy="66" r="8"/>',
 halka:'<path d="M14 22c2-10 18-12 22-2M36 32c-4 9-17 9-21 1M52 18c6-8 20-5 21 6M70 34c-7 6-17 3-19-5M26 58c3-9 17-9 20 0M44 70c-6 6-16 3-18-4M60 60c5-7 17-4 17 5" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"/>',
 nokta:'<path d="M10 24c4-14 28-16 32 0M42 34c-6 12-26 12-31 2M50 58c4-13 25-14 29 1M78 68c-6 10-23 9-28 0" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"/><circle cx="26" cy="29" r="5"/><circle cx="64" cy="63" r="5"/><circle cx="70" cy="22" r="6"/><circle cx="20" cy="66" r="6"/>',
 serit:'<path d="M8 14c18 6 34 4 50-2M12 32c14 5 26 5 40 0" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round"/><circle cx="20" cy="56" r="7"/><circle cx="44" cy="62" r="7"/><circle cx="68" cy="44" r="7"/><circle cx="70" cy="70" r="6"/>'};
$('.seri').innerHTML=[['yuru','Çita','Beneği düz, içi dolu bir nokta. Bir de gözden ağza inen siyah çizgisi var.','dolu','#2a2c08','50% 30%'],['leopar','Leopar','Beneği içi boş küçük halka. Avını ağaca çıkarır, çitadan çok daha güçlü.','halka','#23211c','60% 50%'],['jaguar','Jaguar','Halkası büyük, içinde bir de nokta var. Amerika\'da yaşar.','nokta','#241810','50% 50%'],['serval','Serval','Küçük gövde, kocaman kulak. Boynunda benekler birleşip çizgi olur.','serit','#1c2a10','50% 50%']].map(([r,a,m,b,z,p])=>`<article style="--z:${z}"><img data-src="cita/${r}.avif" alt="${a}" style="object-position:${p}"><svg class="bn" viewBox="0 0 88 84" fill="currentColor" aria-hidden="true">${BN[b]}</svg><div><h3>${a}</h3><p>${m}</p></div></article>`).join('');
$('.sss').innerHTML=[['Neden bu kadar hızlı?','Gövdesi hafif, bacakları uzundur. Omurgası yay gibi bükülüp açılır ve adımını uzatır.'],['Sayısı neden azalıyor?','Yaşadığı alanın onda dokuzu yok oldu. Avı azaldı. Çiftçiler de hayvanlarını korumak için onu öldürüyor.'],['En fazla kaç km/sa?','Doğada 93, pistte 98. Bir de 1997\'de esaretteki bir çitada ölçülen 105 var. 110-120 diyenlerin ölçümü yok.'],['Her avını yakalar mı?','Hayır. Botsvana\'da izlenen 367 koşunun 94\'ü avla bitti, dörtte biri. Başka yerlerde yarıyı bulduğu da olmuş.'],['Ne kadar koşar?','Ortalama 173 metre. Kovalama çoğu zaman yarım dakikayı bulmaz.'],['Tırnakları içeri girer mi?','Yarım girer. Dışarıda kalan uçları krampon gibi yere tutunur.'],['Yavruların çoğu ölür mü?','Serengeti ovasında evet, 20\'de biri büyüyor. Kgalagadi\'de ise üçte birinden fazlası.'],['İnsana saldırır mı?','Doğada insan öldürdüğüne dair kayıt yok.']].map(([s,c])=>`<button aria-expanded="false">${s}</button><div><p>${c}</p></div>`).join('').replace('52 metre genişliğinde bir yay','yarıçapı 52 metre olan bir yay');
$$('.sss button').forEach(b=>b.onclick=()=>{const a=b.getAttribute('aria-expanded')!=='true';$$('.sss button').forEach(x=>{x.setAttribute('aria-expanded',x===b&&a);x.nextElementSibling.classList.toggle('a',x===b&&a)})});
$('#kaynak').innerHTML=`<h3>Kaynaklar</h3><ul><li>PNAS, 2016 ve IUCN: çitanın azalması</li><li>Wilson ve ark. 2013, Nature: 5 çita, 367 koşu (93 km/sa, 173 m, %26)</li><li>Cincinnati Hayvanat Bahçesi 2012: Sarah, 100 m 5,95 sn</li><li>Hetem ve ark. 2013, Biology Letters: çitalar kovalarken aşırı ısınmıyor</li><li>Patel ve ark. 2016, Cape Town Üniversitesi: kuyruk</li><li>Smithsonian Ulusal Hayvanat Bahçesi: ses, tırnak, adım, gözyaşı çizgisi</li><li>Hunter ve ark. 2007: kaptırılan avlar, Serengeti</li><li>Mills ve Mills 2014: yavruların yaşama oranı</li><li>Danford ve Alston 1880: Fırat kıyısındaki post</li><li>IUCN 2021: 6.517 yetişkin</li><li>Tasnim, Aralık 2026 (İran, 35); News On Air, Eylül 2026 (Hindistan, 52)</li></ul>
<p>Yelenin bal porsuğuna benzemesi ve gözyaşı çizgisinin işi birer tahmindir, kanıtlanmadı.</p>
<h3>Fotoğraflar</h3><ul>${['Kapak: Brian du Preez, CC BY-SA','Yakın yüz ve “6.500 kaldı”: Rebecca Ryen Stols, CC BY-SA','Koşan iki çita: Justin Ponder, CC BY','Gözyaşı çizgisi: Collier Sparks, CC0','Esneyen çita ve genç çita: Tom Heijnen, CC BY','Tümsekte iki çita: Jay Pruett, CC BY','Dağların önünde: Stephanie Dolrenry, CC BY-SA','Yürüyen çita: Sri Srikumar, CC0','Bal porsuğu: Tim Kirsten, CC0','Leopar: Raja bandi, CC BY','Jaguar: Fábio Olmos, CC BY','Serval: datadan, CC BY','Puma: Gabriela Cartes, CC BY','Yaguarundi: Adeilson Melo, CC BY'].map(a=>`<li>${a}</li>`).join('')}</ul><p>Hepsi iNaturalist'ten. Kırpıldı, bazılarının gökyüzü ve zemini uzatıldı.</p>
<h3>Canlandırma</h3><p>Koşan çita ile ceylan ve termal görüntüler bilgisayar çizimi. Sesler bilgisayarda üretildi.</p>`;

/* akrabalar */
function agac(){const k=$('#agac'),w=M.W,h=k.clientHeight;k.textContent='';const K=[['Çita','','cita_k',.09],['Puma','yakın akrabası','puma',.30],['“Amerikan çitası”','çita değil, pumanın soyu tükenmiş kardeşi',0,.475],['Yaguarundi','','yaguarundi',.655],['Leopar','çok daha uzak','leopar_k',.90]];
  const y=i=>K[i][3]*h,x1=w-(i=>134)(),d=[],c=(a,b)=>{d.push(`M${a[0]} ${a[1]}V${b[1]}H${b[0]}`)};const X=[.06,.16,.26,.36].map(v=>v*w);
  const yP=(y(1)+y(2))/2,yQ=(yP+y(3))/2,yR=(y(0)+yQ)/2,yS=(yR+y(4))/2,son=i=>i===2?w-216:w-134-(i===1?106:i===3?104:i===4?100:60);
  c([X[3],yP],[son(1),y(1)]);c([X[3],yP],[son(2),y(2)]);c([X[2],yQ],[X[3],yP]);c([X[2],yQ],[son(3),y(3)]);c([X[1],yR],[X[2],yQ]);c([X[1],yR],[son(0),y(0)]);c([X[0],yS],[X[1],yR]);c([X[0],yS],[son(4),y(4)]);
  k.innerHTML=`<svg viewBox="0 0 ${w} ${h}" aria-hidden="true"><path d="M0 ${yS}H${X[0]}${d.join('')}" fill="none" stroke="#ff6a1a" stroke-width="5" stroke-linejoin="round"/></svg>`;
  K.forEach(([a,b,r,q],i)=>{const e=document.createElement('div');e.className='akr';e.style.top=q*100+'%';e.innerHTML=`<div style="width:${i===2?190:88}px">${a}${b?`<span>${b}</span>`:''}</div>${r?`<img src="cita/${r}.avif" alt="">`:''}`;k.append(e)});
  const z=document.createElement('p');z.className='zam';z.style.cssText=`left:${X[1]+8}px;top:${y(0)-8}px;width:${w-134-92-X[1]-14}px`;z.textContent='';k.append(z)}

/* geçiş: fotoğrafın ince bir sütunu yatay hız çizgilerine uzar */
const gc=$('#gecis'),gx=gc.getContext('2d');let SER=[];
const PAL=[['#0b1830','#17344e','#c92a16','#ff7a1a','#ffc23a','#0a1420','#5a0f26']];
function kaynakResim(n){const c=document.createElement('canvas');c.width=48;c.height=320;const x=c.getContext('2d'),f=M.foto(n)||(()=>{const i=$('img.ust,.seri img',M.se[n]);return i&&i.naturalWidth?{i,x:0,y:0,w:M.W,h:M.H}:null})();
  if(f){const o=(M.W*.5-f.x)/f.w*f.i.naturalWidth;x.drawImage(f.i,kis(o-f.i.naturalWidth*.2,0,f.i.naturalWidth*.6),Math.max(0,-f.y/f.h*f.i.naturalHeight),f.i.naturalWidth*.4,Math.min(1,M.H/f.h)*f.i.naturalHeight,0,0,48,320)}
  else for(let y=0;y<320;){const h=2+R()*R()*22;for(let i=0;i<48;i+=6){x.fillStyle=PAL[0][Math.floor(R()*7)];x.fillRect(i,y,6,h)}y+=h}return c}
function seritKur(){SER=[];const h=M.H;for(let y=0;y<h;){const e=1.5+R()*R()*15;SER.push({y,e:e+1.2,g:R()*.42,s:Math.floor(R()*44),u:R()<.12});y+=e}}
function seritCiz(res,p,yon,cik){const d=Math.min(2,devicePixelRatio||1),w=M.W,h=M.H;if(gc.width!==Math.round(w*d)){gc.width=Math.round(w*d);gc.height=Math.round(h*d)}gx.setTransform(d,0,0,d,0,0);gx.clearRect(0,0,w,h);
  for(const s of SER){const q=kis((p-s.g)/.58),k=q*q*(3-2*q);if(k<=0)continue;const ln=w*1.02*k;let x=yon>0?w-ln:0;if(cik)x=yon>0?0:w-ln;gx.drawImage(res,s.s,s.y/h*320,2,Math.max(1,s.e/h*320),x,s.y,ln,s.e);if(s.u){gx.fillStyle='#fff6';gx.fillRect(x,s.y,ln,Math.min(1.5,s.e))}}}

const oyunda=a=>M.K.classList.toggle('oynuyor',a);
let sozT=0;const soyle=(s,ms=1300)=>{const e=$('#soz');e.textContent=s;e.classList.add('var');clearTimeout(sozT);sozT=setTimeout(()=>e.classList.remove('var'),ms)};
const pano=(b,m,d)=>{const p=$('#pano');$('h2',p).textContent=b;$('p',p).textContent=m;$('#basla').textContent=d;p.classList.add('var');p.inert=false;$('#hud').classList.remove('var');oyunda(0)};
const sn=v=>v.toFixed(1).replace('.',',');
$('#basla').onclick=()=>{Ses.ac();if(G.hal!=='bekle')avKur();avBasla();const p=$('#pano');p.classList.remove('var');p.inert=true;$('#hud').classList.add('var');oyunda(1);soyle('Basılı tut!',1500);G.ipucu=0};
{const e=$('#el');let x0=0;const f=a=>{const r=M.K.getBoundingClientRect();G.ex=kis((a.clientX-r.left-x0)/(M.W*.26),-1,1)};
 e.addEventListener('pointerdown',a=>{if(!a.isPrimary)return;try{e.setPointerCapture(a.pointerId)}catch(_){}const r=M.K.getBoundingClientRect();x0=a.clientX-r.left;G.el=1;G.ex=0});
 e.addEventListener('pointermove',a=>{if(G.el&&a.isPrimary){f(a);/* sıfır noktası parmağı yavaşça izler */const r=M.K.getBoundingClientRect(),x=a.clientX-r.left;if(Math.abs(x-x0)>M.W*.30)x0=x-Math.sign(x-x0)*M.W*.30}});
 for(const n of['pointerup','pointercancel'])addEventListener(n,()=>{G.el=0;G.ex=0});
 addEventListener('keyup',a=>{if(M.se[M.ku].id!=='oyun')return;if(['ArrowUp',' ','w'].includes(a.key))G.el=0;if(['ArrowLeft','ArrowRight','a','d'].includes(a.key))G.ex=0})}
let ruz=null,kalp=0;
function oyunSes(dt){if(!ruz&&Ses.var&&G.hal==='av')ruz=Ses.akis(500,.7);ruz?.koy(G.hal==='av'?.16*kis(G.c.v/26)**2:0,350+900*kis(G.c.v/26));kalp-=dt;if(G.hal==='av'&&G.guc<.45&&kalp<0){kalp=lerp(.28,.55,G.guc/.45);Ses.vur(62,2,.5,.12,'lowpass');Ses.vur(52,2,.4,.12,'lowpass',.12)}}
function oyunHer(t,dt){if(!G.c)avKur();avHer(dt);oyunSes(dt);const g=$('#guc');g.firstChild.style.transform=`scaleX(${G.guc.toFixed(3)})`;g.classList.toggle('az',G.guc<.3&&G.hal==='av');dal($('#uz'),Math.max(0,Math.round(G.d-1))+' m');
  if(G.hal==='av'){if(!G.ipucu&&G.donus){G.ipucu=1;soyle('Döndü! Sen de kır',1500)}if(G.ipucu===1&&G.guc<.3){G.ipucu=2;soyle('Gücün bitiyor',1300)}}
  if(G.hal==='yakala'&&G.t>1.7&&!G.son){G.son=1;const s=Math.round(G.sure*10)/10,r=Rekor.al('cita'),y=!r||s<r;if(y)Rekor.koy('cita',s);pano('Yakaladın',`${sn(s)} saniye, en hızlı anında ${Math.round(G.top*3.6)} km/sa. ${y?r?'Yeni rekor!':'İlk rekorun.':`Rekorun ${sn(r)}.`}`,'Bir daha')}
  if(G.hal==='kacti'&&G.t>1.2&&!G.son){G.son=1;pano('Kaçırdın','Üzülme. Botsvana\'da izlenen çitalar da dört koşudan üçünde eli boş döndü.','Bir daha')}
  if(A.g)avCiz(A,t,dt)}
/* hız sayfası */
const H={f:0,yol:0,v:0,el:0,g:1};
function kosuHer(t,dt,p){H.g+=((H.el?.12:1)-H.g)*Math.min(1,dt*6);const d=dt*H.g*p.v;H.f=(H.f+d*p.adim)%(Math.PI*2);H.yol+=d*p.yol;if(A.g)kosuCiz(A,t,{f:H.f,yol:H.yol,uz:p.uz,by:p.by,isi:p.isi,kay:p.kay})}
/* cıvıltı */
function civ(){Ses.ac();const b=$('#civ');b.classList.remove('cal');void b.offsetWidth;b.classList.add('cal');setTimeout(()=>{if(!Ses.var)return;const c=Ses.c;[0,.62,1.02].forEach((g,i)=>{const t=c.currentTime+.03+g,a=c.createGain();a.connect(c.destination);a.gain.setValueAtTime(.0001,t);a.gain.exponentialRampToValueAtTime(.34,t+.03);a.gain.setValueAtTime(.30,t+.10);a.gain.exponentialRampToValueAtTime(.0001,t+.24);for(const[k,y]of[[1,1],[2,.32],[3,.12]]){const o=c.createOscillator(),q=c.createGain();q.gain.value=y;o.frequency.setValueAtTime(820*k,t);o.frequency.exponentialRampToValueAtTime((1750+i*60)*k,t+.07);o.frequency.exponentialRampToValueAtTime(980*k,t+.24);o.connect(q).connect(a);o.start(t);o.stop(t+.26)}Ses.vur(3400,2,.03,.16,'bandpass',.03+g)})},60)}
$('#civ').onclick=civ;
/* termal perde */
const T={x:.5,el:0};{const e=$('#taraEl'),f=a=>{const r=M.K.getBoundingClientRect();T.x=kis((a.clientX-r.left)/r.width,.02,.98)};e.addEventListener('pointerdown',a=>{T.el=1;try{e.setPointerCapture(a.pointerId)}catch(_){}f(a)});e.addEventListener('pointermove',a=>{if(T.el===1)f(a)});for(const n of['pointerup','pointercancel'])e.addEventListener(n,()=>{if(T.el)T.el=2})}
const M=new Motor({sn:{
  hiz:{gir(){H.v=sakin?1:0},her(t,dt){if(!sakin||t<.1){const k=yum(.1,3.2,t);dal($('#sayi b'),String(sakin?93:Math.round(93*(1-(1-kis((t-.1)/3))**2.2)))) ;kosuHer(t,sakin?.02:dt,{v:.25+.75*k,adim:3.5*6.28*.62,yol:22,uz:3.15,by:.86,isi:.3})}}},
  oyun:{oyun:1,gir(){avKur();const r=Rekor.al('cita');pano('Ceylanı yakala','Basılı tut, koş. Parmağını kaydır, dön. Gücün bitmeden yetiş.'+(r?` Rekorun ${sn(r)} saniye.`:''),'Fırla')},her:oyunHer,cik(){ruz?.kes();ruz=null;G.hal='yok';oyunda(0);$('#soz').classList.remove('var')},
    tus(e){if(G.hal!=='av')return 0;const k=e.key;if(k==='ArrowUp'||k===' '||k==='w')G.el=1;else if(k==='ArrowLeft'||k==='a')G.ex=-.8;else if(k==='ArrowRight'||k==='d')G.ex=.8;else return 0;return 1}},
  isi:{gir(){T.x=.5;T.el=0},her(t){if(!T.el)T.x=sakin?.5:.5+.34*Math.sin(t*.8)*yum(.2,1.4,t);M.se[M.ku].style.setProperty('--t',(T.x*100).toFixed(2)+'%')}},
  adim:{gir(){H.f=2.6},her(t,dt){/* iki havada anında zaman durur gibi olur */const f=H.f,y=(m)=>Math.exp(-(sar(f-m)**2)*9),k=Math.max(y(3.75),y(.35));if(sakin&&t>.1)return;kosuHer(t,sakin?0:dt,{v:lerp(1,.05,k),adim:7.5,yol:5.5,uz:3.2,by:.80,isi:.15})}},
  aile:{gir:agac,boyut:agac}
},
async gec(e,n,yon,degis){const a=kaynakResim(e);seritKur();gc.style.display='block';Ses.vur(500,1,.16,.5,'bandpass',0,2600);await oynat(430,p=>seritCiz(a,p,yon,0));degis();if(['hiz','oyun','adim'].includes(M.se[n].id))await bekle(60);const b=kaynakResim(n);seritCiz(b,1,yon,0);await bekle(30);Ses.vur(2400,1,.12,.6,'bandpass',0,320);await oynat(520,p=>seritCiz(b,1-p,yon,1));gc.style.display='none'},
gir(n){const a=M.se[n].id;$('#av').style.visibility=['hiz','oyun','adim'].includes(a)?'':'hidden'},
boyut(){if(A.g)A.boy(this.W,this.H,Math.min(devicePixelRatio||1,2))},
on(){this.boyut();const el=$('#hiz');el.addEventListener('pointerdown',()=>H.el=1);for(const n of['pointerup','pointercancel'])addEventListener(n,()=>H.el=0);
  const ac=a=>{this.K.classList.toggle('kay-acik',a);$('#kaynak').inert=!a};$('#kay').onclick=()=>ac(1);const k0=$('#kapat').onclick;$('#kapat').onclick=()=>this.K.classList.contains('kay-acik')?ac(0):k0()}
});
window.M=M;
