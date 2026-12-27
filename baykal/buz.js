/* Baykal: taşın altında kalan buz ayak. Gerçek taş taramaları (ağ + uzaklık alanı) ve ışın izlenen saydam buz.
   Kareler üst üste birikir: güneşin yumuşak gölgesi, alan derinliği ve kenar yumuşatması buradan gelir. */
'use strict';
const TASLAR=[{"o": 0, "nv": 6628, "nf": 12416, "s": 180544, "a": [-0.62, -0.12, -0.37587], "b": [0.62, 0.34387, 0.37587], "hi": [0.5, 0.2239, 0.2559], "lo": [-0.5, 0.0, -0.2559]}, {"o": 291136, "nv": 5946, "nf": 11160, "s": 453232, "a": [-0.62, -0.12, -0.55258], "b": [0.62, 0.77484, 0.55258], "hi": [0.5, 0.6548, 0.4326], "lo": [-0.5, 0.0, -0.4326]}, {"o": 563824, "nv": 9267, "nf": 17709, "s": 818352, "a": [-0.62, -0.12, -0.42362], "b": [0.62, 0.59155, 0.42362], "hi": [0.5, 0.4716, 0.3036], "lo": [-0.5, 0.0, -0.3036]}];
const ORT=`
uniform vec3 uC,uS,uSc,uZ,uH,uHs,uAb,uG;uniform mat3 uR;uniform vec2 uF,uE;uniform float uD,uK,uY,uCy,uSy,uT,uNo;uniform vec3 uHi,uA,uB;uniform highp sampler3D uSd;uniform sampler2D uN,uCt,uBg;uniform vec4 uBgv;uniform vec2 uCo;uniform float uKb;
const float PI=3.14159265;
float gn(vec2 p){return texture(uN,p/256.).r;}
vec4 g4(vec2 p){return texture(uN,p/256.);}
float fb(vec2 p){return .5*gn(p)+.26*gn(p*2.1+17.)+.14*gn(p*4.3+41.)+.10*gn(p*8.9+7.);}
vec3 yer(vec3 p){p.y-=uY;return vec3(uCy*p.x-uSy*p.z,p.y,uSy*p.x+uCy*p.z);}
vec3 yon(vec3 p){return vec3(uCy*p.x-uSy*p.z,p.y,uSy*p.x+uCy*p.z);}
vec3 geri(vec3 p){return vec3(uCy*p.x+uSy*p.z,p.y,-uSy*p.x+uCy*p.z);}
/* taşın uzaklık alanı (taşın kendi yerinde) */
float tas(vec3 q){vec3 c=clamp(q,uA,uB);return (texture(uSd,(c-uA)/(uB-uA)*(47./48.)+.5/48.).r*255.-128.)/127.*.5+length(q-c);}
vec2 kutu(vec3 o,vec3 d,vec3 a,vec3 b){vec3 i=1./d,x=(a-o)*i,y=(b-o)*i,m=min(x,y),n=max(x,y);return vec2(max(max(m.x,m.y),m.z),min(min(n.x,n.y),n.z));}
/* güneşe ya da göğe doğru açıklık */
float golge(vec3 p,vec3 l,float yum_){vec3 q=yer(p),d=yon(l);vec2 k=kutu(q,d,uA,uB);if(k.y<=max(k.x,0.))return 1.;float t=max(k.x,.012),s=1.;for(int i=0;i<22;i++){float h=tas(q+d*t);s=min(s,.5+.5*h/(yum_*t+.004));if(s<.0||t>k.y)break;t+=max(h*.9,.012);}s=clamp(s,0.,1.);return s*s*(3.-2.*s);}
/* yassı küre yaklaşımı: buzun içi için ucuz gölge */
float golgeE(vec3 p,vec3 l,float y_){vec3 r=max(uHi*1.02,vec3(.05)),q=(yer(p)-vec3(0.,uHi.y*.5,0.))/vec3(r.x,uHi.y*.5,r.z),d=yon(l)/vec3(r.x,uHi.y*.5,r.z);float a=dot(d,d),b=dot(q,d);if(b>0.&&dot(q,q)>1.)return 1.;float m=sqrt(max(dot(q,q)-b*b/a,0.));return smoothstep(1.-y_,1.+y_,m);}
float ayakR(float u,float a){float w=mix(.86,.60,uK),b=mix(.86,.215,uK);float r=mix(w,b,smoothstep(0.,.62,u));r+=.10*uK*pow(clamp(u,0.,1.),3.);
  return r*(1.+.10*sin(a*3.+1.3)*uK+.07*sin(a*5.+u*2.+.4)*uK+.030*sin(a*13.+u*5.)*uK)*(1.+.020*sin(u*21.+a*2.)*uK);}
float ayak(vec3 p){vec3 q=yer(p);vec2 ab=max(uHi.xz*vec2(.84,.86),.05),n=q.xz/ab+vec2(.05,-.04);float u=clamp(-p.y/max(uD,.02),0.,1.),r=length(n),a=atan(n.y,n.x);float d=(r-ayakR(u,a))*min(ab.x,ab.y)*.86;return max(d,p.y-.40*uHi.y-.02);}
float zemin(vec2 x){float r=length(x*vec2(uCy*uCy+.9,1.));return -uD-.115*uK*exp(-pow(max(r-.10,0.)/.52,2.))+.0035*uK*(gn(x*7.)-.5);}
float smn(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float buz(vec3 p){float g=(p.y-zemin(p.xz))*.93;if(uD<.004)return g;return smn(g,ayak(p),.015+.19*uK);}
/* gökyüzü, güneş çevresi ve karşı kıyıdaki dağlar */
vec3 gok(vec3 d,float gunes){float e=max(d.y,0.),c=dot(normalize(d.xz+1e-5),normalize(uS.xz+1e-5))*.5+.5;vec3 s=mix(uH,uZ,1.-exp(-e*7.));s=mix(s,uHs,pow(c,3.)*exp(-e*5.)*.92);float m=max(dot(d,uS),0.);s+=uSc*(.020*pow(m,18.)+.055*pow(m,160.)+.20*pow(m,1800.));
  if(gunes>0.)s+=uSc*22.*smoothstep(.99990,.99997,m)*gunes;return s;}
vec3 arka(vec3 d,float gunes){vec3 s=gok(d,gunes);float az=atan(d.x,-d.z),e=d.y/length(d.xz);
  /* gerçek bulutlar: donmuş bir gölün üstünde çekilmiş gökyüzünden yalnız ışık dokusu alınır, renk günün saatinden gelir */
  if(uBgv.w>.0&&e>-.02){float el=atan(e),dz=az-uBgv.x;dz-=6.28318*floor(dz/6.28318+.5);vec2 u=vec2(dz*.5968+.482,1.-el*1.2063-.015);float k=uBgv.w*smoothstep(.0,.10,u.x)*smoothstep(1.,.90,u.x)*smoothstep(.0,.16,u.y);
    if(k>0.){vec3 t=texture(uBg,vec2(u.x,min(u.y,.995))).rgb;float l=dot(t,vec3(.3,.5,.2)),w=clamp((t.r-t.b)*2.6+.12,0.,1.),yk=smoothstep(.03,.27,el)*(1.-uBgv.z);vec3 b=s*mix(1.,.22+1.25*l,k*.9);b=mix(b,mix(mix(uH,uHs,clamp(l*1.5-.35,0.,1.))*1.12,uAb*1.5+uSc*.07,uBgv.z)*(.50+.80*l),k*w*mix(.80,.42,uBgv.z)*(1.-.62*yk));s=b*(1.-.22*yk);}}
  /* karşı kıyı: iki sıra dağ, hava ile soluklaşır */
  if(e<.075&&e>-.01)for(int j=0;j<2;j++){float J=float(j),q=az*(j==0?15.:11.)+J*57.+9.,r1=abs(gn(vec2(q,3.+J))*2.-1.),r2=abs(gn(vec2(q*3.1,9.))*2.-1.),h=(j==0?.040:.019)*(.40+.42*gn(vec2(q*.35,31.))+.34*(1.-r1)+.16*(1.-r2)+.06*gn(vec2(q*11.,19.))+.03*gn(vec2(q*31.,23.)));
    float f=smoothstep(-.0006,.0006,h-e);if(f>0.){float y=clamp(e/h,0.,1.),a=q*5.,k=(h-e)*(j==0?230.:300.),g=gn(vec2(a+k*.35,y*3.))*.45+gn(vec2(a*2.7-k*.7,y*7.+4.))*.33+gn(vec2(a*8.+k,y*17.))*.22,kar=smoothstep(.40,.60,g+.34*(y-.5)+(j==0?.10:-.10));
      vec3 k1=mix(vec3(.075,.10,.14),vec3(.80,.86,.93),kar)*(uAb*.95+uSc*(.07+.34*smoothstep(.35,.65,g))*max(uS.y+.10,0.));vec3 hv=mix(uH,uHs,pow(dot(normalize(d.xz),normalize(uS.xz+1e-5))*.5+.5,3.));s=mix(s,mix(k1,hv,(j==0?.52:.30)*(1.-.55*smoothstep(.20,.03,uS.y))+.22*(1.-y)),f);}}
  return s;}
/* çatlaklar: x ana çatlağa uzaklık, y ince çatlağa uzaklık, z çatlağın kimliği */
vec3 cat(vec2 x){vec3 c=texture(uCt,(x+uCo)/5.2).rgb;return vec3(c.xy*c.xy*(160./1024.*5.2),c.z);}
`;
const FTAS=`in vec2 vu;in vec3 vn,vp;out vec4 o;uniform sampler2D uTx;uniform float uTi;
void main(){vec2 u=vec2((uTi+clamp(vu.x,.002,.998))/3.,clamp(vu.y,.002,.998)*.5);vec3 al=pow(texture(uTx,u).rgb,vec3(2.2)),nt=texture(uTx,u+vec2(0.,.5)).rgb*2.-1.;
  vec3 N=normalize(vn),p1=dFdx(vp),p2=dFdy(vp);vec2 a=dFdx(vu),b=dFdy(vu);float dt=a.x*b.y-a.y*b.x;vec3 T=(p1*b.y-p2*a.y)*sign(dt),B=(p2*a.x-p1*b.x)*sign(dt);T=normalize(T-N*dot(N,T)+1e-9);B=normalize(cross(N,T))*sign(dot(cross(N,T),B)+1e-9);
  /* doku v aşağı baktığı için ikinci eksen ters */vec3 n=normalize(T*nt.x*1.25-B*nt.y*1.25+N*nt.z);vec3 V=normalize(uC-vp);bool ic_=dot(N,V)<-.02;if(ic_){n=vec3(0.,-1.,0.);al=vec3(.16,.145,.13);}
  float nl=max(dot(n,uS),0.),g=nl>0.?golge(vp+N*.012,uS,.05):0.;vec3 q=yer(vp);float ao=ic_?.8:clamp(.30+.70*tas(q+yon(n)*.10)/.10,0.,1.)*clamp(.55+.45*tas(q+yon(n)*.24)/.24,.0,1.),yk=clamp((vp.y+uD)/.30,0.,1.);
  vec3 am=mix(uG*(.45+.4*yk),uAb*1.05,n.y*.5+.5)*ao,H=normalize(uS+V);float fr=.04+.96*pow(1.-max(dot(n,V),0.),5.);
  vec3 c=al*1.18*(uSc*nl*g*.95+am)+uSc*g*nl*.10*pow(max(dot(n,H),0.),26.)+fr*.30*ao*mix(uG*.5,mix(uH,uHs,.3),clamp(reflect(-V,n).y+.5,0.,1.));
  o=vec4(c,length(vp-uC));}`;
