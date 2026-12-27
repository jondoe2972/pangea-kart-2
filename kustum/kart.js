'use strict';
/* Küstüm Otu */
const B=(r,m)=>`<div class="b"><b>${r}</b><p>${m}</p></div>`;
const Y=(id,ad,f,alt,u,a,et='',ic='')=>[id,ad,{ek:'bel',html:`${ic}<img class="f" ${id==='kapak'?'src':'data-src'}="kustum/${f}.webp" alt="${alt}"><div class="yz"><div class="u">${u}</div><div class="a">${a}</div></div>${et?`<small class="et">${et}</small>`:''}`}];
Kur('kustum','M12 21V5M12 9C8 9 6 7 5 4c4 0 6 1 7 5zm0 0c4 0 6-2 7-5-4 0-6 1-7 5zm0 7c-4 0-6-2-7-5 4 0 6 1 7 5zm0 0c4 0 6-2 7-5-4 0-6 1-7 5z',[
Y('kapak','Küstüm Otu','kapak','Küstüm otunun dört dallı yaprağı; dallardan biri kapanmış, üçü açık','<h1>Küstüm Otu</h1><p class="yan">Bu bitkiye dokununca yaprakları saniyeler içinde kapanır. Üstelik kası da siniri de yoktur.</p>',''),
['dokun','Dokun, küssün',{ek:'bel',html:`<canvas id="dal" data-tut="" role="img" aria-label="Çayırda gerçek bir küstüm otu yaprağı. Dokunduğun yerden başlayarak yaprakçıklar sırayla kapanır."></canvas><img id="yedek" class="f" alt="Çayırda bir küstüm otu yaprağı; iki dalı kapanmış, iki dalı açık" data-src="kustum/yedek.webp"><i class="gol"></i><div class="yz"><div class="u" aria-live="polite"><h2 id="gb"></h2><p id="gs"></p></div></div><div id="saat" class="yok" aria-hidden="true"><b>0</b> saat</div><button id="eter" class="dg yok" data-ses>Eter ver</button><small class="et" id="det">Canlandırma. Yaprak gerçek fotoğraftan.</small>`}],
Y('nasil','Kası yokken nasıl kapanır?','dik','Küstüm otunun bir dalı: dipteki yaprakçıklar kapanmış, uçtakiler hâlâ açık','<h2>Kası yokken nasıl kapanır?</h2>','<p>Her yaprakçığın dibinde küçük, şişkin bir eklem var.</p><p>Dokununca bu eklemdeki hücreler su kaybedip gevşer. Emri, bitkinin içinde ilerleyen elektrik işareti taşır.</p>'+B('0,1 saniye','İşaret ekleme vardıktan sonra yaprak bu kadar kısa sürede kapanır. Göz kırpmak kadar hızlıdır.')),
Y('neden','Neden kapanır?','cekirge','Kenarı kemirilmiş bir yaprağın üstünde yeşil bir çekirge','','<h2>Neden kapanır?</h2><p>En güçlü açıklamaya göre böceklerden korunmak için.</p>'+B('2022’deki deney','Bilim insanları bazı küstüm otlarının kapanmasını engelledi ve yanlarına çekirge koydu. Kapanamayan yapraklar çok daha fazla yendi.')+'<p>Kapanmanın su kaybını azalttığını düşünenler de var.</p>','Çekirge başka bir bitkinin yaprağında.'),
Y('bayilir','Bu bitki bayıltılabilir','eter','Soluk eflatun bir pusun içinde açık duran küstüm otu yaprağı','<h2>Bu bitki bayıltılabilir</h2><p>Eter, eskiden ameliyatlarda insanı uyutan maddeydi. Bilim insanları küstüm otunu cam bir kutuda eterli havaya koydu.</p>','<div class="iki">'+B('1 saat','Bitki bu sürenin sonunda dokunmaya hiç tepki vermedi.')+B('7 saat','Eter gidince bütün yapraklar bu süre içinde yeniden kapanmaya başladı.')+'</div>'),
Y('alisir','Dokunulmaya alışır mı?','alis','Aynı dal altı kez: ilk düşüşte kapalı, altıncı düşüşte bütünüyle açık','<h2>Düşmeye alışır mı?</h2><p>2014’te 56 bitki, 15 santimden yumuşak köpüğe defalarca düşürüldü.</p>','<p>Bitkiler 4-6 düşüşten sonra kapanmayı bıraktı. Bir ay sonra yine düşürüldüler, çoğu kapanmadı.</p><p><b>Bu gerçekten hafıza mı?</b> Bilim insanları hâlâ tartışıyor.</p>','','<ol class="sayi" aria-hidden="true"><li>1. düşüş</li><li>2. düşüş</li><li>3. düşüş</li><li>4. düşüş</li><li>5. düşüş</li><li>6. düşüş</li></ol>'),
Y('cicek','Çiçeği bir ponpon','cicek','Küstüm otunun pembe, top biçimli çiçeği yakından','<h2>Çiçeği bir ponpon</h2>','<p>Tek çiçek gibi görünür ama birçok minik çiçeğin birleştiği bir toptur. Pembe teller, uçlarında çiçek tozu taşıyan ince ipliklerdir.</p>'+B('Çoğu bir gün yaşamaz','Çiçek çoğu zaman açtığı gün solar. Çiçekçideki sarı mimoza ise başka bir bitkidir, bir akasya türüdür.')),
Y('gece','Gece de kapanır','gece','Karanlıkta dört dalı da kapanmış küstüm otu yaprağı','<h2>Gece de kapanır</h2><p>Kimse dokunmasa bile hava kararınca yapraklarını toplar, sabah yeniden açar.</p>',B('1729','Fransız bilim insanı de Mairan bitkiyi karanlık bir yere koydu. Yapraklar güneşi görmeden de her gün açılıp kapandı.')+'<p>Bu, canlıların içinde bir saat olduğunu gösteren ilk deney sayılır.</p>'),
Y('evde','Evde bakılır mı?','tarla','Yukarıdan, pembe çiçekli küstüm otlarıyla kaplı yer','<h2>Evde bakılır mı?</h2><p>Evet, aydınlık bir pencere önünde tohumdan yetişir. Kışın 13 derecenin altında bırakma; don onu öldürür.</p>',B('Yenmez','İçinde mimozin adlı zararlı bir madde var. Kedin ya da köpeğin yerse veterinere sor.')+B('Tarlada sevilmez','Tropik ülkelerde hızla yayılan bir yabani ottur.')),
['soru','Merak edilenler',{ek:'bel',html:`<div class="yz"><div class="a"><h2>Merak edilenler</h2><div class="kay sss">${[['Kapanınca ne zaman açılır?','Birkaç dakika ile yarım saat arasında. Ne kadar sert dokunursan o kadar uzun kapalı kalır.'],['Sık dokunmak zarar verir mi?','Bir kez dokunmak sorun değil. Ama kapalı yaprak daha az ışık alır ve daha az besin üretir. Durmadan dokunmak bitkiyi zayıflatabilir.'],['Acı duyar mı?','Beyni ve siniri yok. Acı duyduğunu gösteren bir kanıt da yok.'],['Böcek yer mi?','Hayır. Kapanarak böcek yakalayan bitki sinekkapandır. Küstüm otu böcekten korunur.'],['Anayurdu neresi?','Orta ve Güney Amerika ile Karayipler. Bugün dünyanın birçok sıcak bölgesinde yetişiyor.'],['Kaç yıl yaşar?','Evde genellikle her yıl tohumdan yeniden yetiştirilir. İki yıldan uzun yaşadığı pek görülmez.']].map(([q,a])=>`<button aria-expanded="false">${q}</button><div><p>${a}</p></div>`).join('')}</div><button class="i" id="kay">Kaynaklar ve fotoğraflar</button></div></div><img class="f" alt="Kapanmış bir küstüm otu dalı" data-src="kustum/kapali.webp">`}]
],{k:['Hagihara ve ekibi, Nature Communications, 2022: kalsiyum ve elektrik işareti, 0,1 saniye, çekirge deneyi','Yokawa ve ekibi, Annals of Botany, 2018: eter deneyi','Gagliano ve ekibi, Oecologia, 2014: düşürme deneyi; National Geographic: deneyin anlatımı','Biegler, 2018 ve Gagliano ekibinin yanıtı, 2018: hafıza tartışması','Cambridge Üniversitesi Botanik Bahçesi: gece kapanması ve de Mairan’ın 1729 deneyi','Singapur Ulusal Parklar Kurulu (NParks): çiçek, yayılış ve yeniden açılma süresi','Kraliyet Bahçecilik Derneği (RHS): en düşük sıcaklık','Hong Kong Hastane İdaresi: mimozin','Duke Bahçeleri: kapalı kalma süresi','PeerJ, 2017: kapalı yaprağın daha az ışık toplaması','IUCN Küresel İstilacı Türler Veritabanı','Wikipedia: Mimosa pudica'],
n:'Bitkinin bilimsel adı Mimosa pudica’dır. Yeniden açılma süresi kaynaktan kaynağa değişir. Dokunma sahnesinde kapanma sırası gerçeğe uygundur; açılma ve eterin etkisi hızlandırılmıştır. Düşme sayfasındaki altı kare de canlandırmadır, deneyin kendi fotoğrafları değildir. Hafıza deneyinin denetimlerini yetersiz bulan bilim insanları var.',
f:['Dört dallı yaprak (kapak, dokunma sahnesi, kapanma, eter, düşme ve gece sayfaları): John Tann, “Mimosa pudica leaves”, Flickr, CC BY 2.0','Çiçek: John Tann, “Mimosa pudica flower”, Flickr, CC BY 2.0','Yukarıdan çayır: Alex Popovkin, Bahia, Brezilya, Flickr, CC BY 2.0','Çekirge: kumon, “locust”, Flickr, CC BY 2.0'],
fn:'Yaprağın fotoğrafı büyütüldü, 143 yaprakçığı tek tek kesildi ve kapanma bu parçalarla canlandırıldı. Arkasındaki çayır aynı fotoğrafın başka yerlerinden tamamlandı. Eter ve gece sayfalarının rengi değiştirildi.'});
let M;const SK=!!sakin;
/* yumuşak zemin: yazının gerçek yerini ölçer, fotoğrafı orada sayfanın rengine götürür */
const SIS={neden:[['36,52,42',1,'a',100]],bayilir:[['236,212,236',.7,'u',70],['236,212,236',.72,'a',90]],cicek:[['24,44,12',.62,'u',110],['26,48,12',1,'a',110]],gece:[['14,30,20',.55,'u',110],['14,30,20',.8,'a',90]],evde:[['20,42,10',.86,'u',120],['20,42,10',.88,'a',130]]},ZC=[];
for(const id in SIS)for(const s of SIS[id]){const c=document.createElement('canvas');c.className='zm';c.setAttribute('aria-hidden','true');$('#'+id+' .yz').before(c);ZC.push([id,c,s])}
const yumus=(a,b,v)=>{v=kis((v-a)/(b-a));return v*v*(3-2*v)};
const yerles=()=>{if(!M||!M.W)return;const k=M.K.getBoundingClientRect(),H=M.H,ust=q=>$(q).getBoundingClientRect();
  for(const[id,c,[r,m,t,f]]of ZC){const h=c.height=240,x=(c.width=4,c.getContext('2d')),d=x.createImageData(4,h),q=r.split(',').map(Number),e=ust('#'+id+(t==='u'?' .u':' .a')),y0=e.top-k.top,y1=e.bottom-k.top;
    for(let j=0;j<h;j++){const Yy=(j+.5)/h*H,u=t==='u'?Yy-y1+4:y0+4-Yy,a=m*(1-yumus(0,f,u));for(let i=0;i<4;i++){const n=(j*4+i)*4;d.data[n]=q[0];d.data[n+1]=q[1];d.data[n+2]=q[2];d.data[n+3]=a*255}}x.putImageData(d,0,0)}
  /* düşme sayfası: altı dal iki yazının arasına sığar */
  const u=ust('#alisir .u').bottom-k.top,a=ust('#alisir .a').top-k.top;$('#alisir').style.setProperty('--ay',Math.round(u+10)+'px');const im=$('#alisir .f'),or=im.naturalWidth?im.naturalHeight/im.naturalWidth:.86,ah=Math.min(a-u-20,(M.W-24)*or);$('#alisir').style.setProperty('--ah',Math.round(ah)+'px');$('#alisir').style.setProperty('--ay',Math.round((u+a-ah)/2+2)+'px');$('#alisir').style.setProperty('--aw',Math.round(ah/or)+'px')};
