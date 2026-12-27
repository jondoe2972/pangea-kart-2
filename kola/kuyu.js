/* kuyu.js: dar bir sondaj kuyusunda düşüş. Kaya dokusu ekran kartında üretilir, duvar ışın adımıyla kabartılır; sonunda Dünya'nın kesitine kesintisiz geri çekilir. */
'use strict';
const DIP=12262,OLC=25,ADIM=[['828',828],['3.800',3800],['6.000',6000],['7.000',7000],['8.849',8849],['10.935',10935],['12.262',12262]];
const KG=`float h1(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*43758.5453);}vec2 h2(vec2 q){return fract(sin(vec2(dot(q,vec2(127.1,311.7)),dot(q,vec2(269.5,183.3))))*43758.5453);}
float gu(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}`;
const DOKU=KG+`in vec2 v;layout(location=0) out vec4 a;layout(location=1) out vec4 b;
float gp(vec2 q,float n){vec2 i=floor(q),f=fract(q);f=f*f*f*(f*(f*6.-15.)+10.);vec2 A=mod(i,n),B=mod(i+1.,n);return mix(mix(h1(A),h1(vec2(B.x,A.y)),f.x),mix(h1(vec2(A.x,B.y)),h1(B),f.x),f.y);}
float fb(vec2 q,float n){float s=0.,k=.5;for(int i=0;i<6;i++){s+=k*gp(q*n+float(i)*0.,n);n*=2.;k*=.5;}return s;}
/* yontulmuş yüzler: her hücrenin kendi yüksekliği ve eğimi var */
vec3 yuz(vec2 q,float n){q*=n;vec2 i=floor(q),f=fract(q);float d1=9.,d2=9.,h=0.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(x,y),id=mod(i+g,n),o=h2(id)*.86+.07,r=g+o-f;float d=dot(r,r);if(d<d1){d2=d1;d1=d;vec2 e=h2(id+7.7)-.5;h=h1(id+3.1)+dot(e,r)*1.5;}else d2=min(d2,d);}return vec3(h,sqrt(d2)-sqrt(d1),d1);}
float H(vec2 p){vec2 w=p+(vec2(fb(p+.31,4.),fb(p+.77,4.))-.5)*.16;vec3 A=yuz(w,5.),B=yuz(w+.13,13.),C=yuz(w+.41,37.);float h=A.x*.42+B.x*.24+C.x*.10+fb(w,8.)*.30;h-=.20*smoothstep(.07,0.,A.y)+.09*smoothstep(.10,0.,B.y);return h*.86;}
void main(){float e=1./1024.;float h=H(v),hx=H(v+vec2(e,0.)),hy=H(v+vec2(0.,e));vec2 n=vec2(hx-h,hy-h)*1024.*.028;vec2 w=v+(vec2(fb(v+.31,4.),fb(v+.77,4.))-.5)*.16;vec3 A=yuz(w,5.),C=yuz(w*1.,64.);
 a=vec4(clamp(n*.5+.5,0.,1.),clamp(h,0.,1.),fb(v+.5,32.));b=vec4(smoothstep(.09,.0,A.y),h1(floor(C.xy*63.)),fb(v+.2,4.),smoothstep(.16,.02,C.z)*step(.62,C.x));}`;