const FBUZ=`in vec2 v;out vec4 o;uniform sampler2D uGt;uniform float uPx;
/* taşın yaklaşık rengi (yansıma ve kırılma için) */
vec3 tasR(vec3 p,vec3 n){return vec3(.20,.18,.165)*(uSc*max(dot(n,uS),0.)*.9*golgeE(p+n*.2,uS,.2)+mix(uG*.5,uAb,n.y*.5+.5)*.8);}
vec3 tasN(vec3 q){vec2 e=vec2(.02,0.);return normalize(geri(vec3(tas(q+e.xyy)-tas(q-e.xyy),tas(q+e.yxy)-tas(q-e.yxy),tas(q+e.yyx)-tas(q-e.yyx))+vec3(0.,-1e-3,0.)));}
float tasIz(vec3 p,vec3 d,int n){vec3 q=yer(p),e=yon(d);vec2 k=kutu(q,e,uA,uB);if(k.y<=max(k.x,0.))return -1.;float t=max(k.x,0.);for(int i=0;i<n;i++){float h=tas(q+e*t);if(h<.004)return t;t+=h*.92;if(t>k.y)return -1.;}return -1.;}
const vec3 SG=vec3(2.3,.30,.27);
/* çatlak düzlemi: yelpaze gibi dalgalı, beyaz, yarı saydam */
float yel(vec2 x,float y,float id){float a=x.x*1.7+x.y*1.3;id*=.16;vec2 u=vec2(a*9.+id*37.,y*13.+id*11.);float w=gn(u*vec2(.55,.8)),r=gn(u*vec2(2.6,.55)+w*5.),s=gn(u*vec2(6.5,3.)+r*4.),k=abs(fract(y*5.+a*.9+w*1.7+id*3.)-.5)*2.;return clamp(.04+.80*w*w+.55*smoothstep(.40,.85,r)*r+.30*(s-.5)+.34*pow(k,9.),0.,1.);}
/* buzun içi: P yüzeyde, T kırılmış ışın */
vec3 ic(vec3 P,vec3 T,float boy,float dt){vec3 L=vec3(0.),Tr=vec3(1.);float yz=min(P.y,-uD*.0-0.),t=dt,h=max(length(T.xz),.02),son=-1.;vec3 ls=normalize(vec3(uS.x/1.31,-sqrt(max(1.-(1.-uS.y*uS.y)/1.716,.05)),uS.z/1.31));ls=-ls;ls.xz=uS.xz/1.31;ls=normalize(vec3(ls.x,abs(ls.y),ls.z));
  float mu=max(dot(T,-uS)*.5+.5,0.);vec3 sk=uSc*(.55+.8*mu*mu*mu)*max(uS.y*1.6+.22,.0);
  for(int i=0;i<26;i++){vec3 p=P+T*t;float y=P.y-p.y;if(y>boy)break;
    vec2 eg=(g4(p.xz*1.1+3.).xy-.5)*.55;vec3 c=cat(p.xz+eg*y);float w1=.010+.004*y,w2=.006;
    float der1=.35+1.15*gn(vec2(c.z*9.,p.x*2.+p.z*2.)),d=c.x,ad=min(d-w1,c.y-w2);
    if(d<w1&&y<der1&&son!=1.){vec3 s=exp(-SG*y*1.25);float yl=yel(p.xz,y,c.z),a=clamp(yl*(.30+.95*exp(-y*3.2))*smoothstep(der1,der1*.45,y),0.,.92),g=golgeE(p+ls*(y/ls.y),uS,.35);
      vec3 r=vec3(.84,.95,1.)*(sk*g*.62+uAb*.80)*s;L+=Tr*r*a*.92;Tr*=(1.-a);son=1.;}
    else if(c.y<w2&&y<.34&&son!=2.){float yl=yel(p.xz*1.7,y*2.,.3),a=.62*yl*smoothstep(.34,.10,y),g=golgeE(p+ls*(y/ls.y),uS,.35);L+=Tr*vec3(.8,.95,1.)*(sk*g*.6+uAb*.7)*exp(-SG*y)*a;Tr*=1.-a;son=2.;}
    if(d>w1*2.2&&c.y>w2*2.2)son=0.;
    float ad2=clamp(ad/h*.85,.022,.20);
    /* çok ince asılı tanecikler: buz tam boş görünmesin */vec3 am=(uAb*.55+sk*.30*golgeE(p+ls*(y/ls.y),uS,.45))*exp(-SG*y*1.5);L+=Tr*am*vec3(.55,.95,1.)*ad2*(.05+.13*fb(p.xz*5.+y*3.));Tr*=exp(-SG*ad2);t+=ad2;}
  /* kabarcıklar: donmuş, üst üste disk kümeleri */
  for(int k=0;k<3;k++){float y=.16+.19*float(k)+.05*gn(P.xz*3.),t2=y/max(-T.y,.2);vec3 p=P+T*t2;vec2 g=p.xz*3.1+float(k)*.13,i=floor(g),f=fract(g)-.5;vec4 r=g4(i*7.3+3.5);if(r.x>.66){vec2 q=f-(r.yz-.5)*.5;float rr=.03+.13*r.w*r.w,dd=length(q*vec2(1.,1.+.3*r.x))+.012*sin(atan(q.y,q.x)*2.+r.x*30.),a=smoothstep(rr,rr-.05,dd)*(.35+.65*smoothstep(rr*.35,rr,dd));L+=vec3(.86,.96,1.)*(sk*.55+uAb*.75)*exp(-SG*(t2+y))*a*.55;}}
  /* gaz sütunları: dipten gelen kabarcıklar buz kalınlaştıkça kat kat donar (alttan üste) */
  if(uKb>0.)for(int k=13;k>=0;k--){float y=.030+.112*float(k)+.012*gn(P.xz*2.+float(k)),t2=y/max(-T.y,.2);vec3 p=P+T*t2;float G=2.15;for(int e=0;e<2;e++){vec2 g=p.xz*G+float(e)*vec2(.47,.53)*1.03+3.,i=floor(g),f=fract(g)-.5;vec4 r=g4(i*5.3+float(e)*37.+2.5),z=g4(i*9.1+float(k)*vec2(13.,7.)+.5);if(r.x>.44+.14*float(e)&&z.w>.30&&float(k)>r.w*7.-2.){vec2 q=(f-(r.yz-.5)*.22-(z.xy-.5)*.07)/G;float w=atan(q.y,q.x),rr=(.045+.125*r.y*r.y+.05*r.z)*(.30+.85*z.z),dd=length(q)*(1.+.07*sin(w*2.+z.x*9.)+.045*sin(w*3.+z.y*20.)+.02*sin(w*7.+z.z*40.)),n=rr-dd,a=smoothstep(-.003,.006,n)*(.44+.42*smoothstep(.030,.0,n)+.22*gn(p.xz*26.+float(k)*3.)-.18*smoothstep(.02,.07,n)*gn(p.xz*9.));a=clamp(a,0.,.95)*exp(-y*.30);
    vec3 b=vec3(.90,.97,1.)*(sk*.30*(.55+.45*smoothstep(.045,.0,n)+.35*gn(p.xz*14.+float(k)))+uAb*.34)*exp(-SG*(t2+y)*.80)*mix(1.,.45,smoothstep(.0,.9,y));L=mix(L,b,a);}}}
  /* altındaki derin su */L+=Tr*vec3(.004,.030,.036)*(uAb*1.0+uSc*.12*max(uS.y,.05));return L;}
/* yüzey: kar tozu, kırağı, ince çizikler */
float karM(vec2 x,float t){vec2 w=x+(g4(x*1.7).xy-.5)*.9;float a=fb(w*vec2(1.25,2.6)+5.),b=gn(w*9.),u=smoothstep(1.4,6.5,length(x));return smoothstep(mix(.735,.545,u),mix(.80,.66,u),a+.10*(b-.5));}
vec3 yuzey(vec3 P,vec3 N0,vec3 rd,float t,bool az){float r=length(P.xz),px=uPx*t;
  /* yalayan bakışta ayrıntı ortalamaya gider */float uz=smoothstep(3.,26.,t);
  vec2 b=(g4(P.xz*5.).xy-.5)*.022+(g4(P.xz*41.+3.).xy-.5)*.034*(1.-uz)+(g4(P.xz*97.).zw-.5)*.030*(1.-uz)*(1.-uz)+(g4(P.xz*17.+9.).xy-.5)*.020*(1.-uz)+(g4(P.xz*1.3).zw-.5)*.028;b*=mix(1.,.45,uz);vec3 N=normalize(N0+vec3(b.x,0.,b.y));
  float cs=clamp(dot(-rd,N),.0,1.),F=.018+.982*pow(1.-cs,5.);F=mix(F,min(F,.80),.7);
  vec3 R=reflect(rd,N);if(R.y<.004)R.y=.004+abs(R.y)*.3;R=normalize(R);vec3 rf=arka(R,.0);
  float ts=az?-1.:tasIz(P+N*.01,R,16);if(ts>0.){vec3 q=P+R*ts;rf=tasR(q,tasN(yer(q)));}
  else if(!az&&uD>.05&&r<1.6){/* ayağın yansıması */float s=.03;for(int i=0;i<12;i++){vec3 q=P+R*s;float h=ayak(q);if(q.y>.02||s>1.4)break;if(h<.006){rf=mix(rf,uG*1.1+uSc*.10,.65);break;}s+=max(h*.9,.02);}}
  /* güneşin buzdaki yolu */float gs=az?1.:golge(P+N*.01,uS,.045);vec3 Hh=normalize(uS-rd);float nh=max(dot(N,Hh),0.);vec3 sp=uSc*gs*F*(.55*pow(nh,700.)+.40*pow(nh,110.)+.08*pow(nh,20.));
  vec3 T=refract(rd,N,1./1.31);vec3 I=ic(P,T,1.9,.004+.01*uNo);
  vec3 c=cat(P.xz);float ke=max(px/max(cs,.12),.0012),w1=.0055*(.5+1.1*c.z)*(.6+.8*gn(P.xz*30.)),w2=.0026,k1=smoothstep(w1+ke,w1-ke*.6,c.x)*min(1.,2.2*w1/ke),k2=smoothstep(w2+ke,w2-ke*.6,c.y)*min(1.,2.2*w2/ke);
  float cz=gn(vec2(P.x*3.+P.z*40.,P.z*3.-P.x*9.)),ciz=smoothstep(.80,.93,cz)*.16*(1.-uz);
  float kr=karM(P.xz,t)*(1.-.75*uK*exp(-r*r*1.2)),kir=.055+.10*smoothstep(.35,.8,fb(P.xz*3.3+31.));
  vec3 isk=uSc*gs*max(dot(N0,uS),0.)+uAb*(.35+.65*golgeE(P,vec3(0.,1.,0.),.9));
  vec3 col=mix(I,isk*vec3(.80,.90,.95)*.72,kir*mix(1.,1.7,uz));
  col=mix(col,isk*vec3(.88,.96,1.)*.92,clamp(k1*.88+k2*.55+ciz,0.,1.));
  col=col*(1.-F)+rf*F+min(sp,vec3(1.6,1.5,1.4));
  ivec2 pi_=ivec2(floor(P.xz*420.));vec4 p1_=texelFetch(uN,pi_&255,0),p2_=texelFetch(uN,(pi_/256+pi_*3)&255,0);float par=step(.988,p1_.r)*step(.90,p2_.g)*pow(max(dot(normalize(N+(p2_.xyz-.5)*.9),Hh),0.),60.);
  vec3 ks=isk*vec3(.93,.965,1.)*(.86+.16*gn(P.xz*60.));col=mix(col,ks,clamp(kr,0.,1.)*.90);col+=uSc*gs*par*1.4*(1.-uz);
  return col;}
vec3 zeminU(vec3 p,vec3 d){/* ayağın arkasından görünen yer: ucuz */if(d.y>-.003)return arka(normalize(vec3(d.x,max(d.y,.004),d.z)),.25);float t=(p.y+uD)/-d.y;vec3 P=p+d*t;return yuzey(P,vec3(0.,1.,0.),d,t+2.,true);}
void main(){vec2 s=(v*2.-1.)*uF+uE;vec3 rd=normalize(uR*vec3(s,1.)),ro=uC;vec4 g=texture(uGt,v);float tt=g.a>0.?g.a:1e5;
  vec3 col;float t=-1.,tp=(rd.y<-1e-4)?(-uD-ro.y)/rd.y:-1.;bool ay=false;
  /* taşın yakınından geçen ışın: tam uzaklık alanında yürü */
  vec2 k=kutu(ro,rd,vec3(-1.5,-uD-.22,-1.5),vec3(1.5,.09,1.5));
  if(tp>0.&&(tp<k.x||k.y<=max(k.x,0.)))t=tp;else if(k.y>max(k.x,0.)){float a=max(k.x,0.);for(int i=0;i<64;i++){float h=buz(ro+rd*a);if(h<.0011*(1.+a)){t=a;break;}a+=h*.86;if(a>k.y||a>tt)break;}}
  if(t<0.&&tp>0.){vec3 q=ro+rd*tp;if(max(abs(q.x),abs(q.z))>1.45)t=tp;}
  if(t>0.&&t<tt){vec3 P=ro+rd*t,N;{float e=.004+.001*t;vec2 h=vec2(e,0.);N=max(abs(P.x),abs(P.z))<1.5?normalize(vec3(buz(P+h.xyy)-buz(P-h.xyy),buz(P+h.yxy)-buz(P-h.yxy),buz(P+h.yyx)-buz(P-h.yyx))):vec3(0.,1.,0.);}
    float dik=uD<.03?0.:smoothstep(-uD+.012,-uD+.10,P.y)*smoothstep(.99,.80,N.y);
    vec3 c1=vec3(0.),c2=vec3(0.);
    if(dik<1.)c1=yuzey(P,N,rd,t,false);
    if(dik>0.){/* ayak: ışın girer, içinde yol alır, çıkar */
      vec2 u=vec2(atan(P.z,P.x)*3.,P.y*9.);vec3 bn=(g4(u*vec2(3.,1.2)).xyz-.5)*.20+(g4(P.xz*22.+P.y*31.).xyz-.5)*.10;vec3 n=normalize(N+bn);float cs=max(dot(-rd,n),0.),F=.02+.98*pow(1.-cs,5.);
      vec3 R=reflect(rd,n);vec3 rf=R.y>0.?arka(R,.0):uG*.9;float ts=tasIz(P+n*.02,R,14);if(ts>0.){vec3 q=P+R*ts;rf=tasR(q,tasN(yer(q)));}
      vec3 T=refract(rd,n,1./1.31);float a=.02;vec3 q=P;bool dip=false;for(int i=0;i<18;i++){q=P+T*a;if(q.y<-uD-.06){dip=true;break;}float h=-buz(q);if(h<.002)break;a+=max(h*.9,.008);}
      vec3 ab=exp(-SG*a*1.15);vec3 ar;
      if(dip)ar=ic(vec3(q.x,-uD,q.z),normalize(vec3(T.x,min(T.y,-.25),T.z)),1.6,.01);
      else if(q.y>-.004||tas(yer(q))<.01)ar=vec3(.03,.028,.026)*(uAb+uSc*.1);
      else{vec2 h=vec2(.006,0.);vec3 m=normalize(vec3(buz(q+h.xyy)-buz(q-h.xyy),buz(q+h.yxy)-buz(q-h.yxy),buz(q+h.yyx)-buz(q-h.yyx)));vec3 T2=refract(T,-m,1.31);if(dot(T2,T2)<.1)T2=reflect(T,-m);float t2=tasIz(q+m*.02,T2,10);ar=t2>0.?tasR(q+T2*t2,vec3(0.,-.6,0.)):zeminU(q+m*.01,T2);}
      /* buzun kendi parıltısı: arkadan vuran güneş içinde dağılır */
      float gk=golge(P+n*.02,uS,.09),mu=max(dot(rd,uS),0.);vec3 ig=uSc*(.30*gk*max(dot(n,uS),0.)+.10*gk+(.16+.95*pow(mu,3.))*golgeE(P-rd*.0+vec3(0.,-.05,0.),uS,.5)*.42)+uAb*.62*clamp(.35+.65*(-P.y/max(uD,.05)),0.,1.)+uG*.28;ig*=.22+.78*smoothstep(.0,.16,tas(yer(P)));
      float yv=gn(vec2(atan(P.z,P.x)*14.,P.y*5.+3.)),kb=smoothstep(.60,.9,gn(vec2(atan(P.z,P.x)*30.,P.y*46.))),sc=1.-exp(-a*(1.5+2.4*yv*yv+1.6*kb));
      /* ayağın içindeki çatlak ve kabarcıklar */float bey=0.;for(int i=0;i<5;i++){vec3 m=P+T*a*(float(i)+.3+.5*uNo)/5.;vec3 c=cat(m.xz*1.9+m.y*vec2(.9,-.5)+2.7);bey+=.20*smoothstep(.030,.0,min(c.x,c.y*1.4))*(.4+.6*gn(m.xy*40.));vec3 w=vec3(m.x*17.,m.y*23.,m.z*17.);vec2 f=fract(w.xy+w.z*.37)-.5;vec4 z=texelFetch(uN,ivec2(floor(w.xy+w.z*.37))&255,0);bey+=.55*step(.80,z.r)*smoothstep(.05+.13*z.b,.02+.10*z.b,length(f-(z.gb-.5)*.4));}
      sc=clamp(sc+bey*.55,0.,.96);
      vec3 iv=ig*vec3(.72,.98,1.06)*mix(vec3(.62,.96,1.),vec3(.30,.86,.88),clamp(a*1.6,0.,1.));
      c2=(ar*ab*(1.-sc)+iv*sc)*(1.-F)+rf*F;vec3 Hh=normalize(uS-rd);float nh=max(dot(n,Hh),0.);c2+=uSc*gk*(F*2.5*pow(nh,300.)+.05*pow(nh,40.));}
    col=mix(c1,c2,dik);
    /* uzak buz havaya karışır */float hz=1.-exp(-t*.0075);col=mix(col,mix(uH,uHs,pow(dot(normalize(rd.xz),normalize(uS.xz+1e-5))*.5+.5,3.))*.92,hz*.72);}
  else if(g.a>0.)col=g.rgb;else col=arka(rd,1.);
  o=vec4(min(col,vec3(60.)),1.);}`;
