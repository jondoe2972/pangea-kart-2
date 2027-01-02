/* yol.js: parmakla gezilen uydu küresi (sayfa türü "yol"). Kendi kendine ilerlemez; çubukla, küreyle ya da düğmelerle gezilir.
   Bozulmaması gereken üç kural (1 Ocak 2027, "sarsılıyor, akıntı kopuyor ve kayıyor" düzeltmesi):
   1. Kamera iki durak arasında tek yumuşak dönüş yapar, çizilen yolun zikzağını izlemez. Süre, dönüşün büyüklüğüne göre değişir.
   2. Küre, akıntı, kuşlar ve işaretler aynı karede aynı kamerayla çizilir. Ayrı döngü olursa akıntı küreden bir kare geri kalır, kayar.
   3. Akıntının izi yerinde durur, parçacık onun üstünden geçer. Doğarken, sönerken, ufukta ve yolun ucunda yumuşar; hiçbir çizgi birden kesilmez. */
$$('section.yol').forEach(z=>{
 const D=JSON.parse(z.dataset.yol),fig=$('figure',z),c1=$('.kure',z),c2=$('.cizgi',z),x2=c2.getContext('2d'),T=$$('.yigin>*',z),B=$$('.bal',z),ray=$('.ray',z),bas=$('b',ray),IZ=$('u',ray),ger=$('.ger',z),ile=$('.ile',z);
 const N=D.d.length,no=L.indexOf(z),r=Math.PI/180,YER=D.kip==='yer',A=D.akis,KUS=A&&A.tur==='kus',az=matchMedia('(prefers-reduced-motion:reduce)');
 /* ---- vektör ve dönüş ---- */
 const vek=a=>{const p=a[0]*r,l=a[1]*r;return[Math.cos(p)*Math.sin(l),Math.sin(p),Math.cos(p)*Math.cos(l)]},nk=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cp=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],bir=v=>{const l=Math.hypot(v[0],v[1],v[2])||1;return[v[0]/l,v[1]/l,v[2]/l]},ara=(a,b)=>Math.acos(sin(-1,1,nk(a,b)));
 const kay=(a,b,t)=>{const w=ara(a,b);if(w<1e-6)return a;const s=Math.sin(w),p=Math.sin((1-t)*w)/s,q=Math.sin(t*w)/s;return[a[0]*p+b[0]*q,a[1]*p+b[1]*q,a[2]*p+b[2]*q]};
 /* yön: dördey [x,y,z,w]; matrisin satırları sağ, yukarı, öne */
 const dort=(S,Y,O)=>{const t=S[0]+Y[1]+O[2];if(t>0){const s=Math.sqrt(t+1)*2;return[(O[1]-Y[2])/s,(S[2]-O[0])/s,(Y[0]-S[1])/s,s/4]}if(S[0]>Y[1]&&S[0]>O[2]){const s=Math.sqrt(1+S[0]-Y[1]-O[2])*2;return[s/4,(S[1]+Y[0])/s,(S[2]+O[0])/s,(O[1]-Y[2])/s]}if(Y[1]>O[2]){const s=Math.sqrt(1+Y[1]-S[0]-O[2])*2;return[(S[1]+Y[0])/s,s/4,(Y[2]+O[1])/s,(S[2]-O[0])/s]}const s=Math.sqrt(1+O[2]-S[0]-Y[1])*2;return[(S[2]+O[0])/s,(Y[2]+O[1])/s,s/4,(Y[0]-S[1])/s]};
 const mat=([x,y,z,w])=>[[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]];
 const acd=(a,b)=>2*Math.acos(Math.min(1,Math.abs(a[0]*b[0]+a[1]*b[1]+a[2]*b[2]+a[3]*b[3]))),dkay=(a,b,t)=>{let d=a[0]*b[0]+a[1]*b[1]+a[2]*b[2]+a[3]*b[3],g=1,p=1-t,q=t;if(d<0){d=-d;g=-1}if(d<.99995){const w=Math.acos(d),s=Math.sin(w);p=Math.sin((1-t)*w)/s;q=Math.sin(t*w)/s}q*=g;const v=[a[0]*p+b[0]*q,a[1]*p+b[1]*q,a[2]*p+b[2]*q,a[3]*p+b[3]*q],l=Math.hypot(...v);return v.map(x=>x/l)};
 const kuzey=m=>{const s=Math.abs(m[1])>.99999?[1,0,0]:bir(cp([0,1,0],m));return dort(s,cp(m,s),m)};
 /* ---- çizilen yol (kip "yer" ise çizgi yoktur) ---- */
 const P=D.p.map(vek),Q=[P[0]],U=[0],DUR=[];let boy=0;if(D.d[0]===0)DUR[0]=0;
 P.forEach((a,i)=>{if(!i)return;const b=P[i-1],w=ara(b,a),n=Math.max(1,Math.ceil(w/r/1.2));for(let k=1;k<=n;k++){Q.push(kay(b,a,k/n));U.push(boy+w*k/n)}boy+=w;const d=D.d.indexOf(i);if(d>=0)DUR[d]=boy});
 const yerde=l=>{let a=0,b=U.length-1;while(a<b-1){const m=a+b>>1;U[m]<=l?a=m:b=m}return kay(Q[a],Q[b],U[b]>U[a]?sin(0,1,(l-U[a])/(U[b]-U[a])):0)};
 /* ---- kamera ---- */
 const DV=D.d.map(i=>P[i]),AN=[],AR=[],AC=[],K=48;/* AN: durakların yönü, AR: yollu kartta ara yönler, AC: iki durağın arası */
 if(YER){DV.forEach((v,i)=>{const m=D.bak?kay(v,vek(D.bak),D.bak[2]):v;let q=kuzey(m);
   if(i&&!D.bak&&Math.abs(m[1])>.966){/* kutba yakın durakta kuzeyi yukarı almak küreyi fırıldak gibi döndürür; yön öncekinden taşınır */const[S,Y,O]=mat(AN[i-1]),w=ara(O,m),k=bir(cp(O,m)),c=Math.cos(w),s=Math.sin(w),d=v=>{const x=cp(k,v),e=nk(k,v)*(1-c);return[0,1,2].map(j=>v[j]*c+x[j]*s+k[j]*e)};if(w>1e-5)q=dort(d(S),d(Y),m)}AN.push(q)});
  for(let i=0;i<N-1;i++)AC.push(ara(DV[i],DV[i+1]))}
 else for(let i=0;i<N-1;i++){let m=0;const S=[0,.25,.5,.75,1].map(f=>yerde(DUR[i]+(DUR[i+1]-DUR[i])*f));for(const a of S)for(const b of S)m=Math.max(m,ara(a,b));AC.push(m);
   /* kamera çizginin yumuşatılmış hâlini izler, uçları duraklara oturur; adımlar eşitlenir ki hızı değişmesin */
   let c=[],o=null;for(let k=0;k<=K;k++){const v=yerde(DUR[i]+(DUR[i+1]-DUR[i])*k/K);let lo=Math.atan2(v[0],v[2]);if(o!==null)lo+=TAU*Math.round((o-lo)/TAU);o=lo;c.push([lo,Math.asin(sin(-1,1,v[1]))])}
   for(let t=0;t<170;t++)c=c.map((a,k)=>k&&k<K?[a[0]*.5+(c[k-1][0]+c[k+1][0])*.25,a[1]*.5+(c[k-1][1]+c[k+1][1])*.25]:a);
   const V=c.map(([lo,la])=>[Math.cos(la)*Math.sin(lo),Math.sin(la),Math.cos(la)*Math.cos(lo)]),G=[0];for(let k=1;k<=K;k++)G.push(G[k-1]+ara(V[k-1],V[k])+1e-7);
   const E=[];for(let k=0,j=0;k<=K;k++){const h=G[K]*k/K;while(j<K-1&&G[j+1]<h)j++;const f=sin(0,1,(h-G[j])/(G[j+1]-G[j]));E.push({q:kuzey(bir(kay(V[j],V[j+1],f))),l:DUR[i]+(DUR[i+1]-DUR[i])*(j+f)/K})}E.b=G[K];AR.push(E)}
 let W=0,H=0,gl=null,pr=null,hazir=0;
 const sig=a=>sin(W*.47,Math.max(W*.47,D.azami),.6*Math.min(W,H)/(2*Math.sin(Math.min(a,2.6)/2)));
 const yari=u=>{if(N<2)return sig(.2);const i=sin(0,N-2,Math.floor(u)),f=u-i,g=i=>sig(Math.min(AC[Math.max(0,i-1)],AC[Math.min(N-2,i)])),lg=Math.log,w=Math.sin(Math.PI*sin(0,1,f))**1.3;return Math.exp((1-w)*(lg(g(i))*(1-yum(f))+lg(g(i+1))*yum(f))+w*lg(Math.min(sig(AC[i]),g(i),g(i+1))))};
 const ara_=u=>{const i=Math.max(0,Math.min(N-2,Math.floor(u)));return[i,u-i]},yon=u=>{const[i,f]=ara_(u);if(N<2)return kuzey(DV[0]);if(YER)return dkay(AN[i],AN[i+1],f);const k=sin(0,K-1e-6,f*K),j=Math.floor(k);return dkay(AR[i][j].q,AR[i][j+1].q,k-j)},yolda=u=>{if(YER||N<2)return 0;const[i,f]=ara_(u),k=sin(0,K-1e-6,f*K),j=Math.floor(k);return AR[i][j].l+(AR[i][j+1].l-AR[i][j].l)*(k-j)};
 /* hareket: u yolun neresindeyiz, hed nereye gidiyoruz. Düğme ve bırakma beşinci dereceden eğri (kalkış ve duruş sıfır ivmeli), parmak altında kritik sönümlü yay */
 let u=0,v=0,iv=0,hed=0,tut=0,tw=null,Qc=null,Rc=0,ks=0,SR=[],don=0,onc=0,eski=0;
 const sureler=()=>{SR=AC.map((_,i)=>{const aci=YER?acd(AN[i],AN[i+1]):AR[i].b,R=yari(i+.5);return sin(.8,2.4,.5+.6*aci*R/(W/2)+.35*Math.abs(Math.log(yari(i)/yari(i+1))))})};
 const gitsin=()=>{const d=hed-u;if(Math.abs(d)<1e-5&&Math.abs(v)<1e-4){u=hed;v=iv=0;tw=null;return}let t=0;const a=Math.min(u,hed),b=Math.max(u,hed);for(let i=0;i<N-1;i++)t+=SR[i]*Math.sqrt(Math.max(0,Math.min(b,i+1)-Math.max(a,i)));t=sin(.35,3.2,t);if(v*d>0)t=Math.min(t,Math.max(.3,2.1*d/v));
  tw={t:0,T:t,c:[u,v,iv/2,(20*d-12*v*t-3*iv*t*t)/(2*t**3),(-30*d+16*v*t+3*iv*t*t)/(2*t**4),(12*d-6*v*t-iv*t*t)/(2*t**5)]}};
 const yuru=dt=>{if(tw){tw.t+=dt;const t=tw.t,c=tw.c;if(t>=tw.T){u=hed;v=iv=0;tw=null}else{u=c[0]+t*(c[1]+t*(c[2]+t*(c[3]+t*(c[4]+t*c[5]))));v=c[1]+t*(2*c[2]+t*(3*c[3]+t*(4*c[4]+t*5*c[5])));iv=2*c[2]+t*(6*c[3]+t*(12*c[4]+t*20*c[5]))}}
  else if(tut&&dt>0){const w=15,x=u-hed,k=v+w*x,e=Math.exp(-w*dt),m=2.3/SR[ara_(u)[0]];let y=hed+(x+k*dt)*e,h=(v-w*k*dt)*e;if(Math.abs(y-u)>m*dt){y=u+Math.sign(y-u)*m*dt;h=Math.sign(y-u)*m}u=y;v=h;iv=0}
  u=sin(0,N-1,u);const q=yon(u),R=yari(u),a=dt>0?1-Math.exp(-dt/.06):0;Qc=dkay(Qc,q,a);Rc*=Math.pow(R/Rc,a);ks+=((tut===2?hed:u)-ks)*(1-Math.exp(-dt*22));
  if(!tw&&!tut&&acd(Qc,q)*R<.02&&Math.abs(Rc/R-1)<5e-5&&Math.abs(ks-u)<1e-3){Qc=q;Rc=R;ks=u;return 0}return 1};
 const akar=()=>A&&!az.matches&&!document.hidden&&hazir&&Math.abs(KB.p-no)<.06;
 const kare=t=>{const dt=sin(0,.036,(t-onc)/1e3);onc=t;const h=Qc?yuru(dt):0,a=akar();if(a)AK.ilerle(dt);ciz(h||eski||!a);eski=h;if(h||a)requestAnimationFrame(kare);else don=0},cal=()=>{if(!don&&W){don=1;onc=performance.now();requestAnimationFrame(kare)}};
 /* ---- küre (WebGL) ---- */
 let PK_=null,PA=null,ub,fb,ib;
 function glKur(){const o={alpha:true,premultipliedAlpha:true,antialias:false};gl=c1.getContext('webgl2',o);const iki=!!gl;if(!gl)gl=c1.getContext('webgl',o);if(!gl){pr=1;return}
  const kur=(V,F,G)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,V],[gl.FRAGMENT_SHADER,F]]){const h=gl.createShader(t),v=t===gl.VERTEX_SHADER;gl.shaderSource(h,(iki?'#version 300 es\n':'')+'precision highp float;\n'+(iki?v?'#define GIR in\n#define ARA out\n':'#define ARA in\nout vec4 SON;\n#define DOKU(t,u,x,y) textureGrad(t,u,x,y)\n#define TX(a) dFdx(a)\n#define TY(a) dFdy(a)\n':v?'#define GIR attribute\n#define ARA varying\n':'#define ARA varying\n#define SON gl_FragColor\n#define DOKU(t,u,x,y) texture2D(t,u)\n#define TX(a) ((a)*0.)\n#define TY(a) ((a)*0.)\n')+s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS)&&!gl.isContextLost())console.error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}G.forEach((a,i)=>gl.bindAttribLocation(p,i,a));gl.linkProgram(p);const Y={};return{p,u:a=>a in Y?Y[a]:Y[a]=gl.getUniformLocation(p,a)}};
  PK_=kur('GIR vec2 a;void main(){gl_Position=vec4(a,0.,1.);}',`uniform vec2 c;uniform vec3 sg,yk,on;uniform float s,boya,var1;uniform sampler2D t0,t1;uniform vec4 b;uniform vec3 kara,su,hale;
void main(){vec2 p=(gl_FragCoord.xy-c)/s;float d=dot(p,p),e=sqrt(d),h=exp(-max(0.,e-1.)*15.)*.55;vec3 n=vec3(p,sqrt(max(0.,1.-d))),q=n.x*sg+n.y*yk+n.z*on,qx=TX(q),qy=TY(q);if(e>1.+1./s){SON=vec4(hale*h,h);return;}
float j=max(length(q.xz),.004),la=atan(q.y,j),lo=atan(q.x,q.z);vec2 gx=vec2((q.z*qx.x-q.x*qx.z)/(j*j),qx.y/j)*.8,gy=vec2((q.z*qy.x-q.x*qy.z)/(j*j),qy.y/j)*.8,o=vec2(.15915494,-.31830989);
vec3 a=DOKU(t0,vec2(lo*o.x+.5,la*o.y+.5),gx*o,gy*o).rgb;
if(var1>.5){vec2 f=vec2(b.z-b.x,b.y-b.w),g=vec2(mod(lo-b.x,6.2831853),la-b.w)/f,k=smoothstep(vec2(0.),vec2(.05),g)*smoothstep(vec2(0.),vec2(.05),1.-g);if(g.x<1.&&g.y>0.&&g.y<1.)a=mix(a,DOKU(t1,g,gx/f,gy/f).rgb,k.x*k.y);}
float l=dot(a,vec3(.3,.55,.15)),dz=smoothstep(.0,.1,a.b-a.r-.02);
vec3 x=pow(a,vec3(.74))*1.12;x=mix(vec3(dot(x,vec3(.3,.55,.15))),x,1.18);
vec3 y=mix(kara*(.62+l*1.05),su*(.82+l*1.5),dz);x=mix(x,y,boya);
x*=mix(.5,1.,sqrt(n.z));x+=hale*pow(1.-n.z,3.2)*.55;SON=mix(vec4(hale*h,h),vec4(x,1.),clamp((1.-e)*s+.5,0.,1.));}`,['a']);
  /* akış: her parçacığın ömrü boyunca izleyeceği iz ekran kartında hazır durur; her karede yalnız saat ve kamera gider. k.z: başa uzaklık (0 baş, 1 kuyruk ucu). Su karanın üstüne taşmaz, denizi küre resminden tanır */
  if(A&&!KUS)PA=kur(`GIR vec3 p;GIR vec3 t;GIR vec4 a;GIR vec4 b;ARA vec4 k;ARA float m;ARA vec3 w;uniform vec3 sg,yk,on;uniform vec2 c,boy;uniform float R,zam,kal,pay,tip;
void main(){vec2 e=c+R*vec2(dot(sg,p),dot(yk,p));float uf=smoothstep(.02,.22,dot(on,p));w=p;m=a.x/b.w;
if(tip>.5)k=vec4(a.y,1.,0.,a.z*uf);else{vec2 d=vec2(dot(sg,t),dot(yk,t));d/=max(length(d),.0001);float yas=fract(zam/b.y+b.z)*b.y,x=(b.x*yas-a.x)/b.w,h=kal*a.w,g=(h+pay)*step(-.3,x)*step(x,1.3);e+=vec2(-d.y,d.x)*a.y*g;k=vec4(a.y*g,h,x,a.z*uf*smoothstep(0.,.9,yas)*smoothstep(0.,1.1,b.y-yas));}
gl_Position=vec4(e/boy*2.-1.,0.,1.);}`,`ARA vec4 k;ARA float m;ARA vec3 w;uniform vec3 rk,ky;uniform float tip,gol,pay,dz,kat;uniform sampler2D t0;
void main(){float y=abs(k.x),x=k.z,a=k.w*kat;if(tip<.5){if(x<0.||x>1.)discard;a*=smoothstep(0.,.07,x)*pow(1.-x,1.2)*smoothstep(0.,.3,m);}
if(dz>.5){vec3 q=normalize(w),t=DOKU(t0,vec2(atan(q.x,q.z)*.15915494+.5,.5-atan(q.y,length(q.xz))*.31830989),vec2(.0004),vec2(.0004)).rgb;a*=smoothstep(.01,.1,t.b-t.r);}
if(tip>.5){float g=1.-min(1.,y*y);a*=g*g;SON=vec4(rk*a,a);return;}
float h=k.y*min(.5+x*7.,1.-.7*x),c=clamp(h-y+.5,0.,1.)*a,g=(1.-smoothstep(h*.4,h+pay,y))*a*gol;SON=vec4(rk*c+ky*g*(1.-c),c+g*(1.-c));}`,['p','t','a','b']);
  pr=PK_.p;gl.useProgram(pr);ub=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,ub);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  const f=PK_.u;gl.uniform1i(f('t0'),0);gl.uniform1i(f('t1'),1);gl.uniform1f(f('boya'),D.boya||0);gl.uniform3fv(f('kara'),ren(D.kara||'#c9b58a'));gl.uniform3fv(f('su'),ren(D.su||'#12324a'));gl.uniform3fv(f('hale'),ren(D.hale||'#8fc7ff'));gl.uniform1f(f('var1'),0);if(D.b)gl.uniform4f(f('b'),D.b[1]*r,D.b[0]*r,D.b[3]*r,D.b[2]*r);
  if(PA){gl.useProgram(PA.p);const g=PA.u;gl.uniform1i(g('t0'),0);gl.uniform1f(g('dz'),A.tur==='su'?1:0);gl.uniform1f(g('gol'),A.golge??.3);gl.uniform3fv(g('ky'),ren(A.koyu||'#04233a'));fb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,fb);gl.bufferData(gl.ARRAY_BUFFER,AK.VB,gl.STATIC_DRAW);ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,AK.IX,gl.STATIC_DRAW)}
  gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);const an=gl.getExtension('EXT_texture_filter_anisotropic');
  /* resim önce çözülür, sayfa geçişi bitince karta yüklenir ki kaydırma takılmasın */
  const dok=(i,s,son)=>{const e=new Image,yukle=()=>{if(Math.abs(KB.p-Math.round(KB.p))>.02&&++e.n<25)return setTimeout(yukle,50);gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,e);if(iki){gl.generateMipmap(gl.TEXTURE_2D);if(an)gl.texParameterf(gl.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,4)}for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,iki?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,iki&&!i?gl.REPEAT:gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);son();ciz(1);if(akar())cal()};e.n=0;e.onload=()=>e.decode?e.decode().then(yukle,yukle):yukle();e.onerror=()=>console.error('küre dokusu yok',s);e.src=s};
  dok(0,'dunya.avif',()=>hazir=1);if(D.bolge){const b=D.bolge,g=s=>dok(1,s,()=>{gl.useProgram(PK_.p);gl.uniform1f(PK_.u('var1'),1)});if(b[0]!=='@')g(b);else if(window.PK)g(PK[b.slice(1)]);else addEventListener('pakgel',()=>g(PK[b.slice(1)]),{once:true})}}
 const ren=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255);
 c1.addEventListener('webglcontextlost',e=>{e.preventDefault();hazir=0});c1.addEventListener('webglcontextrestored',()=>{PK_=PA=null;glKur()});
 /* ---- akış: rüzgâr, su ya da kuşlar gerçek yolunda ---- */
 const AK=A&&(()=>{const EN=(A.en||6)*r,HZ=(A.hiz||5)*r,UZ=(A.iz||8)*r,SU=A.tur==='su',say=A.sayi||(KUS?22:180),KP=!!A.kapali,[M1,M2]=A.dalga||(SU?[.2,.1]:KUS?[0,0]:[.09,.015]);
  let tk=A.tohum||7;const ras=()=>(tk=tk*16807%2147483647)/2147483647,n=[0,0,0];
  const YL=A.yollar.map((y,no_)=>{y=y.slice();if(KP&&y.length>3&&ara(vek(y[0]),vek(y.at(-1)))<.06)y.pop();const P=y.map(vek),G=y.map(a=>a[2]||1),m=P.length,al=(X,i)=>KP?X[(i%m+m)%m]:X[sin(0,m-1,i)],q=[],w=[];
   /* noktalardan geçen yumuşak eğri, sonra eşit adımlara bölünür (hız her yerde aynı kalsın) */
   for(let i=0;i<(KP?m:m-1);i++){const[a,b,c,d]=[-1,0,1,2].map(j=>al(P,i+j)),e=al(G,i),f=al(G,i+1);for(let t=0;t<1;t+=1/16){const t2=t*t,t3=t2*t;q.push(bir([0,1,2].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t2+(3*b[j]-a[j]-3*c[j]+d[j])*t3))));w.push(e+(f-e)*yum(t))}}
   q.push(KP?q[0]:P[m-1]);w.push(KP?w[0]:G[m-1]);const S=[0];for(let i=1;i<q.length;i++)S.push(S[i-1]+ara(q[i-1],q[i]));
   const b=S.at(-1),M=Math.max(4,Math.ceil(b/(.8*r))),C=new Float32Array((M+1)*3),NN=new Float32Array((M+1)*3),GW=new Float32Array(M+1),X=[];for(let i=0,j=0;i<=M;i++){const h=b*i/M;while(j<S.length-2&&S[j+1]<h)j++;const f=sin(0,1,(h-S[j])/(S[j+1]-S[j]||1)),v=bir(kay(q[j],q[j+1],f));X.push(v);C.set(v,i*3);GW[i]=w[j]+(w[j+1]-w[j])*f}
   let Y=X.map((v,i)=>{const a=KP?X[(i-1+M)%M]:X[Math.max(0,i-1)],c=KP?X[(i+1)%M]:X[Math.min(M,i+1)];return bir(cp(v,[c[0]-a[0],c[1]-a[1],c[2]-a[2]]))});for(let t=0;t<4;t++)Y=Y.map((v,i)=>{const a=KP?Y[(i-1+M)%M]:Y[Math.max(0,i-1)],c=KP?Y[(i+1)%M]:Y[Math.min(M,i+1)];return bir([0,1,2].map(j=>a[j]+2*v[j]+c[j]))});Y.forEach((v,i)=>NN.set(v,i*3));
   let KV=X.map((v,i)=>{const a=KP?X[(i-1+M)%M]:X[Math.max(0,i-1)],c=KP?X[(i+1)%M]:X[Math.min(M,i+1)];return i&&i<M||KP?nk(Y[i],[a[0]+c[0]-2*v[0],a[1]+c[1]-2*v[1],a[2]+c[2]-2*v[2]])/(b/M)**2:0});for(let t=0;t<10;t++)KV=KV.map((v,i)=>((KP?KV[(i-1+M)%M]:KV[Math.max(0,i-1)])+2*v+(KP?KV[(i+1)%M]:KV[Math.min(M,i+1)]))/4);/* yolun kıvrımı: dönemecin iç tarafında çizgiler merkeze sıkışıp kırılmasın diye kayma kısılır */
   const tam=k=>KP?TAU*Math.max(1,Math.round(b*k/TAU))/b:k;/* kapalı halkada dalga da tam tur atar, ek yeri görünmez */
   return{b,M,C,NN,GW,KV,k1:tam(SU?10:6),k2:tam(SU?23:15),f:no_*2.1,ag:b*(w.reduce((a,x)=>a+x,0)/w.length)}}),TOP=YL.reduce((a,y)=>a+y.ag,0);
  const nok=(y,l,o)=>{let f=l/y.b*y.M;f=KP?(f%y.M+y.M)%y.M:sin(0,y.M-1e-4,f);const i=f|0,t=f-i,a=i*3,b=a+3,C=y.C,E=y.NN,k0=(y.GW[i]+(y.GW[i+1]-y.GW[i])*t)*EN*(o+(M1?M1*Math.sin(l*y.k1+o*1.3+y.f)+M2*Math.sin(l*y.k2-o*2.1+y.f*2):0)),kv=k0*(y.KV[i]+(y.KV[i+1]-y.KV[i])*t),k=kv>0?k0/(1+1.8*kv):k0,x=C[a]+(C[b]-C[a])*t+(E[a]+(E[b]-E[a])*t)*k,e=C[a+1]+(C[b+1]-C[a+1])*t+(E[a+1]+(E[b+1]-E[a+1])*t)*k,g=C[a+2]+(C[b+2]-C[a+2])*t+(E[a+2]+(E[b+2]-E[a+2])*t)*k,h=1/Math.sqrt(x*x+e*e+g*g);n[0]=x*h;n[1]=e*h;n[2]=g*h};
  const uc=(y,l)=>KP?1:yum(sin(0,1,l/(y.b*.1)))*yum(sin(0,1,(y.b-l)/(y.b*.14))),ufuk=a=>yum(sin(0,1,(a-.02)/.2));
  const sec=h=>{h*=TOP;let j=0;while(j<YL.length-1&&h>YL[j].ag){h-=YL[j].ag;j++}return[YL[j],h/YL[j].ag]},yan=t=>{t=t*2-1;return Math.sign(t)*Math.pow(Math.abs(t),1.12)*.96};
  let zam=0;
  if(KUS){/* ---- kuşlar: kanat kareleri bir kez çizilir, sonra resim gibi basılır ---- */
   const LY=A.leylek,KF=32,CZ=96,KR=[0,1].map(g=>{const c=document.createElement('canvas');c.width=CZ*8;c.height=CZ*4;const x=c.getContext('2d');for(let i=0;i<KF;i++){x.setTransform(3,0,0,3,(i%8+.5)*CZ,((i>>3)+.5)*CZ);kusCiz(x,LY?i/(KF-1)*.55:.8*Math.sin(i/KF*TAU),g)}return c}),
   PR=Array.from({length:say},(_,i)=>{const[y,f]=sec(((i+1)*.6180339887+.13)%1),o=yan(((i+1)*.7548776662+.31)%1);return{y,s:f*y.b,o,h:(1.12-.5*o*o)*(.86+.28*ras()),f:ras()*TAU,b:.75+.5*ras()}});
   if(LY){/* leylek dağınık küçük sürülerle göçer: her sürüde üst üste binmeyen yerler */const SS=A.suru||6,YR=[[0,0],[-2.4,.55],[-3,-.5],[-5.4,.1],[-6,.95],[-7.6,-.75],[-9,.3]];PR.forEach((p,i)=>{const j=i%SS,k=YR[Math.floor(i/SS)%YR.length],y=YL[0];p.y=y;p.s=((j+.35+.3*rast(j+3))/SS*y.b+(k[0]+ras()*.7)*r+y.b)%y.b;p.o=(rast(j+11)-.5)*.5+k[1]*.7+(ras()-.5)*.2;p.h=1+.012*ras()})}
   return{ilerle(dt){zam+=dt;for(const p of PR){p.s+=HZ*p.h*dt;if(p.s>p.y.b)p.s-=p.y.b}},
    kus(g,S,Y,O,R,cx,cy,q){const bo=(A.boy||1)*sin(.66,1.15,Math.sqrt(R/yari(0)))*q;for(const p of PR){const o=p.o+Math.sin(zam*.45+p.f)*.12,a=uc(p.y,p.s),ad=.01,l0=sin(0,p.y.b-ad,p.s-ad/2);if(a<.02)continue;nok(p.y,l0,o);const h=a*ufuk(nk(O,n)-.04);if(h<.02)continue;const x0=cx+R*nk(S,n),y0=cy-R*nk(Y,n);nok(p.y,l0+ad,o);const x1=cx+R*nk(S,n),y1=cy-R*nk(Y,n),l=Math.hypot(x1-x0,y1-y0)||1,k=bo*p.b,co=(x1-x0)/l*k,si=(y1-y0)/l*k,x=(x0+x1)/2*q,e=(y0+y1)/2*q,t=zam+p.f*3;
      const i=LY?Math.round(Math.abs(Math.sin(t*5))*yum(sin(0,1,(Math.sin(t*.8)-.35)*2))*(KF-1)):Math.floor(t*4/TAU*KF)%KF,u=i%8*CZ,v=(i>>3)*CZ;g.globalAlpha=h;g.setTransform(co,si,-si,co,x+2.4*k,e+4.2*k);g.drawImage(KR[1],u,v,CZ,CZ,-16,-16,32,32);g.setTransform(co,si,-si,co,x,e);g.drawImage(KR[0],u,v,CZ,CZ,-16,-16,32,32)}g.globalAlpha=1;g.setTransform(q,0,0,q,0,0)}}}
  /* ---- su ve rüzgâr: önce gövdeler (akıntının soluk yatağı), sonra parçacıkların izleri ---- */
  const VB=[],IX=[];let bs=0;const koy=(t,a,b)=>VB.push(n[0],n[1],n[2],t[0],t[1],t[2],...a,...b),serit=k=>{for(let j=0;j<k-1;j++){const a=bs+j*2;IX.push(a,a+1,a+2,a+1,a+3,a+2)}bs+=k*2};
  if(A.govde!==0)for(const y of YL){const k=Math.max(8,Math.ceil(y.b/(1.6*r)))+1;for(let j=0;j<k;j++)for(const e of[-1,1]){nok(y,y.b*j/(k-1),e*1.4);koy([0,0,1],[0,e,uc(y,y.b*j/(k-1)),1],[0,1,0,1])}serit(k)}
  const ig=IX.length;for(let i=1;i<=say;i++){const[y,f]=sec((i*.6180339887+.13)%1),o=yan((i*.7548776662+.31)%1),v=HZ*(1.12-.5*o*o)*(.86+.28*ras()),uz=UZ*(.6+.8*ras()),kl=.65+.7*ras(),pr=.55+.45*ras();let om=SU?4.5+3.5*ras():3+2*ras(),s0=f*y.b-(KP?0:v*om*.45);if(!KP)om=Math.max(1.8,Math.min(om,(y.b-s0)/v));
   const k=Math.max(6,Math.ceil(v*om/(1.4*r)))+1,N_=[];for(let j=0;j<k;j++){nok(y,s0+v*om*j/(k-1),o);N_.push([n[0],n[1],n[2]])}for(let j=0;j<k;j++){const a=N_[Math.max(0,j-1)],c=N_[Math.min(k-1,j+1)],t=bir([c[0]-a[0],c[1]-a[1],c[2]-a[2]]),l=s0+v*om*j/(k-1);[n[0],n[1],n[2]]=N_[j];for(const e of[-1,1])koy(t,[v*om*j/(k-1),e,uc(y,l)*pr,kl],[v,om,(i*.5698402909+.5)%1,uz])}serit(k)}
  const rk=ren(A.renk||'#ffffff'),yt=ren(A.yatak||A.renk||'#ffffff');
  return{VB:new Float32Array(VB),IX:new Uint16Array(IX),ilerle(dt){zam+=dt},
   su(S,Y,O,R,cx,cy,q){const f=PA.u,g=A.govde??(SU?.26:.06);gl.useProgram(PA.p);gl.enable(gl.BLEND);gl.bindBuffer(gl.ARRAY_BUFFER,fb);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);for(let i=0;i<4;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,i<2?3:4,gl.FLOAT,false,56,[0,12,24,40][i])}
    gl.uniform3f(f('sg'),S[0],S[1],S[2]);gl.uniform3f(f('yk'),Y[0],Y[1],Y[2]);gl.uniform3f(f('on'),O[0],O[1],O[2]);gl.uniform2f(f('c'),cx,cy);gl.uniform2f(f('boy'),c1.width,c1.height);gl.uniform1f(f('R'),R);gl.uniform1f(f('zam'),zam);gl.uniform1f(f('kal'),(A.kalin||1.5)*q/2);gl.uniform1f(f('pay'),1.9*q);
    if(ig&&g){gl.uniform1f(f('tip'),1);gl.uniform1f(f('kat'),g);gl.uniform3f(f('rk'),yt[0],yt[1],yt[2]);gl.drawElements(gl.TRIANGLES,ig,gl.UNSIGNED_SHORT,0)}
    gl.uniform1f(f('tip'),0);gl.uniform1f(f('kat'),1);gl.uniform3f(f('rk'),rk[0],rk[1],rk[2]);gl.drawElements(gl.TRIANGLES,IX.length-ig,gl.UNSIGNED_SHORT,ig*2);gl.disable(gl.BLEND);for(let i=1;i<4;i++)gl.disableVertexAttribArray(i)}}})();
 /* üstten görünen kuş: kanat açısı (w) büyüdükçe açıklığı yumuşakça daralır; gol: yalnız gölgesi */
 function kusCiz(g,w,gol){const Y=A.leylek,e=Math.cos(w);
  const gv=c=>{g.fillStyle=c;for(const s of[-1,1]){g.beginPath();g.moveTo(2.6,0);if(Y){g.quadraticCurveTo(4.6,s*7*e,2.4,s*14*e);g.lineTo(-.4,s*14.6*e);g.lineTo(-1.4,s*13.4*e);g.quadraticCurveTo(-2.4,s*6*e,-2.6,0)}else{g.quadraticCurveTo(5.4,s*4.4*e,1+w*.5,s*8*e);g.quadraticCurveTo(-1,s*11.5*e,-5.4,s*14*e);g.quadraticCurveTo(-2.6,s*7*e,-2.4,0)}g.fill()}};
  if(gol){gv('rgba(4,14,26,.3)');return}gv('#fff');
  if(Y){g.fillStyle='#1b1a1c';for(const s of[-1,1]){g.beginPath();g.moveTo(-.9,s*3.4*e);g.lineTo(3.4,s*11*e);g.lineTo(2.4,s*14*e);g.lineTo(-.4,s*14.6*e);g.lineTo(-1.4,s*13.4*e);g.quadraticCurveTo(-2.4,s*6*e,-2.5,s*2.4*e);g.fill()}g.fillStyle='#fff';g.beginPath();g.ellipse(0,0,5,1.7,0,0,TAU);g.fill();g.strokeStyle='#fff';g.lineWidth=1.3;g.beginPath();g.moveTo(4,0);g.lineTo(9,0);g.stroke();g.strokeStyle='#e2452f';g.lineWidth=1;g.beginPath();g.moveTo(9,0);g.lineTo(13,0);g.moveTo(-5,-.5);g.lineTo(-10,-.6);g.moveTo(-5,.5);g.lineTo(-10,.6);g.stroke()}
  else{g.beginPath();g.ellipse(.6,0,5.2,1.5,0,0,TAU);g.fill();g.beginPath();g.moveTo(-3.6,0);g.lineTo(-11,-2.4);g.lineTo(-7,0);g.lineTo(-11,2.4);g.fill();g.fillStyle='#14161b';g.beginPath();g.ellipse(4.7,0,1.6,1.15,0,0,TAU);g.fill();g.strokeStyle='#d8352a';g.lineWidth=.9;g.beginPath();g.moveTo(6.2,0);g.lineTo(8.8,0);g.stroke()}}
 /* ---- bir kare ---- */
 let sonS=-1,RW=0;bas.style.left='0';IZ.style.width='100%';IZ.style.transformOrigin='0 50%';
 function ciz(tam){if(!W)return;if(!Qc){Qc=yon(u);Rc=yari(u)}const q=Math.min(2,devicePixelRatio||1),R=Rc,cx=W/2,cy=H*(D.oy||.66),[S,Y,O]=mat(Qc);
  if(gl&&hazir&&(tam||PA)){const f=PK_.u;gl.viewport(0,0,c1.width,c1.height);gl.useProgram(PK_.p);gl.bindBuffer(gl.ARRAY_BUFFER,ub);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.uniform2f(f('c'),cx*q,(H-cy)*q);gl.uniform3f(f('sg'),S[0],S[1],S[2]);gl.uniform3f(f('yk'),Y[0],Y[1],Y[2]);gl.uniform3f(f('on'),O[0],O[1],O[2]);gl.uniform1f(f('s'),R*q);gl.drawArrays(gl.TRIANGLES,0,3);if(PA)AK.su(S,Y,O,R*q,cx*q,(H-cy)*q,q)}
  if(!tam&&!KUS)return;/* kamera durunca işaretler yeniden çizilmez */
  const ek=v=>[cx+R*nk(S,v),cy-R*nk(Y,v),nk(O,v)],vu=D.iz||'#ffd34d',l=yolda(u);x2.setTransform(q,0,0,q,0,0);x2.clearRect(0,0,W,H);x2.lineCap=x2.lineJoin='round';if(KUS)AK.kus(x2,S,Y,O,R,cx,cy,q);
  const nr=YER?null:ek(yerde(l));
  if(nr){for(const son of[1,0]){x2.beginPath();let a=0;for(let j=0;j<Q.length;j++){if(!son&&U[j]>l)break;const p=ek(Q[j]);if(p[2]<.02){a=0;continue}a?x2.lineTo(p[0],p[1]):x2.moveTo(p[0],p[1]);a=1}if(!son)x2.lineTo(nr[0],nr[1]);x2.setLineDash(son?[2,8]:[]);if(!son){x2.strokeStyle='#0009';x2.lineWidth=7;x2.stroke()}x2.strokeStyle=son?'#ffffffb0':vu;x2.lineWidth=son?2.5:4;x2.stroke()}x2.setLineDash([])}
  DV.forEach((v,i)=>{const p=ek(v),k=sin(0,1,1-Math.abs(u-i)*2.6),b=B[i],bos=!b||b.hidden,g=yum(k)*(p[2]>0?1:0);if(p[2]>0){x2.globalAlpha=sin(0,1,p[2]*8);x2.beginPath();x2.arc(p[0],p[1],bos?6+3*g:6,0,TAU);x2.fillStyle='#fff';x2.fill();x2.lineWidth=3;x2.strokeStyle=i<=u+.02||YER?vu:'#0008';x2.stroke();x2.globalAlpha=1}
   if(bos)return;if(tam){b.style.transform=`translate(${p[0].toFixed(2)}px,${p[1].toFixed(2)}px) scale(${g.toFixed(3)})`;b.style.visibility=g>.02?'inherit':'hidden'}if(g>.02){x2.beginPath();x2.moveTo(p[0]-9*g,p[1]-26*g);x2.lineTo(p[0]+9*g,p[1]-26*g);x2.lineTo(p[0],p[1]-7);x2.closePath();x2.fillStyle='#fff';x2.fill()}});
  if(nr){x2.beginPath();x2.arc(nr[0],nr[1],8,0,TAU);x2.fillStyle=vu;x2.fill();x2.lineWidth=3;x2.strokeStyle='#fff';x2.stroke()}
  if(!tam)return;const s=Math.round(u),k=N>1?ks/(N-1):0;if(s!==sonS){sonS=s;T.forEach((e,i)=>e.classList.toggle('ac',i===s))}bas.style.transform=`translateX(${(k*RW).toFixed(2)}px)`;IZ.style.transform=`scaleX(${k.toFixed(4)})`;ger.disabled=hed<=0;ile.disabled=hed>=N-1}
 /* ---- dokunma ---- */
 const git=h=>{if(!W)boyla();hed=sin(0,N-1,h);tut=0;gitsin();cal()};
 ger.onclick=()=>{tit(6);git(Math.ceil(hed-.01)-1)};ile.onclick=()=>{tit(6);git(Math.floor(hed+.01)+1)};
 let b=0;const cek=e=>{const g=ray.getBoundingClientRect();hed=sin(0,N-1,(e.clientX-g.left)/g.width*(N-1));tut=2;tw=null;cal()},birak=()=>{if(b){b=0;tit(6);git(Math.round(hed))}};
 ray.onpointerdown=e=>{b=1;ray.setPointerCapture(e.pointerId);cek(e)};ray.onpointermove=e=>b&&cek(e);ray.onpointerup=ray.onpointercancel=birak;
 let x0=0,h0=0,g=0;fig.onpointerdown=e=>{g=1;x0=e.clientX;fig.setPointerCapture(e.pointerId)};fig.onpointermove=e=>{if(!g)return;if(g===1){if(Math.abs(e.clientX-x0)<5)return;g=2;x0=e.clientX;h0=u;tw=null}hed=sin(0,N-1,h0-(e.clientX-x0)/(W*.6));tut=1;cal()};fig.onpointerup=fig.onpointercancel=()=>{if(g===2)git(Math.round(hed+sin(-.4,.4,v*.2)));g=0};
 const boyla=()=>{const w=fig.clientWidth,h=fig.clientHeight;if(!w||w===W&&h===H)return;W=w;H=h;RW=ray.clientWidth;const q=Math.min(2,devicePixelRatio||1);for(const c of[c1,c2]){c.width=Math.round(w*q);c.height=Math.round(h*q)}sureler();if(!tw&&!tut){Qc=yon(u);Rc=yari(u)}ciz(1)};
 setInterval(()=>{const y=Math.abs(KB.p-no);if(!pr&&y<1.6&&(y<.5||Math.abs(KB.p-Math.round(KB.p))<.03))glKur();boyla();if(akar())cal()},180);addEventListener('resize',()=>setTimeout(boyla,60));
 z.koy=x=>{u=hed=ks=x*(N-1);v=iv=tut=0;tw=null;if(!W)boyla();Qc=yon(u);Rc=yari(u);ciz(1)};z.duraklar=N;z.kamera=()=>({u,q:Qc,R:Rc,W,H})});