const KUYU=KG+`in vec2 v;out vec4 o;uniform sampler2D A,B,Y;uniform float z,hz,ist,t,dm,isk,sak;uniform vec2 en,sal;uniform float yer[7];const float PI=3.14159265,TK=3./6.2831853;
const float DR=.30;float ZD=${(DIP/OLC).toFixed(3)};
vec3 kat(float m,out float par,out float bnt){/* derinliğe göre kayanın rengi */
 vec3 K[9]=vec3[9](vec3(.40,.35,.30),vec3(.27,.34,.29),vec3(.17,.21,.26),vec3(.37,.25,.26),vec3(.56,.49,.37),vec3(.45,.40,.41),vec3(.60,.43,.38),vec3(.19,.17,.18),vec3(.52,.33,.27));float S[8]=float[8](1150.,2700.,4600.,5750.,6700.,8300.,9700.,11000.);float P[9]=float[9](.2,.15,.5,.25,.1,.7,.9,.6,.8);
 vec3 c=K[0];par=P[0];bnt=.3;for(int i=0;i<8;i++){float s=smoothstep(S[i]-14.,S[i]+14.,m);c=mix(c,K[i+1],s);par=mix(par,P[i+1],s);bnt=mix(bnt,(i==3||i==5||i==6)?1.:.35,s);}return c;}
void main(){vec2 p=(v*2.-1.)*vec2(en.x/en.y,1.);
 float ha=ist*ist*(1.-sak*.8);p+=(vec2(gu(vec2(p.x*7.,p.y*5.-t*2.3)),gu(vec2(p.x*6.+9.,p.y*6.-t*2.7)))-.5)*.034*ha;
 float eg=.50+sal.y*.05;vec3 ro=vec3(sal.x*.06,-.16,0.);float x0=sal.x*.05;/* z ekseni aşağı */
 vec3 F=vec3(sin(x0),sin(eg),cos(eg)),Rt=normalize(vec3(1.,0.,-x0)),U=normalize(vec3(0.,cos(eg),-sin(eg)));vec3 rd=normalize(F*1.02+Rt*p.x+U*p.y);
 float a=dot(rd.xy,rd.xy),b=dot(ro.xy,rd.xy);float c1=dot(ro.xy,ro.xy);float t0=(-b+sqrt(max(0.,b*b-a*(c1-1.))))/a,t1=(-b+sqrt(max(0.,b*b-a*(c1-(1.+DR)*(1.+DR)))))/a;
 float px=2./en.y/1.02;float lod=log2(1024.*TK*px*t0)+.3;float bul=min(hz*.011,1.4);float ld2=lod;float hzl=smoothstep(.12,.75,bul);bul=0.;const float CK=.045;
 float boru=smoothstep(3.4,2.6,z+rd.z*t0+.05*sin(atan(rd.x,rd.y)*5.));
 float N=16.,ts=t0,dt=(t1-t0)/N,on=t0;vec2 uv;float h=0.;bool bitti=false;
 for(int i=0;i<16;i++){vec3 P=ro+rd*ts;float r=length(P.xy);uv=vec2(atan(P.x,P.y),z+P.z)*TK;h=mix(textureLod(A,uv,ld2).z,textureLod(A,vec2(uv.x,uv.y*CK),ld2).z,hzl);h=mix(h,.94,boru);if(r>1.+(1.-h)*DR){bitti=true;break;}on=ts;ts+=dt;}
 for(int i=0;i<4;i++){float m=(on+ts)*.5;vec3 P=ro+rd*m;uv=vec2(atan(P.x,P.y),z+P.z)*TK;h=mix(mix(textureLod(A,uv,ld2).z,textureLod(A,vec2(uv.x,uv.y*CK),ld2).z,hzl),.94,boru);if(length(P.xy)>1.+(1.-h)*DR)ts=m;else on=m;}
 float T=ts;vec3 P=ro+rd*T;float tf=(ZD-z)/max(rd.z,1e-4);float zem=step(tf,T)*step(1e-3,rd.z)*step(z,ZD);
 vec3 er=vec3(normalize(P.xy),0.),et=vec3(er.y,-er.x,0.),ez=vec3(0.,0.,1.);vec3 n;vec3 al;float par,bnt,islak=0.;float ao;float par2;float mz=z*${OLC}.+P.z*${OLC}.;vec4 k,m4;
 if(zem>.5){T=tf;P=ro+rd*T;float r=length(P.xy);vec2 q=P.xy*.62+.3;k=textureLod(A,q,lod);m4=textureLod(B,q,lod);float ol=sin(r*34.+k.z*3.);n=normalize(vec3((k.xy-.5)*2.2,-1.)+vec3(P.xy/max(r,.01),0.)*ol*.5);al=vec3(.28,.16,.13)*(.35+1.1*k.w)*(.80+.20*ol)*(1.-.5*m4.x);par=.5;h=k.z;ao=mix(.35,1.,h)*smoothstep(1.32,.8,r);par2=0.;}
 else{float kos=max(.12,-dot(rd,-er));float iz=px*T;vec2 gx=vec2(iz*TK,0.),gy=vec2(0.,(iz/kos*.8+bul)*TK);k=textureGrad(A,uv,gx,gy);m4=textureGrad(B,uv,gx,gy);
 vec4 k2=textureGrad(A,uv*vec2(3.,3.)+.37,gx*3.,gy*3.);
 if(hzl>0.){vec2 us=vec2(uv.x,uv.y*CK),g2=gy*CK;vec4 y1=textureGrad(A,us,gx,g2),y2=textureGrad(B,us,gx,g2),y3=textureGrad(A,us*vec2(3.,2.)+.37,gx*3.,g2*2.);y1.y=.5;y3.y=.5;k=mix(k,y1,hzl);m4=mix(m4,y2,hzl);k2=mix(k2,y3,hzl);}
 float th=atan(P.x,P.y);float mm=mz+(m4.z-.5)*230.+34.*sin(th+mz*.004);al=kat(mm,par,bnt);
 float bz=mz*.05+3.2*sin(th*1.+.7)+m4.z*9.;float bn=gu(vec2(bz,3.))*.6+gu(vec2(bz*3.1,7.))*.4;al*=1.+bnt*(bn-.5)*1.35*(1.-hzl*.5);al*=.52+.72*k.w+.30*(k2.w-.4);al*=mix(1.,.80+.45*m4.z,.8);
 al=mix(al,al*.35,m4.x*.65);al=mix(al,vec3(.86,.82,.76)*.8,m4.w*par*.22*smoothstep(6.,2.,T));
 n=normalize(-er-(et*(k.x-.5)*1.0+ez*(k.y-.5)*1.0)*2.1*(1.-boru)-(et*(k2.x-.5)+ez*(k2.y-.5))*.75*(1.-boru));ao=mix(.22,1.,smoothstep(.05,.75,h));
 /* muhafaza borusu */
 float dk=smoothstep(.05,.0,abs(fract((z+P.z)*.8)-.5)*1.25);vec3 bo=mix(vec3(.30,.31,.33),vec3(.42,.17,.07),smoothstep(.32,.62,m4.z*.6+k.w*.5))*(.7+.5*k2.w)*(1.-.55*dk);al=mix(al,bo,boru);par=mix(par,1.2,boru);
 /* su çıkan yer */
 islak=smoothstep(6750.,7000.,mz)*smoothstep(7650.,7250.,mz);float wz=z+P.z;float ak=gu(vec2(th*9.+(k.z-.5)*2.4+.5*sin(wz*2.1),wz*.55-t*1.7))*.65+gu(vec2(th*23.+k.z*3.,wz*1.3-t*3.1))*.35;float sz=smoothstep(.55,.80,ak)*islak*(1.-hzl);al*=1.-.45*islak;n=normalize(n+et*(ak-.5)*islak*.9);par=mix(par,2.2,islak);islak=islak*.5+sz;
 /* duvara boyanmış derinlik yazısı */
 par2=0.;for(int i=0;i<7;i++){float dy=(z+P.z)-yer[i];if(abs(dy)<2.2){float bo2=.55+.45*smoothstep(.22,.42,k.z*.55+k2.z*.45);float cz=smoothstep(.055,.03,abs(dy-1.02));vec2 yq=vec2(th/1.36+.5,(dy+.62)/1.42);float yz=0.;if(yq.x>0.&&yq.x<1.&&yq.y>0.&&yq.y<1.)yz=textureGrad(Y,vec2(yq.x,(yq.y+float(i))/7.),vec2(iz*.30,0.),vec2(0.,iz/kos*.08)).r;par2=max(par2,max(cz,yz)*bo2);}}
 al=mix(al,vec3(1.05,.80,.22),par2*.93);}
 /* baş lambası */
 vec3 Lp=ro+vec3(.30,.34,-.25);vec3 L=Lp-P;float ld=length(L);L/=ld;float df=max(0.,dot(n,L));float gol=1.;
 if(zem<.5&&boru<.9){float s=0.;for(int i=1;i<6;i++){vec3 q=P+L*float(i)*.035;vec2 u2=vec2(atan(q.x,q.y),z+q.z)*TK;float hh=mix(textureLod(A,u2,ld2+.5).z,textureLod(A,vec2(u2.x,u2.y*CK),ld2).z,hzl);s=max(s,(length(q.xy)-(1.+(1.-hh)*DR))*14.);}gol=1.-clamp(s,0.,1.)*.85;}
 vec3 isi=mix(vec3(1.,.95,.86),vec3(1.,.70,.46),ist);float sn=1./(1.+ld*ld*.26);vec3 hv=normalize(L-rd);float sp=pow(max(0.,dot(n,hv)),mix(24.,70.,min(1.,islak)))*(.10+.35*par*k.w+1.3*islak);
 vec3 c=al*(df*gol*(3.5-1.7*ist*ist)*sn+.036)*ao*isi+sp*sn*gol*isi*.9;
 /* alttan gelen kızıllık: sıcaklığı anlatır */
 float kz=ist*ist*ist;vec3 kor=mix(vec3(.75,.05,.01),vec3(1.,.27,.04),ist);float asa=max(0.,n.z);c+=par2*vec3(.20,.135,.025);c+=al*kor*(asa*2.6+.16)*kz*(.5+.8*smoothstep(0.,9.,P.z))*ao*1.5;
 float sis=1.-exp(-max(0.,P.z)*mix(.10,.17,ist));float ny=.86+.14*sin(t*1.7)*sin(t*2.9);vec3 dib=kor*kz*.95*ny;c=mix(c,dib*(.55+.6*exp(-length(rd.xy)*3.5)),sis*sis);c+=zem*al*kor*kz*.7*ny*smoothstep(1.2,.1,length(P.xy));
 /* toz */
 for(int i=0;i<3;i++){float r=.34+.2*float(i);float b2=dot(ro.xy,rd.xy),c2=dot(ro.xy,ro.xy)-r*r;float tt=(-b2+sqrt(max(0.,b2*b2-a*c2)))/a;vec3 q=ro+rd*tt;if(tt<T){vec2 g=vec2(atan(q.x,q.y)*4.+float(i),(q.z+z*(1.+.0*float(i))+t*(.05+.45*ist))*2.2);vec2 id=vec2(mod(floor(g.x),25.),floor(g.y));vec2 f=fract(g)-.5-(h2(id+float(i)*9.)-.5)*.7;f.y/=1.+hzl*7.;float s=smoothstep(.045,.0,length(f*vec2(1.,.6)))*step(.72,h1(id+5.));c+=s*mix(vec3(.5),vec3(1.4,.5,.15),ist)*.55/(1.+tt*tt*.25)/(1.+hzl);}}
 c*=1.-.30*dot(v-.5,v-.5)*2.;c=1.-exp(-c*1.55);c=pow(c,vec3(.86));o=vec4(mix(c,vec3(1.,.55,.22),isk),1.);}`;
