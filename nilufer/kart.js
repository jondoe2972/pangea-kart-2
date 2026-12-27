'use strict';
const $=(s,e=document)=>e.querySelector(s),FOT=[["Kapak", "E. Johnston, Wikimedia Commons, CC BY-SA 4.0"], ["Kıvrık genç yaprak", "Krzysztof Ziarnek, Kenraiz, Wikimedia Commons, CC BY-SA 4.0"], ["Açılan genç yaprak", "Roi.dagobert, Wikimedia Commons, CC BY-SA 3.0"], ["Yaprağın alt yüzü", "E. Johnston, Wikimedia Commons, CC BY-SA 4.0"], ["Kaburgalar", "Suguri F, Wikimedia Commons, CC BY-SA 3.0"], ["Kristal Saray, 1851", "Miscellaneous Items in High Demand, PPOC, Library of Congress, Wikimedia Commons, kamu malı"], ["Balıkçıl", "Quartl, Wikimedia Commons, CC BY-SA 3.0"], ["Tomurcuk", "Bilby, Wikimedia Commons, CC BY 3.0"], ["Gece açan beyaz çiçek", "Martin Klippel, iNaturalist, CC BY 4.0"], ["Böcek", "Jackie Riley, iNaturalist, CC BY 4.0"], ["Suya yansıyan çiçek", "Naturalist Tours, iNaturalist, CC0"], ["Beyaz çiçek, siyah su", "D-Stanley, Flickr, CC BY 2.0"], ["Pembe çiçek", "frank wouters, Wikimedia Commons, CC BY 2.0"], ["Dolunay", "Gregory H. Revera, Wikimedia Commons, CC BY-SA 3.0"], ["Rio Negro’daki yapraklar", "Roberto Ravanini, Wikimedia Commons, CC BY-SA 4.0"], ["Kew’daki yapraklar", "E. Johnston, Wikimedia Commons, CC BY-SA 4.0"], ["Son sayfa", "Peripitus, Wikimedia Commons, CC BY-SA 3.0"]],OY=6,NOT='Dev nilüferin birbirine çok benzeyen üç türü var, fotoğraflarda üçü de görünüyor. Yaprağın alt yüzü ve saray renklendirildi, bazı kareler yukarı ve aşağı uzatıldı, kapaktan küçük bir bahçe tabelası silindi. Oyundaki taç yaprakları ve böcek gerçek fotoğraflardan kesildi.';
const S=[
['kapak','<h1>Dev Amazon<br>nilüferi</h1><p>Üç metreyi bulan yaprağı bir yetişkini taşıyabilir.</p><button id="kaydir" data-git="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>Yukarı kaydır</button>','a','linear-gradient(#0000 56%,#bcd3a6a8 74%,#bcd3a6d9)'],
['rulo','<h2>Önce yumruk atar</h2><p>Genç yaprak suyun yüzüne böyle çıkıyor: kıvrık, her yanı diken. Topuz gibi savrulup komşularını itiyor, kendine yer açıyor.</p><p>Yeri kapınca açılıyor ve duramıyor, günde 20 santimden fazla genişliyor. Bezelye kadar bir tohum, dört ayda iki metreye yakın yapraklar veriyor.</p>','a koyu',''],
['','<h2>Altını çevir, köprü çıkar</h2><div class="sar"><i class="yay"></i><p>Üstten bakınca düz bir tepsi. Altında ise ortadan kenara koşan kalın kaburgalar, aralarında da onları bağlayan yüzlerce küçük duvar var.</p><p>Kaburgaların içi hava dolu. Yaprak bu yüzden hem batmıyor hem bükülmüyor.</p><p>Diken de boşuna değil. Alttan yaklaşan aç balığa “ısırma” diyor.</p><p>Bu örgü bir bahçıvanın aklına öyle bir fikir soktu ki sonu koca bir saraya vardı.</p></div>','x',''],
['kiris','<h2>Bir yapraktan saray çıktı</h2><p>1849’da bahçıvan Joseph Paxton bu bitkiye İngiltere’de ilk kez çiçek açtırdı. Sonra küçük kızı Annie’yi yaprağın üstüne çıkardı. Yaprak batmadı.</p><p>Paxton o kaburgaları unutmadı. 1851’de Londra’da demir ve camdan dev bir saray kurdu: Kristal Saray. Yaprağın altıyla sarayın tavanına bir de yan yana bak.</p>','a koyu',''],
['balikcil','<h2>Kaç kilo taşır?</h2><p>Balıkçıl onun için tüy gibi. Dünyanın botanik bahçeleri her yıl bunun yarışını yapıyor. Yaprak zarar görmesin diye yük bir tablanın üstüne tek tek diziliyor.</p><p>2026’da Florida’daki bir bahçenin yaprağı <b>yaklaşık 130 kilo</b> taşıdı. Bir yetişkinle iki çocuk eder.</p>','a koyu',''],
['yumruk','<h2>Bu topun içinde ne var?</h2><p>Bu bir tomurcuk. Güneş batınca yarılıyor, içinden çapı 40 santimi bulan kar beyazı bir çiçek çıkıyor.</p><p>Ömrü yalnız iki gece. O iki geceye bir koku, bir tuzak ve bir kılık değiştirme sığdırıyor. Gel, içeri bir böceğin gözünden bakalım.</p>','a',''],
['','','a koyu',''],
['iki','<h2>Beyaz yattı, pembe kalktı</h2><p>İlk gece çiçek dişi: beyaz, ananas kokulu, havadan birkaç derece sıcak. Böcek kokuya gelir, içeride yer içer, kapı üstüne kapanır.</p><p>Ertesi akşam aynı çiçek erkektir. Pembeye döner, kokusu biter. Böceği tozuna bulayıp salar, o da gidip başka bir beyaz çiçeğe konar.</p>','a koyu','linear-gradient(#0000 56%,#1a0412b0 66%)'],
['','<h2>Ay’a âşık olan kız</h2><p>Amazon’da anlatılan efsaneye göre Naiá, Ay’a âşık olur. Bir gece gölde onun yansımasını görür, sarılmak için suya atlar ve bir daha çıkmaz.</p><p>Ay ona kıyamaz, onu suyun yıldızı yapar. Çiçek bu yüzden gece açarmış.</p><p><b>Ay’a dokun.</b></p>','a koyu','linear-gradient(#0000 52%,#07050fb8 70%)'],
['kew','<h2>Herkes onu kardeşi sandı</h2><p>Londra’daki Kew Bahçeleri’nde üçüncü bir türün kurutulmuş örneği tam 177 yıl yanlış adla durdu. Kimse farkı görmedi.</p><p>2022’de adı kondu: Victoria boliviana. Meğer en büyükleri oymuş. Bolivya’daki bir yaprağı <b>3 metre 20 santimle</b> rekor kırdı.</p>','a',''],
['nehir','<h2>Merak edilenler</h2><dl><div><dt>Nerede yaşar?</dt><dd>Amazon havzasının durgun sularında. Kökü çamurda, dikenli sapı 7-8 metreyi bulur.</dd></div><div><dt>Yağmur yağınca dolup batmaz mı?</dt><dd>Batmıyor. Suyun, yapraktaki minik deliklerden aktığı düşünülüyor.</dd></div><div><dt>Kışın ne olur?</dt><dd>Soğuğa hiç gelmez. Avrupa’daki bahçeler onu sıcak seralarda, çoğu yerde her yıl tohumdan büyütüyor.</dd></div><div><dt>Yenir mi?</dt><dd>Güney Amerika’da bazı topluluklar tohumunu kavurup yiyor.</dd></div><div><dt>Adı neden Victoria?</dt><dd>İngiltere kraliçesi Victoria’nın adını vermişler.</dd></div></dl>','a',''],
['son','<h2>İki gecelik dev</h2><p>Bu akşam Amazon’un durgun bir kolunda bir tanesi daha açılacak. Beyaz, ılık, ananas kokulu.</p><p>Yarın akşam pembe olacak, sonra suyun altına çekilecek. Yaprağı yerinde kalacak, sırtında gezen kuşlarla birlikte.</p><div class="ikili"><button data-git="6">Yine böcek ol</button><button data-git="0">Başa dön</button><button id="kac">Fotoğraflar</button></div>','a koyu','']];
/* geçiş: dikenli genç yaprak alttan yükselir, iki rulo hâlinde yanlara açılır. Yeni sayfa ruloların arasından çıkar. Rulolar yaprağın gerçek alt yüzü, silindire giydirilir */
const kos=(a,b,x)=>Math.min(b,Math.max(a,x)),yu=x=>x*x*(3-2*x);
function rul(e,W,H){const c=yu(kos(0,1,e/.30)),a=kos(0,1,(e-.23)/.77),R=W*(.150-.085*a),g=Math.pow(a,1.55)*(W*.5+R*2+W*.09);return{R,g,ust:H*(1.12-1.60*c),kon:H*.36,th:e*2.2+g/(W*.115),a}}
function kes(z,yeni,e,n,W,H){const k=rul(e,W,H);if(yeni){const b=Math.max(0,W/2-k.g).toFixed(1);z.style.zIndex=40;z.style.clipPath=k.g<.5?'inset(0 50% 0 50%)':`inset(0 ${b}px 0 ${b}px)`;z.style.transformOrigin='50% 50%';z.style.transform=`scale(${(1.05-.05*yu(k.a)).toFixed(4)})`;z.style.setProperty('--k',(.42*(1-yu(kos(0,1,k.a/.8)))).toFixed(3))}
 else{z.style.transformOrigin='50% 100%';z.style.transform=`scale(${(1+.05*yu(e)).toFixed(4)})`;z.style.setProperty('--k',(.5*yu(kos(0,1,e/.7))).toFixed(3))}}