const FBIR=`in vec2 v;out vec4 o;uniform sampler2D a,b;uniform float k;void main(){vec4 y=texture(a,v);if(!(y.r<1e4))y=vec4(0.);o=vec4(mix(texture(b,v).rgb,y.rgb,k),1.);}`;
/* fotoğraf banyosu: ışıma, film eğrisi, kenar kararması, tane */
const FSON=`in vec2 v;out vec4 o;uniform sampler2D a;uniform float poz,si,tn;uniform vec2 en;
vec3 b4(float l){vec2 e=vec2(1.)/vec2(textureSize(a,int(l)));return .25*(textureLod(a,v+e*vec2(.5,.5),l).rgb+textureLod(a,v+e*vec2(-.5,.5),l).rgb+textureLod(a,v+e*vec2(.5,-.5),l).rgb+textureLod(a,v+e*vec2(-.5,-.5),l).rgb);}
vec3 film(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec3 c=texture(a,v).rgb;c=mix(c,(b4(2.)+b4(3.)+b4(4.)+b4(5.)+b4(6.))*.2,.085);vec2 q=v-.5;c*=1.-.38*dot(q,q);c*=poz;c=film(c);float l=dot(c,vec3(.25,.65,.1));c=mix(vec3(l),c,si);c=pow(max(c,0.),vec3(1./2.2));c+=(fract(sin(dot(gl_FragCoord.xy+tn*61.,vec2(12.9898,78.233)))*43758.5453)-.5)*.018;o=vec4(c,1.);}`;
/* güneşin yüksekliğine göre ışık (e: radyan) */
const ISIK=(()=>{const A=[/* e, güneş, tepe, ufuk, güneş yanı, ortam, buzdan yansıyan, poz */
 [-.14,[0,0,0],[.012,.022,.052],[.045,.065,.115],[.12,.085,.10],[.045,.066,.115],[.012,.040,.050],2.3],
 [-.03,[.25,.09,.04],[.045,.08,.20],[.28,.22,.36],[.80,.36,.34],[.16,.17,.29],[.040,.11,.14],1.7],
 [.05,[3.4,1.50,.74],[.042,.135,.33],[.33,.31,.50],[1.35,.62,.44],[.25,.29,.44],[.07,.24,.29],.80],
 [.16,[5.2,3.55,2.15],[.10,.25,.54],[.60,.66,.78],[1.12,.86,.72],[.40,.52,.68],[.15,.38,.42],.80],
 [.42,[6.6,5.75,4.75],[.11,.28,.62],[.62,.78,.95],[.85,.92,.97],[.48,.64,.86],[.20,.52,.56],.76],
 [1.2,[7.2,6.6,5.8],[.10,.26,.60],[.60,.78,.96],[.75,.88,.97],[.50,.68,.92],[.22,.56,.60],.72]];
 return(s,e)=>{let i=0;while(i<A.length-2&&e>A[i+1][0])i++;const a=A[i],b=A[i+1],t=Math.max(0,Math.min(1,(e-a[0])/(b[0]-a[0]))),m=(x,y)=>Array.isArray(x)?x.map((v,j)=>v+(y[j]-v)*t):x+(y-x)*t;[s.Sc,s.Z,s.H,s.Hs,s.Ab,s.G,s.poz]=[1,2,3,4,5,6,7].map(j=>m(a[j],b[j]))}})();
