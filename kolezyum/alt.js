/* Kolezyum: yer altı kesiti ve arena. Kafes, çark, kapak ve tribün kodla kurulur; dokular Poly Haven, aslan gerçek fotoğraf */
'use strict';
const V3={s:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],x:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],n(a){const l=Math.hypot(...a)||1;return a.map(v=>v/l)}};
const M4={mul(a,b){const o=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++)o[i*4+j]=a[j]*b[i*4]+a[4+j]*b[i*4+1]+a[8+j]*b[i*4+2]+a[12+j]*b[i*4+3];return o},
 per(f,a,n,u){const t=1/Math.tan(f/2);return new Float32Array([t/a,0,0,0,0,t,0,0,0,0,(u+n)/(n-u),-1,0,0,2*u*n/(n-u),0])},
 bak(e,h){const z=V3.n(V3.s(e,h)),x=V3.n(V3.x([0,1,0],z)),y=V3.x(z,x),d=(a)=>-(a[0]*e[0]+a[1]*e[1]+a[2]*e[2]);return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,d(x),d(y),d(z),1])},
 k:(x,y,z)=>new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,x,y,z,1]),ry(a){const c=Math.cos(a),s=Math.sin(a);return new Float32Array([c,0,-s,0,0,1,0,0,s,0,c,0,0,0,0,1])},rz(a){const c=Math.cos(a),s=Math.sin(a);return new Float32Array([c,s,0,0,-s,c,0,0,0,0,1,0,0,0,0,1])}};
class Mesh{constructor(){this.v=[]}
 dort(a,b,c,d,n,u,m){const q=[[a,u[0]],[b,u[1]],[c,u[2]],[a,u[0]],[c,u[2]],[d,u[3]]];for(const[p,t]of q)this.v.push(...p,...n,...t,m)}
 kutu(x0,y0,z0,x1,y1,z1,m,s=.5,yon=0){const Y=(p,i)=>{const[a,b,c]=p;const e=i===0?[c,b]:i===1?[a,c]:[a,b];return yon?[e[1]*s,e[0]*s]:[e[0]*s,e[1]*s]};const f=(P,n,i)=>this.dort(...P,n,P.map(p=>Y(p,i)),m);
  f([[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1]],[1,0,0],0);f([[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]],[-1,0,0],0);f([[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0]],[0,1,0],1);f([[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]],[0,-1,0],1);f([[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]],[0,0,1],2);f([[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0]],[0,0,-1],2);return this}
 boru(a,b,r,m,n=8,s=.6){const d=V3.n(V3.s(b,a)),u=V3.n(V3.x(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),w=V3.x(d,u),L=Math.hypot(...V3.s(b,a));const p=(o,i)=>{const t=i/n*6.2832;return[0,1,2].map(k=>o[k]+r*(u[k]*Math.cos(t)+w[k]*Math.sin(t)))},N=i=>{const t=i/n*6.2832;return[0,1,2].map(k=>u[k]*Math.cos(t)+w[k]*Math.sin(t))};
  for(let i=0;i<n;i++){const A=[p(a,i),p(a,i+1),p(b,i+1),p(b,i)],K=[N(i),N(i+1),N(i+1),N(i)],U=[[i/n*r*6.3*s,0],[(i+1)/n*r*6.3*s,0],[(i+1)/n*r*6.3*s,L*s],[i/n*r*6.3*s,L*s]];for(const j of[0,1,2,0,2,3])this.v.push(...A[j],...K[j],...U[j],m)
   this.v.push(...b,...d,.5,.5,m,...A[3],...d,.5+K[0][0]*r*s,.5+K[0][2]*r*s,m,...A[2],...d,.5+K[1][0]*r*s,.5+K[1][2]*r*s,m)}return this}
 bitir(g){this.n=this.v.length/9;this.a=g.createVertexArray();g.bindVertexArray(this.a);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array(this.v),g.STATIC_DRAW);[[0,3,0],[1,3,12],[2,2,24],[3,1,32]].forEach(([l,n,o])=>{g.enableVertexAttribArray(l);g.vertexAttribPointer(l,n,g.FLOAT,false,36,o)});g.bindVertexArray(null);this.v=0;return this}}
