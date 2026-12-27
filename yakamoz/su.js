'use strict';
/* Yakamoz: canlı gece denizi. Akış, halka ve ışık küçük dokularda hesaplanır; son geçiş bakışı çizer.
   Dokularda v.y aşağı doğrudur. Işık rengi gerçek yakamoz fotoğraflarından ölçüldü. */
class Su{
constructor(c,mod,ses){this.c=c;this.mod=mod;this.ses=ses||(()=>{});this.t=0;this.S=[];this.D=[];this.hz=mod?.36:.45;const g=this.g=GL.ac(c,{alpha:false,depth:false});if(!g)return;
 const hf=g.getExtension('EXT_color_buffer_float')||g.getExtension('EXT_color_buffer_half_float');g.getExtension('OES_texture_half_float_linear');if(!hf){this.g=null;return}
 const T='out vec2 v;void main(){v=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(v*2.-1.,0.,1.);}',O=`in vec2 v;out vec4 o;uniform float asp,hz,t,dt;
float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec2 h2(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
float gur(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float fb(vec2 q){return .53*gur(q)+.27*gur(q*2.07+7.3)+.13*gur(q*4.3+3.1)+.07*gur(q*8.9+1.7);}
float ol(float d){return mix(.14,1.,clamp(d/(1.-hz),0.,1.));}
float bas(float d){return mix(.26,.62,clamp(d/(1.-hz),0.,1.));}
/* kırılan dalga: da=(ön çizgi, boy, kırılma, tohum) */
uniform vec4 da;
float on(float x){return da.x+da.x*(.22*(gur(vec2(x*2.6,da.w))-.5)+.07*(gur(vec2(x*8.,da.w+4.))-.5)+.022*(gur(vec2(x*27.,da.w+t*.9))-.5));}
float boy(float x){float u=gur(vec2(x*2.4+da.w*3.1,t*.12));return da.y*(.10+1.05*smoothstep(.12,.70,u)+.16*gur(vec2(x*17.,da.w+t*1.4)));}
float kir(float x){return smoothstep(0.,.34,da.z*1.45-.55*gur(vec2(x*1.9+3.,da.w*1.7)));}
`,B=`const int N=14;uniform vec4 S[N],U[N];uniform int sn;
/* parmak, balık, yunus: kısa çizgi parçaları */
float ciz(int i){vec2 k=vec2(asp,1.);float f=bas(S[i].w-hz);vec2 a=S[i].xy*k,b=S[i].zw*k,p=v*k;a.y/=f;b.y/=f;p.y/=f;vec2 q=b-a;float h=clamp(dot(p-a,q)/(dot(q,q)+1e-7),0.,1.);float r=U[i].x*ol(S[i].w-hz);vec2 e=p-a-q*h;return exp(-dot(e,e)/(r*r));}
`;
 const P=(f,a='')=>GL.prog(g,T,O+a+f);
 this.p={hiz:P(`uniform sampler2D V,E;void main(){vec2 k=vec2(asp,1.);vec2 u=texture(V,v).xy;u=texture(V,v-u*dt/k).xy*exp(-dt*.9);float e=texture(E,v).x;
  float d=v.y-hz;vec2 q=v*k*vec2(9.,15.)/max(ol(d),.2)*.6;float a=fb(q+t*.22),b=fb(q+vec2(.12,0.)+t*.22),c=fb(q+vec2(0.,.12)+t*.22);u+=vec2(c-a,a-b)*(.5+3.4*min(e,1.4))*dt;
  for(int i=0;i<sn;i++)u=mix(u,U[i].zw,clamp(ciz(i)*1.1,0.,.85)*step(.0001,abs(U[i].z)+abs(U[i].w)));
  if(da.y>0.&&da.z>.02&&d>0.){float x=v.x*asp,m=exp(-pow((d-on(x)+.01)/(.018+da.y*.35),2.))*kir(x);u=mix(u,vec2((gur(vec2(x*14.,t*3.))-.5)*.16,.20+.10*gur(vec2(x*23.,t*2.))),m*.5);}
  o=vec4(d<0.?vec2(0.):u,0.,1.);}`,B),
  sap:P('uniform sampler2D V;uniform vec2 px;void main(){o=vec4(.5*(texture(V,v+vec2(px.x,0.)).x-texture(V,v-vec2(px.x,0.)).x+texture(V,v+vec2(0.,px.y)).y-texture(V,v-vec2(0.,px.y)).y));}'),
  bas:P('uniform sampler2D V,Q;uniform vec2 px;void main(){o=vec4((texture(Q,v+vec2(px.x,0.)).x+texture(Q,v-vec2(px.x,0.)).x+texture(Q,v+vec2(0.,px.y)).x+texture(Q,v-vec2(0.,px.y)).x-texture(V,v).x)*.25);}'),
  egim:P('uniform sampler2D V,Q;uniform vec2 px;void main(){vec2 u=texture(V,v).xy-.5*vec2(texture(Q,v+vec2(px.x,0.)).x-texture(Q,v-vec2(px.x,0.)).x,texture(Q,v+vec2(0.,px.y)).x-texture(Q,v-vec2(0.,px.y)).x);o=vec4(u,0.,1.);}'),
  halka:P(`uniform sampler2D V;uniform vec2 px;void main(){float d=v.y-hz;vec2 c=texture(V,v).xy;float l=texture(V,v-vec2(px.x,0.)).x,r=texture(V,v+vec2(px.x,0.)).x,u=texture(V,v-vec2(0.,px.y)).x,a=texture(V,v+vec2(0.,px.y)).x;
  float s=ol(d)*.62,f=bas(d);float h=2.*c.x-c.y+s*s*(l+r-2.*c.x)+s*s*f*f*(u+a-2.*c.x);h=mix(c.x,h,.991);h*=.9985;
  for(int i=0;i<sn;i++)h-=ciz(i)*min(U[i].y,1.6)*(.012+.034*cos(t*27.+float(i)));
  h*=smoothstep(0.,.02,d)*(1.-smoothstep(.93,1.,v.y));o=vec4(clamp(h,-1.,1.),c.x,0.,1.);}`,B),
  isik:P(`uniform sampler2D V,E,Hh;uniform vec2 px;void main(){vec2 k=vec2(asp,1.);float d=v.y-hz;vec2 u=texture(V,v).xy;vec2 e=texture(E,v-u*dt/k).xy;
  vec2 b=.25*(texture(E,v-u*dt/k+vec2(px.x,0.)).xy+texture(E,v-u*dt/k-vec2(px.x,0.)).xy+texture(E,v-u*dt/k+vec2(0.,px.y)).xy+texture(E,v-u*dt/k-vec2(0.,px.y)).xy);e=mix(e,b,.06);
  /* hızlı ışık söner, zayıf duman gibi iz biraz daha kalır */
  float ek=0.;for(int i=0;i<sn;i++)ek+=ciz(i)*U[i].y*(.55+.9*gur(v*k*vec2(60.,100.)+t*7.));
  vec2 h=texture(Hh,v).xy;ek+=.55*max(abs(h.x-h.y)*ol(d)-.004,0.)*step(0.,d);
  if(da.y>0.&&da.z>.02&&d>0.){float x=v.x*asp,z=(d-on(x))/max(da.y,.004),K=kir(x);ek+=K*(.34*exp(-z*z*9.)*(.25+1.2*gur(vec2(x*26.,v.y*50.-t*2.)))+.10*exp(-pow((z+1.6)/1.5,2.))*step(z,.3)*fb(vec2(x*20.,v.y*44.)));}
  if(da.y<0.){float x=v.x*asp,q=v.y-(-da.y+.030*(gur(vec2(x*3.1,da.w))-.5)+.013*(gur(vec2(x*11.,da.w+2.))-.5));ek+=.5*da.z*exp(-pow(q/.0075,2.))*(.3+gur(vec2(x*50.,t*2.)))+.05*da.z*smoothstep(.0,-.02,q)*smoothstep(-.14,-.03,q)*smoothstep(.45,.75,fb(vec2(x*16.,v.y*42.)));}
  e.x=min(e.x*exp(-dt*1.55)+ek*dt*60.*.11,2.4);e.y=min(e.y*exp(-dt*.50)+(ek*.022+e.x*.016)*dt*60.,.9);
  float kum=smoothstep(.86,.90,v.y);e.x*=1.-kum*dt*.6;o=vec4(max(e,0.)*step(-.004,d),0.,1.);}`,B)};
 const R=`uniform sampler2D E,Hh,F,Y;uniform vec2 en;uniform vec4 fo,yu,yv;
/* fotoğraftan ölçülen renk yolu: koyu mavi, gök mavisi, buz beyazı */
vec3 renk(float e){e=max(e,0.);vec3 c=vec3(.004,.050,.135)*min(e*2.2,1.)+vec3(.012,.235,.50)*smoothstep(.10,.75,e)+vec3(.24,.42,.36)*smoothstep(.55,1.5,e)+vec3(.33,.26,.12)*smoothstep(1.2,2.7,e);return c;}
/* tek tek canlılar: 20 milisaniyede yanar, onda bir saniyede söner */
vec3 kiv(vec2 p,float ek){vec3 c=vec3(0.);float d=p.y-hz,s0=max(d+.10,.04);for(int i=0;i<4;i++){float fi=float(i),n=(i==0?21.:i==1?34.:i==2?55.:84.);vec2 q=vec2((p.x-.5)*asp/s0,log(s0)*1.22)*n+fi*17.3+vec2(0.,fi*3.);vec2 ic=floor(q),r=h2(ic+fi*31.),fr=fract(q)-.18-.64*r;float ra=h1(ic+7.7+fi);
  vec2 cp=(ic+.18+.64*r-fi*17.3-vec2(0.,fi*3.))/n;float cy=exp(cp.y/1.22);vec2 mp=vec2(cp.x*cy/asp+.5,cy-.10+hz);float e=textureLod(E,clamp(mp,0.,1.),0.).x+ek;
  float T=.22+.75*ra,a=fract(t/T+r.x*5.),y=smoothstep(0.,.05,a)*exp(-a*T/.105);float var=smoothstep(ra*.85,ra*.85+.16,e*1.15)*step(h1(ic*1.7+fi+3.3),.58);
  float L=length(fr*vec2(1.,1.15)),cap=(.055+.055*r.y)*(i<2?1.:1.25);float px=n/(s0*en.y);cap=max(cap,px*.75);float g=smoothstep(cap+px*.8,cap-px*.5,L)*1.35+.36*exp(-L*L/(cap*cap*7.));
  c+=var*(y*1.15+.16*min(e,1.))*g*mix(vec3(.16,.62,1.),vec3(.78,.96,1.),smoothstep(.3,1.4,e+.5*y*r.y));}return c;}
`;
 this.p.son=mod?P(R+`
vec3 gk(vec2 q,float l){vec2 u=vec2(fo.x+(q.x-.5)*fo.z,1.-(hz-q.y)*fo.w);return textureLod(F,clamp(u,0.,1.),l).rgb;}
vec3 yunus(vec2 p,float ay,inout vec3 c,float g){vec2 q=(p-yu.xy)*vec2(asp,1.);if(ay>0.)q.y=-q.y;float s=sin(-yu.z),k=cos(-yu.z);q=mat2(k,s,-s,k)*q/yu.w;vec2 u=vec2(q.x+.5,q.y*1.1413+.5);if(u.x<.0||u.x>1.||u.y<0.||u.y>1.)return c;vec4 a=texture(Y,u);float l=a.r;
  float alt=smoothstep(.05,1.,dot(vec2(-s,k),vec2(q.x,q.y))*1.6+.55);float ken=1.-smoothstep(.0,.9,texture(Y,u+vec2(.0,.012)).a*texture(Y,u+vec2(.012,0.)).a);
  vec3 b=vec3(.035,.050,.068)*(l*1.5+.08)+renk(.62)*l*l*2.3*alt+vec3(.04,.24,.46)*ken*ken*alt*(.35+l)+renk(.9)*pow(l,5.)*3.;c=mix(c,b,a.a*g);return c;}
void main(){vec2 p=vec2(v.x,1.-v.y);vec2 k=vec2(asp,1.);float d=p.y-hz,x=p.x*asp;vec3 c;
 if(d<0.){c=gk(p,0.);float s=max(c.r,max(c.g,c.b));c*=1.+.5*smoothstep(.25,.7,s)*(sin(t*5.+h1(floor(p*90.))*40.))*step(p.y,hz-.10);c=c*1.06;c=mix(c,vec3(.020,.040,.060),.55*exp(d*46.));}
 else{float s=ol(d),D=d+.012;vec2 W=vec2((p.x-.5)*asp/D,1./D);
  /* yüzeyin eğimi: kendi dalgacıkları + parmağın halkaları */
  float uz=smoothstep(.0,.16,d);vec2 n=vec2(0.);float e0=.09;for(int i=0;i<3;i++){float f=(i==0?1.4:i==1?3.6:8.4);vec2 q=W*vec2(f,f*.62)+vec2(t*.16*f,t*(.34+.1*f));float a=gur(q),b=gur(q+vec2(e0*3.,0.)),e=gur(q+vec2(0.,e0*3.));n+=vec2(b-a,e-a)*(i==0?.9:i==1?.8:.55)*(i==2?uz:1.);}
  vec2 ph=1./vec2(textureSize(Hh,0));float hr=textureLod(Hh,p+vec2(ph.x,0.),0.).x-textureLod(Hh,p-vec2(ph.x,0.),0.).x,hu=textureLod(Hh,p+vec2(0.,ph.y),0.).x-textureLod(Hh,p-vec2(0.,ph.y),0.).x;vec2 hn=vec2(hr,hu)*2.6;n=n*.55+hn;
  float F0=mix(.16,.92,exp(-d*7.5));vec2 ry=vec2(p.x+n.x*.085*(.4+s),hz-d*.62-abs(n.y)*.10-.006);vec3 g=gk(ry,2.5)*.6+gk(ry+vec2(n.x*.03,-.05),4.)*.6;
  c=vec3(.006,.017,.026)*(1.+1.2*exp(-d*9.))+g*F0*(.62+.9*max(n.y,-.4));c+=vec3(.030,.052,.070)*smoothstep(.12,.75,n.y+abs(hn.x)*.7)*(.35+.65*s);
  /* uzakta kendiliğinden kırılan küçük tepeler */
  float uk=smoothstep(.70,.86,gur(vec2(W.x*.55+t*.05,W.y*1.4+t*.5)))*smoothstep(.45,.8,gur(vec2(W.x*2.2,W.y*3.+t*.6)));uk*=exp(-pow((d-.055)/.05,2.));c+=renk(uk*.55);
  /* kum */
  float kx=.905+.016*(gur(vec2(x*2.3,2.))-.5)+.006*(gur(vec2(x*9.,5.))-.5);float su=kx;if(da.y<0.)su=max(su,-da.y+.030*(gur(vec2(x*3.1,da.w))-.5)+.013*(gur(vec2(x*11.,da.w+2.))-.5));
  float kum=smoothstep(su-.004,su+.010,p.y);if(kum>0.){float t1=gur(p*k*vec2(420.,640.)),t2=fb(p*k*vec2(16.,34.));vec3 ks=vec3(.046,.040,.036)*(.55+.55*t1)*(.5+.9*t2);float is=smoothstep(.10,.0,p.y-su);ks=mix(ks,g*.5+vec3(.010,.014,.018),.55*is);c=mix(c,ks,kum);}
  /* suyun içindeki ışık: yumuşak yayılma + keskin çekirdek */
  vec2 kr=n*.006*s;float e1=textureLod(E,p+kr,0.).x,e2=textureLod(E,p+kr,2.4).x,e4=textureLod(E,p,4.6).x,ys=textureLod(E,p+kr,1.).y;float lif=.62+.76*fb(vec2(x*46.,p.y*92.)/s+t*.5);
  vec2 lq=vec2(x*13.,p.y*30.)/max(s,.25)*.8;lq+=1.6*vec2(gur(lq*.6+t*.12),gur(lq*.6+9.-t*.10));float l1=1.-abs(2.*gur(lq)-1.),l2=1.-abs(2.*gur(lq*2.3+5.)-1.),lac=pow(l1,4.)*.9+pow(l2,5.)*.6;lif*=mix(1.,.40+1.75*lac,smoothstep(.20,.75,e1));
  float ee=(e1*.56*lif+e2*.24*(.5+.5*lif)+e4*.16+ys*.30*lif)*(1.+1.3*clamp(n.y*.8+hn.y,-.45,.8))*mix(1.,.42,kum);c+=renk(ee);
  /* kırılan dalga */
  float ekk=0.;if(da.y>.001&&da.z>=0.){float f=on(x),b=boy(x),K=kir(x),z=(f-d)/b;if(z>-.0&&z<1.){float ust=smoothstep(1.,.80,z);vec3 yz=vec3(.006,.020,.028)+gk(vec2(p.x,hz*.55),5.)*.35*z*(1.-z)*2.;float tel=fb(vec2(x*58./(.35+s)+gur(vec2(x*9.,t))*2.,z*1.7-t*1.3)),dz=pow(z,1.6);
    float e=K*(.10+.80*dz*smoothstep(.22,.72,tel)+.75*smoothstep(.72,.97,z)*(.45+tel)+.55*exp(-z*7.)*gur(vec2(x*40.,t*4.)));c=mix(c,yz+c*.35,ust*smoothstep(0.,.35,z)*(.75-.3*K));c+=renk(e*1.25)*smoothstep(1.02,.93,z);ekk=e*.55;}
   else{float q=z<0.?-z:z-1.;c+=renk(K*.42*exp(-q*(z<0.?4.5:9.))*(.5+gur(vec2(x*16.,t*2.))));if(z>=1.&&z<1.5)ekk=K*.5*smoothstep(1.35,1.,z);}}
  c+=kiv(p,ekk);}
 /* yunus: gerçek fotoğraftan, alttan suyun ışığı vurur */
 if(yv.x>0.){if(p.y<yv.y+.004*sin(p.x*60.+t*6.))c=yunus(p,-1.,c,smoothstep(0.,.006,yv.y-p.y+.006));else{vec2 m=vec2(p.x+(gur(vec2(p.y*90.,t*3.))-.5)*.03,2.*yv.y-p.y);vec3 a=c;a=yunus(m,-1.,a,1.);c=mix(c,a,.22*exp(-(p.y-yv.y)*14.));}}
 c=1.-exp(-c*1.42);c*=1.-.28*pow(length((p-vec2(.5,.6))*vec2(.9,.8)),2.2);c+=(h1(gl_FragCoord.xy+fract(t)*61.)-.5)*.020;o=vec4(pow(max(c,0.),vec3(.93)),1.);}`):P(R+`
void main(){vec2 p=vec2(v.x,1.-v.y);vec2 u=fo.xy+p*fo.zw;vec3 c=texture(F,u).rgb;float d=p.y-hz;
 float m=smoothstep(.05,.30,c.b-c.r*.80)*smoothstep(0.,.06,d);vec2 hn=vec2(0.),ph=1./vec2(textureSize(Hh,0));hn.x=textureLod(Hh,p+vec2(ph.x,0.),0.).x-textureLod(Hh,p-vec2(ph.x,0.),0.).x;hn.y=textureLod(Hh,p+vec2(0.,ph.y),0.).x-textureLod(Hh,p-vec2(0.,ph.y),0.).x;
 vec2 w=vec2(sin(p.y*70.+t*1.5)+sin(p.y*31.-t*1.1),sin(p.x*22.+t*1.2))*.0009*smoothstep(0.,.2,d);c=texture(F,u+(w*m+hn*.02)*fo.zw).rgb;
 /* fotoğraftaki ışıklar tek tek kırpışır */
 vec2 q=u*vec2(150.,262.);vec2 i=floor(q);float ra=h1(i),T=.8+1.6*ra,a=fract(t/T+ra*9.),l=smoothstep(.40,.95,c.b)*m;vec2 qf=fract(q)-.3-.4*h2(i+3.);float yv1=smoothstep(0.,.06,a)*exp(-a*T/.42)*exp(-dot(qf,qf)*13.);float gn=gur(u*vec2(9.,16.)+vec2(t*.10,-t*.34));c*=1.+l*(yv1*1.1-.10)+m*(gn-.5)*.60;
 float e1=textureLod(E,p,0.).x,e2=textureLod(E,p,2.4).x,e4=textureLod(E,p,4.6).x,ys=textureLod(E,p,1.).y;vec3 g=renk((e1*.45+e2*.40+e4*.28+ys*.25)*(1.+clamp(hn.y*2.,-.4,.8)))+kiv(p,0.);g=1.-exp(-g*1.4);c=1.-(1.-c)*(1.-g);
 c+=(h1(gl_FragCoord.xy+fract(t)*61.)-.5)*.012;o=vec4(c,1.);}`);
 /* sıçrayan damlalar */
 this.pd=GL.prog(g,'in vec4 a;uniform vec2 b;out float g;void main(){g=a.w;gl_Position=vec4(a.x*2.-1.,1.-a.y*2.,0.,1.);gl_PointSize=a.z*b.x;}','in float g;out vec4 o;void main(){vec2 q=gl_PointCoord*2.-1.;float r=dot(q,q);if(r>1.)discard;float k=exp(-r*7.),h=exp(-r*2.2)-.11;o=vec4((vec3(.80,.97,1.)*k*1.1+vec3(.04,.36,.80)*h*.45)*g,1.);}');
 this.va=g.createVertexArray();this.vd=g.createVertexArray();this.vb=g.createBuffer();g.bindVertexArray(this.vd);g.bindBuffer(g.ARRAY_BUFFER,this.vb);g.bufferData(g.ARRAY_BUFFER,420*16,g.DYNAMIC_DRAW);const l=g.getAttribLocation(this.pd.p,'a');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,4,g.FLOAT,false,0,0);g.bindVertexArray(null);this.dd=new Float32Array(420*4);
 this.f={};this.da=[0,0,0,1];this.yu=[0,0,0,1];this.yv=[0,0];this.dok={}}
