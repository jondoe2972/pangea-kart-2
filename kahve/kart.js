'use strict';
/* Kahve */
const B=(r,m)=>`<div class="b"><b>${r}</b><p>${m}</p></div>`;
const Y=(id,ad,f,alt,u,a,et='',ic='')=>[id,ad,{ek:'bel',html:`<img class="f" ${id==='kapak'?'src':'data-src'}="kahve/${f}.avif" alt="${alt}">${ic}<div class="yz"><div class="u">${u}</div><div class="a">${a}</div></div>${et?`<small class="et">${et}</small>`:''}`}];
const S0='Türk kahvesi süzülmeden pişer, dibinde telve kalır. Türkiye’de o telveye bakıp fal söylenir.';
Kur('kahve','M4 8h12v5a6 6 0 0 1-12 0zM16 9h2a2.5 2.5 0 0 1 0 5h-2.4M3 21h14M8 5q-1-1 0-2M12 5q-1-1 0-2',[
Y('kapak','Kahve','kapak','Desenli porselen fincanda köpüklü Türk kahvesi','<h1>Kahve</h1><p>Bir meyvenin tohumu kavrulup içiliyor. İçindeki kafein, beynin yorgunluk sinyalini bir süre perdeliyor.</p>',''),
['fal','Fincanını kapat',{ek:'bel',html:`<div id="yedek" aria-hidden="true"><img alt="" data-src="kahve/fincan.avif"><img alt="" data-src="kahve/fal.avif"></div><canvas id="sahne" data-tut="yan" role="img" aria-label="Üstten görünen Türk kahvesi fincanı. Fincan kapatılıp açılınca içinde telve deseni görünür."></canvas><canvas id="isik" aria-hidden="true"></canvas>
<div class="yz"><div class="u" aria-live="polite"><h2 id="fb" hidden></h2><p id="soz">${S0}</p></div><div class="a"><p id="son" hidden>Fal geleceği bilmez. Beynin rastgele lekelerde tanıdık biçimler arar; buna pareidolia denir.</p><button id="kapa" class="dg" data-ses>Fincanını kapat</button></div></div><small class="et">Telve deseni canlandırmadır.</small>`}],
Y('uyan','Nasıl uyandırıyor?','kopuk','Bir fincan kahvenin üstündeki iri köpükler, çok yakından','','<h2>Nasıl uyandırıyor?</h2><p>Beyninde gün boyunca adenozin denen bir yorgunluk sinyali birikir. Kafein bu sinyalin alıcılarını tıkar. Sinyal gelir ama bir süre duyulmaz.</p>'+B('45 dakika','Kafeinin neredeyse tamamı aşağı yukarı bu sürede kana karışır.')+'<p>Kafein enerji vermez, uykunun yerini de tutmaz.</p>'),
Y('uyku','Uykunu kaçırır mı?','buhar','Pencere önünde buharı tüten beyaz bir kahve fincanı','<h2>Uykunu kaçırır mı?</h2><p>Kaçırabilir. Vücut, kafeinin yarısını ortalama 5 saatte atar. Öğleden sonra içtiğin kahvenin dörtte biri gece yarısından sonra hâlâ kanındadır.</p>','<div class="dk"><div><i></i><b>16.00</b><span>tamamı</span></div><div><i></i><b>21.00</b><span>yarısı</span></div><div><i></i><b>02.00</b><span>dörtte biri</span></div></div><p>Yarılanma süresi kişiden kişiye 1,5 ile 9,5 saat arasında değişir.</p>'),
Y('gunde','Günde kaç fincan?','dort','Üstten görünen dört beyaz fincan kahve','<h2>Günde kaç fincan?</h2><p>Sağlıklı bir yetişkin için günde 400 miligram kafeine kadar güvenli sayılır. Bu, yaklaşık 4 büyük fincan filtre kahve eder.</p>',B('200 miligram','Hamileler için günlük sınır bunun yarısıdır.')+'<p>Çay, kola ve çikolatadaki kafein de bu hesaba girer.</p>'),
Y('meyve','Kahve bir meyvenin tohumu','avuc','Avuç içinde kırmızı kahve meyveleri','','<h2>Kahve bir meyvenin tohumu</h2><p>Kahve ağacının kiraza benzeyen kırmızı meyveleri vardır. Çekirdek dediğimiz şey, bu meyvenin içindeki tohumdur. Her meyvede genellikle iki tane bulunur.</p><p>Bir ağacın bir yıllık ürününden yaklaşık yarım ile bir kilo arasında kavrulmuş kahve çıkar.</p>'),
Y('tane','Bir fincanda kaç tane var?','tane','Beyaz zeminde altmış kahve tanesi ve desenli tabağında bir fincan Türk kahvesi','<h2>Bir fincanda kaç tane var?</h2>'+B('50-70 tane','Bir fincan Türk kahvesi için kabaca bu kadar tane öğütülür. Aşağıda 60 tane var.')+'<p>Taneler kavrulurken yaklaşık 200 derecede çıtlar, çünkü içlerindeki su buhara dönüşür.</p>',''),
Y('kim','Kahveyi kim buldu?','keci','Uzun kulaklı bir keçi doğrudan kameraya bakıyor','','<h2>Kahveyi kim buldu?</h2><p>Bilinmiyor. Efsaneye göre çoban Kaldi, kırmızı meyveleri yiyen keçilerinin yerinde duramadığını gördü. Bu öykü ancak 1671’de yazıya geçti.</p><p>Güvenilir ilk izler 15. yüzyılda Yemen’dedir. Orada insanlar geceleri uyanık kalmak için kahve içerdi.</p>'),
Y('yasak','Kahve neden yasaklandı?','kahvehane','Ortaköy Camisi’nin yanındaki kahvehanede oturan insanlar, yağlıboya tablo','<h2>Kahve neden yasaklandı?</h2><p>İstanbul’un ilk kahvehaneleri 1550’lerde Tahtakale’de açıldı.</p><p>IV. Murad 1633’te kahvehaneleri kapattırdı, kahveyi yasakladı. Asıl hedefin içecek değil, kahvehanelerde toplanan kalabalık olduğu düşünülüyor.</p>','','Ortaköy’de kahvehane, 1846'),
Y('turk','Türk kahvesinin farkı ne?','kum','Kızgın kumda ısınan bakır cezve','','<h2>Türk kahvesinin farkı ne?</h2><p>Çok ince öğütülür, suyla birlikte pişer ve süzülmeden fincana dökülür. Bu yüzden dibinde telve kalır. Fotoğraftaki cezve kızgın kumda ısınıyor.</p>'+B('2013','Türk kahvesi kültürü ve geleneği, UNESCO’nun kültürel miras listesine girdi.')),
Y('soru','Merak edilenler','soru','Kavurma makinesinde dönen kahve taneleri','','<h2>Merak edilenler</h2><div class="kay sss">'+[['Hangisinde daha çok kafein var?','Fincanın boyuna bağlı. 60 mililitre espressoda yaklaşık 80, 200 mililitre filtre kahvede yaklaşık 90 miligram kafein bulunur.'],['Çocuklar içebilir mi?','Kesin bir sınır yok. Avrupa Gıda Güvenliği Otoritesi, kilo başına günde 3 miligram kafeini ölçü alır. Bu, 20 kiloluk bir çocukta 60 miligram eder.'],['Fal geleceği gösterir mi?','Hayır. Telve rastgele akar. Fincana bakıp sohbet etmek ise geleneğin bir parçasıdır.'],['En pahalı kahve hangisi?','Misk kedisinin yiyip çıkardığı tanelerden yapılan kopi luwak en pahalılardan sayılır. Bali’de bu hayvanların kafeslerde kötü koşullarda tutulduğu belgelendi.'],['Kahve bir gün biter mi?','Yabani kahve türlerinin yarısından çoğu tehlikede. Bir modele göre arabicaya uygun alanlar 2050’de yarıdan fazla azalabilir.'],['Arabica ne demek?','En çok yetiştirilen kahve türünün adıdır. Dünya üretiminin yaklaşık yüzde 60’ı arabicadır.']].map(([q,a])=>`<button aria-expanded="false">${q}</button><div><p>${a}</p></div>`).join('')+'</div><button class="i" id="kay">Kaynaklar ve fotoğraflar</button>')
],{k:['Avrupa Gıda Güvenliği Otoritesi (EFSA): kafein, 400 ve 200 miligram sınırları, fincan başına kafein','PubMed ve NCBI Bookshelf: kafeinin beyindeki etkisi, emilimi ve yarılanma süresi','Harvard T.H. Chan Halk Sağlığı Okulu: kafein','TDV İslâm Ansiklopedisi: Kahve ve Kahvehane maddeleri','UNESCO: Türk kahvesi kültürü ve geleneği, 2013','Atlas Obscura: kahve yasakları','Zócalo Public Square: kahvenin Yemen’deki ilk izleri','ABD Ulusal Kahve Birliği (NCA) ve Tasting Table: meyve, tohum ve ağaç başına ürün','Amerikan Kimya Derneği: kavurma','FAO ve Uluslararası Kahve Örgütü: arabicanın payı','Dünya Ekonomik Forumu (Kew araştırması) ve PMC4503344: türlerin geleceği','Mongabay ve Animal Welfare dergisi: Bali’deki misk kedileri','Yemek.com, Gazete Vatan ve CNN Türk: falda kuş, balık, kalp ve yol yorumları'],
n:'Fincan başına 50-70 tane kaba bir hesaptır: Yaklaşık 7 gram kahve ve tane başına 0,13-0,15 gram varsayıldı. Etkileşimdeki dört şekil ve akış izleri bilgisayarla oluşturuldu, telvenin taneleri ve kırık kenarları gerçek bir fincanın fotoğrafından alındı. Fal yorumlarının bilimsel bir temeli yoktur.',
f:['Etkileşim, telve dokusu: shioshvili, “Coffee Cup”, Flickr, CC BY-SA 2.0','Etkileşim, fincan, tabak ve tahta: yucar studios, Unsplash','Kapak: Vincent Yap, Unsplash','Köpük: Nathan Dumlao, Unsplash','Buhar: Inka Kapturewska, Unsplash','Dört fincan: Mockup Graphics ve yucar studios, Unsplash','Kahve meyveleri: George Dagerotip, Unsplash','Taneler: NordWood Themes, yanındaki fincan: yucar studios, Unsplash','Keçi: Marwan Ahmed, Unsplash','Kahvehane: İvan Ayvazovski, Ortaköy Camisi yanında kahvehane, 1846, kamu malı','Cezve: Timothy Dachraoui, Unsplash','Kavurma: Khanh Do, Unsplash'],
fn:'Dört fincan ve altmış tane, gerçek fotoğraflardan çoğaltılıp dizildi. Telve fotoğrafından üretilen doku da CC BY-SA 2.0 ile paylaşılır.'});
let M;
/* yumuşak zemin: yazının gerçek yerini ölçer, fotoğrafı orada sayfa rengine götürür */
const PO='246,248,248',SIS={kapak:['44,22,12',.80,'u',95],uyan:[PO,1,'a',95],uyku:[PO,.86,'u',120],uyku2:['44,26,20',1,'a',70,'uyku'],meyve:['70,12,16',.92,'a',115],kim:[PO,1,'a',105],yasak:[PO,1,'u',90],turk:['58,24,14',.90,'a',150],soru:[PO,1,'a',95]},ZC={};
for(const id in SIS){const c=ZC[id]=document.createElement('canvas');c.className='zm';c.setAttribute('aria-hidden','true');$('#'+(SIS[id][4]||id)+' .yz').before(c)}
const yumus=(a,b,v)=>{v=kis((v-a)/(b-a));return v*v*(3-2*v)};
const sisler=()=>{if(!M||!M.W)return;const k=M.K.getBoundingClientRect(),H=M.H;
  for(const id in SIS){const[r,m,t,f,s]=SIS[id],c=ZC[id],h=c.height=240,x=(c.width=4,c.getContext('2d')),d=x.createImageData(4,h),q=r.split(',').map(Number),e=$('#'+(s||id)+(t==='u'?' .u':' .a')).getBoundingClientRect(),g=$('#'+(s||id)+' .f').getBoundingClientRect(),gb=g.bottom-k.top,gt=g.top-k.top,y0=gb<H-1?Math.min(e.top-k.top,gb-10):e.top-k.top,y1=gt>1?Math.max(e.bottom-k.top,gt+10):e.bottom-k.top;
    for(let j=0;j<h;j++){const Y=(j+.5)/h*H,u=t==='u'?Y-y1+4:y0+4-Y,a=m*(1-yumus(0,f,u));for(let i=0;i<4;i++){const n=(j*4+i)*4;d.data[n]=q[0];d.data[n+1]=q[1];d.data[n+2]=q[2];d.data[n+3]=a*255}}x.putImageData(d,0,0)}};
