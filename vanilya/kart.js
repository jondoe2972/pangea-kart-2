'use strict';
/* cicek.js: gerçek fotoğrafın katmanlarından kurulan vanilya çiçeği.
   Bütün ölçüler özgün fotoğrafın noktalarıyla verilir (2592 x 3872). Fotoğraf: Smithsonian Gardens, CC0 */
'use strict';
const CicekFS=`in vec2 v;out vec4 o;uniform sampler2D cicek,taban,dudak,organ,maske,yes,yesk,kuru;uniform vec2 en,kam;uniform float bu,dud,yon,prd,bas,leke,sol,t,par,cub,toz,s1,s2,gun,cz;uniform vec2 uc;uniform vec3 yk;
float h1(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*43758.5453);}
float gur(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float gi(vec2 q){return h1(q);}
vec4 lay(vec4 a,vec4 b){return vec4(mix(a.rgb,b.rgb,b.a),1.);}
vec4 org(vec2 q,float i){vec2 u=(q-vec2(1340,1950))/340.;if(u.x<.004||u.y<.004||u.x>.996||u.y>.996)return vec4(0);return texture(organ,vec2((u.x+i)/3.,u.y));}
vec3 ortu(sampler2D s,vec2 u){return texture(s,u).rgb;}
vec3 kapla(sampler2D s,vec2 p,vec2 od,float ya){vec2 b=vec2(textureSize(s,0));float k=max(en.x/b.x,en.y/b.y)*ya;vec2 u=(p-en*od)/(b*k)+od;return texture(s,u).rgb;}
void main(){vec2 p=vec2(v.x,1.-v.y)*en;
 vec2 q=kam+(p-en*.5)*bu;
 vec2 qs=q;
 /* solma: yapraklar buruşup sarkar */
 if(sol>0.){vec2 m=(q-vec2(1450,2350));float r=length(m*vec2(1.,1.08))/1200.,ka=1.-smoothstep(.82,1.12,r);q+=(m*sol*.42*smoothstep(.0,.9,r)+vec2(gur(q*.008+3.)-.5,gur(q*.008+9.)-.5)*sol*60.*smoothstep(.05,.6,r)-vec2(0,sol*150.*r))*ka;}
 vec2 u=q/vec2(2592,3872);
 vec3 c=texture(cicek,clamp(u,vec2(.012,.002),vec2(.998))).rgb;
 vec2 w=(q-vec2(1030,1840))/vec2(960,1160);vec2 kn=min(w,1.-w)*vec2(960,1160);float k=smoothstep(2.,16.,min(kn.x,kn.y));
 if(k>0.)c=mix(c,texture(taban,w).rgb,k);
 float ay=smoothstep(.0,1.,dud);
 /* açılınca içerisi biraz ışık alır */
 c*=1.+.10*ay*exp(-dot((q-vec2(1500,2260))/vec2(230,200),(q-vec2(1500,2260))/vec2(230,200)));
 if(leke>0.){vec4 l=org(q,2.);c=mix(c,l.rgb,l.a*leke);}
 /* perdecik */
 float sy=mix(1.,.16,prd),kv=sin(prd*3.1416);vec2 f=vec2(1498.+(q.x-1498.)/(1.+.10*kv),2140.+(q.y-2140.)/sy);
 vec4 pf=q.y>2132.?org(f,1.):vec4(0);
 float gl=org(vec2(1498.+(q.x-1498.)/1.02,2140.+(q.y-2140.-10.)/max(sy,.3)),1.).a*(q.y>2140.?1.:0.);
 c*=1.-.22*gl*smoothstep(.0,.3,prd);
 pf.rgb*=1.+.34*prd+par*.13;pf.rgb+=par*vec3(.20,.20,.08)*(smoothstep(2236.,2268.,f.y)*.8+.1);pf.rgb+=vec3(.16,.15,.05)*prd*smoothstep(2215.,2272.,f.y);c=mix(c,pf.rgb,pf.a);
 /* çubuk: perdeciğin altında, polenin arkasında */
 vec3 cc;float ca=0.;
 if(cub>0.){vec2 d=normalize(vec2(.80,.60)),r=q-uc,e=vec2(dot(r,d),dot(r,vec2(-d.y,d.x)));float kl=mix(4.5,17.,smoothstep(-2.,150.,e.x)),s=e.y/kl;float px=max(bu,.8);
  ca=smoothstep(px,-px,abs(e.y)-kl)*smoothstep(-px,px,e.x+4.5-4.5*s*s)*cub;
  vec2 rg=q-uc-vec2(-10,30);vec2 eg=vec2(dot(rg,d),dot(rg,vec2(-d.y,d.x)));c*=1.-.34*cub*smoothstep(26.,-6.,abs(eg.y)-kl)*smoothstep(-20.,30.,eg.x);
  float n=sqrt(max(0.,1.-s*s));vec3 nn=vec3(-d.y*s,d.x*s,n);float is=dot(nn,normalize(vec3(-.35,-.75,.62)));float dm=gur(vec2(e.x*.018,e.y*.55+3.))*.6+gur(vec2(e.x*.07,e.y*1.7))*.4;
  cc=mix(vec3(.45,.29,.15),vec3(.86,.68,.42),dm*.8+.1)*(.34+.80*max(is,0.));cc+=vec3(1.,.95,.75)*pow(max(is,0.),22.)*.16;cc=mix(cc,vec3(.55,.55,.12),.16*smoothstep(1.,.2,n));}
 c=mix(c,cc,ca);
 /* polen ve kubbe: basınca aşağı iner */
 float wa=smoothstep(1992.,2165.,q.y-bas*50.);vec2 g=vec2(1495.+(q.x-1495.)/(1.+.08*bas*wa),q.y-bas*66.*wa);
 vec4 a=org(g,0.);float ga=org(g-vec2(-3,12),0.).a;c*=1.-.30*ga*(1.-a.a)*(.35+.65*max(bas,prd));c=mix(c,a.rgb*(1.-.06*bas),a.a);
 /* dudak */
 vec2 qd=q;float wx=1.-.72*smoothstep(230.,430.,abs(q.x-1450.)),wy=smoothstep(2300.,2640.,q.y-ay*60.);float wl=wx*wy;
 qd-=vec2(yon*150.*wl+yon*40.*wy,185.*wl)*ay;
 vec2 ud=(qd-vec2(1030,2240))/vec2(960,760);
 if(ud.x>0.&&ud.y>0.&&ud.x<1.&&ud.y<1.){vec4 l=texture(dudak,ud);vec2 us=(qd-vec2(6,-26)-vec2(1030,2240))/vec2(960,760);l.rgb*=1.-.12*ay*wl;c=mix(c,l.rgb,l.a);}
 /* polen tozu */
 if(toz>0.&&toz<1.){for(int i=0;i<34;i++){float fi=float(i),a1=h1(vec2(fi,1.))*6.283,r1=(30.+150.*h1(vec2(fi,2.)))*(1.-pow(1.-toz,2.6));vec2 m=vec2(1496,2215)+vec2(cos(a1)*r1*1.25,sin(a1)*r1*.62+toz*toz*70.*h1(vec2(fi,4.)));float s=mix(1.3,3.4,h1(vec2(fi,3.)));float d=length(q-m);c=mix(c,vec3(.97,.80,.18)*(1.05-.25*(q.y-m.y)/s),smoothstep(s+bu,s-bu*.3,d)*(1.-smoothstep(.55,1.,toz)));}}
 if(sol>0.){float m=texture(maske,u).r;float l=dot(c,vec3(.3,.55,.15));float ln=gur(q*.02)*.5+gur(q*.05)*.3+gur(q*.13)*.2;float a1=atan(q.y-2350.,q.x-1450.),r1=length(q-vec2(1450.,2350.));float kr=abs(gur(vec2(a1*9.,r1*.0035)+gur(q*.006)*1.6)*2.-1.),kr2=abs(gur(vec2(a1*21.,r1*.005+4.))*2.-1.);float x=smoothstep(.26,1.02,l+(ln-.5)*.24)*mix(.52,1.,smoothstep(0.,.20,kr))*mix(.78,1.,smoothstep(0.,.25,kr2));vec3 br=mix(mix(vec3(.15,.085,.035),vec3(.52,.35,.14),smoothstep(0.,.5,x)),vec3(.86,.74,.44),smoothstep(.45,1.,x));float e=smoothstep(0.,1.,sol*1.6-ln*.6);c=mix(c,br,m*e*.94);}
 /* gün gün: ışık döner */
 c*=1.-.24*gun*(1.-s1);
 if(s1>0.){vec2 b=vec2(textureSize(yes,0));float kk=max(en.x/b.x,en.y/b.y);vec2 y=(p-en*yk.xy)/(b*kk)+yk.xy;
  vec3 z=texture(yes,y).rgb;float gg=max(yk.z,.05);vec2 an=vec2(YAX,YAY),ye=an+(y-an)/gg;vec4 l=ye.x>0.&&ye.y>0.&&ye.x<1.&&ye.y<1.?texture(yesk,ye):vec4(0);z=mix(z,l.rgb,l.a);z*=1.-.20*gun;c=mix(c,z,s1);}
 if(s2>0.)c=mix(c,kapla(kuru,p,vec2(.42,.6),1.05),s2);
 o=vec4(c,1.);}`;
