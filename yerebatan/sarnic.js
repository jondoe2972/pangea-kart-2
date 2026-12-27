/* sarnic.js: Yerebatan Sarnıcı'nın üç boyutlu canlandırması. Birim metre. Sahnede gerçekteki gibi 28'erli 12 sırada 336 sütun vardır.
   Sütun, kemer ve tonozlar tek gölgelendiricide hücre hücre aranır; su yüzeyinde ışın bir kez yansır. */
'use strict';
const SR_DOKU=`in vec2 v;out vec4 o;uniform float tur;
float h1(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
float gp(vec2 q,float p){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);
#define H(a,b) h1(mod(i+vec2(a,b),p)+.5)
return mix(mix(H(0,0),H(1,0),f.x),mix(H(0,1),H(1,1),f.x),f.y);}
float fp(vec2 q,float p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*gp(q,p);q*=2.;p*=2.;a*=.5;}return s/.97;}
/* sütun başlığı: köşeye ve yüksekliğe göre yarıçap. s=0 kenger yapraklı, s=1 sade */
float yap(float a,float y,float n,float kay,float y0,float y1,float kalin,float uc){float P=6.28318/n,k=(fract(a/P+kay)-.5)*P;float h=(y-y0)/(y1-y0);if(h<0.||h>1.)return 0.;
 float g=.205*(1.-pow(abs(h-.42)/.62,2.6))*(1.+.17*abs(sin(h*17.)));float x=abs(k)*.40/max(g,.02);if(x>1.)return 0.;float kenar=smoothstep(1.,.72,x);
 return kenar*(kalin+uc*pow(h,2.2)*smoothstep(1.,.90,h)*(1.-.35*x*x)-.016*smoothstep(.16,.0,x)-.013*smoothstep(.3,1.,abs(sin(x*7.+h*9.)))*(1.-h*.4));}
float bas(vec2 q){float a=q.x*1.570796,y=q.y*2.;float A=a-.785398;float kr=1./max(abs(cos(a)),abs(sin(a)));if(q.y>=.5){/* sade */y-=1.;float s=smoothstep(.08,.80,y);float R=mix(.37,.475*min(kr,1.30),s);if(y>.82)R=.50*min(kr,1.33);if(y<.07)R=.395;return R;}
 float R=mix(.345,.41,smoothstep(.0,.85,y));if(y<.05)R=.385;
 R=max(R,.350+yap(a,y,8.,.5,.05,.47,.035,.135));R=max(R,.360+yap(a,y,8.,.0,.07,.76,.030,.150));
 {float kd=abs(A)*.55;vec2 w=vec2(kd,(y-.755)*.95);float l=length(w);float v=smoothstep(.135,.115,l);R=max(R,v*(.55-.022*smoothstep(.3,.9,sin(l*95.)))+(1.-v)*.3);}
 if(y>.84){float ic=.045*pow(cos(2.*a),2.)*step(0.,1.);float K=.475*min(kr,1.31)-ic;float cc=min(a,1.570796-a);K+=.035*smoothstep(.13,.10,cc)*smoothstep(.85,.89,y);R=K-.018*smoothstep(.915,.925,y)*smoothstep(.945,.935,y);}
 return R;}
void main(){if(tur<.5){/* tuğla: 1,44 m'lik karo, ince Bizans tuğlası ve kalın harç */
  vec2 q=v*vec2(4.,20.);vec2 w=vec2(fp(v*6.,6.),fp(v.yx*6.+2.,6.))-.5;q+=w*vec2(.16,.55);float s=floor(q.y);q.x+=h1(vec2(mod(s,20.),3.));vec2 b=vec2(mod(floor(q.x),4.),mod(s,20.)),f=fract(q);
  float n=fp(v*32.,32.),dx=min(f.x,1.-f.x)*.36,dy=min(f.y,1.-f.y)*.072,e=min(dx,dy)+(fp(v.yx*40.,40.)-.5)*.016,k=h1(b),br=smoothstep(.0075,.0125,e);
  vec3 c=mix(vec3(.36,.150,.085),vec3(.60,.31,.185),k);c=mix(c,vec3(.23,.115,.085),step(.86,h1(b+7.)));c*=.72+.56*n;vec3 h=vec3(.56,.50,.415)*(.62+.66*fp(v*24.,24.));
  c=mix(h,c,br);float ki=smoothstep(.52,.78,fp(v*3.,3.));c=mix(c,vec3(.68,.65,.57)*(.75+.4*n),ki*.42);c*=mix(1.,.58,smoothstep(.55,.80,fp(v.yx*2.+1.,2.)));
  o=vec4(sqrt(c),br*(.62+.38*n)*.8+.2*n);}
 else if(tur<1.5){/* mermer */float n=fp(v*4.,4.),m=fp(v*vec2(3.,2.)+vec2(n*.9,fp(v.yx*3.,3.)*.6),1e4);float d=pow(1.-abs(2.*fract(v.y*2.+v.x+n*1.9)-1.),9.);float p=fp(v*48.,48.);
  vec3 c=mix(vec3(.50,.52,.485),vec3(.80,.81,.765),n);c=mix(c,vec3(.40,.43,.41),d*.42);c=mix(c,vec3(.50,.42,.30),smoothstep(.56,.80,fp(v*vec2(6.,2.),6.))*.35);c*=.80+.36*p;float cu=smoothstep(.64,.80,fp(v*40.+3.,40.))*smoothstep(.42,.62,fp(v*5.,5.));c*=1.-.30*cu;c*=mix(vec3(1.),vec3(.80,.77,.70),smoothstep(.45,.75,fp(v*vec2(7.,3.)+1.,1e4)));
  o=vec4(sqrt(c),.80*p+.20-.35*cu);}
 else{float R=bas(v),e=.004;float ra=(bas(v+vec2(e,0.))-bas(v-vec2(e,0.)))/(2.*e*1.5708),ry=(bas(v+vec2(0.,e))-bas(v-vec2(0.,e)))/(4.*e);float or=0.;for(int i=0;i<8;i++){float a=float(i)*.785;or+=max(bas(v+vec2(cos(a),sin(a)*.6)*.03)-R,0.);}
  o=vec4((R-.30)/.42,.5+clamp(ra/max(R,.1),-3.,3.)/6.,.5+clamp(ry,-3.,3.)/6.,clamp(1.-or*3.2,0.,1.));}}`;
