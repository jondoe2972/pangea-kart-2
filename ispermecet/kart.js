'use strict';
/* İspermeçet Balinası (kaşalot) */
const B=(r,m)=>`<div class="b"><b>${r}</b><p>${m}</p></div>`;
const Y=(id,ad,alt,ic,yer,et='')=>[id,ad,{ek:yer,html:`<img class="f" ${id==='kapak'?'src':'data-src'}="ispermecet/${id}.webp" alt="${alt}"><div class="yz">${ic}</div>${et?`<small class="et">${et}</small>`:''}`}];
const yerAd=(x,y,m,s='')=>`<g><circle cx="${x}" cy="${y}" r="10"/><text x="${x+(s?-24:24)}" y="${y+14}" ${s?'text-anchor="end"':''}>${m}</text></g>`;
Kur('ispermecet','M3 12c0-4 3-6 7-6 5 0 7 4 8 7l3-3c0 4-2 6-4 7-3 1.500-5 1-8 1-3.500 0-6-2-6-6zM8 11.500v.01M3 14h5',[
Y('kapak','İspermeçet Balinası','Denizin yüzüne yakın yüzen, ağzı aralık bir kaşalot ve yanında yavrusu','<h1>İspermeçet<br>Balinası</h1><p class="yan">Kaşalot da denir. Dünyanın en büyük dişli avcısıdır ve çoğu kez dik durarak uyur.</p>','alt','Dominika, Karayip Denizi. Renkler açıldı.'),
['uyku','Aralarında yüz',{ek:'ust',html:`<canvas id="sahne" data-tut="yan" role="img" aria-label="Güneşli suda başları yukarıda, dik durarak uyuyan kaşalotlar. Yana çekince aralarından geçilir, sonunda biri uyanır ve sürü derine dalar."></canvas><img id="yedek" class="f" alt="Suda dik durarak uyuyan kaşalotlar" data-src="ispermecet/yedek.webp"><div class="yz"><div id="un" aria-live="polite"><h2 id="ub"></h2><p id="us"></p></div></div><div id="cek" aria-hidden="true"><i></i></div><button id="bastan" class="dg yok">Baştan yüz</button><small class="et">Canlandırma. Balinaların biçimi ve derisi gerçek fotoğraftan alındı.</small>`}],
Y('ses','En gürültülü hayvan mı?','Açık renk suda ilerleyen bir kaşalotun başı','<h2>En gürültülü hayvan mı?</h2><p class="dev"><b>236</b><span>desibel. Tıklaması, bir hayvandan ölçülen en güçlü sestir.</span></p>'+B('Sudaki desibel havadakinden farklıdır','Bu ses, havadaki ölçüyle yaklaşık 174 desibel eder.')+B('Neden tıklar?','Karanlıkta avını, sesinin yankısıyla bulur. Kısa tıklama dizileriyle de sürüsüyle haberleşir.'),'alt','Mauritius. Renkler açıldı.'),
Y('dalis','Ne kadar derine dalar?','Dalan bir kaşalotun denizden havaya kalkmış kuyruğu','<h2>Ne kadar derine dalar?</h2>'+B('Çoğu kez 600-1.000 metreye','Orası neredeyse zifirî karanlıktır. En derin dalışları 2.000 metreyi geçer.')+B('45 dakika nefesini tutar','Sonra yaklaşık 9 dakika yüzeyde soluklanır. Bir saatten uzun da dayanabilir.')+B('Oksijeni nerede saklar?','Kanında ve kaslarında. Dalarken kalbi de yavaşlar.'),'ust','Kuyruk kalkınca derin dalış başlar. Kaikoura, Yeni Zelanda.'),
Y('kalamar','Dev kalamarla savaşır mı?','Gerçek bir dev kalamarın iri vantuzlu kolu, çok yakından','<h2>Dev kalamarla savaşır mı?</h2>'+B('Onu yer','Kaşalotların midesinden dev kalamarların sert gagaları çıkar.')+B('Derisinde izleri kalır','Kalamar tutunmaya çalışır, vantuzları deride yuvarlak izler bırakır.')+B('Dövüşü gören yok','Resimlerdeki büyük savaşlar hayal ürünüdür. Kanıtımız bu izler ve gagalardır.'),'alt','Gerçek dev kalamar kolu, ABD Ulusal Doğa Tarihi Müzesi.'),
Y('bas','Başının içinde ne var?','Kehribar renkli eski bir kaşalot yağı şişesi ve sarı kırmızı bir yağ tenekesi','<h2>Başının içinde ne var?</h2>'+B('Yaklaşık 1.900 litre yağ','Başı, boyunun yaklaşık üçte biridir. İçi, soğuyunca muma dönen ispermeçet yağıyla doludur.')+B('Eskiden evleri aydınlattı','Bu yağdan mum ve lamba yağı yapıldı. Kaşalotlar bunun için avlandı.')+B('Balinanın ne işine yarar?','En güçlü görüşe göre sesini büyütüp ileri yollar.'),'ust','New Bedford Balinacılık Müzesi, ABD.'),
Y('yavru','Yavrusuna kim bakar?','Annesinin yanında yüzen kaşalot yavrusu','<h2>Yavrusuna kim bakar?</h2>'+B('Bütün aile bakar','Dişiler birlikte yaşar. Anne avlanmaya dalınca yavrunun yanında başka bir balina kalır.')+B('Doğuma da yardım ederler','2023’te Karayipler’de 11 kaşalot bir doğumda toplandı. Yavruyu sırayla su yüzünde tuttular.')+B('Birkaç yıl süt emer','Yaklaşık 4 metre doğar. Erkekler büyüyünce aileden ayrılır.'),'alt','Mauritius. Renkler açıldı.'),
Y('moby','Moby Dick gerçek miydi?','Turner’ın tablosu: köpüklü denizde kara bir balina, arkasında soluk bir yelkenli','<h2>Moby Dick gerçek miydi?</h2>'+B('Roman gerçek bir olaydan doğdu','20 Kasım 1820’de Pasifik’te bir kaşalot, Essex adlı av gemisine iki kez çarpıp onu batırdı. 20 denizciden 8’i kurtuldu.')+B('Beyaz bir balina da anlatılırdı','Denizciler Şili açığındaki beyaz bir kaşalota Mocha Dick derdi.')+B('İnsana saldırır mı?','Çok nadiren. Bilinen olayların çoğunda balina, kendisini avlayan gemiye karşı koyuyordu.'),'ust','J. M. W. Turner, “Balina Avcıları”, 1845 dolayları.'),
['turkiye','Türkiye’de var mı?',{ek:'alt',html:`<img class="f" data-src="ispermecet/harita.webp" alt="Fethiye, Kaş ve Rodos çevresinin kabartma haritası. Deniz koyulaştıkça derinleşir."><svg class="ad" viewBox="0 0 1080 2250" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${yerAd(632,425,'Fethiye')}${yerAd(853,680,'Kaş',1)}<text x="54" y="690">Rodos</text><text class="de" x="330" y="880">4.000 metreden derin</text></svg><div class="yz"><h2>Türkiye’de var mı?</h2>${B('Evet, Akdeniz’de','En çok Fethiye ile Rodos arasındaki derin denizde görülür. 2023’te Kaş ve Fethiye açığında yavrularıyla görüntülendi.')}${B('Neden tam burası?','Kıyıdan az ötede deniz birden derinleşir. Kaşalot derin suda avlanır.')}${B('Akdeniz’dekiler tehlike altında','Gemi çarpması, ağlar ve gürültü onlara zarar verir.')}</div><small class="et">Gerçek yükseklik ve derinlik verisinden kabartma harita.</small>`}],
['soru','Merak edilenler',{html:`<img class="f" data-src="ispermecet/soru.webp" alt="Bir insanın avucunu boydan boya kaplayan kaşalot dişi"><div class="yz"><h2>Merak edilenler</h2><div class="kay sss">${[
['Ne kadar büyük?','Erkekler yaklaşık 16 metreye ve 45 tona varır. Dişiler çok daha küçüktür.'],
['Kaç dişi var?','Alt çenesinin her yanında 20-26 diş bulunur. En iri dişler yaklaşık 1 kilodur.'],
['Beyni ne kadar?','Bilinen en ağır beyin onundur. Yaklaşık 8 kilogramdır.'],
['Amber nedir?','Bağırsağında, yediği kalamarların gagaları çevresinde oluşan maddedir. Eskiden parfümün kokusunu kalıcı yapmak için kullanıldı.'],
['Kaç yıl yaşar, düşmanı kim?','60-70 yıl yaşayabilir. Orkalar yavrulara saldırır. Sürü yavruyu ortasına alıp korumaya çalışır.'],
['Kaç tane kaldı?','2022’deki bir çalışmaya göre yaklaşık 800.000. Balina avından önce 2 milyona yakındı.']].map(([q,a])=>`<button aria-expanded="false">${q}</button><div><p>${a}</p></div>`).join('')}</div><button class="i" id="kay">Kaynaklar ve fotoğraflar</button></div><small class="et">Avuçtaki, gerçek bir kaşalot dişi. Vanuatu.</small>`}]
],{k:['NOAA Fisheries ve Hawaii Su Kaynakları Dairesi: Sperm Whale (boy, ağırlık, baş)','Miller ve ark., Current Biology, 2008; St Andrews Üniversitesi: dik uyku, zamanın %7’si','National Geographic, 2017: 10-15 dakikalık uykular','Møhl ve ark., J. Acoust. Soc. Am., 2003; Guinness World Records: 236 desibel (1 µPa’ya göre), su ile hava farkı yaklaşık 61,5 desibel','Watwood ve ark., 2006: 198 av dalışı, ortalama 45 dakika','Watkins ve ark., 1993; Hawaii Üniversitesi: 2.000 metreyi geçen dalışlar','Smithsonian Ocean ve Amerikan Doğa Tarihi Müzesi: dev kalamar, gaga ve vantuz izleri','Whitehead, 1996; Gero ve ark., 2009: yavruya nöbetleşe eşlik','Project CETI, 2024 ve 2026; NPR: tıklama dizileri ve 2023 doğumu','Encyclopaedia Britannica, National Geographic, Smithsonian: Essex ve Mocha Dick','Frontiers in Marine Science, 2022; Deniz Memelileri Araştırma Derneği, 2023: Türkiye gözlemleri','Pitman ve ark., 2001: orkalar','Whitehead ve Shin, Scientific Reports, 2022: sayı tahmini','Londra Doğa Tarihi Müzesi: amber; Massachusetts eyaleti ve Canadian Encyclopedia: beyin ve dişler'],
 n:'Uyku süresi, derinlik, yaş ve sayı yaklaşık değerlerdir. Başın içindeki yağın görevi için başka görüşler de vardır.',
 f:['Kapak: Alicia Christman, iNaturalist, CC BY 4.0. Kenarları kırpıldı, imza kadraj dışında kaldı. Suyun rengi açıldı, balinalar griye çevrildi, alttaki su uzatıldı.','Aralarında yüz, En gürültülü hayvan mı ve Yavrusuna kim bakar: Gabriel Barathieu, “Mother and baby sperm whale”, Wikimedia Commons, CC BY-SA 2.0. Büyütüldü, kırpıldı, suyun rengi açıldı, alttaki su uzatıldı. Canlandırmadaki balinaların gövde çizgisi ve derisi bu fotoğraftan üretildi.','Başının içinde ne var: raphaelmazor, “Sperm oil”, Flickr, CC BY 2.0. Büyütüldü, üstteki boş duvar uzatıldı.','Ne kadar derine dalar: Jacob Littlejohn, iNaturalist, CC BY-SA 4.0. Kırpıldı, renkler açıldı, üstteki gökyüzü uzatıldı.','Dev kalamar: Cargo Cult, “National Museum of Natural History”, Flickr, CC BY 2.0. Büyütüldü, kırpıldı, alttaki karanlık uzatıldı.','Moby Dick: J. M. W. Turner, “Whalers”, Metropolitan Museum of Art, kamu malı. Tablonun fotoğrafı: ahisgett, Flickr, CC BY 2.0. Büyütüldü ve kırpıldı.','Diş: Dominik Maximilián Ramík, iNaturalist, CC BY 4.0. Kırpıldı.','Harita: Terrain Tiles (Mapzen, AWS), GMTED, SRTM ve ETOPO1 verisi. Bu kart için çizildi.'],
 fn:'CC BY-SA lisanslı fotoğraflardan üretilen görseller aynı lisansla paylaşılabilir. Yazı tipleri: Dosis ve Sarabun.'});

