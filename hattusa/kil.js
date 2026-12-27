/* Hattuşa: ipin üstündeki ıslak kile gerçek bir Hitit mührü basılır, kent yanar, toprak örter, fırça açar.
   Her şey yükseklik olarak hesaplanır; ışık, gölge ve parlama bu yükseklikten çıkar. */
'use strict';
class Kil{
 constructor(c){this.c=c;const g=this.g=GL.ac(c,{alpha:false});if(!g)return;
  this.P=GL.prog(g,GL.tam,`in vec2 v;out vec4 o;
uniform sampler2D kb,yk,ah,tp,mu,al,fi;
uniform vec4 ek;/* css en, boy, ölçek (birim başına px), merkez y */
uniform vec4 bs;/* baskı: güç, kapsam sol, kapsam sağ, ıslaklık */
uniform vec4 mh;/* mühür: x, y, z, görünür */uniform vec3 mr;/* çevirme, yatırma, eğim */
uniform vec4 at;/* yangın: şiddet, yanmışlık, alev boyu, zaman */
uniform vec4 to;/* toprak: düzey, süpürme 0..3, yıl ışığı, ışık alçalması */
uniform vec4 fr;/* fırça: x, y, eğim, görünür */
float h1(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*43758.5453);}
float gu(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float bu(vec2 q){return .5*gu(q)+.27*gu(q*2.03+7.)+.15*gu(q*4.1+3.)+.08*gu(q*8.3+1.);}
float S(float a,float b,float x){return smoothstep(a,b,x);}
float yuk(int i,vec2 u){u=fract(u);u=clamp(u,.004,.996);return textureLod(yk,vec2((u.x+float(i))/3.,u.y),1.).r;}
vec3 kbt(vec2 q,float l){vec2 u=clamp(q/2.12+.5,.004,.996);return vec3(textureLod(kb,vec2(u.x/3.,u.y),l).r,textureLod(kb,vec2((u.x+1.)/3.,u.y),l).r-.502,textureLod(kb,vec2((u.x+2.)/3.,u.y),l).r-.502);}
/* baskının ne kadarı çıktı: mühür bombelidir, yatırıldıkça öbür yanı da basılır */
float kap(vec2 q){return bs.x*S(bs.y-.16,bs.y+.16,q.x+.05*q.y*q.y)*S(bs.z+.16,bs.z-.16,q.x-.05*q.y*q.y);}
float topR(vec2 q){float a=atan(q.y,q.x);return 1.37+.055*sin(a*2.+.7)+.035*sin(a*3.-1.1)+.018*sin(a*7.+2.);}
/* kil topağının iri biçimi */
float iri(vec2 q){float r=length(q),R=topR(q),t=clamp(r/R,0.,1.);float c=1.-t*t*t*t*t;float z=.50*sqrt(max(c,0.));
 z+=.028*(bu(q*2.3+4.)-.5)*S(1.,.7,t);
 float k=kap(q),ic=S(1.04,.985,r);z-=k*ic*(.105-.055*r*r);z+=k*.060*exp(-pow((r-1.075)/.062,2.));
 return z*step(t,.9999);}
float ipY(float x){return .055*sin(x*1.7+.4)-.02;}float ipX(float y){return .05*sin(y*1.5+2.)+.03;}
float ip(vec2 q,out float ka,out vec2 iu){float w=.074;float a=abs(q.y-ipY(q.x)),b=abs(q.x-ipX(q.y));ka=0.;iu=vec2(0.);float z=0.;
 if(b<w){z=.05+w*1.15*sqrt(1.-b*b/w/w);ka=1.;iu=vec2(q.y,(q.x-ipX(q.y))/w);}
 if(a<w){float y=.05+w*1.15*sqrt(1.-a*a/w/w)+.10*exp(-pow((q.x-ipX(0.))/.12,2.));if(y>z){z=y;ka=1.;iu=vec2(q.x,(q.y-ipY(q.x))/w);}}
 if(ka>0.){float bk=iu.x*34.+iu.y*2.1;z+=.017*abs(sin(bk));}return z;}
/* süpürülen yer: üç fırça çekişi */
float sup(vec2 q){float s=0.;for(int i=0;i<3;i++){float y=(i==0?-.88:i==1?.05:.98),yn=i==1?-1.:1.;float bas=clamp(to.y-float(i),0.,1.);if(bas<=0.)continue;
  float x=(-2.6+5.2*bas)*yn;float tel=bu(vec2(q.x*.9+float(i)*9.,q.y*21.))-.5;float ge=S(.86+.16*tel,.44+.16*tel,abs(q.y-y+.05*sin(q.x*2.)+.10*(bu(q*2.6)-.5)));
  float ar=S(.20,-.25,(q.x-x)*yn+tel*.35);s=max(s,ge*ar*(.90+.20*tel));}return clamp(s,0.,1.);}
vec2 yer;/* css konumu */
void main(){
 vec2 p=vec2(v.x,1.-v.y)*ek.xy;yer=p;vec2 q=(p-vec2(ek.x*.5,ek.w))/ek.z;
 float t=at.w;vec2 e=vec2(.012,0.);
 float r=length(q),R=topR(q);
 /* --- yükseklikler --- */
 vec2 ua=q*.27+vec2(.31,.42);float hA=yuk(0,ua);
 float yan=at.y;float iplY,ka;vec2 iu;iplY=ip(q,ka,iu);
 float yk1=max(abs(q.x),abs(q.y));float on=mix(3.6,1.05,S(.05,.62,yan))+.22*(bu(q*5.)-.5);float ipv=ka*S(on+.03,on-.03,yk1);
 float hT=iri(q);float kil=step(r,R)*step(.0001,hT);
 float ince=.010*(bu(q*13.)-.5)+.006*(yuk(2,q*.55)-.5);
 float K=kap(q)*S(1.03,.97,r);vec3 kk=kbt(q,0.);
 vec3 n;float z;float kab=kk.x*K;
 if(kil>.5){float a=iri(q+e.xy),b=iri(q-e.xy),c=iri(q+e.yx),d=iri(q-e.yx);vec2 gr=vec2(a-b,c-d)/(2.*e.x);
  vec2 ig=vec2(bu((q+e.xy)*13.)-bu((q-e.xy)*13.),bu((q+e.yx)*13.)-bu((q-e.yx)*13.))/(2.*e.x)*.011;
  vec2 s3=vec2(yuk(2,(q+e.xy)*.55)-yuk(2,(q-e.xy)*.55),yuk(2,(q+e.yx)*.55)-yuk(2,(q-e.yx)*.55))/(2.*e.x)*.012;
  float so=mix(.55,1.,S(.0,.5,length(kk.yz)));
  gr+=ig*mix(1.,.45,K)+s3*mix(1.2,.8,K);gr+=kk.yz*K*7.4*so*(.86+.28*bu(q*6.+3.));n=normalize(vec3(-gr,1.));z=hT+kab*.075+ince;}
 else{vec2 ga=vec2(yuk(0,ua+vec2(.004,0.))-yuk(0,ua-vec2(.004,0.)),yuk(0,ua+vec2(0.,.004))-yuk(0,ua-vec2(0.,.004)))*2.6*(1.+yan*.6);z=.045*hA-.045*0.;
  if(ipv>.5){float x;vec2 y;float a=ip(q+e.xy*.5,x,y),b=ip(q-e.xy*.5,x,y),c=ip(q+e.yx*.5,x,y),d=ip(q-e.yx*.5,x,y);ga=vec2(a-b,c-d)/e.x;ga=clamp(ga,-3.,3.);z=iplY;}
  n=normalize(vec3(-ga,1.));}
 /* --- ışık --- */
 float gz=to.z*6.283;/* yıllar geçerken güneş döner */
 float ay=mix(2.42,1.25+1.1*sin(gz*3.),step(.001,to.z)*S(0.,.06,to.z)*S(1.,.94,to.z));float eg=mix(.62,.40,to.w);
 vec3 L=normalize(vec3(cos(ay)*(1.-eg*.4),-sin(ay)*(1.-eg*.4),eg));
 float titr=.80+.20*sin(t*13.)*sin(t*7.3+1.)+.12*(gu(vec2(t*9.,2.))-.5);
 /* gölge: yükseklikte ışığa doğru yürü */
 float go=1.;float z0=z+.004;for(int i=1;i<=9;i++){float s=float(i)*float(i)*.0105+.008;vec2 x=q+L.xy/L.z*s*.62;float y=iri(x)+kap(x)*S(1.03,.97,length(x))*textureLod(kb,vec2(clamp(x.x/2.12+.5,.004,.996)/3.,clamp(x.y/2.12+.5,.004,.996)),0.).r*.075;go=min(go,1.-S(0.,.022+s*.16,y-(z0+s*.62)));}
 float ao=1.;if(kil>.5){float o1=kbt(q,3.5).x*K;ao=1.-clamp((o1-kab)*.95,0.,.55);ao*=mix(1.,.74,K*S(.80,1.0,r)*S(1.04,1.,r));}else{float d=r-R;ao=1.-.62*exp(-max(d,0.)*4.2);if(ipv<.5)ao*=1.-.35*exp(-max(min(abs(q.y-ipY(q.x)),abs(q.x-ipX(q.y)))-.074,0.)*24.)*step(yk1,on);}
 /* --- mühür gölgesi --- */
 float mg=1.;if(mh.w>.5){vec2 c=mh.xy-L.xy/L.z*mh.z*.55;float ys=mix(.05,.60,S(0.,1.6,mh.z));float gen=abs(cos(mr.x))*.8+.2;vec2 dq=(q-c)/vec2(gen,1.);mg=1.-.72*S(1.+ys,1.-ys,length(dq))*mix(1.,.62,S(0.,1.6,mh.z));}
 /* --- gereçler --- */
 vec3 c;float pur=.9,met=0.,isl=0.;
 if(kil>.5){float gn=bu(q*3.1+9.),ln=bu(q*22.);vec3 ya=mix(vec3(.265,.250,.212),vec3(.350,.332,.285),gn);ya*=.90+.18*ln;ya*=mix(vec3(1.),vec3(1.06,1.03,.98),kab);
  vec3 pi=mix(vec3(.345,.262,.205),vec3(.440,.362,.290),gn);pi=mix(pi,vec3(.20,.185,.175),S(.56,.80,bu(q*1.6+21.)+.20*(q.y-.2))*.85);pi*=.88+.22*ln;
  float ps=S(.35,.85,yan);c=mix(ya,pi,ps);c*=mix(1.,.90,bs.w);pur=mix(mix(.62,.30,bs.w),.88,ps);isl=bs.w*(1.-ps);
  float cat=0.;if(ps>.01){vec2 w=q*4.6+.35*vec2(bu(q*3.),bu(q*3.+5.));float x=abs(bu(w*.8+31.)-.5);cat=S(.012,.0,x)*S(.55,.95,r)*ps;c*=1.-.55*cat;}}
 else{vec3 w=texture(ah,ua).rgb;w=pow(w,vec3(1.45))*vec3(1.0,.94,.82)*.74;pur=.72;
  if(ipv>.5){float te=.5+.5*sin(iu.x*34.+iu.y*2.1);w=mix(vec3(.31,.255,.165),vec3(.60,.52,.37),te)*(.80+.40*gu(vec2(iu.x*160.,iu.y*7.)));w*=1.-.45*iu.y*iu.y;pur=.95;}
  float ko=S(.0,.55,yan+.35*(bu(q*2.2+3.)-.5));vec2 cw=ua*vec2(17.,5.);float ca=abs(bu(cw)-.5);vec3 kmr=vec3(.030,.028,.027)*(1.+2.2*S(.02,.0,ca)*0.)*(.6+.9*hA);float ku=S(.60,1.,yan)*S(.30,.85,bu(q*1.9+11.)+.55*(yuk(1,q*.7)-.5));kmr=mix(kmr,vec3(.235,.230,.222)*(.55+.7*hA),ku*.75);
  c=mix(w,kmr,ko);}
 /* --- toprak: düzeyi yükselir, süpürülünce alçalır --- */
 vec2 ut=q*.265+vec2(.36,.52);float hG=yuk(1,ut);float sp=sup(q);float dz=mix(to.x,.055+.05*bu(q*2.+7.),sp*S(R+1.4,R+.2,r)*.99+0.);float gH=dz+.17*(hG-.5)*S(0.,.35,to.x)*mix(1.,.45,sp);float ort=to.x>0.?S(-.012,.014,gH-z):0.;
 float kir=to.x>0.?(1.-ort)*S(.0,.1,to.x):0.;
 if(ort>0.){vec2 b=vec2(.0035,0.);vec2 g2=vec2(yuk(1,ut+b.xy)-yuk(1,ut-b.xy),yuk(1,ut+b.yx)-yuk(1,ut-b.yx))*3.6;vec3 m=normalize(vec3(-g2,1.));vec3 tc=texture(tp,ut).rgb;tc=pow(tc,vec3(1.15))*vec3(1.0,.97,.86)*.84;tc*=.86+.28*bu(q*31.);
  c=mix(c,tc,ort);n=normalize(mix(n,m,ort));pur=mix(pur,.96,ort);isl*=1.-ort;ao=mix(ao,.72+.42*hG,ort);go=mix(go,mix(1.,go,S(.5,.1,dz)),ort);}
 if(kir>0.&&kil>.5){float cu=(1.-kab)*K*.55+(1.-ao)*.8+.22*bu(q*17.);cu=clamp(cu*S(.45,.62,bu(q*5.)+.25)+.10,0.,.75);c=mix(c,vec3(.40,.345,.265)*(.85+.3*bu(q*40.)),cu*kir*.55);}
 /* --- aydınlatma --- */
 vec3 V=vec3(0.,0.,1.);float nl=max(dot(n,L),0.)*go*mg;
 vec3 gk=mix(vec3(.30,.345,.375),vec3(.36,.36,.34),to.z);float gkv=.55+.45*n.z;
 float gun=1.92*mix(1.,.16,at.x);vec3 renk=c*(vec3(1.06,.985,.86)*nl*gun+gk*gkv*ao*mix(.70,1.,mg)*mix(1.,.45,at.x));
 vec3 H=normalize(L+V);float a2=pur*pur;a2*=a2;float nh=max(dot(n,H),0.);float D=a2/(3.1416*pow(nh*nh*(a2-1.)+1.,2.));renk+=vec3(1.,.97,.90)*D*.055*nl*gun*mix(.35,1.,isl);
 if(isl>.01){vec3 rf=reflect(-V,n);float pe=S(.10,.34,rf.y*-.9+rf.x*-.5)*S(.95,.55,rf.y*-.9+rf.x*-.5);renk+=vec3(.75,.85,.92)*pe*.13*isl*ao*mix(.3,1.,mg)*(.35+.65*go);}
 /* yangın ışığı: aşağıdan ve yanlardan, titrek */
 if(at.x>.001){vec3 L1=normalize(vec3(-.35+.25*sin(t*3.1),.95,.42)),L2=normalize(vec3(.8,.35+.2*sin(t*4.3),.40));float x=max(dot(n,L1),0.)+.65*max(dot(n,L2),0.);renk+=(c+.02)*vec3(1.,.40,.10)*x*mix(3.4,2.0,kil)*at.x*titr*ao;
  float ck=S(.02,.42,hA)*.06+.012*bu(q*5.+t*.3);float ko=S(.10,.55,yan)*S(1.25,.75,yan);if(kil<.5&&ort<.5){renk+=vec3(1.,.28,.05)*(S(.036,.012,ck)*1.3+S(.52,.86,bu(q*3.+t*.15)*.6+.5*yuk(0,ua*2.1))*.55)*ko*titr*(1.-ipv);renk+=vec3(1.,.42,.10)*2.2*ipv*S(.16,.0,on-yk1);}
  if(kil>.5){float is=S(.15,.75,yan)*at.x;renk+=vec3(1.,.22,.035)*is*(.10+.60*S(.35,1.,r/R)+.55*(1.-ao))*(.7+.6*bu(q*4.+vec2(0.,-t*.5)))*titr;}}
 /* --- mühür: hematit, tutma yeri çekiç biçimli --- */
 if(mh.w>.5){float per=1.+mh.z*.10;vec2 w=(q-mh.xy)/per;if(dot(w,w)<4.2){
  float cf=cos(mr.x+mr.y),sf=sin(mr.x+mr.y),ct=cos(mr.z),st=sin(mr.z);
  mat3 A=mat3(cf,0.,-sf,0.,1.,0.,sf,0.,cf)*mat3(1.,0.,0.,0.,ct,st,0.,-st,ct);/* yerel -> dünya */
  vec3 ro=vec3(w,2.6)*A,rd=vec3(0.,0.,-1.)*A;float d=0.,h=1.;vec3 x;
  for(int i=0;i<54;i++){x=ro+rd*d;/* yüz +z'de */
   vec2 k=vec2(length(x.xy)-(.94-.10*S(0.,-.35,x.z)),abs(x.z+.13)-.12);float ds=min(max(k.x,k.y),0.)+length(max(k,0.))-.055;ds=max(ds,-10.);
   float bo=(length(x.xy)-mix(.70,.30,S(-.15,-.72,x.z)));bo=max(bo*.8,abs(x.z+.5)-.42);
   vec3 y=x+vec3(0.,0.,1.02);y.x-=clamp(y.x,-.50,.50);float tu=length(y)-.255;
   float a=min(ds,bo);float kf=.10;float hh=clamp(.5+.5*(a-tu)/kf,0.,1.);h=mix(a,tu,hh)-kf*hh*(1.-hh);if(h<.0022||d>5.)break;d+=h*.92;}
  if(h<.012){vec3 nn;vec2 ee=vec2(.006,0.);
   #define F(X) mis(X)
   vec3 g0=x;float yz=S(.02,.045,x.z)*S(.955,.93,length(x.xy));
   /* kapalı biçimden normal */
   vec3 N1;{vec2 rr=x.xy;float lr=length(rr)+1e-4;float al1=S(-.262,-.24,x.z);vec3 kn=normalize(vec3(rr/lr*S(.86,.97,lr),S(.99,.86,lr)*.9+.02));vec3 yn=vec3(rr/lr,0.);
    vec3 y=x+vec3(0.,0.,1.02);y.x-=clamp(y.x,-.50,.50);vec3 tn=normalize(y);vec3 bn=normalize(vec3(rr/lr,-.45));float kt=S(-.68,-.84,x.z);
    if(x.z>-.10)N1=normalize(mix(yn,kn,S(-.02,.05,x.z)));else if(lr>.72&&x.z>-.36)N1=normalize(vec3(rr/lr*S(.78,.93,lr),-S(-.15,-.29,x.z)));else N1=normalize(mix(bn,tn,kt));}
   N1=A*N1;vec3 fo=vec3(0.);
   if(yz>.01){vec2 u=vec2(x.x,x.y)/2.12+.5;fo=texture(mu,u).rgb;vec3 kk2=kbt(vec2(-x.x,x.y),0.);vec3 dn=normalize(vec3(-kk2.y*3.2,kk2.z*3.2,1.));dn.x=-kk2.y*3.2*-1.;N1=normalize(mix(N1,normalize(A*vec3(dn.x,dn.y,1.)),yz*.75));}
   vec3 rf=reflect(-V,N1);float ge=S(-.2,1.,-rf.y*.8+rf.z*.35);float pe=S(.30,.42,-rf.y*.85-rf.x*.45)*S(.86,.74,-rf.y*.85-rf.x*.45);
   float fz=.10+.90*pow(1.-max(N1.z,0.),4.);vec3 kr=vec3(.030,.033,.037)*(1.+.8*bu(x.xy*9.+x.z*7.));
   vec3 rk=kr*(.7+2.1*max(dot(N1,L),0.))+vec3(.62,.70,.76)*(ge*.13+pe*.42)*(.35+fz);rk+=vec3(1.,.96,.88)*pow(max(dot(N1,H),0.),70.)*.75;
   float ts=max(dot(N1,L),0.);rk=mix(rk,pow(fo,vec3(1.25))*vec3(1.15,1.12,1.0)*(.55+1.05*ts)+vec3(.55,.62,.66)*pe*.22+vec3(1.,.96,.9)*pow(max(dot(N1,H),0.),40.)*.30,yz*.88);
   renk=rk;}}}
 /* --- fırça --- */
 float sis=0.;if(fr.w>.01){float bo=1.62;vec2 w=q-fr.xy;/* gölge */
  vec2 g3=w-vec2(.14,.16);g3.x+=fr.z*max(.9-g3.y,0.)*.5;vec2 ug=vec2(g3.x/bo+.5,g3.y/(bo*1.504)+.02);if(ug.x>0.&&ug.x<1.&&ug.y>0.)renk*=1.-.5*textureLod(fi,vec2(ug.x,min(ug.y,.985)),4.).a*fr.w*S(0.,.3,ug.y);
  w.x+=fr.z*pow(max(1.5-w.y,0.),2.)*.17;vec2 u=vec2(w.x/bo+.5,w.y/(bo*1.504)+.02);
  if(u.x>0.&&u.x<1.&&u.y>0.){vec4 f=texture(fi,vec2(u.x,min(u.y,.985)));f.rgb*=mix(1.,.55,S(.8,1.05,u.y));f.rgb=pow(f.rgb,vec3(1.35))*1.12;f.a*=S(.0,.05+.05*gu(vec2(u.x*90.,1.)),u.y);renk=mix(renk,f.rgb,f.a*fr.w);}
  sis=exp(-pow((q.y-fr.y+.05)/.75,2.))*exp(-pow((q.x-fr.x)/1.15,2.))*S(.42,.85,bu(q*2.4+vec2(-t*1.3*sign(fr.z+.001),t*.35)))*fr.w;}
 if(to.x>0.&&to.y<.01&&to.z>0.)sis+=.30*S(.45,.85,bu(q*1.5+vec2(t*.9,-t*.25)))*S(0.,.1,to.z)*S(1.,.8,to.z);
 renk=mix(renk,vec3(.62,.555,.44),clamp(sis*.50,0.,.6));
 /* --- alevler: iki gerçek alev fotoğrafı, yukarı akan havayla bükülür --- */
 if(at.x>.001){vec2 u=p/ek.xy;float yy=(1.-u.y)/max(at.z,.05);
  vec2 bk=vec2(bu(vec2(u.x*3.5,u.y*4.+t*1.5))-.5,bu(vec2(u.x*3.+9.,u.y*3.+t*1.2))-.5)*vec2(.20,.26)*S(0.,.35,yy);
  float f1=fract(t*.62),f2=fract(t*.62+.5);vec3 a=vec3(0.);
  for(int i=0;i<2;i++){float f=i==0?f1:f2,ag=1.-abs(2.*f-1.);float ks=floor(t*.62+(i==0?0.:.5));vec2 w=vec2(u.x*.94+.03,yy*.92)+bk;w.y-=(f-.5)*.24;w.x+=(h1(vec2(ks,3.))-.5)*.10;w.y=abs(w.y);if(h1(vec2(ks,5.))>.5)w.x=1.-w.x;
   vec2 z1=vec2(clamp(w.x,.004,.996),clamp(1.-w.y,.0,.996));vec3 k=textureLod(al,vec2((z1.x+(i==0?0.:1.))*.5,z1.y),.6).rgb;k*=S(0.,.12,z1.y);a+=k*S(0.,.55,ag);}
  float bos=mix(1.,.30,S(1.75,.75,r));/* kilin önü açık kalsın */
  renk=mix(renk,renk*.70,at.x*S(.05,.4,a.r));renk+=pow(a,vec3(1.75))*vec3(1.10,.80,.52)*at.x*bos*titr;
  for(int i=0;i<3;i++){float s=30.+float(i)*17.;vec2 g=vec2(p.x+sin(p.y*.02+t*2.+float(i))*9.,p.y+t*(110.+float(i)*55.))/s;vec2 id=floor(g);float h=h1(id+float(i)*7.);vec2 cc=.2+.6*vec2(h1(id+3.),h1(id+8.));float dd=length((fract(g)-cc)*vec2(1.,.62));renk+=vec3(1.,.50,.14)*S(.045+.03*h,.0,dd)*step(.80,h)*2.2*at.x;}}
 float vi=length((p-vec2(ek.x*.5,ek.w))/ek.y);renk*=1.-.55*S(.26,.70,vi);
 renk=renk/(1.+.18*renk)*1.10;renk=pow(max(renk,0.),vec3(1./2.0));renk=mix(renk,renk*renk*(3.-2.*renk),.35);
 renk+=(h1(p*1.7+fract(t)*91.)-.5)*.018;o=vec4(clamp(renk,0.,1.),1.);}`);this.va=g.createVertexArray()}
 async yukle(){const g=this.g,A=['kabartma','yukselti','ahsap','toprak','muhur','alev','firca'],I=await Promise.all(A.map(a=>GL.yuk('hattusa/'+a+'.webp')));
  this.D=I.map((i,k)=>GL.doku(g,i,{mip:true,tekrar:k===2||k===3}))}
 ciz(k){const g=this.g,u=this.P.u;if(!g||g.isContextLost()||!this.D)return;g.viewport(0,0,this.c.width,this.c.height);g.disable(g.BLEND);g.useProgram(this.P.p);g.bindVertexArray(this.va);
  this.D.forEach((t,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t)});['kb','yk','ah','tp','mu','al','fi'].forEach((a,i)=>g.uniform1i(u[a],i));
  g.uniform4f(u.ek,...k.ek);g.uniform4f(u.bs,...k.bs);g.uniform4f(u.mh,...k.mh);g.uniform3f(u.mr,...k.mr);g.uniform4f(u.at,...k.at);g.uniform4f(u.to,...k.to);g.uniform4f(u.fr,...k.fr);g.drawArrays(g.TRIANGLES,0,3)}
}
