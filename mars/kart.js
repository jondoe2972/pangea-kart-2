'use strict';
const AK=['ozcekim','Curiosity'];
Kur('mars','M12 3a9 9 0 0 1 9 9H3a9 9 0 0 1 9-9zM3 12l9 9 9-9M9 12l3 9 3-9',[
['kapak','Mars',{html:`<img id="kure" src="mars/kure.webp" alt="Mars, bütün küre"><h1>MARS</h1><p>Adını onun göğünde açılan paraşüte yaz.</p>`}],
['par','Adın paraşütte',{html:`<canvas id="pc" role="img" aria-label="Mars göğünde açılan, adınla desenlenmiş paraşüt"></canvas>
<form id="pf" autocomplete="off"><h2>Adın paraşütte</h2><canvas id="pd" aria-hidden="true"></canvas><input id="pa" maxlength="26" placeholder="Adın" aria-label="Adın" enterkeyhint="go" autocapitalize="words" spellcheck="false"><p id="pu" role="status">NASA da 2021'de böyle gizli bir söz yazdı.</p><button class="d" id="pb" type="submit">Paraşütü aç</button></form>
<div id="po" hidden><div id="ph" role="status"></div><p id="pt"></p><div id="pz" hidden><button class="d" id="pp">Şifreli afişini al</button><button class="i" id="py">Başka ad yaz</button></div></div>`}],
['sifre','DARE MIGHTY THINGS',{html:`<canvas id="sd" role="img" aria-label="Perseverance'ın paraşütündeki gerçek desen"></canvas><div class="pn"><h2>Cesur işlere kalkış</h2><p>Gerçek paraşütte "Dare mighty things" yazıyordu. İnişten önce yaklaşık altı kişi biliyordu, meraklılar birkaç saatte çözdü.</p></div>`,ek:'foto alt',c:'#2b120c'}],
['inis','Yedi dakika',{f:'inis',alt:'İnerken yukarıdan çekilmiş Perseverance, halatlara asılı',p:'Perseverance iplerin ucunda, yere 20 metreden az kala. Sinyal Dünya’ya 11 dakikada geliyor, yani araç tek başına indi.',c:'#ee5b22',y:'#260b03'}],
['jezero','İndiği yer',{f:'jezero',alt:'Jezero krateri: koyu taşlar, arkada tozlu tepeler',yer:'ust',p:'Jezero krateri. Milyarlarca yıl önce burada bir göl vardı. Perseverance burada eski mikropların izini arıyor.',c:'#f7efe2',y:'#4a1c0c',op:'50% 60%'}],
['olympus','En büyük yanardağ',{f:'olympus',alt:'Olympus Mons’un yukarıdan görünüşü',p:'Olympus Mons 20 kilometreden yüksek, Everest’in iki katından fazla.',c:'#6d2338',op:'50% 50%'}],
['batim','Güneş mavi batar',{f:'batim',alt:'Mars’ta mavi ışıklı gün batımı',yer:'ust',p:'Havadaki ince toz mavi ışığı daha iyi geçirir. Güneş’in çevresi bu yüzden mavi.',c:'#8fb4d8',y:'#101a2b',op:'48% 78%'}],
['ozcekim','Mars’ta özçekim',{f:'ozcekim',alt:'Perseverance’ın kendi çektiği fotoğraf',p:'Perseverance kolunu uzatıp onlarca kare çekti, sonra birleştirildi. 2026’da 45 kilometreyi geçti ve Dünya dışında en uzağa giden araç oldu.',c:'#b8471f',op:'50% 60%'}],
['benek','Leopar benekleri',{f:'benek',alt:'Üzerinde küçük koyu benekler olan kaya',yer:'ust',p:'Bu benekleri Dünya’da çoğu kez mikroplar bırakır. Mars’ta yaşam bulundu demek değil: yaşamsız da oluşabilir.',c:'#26433c',op:'46% 50%'}],
['aile','Mars’taki ailesi',{akr:[['curiosity','Curiosity','2012’den beri orada, hâlâ çalışıyor.','50% 40%'],['opp','Opportunity','90 gün için gitti, 2018’e kadar 45 kilometre yol aldı. Çizim.','50% 50%'],['ing','Ingenuity','Başka bir gezegende uçan ilk araç. 72 uçuş yaptı.','50% 50%'],['ody','Mars Odyssey','25 yıl Mars’ın çevresinde döndü. Görevi 7 Aralık 2026’da bitti. Çizim.','50% 40%']]}],
['zaman','Zaman çizgisi',{zaman:[['30 Temmuz 2020','Perseverance yola çıktı.'],['18 Şubat 2021','Jezero’ya indi. Türkiye’de saat 23.55’ti.'],['19 Nisan 2021','Ingenuity 39 saniye uçtu.'],['Temmuz 2024','Benekli kaya bulundu.'],['Eylül 2025','NASA “olası yaşam izi” dedi.'],['11 Ekim 2026','Sürüş rekoru: 45,22 km.']]}],
['sss','Merak edilenler',{sss:[['Mars’a insan gitti mi?','Hayır, henüz kimse gitmedi. Bugüne kadar yalnız araçlar indi. Perseverance’ın yolculuğu yaklaşık yedi ay sürdü.'],['Mars’ta nefes alabilir miyim?','Hayır. Havası çok incedir ve yaklaşık yüzde 95’i karbondioksittir. İnsan orada ancak basınçlı giysiyle ya da kapalı bir evde yaşayabilir.'],['Mars’ta yaşam bulundu mu?','Hayır. Olası bir iz var, kanıt yok. Örneklerin Dünya’da incelenmesi gerekiyor.'],['Orada kaç kilo gelirim?','Dünya’da 70 gösteren tartı Mars’ta 27 gösterir.'],['Neden kırmızı?','Yüzeyindeki demirli toz paslı bir renk verir.'],['Bir gün ne kadar?','24 saat 39 dakika. Bir yıl ise 687 Dünya günü.'],['Su var mı?','Evet, buz olarak. Güney kutbundaki buz erise gezegeni yaklaşık 11 metre su kaplar.'],['Ses duyulur mu?','Evet ama tuhaf: tiz sesler peslerden önce varır.']]}],
['son','Örnekler bekliyor',{f:'kaya',alt:'Gezginin zımparaladığı kaya yüzeyi',p:'Kayalardan alınan parçalar tüplerde duruyor. Ne zaman geleceği henüz belli değil.',c:'#160b08',op:'50% 50%',son:1}]
],{k:['Paraşütün deseni: github.com/cbuckowitz/mars2020-parachute-message','NASA, Mars Decoder Ring: science.nasa.gov','İniş ve paraşüt: nasa.gov, Perseverance Deploys Parachute','PBS NewsHour, paraşütteki gizli söz','NASA JPL, benekli kaya ve olası yaşam izi, 10 Eylül 2025','NASA blogu, sürüş rekoru, 12 Ekim 2026','Sky &amp; Telescope, Mars Odyssey’nin sonu','Space.com: Mars’ın havası'],
n:'Şifrede yalnız İngilizce harfler var. Ç, Ğ, İ, Ö, Ş, Ü yerine C, G, I, O, S, U yazdık. Gerçek paraşütün dış halkasında NASA’daki merkezin yeri yazıyordu, seninkinde doğum günün ve iniş tarihi var.',
f:['Mars küresi: NASA/JPL-Caltech/USGS, PIA00407','İniş: NASA/JPL-Caltech, PIA24428','Jezero: NASA/JPL-Caltech/ASU/MSSS, PIA25214','Olympus Mons: NASA/JPL/USGS, PIA00300','Gün batımı: NASA/JPL/Texas A&amp;M/Cornell, PIA07997','Özçekim: NASA/JPL-Caltech/MSSS, PIA24542','Benekli kaya: NASA/JPL-Caltech/MSSS, PIA26368','Curiosity: NASA/JPL-Caltech/MSSS, PIA16239','Opportunity çizimi: NASA/JPL/Cornell, PIA04413','Ingenuity: NASA/JPL-Caltech, PIA23882','Odyssey çizimi: NASA/JPL, PIA04244','Kaya yüzeyi: NASA/JPL-Caltech/MSSS, PIA24768'],
fn:'Bazı renkler NASA tarafından ayrıntı görünsün diye güçlendirilmiş. Paraşüt sahnesi bir canlandırmadır.'});

