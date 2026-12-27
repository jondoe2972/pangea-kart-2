'use strict';
const A=new Alt($('#alt'));
/* kemer sırası: levhanın üst kenarı */
function kemer(e,n){const w=e.offsetWidth,h=e.offsetHeight,B=w/n,g=B*.66,r=g/2,U=11,alt=Math.min(78,U+r+Math.max(18,64-r));let p=`M0 0H${w}V${h}H0Z`;for(let i=-1;i<=n;i++){const x=(i+.5)*B-r;const a=kis(x,0,w),b=kis(x+g,0,w);if(b-a<g*.9)continue;p+=`M${x.toFixed(1)} ${alt.toFixed(1)}V${(U+r).toFixed(1)}A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${(x+g).toFixed(1)} ${(U+r).toFixed(1)}V${alt.toFixed(1)}Z`}e._path=p;e.style.clipPath=`path(evenodd,"${p}")`}
$('.seri').innerHTML=[['elcem','El Cem','Tunus. 238 dolayında yapıldı, 35.000 kişi alırdı. Kemerleri hâlâ üç kat.','o',5,'50% 60%'],['pula','Pula','Hırvatistan. Denizin hemen kıyısında, dış duvarı neredeyse tam.','m',4,'60% 50%'],['nimes','Nîmes','Fransa. 24.000 kişilikti, içinde hâlâ gösteri yapılıyor.','g',6,'50% 50%'],['verona','Verona','İtalya. Kolezyum\'dan da eski. Yazın opera izlemeye 22.000 kişi geliyor.','t',7,'56% 50%']].map(([r,a,m,c,n,p])=>`<article data-r="${c}"><img data-src="kolezyum/${r}.webp" alt="${a} amfitiyatrosu" style="object-position:${p}"><div class="pan" data-n="${n}"><h3>${a}</h3><p>${m}</p></div></article>`).join('');
$('.zam').innerHTML='<h2>Kat kat tarih</h2>'+[['2015','Asansörlerden birinin kopyası yapıldı, arenaya bir kurt çıkardı.'],['1744','Yapıdan taş sökmek yasaklandı.'],['1452','Tek bir müteahhit dokuz ayda 2.522 araba taş götürdü.'],['1349','Deprem dış duvarın bir yanını yıktı.'],['523','Bilinen son hayvan oyunu.'],['435','Gladyatörler son kez bu yıllarda anılıyor.'],['80','Titus açtı. Oyunlar 100 gün sürdü.'],['72','Vespasianus bu yıllarda yapımı başlattı.']].map(([y,m],i)=>`<div style="--z:hsl(${36-i*1.6} ${44-i}% ${83-i*3.4}%)"><b>${y}</b><p>${m}</p></div>`).join('');
$('.sss').innerHTML=[['Kolezyum neden yapıldı?','İmparator Vespasianus halkın sevgisini kazanmak istedi. Neron\'un sarayına ayırdığı yeri halka açık bir gösteri alanına çevirdi.'],['İçinde ne yapılırdı?','Sabah hayvan avları, öğlen idamlar, öğleden sonra gladyatör dövüşleri olurdu.'],['Adı nereden geliyor?','Büyük olasılıkla yanında duran 30 metrelik Neron heykelinden. Ona Colossus deniyordu.'],['İçinde gemi yüzdü mü?','Belki. Cassius Dio açılışta arenanın suyla dolduğunu yazar, Suetonius ise deniz savaşını başka bir havuza koyar.'],['Başparmak aşağı ölüm müydü?','Bilmiyoruz. Bu hareket 1872\'de yapılan bir tablodan yayıldı.'],['“Ölecek olanlar seni selamlar” derler miydi?','Hayır. Bu söz tek bir kez, 52 yılında bir göldeki gösteride geçiyor.'],['Seyirciler ne yerdi?','Kanalizasyonda incir, üzüm, zeytin, kavun ve kabuklu yemiş kalıntısı çıktı.'],['Kaç kişi alırdı?','En iyi tahmin 50.000. Eski bir listede geçen 87.000, kişi sayısı olmayabilir.']].map(([s,c])=>`<button aria-expanded="false">${s}</button><div><p>${c}</p></div>`).join('');
$$('.sss button').forEach(b=>b.onclick=()=>{const a=b.getAttribute('aria-expanded')!=='true';$$('.sss button').forEach(x=>{x.setAttribute('aria-expanded',x===b&&a);x.nextElementSibling.classList.toggle('a',x===b&&a)})});
$('#kaynak').innerHTML=`<h3>Kaynaklar</h3><ul>${['World History Encyclopedia: Kolezyum','Kolezyum Arkeoloji Parkı (colosseo.it): 28 çark, 28 asansör, 224 kişi, ziyaretçi sayısı','Smithsonian Magazine: asansörler ve 2015\'teki kopya','World History Encyclopedia: göl, kapılar, seyirci sayısı','Encyclopaedia Romana (Chicago Üniversitesi): deniz savaşı, başparmak, selam sözü, son oyunlar','Platner ve Ashby, 1929: ölçüler ve 87.000 sayısı','Cassius Dio 66.25, Suetonius Titus 7','National Geographic ve Live Science: gladyatörlerin ölüm oranı','Smithsonian, 2022: kanalizasyondaki yemek kalıntıları','Catholic Encyclopedia: 1349 ve 1452','UNESCO, Structurae, Archeoveneto: benzer yapılar'].map(a=>`<li>${a}</li>`).join('')}</ul><p>Yapımın başlangıcı için 70 ile 75 arasında yıllar veriliyor. Demir kenetlerin 300 ton olduğu bir tahmin.</p>
<h3>Fotoğraflar</h3><ul><li>Kapak, Önce göldü, 80 kapı, Bu delikler ne: Unsplash</li>${['28 asansör: Andy Rusch','Miğfer: Yortw','Hâlâ dolup taşıyor: jac o p o','El Cem: oatsy40','Pula: Andreas März','Nîmes: Wolfgang Staudt','Verona: *Debs*'].map(a=>`<li>${a}, Flickr, CC BY 2.0</li>`).join('')}<li>Oyundaki aslan: Sean Hartnett, iNaturalist, CC BY (fonu silindi)</li><li>Su kenarındaki aslan: Allen Hurlbert, iNaturalist, CC0</li><li>Gravür: Piranesi, 1776, The Met, Open Access</li><li>Taş, tahta ve kum dokuları: Poly Haven, CC0</li></ul><p>Flickr fotoğrafları kırpıldı ve yapay zekâyla büyütülüp netleştirildi.</p>
<h3>Canlandırma</h3><p>Yer altı, çark, arena ve gölgelik bilgisayar çizimi, temsilî. Sesler bilgisayarda üretildi.</p>`;

