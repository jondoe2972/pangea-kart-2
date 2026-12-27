/* su.js: filin derisinde akan su. Çatlak ağı fotoğrafın koyuluğundan çıkarıldı; su bu ağı doldurur, taşınca aşağı süzülür, üstü kuruyunca çatlakta kalır. */
'use strict';
const SUF={
/* akış: r su, g ıslaklık, b çatlaktaki su yaşı */
ak:`in vec2 v;out vec4 o;uniform sampler2D s,d;uniform vec2 px,uo,us;
float der(vec2 q){return texture(d,uo+q*us).r;}
void main(){float D=der(v),f=texture(s,v).r;vec4 F=vec4(0.);float z=f-D*1.5,yc=max(0.,f-D*.95-.045);
 for(int i=0;i<4;i++){vec2 e=i==0?vec2(-1,0):i==1?vec2(1,0):i==2?vec2(0,-1):vec2(0,1);vec2 q=v+e*px;if(q.x<0.||q.x>1.||q.y<0.)continue;float Dn=der(q),fn=q.y>1.?0.:texture(s,q).r;
  float eg=i==3?.62:i==2?-.62:0.;float dz=z-(fn-Dn*1.5)+eg;if(i==3)dz-=.88*(f-fn);
  float ser=max(0.,dz)*min(f,1.15*yc+.12*min(D,Dn)*f);/* serbest su: eğim ve taşma */
  float kl=min(D,Dn);float ky=(kl+.02)*max(0.,min(f/(D+.10),1.6)-min(fn/(Dn+.10),1.6))*.075;/* kılcal: çatlak boyunca */
  F[i]=min(ser*.8,i==3?.36*f:max(0.,dz)*.045)+ky+.022*max(0.,f-fn)*smoothstep(.2,.6,.5*(f+fn)-.25*(D+Dn));}
 float T=F.x+F.y+F.z+F.w,mk=f*.72;if(T>mk)F*=mk/max(T,1e-6);o=F;}`,
gun:`in vec2 v;out vec4 o;uniform sampler2D s,d,a;uniform vec2 px,uo,us;uniform vec4 b0,b1;uniform float dt,t,en;
float h1(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*43758.5);}
void main(){vec4 S=texture(s,v);vec4 F=texture(a,v);float f=S.r-(F.x+F.y+F.z+F.w);
 if(v.x>px.x)f+=texture(a,v-vec2(px.x,0.)).y;if(v.x<1.-px.x)f+=texture(a,v+vec2(px.x,0.)).x;if(v.y>px.y)f+=texture(a,v-vec2(0.,px.y)).w;if(v.y<1.-px.y)f+=texture(a,v+vec2(0.,px.y)).z;
 float D=texture(d,uo+v*us).r;
 if(b0.w>0.){vec2 A=vec2(1.,en),p=v*A,q0=b0.xy*A,q1=b1.xy*A,k=q1-q0;float L=dot(k,k),h=L>1e-9?clamp(dot(p-q0,k)/L,0.,1.):0.;float r=length(p-q0-k*h)/b0.z;float n=.55+.9*h1(floor(v/px*.5)+floor(t*24.));f+=b0.w*dt*exp(-r*r*2.2)*n;}
 f=max(0.,min(f,2.2)-dt*(.030*(1.-smoothstep(.02,.45,D))+.0075));
 float w=smoothstep(.004,.05,f);float kom=0.;for(int i=0;i<4;i++){vec2 e=i==0?vec2(-1.5,0):i==1?vec2(1.5,0):i==2?vec2(0,-1.5):vec2(0,1.5);kom+=texture(s,v+e*px).g;}
 float m=max(S.g,w*smoothstep(.02,.10,f+D*.06));m=mix(m,kom*.25,.012+.05*D);m=max(m,w);m-=dt*mix(.15,.028,smoothstep(.12,.5,D))*mix(1.25,.75,h1(floor(v/px)));o=vec4(f,clamp(m,0.,1.),0.,1.);}`,
ciz:`in vec2 v;out vec4 o;uniform sampler2D s,d,c;uniform vec2 px,uo,us,ip;uniform float t,ug;
float gr(vec3 q){return dot(q,vec3(.3,.59,.11));}
float ku(vec2 q){return 1.-texture(d,q).r;}
void main(){vec2 q=vec2(v.x,1.-v.y),u=uo+q*us;
 vec4 S=(texture(s,q)*2.+texture(s,q+px*vec2(.7,.4))+texture(s,q-px*vec2(.7,.4))+texture(s,q+px*vec2(-.4,.7))+texture(s,q-px*vec2(-.4,.7)))/6.;
 float D=texture(d,u).r,f=S.r,m=max(smoothstep(.12+.30*(1.-D),.80,S.g+.18*D*S.g),smoothstep(.008,.07,f)*smoothstep(.10,.34,D));float Dk=textureLod(d,u,2.5).r;
 float yz=f-Dk*1.0;/* su yüzünün düzeyi (0: derinin üstü) */float de=yz+D*1.0;float al=smoothstep(.015,.11,de)*smoothstep(.006,.03,f);
 vec2 e=px*1.7;float fx=texture(s,q+vec2(e.x,0.)).r-texture(s,q-vec2(e.x,0.)).r,fy=texture(s,q+vec2(0.,e.y)).r-texture(s,q-vec2(0.,e.y)).r;
 vec2 i=ip*1.2;vec2 gd=vec2(ku(u+vec2(i.x,0.))-ku(u-vec2(i.x,0.)),ku(u+vec2(0.,i.y))-ku(u-vec2(0.,i.y)));vec2 gg=vec2(ku(u+vec2(i.x,0.)*3.5)-ku(u-vec2(i.x,0.)*3.5),ku(u+vec2(0.,i.y)*3.5)-ku(u-vec2(0.,i.y)*3.5));
 vec3 nk=normalize(vec3(-gd*.9-gg*.8,1.));float ta=smoothstep(.10,.5,f-D*.55);vec3 ns=normalize(vec3(-vec2(fx,fy)*mix(.8,2.3,ta)-gg*.35,1.));vec3 n=normalize(mix(nk,ns,al*.85));
 vec3 c0=texture(c,u-ns.xy*al*.010).rgb;
 /* ıslak deri: koyu, doygun, morumsu gri */
 float l=gr(c0);vec3 is=mix(vec3(l),c0,1.35);is=pow(is,vec3(1.42))*vec3(.60,.565,.60);vec3 r=mix(c0*1.04,is,m*.94);
 r*=1.-.30*al*smoothstep(.1,.7,D);
 vec3 L=normalize(vec3(-.45,-.62,.62)),V=vec3(0.,0.,1.),H=normalize(L+V);float nh=max(dot(n,H),0.);
 float pr=pow(nh,26.)*.36*m*(1.-al)+pow(max(dot(ns,H),0.),mix(34.,90.,ta))*mix(.55,1.,ta)*al;
 vec3 R=reflect(-V,n);float gok=smoothstep(-.15,.9,-R.y*.8+R.z*.25);float fr=.05+.95*pow(1.-max(n.z,0.),3.);r+=vec3(.62,.70,.84)*gok*(fr*.9+.05)*(al*.75+m*.16);
 r+=vec3(1.,.965,.90)*pr;r=mix(r,r*r*(3.-2.*r),.12);r=mix(r,vec3(.095,.080,.115),.86*(1.-smoothstep(.45*ug,ug,q.y)));o=vec4(r,1.);}`};