/* ---- fal */
const YOR={kus:['Kuş','Kuş, falda iyi haber diye yorumlanır.'],balik:['Balık','Balık, falda kısmet ve bereket diye yorumlanır.'],kalp:['Kalp','Kalp, falda aşk ve sevgi diye yorumlanır.'],yol:['Yol','Yol, falda yolculuk ya da önemli bir karar diye yorumlanır.']};
const fc=new Fincan($('#sahne')),glv=!!fc.g,cs=$('#sahne'),ck=$('#isik'),kapa=$('#kapa');if(!glv)cs.hidden=ck.hidden=true;
const TB=.14,YH=FH+TB,Q0=[0,0,0,1],QX=Dq.eks(1,0,0,Math.PI),QY=Dq.eks(0,1,0,Math.PI),eg=(a,b,z)=>{const t=kis((z-a)/(b-a));return t<.5?4*t*t*t:1-(2-2*t)**3/2},ys=(a,b,z)=>{const t=kis((z-a)/(b-a));return t*t*(3-2*t)};
const Fal={ev:0,z:0,olcek:1.75,ya:0,yn:0,hiz:0,kirli:1,bul:null,bz:0,ip:0,bek:0,
  yaz(b,s,son){const h=$('#fb');h.hidden=!b;if(b)dal(h,b);dal($('#soz'),s);$('#son').hidden=!son},
  dug(t,g){kapa.classList.toggle('yok',!g);kapa.disabled=!g;if(t)kapa.textContent=t},
  sif(e){M.K.classList.toggle('ic',e)},
  /* ilk görünen şekil bir öncekinden farklı olsun */
  sirala(){const a=['kus','balik','kalp','yol'];for(let i=3;i;i--){const j=R()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}if(a[0]===this.ilk)a.push(a.shift());this.ilk=a[0];return a},
  kur(){this.is=Telve.dose(this.sirala());this.haz=0},
  calis(ms){if(!this.is)return;const t=performance.now();while(performance.now()-t<ms)if(this.is.next().done){this.is=null;this.haz=1;return}},
  /* sıradaki desen hazırsa öne al; değilse bitir */
  al(){this.calis(1e5);Telve.gec();fc.yaz();fc.don=Telve.bicim[0].cx/Telve.W;this.haz=this.bek=0;this.kz=1},
  kapat(){if(this.ev===1)return;this.bul=null;this.bz=0;this.hed=null;this.hiz=0;fc.odak=0;this.dug('',0);
    if(!glv){$('#yedek').classList.add('ac');this.oku();return}
    if(!this.is&&!this.haz)this.kur();if(sakin){fc.tz=99;this.al();this.oku();return}
    this.ev=1;this.z=this.kz=this.ac=0;fc.tz=-3;this.kirli=1;fc.d.forEach(d=>d.k=0);this.sif(0);this.yaz('','Kahve içildi, telve dipte kaldı. Şimdi tabak fincanın üstüne kapanıyor.');Ses.vur(420,.6,.05,.55,'bandpass',.1,240)},
  oku(){this.ev=2;this.z=0;this.sif(1);this.yaz('Ne görüyorsun?',glv?'Fincanı yana çevir, bir şekle benzettiğin yere dokun.':'Telvede bir kuş saklı. Bulunca ona dokun.');this.dug('Yeni fincan',glv);this.kirli=1;this.ip=0},
  goster(b){if(this.bul===b)return;this.bul=b;this.bz=0;this.kirli=1;const[a,y]=YOR[b.ad];this.yaz(a,y,1);Ses.ton(660,.035,.5,'sine',0,880);Ses.ton(990,.02,.7,'sine',.12);if(glv){let d=b.cx/Telve.W-fc.don;d-=Math.round(d);this.hed=fc.don+d;this.hiz=0}},
  sahne(){const z=this.z,TP=fc.cam([0,0,0]);
    if(this.ev===0)return{foto:1,pr:fc.pr0(),fq:Q0,fp:TP,gol:[fc.cx+4,fc.cy+7,fc.r,.5,.14,.34]};
    if(this.ev===2)return{pr:fc.pr1,fq:fc.q1,fp:fc.p1,bl:1,kur:0,ko:0};
    /* kapanış: kahve biter, tabak yana kayar, ters dönüp fincanın üstüne kapanır */
    const ko=1-eg(.12,1.0,z),yan=eg(.95,1.5,z)*(1-eg(1.62,2.25,z)),yk=ys(1.4,1.7,z)*(1-ys(2.05,2.45,z)),ta=eg(1.4,2.15,z),al=1-ys(1.0,1.45,z);
    if(z<2.45){const tz=z<1.45?0:YH+yk*1.5,k=1-ys(.95,1.3,z);return{foto:1-ys(0,.28,z),pr:fc.pr0(),fq:Q0,fp:fc.cam([0,0,ZS*al]),tq:ta>0?Dq.eks(0,1,0,Math.PI*ta):Q0,tp:fc.cam([yan*4.0,yan*.5,tz]),ko:ko>.02?ko:0,so:k,gol:[fc.cx+4+yan*3.6*fc.u,fc.cy+7,fc.r*(1+.05*yan),.5-.12*yan,.14+.16*yan,.34*k]}}
    /* ters çevirme */
    const c=YH/2,te=eg(2.55,3.35,z),kal=Math.sin(Math.PI*ys(2.5,3.42,z)),oz=z>3.4?.05*Math.exp(-(z-3.4)*7)*Math.sin((z-3.4)*34):0,q=Dq.eks(1,0,0,Math.PI*te+oz),m=Dq.mat(q),ek=v=>{const a=Dq.uy(m,[0,0,v]);return[a[0],a[1],c+kal*2.3+a[2]]};
    const D={pr:fc.pr0(),fq:q,fp:fc.cam(ek(-c)),tq:Dq.carp(q,QY),tp:fc.cam(ek(YH-c)),so:ys(3.1,3.4,z),gol:[fc.cx+4+kal*16,fc.cy+7+kal*20,fc.r*(1-.06*kal),.5*(1-.45*kal),.14+.3*kal,.34*(1-kal)]};
    if(!this.ac)return D;
    /* açılış: fincan kalkar, ağzı bize döner, içine yaklaşırız */
    const a=this.az,t=eg(.15,1.55,a),k=ys(0,.5,a),p0=[D.fp[0],D.fp[1],D.fp[2]+k*1.6],e0=fc.pr0(),e1=fc.pr1,b=ys(.35,1.3,a);
    D.fq=Dq.ara(QX,fc.q1,t);D.fp=p0.map((v,i)=>lerp(v,fc.p1[i],t));D.pr=e0.map((v,i)=>i<2?v*Math.pow(e1[i]/v,t):lerp(v,e1[i],t));D.bl=b;D.so=1-k;D.gz=1;D.kur=1-ys(4.2,7.4,a);D.gol[3]*=1-b;D.gol[5]*=1-k;
    D.tp=b>=1?null:[D.tp[0],D.tp[1]-b*7,D.tp[2]-b*3];return D},
  adim(dt){const z0=this.z;
    if(this.ev===1){this.z+=dt;const z=this.z,g=k=>z0<k&&z>=k;
      if(g(2.40)){Ses.ton(2350,.03,.22,'sine');Ses.ton(3720,.018,.3,'sine',.004);Ses.vur(2600,3,.03,.05)}
      if(g(3.36)){Ses.ton(1720,.035,.25,'sine');Ses.ton(2910,.02,.34,'sine',.004);Ses.vur(900,1.2,.05,.09)}
      if(g(3.05))this.yaz('','Fincan kapandı. Telve duvardan aşağı süzülüyor.');
      if(!this.haz)this.calis(z>3.55&&!this.ac?12:3);if(z>3.6&&!this.kz&&this.haz)this.al();
      if(!this.ac&&this.kz&&z>4.8){this.ac=1;this.az=0;this.yaz('','Fincan açıldı. Telve yavaşça akıp kuruyor.');fc.d.forEach((d,i)=>Object.assign(d,{x:fc.don+(i/7-.5)*.27+(R()-.5)*.03,y:.10+R()*.1,g:.016+R()*.014,k:i<6?1:0,h:.05+R()*.09,f:R()*9,b:.62+R()*.3}));Ses.ton(2350,.02,.2,'sine');Ses.ton(3510,.012,.26,'sine',.004)}
      if(this.ac){this.az+=dt;const a=this.az;fc.tz=-.15+7.9*ys(.9,7.2,a);if(a>1.12)this.sif(1);
        fc.d.forEach(d=>{if(!d.k)return;const h=Math.sin(a*2.3+d.f)+.6*Math.sin(a*5.1+d.f*2);if(a>1)d.y=Math.min(d.b,d.y+dt*d.h*(h>.1?2.1:.12));if(a>4.6)d.k=Math.max(.0001,1-(a-4.6)/2)});
        if(a>7.3){fc.tz=99;fc.d.forEach(d=>d.k=0);this.oku()}}
      this.kirli=1}
    else if(glv&&Telve.E&&!this.haz&&!this.tut&&this.hed==null&&Math.abs(this.hiz)<.01&&(this.bek+=dt)>1.6){/* boş dururken bir sonraki fincanı hazırla */if(!this.is)this.kur();else this.calis(5)}
    if(this.ev===2&&glv){this.z+=dt;
      if(this.hed!=null){const d=this.hed-fc.don;fc.don+=d*(1-Math.exp(-dt*5));this.kirli=1;if(sakin||Math.abs(d)<.0004){fc.don=this.hed;this.hed=null}}
      else if(!this.tut&&Math.abs(this.hiz)>.004){fc.don+=this.hiz*dt;this.hiz*=Math.exp(-dt*3.2);this.kirli=1}
      let o;if(this.bul){this.bz+=dt;fc.oku=this.bul.cx/Telve.W;o=sakin?.42:.42*ys(.1,.9,this.bz)}
      else{/* bekleyene ipucu: en yakın şekil hafifçe belirir */this.ip+=dt;const t=this.ip%6.5;o=sakin?0:.5*ys(4,4.7,t)*(1-ys(5.3,6.2,t));if(t<4.1)fc.oku=this.yakin().cx/Telve.W}
      if(Math.abs(o-fc.odak)>.002){fc.odak=o;this.kirli=1}}},
  yakin(){let e=9,s=null;for(const b of Telve.bicim){let d=b.cx/Telve.W-fc.don;d=Math.abs(d-Math.round(d));if(d<e){e=d;s=b}}return s},
  cokgen(b){return b.P.map(p=>fc.ekran(p[0]+b.cx,p[1]+b.cy))},
  /* bulunan şeklin kenarında gezen ince ışık */
  isikCiz(){const x=this.ix;if(!x)return;x.clearRect(0,0,M.W,M.H);const b=this.bul;if(!b||this.ev!==2)return;const P=this.cokgen(b),n=P.length;if(P.some(p=>!p))return;const q=sakin?1:ys(.15,1.75,this.bz),k=Math.max(2,Math.round(q*n)),yol=(a,b)=>{x.beginPath();for(let i=a;i<=b;i++){const p=P[i%n];x[i===a?'moveTo':'lineTo'](p[0],p[1])}};x.lineJoin=x.lineCap='round';
    yol(0,k);x.shadowColor='#ffe9c9';x.shadowBlur=14;x.strokeStyle='#fff3dfcc';x.lineWidth=2.2;x.stroke();x.shadowBlur=0;
    if(q<1){yol(Math.max(0,k-16),k);x.shadowColor='#fff';x.shadowBlur=22;x.strokeStyle='#fff';x.lineWidth=4;x.stroke();x.shadowBlur=0}},
  ciz(z){if(!glv||!fc.ag()||!fc.tl)return;if(this.kirli){const d=this.sahne();d.t=z;fc.ciz(d);this.kirli=0}this.isikCiz()},
  boyut(){if(!M||!glv)return;tuval(cs,M,this.olcek);fc.olc(M.W,M.H);fc.m1=null;const o=Math.min(devicePixelRatio||1,2);ck.width=M.W*o;ck.height=M.H*o;this.ix=ck.getContext('2d');this.ix.setTransform(o,0,0,o,0,0);this.kirli=1;this.ciz(0)},
  bas(x,y){if(this.ev===0){this.kapat();return}if(this.ev!==2)return;if(!glv){this.goster({ad:'kus'});return}
    let s=null,e=1e9;for(const b of Telve.bicim){const P=this.cokgen(b);if(P.some(p=>!p))continue;let ic=0,m=1e9;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],c=P[j];if((a[1]>y)!==(c[1]>y)&&x<(c[0]-a[0])*(y-a[1])/(c[1]-a[1])+a[0])ic^=1;m=Math.min(m,Math.hypot(a[0]-x,a[1]-y))}if(ic)m=0;if(m<e){e=m;s=b}}
    if(s&&e<26)this.goster(s);else if(!this.bul){this.ip=3.9;dal($('#soz'),'Burada bir şekil yok. Parlayan yere bak ya da fincanı çevir.')}}};