/* kapağın cephesi: her kemerde bir harf */
let TAS=null;function cepheCiz(t=9){const c=$('#cephe'),d=Math.min(devicePixelRatio||1,3),w=c.clientWidth,h=c.clientHeight;if(!w)return;c.width=w*d;c.height=h*d;const x=c.getContext('2d');x.scale(d,d);
  const band=88,B=w/4,K=(h-band-26)/2,g=B*.80,r=g/2;
  if(TAS){const p=x.createPattern(TAS,'repeat');p.setTransform(new DOMMatrix().scale(.26));x.fillStyle=p}else x.fillStyle='#8a6a58';x.fillRect(0,0,w,h);
  x.globalCompositeOperation='multiply';let q=x.createLinearGradient(0,0,0,h);q.addColorStop(0,'#a98fa0');q.addColorStop(.5,'#94707a');q.addColorStop(1,'#4a2c34');x.fillStyle=q;x.fillRect(0,0,w,h);x.globalCompositeOperation='source-over';
  const korn=(y,e)=>{x.fillStyle='#e2c5b4';x.fillRect(0,y,w,3);x.fillStyle='#b08d84';x.fillRect(0,y+3,w,e);x.fillStyle='#2b141b99';x.fillRect(0,y+3+e,w,5);for(let i=0;i<w;i+=9){x.fillStyle='#5a3a40';x.fillRect(i,y+3+e*.45,4.5,e*.55)}};
  'KOLEZYUM'.split('').forEach((H,i)=>{const s=i>>3>0?1:Math.floor(i/4),k=i%4,cx=(k+.5)*B,y0=26+s*K,y1=y0+K-13,ust=y0+12+r,yan=kis((t-.5-i*.16)/.5);
   const yol=(b)=>{x.beginPath();x.moveTo(cx-r-b,y1);x.lineTo(cx-r-b,ust);x.arc(cx,ust,r+b,Math.PI,0);x.lineTo(cx+r+b,y1);x.closePath()};
   x.fillStyle='#d3b1a266';yol(6);x.fill();x.fillStyle='#22101a';yol(0);x.fill();x.save();yol(0);x.clip();const l=x.createRadialGradient(cx,y1+8,4,cx,y1-K*.2,K*.95);l.addColorStop(0,`rgba(255,236,170,${yan})`);l.addColorStop(.35,`rgba(255,184,72,${yan})`);l.addColorStop(.75,`rgba(214,92,24,${yan})`);l.addColorStop(1,`rgba(120,34,18,${yan})`);x.fillStyle=l;x.fillRect(cx-r,y0,g,K);
   /* kemerin iç kalınlığı */x.strokeStyle='#3a141acc';x.lineWidth=9;yol(1);x.stroke();
   x.font=`900 ${Math.min(g*1.02,(y1-ust)*1.35)}px Cinzel, serif`;x.textAlign='center';x.textBaseline='alphabetic';const m=x.measureText(H),tw=m.actualBoundingBoxLeft+m.actualBoundingBoxRight,ol=Math.min(1,(g*.80)/tw);x.translate(cx,y1-7);x.scale(ol,1);x.fillStyle=yan<.5?'#8a5a4a':'#2a0a12';x.fillText(H,(m.actualBoundingBoxLeft-m.actualBoundingBoxRight)/2,0);x.restore();
   });
  for(let s=0;s<2;s++)for(let k=0;k<=4;k++){const X=k*B,y0=26+s*K;const l=x.createLinearGradient(X-7,0,X+7,0);l.addColorStop(0,'#6a474c');l.addColorStop(.35,'#d9b8a8');l.addColorStop(1,'#4d2d36');x.fillStyle=l;x.fillRect(X-6,y0+4,12,K-17);x.fillStyle='#d9b8a8';x.fillRect(X-9,y0+2,18,6);x.fillRect(X-9,y0+K-18,18,5)}
  korn(0,15);korn(26+K-13,10);korn(26+2*K-13,10);
  q=x.createLinearGradient(0,h-band-6,0,h);q.addColorStop(0,'#1a101600');q.addColorStop(.25,'#1a1016e8');q.addColorStop(1,'#1a1016');x.fillStyle=q;x.fillRect(0,h-band-6,w,band+6)}