let M;const SK=sakin,cs=$('#sahne'),ub=$('#ub'),us=$('#us'),un=$('#un'),bastan=$('#bastan'),cek=$('#cek');
let glv=0;try{glv=document.createElement('canvas').getContext('webgl2')?1:0}catch(e){}
if(!glv)$('#uyku').classList.add('glsiz');
const SOZ=[['Aralarında sessizce süzül','Kaşalotlar başları yukarıda, dik durarak uyur. Parmağını yana çek, uyandırmadan geç.'],
 ['Uykuları kısadır','Bir uyku 10-15 dakika sürer. Zamanlarının yaklaşık %7’sini böyle geçirirler.'],
 ['Nefeslerini tutuyorlar','Uyurken neredeyse hiç kıpırdamazlar. Birine çok yaklaşıyorsun.'],
 ['Biri uyandı','Tıklayarak seni dinliyor. Dönen yankıdan nerede olduğunu anlar.'],
 ['Sürü derine iniyor','Kalamarların yaşadığı karanlığa dalıyorlar. Bir saate yakın görünmeyebilirler.']];
const G={s:.02,hd:.02,hiz:0,ev:-1,T:0,bos:0,tik:0,dok:0,hazir:0,oran:0,yn:0,ya:0,
 yaz(n){if(this.ev===n)return;this.ev=n;ub.textContent=SOZ[n][0];us.textContent=SOZ[n][1];un.classList.remove('gel');void un.offsetWidth;un.classList.add('gel')},
 bastan(){this.s=this.hd=SK?.30:.02;this.hiz=0;this.bos=0;this.dok=0;this.tik=0;Sur.S.uyan=-1;Sur.S.goz=0;this.ev=-1;this.yaz(0);bastan.classList.add('yok');cek.classList.remove('yok')},
 tikla(){/* kısa, kuru kaşalot tıklamaları */[0,.18,.36,.54,.98,1.16,1.34,1.52].forEach(z=>{Ses.vur(3200,1.1,.16,.022,'bandpass',z,1500);Ses.vur(900,.9,.10,.03,'bandpass',z+.004)})},
 adim(dt){this.T+=dt;const S=Sur.S;
  if(S.uyan<0){this.bos+=dt;if(!SK){this.hd+=this.hiz*dt;this.hiz*=Math.exp(-dt*1.9);if(this.id==null)this.hd+=dt*(this.bos>5?.030:.007)*(this.dok?1:1.2)}
   this.hd=kis(this.hd,0,1);this.s+=(this.hd-this.s)*(1-Math.exp(-dt*4.2));
   this.yaz(this.s>.70?2:this.s>.33?1:0);if(this.s>.985){S.uyan=0;this.yaz(3);this.tikla();cek.classList.add('yok')}}
  else{S.uyan+=dt*(SK?.8:1);S.goz=yum(.15,1.1,S.uyan)*(1-.9*Math.exp(-Math.pow((S.uyan-1.75)/.09,2)));if(S.uyan>4.6)this.yaz(4);if(S.uyan>10.5)bastan.classList.remove('yok');if(!this.tik&&S.uyan>2.6){this.tik=1;Ses.vur(120,.7,.16,2.6,'lowpass',0,60)}}},
 ciz(){if(!glv||!this.hazir||!M||!M.W)return;Sur.ciz(this.T%600,this.s)},
 boyut(){if(!M||!glv||!this.hazir)return;Sur.boyut(M.W,M.H,this.oran);this.ciz()}};
