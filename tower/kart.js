'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Kapak", "Charles Postiaux"], ["Açık köprü", "Zac Smith"], ["RT otobüsü", "Hugh Llewelyn, CC BY-SA 4.0, Wikimedia Commons"], ["Oyun", "Eddey S"], ["Kule", "Charles Postiaux"], ["Thames", "Benjamin Davies"], ["Gece", "Flavio Vallone"], ["Rıhtım", "Tadas Petrokas"], ["Gün batımı", "David Monaghan"]],OY=3;
const S=[
['kapak','<p>Bir gün bu köprü, üstünde otobüs varken açıldı.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button>','a','linear-gradient(#0000 62%,#0c1418ee 90%)'],
['acik','<h2>Yol ayağa kalktı</h2><p>30 Aralık 1952. Londra’da 78 numaralı otobüs köprüden geçerken kimse uyarı vermedi. Yolun iki yarısı açılmaya başladı.</p>','a','linear-gradient(#0000 52%,#08202ff2 80%)'],
['otobus','<h2>Fren yerine gaz</h2><p>Şoför Albert Gunter durursa nehre düşeceğini anladı. Gaza bastı ve iki katlı otobüsle karşı kanada atladı. Kimse ölmedi, biletçinin bacağı kırıldı.</p>','a','linear-gradient(#0000 50%,#2a0708f5 78%)'],
['','','a',''],
['tas','<h2>Taş kılığında çelik</h2><p>Köprü çok eski bir kale gibi görünür, oysa 1894’te açıldı. İçinde çelik iskelet var, taşlar yalnızca kaplama.</p>','a','linear-gradient(#0000 54%,#15191df2 80%)'],
['nehir','<h2>Gemi geçsin diye</h2><p>Uzun direkli gemiler limana girebilsin diye açılır yapıldı. İlk yılında 6.194 kez açıldı. Bugün yılda 800 kez kadar açılıyor.</p>','u','linear-gradient(#3a2a2ee0,#3a2a2e00 50%)'],
['buhar','<h2>Buharla kalkardı</h2><p>Yolun her yarısı bin tondan ağırdır. 1976’ya kadar onları kömürle çalışan dev buhar makineleri kaldırdı.</p>','u','linear-gradient(#0d1257e6,#0d125700 46%)'],
['soru','<h2>Merak edilenler</h2><dl><div><dt>Şoföre ne verdiler?</dt><dd>10 sterlin ve bir gün izin.</dd></div><div><dt>Londra Köprüsü bu mu?</dt><dd>Hayır, çok karıştırılır. Londra Köprüsü biraz ileride, düz bir köprü.</dd></div><div><dt>Köprüyü kim açtırabilir?</dt><dd>9 metreden yüksek her tekne. Bir gün önceden haber vermesi yeter.</dd></div></dl>','u','linear-gradient(#04151fee,#04151fd8 48%,#04151f00 70%)'],
['son','<h2>Hâlâ açılıyor</h2><p>Aşağı yukarı günde iki kez, trafik durur ve yol yine ayağa kalkar.</p><div class="ikili"><button data-git="3">Yine atla</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a','linear-gradient(#0000 46%,#160d1cf2 78%)']];
const sah=$('#sahne'),yol=$('#yol'),L=[];
/* her sayfanın iki yarısı var; geçişte köprünün kanatları gibi ortadan açılırlar */
S.forEach(([f,h,yer,g],i)=>{const z=document.createElement('section');z.className=yer;z.style.zIndex=20-i;if(g)z.style.setProperty('--g',g);
  const y=[0,1].map(k=>{const d=document.createElement('div'),m=i===OY?document.createElement('canvas'):new Image;d.className='yari'+(k?' sag':'');if(i===OY){if(!k)m.id='oyun'}else m.alt='';d.append(m);
    if(!i)d.insertAdjacentHTML('beforeend','<h1><b>78</b><span lang="en">Tower Bridge</span></h1>');const t=document.createElement('article');t.innerHTML=i===OY?$('#oyunyazi').innerHTML:h;if(k){t.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));d.inert=true;d.setAttribute('aria-hidden','true')}d.append(t);z.append(d);return{d,m,t}});
  sah.append(z);L.push({z,y,f,m:y[0].m,t:y[0].t});yol.append(document.createElement('i'))});