fbo(ad,w,h,ic,fr,mip){const g=this.g,e=this.f[ad];if(e&&e.w===w&&e.h===h)return e;if(e)for(const q of e.a){g.deleteTexture(q.t);g.deleteFramebuffer(q.f)}
 const a=[0,1].map(()=>{const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,ic,w,h,0,fr,g.HALF_FLOAT,null);for(const[k,v]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_MIN_FILTER,mip?g.LINEAR_MIPMAP_LINEAR:g.LINEAR]])g.texParameteri(g.TEXTURE_2D,k,v);if(mip)g.generateMipmap(g.TEXTURE_2D);const f=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);g.clearColor(0,0,0,1);g.clear(g.COLOR_BUFFER_BIT);return{t,f}});return this.f[ad]={a,w,h}}
boy(w,h,o){if(!this.g)return;this.W=w;this.H=h;const c=this.c,W=Math.round(w*o),H=Math.round(h*o);if(c.width!==W||c.height!==H){c.width=W;c.height=H}const g=this.g,a=this.as=w/h,n=(h,k=2)=>Math.max(8,Math.round(h*a/k)*k);
 this.fbo('V',n(150),150,g.RG16F,g.RG);this.fbo('Q',n(150),150,g.RG16F,g.RG);this.fbo('X',n(150),150,g.RG16F,g.RG);this.fbo('H',n(420),420,g.RG16F,g.RG);this.fbo('E',n(512),512,g.RG16F,g.RG,1)}