class Cicek{
  constructor(c){this.c=c;this.d={dud:0,yon:1,prd:0,bas:0,leke:0,sol:0,cub:0,uc:[1900,2500],toz:0,par:0,s1:0,s2:0,gun:0,yb:.06,kx:1330,ky:2300,bu:5.1}}
  async kur(){const g=this.g=GL.ac(this.c,{alpha:false,preserveDrawingBuffer:true});if(!g)return this.iyi=false;const A='vanilya/',I=await Promise.all(['cicek','taban','dudak','organ','maske','yesil','yesilk','kuru'].map(n=>GL.yuk(A+n+'.webp')));
    this.P=GL.prog(g,GL.tam,CicekFS.replace('YAX',Cicek.AN[0].toFixed(3)).replace('YAY',Cicek.AN[1].toFixed(3)));this.va=g.createVertexArray();this.T=I.map(i=>GL.doku(g,i));this.c.addEventListener('webglcontextlost',()=>{this.iyi=false});return this.iyi=true}
  /* fotoğraftaki nokta ekranda nerede */
  yer(x,y,W,H){const d=this.d;return[(x-d.kx)/d.bu+W/2,(y-d.ky)/d.bu+H/2]}
  ciz(W,H,t){const g=this.g,d=this.d;if(!this.iyi||g.isContextLost())return;const{p,u}=this.P;g.viewport(0,0,this.c.width,this.c.height);g.disable(g.BLEND);g.useProgram(p);g.bindVertexArray(this.va);['cicek','taban','dudak','organ','maske','yes','yesk','kuru'].forEach((n,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,this.T[i]);u[n]&&g.uniform1i(u[n],i)});
    g.uniform2f(u.en,W,H);g.uniform2f(u.kam,d.kx,d.ky);for(const n of['bu','dud','yon','prd','bas','leke','sol','cub','toz','par','s1','s2','gun'])u[n]&&g.uniform1f(u[n],d[n]);u.t&&g.uniform1f(u.t,t||0);g.uniform2f(u.uc,...d.uc);u.yk&&g.uniform3f(u.yk,.5,.5,d.yb);g.drawArrays(g.TRIANGLES,0,3)}
}
Cicek.AN=[.607,.372];

