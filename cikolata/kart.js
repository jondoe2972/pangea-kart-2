'use strict';
/* Çikolata ve Kakao */
const B=(r,m)=>`<div class="b"><b>${r}</b><p>${m}</p></div>`;
const Y=(id,ad,f,alt,u,a,et='',ic='')=>[id,ad,{ek:'bel',html:`${ic}<img class="f" ${id==='kapak'?'src':'data-src'}="cikolata/${f}.webp" alt="${alt}"><div class="yz"><div class="u">${u}</div><div class="a">${a}</div></div>${et?`<small class="et">${et}</small>`:''}`}];
const H0='Parmağınla erit',S0='Çikolata yaklaşık 34 derecede erir. Parmağını tabletin üstünde gezdir.';
Kur('cikolata','M5 4h14v16H5zM12 4v16M5 9.3h14M5 14.6h14',[
Y('kapak','Çikolata ve Kakao','kapak','Üst üste dizilmiş dolgulu çikolatalardan aşağı akan parlak, koyu çikolata','<h1><span>Çikolata</span><span><small>ve</small> Kakao</span></h1>','<p class="yan">Oda sıcaklığında katıdır, ağzında erir. Kakao tohumu eskiden para yerine geçerdi.</p>'),
['erit',H0,{ek:'bel',html:`<canvas id="sahne" data-tut role="img" aria-label="Bitter çikolata tableti. Parmağın değdiği yer erir, aşağı akar, soğuyunca beyazlaşır."></canvas><img id="yedek" alt="Bitter çikolata tableti" data-src="cikolata/tablet.webp"><div class="yz"><div class="u" aria-live="polite"><h2 id="eb">${H0}</h2><p id="es">${S0}</p></div></div><button id="bas" class="dg yok" data-ses disabled>Yeni tablet</button><small class="et">Canlandırma. Beyazlaşma gerçekte günler, haftalar sürer.</small>`}],
Y('neden','Neden ağızda erir?','neden','Bakır kaptan kekin üstüne ince bir ip gibi akan erimiş çikolata','<div class="ak"><h2>Neden ağızda erir?</h2><p>Kakao yağı yaklaşık 34 derecede erir. Ağzının içi yaklaşık 37 derecedir. Çikolata bu yüzden dilinin üstünde sıvılaşır.</p>'+B('Neden çıt diye kırılır?','Kakao yağı altı farklı kristal biçiminde donabilir. Yalnız biri hem parlak durur hem çıtlar. Çikolata, ölçülü ısıtılıp soğutularak bu biçime sokulur.')+'</div>',''),
Y('meyve','Bir meyvenin içinden çıkar','meyve','Elde tutulan yarım kakao meyvesi, içinden beyaz etli tohum salkımı çıkıyor','','<div class="ak"><h2>Bir meyvenin içinden çıkar</h2><p>Kakao meyvesi doğrudan ağacın gövdesinde büyür. İçindeki tohumları tatlı, beyaz bir et sarar.</p>'+B('20-60 tohum','Bir meyvede bu kadar tohum bulunur. Tohumlar mayalanır, kurutulur, kavrulur ve ezilir. Çikolatanın tadı bu işler sırasında oluşur.')+'</div>'),
Y('icilir','Eskiden içilirdi','dokuyor','16. yüzyıldan bir çizim: ayakta duran kadın, kakao içeceğini yüksekten yerdeki kaba döküyor','<h2>Eskiden içilirdi</h2><p>Mayalar ve Aztekler çikolatayı yemez, içerdi. İçecek acıydı. İçine bazen acı biber katılırdı.</p>',B('Neden yüksekten döküyor?','En sevilen yanı köpüğüydü. Yüksekten dökünce köpürürdü.')+B('5300 yıl','Kakaonun bilinen en eski izi yaklaşık bu yaşta ve Ekvador’da bulundu.'),'Codex Tudela, 16. yüzyıl'),
Y('hindi','Bir hindi kaç kakao ederdi?','hindi','Çimlerin üstünde yürüyen dişi bir hindi','<div class="ak"><h2>Bir hindi kaç kakao ederdi?</h2><p>Kakao tohumu Aztek pazarlarında paraydı. Meksika’daki Tlaxcala’nın 1545 tarihli fiyat listesinde iyi bir dişi hindi 100 tohumdu.</p><div class="fiy"><div><b>3 tohum</b><p>Bir hindi yumurtası</p></div><div><b>1 tohum</b><p>Büyük bir domates</p></div></div></div>','','','<div class="dev" aria-hidden="true">100</div>'),
Y('tablet','Tablet ne zaman çıktı?','yigin','Üst üste duran çikolata tabletleri ve kavrulmuş kakao tohumları','','<h2>Tablet ne zaman çıktı?</h2>'+B('1847','İngiltere’de Fry firması kakao, şeker ve kakao yağını karıştırıp kalıba döktü. Bu, ilk çikolata tabletlerinden biri sayılır.')+B('Yaklaşık 1875','İsviçreli Daniel Peter karışıma süt ekledi. Sütlü çikolata böyle doğdu.')),
Y('beyaz','Beyaz çikolata çikolata mı?','beyaz','Üst üste dizilmiş beyaz çikolata parçaları ve bademler','<h2>Beyaz çikolata çikolata mı?</h2><p>Yarı yarıya. İçinde kakaonun kahverengi bölümü yoktur, yalnız yağı vardır. Kakao yağı süt ve şekerle karıştırılır.</p>'+B('En az yüzde 20','Türkiye’de bir ürüne beyaz çikolata denmesi için içinde en az bu kadar kakao yağı bulunmalıdır.'),''),
Y('kopek','Köpeklere neden zehir?','kopek','Burnunu yalayan kahverengi bir köpek','','<div class="ak"><h2>Köpeklere neden zehir?</h2><p>Çikolatada teobromin adlı bir madde var. İnsan onu çabuk atar, köpek ise çok yavaş.</p>'+B('17,5 saat','Köpeğin vücudu teobrominin yarısını ancak bu sürede atar. Koyu çikolata daha tehlikelidir.')+'<p>Köpeğin çikolata yediyse belirti bekleme, hemen veterineri ara.</p></div>'),
Y('agac','Kakaoyu kim topluyor?','agac','Gövdesinden kırmızı kakao meyveleri sarkan ağaçlar','<div class="ak"><h2>Kakaoyu kim topluyor?</h2><p>Dünya kakaosunun yaklaşık yarısı iki ülkeden gelir: Fildişi Sahili ve Gana.</p>'+B('1,56 milyon çocuk','2018-19’da bu iki ülkede kakao işinde çalıştığı hesaplanan çocuk sayısı. Çoğunun işi tehlikeliydi.')+B('20-30 meyve','Bir ağacın yıllık ürünü budur. Bundan kabaca 12 tablet çikolata çıkar.')+'</div>',''),
Y('soru','Merak edilenler','kutu','Kutusunda dizili dolgulu çikolatalar','','<h2>Merak edilenler</h2><div class="kay sss">'+[['Yüzde 70 ne demek?','Çikolatanın yüzde 70’i kakao tohumundan gelir. Kalanın çoğu şekerdir. Yüzde büyüdükçe tat acılaşır.'],['Çikolatada kafein var mı?','Var. 100 gram koyu çikolatada yaklaşık 80 miligram kafein bulunur. Bu, kabaca bir fincan filtre kahve kadardır.'],['Sivilce yapar mı?','Kesin olarak bilinmiyor. Araştırmalar küçük ve sonuçları birbirini tutmuyor.'],['Buzdolabına konur mu?','Serin ve kuru bir dolap daha iyidir. Buzdolabının nemi, çikolatanın üstünde beyaz şeker izleri bırakabilir.'],['Kakao Afrika’dan mı çıktı?','Hayır. Kakaonun anayurdu Güney Amerika’dır. Bugün ise çoğu Batı Afrika’da yetişir.'],['Sahte kakao var mıydı?','Olduğu anlatılır. Bazı satıcılar boş kakao kabuklarını doldurup gerçek tohum gibi verirmiş.']].map(([q,a])=>`<button aria-expanded="false">${q}</button><div><p>${a}</p></div>`).join('')+'</div><button class="i" id="kay">Kaynaklar ve fotoğraflar</button>')
],{k:['Nature Communications 12, 5018 (2021) ve Imperial College London: kakao yağının altı kristal biçimi ve erime sıcaklıkları','ABD Kongre Kütüphanesi: Çikolata neden elde erir?','Kanada Gıda Denetim Kurumu ve Live Science: çikolatanın beyazlaşması','Kaliforniya Üniversitesi Berkeley Botanik Bahçesi, Rainforest Alliance ve Cocoa Life: ağaç, meyve ve tohum','Cornell Üniversitesi Kütüphanesi: Tlaxcala fiyat listesi, mayalama ve kavurma','Penn Museum ve World History Encyclopedia: Maya ve Aztek içeceği','PubMed 30374172 ve Science News: Ekvador’daki en eski kakao izi','History.com, Alimentarium: Fry 1847, Daniel Peter 1875','Türk Gıda Kodeksi, Tebliğ 2017/29: beyaz çikolata tanımı','Merck Veteriner El Kitabı: köpeklerde çikolata zehirlenmesi','Uluslararası Kakao Örgütü (ICCO): 2024-25 üretimi','NORC, Chicago Üniversitesi, 2020 ve ABD Çalışma Bakanlığı: kakaoda çocuk işçiliği','ABD Tarım Bakanlığı verisi: koyu çikolatadaki kafein','MoneyMuseum: sahte kakao parası'],
n:'Ağaç başına 12 tablet kendi hesabımızdır: 25 meyve, meyvede 35 tohum, 80 gramlık tablete yaklaşık 70 tohum varsayıldı. Fildişi Sahili ve Gana’nın payı kaynağa göre yüzde 49 ile 60 arasında değişir. “İlk tablet” unvanı tartışmalıdır. Etkileşimde tablet gerçek bir fotoğraftır, eriyen çikolatanın akışı bilgisayarla hesaplanır.',
f:['Kapak, tabletler, erimiş çikolata, beyaz çikolata (Elistel O.), köpek ve çikolata kutusu: Unsplash, Unsplash lisansı (photo-1553452118, 1623660053975, 1614088685112, 1541783245831, 1548907040, 1518717758536, 1481391319762)','Kesilmiş kakao meyvesi: jbdodane, Flickr, CC BY 2.0','Kırmızı kakao meyveleri: Scot Nelson, Flickr, CC BY-SA 2.0','Dişi hindi: Manjith Kainickara, Flickr, CC BY 2.0','Kakao döken kadın: Codex Tudela, 16. yüzyıl, kamu malı (Wikimedia Commons)'],
fn:'Kapakta ve tablet sayfasında fotoğrafların zemini sarıya boyandı. Codex Tudela çiziminin kâğıdı silindi. Hindinin başı fotoğraftan kesilip sayının önüne getirildi. CC BY-SA 2.0 fotoğrafın bu karttaki hâli de aynı lisansla paylaşılır.'});
let M;
/* yumuşak zemin: yazının gerçek yerini ölçer, fotoğrafı orada sayfanın rengine götürür */
const SIS={neden:['43,33,31',.93,'u',90],meyve:['59,11,30',1,'a',105],tablet:['246,194,0',1,'a',70],beyaz:['233,230,223',1,'u',110],kopek:['36,27,22',1,'a',130],agac:['44,15,12',1,'u',120]},ZC={};
for(const id in SIS){const c=ZC[id]=document.createElement('canvas');c.className='zm';c.setAttribute('aria-hidden','true');$('#'+(SIS[id][4]||id)+' .yz').before(c)}
const yumus=(a,b,v)=>{v=kis((v-a)/(b-a));return v*v*(3-2*v)};
const yerles=()=>{if(!M||!M.W)return;const k=M.K.getBoundingClientRect(),H=M.H,ust=q=>$(q).getBoundingClientRect();
  for(const id in SIS){const[r,m,t,f,s]=SIS[id],c=ZC[id],h=c.height=240,x=(c.width=4,c.getContext('2d')),d=x.createImageData(4,h),q=r.split(',').map(Number),e=ust('#'+(s||id)+(t==='u'?' .u':' .a')),g=ust('#'+(s||id)+' .f'),gb=g.bottom-k.top,gt=g.top-k.top,y0=gb<H-1?Math.min(e.top-k.top,gb-10):e.top-k.top,y1=gt>1?Math.max(e.bottom-k.top,gt+10):e.bottom-k.top;
    for(let j=0;j<h;j++){const Y=(j+.5)/h*H,u=t==='u'?Y-y1+4:y0+4-Y,a=m*(1-yumus(0,f,u));for(let i=0;i<4;i++){const n=(j*4+i)*4;d.data[n]=q[0];d.data[n+1]=q[1];d.data[n+2]=q[2];d.data[n+3]=a*255}}x.putImageData(d,0,0)}
  /* kapak: yazı, kulenin sağındaki boşluğa oturur (fotoğraf 1200x2640, alttan hizalı) */
  const kp=Math.max(M.W/1200,H/2640)*2640;$('#kapak').style.setProperty('--ky',Math.round(H-kp*(H<620?.588:.583))+'px');
  /* hindi: 100, fotoğrafın üst kenarına oturur, baş sayının önüne geçer */
  const hf=ust('#hindi .f'),dv=$('#hindi .dev'),hy=hf.top-k.top+hf.height*.27-dv.offsetHeight*.94;$('#hindi').style.setProperty('--hy',Math.round(hy)+'px')};
