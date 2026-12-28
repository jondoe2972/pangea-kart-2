/* Isin: Schwarzschild çevresinde ışığı adım adım izler (diskli sahne). Mercek: bir resmi kara deliğin çevresinde büker. */
'use strict';
const TVS='out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}';
class Isin{
  constructor(c){this.c=c;this.eg=.16;this.olc=1;this.yuk=0;this.ms=16}
  async kur(){const g=this.g=GL.ac(this.c,{alpha:false,preserveDrawingBuffer:true});if(!g)return;const T=await GL.yuk('karadelik/gok.avif');this.d=GL.doku(g,T,{mip:1,tekrar:1});this.va=g.createVertexArray();
    this.p=GL.prog(g,TVS,`in vec2 v;uniform sampler2D a;uniform vec2 en;uniform float t,eg,uz,yk;out vec4 o;
float h(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*43758.5453);}float gu(vec2 q,float P){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);float x0=mod(i.y,P),x1=mod(i.y+1.,P);return mix(mix(h(vec2(i.x,x0)),h(vec2(i.x+1.,x0)),f.x),mix(h(vec2(i.x,x1)),h(vec2(i.x+1.,x1)),f.x),f.y);}
float iz(float r,float an,float z){float w=an-z*3.2/pow(r,1.5);w=fract(w/6.28318);return .55*gu(vec2(r*5.,w*18.),18.)+.45*gu(vec2(r*13.+9.,w*40.),40.);}
vec3 gok(vec3 d){vec2 u=vec2(atan(d.z,d.x)/6.28318+.5,.5-asin(clamp(d.y,-1.,1.))/3.14159);vec3 c=textureLod(a,u,0.).rgb;return pow(c,vec3(1.55))*3.4;}
vec4 disk(vec3 p,vec3 d){float r=length(p.xz);if(r<2.7||r>9.6)return vec4(0.);float an=atan(p.z,p.x),T=14.,f0=fract(t/T),f1=fract(f0+.5),w=abs(f0*2.-1.);float n=mix(iz(r,an,f0*T),iz(r,an+2.,f1*T),w);
 float yo=smoothstep(2.7,3.3,r)*smoothstep(9.6,5.2,r);float I=pow(3.2/r,2.1)*(.35+1.5*n*n)*yo;vec3 y=normalize(vec3(-p.z,0.,p.x));float b=sqrt(.5/(r-1.));float D=1./(1.+b*dot(d,y));D=pow(D,3.);
 float s=clamp(I*D*1.5,0.,4.);vec3 c=mix(vec3(1.,.30,.06),vec3(1.,.72,.38),smoothstep(.1,.9,s));c=mix(c,vec3(1.,.95,.88),smoothstep(.8,2.6,s));return vec4(c*s*2.1,clamp(yo*(.35+n*.9),0.,.96));}
void main(){vec2 q=(v-vec2(.5,yk))*vec2(en.x/en.y,1.)*2.;q.y=-q.y;float ce=cos(eg),se=sin(eg);vec3 ro=vec3(0.,se,-ce)*uz,F=normalize(-ro),X=normalize(cross(vec3(0,1,0),F)),Y=cross(F,X);
 float ro_=.18;q=mat2(cos(ro_),-sin(ro_),sin(ro_),cos(ro_))*q;vec3 d=normalize(F*1.55+X*q.x+Y*q.y),p=ro;vec3 L=cross(p,d);float h2=dot(L,L);vec3 c=vec3(0.);float al=1.;float bitti=0.;
 /* uzakken doğruca yaklaş */float tt=max(0.,-dot(p,d)-13.);p+=d*tt;
 for(int i=0;i<110;i++){float r2=dot(p,p),r=sqrt(r2);if(r<1.02){bitti=1.;break;}if(r>15.&&dot(p,d)>0.)break;float s=clamp((r-.9)*.16,.03,.9);vec3 k=-1.5*h2*p/(r2*r2*r);vec3 d2=d+k*s;vec3 n=p+d2*s;
  if(p.y*n.y<0.){float m=p.y/(p.y-n.y);vec4 D=disk(mix(p,n,m),normalize(d2));c+=al*D.a*D.rgb;al*=1.-D.a;if(al<.03)break;}p=n;d=d2;}
 if(bitti<.5&&al>.03){float cs=cos(t*.012),sn=sin(t*.012);vec3 e=normalize(d);e.xz=mat2(cs,-sn,sn,cs)*e.xz;c+=al*gok(e.xzy*vec3(1.,1.,1.));}
 c=1.-exp(-c*1.05);o=vec4(c,1.);}`);this.iyi=1}
  boyut(M){tuval(this.c,M,1.25*this.olc)}
  ciz(t,M,yk=.40){const g=this.g;if(!this.iyi||g.isContextLost())return;const s=performance.now();if(this.sn){const f=s-this.sn;if(f<400){this.ms+=(f-this.ms)*.08;if(this.ms>30&&this.olc>.5&&(this.yuk+=1)>25){this.olc*=.8;this.yuk=0;this.boyut(M)}}}this.sn=s;const W=this.c.width,H=this.c.height,u=this.p.u;g.viewport(0,0,W,H);g.useProgram(this.p.p);g.bindVertexArray(this.va);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.d);g.uniform1i(u.a,0);g.uniform2f(u.en,W,H);g.uniform1f(u.t,t);g.uniform1f(u.eg,this.eg);g.uniform1f(u.uz,kis(15*H/W*.92,19,44));g.uniform1f(u.yk,yk);g.drawArrays(g.TRIANGLES,0,3)}
}
class Mercek{
  constructor(c){Object.assign(this,{c,x:.5,y:.45,e:.2,hx:.5,hy:.45,par:0})}
  kur(){const g=this.g=GL.ac(this.c,{alpha:false,preserveDrawingBuffer:true});if(!g)return;this.va=g.createVertexArray();this.p=GL.prog(g,TVS,`in vec2 v;uniform sampler2D a;uniform vec2 en,k,cv;uniform float e,t,par;out vec4 o;
void main(){float A=en.y/en.x;vec2 d=(v-k)*vec2(1.,A);float r=length(d)+1e-5;vec2 s=k*vec2(1.,A)+d*(1.-e*e/(r*r));s/=vec2(1.,A);vec2 m=abs(fract(s*.5+.5)*2.-1.);m=1.-abs(fract(s*.5)*2.-1.);vec2 u=(m-.5)*cv+.5;float mg=clamp(1./abs(1.-pow(e/r,4.)),.6,1.5);
 vec3 c=textureGrad(a,u,dFdx(v)*cv*2.,dFdy(v)*cv*2.).rgb;float ya=smoothstep(2.6*e,e,r);c*=mix(1.,.75+.25*mg,ya);float R=e*.52;float ha=exp(-pow((r-R*1.09)/(e*.030),2.));float an=atan(d.y,d.x);c*=smoothstep(R,R*1.13,r);c+=vec3(1.,.80,.52)*ha*(1.0+.45*sin(an+t*.9))*.95;
 c+=vec3(.55,.8,1.)*par*exp(-pow((r-e)/(e*.10),2.));o=vec4(c,1.);}`);this.iyi=1}
  resim(im,w,h){const g=this.g;if(!g)return;if(this.d)g.deleteTexture(this.d);this.iw=w||im.width;this.ih=h||im.height;this.d=GL.doku(g,im,{mip:1})}
  boyut(M){tuval(this.c,M,2)}
  ciz(t,dt){const g=this.g;if(!this.iyi||!this.d||g.isContextLost())return;const k=1-Math.exp(-dt*9);this.x+=(this.hx-this.x)*k;this.y+=(this.hy-this.y)*k;const W=this.c.width,H=this.c.height,u=this.p.u,o=this.iw/this.ih,q=W/H;g.viewport(0,0,W,H);g.useProgram(this.p.p);g.bindVertexArray(this.va);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.d);g.uniform1i(u.a,0);g.uniform2f(u.en,W,H);g.uniform2f(u.k,this.x,this.y);g.uniform2f(u.cv,Math.min(1,q/o),Math.min(1,o/q));g.uniform1f(u.e,this.e);g.uniform1f(u.t,t);g.uniform1f(u.par,this.par);g.drawArrays(g.TRIANGLES,0,3)}
}
