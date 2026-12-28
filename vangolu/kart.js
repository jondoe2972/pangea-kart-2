'use strict';
/* Van Gölü */
const B=(r,m)=>`<div class="b"><b>${r}</b><p>${m}</p></div>`;
const Y=(id,ad,f,alt,u,a,et='',ic='')=>[id,ad,{ek:'bel',html:`<img class="f" data-src="vangolu/${f}.avif" alt="${alt}">${ic}<div class="yz"><div class="u">${u}</div><div class="a">${a}</div></div>${et?`<small class="et">${et}</small>`:''}`}];
Kur('vangolu','M3 12c3-5 8-6 12-4 2 1 3.500 2.500 4.500 4M3 12c3 5 8 6 12 4 2-1 3.500-2.500 4.500-4M19.500 12L22 8.500v7ZM7 11.200v.1M11 8.500c1.500 2 1.500 5 0 7',[
['kapak','Van Gölü',{ek:'bel',html:`<img class="f" src="vangolu/kapak.avif" alt="Van Gölü’nün mavi suyu, önünde pembe çiçek açmış ağaçlar"><div class="yz"><div class="u"><h1><span>Van</span><span>Gölü</span></h1></div><div class="a"><p>Dünyanın en büyük sodalı gölüdür. Dibinde canlıların ördüğü, 40 metreye varan taş kuleler durur.</p></div></div><small class="et">Akdamar Adası’nda bahar</small>`}],
['sicra','Akıntıya karşı sıçra',{ek:'bel',html:`<img id="yedek" class="f" data-src="vangolu/sahne.avif" alt="Islak kara kayaların arasından köpürerek dökülen dere" hidden><canvas id="sahne" data-tut="yan" role="button" tabindex="0" aria-label="Kayaların arasından köpürerek akan dere. Suda bir inci kefali yüzüyor. Dokununca sıçrar."></canvas>
<div id="ilk"><h2>Akıntıya karşı sıçra</h2><p>İnci kefali yavrulamak için ırmağa girer ve akıntıya karşı sıçrar. <span>Balığı sen sıçrat.</span></p></div><p id="soz" role="status"></p><div id="bit" inert><p>Her bahar binlercesi bu yolu aşar. Yumurtasını tatlı suya bırakır, sonra göle döner.</p><button id="bir">Yeniden sıçra</button></div><small class="et">Canlandırma. Fotoğraftaki balık, inci kefalinin yakın akrabası.</small>`}],
Y('cikis','Gölün neden çıkışı yok?','nemrut','Uydudan karlı Nemrut yanardağı ve hemen yanında Van Gölü’nün batı ucu','','<h2>Gölün neden çıkışı yok?</h2><p>Nemrut yanardağından çıkan kayalar vadinin önünü kapattı. Arkasında su birikti ve Türkiye’nin en büyük gölü oluştu.</p>'+B('451 metre derin','En derin yerine altı Galata Kulesi üst üste sığar. Dışarı akan ırmağı yoktur, su ancak buharlaşarak gider.'),'Uydu görüntüsü, Mayıs 2019','<div class="ad"><b class="nk" data-x=".178" data-y=".5085">Nemrut</b><b class="su" data-x=".70" data-y=".515">Van Gölü</b></div>'),
Y('su','Suyu neden kaygan?','su','Van Gölü’nün durgun mavi suyu, kıyıda açık renkli kayalar','<h2>Suyu neden kaygan?</h2><p>Irmaklar göle soda ve tuz taşır. Su buharlaşır, onlar gölde kalır.</p>',B('Sabunlu su gibidir','Eskiden kıyıda çamaşırın sabunsuz yıkandığı anlatılır.')+B('Rüzgârda köpürür','Dalga sodalı suyu çırpınca kıyıda beyaz köpük birikir. Bu, doğal bir olaydır.')),
Y('kule','Dipteki kuleleri kim yaptı?','kule','Mavi suyun dibinden yükselen dev taş kule, yanında küçücük bir dalgıç','<h2>Dipteki kuleleri kim yaptı?</h2>','<b class="by">35–40 metre</b><p>Onları gözle görülmeyecek kadar küçük canlılar ördü. Taşlar binlerce yılda, tabaka tabaka büyüdü.</p><p>Dünyada bilinen en büyükler arasındalar. En yükseği Galata Kulesi’nin yarısını geçer. Deliklerinde 2018’de bulunan küçük bir çöpçü balığı yaşar.</p>','Canlandırma. Taşlar ABD’deki Mono Gölü’nden.'),
Y('goc','Balıklar neden sıçrıyor?','goc','Mayısta Van Gölü: turkuaz su, karşı kıyıda karlı dağlar','<h2>Balıklar neden sıçrıyor?</h2><p>İnci kefali yumurtasını tatlı suya bırakır. Bu yüzden nisan ile temmuz arasında ırmaklara girer ve küçük şelalelerin üstünden atlar.</p>'+B('Yalnız burada yaşar','Van Gölü havzası dışında bulunmaz. Üreme döneminde avlanması yasaktır. Göçü izlemek için en iyi yer, Erciş’teki Deliçay’dır.'),'','Van Gölü, mayıs başı'),
Y('canavar','Van Gölü canavarı var mı?','canavar','Bulutların altında durgun göl, ufukta sırta benzeyen kara bir karaltı','<h2>Van Gölü canavarı var mı?</h2><p>Kanıtı yok. Gölü 1997’de çekilen bir video ünlü yaptı, ama görüntü hiçbir zaman bağımsız olarak doğrulanmadı.</p>',B('Şüphe çeken ne?','Eleştirenlere göre karaltı hep dümdüz gidiyor, kamera da sol tarafı hiç göstermiyor. 2020’de canavar sanılan başka bir karaltının ise yüzen bir domuz olduğu yazıldı.'),'Buradaki karaltı canavar değil, Akdamar Adası'),
Y('duvar','Suyun altında ne duvarı var?','suphan','Uydudan karlı Süphan Dağı ve Van Gölü’nün Adilcevaz kıyısı','','<h2>Suyun altında ne duvarı var?</h2><p>2017’de Adilcevaz açıklarında, göl tabanında taş duvarlar bulunduğu duyuruldu. Kimin, ne zaman yaptığı belli değil. Duyuran ekipte arkeolog yoktu.</p>'+B('Göl yükselip alçalır','1987 ile 1996 arasında yaklaşık 2 metre yükseldi ve kıyıları su bastı. Son yıllarda ise çekildi.'),'Uydu görüntüsü, Mayıs 2019','<div class="ad"><b class="nk sol" data-x=".66" data-y=".125">Süphan Dağı</b><b class="nk" data-x=".325" data-y=".358">Adilcevaz</b></div>'),
Y('soru','Merak edilenler','kedi','Bir gözü mavi, öbür gözü kahverengi beyaz bir Van kedisi','','<h2>Merak edilenler</h2><div class="kay sss">'+[['Gölde yüzülür mü?','Evet, yazın yüzülüyor. Haberlere göre çok yüzen çocukların saçı güneşte açılıyor.'],['Göl donar mı?','Nadiren donar, çünkü suyu tuzlu ve sodalıdır. Buz daha çok kuzeydeki sığ kıyılarda tutar.'],['Van kedisini özel yapan ne?','Bazılarının bir gözü mavi, öbürü kehribar rengidir. Van kedisi suyu sevmesiyle de tanınır.'],['Tren gölü nasıl geçer?','Feribotla. Vagonlar Tatvan’da gemiye biner, yaklaşık 90 kilometre ötede, Van’da yeniden raya iner.'],['Kaç adası var?','Dört: Akdamar, Çarpanak, Adır ve Kuş. Akdamar’daki taş kilise 10. yüzyıldan kalmadır.'],['Göl dibinde ne birikti?','Yaklaşık 500 bin yıllık çamur. Bilim insanları bu çamurdan eski iklimleri okuyor.']].map(([q,a])=>`<button aria-expanded="false">${q}</button><div><p>${a}</p></div>`).join('')+'</div><button class="i" id="kay">Kaynaklar ve fotoğraflar</button>')
],{k:['Scientific Reports, 2021: Van Gölü’nün mikrop toplulukları','Nature, 1991 ve Archimer (Ifremer), 2023: Van Gölü’nün mikrobiyalit kuleleri','Zoosystematics and Evolution: Oxynoemacheilus ercisianus, gölün ikinci balığı','Annales Geophysicae, 1997: Van Gölü’nün su düzeyi','Scientific Drilling, 2012: PALEOVAN sondajı','Wikipedia: Lake Van; Alburnus tarichi; Lake Van Monster; Lake Van Ferry; Van cat','Live Science, 2017 ve Euronews, 2026: Adilcevaz açıklarındaki duvarlar','Hürriyet, DHA, NTV ve Halk TV: göl, köpüklenme ve inci kefali göçü'],
n:'Kulelerin yüksekliği kaynaklarda 35 ile 40 metre arasında değişir. Galata Kulesi karşılaştırması 67 metreye göre hesaplandı. Mikrobiyalit, canlıların yardımıyla oluşan taş demektir.',
f:['Akdamar’da bahar ve mayısta göl: birasuegi, Flickr, CC BY-SA 2.0','Şelale: “Sand River - rapids and flowers” (Kanada), Helena Jacoba, Flickr, CC BY 2.0','Sıçrayan balık: inci kefalinin aynı cinsten yakın akrabası Alburnus alburnus (Fransa), Julien Renoult, iNaturalist, CC BY 4.0','Uydu görüntüleri: Sentinel-2, 15 Mayıs 2019 (değiştirilmiş Copernicus Sentinel verisi, 2019)','Kaygan su ve Akdamar Adası: juglar del zipa, Flickr, CC BY-SA 2.0','Taş kuleler: “Mono Lake tufas” (ABD), colinspoelman, Flickr, CC BY 2.0. Dalgıç: Tim Sheerman-Chase, Flickr, CC BY 2.0','Kedi: ultimcodex, Flickr, CC BY 2.0'],
fn:'Fotoğraflar kırpıldı, yazılımla büyütüldü ve renkleri ayarlandı.'});
let M;const yumus=(a,b,v)=>{v=kis((v-a)/(b-a));return v*v*(3-2*v)};
/* yazının altını fotoğrafın kendi renginden açan ya da koyultan yumuşak alan */
const SIS={kapak:['214,226,244',.93,'a',70],cikis:['214,226,244',.97,'a',85],su:['12,38,84',.55,'o',90],kule:['5,32,50',.72,'a',110],goc:['214,226,244',.80,'u',120],canavar:['8,28,44',.5,'a',110],duvar:['2,46,66',.35,'a',90],soru:['214,226,244',1,'a',34]},ZC={};
for(const id in SIS){const c=ZC[id]=document.createElement('canvas');c.className='zm';c.setAttribute('aria-hidden','true');$('#'+id+' .yz').before(c)}
const sisler=()=>{if(!M||!M.W)return;const k=M.K.getBoundingClientRect(),H=M.H;for(const id in SIS){const[r,m,t,f0]=SIS[id],c=ZC[id],h=c.height=240,x=c.getContext('2d');c.width=2;const d=x.createImageData(2,h),R=r.split(',').map(Number);
  const kut=[...t].map(q=>{const e=$('#'+id+(q==='u'?' .u':' .a')).getBoundingClientRect(),a=e.top-k.top,b=e.bottom-k.top;return q==='o'?[a,b-6,f0]:q==='u'?[-1e4,b,f0]:[a-4,1e4,f0]});
  for(let j=0;j<h;j++){const y=(j+.5)/h*H;let a=0;for(const[y0,y1,f]of kut)a=Math.max(a,m*(1-yumus(0,f,Math.max(y0-y,y-y1,0))));for(let i=0;i<2;i++)d.data.set([...R,a*255],(j*2+i)*4)}x.putImageData(d,0,0)}};
