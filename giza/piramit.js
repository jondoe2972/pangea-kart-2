/* piramit.js: ışın izlemeyle çizilen Büyük Piramit. Taban yarısı 1 birim (115 m), yükseklik 1,273.
   k=kaplama sahnesi (uçan taşlar), ic=müon merceği. */
'use strict';
const PH=1.273,PNR=44,PNC=40,PKAP=.945;
const PIRFS=`in vec2 v;out vec4 o;
uniform vec2 en;uniform vec3 ro,cX,cY,cZ,gun;uniform vec4 ofs;/* ölçek x,y, kayma x,y */uniform float t,kod,kap,kapy,tam,dalga,gece,iki;uniform sampler2D ms;
uniform vec4 lns;/* mercek: x,y (0-1), yarıçap (yükseklik cinsinden), güç */uniform float bul[5];uniform float sec;
const float H=1.273,NC=92.,NR=44.,CW=.05;const float dh=H/NC;
float h1(vec2 q){q=fract(q*vec2(.1031,.1030));q+=dot(q,q.yx+33.33);return fract((q.x+q.y)*q.x*7.31);}
float gu(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float fb(vec2 q){return .5*gu(q)+.26*gu(q*2.07+3.1)+.14*gu(q*4.3+7.7)+.10*gu(q*8.9+1.3);}
/* dış zarf: dönen x=giriş y=çıkış, k=yüz (0:+x 1:-x 2:+z 3:-z) */
vec2 zarf(vec3 a,vec3 d,float c,out int k){float g=-1e9,s=1e9;k=0;for(int i=0;i<4;i++){vec3 n=i==0?vec3(1,1./H,0):i==1?vec3(-1,1./H,0):i==2?vec3(0,1./H,1):vec3(0,1./H,-1);float m=dot(n,d),b=(1.+c-dot(n,a))/m;if(m<0.){if(b>g){g=b;k=i;}}else s=min(s,b);}
 float b=-a.y/d.y;if(d.y>0.){g=max(g,b);}else s=min(s,b);return vec2(g,s);}
vec3 yer(int k,vec3 p){return k==0?vec3(p.z,p.y,p.x):k==1?vec3(-p.z,p.y,-p.x):k==2?vec3(-p.x,p.y,p.z):vec3(p.x,p.y,-p.z);}/* u,y,w */
vec3 dis(int k,vec3 q){return k==0?vec3(q.z,q.y,q.x):k==1?vec3(-q.z,q.y,-q.x):k==2?vec3(-q.x,q.y,q.z):vec3(q.x,q.y,-q.z);}
float bg(float i){return mix(.032,.020,min(1.,i/50.))*(.8+.5*h1(vec2(i,9.)));}
float oyuk(float i,float j){float r=h1(vec2(i*1.7+3.,j*1.3+1.));float e=gu(vec2(j*bg(i)*7.+5.,i*.16));return dh/H*(.5*r*r+1.3*smoothstep(.55,.95,e)*r+(r>.984?.8:0.));}
/* basamaklı çekirdek: hücre hücre ilerler. a,d yüz koordinatında */
float cek(vec3 a,vec3 d,float t0,int N,out vec3 n,out vec2 hc,float yk){float T=t0;n=vec3(0,0,1);hc=vec2(0);vec3 inv=1./d;for(int s=0;s<10;s++){if(s>=N)break;vec3 p=a+d*(T+2e-5);float i=floor(p.y/dh);if(p.y<0.||p.y>yk)return -1.;float b=bg(i),of=h1(vec2(i,2.))*b,j=floor((p.x+of)/b);hc=vec2(i,j);float fr=1.-(i+1.)*dh/H-oyuk(i,j),fu=1.-(i+1.)*dh/H-.4*dh/H*h1(vec2(i,j+40.));float au=abs(p.x);
  if(p.z<fr&&au<fu)return T;if(au>fu+.004&&d.x*p.x>0.)return -1.;
  float tw=(d.z<0.&&p.z>=fr)?(fr-a.z)*inv.z:1e9;float ty=((d.y>0.?i+1.:i)*dh-a.y)*inv.y;float tu=((d.x>0.?j+1.:j)*b-of-a.x)*inv.x;float tk=(au>=fu&&d.x*p.x<0.)?(sign(p.x)*fu-a.x)*inv.x:1e9;
  float m=min(min(tw,ty),min(tu,tk));T=max(T,m);if(m==tw)n=vec3(0,0,1);else if(m==ty)n=vec3(0,-sign(d.y),0);else n=vec3(-sign(d.x),0,0);}
 return N>7?T:-1.;}
float msk(int k,vec3 q,out vec2 id){float r=floor(q.y/H*NR);float of=mod(r,2.)*.5;float c=floor((q.x+1.02)/CW+of);id=vec2(c,r);return texelFetch(ms,ivec2(int(c)+(k<2?0:48),int(r)),0).r;}
vec3 gokR(vec3 d){float e=gun.y,g=max(d.y,0.);float ak=smoothstep(.42,.02,e);vec3 z=mix(vec3(.03,.20,.78),vec3(.09,.05,.44),ak),u=mix(vec3(.50,.86,1.12),vec3(1.65,.62,.26),ak),a=mix(vec3(.13,.55,1.12),vec3(1.05,.20,.62),ak);
 vec3 c=mix(u,a,smoothstep(.0,.20+.05*ak,g));c=mix(c,z,smoothstep(.12,.72,g));float s=max(dot(d,gun),0.);c+=mix(vec3(.9,.8,.6),vec3(1.,.48,.16),ak)*(pow(s,9.)*.28+pow(s,90.)*.55);c+=vec3(1.,.93,.78)*smoothstep(.99972,.99985,s)*9.*step(0.,d.y);
 if(d.y>.005){vec2 q=d.xz/(d.y+.13);float b=fb(q*vec2(.9,1.7)+vec2(t*.004,2.));b=smoothstep(.50,.82,b)*smoothstep(.0,.14,d.y)*(.75-.45*smoothstep(.3,.8,d.y));vec3 bc=mix(vec3(1.),mix(vec3(1.,.36,.34),vec3(1.,.72,.42),pow(s,3.)),ak);c=mix(c,bc*1.05,b*.62);}
 if(ak>.3){vec2 q=vec2(atan(d.x,d.z)*70.,d.y*80.);vec2 i=floor(q);float r=h1(i);vec2 f=fract(q)-.5-(vec2(h1(i+3.),h1(i+8.))-.5)*.6;c+=vec3(1.,.93,.85)*smoothstep(.13,.0,length(f))*step(.86,r)*(.5+.5*sin(t*1.3+r*90.))*smoothstep(.22,.6,d.y)*ak;}
 return c;}
vec3 gece0(vec3 d){float g=max(d.y,0.);vec3 c=mix(vec3(.10,.03,.24),vec3(.012,.010,.065),smoothstep(0.,.55,g));c+=vec3(.02,.20,.25)*exp(-g*9.);vec2 q=vec2(atan(d.x,d.z)*64.,d.y*74.),i=floor(q);float r=h1(i);vec2 f=fract(q)-.5-(vec2(h1(i+3.),h1(i+8.))-.5)*.6;c+=vec3(.8,.9,1.)*smoothstep(.12,.0,length(f))*step(.75,r)*(.35+.4*sin(t+r*90.));return c;}
float golge(vec3 p,vec3 s){int k;float r=0.;for(int i=0;i<4;i++){float c=-.035+.022*float(i);vec2 h=zarf(p,s,c,k);float ust=p.y+s.y*max(h.x,0.);r+=(h.y>max(h.x,0.)+1e-3&&(kapy<.01||ust<H*.945))?1.:0.;}return 1.-r*.25;}
vec3 gunR(){float ak=smoothstep(.42,.02,gun.y);return mix(vec3(2.0,1.70,1.26),vec3(2.5,1.08,.40),ak);}
vec3 ort(vec3 n){float ak=smoothstep(.42,.02,gun.y);vec3 g=mix(vec3(.40,.50,.74),vec3(.36,.20,.52),ak),y=mix(vec3(.52,.36,.20),vec3(.30,.13,.12),ak);return mix(y,g,.5+.5*n.y);}
vec3 kum(vec3 p,vec3 d,float T){vec2 q=p.xz;float e=exp(-T*.06);float a=fb(q*1.6),b=fb(q*vec2(9.,5.)+a*4.);float dr=sin(q.x*150.+q.y*60.+a*24.+b*7.)*.5+.5;float yk=smoothstep(9.,3.,T);vec2 s=vec2(gu(q*2.3)-gu(q*2.3+vec2(.13,0)),gu(q*2.3)-gu(q*2.3+vec2(0,.13)));vec3 n=normalize(vec3(s.x*1.5+(dr-.5)*.16*yk,1.,s.y*1.5+(b-.5)*.22));
 vec3 c=mix(vec3(.80,.50,.28),vec3(1.0,.71,.43),a);c*=.86+.2*b;float m=max(abs(q.x),abs(q.y));/* dipteki döküntü ve taş döşeme */float dk=smoothstep(1.28,1.0,m+.25*(b-.5))*(1.-tam);c=mix(c,vec3(.56,.44,.34)*(.6+.8*gu(q*70.)),dk*.8);
 if(tam>.01){float ds=smoothstep(1.26,1.24,m)*tam;vec2 g=fract(q*14.);float dz=smoothstep(.0,.05,g.x)*smoothstep(.0,.05,g.y);c=mix(c,vec3(.98,.86,.66)*(.78+.22*dz)*(.92+.12*h1(floor(q*14.))),ds);n=normalize(mix(n,vec3(0,1,0),ds));}
 float G=golge(p+vec3(0,.001,0),gun);float ao=1.-.55*exp(-max(m-1.,0.)*9.);vec3 r=c*(gunR()*max(dot(n,gun),0.)*G*1.05+ort(n)*.9*ao);
 float ak=smoothstep(.42,.02,gun.y);/* parlak yüzün kuma yansıyan ışığı */r+=c*tam*.35*exp(-max(m-1.,0.)*2.2)*G;vec3 us=gokR(normalize(vec3(d.x,.012,d.z)));return mix(us,r,clamp(e*1.1-.0,0.,1.)*(1.-smoothstep(6.,34.,T)));}
vec3 kir(vec3 p,vec3 q,vec3 n,vec2 hc,vec3 d,int k,float T){/* kireçtaşı blok */float r=h1(hc+3.),r2=h1(hc.yx+11.);vec3 c=mix(vec3(.66,.50,.35),vec3(.93,.78,.58),r*.75+.25*r2);float f=fb(vec2(q.x*46.,q.y*70.+q.z*46.));c*=.62+.62*f;c=mix(c,vec3(.55,.42,.34),.35*smoothstep(.5,.75,fb(vec2(q.x*4.+3.,q.y*2.+float(k*5)))));
 float i=hc.x,b=bg(i),fx=fract((q.x+h1(vec2(i,2.))*b)/b),fy=fract(q.y/dh);float ao;if(n.y>.5)ao=.42+.58*clamp((q.z-(1.-(i+2.)*dh/H))/(dh/H*1.3),0.,1.);else ao=(.50+.50*smoothstep(0.,.55,fy));float kn=min(fx,1.-fx)*b/dh;ao*=.55+.45*smoothstep(0.,.13,kn);
 vec3 nn=normalize(n+vec3((r-.5)*.34+(f-.5)*.5,(r2-.5)*.22,0.));vec3 w=dis(k,nn);vec3 L=yer(k,gun);float nl=max(dot(w,gun),0.);float g=0.;if(nl>0.){vec3 a=q+n*6e-4;vec3 m;vec2 h;float s=cek(a,L,0.,5,m,h,H*PKAP);g=s>0.?0.:1.;if(dot(vec3(0,1./H,1.),L)<-.02)g*=.0;}
 vec3 R=c*(gunR()*nl*g*1.12+ort(w)*ao*.95+gunR()*.07*ao);return R;}
vec3 kpl(vec3 p,vec3 q,int k,vec2 id,vec3 d,float px,float yan){/* cilalı beyaz kaplama */vec3 n=normalize(vec3(0,1./H,1.));float r=h1(id+float(k<2)*7.),fy=fract(q.y/H*NR),fx=fract((q.x+1.02)/CW+mod(id.y,2.)*.5);float ex=min(fx,1.-fx)*CW,ey=min(fy,1.-fy)*H/NR;float dz=smoothstep(.0,.0016+px,min(ex,ey));vec3 c=mix(vec3(.93,.91,.87),vec3(1.,.985,.95),r)*(.95+.07*fb(q.xy*vec2(14.,22.)));c*=mix(mix(.72,.90,smoothstep(.0,.006,px)),1.,dz);
 n=normalize(n+vec3((h1(id+5.)-.5)*.012,(r-.5)*.012,0.));if(yan>.5)n=vec3(0,-.5,.4);vec3 w=normalize(dis(k,n));float nl=max(dot(w,gun),0.);vec3 h=normalize(gun-d);float sp=pow(max(dot(w,h),0.),26.)*.34+pow(max(dot(w,h),0.),220.)*1.1+pow(max(dot(w,h),0.),1500.)*3.;vec3 y=reflect(d,w);float fr=.05+.6*pow(1.-max(dot(-d,w),0.),4.);vec3 R=c*(gunR()*nl*1.30+ort(w)*1.05+vec3(.06,.052,.04));R=mix(R,gokR(normalize(vec3(y.x,abs(y.y)+.02,y.z))),fr*.8);R+=gunR()*sp*step(0.,nl)*(yan>.5?0.:1.);return yan>.5?R*.62:R;}
/* iç yapı: kutular (merkez, yarı boy, eğim) metre */
float kutu(vec3 a,vec3 d,vec3 m,vec3 b,float eg,float px,out float kn){vec3 p=a-m,q=d;float c=cos(eg),s=sin(eg);p=vec3(p.x,c*p.y-s*p.z,s*p.y+c*p.z);q=vec3(q.x,c*q.y-s*q.z,s*q.y+c*q.z);vec3 i=1./q,A=(-b-p)*i,B=(b-p)*i,mn=min(A,B),mx=max(A,B);float g=max(max(mn.x,mn.y),mn.z),e=min(min(mx.x,mx.y),mx.z);kn=0.;if(e<max(g,0.))return 0.;for(int z=0;z<2;z++){vec3 w=abs(p+q*(z==0?g:e));vec3 u=smoothstep(vec3(px),vec3(0.),b-w);float f=u.x*u.y+u.y*u.z+u.x*u.z;kn=max(kn,min(f,1.)*(z==0?1.:.55));}return e-g;}
vec3 oda(vec3 a,vec3 d,float px,float m,vec2 hz){vec3 R=vec3(0.);float k,l,E=.4636;vec3 alt=vec3(1.,.70,.22),tur=vec3(.15,.95,.85),pem=vec3(1.,.28,.62);a/=1./115.15;d*=115.15;px*=115.15;d/=115.15;
 #define O(M,B,G,C,W,S) l=kutu(a,d,M,B,G,px,k);if(l>0.)R+=C*(W)*(1.-exp(-l*S))+C*k*(W)*1.7+vec3(.22)*k*(W);
 vec3 gec=mix(tur,vec3(.5,.8,1.),.4);
 O(vec3(-7.,-6.5,55.),vec3(.7,.75,52.5),E,gec,.34*m,.5)
 O(vec3(-7.,13.,59.),vec3(.7,.75,19.6),-E,gec,.34*m,.5)
 O(vec3(-7.,21.6,21.),vec3(.7,.8,18.5),0.,gec,.34*m,.5)
 float s0=max(m,bul[0]*.8),s1=max(m,bul[1]*.8),s2=max(m,bul[2]*.8),s3=max(m,bul[3]*.8),s4=max(m,bul[4]*.8);
 float p0=1.+.9*step(abs(sec-0.),.1)*(.6+.4*sin(t*4.)),p1=1.+.9*step(abs(sec-1.),.1)*(.6+.4*sin(t*4.)),p2=1.+.9*step(abs(sec-2.),.1)*(.6+.4*sin(t*4.)),p3=1.+.9*step(abs(sec-3.),.1)*(.6+.4*sin(t*4.)),p4=1.+.9*step(abs(sec-4.),.1)*(.6+.4*sin(t*4.));
 O(vec3(-7.,43.6,-4.4),vec3(.7,.9,3.6),0.,gec,.34*m,.5)
 O(vec3(-2.,46.2,-10.6),vec3(5.24,2.9,2.7),0.,alt,s0*p0,.30)
 O(vec3(-2.,56.,-10.6),vec3(5.24,5.,2.7),0.,alt,.30*s0,.10)
 O(vec3(-7.,24.4,.2),vec3(2.9,3.,2.7),0.,vec3(.35,.62,1.),s1*p1,.45)
 O(vec3(-7.,36.,20.5),vec3(1.05,3.9,23.4),-E,vec3(1.,.46,.16),s2*p2,.55)
 O(vec3(-7.,20.6,92.3),vec3(1.05,1.1,4.7),0.,vec3(.55,1.,.35),s4*p4,.8)
 {/* Büyük Boşluk: kesin biçimi bilinmez, sisli */vec3 m0=vec3(-7.,60.,19.),b=vec3(3.4,4.4,17.);vec3 p=(a-m0)/b,q=d/b;float A=dot(q,q),B=dot(p,q),D=dot(p,p)-B*B/A;float yg=exp(-D*1.7);float g=.72+.5*sin(D*9.-t*1.3)*.4+.35*(fb(hz*34.+t*.12)-.5)*2.;R+=pem*yg*g*2.0*s3*p3;}
 #define HL(M,C,W) {vec3 h=M-a;float e=dot(h,d),z=dot(h,h)-e*e;R+=C*(W)*(exp(-z/50.)*.62+exp(-z/380.)*.22);}
 d=normalize(d);HL(vec3(-2.,47.,-10.6),alt,s0*p0)HL(vec3(-7.,24.4,.2),vec3(.3,.55,1.),s1*p1)HL(vec3(-7.,29.,33.),vec3(1.,.4,.12),s2*p2*.6)HL(vec3(-7.,42.,8.),vec3(1.,.4,.12),s2*p2*.6)HL(vec3(-7.,20.6,92.3),vec3(.4,1.,.4),s4*p4)
 return R;}
void main(){vec3 T3=vec3(0.);vec2 ek=vec2(en.x/en.y,1.);vec2 v0=v;vec2 ld=(v-lns.xy)*ek;float lr=length(ld)/max(lns.z,1e-4);float L=lns.w*smoothstep(1.,.93,lr);if(lns.w>0.&&lr<1.){float by=1.+1.*lns.w*smoothstep(1.02,.86,lr);v0=lns.xy+(v-lns.xy)/by;}
 int NA=iki>.5?2:1;for(int a=0;a<NA;a++){vec2 pv=v0+(iki>.5?(a==0?vec2(-.25,-.25):vec2(.25,.25)):vec2(0.))/en;vec2 s=(pv*2.-1.-ofs.zw)/ofs.xy;vec3 d=normalize(cZ+cX*s.x+cY*s.y);
 float px=2./(ofs.y*en.y);vec3 C;float TT=1e9;int k;bool ok=false;
 float tg=d.y<0.?-ro.y/d.y:1e9;vec2 z=zarf(ro,d,.012,k);
 if(z.y>max(z.x,0.)){/* kaplama ile çekirdek arası */vec3 a=yer(k,ro),D=yer(k,d);int k2;vec2 z1=zarf(ro,d,0.,k2);float t0=z.x,t1=z1.y>max(z1.x,0.)?z1.x:z.y;
  if(kap>.001){for(int i=0;i<5;i++){float T=mix(t0,t1,float(i)/5.);vec3 q=a+D*(T+1e-5);if(q.y>H*PKAP&&kapy>.001)continue;vec2 id;float m=msk(k,q,id);if(m>.02){C=kpl(ro+d*T,q,k,id,d,px*T,i>0?1.:0.);float yn=clamp(m*2.-1.,0.,1.);C+=vec3(1.,.80,.42)*(1.-yn)*1.5;/* son dalga */float dl=exp(-pow((q.y/H-dalga)*9.,2.));C+=vec3(1.,.93,.75)*dl*1.3*step(-.4,dalga);TT=T;ok=true;break;}}}
  if(!ok&&z1.y>max(z1.x,0.)){float yk=H*PKAP;k=k2;a=yer(k,ro);D=yer(k,d);vec3 n;vec2 hc;float te=z1.x;/* düz tepe */float yt=(yk-1e-4-ro.y)/d.y;vec3 pe=ro+d*te;if(pe.y>yk){if(d.y<0.&&yt<z1.y){te=yt;vec3 pp=yer(k,ro+d*te);n=vec3(0,1,0);hc=vec2(floor(yk/dh),floor(pp.x*40.));C=kir(ro+d*te,pp,n,hc,d,k,te);TT=te;ok=true;}}
   else{float T=cek(a,D,te,9,n,hc,yk);if(T>0.){C=kir(ro+d*T,a+D*T,n,hc,d,k,T);{/* uzakta ince ayrıntıyı ortala: dalgalanma olmasın */float uz=smoothstep(.20,.60,px*T/dh)*.8;if(uz>.0){vec3 w=normalize(dis(k,vec3(0,1./H,1.)));vec3 p=ro+d*T;float f=fb(yer(k,p).xy*vec2(5.,9.)+float(k)*3.);C=mix(C,vec3(.78,.62,.45)*(.80+.34*f)*(gunR()*max(dot(w,gun),0.)*.80+ort(w)*.74),uz);}}TT=T;ok=true;}}}}
 /* inen tepe taşı */
 if(kapy>.001&&kapy<8.){vec3 r2=ro-vec3(0,kapy,0);int k3;vec2 z3=zarf(r2,d,.012,k3);float y0=H*PKAP;float yt=(y0-r2.y)/d.y;if(d.y>0.)z3.x=max(z3.x,yt);else z3.y=min(z3.y,yt);if(z3.y>max(z3.x,0.)&&z3.x<TT){vec3 q=yer(k3,r2+d*z3.x);vec2 id=vec2(floor(q.x*20.),floor(q.y/H*NR));C=kpl(r2+d*z3.x,q,k3,id,d,px*z3.x,0.)+vec3(.5,.36,.14);TT=z3.x;ok=true;}}
 if(kod<1.5){if(!ok){if(tg<60.){C=kum(ro+d*tg,d,tg);}else C=gokR(d);}else C=mix(C,gokR(normalize(vec3(d.x,.02,d.z))),.045);}
 else{/* müon gecesi */vec3 G;if(ok){float l=dot(C,vec3(.3,.5,.2));G=mix(vec3(.10,.05,.28),vec3(.34,.24,.62),sqrt(l))*(.70+.45*l);}else if(tg<60.){float a=fb((ro+d*tg).xz*2.);G=mix(vec3(.055,.03,.16),vec3(.12,.07,.27),a)*exp(-tg*.05)*1.2+gece0(vec3(d.x,0.,d.z))*(1.-exp(-tg*.05));float m=length((ro+d*tg).xz);G*=1.-.4*exp(-max(m-1.,0.)*4.);}else G=gece0(d);
  int kk;vec2 zz=zarf(ro,d,0.,kk);vec3 X=vec3(0.);if(zz.y>max(zz.x,0.)){float l=zz.y-zz.x;/* saydam taş: mavi sis + ince blok çizgileri */vec3 q=yer(kk,ro+d*zz.x);float iy=abs(fract(q.y/dh/3.)-.5)*2.,i3=floor(q.y/dh/3.);float ix=abs(fract(q.x*17.+h1(vec2(i3,4.)))-.5)*2.;float cz=max(smoothstep(.86,1.,iy),smoothstep(.93,1.,ix));vec3 bb=vec3(.02,.05,.17)+vec3(.02,.13,.30)*(1.-exp(-l*.9))+vec3(.10,.42,.62)*cz*.20;float kn=smoothstep(.10,.0,l);bb+=vec3(.2,.7,.9)*kn*.5;vec3 R=oda(ro,d,px*3.2*1.6,1.,pv*ek);vec3 R0=oda(ro,d,px*3.2*1.9,0.,pv*ek);X=bb+R;G+=R0*.55*(1.-L);G=mix(G,X,L);}else G=mix(G,G*.8+vec3(.0,.03,.06),L);
  C=G;}
 T3+=C;}
 vec3 c=T3/float(NA);
 if(kod>1.5){/* yağan müonlar */for(int i=0;i<3;i++){float f=float(i);vec2 q=v*ek;q.x+=q.y*(.10+.05*f)*(i==1?-1.:1.);q.x*=17.+9.*f;float j=floor(q.x);float r=h1(vec2(j,f+2.));float y=fract(q.y*.5+t*(.55+.5*r)+r*13.);float g=exp(-pow((fract(q.x)-.5)*(34.-6.*f),2.))*pow(smoothstep(.87,1.,y),2.)+exp(-pow((fract(q.x)-.5)*7.,2.))*.10*smoothstep(.86,1.,y);c+=mix(vec3(.25,.95,1.),vec3(.95,.55,1.),r)*g*step(.66,r)*(1.-.22*f)*(1.+1.2*L);}
  float rk=exp(-pow((lr-.975)*60.,2.))*lns.w;c+=vec3(.25,.95,1.)*rk*.6;c+=vec3(.1,.5,.7)*exp(-max(lr-1.,0.)*7.)*step(1.,lr)*lns.w*.16;}
 vec3 yz=vec3(0.);/* tepe yıldızı ve güneş vuran yüzün ışıması */
 if(tam>.01){vec3 P=vec3(0.,H*1.012,0.)-ro;float z=dot(P,cZ);vec2 a=(vec2(dot(P,cX),dot(P,cY))/z*ofs.xy+ofs.zw)*.5+.5;vec2 q=(v-a)*ek;float r=length(q);float an=atan(q.y,q.x);float ys=exp(-abs(q.x)*160.)*exp(-abs(q.y)*13.)+exp(-abs(q.y)*160.)*exp(-abs(q.x)*13.);vec2 qr=vec2(q.x+q.y,q.x-q.y)*.707;ys+=.5*(exp(-abs(qr.x)*220.)*exp(-abs(qr.y)*24.)+exp(-abs(qr.y)*220.)*exp(-abs(qr.x)*24.));float gl=exp(-r*r*900.)*1.4+.018/(r*r*60.+.05)+ys*1.1;yz=vec3(1.,.86,.56)*gl*tam*(.55+.10*sin(t*1.7));}
 c=max(c,0.);c=mix(vec3(dot(c,vec3(.3,.55,.15))),c,1.12);c=max(c,0.)*(kod>1.5?.8:1.);c*=kod<1.5?1.22:1.;c=(c*(2.51*c*.62+.03))/(c*(2.43*c*.62+.59)+.14);c=c+yz*(1.-c*.8);vec2 q=v-.5;c*=1.-.28*dot(q,q);c+=(h1(v*en+fract(t))-.5)*.012;o=vec4(c*(1.-gece),1.);}`.replaceAll('PKAP','.945');