const SR_ANA=`in vec2 v;out vec4 o;uniform vec2 en;uniform vec3 cam,fen,kov;uniform mat3 yon;uniform float tf,t,on,fg,sandal,kay;uniform vec4 san;uniform vec4 hal[4];uniform vec4 bal[2];uniform sampler2D tt,tm,tb,tl;
const float S=4.9,A=2.45,YS=7.7,RV=2.45,RA=2.02,BW=.36,RC=.36,YB=6.2,YT=7.18,RH=.55,YF=12.4,YC=10.16,YG=10.10;
struct H{float t;float m;vec3 n;vec2 u;vec2 c;float a;};
float h1(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
float cik(float x,float y,float a,float b,float R){float A2=a*a+b*b,B=x*a+y*b,C=x*x+y*y-R*R,h=B*B-A2*C;return h<0.?-1.:(-B+sqrt(h))/max(A2,1e-9);}
float basR(vec2 w,float y,float s,out vec4 k){float a=atan(w.x,w.y);if(y>YT){float kr=1./max(abs(sin(a)),abs(cos(a)));k=vec4(0.,.5,.5,1.);return mix(.41,.49,(y-YT)/(YS-YT))*min(kr,1.38);}
 vec2 u=vec2(fract(a/1.570796),(clamp((y-YB)/(YT-YB),.012,.988)+s)*.5);k=textureLod(tb,u,0.);return .30+.42*k.r;}
void kolon(vec3 q0,vec3 d,inout H h){float L=length(d.xz);if(L<1e-4)return;vec2 dn=d.xz/L,p=q0.xz/S,i=floor(p),s=vec2(dn.x<0.?-1.:1.,dn.y<0.?-1.:1.),iv=S/max(abs(dn),vec2(1e-5)),tx=(s*(i-p)+max(s,0.))*iv;
 for(int k=0;k<34;k++){if(i.x>-6.5&&i.x<5.5&&i.y>-14.5&&i.y<13.5){vec2 c=(i+.5)*S,q=q0.xz-c;float e=dot(q,dn),f=dot(q,q)-e*e;
   if(f<.50){if(f<RC*RC){float g=(-e-sqrt(RC*RC-f))/L,y=q0.y+d.y*g;if(g>0.&&g<h.t&&y<YB){vec2 n=(q+d.xz*g)/RC;h.t=g;h.m=1.;h.n=vec3(n.x,0.,n.y);h.u=vec2(atan(n.x,n.y),y);h.c=c;h.a=1.;return;}}
    float r=sqrt(.50-f),t0=(-e-r)/L,t1=(-e+r)/L,dy=abs(d.y)<1e-4?1e-4:d.y,ya=(YB-q0.y)/dy,yb=(YS-q0.y)/dy;t0=max(max(t0,min(ya,yb)),0.);t1=min(t1,max(ya,yb));
    if(t0<t1&&t0<h.t){float ty=h1(c*.37+3.1)<.46?0.:1.,g=t0,R;vec4 z;bool x=false;vec3 P;vec2 w;for(int j=0;j<18;j++){P=q0+d*g;w=P.xz-c;R=basR(w,P.y,ty,z);float u=length(w)-R;if(u<.004){x=true;break;}g+=max(u*.60,.010);if(g>t1)break;}
     if(x&&g<h.t){vec2 er=normalize(w);vec3 n=vec3(er.x,0.,er.y);if(P.y<YT){vec3 et=vec3(er.y,0.,-er.x);n=normalize(n-et*(z.g-.5)*6.-vec3(0.,1.,0.)*(z.b-.5)*6.);}else{n=abs(w.x)>abs(w.y)?vec3(sign(w.x),-.16,0.):vec3(0.,-.16,sign(w.y));n=normalize(n);}
      if(g<=t0+.0001&&P.y>YB+.01&&abs(d.y)>.3)n=vec3(0.,-sign(d.y),0.);h.t=g;h.m=2.;h.n=n;h.u=vec2(atan(w.x,w.y),P.y);h.c=c;h.a=z.a;return;}}}}
  float g;if(tx.x<tx.y){g=tx.x;tx.x+=iv.x;i.x+=s.x;}else{g=tx.y;tx.y+=iv.y;i.y+=s.y;}g/=L;if(g>h.t||(d.y>0.&&q0.y+d.y*g>YS)||(d.y<0.&&q0.y+d.y*g<0.))return;}}
/* kemer kuşağı [a,b] aralığında: açıklığı z yönünde */
void kemer(float u0,float u1,float g,float z,float dz,float Y,float dy,float yan,inout float e,inout float m){if(u1<=u0)return;float a=z+dz*u0,b=Y+dy*u0;if(a*a+b*b>RA*RA*1.0005){if(u0<e){e=u0;m=u0>g+.001?5.+yan:4.+yan*.5;}}else{float x=cik(z,Y,dz,dy,RA);if(x<u1&&x<e){e=x;m=4.+yan*.5;}}}
void tonoz(vec3 q0,vec3 d,inout H h){if(d.y<.0004&&q0.y<YS)return;float g=q0.y>=YS?0.:(YS-q0.y)/d.y;for(int k=0;k<16;k++){if(g>=h.t)return;vec3 P=q0+d*(g+1e-4);vec2 c=floor(P.xz/S+.5)*S,q=q0.xz-c,s=vec2(d.x<0.?-1.:1.,d.z<0.?-1.:1.),dd=vec2(abs(d.x)<1e-5?1e-5*s.x:d.x,abs(d.z)<1e-5?1e-5*s.y:d.z),tk=(s*A-q)/dd;float ge=min(tk.x,tk.y),Y=q0.y-YS,ly=P.y-YS;vec2 l=P.xz-c;
  float tz=cik(q.x,Y,d.x,d.y,RV),tx=cik(q.y,Y,d.z,d.y,RV),e,m;bool iz=l.x*l.x+ly*ly<RV*RV,ix=l.y*l.y+ly*ly<RV*RV;
  if(iz){e=tz;m=3.;float a=q.y+d.z*e,b=Y+d.y*e;if(a*a+b*b<RV*RV){e=tx;m=3.5;}}else if(ix){e=tx;m=3.5;float a=q.x+d.x*e,b=Y+d.y*e;if(a*a+b*b<RV*RV){e=tz;m=3.;}}else{e=g;m=abs(l.x)<abs(l.y)?3.:3.5;}
  vec2 ta=(-s*(A-BW)-q)/dd,tb_=(s*(A-BW)-q)/dd;kemer(g,min(ta.x,ge),g,q.y,d.z,Y,d.y,0.,e,m);kemer(max(tb_.x,g),ge,g,q.y,d.z,Y,d.y,0.,e,m);kemer(g,min(ta.y,ge),g,q.x,d.x,Y,d.y,1.,e,m);kemer(max(tb_.y,g),ge,g,q.x,d.x,Y,d.y,1.,e,m);
  if(e<=ge){if(e>=h.t)return;vec3 Q=q0+d*e;if(Q.y<YS-.001)return;vec2 w=Q.xz-c;float y=Q.y-YS;h.t=e;h.c=c;h.a=1.;
   if(m<3.2){h.n=vec3(-w.x,-y,0.)/RV;h.u=vec2(atan(w.x,y)*RV,Q.z);h.m=3.;}else if(m<3.8){h.n=vec3(0.,-y,-w.y)/RV;h.u=vec2(atan(w.y,y)*RV,Q.x);h.m=3.;}
   else if(m<4.2){h.n=vec3(0.,-y,-w.y)/RA;h.u=vec2(Q.x,atan(w.y,y)*RA);h.m=4.;}else if(m<4.7){h.n=vec3(-w.x,-y,0.)/RA;h.u=vec2(Q.z,atan(w.x,y)*RA);h.m=4.;}
   else if(m<5.5){h.n=vec3(-s.x,0.,0.);h.u=vec2(length(vec2(w.y,y)),atan(w.y,y)*RA);h.m=4.;}else{h.n=vec3(0.,0.,-s.y);h.u=vec2(length(vec2(w.x,y)),atan(w.x,y)*RA);h.m=4.;}return;}
  g=ge;float yy=q0.y+d.y*g;if(yy>YS+RV+.02||(d.y<0.&&yy<YS))return;}}
/* sarnıcın içi */
H ara(vec3 q,vec3 d){H h;h.a=1.;h.c=vec2(0.);vec3 w=vec3(6.5*S,0.,14.5*S);vec2 s=vec2(d.x<0.?-1.:1.,d.z<0.?-1.:1.),k=(s*w.xz-q.xz)/vec2(abs(d.x)<1e-5?1e-5*s.x:d.x,abs(d.z)<1e-5?1e-5*s.y:d.z);h.t=min(k.x,k.y);h.m=6.;vec3 P=q+d*h.t;if(k.x<k.y){h.n=vec3(-s.x,0.,0.);h.u=vec2(P.z,P.y);}else{h.n=vec3(0.,0.,-s.y);h.u=vec2(P.x,P.y);}
 tonoz(q,d,h);kolon(q,d,h);
 if(h.m==3.&&dot(h.c,h.c)<1.){vec3 Q=q+d*h.t;if(dot(Q.xz,Q.xz)<RH*RH){float x=cik(q.x,q.z,d.x,d.z,RH);vec3 E=q+d*x;h.t=x;if(E.y<YF){h.m=7.;h.n=vec3(-E.x,0.,-E.z)/RH;h.u=vec2(atan(E.x,E.z)*RH*1.7,E.y);}else{h.m=16.;h.t=(YF-q.y)/d.y;h.n=vec3(0.,-1.,0.);}}}return h;}
/* bodrum ve kuyu ağzı */
H ust(vec3 q,vec3 d){H h;h.a=1.;h.c=vec2(0.);float g=0.;if(q.y>YF){vec3 w=vec3(2.1,0.,2.3);vec2 s=vec2(d.x<0.?-1.:1.,d.z<0.?-1.:1.),k=(s*w.xz-q.xz)/vec2(abs(d.x)<1e-5?1e-5*s.x:d.x,abs(d.z)<1e-5?1e-5*s.y:d.z);h.t=min(k.x,k.y);h.m=9.;vec3 P=q+d*h.t;if(k.x<k.y){h.n=vec3(-s.x,0.,0.);h.u=vec2(P.z,P.y);}else{h.n=vec3(0.,0.,-s.y);h.u=vec2(P.x,P.y);}
  if(d.y<0.){float e=(YF-q.y)/d.y;if(e<h.t){P=q+d*e;if(dot(P.xz,P.xz)>RH*RH){h.t=e;h.m=8.;h.n=vec3(0.,1.,0.);h.u=P.xz;return h;}g=e;}else return h;}else return h;}
 float x=cik(q.x,q.z,d.x,d.z,RH);vec3 E=q+d*x;if(E.y>YG||d.y>0.){h.t=x;h.m=7.;h.n=vec3(-E.x,0.,-E.z)/RH;h.u=vec2(atan(E.x,E.z)*RH*1.7,E.y);if(E.y>YF){h.m=16.;h.t=(YF-q.y)/d.y;}return h;}
 float e=(YG-q.y)/d.y;h=ara(q+d*e,d);h.t+=e;return h;}
/* kova, ip ve fener: p kovanın ortasına göre */
float kap(vec3 p,vec3 a,vec3 b,float r){vec3 q=p-a,e=b-a;return length(q-e*clamp(dot(q,e)/dot(e,e),0.,1.))-r;}
vec2 iki(vec2 a,vec2 b){return a.x<b.x?a:b;}
vec2 kova(vec3 p){float r=length(p.xz),a=atan(p.x,p.z),R=mix(.128,.170,clamp((p.y+.17)/.34,0.,1.)),st=abs(fract(a*2.2282+.5)-.5)/2.2282*r;
 float w=max(abs(r-R+.008)-.009-.0025*smoothstep(.0,.012,st),abs(p.y)-.17);w=min(w,max(r-R,abs(p.y+.145)-.012));vec2 k=vec2(w*.9,10.);
 k=iki(k,vec2(max(abs(r-R-.004)-.005,min(abs(p.y-.115),abs(p.y+.095))-.014)*.9,11.));float b=length(vec2(length(p.xy-vec2(0.,.15))-.172,p.z))-.0065;if(p.y<.13)b=max(b,.13-p.y);k=iki(k,vec2(b,11.));
 vec3 q=p-vec3(0.,.52,0.);float rr=length(q.xz);float cam_=max(rr-.050,abs(q.y)-.062);k=iki(k,vec2(cam_,14.));k=iki(k,vec2(max(rr-mix(.066,.018,clamp((q.y-.062)/.055,0.,1.)),abs(q.y-.09)-.028),11.));k=iki(k,vec2(max(rr-.064,abs(q.y+.072)-.012),11.));
 float u=mod(atan(q.x,q.z)+.7854,1.5708)-.7854;k=iki(k,vec2(max(length(vec2(rr*sin(u),rr*cos(u)-.057))-.0045,abs(q.y)-.066),11.));
 k=iki(k,vec2(max(length(p.xz)-.011-.0022*sin(p.y*150.+a*3.),-p.y+.32),12.));k=iki(k,vec2(max(length(p.xz)-.012,abs(q.y-.02)-.095)+.02*step(q.y,.115),12.));return k;}
/* sandal: p.z ileri, bakan ortada oturur */
vec2 kayik(vec3 p){float f=p.z/2.8,F=clamp(f,-.6,1.),w=.66*(1.-F*F*abs(F)),g=.30+.17*max(F,0.)*F*F;float yy=clamp((p.y+.12)/(g+.12),0.,1.),W=w*(.70+.30*yy);
 float s=max(abs(abs(p.x)-W)-.016,max(p.y-g,-p.y-.12));s=max(s,max(p.z-2.84,-p.z-1.5));vec2 k=vec2(s*.72,13.);k=iki(k,vec2(max(max(abs(p.z+1.48)-.02,abs(p.x)-W),max(p.y-g,-p.y-.1)),13.1));k=iki(k,vec2((length(vec2((abs(p.x)-w)*.8,p.y-g))-.030)*.72+max(max(p.z-2.8,-p.z-1.5),0.),13.5));
 k=iki(k,vec2(max(max(abs(p.y-.015)-.015,abs(p.x)-W),-p.z-1.5)*.8,13.2));k=iki(k,vec2(max(max(abs(p.y-.30)-.017,abs(p.z-1.72)-.12),abs(p.x)-W),13.6));
 for(int i=0;i<3;i++){float z=1.25+float(i)*.48;k=iki(k,vec2(max(max(abs(p.z-z)-.020,abs(abs(p.x)-W+.028)-.018),p.y-g+.02)*.7,13.4));}
 k=iki(k,vec2(kap(p,vec3(0.,-.1,2.80),vec3(0.,.62,2.88),.034)*.9,13.5));vec3 a=vec3(.34,.30,2.05);k=iki(k,vec2(min(kap(p,a,a+vec3(.07,.72,.02),.011),kap(p,a+vec3(.07,.72,.02),a+vec3(-.03,.79,.03),.010)),11.));
 vec3 q=p-vec3(.31,.93,2.08);float rr=length(q.xz);k=iki(k,vec2(max(rr-.050,abs(q.y)-.062),14.));k=iki(k,vec2(max(rr-mix(.066,.018,clamp((q.y-.062)/.055,0.,1.)),abs(q.y-.09)-.028),11.));k=iki(k,vec2(max(rr-.064,abs(q.y+.072)-.012),11.));return k;}
vec3 sanP(vec3 P){vec2 q=P.xz-san.xy;return vec3(q.y*san.z-q.x*san.w,P.y-.03,q.x*san.z+q.y*san.w);}/* z ileri */
vec3 sanD(vec3 d){return vec3(d.z*san.z-d.x*san.w,d.y,d.x*san.z+d.z*san.w);}
void cisim(vec3 q,vec3 d,inout H h,bool sn){vec3 c=kov+vec3(0.,.30,0.),e=q-c;float b=dot(e,d),f=dot(e,e)-b*b;
 /* ip: kovadan bodruma kadar */vec2 z=q.xz-kov.xz;float L=length(d.xz);if(L>1e-3){float u=-dot(z,d.xz)/(L*L),y=q.y+d.y*u,k=length(z+d.xz*u),R=max(.012,u*tf*1.1/en.y);if(u>0.&&u<h.t&&y>kov.y+.60&&y<YF+2.6&&k<R){h.t=u;h.m=12.;h.a=.012/R;vec2 n=-normalize(d.xz);h.n=normalize(vec3(n.x,.3*sin(y*150.),n.y));h.u=vec2(0.,y);}}
 if(f<.40){float r=sqrt(.40-f),g=max(-b-r,.02),x=min(-b+r,h.t);for(int i=0;i<44&&g<x;i++){vec3 p=q+d*g-kov;vec2 k=kova(p);if(k.x<.0012){h.t=g;h.m=k.y;vec2 E=vec2(.0015,0.);h.n=normalize(vec3(kova(p+E.xyy).x-kova(p-E.xyy).x,kova(p+E.yxy).x-kova(p-E.yxy).x,kova(p+E.yyx).x-kova(p-E.yyx).x));h.u=vec2(atan(p.x,p.z),p.y);h.a=1.;break;}g+=max(k.x*.85,.0015);}}
 if(sn){vec3 p0=sanP(q),dd=sanD(d);float g=q.y>1.36?(1.36-q.y)/min(d.y,-1e-4):.35;vec3 w=p0-vec3(0.,.4,.66);float bb=dot(w,dd);if(q.y>1.7&&dot(w,w)-bb*bb>5.9)g=-1.;if(g>0.&&g<h.t)for(int i=0;i<56;i++){vec3 p=p0+dd*g;if(g>h.t||p.z>3.05||p.y<-.16||p.z<-1.7||(dd.y>0.&&p.y>1.35))break;vec2 k=kayik(p);if(k.x<.0016*max(g,1.)){h.t=g;h.m=k.y;vec2 E=vec2(.003,0.);vec3 n=normalize(vec3(kayik(p+E.xyy).x-kayik(p-E.xyy).x,kayik(p+E.yxy).x-kayik(p-E.yxy).x,kayik(p+E.yyx).x-kayik(p-E.yyx).x));h.n=vec3(n.z*san.z-n.x*san.w,n.y,n.x*san.z+n.z*san.w);h.u=vec2(p.x,p.z);h.a=1.;break;}g+=max(k.x,.004);}}}
/* sütun dibindeki lamba: ışık dalgası merkezden dışa sıra sıra yayılır */
float yanik(vec2 c){float x=on-length(c-vec2(0.,.0));return x<0.?0.:min(x/.9,1.)*(.62+.62*h1(c*.713+1.7))*(1.+1.6*exp(-x*.75));}
float golge(vec3 P,vec3 n,vec2 kc,float km){vec3 F=fen;float s=1.;if(F.y>YC&&P.y<YC){float k=(F.y-YC)/(F.y-P.y);s*=1.-smoothstep(RH-.07,RH+.09,length(mix(F,P,k).xz));}if(F.y<YF&&P.y>YF+.01){float k=(YF-F.y)/(P.y-F.y);s*=1.-smoothstep(RH-.05,RH+.07,length(mix(F,P,k).xz));}
 if(sandal<.5&&P.y<kov.y+.1){float k=(F.y-kov.y-.17)/max(F.y-P.y,.01);if(k<1.){float r=length(mix(F,P,k).xz-kov.xz);s*=mix(.10,1.,smoothstep(.13,.205,r));}}
 if(s<.01||P.y>YC||F.y>YS+1.8)return s;vec2 a=P.xz,b=F.xz-a;float L=length(b);if(L<.5)return s;vec2 dn=b/L,p=a/S,i=floor(p),g=vec2(dn.x<0.?-1.:1.,dn.y<0.?-1.:1.),iv=S/max(abs(dn),vec2(1e-5)),tx=(g*(i-p)+max(g,0.))*iv;
 for(int k=0;k<9;k++){vec2 c=(i+.5)*S,q=c-a;float e=dot(q,dn);if(e>.0&&e<L&&!(km>.5&&km<2.5&&dot(c-kc,c-kc)<.1)){float x=sqrt(max(dot(q,q)-e*e,0.)),pn=.018+.10*e/max(L-e,.4);float y=mix(P.y,F.y,e/L);float R=y>YB?.36+.13*(y-YB)/(YS-YB):RC;if(y<YS)s*=smoothstep(R-pn,R+pn,x);}
  float u;if(tx.x<tx.y){u=tx.x;tx.x+=iv.x;i.x+=g.x;}else{u=tx.y;tx.y+=iv.y;i.y+=g.y;}if(u>L||s<.01)break;}return s;}
vec3 bmp(vec3 n,sampler2D tx,vec2 u,vec3 T,vec3 B_,float k,float lod){float e=.0035,a=textureLod(tx,u,lod).a;vec2 g=vec2(textureLod(tx,u+vec2(e,0.),lod).a-a,textureLod(tx,u+vec2(0.,e),lod).a-a);return normalize(n-(T*g.x+B_*g.y)*k);}
const vec3 LF=vec3(1.,.63,.32),LL=vec3(1.,.455,.140);
vec3 boya(H h,vec3 P,vec3 d,float md){float m=h.m;vec3 n=h.n,al=vec3(.5);float is=.25,pr=22.,ao=h.a;float lod=clamp(-.45+log2(max(h.t,.2)*tf*2./en.y*620./max(abs(dot(n,d)),.22)),0.,7.);
 if(m==16.)return vec3(.020,.026,.024);
 if(m<2.5){float k=h1(h.c*.31+.7);vec2 u=vec2(h.u.x/6.28318+k,h.u.y/2.3+k*7.);vec4 x=textureLod(tm,u,max(lod-1.,0.));al=x.rgb*x.rgb*mix(vec3(.92,.98,.93),vec3(1.05,.98,.90),k);vec3 T=normalize(vec3(n.z,0.,-n.x));n=bmp(n,tm,u,T,vec3(0.,1.,0.),m<1.5?2.3:.8,max(lod-1.,0.));
  float y=P.y+(x.a-.5)*.7;al=mix(al,vec3(.120,.135,.082)*(.6+x.a),smoothstep(1.3,.05,y)*.55);if(m<1.5){float iz=P.y-1.55-.5*k+(textureLod(tm,u*vec2(1.,.35),3.).a-.5)*1.5;al*=mix(vec3(.60,.62,.52),vec3(1.),smoothstep(-.10,.22,iz));al*=.80+.42*textureLod(tm,u*vec2(.6,.16)+k,2.).a;}al*=mix(1.,.45,smoothstep(.34,.12,y));is=.75*smoothstep(3.4,.3,y)+.16;if(m>1.5)al*=.85;}
 else if(m<4.5||m==6.||m==7.||m==9.){vec2 u=h.u/1.44;if(m==6.||m==9.)u=h.u/1.7;vec4 x=textureLod(tt,u,lod);al=x.rgb*x.rgb*vec3(1.04,1.,.92);vec3 T=normalize(cross(vec3(.13,.07,1.),n)),B_=cross(n,T);if(m==4.){T=abs(n.x)>.9?vec3(0.,1.,0.):abs(n.z)>.9?vec3(0.,1.,0.):abs(n.x)>.02?vec3(0.,0.,1.):vec3(1.,0.,0.);B_=cross(n,T);}n=bmp(n,tt,u,T,B_,1.5,lod);
  if(m<3.5){vec2 w=abs(P.xz-h.c);ao*=.55+.45*smoothstep(0.,.55,abs(w.x-w.y));}if(m==7.){al*=.8;is=.35;}if(m==6.)al=mix(al,vec3(.42,.36,.28),.45);if(m==9.)al*=.62;is=.16+.25*x.a;}
 else if(m==8.){/* bodrumun taş döşemesi */vec2 q=h.u;float r=length(q);vec2 b=vec2(.62,.86),i;q.x+=.11;i.x=floor(q.x/b.x);q.y+=h1(vec2(i.x,5.))*b.y;i.y=floor(q.y/b.y);vec2 f=fract(q/b),e=min(f,1.-f)*b;float s=min(e.x,e.y),hh=h1(i);vec4 x=textureLod(tm,h.u*.55+hh*3.,max(lod-.5,0.));float dr=smoothstep(.004,.016,s+(x.a-.5)*.012);
  bool bz=r<RH+.24;if(bz){float an=atan(h.u.x,h.u.y),se=abs(fract(an*1.1141)-.5)/1.1141*r;dr=smoothstep(.002,.010,min(min(r-RH+.02,RH+.24-r),.44-se+.0));hh=.9;x=textureLod(tm,vec2(an*.5,r*1.7),max(lod-.5,0.));}
  al=x.rgb*x.rgb*mix(vec3(.42,.38,.31),vec3(.70,.66,.56),hh)*(bz?1.35:1.)*mix(.22,1.,dr);n=bmp(vec3(0.,1.,0.),tm,h.u*.55+hh*3.,vec3(1.,0.,0.),vec3(0.,0.,1.),1.4,lod);if(bz){float eg=smoothstep(RH+.10,RH,r)*.8;n=normalize(n-vec3(h.u.x,0.,h.u.y)/r*eg);}n.xz+=(h1(i+9.)-.5)*.05;n=normalize(n);is=.42*dr;pr=30.;}
 else if(m<10.5){float st=fract(h.u.x*2.2282+.5)-.5,k=h1(vec2(floor(h.u.x*2.2282+.5),2.));vec4 x=textureLod(tm,vec2(h.u.x*.9,h.u.y*.35+k),2.);al=mix(vec3(.30,.155,.070),vec3(.46,.26,.125),k)*(.45+1.0*x.a)*(1.-.45*smoothstep(.42,.5,abs(st)));al*=mix(.55,1.,smoothstep(-.17,.0,h.u.y));is=.5;}
 else if(m<11.5){al=vec3(.115,.100,.088);is=1.3;pr=26.;}
 else if(m<12.5){al=vec3(.44,.335,.205)*(1.+.30*sin(P.y*110.+h.u.x*2.)*exp(-h.t*.35));is=.05;}
 else if(m<13.9){/* sandal */vec2 q=h.u;float k=m<13.1?P.y*9.+.3*sin(q.y*.7):m<13.3?q.x*6.5:q.x*2.;float f=abs(fract(k)-.5),b=h1(vec2(floor(k),m));vec2 u=(m<13.1?vec2(P.y*2.2,q.y*.32):vec2(q.x*2.2,q.y*.30))+b;vec4 x=textureLod(tm,u,max(lod-1.,.6));al=mix(vec3(.130,.070,.034),vec3(.245,.140,.070),b)*(.35+1.15*x.a);if(m<13.45&&m>13.35||m>13.45)al*=.80;if(m<13.3)al*=1.-.75*smoothstep(.455,.495,f);is=.30;pr=16.;}
 else{/* fener camı */vec2 q=P.xz-fen.xz;float x=length(cross(P-fen,d));return LF*(1.6+16.*exp(-pow(length(P-fen)*13.,2.)*.0-x*x*1400.))*fg;}
 vec3 L=fen-P;float d2=dot(L,L);L/=sqrt(d2);float df=max(dot(n,L),0.);if(m>11.5&&m<12.5)df=.34;vec3 c=al*vec3(.0035,.0060,.0052)*(P.y>YC?3.4:1.)*(.6+.4*n.y)*ao;
 if(P.y>YF-.02)c+=al*vec3(.0105,.0135,.0130)*(.55+.45*n.y);
 float sg=fg*(sandal>.5?7.4/(d2+3.4):P.y>YC?2.3/(d2+.62):15./(d2+1.8));if(sg*df>.0006){float s=golge(P+h.n*.03,n,h.c,m);vec3 hh=normalize(L-d);c+=LF*sg*s*(al*df*ao+is*.16*pow(max(dot(n,hh),0.),pr)*df);}
 if(on>0.&&P.y<YC&&m<13.){if(m<2.5){float y=max(P.y,0.),k=yanik(h.c);vec2 ld=normalize(vec2(h.c.x<0.?1.:-1.,(h1(h.c)-.5)*1.3));float an=.30+.70*max(dot(n.xz,ld),0.);float E=k*an*(2.7*exp(-y*1.05)+.66*exp(-y*.28));if(m>1.5)E*=(.75+2.6*max(-n.y,0.))*ao*1.5;c+=LL*al*E*.86;c+=LL*al*is*k*.22*exp(-y*1.2)*an;}
  else if(m<6.5){vec2 q=P.xz;float E=0.;for(int i=0;i<4;i++){vec2 k=(floor(q/S-.5)+vec2(float(i&1),float(i>>1))+.5)*S;vec2 w=q-k;E+=yanik(k)*(exp(-dot(w,w)*.62)*.30+.022);}float dg=m<4.5?.55+.45*max(-n.y,0.):1.9*exp(-P.y*.22);c+=LL*al*E*dg*ao*.72;}}
 return c;}
vec3 pus(vec3 c,float g,vec3 P){float k=1.-exp(-pow(g/64.,1.7)),l=smoothstep(0.,14.,on-length(P.xz)*.9);return mix(c,mix(vec3(.0010,.0028,.0022),vec3(.030,.0135,.0050),l),k*.92);}
/* havadaki ışık: fenerin halesi, delikten inen gün ışığı */
vec3 hava(vec3 q,vec3 d,float g){vec3 c=vec3(0.);vec3 w=fen-q;float b=dot(w,d);if(b>0.&&b<g+.12){float k=dot(w,w)-b*b;bool x=!(fen.y>YF&&q.y<YF)&&!(q.y<YC&&fen.y>YC+.3);if(x)c+=LF*fg*(.0032/(k+.0016)+.010/(k+.05))*(sandal>.5?.55:.62);}
 if(q.y<YC){float L=dot(d.xz,d.xz);if(L>1e-4){float u=-dot(q.xz,d.xz)/L;if(u>0.&&u<g){float k=length(q.xz+d.xz*u),y=q.y+d.y*u;if(y>0.&&y<YC)c+=vec3(.042,.070,.052)*exp(-k*k*5.)*smoothstep(0.,9.,y)*1.05*min(1.,.35/sqrt(L));}}}return c;}
vec2 dalga(vec2 q){vec2 g=vec2(0.);float a=t*.55;g+=vec2(.92,.39)*cos(dot(q,vec2(.92,.39))*2.1+a*1.3)*.0100;g+=vec2(-.45,.89)*cos(dot(q,vec2(-.45,.89))*3.3-a*1.7+1.)*.0085;g+=vec2(.71,-.71)*cos(dot(q,vec2(.71,-.71))*5.7+a*2.3+2.)*.0070;g+=(textureLod(tm,q*.045+a*.006,3.).ag-.5)*.034;
 for(int i=0;i<4;i++){vec4 h=hal[i];if(h.w<=0.)continue;vec2 w=q-h.xy;float r=length(w)+1e-3,x=r-1.25*h.z,e=exp(-x*x*mix(5.,1.1,min(h.z*.3,1.)))*exp(-h.z*.42)/(1.+r*.22);g+=w/r*cos(x*mix(17.,9.,min(h.z*.35,1.)))*e*h.w*.26;}return g;}
vec3 su(vec3 P,vec3 d,float g){vec2 gr=dalga(P.xz)*min(1.,9./g+.25);vec3 n=normalize(vec3(-gr.x,1.,-gr.y));float c0=max(dot(-d,n),0.),F=.020+.98*pow(1.-c0,2.75);vec3 r=reflect(d,n);r.y=max(r.y,.004);r=normalize(r);vec3 q=P+vec3(0.,.004,0.);H h=ara(q,r);cisim(q,r,h,false);vec3 R=boya(h,q+r*h.t,r,1.);R=pus(R,h.t+g,q+r*h.t)+hava(q,r,h.t)*.9;
 vec3 L=fen-P;float d2=dot(L,L);vec3 al=vec3(.0011,.0036,.0024);float s=fg*(sandal>.5?1.5:2.2)/(d2+.8)*max(L.y,0.)/sqrt(d2)*golge(P,vec3(0.,1.,0.),vec2(0.),0.);al+=vec3(.011,.0165,.0085)*s;
 if(on>0.){for(int i=0;i<4;i++){vec2 k=(floor(P.xz/S-.5)+vec2(float(i&1),float(i>>1))+.5)*S;float w=length(P.xz+gr*2.-k)-RC;float y=yanik(k);al+=mix(LL,vec3(.42,.50,.17),smoothstep(.0,.7,w))*y*(.34*exp(-max(w,0.)*5.5)+.034*exp(-max(w,0.)*1.5));}}
 for(int i=0;i<2;i++){vec4 b=bal[i];vec2 q2=P.xz+gr*.9+d.xz*.42/max(-d.y*1.25+.18,.2),e=q2-b.xy;if(dot(e,e)<.42){float u=dot(e,b.zw)/.92+.5,w=dot(e,vec2(-b.w,b.z))/.36;w+=.17*sin(u*4.6+t*5.+float(i)*2.)*(1.-u)*1.1;vec2 k=vec2(1.-u,w+.5);if(k.x>.01&&k.x<.99&&k.y>.02&&k.y<.98){vec4 x=textureLod(tl,k,0.);vec3 bl=x.rgb*x.rgb*(LF*(s*5.+.05)+LL*.16*step(.1,on));al=mix(al,bl*vec3(.85,1.,.70)+al*.25,x.a*.90);}}}
 return mix(al,R,F);}
void main(){vec2 q=v*2.-1.;vec3 d=normalize(yon[0]*q.x*tf*en.x/en.y+yon[1]*(q.y+kay)*tf+yon[2]);H h;vec3 c;bool U=cam.y>YG;if(U)h=ust(cam,d);else h=ara(cam,d);cisim(cam,d,h,true);
 float w=d.y<0.?-cam.y/d.y:1e9;bool ic=!U||(h.t>(cam.y-YG)/max(-d.y,1e-4)&&d.y<0.);
 if(ic&&w<h.t){vec3 P=cam+d*w;c=pus(su(P,d,w),w,P);h.t=w;}else{vec3 P=cam+d*h.t;c=boya(h,P,d,0.);if(P.y<YC)c=pus(c,h.t,P);if(h.m==12.&&h.a<1.)c*=h.a;}
 c+=hava(cam,d,h.t);c*=vec3(1.02,1.,.98)*1.36;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(.4545));float vg=dot(q*vec2(.62,.80),q*vec2(.62,.80));c*=1.-.34*vg;c+=(h1(gl_FragCoord.xy+t)-.5)*.012;o=vec4(max(c,0.)+vec3(.0,.006,.004),1.);}`;