/* ---- büyük etkileşim */
const cs=$('#dal'),dl=new Dal(cs,{sakin:SK}),glv=!!dl.g,et=$('#eter'),st=$('#saat');
if(!glv){cs.hidden=true;et.remove();st.remove()}else $('#yedek').remove();
const G={ev:0,z:0,oran:2,yn:0,ya:0,hazir:0,yazi:'',bek:0,gb:0,gor:1,
  yaz(h,s){if(this.yazi===h)return;this.yazi=h;dal($('#gb'),h);dal($('#gs'),s)},
  dg(a){et.classList.toggle('yok',!a)},
  bastan(){this.ev=0;this.z=0;this.yazi='';dl.eter=0;dl.saat=0;dl.dus=dl.dh=0;dl.dhd=0;dl.dt=1e9;dl.uyarik=0;for(const y of dl.Y){y.k=y.v=y.hedef=0;y.zam=1e9;y.bek=0}for(const p of dl.P)p.kap=p.it=p.ih=0;this.yaz('Dokun, küssün','Yaprakçıklar parmağının değdiği yerden sırayla kapanır. Bitki gerçekte de böyle yapar.');this.dg(0);st.classList.add('yok')},
  hedefKam(){const W=M.W,H=M.H,ks=H<620,ust=ks?118:H<800?150:166,alt=ks?84:104,a=(H-ust-alt+(ks?46:30))/1450,s0=Math.min(W/1118,a),s1=Math.min(W/1240,a*.97),p=yumus(0,1,dl.dus);return{s:lerp(s0,s1,p),x:lerp(-318,-265,p),y:12,oy:(ust-alt)/2}},
  vur(x,y){const z=dl.bul(x,y,34);if(!z)return 0;const yeni=z!==this.gz;this.gz=z;if(!yeni&&dl.t-dl.son<.5)return 1;
    if(this.ev<2||this.ev===5){if(z.k<.5){dl.dokun(z);Ses.vur(1500+R()*600,1.2,.05,.09,'bandpass');if(this.ev===5){this.ev=6;this.z=0;st.classList.add('yok');this.yaz('Yeniden küstü','Deneydeki bitkiler de eter gittikten sonraki 7 saat içinde yeniden kapanmaya başladı.')}else if(!this.ev){this.ev=1;this.z=0}}else dl.son=dl.t}
    else if(this.ev===3||this.ev===2&&this.z>2.2){dl.dokun(z,0);Ses.vur(420,1.4,.04,.08,'bandpass');if(this.ev===2){this.ev=3;this.z=0;this.yaz('Kıpırdamıyor','Eterli havada bir saat kalan küstüm otu dokunmaya hiç tepki vermedi.')}}
    else if(this.ev===6&&z.k<.5)dl.dokun(z);return 1},
  ver(){if(this.ev>1&&this.ev<6||this.ev<1)return;this.ev=2;this.z=0;this.dg(0);dl.acil(1.7);this.yaz('Şimdi eterli havada','Eter, eskiden ameliyatlarda insanı uyutan maddeydi. Biraz bekle, sonra dokun.');dl.saat=0;Ses.vur(900,.6,.05,1.6,'bandpass',0,300)},
  adim(dt){this.z+=dt;const z=this.z,kap=dl.Y.reduce((a,y)=>a+(y.k>.6),0)/dl.Y.length;
    /* yaprakçık sesleri: çok hafif çıtırtı */let n=0;for(const y of dl.Y)if(y.ses){y.ses=0;if(n++<2)Ses.vur(2300+y.r1*2200,2,.016,.035,'bandpass',R()*.02)}
    if(this.ev===1||this.ev===6){if(kap>.9&&!this.kp){this.kp=1;this.kz=dl.t}if(dl.uyarik&&this.kp&&dl.t-Math.max(this.kz,dl.son)>3.2){dl.acil(5.5);this.kp=0;if(this.ev===1)this.yaz('Yavaşça açılıyor','Burada hızlandırdık. Gerçekte birkaç dakika ile yarım saat sürer.')}
      if(this.ev===1&&dl.uyarik&&kap>.12&&kap<.97)this.yaz('İşaret ilerliyor','Şimdi öbür dallara ve sapa doğru gidiyor.');if(this.ev===1&&dl.uyarik&&kap>.97)this.yaz('Küstü','Sap da dibindeki eklemden aşağı düştü. Birkaç saniye dokunma, açılsın.');
      if(z>4.6&&this.ev===1)this.dg(1)}
    else if(this.ev===2){st.classList.add('yok');dl.eter=yumus(.2,2,z);if(z>2.4)this.yaz('Dokun bakalım','Eterli havada bir saat geçti. Yaprağa istediğin kadar dokun.');if(z>14){this.ev=3;this.z=0}}
    else if(this.ev===3){if(z>4.2){this.ev=4;this.z=0;st.classList.remove('yok');this.yaz('Eteri çektik','Bitkinin kendine gelmesini bekliyoruz.')}}
    else if(this.ev===4){const q=yumus(0,3.4,z);dl.saat=q>=1?0:q;dl.eter=1-q;dal(st.firstChild,String(Math.round(q*7)));if(z>3.5){dl.saat=0;dl.eter=0;this.ev=5;this.z=0;this.yaz('Şimdi yine dokun','Eter dağıldı, aradan 7 saat geçti.')}}
    else if(this.ev===5&&z>1.6)st.classList.add('yok')},
  kur(dt){dl.adim(SK?dt*.8:dt);this.adim(dt);dl.kam=this.hedefKam()},
  ciz(){if(glv&&this.hazir){dl.o=cs.width/M.W;dl.ciz()}},
  boyut(){if(!M||!glv)return;tuval(cs,M,this.oran);dl.kam=this.hedefKam();this.ciz()}};
