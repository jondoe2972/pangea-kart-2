'use strict';
/* İki nehir: yukarıdan görülen, canlı hesaplanan akış. Solda kahverengi Solimões (hızlı), sağda siyah Rio Negro (yavaş).
   Bütün dokularda v.y aşağı doğrudur; su aşağı akar. Yeni su yukarıdan hep ayrılmış olarak gelir. */
class Nehir{
constructor(c){this.c=c;this.t=0;this.S=[];this.hz=1;this.dg=1;this.tk={x:-9,y:-9,a:0,v:0,g:0};const g=this.g=GL.ac(c,{alpha:false,depth:false});if(!g)return;
 const hf=g.getExtension('EXT_color_buffer_float')||g.getExtension('EXT_color_buffer_half_float');if(!hf){this.g=null;return}
 const O=`in vec2 v;out vec4 o;uniform float asp,t,dt,hz;uniform vec4 tk;
float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float gur(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float fb(vec2 q){return .53*gur(q)+.27*gur(q*2.07+7.3)+.13*gur(q*4.3+3.1)+.07*gur(q*8.9+1.7);}
/* yukarıdan gelen suyun sınırı ve hızı */
float sin0(float y,float z){float q=y*asp-z*.24;return .515+.050*sin(q*1.7+.6)+.034*sin(q*4.1+2.)+.060*(gur(vec2(q*7.,3.))-.5)+.026*(gur(vec2(q*21.,9.))-.5);}
float ak0(float x){return hz*mix(.330,.150,smoothstep(.40,.62,x));}
`,T=GL.tam,P=f=>GL.prog(g,T,O+f);
 this.p={
 /* hız: kendini taşır, nehrin kendi akışına döner, parmak ve tekne iter */
 hiz:P(`uniform sampler2D V,D;uniform vec2 px;const int N=8;uniform vec4 S[N],U[N];uniform int sn;
 float bur(vec2 q){return texture(V,q+vec2(px.x,0.)).y-texture(V,q-vec2(px.x,0.)).y-texture(V,q+vec2(0.,px.y)).x+texture(V,q-vec2(0.,px.y)).x;}
 void main(){vec2 k=vec2(1.,asp);vec2 u=texture(V,v).xy;u=texture(V,v-u*dt/k).xy;vec2 b=vec2(0.,ak0(v.x));u=mix(b,u,exp(-dt*.42));
  float w=bur(v);vec2 e=vec2(abs(bur(v+vec2(px.x,0.)))-abs(bur(v-vec2(px.x,0.))),abs(bur(v+vec2(0.,px.y)))-abs(bur(v-vec2(0.,px.y))));e/=length(e)+.004;u+=vec2(e.y,-e.x)*w*dt*5.5;
  float c=texture(D,v).x,s=4.*c*(1.-c);vec2 q=v*k*vec2(7.,7.)-vec2(0.,t*1.6);float a=fb(q),bb=fb(q+vec2(.1,0.)),cc=fb(q+vec2(0.,.1));u+=vec2(cc-a,a-bb)*s*dt*7.*hz;
  for(int i=0;i<sn;i++){vec2 A=S[i].xy*k,B=S[i].zw*k-A,p=v*k-A;float h=clamp(dot(p,B)/(dot(B,B)+1e-7),0.,1.);p-=B*h;float r=U[i].z;u=mix(u,U[i].xy,.5*exp(-dot(p,p)/(r*r)));}
  if(tk.w>0.){vec2 d=(v-tk.xy)*k;float C=cos(tk.z),Z=sin(tk.z);vec2 il=vec2(Z,C);vec2 r=vec2(dot(d,vec2(C,-Z)),dot(d,il));/* r.y ileri */
   float ar=exp(-pow((r.y+.115)/.045,2.)-pow(r.x/.026,2.));u-=il*ar*dt*3.4*tk.w;float bu=exp(-pow((r.y-.03)/.07,2.))*smoothstep(.012,.035,abs(r.x))*exp(-pow(r.x/.060,2.));u+=vec2(C,-Z)*sign(r.x)*bu*dt*1.5*tk.w;}
  float l=length(u);u*=min(1.,1.7/max(l,1e-4));if(v.y<px.y*2.)u=b;u.x*=smoothstep(0.,.04,v.x)*smoothstep(0.,.04,1.-v.x);o=vec4(u,0.,1.);}`),
 sap:P('uniform sampler2D V;uniform vec2 px;void main(){o=vec4(.5*((texture(V,v+vec2(px.x,0.)).x-texture(V,v-vec2(px.x,0.)).x)+(texture(V,v+vec2(0.,px.y)).y-texture(V,v-vec2(0.,px.y)).y)));}'),
 bas:P('uniform sampler2D V,Q;uniform vec2 px;void main(){o=vec4((texture(Q,v+vec2(px.x,0.)).x+texture(Q,v-vec2(px.x,0.)).x+texture(Q,v+vec2(0.,px.y)).x+texture(Q,v-vec2(0.,px.y)).x-texture(V,v).x)*.25);}'),
 egim:P('uniform sampler2D V,Q;uniform vec2 px;void main(){vec2 u=texture(V,v).xy-.5*vec2(texture(Q,v+vec2(px.x,0.)).x-texture(Q,v-vec2(px.x,0.)).x,texture(Q,v+vec2(0.,px.y)).x-texture(Q,v-vec2(0.,px.y)).x);o=vec4(u,0.,1.);}'),
 /* renk: x su (1 kahverengi), y köpük, z çamur bulutu */
 boya:P(`uniform sampler2D V,D;uniform vec2 px;
 vec4 cat(vec2 p){vec2 q=p/px-.5,f=fract(q);q=floor(q)+.5;vec2 w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w=w1+w2,m=w2/w;vec2 a=(q-1.)*px,b=(q+m)*px,c=(q+2.)*px;
  vec4 r=textureLod(D,vec2(b.x,a.y),0.)*w.x*w0.y+textureLod(D,vec2(a.x,b.y),0.)*w0.x*w.y+textureLod(D,b,0.)*w.x*w.y+textureLod(D,vec2(c.x,b.y),0.)*w3.x*w.y+textureLod(D,vec2(b.x,c.y),0.)*w.x*w3.y;r/=(w.x*w0.y+w0.x*w.y+w.x*w.y+w3.x*w.y+w.x*w3.y);vec2 g=(floor(p/px-.5)+.5)*px;vec4 A=textureLod(D,g,0.),B=textureLod(D,g+vec2(px.x,0.),0.),C=textureLod(D,g+vec2(0.,px.y),0.),E=textureLod(D,g+px,0.);return clamp(r,min(min(A,B),min(C,E)),max(max(A,B),max(C,E)));}
 vec4 yeni(vec2 p,float z){float d=p.x-sin0(p.y,z);float q=p.y*asp-z*.24;return vec4(smoothstep(.013,-.010,d),smoothstep(.02,.0,abs(d))*smoothstep(.5,.75,gur(vec2(q*26.,p.x*30.))),smoothstep(.22,.78,fb(vec2(p.x*7.+fb(vec2(p.x*5.,q*4.))*2.2,q*3.4+5.))),1.);}
 void main(){vec2 k=vec2(1.,asp);vec2 u=texture(V,v).xy;float c0=texture(D,v).x,s=4.*c0*(1.-c0);
  /* küçük lobların kendi dönüşü */
  vec2 q=v*k*24.-vec2(0.,t*5.6*hz);float a=gur(q),b=gur(q+vec2(.15,0.)),c=gur(q+vec2(0.,.15));u+=vec2(c-a,a-b)*.16*s*min(hz,1.);
  vec2 p=v-u*dt/k;vec4 d=p.y<px.y?yeni(p,t):cat(p);if(ilk>.5)d=yeni(v,t);
  /* iki su kolay karışmaz: ince şeritler keskin kalır */
  float x=clamp(d.x,0.,1.);x+=dt*.85*(x-.5)*x*(1.-x)*4.;d.x=clamp(x,0.,1.);
  vec2 gd=vec2(texture(D,v+vec2(px.x,0.)).x-texture(D,v-vec2(px.x,0.)).x,texture(D,v+vec2(0.,px.y)).x-texture(D,v-vec2(0.,px.y)).x);
  float hiz=length(u-vec2(0.,ak0(v.x)));d.y=max(d.y,0.)*exp(-dt*.38)+dt*length(gd)*(1.1+7.*min(hiz,.6))*smoothstep(.45,.8,gur(v*k*46.-vec2(0.,t*3.)));
  if(tk.w>0.){vec2 e=(v-tk.xy)*k;float C=cos(tk.z),Z=sin(tk.z);vec2 r=vec2(dot(e,vec2(C,-Z)),dot(e,vec2(Z,C)));d.y+=dt*tk.w*9.*exp(-pow((r.y+.108)/.022,2.)-pow(r.x/.018,2.))*(.4+gur(v*k*90.+t*20.));}
  d.y=min(d.y,1.2);d.z=mix(d.z,smoothstep(.22,.78,fb(v*k*vec2(9.,5.)-vec2(0.,t*.9))),dt*.05);o=vec4(d.xyz,1.);}`.replace('uniform sampler2D V,D;','uniform sampler2D V,D;uniform float ilk;')),
 son:P(`uniform sampler2D V,D,Q,F,Y;uniform vec2 en,px;uniform float par;
 vec3 renk(float c,float z){/* gerçek fotoğraflardan ölçülen renkler: siyah çay, kızıl çay, sütlü karamel */
  vec3 a=vec3(.052,.036,.036),b=vec3(.215,.098,.050),d=vec3(.440,.288,.165),e=vec3(.672,.540,.372);vec3 r=mix(a,b,smoothstep(0.,.34,c));r=mix(r,d,smoothstep(.26,.66,c));return mix(r,e*(.74+.46*z)*mix(vec3(.97,.95,.90),vec3(1.02,1.01,1.02),z),smoothstep(.55,1.,c));}
 float dk(vec2 p){return texture(F,p).r-.5;}
 void main(){vec2 p=vec2(v.x,1.-v.y),k=vec2(1.,asp);vec2 u=texture(V,p).xy;
  /* yüzey dokusu suyla birlikte akar: iki evreli kaydırma */
  float f1=fract(t*.55),f2=fract(t*.55+.5),w=abs(f1*2.-1.);vec2 q=p*k;vec2 b0=vec2(0.,ak0(p.x)),fu=u-b0;u=b0+fu*(.30/max(length(fu),.30));
  float s1=1.55,s2=3.4;vec2 o1=q-u*(f1-.5)*1.35,o2=q-u*(f2-.5)*1.35;vec2 h1a=vec2(.37,.11);
  #define DO(x) (dk((x)*s1)*1.0+dk((x).yx*s2+.31)*.55)
  float e=.0035,m=mix(DO(o1),DO(o2+h1a),w),mx=mix(DO(o1+vec2(e,0.)),DO(o2+h1a+vec2(e,0.)),w)-m,my=mix(DO(o1+vec2(0.,e)),DO(o2+h1a+vec2(0.,e)),w)-m;
  vec2 n=vec2(mx,my)/e*.012;
  vec2 pk=p+n*.0022;vec4 d=texture(D,pk);float c=clamp(d.x,0.,1.);
  /* sınırda kabaran çamur bulutunun kabartısı */
  float l1=textureLod(D,p+vec2(-3.,-3.)*px,0.).x,l2=textureLod(D,p+vec2(3.,3.)*px,0.).x,l3=texture(D,p+vec2(-9.,-9.)*px).x,l4=texture(D,p+vec2(9.,9.)*px).x;float kab=(l2-l1)*.20+(l4-l3)*.14;
  float z=clamp(d.z,0.,1.);vec3 r=renk(c,z);
  float ag=mix(.55,1.,smoothstep(.1,.8,c));
  r*=1.+m*mix(.75,.27,c);r+=vec3(1.,.86,.66)*kab*mix(.25,.62,c);
  /* siyah suda gökyüzünün yansıması */
  float gen=gur(q*vec2(3.2,5.5)-vec2(0.,t*.35))*.6+gur(q*vec2(8.,15.)-vec2(0.,t*.6))*.4;float yn=clamp(.34+n.y*.9+m*.75+(gen-.5)*.95,0.,1.);r+=vec3(.165,.190,.215)*yn*yn*(1.-c)*1.35;r+=vec3(.20,.20,.19)*yn*yn*c*.32;
  /* güneş kıvılcımları */
  float pr=pow(clamp(.30+m*1.25+n.x*.55,0.,1.),9.);r+=vec3(1.,.95,.84)*pr*mix(.95,.55,c)*par;
  /* köpük: iki suyun arasında toplanan ince çizgiler */
  float kp=smoothstep(.18,.62,d.y*(.62+m*1.5+.5*dk(q*7.3)));r=mix(r,vec3(.90,.86,.77)*(.86+m*.3),kp*.72);
  /* tekne ve gölgesi */
  if(tk.w>-.5){vec2 e2=(p-tk.xy)*k;float C=cos(tk.z),Z=sin(tk.z);
   vec2 dv=vec2(dot(e2,vec2(C,-Z)),dot(e2,vec2(Z,C)));
   if(tk.w>0.){float ge=-(dv.y-.085);for(int i=0;i<2;i++){float kl=ge*(i==0?.30:.21),y=abs(abs(dv.x)-kl);float g=exp(-pow(y/(.0045+.02*max(ge,0.)),2.))*smoothstep(0.,.03,ge)*exp(-ge*4.2)*(.55+m);r+=vec3(.55,.52,.46)*g*tk.w*.55;r*=1.-.25*tk.w*exp(-pow((abs(dv.x)-kl-.010)/(.005+.02*max(ge,0.)),2.))*smoothstep(0.,.03,ge)*exp(-ge*4.2);}}
   vec2 bo=vec2(.0640,.1800);vec2 g2=(p-tk.xy-vec2(.010,.007))*k;vec2 dg=vec2(dot(g2,vec2(C,-Z)),dot(g2,vec2(Z,C)))/bo+.5;
   if(dg.x>0.&&dg.x<1.&&dg.y>0.&&dg.y<1.)r*=1.-.55*textureLod(Y,dg,2.).a;
   vec2 db=dv/bo+.5;if(db.x>0.&&db.x<1.&&db.y>0.&&db.y<1.){vec4 a=texture(Y,db);r=mix(r,a.rgb*.95,a.a);}}
  r*=1.-.16*dot(v-.5,v-.5);r=r*1.06-.01;o=vec4(clamp(r+(h1(gl_FragCoord.xy)-.5)/255.,0.,1.),1.);}`)};
 this.va=g.createVertexArray()}
yukle(){if(!this.g)return Promise.reject();return this.yk=this.yk||Promise.all([GL.yuk('sular/dalga.avif'),GL.yuk('sular/tekne.avif')]).then(([a,b])=>{const g=this.g;this.F=GL.doku(g,a,{tekrar:1,mip:1});this.Y=GL.doku(g,b,{mip:1});this.hazir=1})}
hedef(w,h,tip,sz){const g=this.g,F={2:[g.RG16F,g.RG],1:[g.R16F,g.RED],4:[g.RGBA16F,g.RGBA]}[tip],t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,F[0],w,h,0,F[1],g.HALF_FLOAT,null);for(const[a,b]of[[g.TEXTURE_MIN_FILTER,sz],[g.TEXTURE_MAG_FILTER,sz],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,b);const f=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);return{t,f,w,h,sil(){g.deleteTexture(t);g.deleteFramebuffer(f)}}}
cift(w,h,tip,sz){const a=[this.hedef(w,h,tip,sz),this.hedef(w,h,tip,sz)];return{get o(){return a[0]},get y(){return a[1]},don(){a.reverse()},sil(){a.forEach(x=>x.sil())}}}
/* boyut değişince dokular yenilenir */
boy(asp,dw){const g=this.g;if(!g)return;const w=160,h=Math.round(w*asp/2)*2,dh=Math.round(dw*asp);if(this.dw===dw&&this.dh===dh)return;this.dw=dw;this.dh=dh;this.asp=asp;for(const k of['V','D','Q','B'])this[k]?.sil();
 this.V=this.cift(w,h,2,g.LINEAR);this.Q=this.cift(w,h,1,g.NEAREST);this.B=this.hedef(w,h,1,g.NEAREST);this.D=this.cift(dw,dh,4,g.LINEAR);this.ilk=1}
