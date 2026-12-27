/* Derinkuyu Yeraltı Şehri: her sayfa bir kat daha aşağıda. Kenardaki ipte bir kandil iner, son sayfada gün ışığına çıkılır. */
'use strict';
let M;
const B=(r,m)=>`<div class="b"><b>${r}</b><p>${m}</p></div>`,H=(r,m)=>`<div class="b"><h3>${r}</h3><p>${m}</p></div>`,P=m=>`<div class="b"><p>${m}</p></div>`;
/* tam ekran fotoğraf; u üstteki, a alttaki yazılar. Zemini zemin() fotoğrafın kendi rengiyle yumuşatır. */
const Y=(id,ad,f,alt,u,a,et,ek='')=>[id,ad,{ek:'bel '+ek,html:`<img class="f" ${id==='kapak'?'src':'data-src'}="derinkuyu/${f}.webp" alt="${alt}"><canvas class="zm" width="4" height="8" aria-hidden="true"></canvas><div class="yz"><div class="u">${u}</div><div class="a">${a}</div></div>${et?`<small class="et">${et}</small>`:''}`}];
/* kat adı, derinlik (m): katların derinliği temsilîdir, yalnız en dip (85 m) ve yeryüzü gerçektir */
const DER={kapak:['Yeryüzü',0],bulundu:['1. kat',8],neden:['2. kat',17],kapi:['3. kat',26],nefes:['4. kat',36],icinde:['5. kat',47],kac:['6. kat',58],kim:['7. kat',68],bosaldi:['8. kat',77],sss:['En dip',85],son:['Yeryüzü',0]};
const L=[
Y('kapak','Kapak','kapak','Taş bir köy evi; altındaki kayada merdivenlerle bağlanan odalar, yuvarlak taş kapılar ve bir havalandırma bacası',
  '<h1>Derinkuyu<br>Yeraltı Şehri</h1>',
  P('Sıradan evlerin altında, yaklaşık 85 metre derine inen bir şehir var. <strong>Taş kapıları yalnız içeriden kapanırdı.</strong>'),
  'Her sayfada bir kat aşağı ineceksin. Kesit ve kat derinlikleri temsilîdir.'),
Y('bulundu','Nasıl bulundu?','bulundu','Pembe tüfe oyulmuş yuvarlak bir açıklık, arkasında art arda ışıklı odalar',
  '<h2>Nasıl bulundu?</h2>'+P('Derinkuyu, Nevşehir’e 30 kilometre uzaklıkta bir ilçedir. 1963’te burada bir ev onarılırken duvarın arkasından gizli bir oda çıktı.'),
  P('Oda bir geçide, geçit başka odalara açılıyordu. Böylece evlerin altındaki şehir yeniden ortaya çıktı.'),
  'Fotoğraf: Kaymaklı Yeraltı Şehri'),
Y('neden','Neden yaptılar?','neden','Derinkuyu’da, ortasında delik olan büyük yuvarlak taş kapı',
  '',
  '<h2>Neden yaptılar?</h2>'+H('Saklanmak için','Yaklaşık 780 ile 1180 arasında Araplarla Bizanslılar bu bölgede sık sık savaştı. Halk, baskın olunca yerin altına iniyordu.')+H('Kapıları taştandı','Geçitler böyle yuvarlak taşlarla kapanırdı. Bir taşın ağırlığı 200 ile 500 kilo arasındaydı.'),
  'Fotoğraf: Derinkuyu’da bir taş kapı'),
['kapi','Kapıyı kapat',{ek:'bel oyn',html:`<div id="oy" data-tut="yan"><canvas id="kc" role="img" aria-label="Kayaya oyulmuş bir oda. Solda büyük yuvarlak taş kapı, ortada meşale ışığı gelen geçit."></canvas><img id="kz" class="f" data-src="derinkuyu/ic0.webp" alt=""><div id="kt" aria-hidden="true"></div><i id="ok" class="gz" aria-hidden="true"></i></div>
<div class="yz"><div class="u"><h2>Kapıyı kapat</h2><p>Baskın olunca bu yuvarlak taşı içeriden yuvarlar, geçidi kapatırlardı.</p></div>
<div class="a"><p class="d0"><strong>Akıncılar geliyor. Taşı sağa çek.</strong></p><div class="d1"><p>Geçit kapandı. Işık yalnız taşın ortasındaki delikten sızıyor.</p><button class="dg" id="dd">Şimdi dışarıdan dene</button></div><p class="d2"><strong>Dışarıdasın. Taşı yana itmeyi dene.</strong></p><div class="d3"><p>Taş dışarıdan kımıldamıyor. Kapıyı yalnız içeridekiler açabilirdi.</p><button class="dg" id="yd">Yeniden oyna</button></div></div></div><p id="ko" role="status" class="gz"></p><small class="et">Canlandırma. Taşın yüzü gerçek kapının fotoğrafıdır.</small>`}],
Y('nefes','Nasıl nefes aldılar?','baca','Kayaya oyulmuş yuvarlak bacanın dibinden gökyüzüne bakış; duvarında ayak oyukları var',
  '',
  '<h2>Nasıl nefes aldılar?</h2>'+P('Yeryüzünden aşağı bacalar kazdılar. Temiz hava bu bacalardan katlara yayılıyordu. Derinkuyu’da 50’den fazla baca olduğu yazılır.')+P('Yaklaşık 55 metrelik bir baca aynı zamanda su kuyusuydu. Hem yukarıdaki köy hem içeride saklananlar oradan su çekiyordu.'),
  'Canlandırma: bacanın dibinden gökyüzü'),
Y('icinde','İçinde ne vardı?','icinde','Derinkuyu’da duvarında geniş bir açıklık olan oyma oda',
  '',
  '<h2>İçinde ne vardı?</h2>'+P('Burası yalnız bir sığınak değildi; içinde yaşanabiliyordu.')+'<ul class="li"><li><b>Ahır</b>Hayvanlar için</li><li><b>Kiler</b>Yiyecek için</li><li><b>Şırahane</b>Üzüm ezmek için</li><li><b>Kuyu</b>Su çekmek için</li></ul>'+P('Beşik tonozlu büyük bir odanın da okul olduğu sanılıyor.'),
  'Fotoğraf: Derinkuyu Yeraltı Şehri','duvr'),
Y('kac','Kaç kişi sığardı?','kac','Derinkuyu’da yukarıdan bakılan kaya merdiven boşluğu',
  '<h2>Kaç kişi sığardı?</h2>'+B('20<i>.</i>000','kişi sığabildiği söylenir. Bu bir tahmindir, sayım değildir.'),
  H('Kaç katlı?','Kaynaklar 8 ile 18 arasında değişen sayılar verir. Bugün yaklaşık 8 kat gezilir.')+H('85 metre ne kadar?','Yaklaşık 28 katlı bir apartmanın boyu kadar. Ama bu şehir yukarı değil, aşağı doğru iner.'),
  'Fotoğraf: Derinkuyu Yeraltı Şehri'),
Y('kim','Kim kazdı?','kim','Derinkuyu’da kazma izleriyle kaplı tüf duvar',
  '<h2>Kim kazdı?</h2>'+P('Kesin bilinmiyor. İlk odaları Friglerin kazdığı sık anlatılır; daha eskiye, Hititlere bağlayanlar da vardır.'),
  H('Bizans döneminde büyüdü','Halk yeni odalar ve tüneller ekledi.')+H('Kayası yumuşaktır','Tüf denen bu kaya, yanardağ külünden oluşur ve kolay kazılır. Duvardaki çizgiler kazma izleridir.'),
  'Fotoğraf: Derinkuyu Yeraltı Şehri','duvr'),
Y('bosaldi','Neden boşaldı?','bosaldi','Derinkuyu’da kapısı kapalı eski Rum kilisesinin içi, kapıdaki bir delikten görünüyor',
  '<h2>Neden boşaldı?</h2>',
  P('Derinkuyu’da yaşayan Rumlar yeraltı odalarını 20. yüzyılın başında hâlâ kullanıyordu.')+P('1923’te Türkiye ile Yunanistan nüfus değişimi yaptı. Rumlar Yunanistan’a gitti, yeraltı şehri de boş kaldı. İlçedeki bu kilise onlardan kaldı.'),
  'Fotoğraf: Derinkuyu’daki kilise'),
['sss','Merak edilenler',{ek:'sss-s bel',html:`<img class="f" data-src="derinkuyu/sss.webp" alt=""><canvas class="zm" width="4" height="8" aria-hidden="true"></canvas><h2>Merak edilenler</h2><div class="kay sss">${[
  ['Burası en derini mi?','Kapadokya’daki yeraltı şehirleri arasında en derini olarak anılır.'],
  ['Başka yeraltı şehri var mı?','Evet, Kapadokya’da çok sayıda var. Kaymaklı, Özkonak ve Mazı gezilebilenlerdendir.'],
  ['Kaymaklı’ya tüneli var mı?','İki şehri bir tünelin bağladığı anlatılır. Uzunluğu için kesin bir bilgi yok.'],
  ['Ne kadar süre saklanıyorlardı?','Kesin bilinmiyor. Kuyu, kiler ve ahır, uzun süre kalabildiklerini düşündürüyor.'],
  ['Dünya Mirası mı?','Evet. 1985’te listeye giren Göreme Milli Parkı ve Kapadokya alanının bir parçasıdır.'],
  ['Dar yerden korkan gezebilir mi?','Zorlanabilir. Bazı geçitler alçak ve dardır, eğilerek yürünür.']
 ].map(([q,a])=>`<button aria-expanded="false">${q}</button><div><p>${a}</p></div>`).join('')}</div><small class="et">Fotoğraf: Kaymaklı Yeraltı Şehri</small>`}],
Y('son','Bugün gezilir mi?','son','Derinkuyu’da mavi gök altında taş çan kulesi ve kilise avlusu',
  '',
  '<h2>Gün ışığına çıktın</h2>'+H('Bugün gezilir mi?','Evet. 1969’dan beri ziyarete açık. Nevşehir-Niğde yolu üzerindeki Derinkuyu ilçesinde. Gitmeden önce güncel ziyaret saatlerine bak.')+'<button class="i" id="kay">Kaynaklar ve fotoğraflar</button>',
  'Fotoğraf: Derinkuyu’da kilise avlusu')
];
Kur('derinkuyu','M12 3a9 9 0 100 18 9 9 0 100-18M12 10a2 2 0 100 4 2 2 0 100-4',L,{
 k:['UNESCO Dünya Mirası, “Göreme National Park and the Rock Sites of Cappadocia” (whc.unesco.org/en/list/357)','T.C. Kültür ve Turizm Bakanlığı, “Derinkuyu Underground City” (ktb.gov.tr)','Türkiye Müzeleri, Derinkuyu Yeraltı Şehri (turkishmuseums.com)','TÜBİTAK Bilim Çocuk, Eylül 2025 (bilimcocuk.tubitak.gov.tr)','History, “Derinkuyu” (history.com)','Engineers Ireland, Derinkuyu havalandırma bacaları (engineersireland.ie)','Showcaves, Derinkuyu (showcaves.com)','İngilizce Vikipedi, “Derinkuyu underground city” (en.wikipedia.org)'],
 n:'Kat sayısı, kişi sayısı, kapıların ağırlığı ve kimin kazdığı kaynaklara göre değişir; metinde yaklaşık verildi. Kenardaki kandilin gösterdiği kat derinlikleri temsilîdir. Kapaktaki kesit, taş kapı sahnesi ve baca resmi bizim üç boyutlu çizimlerimizdir; taşın yüzü astique’in Derinkuyu fotoğrafından alındı.',
 f:['Taş kapı (Derinkuyu): astique, Flickr, CC BY-SA 2.0','Yuvarlak açıklık (Kaymaklı): Peter C in Toronto Canada, Flickr, CC BY 2.0','Oyma oda ve kazma izli duvar (Derinkuyu): bitmask, Flickr, CC BY-SA 2.0','Merdiven boşluğu (Derinkuyu): Igor Sporynin, Unsplash','Kilisenin içi (Derinkuyu): Teitur Hansen, Unsplash','Merdiven (Kaymaklı): Alaskan Dude, Flickr, CC BY 2.0','Kilise avlusu (Derinkuyu): alerque, Flickr, CC BY-SA 2.0','Çizimlerdeki ev duvarı dokusu: Poly Haven, CC0'],
 fn:'Fotoğraflar kırpıldı, büyütüldü ve renkleri birbirine yaklaştırıldı. CC BY-SA fotoğraflardan yapılan görüntüler aynı lisansla paylaşılır.'});