if(glv){et.addEventListener('click',()=>G.ver());
 let id=null,sx,sy;const yer=e=>{const r=cs.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
 cs.addEventListener('pointerdown',e=>{if(!e.isPrimary)return;id=e.pointerId;[sx,sy]=yer(e);G.gz=null;G.vur(sx,sy)});
 cs.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;const[x,y]=yer(e),n=Math.max(1,Math.ceil(Math.hypot(x-sx,y-sy)/14));for(let i=1;i<=n;i++)G.vur(sx+(x-sx)*i/n,sy+(y-sy)*i/n);sx=x;sy=y});
 const bit=e=>{if(e.pointerId===id)id=null};cs.addEventListener('pointerup',bit);cs.addEventListener('pointercancel',bit)}
else{$('#gb').textContent='Dokununca küser';$('#gs').textContent='Yaprakçıklar dokunulan yerden sırayla kapanır, sonra sap aşağı düşer. Birkaç dakika sonra yeniden açılır.'}
/* ---- geçiş: sayfa ortadaki damara doğru, yaprakçıklar gibi çift çift kapanır; altından yeni sayfa çıkar */
let ykR=null,ykD=null,ykG=null;const ykAl=()=>ykR||(ykR=GL.yuk('kustum/yaprakcik.webp').then(i=>ykR=i).catch(()=>ykR=null));
const gecis=GecGL(`uniform sampler2D yk;const float N=13.;
void main(){float yy=y>0.?v.y:1.-v.y,or=en.x/en.y;float d=max(0.,(p-.80)/.20);d=d*d;float X=(v.x-.5)*or,Yk=yy-d*1.35;X+=d*.10*(1.-yy);
 float sg=X<0.?-1.:1.,ax=abs(X),R=or*.5;vec4 c=vec4(0.);float gol=0.;
 /* damar */
 float dm=smoothstep(.02,.20,p),dw=(.0046+.0022*Yk)*dm;
 if(Yk<1.02&&Yk>-.04&&ax<dw){float q=ax/dw;c=vec4(mix(vec3(.62,.44,.27),vec3(.30,.22,.10),q*q)*(.85+.3*gur(vec2(X*900.,Yk*60.))),1.);}
 for(float j=0.;j<N;j++){float i=N-1.-j;float h=1.-(i+.5)/N;
  float q=clamp((p-.03-i*.0325-(sg>0.?.012:0.))/.33,0.,1.),e=q*q*(3.-2.*q);
  float cf=cos(e*1.40),th=e*.98,ct=cos(th),s=sin(th);vec2 P=vec2(ax,Yk-h);
  float r=(P.x*ct-P.y*s*cf)/cf,w=(P.x*s+P.y*ct*cf)/cf;
  float m=smoothstep(.0,.22,q),L=R*mix(1.,.92,m),hb=.5/N,hw=hb*mix(1.,1.18,m);
  float gr=length(vec2(pow(max(r/L*2.-1.,-1.),3.),w/hw*.92));if(q>.01&&r>-.02)gol=max(gol,.42*m*smoothstep(1.25,.55,length(vec2(pow(abs((r-.012)/L*2.-1.),3.),(w-.014)/hw*.85))));
  if(r<0.||r>L*1.0005||abs(w)>hw)continue;
  vec2 tu=vec2(r/L,(sg>0.?w:-w)/hw*.5+.5);vec4 t=textureLod(yk,tu,1.);
  float al=mix(step(abs(w),hb+.0004),t.a,m);if(al<.02)continue;
  vec2 pu=vec2(sg*r/or+.5,clamp(h+w,0.,1.));if(y<0.)pu.y=1.-pu.y;vec3 k=textureLod(a,clamp(pu,0.,1.),0.).rgb;
  vec3 yp=t.rgb/max(t.a,.05);k=mix(k,yp*vec3(1.02,1.,1.05),smoothstep(.02,.42,q));
  k*=mix(1.,.62+.42*cf+.10*sg*e,e)*mix(1.,.74+.34*smoothstep(-.9,.7,w/hw),e);k*=mix(1.,smoothstep(-.12,.28,r/L)*.5+.5,m);
  c=vec4(k,1.)*al+c*(1.-al);}
 c=c+vec4(0.,0.,0.,gol*(1.-d))*(1.-c.a);o=c*(1.-smoothstep(.985,1.,p));}`,1200,()=>{for(let i=0;i<11;i++)Ses.vur(1500+R()*1700,1.8,.02,.07,'bandpass',.05+i*.055+R()*.012);Ses.vur(300,.8,.07,.45,'lowpass',.72,110)},(g,u)=>{if(!ykR||ykR.then)return;g.activeTexture(g.TEXTURE1);if(ykG!==g){ykG=g;ykD=GL.doku(g,ykR,{alfa:true,mip:true})}g.bindTexture(g.TEXTURE_2D,ykD);u.yk&&g.uniform1i(u.yk,1);g.activeTexture(g.TEXTURE0)});