gec(p,hed,b,ek){const g=this.g;g.bindFramebuffer(g.FRAMEBUFFER,hed?hed.f:null);g.viewport(0,0,hed?hed.w:this.c.width,hed?hed.h:this.c.height);g.useProgram(p.p);const u=p.u;let i=0;for(const k in b)if(u[k]!==undefined){g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,b[k].t||b[k]);g.uniform1i(u[k],i++)}
 g.uniform1f(u.asp,this.asp);u.t&&g.uniform1f(u.t,this.t);u.dt&&g.uniform1f(u.dt,this.dt||0);u.hz&&g.uniform1f(u.hz,this.hz);const k=this.tk;u.tk&&g.uniform4f(u.tk,k.x,k.y,k.a,k.g);ek&&ek(u);g.drawArrays(g.TRIANGLES,0,3)}
/* bir adım: iz = [x0,y0,x1,y1,hx,hy,r] */
adim(dt){const g=this.g;this.dt=dt;this.t+=dt;g.bindVertexArray(this.va);g.disable(g.BLEND);const V=this.V,px=[1/V.o.w,1/V.o.h],P=u=>g.uniform2f(u.px,...px),L=this.S.splice(0,8);
 if(this.ilk){this.gec(this.p.hiz,V.y,{V:V.o,D:this.D.o},u=>{P(u);g.uniform1i(u.sn,0)});V.don()}
 this.gec(this.p.hiz,V.y,{V:V.o,D:this.D.o},u=>{P(u);g.uniform1i(u.sn,L.length);if(L.length){g.uniform4fv(u.S,L.flatMap(s=>s.slice(0,4)));g.uniform4fv(u.U,L.flatMap(s=>[s[4],s[5],s[6],0]))}});V.don();
 this.gec(this.p.sap,this.B,{V:V.o},P);for(let i=0;i<18;i++){this.gec(this.p.bas,this.Q.y,{V:this.B,Q:this.Q.o},P);this.Q.don()}
 this.gec(this.p.egim,V.y,{V:V.o,Q:this.Q.o},P);V.don();
 this.gec(this.p.boya,this.D.y,{V:V.o,D:this.D.o},u=>{g.uniform2f(u.px,1/this.dw,1/this.dh);g.uniform1f(u.ilk,this.ilk?1:0)});this.D.don();this.ilk=0}
ciz(){if(!this.hazir||!this.D)return;const g=this.g;g.bindVertexArray(this.va);g.disable(g.BLEND);this.gec(this.p.son,null,{V:this.V.o,D:this.D.o,Q:this.Q.o,F:this.F,Y:this.Y},u=>{g.uniform2f(u.en,this.c.width,this.c.height);g.uniform2f(u.px,1/this.dw,1/this.dh);g.uniform1f(u.par,1)})}
}