/* uçan kaplama taşı */
const TASVS=`layout(location=0) in vec4 a;layout(location=1) in vec4 b;/* a: yüz,u,y,ilerleme b: rastgele */uniform vec3 ro,cX,cY,cZ;uniform vec4 ofs;out vec3 nn;out float pr,ry;out vec2 uv;
const vec3 K[8]=vec3[8](vec3(-1,-1,-1),vec3(1,-1,-1),vec3(1,1,-1),vec3(-1,1,-1),vec3(-1,-1,1),vec3(1,-1,1),vec3(1,1,1),vec3(-1,1,1));const int I[36]=int[36](4,5,6,4,6,7,1,0,3,1,3,2,5,1,2,5,2,6,0,4,7,0,7,3,7,6,2,7,2,3,0,1,5,0,5,4);
vec3 dis(int k,vec3 q){return k==0?vec3(q.z,q.y,q.x):k==1?vec3(-q.z,q.y,-q.x):k==2?vec3(-q.x,q.y,q.z):vec3(q.x,q.y,-q.z);}
mat3 don(vec3 e,float a){float s=sin(a),c=cos(a),d=1.-c;return mat3(d*e.x*e.x+c,d*e.x*e.y+e.z*s,d*e.x*e.z-e.y*s,d*e.x*e.y-e.z*s,d*e.y*e.y+c,d*e.y*e.z+e.x*s,d*e.x*e.z+e.y*s,d*e.y*e.z-e.x*s,d*e.z*e.z+c);}
void main(){int id=I[gl_VertexID];vec3 c=K[id];vec3 nf=normalize(vec3(0,1./1.273,1.)),up=normalize(vec3(0,1.,-1./1.273));int f=gl_VertexID/6;vec3 n=f==0?vec3(0,0,1):f==1?vec3(0,0,-1):f==2?vec3(1,0,0):f==3?vec3(-1,0,0):f==4?vec3(0,1,0):vec3(0,-1,0);
 float p=a.w,g=1.-p;float e=g*g*(1.8*g+.2);mat3 D=don(normalize(b.xyz-.5+.01),e*(5.+4.*b.w));float bu=mix(1.35,1.,p);c=D*(c*vec3(.0246,.0178,.0062)*bu);n=D*n;vec3 m=vec3(a.y,a.z,1.012-a.z/1.273);vec3 q=m+vec3(c.x,0,0)+up*c.y+nf*(c.z-.005)+nf*e*(.34+.3*b.x)+vec3((b.y-.5)*1.1,.62+.4*b.z,0.)*e;vec3 w=dis(int(a.x),q);nn=dis(int(a.x),n.x*vec3(1,0,0)+n.y*up+n.z*nf);pr=p;ry=b.w;uv=c.xy;
 vec3 P=w-ro;float z=dot(P,cZ);gl_Position=vec4(vec2(dot(P,cX),dot(P,cY))*ofs.xy+ofs.zw*z,z*.1,z);}`;
