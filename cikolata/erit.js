'use strict';
/* Erit: gerçek tablet fotoğrafının üstünde ısı + ince akışkan tabakası.
   Durum dokusu (hücre birimi): x katı kalınlık, y sıvı kalınlık, z ısı (0 oda, 1 parmak), w yüzey (0 fotoğraf, 1 erimiş, 2 çiçeklenmiş) */
const EV='void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(q*2.-1.,0.,1.);}';
const EO=`float h1(vec2 q){q=fract(q*vec2(.1031,.1030));q+=dot(q,q.yx+33.33);return fract((q.x+q.y)*q.x*7.31+q.y);}
float gur(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float bul(vec2 q){return .5*gur(q)+.27*gur(q*2.03+7.)+.15*gur(q*4.1+3.)+.08*gur(q*8.3+1.);}
/* tabletin yükseklik haritası: yivler fotoğraftaki yerlerinde */
uniform vec4 tb;/* tablet: x y w h (hücre) */
float tablet(vec2 c){vec2 q=(c-tb.xy)/tb.zw;float e=min(min(q.x-.0065,.9935-q.x)*tb.z,min(q.y-.0058,.9938-q.y)*tb.w);if(e<=0.)return 0.;
 float d=min(min(abs(q.x-.321),abs(q.x-.6758))*tb.z,min(min(abs(q.y-.3176),abs(q.y-.6551)),.9938-q.y)*tb.w)/(tb.z*.042);
 return clamp(e*2.6,0.,1.)*tb.z*mix(.050,.078,smoothstep(0.,1.05,d));}`;