function ust(c,e,n,W,H){const k=rul(e,W,H);if(RUL.ciz&&RUL.hazir){RUL.ciz(k,W,H);return}
 for(const y of[-1,1]){const x=W/2+y*(k.g+k.R),d=c.createLinearGradient(x-k.R,0,x+k.R,0);d.addColorStop(0,'#2a0619');d.addColorStop(.4,'#9c3a88');d.addColorStop(1,'#2a0619');c.fillStyle=d;c.fillRect(x-k.R,Math.max(0,k.ust),k.R*2,H)}}
/* ortak iskelet: sayfalar, kaydırma, künye. Her kart kendi kes() ve ust() geçişini verir */
const sah=$('#sahne'),yol=$('#yol'),L=[],KLS=document.currentScript.src.replace(/^.*\/([^/]+)\/kart\.js.*$/,'$1');
S.forEach(([f,h,yer,g],i)=>{const z=document.createElement('section'),m=i===OY?document.createElement('canvas'):new Image;if(i===OY)m.id='oyun';else m.alt='';z.className=yer;z.style.zIndex=20-i;if(g)z.style.setProperty('--g',g);z.append(m);
  const t=document.createElement('article');t.innerHTML=i===OY?$('#oyunyazi').innerHTML:h;z.append(t);sah.append(z);L.push({z,m,f,t});yol.append(document.createElement('i'))});