/* yazının altındaki zemin: [üst renk, üst koyuluk, alt renk, alt koyuluk, yumuşama boyu] */
const KY='84,50,38',AC='230,198,177',ZM={kapak:['0,0,0',0,'80,45,33',.92,70],bulundu:[KY,.80,'98,60,46',.92,110],neden:[KY,.30,'82,48,37',.92,110],nefes:[KY,.30,'80,48,37',.88,110],icinde:[KY,.35,AC,.80,120],kac:[KY,.70,KY,.90,110],kim:[AC,.72,AC,.80,110],bosaldi:['70,46,37',.66,'76,50,40',.92,110],sss:['80,46,34',.60,KY,.78,1],son:['70,112,146',.50,'92,62,48',.90,90]};
const zemin=()=>{const{H,W}=M,ks=M.K.getBoundingClientRect().top;for(const id in ZM){const s=$('#'+id),[r1,ku,r2,ka,b]=ZM[id],c=$('.zm',s);if(!c)continue;const u=$('.u',s),a=$('.a',s),uy=u&&u.textContent?u.getBoundingClientRect().bottom-ks:0,ay=a?a.getBoundingClientRect().top-ks:H;c.height=Math.round(H);const x=c.getContext('2d'),R=(r,k)=>`rgba(${r},${k})`;x.clearRect(0,0,4,H);
  if(id==='sss'){x.fillStyle=R(r1,ku);x.fillRect(0,0,4,H);continue}
  if(ku){const e=Math.min((uy||40)+b,H),g=x.createLinearGradient(0,0,0,e);g.addColorStop(0,R(r1,ku));g.addColorStop(kis((uy||40)/e),R(r1,ku*.86));g.addColorStop(lerp((uy||40)/e,1,.5),R(r1,ku*.34));g.addColorStop(1,R(r1,0));x.fillStyle=g;x.fillRect(0,0,4,e)}
  if(ka){const e=Math.max(ay-b,0),g=x.createLinearGradient(0,e,0,H),k=(ay-e)/(H-e);g.addColorStop(0,R(r2,0));g.addColorStop(k*.5,R(r2,ka*.34));g.addColorStop(kis(k+.02),R(r2,ka*.86));g.addColorStop(1,R(r2,Math.min(1,ka*1.08)));x.fillStyle=g;x.fillRect(0,e,4,H-e)}}};