class Erit{
  constructor(c){this.c=c;this.p={x:0,y:0,vx:0,vy:0,g:0};const g=this.g=GL.ac(c,{alpha:false,antialias:false});if(!g)return;
    g.getExtension('EXT_color_buffer_float');g.getExtension('EXT_color_buffer_half_float');g.getExtension('OES_texture_float_linear');
    this.va=g.createVertexArray();g.bindVertexArray(this.va);
    const dene=(ic,tip)=>{const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,ic,8,8,0,g.RGBA,tip,null);const f=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);const o=g.checkFramebufferStatus(g.FRAMEBUFFER)===g.FRAMEBUFFER_COMPLETE;g.deleteFramebuffer(f);g.deleteTexture(t);return o};
    this.f32=dene(g.RGBA32F,g.FLOAT);if(!this.f32&&!dene(g.RGBA16F,g.HALF_FLOAT)){this.g=null;return}g.bindFramebuffer(g.FRAMEBUFFER,null);
    this.pk=GL.prog(g,EV,EO+'out vec4 o;void main(){o=vec4(tablet(gl_FragCoord.xy),0.,0.,0.);}');
    this.pa=GL.prog(g,EV,EO+`uniform sampler2D d;uniform float dt;uniform vec4 pr;/* parmak x y hız */uniform float pg,pc,so;uniform vec2 bo;out vec4 o;
vec4 al(ivec2 c){return texelFetch(d,clamp(c,ivec2(0),ivec2(bo)-1),0);}
float mob(float t){return smoothstep(.16,.62,t);}
/* a'dan b'ye akış; g: yer çekimi payı */
float ak(vec4 a,vec4 b,float g,vec2 yer,float it){float s=clamp(g+.24*((a.x+a.y)-(b.x+b.y)),-2.2,2.2);bool il=s>0.;float h=il?a.y:b.y,kar=il?b.y:a.y,T=il?a.z:b.z;
 /* kuru yere geçmek için dudağın kabarması gerekir: damla başı yuvarlak kalır */
 float ku=1.-smoothstep(.05,.5,kar),n=smoothstep(.2,.8,gur(yer*vec2(.105,.012)+3.)),e=max(0.,h-mix(.20,mix(.7,3.8,n)*(g>0.&&il?.80:1.15),ku));
 float dg=step(tablet(yer),.01);float q=1.6*mob(T)*e*e*s*(1.-.30*ku)*mix(1.,mix(1.5,.22,n),dg*step(.5,g));
 q+=it*(it>0.?a.y:b.y)*mob(it>0.?a.z:b.z);return clamp(q*dt,-.16*b.y,.16*a.y);}
vec2 itme(vec2 p){vec2 u=p-pr.xy;float r=length(u)/pc;float k=exp(-r*r*1.3)*pg;return (pr.zw*.34+u/pc*5.*exp(-r*r))*k;}
void main(){ivec2 c=ivec2(gl_FragCoord.xy);vec2 p=gl_FragCoord.xy;vec4 m=al(c),u=al(c-ivec2(0,1)),a=al(c+ivec2(0,1)),l=al(c-ivec2(1,0)),r=al(c+ivec2(1,0));
 float qu=ak(u,m,1.,p,itme(p-vec2(0,.5)).y),qa=ak(m,a,1.,p+vec2(0,1),itme(p+vec2(0,.5)).y),ql=ak(l,m,0.,p,itme(p-vec2(.5,0)).x),qr=ak(m,r,0.,p+vec2(1,0),itme(p+vec2(.5,0)).x);
 if(c.y==0)qu=0.;if(c.x==0)ql=0.;if(c.x==int(bo.x)-1)qr=0.;
 float gi=max(qu,0.)+max(-qa,0.)+max(ql,0.)+max(-qr,0.),ti=max(qu,0.)*u.z+max(-qa,0.)*a.z+max(ql,0.)*l.z+max(-qr,0.)*r.z;
 float L=max(0.,m.y+qu-qa+ql-qr),T=gi>1e-6?(m.z*max(m.y,.6)+ti)/(max(m.y,.6)+gi):m.z,S=m.x,C=m.w;
 float to=S+L;
 /* ısı: yayılır, soğur; parmak ısıtır */
 float la=(u.z*step(.1,u.x+u.y)+a.z*step(.1,a.x+a.y)+l.z*step(.1,l.x+l.y)+r.z*step(.1,r.x+r.y))-T*(step(.1,u.x+u.y)+step(.1,a.x+a.y)+step(.1,l.x+l.y)+step(.1,r.x+r.y));
 T+=dt*(3.2*la-T*so*(.085+.07*smoothstep(3.,.4,L)));
 float ra=length(p-pr.xy)/pc;T+=dt*pg*8.*exp(-ra*ra*1.1)*(1.04-T)*step(.1,to);T=clamp(T,0.,1.);
 /* erime ve donma */
 float ic=step(.5,tablet(p)),en=ic*(tb.z*.024+.45*(tablet(p)-tb.z*.050)),er=min(S,dt*2.6*smoothstep(.45,.80,T)*max(0.,S-en)+dt*1.4*smoothstep(.52,.86,T)*step(en,S)*step(.02,S-en));
 S-=er;L+=er;float dn=min(L,dt*L*1.1*(1.-smoothstep(.08,.17,T)));L-=dn;S+=dn;
 if(L>.12)C=max(C,min(1.,C+dt*3.5*smoothstep(.1,.9,L)));if(L>.3&&C>1.)C=max(1.,C-dt*2.5*smoothstep(.4,.7,T));
 if(C>.35&&L<.3)C=min(2.,C+dt*(C<1.?.8:.21*(.6+.4*so))*(1.-smoothstep(.05,.15,T)));
 o=vec4(S,L,T,C);}`);
    /* gösterim dokusu: yumuşatılmış yükseklik */
    this.pb=GL.prog(g,EV,'uniform sampler2D d;uniform vec2 bo;out vec4 o;void main(){ivec2 c=ivec2(gl_FragCoord.xy);vec4 s=vec4(0);float w=0.;for(int j=-2;j<=2;j++)for(int i=-2;i<=2;i++){vec4 e=texelFetch(d,clamp(c+ivec2(i,j),ivec2(0),ivec2(bo)-1),0);float k=exp(-float(i*i+j*j)*.42);s+=vec4(e.x+e.y,e.y,e.zw)*k;w+=k;}o=s/w;}');
    this.pc=GL.prog(g,EV,EO+`uniform sampler2D d,f;uniform vec2 bo,ek;uniform vec3 ze;uniform float hz,za;out vec4 o;
vec4 bs(vec2 u){/* kübik B-spline */vec2 x=u*bo-.5,i=floor(x),t=x-i,w0=(1.-t)*(1.-t)*(1.-t)/6.,w1=2./3.-t*t+t*t*t*.5,w3=t*t*t/6.,w2=1.-w0-w1-w3,g0=w0+w1,g1=w2+w3,a=(i-.5+w1/g0+0.)/bo,b=(i+1.5+w3/g1)/bo;a=(i+vec2(-.5)+w1/g0)/bo;return (texture(d,a)*g0.x+texture(d,vec2(b.x,a.y))*g1.x)*g0.y+(texture(d,vec2(a.x,b.y))*g0.x+texture(d,b)*g1.x)*g1.y;}
float kut(vec2 p,vec2 b,float r,float s){vec2 q=abs(p)-b+r;return 1.-smoothstep(-s,s,length(max(q,0.))+min(max(q.x,q.y),0.)-r);}
/* stüdyo: sol üstte büyük ışık kutusu, sağda ince şerit, çevrede sarı duvar */
vec3 oda(vec3 r,float pz,float dis){vec2 p=r.xy/(1.+max(r.z,-.6));float s=.012+pz;vec2 a=p-vec2(-.24,.23);a=mat2(.97,.24,-.24,.97)*a;
 vec3 c=vec3(.055,.040,.032)*(.35+.65*smoothstep(-.6,.9,p.y));
 c+=vec3(1.,.965,.92)*17.*kut(a,vec2(.125,.155),.015,s)*(.06+.94*smoothstep(-.17,.15,a.y-.3*a.x));
 c+=vec3(1.,.95,.88)*9.*kut(p-vec2(-.13,-.36),vec2(.028,.22),.025,s*1.3)*smoothstep(-.60,-.18,p.y);
 c+=vec3(1.,.94,.86)*7.*kut(p-vec2(.66,.10),vec2(.035,.40),.03,s*1.6);
 c+=vec3(1.,.74,.54)*.55*exp(-dot(p-vec2(-.20,.34),p-vec2(-.20,.34))*5.);/* geniş, yumuşak yansıtıcı: orta alan da parlak okunur */c+=vec3(1.,.80,.64)*.85*kut(p-vec2(.27,-.10),vec2(.10,.27),.09,s+.085)*(.35+.65*smoothstep(-.4,.2,p.y));
 c+=mix(vec3(.05,.02,.010),ze*.13,dis)*smoothstep(.55,1.05,length(p));return c;}
vec3 lin(vec3 c){return pow(c,vec3(2.2));}
void main(){vec2 px=vec2(gl_FragCoord.x,ek.y-gl_FragCoord.y),u=px/ek,c=u*bo;vec4 q=bs(u);vec2 e=1./bo;
 float hx=(bs(u+vec2(e.x,0)).x-bs(u-vec2(e.x,0)).x)*.5,hy=(bs(u+vec2(0,e.y)).x-bs(u-vec2(0,e.y)).x)*.5,L=q.y,C=q.w,H=q.x;
 /* zemin ve gölge */
 vec3 zr=ze*(1.03-.10*u.y);float go=0.,gy=0.;for(int i=1;i<=7;i++){float k=float(i);vec2 g=c-vec2(.62,.92)*k*1.7;float h=textureLod(d,g/bo,0.).x;go+=smoothstep(k*.95-1.2,k*.95+2.6,h);}go/=7.;
 for(int i=0;i<8;i++){float a=float(i)*.785;gy+=smoothstep(0.,7.,textureLod(d,(c+vec2(cos(a),sin(a))*3.4)/bo,0.).x);}gy/=8.;
 zr*=mix(vec3(1),vec3(.60,.40,.22),clamp(go*1.25,0.,1.))*mix(vec3(1),vec3(.80,.64,.46),gy);
 /* fotoğraf */
 vec2 tu=(c-tb.xy)/tb.zw;vec4 ft=vec4(0);if(tu.x>0.&&tu.y>0.&&tu.x<1.&&tu.y<1.)ft=texture(f,tu);vec3 fo=lin(ft.rgb);
 vec3 r0=mix(zr,fo,ft.a);
 float er=smoothstep(.10,.75,C)*smoothstep(.10,.55,H);
 /* ısınan ama akmamış yüzey: önce donuklaşır, sonra ıslanır */
 float is=smoothstep(.10,.42,q.z)*(1.-er)*ft.a;r0=mix(r0,r0*vec3(.80,.74,.70)+vec3(.004,.002,.001),is*.8);
 float ny=bul(c*.11)-.5;vec2 eg=vec2(-hx,hy)*1.35;float el=length(eg);eg*=min(1.,1.75/max(el,1e-4));vec3 n=normalize(vec3(eg,1.));vec2 kr=vec2(gur(c*.23+9.)-.5,gur(c*.23+31.)-.5);
 float cic=smoothstep(1.02,1.75,C+.55*ny)*smoothstep(1.,1.12,C),don=smoothstep(.98,1.12,C);
 {vec2 w=c*vec2(.13,.034)+3.7;float d=.35,g0=gur(w)+.5*gur(w*2.1+5.),gx=gur(w+vec2(d*.37,0))+.5*gur((w+vec2(d*.37,0))*2.1+5.);kr.x+=(g0-gx)*.95;}n=normalize(n+vec3(kr*(.045+.09*don),0.));vec2 mk=vec2(gur(c*2.7)-.5,gur(c*2.7+17.)-.5);n=normalize(n+vec3(mk*.16*don,0.));
 float dis=1.-ft.a;vec3 V=normalize(vec3((.47-u.x)*2.1,(u.y-.50)*1.9*ek.y/ek.x,1.6));vec3 R=reflect(-V,n);float F=.040+.42*pow(1.-clamp(dot(n,V),.12,1.),5.);
 float dif=clamp(dot(n,normalize(vec3(-.45,.62,.65))),0.,1.),am=.5+.5*n.y;
 float kal=1.-exp(-H*.42);vec3 alb=mix(vec3(.170,.046,.014),vec3(.0112,.0027,.0013),kal);
 vec3 kk=alb*(.30+1.5*dif+.35*am);kk+=ze*alb*.8*dis*smoothstep(.85,.4,n.z);
 float kes=length(fwidth(R.xy/(1.+max(R.z,-.6))));vec3 sp=oda(R,.30*don+min(kes*.5,.07),dis)*F*mix(1.,.34,don)*mix(1.,.5,cic);
 sp=sp/(1.+.35*sp)*smoothstep(.35,1.3,H);vec3 er1=kk+sp;
 /* yağ çiçeklenmesi: bulut bulut, ince beyaz */
 if(cic>0.){float b=bul(c*.055+2.),i=bul(c*.30+11.),t=smoothstep(.30,.72,b*.62+i*.42),da=smoothstep(.62,.80,gur(c*.62+5.))*.5+smoothstep(.70,.86,gur(c*1.3))*.35;vec3 be=vec3(.43,.305,.225)*(.42+.72*dif);er1=mix(er1,be,cic*clamp(.13+t*.42+da*.25*t,0.,.60));}
 vec3 s=mix(r0,er1,er);
 /* ıslak parıltı fotoğrafın üstünde */if(is>0.)s+=oda(R,.10,dis)*F*.55*smoothstep(.32,.60,q.z)*is;
 
 o=vec4(pow(max(s,0.),vec3(1./2.2))+(h1(gl_FragCoord.xy)-.5)/170.,1.);}`);}
  async yukle(){const g=this.g;if(!g||this.foto)return;const i=await GL.yuk('cikolata/tablet.webp');this.foto=GL.doku(g,i,{mip:1})}
  kap(w,h,ic,tip,fl){const g=this.g,t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,ic,w,h,0,g.RGBA,tip,null);for(const[a,b]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,fl],[g.TEXTURE_MAG_FILTER,fl]])g.texParameteri(g.TEXTURE_2D,a,b);const f=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);return{t,f}}
  /* W,H css; T tablet dikdörtgeni css */
  olc(W,H,T){const g=this.g;if(!g)return;if(this.A&&this.W===W&&this.H===H){return}this.W=W;this.H=H;this.nx=200;this.hu=W/200;this.ny=Math.round(H/this.hu);this.tb=T.map(v=>v/this.hu);
    if(this.A)for(const k of[this.A,this.B,this.D]){g.deleteTexture(k.t);g.deleteFramebuffer(k.f)}
    const a=this.f32?[g.RGBA32F,g.FLOAT]:[g.RGBA16F,g.HALF_FLOAT];this.A=this.kap(this.nx,this.ny,...a,g.NEAREST);this.B=this.kap(this.nx,this.ny,...a,g.NEAREST);this.D=this.kap(this.nx,this.ny,g.RGBA16F,g.HALF_FLOAT,g.LINEAR);this.basa()}
  gec(P,f,w,h){const g=this.g;g.bindFramebuffer(g.FRAMEBUFFER,f);g.viewport(0,0,w,h);g.useProgram(P.p);g.bindVertexArray(this.va);g.disable(g.BLEND);const u=P.u;u.tb&&g.uniform4f(u.tb,...this.tb);u.bo&&g.uniform2f(u.bo,this.nx,this.ny);u.d&&g.uniform1i(u.d,0);return u}
  basa(){const g=this.g;this.gec(this.pk,this.A.f,this.nx,this.ny);g.drawArrays(g.TRIANGLES,0,3);this.yum()}
  yum(){const g=this.g;this.gec(this.pb,this.D.f,this.nx,this.ny);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.A.t);g.drawArrays(g.TRIANGLES,0,3)}
  adim(dt,n=5,so=1){const g=this.g,p=this.p;if(!g||!this.A)return;g.activeTexture(g.TEXTURE0);
    for(let i=0;i<n;i++){const u=this.gec(this.pa,this.B.f,this.nx,this.ny);g.bindTexture(g.TEXTURE_2D,this.A.t);g.uniform1f(u.dt,dt/n);g.uniform1f(u.so,so);g.uniform4f(u.pr,p.x/this.hu,p.y/this.hu,p.vx/this.hu,p.vy/this.hu);g.uniform1f(u.pg,p.g);g.uniform1f(u.pc,this.W*.080/this.hu);g.drawArrays(g.TRIANGLES,0,3);[this.A,this.B]=[this.B,this.A]}this.yum()}
  ciz(ze){const g=this.g;if(!g||!this.A||!this.foto)return;const W=this.c.width,H=this.c.height,u=this.gec(this.pc,null,W,H);g.uniform2f(u.ek,W,H);g.uniform3f(u.ze,...ze.map(v=>Math.pow(v/255,2.2)));g.uniform1i(u.f,1);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,this.foto);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.D.t);g.drawArrays(g.TRIANGLES,0,3)}
  /* noktadaki durum: [katı, sıvı, ısı, yüzey] */
  oku(x,y){const g=this.g,b=new Float32Array(4);g.bindFramebuffer(g.FRAMEBUFFER,this.f32?this.A.f:this.D.f);g.readPixels(kis(x/this.hu|0,0,this.nx-1),kis(y/this.hu|0,0,this.ny-1),1,1,g.RGBA,g.FLOAT,b);return b}
}