const KB=window.KB={p:-1,git(i,yumusak){yol.scrollTo({top:i*yol.clientHeight,behavior:yumusak?'smooth':'instant'})}};
const sin=(a,b,x)=>Math.min(b,Math.max(a,x));let son=-1,hazir=()=>{};
function ciz(){
  const H=yol.clientHeight,p=yol.scrollTop/H;if(p===KB.p)return;KB.p=p;const n=Math.floor(p+1e-4),e=sin(0,1,p-n);
  L.forEach((l,i)=>{if(Math.abs(i-p)<2.2&&i!==OY)for(const q of l.y)if(!q.m.src)q.m.src=`tower/${l.f}.avif`;const ac=i===n||i===n+1&&e>.001;l.z.style.visibility=ac?'visible':'hidden';if(!ac){l.z.classList.remove('acil');return}const k=i===n&&e>.001;l.z.classList.toggle('acil',k);
    if(k){const a=96*Math.pow(e,1.35);l.y[0].d.style.transform=`rotate(${-a}deg)`;l.y[1].d.style.transform=`rotate(${a}deg)`}else l.y[0].d.style.transform='';
    l.z.style.setProperty('--k',i===n?0:(1-e)*.6)});
  const s=Math.round(p);if(s!==son){son=s;L.forEach((l,i)=>{l.z.classList.toggle('on',i===s);l.t.inert=i!==s});hazir(s)}
}
addEventListener('resize',()=>{KB.p=-1});
document.addEventListener('click',e=>{const b=e.target.closest('[data-git]');if(b)KB.git(+b.dataset.git,Math.abs(+b.dataset.git-KB.p)<1.5)});
$('#kac').onclick=()=>{const k=$('#kunye');k.hidden=false;k.innerHTML='<h2>Fotoğraflar</h2><p>Otobüs ve açık köprü gerçek fotoğraflardan kesildi; yan yüz düzleştirildi, yazıları yeniden yazıldı. Diğer kaynaksız görünenler Unsplash’ten.</p><ul></ul>';FOT.forEach(f=>{const l=document.createElement('li');l.textContent=f[0]+': '+f[1];$('ul',k).append(l)})};
$('#kapat').onclick=()=>{const k=$('#kunye');if(!k.hidden){k.hidden=true;return}if(parent!==window)parent.postMessage('kart-kapat','*');else if(history.length>1)history.back();else location.href='index.html'};
/* ---- otobüsle atla: basılı tutunca gaz. Ölçüler metre; sıfır noktası sol kanadın menteşesi ---- */
const O=L[OY].m,O2=L[OY].y[1].m,ox=O.getContext('2d'),o2=O2.getContext('2d'),im=a=>{const i=new Image;i.src=`tower/${a}.avif`;return i},KOP=im('kopru'),ON=im('on'),KAN=im('kanat'),ARK=im('arka'),BUS=im('bus');
const M=19.62,HX=748,HY=1172,BOY=30.5,G=9.8,GAZ=4.4,BAS=-34,SERT=5.2,BOSLUK=[0,2,4,6,8,10,12,14,16];
const U=KB.u={mod:'bekle',sev:0,rek:-1,x:BAS,y:0,v:5.3,vx:0,vy:0,a:0,te:0,fi:0,gaz:0,t:0,cam:null,son:''};
let W=0,H=0,gd=1,s=1,uy=0,su=[];
const aci=()=>U.sev?Math.acos(1-BOSLUK[U.sev]/2/BOY):.075;
function olc(){gd=Math.min(2,devicePixelRatio||1);W=yol.clientWidth;H=yol.clientHeight;for(const c of[O,O2]){c.width=W*gd;c.height=H*gd}s=H/1384;uy=416}
function kur(){Object.assign(U,{x:BAS,y:0,v:5.3,vx:0,vy:0,a:0,te:0,fi:0,gaz:0,t:0,bek:0,son:''});su=[]}
/* bir adım; ekrandan bağımsız, deneme robotu da bunu kullanır */
function adimla(U,d){
  U.t+=d;const he=aci();
  if(U.mod==='git'){const pr=sin(0,1,(U.x+30)/(30+BOY*.72)),k=pr*pr*(3-2*pr);U.te=he*k;U.fi=U.sev?he*k:0;
    const r=U.x>0?U.te:0;U.v+=((U.gaz?GAZ:-.5)-G*Math.sin(r))*d;U.v=Math.min(U.v,19);U.x+=U.v*d;U.a=U.x>4?r:U.x>-4?r*(U.x+4)/8:0;U.y=0;
    if(U.v<=0)return bitir(U,'geri');
    if(U.x>=BOY){const c=Math.cos(U.te),q=Math.sin(U.te);U.mod='uc';U.vx=U.v*c;U.vy=U.v*q;U.x=BOY*c;U.y=BOY*q;U.uc=U.x;U.kv=U.v}}
  else if(U.mod==='uc'){d*=.6;U.vy-=G*d;U.x+=U.vx*d;U.y+=U.vy*d;const h=Math.atan2(U.vy,U.vx);U.a+=(h*.8-U.a)*Math.min(1,d*3.4);
    const ub=61-BOY*Math.cos(U.fi),yz=(61-U.x)*Math.tan(U.fi);
    if(U.x>=59&&U.y>.6)return bitir(U,'kule');
    if(U.x>=ub+1.3&&U.y<=yz){const vn=-(U.vx*Math.sin(U.fi)+U.vy*Math.cos(U.fi));if(U.y<yz-2.2)return dus(U);U.vn=vn;if(U.sev&&vn>SERT)return bitir(U,'sert');U.mod='in';U.v=U.vx*Math.cos(U.fi)-U.vy*Math.sin(U.fi);U.y=yz;U.sars=1}
    else if(U.x>=ub-.5&&U.x<ub+1.3&&U.y<yz-1)return dus(U);
    if(U.y<-13)bitir(U,'su')}
  else if(U.mod==='dus'){d*=.8;U.vy-=G*d;U.x+=U.vx*d;U.y+=U.vy*d;U.a-=d*1.1;if(U.y<-13)bitir(U,'su')}
  else if(U.mod==='in'){U.v=Math.max(5,U.v-2*d);U.x+=U.v*d*(U.x<61?Math.cos(U.fi):1);const e=U.x<61;U.y=e?(61-U.x)*Math.tan(U.fi):0;U.a+=((e?-U.fi:0)-U.a)*Math.min(1,d*9);U.sars=Math.max(0,U.sars-d*1.6);if(U.x>78)bitir(U,'oldu')}
}
const dus=U=>{U.mod='dus';U.vx*=.12},bitir=(U,n)=>{U.son=n;U.mod='bitti'};KB.sim={adimla,aci,BOSLUK};
const X=x=>(HX+x*M)*s-U.cam,Y=y=>(HY-uy-y*M)*s;
function kanat(c,im,x,a,ayna){c.save();c.translate(X(x),Y(0));if(ayna)c.scale(-1,1);c.rotate(-a);c.drawImage(im,-38*s*1.09,-112*s,600*s*1.09,260*s);c.restore()}
function otobus(c){const w=8.4*M*s,h=w*.552,z=U.sars?Math.sin(U.t*40)*U.sars*1.6:0;c.save();c.translate(X(U.x),Y(U.y)+z+34*s*(U.x<0?sin(0,1,-U.x/12):U.mod==='in'||U.son==='oldu'?sin(0,1,(U.x-61)/12):0));c.rotate(-U.a);c.drawImage(BUS,-w*.5,-h+3*s,w,h);c.restore()}
function oyunCiz(d){
  const c=ox,he=sin(0,2700*s-W,(HX+U.x*M)*s-W*(U.x<20?.4:.46));U.cam=U.cam===null||U.mod==='bekle'?(U.mod==='bekle'?sin(0,2700*s-W,(HX+30.5*M)*s-W/2):he):U.cam+(he-U.cam)*Math.min(1,d*5);
  c.setTransform(gd,0,0,gd,0,0);if(!KOP.naturalWidth)return;c.drawImage(KOP,U.cam/s,uy,W/s,1384,0,0,W,H);
  const bus=()=>{if(U.mod!=='bekle'&&!(U.son==='su'))otobus(c)},te=U.mod==='bekle'?.52+.06*Math.sin(performance.now()/1600):U.te,fi=U.mod==='bekle'?te:U.fi;
  kanat(c,ARK,0,te);kanat(c,ARK,61,fi,1);bus();kanat(c,KAN,0,te);kanat(c,KAN,61,fi,1);c.drawImage(ON,-U.cam,(1000-uy)*s,2700*s,500*s);
  su=su.filter(q=>{q.t+=d;q.vy+=q.g*d;q.x+=q.vx*d;q.y+=q.vy*d;const o=1-q.t/q.o;if(o<=0)return false;c.globalAlpha=o*q.k;c.fillStyle=q.c;c.beginPath();c.arc(q.x-U.cam,q.y,q.r*(1+q.t*q.b),0,7);c.fill();c.globalAlpha=1;return true});
  if(U.mod==='git'&&U.gaz&&Math.random()<.4)su.push({x:X(U.x-4.2*Math.cos(U.a))+U.cam,y:Y(U.y+.5-4.2*Math.sin(U.a)),vx:-20-Math.random()*20,vy:-8,g:-14,t:0,o:.9,k:.34,c:'#5a5f63',r:2.4,b:3});
  if(Math.abs(KB.p-OY)>.001&&!o2.gizli)o2.drawImage(O,0,0)
}
const K=L[OY].t;
function goster(){$('.hiz',K).textContent=Math.round((U.mod==='uc'?Math.hypot(U.vx,U.vy):U.v)*3.6);const b=BOSLUK[U.sev];$('.sev',K).textContent=U.sev?`Boşluk ${b} metre`:'1952’deki gibi'}
function mod(m){U.mod=m;K.dataset.mod=['git','uc','dus','in'].includes(m)?'git':m;L[OY].y[1].t.dataset.mod=K.dataset.mod;const a=K.dataset.mod==='git';$('#gaz').hidden=!a;yol.style.overflowY=a?'hidden':''}
const YAZ={geri:['Geri kaydın','Rampayı çıkacak hızın kalmadı. Kuleye varmadan gaza bas.'],su:['Thames’e düştün','Uçtun ama yetmedi. Rampaya daha hızlı gir.'],sert:['Yaylar kırıldı','Atladın ama çok sert indin. Biraz daha yavaş uçman lazım.'],kule:['Kuleye çarptın','Fazla hızlıydın, karşı kanadın üstünden uçtun.']};
function sonuc(){const o=U.son==='oldu',q=$('.sonuc',K),bu=U.sev;let b,m,d;
  if(o){U.rek=Math.max(U.rek,bu);const bit=bu===BOSLUK.length-1;b=bu?bit?'Londra seni konuşuyor':`${BOSLUK[bu]} metre atladın!`:'Gunter gibi atladın';m=bit?'16 metreyi geçtin. Bundan ötesini otobüsle kimse atlayamaz.':bu?`Köprü biraz daha açılıyor. Sıradaki boşluk ${BOSLUK[bu+1]} metre.`:'Gerçekte tam bu oldu, hem de saatte 19 kilometreyle. Şimdi iki kanat birden kalkacak.';d=bit?'Baştan başla':'Sıradaki';U.sev=bit?0:bu+1}
  else{[b,m]=YAZ[U.son];d='Yeniden dene';if(U.rek>0)m+=` Rekorun ${BOSLUK[U.rek]} metre.`}
  $('h2',q).textContent=b;$('p',q).textContent=m;$('button',q).textContent=d}