/* derinlik göstergesi: ipte inen kandil */
const derinlik=n=>{const e=$('#der');if(!e)return;const[k,d]=DER[M.se[n].id],top=62,alt=M.H-136,y=top+(alt-top)*d/85;e.style.setProperty('--y',y+'px');e.style.setProperty('--s',y-46);e.classList.toggle('ak',/kapak|icinde|kim|son/.test(M.se[n].id));dal($('b',e),k);dal($('span',e),d+' m')};
/* geçiş: taş kapı ekranı boydan boya yuvarlanır, arkasında yeni sayfa kalır */
let TD,TI;const gecSes=y=>{Ses.vur(130,.8,.42,1.0,'lowpass',0,70);Ses.vur(900,.8,.05,.9,'bandpass',.05,520);Ses.vur(95,1,.4,.3,'lowpass',.92,44)};
new Motor({sn:{kapi:Kapi},
 gec:GecGL(`uniform sampler2D ds;
void main(){float as=en.y/en.x;vec2 q=vec2(v.x,(v.y-.5)*as);float s=y,R=as*.56,e=p<.5?2.*p*p:1.-pow(-2.*p+2.,2.)*.5;e=mix(p,e,.55);float x0=-R-.06,x1=1.+R+.06,X=mix(x0,x1,e);float qx=s>0.?q.x:1.-q.x;
 vec2 r=vec2(qx-X,q.y);float d=length(r),px=1.5/en.x,ac=-(X-x0)/R;
 float b=atan(r.y,r.x),k=b-(X-x0)/R;float kn=.012*sin(2.*k+.6)+.008*sin(5.*k+2.1)+.005*sin(11.*k+.3)+.003*sin(23.*k+1.7),Re=R*(1.+kn*.8);
 vec3 eski=texture(a,v).rgb;float solda=step(qx,X);
 /* taşın gölgesi iki yana düşer */
 float dis=max(d-Re,0.)/R,go=1.-.62*exp(-dis*5.5);
 if(d<Re){vec2 l=d*vec2(cos(k),sin(k))/(2.*R*1.02),tu=vec2(s>0.?.5+l.x:.5-l.x,.5+l.y);vec3 alb=pow(texture(ds,vec2(clamp(tu.x,.002,.998)*.5,tu.y)).rgb,vec3(2.2))*1.5,m=texture(ds,vec2(.5+clamp(tu.x,.002,.998)*.5,tu.y)).rgb;
  alb=mix(vec3(dot(alb,vec3(.3,.6,.1))),alb,.55)*(.80+.40*bul(l*300.*en.x/393./2.2));float w=b-k;vec2 n2=(m.xy*2.-1.)*1.7;n2=vec2(n2.x*cos(w)-n2.y*sin(w),n2.x*sin(w)+n2.y*cos(w));float bv=smoothstep(Re*.93,Re,d);vec3 n=normalize(vec3(n2.x,-n2.y,1.)+vec3(r/max(d,.001),0.)*vec3(1.,1.,0.)*bv*1.6);
  vec3 I=normalize(vec3(-.55,-.62,.62));float dif=max(dot(n,I),0.);vec3 c=alb*(.45+.55*m.z)*(vec3(1.,.90,.80)*dif*1.45+vec3(.25,.22,.21))*(1.-.25*bv);
  float hd=d/R;if(hd<.105){c=mix(alb*.10,c,smoothstep(.090,.105,hd));}
  c=pow(clamp(c,0.,1.),vec3(.4545));float al=smoothstep(Re,Re-px*1.5,d);vec3 ar=solda>.5?vec3(0.):eski*go;float aa=solda>.5?1.-go:1.;o=vec4(mix(ar,c,al),max(al,mix(aa,1.,al)));return;}
 if(solda<.5)o=vec4(eski*go,1.);else o=vec4(0.,0.,0.,(1.-go)*smoothstep(x0,x0+R*.5,X));
 /* taşın altında ve arkasında kalkan toz */
 float ty=smoothstep(as*.30,as*.5,q.y)*exp(-abs(r.x+R*.25)/R*1.6),tz=bul(vec2(qx*7.-X*2.,q.y*7.+t*1.2))*ty*smoothstep(0.,.12,p)*smoothstep(1.,.80,p)*.75;o=vec4(mix(o.rgb,vec3(.80,.65,.55)*max(o.a,tz),tz),max(o.a,tz));}`,
  1150,gecSes,(g,u)=>{if(!TI)return;if(!TD)TD=GL.doku(g,TI);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,TD);g.uniform1i(u.ds,1);g.activeTexture(g.TEXTURE0)}),
 gir(n){if(M)derinlik(n)},
 boyut(){if(M){zemin();derinlik(M.ku);Kapi.konum()}},
 async on(){window.M=M=this;const e=document.createElement('div');e.id='der';e.className='resimsiz';e.setAttribute('aria-hidden','true');e.innerHTML='<i></i><em><svg viewBox="0 0 26 40"><path class="ip" d="M13 0v9M13 9L5 24M13 9l8 15"/><path class="kl" d="M2 24h22q-1 9-7 10h-8q-6-1-7-10z"/><path class="kk" d="M2 24h22l-.6 2.6H2.6z"/><path class="av" d="M13 11.500c3 4 4 6.200 4 8.400a4 4 0 01-8 0c0-2.200 1-4.400 4-8.400z"/></svg><b></b><span></span></em>';this.K.append(e);
  Kapi.bagla();GL.yuk('derinkuyu/tas.webp').then(i=>TI=i);
  await Promise.all([document.fonts.load('40px Oyma','ÜĞİŞğı'),document.fonts.load('500 17px Eczar','ğşİ'),document.fonts.load('700 17px Eczar','ğşİ')]).catch(()=>0);kaynakBagla(this);zemin();derinlik(this.ku)}});