/* ---- çark oyunu ---- */
const C={hal:'yok',il:0,aci:.4,w:0,ger:0,sure:0,t:0,itme:0,yon:1,flas:0},TUR=11,LIM=1.55*6.2832;
const oyunda=a=>M.K.classList.toggle('oynuyor',a);let sozT=0;const soyle=(s,ms=1300)=>{const e=$('#soz');e.textContent=s;e.classList.add('var');clearTimeout(sozT);sozT=setTimeout(()=>e.classList.remove('var'),ms)};
const sn=v=>v.toFixed(1).replace('.',',');
const pano=(b,m,d)=>{const p=$('#pano');$('h2',p).textContent=b;$('p',p).textContent=m;$('#basla').textContent=d;p.classList.add('var');p.inert=false;$('#hud').classList.remove('var');$('#daire').classList.remove('var');oyunda(0)};
function kur(){Object.assign(C,{hal:'bekle',il:0,w:0,ger:0,sure:0,t:0,itme:0,gir:0,son:0,ip:0,kafes:0,flas:0,kay:0})}
$('#basla').onclick=()=>{Ses.ac();if(!A.iyi){M.git(M.ku+1);return}kur();C.hal='cevir';const p=$('#pano');p.classList.remove('var');p.inert=true;$('#hud').classList.add('var');$('#daire').classList.add('var');oyunda(1)};
/* parmağın yönü döndükçe çark döner: dairenin yeri ve boyu önemli değil */
{const e=$('#el');let p=null,a=null;e.addEventListener('pointerdown',v=>{if(!v.isPrimary)return;try{e.setPointerCapture(v.pointerId)}catch(_){}p=[v.clientX,v.clientY];a=null});
 e.addEventListener('pointermove',v=>{if(!p||!v.isPrimary)return;for(const q of(v.getCoalescedEvents?.()||[]).concat(v)){const x=q.clientX-p[0],y=q.clientY-p[1];if(x*x+y*y<64)continue;const b=Math.atan2(y,x);if(a!==null){let d=b-a;d-=6.28319*Math.round(d/6.28319);if(Math.abs(d)<1.7)C.itme+=d}a=b;p=[q.clientX,q.clientY]}});
 for(const n of['pointerup','pointercancel'])addEventListener(n,()=>{p=null});addEventListener('keyup',()=>C.tus=0)}
