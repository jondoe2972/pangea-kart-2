/* dag.js: gerçek lazer yükseltisi ve uçaktan çekilmiş 10 cm'lik fotoğrafla üç boyutlu dağ. Birim metre; x doğu, y yukarı, z güney */
'use strict';
const DV={e:(a,b)=>a.map((x,i)=>x-b[i]),t:(a,b,k=1)=>a.map((x,i)=>x+b[i]*k),d:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],c:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],n:a=>{const l=Math.hypot(...a)||1;return a.map(x=>x/l)},l:(a,b,k)=>a.map((x,i)=>x+(b[i]-x)*k)};
/* kareler: hedefe göre sol üst köşe (x,z), kenar (m), yükselti ağının boyu, renk dosyası */
const DKARE=[[-14150,-7640,16384,512,'a0'],[-2598,-1536,4096,512,'a1'],[-400,-440,1000,500,'a2'],[-100,-100,200,0,'a3']];
const DGU=`float h1(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
float gu(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
uniform vec3 cp;const vec3 GUN=vec3(.74,.60,.30);
vec3 ufuk(vec3 r){float s=max(dot(normalize(vec3(r.x,.0,r.z)),normalize(vec3(GUN.x,0.,GUN.z))),0.);return mix(vec3(.74,.855,.945),vec3(.93,.94,.93),.25+.75*s*s);}
vec3 egri(vec3 c){c=max(c,0.);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.22);return clamp(c,0.,1.);}`;
const DF={
yerV:`uniform highp sampler2D h,hu;uniform mat4 m;uniform vec4 kr,ku;uniform ivec3 tl;uniform float kk;uniform int mm;out vec3 q;
float al(highp sampler2D t,ivec2 p){ivec2 b=textureSize(t,0)-1;return texelFetch(t,clamp(p,ivec2(0),b),0).r;}
float bil(highp sampler2D t,vec2 u){vec2 p=u*vec2(textureSize(t,0))-.5,f=fract(p);ivec2 i=ivec2(floor(p));return mix(mix(al(t,i),al(t,i+ivec2(1,0)),f.x),mix(al(t,i+ivec2(0,1)),al(t,i+1),f.x),f.y);}
void main(){int w=mm+3;ivec2 g=ivec2(gl_VertexID%w,gl_VertexID/w)-1,c=clamp(g,ivec2(0),ivec2(mm));bool et=g!=c;ivec2 p=tl.xy+c*tl.z;p=min(p,textureSize(h,0)-1);
 vec2 u=(vec2(p)+.5)/vec2(textureSize(h,0)),x=kr.xy+u*kr.z;float y=al(h,p);
 if(ku.z>0.){vec2 d=min(u,1.-u);float e=smoothstep(.0,.10,min(d.x,d.y));y=mix(bil(hu,(x-ku.xy)/ku.z),y,e);}
 if(et)y-=kk;q=vec3(x.x,y,x.y);gl_Position=m*vec4(q,1.);}`,
yer:`in vec3 q;out vec4 o;uniform sampler2D c0,c1,c2,c3,dt;uniform vec4 k0,k1,k2,k3,ic;uniform float pu;${DGU}
float ag(vec2 u,float g){vec2 d=min(u,1.-u);return smoothstep(0.,g,min(d.x,d.y));}
void main(){vec2 w=q.xz;if(ic.z>0.){vec2 u=(w-ic.xy)/ic.z;if(u.x>.002&&u.y>.002&&u.x<.998&&u.y<.998)discard;}
 vec3 r=q-cp;float uz=length(r);r/=uz;
 vec3 c=texture(c0,(w-k0.xy)/k0.z).rgb;vec2 u=(w-k1.xy)/k1.z;float a=ag(u,.08);if(a>0.)c=mix(c,texture(c1,u).rgb,a);
 if(k2.z>0.){u=(w-k2.xy)/k2.z;a=ag(u,.06);if(a>0.)c=mix(c,texture(c2,u).rgb,a);}
 if(k3.z>0.){u=(w-k3.xy)/k3.z;a=ag(u,.06);if(a>0.)c=mix(c,texture(c3,u).rgb,a);
  /* yakında gerçek toprak dokusu: hava fotoğrafının rengini korur, ince ayrıntıyı ekler */
  float ay=uz*pu;float yk=1.-smoothstep(.05,.24,ay);if(yk>0.){vec3 d=texture(dt,w/7.3).rgb,e=texture(dt,mat2(.8,.6,-.6,.8)*w/2.1+.37).rgb;vec3 z=(d*.6+e*.4)*2.;float zl=dot(z,vec3(.3,.59,.11)),k=smoothstep(.70,.86,min(c.r,min(c.g,c.b)));z=mix(vec3(zl),z,.12);z=mix(mix(z,z*z,.45)*.97,vec3(1.+(zl-1.)*.16),k);c=mix(c,vec3(dot(c,vec3(.3,.59,.11))),.22*yk*(1.-k));c*=mix(vec3(1.),z,yk*.85);}}
 float l=dot(c,vec3(.3,.59,.11));c=mix(c,c*c*(3.-2.*c),.55);c*=mix(vec3(.94,.99,1.07),vec3(1.005,1.,.985),smoothstep(.10,.55,l));c=egri(c);
 float yg=mix(1.,.35,smoothstep(-200.,900.,q.y)),f=1.-exp(-pow(uz/13500.,1.12)*yg);c=mix(c,ufuk(r)*vec3(.93,.97,1.),f*.92);
 o=vec4(c,clamp(1.-log2(max(uz,1.))/14.,.004,1.));}`,
gok:`in vec2 v;out vec4 o;uniform vec3 cx,cy,cf;uniform vec2 fv;uniform sampler2D bu;uniform float bz;${DGU}
void main(){vec2 s=(v*2.-1.)*fv;vec3 r=normalize(cf+cx*s.x+cy*s.y);float y=r.y;vec3 g=mix(ufuk(r),vec3(.33,.60,.88),smoothstep(-.02,.60,y));g=mix(g,ufuk(r),exp(-max(y,0.)*9.)*.8);
 if(bz>0.){float az=atan(r.z,-r.x);vec2 u=vec2(.5-az/1.919862,1.-clamp(asin(y)/.9599311,0.,1.));vec3 b=texture(bu,u).rgb;g=mix(g,b,smoothstep(.0,.16,y)*bz);}
 o=vec4(g,0.);}`,
resV:`uniform mat4 m;uniform vec3 yr,sg;uniform vec4 bo;uniform float eg;out vec2 v;void main(){v=vec2(float(gl_VertexID&1),float(gl_VertexID>>1));vec2 p=vec2((v.x-.5)*bo.x,(v.y-bo.z)*bo.y);p=mat2(cos(eg),sin(eg),-sin(eg),cos(eg))*p;gl_Position=m*vec4(yr+sg*p.x+vec3(0.,1.,0.)*p.y,1.);}`,
res:`in vec2 v;out vec4 o;uniform sampler2D a;uniform vec4 kes;uniform float al;void main(){vec4 c=texture(a,vec2(mix(kes.x,kes.z,v.x),mix(kes.w,kes.y,v.y)));o=vec4(pow(c.rgb/max(c.a,.01),vec3(1.08))*c.a,c.a)*al;if(o.a<.004)discard;}`,
golV:`uniform mat4 m;uniform vec3 yr;uniform vec4 bo;out vec2 v;void main(){v=vec2(float(gl_VertexID&1),float(gl_VertexID>>1));vec2 p=(v-.5)*bo.xy;gl_Position=m*vec4(yr+vec3(p.x,bo.z*p.x+bo.w*p.y+.04,p.y),1.);}`,
gol:`in vec2 v;out vec4 o;uniform float al;void main(){float r=length(v*2.-1.);o=vec4(.05,.07,.10,1.)*smoothstep(1.,.15,r)*al;}`,
/* hız bulanıklığı (gidilen noktadan dışa), mercek koyulması */
son:`in vec2 v;out vec4 o;uniform sampler2D a;uniform vec2 od;uniform float bl,ka,en,kr;float h1(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*43758.5453);}
void main(){vec2 d=v-od;vec3 c=vec3(0.);if(bl>.002){float j=h1(gl_FragCoord.xy)-.5,al=max(texture(a,v).a,texture(a,v-d*.06).a*.9);float k=al<.002?0.:min(.42,bl/exp2((1.-al)*14.));if(k*length(d)>.0012){for(int i=0;i<14;i++){float t=(float(i)+.5+j)/14.;c+=texture(a,v-d*k*t).rgb;}c/=14.;}else c=texture(a,v).rgb;}else c=texture(a,v).rgb;
 c+=(c-texture(a,v+vec2(0.,.0015)).rgb)*kr;float vg=smoothstep(.35,1.15,length((v-.5)*vec2(en,1.)*1.5));c*=1.-ka*vg;o=vec4(c+(h1(gl_FragCoord.xy+3.)-.5)/255.,1.);}`
};
class Dag{
 constructor(c){this.c=c;this.g=GL.ac(c,{alpha:false,antialias:false});this.hz=0;this.sp={}}
 async yuk1(ad){return GL.yuk('kartal/'+ad+UZANTI_(ad))}
 async yukle(){if(this.hz||!this.g)return;const g=this.g;const Y=['h',...DKARE.map(k=>k[4]),'dt','gok','kes'],[hh,...P]=await Promise.all(Y.map(a=>this.yuk1(a)));this.kesR=P[6];
  this.p={};for(const k of['yer','res','gol'])this.p[k]=GL.prog(g,DF[k+'V'],DF[k]);this.p.gok=GL.prog(g,GL.tam,DF.gok);this.p.son=GL.prog(g,GL.tam,DF.son);this.va=g.createVertexArray();
  this.L=DKARE.map((k,i)=>{if(!k[3])return{k,yalniz:1,c:GL.doku(g,P[i],{mip:1})};const n=k[3],c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(hh,-512*i,0);const d=x.getImageData(0,0,n,n).data,H=new Float32Array(n*n);for(let j=0;j<n*n;j++)H[j]=1900+(d[j*4]*256+d[j*4+1])*.05-DYER;
   const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.R32F,n,n,0,g.RED,g.FLOAT,H);for(const q of[g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,q,g.NEAREST);for(const q of[g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,q,g.CLAMP_TO_EDGE);
   const s=64,B=Math.ceil(n/s),T=[];for(let b=0;b<B;b++)for(let a=0;a<B;a++){let lo=1e9,hi=-1e9;for(let y=b*s;y<=Math.min(n-1,(b+1)*s);y+=2)for(let z=a*s;z<=Math.min(n-1,(a+1)*s);z+=2){const h=H[y*n+z];if(h<lo)lo=h;if(h>hi)hi=h}T.push([a*s,b*s,lo,hi])}
   return{k,n,H,t,T,s,c:GL.doku(g,P[i],{mip:1})}});
  this.dt=GL.doku(g,P[4],{mip:1,tekrar:1});this.bu=GL.doku(g,P[5]);this.kt=GL.doku(g,P[6],{mip:1,alfa:1});
  this.ix={};for(const m of[64,32,16,8]){const w=m+3,I=[];for(let j=0;j<w-1;j++)for(let i=0;i<w-1;i++){const a=j*w+i;I.push(a,a+w,a+1,a+1,a+w,a+w+1)}const b=g.createBuffer();g.bindVertexArray(this.va);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,b);g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint32Array(I),g.STATIC_DRAW);this.ix[m]=[b,I.length]}
  this.hz=1}
 /* yerin yüksekliği */
 yer(x,z){for(let i=this.L.length-1;i>=0;i--){const l=this.L[i];if(l.yalniz)continue;const k=l.k,u=(x-k[0])/k[2]*l.n-.5,v=(z-k[1])/k[2]*l.n-.5,m=i?l.n*.1:0;if(u<m||v<m||u>=l.n-1-m||v>=l.n-1-m)continue;const a=u|0,b=v|0,f=u-a,h=v-b,H=l.H,n=l.n;return lerp(lerp(H[b*n+a],H[b*n+a+1],f),lerp(H[b*n+n+a],H[b*n+n+a+1],f),h)}return 0}
 boy(W,H,o){const g=this.g,w=Math.round(W*o),h=Math.round(H*o);if(this.c.width===w&&this.c.height===h&&this.fb)return;this.c.width=w;this.c.height=h;
  if(this.fb){g.deleteFramebuffer(this.fb);g.deleteFramebuffer(this.fc);g.deleteRenderbuffer(this.r1);g.deleteRenderbuffer(this.r2);g.deleteTexture(this.ft)}
  const s=Math.min(4,g.getParameter(g.MAX_SAMPLES));this.fb=g.createFramebuffer();this.r1=g.createRenderbuffer();this.r2=g.createRenderbuffer();g.bindFramebuffer(g.FRAMEBUFFER,this.fb);
  g.bindRenderbuffer(g.RENDERBUFFER,this.r1);g.renderbufferStorageMultisample(g.RENDERBUFFER,s,g.RGBA8,w,h);g.framebufferRenderbuffer(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.RENDERBUFFER,this.r1);
  g.bindRenderbuffer(g.RENDERBUFFER,this.r2);g.renderbufferStorageMultisample(g.RENDERBUFFER,s,g.DEPTH_COMPONENT24,w,h);g.framebufferRenderbuffer(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.RENDERBUFFER,this.r2);
  this.ft=GL.doku(g,null);g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,w,h,0,g.RGBA,g.UNSIGNED_BYTE,null);this.fc=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,this.fc);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,this.ft,0)}
 /* kamera: yer, bakılan nokta, yatış, dikey görüş açısı */
 kam(p,b,ya,fv){const f=DV.n(DV.e(b,p));let x=DV.n(DV.c(f,[0,1,0])),y=DV.c(x,f);const c=Math.cos(ya),s=Math.sin(ya),X=DV.t(x.map(q=>q*c),y,s),Y=DV.t(y.map(q=>q*c),x,-s),t=Math.tan(fv/2),e=this.c.width/this.c.height,n=this.yn||2,u=40000;
  const V=[X[0],Y[0],-f[0],0,X[1],Y[1],-f[1],0,X[2],Y[2],-f[2],0,-DV.d(X,p),-DV.d(Y,p),DV.d(f,p),1],A=1/(t*e),B=1/t,C=(u+n)/(n-u),D=2*u*n/(n-u),M=new Float32Array(16);
  for(let i=0;i<4;i++){M[i*4]=V[i*4]*A;M[i*4+1]=V[i*4+1]*B;M[i*4+2]=V[i*4+2]*C+V[i*4+3]*D;M[i*4+3]=-V[i*4+2]}this.M=M;this.K={p,f,X,Y,fv:[t*e,t]};return M}
 ekran(q){const M=this.M,w=M[3]*q[0]+M[7]*q[1]+M[11]*q[2]+M[15];return[(M[0]*q[0]+M[4]*q[1]+M[8]*q[2]+M[12])/w*.5+.5,.5-(M[1]*q[0]+M[5]*q[1]+M[9]*q[2]+M[13])/w*.5,w]}
 /* ekrandaki noktadan yere ışın */
 isin(u,v){const K=this.K,s=(u*2-1)*K.fv[0],t=(1-v*2)*K.fv[1],r=DV.n(K.f.map((f,i)=>f+K.X[i]*s+K.Y[i]*t));let a=0,d=5;for(let i=0;i<900;i++){const q=DV.t(K.p,r,d);if(q[1]<this.yer(q[0],q[2])){let l=a,h=d;for(let j=0;j<14;j++){const m=(l+h)/2,w=DV.t(K.p,r,m);w[1]<this.yer(w[0],w[2])?h=m:l=m}return DV.t(K.p,r,h)}a=d;d+=Math.max(2,d*.006)}return null}
 /* fotoğraftan kesilmiş canlılar: {p:ayak yeri, h:boy (m), k:[u0,v0,u1,v1,en/boy], ay:ayna, eg:eğim, al:saydamlık, gl:gölge} */
 resler(L){const g=this.g,K=this.K,sg=DV.n([K.X[0],0,K.X[2]]);g.enable(g.BLEND);g.blendFuncSeparate(g.ONE,g.ONE_MINUS_SRC_ALPHA,g.ZERO,g.ONE);g.depthMask(false);
  for(const r of L){const w=r.w||r.h*r.k[4],a=r.al??1;if(a<=0)continue;let P=this.p.gol,u=P.u;if(r.gl){g.useProgram(P.p);g.uniformMatrix4fv(u.m,false,this.M);const y=this.yer(r.p[0],r.p[2]);g.uniform3f(u.yr,r.p[0]-(r.k?w*.12:0),y+.02,r.p[2]);g.uniform4f(u.bo,r.k?w*1.25:w,r.k?r.h*.55:r.h,(this.yer(r.p[0]+.6,r.p[2])-this.yer(r.p[0]-.6,r.p[2]))/1.2,(this.yer(r.p[0],r.p[2]+.6)-this.yer(r.p[0],r.p[2]-.6))/1.2);g.uniform1f(u.al,r.gl*a);g.drawArrays(g.TRIANGLE_STRIP,0,4)}
   if(!r.k)continue;P=this.p.res;u=P.u;g.useProgram(P.p);g.uniformMatrix4fv(u.m,false,this.M);g.uniform3fv(u.yr,r.p);g.uniform3fv(u.sg,sg);g.uniform4f(u.bo,w,r.h,r.ayak||0,0);g.uniform1f(u.eg,r.eg||0);const k=r.k;g.uniform4f(u.kes,r.ay?k[2]:k[0],k[1],r.ay?k[0]:k[2],k[3]);g.uniform1f(u.al,a);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.kt);g.uniform1i(u.a,0);g.drawArrays(g.TRIANGLE_STRIP,0,4)}
  g.depthMask(true);g.disable(g.BLEND)}
 ciz(o){const g=this.g,K=this.K,w=this.c.width,h=this.c.height;if(!this.hz||g.isContextLost())return;g.bindFramebuffer(g.FRAMEBUFFER,this.fb);g.viewport(0,0,w,h);g.disable(g.BLEND);g.disable(g.CULL_FACE);g.depthMask(true);g.clear(g.DEPTH_BUFFER_BIT);g.bindVertexArray(this.va);
  const dk=(i,t,u)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t);u&&g.uniform1i(u,i)};
  let P=this.p.gok,u=P.u;g.useProgram(P.p);g.disable(g.DEPTH_TEST);g.uniform3fv(u.cx,K.X);g.uniform3fv(u.cy,K.Y);g.uniform3fv(u.cf,K.f);g.uniform2fv(u.fv,K.fv);u.bz&&g.uniform1f(u.bz,this.bu?1:0);this.bu&&dk(0,this.bu,u.bu);u.cp&&g.uniform3fv(u.cp,K.p);g.drawArrays(g.TRIANGLES,0,3);
  P=this.p.yer;u=P.u;g.useProgram(P.p);g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL);g.uniformMatrix4fv(u.m,false,this.M);g.uniform3fv(u.cp,K.p);g.uniform1f(u.pu,2*K.fv[1]/h);
  for(let i=0;i<4;i++){const l=this.L[i];g.uniform4fv(u['k'+i],l?[l.k[0],l.k[1],l.k[2],0]:[0,0,0,0]);dk(i,(l||this.L[0]).c,u['c'+i])}dk(4,this.dt||this.L[0].c,u.dt);
  const M=this.M,al=[0,1,2,3].map(r=>[M[r],M[4+r],M[8+r],M[12+r]]),D=[];for(let i=0;i<3;i++)for(const s of[1,-1])if(i<2||s>0)D.push(al[3].map((q,j)=>q+s*al[i][j]));let say=0;
  this.L.forEach((l,i)=>{if(l.yalniz)return;const k=l.k,r=k[2]/l.n,U=this.L[i-1],I=this.L[i+1]&&!this.L[i+1].yalniz&&this.L[i+1];dk(5,l.t,u.h);dk(6,U?U.t:l.t,u.hu);g.uniform4fv(u.kr,[k[0],k[1],k[2],0]);g.uniform4fv(u.ku,U?[U.k[0],U.k[1],U.k[2],0]:[0,0,0,0]);g.uniform4fv(u.ic,I?[I.k[0],I.k[1],I.k[2],0]:[0,0,0,0]);
   for(const[a,b,lo,hi]of l.T){const x0=k[0]+a*r,x1=x0+l.s*r,z0=k[1]+b*r,z1=z0+l.s*r;if(I&&x0>I.k[0]+I.k[2]*.003&&z0>I.k[1]+I.k[2]*.003&&x1<I.k[0]+I.k[2]*.997&&z1<I.k[1]+I.k[2]*.997)continue;
    if(D.some(d=>d[0]*(d[0]>0?x1:x0)+d[1]*(d[1]>0?hi:lo-60)+d[2]*(d[2]>0?z1:z0)+d[3]<0))continue;
    const dx=Math.max(x0-K.p[0],K.p[0]-x1,0),dy=Math.max(lo-K.p[1],K.p[1]-hi,0),dz=Math.max(z0-K.p[2],K.p[2]-z1,0),uz=Math.hypot(dx,dy,dz),px=r/Math.max(uz,1)/(2*K.fv[1])*(h/(this.or||1));
    const s=px>1.3?1:px>.6?2:px>.28?4:8,m=l.s/s,ix=this.ix[m];if(!ix)continue;g.uniform3i(u.tl,a,b,s);g.uniform1i(u.mm,m);g.uniform1f(u.kk,r*s*.7+1);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,ix[0]);g.drawElements(g.TRIANGLES,ix[1],g.UNSIGNED_INT,0);say+=ix[1]/3}});this.say=say;
  if(o.res)this.resler(o.res);
  g.bindFramebuffer(g.READ_FRAMEBUFFER,this.fb);g.bindFramebuffer(g.DRAW_FRAMEBUFFER,this.fc);g.blitFramebuffer(0,0,w,h,0,0,w,h,g.COLOR_BUFFER_BIT,g.NEAREST);g.bindFramebuffer(g.FRAMEBUFFER,null);
  P=this.p.son;u=P.u;g.useProgram(P.p);g.disable(g.DEPTH_TEST);g.disable(g.BLEND);dk(0,this.ft,u.a);const od=o.od||[.5,.5];g.uniform2f(u.od,od[0],1-od[1]);g.uniform1f(u.bl,o.bl||0);g.uniform1f(u.ka,o.ka??.12);g.uniform1f(u.en,w/h);u.kr&&g.uniform1f(u.kr,o.kr||0);g.drawArrays(g.TRIANGLES,0,3)}
}
/* ---- kartalın yolu: gerçek hızla (m/sn) hesaplanır, KAT kat hızlı oynatılır */
const KAT=3,BAS=[1384,800,64],YOLN=[BAS,[960,690,38],[330,62,16],[4.6,1.7,.8]];
const Yol=(()=>{const n=600,P=[],bz=t=>{const u=1-t;return[0,1,2].map(i=>u*u*u*YOLN[0][i]+3*u*u*t*YOLN[1][i]+3*u*t*t*YOLN[2][i]+t*t*t*YOLN[3][i])};let s=0,o=null;for(let i=0;i<=n;i++){const p=bz(i/n);if(o)s+=Math.hypot(p[0]-o[0],p[1]-o[1],p[2]-o[2]);P.push([...p,s]);o=p}
  const nok=m=>{m=kis(m,0,s);let a=0,b=n;while(b-a>1){const c=(a+b)>>1;P[c][3]>m?b=c:a=c}const f=(m-P[a][3])/(P[b][3]-P[a][3]||1);return[0,1,2].map(i=>lerp(P[a][i],P[b][i],f))};
  /* hız eğrisi: süzülürken 50 km/sa, kanat kapanınca hızlanır, 240'ta kalır */
  const T=[];let v=14,m=0,t=0;const dt=1/60;while(m<s&&t<60){T.push([t,m,v]);const iv=7.6*yum(.3,2.2,t)*(1-Math.pow(v/67.2,6));v=Math.min(67,v+Math.max(0,iv)*dt);m+=v*dt;t+=dt}T.push([t,s,v]);
  const an=q=>{const i=kis(q/dt,0,T.length-1),a=i|0,b=Math.min(T.length-1,a+1),f=i-a;return[lerp(T[a][1],T[b][1],f),lerp(T[a][2],T[b][2],f)]};
  /* son metrelerde görüntü gerçek hıza iner */
  const Z=[];let q=0,z=0;while(q<t){const k=lerp(KAT,.42,yum(t-1.7,t-.35,q));Z.push([q,k]);q+=k/120;z+=1/120}const zam=x=>{const i=kis(x*120,0,Z.length-1),a=i|0,b=Math.min(Z.length-1,a+1);return[lerp(Z[a][0],Z[b][0],i-a),Z[a][1]]};
  return{uz:s,sure:z,nok,an,zam}})();