class Sarnic{constructor(c){this.c=c;this.oz=1.25}
 async kur(balik){if(this.g||this.yok)return this.iyi;const g=this.g=GL.ac(this.c,{preserveDrawingBuffer:true,alpha:false,antialias:false,depth:false});if(!g){this.yok=1;return 0}
  const V='out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=q;gl_Position=vec4(q*2.-1.,0.,1.);}';this.va=g.createVertexArray();g.bindVertexArray(this.va);const D=GL.prog(g,V,SR_DOKU);this.P=await this.derle(V,SR_ANA);if(!g.getProgramParameter(this.P.p,g.LINK_STATUS)||!g.getProgramParameter(D.p,g.LINK_STATUS)){this.yok=1;return 0}
  const f=g.createFramebuffer(),dk=(tur,w,mip)=>{const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texStorage2D(g.TEXTURE_2D,mip?Math.log2(w)+1:1,g.RGBA8,w,w);g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);g.viewport(0,0,w,w);g.useProgram(D.p);g.uniform1f(D.u.tur,tur);g.drawArrays(g.TRIANGLES,0,3);g.bindFramebuffer(g.FRAMEBUFFER,null);g.bindTexture(g.TEXTURE_2D,t);const T=(a,b)=>g.texParameteri(g.TEXTURE_2D,a,b);T(g.TEXTURE_MAG_FILTER,g.LINEAR);T(g.TEXTURE_WRAP_S,g.REPEAT);T(g.TEXTURE_WRAP_T,tur>1.5?g.CLAMP_TO_EDGE:g.REPEAT);if(mip){g.generateMipmap(g.TEXTURE_2D);T(g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR)}else T(g.TEXTURE_MIN_FILTER,g.LINEAR);return t};
  this.T=[dk(0,1024,1),dk(1,512,1),dk(2,512,0),GL.doku(g,balik||null)];if(!balik)g.texImage2D(g.TEXTURE_2D,0,g.RGBA,1,1,0,g.RGBA,g.UNSIGNED_BYTE,new Uint8Array(4));this.iyi=1;return 1}
 /* büyük gölgelendirici, kapak takılmasın diye beklenerek derlenir */
 async derle(v,f){const g=this.g,x=g.getExtension('KHR_parallel_shader_compile'),p=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,v],[g.FRAGMENT_SHADER,f]]){const h=g.createShader(t);g.shaderSource(h,'#version 300 es\nprecision highp float;precision highp int;\n'+s);g.compileShader(h);g.attachShader(p,h)}g.linkProgram(p);if(x)for(let i=0;i<400&&!g.getProgramParameter(p,x.COMPLETION_STATUS_KHR);i++)await bekle(25);if(!g.getProgramParameter(p,g.LINK_STATUS))g.getAttachedShaders(p).forEach(h=>{const l=g.getShaderInfoLog(h);l&&console.error(l)});const u={},n=g.getProgramParameter(p,g.ACTIVE_UNIFORMS)||0;for(let i=0;i<n;i++){const a=g.getActiveUniform(p,i).name.replace('[0]','');u[a]=g.getUniformLocation(p,a)}return{p,u}}
 boyut(m){if(!this.iyi)return;const o=Math.min(devicePixelRatio||1,this.oz);this.c.width=Math.round(m.W*o);this.c.height=Math.round(m.H*o)}
 ciz(s){const g=this.g,{p,u}=this.P;if(!g||g.isContextLost())return;g.viewport(0,0,this.c.width,this.c.height);g.useProgram(p);g.bindVertexArray(this.va);[u.tt,u.tm,u.tb,u.tl].forEach((k,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,this.T[i]);g.uniform1i(k,i)});
  const cy=Math.cos(s.yaw),sy=Math.sin(s.yaw),cp=Math.cos(s.pit),sp=Math.sin(s.pit);g.uniformMatrix3fv(u.yon,false,[cy,0,sy,-sy*sp,cp,cy*sp,sy*cp,sp,-cy*cp]);
  g.uniform2f(u.en,this.c.width,this.c.height);g.uniform3fv(u.cam,s.cam);g.uniform3fv(u.fen,s.fen);g.uniform3fv(u.kov,s.kov);g.uniform1f(u.tf,s.tf);g.uniform1f(u.kay,s.kay||0);g.uniform1f(u.t,s.t);g.uniform1f(u.on,s.on);g.uniform1f(u.fg,s.fg);g.uniform1f(u.sandal,s.sandal);g.uniform4fv(u.san,s.san);g.uniform4fv(u.hal,s.hal);g.uniform4fv(u.bal,s.bal);g.drawArrays(g.TRIANGLES,0,3)}}