const DUNYA=KG+`in vec2 v;out vec4 o;uniform sampler2D D,A,B;uniform vec2 en;uniform vec3 ko,hd,rg;uniform float d,t,isk,mx;const float R=6371.;
vec4 ta(sampler2D S,vec2 q,float s,float ip){float a=exp2(floor(s)),f=fract(s),l=log2(ip*a*1024.);return mix(textureLod(S,q*a,l),textureLod(S,q*a*2.,l+1.),f);}
vec3 kes(vec2 q,vec2 yr,float ip){/* q: kesit yüzü, yr: kuyunun ağzına göre, ip: bir pikselin boyu */float r=length(q),D0=(1.-r)*R;vec2 y2=yr+vec2(.013,.007);float s=log2(.75/d);vec4 k=ta(A,y2,s,ip),m=ta(B,y2,s,ip),k2=ta(A,y2.yx+.3,s+1.6,ip);vec2 e=(k.xy-.5)*1.5+(k2.xy-.5)*.8;float is=max(0.,dot(normalize(vec3(e.x,-e.y,1.)),normalize(vec3(.55,.62,.62))));float ay=atan(q.x,q.y);
 float bant=gu(vec2(D0*.62+(k.z+m.z)*2.2+yr.x*R*.09,2.))*.65+gu(vec2(D0*2.1+m.z*3.+yr.x*R*.25,5.))*.35;
 vec3 kb=mix(vec3(.17,.16,.17),vec3(.62,.50,.42),bant);kb*=(.35+1.15*is)*(.62+.6*k.w)*(.55+.6*k.z);kb*=1.-.5*m.x;kb=mix(kb,vec3(.16,.20,.09)*(.6+k.w),smoothstep(.5,.0,D0+k.w*.3));kb=mix(kb,kb*vec3(1.7,.72,.45),smoothstep(10.,35.,D0));
 float mt=smoothstep(35.,2890.,D0);float ak=gu(vec2(ay*8.+k.z*1.2,r*8.))*.55+gu(vec2(ay*21.+m.z*2.,r*19.))*.45;float ic=(is-.55)*.55+(k.z-.5)*.35;
 vec3 mn=mix(vec3(.40,.055,.02),vec3(1.,.36,.05),clamp(mt*.85+(ak-.5)*.6+ic*.55,0.,1.))*(.80+.7*ic);
 float dq=smoothstep(2890.,5150.,D0);vec3 dc=mix(vec3(1.,.50,.07),vec3(1.,.82,.30),clamp(dq+(ak-.5)*.7+ic*.3,0.,1.))*(1.02+.25*ic);vec3 cc=mix(vec3(1.,.90,.55),vec3(1.,.99,.92),smoothstep(5150.,6371.,D0))*(1.+.12*ic);
 float w=max(1.2,d*R*.0014);vec3 c=mix(kb,mn,smoothstep(35.-w,35.+w,D0));c=mix(c,dc,smoothstep(2875.,2905.,D0));c=mix(c,cc,smoothstep(5135.,5165.,D0));c+=vec3(.5,.22,.05)*(exp(-pow((D0-2890.)/80.,2.))*.5+exp(-pow((D0-5150.)/80.,2.))*.5);return c;}
void main(){vec2 p=(v*2.-1.)*vec2(en.x/en.y,1.);vec3 F=normalize(hd-ko),Rt=normalize(cross(F,vec3(0.,1.,0.))),U=cross(Rt,F);vec3 rd=normalize(F*1.9+Rt*p.x+U*p.y);
 float b=dot(ko,rd),cc=dot(ko,ko)-1.,di=b*b-cc;vec3 c;
 /* gök */
 {vec2 q=vec2(atan(rd.x,-rd.z),asin(rd.y))*90.;vec2 i=floor(q);float s=step(.965,h1(i))*smoothstep(.22,.0,length(fract(q)-.5-(h2(i)-.5)*.5));float yk=smoothstep(.02,.4,d);c=mix(vec3(.05,.10,.17)+vec3(.12,.17,.20)*exp(-max(0.,length(ko+rd*max(0.,-b))-1.)*900.),vec3(.006,.009,.016),yk)+s*(.25+.5*h1(i+4.))*yk;float yk2=b<0.?length(ko-rd*b):length(ko);c+=vec3(.22,.48,.95)*exp(-max(0.,yk2-1.)*34.)*.55*yk;}
 if(di>0.){float s=sqrt(di),t0=-b-s,t1=-b+s;if(t1>0.){vec3 P=ko+rd*max(t0,0.);bool oy=P.x>0.&&P.z>0.;bool ic=t0<=0.;
  if(!oy&&!ic){float la=P.y;/* Kola yukarıda *//* döndür: sahne y ekseni → Kola */float f=${(69.396*Math.PI/180).toFixed(5)},l=${(30.61*Math.PI/180).toFixed(5)};vec3 y=vec3(cos(f)*cos(l),cos(f)*sin(l),sin(f)),k=vec3(-sin(l),cos(l),0.),g=cross(y,k);float ca=cos(rg.y),sa=sin(rg.y);vec3 x2=k*ca+g*sa,z2=cross(x2,y);vec3 w=x2*P.x+y*P.y+z2*P.z;vec2 u=vec2(atan(w.y,w.x)/6.2831853+.5,acos(clamp(w.z,-1.,1.))/3.14159265);vec3 T=textureLod(D,u,0.).rgb;T=pow(T,vec3(1.25));vec3 Li=normalize(vec3(.35,.75,.75));float df=max(0.,dot(P,Li));c=T*(.10+1.45*df);float fr=pow(1.-max(0.,dot(P,-rd)),3.);c+=vec3(.25,.5,1.)*fr*.55*(.3+df);}
  else{float en1=max(t0,0.),tm=1e9;vec2 q,yr;int hg=0;float ta=-ko.z/rd.z;if(ta>en1&&ta<t1){vec3 Q=ko+rd*ta;if(Q.x>-2e-4*d){tm=ta;hg=1;}}float tb=-ko.x/rd.x;if(tb>en1&&tb<t1&&tb<tm){vec3 Q=ko+rd*tb;if(Q.z>-2e-4*d){tm=tb;hg=2;}}
   if(hg>0){vec3 Q=ko+rd*tm;if(hg==1){q=Q.xy;yr=vec2((ko.x-mx)+rd.x*tm,(ko.y-1.)+rd.y*tm);}else{q=Q.zy;yr=vec2(-Q.z-mx,(ko.y-1.)+rd.y*tm);}c=kes(q,yr,tm*2./en.y/1.9);if(hg==2)c*=.72;c*=1.02;float kose=min(Q.x+(hg==2?Q.z:0.),1.);if(d>.02)c*=.80+.20*smoothstep(0.,.10*min(1.,d),max(kose,0.));
    /* kuyu: gerçek boyunda, görünsün diye en az iki piksel kalın */
    if(hg==1){float ip=tm*2./en.y/1.9;float g=abs(yr.x);float D1=-yr.y*R;float ici=step(D1,12.262)*step(-.02,D1);float w=max(1.8*ip,1.2e-7);c=mix(c,vec3(1.,.93,.72),smoothstep(w,w*.55,g)*ici);float gd=length(vec2(yr.x,max(0.,max(yr.y,-12.262/R-yr.y))));c+=vec3(1.,.50,.12)*(exp(-gd/(ip*6.))*.6+exp(-gd/(ip*26.))*.22)*smoothstep(.3,.02,d);}
   }}}}
 c=pow(max(c,0.),vec3(.92));o=vec4(mix(c,vec3(1.,.55,.22),isk),1.);}`;