const B=(r,m)=>`<div class="b"><b>${r}</b><p>${m}</p></div>`,H=(r,m)=>`<div class="b"><h3>${r}</h3><p>${m}</p></div>`;
/* tam ekran fotoğraf; u üstteki, a alttaki yazılar */
const Y=(id,ad,f,alt,u,a,et,ek='')=>[id,ad,{ek:'bel',html:`<img class="f" ${id==='kapak'?'src':'data-src'}="vanilya/${f}.webp" alt="${alt}">${ek}<div class="yz"><div class="u">${u}</div><div class="a">${a}</div></div>${et?`<small class="et">${et}</small>`:''}`}];
const ADIM=[['Dudağı yana çek','Öndeki sarı yaprağın adı dudaktır. Çekince çiçeğin içi açılır.'],['Çubuğu sola sür','İnce perdecik kalkacak. Polenle çiçeğin dişi kısmını o ayırır.'],['Sarı polene dokun','Polen, hemen altındaki ıslak dişi kısma yapışacak.']];
Kur('vanilya','M12 21c0-6 0-9-1-13M11 8c-3 0-5-2-5-5 3 0 5 2 5 5zM11.500 12c0-4 3-6 7-6 0 4-3 6-7 6zM12 17c-3 0-6-1-7-4 4 0 7 1 7 4z',[
Y('kapak','Vanilya Orkidesi','kapak','Açık yeşil zeminde, taç yapraklarında çiy taneleri olan sarı yeşil bir vanilya çiçeği','<h1>Vanilya<br>Orkidesi</h1>','<p>Vanilya, bir orkidenin meyvesidir. Çiçeği yalnız bir gün açık kalır. Bugün dünyadaki vanilyanın neredeyse tamamı için insanlar bu çiçekleri tek tek elle döller.</p>'),
['dolle','Çiçeği elle dölle',{ek:'bel',html:`<img class="f" id="cf" data-src="vanilya/cicek.webp" alt=""><canvas id="cc" class="gk" data-tut="yan" tabindex="0" role="button" aria-label="Vanilya çiçeğinin içi. Üç hareketi sırayla yap."></canvas><div id="lb" aria-hidden="true"><i></i><span></span></div><div id="el" aria-hidden="true"></div><div id="gn" role="status"></div><div class="yz"><div class="u"><h2>Çiçeği elle dölle</h2><p class="nd">Vanilya çiçeği yalnız bir gün açık kalır. Bu sürede bir insan onu elle döllemezse meyve olmaz. Arılar bunu çok seyrek yapar.</p></div><div class="a"><div id="ad"><b id="an">1</b><div><h3 id="ah"></h3><p id="ap"></p></div></div><div id="sn" hidden><div class="b"><b id="sb"></b><p id="sp"></p></div><button class="dg" id="td">Bir daha dene</button></div></div></div><small class="et">Canlandırma. Gerçek bir çiçeğin fotoğrafından yapıldı.</small>`}],
Y('albius','Bu yöntemi kim buldu?','albius','Eski bir taş baskıda ceketli Edmond Albius, elinde vanilya dalı tutuyor','<h2>Bu yöntemi kim buldu?</h2>',B('12 yaşında','Edmond Albius bu üç hareketi 1841’de buldu. Hint Okyanusu’ndaki Réunion adasında köle bir çocuktu.')+H('Neden önemliydi?','Vanilya adaya Meksika’dan getirilmişti ama neredeyse hiç meyve vermiyordu. Edmond’un yolu yalnız birkaç saniye sürüyordu. Bugün de aynı hareketler yapılıyor.'),'Edmond Albius, 1863’te basılan resmi'),
Y('sonra','Edmond’a ne oldu?','heykel','Edmond Albius’un Réunion’daki bronz heykeli','','<h2>Edmond’a ne oldu?</h2>'+H('Buluşunu elinden almak istediler','Tanınmış bir botanikçi, yöntemi kendisinin gösterdiğini öne sürdü. Köle sahibi, Edmond’un hakkını savundu.')+H('1848’de özgür kaldı','Kölelik kalkınca Albius soyadını aldı.')+H('Hiç para kazanmadı','1880’de yoksulluk içinde öldü. Bugün adada bir heykeli var.'),'Réunion’daki heykeli'),
['cubuk','Çiçekten çubuğa',{ek:'bel',html:`<img class="f" id="c1" data-src="vanilya/hasat.webp" alt="Dalından salkım hâlinde sarkan yeşil vanilya çubukları"><img class="f" id="c2" data-src="vanilya/kuru.webp" alt="Güneşte kuruyan kapkara vanilya çubukları"><div class="yz"><div class="u"><h2>Çiçek ne zaman çubuk olur?</h2>${B('9 ay','Döllenen her çiçekten tek bir yeşil çubuk büyür. Toplanacak hâle gelmesi yaklaşık bu kadar sürer.')}</div><div class="a">${H('Yeşilken o koku yoktur','Çubuklar ısıtılır, terletilir, güneşte kurutulur ve aylarca dinlendirilir. Bu sırada kararır. Bildiğimiz vanilya kokusu da o zaman ortaya çıkar.')}</div></div><small class="et">Uganda’da kuruyan çubuklar</small>`}],
Y('pahali','Vanilya neden bu kadar pahalı?','cubuk','Kurutulmuş, kırışık, koyu kahverengi tek bir vanilya çubuğu','<h2>Vanilya neden bu kadar pahalı?</h2>'+H('Her çubuk ayrı bir çiçektir','O çiçeği de bir insan elle döllemiştir.'),B('220 çiçek','Bir kilo kuru vanilya için en az bu kadar çiçeği tek tek döllemek gerekir.')+H('Safrandan sonra ikinci','Vanilya çoğu zaman dünyanın en pahalı ikinci baharatı diye anılır. Kasırgalar ve hırsızlık yüzünden fiyatı bir yıldan öbürüne çok değişir.')),
Y('damga','Çubuklara neden damga vurulur?','damga','Dalında duran yeşil vanilya çubuklarının yakın görünüşü','<h2>Çubuklara neden damga vurulur?</h2>',H('Hırsızlara karşı','Dünyanın başlıca vanilya üreticisi Madagaskar’dır. Oradaki çiftçiler, çubuk daha daldayken üstüne iğnelerle kendi harflerini basar. Çalınan çubuğun kimin olduğu bu izden anlaşılır.')+B('Onda biri','Bir yıl, hasadın yaklaşık bu kadarının çalındığı tahmin edildi.'),'İğne izleri temsilîdir','<canvas id="dc" class="gk" aria-hidden="true"></canvas>'),
Y('gercek','Marketteki vanilya gerçek mi?','dondurma','Tahta üstünde, içinde minik koyu noktalar olan bir top vanilyalı dondurma','<h2>Marketteki vanilya gerçek mi?</h2>'+H('Çoğu zaman hayır','Satılan vanilya aromasının çoğu, fabrikada yapılan vanilindir. Gerçek vanilyanın payının yüzde 5’ten az olduğu sanılıyor.'),H('Dondurmadaki siyah noktalar ne?','Onlar çubuğun içindeki minik tohumlardır. Ama tek başlarına iyi vanilya kanıtı sayılmaz. Bazen kokusu alınmış, öğütülmüş çubuk da katılır.')),
Y('doga','Doğada onu kim döller?','ari','Yeşil sarı bir vanilya çiçeğinin içinden çıkan küçük siyah arı','<h2>Doğada onu kim döller?</h2>'+H('Hâlâ tartışılıyor','Vanilyanın anavatanı Meksika ve çevresidir. En güçlü adaylar orkide arılarıdır ama kanıt azdır.'),H('Bu arı onu döllüyor mu?','Büyük olasılıkla hayır. Meksika’daki gözlemlerde böyle iğnesiz arılar çiçeğe girdi ama onu dölleyemedi.')+B('%5','Meksika’da kendi hâline bırakılan çiçeklerin ancak yaklaşık bu kadarı meyve verdi.'),'Kosta Rika'),
['sss','Merak edilenler',{sss:[['Çiçek günün hangi saatinde açılır?','Sabah açılır, öğleden sonra kapanır. Döllenmezse ertesi gün düşer.'],['Bir işçi günde kaç çiçek döller?','Yüzlerce çiçek döller. Kesin sayı kaynaktan kaynağa değişiyor.'],['Vanilyayı elle ilk dölleyen Edmond muydu?','Hayır. Belçikalı botanikçi Charles Morren bunu 1836’da bir serada başardı. Tarlada işe yarayan hızlı yol ise Edmond’unkidir.'],['Bir kilo vanilya kaç kilo yeşil çubuktan çıkar?','Yaklaşık beş altı kilo yeşil çubuktan çıkar. Kuru bir çubuk 3 ile 4,5 gram arasındadır.'],['Vanilya aroması kunduzdan mı yapılır?','Hayır. Kunduzun bir salgısı vanilyayı andırır ama gıdada neredeyse hiç kullanılmaz.'],['Albius adı nereden geliyor?','Latincede “beyaz” demek olan “alba” sözcüğünden geldiği anlatılır.']]}],
Y('nereden','Vanilya nereden geldi?','tajin','Meksika’daki El Tajín’de basamaklı taş yapı','<h2>Vanilya nereden geldi?</h2>'+H('Önce Totonaklar yetiştirdi','Fotoğraftaki El Tajín, Meksika’nın eski vanilya bölgesindedir.')+H('Aztekler çikolataya kattı','Çikolata içeceğini vanilyayla tatlandırırlardı. Vanilyaya “kara çiçek” anlamına gelen bir ad vermişlerdi.')+H('Dünyaya elle yayıldı','Bitki başka ülkelere götürüldü. Bol çubuk vermesi için elle dölleme gerekti.'),'<button class="i" id="kay">Kaynaklar</button>','El Tajín, Meksika'),
],{k:['Florida Üniversitesi (IFAS) HS1348: Vanilya yetiştiriciliği, çiçeğin açılması ve elle dölleme','Amerikan Orkide Derneği: Vanilya çiçeğini dölleme','Plants dergisi 13 (2024) 2977: Vanilya çiçeğinde elle ve böcekle dölleme','PLOS ONE (2024): Yucatán’da vanilyanın doğal tozlaşması','Florida Entomologist 106 (2023): Vanilyayı ziyaret eden arılar','Karremans, Plants 13 (2024) 3203: Vanilyanın elle döllenmesinin tarihi','Linnean Society: Edmond Albius','National Geographic: Edmond Albius’un öyküsü','Europeana: Edmond Albius','FEMA: Vanilyanın yetiştirilmesi, toplanması ve kurutulması','Florida Üniversitesi EP656: Doğal vanilya özütü','The Conversation ve Smithsonian Magazine: Vanilya fiyatları','Time ve The World: Madagaskar’da vanilya hırsızlığı ve iğneli damga','Bristol Üniversitesi ve McGill Üniversitesi: Vanilin ve yapay aroma','NPR: Dondurmadaki vanilya tohumları','New York Botanik Bahçesi: Vanilyanın Meksika’daki geçmişi','ReVista (Harvard): Aztekler ve çikolata'],
n:'Kilo hesabı: Kuru vanilya ticaretinde yaklaşık yarım kiloda (453,6 gram) 100 ile 150 çubuk sayılır. Buna göre bir kiloda yaklaşık 220 ile 330 çubuk, yani en az o kadar döllenmiş çiçek vardır. Çubuklar küçükse sayı artar. Oyunun sonundaki dakika hesabı 220 çiçekle yapılır, çiçekler arasında yürüme süresi katılmaz. Dokuz ay, yüzde 5 ve onda bir gibi sayılar yaklaşıktır. Edmond’un 1841’deki buluşu, köle sahibinin sonradan yazdıklarından bilinir.',
f:['Kapak ve dölleme sahnesindeki çiçek: Smithsonian Gardens, SG-2007-0281, Vanilla planifolia. CC0','Edmond Albius’un resmi: Antoine Roussin, Album de l’Île de la Réunion, 1863. Wikimedia Commons, kamu malı','Heykel: A. P. Karremans, Plants 13 (2024) 3203, şekil 6. CC BY 4.0','Arı ve çiçek: Randy Domínguez Miranda, Plants 13 (2024) 3203, şekil 1. CC BY 4.0','Yeşil çubuklar (büyüme sahnesi ve damga sayfası): Augustine Fou. Flickr, CC BY 2.0','Daldaki çubuklar: Kent MacElwee. Flickr, CC BY 2.0','Kuruyan çubuklar ve vanilya bahçesi: jnissa. Flickr, CC BY 2.0. Uganda','Tek çubuk: Veganbaking.net. Flickr, CC BY-SA 2.0','Dondurma: a.pasquier. Flickr, CC BY-SA 2.0','El Tajín: Aleocana. Flickr, CC BY-SA 2.0'],
fn:'Fotoğraflar kırpıldı, renkleri canlandırıldı, bazıları yapay zekâyla büyütüldü ve kenarları uzatıldı. Çiçeğin siyah olan arka planı açık yeşile çevrildi. Dölleme sahnesinde dudak, perdecik ve polen fotoğraftan ayrılıp oynatıldı; perdeciğin arkasındaki dişi kısım ve ince çubuk çizimdir. Edmond Albius’un resmi kartın renklerine boyandı.'});
{const i=new Image;i.className='f';i.alt='';i.dataset.src='vanilya/bahce.webp';$('#sss').prepend(i)}
let M;const sn=()=>performance.now()/1000%600;
const ara=id=>{const ks=M.K.getBoundingClientRect().top,s=$('#'+id);return[$('.u',s).getBoundingClientRect().bottom-ks,$('.a',s).getBoundingClientRect().top-ks]};
/* yazının altındaki yumuşak zemin: [üst renk, üst koyuluk, alt renk, alt koyuluk, geçiş boyu] */
const AC='236,239,182',KY='34,48,14';
const ZM={kapak:[AC,0,'212,222,138',.94,50],sss:[KY,.5,KY,.5,200],dolle:[AC,.80,AC,.93,70],sonra:[KY,.25,KY,.97,130],cubuk:[KY,.80,'38,22,14',.95,96],damga:[KY,.78,KY,.93,90],gercek:['243,241,236',.5,'243,241,236',.94,64],doga:[KY,.74,KY,.95,120],nereden:['214,226,236',.55,'32,24,12',.86,90]},ZC={};
for(const id in ZM){const s=$('#'+id),c=ZC[id]=document.createElement('canvas');c.className='zm';c.width=4;c.setAttribute('aria-hidden','true');($('.yz',s)||$('h2',s)).before(c)}
const zemin=()=>{const{H}=M;for(const id in ZM){const[r1,ku,r2,ka,b]=ZM[id],c=ZC[id],[uy,ay]=id==='sss'?[H/2,H/2]:ara(id);c.height=Math.round(H);const x=c.getContext('2d'),R=(r,k)=>`rgba(${r},${k})`;
 let g=x.createLinearGradient(0,0,0,uy+80);g.addColorStop(0,R(r1,ku));g.addColorStop(uy/(uy+80),R(r1,ku*.88));g.addColorStop((uy+34)/(uy+80),R(r1,ku*.36));g.addColorStop(1,R(r1,0));x.fillStyle=g;x.fillRect(0,0,4,uy+80);
 const y0=ay-b;g=x.createLinearGradient(0,y0,0,ay+44);[[0,0],[.35,.24],[.7,.76],[1,1]].forEach(([k,v])=>g.addColorStop(k,R(r2,v*ka)));x.fillStyle=g;x.fillRect(0,y0,4,H-y0)}
 {const[u,a]=ara('cubuk'),o=(u+a)/2,s=$('#cubuk');s.style.setProperty('--o',o+'px')}
 {const[u,a]=ara('pahali');$('#pahali').style.setProperty('--po',(u+a)/2+'px')}
 {const[u,a]=ara('albius');$('#albius').style.setProperty('--pu',u+'px');$('#albius').style.setProperty('--pa',a+'px')}};