kapa.addEventListener('click',()=>Fal.kapat());
{const c=glv?cs:$('#yedek');let p=null;c.style.touchAction='none';c.dataset.tut='yan';
 c.addEventListener('pointerdown',e=>{if(!e.isPrimary)return;p={x:e.clientX,y:e.clientY,d:fc.don,t:performance.now(),l:e.clientX,k:0};Fal.hiz=0;if(Fal.ev===2&&glv){const b=fc.don*Telve.W,a=fc.ekran(b,Telve.H*.45),q=fc.ekran(b+60,Telve.H*.45);p.o=60/Telve.W/((q[0]-a[0])||1)}});
 c.addEventListener('pointermove',e=>{if(!p)return;const x=e.clientX-p.x,y=e.clientY-p.y;if(!p.k&&Math.hypot(x,y)>8){p.k=Math.abs(x)>Math.abs(y)?1:2;if(p.k===1)try{c.setPointerCapture(e.pointerId)}catch(_){}}
  if(p.k===1&&p.o){Fal.tut=1;Fal.hed=null;fc.don=p.d-x*p.o;const n=performance.now(),d=Math.max(8,n-p.t);Fal.hiz=lerp(Fal.hiz,-(e.clientX-p.l)*p.o/d*1000,.5);p.t=n;p.l=e.clientX;Fal.kirli=1}});
 const son=e=>{if(!p)return;const q=p;p=null;Fal.tut=0;Fal.hiz=sakin||performance.now()-q.t>90?0:kis(Fal.hiz,-1.2,1.2);if(!q.k&&e.type==='pointerup'){const r=c.getBoundingClientRect();Fal.bas(e.clientX-r.left,e.clientY-r.top)}};c.addEventListener('pointerup',son);c.addEventListener('pointercancel',son)}