class Kuyu{constructor(c){this.c=c;this.kl=1;this.ort=16;this.sal=[0,0];c.addEventListener('webglcontextlost',e=>e.preventDefault());c.addEventListener('webglcontextrestored',()=>{this.g=this.dt=null;this.kur();if(this.g&&this.m){this.boyut(this.m);this.dunya('kola/yer.webp')}})}
  kur(){if(this.g||this.yok)return;const g=this.g=GL.ac(this.c,{alpha:false,preserveDrawingBuffer:true});if(!g){this.yok=1;return}
    this.va=g.createVertexArray();g.bindVertexArray(this.va);const P=GL.prog(g,GL.tam,DOKU),N=1024,t=[0,1].map(()=>{const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texStorage2D(g.TEXTURE_2D,11,g.RGBA8,N,N);return t}),f=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,f);t.forEach((q,i)=>g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0+i,g.TEXTURE_2D,q,0));g.drawBuffers([g.COLOR_ATTACHMENT0,g.COLOR_ATTACHMENT1]);g.viewport(0,0,N,N);g.useProgram(P.p);g.drawArrays(g.TRIANGLES,0,3);g.bindFramebuffer(g.FRAMEBUFFER,null);
    const an=g.getExtension('EXT_texture_filter_anisotropic');t.forEach(q=>{g.bindTexture(g.TEXTURE_2D,q);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);if(an)g.texParameterf(g.TEXTURE_2D,an.TEXTURE_MAX_ANISOTROPY_EXT,6)});this.T=t;
    const y=document.createElement('canvas');y.width=1024;y.height=1792;const x=y.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,1024,1792);x.fillStyle='#fff';x.textAlign='center';x.textBaseline='middle';ADIM.forEach(([s],i)=>{x.font='800 236px "Stick No Bills"';const w=x.measureText(s+' m').width;x.save();x.translate(512,i*256+140);x.scale(Math.min(1.35,980/w),1);x.fillText(s+' m',0,0);x.restore()});this.Y=GL.doku(g,y,{mip:1});
    this.K=GL.prog(g,GL.tam,KUYU);this.D=GL.prog(g,GL.tam,DUNYA)}
  async dunya(u){if(!this.g||this.dt)return;try{this.dt=GL.doku(this.g,await GL.yuk(u),{})}catch(e){}}
  boyut(m){if(!this.g)return;const o=Math.min(devicePixelRatio||1,2)*this.kl,c=this.c,w=Math.round(m.W*o),h=Math.round(m.H*o);if(c.width!==w||c.height!==h){c.width=w;c.height=h}this.m=m}
  /* yavaş telefonda çözünürlüğü kendisi düşürür */
  olc(dt){this.ort+=(dt*1000-this.ort)*.04;this.n=(this.n||0)+1;if(this.n>50&&this.ort>23&&this.kl>.55){this.kl*=.82;this.n=0;this.boyut(this.m)}}
  bas(P,L){const g=this.g;g.viewport(0,0,this.c.width,this.c.height);g.disable(g.BLEND);g.useProgram(P.p);g.bindVertexArray(this.va);L.forEach(([n,t],i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t);P.u[n]&&g.uniform1i(P.u[n],i)});P.u.en&&g.uniform2f(P.u.en,this.c.width,this.c.height)}
  ciz(m,hiz,t,isk=0){const g=this.g,P=this.K,u=P.u;if(!g||g.isContextLost())return;this.bas(P,[['A',this.T[0]],['B',this.T[1]],['Y',this.Y]]);const f=(n,v)=>u[n]&&g.uniform1f(u[n],v),i=kis(m/DIP);
    f('z',Math.min(m/OLC,DIP/OLC-2.5));f('hz',Math.abs(hiz)/OLC);f('ist',i);f('t',t);f('dm',m);f('isk',isk);f('sak',sakin?1:0);g.uniform2f(u.sal,this.sal[0],this.sal[1]);u.yer&&g.uniform1fv(u.yer,ADIM.map(a=>a[1]/OLC-(a[1]===DIP?4.2:0)));g.drawArrays(g.TRIANGLES,0,3)}
  /* q 0: 12 kilometrelik kesit, 1: bütün Dünya */
  uzak(q,t,isk=0){const g=this.g,P=this.D,u=P.u;if(!g||!this.dt||g.isContextLost())return;const m=this.m,dar=Math.max(1,1.02*m.H/m.W/1.88),d=Math.exp(lerp(Math.log(.0040),Math.log(4.2*dar),q)),b=.004,w=yum(.05,3.2,d),hd=[lerp(b,0,w),lerp(1-.00135,.27,w),0],y=yum(.01,2.6,d);let n=[lerp(0,.62,y),lerp(0,.50,y),lerp(1,.80,y)];const l=Math.hypot(...n);n=n.map(v=>v/l);const ko=hd.map((v,i)=>v+n[i]*d);this.kam={ko,hd,d};
    this.bas(P,[['D',this.dt],['A',this.T[0]],['B',this.T[1]]]);g.uniform3fv(u.ko,ko);g.uniform3fv(u.hd,hd);u.rg&&g.uniform3f(u.rg,0,2.2,0);g.uniform1f(u.d,d);u.t&&g.uniform1f(u.t,t);g.uniform1f(u.isk,isk);g.uniform1f(u.mx,b);g.drawArrays(g.TRIANGLES,0,3);return d}
  /* dünyadaki bir noktanın ekrandaki yeri (css pikseli) */
  yer(p){const{ko,hd}=this.kam,c=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],bir=a=>{const l=Math.hypot(...a);return a.map(v=>v/l)},nk=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],F=bir(hd.map((v,i)=>v-ko[i])),R1=bir(c(F,[0,1,0])),U=c(R1,F),q=p.map((v,i)=>v-ko[i]),z=nk(q,F)/1.9,H=this.m.H;return[this.m.W/2+nk(q,R1)/z*H/2,H/2-nk(q,U)/z*H/2]}}