class Su{constructor(c){this.c=c;this.p=null;this.son=null;this.oto=0;this.dok=0}
 async kur(){if(this.g||this.yok)return;const g=this.g=GL.ac(this.c,{preserveDrawingBuffer:true,alpha:false});if(!g||!(g.getExtension('EXT_color_buffer_float')||g.getExtension('EXT_color_buffer_half_float'))){this.yok=1;this.g=null;return}
  const T='out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=q;gl_Position=vec4(q*2.-1.,0.,1.);}';this.P={};for(const k in SUF)this.P[k]=GL.prog(g,T,SUF[k]);this.va=g.createVertexArray();
  try{const[a,b]=await Promise.all([GL.yuk('fil/deri.webp'),GL.yuk('fil/deriy.webp')]);this.R=[a.width,a.height];this.tc=GL.doku(g,a,{mip:1});this.td=GL.doku(g,b,{mip:1})}catch(e){this.yok=1;return}
  this.iyi=1}
 boyut(M){if(!this.iyi)return;tuval(this.c,M,2);const g=this.g,A=M.W/M.H,I=this.R[0]/this.R[1];this.us=A>I?[1,I/A]:[A/I,1];this.uo=[(1-this.us[0])*.5,(1-this.us[1])*.5];this.en=1/A;const w=Math.round(300*Math.min(1,A/.53)),h=Math.round(w/A);if(this.w===w&&this.h===h)return;this.w=w;this.h=h;
  if(this.D)this.D.forEach(d=>{g.deleteTexture(d.t);g.deleteFramebuffer(d.f)});this.D=[0,1,2].map(()=>{const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texStorage2D(g.TEXTURE_2D,1,g.RGBA16F,w,h);[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]].forEach(k=>g.texParameteri(g.TEXTURE_2D,...k));const f=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);g.clearColor(0,0,0,1);g.clear(g.COLOR_BUFFER_BIT);return{t,f}});g.bindFramebuffer(g.FRAMEBUFFER,null)}
 pas(k,h,w,hh,T){const g=this.g,P=this.P[k],u=P.u;g.bindFramebuffer(g.FRAMEBUFFER,h);g.viewport(0,0,w,hh);g.useProgram(P.p);let i=0;for(const n in T)if(u[n]){g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,T[n]);g.uniform1i(u[n],i++)}u.px&&g.uniform2f(u.px,1/this.w,1/this.h);u.uo&&g.uniform2f(u.uo,...this.uo);u.us&&g.uniform2f(u.us,...this.us);return u}
 /* p: [x,y] 0–1 (y aşağı) ya da null */
 adim(t,dt,n,p,q,g0=1){const g=this.g;g.bindVertexArray(this.va);g.disable(g.BLEND);for(let i=0;i<n;i++){const D=this.D;this.pas('ak',D[2].f,this.w,this.h,{s:D[0].t,d:this.td});g.drawArrays(g.TRIANGLES,0,3);const u=this.pas('gun',D[1].f,this.w,this.h,{s:D[0].t,d:this.td,a:D[2].t}),a=p?[lerp(q[0],p[0],i/n),lerp(q[1],p[1],i/n)]:[0,0],b=p?[lerp(q[0],p[0],(i+1)/n),lerp(q[1],p[1],(i+1)/n)]:[0,0];g.uniform4f(u.b0,...a,.050,p?26*g0:0);g.uniform4f(u.b1,...b,0,0);g.uniform1f(u.dt,dt/n);g.uniform1f(u.t,t%60+i*.05);g.uniform1f(u.en,this.en);g.drawArrays(g.TRIANGLES,0,3);this.D=[D[1],D[0],D[2]]}}
 ciz(t){const g=this.g;g.bindVertexArray(this.va);const u=this.pas('ciz',null,this.c.width,this.c.height,{s:this.D[0].t,d:this.td,c:this.tc});g.uniform2f(u.ip,1/this.R[0],1/this.R[1]);u.ug&&g.uniform1f(u.ug,this.ug||0);u.t&&g.uniform1f(u.t,t);g.drawArrays(g.TRIANGLES,0,3)}
 her(t,dt){if(!this.iyi)return;dt=Math.min(dt,.05);let p=this.p,g0=1;if(!p&&this.oto>0){this.oto-=dt;const k=1-Math.max(0,this.oto)/2.6;p=[.80-.42*k+.03*Math.sin(k*9),.30+.09*Math.sin(k*5)];g0=.8}
  const q=p?(this.son||p):null;this.son=p;if(this.p)this.dok+=dt;this.adim(t,dt,Math.max(2,Math.min(6,Math.round(dt*300))),p,q,g0);this.ciz(t)}
}
/* yer.js: gürlemenin yerdeki titreşimi (ses sayfası) ve toz geçişi */
'use strict';
class Yer{constructor(c){this.c=c;this.t0=-99}
 async kur(){if(this.g||this.yok)return;const g=this.g=GL.ac(this.c,{preserveDrawingBuffer:true});if(!g){this.yok=1;return}
  this.P=GL.prog(g,'out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}',`in vec2 v;out vec4 o;uniform sampler2D a;uniform vec2 uo,us;uniform float t;
void main(){vec2 u=uo+v*us;float uf=.4125;/* ufuk */float y=u.y-uf;if(y<.004){o=vec4(0.);return;}
 float z=.0205/y;vec2 yr=vec2((u.x-.5)*z*46.,z*46.),m=vec2((.40-.5)*.235*46.,.235*46.);/* yer düzlemi, filin yeri */
 float r=length((yr-m)*vec2(1.,.72));float on=t*4.6;float g=0.;for(int i=0;i<7;i++){float k=on-float(i)*.62;float w=.13+.012*k;g+=exp(-pow((r-k)/w,2.))*smoothstep(0.,.25,k)*(1.-float(i)*.07);}
 float s=exp(-r*.055)*smoothstep(4.4,2.6,t);g*=s;float yk=smoothstep(.004,.05,y);
 float fl=smoothstep(.17,.22,u.x)*smoothstep(.62,.58,u.x)*smoothstep(.43,.445,u.y)*smoothstep(.545,.525,u.y);/* fillerin kendisi titremesin */
 vec3 c=texture(a,u+vec2(0.,g*.010*yk*(1.+y*2.)*(1.-fl))).rgb;g*=1.-fl*smoothstep(.34,.14,dot(c,vec3(.33)));c*=1.+g*.42;c+=vec3(.20,.12,.06)*g*yk;o=vec4(c*1.,1.)*smoothstep(.0,.03,g);}`);this.va=g.createVertexArray();
  try{const i=await GL.yuk('fil/ses.webp');this.R=[i.width,i.height];this.t=GL.doku(g,i)}catch(e){this.yok=1;return}this.iyi=1}
 boyut(M){if(!this.iyi)return;tuval(this.c,M,1.5);const A=M.W/M.H,I=this.R[0]/this.R[1];this.us=A>I?[1,I/A]:[A/I,1];const op=[.5,1];this.uo=[(1-this.us[0])*op[0],(1-this.us[1])*op[1]];this.bos=0}
 her(t){if(!this.iyi)return;const g=this.g,k=t-this.t0;if(k>4.5){if(!this.bos){g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);this.bos=1}return}this.bos=0;const u=this.P.u;g.viewport(0,0,this.c.width,this.c.height);g.useProgram(this.P.p);g.bindVertexArray(this.va);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.t);g.uniform1i(u.a,0);g.uniform2f(u.uo,...this.uo);g.uniform2f(u.us,...this.us);g.uniform1f(u.t,k);g.drawArrays(g.TRIANGLES,0,3)}
}
const TOZ=`float bu(vec2 q){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*gur(q);q=mat2(1.6,1.2,-1.2,1.6)*q+3.1;a*=.5;}return s;}
float yog(vec2 w){return bu(w+.55*vec2(gur(w*1.2+4.),gur(w*1.2+9.)));}
void main(){float A=en.x/en.y;vec2 k=vec2((y<0.?1.-v.x:v.x)*A,v.y);/* savrulduğu yer: sağ alt, sayfanın dışı */
 vec2 d=k-vec2(A*1.12,.92);float r=length(d*vec2(1.05,.92));float hz=1.-pow(1.-min(p*1.35,1.),2.4);
 float ol=.42+.95*hz+.16*p;vec2 w=d/ol*3.1+vec2(.0,.55*p);/* bulut büyüyerek açılır */
 float n1=yog(w),n2=bu(w*3.3+n1*1.5+vec2(0.,p));float yo=n1*.74+n2*.26;
 float g=hz*1.95-r;float gel=smoothstep(-.10,.46,g+(yo-.5)*1.5);
 float cz=smoothstep(.34,.92,p);float git=1.-smoothstep(.0,.52,cz*1.62-yo*1.05-.12*(1.-v.y));float al=gel*mix(1.,git,step(.36,p));
 vec2 e=vec2(.10,-.17);float is=clamp(.50+(n1-yog(w-e))*1.75+(n2-.47)*.62,0.,1.);
 vec3 tz=mix(mix(vec3(.55,.265,.18),vec3(.74,.41,.285),smoothstep(0.,.55,is)),vec3(.89,.65,.51),smoothstep(.5,1.,is));tz=mix(tz,vec3(.93,.72,.58),.28*(1.-smoothstep(.2,.95,al)));
 tz*=.94+.12*h1(floor(v*en*.6)+floor(p*24.));
 float tk=0.;for(int i=0;i<3;i++){float f=float(i);vec2 q2=d/(ol*(1.06+.10*f))*(24.+13.*f)+vec2(f*3.7,-p*(1.+f));vec2 id=floor(q2),f2=fract(q2)-.5-(vec2(h1(id+f),h1(id+7.+f))-.5)*.7;float rr=.05+.12*h1(id+3.);tk+=smoothstep(rr,rr*.2,length(f2))*step(.80,h1(id+11.*f+1.))*smoothstep(-.50,-.05,g)*smoothstep(.75,.0,g);}
 vec4 es=texture(a,v)*(1.-step(.36,p));/* eski sayfa toz her yeri örtünce kalkar */
 vec4 s=vec4(tz*al,al)+es*(1.-al);s=mix(s,vec4(.60,.27,.17,1.),min(tk,1.)*.8*(1.-al));o=s;}`;