function kukre(g=1){if(!Ses.var)return;const c=Ses.c,t=c.currentTime+.03,o=c.createGain(),f=c.createBiquadFilter(),f2=c.createBiquadFilter(),sh=c.createWaveShaper(),K=new Float32Array(257);for(let i=0;i<257;i++){const x=i/128-1;K[i]=Math.tanh(x*3.2)}sh.curve=K;f.type='lowpass';f.frequency.setValueAtTime(260,t);f.frequency.linearRampToValueAtTime(900,t+.35);f.frequency.exponentialRampToValueAtTime(210,t+2.1);f2.type='peaking';f2.frequency.value=420;f2.gain.value=9;o.gain.setValueAtTime(.0001,t);o.gain.exponentialRampToValueAtTime(.55*g,t+.22);o.gain.setValueAtTime(.55*g,t+.8);o.gain.exponentialRampToValueAtTime(.0001,t+2.3);sh.connect(f).connect(f2).connect(o).connect(c.destination);
  for(const[k,v]of[[1,.5],[1.5,.22],[2.02,.2]]){const s=c.createOscillator(),q=c.createGain();s.type='sawtooth';s.frequency.setValueAtTime(74*k,t);s.frequency.linearRampToValueAtTime(118*k,t+.35);s.frequency.exponentialRampToValueAtTime(52*k,t+2.2);q.gain.value=v;s.connect(q).connect(sh);s.start(t);s.stop(t+2.4)}
  const l=c.createOscillator(),lg=c.createGain();l.type='sawtooth';l.frequency.value=27;lg.gain.value=.24*g;l.connect(lg).connect(o.gain);l.start(t);l.stop(t+2.3);const n=c.createBufferSource(),ng=c.createGain();n.buffer=Ses.gur();n.loop=true;ng.gain.value=.35;n.connect(ng).connect(sh);n.start(t);n.stop(t+2.4)}
let ug=null,tik=0;
function sesler(){if(!ug&&Ses.var)ug=Ses.akis(620,.6);ug?.koy(C.hal==='arena'?.20:.018+.085*C.il,C.hal==='arena'?900:360+300*C.il,.3)}
function oyunHer(t,dt){if(!A.hazir)return;if(C.hal==='yok')kur();C.t+=dt;C.flas=Math.max(0,C.flas-dt*1.1);
  if(C.hal==='cevir'){if(C.tus)C.itme+=C.tus*dt*7.6;const g=C.itme/Math.max(dt,.001);C.itme=0;C.gir=(C.gir||0)+(g-(C.gir||0))*Math.min(1,dt*7);C.w+=(C.gir-C.w)*Math.min(1,dt*(Math.abs(C.gir)>Math.abs(C.w)?5:7));
    const v=Math.abs(C.w),o=v/LIM;if(C.sure||v>.6)C.sure+=dt;C.ger=kis(C.ger+(o>1?(o-1)*3.2+.35:-.75)*dt);
    C.il+=v/6.2832/TUR*dt*(1+.0*o);if(v<.5&&C.il>0)C.il=Math.max(0,C.il-dt*.022);C.aci+=C.w*dt*.8;
    if(v>1.5&&!C.ip){C.ip=1;$('#daire').classList.remove('var')}if(C.ger>.55&&C.ip<2){C.ip=2;soyle('Yavaş, halat geriliyor',1300)}
    if(C.ger>=1){C.ger=.2;C.kay=.5;C.gir=C.w=0;C.il=Math.max(0,C.il-.12);soyle('Halat kaydı!',1100);Ses.vur(180,2,.5,.35,'lowpass');Ses.vur(1400,3,.2,.25)}
    const d=Math.floor(C.aci*3.8);if(d!==tik){tik=d;Ses.vur(900+R()*200,6,.16,.035);if(R()<.3)Ses.vur(240,9,.10,.14,'bandpass',0,190)}
    if(!C.kap&&C.il>.60){C.kap=1;Ses.vur(120,1.2,.5,.5,'lowpass');Ses.vur(2600,.6,.10,.9,'highpass')}if(C.il<.3)C.kap=0;
    if(C.il>=1){C.il=1;C.hal='kapi';C.t=0;oyunda(1);$('#hud').classList.remove('var')}}
  else if(C.hal==='kapi'){C.w*=.9;C.aci+=C.w*dt;C.kafes=yum(.15,.95,C.t);if(C.t>1.0){C.hal='arena';C.t=0;C.flas=1;kukre()}}
  else if(C.hal==='arena'&&C.t>3&&!C.son){C.son=1;const s=Math.round(C.sure*10)/10,r=Rekor.al('kolezyum'),y=!r||s<r;if(y)Rekor.koy('kolezyum',s);pano('Aslan arenada',`${sn(s)} saniyede çıkardın. ${y?r?'Yeni rekor!':'İlk rekorun.':`Rekorun ${sn(r)}.`} Gerçekte bunu 8 kişi yapıyordu.`,'Bir daha')}
  sesler();$('#gunes').style.opacity=C.flas.toFixed(3);dal($('#sur'),sn(C.sure));const q=$('#ger');q.firstChild.style.transform=`scaleX(${kis(Math.max(Math.abs(C.w)/LIM*.8,.8*C.ger+.2*(C.ger>0))).toFixed(3)})`;q.classList.toggle('az',C.ger>.05);oyunCiz(t)}