$('#alisir .f').addEventListener('load',()=>yerles());
const sn={kapak:{async yukle(){await 0;while(!M)await bekle(5);ykAl()}},
 dokun:{oyun:glv?1:0,async yukle(){while(!M)await bekle(5);if(glv){try{await dl.yukle();G.hazir=1}catch(e){}}G.boyut()},gir(){if(glv){G.bastan();G.boyut()}},boyut(){G.boyut()},dur(){G.ciz()},
  her(z,dt){if(!glv)return;dt=Math.min(dt||0,.05);G.kur(dt);G.ciz();
   /* yavaş telefonda çözünürlük düşer */if(dt>0){G.yn++;G.ya+=dt;if(G.yn>=45){const o=G.ya/G.yn;G.yn=G.ya=0;if(o>.026&&G.oran>1){G.oran=Math.max(1,G.oran*.8);tuval(cs,M,G.oran)}}}}}};
new Motor({sn,gec:async function(...a){if(!ykR||ykR.then){await Promise.race([ykAl(),bekle(400)])}return gecis.apply(this,a)},boyut(){yerles()},async on(){window.M=M=this;kaynakBagla(this);await Promise.race([Promise.all(['800 40px "Life Savers"','500 18px Varta','700 18px Varta'].map(f=>document.fonts.load(f,'Şğıİ'))),bekle(2500)]).catch(()=>{});yerles();document.fonts.addEventListener?.('loadingdone',()=>yerles());glv&&G.bastan();G.boyut()}});