/* uydu: adlar gerçek yerinde */
const adKoy=()=>{for(const id of['cikis','duvar']){const i=$('#'+id+' .f');if(!i.naturalWidth)continue;const k=M.K.getBoundingClientRect(),r=i.getBoundingClientRect(),op=getComputedStyle(i).objectPosition.split(' ').map(v=>parseFloat(v)/100),w0=i.naturalWidth,h0=i.naturalHeight,o=Math.max(r.width/w0,r.height/h0),X=r.left-k.left+(r.width-w0*o)*op[0],Yy=r.top-k.top+(r.height-h0*o)*op[1];
  $$('#'+id+' .ad b').forEach(b=>b.style.transform=`translate(${(X+w0*o*b.dataset.x).toFixed(1)}px,${(Yy+h0*o*b.dataset.y).toFixed(1)}px)`)}};
const dal2=(a,b,k)=>a+(b-a)*k;
/* ---- akıntıya karşı sıçra: balık havuzda bekler, parladığında dokununca bir basamak yukarı atlar */
const tuval_=$('#sahne'),sah=new Sel.S(tuval_),glv=!!sah.g;
/* b: beklediği yer, v: düştüğü yer, h: atlayışın yüksekliği, y0/y1: su çizgileri, k: kamera, p: parlama süresi */
const BAS=[{b:[742,1322],v:[596,1082],h:205,boy:206,k:[676,1040,1000],p:1.25},{b:[668,1092],v:[1092,812],h:190,boy:184,k:[860,915,930],p:1.0},{b:[1120,800],v:[742,486],h:170,boy:160,k:[925,655,880],p:.85}];
const SOZ=['Geçti! İki basamak kaldı.','Geçti! Son basamak kaldı.',''],ZOR=['Erken dokundun, akıntı geri itti.','Akıntı geri itti. Parlamasını bekle.'];
const Oy={ol:1,yn:0,ya:0,su:0,sr:[],
 boyut(){if(!glv){document.body.classList.add('glsiz');$('#sicra').classList.add('glsiz');tuval_.hidden=true;$('#yedek').hidden=false;$('#bit').inert=false;$('#sicra .et').textContent='Temsilî dere fotoğrafı';return}if(!M)return;const o=Math.min(devicePixelRatio||1,2)*this.ol,w=Math.round(M.W*o),h=Math.round(M.H*o);if(tuval_.width!==w||tuval_.height!==h){tuval_.width=w;tuval_.height=h}this.en=w/h},
 bas(){const s=$('#sicra');s.classList.remove('bitti','ilkdok');$('#bit').inert=true;$('#ilk').inert=false;this.n=0;this.hata=0;this.d='yuz';this.t=0;this.P=[];this.sr=[];this.gz=1;this.kz=0;this.sk=.6;this.kk=[...BAS[0].k];this.b={x:0,y:0};this.soz(sakin||!glv?'':'Balık parlayınca ekrana dokun.');if(!glv)return;
  if(sakin){s.classList.add('bitti','sade');this.durgun()}else this.yuz(0)},
 soz(m){if($('#soz').textContent!==m)dal($('#soz'),m)},
 /* hareket azaltılmışsa: tek kare, balık şelalenin önünde havada */
 durgun(){const S=BAS[1];this.kk=[...S.k];sah.su=30.2;this.hava(S,.50);this.sac(S.b[0],S.b[1],40,1);for(let i=0;i<9;i++)this.fizik(.03);$('#bit').inert=false},
 parla(){const S=BAS[Math.min(this.n,2)],T=2.5,x=((this.t-.9)%T+T)%T,p=S.p;return this.t<.9?0:yumus(0,.16,x)*(1-yumus(p-.16,p,x))},
 yuz(dt){const S=BAS[this.n],t=this.t,p=this.parla(),yon=S.v[0]>S.b[0]?1:-1,g=this.gir_||0;this.gir_=Math.max(0,g-dt*1.5);const e=g*g*(3-2*g),f=this.sbk||S.b;
  this.b={x:dal2(S.b[0],f[0],e)+Math.sin(t*1.5)*20+Math.sin(t*.67)*9,y:dal2(S.b[1],f[1],e)+Math.sin(t*1.1+1)*6,boy:S.boy,aci:-.05+Math.sin(t*1.9)*.05,yon,A:.42+.12*Math.sin(t*2.3),fi:t*(8+e*7),psi:.10*Math.sin(t*.9)+p*.18,D:0,gor:1-.45*e,par:p,sy:-1e4}},
 hava(S,u,geri){const yon=S.v[0]>S.b[0]?1:-1,[x0,y0]=S.b,x1=geri?x0+(S.v[0]-x0)*.32:S.v[0],y1=geri?y0+6:S.v[1],h=geri?S.h*.42:S.h;const y=v=>y0+(y1-y0)*v-4*h*v*(1-v),x=v=>x0+(x1-x0)*v;const dx=Math.abs(x1-x0)+60,dy=(y1-y0)-4*h*(1-2*u);
  this.b={x:x(u),y:y(u),boy:S.boy,aci:Math.atan2(dy,dx)*.80,yon:geri?yon:yon,A:.85-.35*u,fi:this.fz,D:-.55+1.0*u,psi:.35*Math.sin(u*5+.6),sy:u<.5?y0-4:y1+2,gor:0,par:.25+.6*Math.exp(-((u-.5)**2)*22),yy:y1}},
 dokun(){if(!glv||sakin||M?.mes)return;if(this.d==='son'||this.d==='sic'||this.d==='geri')return;if(this.gir_>.35)return;$('#sicra').classList.add('ilkdok');this.soz('');const p=this.parla();this.ok=p>.35||this.hata>=2;this.fz=this.t*8;this.u=0;this.sc0=0;this.sc1=0;this.d=this.ok?'sic':'geri';this.sbk=null;Ses.vur(300,.7,.22,.35,'lowpass',0,900)},
 /* sıçrayan su: damlalar ve gerçek köpükten parçalar */
 sac(x,y,n,g=1,yx=0){const L=this.P;for(let i=0;i<n*2.4;i++){const a=(R()-.5)*2.1+yx*.5,v=(150+R()**1.6*620)*g,r=R()<.07?3.6+R()*2.8:.6+R()**2.2*3;L.push([x+(R()-.5)*62*g,y+R()*6,Math.sin(a)*v*.75,-Math.cos(a)*v,r*(.7+.3*g),0,.5+R()*.9,R(),0,0,y+8])}
  for(let i=0;i<n*.6;i++){const a=(R()-.5)*1.8+yx*.45,v=(60+R()**1.5*640)*g;L.push([x+(R()-.5)*88*g,y+4,Math.sin(a)*v*.6,-Math.cos(a)*v,(10+R()*30)*g,1,.45+R()*.6,R(),0,0,y+34])}if(L.length>820)L.splice(0,L.length-820)},
 fizik(dt){for(const q of this.P){q[8]+=dt;q[3]+=1750*dt*(q[5]?.62:1);q[2]*=1-dt*(q[5]?1.6:.35);q[0]+=q[2]*dt;q[1]+=q[3]*dt;if(q[3]>0&&q[1]>q[10])q[8]=9}this.P=this.P.filter(q=>q[8]<q[6])},
 /* sürü: aynı üç yoldan arka arkaya sıçrayan balıklar */
 suru(dt){this.sk-=dt;if(this.sk<0&&this.sr.length<17){this.sk=.03+R()*.11;const S=BAS[[0,1,2,0,1,2,2][R()*7|0]],a=(R()-.5)*150,c=(R()-.5)*22,k=.82+R()*.22;const Q={b:[S.b[0]+a,S.b[1]+c],v:[S.v[0]+a*.35,S.v[1]+c*.3],h:S.h*(.8+R()*.4),boy:S.boy*k*.92};this.sr.push({S:Q,u:0,f:R()*6,w:.80+R()*.3,s:0})}
  for(const q of this.sr){q.u+=dt*q.w;if(!q.s&&q.u>.06){q.s=1;this.sac(q.S.b[0],q.S.b[1]-4,9,.62)}if(q.s===1&&q.u>.95){q.s=2;this.sac(q.S.v[0],q.S.v[1],11,.7)}}this.sr=this.sr.filter(q=>q.u<1.16)},
 her(dt){this.t+=dt;let hiz=1,kh=this.kk;const S=BAS[Math.min(this.n,2)],b0=this.b;
  if(this.d==='yuz'){this.yuz(dt);kh=S.k;const p=this.parla();if(p>.5&&!this.ps){this.ps=1;Ses.ton?.(1250,.09,.05)}if(p<.1)this.ps=0}
  else if(this.d==='sic'||this.d==='geri'){const g=this.d==='geri',m=(this.u-.47)/.17;hiz=g?1:1-.86*Math.exp(-m*m);this.u+=dt*hiz*(g?1.7:1.28);this.fz+=dt*hiz*17;const u=this.u;this.hava(S,Math.min(u,1.15),g);
   if(!this.sc0&&u>.05){this.sc0=1;this.sac(S.b[0],S.b[1]-6,g?34:64,g?.7:1.05,this.b.yon)}
   if(!g&&u>.05&&u<.8&&R()<dt*hiz*(u<.32?420:80)){const b=this.b;const kq=u<.32?.30+R()*.25:R()*.55-.05;this.P.push([b.x-b.yon*b.boy*kq*Math.cos(b.aci),b.y-Math.sin(b.aci)*b.boy*kq+(R()-.4)*26,b.yon*(60+R()*130)*(R()<.25?-1:.6),-60-R()*190,.9+R()*2.6,0,.7+R()*.5,R(),0,0,1e5])}
   const y1=this.b.yy;if(!this.sc1&&u>.97){this.sc1=1;this.sac(this.b.x,y1,g?30:58,g?.7:.95);Ses.vur(520,.6,.30,.5,'lowpass',0,140);Ses.vur(3200,.7,.10,.35,'bandpass',.02)}
   if(!g){const z=yumus(.10,.42,u)*(1-yumus(.72,1.0,u));kh=[dal2(S.k[0],this.b.x,z*.85),dal2(S.k[1],this.b.y+30,z*.85),dal2(S.k[2],610,z)];this.kz=7}
   if(u>1.15){this.t=0;this.kz=0;if(g){this.hata++;this.sbk=[this.b.x,this.b.y];this.gir_=1;this.d='yuz';this.soz(ZOR[Math.min(this.hata-1,1)])}
    else{this.hata=0;this.sbk=[S.v[0],S.v[1]+10];this.gir_=1;this.soz(SOZ[this.n]);this.n++;if(this.n<3){this.d='yuz';this.t=0}else{this.d='son';this.sk=0;this.bt=0}}}}
  else if(this.d==='son'){kh=[770,800,Math.min(1460,1500/Math.max(this.en,.4))];this.b=null;this.suru(dt);if(!this.bt&&this.t>3.1){this.bt=1;$('#sicra').classList.add('bitti');$('#bit').inert=false}}
  const kq=1-Math.exp(-dt*(this.kz||1.9));for(let i=0;i<3;i++)this.kk[i]+=(kh[i]-this.kk[i])*kq;
  this.fizik(dt*hiz);sah.su=(sah.su+dt*hiz)%900},
 ciz(){if(!glv||!sah.hazir)return;const H=Math.min(this.kk[2],1536,1540/this.en),w=H*this.en;sah.k={h:H,x:kis(this.kk[0],w/2,1540-w/2),y:kis(this.kk[1],H/2,1536-H/2)};
  const L=[],G=[];for(const q of this.sr){this.fz=q.f+q.u*13;const b0=this.b;this.hava(q.S,q.u);L.push(this.b);this.b=b0}if(this.b?.boy)L.push(this.b);
  L.sort((a,b)=>a.y-b.y);sah.bl=L;sah.go=G;sah.pr=this.P;sah.ciz()},
 ses(a){if(a&&glv){if(!this.ak&&Ses.akis)this.ak=Ses.akis(900,.35,'bandpass');this.ak?.koy?.(.05,900,.4)}else if(this.ak){this.ak.kes?.();this.ak=null}}};
{let p=null;tuval_.style.touchAction='none';tuval_.addEventListener('pointerdown',e=>{if(e.isPrimary)p=[e.clientX,e.clientY]});tuval_.addEventListener('pointerup',e=>{if(p&&e.isPrimary&&Math.hypot(e.clientX-p[0],e.clientY-p[1])<14)Oy.dokun();p=null});tuval_.addEventListener('pointercancel',()=>p=null);$('#bir').onclick=()=>{Oy.bas();tuval_.focus({preventScroll:true})}}
/* ---- geçiş: sayfa üst üste binen balık pullarına ayrılır, pullar dalga hâlinde döner, arkaları yeni sayfadır */
const gecis=(()=>{let g,P,va,D=[];return async function(e,n,yon,degis){const c=$('#gecis'),o=Math.min(devicePixelRatio||1,1.5),W=Math.round(this.W*o),H=Math.round(this.H*o);
  if(!g||g.isContextLost()){g=GL.ac(c,{preserveDrawingBuffer:false});if(!g){degis();return}D=[];va=g.createVertexArray();P=GL.prog(g,'out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}',`in vec2 v;out vec4 o;uniform sampler2D a,b;uniform float p,y;uniform vec2 en;
  float h1(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*43758.5453);}
  void main(){float as=en.x/en.y;vec2 u=vec2(v.x*as,v.y);const float hy=.052,wx=.088,R=.0555;float ac=smoothstep(0.,.10,p)*smoothstep(1.,.88,p);
   vec3 c=mix(vec3(.52,.60,.72),vec3(.70,.76,.86),v.y);float j0=floor(u.y/hy);
   for(int s=1;s>=-2;s--){float j=j0+float(s),kay=mod(j,2.)<.5?0.:.5;float i0=floor(u.x/wx-kay);
    for(int k=0;k<2;k++){float i=i0+(k==0?0.:(fract(u.x/wx-kay)>.5?1.:-1.));vec2 m=vec2((i+.5+kay)*wx,(j+.55)*hy);
     float r=h1(vec2(i,j)),ge=(y>0.?1.-m.y:m.y)*.52+m.x/as*.10+r*.05;float q=clamp((p-.03-ge)/.30,0.,1.);q=q*q*(3.-2.*q);float t=q*3.14159,cs=cos(t),sn=sin(t);
     float ks=max(abs(cs),.03);vec2 d=u-m;d.y=(d.y+sn*.010)/ks;d.x/=1.+sn*.10;
     float ek=.94+.05*h1(vec2(j,i));vec2 dd=vec2(d.x/(wx*.56),d.y>0.?d.y/R:d.y/(R*1.2));float l=pow(pow(abs(dd.x),2.3)+pow(abs(dd.y),2.3),1./2.3);if(l>1.)continue;
     vec2 w=vec2((m.x+d.x)/as,m.y+d.y);vec3 z=cs>0.?texture(a,w).rgb:texture(b,w).rgb;
     float hal=.5+.5*sin(l*46.+r*4.),ys=.5+.5*sin(d.x*760.+sin(l*9.)*1.5);
     vec3 inci=mix(vec3(.80,.87,.95),vec3(1.,.83,.77),smoothstep(-.6,.9,dd.x*.7+dd.y*.5+sin(r*6.)*.4));inci*=.74+.16*hal*(.6+.4*ys);
     float isi=pow(max(0.,1.-abs(dd.y*.8+cs*1.35-.15)),3.);float g=sn*sn;
     z=mix(z,inci*(.62+.5*sn),g*.80)+isi*g*.75;
     z*=1.-.40*ac*smoothstep(.80,1.,l)*step(0.,d.y);z+=.20*ac*smoothstep(.86,.97,l)*(1.-smoothstep(.97,1.,l))*step(0.,d.y);
     z*=1.-ac*.22*smoothstep(.25,-.9,dd.y);
     c=z;}}
   vec3 e=p<.5?texture(a,v).rgb:texture(b,v).rgb;c=mix(e,c,smoothstep(0.,.05,p)*smoothstep(1.,.94,p));o=vec4(c,1.);}`)}
  if(c.width!==W||c.height!==H){c.width=W;c.height=H}const u=P.u,dk=i=>{const t=GL.doku(g,i);D.push(t);return t};D.splice(0).forEach(t=>g.deleteTexture(t));
  if(this.se[e].id==='sicra')Oy.ciz();
  const e1=dk(this.resim(e,o));let e2=null;const ciz=p=>{g.viewport(0,0,W,H);g.disable(g.BLEND);g.useProgram(P.p);g.bindVertexArray(va);[[u.a,e1],[u.b,e2||e1]].forEach(([l,t],i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t);g.uniform1i(l,i)});g.uniform1f(u.p,p);g.uniform1f(u.y,yon);g.uniform2f(u.en,W,H);g.drawArrays(g.TRIANGLES,0,3)};
  ciz(0);c.style.display='block';degis();e2=dk(this.resim(n,o));
  for(let i=0;i<16;i++)Ses.vur(2600+R()*3800,5,.028,.09,'bandpass',.08+i*.048);Ses.vur(900,.5,.045,.9,'bandpass',.05,2600);
  await oynat(1100,q=>ciz(q));c.style.display='none'}})();