const gec=document.createElement('canvas'),kx=gec.getContext('2d');gec.id='gec';sah.append(gec);
const KB=window.KB={p:-1,git(i,yumusak){yol.scrollTo({top:i*yol.clientHeight,behavior:yumusak?'smooth':'instant'})}};
const sin=(a,b,x)=>Math.min(b,Math.max(a,x)),rast=n=>{const s=Math.sin(n*127.1+31.7)*43758.5453;return s-Math.floor(s)},yum=x=>x*x*(3-2*x);let son=-1,hazir=()=>{};
function ciz(){
  const H=yol.clientHeight,W=yol.clientWidth,p=yol.scrollTop/H;if(p===KB.p)return;KB.p=p;const n=Math.floor(p+1e-4),e=sin(0,1,p-n),g=e>.001;
  L.forEach((l,i)=>{if(Math.abs(i-p)<2.2&&i!==OY&&!l.m.src)l.m.src=`${KLS}/${l.f}.webp`;const ac=i===n||i===n+1&&g;l.z.style.visibility=ac?'visible':'hidden';if(!ac)return;const y=i===n+1;l.z.style.zIndex=y?40:20-i;l.z.style.clipPath=l.z.style.transform='none';l.z.style.opacity=1;if(g)kes(l.z,y,e,n,W,H)});
  gec.hidden=!g;if(g){const d=Math.min(1.5,devicePixelRatio||1);if(gec.width!==Math.round(W*d)||gec.height!==Math.round(H*d)){gec.width=Math.round(W*d);gec.height=Math.round(H*d)}kx.setTransform(d,0,0,d,0,0);kx.clearRect(0,0,W,H);ust(kx,e,n,W,H)}else L[n].z.style.setProperty('--k',0);
  const s=Math.round(p);if(s!==son){son=s;L.forEach((l,i)=>{l.z.classList.toggle('on',i===s);l.t.inert=i!==s});hazir(s)}
}
addEventListener('resize',()=>{KB.p=-1});
document.addEventListener('click',e=>{const b=e.target.closest('[data-git]');if(b)KB.git(+b.dataset.git,Math.abs(+b.dataset.git-KB.p)<1.5)});
$('#kac').onclick=()=>{const k=$('#kunye');k.hidden=false;k.innerHTML=`<h2>Fotoğraflar</h2><p>${NOT}</p><ul></ul>`;FOT.forEach(f=>{const l=document.createElement('li');l.textContent=f[0]+': '+f[1];$('ul',k).append(l)})};
$('#kapat').onclick=()=>{const k=$('#kunye');if(!k.hidden){k.hidden=true;return}if(parent!==window)parent.postMessage('kart-kapat','*');else if(history.length>1)history.back();else location.href='index.html'};
const OK_='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>';
/* ---- sayfa parçaları ---- */
const BOS='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7',ekle=(i,h)=>{const t=document.createElement('template');t.innerHTML=h;L[i].z.insertBefore(t.content,L[i].t)},KOYU=[1,3,4,6,7,8,11];
L[2].m.src=L[8].m.src=BOS;L[0].m.classList.add('kb');L[1].m.classList.add('kapali');L[5].m.classList.add('kb');
ekle(1,`<img id="acik" src="${KLS}/rulo2.webp" alt="">`);ekle(2,`<img id="altyuz" src="${KLS}/altyaprak.webp" alt="Dev nilüfer yaprağının alt yüzü">`);

/* ---- ortak gl ---- */
function glAc(c,alfa){let g=null;for(const t of['webgl2','webgl'])if(g=c.getContext(t,{alpha:alfa,antialias:false,premultipliedAlpha:true}))break;return g}
function prog(g,a,b){const P=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,a],[g.FRAGMENT_SHADER,b]]){const k=g.createShader(t);g.shaderSource(k,s);g.compileShader(k);if(!g.getShaderParameter(k,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(k));g.attachShader(P,k)}g.linkProgram(P);const U={},n=g.getProgramParameter(P,g.ACTIVE_UNIFORMS)||0;for(let i=0;i<n;i++){const q=g.getActiveUniform(P,i).name;U[q.replace(/\[0\]$/,'')]=g.getUniformLocation(P,q)}
 g.useProgram(P);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const l=g.getAttribLocation(P,'a');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);return U}
function doku(g,no,ad,tekrar,ok){const t=g.createTexture(),r=new Image;r.onload=()=>{g.activeTexture(g.TEXTURE0+no);g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,r);const w=tekrar?g.REPEAT:g.CLAMP_TO_EDGE;g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,w);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,w);if(tekrar)g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,tekrar?g.LINEAR_MIPMAP_LINEAR:g.LINEAR);ok()};r.src=`${KLS}/${ad}.webp`}
const VS='attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}',boyut=(c,d)=>{const w=Math.round(yol.clientWidth*d),h=Math.round(yol.clientHeight*d);if(c.width!==w||c.height!==h){c.width=w;c.height=h}return[w,h]};