/* ---------- çiçeği dölle ---------- */
const C=new Cicek($('#cc')),d=C.d,O={as:0,il:0,yon:1,sure:0,bas:0,son:0,cy:0,cg:0};
const SY=(s)=>s.toFixed(1).replace('.',',');
const kam=(as,z=0)=>{const{W,H}=M,[u,a]=ara('dolle'),b=Math.max(120,a-u),m=(u+a)/2-H/2;const A=(x,y,bu)=>[x,y-m*bu,bu],g=A(1325,2330,Math.max(2060/W,1900/b)),y=A(1480,2235,Math.max(700/W,640/b));if(as<=0||as>2){const t=as?0:z*.45;return g.map((v,i)=>i===2?g[2]*Math.pow(y[2]/g[2],t):lerp(v,y[i],t))}return y};
const etiket=()=>{const e=$('#lb');const L=[[1440,2700,'dudak'],[1500,2256,'perdecik'],[1480,2160,'polen']][O.as];if(!L||O.son||O.il>.35||!C.iyi){e.classList.remove('v');return}const[x,y]=C.yer(L[0]+(O.as?-62:-330),L[1],M.W,M.H);$('span',e).textContent=L[2];e.style.transform=`translate(${Math.max(x,96)}px,${y}px)`;e.classList.add('v')};
const elYer=()=>{const e=$('#el');if(O.son||O.tut||O.as>2||!C.iyi){e.className='';return}const P=[[1440,2640],[1720,2380],[1490,2175]][O.as],[x,y]=C.yer(...P,M.W,M.H);e.style.left=Math.min(x,M.W-58)+'px';e.style.top=y+'px';e.className=O.as===2?'v do':O.as?'v sol':'v yan'};
const yaz=()=>{const k=O.as>2;$('#ad').hidden=k;$('#sn').hidden=!k;if(!k){dal($('#an'),''+(O.as+1));dal($('#ah'),ADIM[O.as][0]);dal($('#ap'),ADIM[O.as][1])}
 $('#dolle').classList.toggle('bs',O.sure>0||O.as>0);zeminD()};