sil(){const g=this.g;for(const k in this.f)for(const q of this.f[k].a){g.bindFramebuffer(g.FRAMEBUFFER,q.f);g.clearColor(0,0,0,1);g.clear(g.COLOR_BUFFER_BIT)}this.S=[];this.D=[]}
/* iz: (x0,y0)-(x1,y1) ekran oranı, r yarıçap, g güç, hız */
iz(x0,y0,x1,y1,r,g,vx=0,vy=0){if(this.S.length<14)this.S.push([x0,y0,x1,y1,r,g,vx,vy])}
damla(x,y,n,g,yay=1){for(let i=0;i<n&&this.D.length<420;i++){const a=-Math.PI/2+(R()-.5)*1.9*yay,v=g*(.25+R()*R()*.95);this.D.push([x+(R()-.5)*.03*yay,y,Math.cos(a)*v,Math.sin(a)*v,1.0+3.4*R()**3,.45+R()*.7,y+R()*.03*yay])}}
gec(p,he,do_,ek){const g=this.g,u=p.u;g.useProgram(p.p);if(he){g.bindFramebuffer(g.FRAMEBUFFER,he.a.f);g.viewport(0,0,he.w,he.h)}else{g.bindFramebuffer(g.FRAMEBUFFER,null);g.viewport(0,0,this.c.width,this.c.height)}
 let i=0;for(const k in do_){if(!u[k])continue;g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,do_[k]);g.uniform1i(u[k],i++)}
 u.asp&&g.uniform1f(u.asp,this.as);u.hz&&g.uniform1f(u.hz,this.hz);u.t&&g.uniform1f(u.t,this.t%600);u.dt&&g.uniform1f(u.dt,this.dt);u.da&&g.uniform4f(u.da,...this.da);he&&u.px&&g.uniform2f(u.px,1/he.w,1/he.h);
 if(u.sn){g.uniform1i(u.sn,this.sn);if(this.sn){g.uniform4fv(u.S,this.Sa);g.uniform4fv(u.U,this.Ua)}}ek&&ek(g,u);g.bindVertexArray(this.va);g.drawArrays(g.TRIANGLES,0,3)}