function oyunCiz(t){const tt=M.t;if(C.hal==='arena'){const k=C.t,y=yum(0,2.4,k);A.ciz({t:tt,arena:1,y:6,aci:0,acik:1,kafes:1,aslan:[lerp(-1.0,.04,y),6,-.62+.0*k],yur:1-yum(1.7,2.5,k),goz:[lerp(1.2,0,y),lerp(6.7,7.0,y),lerp(4.6,6.3,y)],hedef:[lerp(-.2,0,y),lerp(6.9,7.05,y),-1],fov:genis(.92),dalga:1});return}
  const il=C.il,s=C.kay>0?Math.sin(tt*60)*.05*C.kay:0;C.kay=Math.max(0,C.kay-.016);const tit=C.ger*.02*Math.sin(tt*47);A.ciz({t:tt,y:lerp(1.95,6,yum(0,1,il)*.25+il*.75)+s,aci:C.aci,acik:yum(.60,.74,il),kafes:C.kafes||0,aslan:[tit,lerp(1.95,6,yum(0,1,il)*.25+il*.75)+s,-.62],yur:0,goz:[0,7.7,14.6],hedef:[0,4.5,0],fov:genis(.62),dalga:il})}
/* geniş ekranda sahne aynı kalsın: dar ekranda yatay görüş korunur */
const genis=f=>{const a=M.W/M.H,h=Math.tan(f/2)*.532;return 2*Math.atan(Math.max(h/a,Math.tan(f/2)*.86))};
function golgeCiz(t){const y=sakin?1:yum(0,5,t),s=sakin?0:Math.sin(t*.16)*3;A.ciz({t:M.t,arena:1,y:6,aci:0,acik:1,kafes:1,aslan:[0,-40,0],yur:0,goz:[0,7.2,4],hedef:[s,lerp(6.4,9.4,y),-22],fov:genis(1.12),dalga:.6})}

