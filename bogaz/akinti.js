'use strict';
/* İstanbul Boğazı: iki akıntı. Birinci sahne ipin indiği su kesiti, ikinci sahne Karadeniz'in dibindeki yatak.
   Kendi birimleri: su kesitinde ekran boyu yaklaşık 1; yatakta 1 birim ≈ 1 km (derinlik abartılı). */
const Akinti=(()=>{
const SIN=.68; /* iki suyun sınırı */
const ORTAK=`uniform sampler2D uN;uniform float t,as;in vec2 v;out vec4 o;
float gur(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return texture(uN,(i+f+.5)/256.).r;}
float bul(vec2 p){return .53*gur(p)+.27*gur(p*2.03+17.)+.13*gur(p*4.1+5.)+.07*gur(p*8.3+31.);}
`;
/* suyun rengi: her çizimde aynı */
const SU=`
const float SIN=${SIN};uniform vec4 uK;/* x, y, boy, ışık */
float yuz(float x){return .0055*sin(x*8.+t*1.25)+.0035*sin(x*19.-t*2.0)+.0018*sin(x*43.+t*3.1);}
/* sınırdaki kıvrılan dalgalar: suyu kendi çevresinde döndürerek */
vec2 burgu(vec2 q){float L=.36;q.x+=t*.004;float n=floor(q.x/L);for(int k=-1;k<2;k++){float m=n+float(k);float h=fract(sin(m*12.98)*4375.5);vec2 c=vec2((m+.5+.22*(h-.5))*L,.012*sin(t*.5+m*2.));vec2 d=q-c;float g=.5+.5*sin(t*.33+h*6.28);float a=-(1.1+2.3*g)*exp(-dot(d,d)/(.0032+.0022*h));float C=cos(a),S=sin(a);q=c+vec2(C*d.x-S*d.y,S*d.x+C*d.y);}
 q.y+=.010*sin(q.x*11.+t*.6)+.005*sin(q.x*27.-t*.9);return q;}
vec3 ust(float d){return mix(mix(vec3(.60,.76,.70),vec3(.245,.465,.415),smoothstep(0.,.30,d)),vec3(.125,.335,.315),smoothstep(.22,.72,d));}
vec3 alt(float d){return mix(vec3(.090,.262,.285),vec3(.045,.165,.195),smoothstep(.65,1.45,d));}
`;
const F_SU=ORTAK+SU+`uniform sampler2D uF;uniform float uG;
float toz(vec2 p,float ol,float e){p*=ol;vec2 i=floor(p),f=fract(p)-.5;vec4 h=texture(uN,(i+.5)/256.);vec2 d=f-(h.rg-.5)*.6;d.x/=e;float r=.022+.075*h.b*h.b*h.b;return step(.45,h.a)*smoothstep(r,0.,length(d))*(.22+.78*h.b*h.b);}
void main(){vec2 p=vec2(uK.x+(v.x-.5)*as*uK.z,uK.y+(v.y-.5)*uK.z);float y0=yuz(p.x),d=y0-p.y;vec3 c;
 /* suyun üstü: gerçek fotoğraf */
 const float hP=.52;vec2 f=vec2(.53+p.x/(hP*1.8328),.972-(p.y+.004)/hP);f.x=abs(f.x);f.x=1.-abs(1.-f.x);vec3 ha=texture(uF,vec2(f.x,max(f.y,.004))).rgb;float yk=smoothstep(.10,-.20,f.y);ha=mix(ha,textureLod(uF,vec2(f.x,.03),6.).rgb,yk);ha=pow(ha,vec3(.92));ha=mix(ha,vec3(.865,.90,.915),.10+.62*smoothstep(.45,-.35,f.y));ha*=vec3(.985,1.,1.01);
 if(d<-.012)c=ha;else{
  vec2 q=burgu(vec2(p.x,p.y+SIN));float w=.010+.006*gur(vec2(q.x*9.,t*.2));float den=smoothstep(w,-w,q.y);
  /* iki katman ayrı yönlere sürüklenir */
  float nu=bul(vec2((p.x+t*.075)*3.2,p.y*12.+.35*gur(vec2(p.x*4.+t*.3,7.)))),nl=bul(vec2((p.x-t*.085)*3.0+9.,p.y*13.));
  vec3 cu=ust(d)*(.80+.42*nu),cl=alt(d)*(.74+.56*nl);
  /* gün ışığı demetleri */
  float a=(p.x-.22)/(p.y-1.15);float r=gur(vec2(a*23.+t*.13,3.+d*.6))*.42+gur(vec2(a*57.-t*.21,9.+d))*.33+gur(vec2(a*121.+t*.3,21.+d))*.25;r=smoothstep(.40,.92,r);cu+=vec3(.36,.45,.35)*r*exp(-d*2.7)*(.4+.6*smoothstep(0.,.10,d));cl+=vec3(.035,.075,.066)*r*exp(-max(d-SIN,0.)*4.);
  c=mix(cu,cl,den);
  /* sınırın titreyen parıltısı: tuzu farklı iki suyun ışığı farklı kırması */
  float e=exp(-q.y*q.y/.00075),e2=exp(-q.y*q.y/.0060);float te=bul(vec2(q.x*13.-t*.35,q.y*60.+t*.7));float tf=smoothstep(.30,.80,te);c=mix(c,c*.80+vec3(.30,.43,.385),e*(.05+.40*tf));c+=vec3(.085,.135,.120)*e2*(tf-.15);
  /* sürüklenen tanecikler, akıntı yönünde uzar */
  float uu=toz(vec2(p.x+t*.13,p.y+.01*sin(p.x*9.+t)),17.,2.6)+.7*toz(vec2(p.x+t*.19+3.,p.y),10.,3.4),ll=toz(vec2(p.x-t*.14+5.,p.y+.01*sin(p.x*8.-t)),17.,2.6)+.7*toz(vec2(p.x-t*.21+1.,p.y),10.,3.4);
  c+=mix(vec3(.55,.66,.58)*uu*.36,vec3(.42,.62,.60)*ll*.42,den);
  /* yüzeyin alttan görünen parıltısı */
  float k=exp(-max(d,0.)*19.),pa=gur(vec2(p.x*15.+t*.7,d*90.-t*1.1))*.6+gur(vec2(p.x*34.-t,d*150.))*.4;c=mix(c,vec3(.80,.90,.87),k*smoothstep(.30,.85,pa)*.85);
  /* mercekteki su çizgisi */
  float m=smoothstep(-.012,-.001,d);vec3 cz=mix(ha*.55+vec3(.03,.08,.07),c,smoothstep(-.004,.006,d));c=mix(ha,cz,m);c+=vec3(.5,.55,.53)*exp(-pow((d+.0065)/.0022,2.))*.55;c*=1.-.30*exp(-pow((d-.001)/.0035,2.));}
 o=vec4(c*uK.w,1.);}`;
/* ip: şerit */
const V_IP=`uniform vec4 uK;uniform float as;uniform sampler2D uD;uniform float uW;out vec2 q;out vec2 w;
void main(){int n=gl_VertexID/2;float s=float(gl_VertexID%2)*2.-1.;vec4 a=texelFetch(uD,ivec2(n,0),0);vec2 T=normalize(a.zw);vec2 p=a.xy+vec2(T.y,-T.x)*s*uW;q=vec2(s,float(n));w=p;gl_Position=vec4((p.x-uK.x)/(uK.z*as)*2.,(p.y-uK.y)/uK.z*2.,0.,1.);}`;
const F_IP=`uniform sampler2D uN,uD;uniform float t,as,uB;in vec2 q;in vec2 w;out vec4 o;
float gur(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return texture(uN,(i+f+.5)/256.).r;}
`+SU+`
void main(){float x=q.x,s=q.y*uB;float z=sqrt(max(0.,1.-x*x));float k=fract(s*62.+asin(clamp(x,-1.,1.))*.42);float kt=smoothstep(0.,.25,k)*smoothstep(1.,.7,k);float l=gur(vec2(s*900.+x*3.,x*5.));vec3 c=vec3(.70,.585,.42)*(.45+.65*kt)*(.72+.5*l);float is=.35+.75*clamp(.55*z-.35*x+.25,0.,1.);c*=is;
 float d=yuz(w.x)-w.y;if(d>0.){vec3 S=d<SIN?ust(d):alt(d);c=mix(c*(S*1.55+.10),S,.16+.12*smoothstep(0.,1.2,d));}
 o=vec4(c*uK.w,1.)*smoothstep(1.,.80,abs(x));}`;
/* mantarlar ve kurşun: küçük kareler içinde ışın izleme */
const V_MA=`uniform vec4 uK;uniform float as;uniform sampler2D uD;uniform vec2 uB;out vec2 q;out vec2 w;flat out float id;flat out vec2 T;
void main(){int n=gl_InstanceID;vec2 s=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;vec4 a=texelFetch(uD,ivec2(n,1),0);T=normalize(a.zw);id=float(n);q=s*1.35;vec2 p=a.xy+(vec2(-T.y,T.x)*q.x-T*q.y)*uB.x;w=p;gl_Position=vec4((p.x-uK.x)/(uK.z*as)*2.,(p.y-uK.y)/uK.z*2.,0.,1.);}`;
const F_MA=`uniform sampler2D uN,uD;uniform float t,as;uniform vec2 uB;in vec2 q;in vec2 w;flat in float id;flat in vec2 T;out vec4 o;
float gur(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return texture(uN,(i+f+.5)/256.).r;}
`+SU+`
mat2 R(float a){return mat2(cos(a),-sin(a),sin(a),cos(a));}
float eg,dn;
float U(vec3 p){p.yz=R(eg)*p.yz;if(id<.5){/* kurşun */vec3 k=p-vec3(0.,-.02,0.);float g=.36+.10*smoothstep(.7,-.7,k.y);k.y*=.62;return min(length(k)-g,max(length(vec2(length(p.xy-vec2(0,.74))-.13,p.z))-.045,-1.));}
 float an=atan(p.x,p.z);float ra=.50-.07*p.y+.012*sin(an*3.+id*2.)+.008*sin(p.y*9.+an*2.);vec2 d=vec2(length(p.xz)-ra+.13,abs(p.y)-.66+.13);return min(max(d.x,d.y),0.)+length(max(d,0.))-.13;}
void main(){float h=fract(sin(id*78.2)*437.5);eg=(h-.5)*1.05+.16*sin(t*.9+id*1.7);dn=h*6.+.25*sin(t*.55+id);vec3 ro=vec3(q,3.),rd=vec3(0,0,-1);float s=1.6,m=9.;for(int i=0;i<30;i++){float d=U(ro+rd*s);m=min(m,d);if(d<.004)break;s+=d*.9;if(s>4.6)break;}
 float al=smoothstep(.035,.0,m);if(al<=0.)discard;vec3 p=ro+rd*min(s,4.4);vec2 e=vec2(.012,0);vec3 n=normalize(vec3(U(p+e.xyy)-U(p-e.xyy),U(p+e.yxy)-U(p-e.yxy),U(p+e.yyx)-U(p-e.yyx)));
 vec3 b=p;b.yz=R(eg)*b.yz;float an=atan(b.x,b.z)+dn;vec3 c;float par=0.;
 if(id<.5){float g=gur(vec2(an*5.,b.y*9.));c=vec3(.36,.385,.40)*(.7+.5*g);par=.5;}
 else{float hy=h*37.;vec2 k=mix(vec2(an*2.6,b.y*7.),b.xz*8.,smoothstep(.56,.62,abs(b.y)))+hy;float g=gur(k*1.7)*.45+gur(k*vec2(4.1,5.))*.35+gur(k*11.)*.2,cu=smoothstep(.62,.74,gur(k*vec2(1.5,3.6)+4.)*.75+.25*gur(k*7.)),ca=smoothstep(.055,.0,abs(gur(k*vec2(.9,2.2)+30.)-.5))*smoothstep(.45,.7,g);
  c=mix(vec3(.78,.60,.40),vec3(.93,.80,.61),smoothstep(.25,.75,g));c=mix(c,vec3(.40,.235,.125),max(cu*.85,ca*.45));c*=.86+.24*gur(k*23.);float de=length(b.xz);c*=mix(1.,smoothstep(.06,.15,de),step(.5,abs(b.y)));par=.16;}
 /* ekran yönüne çevir, ışık yukarıdan */
 vec2 N=vec2(-T.y,T.x)*n.x-T*n.y;vec3 L=normalize(vec3(.25,.86,.45));float df=clamp(dot(vec3(N,n.z),L),0.,1.),amb=.5+.5*N.y;float d=yuz(w.x)-w.y;
 vec3 S=d<SIN?ust(max(d,0.)):alt(d);S=mix(ust(max(d,0.)),alt(d),smoothstep(SIN-.03,SIN+.03,d));
 if(d>0.){float ka=gur(vec2(w.x*26.+t*.8,w.y*22.-t*.5))*gur(vec2(w.x*31.-t*.7,w.y*29.));vec3 is=(S*1.25+vec3(.34,.32,.27))*(.40*amb+1.05*df)+vec3(.55,.6,.5)*ka*df*exp(-d*3.2);float kn=pow(1.-clamp(n.z,0.,1.),2.5);c=c*is+S*kn*.55+vec3(.7,.8,.75)*par*pow(clamp(dot(reflect(-L,vec3(N,n.z)),vec3(0,0,1)),0.,1.),22.)*exp(-d*.9);c=mix(c,S,.05+.10*smoothstep(.1,1.3,d));}
 else c=c*(.42*amb+.80*df+.12);
 o=vec4(c*uK.w,1.)*al;}`;
/* Karadeniz tabanı */
const F_DIP=ORTAK+`uniform sampler2D uH;uniform vec3 uC,uB;/* kamera; yön: yaw, pitch, odak */uniform float uP;
const vec2 A=vec2(24.,32.);
vec4 H(vec2 p){return texture(uH,vec2(p.x/A.x+.5,p.y/A.y));}
float det(vec2 p){vec2 q=p+.25*vec2(gur(p*2.),gur(p*2.+9.));return (gur(q*5.)-.5)*.010+.0034*sin(q.x*62.+q.y*31.+7.*gur(p*4.))*smoothstep(.30,.65,gur(p*1.7))+(gur(p*24.)-.5)*.0040+(gur(p*70.)-.5)*.0022;}
float yer(vec2 p){return H(p).r+det(p)*.6;}
void main(){vec2 u=(v-.5)*vec2(as,1.);float cy=cos(uB.x),sy=sin(uB.x),cp=cos(uB.y),sp=sin(uB.y);vec3 F=vec3(sy*cp,sp,cy*cp),Rr=vec3(cy,0,-sy),Uu=cross(F,Rr);vec3 rd=normalize(F*uB.z+Rr*u.x+Uu*u.y);vec3 ro=uC;
 vec3 sisU=vec3(.36,.565,.54),sisA=vec3(.105,.300,.300);float ufk=smoothstep(-.34,.10,rd.y);vec3 sis=mix(sisA,sisU,ufk*ufk);sis+=vec3(.16,.19,.16)*smoothstep(.0,.55,rd.y);
 float s=rd.y<0.?max(0.,(.36-ro.y)/rd.y):0.;if(ro.y<.36)s=0.;float on=s;bool v1=false;
 for(int i=0;i<74;i++){vec3 p=ro+rd*s;if(s>22.||p.y>.8&&rd.y>0.)break;float d=p.y-H(p.xz).r;if(d<.0035*max(1.,s*.5)){v1=true;break;}on=s;s+=max(d*.62,.012+.004*s);}
 vec3 c=sis;float dS=22.;
 if(v1){float a=on,b=s;for(int i=0;i<5;i++){float m=.5*(a+b);vec3 p=ro+rd*m;if(p.y<H(p.xz).r)b=m;else a=m;}s=b;dS=s;vec3 p=ro+rd*s;float e=.012+.004*s;vec4 h=H(p.xz);float px=yer(p.xz+vec2(e,0))-yer(p.xz-vec2(e,0)),pz=yer(p.xz+vec2(0,e))-yer(p.xz-vec2(0,e));vec3 n=normalize(vec3(-px,2.*e,-pz));
  vec3 L=normalize(vec3(-.62,.56,.42));float df=clamp(dot(n,L),0.,1.);float cu=clamp((h.r-h.a)*5.,-.6,.5);float g=bul(p.xz*5.);
  vec3 al=mix(vec3(.60,.50,.445),vec3(.46,.395,.365),smoothstep(.3,.7,g));al=mix(al,vec3(.27,.30,.30),smoothstep(-.03,-.20,h.r));al*=.93+.14*mix(gur(p.xz*61.),gur(p.xz*150.),.5);
  float go=1.;{vec3 q=p+vec3(0,.012,0);for(int i=1;i<7;i++){vec3 k=q+L*(float(i)*.07);go=min(go,1.-smoothstep(0.,.05,H(k.xz).r-k.y));}}
  c=al*(vec3(.40,.50,.52)*(.62+.38*n.y)*(1.+cu)+vec3(1.06,1.06,1.00)*df*mix(.30,1.,go));
  /* akıntı: yatağı dolduran ağır, tuzlu su (renklendirilmiş) */
  float D=h.g,sb=h.b;float kir=max(abs(H(p.xz+vec2(.10,0)).b-H(p.xz-vec2(.10,0)).b),abs(H(p.xz+vec2(0,.10)).b-H(p.xz-vec2(0,.10)).b));float ta=t*.85;vec2 fp=vec2(D*5.5,sb*1.15-ta);float wr=gur(vec2(D*3.,sb*.8-ta*.7));float f=bul(fp+vec2(wr*1.6,wr*.7)),f2=bul(vec2(D*13.+wr*3.,sb*2.6-ta*1.7));float ust=-.015+.045*(f-.5);float ka=max(0.,ust-h.r)/max(.30,-rd.y);float dol=1.-exp(-ka*9.);float ici=smoothstep(.95,.30,abs(D));float tas=smoothstep(1.35,.55,abs(D))*smoothstep(.46,.75,f2)*.42*smoothstep(.75,.45,kir);float akn=clamp(dol*(.58+.62*f)*ici+tas*(1.-dol*ici),0.,1.)*uP;
  vec3 fc=mix(vec3(.24,.53,.52),vec3(.93,1.02,.96),smoothstep(.32,.70,f*.55+f2*.45));fc*=.80+.35*df;c=mix(c,fc,akn*.90);
  c*=exp(-s*vec3(.115,.045,.050));c=mix(c,sis,1.-exp(-pow(s*.105,1.55)));}
 /* yukarıdan inen solgun ışık ve tanecikler */
 float a=(v.x-.35)/(v.y-1.7);float r=smoothstep(.45,.95,gur(vec2(a*13.+t*.05,5.))*.6+gur(vec2(a*31.-t*.07,8.))*.4);c+=vec3(.055,.070,.060)*r*smoothstep(.1,1.,v.y);
 o=vec4(c,1.);}`;
/* son kat: sınırdaki kırılma, dalış bulanıklığı, sahne karışması */
const F_SON=ORTAK+`uniform sampler2D uA;uniform vec4 uK;uniform float uBu,uSis,uDip;
float h1(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*43758.5453);}
void main(){vec2 w=vec2(uK.x+(v.x-.5)*as*uK.z,uK.y+(v.y-.5)*uK.z);vec2 u=v;if(uDip<.5){float e=exp(-pow((w.y+${SIN})/.045,2.));u.x+=e*.012*(gur(vec2(w.x*24.-t*.5,w.y*70.+t*.9))-.5)/uK.z;u.y+=e*.008*(gur(vec2(w.x*21.+t*.4,w.y*60.-t))-.5)/uK.z;}
 vec3 c;if(uBu>.002){c=vec3(0);float j=h1(gl_FragCoord.xy);for(int i=0;i<14;i++){float k=((float(i)+j)/14.-.5)*uBu;c+=texture(uA,u+vec2(k,k*.06*sin(v.x*6.))).rgb;}c/=14.;}else c=texture(uA,u).rgb;
 vec3 S=mix(vec3(.075,.245,.262),vec3(.20,.43,.41),smoothstep(.1,1.,v.y))*(.86+.30*bul(vec2(v.x*2.5-t*1.4,v.y*9.)));c=mix(c,S,uSis);
 if(uDip>.5){c=mix(c,c*c*(3.-2.*c),.35)*1.22;c=mix(c,vec3(.44,.68,.65)+(c-vec3(.44,.68,.65))*.38,smoothstep(.42,.92,c.g));}vec2 q=v-.5;c*=1.-.28*dot(q,q);c+=(h1(gl_FragCoord.xy+fract(t))-.5)/200.;o=vec4(c,1.);}`;
class S{
 constructor(c){this.c=c;const g=this.g=GL.ac(c,{alpha:false});if(!g)return;if(!g.getExtension('EXT_color_buffer_float'))g.getExtension('EXT_color_buffer_half_float');
  this.K=[0,.1,1,1];this.bu=0;this.sis=0;this.dip=0;this.C=[0,.5,0];this.B=[0,-.3,1];this.akar=1;this.L=0;this.zt=0;
  c.addEventListener('webglcontextlost',e=>{e.preventDefault();this.hazir=false})}
 async yukle(){const g=this.g,im=await GL.yuk('bogaz/hisar.avif');
  this.F=GL.doku(g,im,{mip:1});this.N=this.gurultu();this.H=this.taban();
  this.D=g.createTexture();g.bindTexture(g.TEXTURE_2D,this.D);for(const k of[g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,k,g.NEAREST);this.d=new Float32Array(64*2*4);
  this.p={su:GL.prog(g,GL.tam,F_SU),ip:GL.prog(g,V_IP,F_IP),ma:GL.prog(g,V_MA,F_MA),dip:GL.prog(g,GL.tam,F_DIP),son:GL.prog(g,GL.tam,F_SON)};
  this.va=g.createVertexArray();this.fb=g.createFramebuffer();this.ft=null;this.ipKur();this.hazir=true}
 gurultu(){const g=this.g,d=new Uint8Array(256*256*4);let s=77;for(let i=0;i<d.length;i++){s=(s*1664525+1013904223)>>>0;d[i]=s>>>24}const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,256,256,0,g.RGBA,g.UNSIGNED_BYTE,d);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);return t}
 /* yatağın orta çizgisi, 32 birimde bir yinelenir */
 static orta(z){const k=Math.PI*2/32;return 1.5*Math.sin(3*k*z)+1.0*Math.sin(5*k*z+1.3)+.42*Math.sin(8*k*z+.5)+.16*Math.sin(13*k*z+2.1)}
 taban(){const g=this.g,W=384,Hh=512,d=new Float32Array(W*Hh*4),hz=Hh/32,hx=W/24,n=1600,cx=new Float32Array(n+1),cs=new Float32Array(n+1);let ar=0;for(let i=0;i<=n;i++){cx[i]=S.orta(i/n*32);if(i)ar+=Math.hypot(cx[i]-cx[i-1],32/n);cs[i]=ar}const Ls=Math.round(ar);
  const R=new Float32Array(65536);let s=5;for(let i=0;i<65536;i++){s=(s*1664525+1013904223)>>>0;R[i]=(s>>>8)/16777216}
  const gu=(x,y,px,py)=>{const i=Math.floor(x),j=Math.floor(y);let a=x-i,b=y-j;a=a*a*(3-2*a);b=b*b*(3-2*b);const q=(p,r)=>R[(((p%px+px)%px)+((r%py+py)%py)*256)&65535];return(q(i,j)*(1-a)+q(i+1,j)*a)*(1-b)+(q(i,j+1)*(1-a)+q(i+1,j+1)*a)*b};
  const h=new Float32Array(W*Hh),ss=(a,b,v)=>{v=Math.min(1,Math.max(0,(v-a)/(b-a)));return v*v*(3-2*v)};
  for(let j=0;j<Hh;j++){const z=j/hz,i0=Math.round(z/32*n);for(let i=0;i<W;i++){const x=(i+.5)/hx-12;let m=1e9,mi=0;for(let k=-110;k<=110;k+=5){const a=((i0+k)%n+n)%n,u=x-cx[a],w=k*32/n,q=u*u+w*w;if(q<m){m=q;mi=k}}for(let k=mi-4;k<=mi+4;k++){const a=((i0+k)%n+n)%n,u=x-cx[a],w=k*32/n,q=u*u+w*w;if(q<m){m=q;mi=k}}
    const a=((i0+mi)%n+n)%n,D=Math.sqrt(m)*(x<cx[a]?-1:1),A=Math.abs(D);const eg=(cx[(a+40)%n]+cx[(a-40+n)%n]-2*cx[a])*1.6,yan=Math.max(-.12,Math.min(.12,eg));
    const g1=gu(x*.5,z*.5,64,16)*.6+gu(x*1.25,z*1.25,64,40)*.28+gu(x*3,z*3,128,96)*.12,g2=gu(x*2.5+9,z*2.5,128,80);
    const Ay=A+(g2-.5)*.13+yan*Math.sign(D),pr=ss(.66,.30,Ay),ta=ss(.86,.70,Ay)*.16;
    let y=(g1-.5)*.24-.30*(pr*.84+ta)+.050*Math.exp(-(((A-.95)/.30)**2));y+=.013*Math.sin(A*15+g1*5)*ss(.9,1.2,A)*ss(3.4,1.4,A);y-=.05*pr*(g2-.5);
    const o=(j*W+i)*4;h[j*W+i]=y;d[o]=y;d[o+1]=D;const tt=((cs[a]+Math.floor((i0+mi)/n)*Ls));d[o+2]=tt;}}
  /* çukurları koyultmak için yumuşatılmış yükselti */
  const b=new Float32Array(W*Hh),r=9;for(let j=0;j<Hh;j++)for(let i=0;i<W;i++){let q=0;for(let k=-r;k<=r;k++)q+=h[j*W+Math.min(W-1,Math.max(0,i+k))];b[j*W+i]=q/(2*r+1)}for(let i=0;i<W;i++)for(let j=0;j<Hh;j++){let q=0;for(let k=-r;k<=r;k++)q+=b[((j+k+Hh)%Hh)*W+i];d[(j*W+i)*4+3]=q/(2*r+1)}
  const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,false);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);g.texImage2D(g.TEXTURE_2D,0,g.RGBA16F,W,Hh,0,g.RGBA,g.FLOAT,d);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.REPEAT);return t}
 /* ---- ip: suyun ittiği, kurşunun gerdiği bir ip. L: suya inen boy */
 ipKur(){this.n=60;this.sap=new Float32Array(61);this.x=new Float32Array(61);this.L=0}
 ip(dt,z){const n=this.n,Ust=1.0,T=this.L+Ust,ds=T/n,al=Math.max(0,this.L-SIN),pay=Math.min(1,al/.42),a1=1.05+1.45*pay,a2=1.95,x=this.x;
  /* alttan yukarı: yana iten kuvvet birikir */
  const yv=new Float32Array(n+1);let H=0;for(let i=n;i>=0;i--){const y=Ust-i*ds;/* yaklaşık derinlik */const u=y>0?0:Math.tanh((-y-SIN)/.05);yv[i]=H;H+=(u<0?u*a1:u*a2)*ds*(1+.10*Math.sin(z*1.1+i*.35))}
  let X=0,Y=Ust;const p=this.dg||(this.dg=new Float32Array((n+1)*2)),k=dt>0?1-Math.exp(-dt*2.2):1;for(let i=0;i<=n;i++){const e=this.sap[i]+=(yv[i]*(Y>0?.55:1)-this.sap[i])*k;p[i*2]=X;p[i*2+1]=Y;const g=e+.02*Math.sin(z*1.7-i*.22),c=1/Math.hypot(1,g);X+=g*c*ds;Y-=c*ds}
  /* sudan çıktığı yer sabit kalsın */
  let k0=0;for(let i=0;i<=n;i++)if(p[i*2+1]>=0)k0=p[i*2];for(let i=0;i<=n;i++)p[i*2]-=k0+.02;this.ds=ds;
  const d=this.d;for(let i=0;i<=n;i++){const a=Math.max(0,i-1),b=Math.min(n,i+1);d[i*4]=p[i*2];d[i*4+1]=p[i*2+1];d[i*4+2]=p[b*2]-p[a*2];d[i*4+3]=p[b*2+1]-p[a*2+1]}
  /* mantarların yeri: ipin ucundan ölçülür */
  const M=this.mm||0;let m=0;const koy=s=>{const f=Math.max(0,Math.min(n-.001,(T-s)/ds)),i=Math.floor(f),q=f-i,o=(64+m)*4;d[o]=p[i*2]*(1-q)+p[i*2+2]*q;d[o+1]=p[i*2+1]*(1-q)+p[i*2+3]*q;const a=Math.max(0,i-1),b=Math.min(n,i+2);d[o+2]=p[b*2]-p[a*2];d[o+3]=p[b*2+1]-p[a*2+1];m++};
  koy(-.022);for(let j=0;j<9;j++){const s=.075+j*.125;if(s<T-.02)koy(s)}this.mm=m}
 boy(W,H){const g=this.g;if(this.c.width!==W||this.c.height!==H){this.c.width=W;this.c.height=H}if(this.fw===W&&this.fh===H)return;this.fw=W;this.fh=H;if(this.ft)g.deleteTexture(this.ft);const t=this.ft=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,W,H,0,g.RGBA,g.UNSIGNED_BYTE,null);for(const[k,v]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,k,v);g.bindFramebuffer(g.FRAMEBUFFER,this.fb);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);g.bindFramebuffer(g.FRAMEBUFFER,null)}
 ciz(z){const g=this.g;if(!this.hazir||g.isContextLost())return;const W=this.c.width,H=this.c.height,as=W/H;this.boy(W,H);
  const kul=(p,o={})=>{g.useProgram(p.p);const u=p.u;[['uN',this.N],['uF',this.F],['uH',this.H],['uD',this.D],['uA',this.ft]].forEach(([k,t],i)=>{if(!u[k])return;g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t);g.uniform1i(u[k],i)});u.t&&g.uniform1f(u.t,z);u.as&&g.uniform1f(u.as,as);u.uK&&g.uniform4f(u.uK,...this.K);for(const k in o)if(u[k]){const q=o[k];q.length?g['uniform'+q.length+'f'](u[k],...q):g.uniform1f(u[k],q)}};
  g.bindVertexArray(this.va);g.viewport(0,0,W,H);g.disable(g.DEPTH_TEST);g.disable(g.BLEND);g.bindFramebuffer(g.FRAMEBUFFER,this.fb);
  if(this.dip){kul(this.p.dip,{uC:this.C,uB:this.B,uP:this.akar});g.drawArrays(g.TRIANGLES,0,3)}
  else{kul(this.p.su);g.drawArrays(g.TRIANGLES,0,3);
   if(this.L>0||this.goster){g.activeTexture(g.TEXTURE3);g.bindTexture(g.TEXTURE_2D,this.D);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,false);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);g.texImage2D(g.TEXTURE_2D,0,g.RGBA32F,64,2,0,g.RGBA,g.FLOAT,this.d);
    g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);kul(this.p.ip,{uW:.0052,uB:this.ds});g.drawArrays(g.TRIANGLE_STRIP,0,(this.n+1)*2);kul(this.p.ma,{uB:[.045,0]});g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,this.mm);g.disable(g.BLEND)}}
  g.bindFramebuffer(g.FRAMEBUFFER,null);kul(this.p.son,{uBu:this.bu,uSis:this.sis,uDip:this.dip});g.drawArrays(g.TRIANGLES,0,3)}
}
return{S,SIN}})();