const sn={kapak:{async yukle(){await 0;while(!M)await bekle(5)}},
 sicra:{oyun:1,async yukle(){if(glv&&!sah.hazir){try{await sah.yukle()}catch(h){console.error(h)}}Oy.boyut();Oy.bas();Oy.ciz()},gir(){Oy.boyut();Oy.bas();Oy.ciz()},cik(){Oy.ses(0)},boyut(){Oy.boyut();Oy.ciz()},
  tus(e){if((e.key==='Enter'||e.key===' ')&&document.activeElement===$('#sahne')){Oy.dokun();return true}},
  her(z,dt){if(!glv||sakin)return;Oy.her(dt);Oy.ciz();Oy.ses(1);if(dt>0&&z>.8){Oy.yn++;Oy.ya+=dt;if(Oy.yn>=40){const o=Oy.ya/Oy.yn;Oy.yn=Oy.ya=0;if(o>.026&&Oy.ol>.5){Oy.ol*=.8;Oy.boyut();Oy.ciz()}}}}},
 cikis:{gir(){adKoy()},boyut(){adKoy()}},duvar:{gir(){adKoy()},boyut(){adKoy()}}};
new Motor({sn,gec:gecis,boyut(){sisler();adKoy()},async on(){window.M=M=this;kaynakBagla(this);await Promise.race([Promise.all(['400 40px Kama','400 17px Geist','600 17px Geist'].map(f=>document.fonts.load(f,'Şğıİ'))),bekle(3000)]).catch(()=>{});sisler();document.fonts.addEventListener?.('loadingdone',sisler);Oy.boyut()}});