if(glv){let x0=0,tz=0,hz=0;
 cs.addEventListener('pointerdown',e=>{if(!e.isPrimary)return;G.id=e.pointerId;x0=e.clientX;tz=e.timeStamp;hz=0;G.hiz=0});
 cs.addEventListener('pointermove',e=>{if(e.pointerId!==G.id)return;const d=e.clientX-x0,z=Math.max(4,e.timeStamp-tz);x0=e.clientX;tz=e.timeStamp;const k=-d/M.W*.20;G.hd=kis(G.hd+k,0,1);hz=hz*.6+k/z*400;G.bos=0;if(Math.abs(d)>1&&!G.dok){G.dok=1;cek.classList.add('yok')}});
 const bit=e=>{if(e.pointerId!==G.id)return;G.id=null;G.hiz=kis(hz,-.5,.5)};cs.addEventListener('pointerup',bit);cs.addEventListener('pointercancel',bit);
 bastan.onclick=()=>G.bastan()}
else{ub.textContent='Dik durarak uyurlar';us.textContent='Kaşalotlar başları yukarıda, suda asılı gibi uyur. Bir uyku 10-15 dakika sürer. Zamanlarının yaklaşık %7’si böyle geçer.'}

/* ---- geçiş: balinanın öne ve sola eğik nefesi cama vurur, cam buğulanır; damlalar süzülüp yeni sayfayı açar */
let yd=null,ydN=-1;
const gecis=GecGL(`uniform sampler2D b;uniform float hz;
float s(float x,float y,float z){return smoothstep(x,y,z);}
vec3 bl(sampler2D q,vec2 u,float r){vec3 c=vec3(0.);float ta=0.;for(int i=0;i<12;i++){float f=float(i),k=sqrt((f+.5)/12.);vec2 d=vec2(cos(f*2.4),sin(f*2.4))*k*r;c+=texture(q,clamp(u+d*vec2(1.,en.x/en.y),.002,.998)).rgb;}return c/12.;}
void main(){float or=en.y/en.x;vec2 q=vec2(v.x,v.y*or);
 /* püskürtü: sağ alttan sola yukarı */
 vec2 k0=vec2(1.08,or*.93),yo=normalize(vec2(-.62,-.78)),r=q-k0;float il=dot(r,yo),yn=dot(r,vec2(yo.y,-yo.x));float a1=clamp(p/.34,0.,1.);
 float on=(1.-pow(1.-a1,1.9))*(or*1.75);float ge=.10+il*.95;float tur=bul(vec2(yn*4.5+3.,il*3.2-p*16.))*1.0+bul(vec2(yn*13.,il*9.-p*34.))*.45;
 float pus=s(on+.05,on-.55,il+tur*.42-.25)*s(ge*1.45,ge*.2,abs(yn)+(tur-.7)*.35);pus=max(pus,s(.55,1.,a1)*s(1.35,.35,abs(yn)/(ge+.2)+tur*.25*(1.-a1)));pus=max(pus,s(.80,1.,a1));
 float g=clamp((p-.40)/.60,0.,1.);
 /* süzülen damlalar */
 float acik=0.,dm=0.;vec2 nr=vec2(0.);float ig=0.;
 for(int i=0;i<3;i++){float n=i==0?6.:i==1?10.:17.,fi=float(i);float X=q.x*n+fi*.37;
  for(int j=-1;j<=1;j++){float id=floor(X)+float(j),h=h1(vec2(id,fi+3.)),h2=h1(vec2(id*1.7,fi+9.)),h3=h1(vec2(id,fi+21.));if(h3<.10)continue;
   float t0=h2*.42,z=clamp((g-t0)/(1.-t0),0.,1.);if(z<=0.)continue;float yb=(-.10+h*.78)*or,yk=yb+(z*z*(1.25+.8*h3)+z*.12)*or*(i==2?.8:1.05);
   float w=(sin(q.y*9.+h*40.)*.55+sin(q.y*23.+h2*30.)*.25)*.30;float wk=(sin(yk*9.+h*40.)*.55+sin(yk*23.+h2*30.)*.25)*.30;
   float mx=id+.5+(h-.5)*.5;float R=(.20+.16*h3)*s(0.,.10,z);
   float dx=X-mx-w,iz=s(R*1.0,R*.62,abs(dx)+.05*(gur(vec2(q.y*30.,id))-.5))*step(yb,q.y)*s(yk+.01,yk-.01,q.y)*s(yb-.001,yb+.05,q.y+.0);acik=max(acik,iz);
   vec2 e=vec2(X-mx-wk,(q.y-yk)*n);e.y*=e.y<0.?.62:1.;float d=length(e)/max(R*1.12,.001);if(d<1.){float hh=sqrt(1.-d*d);if(hh>dm){dm=hh;nr=e/max(R*1.12,.001);ig=1.;}}
  }}
 /* küçük duran damlacıklar */
 float bo=0.;for(int i=0;i<2;i++){float n=i==0?38.:70.;vec2 u=q*n,c=floor(u),f=fract(u)-.5;float h=h1(c+float(i)*31.);vec2 e=f-(vec2(h1(c+5.),h1(c+11.))-.5)*.5;float R=.08+.26*h;float d=length(e)/R;if(d<1.&&h>.52){float m=.8*s(1.,.7,d)*s(.10,.35,a1);bo=max(bo,m);if(ig<.5&&m>.0){nr=mix(nr,e/R,m);dm=max(dm,sqrt(1.-d*d)*.8*m);}}}
 float son=s(.70,1.,g+.25*(1.-gur(q*3.))*s(.6,1.,g));float bg=pus*(1.-acik)*(1.-son);
 float yeni=s(.34,.44,p);vec3 E=bl(a,v,.030*pus+.0005),N=bl(b,v,.034),alt=mix(E,N,yeni);
 vec3 bug=mix(vec3(.80,.87,.89),vec3(.95,.975,.98),bul(q*2.6+7.)+.25*(1.-v.y));float yo2=bg*(.62+.22*tur*.7);yo2=mix(yo2,.94*pus,s(.24,.36,p)*s(.50,.40,p));
 vec3 c=mix(alt,bug,clamp(yo2,0.,.95));
 /* püskürtünün iri damlaları */
 float A=mix(1.,clamp(bg*1.25,0.,1.),yeni);
 float dl=max(ig,bo*(1.-acik*.9))*pus*(1.-s(.80,1.,g));if(dl>0.){vec2 uu=clamp(v+nr*vec2(.055,-.045)*(.4+.6*dm),.002,.998);vec3 m=mix(texture(a,uu).rgb,texture(b,uu).rgb,yeni);float ke=s(.62,1.,length(nr));m*=1.-ke*.34*s(-.8,.8,-nr.y);m+=s(.24,.0,length(nr-vec2(-.34,-.42)))*.75+ke*s(.2,1.,nr.y)*.22;c=mix(c,m,dl);A=max(A,dl);}
 A*=1.-s(.965,1.,p);o=vec4(c*A,A);}`,1500,()=>{Ses.vur(1900,.5,.20,.62,'bandpass',0,700);Ses.vur(420,.6,.13,.5,'lowpass',0,160);for(let i=0;i<7;i++)Ses.ton(900+R()*900,.012,.07,'sine',.62+i*.11,1700+R()*600)},
 (g,u,m,e,n)=>{g.activeTexture(g.TEXTURE1);if(m.ku===n){if(!yd||ydN!==n||m._yk!==m._gs){m._yk=m._gs;ydN=n;if(yd)g.deleteTexture(yd);if(m.sn[n].dur)m.sn[n].dur(m);yd=GL.doku(g,m.resim(n,.6))}}
  g.bindTexture(g.TEXTURE_2D,m.ku===n&&yd?yd:null);if(m.ku!==n){g.activeTexture(g.TEXTURE0);const k=g.getParameter(g.TEXTURE_BINDING_2D);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,k)}g.uniform1i(u.b,1);g.activeTexture(g.TEXTURE0)});