/* ---- geçişteki iki rulo ---- */
var RUL={hazir:0,c:document.createElement('canvas')};RUL.c.id='rul';RUL.c.hidden=true;sah.append(RUL.c);
{const g=glAc(RUL.c,true);if(g){const U=prog(g,VS,`precision highp float;varying vec2 v;uniform vec4 k,m;uniform sampler2D d;
float h(float n){return fract(sin(n*91.7+3.1)*4375.5453);}
void main(){vec2 p=v*m.yz;float y=p.x<m.y*.5?-1.:1.,kz=k.z+(y<0.?m.z*.085:0.),q=clamp((p.y-kz)/k.w,0.,1.),uc=pow(1.-(1.-q)*(1.-q),.62);if(p.y<kz-14.){gl_FragColor=vec4(0.);return;}
 float R=k.x*uc*(1.+.07*sin(p.y*.012+y)+.035*sin(p.y*.031+2.*y)),s=(p.x-m.y*.5)*y-k.y-k.x*uc,z=abs(s)-R;vec3 c=vec3(0.);float A=0.;
 if(z<1.&&R>1.){float sn=clamp(s/R,-1.,1.),a=asin(sn),cz=sqrt(max(0.,1.-sn*sn));vec2 u=vec2((a-m.x)*.2+y*.11,p.y/300.);vec3 t=texture2D(d,u).rgb,t2=texture2D(d,u+vec2(-.010,-.014)).rgb;float b=dot(t-t2,vec3(.5));
  float l=max(0.,dot(normalize(vec3(sn*y,-.12,cz)),normalize(vec3(-.42,-.35,.84))));c=t*(.20+1.05*l)+b*.75*cz+vec3(.9,1.,.55)*pow(l,14.)*.16;c*=.55+.45*smoothstep(0.,.35,uc);A=smoothstep(.9,-.9,z);}
 float sh=.62*exp(-max(z,0.)/(k.x*(s<0.?.50:.85)))*uc;vec4 o=vec4(c*A,A+(1.-A)*sh);
 /* dikenler */float ce=12.,i=floor(p.y/ce);for(int j=0;j<3;j++){float f=float(j),n=i*3.+f+(y>0.?500.:0.),fi=h(n)*6.2832+m.x,sp=sin(fi),yc=(i+.3+.4*h(n+77.))*ce,Ls=(8.+9.*h(n+31.))*smoothstep(0.,.5,uc),s0=R*sp,s1=(R+Ls)*sp,tt=clamp((s-s0)/(abs(s1-s0)<.5?.5:s1-s0),0.,1.);
  float w=2.5*(1.-tt)+.35,ds=length(vec2(s-mix(s0,s1,tt),p.y-yc+tt*2.5)),e=smoothstep(w+.6,w-.4,ds);if(cos(fi)<0.&&z<0.)e=0.;vec3 r=mix(vec3(.62,.66,.22),vec3(1.,.86,.78),tt);o=mix(o,vec4(r,1.),e*step(.02,uc));}
 gl_FragColor=o;}`);doku(g,0,'rulodoku',1,()=>{RUL.hazir=1});g.uniform1i(U.d,0);
 RUL.ciz=(k,W,H)=>{const[w,h]=boyut(RUL.c,Math.min(1.5,devicePixelRatio||1));g.viewport(0,0,w,h);g.uniform4f(U.k,k.R,k.g,k.ust,k.kon);g.uniform4f(U.m,k.th,W,H,0);g.drawArrays(g.TRIANGLES,0,3);RUL.c.hidden=false}}else RUL.c.remove()}

/* ---- ay sayfası: suya dokununca Ay'ın yansıması çiçeğe döner ---- */
const AY={c:document.createElement('canvas'),d:[],hazir:0,x:.5,y:.6,r:-1,yon:0,ilk:0};L[8].z.insertBefore(AY.c,L[8].t);
{const g=glAc(AY.c,false);if(g){const U=prog(g,VS,`precision highp float;varying vec2 v;uniform vec2 r;uniform float t;uniform sampler2D a,b;uniform vec4 d[6];uniform vec4 g;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);return mix(mix(h(i),h(i+vec2(1,0)),u.x),mix(h(i+vec2(0,1)),h(i+1.),u.x),u.y);}
float f(vec2 p){return n(p)*.6+n(p*2.3+7.)*.28+n(p*4.9+3.)*.12;}
vec3 al(sampler2D s,vec2 u,float g){vec2 e=smoothstep(vec2(0.),vec2(g),u)*smoothstep(vec2(0.),vec2(g),1.-u);return max(texture2D(s,clamp(u,0.,1.)).rgb-.035,0.)*1.035*e.x*e.y;}
void main(){float A=r.y/r.x;vec2 p=v*vec2(1.,A),q=p*vec2(5.,13.);vec2 N=vec2(f(q+vec2(t*.12,t*.30))-.5,f(q+vec2(9.-t*.10,t*.24))-.5)*vec2(.030,.016);float par=0.;
 for(int i=0;i<6;i++){if(d[i].z<=0.)continue;float y=t-d[i].z;vec2 w=p-d[i].xy;w.y*=1.7;float l=length(w)+1e-4,k=l-y*.30;float o=sin(k*70.)*exp(-k*k*90.)*exp(-y*.75)*smoothstep(0.,.05,l);N+=w/l*o*.028;par+=o;}
 vec2 u=p+N,m=vec2(.5,A*.325);vec3 su=mix(vec3(.100,.075,.225),vec3(.022,.016,.055),smoothstep(0.,A*.95,p.y));su+=.035*(f(p*vec2(3.,16.)+N*30.+t*.05)-.45);
 float ld=length((u-m)*vec2(1.,.92));vec3 ay=al(a,(u-m)/.60+.5,.03);ay=pow(ay,vec3(.80))*vec3(1.22,1.17,1.08)+vec3(.20,.20,.34)*exp(-ld*4.2);
 vec3 ci=al(b,(u-vec2(.5,A*.335))/vec2(.98,.98*816./852.)+.5,.13)*.98+vec3(.20,.14,.26)*exp(-ld*4.4)*.55;
 float R=length((p-g.xy)*vec2(1.,1.25))+(f(p*7.+t*.2)-.5)*.16,M=smoothstep(g.z+.07,g.z-.07,R);float ke=exp(-pow((R-g.z)*11.,2.))*step(0.,g.z);M=mix(M,1.-M,g.w);
 vec3 c=su+mix(ay,ci,M)+vec3(.75,.70,1.)*(max(par,0.)*.22+ke*.10);gl_FragColor=vec4(c,1.);}`);g.uniform1i(U.a,0);g.uniform1i(U.b,1);let k=0;for(const[i,ad]of[[0,'ay'],[1,'cicek']])doku(g,i,ad,0,()=>{if(++k===2)AY.hazir=1});
 AY.ciz=t=>{const[w,h]=boyut(AY.c,Math.min(1.5,devicePixelRatio||1));g.viewport(0,0,w,h);g.uniform2f(U.r,w,h);g.uniform1f(U.t,t);const D=new Float32Array(24);AY.d.forEach((q,i)=>D.set([q.x,q.y,q.t,1],i*4));g.uniform4fv(U.d,D);g.uniform4f(U.g,AY.x,AY.y,AY.r,AY.yon);g.drawArrays(g.TRIANGLES,0,3)}}else AY.c.remove()}
