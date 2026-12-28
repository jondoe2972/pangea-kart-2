/* carp.js: gerçek lazer yükseklik verisi ve uydu görüntüsüyle krater, taş ve çarpma bulutu */
'use strict';
const CKEN=[582,584,594,596,616,616,626,628,628,628,624,614,612,610,608,598,590,576,570,570,570,576,584,592,602,620,620,622,622,616,616,610,610,608,602,602,598,580,550,528,526,526,526,532,540,540,564,586,594,594,602,602,594,590,590,590,590,592,594,594,596,594,594,590,592,592,592,604,612,614,618,640,646,646,652,652,652,644,644,644,644,644,644,578,566,566,566,570,580,580],CUF=[23,23,28,21,31,36,25,22,23,25,25,27,27,27,31,28,19,15,13,11,11,12,16,21,15,14,13,10,8,10,13,14,17,16,12,12,10,27,34,37,42,44,45,45,45,37,23,16,8,6,4,3,2,4,4,4,3,3,2,1,0,1,1,0,0,0,-1,-2,-2,-1,0,0,-1,-1,0,-1,-3,-3,-3,-2,-2,-2,3,-2,-2,-2,-4,-4,-4,-5,-6,-6,-6,-9,-13,-11,-9,-8,-7,7,9,-1,1,10,-1,-11,0,24,42,49,43,39,39,33,35,45,65,86,109,103,103,113,105,94,95,87,76,63,46,32,30,14,16,5,-1,-1,-7,-4,8,6,6,9,9,10,31,21,7,-1,-6,-13,-9,-4,-12,-15,-12,-27,-32,-28,-33,-41,-32,-35,-33,-43,-44,-43,-43,-42,-42,-32,-27,-24,-36,-42,-43,-43,-43,-42,-42,-42,-40,-40,-40,-41,-43,-43,-52,-66,-67,-69,-70,-71,-72,-74,-74,-73,-74,-75,-73,-68,-76,-78,-79,-80,-81,-82,-81,-77,-76,-76,-76,-75,-75,-76,-76,-75,-75,-72,-67,-66,-64,-63,-62,-62,-63,-63,-62,-61,-61,-61,-60,-58,-57,-57,-56,-56,-55,-55,-55,-54];
const CGUN=[-.481,.545,.687],CYB=3100,COB=23400,CRM=6,CN=96;
const CGU=`float h1(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
float gu(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float fb(vec2 q){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*gu(q);q=mat2(1.6,1.2,-1.2,1.6)*q+3.1;a*=.5;}return s/.94;}
const vec3 UFK=vec3(.90,.935,.945);`;
const CTAM='out vec2 v;void main(){v=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(v*2.-1.,1.,1.);}';
/* toz haritası: (uzaklık, yükseklik) düzleminde yoğunluk; karekök ölçekli */
const CDY=`uniform sampler2D D;const float RM=6.;
vec3 yg(vec3 p){vec2 u=sqrt(clamp(vec2(length(p.xz),p.y)/RM,0.,1.));vec3 e=texture(D,u).rgb;return -log(1.-min(e,vec3(.992)))*2.2;}`;
const CF={
gok:`in vec2 v;out vec4 o;uniform vec3 cp,cx,cy,cf;uniform vec2 fv,ka;uniform sampler2D U;uniform float pz;${CGU}
void main(){vec2 s=(v*2.-1.-ka)*fv;vec3 r=normalize(cf+cx*s.x+cy*s.y);float y=r.y;
 vec3 g=mix(UFK,vec3(.47,.69,.87),smoothstep(-.01,.62,y));vec2 q=r.xz/(max(y,0.)+.16);float b=smoothstep(.46,.86,fb(q*vec2(.9,2.1)+vec2(3.,1.)));g=mix(g,vec3(1.),b*.45*smoothstep(.03,.22,y));
 float az=degrees(atan(r.x,-r.z));az=mod(az+360.,360.);float e=texture(U,vec2((az-240.)/120.,.5)).r+.05,yk=degrees(asin(y)),w=fwidth(yk);
 float d=1.-smoothstep(e-w,e+w,yk);if(az>240.)g=mix(g,mix(vec3(.60,.69,.79),vec3(.78,.83,.86),smoothstep(.8,-.2,yk)),d);
 g=mix(g,UFK*vec3(.95,.93,.92),smoothstep(0.,-.004,y));o=vec4(g*pz,1.);}`,
yerV:`uniform sampler2D h;uniform mat4 m;uniform float Rm,s,ac,de;uniform int nr,ns;out vec3 q;
void main(){int i=gl_VertexID/(ns+1),j=gl_VertexID%(ns+1);float a=float(j)/float(ns)*6.2831853,k=float(i)/float(nr-1),L=Rm*2.6,r=k<.74?L*k/.74:L*pow(120000./L,(k-.74)/.26);
 vec2 p=r*vec2(cos(a),sin(a));float y=0.;if(ac>0.&&s>.001){vec2 u=p/s/3100.+.5;y=texture(h,u).r*s*ac;y*=y<0.?de:1.;}q=vec3(p.x,y,p.y);gl_Position=m*vec4(q,1.);}`,
yer:`in vec3 q;out vec4 o;uniform sampler2D c,ov;uniform float s,ac,t,R,pz,gl,sok,tz;uniform vec3 cp,is;uniform vec4 ta;${CGU}${CDY}
void main(){vec2 w=q.xz;float r=length(w),uz=distance(cp,q);
 vec3 k=texture(ov,w/23400.+.5).rgb;
 vec2 a=abs(fract(w/1130.)*2.-1.),b=abs(fract(mat2(.8,.6,-.6,.8)*w/1610.)*2.-1.);
 vec3 dt=(texture(c,vec2(.79,.80)+a*.18).rgb+texture(c,vec2(.80,.66)+b.yx*.17).rgb)*.5/vec3(.735,.585,.475);
 k*=mix(vec3(1.),dt,.85*exp(-uz/9000.));k*=1.+(fb(w*.11)-.5)*.30*exp(-uz/2600.)+(fb(w*.035)-.5)*.16*exp(-uz/6000.);
 float bn=smoothstep(.74,.86,gu(w*.16))*gu(w*.021);k*=1.-.34*bn*exp(-uz/2300.);
 if(ac>0.&&s>.001){vec2 u=w/s/3100.+.5;float e=ac*(1.-smoothstep(1090.,1500.,r/s));k=mix(k,texture(c,u).rgb*(1.+(fb(w*.05/s+9.)-.5)*.10),e);}
 k+=vec3(1.,.50,.20)*gl*exp(-pow(r/R,2.)*5.);
 if(ta.z>0.){vec2 d=w-ta.xy,sd=normalize(is.xz);float x=dot(d,sd)*is.y,y=dot(d,vec2(-sd.y,sd.x));k*=mix(vec3(1.),vec3(.44,.47,.56),.86*(1.-smoothstep(ta.z-ta.w,ta.z+ta.w,length(vec2(x,y)))));}
 if(t>0.){vec3 p=q/R;p.y=max(p.y,0.);float g=0.;for(int i=0;i<6;i++){float l=.10+.24*float(i)*(1.+.3*float(i));vec3 e=yg(p+is*l);g+=(e.x+e.y+e.z*.6)*(.24+.12*float(i));}k*=mix(vec3(.46,.48,.56),vec3(1.),exp(-g*.9));
  float x=r/R,wv=x-sok;k=mix(k,vec3(.90,.80,.71),tz*(1.-smoothstep(sok*.55,sok,x))*.55*(.6+.8*fb(w/R*5.)));k+=vec3(.9,.85,.8)*.30*exp(-pow(wv*9.,2.))*exp(-sok*.35);k*=1.-.20*exp(-pow((wv-.10)*8.,2.))*exp(-sok*.35);}
 k=mix(k,UFK*vec3(.965,.93,.91),1.-exp(-pow(uz/42000.,1.15)));o=vec4(k*pz,1.);}`,
tasV:`layout(location=0)in vec3 a;layout(location=1)in vec3 b;uniform mat4 m;uniform mat3 dn;uniform vec3 yr;uniform float ol;out vec3 p,n,q;void main(){p=a;n=dn*b;q=dn*a*ol+yr;gl_Position=m*vec4(q,1.);}`,
tas:`in vec3 p,n,q;out vec4 o;uniform sampler2D mt;uniform vec3 is,cp;uniform float pz,sc;uniform mat3 dn;${CGU}
vec3 tr(vec3 p,vec3 w,float k){return texture(mt,p.yz*k).rgb*w.x+texture(mt,p.xz*k+.3).rgb*w.y+texture(mt,p.xy*k+.6).rgb*w.z;}
void main(){vec3 N=normalize(n),B=abs(normalize(p));B=pow(B,vec3(4.));B/=B.x+B.y+B.z;vec3 k=mix(tr(p,B,.62),tr(p,B,1.45),.4);
 float L=dot(k,vec3(.333));vec3 gd=vec3(dFdx(L),dFdy(L),0.);vec3 dx=normalize(dFdx(q)),dy=normalize(dFdy(q));N=normalize(N-(dx*gd.x+dy*gd.y)*.9);
 vec3 V=normalize(cp-q),H=normalize(V+is);float d=max(dot(N,is),0.),g=.5+.5*N.y;
 k=pow(k*1.12,vec3(1.25))*vec3(.92,.96,1.04)*.62;k=mix(k,k*vec3(1.35,.95,.72),smoothstep(.45,.75,fb(p.xy*2.3+p.z*1.7))*.55);
 vec3 c=k*(vec3(2.35,2.16,1.92)*d+mix(vec3(.50,.40,.34),vec3(.55,.68,.84),g)*.92);c+=vec3(1.,.95,.88)*pow(max(dot(N,H),0.),14.)*.26*(L*2.);c+=vec3(.62,.76,.90)*pow(1.-max(dot(N,V),0.),3.)*.22;
 c=mix(c,vec3(1.,.93,.80)*1.5,sc);o=vec4(c*pz,1.);}`,
/* üç boyutlu gürültü: kabarık bulut (r) ve ince lif (g) */
gur:`in vec2 v;out vec4 o;uniform float z;uvec3 k3(uvec3 v){v=v*1664525u+1013904223u;v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;v^=v>>16u;v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;return v;}
vec3 h3(ivec3 i,int P){i=((i%P)+P)%P;return vec3(k3(uvec3(i)+uvec3(uint(P)*7u))&0xffffu)/65535.;}
float pr(vec3 p,int P){ivec3 i=ivec3(floor(p));vec3 f=fract(p),u=f*f*f*(f*(f*6.-15.)+10.);float s=0.;for(int a=0;a<8;a++){ivec3 c=ivec3(a&1,(a>>1)&1,(a>>2)&1);vec3 g=h3(i+c,P)*2.-1.;vec3 w=mix(1.-u,u,vec3(c));s+=w.x*w.y*w.z*dot(g,f-vec3(c));}return s;}
float wo(vec3 p,int P){ivec3 i=ivec3(floor(p));vec3 f=fract(p);float d=9.;for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)for(int z=-1;z<2;z++){ivec3 c=ivec3(x,y,z);vec3 e=vec3(c)+h3(i+c,P)-f;d=min(d,dot(e,e));}return sqrt(d);}
void main(){vec3 p=vec3(v,z);float w=1.-(wo(p*4.,4)*.55+wo(p*8.,8)*.29+wo(p*16.,16)*.16);float f=0.,a=.55;int P=4;for(int i=0;i<4;i++){f+=a*pr(p*float(P),P);P*=2;a*=.55;}float f2=pr(p*16.,16)*.7+pr(p*32.,32)*.4;
 o=vec4(clamp((w-.30)*1.9+f*.45,0.,1.),clamp(f*.95+.5,0.,1.),clamp(f2*.8+.5,0.,1.),1.);}`,
/* bulut: ışın boyunca toz yoğunluğunu toplar; doku tozla birlikte uçar (hız uzayında donmuş) */
toz:`in vec2 v;out vec4 o;uniform vec3 cp,cx,cy,cf,is;uniform vec2 fv,ka,sn;uniform highp sampler3D G;uniform float R,t,isi,bit,pz,an,yu;uniform int N;${CDY}
void main(){vec2 s=(v*2.-1.-ka)*fv;vec3 d=normalize(cf+cx*s.x+cy*s.y),e=cp/R;
 float a=dot(d.xz,d.xz),b=dot(e.xz,d.xz),c=dot(e.xz,e.xz)-sn.x*sn.x,q=b*b-a*c;if(q<=0.){o=vec4(0.);return;}q=sqrt(q);float t0=max((-b-q)/a,0.),t1=(-b+q)/a;
 float y0=(0.-e.y)/d.y,y1=(sn.y-e.y)/d.y;t0=max(t0,min(y0,y1));t1=min(t1,max(y0,y1));if(t1<=t0){o=vec4(0.);return;}
 float n=float(N),ds=(t1-t0)/n,j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))+an),T=1.;vec3 K=vec3(0.);
 float tt=max(t,.06);
 for(int i=0;i<N;i++){vec3 p=e+d*(t0+(float(i)+j)*ds);vec3 y=yg(p);float g=y.x+y.y+y.z;if(g<.004)continue;
  vec3 V=p/tt+vec3(0.,.5*tt,0.);float hv=length(V);vec3 yn=V/hv;
  vec3 qa=yn*vec3(2.3,1.7,2.3)+vec3(0.,log(hv+.02)*.24,0.),qb=p*(.46/(.40+.30*tt))+vec3(0.,-tt*.10,0.);
  vec4 gb=texture(G,qb),gd=texture(G,qb*3.3+.37);float kab=clamp(gb.r*.80+gd.r*.34-.10,0.,1.),lif=0.,rn=gd.g;
  float gx=0.;
  if(y.x>.004){vec4 ga=texture(G,qa),gc=texture(G,qa*2.3+gb.rgb*.10);lif=clamp(ga.r*.50+gc.g*.46+gb.r*.20-.06,0.,1.);rn=gc.g*.55+ga.g*.45;float c=y.x*3.4;gx+=c*smoothstep(0.,1.,lif*2.1+min(c,1.6)*.42-.92+yu*.4);}
  float c2=y.y*3.1,c3=y.z*2.3;gx+=c2*smoothstep(0.,1.,kab*2.2+min(c2,1.7)*.42-.86+yu*.30);gx+=c3*smoothstep(0.,1.,kab*2.0+min(c3,1.5)*.35-.66+yu*.45);
  if(gx<.003)continue;
  vec3 s1=yg(p+is*.12),s2=yg(p+is*.42);float g1=texture(G,qb+is*.05).r;
  float gl=exp(-(gx*.04+(s1.x*2.4+s1.y+s1.z)*.16+(s2.x*2.4+s2.y+s2.z)*.40)*1.5);gl=gl*(.60+.62*max(gb.r,lif))*(1.+(gb.r-g1)*2.4);
  float pl=y.y/(g+.001);vec3 rk=mix(mix(vec3(.63,.50,.42),vec3(.93,.84,.74),smoothstep(.36,.70,rn)),vec3(.90,.85,.79),pl*.75);
  rk=mix(rk,vec3(.86,.72,.60),yu*.6);float ince=smoothstep(.02,.55,gx);vec3 ren=rk*(vec3(1.22,1.11,.97)*clamp(gl,0.,1.12)*(.80+.20*ince)+vec3(.34,.38,.46)*(.55+.45*clamp(p.y*.8+.3,0.,1.)));
  float A=1.-exp(-gx*ds*5.2*bit);float se=isi*(pl*1.5+.5*exp(-dot(p,p)*1.6))*(.35+1.1*kab);ren+=vec3(1.,.50,.16)*se*1.6+vec3(1.,.85,.6)*max(se-.5,0.)*1.6;
  K+=T*A*ren;T*=1.-A;if(T<.02)break;}
 K=mix(K,1.-exp(-K*1.35),smoothstep(.55,1.2,max(K.r,K.g)));o=vec4(K*pz,1.-T);}`,
bas:`in vec2 v;out vec4 o;uniform sampler2D a;uniform vec2 px;void main(){vec2 e=px*.5;o=(texture(a,v+e)+texture(a,v-e)+texture(a,v+vec2(e.x,-e.y))+texture(a,v+vec2(-e.x,e.y)))*.25;}`,
/* 3x3 kutu: ışın başlangıcındaki titreme deseni tam bu boyda, burada silinir */
buz:`out vec4 o;uniform sampler2D a;void main(){ivec2 p=ivec2(gl_FragCoord.xy),m=textureSize(a,0)-1;vec4 s=vec4(0.);for(int y=-1;y<2;y++)for(int x=-1;x<2;x++)s+=texelFetch(a,clamp(p+ivec2(x,y),ivec2(0),m),0);o=s/9.;}`,
/* uçan kayalar */
kayaV:`uniform mat4 m;uniform float R,t,px,on,kk;uniform vec3 cp;uniform int say;out vec3 c;out float ro;flat out vec2 sd;
float h(float n){return fract(sin(n*12.9898)*43758.5453);}
void main(){float i=float(gl_VertexID),a=h(i+.1)*6.2831853,x=.22+.74*pow(h(i+3.7),.6),e=radians(40.+22.*h(i+7.3));float v=.46*pow(x,-1.55)*(.75+.5*h(i+1.9)),t0=pow(x,2.5),d=t-t0;
 vec3 u=vec3(cos(a),0.,sin(a)),p=u*(x+v*cos(e)*d)+vec3(0.,v*sin(e)*d-.5*d*d,0.);vec4 q=m*vec4(p*R,1.);gl_Position=q;float b=(.0046+.034*pow(h(i+5.5),9.))*kk;gl_PointSize=max(b*R*px/q.w,1.3);
 float yk=dot(p-vec3(0.),normalize(vec3(cp.x,0.,cp.z)));if(d<0.||p.y<0.||(on>.5?yk<0.:yk>=0.))gl_Position=vec4(9.,9.,9.,1.);c=mix(vec3(.62,.42,.33),vec3(.93,.84,.74),h(i+2.2));ro=h(i+8.8)*6.28+t*(h(i+4.4)-.5)*9.;sd=vec2(h(i+6.1),h(i+9.3));}`,
kaya:`in vec3 c;in float ro;flat in vec2 sd;out vec4 o;uniform float pz,sol;void main(){vec2 p=gl_PointCoord*2.-1.;p=mat2(cos(ro),sin(ro),-sin(ro),cos(ro))*p;float a=atan(p.y,p.x),r=length(p)*(1.+.16*cos(a*3.+sd.x*6.)+.12*cos(a*5.+sd.y*6.));if(r>.92)discard;vec2 g=gl_PointCoord*2.-1.;float l=clamp(.92-g.x*.42-g.y*.42,.42,1.3);o=vec4(c*l*pz,1.)*sol;}`,
/* gökten gelen taşın izi */
izV:`uniform mat4 m;uniform vec3 p0,p1,yan;uniform float g0,g1;out vec2 v;void main(){v=vec2(float(gl_VertexID&1),float(gl_VertexID>>1));vec3 p=mix(p0,p1,v.y)+yan*(v.x*2.-1.)*mix(g0,g1,v.y);gl_Position=m*vec4(p,1.);}`,
iz:`in vec2 v;out vec4 o;uniform float t,al,du;${CGU}void main(){float x=abs(v.x*2.-1.),y=v.y;float n=fb(vec2(v.x*3.,y*16.-t*5.));
 if(du<.5){float g=mix(.34,.03,pow(y,.45))*(.85+.3*n),c=smoothstep(g,g*.3,x),h=exp(-x*x*(5.+y*22.))*pow(1.-y,1.6);float ba=smoothstep(0.,.018,y);float A=clamp((c*pow(1.-y,.55)+h*.62)*ba,0.,1.);vec3 k=mix(vec3(1.,.72,.40),vec3(1.),clamp(c*1.25*(1.-y*.55),0.,1.));o=vec4(k*A,A*.92)*al;}
 else{float e=smoothstep(1.,.25,x+(n-.5)*.9)*smoothstep(1.,.75,y)*smoothstep(0.,.03,y);vec3 k=mix(vec3(.72,.66,.64),vec3(.98,.95,.92),clamp(.75-(v.x-.5)*1.3+(n-.5),0.,1.));float A=e*al*.8;o=vec4(k*A,A);}}`,
parla:`in vec2 v;out vec4 o;uniform vec2 yr;uniform float A,g,en,cz;void main(){vec2 d=(v-yr)*vec2(en,1.);float r=length(d),h=exp(-r*r/(g*g)),k=1./(1.+pow(r/(g*.55),2.));float f=clamp(h*1.25+k*.55,0.,1.)*A+cz;f=clamp(f,0.,1.);o=vec4(mix(vec3(1.,.90,.74),vec3(1.),clamp(f*1.3,0.,1.))*f,f);}`,
kubbeV:`uniform mat4 m;uniform vec3 cp;uniform float r;out vec3 n,q;void main(){int i=gl_VertexID/6,j=gl_VertexID%6;int a=i%32,b=i/32;ivec2 k=ivec2(j==1||j==3||j==4?1:0,j==2||j==4||j==5?1:0);float u=float(a+k.x)/32.*6.2831853,w=float(b+k.y)/12.*1.5707963;n=vec3(cos(u)*cos(w),sin(w),sin(u)*cos(w));q=n*r;gl_Position=m*vec4(q,1.);}`,
kubbe:`in vec3 n,q;out vec4 o;uniform vec3 cp;uniform float al;void main(){float f=1.-abs(dot(normalize(n),normalize(cp-q)));float a=pow(f,5.)*al;o=vec4(vec3(1.)*a,a*.8);}`
};
const CV={d:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],c:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],n:a=>{const l=Math.hypot(...a);return a.map(x=>x/l)}};
/* fırlayan kaya ve tozun (uzaklık, yükseklik) haritası; birim: çukur yarıçapı ve √(R/g) */
class Tozlar{constructor(){this.A=new Float32Array(CN*CN*3);this.B=new Uint8Array(CN*CN*4);this.E=new Float32Array(64);this.P=[];let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;
  for(let i=0;i<620;i++){const x=.10+.90*Math.sqrt((i+.5)/620),e=(47+(r()-.5)*13+(1-x)*5)*Math.PI/180,v=.46*Math.pow(x,-1.55)*(.86+.28*r());this.P.push([x,Math.pow(x,2.5),v*Math.cos(e),v*Math.sin(e),Math.pow(x,1.35),r()])}
  this.Q=[];for(let i=0;i<220;i++){const a=r()*6.283,b=Math.sqrt(r());this.Q.push([Math.cos(a)*b,Math.sin(a)*b,r()])}}
 ek(k,r,y,m,g){if(r<0||y<0||r>CRM||y>CRM)return;const N=CN,u=Math.sqrt(r/CRM)*N,v=Math.sqrt(y/CRM)*N,su=kis(g*N*N/(2*Math.max(u,3)*CRM),.8,7),sv=kis(g*N*N/(2*Math.max(v,3)*CRM),.8,7),a0=Math.max(0,Math.floor(u-su*2)),a1=Math.min(N-1,Math.ceil(u+su*2)),b0=Math.max(0,Math.floor(v-sv*2)),b1=Math.min(N-1,Math.ceil(v+sv*2));
  const w=m/(6.283*su*sv),E=this.E,A=this.A;for(let i=a0;i<=a1;i++){const z=(i+.5-u)/su;E[i-a0]=Math.exp(-.5*z*z)}for(let j=b0;j<=b1;j++){const q=(j+.5-v)/sv,e=Math.exp(-.5*q*q)*w;for(let i=a0,o=(j*N+a0)*3+k;i<=a1;i++,o+=3)A[o]+=e*E[i-a0]}}
 hesap(t){const A=this.A,N=CN;A.fill(0);let mr=.4,my=.4;
  for(const[x,t0,vh,vv,m,z]of this.P){const a=t-t0;if(a<=0)continue;let r=x+vh*a,y=vv*a-.5*a*a;if(y>0){this.ek(0,r,y,m,.035+.045*a);if(r<5&&m>.15){mr=Math.max(mr,r+.35);my=Math.max(my,y+.35)}}
   const td=.55+.7*z,e=td*(1-Math.exp(-a/td));r=x+vh*e*(.62+.5*z);y=vv*e*(.35+.75*z)-.10*a*a*(.3+z*.5);const s=Math.exp(-Math.max(0,a-1.1)*.55);this.ek(0,r,Math.max(.03,y),m*.20*s,.08+.11*a);if(m>.15)mr=Math.max(mr,Math.min(5.6,r+.5));
   if(z<.5){const q=x+.25+a*.95*(1-.10*a)*(.5+z);this.ek(2,Math.min(q,5),.05+.10*z*Math.min(1,a),m*.30*s,.05+.05*a);mr=Math.max(mr,Math.min(5.6,q+.4))}}
  const R1=.62*(1-Math.exp(-t/.10))+.34*Math.pow(t,.62),yc=.24+1.10*Math.pow(t,.80),sg=Math.exp(-Math.max(0,t-1.2)*.55);
  for(const[a,b,z]of this.Q){const ha=kis((t-.35)/1.1,0,1)*.36,hr=Math.abs(R1*ha+a*R1*(1-ha*.9)),y=yc+b*R1*(.80-.20*ha)-(hr>R1*.6?ha*R1*.35:0);this.ek(1,hr,Math.max(.02,y),(.03+.42*hr*(1+t*.4))*sg,.10+.09*t);if(z<.45){const h=z/.45;this.ek(1,Math.abs(a)*(.20+.26*h)*(1+t*.25),.04+yc*h,.060*sg,.08+.07*t)}}mr=Math.max(mr,R1*1.25);my=Math.max(my,yc+R1*.95);
  this.sn=[Math.min(CRM*.97,mr),Math.min(CRM*.97,my)];const B=this.B,ku=CRM*CRM*4/(N*N);
  for(let j=0;j<N;j++){const v=(j+.5)/N;for(let i=0;i<N;i++){const u=(i+.5)/N,r=u*u*CRM,al=ku*u*v*6.283*Math.max(r,.10),k=j*N+i,ke=kis((1-u)*N/5,0,1)*kis((1-v)*N/5,0,1);for(let q=0;q<3;q++){const d=A[k*3+q]/al*.040*ke;B[k*4+q]=255*(1-Math.exp(-d/2.2))}}}return B}}