const sn={kapak:{async yukle(){await 0;while(!M)await bekle(5)}},
 uyku:{oyun:glv?1:0,async yukle(){while(!M)await bekle(5);if(glv&&!G.hazir){try{G.hazir=await Sur.kur(cs)}catch(e){}}G.boyut()},gir(){if(glv){G.bastan();G.boyut()}},boyut(){G.boyut()},dur(){G.ciz()},
  her(z,dt){if(!glv||!G.hazir)return;dt=Math.min(dt||0,.05);G.adim(dt);G.ciz();if(dt>0){G.yn++;G.ya+=dt;if(G.yn>=20){const o=G.ya/G.yn;G.yn=G.ya=0;if(o>.027&&(G.oran||9)>.8){G.oran=Math.max(.8,(G.oran||Math.min(devicePixelRatio||1,1.6))*.8);Sur.boyut(M.W,M.H,G.oran)}}}}}};
new Motor({sn,boyut(){},gec(e,n,y,d){this._gs=(this._gs||0)+1;return gecis.call(this,e,n,y,d)},async on(){window.M=M=this;kaynakBagla(this);await Promise.race([Promise.all([document.fonts.load('800 30px Dosis','Şğıİ'),document.fonts.load('700 20px Dosis','Şğıİ'),document.fonts.load('400 20px "Sarabun"','Şğıİ'),document.fonts.load('500 20px "Sarabun"','Şğıİ')]),bekle(2500)]).catch(()=>{});if(glv)G.bastan()}});
