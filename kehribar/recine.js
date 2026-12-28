/* Kehribar: akan reçine (gerçek akış hesabı) ve arkadan ışık alan taş */
'use strict';
class Recine{
 constructor(c){this.c=c;const g=this.g=GL.ac(c,{preserveDrawingBuffer:true});if(!g)return;this.va=g.createVertexArray();
  const V='out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}';
  const O=`in vec2 v;out vec4 o;uniform sampler2D B,T0,T1,Hh,K;uniform vec2 en;uniform float t,yas,gom;uniform vec4 kr;
float h1(vec2 q){q=fract(q*vec2(.1031,.1030));q+=dot(q,q.yx+33.33);return fract((q.x+q.y)*q.x*43.7+q.y*7.13);}
vec2 h2(vec2 q){return vec2(h1(q),h1(q+17.7));}
float gur(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float bul(vec2 q){return .5*gur(q)+.27*gur(q*2.03+7.)+.15*gur(q*4.1+3.)+.08*gur(q*8.3+1.);}
float s(float a,float b,float x){return smoothstep(a,b,x);}
vec3 ton(vec3 c){c=max(c,0.);return pow(c*(2.51*c+.03)/(c*(2.43*c+.59)+.14),vec3(1./2.2));}
vec3 lin(vec3 c){return pow(c,vec3(2.2));}
/* ormanın yansıması: üstte yaprakların arasından gök */
vec3 cevre(vec3 r){float y=-r.y*.5+.5;vec3 k=mix(vec3(.012,.022,.012),vec3(.05,.10,.045),s(.2,.8,y));float g=bul(r.xy*3.2+vec2(3.,8.));k+=vec3(.95,1.05,.92)*s(.50,.72,g)*s(.45,.95,y)*1.3;return k;}
/* üstünü örten çamur, altında taşlaşmış katlar (fotoğraf dokusu) */
vec3 toprak(vec2 q,float y0){vec2 u=vec2(q.x*.80+.1,(q.y-y0)*.80/1.5625);return lin(texture(K,u).rgb)*1.15;}
`;
  /* ---- 1: ağaç kabuğu üstünde akan reçine */
  this.A=GL.prog(g,V,O+`uniform vec4 kt;uniform vec2 iz;
float hh(vec2 q){vec2 n=vec2(textureSize(Hh,0)),p=q*n-.5,i=floor(p),f=fract(p);vec2 a=f*f,b=a*f;vec2 w0=(1.-3.*f+3.*a-b)/6.,w1=(4.-6.*a+3.*b)/6.,w2=(1.+3.*f+3.*a-3.*b)/6.,w3=b/6.;vec2 g0=w0+w1,g1=w2+w3,x0=(i-.5+w1/g0+.0)/n,x1=(i+1.5+w3/g1)/n;x0+=0./n;
 return g0.y*(g0.x*texture(Hh,vec2(x0.x,x0.y)).r+g1.x*texture(Hh,vec2(x1.x,x0.y)).r)+g1.y*(g0.x*texture(Hh,vec2(x0.x,x1.y)).r+g1.x*texture(Hh,vec2(x1.x,x1.y)).r);}
vec4 kuy(sampler2D T,vec2 P,float l){vec2 u=(P-kt.xy)/kt.zw;if(u.x<0.||u.x>1.||u.y>1.||u.y<0.)return vec4(0.);vec4 c=textureLod(T,u,l);return c;}
vec3 alt(vec2 P,float lo){vec2 q=vec2(P.x,P.y/en.y*en.x);float k=en.y/en.x;vec2 bu=vec2(.5+(q.x-.5)*min(1.,k/1.9),(q.y-.5)*min(1.,1.9/k)+.5);vec3 c=lin(textureLod(B,bu,lo).rgb)*1.75;
 float g=kuy(T1,P-vec2(.012,.020),4.).a*.55+kuy(T0,P-vec2(.018,.030),4.6).a*.5;c*=1.-.80*min(1.,g);
 vec4 a=kuy(T0,P,lo);c=mix(c,lin(a.rgb)*1.35*vec3(.84,1.,1.16),a.a);float g2=kuy(T1,P-vec2(.008,.012),3.).a;c*=1.-.45*g2*a.a;vec4 b=kuy(T1,P,lo);c=mix(c,lin(b.rgb)*1.50*vec3(.82,1.,1.16),b.a);return c;}
void main(){vec2 P=vec2(v.x,v.y*en.y/en.x);float e=1./150.;vec2 E=vec2(e,e*en.x/en.y);
 float h=hh(v),hx=hh(v+vec2(E.x,0.))-hh(v-vec2(E.x,0.)),hy=hh(v+vec2(0.,E.y))-hh(v-vec2(0.,E.y));
 float m=s(.035,.10,h);vec2 gr=vec2(hx,hy)/(2.*e)*.125;float lap=(hh(v+vec2(E.x,0.))+hh(v-vec2(E.x,0.))+hh(v+vec2(0.,E.y))+hh(v-vec2(0.,E.y))-4.*h);
 vec3 n=normalize(vec3(-gr*1.25,1.));
 vec3 kuru=alt(P,0.);float go=s(.03,.35,hh(v-vec2(.018,.026*en.x/en.y)));kuru*=1.-.62*go*(1.-m);
 float d=h*.115;vec2 of=-n.xy/n.z*d*.62;vec3 ic=alt(P+of,0.)*1.12;
 float yol=h*(1.+.4*dot(gr,gr));vec3 sg=mix(vec3(.08,.58,2.3),vec3(.30,1.25,4.6),yas);ic*=exp(-sg*yol*1.15);
 ic*=1.+clamp(-lap*2.6,-.35,1.1);
 float gu=max(0.,dot(n,normalize(vec3(-.42,-.62,.66))));vec3 yay=mix(vec3(1.,.50,.075),vec3(.85,.30,.03),yas)*(1.-exp(-h*1.0))*(.075+.24*gu);ic+=yay;
 float ka=length(gr);ic+=vec3(1.,.55,.10)*.42*s(.45,1.5,ka)*max(0.,dot(normalize(gr+1e-4),normalize(vec2(-.55,-.80))))*min(1.,h*2.4);
 /* hava kabarcıkları */
 for(int i=0;i<2;i++){float f=i==0?24.:38.;vec2 q=(P+of*.6+vec2(0.,-t*.004))*f,c=floor(q),z=fract(q)-.5;vec2 r=h2(c+float(i)*31.);if(r.x>.90){z-=(r-.5)*vec2(3.,.5)*.4;float R0=.07+.15*r.y*fract(r.x*37.),D=length(z)/R0;float b=s(1.,.86,D);ic=mix(ic,ic*(.45+.85*s(.75,.1,D))+vec3(1.,.8,.45)*.8*s(.38,.0,length(z/R0+vec2(.38,.42))),b*s(.25,.5,h));}}
 vec3 r=reflect(vec3(0.,0.,-1.),n);float fr=.035+.965*pow(1.-n.z,5.);vec3 y=cevre(r)*fr*1.05;
 vec3 is=normalize(vec3(-.46,-.66,1.45));float sp=pow(max(0.,dot(normalize(is+vec3(0,0,1.)),n)),420.);y+=vec3(1.,.97,.88)*sp*5.;
 float pe=s(.965,.985,dot(normalize(vec3(.35,-.55,1.9)),n))*.10;y+=vec3(.8,1.,.75)*pe;
 vec3 c=mix(kuru,ic+y,m);
 vec2 w=v-.5;c*=1.05-.95*dot(w,w);c*=mix(1.,.36,s(.30,.0,v.y)*.85);
 if(gom>0.){float ka2=gom*1.25;float y0=1.-ka2+.10*(bul(vec2(P.x*3.,2.))-.5);float a=s(y0-.004,y0+.012,v.y);c=mix(c*(1.-.6*s(y0-.12,y0,v.y)*(1.-a)),toprak(P,(y0-.9*max(0.,gom-.85))*en.y/en.x)*(.62+.38*s(y0,y0+.05,v.y)),a);}
 o=vec4(ton(c),1.);}`);
  /* ---- 2: taş, ışık arkada */
  this.S=GL.prog(g,V,O+`uniform vec3 ts;uniform vec3 gn;uniform float dn;
vec2 sek(vec2 q){float a=.16;return mat2(cos(a),-sin(a),sin(a),cos(a))*q;}
float yr(vec2 p){vec2 q=sek(p)/vec2(.80,1.16);float an=atan(q.y,q.x);float r=pow(pow(abs(q.x),2.2)+pow(abs(q.y),2.2),1./2.2);return r/(1.+.030*sin(an*2.+.7)+.034*sin(an*3.+2.1)+.010*sin(an*5.+.4));}
float on(vec2 p){float r=yr(p);return .46*pow(max(0.,1.-pow(r,2.7)),.56);}
float ar(vec2 p){float r=yr(p);return .30*pow(max(0.,1.-pow(r,3.4)),.60)*(1.+.10*sin(p.x*3.+p.y*2.));}
vec3 nrm(vec2 p,float i){float e=.006;float a,b;if(i>0.){a=on(p+vec2(e,0.))-on(p-vec2(e,0.));b=on(p+vec2(0.,e))-on(p-vec2(0.,e));}else{a=ar(p+vec2(e,0.))-ar(p-vec2(e,0.));b=ar(p+vec2(0.,e))-ar(p-vec2(0.,e));}return normalize(vec3(-a/(2.*e),-b/(2.*e),1.));}
/* arkadaki orman ve güneş: d yönü, p yer */
vec3 arka(vec2 p,vec2 d){vec2 q=p+d*1.7;float g=length(q-gn.xy);vec3 c=mix(vec3(.005,.016,.009),vec3(.016,.046,.022),.5+.5*sin(q.x*1.7+1.3*sin(q.y*1.1+.6))*cos(q.y*1.3+.4));
 c+=vec3(1.,.70,.26)*gn.z*(.95*exp(-g*g*5.5)+.30*exp(-g*1.65)+.030*exp(-g*.55));c+=vec3(1.,.93,.75)*gn.z*2.6*s(.21,.12,g);return c;}
vec4 kuy(sampler2D T,vec2 p,float l){vec2 u=(p-vec2(.10,-.10))/(vec2(.516,1.)*3.02)+.5;if(u.x<0.||u.x>1.||u.y>1.||u.y<0.)return vec4(0.);return textureLod(T,u,l);}
float bok(vec2 p){float a=0.;for(int k=0;k<2;k++){float f=k==0?2.3:3.6;vec2 q=p*f+float(k)*7.3,c=floor(q);for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 C=c+vec2(i,j),r=h2(C+float(k)*19.);float R0=.20+.26*r.y;float d=length(q-C-.5-(r-.5)*.8);a+=s(R0*1.25,R0*.45,d)*.8*step(.74,r.x)*(.4+.6*r.y);}}return a;}
void main(){vec2 P=vec2(v.x,v.y*en.y/en.x);vec2 p=(P-ts.xy)/ts.z;float px=1.5/en.x/ts.z;
 vec3 zem=arka(p,vec2(0.));float gg=length(p-gn.xy);zem+=vec3(.35,.42,.10)*bok(p)*gn.z*(.13*exp(-gg*.9)+.016);
 float r=yr(p);float A=s(1.+px*1.3,1.-px*1.3,r);vec3 c=zem;
 c*=1.-.5*s(1.22,.98,r)*(1.-A)*(1.-.75*gn.z);
 if(A>0.){vec2 q=r>.995?p*(.995/r):p;float zf=on(q),zb=ar(q);vec3 n=nrm(q,1.);
  float da=bul(q*2.2+3.);n=normalize(n+vec3((bul(q*3.1)-.5),(bul(q*3.1+9.)-.5),0.)*.05);
  vec3 d1=refract(vec3(0.,0.,-1.),n,1./1.54);vec2 y1=d1.xy/-d1.z;float T=zf+zb;vec2 qb=q+y1*T;float rb=yr(qb);if(rb>.98)qb*=.98/rb;zb=ar(qb);T=zf+zb;
  vec3 nb=nrm(qb,-1.);nb.z=-nb.z;/* arka yüzün dışa bakan yönü */vec3 d2=refract(d1,-nb,1.54);float tir=0.;if(dot(d2,d2)<.01){d2=reflect(d1,-nb);d2.z=-abs(d2.z)-.25;tir=1.;}
  vec2 yo=clamp(d2.xy/max(.28,-d2.z),-2.2,2.2);vec3 isk=arka(qb,yo*.62)*mix(1.,.42,tir);
  /* içteki ince akış izleri */
  vec2 w=q+y1*zf*.7;float ak=bul(vec2(w.x*1.6+.6*bul(w*2.),w.y*7.+2.6*bul(w*1.7+5.)));isk*=.62+.80*ak;float ve=abs(bul(vec2(w.x*1.1+w.y*.7,w.y*2.6-w.x*1.3)+30.)-.47);isk*=1.-.34*s(.035,.0,ve);
  float yl=T*length(vec3(y1,1.));vec3 sg=vec3(.30,2.15,8.0)*(.72+.62*bul(q*1.5+y1*.5+21.));
  float gl=length(q-gn.xy);vec3 ic=vec3(1.,.50,.075)*gn.z*(.30*exp(-gl*gl*1.9)+.085*exp(-gl*.9))*(1.-exp(-yl*2.2));
  /* derindeki tozlar */
  float tz=0.;for(int i=0;i<3;i++){float f=9.+float(i)*8.;vec2 z=(q+y1*(zf*.4+.2*float(i))+dn*.03*float(i))*f,k=floor(z);vec2 h=h2(k+float(i)*13.);if(h.x>.80){vec2 zz=fract(z)-.5-(h-.5)*vec2(4.,.5)*.12;float an=h.y*6.3;zz=mat2(cos(an),-sin(an),sin(an),cos(an))*zz;zz.y*=1.+4.*fract(h.x*91.);tz=max(tz,s(.16,.02,length(zz))*(.35+.5*h.y));}}
  vec2 e0=q+y1*zf*.95+vec2(dn*.05,0.),e1=q+y1*zf*.55;vec4 a0=kuy(T0,e0,.3),a1=kuy(T1,e1,0.);
  float go=kuy(T1,e1+vec2(.015,.02),3.).a;
  vec3 ge=isk*exp(-sg*yl)*1.55+ic;vec3 arkaIs=ge;
  float s0=a0.a*.80,s1=a1.a*.955;ge*=1.-s0*(1.-.22*vec3(1.,.55,.25));ge+=lin(a0.rgb)*a0.a*(.10+.55*gn.z*exp(-gl*1.1))*vec3(1.,.62,.24)*(1.-go*.4);
  ge*=1.-s1*(1.-.10*vec3(1.,.42,.12));ge+=lin(a1.rgb)*a1.a*(.42+.55*gn.z*exp(-gl*gl*1.2))*vec3(.62,.58,.36);
  ge*=1.-tz*.72;
  for(int i=0;i<2;i++){vec2 z=(q+y1*zf*.8+float(i)*3.1)*2.1,k=floor(z);vec2 h=h2(k+77.+float(i)*9.);if(h.x>.70){vec2 zz=fract(z)-.5-(h-.5)*vec2(1.,.4)*.3;float an=h.y*6.3+.4*dn;zz=mat2(cos(an),-sin(an),sin(an),cos(an))*zz;zz.y*=1.7+2.5*fract(h.x*53.);float D=length(zz)/(.16+.16*h.y);float ha=s(1.,.96,D)*(.35+.65*s(.2,1.,D))*(.8+.12*sin(D*20.+bul(zz*18.)*5.));float yn=pow(max(0.,1.-abs(dot(normalize(gn.xy-q+.01),vec2(cos(an),sin(an))))),3.);ge+=vec3(1.,.62,.16)*ha*(.05+.55*yn)*gn.z*exp(-gl*.8)*(1.-s1);}}
  /* kabarcıklar */
  for(int i=0;i<2;i++){float f=i==0?6.5:12.;vec2 z=(q+y1*zf*(i==0?.35:.9))*f,k=floor(z);vec2 h=h2(k+float(i)*41.+3.);if(h.x>.80){vec2 zz=fract(z)-.5-(h-.5)*vec2(3.,.6)*.14;float R0=.06+.16*h.y*h.y,D=length(zz)/R0;float b=s(1.,.93,D);vec3 kb=arkaIs*(.22+1.5*s(.80,.25,D))+vec3(1.,.85,.5)*(.10+.5*gn.z)*s(.30,.05,length(zz/R0+vec2(.40,.46)));ge=mix(ge,kb,b*.85);}}
  /* kenarda toplanan ışık */
  float kn=s(.80,.985,r);vec2 kd=normalize(gn.xy-q+1e-4);float ku=max(0.,-dot(normalize(q),kd));ge+=vec3(1.,.42,.05)*kn*(.03+.95*pow(ku,3.))*gn.z*.60;ge*=1.-.62*s(.93,1.,r);
  /* cilalı yüzdeki yansıma */
  vec3 R=reflect(vec3(0.,0.,-1.),n);float fr=.045+.955*pow(1.-max(0.,n.z),5.);ge+=cevre(R)*fr*.55;
  vec2 pc=R.xy-vec2(-.50+dn*.10,-.66);pc=mat2(.94,-.34,.34,.94)*pc;float pn=s(.21,.12,abs(pc.x))*s(.32,.22,abs(pc.y));pn*=(.35+.65*s(-.3,.3,-pc.y))*(1.-.75*s(.035,.015,abs(pc.x+.03)))*(.7+.6*bul(pc*7.));ge+=vec3(.86,1.,.90)*pn*.34*(.75+.5*da);
  float al2=s(.80,.99,dot(R,normalize(vec3(.62,.60,.50))));ge+=vec3(.7,.9,.6)*al2*.05;
  c=mix(c,ge,A);}
 vec2 w=v-.5;c*=1.04-.75*dot(w,w);
 if(gom>0.){float m=length((P-ts.xy)*vec2(1.,.8))*.9+.22*bul(P*5.);float a=s(1.02,.80,(1.-gom)*1.9-m+.80+.0);a=1.-s(0.,.10,(1.-gom)*1.75-m);c=mix(c,toprak(P,-.385*en.y/en.x),a);}
 c+=(h1(v*en+t)-.5)*.004;o=vec4(ton(c*1.05),1.);}`);
 }
 async yukle(){const g=this.g,al=async f=>{const i=new Image;i.src='kehribar/'+f+'.avif';await i.decode();return i};const[b,k,a,o,z]=await Promise.all(['kabuk','kabart','tuy0','tuy1','toprak'].map(al));
  this.kb=GL.doku(g,b,{mip:1});this.t0=GL.doku(g,a,{mip:1});this.t1=GL.doku(g,o,{mip:1});this.kab=k;this.tp=GL.doku(g,z,{mip:1});for(const x of[g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,x,g.MIRRORED_REPEAT);this.on=o;this.hd=g.createTexture();g.bindTexture(g.TEXTURE_2D,this.hd);for(const[x,y]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,x,y)}
 /* kuyruğun ağaçtaki yeri: ekran eni = 1 */
 yer(W,H){const k=H/W,th=k*.90,tw=th*.516;return[(1-tw)/2+.015,-.02*k,tw,th]}
 kur(W,H){const n=this.n=100,m=this.m=Math.round(n*H/W);this.h=new Float32Array(n*m);this.dh=new Float32Array(n*m);this.gz=new Float32Array(n*m);const c=document.createElement('canvas');c.width=n;c.height=m;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(this.kab,0,0,n,m);const A=x.getImageData(0,0,n,m).data;x.clearRect(0,0,n,m);const y=this.yer(W,H);x.filter='blur(1px)';x.drawImage(this.on,y[0]*n,y[1]*n,y[2]*n,y[3]*n);const T=x.getImageData(0,0,n,m).data;this.z=new Float32Array(n*m);this.ku=[];
  for(let i=0;i<n*m;i++){const a=T[i*4+3]/255;this.z[i]=A[i*4]/255*.42+a*.20;const s=i/n|0;if(a>.55&&s>m*.22&&s<m*.86)this.ku.push(i)}this.yk=1;this.dolu()}
 /* ince film akışı: ağırlık aşağı çeker, kalınlık farkı yayar */
 adim(dt,sx,guc){const{n,m,h,z,dh}=this,G=34*this.yk,K=30*this.yk;let al=6;const as=Math.max(1,Math.min(22,Math.ceil(dt*3*G*2.4/.42)));dt/=as;
  for(let s=0;s<as;s++){dh.fill(0);
   for(let j=0;j<m;j++)for(let i=0,p=j*n;i<n;i++,p++){const a=h[p];if(a<1e-4&&(j===m-1||h[p+n]<1e-4)&&(i===n-1||h[p+1]<1e-4))continue;const a3=a*a*a;
     if(j<m-1){const b=h[p+n];let f=G*Math.min(a3,8)-K*.5*(a3+b*b*b)*(b+z[p+n]*.55-a-z[p]*.55);f*=dt;const mx=a*.24;if(f>mx)f=mx;else if(f<-b*.24)f=-b*.24;dh[p]-=f;dh[p+n]+=f}else dh[p]-=Math.min(a*.24,G*a3*dt);
     if(i<n-1){const b=h[p+1];let f=-K*.5*(a3+b*b*b)*(b+z[p+1]-a-z[p])*dt;if(f>a*.24)f=a*.24;else if(f<-b*.24)f=-b*.24;dh[p]-=f;dh[p+1]+=f}}
   if(guc>0){const c=sx*n;for(let i=Math.max(0,c-7|0);i<=Math.min(n-1,c+7);i++){const q=(i-c)/4.2,w=Math.exp(-q*q)*guc*dt;for(let j=0;j<4;j++)dh[j*n+i]+=w}}
   for(let p=0;p<n*m;p++)h[p]=Math.min(2.2,Math.max(0,h[p]+dh[p]))}}
 kapla(){let a=0;for(const i of this.ku)if(this.h[i]>.13)a++;return a/this.ku.length}
 /* kuyruğun henüz açıkta kalan yeri */
 acik(){const S=new Float32Array(10);for(const i of this.ku)if(this.h[i]<.13)S[(i%this.n)/this.n*10|0]++;let b=0;for(let i=1;i<10;i++)if(S[i]>S[b])b=i;return(b+.5)/10}
 dolu(){const g=this.g;g.bindTexture(g.TEXTURE_2D,this.hd);g.pixelStorei(g.UNPACK_ALIGNMENT,4);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,false);g.texImage2D(g.TEXTURE_2D,0,g.R16F,this.n,this.m,0,g.RED,g.FLOAT,this.h)}
 /* a: {tas,yas,gom,gn:[x,y,z],ts:[x,y,s],dn,T,W,H} */
 ciz(a){const g=this.g,P=a.tas?this.S:this.A,u=P.u,c=this.c;if(g.isContextLost())return;g.viewport(0,0,c.width,c.height);g.disable(g.BLEND);g.useProgram(P.p);g.bindVertexArray(this.va);if(!a.tas)this.dolu();
  [this.kb,this.t0,this.t1,this.hd,this.tp].forEach((t,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t)});g.activeTexture(g.TEXTURE0);u.B&&g.uniform1i(u.B,0);u.T0&&g.uniform1i(u.T0,1);u.T1&&g.uniform1i(u.T1,2);u.Hh&&g.uniform1i(u.Hh,3);u.K&&g.uniform1i(u.K,4);
  u.en&&g.uniform2f(u.en,c.width,c.height);u.t&&g.uniform1f(u.t,a.T||0);u.yas&&g.uniform1f(u.yas,a.yas||0);u.gom&&g.uniform1f(u.gom,a.gom||0);u.kt&&g.uniform4f(u.kt,...this.yer(a.W,a.H));u.ts&&g.uniform3f(u.ts,...a.ts);u.gn&&g.uniform3f(u.gn,...a.gn);u.dn&&g.uniform1f(u.dn,a.dn||0);g.drawArrays(g.TRIANGLES,0,3)}
}