/* ---- geçiş: süt köpüğü kahvenin üstüne aşağıdan yukarı katmanlı bir yaprak çizer, beyaz katmanlar genişler ve yeni sayfa olur */
let krm=null,krd=null;GL.yuk('kahve/fincan.avif').then(i=>krm=i,()=>{});
const gecis=GecGL(`uniform sampler2D kf;uniform float kv;
/* mikro köpük: seyrek, iğne ucu kadar kabarcıklar */float kab(vec2 q){vec2 i=floor(q),f=fract(q)-.5;float a=h1(i),b=h1(i+31.),d=length(f-vec2(b-.5,h1(i+57.)-.5)*.5),r=.10+.17*b*b;return step(.70,a)*(smoothstep(r+.13,r,d)*.55-smoothstep(r,r*.35,d)*.85);}
void main(){float yy=y>0.?1.-v.y:v.y,X=(v.x-.5)*en.x/en.y;vec2 q=vec2(X,yy);float px=1.5/en.y,ac=smoothstep(.44,.90,p),on=1.30*smoothstep(0.,.56,p)-.02;
  /* süt yüzerken çizgiler hafifçe salınır */float n1=gur(q*4.6+3.)-.5,n2=gur(q*12.+9.)-.5,n3=gur(q*46.)-.5,sal=1.-.6*ac,xs=X+(.007*sin(yy*8.+.8)+.016*n1)*sal,ax=abs(xs);
  /* yaprağın dış çizgisi: altta dolgun, tepede kalp gibi toplanır */float s=clamp((yy-.10+.27*ac)/(.80+.54*ac),0.,1.),yb=sqrt(max(0.,1.-pow(abs(s-.36)/(s<.36?.36:.64),s<.36?2.1:1.75))),gen=.222*yb*(1.+2.8*ac+6.*ac*ac),k=clamp(ax/max(gen,.012),0.,1.5);
  /* katmanlar: ortadan çekilen çizgi her katı aşağı sürükler; uçlar incelip aşağı kıvrılır */float n=11.5,f=n*(yy-.088*(1.-exp(-ax*19.))+.070*k*k*k+(.034*n1+.019*n2)*sal)+.27*sign(xs)*smoothstep(0.,.055,ax),id=floor(f),y1=fract(f)-.5,r=abs(y1)*2.;
  float hh=h1(vec2(id,xs<0.?3.:7.)),kk=k*(1.+.20*hh),uc=(1.-.34*smoothstep(.25,1.,kk))*sqrt(max(0.,1.-pow(smoothstep(.79,1.,kk),2.2)))*smoothstep(.015,.075,s);
  float dol=mix(.76*mix(.55,1.,smoothstep(0.,.05,ax))*(.88+.24*h1(vec2(id,5.))),1.35,smoothstep(.42,.84,p-.08*yy))*mix(uc,1.,smoothstep(.50,.80,p));
  /* kenara uzaklık (ekran boyuna göre) */float g=max(length(vec2(dFdx(f),dFdy(f)))/max(abs(dFdy(yy)),1e-6),.5),sd=(dol-r)/(2.*g)-.020*smoothstep(.40,0.,uc)*(1.-smoothstep(.50,.80,p));
  /* yukarıdan aşağı çekilen sap */float ip=smoothstep(.34,.52,p),in1=.0062*(1.+.6*smoothstep(.2,.05,yy))*smoothstep(.030,.075,yy)*(1.-ac),sap=min(in1-ax,min(yy-.90+.86*ip,.90-yy)*.3);if(p>.34)sd=max(sd,sap);
  sd=min(sd,min(gen-ax,(on-yy-.06*k*k)*.6));sd+=(.0040*n3+.0034*(gur(vec2(f*7.+n2*4.,ax*26.))-.5))*(1.-smoothstep(.55,.85,p));
  float kat=smoothstep(-.0030,.0042,sd),zarf=(1.-smoothstep(.75,1.25,k))*smoothstep(0.,.45,yb)*smoothstep(0.,.08,on-yy);
  /* eski sayfa kahveye döner: gerçek kahve fotoğrafı */vec3 es=texture(a,v).rgb;float gg=gur(v*en/en.y*vec2(9.,16.)),h=gur(v*en/en.y*120.);vec3 kr=mix(vec3(.36,.16,.06),vec3(.56,.29,.12),.3+.5*gg+.16*(h-.5));if(kv>.5)kr=texture(kf,vec2(.4541,.417)+vec2(X,v.y-.5)*.37).rgb*1.12;
  float kh=smoothstep(0.,.24,p),dy=length(vec2(X,(yy-.45)*.62));kr*=1.-.30*smoothstep(.25,.75,dy);
  /* sütün kıyısında kahve açılır, süt kahveye çalar */vec3 krm=vec3(.80,.545,.315);kr=mix(kr,kr*.86,zarf*(1.-ac));kr=mix(kr,mix(kr*1.25,krm,.62),smoothstep(-.017,-.001,sd)*(.55+.45*gg)*(1.-.5*ac));vec3 c=mix(es,kr,kh*smoothstep(1.1,0.,dy-kh*1.6));
  float ic=smoothstep(-.001,.0125+.004*n2,sd),tel=smoothstep(.56,.86,gur(vec2(f*17.+n2*5.,ax*8.+id*3.7)))*(1.-smoothstep(.5,.8,p)),dn=gur(q*3.1+5.)-.5,ko=gur(q*170.)-.5,kb=kab(q*118.)+.6*kab(q*203.+11.);
  vec3 st=mix(krm*1.06,vec3(.985,.957,.905),ic);st=mix(st,vec3(.90,.735,.535),tel*.42*ic);st*=1.+.045*dn+.030*ko-.085*kb*ic+.030*clamp(y1*2.6,-1.,1.)*(1.-ac);
  c=mix(c,st,kat);float al=1.-kat*smoothstep(.72+.10*yy,.87+.10*yy,p);al*=1.-smoothstep(.93,1.,p);o=vec4(c*al,al);}`,1100,()=>{Ses.vur(1500,.5,.03,.75,'bandpass',0,620)},
 (g,u)=>{if(krm&&(!krd||krd.g!==g))krd={g,t:GL.doku(g,krm)};g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,krd?krd.t:null);u.kf&&g.uniform1i(u.kf,1);u.kv&&g.uniform1f(u.kv,krd?1:0);g.activeTexture(g.TEXTURE0)});