let bitT=0;
function adim(d){if(K.dataset.mod!=='git')return;if(U.mod!=='bitti'){const e=U.mod;for(let i=0;i<2;i++)if(U.mod!=='bitti')adimla(U,d/2);goster();
    if(U.mod==='bitti'){bitT=U.son==='oldu'?.1:1;if(U.son==='su')for(let i=0;i<46;i++)su.push({x:X(U.x)+U.cam+(Math.random()-.5)*50*s*2,y:Y(-13),vx:(Math.random()-.5)*130,vy:-60-Math.random()*190,g:330,t:0,o:1.3,k:.8,c:i%3?'#dfe7ea':'#9fb0b5',r:1.5+Math.random()*4,b:.2});if(U.son==='sert'||U.son==='kule'){U.sars=1;for(let i=0;i<26;i++)su.push({x:X(U.x)+U.cam+(Math.random()-.5)*60,y:Y(U.y)-Math.random()*20,vx:(Math.random()-.5)*90,vy:-20-Math.random()*60,g:20,t:0,o:1.1,k:.4,c:'#c9c4b8',r:4+Math.random()*6,b:2})}}
    else if(e==='uc'&&U.mod==='in')for(let i=0;i<14;i++)su.push({x:X(U.x)+U.cam+(Math.random()-.5)*50,y:Y(U.y),vx:(Math.random()-.5)*70,vy:-10-Math.random()*30,g:10,t:0,o:.8,k:.35,c:'#d8d5cc',r:3+Math.random()*4,b:2})}
  else{if(U.son==='sert')U.sars=Math.max(0,U.sars-d);U.t+=d;if((bitT-=d)<0){sonuc();mod('bitti')}}}
K.dataset.mod='bekle';const gz=$('#gaz');
K.addEventListener('click',e=>{if(e.target.closest('.basla')){kur();U.cam=null;goster();mod('git')}});
const bas=v=>{U.gaz=v;gz.classList.toggle('bas',!!v)};gz.onpointerdown=e=>{e.preventDefault();gz.setPointerCapture(e.pointerId);bas(1)};gz.onpointerup=gz.onpointercancel=()=>bas(0);gz.oncontextmenu=e=>e.preventDefault();
addEventListener('keydown',e=>{if(e.code==='Space'&&!gz.hidden){e.preventDefault();bas(1)}});addEventListener('keyup',e=>{if(e.code==='Space')bas(0)});
hazir=i=>{if(i!==OY&&U.mod!=='bekle'){kur();U.sev=0;mod('bekle')}};
olc();goster();addEventListener('resize',olc);
let once=0;(function don(z){const d=Math.min(.04,(z-once)/1000||0);once=z;ciz();if(Math.abs(KB.p-OY)<1){if(!document.hidden)adim(d);oyunCiz(d)}requestAnimationFrame(don)})(0);
yol.focus({preventScroll:true});