/* ---- parmağınla erit */
const cs=$('#sahne'),er=new Erit(cs),glv=!!er.g,bas=$('#bas'),SARI=[246,194,0];if(!glv){/* WebGL yoksa: aynı bilgi, gerçek erimiş çikolata fotoğrafıyla */cs.hidden=true;const y=$('#yedek');y.dataset.src='cikolata/kapak.webp';y.alt='Çikolataların üstünden akan erimiş, parlak çikolata';$('#eb').textContent='Nasıl erir?';$('#es').textContent='Yaklaşık 34 derecede erir, parlar ve akar. Yavaş soğursa üstü beyazlar, ama bozulmaz.';$('#erit .et').textContent='Fotoğraf'}
const Er={ev:0,is:22,dok:0,topl:0,bos:0,so:1,olcek:2,kirli:1,uyku:0,ya:0,yn:0,
  yaz(h,s){dal($('#eb'),h);dal($('#es'),s)},
  dug(g){bas.classList.toggle('yok',!g);bas.disabled=!g},
  yer(){const W=M.W,H=M.H,k=M.K.getBoundingClientRect(),y=$('#erit .u').getBoundingClientRect().bottom-k.top+(H<620?12:18),alt=H<620?112:H<800?128:170,w=Math.min(W-44,(H-y-alt)*960/1209),h=w*1209/960;return[(W-w)/2,y,w,h]},
  boyut(){if(!M)return;const t=this.yer();if(!glv){Object.assign($('#yedek').style,{left:0,top:t[1]+'px',width:'100%',height:M.H-t[1]+'px',objectFit:'cover',objectPosition:'0 100%'});return}$('#yedek').hidden=true;tuval(cs,M,this.olcek);if(er.W!==M.W||er.H!==M.H||!er.A){er.olc(M.W,M.H,t);this.sifir(1)}this.kirli=1;this.ciz()},
  sifir(ic){this.ev=0;this.is=22;this.topl=this.bos=0;this.so=1;this.uyku=0;er.p.g=0;this.dug(0);this.yaz(H0,S0);if(!ic&&glv)er.basa();this.kirli=1},
  ciz(){if(glv){er.ciz(SARI);this.kirli=0}},
  bas(x,y){if(!glv)return;const p=er.p;p.x=x;p.y=y;p.vx=p.vy=0;p.g=1;this.dok=1;this.bos=0;this.so=1;this.uyku=0;if(this.ev!==1){this.ev=1;this.is=Math.min(this.is,30);this.yaz(Math.round(this.is)+'°','Parmağın çikolatayı ısıtıyor.');this.dug(0)}},
  git(x,y,dt){const p=er.p;if(!p.g)return;const k=.45;p.vx=lerp(p.vx,(x-p.x)/dt,k);p.vy=lerp(p.vy,(y-p.y)/dt,k);const h=Math.hypot(p.vx,p.vy);if(h>420){p.vx*=420/h;p.vy*=420/h}p.x=x;p.y=y;p.t=performance.now()},
  birak(){er.p.g=0;this.dok=0},
  adim(dt){if(!glv||!er.A||this.uyku||this.ev===0)return;
    const p=er.p;if(p.g){if(performance.now()-(p.t||0)>50)p.vx=p.vy=0;this.topl+=dt;const a=this.is;this.is=Math.min(34,this.is+dt*22);dal($('#eb'),Math.round(this.is)+'°');if(a<34&&this.is>=34)dal($('#es'),'Kristaller çözülüyor. Çikolata önce ıslak gibi parlar, sonra akar.')}
    else if(this.ev===1){this.bos+=dt;if(this.topl<.7){if(this.bos>3){this.yaz(H0,'Parmağını biraz daha uzun gezdir.')}}else if(this.bos>3.2){this.ev=2;this.yaz('Soğuyor','Kristaller yeniden diziliyor, ama eski düzene dönemiyor. Parlaklık gidiyor.')}}
    else if(this.ev>=2){this.bos+=dt;this.is=Math.max(22,this.is-dt*2);this.so=Math.min(7,this.so+dt*2.4);if(this.ev===2&&this.bos>9.6){this.ev=3;this.yaz('Üstü beyazladı','Buna yağ çiçeklenmesi denir. Bu küf değildir, çikolata bozulmamıştır.');this.dug(1)}if(this.bos>22)this.uyku=1}
    er.adim(dt,Math.max(2,Math.ceil(dt*300)),this.so);this.kirli=1}};
