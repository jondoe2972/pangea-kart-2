'use strict';
/* Van Gölü'ne akan dere: gerçek bir dere fotoğrafı. Kayalar yerinde durur, su akış haritasıyla akar.
   Ölçü birimi sahne pikselidir (1540 x 1536). Balıklar gerçek inci kefali fotoğrafından gelir. */
const Sel=(()=>{const W=1540,H=1536;
const SU=`uniform sampler2D foto,arka,akis;uniform float t;const vec2 B=vec2(${W}.,${H}.);
float h1(vec2 q){q=fract(q*vec2(.1031,.1030));q+=dot(q,q.yx+33.33);return fract((q.x+q.y)*q.x*91.7);}
float gur(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
vec3 ust(vec2 p,vec2 q,float w,inout float s){float m=texture(akis,q/B).b;w*=m;s+=w;return max(texture(foto,q/B).rgb-texture(arka,q/B).rgb*.97,0.)*w;}
vec3 su(vec2 p){vec3 f0=texture(foto,p/B).rgb;vec4 f=texture(akis,p/B);if(f.b<.02)return f0;
 vec2 d=(f.rg-.502)*2.;float hz=min(length(d),1.15);vec2 yn=d/max(length(d),.02),yk=vec2(-yn.y,yn.x);
 const float P=.44;float L=hz*mix(120.,150.,hz);
 vec3 a=vec3(0);float s=1e-4,n0=gur(p*.006)*.62;
 for(int i=0;i<2;i++){float x=t/P+n0+float(i)*.5,k=floor(x),r=x-k,w=1.-abs(2.*r-1.);w=w*w*(3.-2.*w);
  vec2 j=(vec2(h1(vec2(k,float(i)+3.)),h1(vec2(k+17.,float(i)+9.)))-.5)*smoothstep(.15,.7,hz);
  vec2 q=p-yn*(r-.5)*L+vec2(j.x*22.,j.y*70.);
  float pr=.84+.34*gur(q*vec2(.06,.022)+vec2(k*7.3,k*3.1));
  a+=ust(p,q,w,s)*pr;}
 vec3 z=texture(arka,p/B).rgb,g=a/s;vec3 or=max(textureLod(foto,p/B,4.).rgb-z,0.);
 g=or+(g-or)*1.12;vec3 l2=textureLod(foto,p/B,2.).rgb;float par0=smoothstep(.68,.90,dot(l2,vec3(.33)))*smoothstep(.50,.74,dot(textureLod(foto,p/B,4.).rgb,vec3(.33)));g=max(g,(l2-z)*.95*par0);
 return mix(f0,max(z+g,0.),smoothstep(.02,.5,f.b)*smoothstep(.03,.22,s));}`;
const KAM='uniform vec4 kam;vec4 ek(vec2 p){vec2 q=(p-kam.xy)/kam.zw*2.;return vec4(q.x,-q.y,0.,1.);}';
/* balık: fotoğraf, omurga boyunca bükülen bir şeride giydirilir. s=0 baş, 1 kuyruk */
const BV=`${KAM}uniform vec2 m;uniform float boy,oran,aci,yon,A,fi,D,psi;out vec2 u;out vec2 p;out float te;out vec2 yk;
void main(){int i=gl_VertexID>>1;float v=float(gl_VertexID&1);const float N=44.;vec2 q=vec2(0),o=vec2(0);float z=0.,be=0.,th=0.;
 for(int k=0;k<=44;k++){float s=(float(k)+.5)/N;th=psi+A*(.10+.90*s*s)*sin(fi-s*3.3);be=D*(s-.42);
  if(k==18)o=q;if(k<i)q-=vec2(cos(be),sin(be))*cos(th)/N;if(k==i)break;}
 float s=float(i)/N;th=psi+A*(.10+.90*s*s)*sin(fi-s*3.3);be=D*(s-.42);vec2 o2=vec2(0);for(int k=0;k<18;k++){float r=(float(k)+.5)/N;o2-=vec2(cos(D*(r-.42)),sin(D*(r-.42)))*cos(psi+A*(.10+.90*r*r)*sin(fi-r*3.3))/N;}
 vec2 l=q-o2+vec2(-sin(be),cos(be))*(v-.5)*oran;float c=cos(aci),d=sin(aci);l=mat2(c,d,-d,c)*l;yk=vec2(-sin(be+aci),cos(be+aci));l.x*=yon;yk.x*=yon;p=m+l*boy;u=vec2(1.-s,v);te=th;gl_Position=ek(p);}`;
const BF=`in vec2 u;in vec2 p;in float te;in vec2 yk;out vec4 o;uniform sampler2D bal;uniform float sy,gor,par,al,zz,ust1;${SU}
void main(){float gk=1.;float dal=gur(p*vec2(.045,.09)+vec2(t*3.,0))-.5;float d=p.y-sy+dal*16.;float alt=max(smoothstep(-2.,7.,d),gor>0.?1.:0.);if(gor<=0.)gk=exp(-max(d,0.)/34.);
 vec2 w=u+vec2(gur(p*.05+t*2.6)-.5,gur(p*.05+9.+t*2.6)-.5)*alt*vec2(.030,.085);vec4 b=texture(bal,w);if(b.a<.01)discard;vec3 c=b.rgb/max(b.a,.01);
 float y=clamp((w.y-.5)*2.5,-1.,1.);vec3 n=normalize(vec3(sin(te)*.9,0,cos(te))*sqrt(1.-y*y*.86)+vec3(yk*y*.93,0.));
 float l=dot(c,vec3(.3,.55,.15)),gok=.5-.5*n.y;c=pow(c,vec3(.88))*vec3(.98,1.,1.05);c*=.80+.66*gok;
 vec3 h=normalize(vec3(-.18,-.52,.83));float sp=pow(max(dot(n,h),0.),14.),pul=smoothstep(.16,.62,l);
 c+=vec3(.98,1.,1.03)*sp*pul*(.42+par*.9);c+=vec3(1.,.985,.95)*pow(max(dot(n,h),0.),70.)*pul*.55;
 if(alt>0.){vec3 s=su(p);float k=smoothstep(.40,.78,dot(s,vec3(.33)));float g=mix(.74,.30,k)*(gor>0.?gor:gk);vec3 f=mix(c*vec3(.60,.70,.62),c,par*.8);f=f*(.75+.5*dal+.25)+par*pul*vec3(.30,.33,.34);
  c=mix(c,mix(s,f,clamp(g+par*.34*(1.-k*.4),0.,.95)),alt);}
 float a=b.a*al*mix(1.,smoothstep(.12,.55,texture(akis,p/B).b),alt);o=vec4(c*a,a);}`;
/* damla, köpük parçası, gölge */
const PV=`${KAM}layout(location=0)in vec4 a;layout(location=1)in vec4 b;out vec2 q;out vec2 p;flat out vec4 e;out vec2 dn;
void main(){vec2 k=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;q=k*1.15;float h=length(a.zw);vec2 y=h>1.?a.zw/h:vec2(1,0);float uz=b.y<.5?1.+min(h*.0016,2.4):1.+min(h*.0030,1.3);vec2 l=k*1.15*b.x*vec2(uz,b.y>1.5?.34:1.);
 if(b.y>1.5)y=vec2(1,0);vec2 r=vec2(l.x*y.x-l.y*y.y,l.x*y.y+l.y*y.x);dn=y;p=a.xy+r;e=b;gl_Position=ek(p);}`;
const PF=`in vec2 q;in vec2 p;flat in vec4 e;in vec2 dn;out vec4 o;uniform sampler2D foto;uniform vec2 kay;const vec2 B=vec2(${W}.,${H}.);
float h1(vec2 q){q=fract(q*vec2(.1031,.1030));q+=dot(q,q.yx+33.33);return fract((q.x+q.y)*q.x*91.7);}
float gur(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
void main(){float d=length(q);if(e.y>1.5){float a=e.z*pow(max(0.,1.-d),1.6);o=vec4(vec3(.02,.03,.03)*a,a);return;}
 if(e.y>.5){vec2 g=q*vec2(2.1,3.8)*(.7+e.x*.022)+e.w*31.;g+=gur(g*1.1)*1.3;float n=gur(g*1.1)*.36+gur(g*2.9)*.34+gur(g*7.3)*.30;float m=smoothstep(.45,.67,n+(.50-d)*.55-(1.-e.z)*.30);if(m<.01)discard;
  vec3 c=texture(foto,(kay+vec2(cos(e.w*40.),sin(e.w*55.))*34.+q*e.x*.8)/B).rgb;c=mix(c,vec3(.93,.95,.95),.35)*(.80+.26*smoothstep(.5,-.7,q.y)+.10*n);float a=m*min(.86,e.z*1.25);o=vec4(c*a,a);return;}
 float bi=1.03-gur(vec2(atan(q.y,q.x)*1.1+e.w*20.,e.w*7.))*.22;d/=bi;if(d>1.)discard;vec2 qq=vec2(q.x*dn.x-q.y*dn.y,q.x*dn.y+q.y*dn.x);
 vec3 r=textureLod(foto,(p-qq*(e.x*9.+22.))/B,3.).rgb;float ke=smoothstep(.45,1.,d);vec3 c=r*(1.05-.40*ke)+vec3(.84,.90,.94)*(.20+.55*smoothstep(.1,-.95,qq.y)*ke+.30*smoothstep(.35,.95,qq.y)*(1.-ke));
 float s=smoothstep(.34,.08,length(qq-vec2(-.34,-.42)));c+=s*.85;float a=smoothstep(1.,.80,d)*e.z*(.72+.28*max(ke,s));o=vec4(c*a,a);}`;
class S{constructor(c){this.c=c;this.g=GL.ac(c);this.t=0;this.k={x:770,y:768,h:1536};this.bl=[];this.pr=[];this.go=[];this.su=0}
 async yukle(){const g=this.g,A='vangolu/';const[f,a,k,b]=await Promise.all(['sahne','arka','akis','balik'].map(n=>GL.yuk(A+n+'.webp')));
  this.T=[GL.doku(g,f,{mip:1}),GL.doku(g,a),GL.doku(g,k),GL.doku(g,b,{mip:1,alfa:1})];this.oran=b.naturalHeight/b.naturalWidth;this.va=g.createVertexArray();
  this.P=GL.prog(g,'out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}',`in vec2 v;out vec4 o;uniform vec4 kam;${SU}
   void main(){vec2 p=kam.xy+(v-.5)*kam.zw;o=vec4(su(p),1.);}`);
  this.Q=GL.prog(g,BV,BF);this.R=GL.prog(g,PV,PF);this.D=new Float32Array(900*8);this.pv=g.createVertexArray();g.bindVertexArray(this.pv);this.pb=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,this.pb);g.bufferData(g.ARRAY_BUFFER,this.D.byteLength,g.DYNAMIC_DRAW);
  for(let i=0;i<2;i++){g.enableVertexAttribArray(i);g.vertexAttribPointer(i,4,g.FLOAT,false,32,i*16);g.vertexAttribDivisor(i,1)}g.bindVertexArray(null);this.hazir=true}
 /* damla ve köpük: L=[x,y,hx,hy,r,tip,ömür,tohum,yaş] */
 parca(L){const g=this.g,u=this.R.u,n=Math.min(L.length,900);if(!n)return;for(let i=0;i<n;i++){const q=L[i],y=q[8]/q[6],al=q[5]===2?q[9]:q[5]===1?Math.min(1,y*9)*(1-y):Math.min(1,(1-y)*5);this.D.set([q[0],q[1],q[2],q[3],q[4]*(q[5]===1?.6+y*.7:1),q[5],al,q[7]],i*8)}
  g.useProgram(this.R.p);g.bindVertexArray(this.pv);g.bindBuffer(g.ARRAY_BUFFER,this.pb);g.bufferSubData(g.ARRAY_BUFFER,0,this.D,0,n*8);g.uniform4fv(u.kam,this.kv);g.uniform1i(u.foto,0);g.uniform2f(u.kay,1150,1130);g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,n)}
 ciz(){const g=this.g,c=this.c,k=this.k,en=c.width/c.height;if(!this.hazir)return;g.viewport(0,0,c.width,c.height);g.bindVertexArray(this.va);g.disable(g.BLEND);g.useProgram(this.P.p);let u=this.P.u;this.kv=[k.x,k.y,k.h*en,k.h];
  this.T.forEach((t,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t)});const dk=u=>{g.uniform1i(u.foto,0);g.uniform1i(u.arka,1);g.uniform1i(u.akis,2);g.uniform1f(u.t,this.su);g.uniform4fv(u.kam,this.kv)};
  dk(u);g.drawArrays(g.TRIANGLES,0,3);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);this.parca(this.go);
  if(this.bl.length){g.useProgram(this.Q.p);g.bindVertexArray(this.va);u=this.Q.u;dk(u);g.uniform1i(u.bal,3);g.uniform1f(u.oran,this.oran);
   for(const b of this.bl){g.uniform2f(u.m,b.x,b.y);for(const n of['boy','aci','yon','A','fi','D','psi','sy','gor','par','al'])g.uniform1f(u[n],b[n]??(n==='al'?1:n==='sy'?1e5:0));g.drawArrays(g.TRIANGLE_STRIP,0,90)}}
  this.parca(this.pr)}}
return{S,W,H}})();
