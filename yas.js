/* yas.js: "O senin yaşındayken" sayfasının ortak motoru. Kişiye özel hiçbir şey içermez; kullanımı yas_nasil.md dosyasında.
   Yaş yana çekilerek değişir. Bakış, eski fotoğrafın derinliğinden geçip yeni fotoğrafa varır; yaş küçülürken aynı yol geri gidilir. */
'use strict';
const YasFs=`in vec2 v;uniform sampler2D A,B,dA,dB;uniform float u,t,sk;uniform vec2 yz,en,ka,kb,ba,bb;uniform vec3 oa,ob,ze;uniform vec4 yr,fa,fb,fc,fd,su;out vec4 o;
float h1(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*43758.5453);}float gur(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float fb2(vec2 q){return .55*gur(q)+.3*gur(q*2.1+7.)+.15*gur(q*4.3+3.);}vec2 ay(vec2 k){return clamp(1.-abs(1.-abs(k)),.002,.998);}
/* bayrak: verilen elipsin içinde kumaş dalgalanır */
vec2 bay(vec2 q,vec4 f){if(f.z<=0.)return vec2(0.);vec2 e=(q-f.xy)/f.zw;float r=dot(e,e);if(r>1.)return vec2(0.);float w=(1.-r)*(1.-r),s=e.x*4.2+e.y*1.7-t*3.1;return w*vec2(.006*sin(s*1.3+1.),.011*sin(s))*min(1.,f.z*7.);}
/* derinlik haritasında ışın yürüt: z ileri gidiş, s yana kayış, bl hız bulanıklığı */
vec3 vur(sampler2D C,sampler2D D,vec2 q,vec2 c,float z,vec2 s,vec4 f1,vec4 f2,float bl,out float dr){
  float d=1.,h=0.;vec2 k=q,kp=q;float hp=0.,dp=1.;
  for(float i=0.;i<=28.;i++){d=1.-i/28.;k=c+(q-c)/max(.2,1.+z*(.30+1.20*d))-s*(d-.42);h=texture(D,ay(k)).r;if(h>=d)break;kp=k;hp=h;dp=d;}
  /* iki adımın arasını yarılayarak ince kesişimi bul: kenarlarda basamak kalmaz */
  for(int i=0;i<5;i++){float m=(d+dp)*.5;vec2 km=c+(q-c)/max(.2,1.+z*(.30+1.20*m))-s*(m-.42);float hm=texture(D,ay(km)).r;if(hm>=m){d=m;k=km;h=hm;}else{dp=m;kp=km;hp=hm;}}
  float a=dp-hp,b=max(h-d,0.);k=mix(kp,k,clamp(a/(a+b+1e-4),0.,1.));dr=h;
  vec2 e=k+bay(k,f1)+bay(k,f2),gx=dFdx(q),gy=dFdy(q);vec3 r=textureGrad(C,ay(e),gx,gy).rgb;
  if(bl>.001){float j=h1(q*en+t);for(float i=1.;i<8.;i++)r+=textureGrad(C,ay(e-(e-c)*bl*h*(i-j)/7.),gx,gy).rgb;r/=8.;}return r;}
void main(){vec2 P=v*en,q=(P-yr.xy)/yr.zw;float ust=smoothstep(su.x,su.y,P.y),alt=smoothstep(su.z,su.w,P.y);if(ust*alt<=0.){o=vec4(ze,1.);return;}
  float da=0.,db=0.;vec3 r,a,b;vec2 qa=oa.xy+(q-oa.xy)/oa.z,qb=ob.xy+(q-ob.xy)/ob.z;
  if(u<=0.)r=vur(A,dA,qa,ka,0.,ba,fa,fb,0.,da);
  else if(sk>.5){/* sakin sahne: yakınlaşma yok, bir fotoğraf ötekine yavaşça karışır */r=mix(vur(A,dA,qa,ka,0.,ba,fa,fb,0.,da),vur(B,dB,qb,kb,0.,bb,fc,fd,0.,db),u);}
  else{float g=fb2(q*vec2(5.,6.)+3.)-.5,w=1.-u;
    /* havanın rengi varılan fotoğrafın kendisinden gelir */
    vec3 ha=mix(ze,textureLod(B,vec2(.5,.30),7.).rgb,.35)*1.03;
    /* eski sahnenin içinden geçilir: uzaklar önce erir, yakındakiler büyüyüp yanımızdan geçer. yz.x: eski sahnede gerçek yüz var; az büyür, bükülmeden bir bütün olarak erir */
    a=vur(A,dA,qa,ka,yz.x>.5?.55*pow(u,1.5):5.2*pow(u,1.55),ba,fa,fb,.20*u*(1.-yz.x),da);
    b=vur(B,dB,qb,kb,(yz.y>.5?-.10:-.24)*w*w,bb,fc,fd,0.,db);
    float o1=mix(.22,.60,smoothstep(.04,.85,da)),pa=1.-smoothstep(o1,o1+.24,u+g*.12);
    a=mix(a,ha,smoothstep(.10,.55,u)*.45*(1.-da));b=mix(ha,b,yz.x+yz.y>.5?smoothstep(.34,.80,u):smoothstep(.18+.14*(1.-db),.56+.18*(1.-db),u));
    if(yz.x>.5){a=mix(a,ha,smoothstep(.10,.46,u));pa=1.-smoothstep(.40,.50,u);}
    r=mix(b,a,pa);}
  r=mix(ze,r,ust);r=mix(ze,r,alt);r+=(h1(P+fract(t)*7.)-.5)*.014*ust*alt;o=vec4(r,1.);}`;