bas.addEventListener('click',()=>{Er.sifir();Ses.vur(2600,2,.04,.05)});
{const yr=e=>{const r=cs.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};let id=null,t=0;cs.style.touchAction='none';
 cs.addEventListener('pointerdown',e=>{if(!e.isPrimary)return;id=e.pointerId;try{cs.setPointerCapture(id)}catch(_){}t=e.timeStamp;Er.bas(...yr(e))});
 cs.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;const d=kis((e.timeStamp-t)/1000,.004,.05);t=e.timeStamp;Er.git(...yr(e),d)});
 for(const n of['pointerup','pointercancel','lostpointercapture'])cs.addEventListener(n,e=>{if(e.pointerId===id){id=null;Er.birak()}})}
/* ---- geçiş: eski sayfa buruşuk folyoya döner, ortadan yırtılır, iki yaprak dışa kıvrılıp soyulur */
const gecis=GecGL(`
vec2 h2(vec2 c){return vec2(h1(c+3.1),h1(c*1.7+19.3));}
/* folyo: her ölçekte düz yüzler ve aralarındaki keskin kırıklar */
vec3 bur(vec2 q){vec2 e=vec2(0);float k=0.,f=1.,g=1.;for(int o=0;o<3;o++){vec2 x=q*f+float(o)*17.3;x+=.35*vec2(gur(x*1.3)-.5,gur(x*1.3+40.)-.5);mat2 R=mat2(.8,.6,-.6,.8);x=R*x*vec2(1.,.72);vec2 i=floor(x),r=fract(x),bc=vec2(0),bd=vec2(0);float a1=9.,a2=9.;
 for(int j=-1;j<=1;j++)for(int l=-1;l<=1;l++){vec2 c=vec2(l,j),d=c+h2(i+c)*.9-r;float m=dot(d,d);if(m<a1){a2=a1;a1=m;bc=i+c;bd=d;}else if(m<a2)a2=m;}
 vec2 yn=h2(bc+51.)-.5;float ke=1.-smoothstep(0.,.10,sqrt(a2)-sqrt(a1));e+=(yn*1.9+bd*.55)*g;k=max(k,ke*g);f*=2.15;g*=.62;}return vec3(e,k);}
float oda(vec3 n){vec3 r=vec3(2.*n.z*n.xy,2.*n.z*n.z-1.);float a=dot(r.xy,normalize(vec2(-.55,-.83))),b=dot(r.xy,normalize(vec2(.9,-.3)));return .16+1.45*smoothstep(.22,.40,a)*smoothstep(.98,.62,a)+.62*smoothstep(.45,.62,b)*smoothstep(1.,.8,b)+.30*smoothstep(-.5,.35,a)+.20*smoothstep(.72,.95,-a);}
float yir(float y,float s){return .010*(gur(vec2(y*9.,s))-.5)+.013*(gur(vec2(y*37.,s+4.))-.5)+.007*(gur(vec2(y*130.,s+9.))-.5);}
void main(){float yy=y>0.?v.y:1.-v.y;vec2 q=vec2((v.x-.5)*en.x/en.y,yy);float fo=smoothstep(0.,.24,p),X0=.03-.17*(yy-.5),s=q.x-X0,yn=s<0.?-1.:1.,x=abs(s);
 float ac=clamp((p-.20)/.80,0.,1.),c=1.12*pow(clamp(ac*1.42-.42*yy,0.,1.),1.55)*(.66+.10*yn*.5),r=.030+.020*smoothstep(0.,.4,c),jg=yir(yy,yn*3.+5.);
 c-=.02*(gur(vec2(yy*3.+1.,yn))-.5)*smoothstep(0.,.1,c);
 float u=x,arka=0.,nx=0.,z=0.,var=1.;
 if(c>0.001){float d=(c-x)/r;if(x>=c){float ub=2.*c-3.14159*r-x;if(ub>=jg){u=ub;arka=1.;z=2.*r;}else{u=x;}}
  else if(d<1.){float th=asin(d),ub=c-r*(3.14159-th);if(ub>=jg){u=ub;arka=1.;nx=-d;z=r*(1.+cos(th));}else{u=c-r*th;if(u>=jg){nx=-d*.9;z=r*(1.-cos(th));}else var=0.;}}else var=0.;}
 vec3 col=vec3(0);float al=1.;
 if(var<.5){/* yeni sayfa: rulonun gölgesi */float g=(c-r-x)/(.055+r);al=.42*exp(-max(g,0.)*2.4);o=vec4(0.,0.,0.,al*(1.-smoothstep(.9,1.,p)));return;}
 vec2 m=vec2(X0+yn*u,yy);vec3 bk=bur(m*4.6+2.);vec2 b=bk.xy*(arka>.5?-1.:1.);float gu=fo*(.42+.25*smoothstep(0.,.4,c));
 vec3 n=normalize(vec3(-b*gu*.78+vec2(nx*yn*1.3,0.),1.-.55*abs(nx)));float L=oda(n);
 vec2 uv=vec2(m.x*en.y/en.x+.5,m.y);uv.y=y>0.?uv.y:1.-uv.y;vec3 es=texture(a,clamp(uv+b*vec2(en.y/en.x,1.)*.0016*gu,0.,1.)).rgb;
 vec3 fl=es*mix(1.,.52+.62*L,fo)*(1.-.22*bk.z*fo)+vec3(1.,.985,.95)*(.34*max(L-.70,0.)+.05*L)*fo;
 vec3 gm=vec3(.80,.81,.83)*(.24+.80*L)*(1.-.18*bk.z);gm=mix(gm,gm*vec3(1.04,1.,.92),.6);
 col=arka>.5?gm:fl;
 /* katlanan yaprağın alttaki folyoya gölgesi */
 if(arka<.5&&c>.001){float ug=2.*c-3.14159*r-jg,g=x-max(ug,c);col*=1.-.45*exp(-max(g,0.)/.035)*step(c,x)*smoothstep(0.,.03,c);}
 /* yırtık kenarın parıltısı */
 float ke=smoothstep(.0045,.0,u-jg)*step(.001,c);col=mix(col,vec3(1.,.99,.96)*(.7+.5*L),ke*.8);
 col=mix(es,col,smoothstep(0.,.06,p));al=1.-smoothstep(.96,1.,p);o=vec4(clamp(col,0.,1.)*al,al);}`,1250,()=>{for(let i=0;i<9;i++)Ses.vur(3200+R()*3600,1.4,.016+R()*.022,.03+R()*.05,'highpass',i*.035+R()*.03);Ses.vur(2400,.7,.05,.55,'highpass',.36,5200);for(let i=0;i<12;i++)Ses.vur(4200+R()*3000,2,.014+R()*.02,.03,'bandpass',.45+R()*.6)});