/* sayfa panellerinin üst şeridi: başlığın kendisi paraşüt şifresiyle */
const bitler=s=>{const b=[];for(const h of HARF(s).replace(/ /g,'').slice(0,8)){const v=h.charCodeAt(0)-64;b.push(0,0,0);for(let i=6;i>=0;i--)b.push(v>>i&1)}return b};
$$('.foto').forEach(s=>{const b=bitler(s.dataset.ad),n=b.length,p=100/n;$('.pn',s).style.setProperty('--sr','linear-gradient(90deg,'+b.map((v,i)=>`${v?TUR:AKB} ${(i*p).toFixed(2)}% ${((i+1)*p).toFixed(2)}%`).join(',')+')')});

const pc=$('#pc'),pd=$('#pd'),sd=$('#sd'),pa=$('#pa'),gc=$('#gecis'),gx=gc.getContext('2d');
const D={hal:'yaz',t:0,k:0,sal:0,hiz:.5,vur:0,vh:0,vi:0,sy:0};
const ceyrek=['BIR','IKI','UC'];
/* ad → üç halka söz */
function sozler(ad){const P=[];for(const w of HARF(ad).trim().split(/ +/).filter(Boolean))for(let i=0;i<w.length;i+=8)P.push(w.slice(i,i+8));if(P.length>3)return P.slice(0,3);
  return P.length===1?[P[0],'MARSA','INDI']:P.length===2?[...P,'MARSTA']:P.length?P:['','','']}