const ISIK=`uniform vec4 L[4];uniform float acik,t;uniform vec3 goz;const vec3 GUN=vec3(.36,.80,.48);
 vec3 aydin(vec3 p,vec3 n,float yum){vec3 c=vec3(0.);
  float ust=smoothstep(5.6,6.05,p.y);
  for(int i=0;i<4;i++){vec3 d=L[i].xyz-p;float u=dot(d,d);c+=vec3(1.,.47,.15)*L[i].w*(max(dot(n,normalize(d)),0.)*(1.-yum)+yum*.6)/(1.+u*.62)*(1.-ust);}
  c+=vec3(.030,.026,.044)*(1.-ust);
  /* kapaktan inen ışık */
  float der=max(6.-p.y,0.);vec2 k=vec2(smoothstep(1.62+der*.03,1.30-der*.02,abs(p.x-der*.05)),smoothstep(-2.3,-1.4,p.z)*smoothstep(.9,.1,p.z));float del=acik*k.x*k.y;
  float yar=pow(abs(sin((p.x-der*.05)*3.1416*2.68)),60.)*(1.-acik)*.55*smoothstep(1.5,1.4,abs(p.x))*smoothstep(-1.75,-1.6,p.z)*smoothstep(.2,.05,p.z);
  c+=vec3(1.,.86,.62)*(del*2.9+yar*2.6)*exp(-der*.20)*(max(dot(n,vec3(.05,.97,.22)),0.)*(1.-yum)+yum*.7)*(1.-ust);c+=vec3(.55,.50,.46)*acik*.28*exp(-der*.42)*(1.-ust);
  /* arena: güneş ve gök */
  c+=ust*(vec3(1.30,1.10,.82)*1.22*(max(dot(n,GUN),0.)*(1.-yum)+yum*.62)+vec3(.30,.40,.58)*(.55+.45*n.y));
  return c;}
 vec3 ton(vec3 c){c*=.92;return pow(clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.),vec3(1./2.2));}`;
