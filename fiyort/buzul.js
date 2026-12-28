'use strict';
/* Fiyort: gerçek yükseklik verisinden (Terrain Tiles) kurulan Geirangerfjord. Bakış, sayfanın sonundaki gerçek fotoğrafın çekildiği yer ve yöndür;
   yüzeyin rengi o fotoğraftan alınır. Buz, akış yönü ve iki kıyıya uzaklığı bilinen bir yüzeydir: alçalır, sonra geri çekilir, arkasından deniz dolar. Birim: metre. */
class Buzul{
 constructor(c){this.c=c;const g=this.g=c.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'});if(!g)return;this.hazir=false;
  c.addEventListener('webglcontextlost',e=>{e.preventDefault();this.hazir=false;this.kayip=1})}
 static K={z:516.6,yaw:-2.1028,pit:-.2278,rol:-.0302,f:1084.1,W:680,H:1024};
 static async oku(u,px){const m=new Image();m.src=u;await new Promise((k,h)=>{m.onload=k;m.onerror=()=>h(Error(u))});if(!px)return m;const c=document.createElement('canvas');c.width=m.naturalWidth;c.height=m.naturalHeight;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(m,0,0);const d=x.getImageData(0,0,c.width,c.height);return d}
 prog(v,f,ad){const g=this.g,p=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,v],[g.FRAGMENT_SHADER,f]]){const q=g.createShader(t);g.shaderSource(q,'#version 300 es\nprecision highp float;precision highp int;precision highp sampler2D;\n'+Buzul.ORT+s);g.compileShader(q);if(!g.getShaderParameter(q,g.COMPILE_STATUS)&&!g.isContextLost())throw Error(ad+' '+g.getShaderInfoLog(q));g.attachShader(p,q)}
  g.bindAttribLocation(p,0,'a');g.bindAttribLocation(p,1,'b');g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS)&&!g.isContextLost())throw Error(ad+' '+g.getProgramInfoLog(p));const u={},n=g.getProgramParameter(p,g.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=g.getActiveUniform(p,i).name;u[a]=g.getUniformLocation(p,a)}return{p,u}}
 doku(b,tek,w,h){const g=this.g,x=g.createTexture();g.bindTexture(g.TEXTURE_2D,x);if(b)g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,g.RGBA,g.UNSIGNED_BYTE,b);else g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,w,h,0,g.RGBA,g.UNSIGNED_BYTE,null);const s=tek?g.REPEAT:g.CLAMP_TO_EDGE;g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,s);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,s);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);if(b)g.generateMipmap(g.TEXTURE_2D);const e=g.getExtension('EXT_texture_filter_anisotropic');if(e)g.texParameterf(g.TEXTURE_2D,e.TEXTURE_MAX_ANISOTROPY_EXT,4);return x}
 /* p: 0 buz çağı, 1 bugün */
 durum(p){const y=(a,b)=>{let v=Math.min(1,Math.max(0,(p-a)/(b-a)));return v*v*(3-2*v)},l=(a,b,v)=>a+(b-a)*v,K=Buzul.K;
  const L=l(l(1330,330,y(0,.44)),150,y(.40,.80)),T=p<.42?l(-16000,4700,Math.max(0,(p-.12)/.30)):l(4700,9900,Math.min(1,(p-.42)/.38));
  return{L,T,z:l(1760,K.z,y(.0,.52)),pit:l(-.36,K.pit,y(.02,.52)),veg:Math.min(1,Math.max(0,(p-.76)/.18)),kar:1-y(.45,.80),son:y(.91,1),bug:y(.0,.5)}}
 static ORT=`
uniform float uT,uL,uZ,uVeg,uKar,uS,uP,uBug;uniform vec2 uPit;/* cos, sin */uniform vec4 uC;/* fotoğraf pikseli -> ekran: ölçek x,y, kayma x,y */
const vec2 YAW=vec2(cos(-2.1028),sin(-2.1028)),ROL=vec2(cos(-.0302),sin(-.0302)),FP=vec2(cos(-.2278),sin(-.2278));const float F=1084.1,KZ=516.6;const vec3 GUN=normalize(vec3(-.324,-.694,.643));
/* dünya -> bakış: x sağ, y yukarı, z ileri */
vec3 bak(vec3 d,vec2 pt){float s=d.x*YAW.x-d.y*YAW.y,f=d.x*YAW.y+d.y*YAW.x,a=f*pt.x+d.z*pt.y,v=-f*pt.y+d.z*pt.x;return vec3(s*ROL.x+v*ROL.y,-s*ROL.y+v*ROL.x,a);}
vec4 ekran(vec3 d){vec3 b=bak(d,uPit);vec2 px=vec2(b.x*F+340.*b.z,-b.y*F+512.*b.z);vec2 n=px*uC.xy+uC.zw*b.z;float N=15.,U=60000.;return vec4(n.x,-n.y,(b.z*(U+N)-2.*U*N)/(U-N),b.z);}
vec2 fotoUv(vec3 w){vec3 b=bak(vec3(w.xy,w.z-KZ),FP);return vec2(b.x/b.z*F+340.,-b.y/b.z*F+512.)/vec2(680.,1024.);}
float buzYuz(float D,float P,float h){float d=D-uT-190.*(1.-P*P)*-1.-150.;float s=uL+.012*(D-9000.);float u=d<0.?-60.:46.+15.5*sqrt(d);return min(s,u);}
`;
 async yukle(A='fiyort/'){const g=this.g;if(!g||this.hazir)return;const[y,a,isik,tem,bug]=await Promise.all([Buzul.oku(A+'yer.webp',1),Buzul.oku(A+'akis.webp',1),Buzul.oku(A+'isik.avif'),Buzul.oku(A+'temiz.avif'),Buzul.oku(A+'bugun.avif')]);
  const NA=y.width,NR=y.height,YA=24*Math.PI/180,R0=25,R1=32000,V=new Float32Array(NA*NR*8),yaw=Buzul.K.yaw,Re=6371000/.87;
  for(let i=0;i<NA;i++){const az=yaw+(i/(NA-1)*2-1)*YA,sx=Math.sin(az),sy=Math.cos(az);let enb=-9;for(let j=0;j<NR;j++){const r=R0*Math.pow(R1/R0,j/(NR-1)),k=j*NA+i,q=k*4,e=k*8;let h=(y.data[q]*256+y.data[q+1])*.04-40;const eg=r*r/2/Re,t=(Math.max(h,0)-eg-Buzul.K.z)/r;V[e]=sx*r;V[e+1]=sy*r;V[e+2]=h;V[e+3]=eg;V[e+4]=(a.data[q]*256+a.data[q+1])*.3;{const w=(NR*NA+k)*4;V[e+5]=(a.data[w]*256+a.data[w+1])/32767-1}V[e+6]=a.data[q+2]/255;V[e+7]=t>enb-.012?1:0;enb=Math.max(enb,t)}}
  const I=new Uint32Array((NA-1)*(NR-1)*6);let n=0;for(let j=NR-2;j>=0;j--)for(let i=0;i<NA-1;i++){const k=j*NA+i;I[n++]=k;I[n++]=k+1;I[n++]=k+NA;I[n++]=k+1;I[n++]=k+NA+1;I[n++]=k+NA}this.n=n;
  this.va=g.createVertexArray();g.bindVertexArray(this.va);const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,V,g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,4,g.FLOAT,false,32,0);g.enableVertexAttribArray(1);g.vertexAttribPointer(1,4,g.FLOAT,false,32,16);const ib=g.createBuffer();g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,ib);g.bufferData(g.ELEMENT_ARRAY_BUFFER,I,g.STATIC_DRAW);
  this.bos=g.createVertexArray();g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL,g.NONE);
  this.t={isik:this.doku(isik),tem:this.doku(tem),bug:this.doku(bug)};
  const TAM='out vec2 v;void main(){v=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(v*2.-1.,0.,1.);}';
  /* buz yüzeyinin döşenen ayrıntısı: r dalgalı yükseklik, g çatlaklar, b ince kar, a leke */
  const PD=this.prog(TAM,`in vec2 v;out vec4 o;
float h1(vec2 q,float n){q=mod(q,n);vec3 p=fract(vec3(q.xyx)*vec3(.1031,.1030,.0973)+n*.013);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float gu(vec2 q,float n){vec2 i=floor(q),f=fract(q);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h1(i,n),h1(i+vec2(1,0),n),f.x),mix(h1(i+vec2(0,1),n),h1(i+1.,n),f.x),f.y);}
float fb(vec2 q,float n){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*gu(q*n,n);n*=2.;a*=.5;}return s;}
/* yarık: enine uzanan, uçları incelen, eğri çizgiler */
float ya(vec2 q,float nx,float ny,float t){float s=0.;vec2 w=vec2(fb(q+t,4.)-.5,fb(q+.37+t,4.)-.5);q+=w*vec2(.055,.05);float X=q.x*nx;for(int i=0;i<3;i++){float k=floor(X)+float(i)-1.;float r=h1(vec2(k,7.+t*9.),nx);float Y=q.y*ny+r*ny;float c=floor(Y),f=fract(Y);float u=h1(vec2(k,c),nx*ny);float bo=.30+.5*u;float e=abs(f-.5)*2.;float g=smoothstep(bo,bo*.35,e)*step(.34,h1(vec2(k+3.,c),nx*ny));float ge=(.05+.13*u)*g;float d=abs(X-(k+.5+(r-.5)*.7));s=max(s,smoothstep(ge+.05,ge*.45,d)*g);}return s;}
void main(){o=vec4(fb(v,5.),max(ya(v,16.,5.,.1),.8*ya(v,34.,9.,.6)),fb(v,24.),fb(v+.4,3.));}`,'doku');
  const D=this.t.det=this.doku(null,1,1024,1024),fb=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,fb);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,D,0);g.viewport(0,0,1024,1024);g.disable(g.DEPTH_TEST);g.useProgram(PD.p);g.bindVertexArray(this.bos);g.drawArrays(g.TRIANGLES,0,3);g.bindFramebuffer(g.FRAMEBUFFER,null);g.bindTexture(g.TEXTURE_2D,D);g.generateMipmap(g.TEXTURE_2D);
  const VS=k=>`in vec4 a;in vec4 b;out vec3 w;out vec4 q;out float hy;void main(){float D=b.x,P=b.y,h=a.z;hy=h;q=b;float z=${k};w=vec3(a.xy,z-a.w);gl_Position=ekran(vec3(a.xy,z-a.w-uZ));}`;
  const PUS=`vec3 pus(vec3 c,float d,float z){float k=1.-exp(-d/mix(15000.,26000.,uBug));k*=1.-.45*smoothstep(600.,1700.,z);return mix(c,mix(vec3(.80,.865,.925),vec3(.87,.90,.91),uBug),k*(.92));}
vec2 kutup(vec3 w){float r=length(w.xy),a=atan(w.x,w.y)+2.1028;a-=6.2831853*floor(a/6.2831853+.5);return vec2(a/.8377580+.5,log(r/25.)/log(32000./25.));}`;
  this.PY=this.prog(VS('h'),`in vec3 w;in vec4 q;in float hy;out vec4 o;uniform sampler2D isik,tem,det;${PUS}
void main(){if(length(w.xy)<950.&&q.y>.2&&uZ<700.)discard;float d=length(w-vec3(0.,0.,uZ));vec3 I=texture(isik,kutup(w)).rgb;vec2 uv=fotoUv(w);vec3 f=texture(tem,uv).rgb;float gv=smoothstep(.25,.75,q.w)*step(0.,uv.y)*step(uv.y,1.);
 float l=dot(f,vec3(.3,.59,.11)),lb=dot(textureLod(tem,uv,6.).rgb,vec3(.3,.59,.11)),dt=mix(1.,clamp(l/(lb+.02),.25,2.2),gv);
 vec4 n1=texture(det,vec2(w.x*.8-w.y*.6,w.z*1.2+w.x*.35+w.y*.5)/1100.),n2=texture(det,vec2(w.x+w.y,w.z*1.7)/260.);
 vec2 ty=vec2(w.x*.75-w.y*.55,w.z*1.5+w.x*.3+w.y*.4)/460.;float r0=texture(det,ty).r*.65+texture(det,ty*3.7).r*.35,r1=texture(det,ty+vec2(-.007,.016)).r*.65+texture(det,ty*3.7+vec2(-.007,.016)).r*.35;float is=clamp(I.r*.95+.05+(r1-r0)*2.6*(.25+I.r),0.,1.3);vec3 tas=mix(vec3(.36,.355,.36),vec3(.52,.50,.475),smoothstep(.35,.6,n1.a))*(.72+.56*n2.b);vec3 c=tas*(vec3(.36,.43,.52)*(.35+.65*I.g)+vec3(1.18,1.08,.95)*is)*pow(dt,1.7);
 /* kar: yatık ve yüksek yerlerde, buz çekildikçe erir */
 float esik=mix(1500.,min(uL-120.,900.),uKar);float kr=smoothstep(esik-180.,esik+260.,hy+(n1.r-.5)*340.)*smoothstep(mix(.55,.30,uKar),mix(.82,.62,uKar),I.b+(n2.r-.5)*.5+(n1.b-.5)*.25)*mix(.35,1.,uKar);
 c=mix(c,(vec3(.60,.71,.84)*(.45+.55*I.g)+vec3(.62,.56,.48)*is)*(.86+.14*n2.b),kr*.95);
 /* buzun yeni bıraktığı şerit: ıslak, koyu, tozlu */
 float bs=buzYuz(q.x,q.y,hy);c*=1.-.35*smoothstep(70.,0.,hy-bs)*step(bs,hy+1.);
 float v=clamp((uVeg*2.1-clamp(hy/1300.,0.,1.)*.55-n1.r*.55)/.45,0.,1.);c=pus(c,d,w.z);c=mix(c,f,v*mix(.0,1.,gv));if(uVeg>.98)c=f;o=vec4(c,1.);}`,'yer');
  this.PB=this.prog(VS('buzYuz(D,P,h)'),`in vec3 w;in vec4 q;in float hy;out vec4 o;uniform sampler2D isik,det;${PUS}
float yh(vec2 f){return texture(det,f/3900.).r*70.+texture(det,f/700.+.3).r*4.5+texture(det,f/150.+.7).r*.5;}
void main(){float S=buzYuz(q.x,q.y,hy);float uc=q.x-uT-190.*(1.-q.y*q.y)*-1.-150.;{vec2 fk=vec2(q.x,q.y*620.);uc-=70.+95.*(texture(det,fk/620.).r-.5)*2.+46.*(texture(det,fk/170.).r-.5)*2.;}if(uc<0.||S<-20.)discard;float ka=S-hy;if(ka<-2.)discard;
 float d=length(w-vec3(0.,0.,uZ));vec3 I=texture(isik,kutup(w)).rgb;float vd=smoothstep(760.,520.,uL)*q.z;/* vadi buzulu mu */
 vec2 fw=vec2(q.x,q.y*620.),xy=w.xy*mat2(.5,.866,-.866,.5),f=mix(xy,fw,step(.5,vd));
 float e=max(3.,d*.004);float h0=yh(f),hx=yh(f+vec2(e,0.)),hy_=yh(f+vec2(0.,e));
 /* yarıkların yoğunluğu: burna, kenara ve basamaklara doğru artar */
 vec4 A=texture(det,f/3400.);float bur=smoothstep(2600.,150.,uc),ken=smoothstep(.62,.92,abs(q.y))*vd;float yg=clamp(smoothstep(.50,.66,A.a)*.95+bur*.9+ken*.7,0.,1.);
 const vec2 YO=vec2(330.,520.);vec2 yf=f/YO;float ya_=smoothstep(1500.,500.,d)*vd;float c0=mix(texture(det,yf).g,texture(det,yf*2.9+.37).g,ya_),c1=mix(texture(det,yf+vec2(e*.5,0.)/YO).g,texture(det,yf*2.9+.37+vec2(e*1.45,0.)/YO).g,ya_);float yr=c0*yg*smoothstep(9000.,2500.,d)*mix(1.,(.55+.45*smoothstep(400.,1300.,d))*smoothstep(.42,.60,texture(det,fw/vec2(1500.,1100.)+.61).r+.10*bur),vd);
 vec3 N=normalize(vec3(-(hx-h0)/e*1.9-(c1-c0)*yg*1.6,-(hy_-h0)/e*1.9,1.));vec3 G=normalize(mix(vec3(-.52,-.62,.52),vec3(.62,-.45,.55),vd));
 float is=clamp(dot(N,G)*1.38,0.,1.25);is*=.58+.55*smoothstep(.36,.60,texture(det,w.xy/9000.+.13).r);is*=mix(1.,.30+.70*I.r,.75*smoothstep(1100.,600.,uL));
 vec4 n=texture(det,f/95.);vec3 kar=mix(vec3(.905,.93,.955),vec3(.79,.825,.84),smoothstep(700.,380.,uL)*.95);kar*=.93+.14*n.b;
 kar*=1.-.26*vd*smoothstep(.50,.72,texture(det,fw/vec2(520.,300.)+.2).r*.6+texture(det,fw/90.).r*.4);
 vec3 c=kar*(vec3(.43,.55,.68)*(.6+.4*I.g)+vec3(.71,.655,.57)*is);
 c=mix(c,vec3(.10,.33,.47)*(.55+.6*is),smoothstep(.12,.85,yr)*.88);
 /* orta buzultaş şeritleri: akış boyunca uzanan taş ve toz */
 float wo=(texture(det,vec2(q.x/6200.,.31)).r-.5)*.34,ku=texture(det,fw/vec2(1900.,420.)).r,ki=texture(det,fw/vec2(420.,70.)).r;float yy=q.y+wo+(ku-.5)*.09,m=0.;
 float ta0=texture(det,fw/vec2(210.,120.)).r,ta1=texture(det,fw/vec2(46.,30.)).b;m=max(m,smoothstep(.115,.0,abs(yy+.34)));m=max(m,.95*smoothstep(.13,.0,abs(yy-.40)));m=max(m,.42*smoothstep(.05,.0,abs(yy+.02)));m=smoothstep(.27,.95,m*(.62+.5*ki)+(ta0-.5)*.55+(ta1-.5)*.42)*.80;m*=vd*smoothstep(820.,520.,uL);
 float to=clamp(m+smoothstep(.80,1.,abs(q.y)+(n.r-.5)*.2)*vd*.75+smoothstep(34.,2.,ka)*.65*smoothstep(1250.,900.,uL),0.,.9);
 c=mix(c,mix(vec3(.25,.24,.235),vec3(.47,.45,.43),n.r*.5+ta1*.5)*(.45+.75*is),to);
 /* denize kopan mavi duvar */
 float dv=smoothstep(46.,8.,uc);float cz=texture(det,vec2(fw.y/210.,w.z/160.)).g*.5+texture(det,vec2(fw.y/60.,w.z/300.)).b;c=mix(c,mix(vec3(.12,.40,.55),vec3(.66,.85,.93),clamp(cz*1.1-.12+w.z/160.,0.,1.)),dv*.92);
 o=vec4(pus(c,d,w.z),1.);}`,'buz');
  this.PS=this.prog(VS('0.'),`in vec3 w;in vec4 q;in float hy;out vec4 o;uniform sampler2D tem,det;${PUS}
void main(){if(hy>3.&&!(length(w.xy)<950.&&q.y>.2))discard;float d=length(w-vec3(0.,0.,uZ));vec3 f=texture(tem,fotoUv(w)).rgb;float l=dot(f,vec3(.3,.59,.11));
 vec3 sut=mix(f*vec3(.80,1.06,1.10),vec3(.46,.665,.67)*(.20+1.16*l),.72);float ta=1.-smoothstep(.0,.9,uVeg);vec3 c=mix(f,sut,ta);
 float uc=uT+150.-190.*(1.-q.y*q.y)-q.x;
 /* buz duvarının yansıması ve önündeki kırık buzlar */
 vec2 fw=vec2(q.x,q.y*620.);float rf=smoothstep(620.,0.,uc)*(.5+.6*texture(det,vec2(fw.y/260.,.2)).b);c=mix(c,vec3(.62,.79,.86),clamp(rf*.62,0.,1.)*ta);
 float yk=smoothstep(3600.,60.,uc)*(1.-smoothstep(.0,.45,uVeg));float bz=0.,bg=0.;for(int i=0;i<3;i++){float s=i==0?47.:i==1?31.:13.;vec2 g=fw/s+vec2(uS*.02,float(i)*17.),ci=floor(g);vec2 r=fract(sin(vec2(dot(ci,vec2(127.1,311.7)),dot(ci,vec2(269.5,183.3))))*43758.545);float kum=smoothstep(.40,.62,texture(det,fw/1700.+float(i)*.2).r+yk*.12);float va=step(1.-(i==0?.05:i==1?.17:.30)*yk*yk*kum,fract(r.x*7.3+r.y*3.1));vec2 k=(fract(g)-.5-(r-.5)*.5);k=vec2(k.x*ROL.x+k.y*(r.x-.5),k.y-k.x*(r.y-.5));float an=atan(k.y,k.x);float ra=.10+.20*r.x*r.x+.045*sin(an*3.+r.y*6.)+.03*sin(an*7.+r.x*9.);float al=va*smoothstep(ra+.05,ra-.05,length(k));if(al>bz){bz=al;bg=.70+.32*smoothstep(-.12,.16,k.x-k.y*.6);}}
 c=mix(c,vec3(.88,.94,.97)*bg,bz*smoothstep(8000.,3000.,d));
 c=mix(pus(c,d,0.),c,1.-ta);if(uVeg>.98)c=f;o=vec4(c,1.);}`,'su');
  this.PG=this.prog(TAM,`in vec2 v;out vec4 o;uniform sampler2D tem,det;
void main(){vec2 n=vec2(v.x*2.-1.,-(v.y*2.-1.));vec2 px=(n-uC.zw)/uC.xy;vec2 u=(px-vec2(340.,512.))/F;/* ekran yönü -> fotoğraf */
 vec2 r=vec2(u.x*ROL.x+u.y*ROL.y,0.);float X=u.x,Y=-u.y;float s=X*ROL.x-Y*ROL.y,t=X*ROL.y+Y*ROL.x;float f=uPit.x-t*uPit.y,z=uPit.y+t*uPit.x;vec3 dn=vec3(s*YAW.x+f*YAW.y,-s*YAW.y+f*YAW.x,z);vec3 b=bak(dn,FP);vec2 uv=vec2(b.x/b.z*F+340.,-b.y/b.z*F+512.)/vec2(680.,1024.);vec2 u2=vec2(clamp(uv.x*.62+.02,.0,1.),clamp(.088-.085*(1.-exp(-max(.16-uv.y,0.)*3.6)),.003,.088));float gk=smoothstep(.1,.9,uVeg);uv=mix(u2,clamp(uv,.002,.998),gk);
 vec3 c=texture(tem,uv).rgb;float l=dot(c,vec3(.3,.59,.11));vec2 yu=dn.xy/(max(dn.z,0.)+.09);float bu=texture(det,yu*.021+.2).r*.62+texture(det,yu*vec2(.074,.066)+.5).r*.38;float ac=smoothstep(.43,.60,bu);vec3 k=mix(mix(vec3(.72,.82,.90),vec3(.47,.64,.81),smoothstep(.0,.30,dn.z)),mix(vec3(.955,.965,.97),vec3(.80,.845,.885),smoothstep(.56,.74,bu)),ac*.92+.04);k=mix(vec3(.89,.915,.935),k,smoothstep(.0,.085,dn.z));o=vec4(mix(k,c,smoothstep(.1,.9,uVeg)),1.);}`,'gok');
  this.PF=this.prog(TAM,`in vec2 v;out vec4 o;uniform sampler2D bug,det;void main(){vec2 n=vec2(v.x*2.-1.,-(v.y*2.-1.));vec2 uv=(n-uC.zw)/uC.xy/vec2(680.,1024.);float g=texture(det,uv*vec2(5.,7.)).b*.5+texture(det,uv*vec2(1.6,2.2)).r*.5;float a=smoothstep(g-.02,g+.16,uP*1.25-.02+(uv.y-.75)*.12*(1.-uP));if(uP>.995)a=1.;o=vec4(texture(bug,uv).rgb,a);}`,'foto');
  this.hazir=true}
 bag(P,D,p){const g=this.g,u=P.u;g.useProgram(P.p);let i=0;for(const k in this.t)if(u[k]){g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,this.t[k]);g.uniform1i(u[k],i++)}
  const f=(k,v)=>u[k]&&g.uniform1f(u[k],v);f('uT',D.T);f('uL',D.L);f('uZ',D.z);f('uVeg',D.veg);f('uKar',D.kar);f('uS',this.sa||0);f('uP',D.son);f('uBug',D.bug);u.uPit&&g.uniform2f(u.uPit,Math.cos(D.pit),Math.sin(D.pit));u.uC&&g.uniform4fv(u.uC,this.C)}
 /* fotoğraf ekranı kaplar; ox: yatay hiza */
 kadraj(w,h,ox=.44){const k=Math.max(w/680,h/1024),fx=680*k-w,fy=1024*k-h;this.C=[2*k/w,2*k/h,-2*fx*ox/w-1,-2*fy*.5/h-1]}
 ciz(p,sa){const g=this.g;if(!g||!this.hazir||g.isContextLost())return;this.sa=sa;const D=this.durum(p),c=this.c;g.viewport(0,0,c.width,c.height);g.disable(g.BLEND);g.disable(g.DEPTH_TEST);
  if(D.son<1){g.bindVertexArray(this.bos);this.bag(this.PG,D);g.drawArrays(g.TRIANGLES,0,3);g.enable(g.DEPTH_TEST);g.clear(g.DEPTH_BUFFER_BIT);g.bindVertexArray(this.va);const cz=P=>{this.bag(P,D);g.drawElements(g.TRIANGLES,this.n,g.UNSIGNED_INT,0)};if(D.T<9890)cz(this.PB);cz(this.PY);if(p>.40)cz(this.PS);g.disable(g.DEPTH_TEST)}
  if(D.son>0){g.enable(g.BLEND);g.blendFunc(g.SRC_ALPHA,g.ONE_MINUS_SRC_ALPHA);g.bindVertexArray(this.bos);this.bag(this.PF,D);g.drawArrays(g.TRIANGLES,0,3)}}
}