let zeminD=()=>{if(M)zemin()};
const sifir=()=>{Object.assign(O,{as:0,il:0,sure:0,son:0,tut:null,ps:0,ip:0});Object.assign(d,{par:0,dud:0,prd:0,bas:0,leke:0,sol:0,cub:0,toz:0,s1:0,s2:0,gun:0,yb:.07});dal($('#gn'),'');yaz();const k=kam(0);[d.kx,d.ky,d.bu]=k};
const ilerle=()=>{Ses.vur([900,500,300][O.as],1.4,.10,.12);O.as++;O.il=0;O.tut=null;if(O.as===1){d.dud=1;O.cy=0}if(O.as===2)d.prd=1;if(O.as===3){O.son=.001;Ses.ton(520,.07,.5,'sine',0,780);const s=Math.max(.8,O.sure),dk=Math.max(1,Math.round(220*s/60));dal($('#sb'),SY(s)+' saniye');dal($('#sp'),`Çiçeği bu sürede dölledin. ${s<=4?'Usta bir işçi kadar hızlısın.':'Usta bir işçi bunu birkaç saniyede yapar.'} Bir kilo vanilya için en az 220 çiçek gerekir. Bu hızla, hiç durmadan ${dk} dakika uğraşırsın.`);navigator.vibrate?.(18);M.gb.hidden=true}
 yaz()};