class Alt{
 constructor(c){this.c=c;const g=this.g=GL.ac(c,{alpha:false,antialias:true});if(!g)return;this.iyi=1;
  this.p=GL.prog(g,`layout(location=0) in vec3 p;layout(location=1) in vec3 n;layout(location=2) in vec2 u;layout(location=3) in float m;uniform mat4 VP,W;out vec3 P,N;out vec2 U;flat out int MT;void main(){vec4 q=W*vec4(p,1.);P=q.xyz;N=mat3(W)*n;U=u;MT=int(m);gl_Position=VP*q;}`,
  `precision highp sampler2DArray;in vec3 P,N;in vec2 U;flat in int MT;uniform sampler2DArray T;uniform float ip;uniform float dalga;out vec4 o;${ISIK}
   float ka(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float gu(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(ka(i),ka(i+vec2(1,0)),f.x),mix(ka(i+vec2(0,1)),ka(i+vec2(1,1)),f.x),f.y);}
   vec3 nr(vec3 n,vec2 u,float l,float g){vec3 a=dFdx(P),b=dFdy(P);vec2 c=dFdx(u),d=dFdy(u);vec3 q=cross(b,n),r=cross(n,a);vec3 T1=q*c.x+r*d.x,B=q*c.y+r*d.y;float k=inversesqrt(max(max(dot(T1,T1),dot(B,B)),1e-12));vec3 m=texture(T,vec3(u,l)).xyz*2.-1.;m.xy*=g;return normalize(T1*k*m.x+B*k*m.y+n*m.z);}
   /* tribün: her basamakta yan yana insanlar */
   vec3 kalabalik(vec2 u){float sat=floor(u.y),y=fract(u.y);float ayrik=.62;vec3 z=vec3(.42,.38,.33)*(.35+.4*y);
     for(int s=2;s>=0;s--){float r=sat-float(s);float yy=y+float(s);float x=u.x/ayrik+ka(vec2(r,1.))*7.;float k=floor(x);vec2 h=vec2(ka(vec2(k,r)),ka(vec2(k+31.,r*1.7)));
      if(h.x<.06)continue;float zip=dalga*step(.35,h.y)*abs(sin(t*(5.+h.x*4.)+h.y*6.28))*.34;float px=(fract(x)-.5+(h.y-.5)*.22)*ayrik,py=yy-.05-zip-(h.x-.5)*.16;
      vec3 ren=h.y<.52?mix(vec3(.70,.62,.50),vec3(.93,.89,.80),h.x):h.y<.64?vec3(.55,.10,.07):h.y<.76?vec3(.66,.42,.14):h.y<.86?vec3(.20,.30,.38):vec3(.30,.20,.13);
      float gov=smoothstep(.265,.225,abs(px)+max(0.,py-1.02)*.42)*step(py,1.48);float kiv=.80+.2*sin(px*38.+h.y*9.);
      float kol=dalga*step(.45,h.x)*smoothstep(.062,.035,abs(abs(px)-.20-.10*max(0.,py-1.1)-.04*sin(t*7.+h.y*20.)))*step(.95,py)*step(py,2.25);
      vec2 b=vec2(px,(py-1.72)*.56);float bas=smoothstep(.135,.112,length(b));
      z=mix(z,ren*(.34+.72*smoothstep(.0,1.3,py))*kiv,gov);z=mix(z,vec3(.58,.36,.23),kol);z=mix(z,vec3(.52,.32,.21)*(.75+.5*h.x)*(1.-.35*smoothstep(-.02,.12,px)),bas);z=mix(z,vec3(.06,.04,.03),bas*step(.018,b.y+.02*sin(px*30.)));}
     return z;}
   void main(){vec3 n=normalize(N);if(!gl_FrontFacing)n=-n;vec3 a;float yum=0.;float cam=distance(goz,P);
    if(MT<3){float l=float(MT);a=pow(texture(T,vec3(U,l)).rgb,vec3(2.2));if(MT==2){vec2 r=mat2(.80,.60,-.60,.80)*U*.37;a=mix(a,pow(texture(T,vec3(r,l)).rgb,vec3(2.2)),.5);}n=nr(n,U,l+3.,MT==0?1.5:1.);if(MT==0)a*=vec3(1.,.88,.74)*(.7+.45*gu(P.xy*.9));if(MT==1)a*=vec3(1.3,1.0,.78);if(MT==2)a*=vec3(1.24,1.12,.97);
      if(MT==2&&P.y>5.9){float iz=gu(P.xz*vec2(2.3,2.9))*gu(P.xz*vec2(.7,.8)+4.);a*=.74+.5*smoothstep(.10,.42,iz);a*=.86+.22*gu(P.xz*.16);}
      /* köşe karartısı */
      if(P.y<5.6){a*=.42+.58*smoothstep(0.,.9,P.y);a*=.5+.5*smoothstep(-2.4,-1.5,P.z);}}
    else if(MT==5){float s=sin((U.y*46.+ip)*1.+U.x*9.);a=vec3(.42,.30,.17)*(.55+.45*s);}
    else if(MT==6){a=vec3(.050,.046,.05)+.03*gu(P.xy*30.);}
    else if(MT==7){a=vec3(.70,.63,.54)*(.8+.3*gu(U*vec2(.6,2.5)));float q=smoothstep(.03,.0,abs(fract(U.x*.25)-.5)*4.-1.93);a*=1.-.35*q;a=mix(a,vec3(.42,.07,.05),smoothstep(.05,.0,abs(U.y-3.0)-.28));}
    else if(MT==8){a=kalabalik(U);a*=.80+.3*gu(U*.13);yum=.55;}
    else if(MT==9){/* üst revak */float x=fract(U.x/4.6)*4.6-2.3,y=U.y;float sut=smoothstep(.40,.36,abs(abs(x)-2.3));a=vec3(.74,.67,.56)*(.75+.25*sut);float ic=step(abs(x),1.86)*step(y,5.);a=mix(a,vec3(.10,.07,.06)+.12*smoothstep(4.,0.,y),ic*.94);if(y>5.4)a=vec3(.70,.62,.50)*(.8+.3*step(.5,fract(y*1.4)));yum=.4;}
    else{/* gölgelik */float s=abs(fract(U.x)-.5);a=mix(vec3(.50,.17,.07),vec3(.80,.66,.44),step(.5,fract(U.x*.5)))*(.62+.5*smoothstep(.5,.2,s));a*=.92+.16*sin(U.y*9.+t*1.2+U.x*3.);o=vec4(ton(a*1.55),1.);return;}
    vec3 c=a*aydin(P,n,yum);if(MT==2&&P.y>5.9){vec2 q=(P.xz-vec2(.1,-.75))*vec2(.62,1.75);c*=1.-.0*length(q);}
    if(P.y>5.9){float s=1.-exp(-max(cam-14.,0.)*.0125);c=mix(c,vec3(.80,.64,.48),s*.22);}
    o=vec4(ton(c),1.);}`);
  this.pa=GL.prog(g,`uniform mat4 VP;uniform vec3 K;uniform vec2 B;uniform float t,yur,yon;out vec2 U;out vec3 P;void main(){int i=gl_VertexID;int kx=(i/6)%16,ky=(i/6)/16;vec2 q=vec2(float(i%6==1||i%6==2||i%6==4),float(i%6==2||i%6==4||i%6==5));vec2 u=(vec2(kx,ky)+q)/vec2(16.,12.);U=vec2(u.x,1.-u.y);vec2 p=vec2((u.x-.5)*B.x,(u.y-.044)*B.y);
     /* adım: ayaklar sallanır, gövde nefes alır */
     float al=smoothstep(.42,.0,u.y);float on=step(.52,u.x),f=t*5.2;float s=on>.5?(u.x>.72?sin(f):sin(f+3.14)):(u.x>.27?sin(f+1.5):sin(f+4.6));p.x+=al*s*.13*yur;p.y+=al*max(0.,cos(f+(on>.5?(u.x>.72?0.:3.14):(u.x>.27?1.5:4.6))))*.05*yur;
     p.y+=(1.-al)*(.016*sin(t*2.1+u.x*2.)+.022*yur*sin(f*2.))*smoothstep(.2,.6,u.y);float bs=smoothstep(.68,.95,u.x)*smoothstep(.4,.6,u.y);p.y+=bs*.030*sin(t*1.3);p.x+=bs*.018*sin(t*.9);
     float ky2=smoothstep(.16,.02,u.x);p.x+=ky2*.05*sin(t*1.7);p.y+=ky2*.05*sin(t*1.7+1.);
     P=K+vec3(p.x*yon,p.y,0.);gl_Position=VP*vec4(P,1.);}`,
   `in vec2 U;in vec3 P;uniform sampler2D A;uniform float sis;out vec4 o;${ISIK}void main(){vec4 c=texture(A,U);if(c.a<.02)discard;vec3 a=pow(c.rgb/c.a,vec3(2.2));vec3 n=normalize(vec3((U.x-.5)*.9,.25+(.5-U.y)*.8,.9));vec3 q=ton(a*aydin(P,n,.35)*(P.y>6.8?1.:1.12)+a*.02);o=vec4(q*c.a,c.a);}`);
  /* ışık huzmesi, alev, toz: toplamalı */
  this.ph=GL.prog(g,`uniform mat4 VP;uniform vec3 K;uniform vec2 B;out vec2 U;out vec3 P;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);q=vec2(gl_VertexID%2,gl_VertexID/2);U=q;P=K+vec3((q.x-.5)*B.x,(q.y)*B.y,0.);gl_Position=VP*vec4(P,1.);}`,
   `in vec2 U;in vec3 P;uniform float acik,t,tur,gz;out vec4 o;float ka(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float gu(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(ka(i),ka(i+vec2(1,0)),f.x),mix(ka(i+vec2(0,1)),ka(i+vec2(1,1)),f.x),f.y);}
   void main(){vec3 c;float a;if(tur<.5){float der=6.-P.y,x=P.x-der*.05;float d=smoothstep(1.6+der*.06,1.1,abs(x)),y=pow(abs(sin(x*3.1416*2.68+gz)),42.)*smoothstep(1.5,1.35,abs(x));float n=.45+.75*gu(vec2(P.x*1.6+gz*7.,P.y*1.1+t*.12))*gu(vec2(P.x*4.+gz,P.y*3.-t*.2));a=(d*acik*.20+y*(1.-acik)*.17)*n*exp(-der*.30)*smoothstep(0.,.4,der+.05);
      /* tozlar */vec2 q=vec2(P.x,P.y+t*.10)*5.+gz*3.;vec2 k=floor(q);float r=ka(k);vec2 f=fract(q)-.5-.3*vec2(sin(t*.7+r*20.),cos(t*.5+r*30.));a+=smoothstep(.07,.0,length(f))*step(.55,r)*(d*acik*.6+y*.8*(1.-acik))*exp(-der*.25);c=vec3(1.,.83,.56);}
     else if(tur<1.5){/* alev */vec2 u=(U-vec2(.5,.10))*vec2(1.,1.25);float yy=max(u.y,0.);u.x+=(gu(vec2(u.x*3.+gz,yy*4.-t*3.4))-.5)*.55*yy*1.6;float w=.15*(1.-yy*.95)*smoothstep(-.05,.10,u.y);float f=smoothstep(w,w*.15,abs(u.x))*step(.012,w)*smoothstep(1.02,.3,yy+gu(vec2(u.x*6.,yy*5.-t*4.))*.35);float h=exp(-length((U-vec2(.5,.3))*vec2(1.,.8))*6.5)*.30;c=mix(vec3(1.,.28,.04),vec3(1.,.86,.45),f*smoothstep(.62,.0,yy));a=f+h;if(f<.02)c=vec3(1.,.40,.10);}
     else{/* gölge */float d=length((U-.5)*2.);a=smoothstep(1.,.1,d)*.55;o=vec4(0.,0.,0.,a);return;}
     o=vec4(c*a,0.);}`);
  this.kur();}
 kur(){const g=this.g,D=0,T=1,Q=2;
  const s=new Mesh();/* taş */s.kutu(-5,0,-2.6,5,5.6,-2.4,D,.42);s.kutu(-5,0,-2.4,-1.62,5.6,.6,D,.42);s.kutu(1.62,0,-2.4,5,5.6,.6,D,.42);s.kutu(-6,-.5,-2.6,6,0,8,Q,.5);
  /* ahşap döşeme ve kiriş uçları */for(const y of[-1,1]){const x0=y<0?-5:1.5,x1=y<0?-1.5:5;s.kutu(x0,5.62,-2.6,x1,5.9,.66,T,.8);s.kutu(x0,5.9,-2.6,x1,6.0,.62,Q,.5);s.kutu(y*1.56-.07,5.30,-2.2,y*1.56+.07,5.62,.74,T,.8,1);for(let i=0;i<3;i++)s.kutu(x0+.55+i*1.05,5.34,.5,x0+.82+i*1.05,5.62,.8,T,.8)}
  s.kutu(-1.5,5.62,-2.6,1.5,5.9,-1.72,T,.8);
  /* arena kumu */s.dort([-60,6,-1.72],[60,6,-1.72],[60,6,-75],[-60,6,-75],[0,1,0],[[-30,0],[30,0],[30,37],[-30,37]],Q);for(const y of[-1,1]){const a=y<0?-60:1.5,b=y<0?-1.5:60;s.dort([a,6,.6],[b,6,.6],[b,6,-1.72],[a,6,-1.72],[0,1,0],[[a/2,-1.2],[b/2,-1.2],[b/2,0],[a/2,0]],Q)}
  /* kılavuz direkler ve halatlar */for(const x of[-1.52,1.52]){s.kutu(x-.06,0,-1.60,x+.06,5.6,-1.46,T,.9,1);s.kutu(x-.06,0,.16,x+.06,5.6,.30,T,.9,1)}
  /* meşale kolu */for(const x of[-1,1]){s.boru([x*1.62,2.95,.75],[x*1.95,3.25,.98],.035,6,6);s.boru([x*1.95,3.14,.98],[x*1.95,3.42,.98],.075,6,8)}
  this.sab=s.bitir(g);const kz=new Mesh();kz.dort([-60,6,30],[60,6,30],[60,6,-75],[-60,6,-75],[0,1,0],[[-30,-15],[30,-15],[30,37],[-30,37]],Q);this.kumz=kz.bitir(g);
  const h=new Mesh();for(const x of[-1.42,1.42])h.boru([x,.25,.46],[x,5.45,.46],.036,5,6,1);h.boru([-1.42,.25,.46],[-.2,.62,2.5],.036,5,6,1);h.boru([1.42,.25,.46],[.2,.62,2.5],.036,5,6,1);for(const x of[-1.42,1.42]){h.boru([x-.05,.25,.34],[x+.05,.25,.34],.17,1,12);h.boru([x-.05,5.40,.34],[x+.05,5.40,.34],.17,1,12)}this.hal=h.bitir(g);
  /* kafes */const k=new Mesh();k.kutu(-1.40,-.14,-1.42,1.40,0,.10,T,.9);const H=1.78;for(const x of[-1.36,1.36])for(const z of[-1.38,.06])k.kutu(x-.045,0,z-.045,x+.045,H,z+.045,T,.9,1);for(const z of[-1.38,.06])k.kutu(-1.42,H-.08,z-.05,1.42,H+.04,z+.05,T,.9);for(const x of[-1.38,1.38])k.kutu(x-.05,H-.08,-1.4,x+.05,H+.04,.08,T,.9);for(let i=1;i<8;i++){const x=-1.36+i*2.72/8;k.boru([x,0,.06],[x,H-.05,.06],.019,6,6);k.boru([x,0,-1.38],[x,H-.05,-1.38],.019,6,6)}for(let i=1;i<4;i++)for(const x of[-1.36,1.36]){const z=-1.38+i*.36;k.boru([x,0,z],[x,H-.05,z],.019,6,6)}this.kaf=k.bitir(g);
  const pl=new Mesh();pl.kutu(-1.48,-.10,-1.70,1.48,0,.58,Q,.5);this.pla=pl.bitir(g);
  /* çark */const c=new Mesh();c.boru([0,0,0],[0,1.75,0],.23,T,18);c.boru([0,1.70,0],[0,1.80,0],.29,6,18);c.boru([0,.95,0],[0,1.03,0],.27,6,18);c.boru([0,1.27,0],[0,1.35,0],.27,6,18);c.boru([0,.45,0],[0,.85,0],.29,5,18,2.2);for(let i=0;i<2;i++){const a=i*Math.PI/2,x=Math.cos(a)*1.85,z=Math.sin(a)*1.85;c.boru([-x,1.10+i*.09,-z],[x,1.10+i*.09,z],.062,T,8)}this.car=c.bitir(g);
  /* kapak kanadı: menteşe kökte */const f=new Mesh();for(let i=0;i<4;i++)f.kutu(i*.375+.012,-.12,-1.70,(i+1)*.375-.012,-.02,.58,T,.8,1);f.kutu(.02,-.02,-1.70,1.49,0,.58,Q,.5);f.kutu(.1,-.20,-1.4,1.45,-.12,-1.25,T,.8);f.kutu(.1,-.20,.05,1.45,-.12,.2,T,.8);this.kap=f.bitir(g);
  /* çanak */const b=new Mesh(),n=96,cz=-23;const el=(t,e)=>[Math.sin(t)*(27+e),cz-Math.cos(t)*(21+e)+0];const PR=[[0,6,7,0],[0,9.4,7,3.4],[1.2,9.4,7,4.6],[1.2,10.3,7,5.5],[25,23,8,0],[25,31,9,0]];const cev=(t0,t1)=>{const a=el(t0,8),b2=el(t1,8);return Math.hypot(a[0]-b2[0],a[1]-b2[1])};let uz=0;
  for(let i=0;i<n;i++){const t0=(i/n-.5)*4.4,t1=((i+1)/n-.5)*4.4,d=cev(t0,t1);const bant=(e0,y0,e1,y1,m,v0,v1,nn)=>{const p=[el(t0,e0),el(t1,e0),el(t1,e1),el(t0,e1)];const nx=-Math.sin((t0+t1)/2),nz=Math.cos((t0+t1)/2);this.kk=0;const N=V3.n([nx*nn[0],nn[1],nz*nn[0]]);b.dort([p[0][0],y0,p[0][1]],[p[1][0],y0,p[1][1]],[p[2][0],y1,p[2][1]],[p[3][0],y1,p[3][1]],N,[[uz,v0],[uz+d,v0],[uz+d,v1],[uz,v1]],m)};
    bant(0,6,0,9.4,7,0,3.4,[1,0]);bant(0,9.4,1.2,9.4,7,3.4,3.9,[0,1]);bant(1.2,9.4,1.2,10.1,7,3.9,4.6,[1,0]);bant(1.2,10.1,13,16.6,8,0,13,[.55,.84]);bant(13,16.6,13,18.4,7,4,5.8,[1,0]);bant(13,18.4,24,26.4,8,14,29,[.6,.8]);bant(24,26.4,24,33,9,0,6.6,[1,0]);
    /* gölgelik: sarkık şeritler */for(let j=0;j<6;j++){const f=q=>[24-q*24,33.4-Math.sin(q*3.1416)*2.4+q*1.2],A=f(j/6),B=f((j+1)/6);bant(A[0],A[1],B[0],B[1],10,j,j+1,[0,-1])}
    uz+=d}
  this.can=b.bitir(g)}
 async yukle(){const g=this.g;const A=await Promise.all(['duvar_dif','tahta_dif','kum_dif','duvar_nor','tahta_nor','kum_nor'].map(n=>GL.yuk(`kolezyum/${n}.avif`)));this.T=g.createTexture();g.bindTexture(g.TEXTURE_2D_ARRAY,this.T);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,false);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);g.texStorage3D(g.TEXTURE_2D_ARRAY,11,g.RGBA8,1024,1024,6);A.forEach((i,k)=>g.texSubImage3D(g.TEXTURE_2D_ARRAY,0,0,0,k,1024,1024,1,g.RGBA,g.UNSIGNED_BYTE,i));g.generateMipmap(g.TEXTURE_2D_ARRAY);g.texParameteri(g.TEXTURE_2D_ARRAY,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);const e=g.getExtension('EXT_texture_filter_anisotropic');if(e)g.texParameterf(g.TEXTURE_2D_ARRAY,e.TEXTURE_MAX_ANISOTROPY_EXT,4);
  this.as=GL.doku(g,await GL.yuk('kolezyum/aslan_k.avif'),{alfa:1,mip:1});this.hazir=1}
 boy(w,h,d){this.c.width=Math.round(w*d);this.c.height=Math.round(h*d)}
 /* o: {t,y:kafes yüksekliği,aci:çark,acik:0-1,kafes:0-1 indirildi,aslan:[x,y,z],yur,goz,hedef,fov,dalga} */
 ciz(o){const g=this.g;if(!this.hazir||g.isContextLost())return;const W=this.c.width,H=this.c.height,t=o.t;g.viewport(0,0,W,H);g.clearColor(.40,.62,.88,1);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);
  const VP=this.VP=M4.mul(M4.per(o.fov,W/H,.3,160),M4.bak(o.goz,o.hedef));const f=(a)=>.80+.13*Math.sin(t*9.1+a)+.10*Math.sin(t*15.7+a*2.3)+.06*Math.sin(t*27+a*5.);
  const L=new Float32Array([-1.95,3.62,1.15,3.2*f(0),1.95,3.62,1.15,3.2*f(2.1),0,2.5,-1.9,.75*f(4.),0,2.6,5.2,1.9]);
  const ortak=p=>{g.useProgram(p.p);g.uniformMatrix4fv(p.u.VP,false,VP);if(p.u.L)g.uniform4fv(p.u.L,L);g.uniform1f(p.u.acik,o.acik);g.uniform1f(p.u.t,t);if(p.u.goz)g.uniform3fv(p.u.goz,o.goz)};
  g.enable(g.DEPTH_TEST);g.disable(g.BLEND);const p=this.p;ortak(p);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D_ARRAY,this.T);g.uniform1i(p.u.T,0);g.uniform1f(p.u.ip,o.aci*3.);g.uniform1f(p.u.dalga,o.dalga||0);
  const c=(m,w)=>{g.uniformMatrix4fv(p.u.W,false,w);g.bindVertexArray(m.a);g.drawArrays(g.TRIANGLES,0,m.n)},K=M4.k;
  if(o.goz[1]>6.4)c(this.can,K(0,0,0));if(o.arena)c(this.kumz,K(0,0,0));if(!o.arena){c(this.sab,K(0,0,0));c(this.hal,K(0,0,0));c(this.car,M4.mul(K(0,0,2.5),M4.ry(o.aci)));
   const a=o.acik*1.9;c(this.kap,M4.mul(K(-1.5,6,0),M4.rz(a)));c(this.kap,M4.mul(M4.mul(K(1.5,6,-1.12),M4.ry(Math.PI)),M4.rz(a)))}
  if((o.kafes||0)<1)c(this.kaf,K(0,o.y-(o.kafes||0)*2.1,0));if(o.y>5.9&&!o.arena)c(this.pla,K(0,o.y+.0,0));
  /* aslan */const q=this.pa,b=o.aslan;g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.bindVertexArray(this.bos||(this.bos=g.createVertexArray()));
  if(b[1]>5.9){const h=this.ph;ortak(h);g.depthMask(false);/* yerdeki gölge */const w=M4.mul(M4.mul(K(b[0],b[1]+.015,b[2]+.30),new Float32Array([1,0,0,0,0,0,-1,0,0,1,0,0,0,0,0,1])),K(0,-.42,0));g.uniformMatrix4fv(h.u.VP,false,M4.mul(VP,w));g.uniform3f(h.u.K,.05,0,0);g.uniform2f(h.u.B,2.7,.9);g.uniform1f(h.u.tur,2);g.drawArrays(g.TRIANGLE_STRIP,0,4);g.depthMask(true)}
  ortak(q);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,this.as);g.uniform1i(q.u.A,1);g.uniform3f(q.u.K,...b);g.uniform2f(q.u.B,2.42,1.70);g.uniform1f(q.u.yur,o.yur||0);g.uniform1f(q.u.yon,1);g.drawArrays(g.TRIANGLES,0,16*12*6);g.activeTexture(g.TEXTURE0);
  if(!o.arena){/* ön parmaklık aslanın önünde kalsın diye derinlik zaten yazılı */const h=this.ph;ortak(h);g.blendFunc(g.ONE,g.ONE);g.depthMask(false);const cz=(k,b,tur,gz)=>{g.uniform3f(h.u.K,...k);g.uniform2f(h.u.B,...b);g.uniform1f(h.u.tur,tur);g.uniform1f(h.u.gz,gz);g.drawArrays(g.TRIANGLE_STRIP,0,4)};for(let i=0;i<4;i++)cz([0,.1,-1.5+i*.55],[4.4,5.88],0,i*1.3);for(const x of[-1.95,1.95])cz([x,3.18,1.0],[.95,1.15],1,x*3);g.depthMask(true)}
  g.disable(g.BLEND);g.bindVertexArray(null)}
}