const sayi=w=>[...w].map(h=>h.charCodeAt(0)-64);
function dis(){const d=Dogum.al();return d?[d[2],d[1],d[0]/100|0,d[0]%100,18,2,20,21]:[34,11,58,14,118,10,31,23]}
function koy(S,d){PAR.koy([...S.map(sayi),d])}
function duz(c,r=.47,don=0){const o=Math.min(devicePixelRatio||1,2),w=c.clientWidth,h=c.clientHeight;if(!w)return;if(c.width!==Math.round(w*o)){c.width=Math.round(w*o);c.height=Math.round(h*o)}const x=c.getContext('2d');x.clearRect(0,0,c.width,c.height);const R0=Math.min(c.width,c.height)*r;parDuz(x,c.width/2,c.height/2,R0,{don});kat(x,c.width/2,c.height/2,R0,don)}
/* kumaş payı: dilim dikişleri ve gölge */
function kat(x,cx,cy,r,don=0){x.save();x.strokeStyle='#5a1d0a55';x.lineWidth=Math.max(.5,r*.0035);x.beginPath();for(let i=0;i<80;i++){const a=don-Math.PI/2+i*Math.PI/40;x.moveTo(cx+Math.cos(a)*r*.07,cy+Math.sin(a)*r*.07);x.lineTo(cx+Math.cos(a)*r*.74,cy+Math.sin(a)*r*.74);x.moveTo(cx+Math.cos(a)*r*.8,cy+Math.sin(a)*r*.8);x.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r)}for(const q of[.07,.27,.5,.74,.8,1]){x.moveTo(cx+r*q,cy);x.arc(cx,cy,r*q,0,7)}x.stroke();x.restore()}
let Sz=['','',''];
function yazi(){const v=pa.value;Sz=sozler(v);if(HARF(v).trim())koy(Sz,dis());else koy(['DARE','MIGHTY','THINGS'],[34,11,58,14,118,10,31,23]);D.kirli=1}
pa.oninput=yazi;
$('#pf').onsubmit=e=>{e.preventDefault();Ses.ac();if(!HARF(pa.value).trim()){pa.focus();dal($('#pu'),'Önce adını yaz.');return}pa.blur();yazi();ac()};
const ekr=h=>{D.hal=h;$('#pf').hidden=h!=='yaz';$('#po').hidden=h==='yaz';$('#pz').hidden=h!=='bit';M?.K.classList.toggle('oynuyor',h!=='yaz')};
async function ac(){const no=++D.sy,dur=()=>no!==D.sy;Cu.yaz();D.k=0;D.vur=0;D.hiz=1;ekr('dus');$('#ph').textContent='';dal($('#pt'),'Hız saatte 1.500 kilometre');
  const ru=Ses.akis(500,.6,'lowpass');ru?.koy(.16,900,.3);await bekle(sakin?200:1500);if(dur()){ru?.kes();return}
  Ses.vur(90,.6,.9,.5,'lowpass');Ses.vur(1400,.5,.35,.22);navigator.vibrate?.([40,30,90]);D.pat=performance.now();dal($('#pt'),'');
  await oynat(sakin?10:1100,p=>{if(dur())return;const b=1-Math.pow(1-p,3)*Math.cos(p*11);D.k=Math.max(.02,b);D.sal=(1-p)*1.6+.16;D.hiz=lerp(1,.18,p)});ru?.koy(.035,260,.6);
  await bekle(900);if(dur()){ru?.kes();return}
  let y=0;for(let h=0;h<3;h++){const b=document.createElement('b');$('#ph').append(b);for(const q of Sz[h]){if(dur()){ru?.kes();return}D.vh=h;D.vi=(y++)%8;D.vur=1;const s=document.createElement('i');s.textContent=q;b.append(s);Ses.ton(420+(q.charCodeAt(0)-64)*22,.09,.16,'triangle');await bekle(sakin?20:250)}}
  if(dur()){ru?.kes();return}D.vur=0;ekr('bit');dal($('#pt'),Dogum.al()?'Dış halkada doğum günün yazıyor.':'Her harf 10 dilim: beyaz 0, turuncu 1.');Ses.ton(660,.1,.5);Ses.ton(990,.08,.7,'sine',.12);setTimeout(()=>ru?.kes(),4000)}