class Carp{constructor(c){this.c=c}
 async kur(){if(this.iyi||this.yok)return this.iyi;const g=this.g=GL.ac(this.c,{alpha:false,depth:true,antialias:true,preserveDrawingBuffer:true});if(!g){this.yok=1;return 0}
  const[Y,C,O,D]=await Promise.all(['yuk','cukur','ova','demir'].map(a=>GL.yuk('barringer/'+a+UZANTI_(a))));
  const p=this.p={};for(const[a,v,f]of[['gok',CTAM,CF.gok],['yer',CF.yerV,CF.yer],['tas',CF.tasV,CF.tas],['toz',CTAM,CF.toz],['bas',CTAM,CF.bas],['buz',CTAM,CF.buz],['kaya',CF.kayaV,CF.kaya],['iz',CF.izV,CF.iz],['parla',CTAM,CF.parla],['kubbe',CF.kubbeV,CF.kubbe]])p[a]=GL.prog(g,v,f);
  /* yükseklik */
  {const n=Y.width,k=document.createElement('canvas');k.width=k.height=n;const x=k.getContext('2d',{willReadFrequently:true});x.drawImage(Y,0,0);const d=x.getImageData(0,0,n,n).data,F=this.H=new Float32Array(n*n);for(let i=0;i<n*n;i++)F[i]=(d[i*4]*256+d[i*4+1])/65535*200-130;this.hn=n;this.Th=this.kt(g.R16F,n,n,g.RED,g.FLOAT,F)}
  this.Tc=GL.doku(g,C,{mip:1});this.To=GL.doku(g,O,{mip:1});for(const q of[g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,q,g.MIRRORED_REPEAT);this.Tm=GL.doku(g,D,{mip:1,tekrar:1});
  this.Tu=this.kt(g.R16F,CUF.length,1,g.RED,g.FLOAT,new Float32Array(CUF.map(x=>x/100)));this.Td=this.kt(g.RGBA8,CN,CN,g.RGBA,g.UNSIGNED_BYTE,null);
  /* zemin ağı */
  const nr=this.nr=150,ns=this.ns=168,I=new Uint32Array((nr-1)*ns*6);let k=0;for(let i=0;i<nr-1;i++)for(let j=0;j<ns;j++){const a=i*(ns+1)+j,b=a+ns+1;I[k++]=a;I[k++]=b;I[k++]=a+1;I[k++]=a+1;I[k++]=b;I[k++]=b+1}
  this.va=g.createVertexArray();g.bindVertexArray(this.va);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ELEMENT_ARRAY_BUFFER,I,g.STATIC_DRAW);this.ni=I.length;this.bo=g.createVertexArray();this.tasKur();
  /* üç boyutlu gürültü */
  const S=64,q=GL.prog(g,CTAM,CF.gur),G=this.Tg=g.createTexture();g.bindTexture(g.TEXTURE_3D,G);g.texStorage3D(g.TEXTURE_3D,1,g.RGBA8,S,S,S);for(const[a,b]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.REPEAT],[g.TEXTURE_WRAP_T,g.REPEAT],[g.TEXTURE_WRAP_R,g.REPEAT]])g.texParameteri(g.TEXTURE_3D,a,b);
  const f=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,f);g.useProgram(q.p);g.bindVertexArray(this.bo);g.viewport(0,0,S,S);g.disable(g.DEPTH_TEST);g.disable(g.BLEND);
  for(let z=0;z<S;z++){g.framebufferTextureLayer(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,G,0,z);g.uniform1f(q.u.z,(z+.5)/S);g.drawArrays(g.TRIANGLES,0,3);if(z%16===15)await bekle(0)}
  g.bindFramebuffer(g.FRAMEBUFFER,null);this.fb=g.createFramebuffer();this.f2=g.createFramebuffer();this.tz=new Tozlar;return this.iyi=1}
 kt(ic,w,h,f,t,d){const g=this.g,T=g.createTexture();g.bindTexture(g.TEXTURE_2D,T);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,false);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);g.texImage2D(g.TEXTURE_2D,0,ic,w,h,0,f,t,d);for(const[a,b]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_MIN_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,a,b);return T}
 /* göktaşı: ezik ezik demir küre */
 tasKur(){const g=this.g,A=88,B=60,P=[],N=[],I=[];let s=11;const r=()=>(s=(s*16807)%2147483647)/2147483647,C=[];for(let i=0;i<78;i++){const z=r()*2-1,a=r()*6.283,q=Math.sqrt(1-z*z);C.push([q*Math.cos(a),z,q*Math.sin(a),.20+.26*r()*r()+.05,.05+.085*r()])}
  const L=[[.9,.2,.4,.16],[-.5,.7,.5,.12],[.1,-.6,-.8,.14],[-.8,-.3,-.5,.13],[.3,.9,-.3,.10]].map(q=>[...CV.n(q.slice(0,3)),q[3]]),ye=(u,w)=>{const a=u*6.283185,b=(w-.5)*Math.PI,n=[Math.cos(b)*Math.cos(a),Math.sin(b),Math.cos(b)*Math.sin(a)];let h=.90;for(const l of L)h+=l[3]*Math.pow(Math.max(0,CV.d(n,l)),2.2);for(const c of C){const d=Math.acos(kis(CV.d(n,c),-1,1))/c[3];if(d<1.35){const t=Math.min(d,1);h-=c[4]*Math.pow(1-t*t,1.5);if(d>.72)h+=c[4]*.24*Math.exp(-Math.pow((d-1)*6,2))}}return[n[0]*h*1.10,n[1]*h*.86,n[2]*h*.95]};
  for(let j=0;j<=B;j++)for(let i=0;i<=A;i++){const u=i/A,w=kis(j/B,.0015,.9985),p=ye(u,w),e=.004,q=ye(u+e,w),z=ye(u,w+e*(w>.5?-1:1)),a=q.map((x,i)=>x-p[i]),b=z.map((x,i)=>(x-p[i])*(w>.5?-1:1));P.push(...p);N.push(...CV.n(CV.c(b,a)))}
  for(let j=0;j<B;j++)for(let i=0;i<A;i++){const a=j*(A+1)+i,b=a+A+1;I.push(a,b,a+1,a+1,b,b+1)}
  let m=0;for(let i=0;i<P.length;i+=3)m=Math.max(m,Math.hypot(P[i],P[i+1],P[i+2]));for(let i=0;i<P.length;i++)P[i]/=m;
  this.vt=g.createVertexArray();g.bindVertexArray(this.vt);for(const[l,d]of[[0,P],[1,N]]){g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array(d),g.STATIC_DRAW);g.enableVertexAttribArray(l);g.vertexAttribPointer(l,3,g.FLOAT,false,0,0)}g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint16Array(I),g.STATIC_DRAW);this.nt=I.length;g.bindVertexArray(null)}
 boy(W,H,o){const c=this.c,w=Math.round(W*o),h=Math.round(H*o);if(c.width!==w||c.height!==h){c.width=w;c.height=h}this.W=W;this.H1=H;this.o=o}
 /* kamera: az, yk (radyan), uz (m), hd bakılan yer, od odak (ekran genişliği katı), kx, ky kayma */
 kam(K){const A=this.W/this.H1,a=K.az,b=K.yk,f=[Math.sin(a)*Math.cos(b),Math.sin(b),Math.cos(a)*Math.cos(b)],cp=K.hd.map((x,i)=>x+f[i]*K.uz),cf=f.map(x=>-x),cx=CV.n(CV.c(cf,[0,1,0])),cy=CV.c(cx,cf),tx=.5/K.od,ty=tx/A,n=K.uz*.06,z=190000,kx=K.kx||0,ky=K.ky||0;
  const w=[cf[0],cf[1],cf[2],-CV.d(cf,cp)],X=[...cx,-CV.d(cx,cp)],Y=[...cy,-CV.d(cy,cp)],m=new Float32Array(16);for(let i=0;i<4;i++){m[i*4]=X[i]/tx+kx*w[i];m[i*4+1]=Y[i]/ty+ky*w[i];m[i*4+2]=w[i]*(z+n)/(z-n)-(i===3?2*z*n/(z-n):0);m[i*4+3]=w[i]}
  return this.k={m,cp,cx,cy,cf,tx,ty,kx,ky,px:this.c.width*K.od}}
 yer(p){const m=this.k.m,q=i=>m[i]*p[0]+m[4+i]*p[1]+m[8+i]*p[2]+m[12+i],w=q(3);return[(q(0)/w+1)/2*this.W,(1-q(1)/w)/2*this.H1,w]}
 yks(x,z,s){const n=this.hn,u=kis((x/s/CYB+.5)*n-.5,0,n-1.01),v=kis((z/s/CYB+.5)*n-.5,0,n-1.01),i=u|0,j=v|0,a=u-i,b=v-j,H=this.H;return((H[j*n+i]*(1-a)+H[j*n+i+1]*a)*(1-b)+(H[j*n+n+i]*(1-a)+H[j*n+n+i+1]*a)*b)*s}
 kur1(P,o){const g=this.g,{p,u}=P,k=this.k;g.useProgram(p);u.m&&g.uniformMatrix4fv(u.m,false,k.m);for(const a of['cp','cx','cy','cf'])u[a]&&g.uniform3fv(u[a],k[a]);u.fv&&g.uniform2f(u.fv,k.tx,k.ty);u.ka&&g.uniform2f(u.ka,k.kx,k.ky);u.is&&g.uniform3fv(u.is,CGUN);let t=0;
  for(const a in o){if(!u[a])continue;const b=o[a];if(b instanceof WebGLTexture){g.activeTexture(g.TEXTURE0+t);g.bindTexture(a==='G'?g.TEXTURE_3D:g.TEXTURE_2D,b);g.uniform1i(u[a],t++)}else if(a==='N'||a==='nr'||a==='ns'||a==='say')g.uniform1i(u[a],b);else if(typeof b==='number')g.uniform1f(u[a],b);else if(b.length===9)g.uniformMatrix3fv(u[a],false,b);else g['uniform'+b.length+'fv'](u[a],b)}}
 /* K kamera; s ölçek, ac açıklık; tas {yr,d,dn,sc}; t çarpma zamanı (birimsiz), R çukur yarıçapı */
 ciz(K,q){const g=this.g,p=this.p,c=this.c,k=this.kam(K),pz=q.pz??1,R=q.R||600,t=q.t||0,W=c.width,H=c.height;if(g.isContextLost())return;
  const vol=t>0&&(q.bit??1)>.01;let sn=[1,1];
  if(vol){const B=this.tz.hesap(t);sn=this.tz.sn;g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.Td);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,false);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);g.texSubImage2D(g.TEXTURE_2D,0,0,0,CN,CN,g.RGBA,g.UNSIGNED_BYTE,B);
   const vw=Math.max(8,Math.round(this.W*(q.vo||.55))),vh=Math.max(8,Math.round(this.H1*(q.vo||.55)));if(this.vw!==vw||this.vh!==vh){this.vw=vw;this.vh=vh;for(const[a,f]of[['Tv','fb'],['Tw','f2']]){this[a]&&g.deleteTexture(this[a]);this[a]=this.kt(g.RGBA8,vw,vh,g.RGBA,g.UNSIGNED_BYTE,null);g.bindFramebuffer(g.FRAMEBUFFER,this[f]);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,this[a],0)}}
   g.bindFramebuffer(g.FRAMEBUFFER,this.fb);g.viewport(0,0,vw,vh);g.disable(g.DEPTH_TEST);g.disable(g.BLEND);g.bindVertexArray(this.bo);this.kur1(p.toz,{D:this.Td,G:this.Tg,R,t,sn,isi:q.isi||0,bit:q.bit??1,pz,N:q.N||44,an:q.an||0,yu:kis((t-1.3)/1.5,0,1)});g.drawArrays(g.TRIANGLES,0,3);g.bindFramebuffer(g.FRAMEBUFFER,this.f2);this.kur1(p.buz,{a:this.Tv});g.drawArrays(g.TRIANGLES,0,3);g.bindFramebuffer(g.FRAMEBUFFER,null)}
  g.viewport(0,0,W,H);g.disable(g.BLEND);g.disable(g.DEPTH_TEST);g.depthMask(true);g.clearDepth(1);g.clear(g.DEPTH_BUFFER_BIT);
  g.bindVertexArray(this.bo);this.kur1(p.gok,{U:this.Tu,pz});g.drawArrays(g.TRIANGLES,0,3);
  g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL);const TL=q.tas?(q.tas.length?q.tas:[q.tas]):[],T=TL[0],go=T&&T.d>0?[T.yr[0]-CGUN[0]/CGUN[1]*T.yr[1],T.yr[2]-CGUN[2]/CGUN[1]*T.yr[1],T.d*.46,T.d*.10+T.yr[1]*.05]:[0,0,0,1];
  g.bindVertexArray(this.va);this.kur1(p.yer,{h:this.Th,c:this.Tc,ov:this.To,D:this.Td,Rm:Math.max(q.Rm||600*(q.s||1),40),s:q.s??1,ac:q.ac??1,de:q.de||1,nr:this.nr,ns:this.ns,t:vol?t:0,R,pz,gl:q.gl||0,sok:q.sok||0,tz:q.tz||0,ta:go});g.drawElements(g.TRIANGLES,this.ni,g.UNSIGNED_INT,0);
  for(const T of TL)if(T.d>0){g.bindVertexArray(this.vt);this.kur1(p.tas,{mt:this.Tm,dn:T.dn,yr:T.yr,ol:T.d/2,pz,sc:T.sc||0});g.drawElements(g.TRIANGLES,this.nt,g.UNSIGNED_SHORT,0)}
  g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.depthMask(false);g.bindVertexArray(this.bo);
  const iz=q.iz;if(iz){const y=CV.n(CV.c(iz.p1.map((x,i)=>x-iz.p0[i]),k.cf));if(iz.du>0){this.kur1(p.iz,{p0:iz.b,p1:iz.p1,yan:y,g0:iz.g*.7,g1:iz.g*1.6,t:iz.t,al:iz.du,du:1});g.drawArrays(g.TRIANGLE_STRIP,0,4)}if(iz.al>0){this.kur1(p.iz,{p0:iz.p0,p1:iz.pk,yan:y,g0:iz.g,g1:iz.g*.7,t:iz.t,al:iz.al,du:0});g.drawArrays(g.TRIANGLE_STRIP,0,4)}}
  if(q.kub>0){g.disable(g.DEPTH_TEST);this.kur1(p.kubbe,{r:q.sok*R,al:q.kub});g.drawArrays(g.TRIANGLES,0,32*12*6);g.enable(g.DEPTH_TEST)}
  const kaya=on=>{this.kur1(p.kaya,{R,t,px:k.px,on,pz,sol:q.sol??1,kk:q.kk||1});g.drawArrays(g.POINTS,0,900)};
  if(vol){if(!q.kys)kaya(0);g.disable(g.DEPTH_TEST);this.kur1(p.bas,{a:this.Tw,px:[1/this.vw,1/this.vh]});g.drawArrays(g.TRIANGLES,0,3);if(!q.kys){g.enable(g.DEPTH_TEST);kaya(1)}}
  if(q.pr&&(q.pr.A>0||q.pr.cz>0)){g.disable(g.DEPTH_TEST);const y=this.yer(q.pr.yr||[0,0,0]);this.kur1(p.parla,{yr:[y[0]/this.W,1-y[1]/this.H1],A:q.pr.A,g:q.pr.g,en:this.W/this.H1,cz:q.pr.cz||0});g.drawArrays(g.TRIANGLES,0,3)}
  g.depthMask(true)}
}