const ipucu=()=>{const p=$('#ap');p.classList.remove('sal');void p.offsetWidth;p.classList.add('sal')};
{const c=$('#cc');let p=null;c.style.touchAction='none';
 c.addEventListener('pointerdown',e=>{if(O.as>2||!C.iyi)return;p=[e.clientX,e.clientY,O.il,0];c.setPointerCapture(e.pointerId)});
 c.addEventListener('pointermove',e=>{if(!p||O.as>2)return;const x=e.clientX-p[0],y=e.clientY-p[1];if(!p[3]&&Math.hypot(x,y)>7)p[3]=Math.abs(x)>Math.abs(y)*.9?1:2;if(p[3]!==1||O.as===2)return;const u=Math.min(M.W*.36,170);O.tut=1;if(!O.sure)O.sure=.01;
  if(O.as===0){if(Math.abs(x)>4&&O.il<.15)O.yon=x>0?1:-1;O.il=kis(p[2]+x*O.yon/u)}else O.il=kis(p[2]-x/u);
  if(O.il>=1){p=null;ilerle()}});
 const bit=e=>{if(!p){O.tut=null;return}const q=p;p=null;O.tut=null;if(e.type==='pointercancel')return;
  if(O.as===2&&q[3]!==2&&Math.hypot(e.clientX-q[0],e.clientY-q[1])<26){const r=M.K.getBoundingClientRect(),[x,y]=C.yer(1490,2175,M.W,M.H);if(Math.hypot(e.clientX-r.left-x,e.clientY-r.top-y)<Math.max(96,150/d.bu)){ilerle()}else ipucu()}
  else if(O.as<2){if(O.il>.42)O.git=1;else if(!q[3])ipucu()}};
 c.addEventListener('pointerup',bit);c.addEventListener('pointercancel',bit);
 c.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&O.as<3){e.preventDefault();if(!O.sure)O.sure=.01;O.as===2?ilerle():O.git=1}})}
$('#td').onclick=()=>{sifir();M.gb.hidden=false;Ses.vur(700,1,.06,.1)};
const son=t=>{ /* polen yapışır, çiçek solar, çubuk büyür */
 const s=t;d.bas=s<.16?yum(0,.16,s):1-yum(.34,.9,s);d.leke=yum(.14,.2,s);d.toz=kis((s-.16)/1.1);d.prd=1-.45*yum(.5,1.1,s);d.cub=1-yum(.0,.35,s);
 d.sol=yum(2.1,3.7,s);d.s1=yum(3.8,4.7,s);d.yb=lerp(.07,1,Math.pow(kis((s-4)/3.900),.8));d.s2=yum(8.7,9.800,s);d.gun=s>2&&s<7.900?(.5-.5*Math.cos((s-2)*lerp(5,15,kis((s-2)/3))))*yum(2,2.4,s)*(1-yum(7,7.900,s)):0;
 const g=Math.max(2,Math.round(Math.pow(kis((s-3.800)/4.100),1.3)*270));dal($('#gn'),s<1.1?'':s<2.1?'Polen yapıştı':s<3.900?'Ertesi gün çiçek soldu':s<7.900?g+'. gün':s<8.900?'Yaklaşık 9 ay sonra':'Aylarca kurudu ve karardı')};