if(A.iyi)A.sz=A.yukle().catch(()=>{A.iyi=0});
const GLS=['oyun','golge'];
const levha=()=>{$$('.pan').forEach(e=>kemer(e,+(e.dataset.n||e.parentElement.dataset.n)));M.se.forEach(s=>{const f=$(':scope>.f',s),p=$(':scope>.pan',s);if(f&&p)f.style.height=Math.ceil(M.H-p.offsetHeight+90)+'px'});$$('.seri article').forEach(a=>$('img',a).style.height=Math.ceil(a.offsetHeight-$('.pan',a).offsetHeight+90)+'px')};
let kt=0;
const M=new Motor({sn:{
  kapak:{gir(){kt=sakin?9:0;cepheCiz(kt)},her(t,dt){if(kt<2.6&&t>.1){kt+=dt;cepheCiz(kt)}},boyut(){cepheCiz(9)}},
  oyun:{oyun:1,yukle:()=>A.sz,gir(){kur();const r=Rekor.al('kolezyum');pano('Aslanı çıkar',A.iyi?'Parmağınla daire çiz, çark dönsün, kafes yükselsin. Fazla hızlanma, halat kayar.'+(r?` Rekorun ${sn(r)} saniye.`:''):'Bu telefonda sahne çalışmıyor, ama devamında çok şey var.',A.iyi?'Çarka geç':'Devam et')},her:oyunHer,cik(){ug?.kes();ug=null;C.hal='yok';oyunda(0);$('#soz').classList.remove('var');$('#hud').classList.remove('var');$('#gunes').style.opacity=0},
    tus(e){if(C.hal!=='cevir')return 0;if(['ArrowUp','ArrowRight',' '].includes(e.key))C.tus=1;else if(['ArrowDown','ArrowLeft'].includes(e.key))C.tus=-1;else return 0;return 1}},
  golge:{yukle:()=>A.sz,her(t){if(A.hazir&&!(sakin&&t>.2&&this.b)){golgeCiz(t);this.b=1}},cik(){this.b=0}}
},
/* geçiş: sayfa ortadan kapak gibi açılır, yenisi kuyudan asansörle yükselir */
async gec(e,n,yon,degis){const K=this.K,G=$('#gecis'),[a,b]=$$('canvas',G),ge=i=>GLS.includes(M.se[i].id),al=i=>{const c=M.resim(i,Math.min(devicePixelRatio||1,2),ge(i)&&A.hazir?x=>{M.se[i].id==='golge'?golgeCiz(M.ku===i?M.zm:0):(C.hal==='yok'&&kur(),oyunCiz(0));x.drawImage(A.c,0,0,M.W,M.H)}:0);[a,b].forEach((q,j)=>{q.width=Math.round(c.width/2);q.height=c.height;q.getContext('2d').drawImage(c,j?c.width-q.width:0,0,q.width,c.height,0,0,q.width,c.height)})};
  const kap=(p)=>{const d=p*103;a.style.transform=`rotateY(${d}deg)`;b.style.transform=`rotateY(${-d}deg)`;const l=`brightness(${1-.6*p})`;a.style.filter=b.style.filter=l};
  const kabin=(q,s)=>{const f=[M.se[s]];if(ge(s))f.push(A.c);for(const z of f){z.style.transform=q>=1?'':`scale(${lerp(.46,1,q)})`;z.style.filter=q>=1?'':`brightness(${lerp(.12,1,q)})`}};
  levha();
  if(yon>0){al(e);kap(0);G.style.display='block';await bekle(20);K.classList.add('gecer');degis();kabin(0,n);Ses.vur(110,1.2,.45,.4,'lowpass');Ses.vur(420,7,.14,.5,'bandpass',.1,240);await oynat(1050,p=>{kap(yum(0,.55,p));kabin(1-(1-kis((p-.18)/.82))**3,n)});kabin(1,n)}
  else{al(n);kap(1);G.style.display='block';K.classList.add('gecer');Ses.vur(420,7,.14,.5,'bandpass',0,240);await oynat(950,p=>{kabin(1-kis(p/.75)**2*.999,e);kap(1-yum(.42,1,p))});Ses.vur(110,1.2,.5,.3,'lowpass');kabin(1,e);degis();await bekle(50)}
  K.classList.remove('gecer');G.style.display='none'},
gir(n){levha();$('#alt').classList.toggle('var',GLS.includes(M.se[n].id))},
boyut(){levha();cepheCiz(kt||9);if(A.iyi)A.boy(this.W,this.H,Math.min(devicePixelRatio||1,2))},
async on(){const k=this;await Promise.all([GL.yuk('kolezyum/duvar_dif.webp').then(i=>TAS=i,()=>0),document.fonts.load('900 60px Cinzel','KOLEZYUM').catch(()=>0)]);window.M=k;k.boyut();if(!A.iyi)for(const q of['#oyun','#golge'])$(q).style.background='url(kolezyum/ic.webp) 30% 50%/cover';
  const ac=a=>{k.K.classList.toggle('kay-acik',a);$('#kaynak').inert=!a};$('#kay').onclick=()=>ac(1);const k0=$('#kapat').onclick;$('#kapat').onclick=()=>k.K.classList.contains('kay-acik')?ac(0):k0()}
});