class Buz{
  constructor(c){this.c=c;this.g=GL.ac(c,{alpha:false,preserveDrawingBuffer:true});if(!this.g)return;const g=this.g;this.yari=!!(g.getExtension('EXT_color_buffer_float')||g.getExtension('EXT_color_buffer_half_float'));g.getExtension('OES_texture_float_linear');
    this.s={tas:0,D:0,k:0,y:0,yaw:.25,S:[0,.3,-1],Sc:[3,3,3],Z:[.1,.2,.4],H:[.6,.7,.8],Hs:[.8,.8,.8],Ab:[.4,.5,.6],G:[.2,.4,.45],az:0,el:.25,uz:3.4,hy:.1,fov:.74,poz:1,si:1.05,ap:0};this.n=0;this.t=0;
    const O='precision highp sampler3D;'+ORT,VT=GL.tam;
    this.Pt=GL.prog(g,ORT.split('const float')[0].replace('precision','')+'layout(location=0)in vec3 p;layout(location=1)in vec2 u;layout(location=2)in vec3 n;out vec2 vu;out vec3 vn,vp;uniform vec3 uMa,uMb;uniform vec2 uZz;void main(){vec3 q=mix(uMa,uMb,p);vec3 w=vec3(uCy*q.x+uSy*q.z,q.y+uY,-uSy*q.x+uCy*q.z);vu=u;vn=vec3(uCy*n.x+uSy*n.z,n.y,-uSy*n.x+uCy*n.z);vp=w;vec3 e=transpose(uR)*(w-uC);gl_Position=vec4((e.xy-uE*e.z)/uF,(e.z*(uZz.y+uZz.x)-2.*uZz.x*uZz.y)/(uZz.y-uZz.x),e.z);}',O+FTAS);
    this.Pb=GL.prog(g,VT,O+FBUZ);this.Pk=GL.prog(g,VT,FBIR);this.Ps=GL.prog(g,VT,FSON);this.va=g.createVertexArray()}
  async yukle(){const g=this.g;if(!g||this.hz)return;const[t,k,b,sg]=await Promise.all([GL.yuk('baykal/taslar.webp'),GL.yuk('baykal/catlak.webp'),new Promise((r,x)=>{const e=document.createElement('script');e.src='baykal/taslar.js';e.onload=()=>{const a=atob(self.TASVERI),d=new Uint8Array(a.length);for(let i=0;i<a.length;i++)d[i]=a.charCodeAt(i);delete self.TASVERI;r(d.buffer)};e.onerror=x;document.head.append(e)}),GL.yuk('baykal/gok.webp').catch(()=>null)]);if(sg)this.bg=GL.doku(g,sg,{mip:1});
    this.tx=GL.doku(g,t,{mip:1});this.ct=GL.doku(g,k,{tekrar:1,mip:1});
    const N=256,d=new Uint8Array(N*N*4);let s=7;for(let i=0;i<d.length;i++){s=(s*1103515245+12345)&0x7fffffff;d[i]=s>>16}
    this.nt=g.createTexture();g.bindTexture(g.TEXTURE_2D,this.nt);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,N,N,0,g.RGBA,g.UNSIGNED_BYTE,d);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);
    this.m=TASLAR.map(q=>{const v=g.createVertexArray();g.bindVertexArray(v);const B=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,B);g.bufferData(g.ARRAY_BUFFER,new Uint8Array(b,q.o,q.nv*16),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,3,g.UNSIGNED_SHORT,true,16,0);g.enableVertexAttribArray(1);g.vertexAttribPointer(1,2,g.UNSIGNED_SHORT,true,16,6);g.enableVertexAttribArray(2);g.vertexAttribPointer(2,3,g.BYTE,true,16,10);
      const I=g.createBuffer();g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,I);g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint8Array(b,q.o+q.nv*16,q.nf*6),g.STATIC_DRAW);g.bindVertexArray(null);
      const T=g.createTexture();g.bindTexture(g.TEXTURE_3D,T);g.pixelStorei(g.UNPACK_ALIGNMENT,1);g.texImage3D(g.TEXTURE_3D,0,g.R8,48,48,48,0,g.RED,g.UNSIGNED_BYTE,new Uint8Array(b,q.s,48*48*48));for(const[a,e]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_R,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_3D,a,e);return{v,T}});
    this.hz=1}
  boyut(w,h){const g=this.g;if(!g||(this.w===w&&this.h===h&&this.f))return;this.w=w;this.h=h;this.c.width=w;this.c.height=h;const y=(der)=>{const t=g.createTexture(),f=g.createFramebuffer(),L=Math.floor(Math.log2(Math.max(w,h)))+1;g.bindTexture(g.TEXTURE_2D,t);this.yari?g.texStorage2D(g.TEXTURE_2D,der?1:L,g.RGBA16F,w,h):g.texStorage2D(g.TEXTURE_2D,der?1:L,g.RGBA8,w,h);for(const e of[g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,e,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,der?g.NEAREST:g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,der?g.NEAREST:g.LINEAR_MIPMAP_LINEAR);
      g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);let r;if(der){r=g.createRenderbuffer();g.bindRenderbuffer(g.RENDERBUFFER,r);g.renderbufferStorage(g.RENDERBUFFER,g.DEPTH_COMPONENT16,w,h);g.framebufferRenderbuffer(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.RENDERBUFFER,r)}return{t,f,r}};
    if(this.f)for(const q of this.f){g.deleteTexture(q.t);g.deleteFramebuffer(q.f);q.r&&g.deleteRenderbuffer(q.r)}this.f=[y(1),y(0),y(0),y(0)];this.n=0}
  /* bir kare: k<0 durağan birikim, k>0 hareket (önceki kareyle karışım) */
  kare(k,hal){const g=this.g,s=this.s;if(!this.hz||!this.f||g.isContextLost())return;const n=this.n,q=TASLAR[s.tas],hl=(i,b)=>{let f=1,r=0;while(i){f/=b;r+=f*(i%b);i=i/b|0}return r},i=(k<0?n:(this.t=(this.t+1)%64))+1,jx=hl(i,2)-.5,jy=hl(i,3)-.5;
    const en=this.w/this.h,fy=Math.tan(s.fov/2)*(this.kay||1),fx=fy*en,ca=Math.cos(s.az),sa=Math.sin(s.az),ce=Math.cos(s.el),se=Math.sin(s.el);let C=[sa*ce*s.uz,se*s.uz+s.hy,ca*ce*s.uz],hd=[0,s.hy,0];
    let F=[hd[0]-C[0],hd[1]-C[1],hd[2]-C[2]];const nz=v=>{const l=Math.hypot(...v);return v.map(x=>x/l)},cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];F=nz(F);let X=nz(cr(F,[0,1,0])),Y=cr(X,F);
    let ex=jx*2/this.w*fx,ey=jy*2/this.h*fy;ey-=(s.kay||0)*fy;
    if(k<0&&s.ap){const a=6.2832*hl(i,5),r=Math.sqrt(hl(i,7))*s.ap,od=s.uz*(s.od||1),dx=Math.cos(a)*r,dy=Math.sin(a)*r;C=C.map((c,j)=>c+X[j]*dx+Y[j]*dy);ex-=dx/od;ey-=dy/od}
    /* güneş diski: her karede başka bir noktası */let S=s.S;if(k<0){const a=6.2832*hl(i,11),r=.016*Math.sqrt(hl(i,13));S=nz([S[0]+Math.cos(a)*r,S[1]+Math.sin(a)*r,S[2]-Math.cos(a)*r*.3])}else S=nz(S);
    const ayar=(P)=>{const u=P.u;g.useProgram(P.p);const V=(a,v)=>u[a]&&g['uniform'+v.length+'f'](u[a],...v);V('uC',C);V('uS',S);V('uSc',s.Sc);V('uZ',s.Z);V('uH',s.H);V('uHs',s.Hs);V('uAb',s.Ab);V('uG',s.G);u.uR&&g.uniformMatrix3fv(u.uR,false,[...X,...Y,...F]);V('uF',[fx,fy]);V('uE',[ex,ey]);V('uD',[s.D]);V('uK',[s.k]);V('uY',[s.gizli?-50:s.y]);V('uKb',[s.kb||0]);V('uCy',[Math.cos(s.yaw)]);V('uSy',[Math.sin(s.yaw)]);V('uT',[s.t||0]);V('uNo',[hl(i,17)]);V('uHi',q.hi);V('uA',q.a);V('uB',q.b);V('uBgv',[Math.atan2(S[0],-S[2]),1,Math.max(0,Math.min(1,(Math.asin(S[1])-.10)/.22)),this.bg?(s.bulut==null?1:s.bulut):0]);V('uCo',s.co||[0,0]);V('uPx',[2*fy/this.h]);
      const tx=(a,b,t,x)=>{if(!u[a])return;g.activeTexture(g.TEXTURE0+b);g.bindTexture(t,x);g.uniform1i(u[a],b)};tx('uSd',1,g.TEXTURE_3D,this.m[s.tas].T);tx('uN',2,g.TEXTURE_2D,this.nt);tx('uCt',3,g.TEXTURE_2D,this.ct);tx('uTx',4,g.TEXTURE_2D,this.tx);tx('uGt',5,g.TEXTURE_2D,this.f[0].t);tx('uBg',6,g.TEXTURE_2D,this.bg||this.nt)};
    g.viewport(0,0,this.w,this.h);g.disable(g.BLEND);
    g.bindFramebuffer(g.FRAMEBUFFER,this.f[0].f);g.clearColor(0,0,0,0);g.enable(g.DEPTH_TEST);g.depthMask(true);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);
    if(!s.gizli){ayar(this.Pt);const u=this.Pt.u;g.uniform3f(u.uMa,...q.a);g.uniform3f(u.uMb,...q.b);g.uniform2f(u.uZz,.3,30);g.uniform1f(u.uTi,s.tas);g.bindVertexArray(this.m[s.tas].v);g.drawElements(g.TRIANGLES,q.nf*3,g.UNSIGNED_SHORT,0)}
    g.disable(g.DEPTH_TEST);g.bindVertexArray(this.va);
    g.bindFramebuffer(g.FRAMEBUFFER,this.f[3].f);ayar(this.Pb);g.drawArrays(g.TRIANGLES,0,3);
    const a=this.f[1],b=this.f[2];g.bindFramebuffer(g.FRAMEBUFFER,b.f);g.useProgram(this.Pk.p);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.f[3].t);g.generateMipmap&&0;g.uniform1i(this.Pk.u.a,0);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,a.t);g.uniform1i(this.Pk.u.b,1);g.uniform1f(this.Pk.u.k,k<0?1/(n+1):n?k:1);g.drawArrays(g.TRIANGLES,0,3);this.f[1]=b;this.f[2]=a;this.n=k<0?n+1:Math.max(1,0);
    if(hal!==0)this.son()}
  son(){const g=this.g,u=this.Ps.u,s=this.s;g.bindFramebuffer(g.FRAMEBUFFER,null);g.viewport(0,0,this.w,this.h);g.useProgram(this.Ps.p);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.f[1].t);g.generateMipmap(g.TEXTURE_2D);g.uniform1i(u.a,0);g.uniform1f(u.poz,s.poz);g.uniform1f(u.si,s.si);g.uniform1f(u.tn,(this.t%7)+1);g.bindVertexArray(this.va);g.drawArrays(g.TRIANGLES,0,3)}
}
