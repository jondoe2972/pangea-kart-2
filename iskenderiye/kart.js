'use strict';
/* İskenderiye Feneri */
const Y=(id,ad,f,alt,u,a,et='',ic='')=>[id,ad,{ek:'bel',html:`<img class="f" data-src="iskenderiye/${f}${UZANTI_(f)}" alt="${alt}">${ic}<div class="yz"><div class="u">${u}</div><div class="a">${a}</div></div>${et?`<small class="et">${et}</small>`:''}`}];
const B=t=>`<b class="by">${t}</b>`;
Kur('iskenderiye','M5 21.500h14M7 21.500L8 12h8l1 9.500M9 12l.6-5h4.800l.6 5M10.500 7V4.500h3V7M12 4.500V2',[
['kapak','İskenderiye Feneri',{ek:'bel',html:`<img class="f" src="iskenderiye/kapak.avif" alt="İskenderiye Feneri canlandırması: dört köşe gövde, sekizgen orta kat, yuvarlak üst kat; önünde eski bir yelkenli"><div class="yz"><div class="u"><h1><span>İskenderiye</span><span>Feneri</span></h1></div><div class="a"><p>Dünyanın Yedi Harikası’ndan biriydi. Yaklaşık 1.600 yıl ayakta kaldı. Taşları bugün denizin dibinde.</p></div></div><small class="et">Canlandırma</small>`}],
['cikar','Feneri denizden çıkar',{ek:'bel',html:`<img id="yedek" class="f" data-src="iskenderiye/yedek.avif" alt="Alacakaranlıkta tepesinde ateş yanan İskenderiye Feneri canlandırması" hidden><canvas id="sahne" data-tut="yan" role="button" tabindex="0" aria-label="Denizin dibindeki taş. Dokununca yükselir ve fenerdeki yerine oturur."></canvas>
<div id="ilk"><h2>Feneri denizden çıkar</h2><p>Fenerin taşları hâlâ denizin dibinde. Dokun, yerlerine dönsün.</p></div><i id="nok" aria-hidden="true"></i><p id="soz" role="status"></p><div id="bit" inert><p>Gece olunca tepesinde ateş yandı. Gemiler limanı bu ışıkla buldu.</p><button id="bir">Baştan kur</button></div><small class="et">Canlandırma. Biçim, eski paralara ve metinlere dayanır.</small>`}],
Y('boy','Ne kadar yüksekti?','galata','Galata Kulesi; arkasında aynı ölçekte İskenderiye Feneri’nin canlandırması',`<h2>Ne kadar yüksekti?</h2>${B('100–140<br>metre')}`,'<p>Kesin boyu bilinmiyor. En az 100 metre olduğu, belki 140 metreyi bulduğu düşünülüyor.</p><p>Galata Kulesi 67 metredir. Fener yanında dursaydı, en az bir buçuk katı yükselirdi.</p>','Canlandırma. Ölçek yaklaşıktır.'),
Y('kim','Kim yaptırdı?','kral','1572 tarihli gravür: mimar elindeki çizimi krala gösteriyor','<h2>Kim yaptırdı?</h2><p>Mısır kralı I. Ptolemaios başlattı, oğlu II. Ptolemaios bitirdi. Yıl yaklaşık MÖ 280’di.</p>','<p>Mimarı olarak Knidoslu Sostratos anılır. Knidos bugün Muğla’nın Datça ilçesindedir.</p><p>Anlatılana göre Sostratos adını taşa kazıdı, üstünü sıvayla kapattı ve sıvaya kralın adını yazdı. Yıllar sonra sıva döküldü, altından kendi adı çıktı.</p>','Gravür, 1572'),
Y('nerede','Nerede duruyordu?','uydu','İskenderiye limanının uydu görüntüsü','<h2>Nerede duruyordu?</h2><p>Mısır’da, İskenderiye limanının ağzındaki Pharos Adası’nda. Ada zamanla karayla birleşti.</p>','<p>Adanın adı başka dillere “fener” diye geçti. Fransızlar fenere hâlâ “phare”, İtalyanlar “faro” der.</p>','Uydu görüntüsü, 2023','<div id="yaz"><b class="ku" data-x=".478" data-y=".4595"><i></i>Fener</b><b class="de" data-x=".56" data-y=".37">Akdeniz</b><b data-x=".61" data-y=".527">Liman</b></div>'),
Y('isik','Işığı nasıl yanardı?','isik','1572 tarihli gravürde fenerin tepesinden çıkan alevler ve duman','',`<h2>Işığı nasıl yanardı?</h2><p>Tepesinde ateş yakılırdı. Ne yakıldığı bilinmiyor. Mısır’da odun azdı, bu yüzden yağ kullanıldığını düşünenler var.</p>${B('47 km')}<p>Işığın bu kadar uzaktan göründüğü aktarılır. Aynasıyla düşman gemilerini yaktığı ise yalnızca bir Orta Çağ hikâyesidir.</p>`,'Gravür, 1572. Ustası feneri hiç görmedi.'),
Y('yikim','Nasıl yıkıldı?','yikim','Üst katları yıkılmış fenerin canlandırması','<h2>Nasıl yıkıldı?</h2><p>Bir günde değil, yüzyıllar içinde. Her deprem ondan bir parça götürdü.</p>','<ol id="yl">'+[['796','Bilinen ilk hasar'],['950’ler','Art arda depremler'],['1303','Girit’teki dev deprem büyük bölümünü yıktı'],['1349','Gezgin İbn Battuta geldiğinde kapısına bile çıkılamıyordu']].map(([a,b])=>`<li><b>${a}</b><span>${b}</span></li>`).join('')+'</ol>','Canlandırma'),
Y('tas','2025’te ne çıkarıldı?','dalgic','Güneş ışığının süzüldüğü derin mavi suda bir dalgıç',`<h2>2025’te ne çıkarıldı?</h2>${B('22 dev taş')}`,'<p>Temmuz 2025’te denizden kaldırıldılar. En ağırı yaklaşık 80 ton, yani 13 fil kadardı. Aralarında dev bir kapının parçaları vardı.</p><p>Taşlar üç boyutlu olarak taranıyor. Amaç, feneri bilgisayarda parça parça yeniden kurmak.</p>','Fotoğraf temsilî'),
Y('kale','Yerinde bugün ne var?','kale','Deniz kıyısındaki Kayıtbay Kalesi, önünde dalgakıran taşları','<h2>Yerinde bugün ne var?</h2>','<p>Kayıtbay Kalesi var. Memlük sultanı Kayıtbay, 1477’de tam fenerin yerine yaptırmaya başladı.</p><p>Duvarlarında fenerin taşlarının da kullanıldığı kabul ediliyor. Kalanlar kalenin hemen önünde, 6–8 metre derinde yatıyor.</p>'),
Y('soru','Merak edilenler','liman','İskenderiye limanında renkli tekneler, arkada Kayıtbay Kalesi','','<h2>Merak edilenler</h2><div class="kay sss">'+[['Biçimini nereden biliyoruz?','Eski metinler üç katlı bir kule anlatır: altta dört köşe, ortada sekizgen, üstte yuvarlak. İskenderiye’de MS 2. yüzyılda basılan paralarda da resmi vardır.'],['Dünyanın en yüksek yapısı mıydı?','Hayır, Büyük Piramit ondan yüksekti. Yine de döneminin en yüksek yapılarından biriydi.'],['Tepesinde heykel var mıydı?','Büyük olasılıkla vardı. Kimin heykeli olduğu ise tartışılıyor.'],['Büyük İskender mi yaptırdı?','Hayır. İskender şehri kurdu, fener onun ölümünden sonra yapıldı.'],['Denizde başka ne var?','Sütunlar, sfenksler ve dev heykeller var. Hepsi fenerin parçası olmayabilir, bazıları başka yapılardan kalmış olabilir.'],['Yedi Harika’dan ayakta kalan var mı?','Evet, yalnız biri: Giza’daki Büyük Piramit.']].map(([q,a])=>`<button aria-expanded="false">${q}</button><div><p>${a}</p></div>`).join('')+'</div><button class="i" id="kay">Kaynaklar ve fotoğraflar</button>')
],{k:['World History Encyclopedia: Lighthouse of Alexandria','Wikipedia: Lighthouse of Alexandria; Citadel of Qaitbay','Archaeology Magazine, Temmuz 2025: denizden çıkarılan taşlar','Live Science ve Artnet News, 2025: PHAROS projesi, 22 blok','Fransa Kültür Bakanlığı: İskenderiye su altı arkeolojisi','Fordham Üniversitesi: İbn Battuta’nın yolculukları','Mısır Turizm ve Eski Eserler Bakanlığı: Kayıtbay Kalesi','History.com: How the Lighthouse of Alexandria worked'],
n:'Fenerin yüksekliği, yapım yılı ve ışığının ne kadar uzaktan göründüğü kaynaklarda değişir. Fil karşılaştırması 6 tonluk bir file göre hesaplandı.',
f:['Kapak, etkileşim, yıkım ve Galata’nın arkasındaki fener: bu kart için hazırlanan bilgisayar canlandırması. Taş, kum ve kaya dokuları, tepedeki heykelin modeli ve gökyüzü fotoğrafları: Poly Haven, CC0','Galata Kulesi: gripso_banana_prune, Flickr, CC BY-SA 2.0','Kral ile mimar ve fenerin tepesi: Philips Galle, Maarten van Heemskerck’in çiziminden, 1572. National Gallery of Art, Washington, CC0','Uydu: değiştirilmiş Copernicus Sentinel verisi, 2023','Dalgıç: Tim Sheerman-Chase, Flickr, CC BY 2.0','Kayıtbay Kalesi: Rockstar.Working, Flickr, CC BY 2.0','Liman: american_rugbier, Flickr, CC BY-SA 2.0'],
fn:'Fotoğraflar kırpıldı, büyütüldü ve renkleri değiştirildi. Galata sayfasındaki birleştirme CC BY-SA 2.0 ile paylaşılır.'});
let M;const yumus=(a,b,v)=>{v=kis((v-a)/(b-a));return v*v*(3-2*v)},ic=v=>v*v*v,dis=v=>1-(1-v)**3;
/* yazının altını fotoğrafın kendi renginden açan ya da koyultan yumuşak alan */
const SIS={kapak:['36,72,98',.55,'a',90],boy:['226,233,240',.95,'a',80],kim:['222,211,196',.97,'ua',70],nerede:['238,232,226',.95,'a',80],isik:['222,211,196',.98,'a',60],yikim:['34,60,80',.72,'a',110],tas:['6,60,84',.55,'a',120],kale:['236,226,222',.96,'ua',70],soru:['239,233,230',1,'a',40]},ZC={};
for(const id in SIS){const c=ZC[id]=document.createElement('canvas');c.className='zm';c.setAttribute('aria-hidden','true');$('#'+id+' .yz').before(c)}
const sisler=()=>{if(!M||!M.W)return;const k=M.K.getBoundingClientRect(),H=M.H;for(const id in SIS){const[r,m,t,f0]=SIS[id],c=ZC[id],h=c.height=240,x=c.getContext('2d');c.width=2;const d=x.createImageData(2,h),R=r.split(',').map(Number);
  const kut=[...t].map(q=>{const e=$('#'+id+(q==='u'?' .u':' .a')).getBoundingClientRect(),a=e.top-k.top,b=e.bottom-k.top;return q==='u'?[-1e4,b,f0||105]:[a+2,1e4,f0||110]});
  for(let j=0;j<h;j++){const y=(j+.5)/h*H;let a=0;for(const[y0,y1,f]of kut)a=Math.max(a,m*(1-yumus(0,f,Math.max(y0-y,y-y1,0))));for(let i=0;i<2;i++)d.data.set([...R,a*255],(j*2+i)*4)}x.putImageData(d,0,0)}};