const sn={kapak:{async yukle(){await 0;while(!M)await bekle(5)}},
 erit:{oyun:glv?1:0,async yukle(){while(!M)await bekle(5);if(glv){try{await er.yukle()}catch(e){}}Er.boyut()},gir(){Er.boyut()},boyut(){Er.boyut()},cik(){Er.birak()},dur(){Er.birak();Er.ciz()},
  her(z,dt){dt=Math.min(dt||0,.034);Er.adim(dt);if(Er.kirli)Er.ciz();
   /* yavaş telefonda çözünürlük düşer */if(glv&&dt>0&&Er.ev&&!Er.uyku){Er.yn++;Er.ya+=dt;if(Er.yn>=40){const o=Er.ya/Er.yn;Er.yn=Er.ya=0;if(o>.027&&Er.olcek>1.2){Er.olcek=Math.max(1.2,Er.olcek*.8);tuval(cs,M,Er.olcek);Er.kirli=1}}}}}};
new Motor({sn,gec:gecis,boyut(){yerles()},async on(){window.M=M=this;kaynakBagla(this);await Promise.race([Promise.all(['400 40px Matemasie','500 18px Parkinsans','700 18px Parkinsans'].map(f=>document.fonts.load(f,'Şğıİ'))),bekle(2500)]).catch(()=>{});yerles();document.fonts.addEventListener?.('loadingdone',()=>{yerles();Er.ev===0&&(er.W=0,Er.boyut())});Er.boyut()}});