const sn={kapak:{async yukle(){await 0;while(!M)await bekle(5)}},
 fal:{oyun:1,async yukle(){if(glv){try{await fc.yukle()}catch(e){}Fal.boyut()}},gir(){Fal.boyut();Fal.ip=0;if(Fal.ev===0)Fal.dug('Fincanını kapat',1)},cik(){},boyut(){Fal.boyut()},
  tus(e){if(Fal.ev!==2||!glv)return false;const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return false;const c=Telve.bicim.map(b=>{let q=(b.cx/Telve.W-fc.don)*d;q-=Math.floor(q);return[q<.02?q+1:q,b]}).sort((a,b)=>a[0]-b[0])[0];Fal.goster(c[1]);Fal.hed=fc.don+c[0]*d;return true},
  her(z,dt){dt=Math.min(dt||0,.05);Fal.adim(dt);const k=Fal.kirli;Fal.ciz(z);
   /* yavaş telefonda çözünürlük düşer */if(glv&&dt>0&&k&&Fal.ev&&z>.4&&!Fal.is){Fal.yn++;Fal.ya+=dt;if(Fal.yn>=36){const o=Fal.ya/Fal.yn;Fal.yn=Fal.ya=0;if(o>.029&&Fal.olcek>.9){Fal.olcek*=.8;tuval(cs,M,Fal.olcek);Fal.kirli=1}}}}}};
new Motor({sn,gec:gecis,boyut(){sisler()},async on(){window.M=M=this;kaynakBagla(this);await Promise.race([Promise.all(['400 40px Telve','500 18px Afacad','700 18px Afacad'].map(f=>document.fonts.load(f,'Şğıİ'))),bekle(2500)]).catch(()=>{});sisler();document.fonts.addEventListener?.('loadingdone',sisler);Fal.boyut()}});