adim(dt){const g=this.g,f=this.f;this.dt=dt;this.t+=dt;g.disable(g.BLEND);const he=k=>({a:f[k].a[1],w:f[k].w,h:f[k].h}),oku=k=>f[k].a[0].t,dn=k=>f[k].a.reverse();
 const L=this.S;this.sn=L.length;this.Sa=new Float32Array(56);this.Ua=new Float32Array(56);L.forEach((s,i)=>{this.Sa.set(s.slice(0,4),i*4);this.Ua.set(s.slice(4),i*4)});this.S=[];
 this.gec(this.p.hiz,he('V'),{V:oku('V'),E:oku('E')});dn('V');this.gec(this.p.sap,he('X'),{V:oku('V')});dn('X');
 for(let i=0;i<8;i++){this.gec(this.p.bas,he('Q'),{V:oku('X'),Q:oku('Q')});dn('Q')}
 this.gec(this.p.egim,he('V'),{V:oku('V'),Q:oku('Q')});dn('V');
 const n=Math.max(1,Math.min(3,Math.round(dt*110)));for(let i=0;i<n;i++){this.gec(this.p.halka,he('H'),{V:oku('H')});dn('H');if(!i)this.sn0=this.sn;this.sn=0}this.sn=this.sn0;
 this.gec(this.p.isik,he('E'),{V:oku('V'),E:oku('E'),Hh:oku('H')});dn('E');
 for(let i=this.D.length;i--;){const d=this.D[i];d[0]+=d[2]*dt/this.as;d[1]+=d[3]*dt;d[3]+=.95*dt;d[5]-=dt*.35;if(d[1]>d[6]&&d[3]>0||d[5]<=0){if(d[5]>.1&&this.S.length<8&&R()<.5)this.S.push([d[0],d[6],d[0],d[6],.010,.55,0,0]);this.D.splice(i,1)}}}