const dokun=(x,y,ses)=>{if(AY.d.length>5)AY.d.shift();AY.d.push({x,y,t:AY.t||.01});if(ses){SES.ac();SES.damla()}if(AY.r<0||AY.r>2.3){if(AY.r>2.3)AY.yon=1-AY.yon;AY.x=x;AY.y=y;AY.r=.001}AY.ilk=1};
yol.addEventListener('click',e=>{if(Math.abs(KB.p-8)>.03)return;const k=yol.getBoundingClientRect();dokun((e.clientX-k.left)/k.width,(e.clientY-k.top)/k.width,1);navigator.vibrate?.(9)});

/* ---- ses: gece böcekleri, kanat vızıltısı, kapanan yapraklar, toz ---- */
const SES={ac(){try{if(!this.a){const a=this.a=new AudioContext,n=a.createBuffer(1,a.sampleRate*2,a.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;this.n=n;const o=a.createOscillator(),f=a.createBiquadFilter(),g=this.g=a.createGain();o.type='sawtooth';o.frequency.value=112;this.o=o;f.type='lowpass';f.frequency.value=760;g.gain.value=0;o.connect(f).connect(g).connect(a.destination);o.start()}this.a.resume()}catch(_){}},
viz(v,q=1){if(this.a){this.g.gain.setTargetAtTime(Math.min(.045,v),this.a.currentTime,.05);this.o.frequency.setTargetAtTime(104+30*q,this.a.currentTime,.08)}},
ton(f0,f1,s,v,tip='sine',ge=0){const a=this.a;if(!a)return;const o=a.createOscillator(),k=a.createGain(),t=a.currentTime+ge;o.type=tip;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+s);k.gain.setValueAtTime(0,t);k.gain.linearRampToValueAtTime(v,t+Math.min(.02,s/4));k.gain.exponentialRampToValueAtTime(.0004,t+s);o.connect(k).connect(a.destination);o.start(t);o.stop(t+s+.02)},
damla(){this.ton(420,900,.17,.07)},cir(){for(let i=0;i<3;i++)this.ton(4300,4250,.045,.010,'sine',i*.075)},toz(){const f=1500+Math.random()*900;this.ton(f,f*1.3,.10,.028)},
hisir(s,f0,f1,v){const a=this.a;if(!a)return;const b=a.createBufferSource(),f=a.createBiquadFilter(),k=a.createGain(),t=a.currentTime;b.buffer=this.n;f.type='lowpass';f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+s);k.gain.setValueAtTime(.0001,t);k.gain.linearRampToValueAtTime(v,t+s*.55);k.gain.exponentialRampToValueAtTime(.0004,t+s);b.connect(f).connect(k).connect(a.destination);b.start(t);b.stop(t+s)},
kapan(){this.hisir(1.7,1500,140,.20);this.ton(92,44,.5,.26,'sine',1.35)},acil(){this.hisir(1.5,200,1900,.13)},son(){[523,659,784,1047].forEach((f,i)=>this.ton(f,f,.9,.05,'sine',i*.09))}};