const k0=x=>yum(.2,.6,x);
const dCiz=t=>{C.ciz(M.W,M.H,t);etiket();elYer()};
const dBoy=()=>{if(!C.iyi)return;tuval($('#cc'),M,O.oz||2)};
/* ---------- iğne damgası ---------- */
const NK={E:[31,16,16,30,16,16,31],A:[14,17,17,31,17,17,17]};
const DP=[];'EA'.split('').forEach((h,i)=>NK[h].forEach((r,y)=>{for(let x=0;x<5;x++)if(r>>(4-x)&1)DP.push([(x-2),(y-3)+(i-.5)*10,h1(i*50+y*7+x)])}));function h1(n){const s=Math.sin(n*127.1)*43758.5;return s-Math.floor(s)}
let dp=1;const damga=p=>{const c=$('#dc'),x=c.getContext('2d'),{W,H}=M,o=c.width/W;x.setTransform(o,0,0,o,0,0);x.clearRect(0,0,W,H);const w=1240,h=2334,k=Math.max(W/w,H/h),X=(W-w*k)/2,Y=(H-h*k)/2,[u,a]=ara('damga'),yo=(u+a)/2,s=Math.min((a-u-10)/19,W*.0265);
 const ek=y=>{const v=(y-Y)/(h*k);return X+w*k*(.592+.150*v+.03*v*v)};const ac=Math.atan2(ek(yo+60)-ek(yo-60),120);
 DP.forEach(([i,j,r],n)=>{const q=kis((p*1.25-n/DP.length)*9);if(q<=0)return;const yy=yo+j*s,xx=ek(yy)+i*s*.98,R=s*.36*(.92+.16*r)*(q<1?1.6-.6*q:1),jx=(r-.5)*1.1;x.save();x.translate(xx+jx,yy-i*s*Math.tan(ac)*.9);x.globalAlpha=Math.min(1,q*2);
  let g=x.createRadialGradient(0,0,R*.5,0,0,R*2.1);g.addColorStop(0,'rgba(92,74,20,.62)');g.addColorStop(.5,'rgba(120,104,34,.34)');g.addColorStop(1,'rgba(120,110,40,0)');x.fillStyle=g;x.beginPath();x.arc(0,0,R*2.1,0,7);x.fill();
  g=x.createRadialGradient(-R*.2,-R*.3,0,0,0,R);g.addColorStop(0,'#24120a');g.addColorStop(.7,'#3d2211');g.addColorStop(1,'#6a4a1e');x.fillStyle=g;x.beginPath();x.arc(0,0,R,0,7);x.fill();x.strokeStyle='rgba(240,248,190,.55)';x.lineWidth=Math.max(.6,R*.24);x.beginPath();x.arc(0,R*.12,R*1.08,.5,2.6);x.stroke();x.restore()})};
/* ---------- geçiş: iğneyle delinen sayfa pul gibi kopar ---------- */
const RK=[[14,17,19,21,25,17,14],[4,12,4,4,4,4,14],[14,17,1,2,4,8,31],[31,2,4,2,1,17,14],[2,6,10,18,31,2,2],[31,16,30,1,1,17,14],[6,8,16,30,17,17,14],[31,1,2,4,8,8,8],[14,17,17,14,17,17,14],[14,17,17,15,1,2,12]];
const IgneGec=()=>GecGL(`uniform int rk[14];
float dl(vec2 q,float r){return length(q)-r;}
float vur(float k){k=clamp(k,0.,1.);return k<=0.?0.:k*(1.+.5*sin(k*3.1416));}
/* kâğıdın içi < 0: delikler çıkarılmış uzaklık */
float delik(vec2 q,vec2 E,float S,float p){float d=1e4;float m=12.*S,ad=10.2*S;
 vec2 A=vec2(m),Bb=E-m,D=Bb-A;vec2 n=floor(D/ad),h=D/n;float per=2.*(D.x+D.y);
 for(int k=0;k<4;k++){vec2 c;float s;if(k<2){float x=clamp(floor((q.x-A.x)/h.x+.5),0.,n.x)*h.x+A.x;c=vec2(x,k==0?A.y:Bb.y);s=k==0?abs(x-E.x*.5)/D.x*.30:.72+(1.-abs(x-E.x*.5)/D.x*2.)*.28;}
  else{float yy=clamp(floor((q.y-A.y)/h.y+.5),0.,n.y)*h.y+A.y;c=vec2(k==2?A.x:Bb.x,yy);s=.15+(yy-A.y)/D.y*.57;}
  float r=3.5*S*vur((p-.03-.36*s)*22.);if(r>0.)d=min(d,dl(q-c,r));}
 float pi=min(E.x*.058,E.y*.034);vec2 c0=(q-E*vec2(.5,.47))/pi;for(int g=0;g<2;g++){vec2 z=c0-vec2(g==0?-3.4:3.4,0.);vec2 i=floor(z+.5);if(abs(i.x)<2.5&&abs(i.y)<3.5){int b=rk[g*7+int(i.y)+3];if(((b>>(2-int(i.x)))&1)==1){float sr=(float(g)*6.+i.x+2.)/11.;float r=.36*pi*vur((p-.08-.28*sr-.02*h1(i))*18.);if(r>0.)d=min(d,dl((z-i)*pi,r));}}}
 vec2 gz=q/(15.*S),gi=floor(gz);float hh=h1(gi);if(hh>.80){vec2 c=(gi+.5+(vec2(h1(gi+3.),h1(gi+7.))-.5)*.6)*15.*S;float u=length((c-E*vec2(.5,.47))/E.y);float r=mix(.9,1.6,h1(gi+1.))*S*vur((p-.16-.42*u-.05*hh)*16.);if(r>0.)d=min(d,dl(q-c,r));}
 return d;}
void main(){float S=en.x/393.;vec2 P=v*en;float e=smoothstep(.52,1.,p);e=e*e*(1.6-.6*e);float kp=smoothstep(.46,.54,p);
 float ac=e*.30*y;vec2 mz=en*vec2(.5,.5);vec2 q=P-mz-vec2(e*.10*en.x,-y*e*1.32*en.y);float cs=cos(ac),sn2=sin(ac);q=mat2(cs,-sn2,sn2,cs)*q;q=q/(1.-.10*kp*smoothstep(.5,.75,p))+mz;
 float m=12.*S;vec2 w=min(q-m,en-m-q);float ic=min(w.x,w.y);
 float d=delik(q,en,S,p);
 float al=smoothstep(-.7,.7,d);vec3 c=texture(a,clamp(q/en,0.,1.)).rgb;
 float kn=smoothstep(3.2*S,0.,d);c*=1.-.42*kn*step(0.,d);c+=vec3(.95,.98,.72)*.16*smoothstep(8.*S,1.*S,d)*(1.-kn);
 float ks=(q.x>=0.&&q.y>=0.&&q.x<=en.x&&q.y<=en.y)?1.:0.;
 float ici=smoothstep(-.7,.7,ic);
 float A=al*ici;                       /* kopan sayfa */
 /* kenarda kalan ince şerit yerinde solar */
 vec2 w0=min(P-m,en-m-P);float i0=min(w0.x,w0.y);float d0=delik(P,en,S,min(p,.5));float ser=(1.-smoothstep(-.7,.7,i0))*smoothstep(-.7,.7,d0)*(1.-smoothstep(.54,.74,p));
 if(kp<.001)A=al*ks;else A*=ks;
 vec3 r=c;r*=1.+.05*sin(q.x/en.x*3.)*e;
 vec2 qg=q-vec2(-10.,-16.)*S*(1.+e*2.);vec2 wg=min(qg-m,en-m-qg);float gg=kp*.34*smoothstep(-16.*S,22.*S,min(wg.x,wg.y))*(1.-A);
 vec4 k=vec4(r*A,A);k=k+vec4(vec3(.07,.09,.02)*gg,gg)*(1.-k.a);
 if(kp>0.){vec3 cs2=texture(a,v).rgb;k=k*(1.-ser)+vec4(cs2*ser,ser);}
 o=k;}`,1180,yon=>{for(let i=0;i<9;i++)Ses.vur(2600+300*(i%3),5,.05,.035,'bandpass',.05+i*.052);Ses.vur(1500,1.1,.10,.26,'bandpass',.62,500)},(g,u,m,e,n)=>{const s=n+1,L=[...RK[Math.floor(s/10)],...RK[s%10]];g.uniform1iv(u.rk||u['rk[0]'],L)});