/* z: ekrandaki saniye. dönüş: kamera yeri, bakış, yatış, görüş açısı, bulanıklık, hız */
const dalKam=z=>{const[q0,kt]=Yol.zam(z),[m,v]=Yol.an(q0),p=Yol.nok(m),q=Yol.nok(m+Math.max(6,v*.9)),k=kis(z/Yol.sure),yn=DV.n(DV.e(q,p)),hd=DV.n(DV.e([0,.6,0],p)),w=yum(.0,.25,k)*(1-.55*yum(.55,.98,k));
  const b=DV.t(p,DV.n(DV.t(DV.l(hd,yn,w*.55),[0,1,0],.20*(1-yum(.02,.34,k))+.10*yum(.78,1,k))),100),h=(v-14)/53,ti=z*9.3;
  const ya=.30*Math.sin(kis((z-.25)/1.9)*Math.PI)*(1-k)+.05*Math.sin(z*1.9)*h;
  const s=h*h*.9;p[1]+=Math.sin(ti*2.1)*.02*s;b[1]+=(Math.sin(ti*2.9)*.22+Math.sin(ti*5.3+1)*.12)*s;b[2]+=(Math.sin(ti*3.7+2)*.18)*s;
  return{p,b,ya,fv:lerp(60,74,yum(.1,.75,k))*Math.PI/180,bl:v*kt*.085*h*(1-.7*yum(.972,.996,k)),yo:DV.t(p,yn,400),v:v*3.6,k}};