$('#py').onclick=()=>{D.sy++;ekr('yaz');D.k=0;D.hiz=.5;D.kirli=1};
$('#pp').onclick=()=>Afis.ac(async(x,W,H)=>{await document.fonts.load('900 200px "Big Shoulders Display"','AĞŞİ').catch(()=>0);const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#5b2413');g.addColorStop(.62,'#c8683a');g.addColorStop(1,'#e9a878');x.fillStyle=g;x.fillRect(0,0,W,H);
  koy(Sz,dis());const cx=W/2,cy=800,r=500;x.save();x.strokeStyle='#ffe9d2';x.globalAlpha=.6;x.lineWidth=1.6;x.beginPath();for(let i=0;i<40;i++){const a=i*Math.PI/20;x.moveTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r);x.lineTo(cx+90,1590)}x.stroke();x.restore();
  x.save();x.shadowColor='#2a0c04aa';x.shadowBlur=70;x.shadowOffsetY=26;x.fillStyle=AKB;x.beginPath();x.arc(cx,cy,r,0,7);x.arc(cx,cy,r*.8,0,7,true);x.arc(cx,cy,r*.74,0,7);x.fill();x.restore();parDuz(x,cx,cy,r);kat(x,cx,cy,r);
  const s=x.createRadialGradient(cx-160,cy-200,60,cx,cy,r);s.addColorStop(0,'#fff3');s.addColorStop(.7,'#fff0');s.addColorStop(1,'#3a100455');x.fillStyle=s;x.beginPath();x.arc(cx,cy,r,0,7);x.fill();
  x.textAlign='center';x.fillStyle='#fff4e4';x.font='900 118px "Big Shoulders Display"';x.fillText('BURADA ADIM YAZIYOR',W/2,190);
  x.fillStyle='#2a0c04';x.beginPath();x.ellipse(cx+90,1590,70,24,0,0,7);x.fill();x.fillRect(0,1640,W,280);x.fillStyle='#fff4e4';x.font='900 84px "Big Shoulders Display"';x.fillText('ÇÖZEBİLİR MİSİN?',W/2,1734);x.font='600 34px "Saira"';x.fillText('En içteki halkada tepeden başla, saat yönünde. Her harf 10 dilim: beyaz 0, turuncu 1.',W/2,1790,W-60);x.fillText('1 = A, 10 = B, 11 = C … 11010 = Z',W/2,1838);
  x.save();x.translate(W/2,1884);x.rotate(Math.PI);x.globalAlpha=.7;x.font='600 26px "Saira"';x.fillText('Cevap: '+Sz.join(' '),0,8,W-80);x.restore()},'mars-parasutum');