ciz(){const g=this.g,f=this.f;if(!g||g.isContextLost()||!f.E)return;g.disable(g.BLEND);const e=f.E.a[0].t;g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,e);g.generateMipmap(g.TEXTURE_2D);
 this.gec(this.p.son,null,{E:e,Hh:f.H.a[0].t,F:this.dok.F||null,Y:this.dok.Y||null},(g,u)=>{u.en&&g.uniform2f(u.en,this.c.width,this.c.height);u.fo&&g.uniform4f(u.fo,...this.fo);u.yu&&g.uniform4f(u.yu,...this.yu);u.yv&&g.uniform4f(u.yv,this.yv[0],this.yv[1],0,0)});
 const n=this.D.length;if(n){this.D.forEach((d,i)=>this.dd.set([d[0],d[1],d[4]*2.1,Math.min(1,d[5]*1.5)],i*4));g.useProgram(this.pd.p);g.bindVertexArray(this.vd);g.bindBuffer(g.ARRAY_BUFFER,this.vb);g.bufferSubData(g.ARRAY_BUFFER,0,this.dd,0,n*4);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE);g.uniform2f(this.pd.u.b,this.c.width/this.W,0);g.drawArrays(g.POINTS,0,n);g.disable(g.BLEND)}g.bindVertexArray(null)}
}