class YasSahne{
  constructor(c,D){this.c=c;this.D=D;this.g=GL.ac(c,{alpha:false,preserveDrawingBuffer:true});if(!this.g)this.x=c.getContext('2d');this.T=new Map;this.im=[];this.u=0;this.yn=1;this.t=0;this.o={a:[.5,.5,1],b:[.5,.5,1]};
    c.addEventListener('webglcontextlost',e=>{e.preventDefault();this.T.clear();this.P=null});c.addEventListener('webglcontextrestored',()=>this.kur())}
  kur(){const g=this.g;if(!g||this.P)return;this.P=GL.prog(g,'out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}',YasFs);this.va=g.createVertexArray()}
  /* dosyalar gerektikçe iner: ilk sahnenin dosyası sayfa açılmadan, ötekiler arkadan */
  dosya(f){return this.im[f]?.p||(this.im[f]={},this.im[f].p=GL.yuk(this.D.renk[f]).then(i=>{this.im[f].i=i}).catch(()=>{delete this.im[f]}))}
  async yukle(ad){this.kur();if(!this.dr)this.dr=await GL.yuk(this.D.derin);await this.dosya(this.D.s[ad].f);if(!this.a)this.a=ad;(async()=>{for(let f=0;f<this.D.renk.length;f++)await this.dosya(f)})()}
  var(ad){const f=this.D.s[ad].f;if(!this.im[f])this.dosya(f);return!!this.im[f]?.i&&!!this.dr}
  /* sahneyi ekran kartına koy; en çok beş sahne durur */
  al(ad){const g=this.g,s=this.D.s[ad];let T=this.T.get(ad);if(T){this.T.delete(ad);this.T.set(ad,T);return T}
    const kes=(im,x,y,w,h,mip)=>{const k=document.createElement('canvas');k.width=w;k.height=h;k.getContext('2d').drawImage(im,x*w,y*h,w,h,0,0,w,h);const d=GL.doku(g,k,mip?{mip:true}:undefined);k.width=0;return d};
    const im=this.im[s.f].i,w=im.naturalWidth/3;T=[kes(im,s.x,s.y,w,w*1.25,1),kes(this.dr,s.dx,s.dy,240,300)];this.T.set(ad,T);if(this.T.size>5)for(const[k,E]of this.T)if(k!==this.a&&k!==this.b&&k!==ad){E.forEach(d=>g.deleteTexture(d));this.T.delete(k);break}return T}
  /* od: bakışın sahnedeki yeri [x,y,yakınlık] */
  git(ad,yn,od,hemen){if(hemen){if(!this.var(ad)){this.bek=[ad,yn,od,1];return}this.a=ad;this.b=null;this.u=0;this.bek=null;this.o.a=[...od];this.h=od;return}
    if(this.b||!this.var(ad)){this.bek=[ad,yn,od];return}this.bek=null;if(ad===this.a){this.h=od;return}this.b=ad;this.yn=yn;this.u=0;this.o.b=[...od];this.hb=od}
  sakinMi(){const S=this.D.s;return!!(S[this.a]?.sakin||this.b&&S[this.b].sakin)}
  adim(dt,t){this.t=t;if(this.b){const ac=this.bek&&this.bek[0]!==this.b;this.u+=dt/(ac?.55:this.sakinMi()?2.6:1.6);if(this.u>=1){this.a=this.b;this.b=null;this.u=0;this.o.a=this.o.b;this.h=this.hb}}
    else if(this.h){const k=1-Math.exp(-dt*(this.sakinMi()?.9:2.4));for(let i=0;i<3;i++)this.o.a[i]+=(this.h[i]-this.o.a[i])*k}
    if(!this.b&&this.bek){const b=this.bek;this.bek=null;this.git(...b)}}
  ciz(W,H,yr,su,ze,sal=1){if(!this.a||!this.var(this.a))return;if(!this.g)return this.duz(W,H,yr,su,ze);const g=this.g,P=this.P;if(!P||g.isContextLost())return;const n=P.u,S=this.D.s,A=S[this.a],B=S[this.b||this.a],tb=this.al(this.b||this.a),ta=this.al(this.a),t=this.t;
    g.viewport(0,0,this.c.width,this.c.height);g.useProgram(P.p);g.bindVertexArray(this.va);
    /* yaş küçülürken aynı yolculuk geriye oynar */
    const sk=this.sakinMi(),ge=!sk&&this.b&&this.yn<0,u=this.b?(ge?1-this.u:this.u):0,e=lerp(u,u*u*(3-2*u),sk?1:.6),x=.034*Math.sin(t*.42)*sal,y=.016*Math.sin(t*.31+1)*sal,o=[0,0,0,0],X=ge?B:A,Z=ge?A:B,ox=this.o.a,oz=this.b?this.o.b:this.o.a;
    (ge?[tb,ta]:[ta,tb]).forEach((d,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,d[0]);g.activeTexture(g.TEXTURE2+i);g.bindTexture(g.TEXTURE_2D,d[1])});['A','B','dA','dB'].forEach((k,i)=>g.uniform1i(n[k],i));
    g.uniform1f(n.u,this.b?kis(e,.0011,.9995):0);g.uniform1f(n.sk,sk?1:0);g.uniform2f(n.yz,X.yuz?1:0,Z.yuz?1:0);g.uniform1f(n.t,t%400);g.uniform2f(n.en,W,H);g.uniform2f(n.ka,...X.c);g.uniform2f(n.kb,...Z.c);g.uniform2f(n.ba,x*X.p,y*X.p);g.uniform2f(n.bb,x*Z.p,y*Z.p);g.uniform3f(n.oa,...(ge?oz:ox));g.uniform3f(n.ob,...(ge?ox:oz));
    g.uniform4f(n.yr,...yr);g.uniform4f(n.su,...su);g.uniform4f(n.fa,...(X.b?.[0]||o));g.uniform4f(n.fb,...(X.b?.[1]||o));g.uniform4f(n.fc,...(Z.b?.[0]||o));g.uniform4f(n.fd,...(Z.b?.[1]||o));g.uniform3f(n.ze,...ze);g.drawArrays(g.TRIANGLES,0,3)}
  /* WebGL yoksa: aynı fotoğraflar düz, yumuşak geçişle */
  duz(W,H,yr,su,ze){const x=this.x,o=this.c.width/W,k=(ad,al,od)=>{const s=this.D.s[ad],im=this.im[s.f].i,b=im.naturalWidth/3,w=b/od[2],h=w*1.25;x.globalAlpha=al;x.drawImage(im,s.x*b+od[0]*(b-w),s.y*b*1.25+od[1]*(b*1.25-h),w,h,...yr);x.globalAlpha=1},z=a=>`rgba(${ze.map(v=>Math.round(v*255))},${a})`;x.setTransform(o,0,0,o,0,0);x.fillStyle=z(1);x.fillRect(0,0,W,H);k(this.a,1,this.o.a);if(this.b)k(this.b,this.u,this.o.b);
    for(const[a,b]of[[su[0],su[1]],[su[2],su[3]]]){const g=x.createLinearGradient(0,a,0,b);g.addColorStop(0,z(1));g.addColorStop(.5,z(.5));g.addColorStop(1,z(0));x.fillStyle=g;b>a?x.fillRect(0,0,W,b):x.fillRect(0,b,W,H-b)}}
}
/* sayfanın gövdesi (Kur listesine konur) */
const yasBolum=(id,ad,giris,not,etiket)=>[id,ad,{ek:'bel yas',html:`<div class="yo" data-tut="yan"><canvas class="ys" role="img" aria-label="${etiket}"></canvas><p class="yg">${giris}${not?`<small>${not}</small>`:''}</p><div class="yy" aria-live="polite"><p class="y1"></p><p class="y2"></p><small class="y3"></small></div><div class="yk" role="slider" tabindex="0" aria-label="Yaşın" aria-valuemin="5" aria-valuemax="99" aria-valuenow="0"></div></div><small class="et ye"></small>`}];
/* v: {id, renk:[dosya], derin, sahne:[[ad,alt yazı,{c:[x,y] bakış noktası,p:kayma gücü,b:bayrak elipsleri,yuz:1 gerçek yüz var,sakin:1 yavaş ve düz karışma}]], yas:n=>[sahne,cümle,tarih,x,y,yakınlık], bas, ilk, son, zemin:[r,g,b], ust:üstteki boşluk} */
function YasKur(v){const K=$('#'+v.id),q=s=>$(s,K),LV={};v.sahne.forEach(([a,et,o],i)=>LV[a]={f:i/6|0,x:i%3,y:(i%6)/3|0,dx:i%5,dy:i/5|0,c:[.5,.45],p:1,et,...o});
 const tv=q('.ys'),Sh=new YasSahne(tv,{renk:v.renk,derin:v.derin,s:LV}),kad=q('.yk'),yz=q('.yy'),gir=q('.yg'),EN=v.ilk??5,EB=v.son??99,ZE=v.zemin.map(a=>a/255);kad.setAttribute('aria-valuemin',EN);kad.setAttribute('aria-valuemax',EB);
 const NB=Array.from({length:9},()=>{const b=document.createElement('b');b.setAttribute('aria-hidden','true');kad.append(b);return b}),saat=()=>performance.now()/1000%600;let M=null;
 const O={v:v.bas,h:v.bas,n:v.bas,ys:v.bas,son:0,ac:0,dok:0,olcek:2,sy:0,to:0,alt:0,oy:0,Sh,
  /* sayıları diz: ortadaki büyük, yandakiler küçük */
  sayi(don){const W=M?M.W:393,by=don?parseFloat(getComputedStyle(NB[0]).fontSize):0,A=W*.275,C=W*.15,m=Math.round(this.v);NB.forEach((b,i)=>{const n=m+i-4,d=n-this.v-(this.it||0),a=Math.abs(d),g=n>=EN&&n<=EB&&a<2.5;b.style.visibility=g?'visible':'hidden';if(!g)return;dal(b,String(n));const k=Math.min(a,1),x=Math.sign(d)*(k*A+Math.max(a-1,0)*C),s=lerp(1,.40,k)*(1-Math.max(a-1,0)*.10);b.style.fontSize=don?by*s+'px':'';b.style.transform=`translateX(${x.toFixed(1)}px)`+(don?'':` scale(${s.toFixed(3)})`);b.style.opacity=(a<1?lerp(1,.62,a):Math.max(0,.62-(a-1)*.22-Math.max(0,a-2)*.8)).toFixed(2);b.classList.toggle('o',a<.5)})},
  yaz(n,hemen){const y=v.yas(n),k=()=>{dal(q('.y1'),`Sen ${n} yaşındasın.`);dal(q('.y2'),y[1]);dal(q('.y3'),y[2]||'');q('.y3').hidden=!y[2];q('.ye').innerHTML=LV[y[0]].et;yz.classList.remove('git');this.olc()};kad.setAttribute('aria-valuenow',n);kad.setAttribute('aria-valuetext',`${n} yaş. ${y[1]}`);clearTimeout(this.zm);if(hemen||sakin)k();else{yz.classList.add('git');this.zm=setTimeout(k,170)}},
  /* sayfa resmi çekilmeden önce çağrılır: büyütme yerine gerçek yazı boyu kullanılır */
  don(){NB.forEach(b=>b.style.fontSize='');this.sayi(1)},
  olc(){if(!M)return;this.hAlt=yz.getBoundingClientRect().top-M.K.getBoundingClientRect().top;if(!this.alt)this.alt=this.hAlt},
  sec(n,hemen){if(n===this.ys&&!hemen)return;const y=v.yas(n),yn=n>=this.ys?1:-1;this.ys=n;this.yaz(n,hemen);Sh.git(y[0],yn,[y[3]??.5,y[4]??.5,y[5]??1],hemen||sakin);if(!hemen){this.oy=1;gir.style.opacity=0;if(!sakin&&y[0]!==Sh.a&&!LV[y[0]].sakin&&!LV[Sh.a]?.sakin)Ses.vur(320,.5,.05,1.2,'bandpass',0,yn>0?900:140)}},
  git(n){this.h=kis(Math.round(n),EN,EB)},
  /* girişte fotoğrafın bakış noktası (yüz) giriş yazısı ile alttaki yazının ortasına oturur; dokununca fotoğraf tepeye kadar açılır */
  yer(){const W=M.W,ac=sakin?this.oy:this.ac,B=this.alt,w=Math.max(W*1.10,(B+64)*.8),h=w*1.25,u0=gir.offsetTop+gir.offsetHeight-6,bos=Math.max(40,B-u0),s=LV[Sh.a||v.yas(this.ys)[0]],o=Sh.o.a,fy=o[1]+(s.c[1]-o[1])*o[2],y0=Math.min(u0+6,u0+bos*.42-fy*h),ust=lerp(u0,0,ac);
   return[[-(w-W)/2,lerp(y0,-6,ac),w,h],[lerp(ust,-70,ac),lerp(ust+Math.min(70,bos*.30),-20,ac),B+4,B-lerp(Math.min(v.sis??70,bos*.36),v.sis??70,ac)]]},
  adim(dt,z=0){/* dokunulmadıysa sayılar bir kez hafifçe oynar: yana çekilir */const r=(z-1.6)/1.5;this.it=!this.oy&&!this.dok&&!sakin&&r>0&&r<1?Math.sin(r*6.283)*.30*Math.sin(r*3.1416):0;if(!this.dok){const e=this.h-this.v;this.v+=Math.abs(e)<.002?e:e*(1-Math.exp(-dt*(sakin?60:8.5)))}
    const n=kis(Math.round(this.v),EN,EB);if(n!==this.n){this.n=n;this.son=0;Ses.vur(1900+n*12,5,.05,.035)}else this.son+=dt;
    /* sayı durunca ya da yavaşlayınca sahne değişir */if(n!==this.ys&&this.son>(this.dok?.16:.07))this.sec(n);
    this.ac+=((this.oy?1:0)-this.ac)*(1-Math.exp(-dt*3));this.alt+=((this.hAlt||this.alt)-this.alt)*(1-Math.exp(-dt*7));this.sayi()},
  ciz(){if(!M)return;const[y,s]=this.yer();Sh.ciz(M.W,M.H,y,s,ZE,sakin?0:1)},
  boyut(){if(!M)return;tuval(tv,M,this.olcek);this.olc();this.alt=this.hAlt;this.sayi();this.ciz()},
  motor(m){M=m;this.boyut()}};
 /* yana çekme, savurma ve dokunma */
 {const e=q('.yo');let p=null;e.addEventListener('pointerdown',r=>{if(!r.isPrimary)return;p={x:r.clientX,y:r.clientY,v:O.v,X:r.clientX,T:r.timeStamp,hz:0,o:0}});
  addEventListener('pointermove',r=>{if(!p||!r.isPrimary)return;const x=r.clientX-p.x,y=r.clientY-p.y;if(!p.o){if(Math.abs(x)<7&&Math.abs(y)<7)return;if(Math.abs(y)>Math.abs(x)*1.2){p=null;return}p.o=1;O.dok=1;p.x=r.clientX;p.v=O.v;return}
   const d=r.timeStamp-p.T;if(d>0){p.hz=lerp(p.hz,(r.clientX-p.X)/d,.5);p.X=r.clientX;p.T=r.timeStamp}O.v=kis(p.v-(r.clientX-p.x)/(M.W*.135),EN-.3,EB+.3)});
  const bit=r=>{if(!p||!r.isPrimary)return;const s=p;p=null;if(s.o){O.dok=0;const h=r.timeStamp-s.T<90?s.hz:0;O.git(O.v-h*240/(M.W*.135));return}if(r.type!=='pointerup')return;const k=M.K.getBoundingClientRect(),x=r.clientX-k.left-M.W/2,a=Math.abs(x)/M.W;if(r.clientY-k.top>M.H-58||a<.10)return;O.git(Math.round(O.h)+Math.sign(x)*(r.target.closest('.yk')?(a>.38?2:1):1))};
  addEventListener('pointerup',bit);addEventListener('pointercancel',bit)}
 kad.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1,PageUp:10,PageDown:-10}[e.key];if(d){e.preventDefault();e.stopPropagation();O.git(O.h+d)}});
 /* motorun sayfa işleyicisi */
 O.sn={oyun:1,async yukle(){await Sh.yukle(v.yas(O.ys)[0]).catch(()=>{});O.boyut()},gir(){O.oy=0;O.ac=0;O.dok=0;O.h=O.v=O.n=v.bas;O.son=0;gir.style.opacity=1;O.sec(v.bas,1);O.boyut()},boyut(){O.boyut()},
  her(z,dt){dt=Math.min(dt,.1);O.adim(dt,z);Sh.adim(sakin?0:dt,sakin?1.2:saat());O.ciz();if(dt>0&&z>.8&&!sakin&&Sh.g){O.sy++;O.to+=dt;if(O.sy>=40){const r=O.to/O.sy;O.sy=O.to=0;if(r>.027&&O.olcek>.9){O.olcek*=.8;tuval(tv,M,O.olcek)}}}}};
 return O}