let M;
M=new Motor({sn:{
  kapak:{her(t){const k=$('#kure');if(!sakin)k.style.transform=`rotate(${Math.sin(t*.12)*3-4}deg) scale(${1+.012*Math.sin(t*.4)})`}},
  par:{oyun:1,yukle(){if(Cu.iyi===0&&!Cu.g)Cu.ac(pc)},gir(){ekr('yaz');yazi();tuval(pc,M,1.75)},cik(){D.sy++;D.k=0;M.K.classList.remove('oynuyor')},boyut(){tuval(pc,M,1.75);D.kirli=1},
    her(t,dt){D.t+=dt;if(!pc.width)return;if(D.hal==='yaz'){if(D.kirli){D.kirli=0;duz(pd)}}
      const sar=D.pat?Math.max(0,1-(performance.now()-D.pat)/700):0;
      if(Cu.iyi){D.sal+=(.16-D.sal)*dt*.8;Cu.ciz(D,M.W,M.H,Math.sin(D.t*31)*.05*sar,-.18+(D.yk=(D.yk||0)+((D.hal==='bit'?.62:0)-(D.yk||0))*dt*2.5)+Math.cos(D.t*27)*.05*sar)}
      else{const x=pc._x||(pc._x=pc.getContext('2d'));if(!x)return;x.fillStyle='#b5673c';x.fillRect(0,0,pc.width,pc.height);if(D.k>0){const r=pc.width*.45*D.k,d=Math.sin(D.t*.4)*.15;parDuz(x,pc.width/2,pc.height*.42,r,{don:d});kat(x,pc.width/2,pc.height*.42,r,d)}}}},
  sifre:{gir(){koy(['DARE','MIGHTY','THINGS'],[34,11,58,14,118,10,31,23]);D.sr=-1},her(t){if(D.sr<0||!sakin){duz(sd,.47,Math.sin(t*.25)*.12);D.sr=1}}}
},
gec:!sakin&&(async function(e,n,yon,degis){const o=Math.min(devicePixelRatio||1,1.5),W=gc.width=Math.round(this.W*o),H=gc.height=Math.round(this.H*o),R1=Math.hypot(W,H)*.5/.99;const w=HARF(this.se[n].dataset.ad).split(/ +/).filter(Boolean);koy([(w[0]||'MARS').slice(0,8),(w[1]||'MARS').slice(0,8),(w[2]||'MARS').slice(0,8)],[34,11,58,14,118,10,31,23]);
  gc.style.display='block';Ses.vur(300,.6,.2,.4,'lowpass',0,900);const cy=H*(yon>0?.62:.38);
  await oynat(430,p=>{const q=1-Math.pow(1-p,2.6);gx.clearRect(0,0,W,H);const r=R1*1.5*q;parDuz(gx,W/2,lerp(cy,H/2,q),r,{don:-1.1*(1-q)*yon});kat(gx,W/2,lerp(cy,H/2,q),r,-1.1*(1-q)*yon);gx.fillStyle=TUR;gx.beginPath();gx.arc(W/2,lerp(cy,H/2,q),r*.075,0,7);gx.fill();gx.lineWidth=r*.064;gx.strokeStyle='#c9481a';gx.beginPath();gx.arc(W/2,lerp(cy,H/2,q),r*.77,0,7);gx.stroke()});
  degis();if(n===1)yazi();if(n===2)koy(['DARE','MIGHTY','THINGS'],[34,11,58,14,118,10,31,23]);const B=PAR.bit.slice(),yz=()=>{};yz();Ses.vur(900,.5,.12,.4,'bandpass',0,300);
  await oynat(520,p=>{const q=p*p*(3-2*p);gx.clearRect(0,0,W,H);const r=R1*1.5,ic=q*.72;if(ic<.70){parDuz(gx,W/2,H/2,r,{don:.5*q*yon,ic:Math.max(.07,ic)});gx.save();gx.globalCompositeOperation='destination-out';gx.beginPath();gx.arc(W/2,H/2,r*ic,0,7);gx.fill();gx.restore();gx.lineWidth=r*.012;gx.strokeStyle='#ffe3c2';gx.beginPath();gx.arc(W/2,H/2,r*Math.max(.02,ic),0,7);gx.stroke()}});gc.style.display='none'}),
boyut(){panoOlc();D.kirli=1},
async on(){window.M=M=this;await document.fonts.load('900 40px "Big Shoulders Display"','AĞŞİ').catch(()=>0);kaynakBagla(this);this.boyut();yazi();if(this.ku===1){ekr('yaz');tuval(pc,this,1.75)}}
});