/* ---- oyun: bir gece böcek olmak ---- */
const O=L[OY].m,K=L[OY].t,EL=$('#el'),c2=O.getContext('2d'),RS={},IPU=$('#ipucu');K.dataset.mod='bekle';let rsYuk=0;
const rsAl=()=>{if(rsYuk)return;rsYuk=1;for(const a of['gece1','gece3','yaprak','bocek','ay']){const r=new Image;r.onload=()=>{RS[a]=r};r.src=`${KLS}/${a}.webp`}};
const Y=KB.y={e:0,t:0,x:.5,y:.625,hx:.5,hy:.80,r:0,hiz:0,kap:0,pem:0,toz:0,gr:[],n:0,par:[],zum:0,ge:0,cir:0},HED={1:[.515,.362],5:[.545,.385]};
const ipu=s=>{if(IPU.textContent!==s)IPU.textContent=s};
const karma=document.createElement('canvas');karma.width=1840;karma.height=900;let karK=-1;
function karYap(){const k=Math.round(Y.pem*24)/24;if(k===karK||!RS.yaprak)return;karK=k;const c=karma.getContext('2d');c.clearRect(0,0,1840,900);c.globalAlpha=1;c.drawImage(RS.yaprak,0,0,1840,900,0,0,1840,900);if(k){c.globalAlpha=k;c.globalCompositeOperation='source-atop';c.drawImage(RS.yaprak,0,900,1840,900,0,0,1840,900);c.globalCompositeOperation='source-over'}}
function arka(c,r,W,H,z,ox,oy){const s=Math.max(W/1080,H/2340)*z,w=1080*s,h=2340*s,x0=(W-1080*s/z)/2,y0=(H-2340*s/z)/2,px=ox*W,py=oy*H;c.drawImage(r,px-(px-x0)*z,py-(py-y0)*z,w,h)}
function bocekCiz(c,x,y,r,b,toz,uc,t){if(!RS.bocek)return;const g=b*.78;c.save();c.translate(x,y);c.rotate(r);
 c.globalAlpha=uc?.26:.34;c.fillStyle='#000';c.beginPath();c.ellipse((uc?.16:.05)*b,(uc?.24:.06)*b,b*.23,b*.40,0,0,7);c.fill();
 if(uc>.02)for(const k of[-1,1])for(let j=0;j<3;j++){const a=k*(1.15+.50*Math.sin(t*74+j*2.1+k));c.globalAlpha=.15*uc;c.fillStyle='#ffe9d2';c.beginPath();c.save();c.translate(k*b*.12,-b*.04);c.rotate(a);c.ellipse(0,b*.36,b*.12,b*.36,0,0,7);c.restore();c.fill()}
 c.globalAlpha=1;c.drawImage(RS.bocek,0,0,420,560,-g/2,-b/2,g,b);if(toz>0){c.globalAlpha=toz;c.drawImage(RS.bocek,420,0,420,560,-g/2,-b/2,g,b)}c.restore()}
/* içeriden bakış: üç kat gerçek taç yaprağı, uçları ortada buluşur */
const HAL=[[10,.0,1.02,0],[9,.36,.98,.09],[8,.12,.92,.18]];
function yapraklar(c,W,H,kap){const cx=W/2,cy=H*.45,B=Math.hypot(W/2,H*.55)*1.16,G=B*460/900;karYap();
 HAL.forEach(([n,ky,bo,ge],h)=>{const q=yum(sin(0,1,(kap*1.2-ge)/1.0)),l=B*bo;if(q<=0)return;
  for(let i=0;i<n;i++){const a=i/n*Math.PI*2+ky+(1-q)*.62+Math.sin(Y.ge*.6+i*1.7+h)*.012,d=(1-q)*B*.98-q*l*(.035+.02*h)-l*24/900;c.save();c.translate(cx,cy);c.rotate(a);c.scale(1,.80+.20*q);c.drawImage(karma,(i*3+h)%4*460,0,460,900,-G*bo/2,d,G*bo,l);c.restore()}
  c.fillStyle=`rgba(30,4,18,${(.17*q).toFixed(3)})`;c.fillRect(0,0,W,H)})}
