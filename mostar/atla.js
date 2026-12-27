/* Mostar: köprüden atlayış. İki gölgelendirici: 1) kenar ve düşüş (köprüden çekilmiş gerçek fotoğraf, suya izdüşümlü)  2) su altı ve yüzeye çıkış (gerçek köprü fotoğrafı, kırılan su yüzeyi) */
'use strict';
const Atla=(()=>{
const ORT=`uniform vec2 en;uniform float t;uniform vec3 C;uniform vec4 B;uniform sampler2D G,K,S;out vec4 o;
float h1(vec2 q){vec3 p=fract(vec3(q.xyx)*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float gur(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
mat2 D=mat2(.8,.6,-.6,.8);
/* ince ışık ağı */
float ag(vec2 p,float z){float a=0.;vec2 q=p;for(int i=0;i<3;i++){q+=vec2(sin(q.y*1.3+z*.9+float(i)*2.),cos(q.x*1.1-z*.7+float(i)))*.55;a+=1./(.06+abs(sin(q.x+z*.4)+cos(q.y*1.07-z*.3)));q=D*q*1.33;}return clamp(pow(a*.085,1.7),0.,3.);}
`;
/* ---- 1: kenar ve düşüş. x sağ, y yukarı, z ileri; su y=0. Fotoğraf O noktasından çekilmiş sayılır */
const F1=ORT+`uniform float hz,ko;
const float F=1397.,CX=616.,HY=858.;const vec2 GB=vec2(1243.,1768.);const vec3 O0=vec3(0.,22.,0.);
vec3 foto(vec2 p){return texture(G,clamp(p/GB,vec2(.002),vec2(.998))).rgb;}
/* yukarıdan su: akan dere yüzeyi */
float dg(vec2 p,float uz){vec2 q=p+.55*vec2(sin(p.y*.31+t*.3),sin(p.x*.37-t*.2));float a=0.,g=.30,f=1.05;mat2 M=mat2(1.);for(int i=0;i<7;i++){float k=1./(1.+uz*f*.012);float w=float(i);vec2 r=M*q;a+=g*k*sin(r.x*f+r.y*f*.35-t*(1.1+.35*w)+1.6*sin(r.y*f*.53+w*2.1+t*.4));M=mat2(-.31,.951,-.951,-.31)*M;f*=1.62;g*=.66;}return a;}
vec3 su(vec3 P,vec3 d,float uz){vec2 p=P.xz;float e=max(.012,uz*.0022);float h=dg(p,uz),hx=dg(p+vec2(e,0.),uz),hy=dg(p+vec2(0.,e),uz);
  vec3 n=normalize(vec3(-(hx-h)/e*.20,1.,-(hy-h)/e*.20));float b=gur(p*.13+vec2(3.,-t*.05))*.55+gur(p*.34+vec2(9.,-t*.09))*.30+gur(p*.9+vec2(1.,-t*.2))*.15;
  vec3 r=reflect(d,n);r.y=abs(r.y);float f=.02+.98*pow(1.-max(0.,dot(-d,n)),5.);
  vec3 gk=mix(vec3(.50,.68,.82),vec3(.96,.99,1.),smoothstep(.40,.80,texture(S,r.xz*.55+.5).g));
  vec3 g=mix(vec3(.016,.250,.245),vec3(.095,.470,.455),smoothstep(.25,.75,b+.10*h));g*=1.+.22*h;float eg=dot(n.xz,vec2(.45,.89));g*=1.+1.55*clamp(eg,-.42,.5);g+=vec3(.10,.20,.21)*smoothstep(.10,.42,eg);
  g=mix(g,vec3(.215,.545,.560)*(.92+.30*h),smoothstep(12.,42.,uz)*.60);
  /* akıntının köpük izleri */
  vec2 q=p*vec2(.62,.20)+vec2(0.,-t*.34)+.9*vec2(gur(p*.45-t*.1),gur(p*.45+7.));float kp=gur(q)*.52+gur(q*2.3+4.)*.28+gur(q*vec2(6.1,5.)+9.)*.20;kp=smoothstep(.60,.80,kp);float in1=gur(p*vec2(3.4,2.2)+vec2(0.,-t*1.1))*.5+gur(p*vec2(9.,6.)-vec2(0.,t*1.6))*.3+gur(p*23.)*.2;kp*=smoothstep(.40,.78,in1);
  g=mix(g,vec3(.66,.88,.87),kp*.26);
  float pr=pow(max(0.,dot(r,normalize(vec3(.30,.90,.22)))),420.);
  return mix(g,gk,clamp(f*2.3+.02,0.,1.))+min(pr,1.)*.40*vec3(1.,.98,.92);}
vec3 bak(vec3 c,vec3 d){
  if(d.y>-.012){vec2 p=vec2(CX+F*d.x/max(d.z,.05),HY-F*d.y/max(d.z,.05));return foto(p);}
  float u=-c.y/d.y;vec3 P=c+d*u,V=P-O0;float z=max(V.z,.6);vec2 p=vec2(CX+F*V.x/z,HY-F*V.y/z);
  vec3 s=su(P,d,u);
  /* fotoğraf altında bitince ayna gibi devam eder, sonra canlı suya karışır; soldaki kaya suyun altına iner */
  float al=p.y-GB.y;vec3 f=foto(vec2(p.x+max(0.,al)*.22,al>0.?GB.y-al:p.y));
  float ka=smoothstep(-20.,420.,al);float kiyi=smoothstep(-5.,-13.,P.x+max(0.,P.z-15.)*.10+2.2*gur(P.xz*.35))*step(P.z,60.);
  vec3 dip=mix(s,s*vec3(.62,.60,.50)+vec3(.05,.055,.03)*gur(P.xz*1.4),kiyi*.75);
  float kan=1.-ka;kan*=step(.6,V.z);
  /* uzak suda da hafif kıpırtı */
  float sum=smoothstep(.02,.10,f.g-f.r)*smoothstep(.0,.05,f.b-f.r);f*=1.+dg(P.xz,u)*.20*sum*smoothstep(90.,25.,u);
  return mix(dip,f,kan);}
void main(){vec2 v=(gl_FragCoord.xy-.5*en)/en.y;float cr=cos(B.z),sr=sin(B.z);v=mat2(cr,sr,-sr,cr)*v;vec3 d=normalize(vec3(v.x,v.y,B.w));
  float cp=cos(B.y),sp=sin(B.y);d=vec3(d.x,d.y*cp+d.z*sp,-d.y*sp+d.z*cp);float cy=cos(B.x),sy=sin(B.x);d=vec3(d.x*cy+d.z*sy,d.y,-d.x*sy+d.z*cy);
  vec3 c=vec3(0.);if(hz>.5){for(int i=0;i<3;i++)c+=bak(C+vec3(0.,hz*.030*(float(i)+h1(gl_FragCoord.xy))/3.,0.),d);c/=3.;}else c=bak(C,d);
  c*=1.-.24*dot(v,v)*1.2;c=mix(c,vec3(.90,.98,.97),ko);o=vec4(c,1.);}`;
/* ---- 2: su altı. Köprü düzlemi z=0, kamera z>0'da ve köprüye (−z) bakar */
const F2=ORT+`uniform float ka;uniform vec4 dm[4];uniform float mv;
float dal(vec2 p){float z=t*.9;vec2 q=p+.35*vec2(sin(p.y*.7+z*.6),sin(p.x*.8-z*.5));float a=0.,g=.030,f=1.15;mat2 M=mat2(.92,.39,-.39,.92);for(int i=0;i<6;i++){float w=float(i);vec2 r=M*q;a+=g*sin(r.x*f-z*(1.3+.5*w)+w*1.7+.9*sin(r.y*f*.6+w+z*.4));M=mat2(-.36,.933,-.933,-.36)*M;f*=1.58;g*=.56;}
  for(int i=0;i<4;i++){float s=t-dm[i].z;if(s<0.||s>5.)continue;float r=length(p-dm[i].xy);a+=dm[i].w*.16*sin(r*6.5-s*11.)*exp(-pow((r-s*1.7)*1.3,2.))*exp(-s*.75);}
  return a;}
vec3 nor(vec2 p,float e){float h=dal(p);return normalize(vec3(h-dal(p+vec2(e,0.)),e,h-dal(p+vec2(0.,e))));}
vec3 gok(vec3 d){float y=max(d.y,0.);vec3 c=mix(vec3(.47,.73,.92),vec3(.09,.36,.74),smoothstep(.0,.60,y));vec2 q=d.xz/(y+.28);float b=texture(S,q*.30+vec2(.52,.38)).r;c=mix(c,vec3(1.),smoothstep(.76,1.0,b)*.78*smoothstep(.02,.22,y));
  return c+vec3(1.,.95,.80)*(.7*pow(max(0.,dot(d,normalize(vec3(.42,.80,.55)))),90.));}
const vec2 KB=vec2(1640.,836.);const float PM=27.;const float KX=675.;
vec3 disa(vec3 c,vec3 d){vec3 g=gok(d);
  if(d.z<-.001){float u=-c.z/d.z;vec3 P=c+d*u;float px=KX+P.x*PM,py=KB.y-P.y*PM;float a=px/KB.x;a=abs(mod(a+1.,2.)-1.);float uzk=smoothstep(1500.,3400.,abs(px-KX));if(py<KB.y&&py>0.){vec4 k=texture(K,vec2(a,py/KB.y));g=mix(g,k.rgb,k.a*(1.-uzk));}
    float te=.10*KB.y*uzk*1.4;if(py>KB.y-te*(.6+.6*gur(vec2(px*.01,3.))))g=mix(g,vec3(.13,.22,.10),uzk);if(py>=KB.y)g=vec3(.10,.22,.16);}
  else{float te=.10+.10*gur(vec2(atan(d.x,d.z)*7.,1.))+.05*gur(vec2(atan(d.x,d.z)*31.,4.));g=mix(vec3(.12,.21,.09),g,smoothstep(te-.01,te+.02,d.y));}
  return g;}
const float KI=1.17;const vec3 EM=vec3(.300,.060,.078);
/* kabarcık katmanı */
vec4 kab(vec2 v,float ol,float hiz,float sk,float to){vec2 q=v*ol;q.y-=t*hiz;q.x+=.25*sin(q.y*.9+to);vec2 i=floor(q);float r=h1(i+to);vec2 m=vec2(.5)+.5*vec2(h1(i+to+3.)-.5,h1(i+to+5.)-.5);float R=.05+.20*pow(h1(i+to+8.),2.5);if(r>sk)return vec4(0.);vec2 a=fract(q)-m;a.x*=1.+.12*sin(t*7.+r*40.);float s=length(a)/R;if(s>1.)return vec4(0.);
  float ke=smoothstep(.62,.97,s)*smoothstep(1.,.94,s);float pa=smoothstep(.34,.0,length(a/R-vec2(-.34,.40)));return vec4(mix(vec3(.45,.82,.79),vec3(.95,1.,1.),pa+ke*.4),clamp(ke*.42*(.5+.5*a.y/R+.35)+pa*.85+.05,0.,1.));}
vec3 alt(vec3 c,vec3 d,vec2 v){vec3 ic=mix(vec3(.004,.125,.118),vec3(.050,.420,.375),smoothstep(-.85,.75,d.y));vec3 r=ic;float L=30.;
  if(d.y>.02){float u=-c.y/d.y;L=min(u,30.);vec2 p=(c+d*u).xz;float e=.03+u*.006;vec3 n=nor(p,e);n=normalize(mix(vec3(0.,1.,0.),n,1./(1.+u*.05)));float co=dot(d,n);float s2=KI*KI*(1.-co*co);
    vec3 yn=ic*(.62+.75*smoothstep(-.30,.45,n.z*3.+n.x*2.+gur(p*.8+t*.2)-.35));
    if(s2<1.){float ct=sqrt(1.-s2);vec3 kr=normalize(KI*d+(ct-KI*co)*n);float f=.02+.98*pow(1.-ct,5.);vec3 w=disa(vec3(p.x,0.,p.y),kr);
      vec3 k2=normalize(kr+vec3(n.x,0.,n.z)*.030);w.b=mix(w.b,disa(vec3(p.x,0.,p.y),k2).b,.7);
      r=mix(w*1.16*exp(-EM*L),yn,f);}
    else r=yn;
    }
  else if(d.y<-.05){float u=(-9.-c.y)/d.y;if(u<30.){vec2 p=(c+d*u).xz;L=u;float ta=gur(p*1.1)*.5+gur(p*2.7)*.3+gur(p*6.)*.2;r=mix(vec3(.05,.16,.13),vec3(.42,.52,.40),ta*ta)*(.55+.55*ag(p*.9,t));r*=exp(-EM*(L+7.));}}
  r=mix(ic,r,exp(-.050*L)*smoothstep(30.,13.,L));
  /* suya inen ışık huzmeleri */
  vec3 su2=normalize(vec3(.30,-.90,.20));float hu=0.;float ad=.55;for(int i=0;i<6;i++){vec3 P=c+d*(ad*(float(i)+h1(gl_FragCoord.xy+float(i)*7.)));if(P.y>0.)break;vec2 q=(P-su2*(P.y/su2.y)).xz;float a=gur(q*1.15+t*.16)*.65+gur(q*2.9-t*.22)*.35;hu+=smoothstep(.50,.86,a)*exp(P.y*.10)*exp(-ad*float(i)*.10);}
  r+=vec3(.30,.72,.62)*hu*.085*smoothstep(-.7,.5,d.y);
  /* suda asılı tozlar */
  for(int i=0;i<2;i++){vec2 q=v*(9.+7.*float(i))+vec2(t*.10,t*(.06+.05*float(i)))+float(i)*4.;vec2 k=floor(q);float z=h1(k+2.);vec2 a=fract(q)-.5-.35*vec2(h1(k+7.)-.5,h1(k+9.)-.5);r+=vec3(.50,.80,.72)*step(.72,z)*smoothstep(.030+.03*z,.0,length(a))*.24;}
  return r;}
vec3 ust(vec3 c,vec3 d){if(d.y>-.0015)return disa(c,d);float u=-c.y/d.y;vec2 p=(c+d*u).xz;if(p.y<.0)return disa(c,vec3(d.x,abs(d.y),d.z));float e=.02+u*.010;vec3 n=nor(p*vec2(1.,.8),e);n=normalize(mix(vec3(0.,1.,0.),n,.85/(1.+u*.045)));vec3 r=reflect(d,n);r.y=abs(r.y)+.004;float f=.02+.98*pow(1.-max(0.,dot(-d,n)),5.);
  vec3 g=mix(vec3(.020,.225,.205),vec3(.085,.430,.385),smoothstep(.2,.8,gur(p*vec2(.16,.30))))*(.86+1.6*dal(p));return mix(g,disa(vec3(p.x,0.,p.y),r)*.93,clamp(f*.92+.05,0.,1.));}
void main(){vec2 v=(gl_FragCoord.xy-.5*en)/en.y;float cr=cos(B.z),sr=sin(B.z);v=mat2(cr,sr,-sr,cr)*v;
  /* camdaki su izi: yüzeyi yarınca */
  vec2 v0=v;float iz=mv*smoothstep(.45,.62,gur(vec2(v.x*9.,v.y*2.2+t*.9))*.7+gur(vec2(v.x*23.,v.y*5.+t*1.7))*.3);v+=iz*.05*vec2(gur(v*14.)-.5,gur(v*14.+9.)-.5);
  vec3 d=normalize(vec3(v.x,v.y,B.w));float cp=cos(B.y),sp=sin(B.y);d=vec3(d.x,d.y*cp+d.z*sp,-d.y*sp+d.z*cp);float cy=cos(B.x),sy=sin(B.x);d=vec3(d.x*cy+d.z*sy,d.y,d.x*sy-d.z*cy);
  vec3 q=C+d*.32;float sv=q.y-dal(q.xz)*.55;vec3 c;
  if(sv<0.){vec3 A=C;A.y=min(A.y,-.12);c=alt(A,d,v);}else{vec3 A=C;A.y=max(A.y,.10);c=ust(A,d);}
  float ci=smoothstep(.011,.0,abs(sv))*step(-.6,C.y);c=mix(c,vec3(.62,.90,.86),ci*.60);
  if(ka>.001){float be=smoothstep(0.,1.,ka);vec4 k;for(int i=0;i<5;i++){float f=float(i);k=kab(v0*(1.+.1*f)+vec2(f*.37,0.),4.+f*5.,1.7+f*2.2,clamp(ka*1.25-.10*f*(1.-ka),0.,.93),f*11.);c=mix(c,k.rgb,k.a*min(1.,ka*3.));}
    vec2 kq=v0*vec2(3.6,2.6)+vec2(0.,-t*2.2);kq+=.5*vec2(gur(kq*1.7+5.),gur(kq*1.7+11.));float ko=0.,kg=.42;for(int i=0;i<5;i++){ko+=kg*gur(kq);kq=D*kq*2.07+vec2(3.1,-t*(1.+float(i)));kg*=.56;}ko=clamp((ko-.46)*1.75+.5,0.,1.);c=mix(c,mix(vec3(.45,.82,.79),vec3(.95,1.,.99),ko),smoothstep(1.-be*1.25,1.55-be*1.10,ko*mix(.45,1.,be)+be*.40)*smoothstep(0.,.45,be));}
  c*=1.-.30*dot(v0,v0);o=vec4(pow(max(c,0.),vec3(.94)),1.);}`;
class Sahne{constructor(c){this.c=c;this.g=GL.ac(c,{alpha:false,preserveDrawingBuffer:true});this.K=0;this.b=[0,-.10,0,.86];this.k=[0,22,0];this.hz=0;this.ko=0;this.ka=0;this.mv=0;this.dm=new Float32Array(16).fill(-99);this.di=0}
 async yukle(){const g=this.g,[G,K,S]=await Promise.all(['ustten','kopru','gok'].map(a=>GL.yuk(`mostar/${a}.webp`)));this.P=[GL.prog(g,GL.tam,F1),GL.prog(g,GL.tam,F2)];this.va=g.createVertexArray();
  this.D=[GL.doku(g,G),GL.doku(g,K,{mip:1,alfa:0}),GL.doku(g,S)];g.bindTexture(g.TEXTURE_2D,this.D[2]);for(const q of[g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,q,g.MIRRORED_REPEAT);this.hazir=1}
 damla(x,z,t,w=1){this.dm.set([x,z,t,w],this.di*4);this.di=(this.di+1)%4}
 ciz(t){const g=this.g,c=this.c;if(!this.hazir||g.isContextLost())return;const P=this.P[this.K],u=P.u;g.viewport(0,0,c.width,c.height);g.disable(g.BLEND);g.useProgram(P.p);g.bindVertexArray(this.va);this.D.forEach((d,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,d)});g.uniform1i(u.G,0);g.uniform1i(u.K,1);g.uniform1i(u.S,2);g.uniform2f(u.en,c.width,c.height);g.uniform1f(u.t,t);g.uniform3fv(u.C,this.k);g.uniform4fv(u.B,this.b);
  if(this.K){g.uniform1f(u.ka,this.ka);g.uniform1f(u.mv,this.mv);g.uniform4fv(u.dm,this.dm)}else{g.uniform1f(u.hz,this.hz);g.uniform1f(u.ko,this.ko)}g.drawArrays(g.TRIANGLES,0,3)}}
return{Sahne}})();