M=new Motor({sn:{
dolle:{oyun:1,async yukle(){await 0;while(!M)await bekle(5);if(O.kur)return;O.kur=1;if(!await C.kur()){$('#dolle').classList.add('yok');$('#dolle .a').innerHTML='<ol id="uc">'+ADIM.map(([a,b],i)=>`<li><h3>${i+1}. ${a}</h3><p>${b}</p></li>`).join('')+'</ol>';$('.nd').insertAdjacentHTML('beforeend',' Usta bir işçi üç hareketi birkaç saniyede yapar.')}},
 gir(){if(!C.iyi){zemin();return}dBoy();sifir();dCiz(0)},boyut(){if(!C.iyi)return;dBoy();[d.kx,d.ky,d.bu]=kam(O.as,O.il);dCiz(0)},
 her(t,dt){if(!C.iyi)return;dt=Math.min(dt,.05);if(!sakin&&t>1){O.od=lerp(O.od||.016,dt,.05);if(O.od>.030&&(O.oz||2)>1&&++O.sy>40){O.oz=Math.max(1,(O.oz||2)*.8);O.sy=0;O.od=.016;dBoy()}}else O.sy=0;
  if(O.sure&&O.as<3)O.sure+=dt;
  if(O.as<2){if(O.git){O.il=Math.min(1,O.il+dt*3.4);if(O.il>=1){O.git=0;ilerle()}}else if(!O.tut&&O.il>0)O.il=Math.max(0,O.il-dt*2.4)}
  if(O.as===0){d.dud=O.il;d.yon=O.yon}else if(O.as<3){d.par=O.as===1?(1-k0(O.il))*(sakin?.8:.6+.4*Math.sin(sn()*4)):0;d.dud=1;O.cy=sakin?1:Math.min(1,O.cy+dt*2);d.cub=O.cy;const k=O.as===2?1:O.il,a=yum(0,1,O.cy);d.uc=[lerp(lerp(1960,1770,a),1512,k),lerp(lerp(2520,2394,a),2262,kis(k/.62))-66*yum(.5,1,k)];d.prd=yum(.48,1,k)}
  else{O.son+=dt*(sakin?9:1);son(sakin&&O.son>1?12:Math.min(O.son,12))}
  const K=O.as===3&&O.son<1.25&&!sakin?kam(2):kam(O.as,O.il),h=sakin?1:1-Math.exp(-dt*(O.as===3?3.2:5.5));d.kx=lerp(d.kx,K[0],h);d.ky=lerp(d.ky,K[1],h);d.bu=lerp(d.bu,K[2],h);
  if(O.as===3&&O.son>12.5)return;dCiz(sn())}},
damga:{gir(){tuval($('#dc'),M);dp=sakin?1:0;damga(dp)},boyut(){tuval($('#dc'),M);damga(dp)},her(t,dt){if(dp<1&&t>.25){dp=Math.min(1,dp+Math.min(dt,.05)/1.5);damga(dp)}}}},
gec:IgneGec(),
boyut(){if(M)zemin()},
async on(){window.M=M=this;await Promise.all([document.fonts.load('600 60px Kalnia','ÜĞİŞğı'),document.fonts.load('500 17px Niramit','ğşİ')]).catch(()=>0);yaz();kaynakBagla(this);zemin()}
});