function parla(c,x,y,r,renk,a){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,renk);g.addColorStop(1,renk.slice(0,7)+'00');c.globalAlpha=a;c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);c.globalAlpha=1}
function gok(c,W,H,al){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0b0a24');g.addColorStop(1,'#1d1236');c.globalAlpha=al;c.fillStyle=g;c.fillRect(0,0,W,H);for(let i=0;i<70;i++){c.globalAlpha=al*(.25+.6*rast(i))*(.7+.3*Math.sin(Y.ge*2+i));c.fillStyle='#fff';const s=.7+1.1*rast(i+50);c.fillRect(rast(i+9)*W,rast(i+23)*H*.95,s,s)}if(RS.ay){const s=W*.40;c.globalAlpha=al;c.globalCompositeOperation='lighter';c.drawImage(RS.ay,W/2-s/2,H*.45-s/2,s,s);c.globalAlpha=al*.6;c.drawImage(RS.ay,W/2-s/2,H*.45-s/2,s,s);c.globalCompositeOperation='source-over'}c.globalAlpha=1}
function evre(e){Y.e=e;Y.t=0;if(e===1){Object.assign(Y,{x:.5,y:.72,hx:.5,hy:.76,r:0,kap:0,pem:0,toz:0,n:0,zum:0,par:[]});karK=-1;ipu('Böceği tut, beyaz çiçeğe sürükle')}
 if(e===2){SES.kapan();navigator.vibrate?.([12,60,18,60,30,240,60]);ipu('Kapı kapanıyor!')}
 if(e===3){Y.gr=Array.from({length:46},(_,i)=>{const a=i*2.399,r=.10+.33*Math.sqrt((i+.5)/46);return{x:.5+Math.cos(a)*r,y:.45+Math.sin(a)*r*.72,s:2.1+1.9*rast(i),f:rast(i+5)*6,k:0}});Y.hx=Y.x=.5;Y.hy=Y.y=.62;ipu('İçeridesin. Gez, sarı tozlar sırtına yapışsın')}
 if(e===4){SES.acil();navigator.vibrate?.([20,40,20]);ipu('Akşam oldu, çiçek pembeye döndü')}
 if(e===5){Y.x=Y.hx=.5;Y.y=.84;Y.hy=.80;Y.r=0;ipu('Tozu bir sonraki beyaz çiçeğe götür')}
 if(e===6){SES.viz(0);SES.son();navigator.vibrate?.([30,40,80]);K.dataset.mod='bitti';EL.hidden=true;yol.style.overflowY=''}}
function basla(){SES.ac();K.dataset.mod='oyna';EL.hidden=false;yol.style.overflowY='hidden';evre(1)}
KB.gec=()=>{if(!Y.e||Y.e===6)return false;Y.toz=1;Y.pem=1;Y.kap=0;Y.x=HED[5][0];Y.y=HED[5][1];evre(6);return true};
K.addEventListener('click',e=>{if(e.target.closest('.basla'))basla()});
{let b=false;const k=e=>{const q=yol.getBoundingClientRect();Y.hx=sin(.06,.94,(e.clientX-q.left)/q.width);Y.hy=sin(.08,.94,(e.clientY-q.top-42)/q.height)};EL.addEventListener('pointerdown',e=>{b=true;try{EL.setPointerCapture(e.pointerId)}catch(_){}k(e)});EL.addEventListener('pointermove',e=>{if(b)k(e)});for(const a of['pointerup','pointercancel'])EL.addEventListener(a,()=>{b=false})}
function oyunAdim(dt,W,H){Y.ge+=dt;Y.t+=dt;if(!Y.e||Y.e===6){if(Y.e===6)Y.hiz*=.9;return}const oyn=Y.e===1||Y.e===3||Y.e===5;
 const ox=Y.x,oy=Y.y,k=1-Math.exp(-dt*(oyn?6.5:3));if(oyn){Y.x+=(Y.hx-Y.x)*k;Y.y+=(Y.hy-Y.y)*k}const dx=(Y.x-ox)*W,dy=(Y.y-oy)*H,v=Math.hypot(dx,dy)/Math.max(dt,.001);Y.hiz+=(v-Y.hiz)*.2;if(v>24){let a=Math.atan2(dx,-dy)-Y.r;a=Math.atan2(Math.sin(a),Math.cos(a));Y.r+=a*Math.min(1,dt*9)}
 SES.viz(Y.e===3?Math.min(.008,Y.hiz*.00003):oyn?.018+Math.min(.022,Y.hiz*.00005):0,sin(0,1,Y.hiz/500));Y.cir-=dt;if(Y.cir<0&&Y.e!==3){Y.cir=1.3+Math.random();SES.cir()}
 if(Y.e===1||Y.e===5){const h=HED[Y.e],u=Math.hypot((Y.x-h[0])*W,(Y.y-h[1])*H);if(u<W*.13){Y.hx=h[0];Y.hy=h[1];Y.ic=(Y.ic||0)+dt;if(Y.ic>.32){Y.ic=0;if(Y.e===5)for(let i=0;i<70;i++){const a=Math.random()*6.28,s=40+Math.random()*170;Y.par.push({x:h[0]*W,y:h[1]*H,vx:Math.cos(a)*s,vy:Math.sin(a)*s-50,o:0,s:1.5+Math.random()*2.6})}evre(Y.e===1?2:6)}}else Y.ic=0}
 if(Y.e===2){Y.zum=sin(0,1,Y.t/.75);Y.kap=sin(0,1,(Y.t-.35)/1.5);if(Y.t>2.05)evre(3)}
 if(Y.e===3){Y.kap=1;Y.pem=yum(sin(0,1,(Y.t-1.2)/5.2));for(const g of Y.gr){if(g.k===0&&Math.hypot((g.x-Y.x)*W,(g.y-Y.y)*H)<34){g.k=.001;Y.n++;SES.toz();if(Y.n%4===0)navigator.vibrate?.(6)}if(g.k>0&&g.k<1)g.k=Math.min(1,g.k+dt*4)}Y.toz+=(sin(0,1,Y.n/30)-Y.toz)*Math.min(1,dt*5);if(Y.t>6.6&&(Y.n>=26||Y.t>15)){Y.toz=Math.max(Y.toz,.9);evre(4)}else if(Y.n>=30&&Y.t<6.6)ipu('Sırtın toz içinde. Akşamı bekle')}
 if(Y.e===4){Y.kap=1-sin(0,1,Y.t/1.6);Y.pem=1;Y.toz=Math.min(1,Y.toz+dt);if(Y.t>1.9)evre(5)}
}
function oyunCiz(t){const d=Math.min(1.5,devicePixelRatio||1),[w,h]=boyut(O,d),c=c2,W=w/d,H=h/d;c.setTransform(d,0,0,d,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';const e=Y.e,nab=.5+.5*Math.sin(Y.ge*2.2);
 const gol=(ad,hd,z,al)=>{c.globalAlpha=al;arka(c,RS[ad],W,H,z,hd[0],hd[1]);c.globalAlpha=1;c.globalCompositeOperation='lighter';parla(c,W*hd[0],H*hd[1],W*.52*z,'#8f86c8',al*(.10+.08*nab));for(let i=0;i<16;i++){/* koku */const q=(Y.ge*.09+rast(i))%1,a=rast(i+30)*6.28+Math.sin(Y.ge*.5+i)*.5,r=W*(.10+.42*q);c.globalAlpha=al*.55*Math.sin(q*Math.PI);c.fillStyle='#f3ecff';c.beginPath();c.arc(W*hd[0]+Math.cos(a)*r,H*hd[1]+Math.sin(a)*r*.8-q*20,1.1+1.3*rast(i+60),0,7);c.fill()}c.globalAlpha=1;c.globalCompositeOperation='source-over'};
 c.fillStyle='#030503';c.fillRect(0,0,W,H);
 if(e<=2&&RS.gece1)gol('gece1',HED[1],1+Y.zum*Y.zum*2.4,1);
 if(e===2&&Y.zum>.35)gok(c,W,H,sin(0,1,(Y.zum-.35)/.5));
 if(e===4)gok(c,W,H,1);
 if(e===3){c.fillStyle='#2b0a1d';c.fillRect(0,0,W,H)}
 if(e>=2&&e<=4&&RS.yaprak){yapraklar(c,W,H,Y.kap);const gu=e===3?sin(0,1,(Y.t-.3)/6.2):e===4?1:0,al=e===3?Math.sin(Math.PI*sin(.02,.98,gu)):0;
  /* dışarıdaki gün ışığı yaprakların içinden geçer */if(al>.01){const x=W*(-.05+1.1*gu),y=H*(.62-.42*Math.sin(Math.PI*gu));c.globalCompositeOperation='soft-light';parla(c,x,y,H*.62,'#fff0a8',al);c.globalCompositeOperation='lighter';parla(c,x,y,H*.34,'#ffcf6a',al*.34);c.globalCompositeOperation='source-over'}
  const ka=e===3?.50*(1-al):e===2?.50*sin(0,1,(Y.kap-.6)/.4):.5*Y.kap;if(ka>0){c.fillStyle=`rgba(10,2,16,${ka.toFixed(3)})`;c.fillRect(0,0,W,H)}
  if(e===3){for(const g of Y.gr){if(g.k>=1)continue;const x=(g.x+(Y.x-g.x)*g.k)*W+Math.sin(Y.ge*1.3+g.f)*3*(1-g.k),y=(g.y+(Y.y-g.y)*g.k)*H+Math.cos(Y.ge*1.1+g.f)*3*(1-g.k),s=g.s*(1-.4*g.k)*sin(0,1,Y.t*2-g.f*.12);if(s<=0)continue;c.fillStyle='#6d3a00';c.globalAlpha=.4;c.beginPath();c.arc(x+1,y+1.6,s,0,7);c.fill();c.globalAlpha=1;c.fillStyle='#ffd83a';c.beginPath();c.arc(x,y,s,0,7);c.fill();c.fillStyle='#fff6b8';c.beginPath();c.arc(x-s*.3,y-s*.3,s*.38,0,7);c.fill()}}}
 if(e===4&&Y.t>1.25&&RS.gece3)gol('gece3',HED[5],1.35-.35*yum(sin(0,1,(Y.t-1.25)/.65)),sin(0,1,(Y.t-1.25)/.6));
 if(e>=5&&RS.gece3)gol('gece3',HED[5],1,1);
 if(e===6){c.globalCompositeOperation='lighter';parla(c,W*HED[5][0],H*HED[5][1],W*.62,'#ffd45a',.42*Math.exp(-Y.t*.8)+.12+.05*nab);c.globalCompositeOperation='source-over'}
 /* böcek */const ic=e===3?1:e===2?sin(0,1,(Y.t-.9)/.8):e===4?1-sin(0,1,(Y.t-1.1)/.6):0,uc=e===0||e===1||e===5?1:0,b=W*(.165+.115*ic),by=Y.y*H+(uc?Math.sin(Y.ge*5)*3.5:0);
 if(!(e===2&&Y.t<.9)&&!(e===4&&Y.t>1.6)){const kay=e===2?1:0;if(kay){Y.x=.5;Y.y=.62;Y.r=0;c.globalAlpha=1}bocekCiz(c,Y.x*W,by+Math.sin(Y.ge*13)*(e===3?Math.min(1.5,Y.hiz*.01):0),Y.r+(e===3?Math.sin(Y.ge*16)*Math.min(.05,Y.hiz*.0004):0),e===2?b*ic:b,Y.toz,uc,Y.ge)}else if(e===2)bocekCiz(c,Y.x*W,by,Y.r,b*(1-Y.zum*.75),0,0,Y.ge);
 for(let i=Y.par.length-1;i>=0;i--){const q=Y.par[i],s=1/60;q.o+=s;q.vx*=.975;q.vy=q.vy*.975+26*s;q.x+=q.vx*s;q.y+=q.vy*s;if(q.o>2.6){Y.par.splice(i,1);continue}c.globalAlpha=1-q.o/2.6;c.fillStyle='#ffd83a';c.beginPath();c.arc(q.x,q.y,q.s,0,7);c.fill()}c.globalAlpha=1}

/* ---- döngü ---- */
hazir=i=>{$('#k').classList.toggle('ak',KOYU.includes(i));if(i>=OY-2)rsAl();if(i!==OY&&K.dataset.mod==='oyna'){K.dataset.mod='bekle';EL.hidden=true;yol.style.overflowY='';Y.e=0;Y.zum=Y.kap=0;Object.assign(Y,{x:.5,y:.625,hx:.5,hy:.625,r:0,toz:0});SES.viz(0)}if(i===8)AY.gir=performance.now()/1000};
let once=0;(function don(z){const t=z/1000,dt=Math.min(.05,t-once);once=t;ciz();if(gec.hidden)RUL.c.hidden=true;
 if(Math.abs(KB.p-OY)<1&&rsYuk){oyunAdim(dt,yol.clientWidth,yol.clientHeight);oyunCiz(t)}
 if(Math.abs(KB.p-8)<1&&AY.hazir){AY.t=t;if(AY.r>=0&&AY.r<2.4)AY.r+=dt*(.35+AY.r*.55);if(!AY.ilk&&Math.abs(KB.p-8)<.02&&t-AY.gir>4.2)dokun(.5,.72,0);AY.ciz(t)}
 requestAnimationFrame(don)})(0);yol.focus({preventScroll:true});