const TASFS=`in vec3 nn;in float pr,ry;in vec2 uv;out vec4 o;uniform vec3 gun;void main(){vec3 n=normalize(nn);float l=max(dot(n,gun),0.);float ak=smoothstep(.42,.02,gun.y);vec3 c=mix(vec3(.94,.90,.83),vec3(1.),ry)*(mix(vec3(2.0,1.70,1.26),vec3(2.5,1.08,.40),ak)*l*.8+vec3(.40,.44,.55)*(.7+.3*n.y));c+=vec3(1.,.72,.30)*.35*smoothstep(.0,.6,pr);c=(c*(2.51*c*.62+.03))/(c*(2.43*c*.62+.59)+.14);float f=smoothstep(0.,.18,pr);o=vec4(c*f,f);}`;
/* taşın ardından savrulan ışıltılı toz */
const TOZVS=`layout(location=0) in vec4 a;layout(location=1) in vec4 b;uniform vec3 ro,cX,cY,cZ;uniform vec4 ofs;uniform float bo;out float f;void main(){vec3 P=a.xyz-ro;float z=dot(P,cZ);gl_Position=vec4(vec2(dot(P,cX),dot(P,cY))*ofs.xy+ofs.zw*z,0.,z);float y=a.w;f=y*(.45+.55*sin(b.x*60.+y*34.));gl_PointSize=bo*(.5+1.3*b.y*b.y)*(.4+.6*y);}`;
const TOZFS=`in float f;out vec4 o;void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);float s=exp(-r*7.)+.35*exp(-abs(q.x)*11.)*exp(-r*2.)+.35*exp(-abs(q.y)*11.)*exp(-r*2.);o=vec4(vec3(1.,.80,.42)*s*max(f,0.),0.);}`;
class Piramit{
  constructor(c,kod=0){this.c=c;this.kod=kod;this.az=.62;this.el=.10;this.gA=-.4;this.gE=.62;this.M=new Uint8Array(96*PNR);this.uc=[];this.kuy=[];this.toz=[];this.tam=0;this.kapy=9;this.dalga=-1;this.lns=[.5,.5,.1,0];this.bul=[0,0,0,0,0];this.sec=-1;this.kal=1;this.yer=.30;this.bu=1;this.say=0;
    /* mask: 0 boş, 128 yeni kondu, 255 yerleşik; hücre listesi */
    this.H=[];for(let f=0;f<2;f++)for(let r=0;r<PNR;r++){const y=(r+.5)*PH/PNR,w=1.012-r/PNR;for(let c=0;c<48;c++){const u0=(c-(r%2)*.5)*.05-1.02;if(u0+.05>-w&&u0<w)this.H.push({f,r,c,u:u0+.025,y,d:0})}}this.top=this.H.length}
  kur(){if(this.g||this.yok)return;const g=this.g=GL.ac(this.c,{alpha:false,preserveDrawingBuffer:true});if(!g){this.yok=1;return}this.P=GL.prog(g,GL.tam,PIRFS);this.va=g.createVertexArray();const t=this.mt=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texStorage2D(g.TEXTURE_2D,1,g.R8,96,PNR);[g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER].forEach(k=>g.texParameteri(g.TEXTURE_2D,k,g.NEAREST));
    if(this.kod===1){this.T=GL.prog(g,TASVS,TASFS);this.Z=GL.prog(g,TOZVS,TOZFS);const yap=b=>{const v=g.createVertexArray(),B=g.createBuffer();g.bindVertexArray(v);g.bindBuffer(g.ARRAY_BUFFER,B);g.bufferData(g.ARRAY_BUFFER,900*32,g.DYNAMIC_DRAW);for(let i=0;i<2;i++){g.enableVertexAttribArray(i);g.vertexAttribPointer(i,4,g.FLOAT,false,32,i*16);b&&g.vertexAttribDivisor(i,1)}return[v,B]};this.tv=yap(1);this.zv=yap(0)}
    this.iyi=1;this.mk=1;this.hd=/[?&]hd/.test(location.search)}
  /* telefon yetişemezse önce ikinci örnek, sonra çözünürlük düşer */
  olc(M){if(this.hd){this.iki=1;return}const n=performance.now(),f=n-(this.sn0||n);this.sn0=n;if(f<=0||f>3000)return;this.yv=(this.yv||0)+(f>27?f:-f*.6);if(this.yv<0)this.yv=0;if(this.yv>700||f>420){this.yv=0;this.sv=Math.min(4,(this.sv||0)+(f>420?3:1));this.kal=[1,1,.78,.6,.45][this.sv];this.boyut(M)}this.iki=!this.sv}
  boyut(M){if(!this.iyi)return;this.W=M.W;this.Hh=M.H;this.o=tuval(this.c,M,2*this.kal)}
  kam(){const A=this.W/this.Hh,az=this.az,el=this.el,D=this.D||5.2,hed=[this.hx||0,.42,0],ce=Math.cos(el),R=[hed[0]+Math.sin(az)*ce*D,hed[1]+Math.sin(el)*D,hed[2]+Math.cos(az)*ce*D];if(R[1]<.05)R[1]=.05;let F=hed.map((v,i)=>v-R[i]);const n=Math.hypot(...F);F=F.map(v=>v/n);const X=[-F[2],0,F[0]],m=Math.hypot(X[0],X[2]);X[0]/=m;X[2]/=m;const Y=[X[1]*F[2]-X[2]*F[1],X[2]*F[0]-X[0]*F[2],X[0]*F[1]-X[1]*F[0]];
    /* genişliğe sığdır; yatayda yüksekliğe */const f=Math.min(this.gn||3.3,D*.62*A)*this.bu,sx=f/A,sy=f;const k=Math.min(1,(D*.60)/ (1.41*f/A))||1;this.sx=Math.min(sx,(D*.97)/1.41);this.sy=this.sx*A;if(this.sy*.95/D>1.15){this.sy=1.15*D/.95;this.sx=this.sy/A}this.R=R;this.F=F;this.X=X;this.Y=Y;this.oy=this.yer*2-1+ .42*0;
    const e=this.gE,a=az+this.gA;this.G=[Math.sin(a)*Math.cos(e),Math.sin(e),Math.cos(a)*Math.cos(e)];if(this.gS){const s=this.gS;this.G=[Math.sin(s)*Math.cos(e),Math.sin(e),Math.cos(s)*Math.cos(e)]}}
  ek(p){const P=p.map((v,i)=>v-this.R[i]),d=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],z=d(P,this.F);return[((d(P,this.X)/z*this.sx)+1)/2*this.W,(1-((d(P,this.Y)/z*this.sy+this.oy)+1)/2)*this.Hh]}
  isin(x,y){const sx=(x/this.W*2-1)/this.sx,sy=((1-y/this.Hh)*2-1-this.oy)/this.sy;const d=this.F.map((v,i)=>v+this.X[i]*sx+this.Y[i]*sy),n=Math.hypot(...d);return d.map(v=>v/n)}
  vur(x,y){const d=this.isin(x,y),a=this.R,N=[[1,0],[-1,0],[0,1],[0,-1]];let g=-1e9,s=1e9,k=0;N.forEach((n,i)=>{const m=n[0]*d[0]+d[1]/PH+n[1]*d[2],b=(1.012-(n[0]*a[0]+a[1]/PH+n[1]*a[2]))/m;if(m<0){if(b>g){g=b;k=i}}else s=Math.min(s,b)});if(d[1]<0)s=Math.min(s,-a[1]/d[1]);if(s<=g||g<0)return null;const p=a.map((v,i)=>v+d[i]*g);return{k,u:[p[2],-p[2],-p[0],p[0]][k],y:p[1],p}}
  /* fırça: çevredeki boş yerlere taş çağır */
  surt(h,r=.15,n=16){const f=h.k>>1;let s=0;const L=this.H.filter(q=>!q.d&&q.f===f&&q.y<PH*.925&&Math.hypot(q.u-h.u,(q.y-h.y)*1.15)<r);for(let i=0;i<n&&L.length;i++){const q=L.splice(Math.random()*L.length|0,1)[0];q.d=1;this.uc.push({q,k:h.k,t:-Math.random()*.16,b:[Math.random(),Math.random(),Math.random(),Math.random()]});this.say++;s++}return s}
  bitir(){this.bit=1;const L=this.H.filter(q=>!q.d&&q.y<PH*.945);const g=this.gorunen();L.forEach(q=>{q.d=1;this.uc.push({q,k:q.f?g[1]:g[0],t:-(q.y/PH)*1.3-Math.random()*.25,b:[Math.random(),Math.random(),Math.random(),Math.random()]});this.say++})}
  gorunen(){return[this.R[0]>0?0:1,this.R[2]>0?2:3]}
  /* güneşi, kameraya bakan yüzde parlayacak yere götürür */
  ayna(sap=.10){const az=this.az;let b=null;[0,1,2,3].forEach(k=>{const a=k*Math.PI/2,d=Math.atan2(Math.sin(az-a),Math.cos(az-a));if(!b||Math.abs(d)<Math.abs(b[1]))b=[a,d]});const n=[.786*Math.sin(b[0]),.618,.786*Math.cos(b[0])],v=[Math.sin(az)*.995,.1,Math.cos(az)*.995],q=2*(n[0]*v[0]+n[1]*v[1]+n[2]*v[2]),s=n.map((x,i)=>x*q-v[i]);return[Math.atan2(s[0],s[2])+sap,Math.asin(s[1])-.07]}
  sifirla(){this.H.forEach(q=>q.d=0);this.M.fill(0);this.uc=[];this.toz=[];this.tam=0;this.kapy=9;this.dalga=-1;this.bit=0;this.say=0;this.mk=1;this.oturt=0}
  yuru(dt){const M=this.M;for(let i=0;i<M.length;i++)if(M[i]&&M[i]<255){M[i]=Math.min(255,M[i]+Math.max(1,dt*210));this.mk=1}
    for(let i=this.uc.length;i--;){const u=this.uc[i];u.t+=dt/.62;if(u.t>=1){this.uc.splice(i,1);M[u.q.c+(u.q.f?48:0)+u.q.r*96]=128;this.mk=1;this.kon?.(u);if(this.toz.length<800)for(let j=0;j<2;j++)this.toz.push(this.tane(u,1))}else if(u.t>.1&&this.toz.length<800&&Math.random()<.35)this.toz.push(this.tane(u,u.t))}
    for(let i=this.toz.length;i--;){const z=this.toz[i];z.p[0]+=z.v[0]*dt;z.p[1]+=z.v[1]*dt;z.p[2]+=z.v[2]*dt;z.v[1]-=dt*.10;if((z.y-=dt*1.3)<=0)this.toz.splice(i,1)}
    if(this.oturt){this.oturt+=dt;const q=kis(this.oturt/1.5,0,1);this.kapy=q<1?Math.pow(1-q,2.2)*1.5+.0011:0;if(q>=1){if(!this.vurdu){this.vurdu=1;this.oturdu?.();this.H.forEach(h=>{M[h.c+(h.f?48:0)+h.r*96]=255});this.mk=1;this.dalga=1.15}this.tam=Math.min(1,this.tam+dt*.9);this.dalga-=dt*.62}}else this.vurdu=0}
  tane(u,p){const g=1-p,e=g*g*(1.8*g+.2),q=u.q,nf=[0,.6178,.7863],m=[q.u+(u.b[1]-.5)*1.1*e,q.y+nf[1]*e*(.34+.3*u.b[0])+(.62+.4*u.b[2])*e,1.02-q.y/PH+nf[2]*e*(.34+.3*u.b[0])],k=u.k,w=k===0?[m[2],m[1],m[0]]:k===1?[-m[2],m[1],-m[0]]:k===2?[-m[0],m[1],m[2]]:[m[0],m[1],-m[2]],r=()=>(Math.random()-.5);return{p:[w[0]+r()*.03,w[1]+r()*.03,w[2]+r()*.03],v:[r()*.16,r()*.14,r()*.16],y:.5+Math.random()*.5,b:[Math.random(),Math.random()]}}
  ciz(t){if(!this.iyi)return;const g=this.g,c=this.c,u=this.P.u;this.kam();if(this.mk){g.bindTexture(g.TEXTURE_2D,this.mt);g.pixelStorei(g.UNPACK_ALIGNMENT,1);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,false);g.texSubImage2D(g.TEXTURE_2D,0,0,0,96,PNR,g.RED,g.UNSIGNED_BYTE,this.M);this.mk=0}
    g.viewport(0,0,c.width,c.height);g.disable(g.BLEND);const or=P=>{g.useProgram(P.p);const u=P.u;u.ro&&g.uniform3fv(u.ro,this.R);u.cX&&g.uniform3fv(u.cX,this.X);u.cY&&g.uniform3fv(u.cY,this.Y);u.cZ&&g.uniform3fv(u.cZ,this.F);u.gun&&g.uniform3fv(u.gun,this.G);u.ofs&&g.uniform4f(u.ofs,this.sx,this.sy,0,this.oy)};
    or(this.P);g.bindVertexArray(this.va);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.mt);const s=(n,v)=>u[n]&&g.uniform1f(u[n],v);u.ms&&g.uniform1i(u.ms,0);g.uniform2f(u.en,c.width,c.height);s('t',t);s('kod',this.kod);s('kap',this.say?1:0);s('kapy',this.kapy);s('tam',this.tam);s('dalga',this.dalga);s('gece',this.kara||0);s('iki',this.iki?1:0);u.lns&&g.uniform4f(u.lns,...this.lns);u.bul&&g.uniform1fv(u.bul,this.bul);s('sec',this.sec);g.drawArrays(g.TRIANGLES,0,3);
    if(this.kod===1&&(this.uc.length||this.toz.length)){g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);const U=this.uc.filter(q=>q.t>0).slice(0,900);if(U.length){const D=new Float32Array(U.length*8);U.forEach((q,i)=>D.set([q.k,q.q.u,q.q.y,q.t,...q.b],i*8));or(this.T);g.bindVertexArray(this.tv[0]);g.bindBuffer(g.ARRAY_BUFFER,this.tv[1]);g.bufferSubData(g.ARRAY_BUFFER,0,D);g.enable(g.CULL_FACE);g.drawArraysInstanced(g.TRIANGLES,0,36,U.length);g.disable(g.CULL_FACE)}
      const Z=this.toz.slice(0,900);if(Z.length){const D=new Float32Array(Z.length*8);Z.forEach((q,i)=>D.set([...q.p,q.y,...q.b,0,0],i*8));or(this.Z);g.uniform1f(this.Z.u.bo,9*this.o);g.bindVertexArray(this.zv[0]);g.bindBuffer(g.ARRAY_BUFFER,this.zv[1]);g.bufferSubData(g.ARRAY_BUFFER,0,D);g.drawArrays(g.POINTS,0,Z.length)}g.disable(g.BLEND)}}
}