/* ---- feneri denizden çıkar */
const sah=new FenerS.S($('#sahne')),glv=!!sah.g;if(!glv){$('#sahne').hidden=true;$('#yedek').hidden=false;$('#cikar').classList.add('glsiz');$('#bit p').textContent='Dört köşe gövdenin üstünde sekizgen, en üstte yuvarlak bir kat vardı. Gece tepesinde ateş yanardı. Taşları hâlâ denizin dibinde.'}
const KAT=[{lo:4,hi:100,bn:58,g0:[4,30,122],g1:[0,42,122],ak:[0,.18],yr:[-2,-19,27],m:'Önce dört köşe gövde yükseldi.'},{lo:112,hi:169,bn:62,g0:[2,36,134],g1:[0,82,92],ak:[.18,.55],yr:[-4,-8,86],m:'Üstüne sekizgen kat geldi.'},{lo:182,hi:226,bn:78,g0:[0,42,140],g1:[0,106,62],ak:[.55,.92],yr:[-1,-4,107],m:'En üste yuvarlak kat oturdu.'}];
const SON={g0:[0,112,40],g1:[0,51,206]};
const Oy={i:0,d:'dip',s:0,z:0,ol:1,yn:0,ya:0,p:[],
  bas(){this.i=0;this.d='dip';this.s=0;this.p=[];const h=sah.h||(sah.h={});Object.assign(h,{yl:-1,kam:0,kay:0,ak:0,ge:0,at:0,isi:0,T:-99,Tb:0,Tu:0,g:[.62,.6,.6]});this.gor(KAT[0].g0);$('#cikar').className=$('#cikar').className.replace(/ ?(oyna|bitti|ilkdok)/g,'');$('#bit').inert=true;dal($('#soz'),'');this.ipucu()},
  gor(g){const h=sah.h;h.cx=g[0];h.cz=g[1];h.H=g[2]},
  gorA(a,b,q){this.gor(a.map((v,i)=>i===2?Math.exp(lerp(Math.log(v),Math.log(b[i]),q)):lerp(v,b[i],q)))},
  or(){return M.W/M.H},
  ipucu(){if(!glv||!M)return;const y=sah.yer(FenerS.YER[this.i]?.slice(0,3)||[0,0,0],this.or()),e=$('#nok');e.style.left=y.x*100+'%';e.style.top=y.y*100+'%';e.classList.toggle('ac',this.d==='dip')},
  dokun(){if(this.d!=='dip')return;if(sakin){this.sade();return}this.d='kalk';this.s=0;this.v=0;$('#cikar').classList.add('oyna','ilkdok');$('#nok').classList.remove('ac');dal($('#soz'),'');
    Ses.vur(70,.7,.5,1.3,'lowpass',0,46);Ses.vur(210,.6,.14,1.5,'bandpass',.1,120);Ses.ton(42,.18,1.6,'sine',.1,58)},
  /* azaltılmış hareket: katlar yer değiştirmeden belirir */
  sade(){const k=KAT[this.i],h=sah.h;this.d='sade';$('#cikar').classList.add('oyna','ilkdok');$('#nok').classList.remove('ac');Object.assign(h,{yl:2,T:k.hi+4,Tb:k.hi+4,Tu:0,ak:k.ak[1]});this.gor(SON.g1);dal($('#soz'),k.m);this.ciz();setTimeout(()=>{if(this.d!=='sade')return;if(++this.i>2){Object.assign(h,{ak:1,ge:.85,at:1,isi:1,T:250,Tb:250});this.d='bitti';this.son()}else{this.d='dip';h.yl=-1;h.g[this.i-1]=0;$('#cikar').classList.remove('oyna');this.ipucu()}this.ciz()},2200)},
  tane(o){if(this.p.length<300)this.p.push(o)},
  /* kum bulutu */
  kum(y,n,g=1){for(let k=0;k<n;k++){const u=R()*2-1;this.tane({x:y.x+u*y.b*1.05*g/this.or(),y:y.y+y.b*(.36+.12*R()),vx:u*.035+(R()-.5)*.03,vy:-.012-.045*R(),b:.03+.05*R(),bb:.085+.06*R(),s:R(),r:[.20,.27,.215],a:.20+.17*R(),m:1.6+1.7*R(),t:0,su:1})}},
  /* damla */
  dam(y,n,g=1){for(let k=0;k<n;k++){const u=R()*2-1;this.tane({x:y.x+u*y.b*1.0/this.or(),y:y.y+y.b*(.25+.2*R())*g,vx:(R()-.5)*.03,vy:.02+.1*R(),b:.004+.006*R(),bb:.004,s:-1,r:[.78,.86,.88],a:.55,m:.75,t:0,ag:1.25})}},
  sicra(x,n){for(let k=0;k<n;k++){const u=R()*2-1,g=k%4===0;this.tane({x:x+u*.36,y:sah.h.yl+.01,vx:u*.28,vy:-(.25+.65*R()*(1-u*u*.6)),b:g?.05:.005+.008*R(),bb:g?.13:.006,s:g?R():-1,r:g?[.80,.87,.88]:[.9,.95,.96],a:g?.30:.75,m:g?.8:1.1,t:0,ag:1.5})}},
  nokta(dt,dk){const L=[];for(const q of this.p){q.t+=dt;if(q.t>q.m)continue;q.vy+=(q.ag||0)*dt;if(q.su){q.vx*=1-dt*.7;q.vy*=1-dt*.7;q.vy+=.006*dt;q.y+=dk}q.x+=q.vx*dt;q.y+=q.vy*dt;const u=q.t/q.m,ck=sah.h.yl;if(q.su?q.y<ck:q.y>ck+.02&&q.vy>0)continue;L.push({...q,b:lerp(q.b,q.bb,dis(u)),a:q.a*Math.min(1,u*7)*(1-u)**1.3})}this.p=this.p.filter(q=>q.t<q.m);sah.h.n=L},
  /* taşın durumu: ekranda yeri (x,y), büyüklüğü (b: bir metre, ekran boyu cinsinden) */
  taslar(z){const h=sah.h,L=[];for(let j=2;j>this.i||j===this.i&&this.d==='dip';j--){if(j<this.i)break;const Yj=FenerS.YER[j],y=sah.yer(Yj.slice(0,3),this.or());if(y.y<1.4&&h.yl<.9)L.push({i:j,D:donD(Yj[3],Yj[4],Yj[5]),x:y.x,y:y.y,b:y.b,pk:1/y.z,w:Yj.slice(0,3),uz:y.z,vur:j===this.i?.16+.16*Math.sin(z*2.2):0})}if(this.on)L.push(this.on);h.taslar=L},
  son(){dal($('#soz'),'');$('#cikar').classList.add('bitti');$('#bit').inert=false},
  her(dt){const h=sah.h;this.z+=dt;let dk=0;this.on=null;
    if(this.d==='kalk'){dt*=this.i?1.28:1.06;const s=this.s+=dt,i=this.i,k=KAT[i],Yi=FenerS.YER[i],or=this.or(),k0=h.kay;
      const g=yumus(0,.75,s)*.05+1*ic(kis((s-.55)/1.95)),kq=ic(kis((s-.85)/1.75));h.kay=kq*1.02;h.kam=yumus(.9,2.45,s);
      const hv=yumus(2.16,2.72,s);h.yl=s<2.1?-1:lerp(-.12,1.22,hv);if(s>2.76)h.yl=2;
      const y0=(h.kay=0,sah.yer(Yi.slice(0,3),or));h.kay=kq*1.02;const q=yumus(.6,2.3,s),tt=s<.9?Math.sin(s*61)*.0012*yumus(0,.2,s)*(1-yumus(.6,.9,s)):0,al=h.g;
      let x=lerp(y0.x,.5,q)+tt,y=lerp(y0.y-g*.10,.50,q)-.012*Math.sin(s*2.4)*q,b=lerp(y0.b,Math.min(.155,.36*or),q);h.g[i]=.62*(1-yumus(.4,1.5,s));
      let a0=Yi[3]+.16*Math.sin(s*1.5)*q+.10*q,a1=Yi[4]+.13*Math.sin(s*1.15+1)*q,a2=Yi[5]+.55*q*kis(s/3)+(i===1?-.5:.12)*q;
      /* havada: önce asılı, sonra kuledeki yerine */
      const uc=kis((s-3.05)/1.45);if(uc>0){const Pk=k.yr,m=270/(Pk[1]+270),sx=(Pk[0]*m-h.cx)/(h.H*or)+.5,sy=.5-(5+(Pk[2]-5)*m-h.cz)/h.H,e=yumus(0,1,uc),e2=ic(uc)*.5+e*.5;x=lerp(x,sx,e2)+.16*Math.sin(Math.PI*e)*(i===1?-1:1)*.7;y=lerp(y,sy,e2)-.10*Math.sin(Math.PI*e);b=Math.exp(lerp(Math.log(b),Math.log(m/h.H),1-(1-uc)**2.1));a2+=2.2*e;a0+=.8*Math.sin(Math.PI*e)}
      if(uc<1)this.on={i,D:donD(a0,a1,a2),x,y,b,pk:1/lerp(y0.z,8,uc),w:[Yi[0],Yi[1],Yi[2]+g*5],uz:y0.z*(1-.35*q),isl:1-.35*uc,vur:0};
      if(s<.95&&R()<dt*70)this.kum(y0,1);if(s-dt<=.5&&s>.5)this.kum(y0,26,1.15);if(s>.95&&s<2&&R()<dt*34)this.tane({x:x+(R()-.5)*b*1.6/or,y:y+b*.45,vx:0,vy:.10,b:.014,bb:.05,s:R(),r:[.26,.33,.27],a:.26,m:.9,t:0,su:1});
      if(h.yl>-.1&&h.yl<1){const u=(h.yl-y)/b;if(!this.cv&&u>-.35){this.cv=1;this.sicra(.5,96);Ses.vur(900,.4,.34,1.3,'lowpass',0,300);Ses.vur(3200,.5,.10,.9,'highpass',.05)}}else if(s<2)this.cv=0;
      if(s>2.45&&s<3.9)this.dam({x,y,b},Math.round(R()*6*dt*60*(1-uc)),1);
      /* sürü */
      const T0=k.lo-k.bn,T1=k.hi+3,hz=(i?1.12:1)/.03,ts=(s-2.62)*hz;if(ts>0){h.Tb=i?KAT[i-1].hi+4:0;h.Tu=k.hi+6;h.T=Math.min(T1,T0+ts);const u=kis(ts/(T1-T0));this.gorA(k.g0,k.g1,yumus(.08,.98,u));h.ak=lerp(k.ak[0],k.ak[1],u);if(!this.mt){this.mt=1;dal($('#soz'),k.m)}
        this.gm=(this.gm||0)+dt;if(this.gm>.12&&h.T>k.lo&&h.T<k.hi){this.gm=0;Ses.vur(90+R()*70,1.1,.16+.1*R(),.22,'lowpass');if(R()<.4)Ses.vur(520+R()*500,2,.035,.12)}
        if(u>=1&&s>4.6){h.Tb=k.hi+4;h.Tu=0;this.mt=0;Ses.vur(58,.8,.4,.7,'lowpass');this.s=0;this.d=i<2?'in':'ates';this.i=i+1}}else{this.gor(k.g0);h.ak=k.ak[0]}
      dk=(h.kay-k0)/ (sah.bol(or)[1])}
    else if(this.d==='in'){dt*=1.2;const s=this.s+=dt,k0=h.kay;if(s<.35){}else{if(s-dt<.35)dal($('#soz'),'');h.yl=lerp(1.2,-.14,yumus(.35,.85,s));if(s>.88)h.yl=-1;this.gorA(KAT[this.i-1].g1,[KAT[this.i].g0[0],KAT[this.i].g0[1]-6,KAT[this.i].g0[2]],yumus(.2,.7,s));const q=dis(kis((s-.55)/1.0));h.kay=1.02*(1-q);h.kam=1-yumus(.5,1.5,s);if(s>=1.56){h.kay=0;h.kam=0;this.d='dip';this.gor(KAT[this.i].g0);$('#cikar').classList.remove('oyna');this.ipucu()}}dk=(h.kay-k0)/sah.bol(this.or())[1]}
    else if(this.d==='ates'){const s=this.s+=dt;h.ak=lerp(.92,1,yumus(0,1.2,s));h.ge=.85*yumus(.1,2.4,s);h.T=h.Tb=lerp(230,250,kis(s/.7));if(s<1.9)this.gorA(KAT[2].g1,SON.g0,yumus(0,1.6,s));else this.gorA(SON.g0,SON.g1,yumus(2.5,5.6,s));
      if(s>.4&&s-dt<=.4)dal($('#soz'),'');if(s>1.35&&s-dt<=1.35){Ses.vur(420,.5,.4,1.4,'lowpass',0,180);Ses.vur(1500,.7,.10,.8,'bandpass',.05,600)}h.at=dis(kis((s-1.35)/1.1))*(1+.35*Math.exp(-((s-1.75)**2)/.06));h.isi=yumus(2.4,4.4,s);if(s>5.5){this.d='bitti';this.son()}}
    else if(this.d==='bitti'){h.at=.95+.05*Math.sin(this.z*7)+.03*Math.sin(this.z*17)}
    this.nokta(dt,dk);this.taslar(this.z)},
  ciz(){if(glv){if(sakin){this.taslar(0);sah.h.n=[]}sah.ciz(sakin?4:this.z)}},
  boyut(){if(!M||!glv)return;tuval($('#sahne'),M,2*this.ol);this.ipucu()},
  ses(a){if(a&&!this.s1&&Ses.var)this.s1=Ses.akis(300,.4,'lowpass');if(!a&&this.s1){this.s1.kes();this.s1=null}}};
{const c=$('#sahne');let p=null;c.style.touchAction='none';c.addEventListener('pointerdown',e=>{p=e.isPrimary?[e.clientX,e.clientY]:null});c.addEventListener('pointerup',e=>{if(p&&Math.hypot(e.clientX-p[0],e.clientY-p[1])<14)Oy.dokun();p=null});c.addEventListener('pointercancel',()=>p=null)}
$('#bir').onclick=()=>{Oy.bas();Oy.ciz()};
/* ---- uydu: adlar gerçek yerinde */
const adKoy=()=>{const i=$('#nerede .f');if(!i.naturalWidth)return;const k=M.K.getBoundingClientRect(),r=i.getBoundingClientRect(),op=getComputedStyle(i).objectPosition.split(' ').map(v=>parseFloat(v)/100),w0=i.naturalWidth,h0=i.naturalHeight,o=Math.max(r.width/w0,r.height/h0),X=r.left-k.left+(r.width-w0*o)*op[0],Yy=r.top-k.top+(r.height-h0*o)*op[1];
  $$('#yaz b').forEach(b=>{const x=X+w0*o*b.dataset.x,y=Yy+h0*o*b.dataset.y;b.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`+(b.className==='ku'?'':' translate(-50%,-50%)')})};
/* ---- geçiş: yeni sayfa, taş bloklar hâlinde yukarıdan inip örülür; derzler kapanınca sayfa bütün olur */
let kr;const gecis=(()=>{let g,P,va,D=[];return async function(e,n,yon,degis){const c=$('#gecis'),o=Math.min(devicePixelRatio||1,1.5),W=Math.round(this.W*o),H=Math.round(this.H*o);
  if(!g||g.isContextLost()){g=GL.ac(c,{preserveDrawingBuffer:false});if(!g){degis();return}D=[];va=g.createVertexArray();P=GL.prog(g,'out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}',`in vec2 v;out vec4 o;uniform sampler2D a,b,k;uniform float p;uniform vec2 en;
  float h1(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*43758.5453);}
  const float N=7.;float sut(float r){return mod(r,2.)<.5?0.:.5;}
  /* blok düşüşü: ağır iner, hafif sarsılıp oturur */
  float dus(float r,float c,out float d){float s=(N-1.-r)*.078+h1(vec2(r,c)+3.)*.07;d=(p-s)/.36;float q=clamp(d,0.,1.);return d>=1.?.0045*exp(-(d-1.)*9.)*sin((d-1.)*34.):(1.-q*q)*(1.15+.1*h1(vec2(c,r)));}
  void main(){float as=en.x/en.y;vec2 u=v;float sar=.0016*sin(p*150.)*smoothstep(.3,.45,p)*smoothstep(1.,.75,p);u.y+=sar;vec3 c=texture(a,u).rgb;float go=0.;vec4 bl=vec4(0);
   for(int i=0;i<7;i++){float r=float(i);float X=u.x*2.+sut(r);float cc=floor(X);float d,f=dus(r,cc,d);if(d<=0.)continue;float y0=r/N-f,y1=(r+1.)/N-f;
     if(u.y>=y0&&u.y<y1){vec2 q=vec2(fract(X),(u.y-y0)*N);vec2 px=vec2(q.x*en.x*.5,q.y*en.y/N),bo=vec2(en.x*.5,en.y/N);vec2 m=min(px,bo-px)/en.y;float ky=min(m.x,m.y);float ot=smoothstep(.93,1.,d),kap=smoothstep(.62,.97,p);
       vec2 yy=vec2(u.x,u.y+f);vec3 ye=texture(b,yy).rgb;vec2 ku=vec2(q.x*.5+h1(vec2(cc,r))*.7,q.y*.33*as+h1(vec2(r,cc))*.6);ku=vec2(ku.x,ku.y*.9);vec3 ta=texture(k,ku).rgb;float is=dot(ta,vec3(.333))/.66;
       float g0=dot(texture(k,ku+vec2(.004)).rgb-ta,vec3(.333))*3.;float bo2=mix(.86,.0,smoothstep(.12,.92,p))*(1.-ot*.55);vec3 z=mix(ye*mix(1.,is*(1.+g0),.55*(1.-kap)),ta*(1.+g0),bo2);
       float w=.0075*(1.-kap)+.0001;float ust=smoothstep(w*1.6,0.,(q.y*bo.y)/en.y)+smoothstep(w*1.6,0.,(q.x*bo.x)/en.y)*.6,alt=smoothstep(w*1.6,0.,((1.-q.y)*bo.y)/en.y)+smoothstep(w*1.6,0.,((1.-q.x)*bo.x)/en.y)*.6;z*=1.+(.42*ust-.50*alt)*(1.-kap);z=mix(z,vec3(.16,.13,.12),smoothstep(w*.34,0.,ky)*(1.-kap)*.85);bl=vec4(z,1.);go=0.;}
     else if(bl.a<.5&&d<1.){float s=u.y-y1;if(s>0.)go=max(go,.42*exp(-s*13.)*smoothstep(0.,.3,d));}
     /* oturunca derzden çıkan toz */
     if(d>=1.){float y=r/N+1./N;float t=exp(-(d-1.)*3.2)*exp(-abs(u.y-y)*70.)*(.5+.5*h1(floor(vec2(u.x*90.,u.y*160.))));bl.rgb=mix(bl.rgb,vec3(.93,.89,.86),t*.55*bl.a);}}
   c=mix(c*(1.-go),bl.rgb,bl.a);o=vec4(c,1.);}`)}
  if(c.width!==W||c.height!==H){c.width=W;c.height=H}const u=P.u,dk=i=>{const t=GL.doku(g,i);D.push(t);return t};D.splice(0).forEach(t=>g.deleteTexture(t));if(!kr.d||kr.g!==g){kr.g=g;kr.d=GL.doku(g,kr,{tekrar:1,mip:1})}
  const e1=dk(this.resim(e,o));let e2=null;const ciz=p=>{g.viewport(0,0,W,H);g.disable(g.BLEND);g.useProgram(P.p);g.bindVertexArray(va);[[u.a,yon>0?e1:e2||e1],[u.b,yon>0?e2||e1:e1],[u.k,kr.d]].forEach(([l,t],i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t);g.uniform1i(l,i)});g.uniform1f(u.p,p);g.uniform2f(u.en,W,H);g.drawArrays(g.TRIANGLES,0,3)};
  ciz(yon>0?0:1.2);c.style.display='block';degis();e2=dk(this.resim(n,o));
  for(let i=0;i<5;i++)Ses.vur(85+R()*40,1,.26,.26,'lowpass',.36+i*.13);Ses.vur(700,.5,.05,.9,'bandpass',.2,260);
  await oynat(1250,q=>ciz(yon>0?q:1-q));c.style.display='none'}})();
const sn={kapak:{async yukle(){await 0;while(!M)await bekle(5)}},
 cikar:{oyun:1,async yukle(){if(glv&&!sah.hazir){try{await sah.yukle()}catch(h){console.error(h)}}Oy.boyut();Oy.bas();Oy.ciz()},gir(){Oy.boyut();Oy.bas();Oy.ciz()},cik(){Oy.ses(0)},boyut(){Oy.boyut();Oy.ciz()},
  tus(e){if((e.key==='Enter'||e.key===' ')&&document.activeElement===$('#sahne')){Oy.dokun();return true}},
  her(z,dt){if(!glv||sakin)return;Oy.her(dt);Oy.ciz();Oy.ses(1);const h=sah.h;Oy.s1&&Oy.s1.koy(h.yl>1?.035:.055,h.yl>1?700:170,.2);
   if(dt>0&&z>.8){Oy.yn++;Oy.ya+=dt;if(Oy.yn>=40){const o=Oy.ya/Oy.yn;Oy.yn=Oy.ya=0;if(o>.026&&Oy.ol>.5){Oy.ol*=.8;Oy.boyut();Oy.ciz()}}}}},
 nerede:{gir(){adKoy()},boyut(){adKoy()}}};
new Motor({sn,gec:gecis,boyut(){sisler()},async on(){window.M=M=this;kaynakBagla(this);kr=new Image;kr.src='iskenderiye/kirec.avif';await Promise.race([Promise.all([kr.decode(),...['400 40px Aboreto','400 17px "Atkinson Hyperlegible Next"','700 17px "Atkinson Hyperlegible Next"'].map(f=>document.fonts.load(f,'Şğıİ'))]),bekle(3000)]).catch(()=>{});sisler();document.fonts.addEventListener?.('loadingdone',sisler);Oy.boyut()}});
