/* cesme.js: Kapak (fotoğraftaki su akar) ve Havuz (para atılır, suyun altına inilir) */
'use strict';
const TRV='out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}';
const GUR=`float h1(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*43758.5453);}float gur(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}float bul(vec2 q){return .5*gur(q)+.27*gur(q*2.03+7.)+.15*gur(q*4.1+3.)+.08*gur(q*8.3+1.);}
`;
/* akan ve ışıldayan su: fotoğrafın kendi pikselleri akıtılır */
const AKIS=`vec3 akit(sampler2D f,vec2 q,vec2 m,float t,float bo){vec3 c=texture(f,q).rgb;
 if(m.r>.01){float a=fract(t*1.5),b=fract(t*1.5+.5);vec2 s=vec2((gur(vec2(q.x*90.,q.y*40.-t*6.))-.5)*.0035,0.);vec3 A=texture(f,q-vec2(0.,(a-.5)*.020*bo)+s).rgb,B=texture(f,q-vec2(0.,(b-.5)*.020*bo)-s).rgb;vec3 w=mix(A,B,abs(a*2.-1.));
  float cz=gur(vec2(q.x*300.,q.y*15.-t*4.5))*gur(vec2(q.x*130.+9.,q.y*26.-t*7.));float l=dot(w,vec3(.33));w+=vec3(.95,1.,1.)*smoothstep(.28,.8,cz)*(.08+.42*l);c=mix(c,w,m.r);}
 return c;}
`;
class Kapak{
  constructor(c){this.c=c;this.h=[]}
  async kur(){if(this.g||this.yok)return;const g=this.g=GL.ac(this.c,{preserveDrawingBuffer:true});if(!g){this.yok=1;return}
    const[a,m]=await Promise.all(['trevi/kapak.avif','trevi/kmaske.avif'].map(GL.yuk));this.en=[a.naturalWidth,a.naturalHeight];this.a=GL.doku(g,a);this.m=GL.doku(g,m);this.va=g.createVertexArray();
    this.P=GL.prog(g,TRV,`in vec2 v;out vec4 o;uniform sampler2D f,m;uniform vec4 yr;uniform float t,oran;uniform vec4 hl[4];${GUR}${AKIS}
void main(){vec2 q=yr.xy+v*yr.zw;vec2 mk=texture(m,q).rg;float hv=mk.g*(1.-mk.r);vec2 d=vec2(0.);float par=0.;
 if(hv>.01){float y=max(q.y-.68,.0);float de=.05/(y+.05);vec2 w=vec2((q.x-.5)*de*9.,de*17.);
  float n1=gur(w*2.6+vec2(t*.55,t*.9))-.5,n2=gur(w.yx*3.1+vec2(-t*.8,t*.45)+5.)-.5,n3=gur(w*6.+vec2(-t*1.1,t*1.6))-.5;
  d=vec2(n1+n3*.5,(n2+n3*.4)*.55)*(.004+.030*y);
  for(int i=0;i<4;i++){float g=t-hl[i].z;if(g>0.&&g<4.){vec2 e=(q-hl[i].xy)*vec2(1.,3.1*oran);float r=length(e);float k=sin((r-g*.16)*150.)*exp(-pow((r-g*.16)*17.,2.))*exp(-g*1.1);d+=normalize(e+1e-5)*k*.010;par+=max(k,0.)*.35;}}
  float p1=gur(w*7.+vec2(t*1.3,-t*.7)),p2=gur(w*9.+vec2(-t*1.2,t*1.5)+3.);par+=pow(p1*p2,2.6)*2.4;}
 vec3 c=akit(f,q+d*hv,mk*vec2(1.,1.),t,.7);
 float l=dot(c,vec3(.3,.5,.2));c+=vec3(.95,1.,.96)*par*hv*(.25+l*.9);
 c=mix(c,c*vec3(.98,1.13,1.13),hv*.7);o=vec4(c,1.);}`)}
  boyut(M){if(!this.P)return;tuval(this.c,M);const[w,h]=this.en,k=Math.max(M.W/w,M.H/h),r=M.H/M.W;let y=0;if(r<1.4)y=kis((.42*h*k-M.H*.5)/(h*k),0,1-M.H/(h*k));this.yr=[(1-M.W/(w*k))/2,y,M.W/(w*k),M.H/(h*k)];this.oran=h/w}
  dokun(x,y){this.h.unshift([this.yr[0]+x*this.yr[2],this.yr[1]+y*this.yr[3],this.t||0,0]);this.h.length=Math.min(4,this.h.length)}
  ciz(t){const g=this.g,u=this.P.u;this.t=t;g.viewport(0,0,this.c.width,this.c.height);g.disable(g.BLEND);g.useProgram(this.P.p);g.bindVertexArray(this.va);[this.a,this.m].forEach((d,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,d)});g.uniform1i(u.f,0);g.uniform1i(u.m,1);g.uniform4fv(u.yr,this.yr);g.uniform1f(u.t,t);g.uniform1f(u.oran,this.oran);const H=new Float32Array(16).fill(-99);this.h.forEach((a,i)=>H.set(a,i*4));g.uniform4fv(u.hl,H);g.drawArrays(g.TRIANGLES,0,3)}
}
/* ortak dünya: x yatay, y aşağı (ufuk = 0), z derinlik. Birim ekran genişliği. */
const DUN=`uniform float t,S,L,hr;uniform vec4 ol[4];
float dalga(float x){float y=.0040*sin(x*13.+t*1.7)+.0028*sin(x*27.-t*2.3)+.0016*sin(x*51.+t*3.1);
 for(int i=0;i<4;i++){float g=t-ol[i].y,d=abs(x-ol[i].x);if(g>0.&&g<5.){float R=g*.42;y+=.034*ol[i].z*sin((d-R)*38.)*exp(-pow((d-R)*7.,2.))*exp(-g*1.15);
  float k=exp(-pow((g-.16)*6.5,2.));y+=.055*ol[i].z*k*exp(-d*d*420.);
  float tc=smoothstep(.02,.14,g)*exp(-pow(max(g-.14,0.)*4.4,2.));float Rc=.045+.16*g;y-=(.115+.05*sin(x*190.+g*4.)+.03*sin(x*420.))*ol[i].z*tc*exp(-pow((d-Rc)*44.,2.));
  float j=exp(-pow((g-.52)*6.,2.));y-=.15*ol[i].z*j*exp(-pow(d*46.,2.));}}
 return L+y;}
vec3 SIS=vec3(.66,.25,.25);
`;
const CEV=`vec3 cevre(vec3 d,float su,float ks){/* d.y aşağı */
 vec3 h;if(su<.5){float y=-d.y;h=mix(vec3(.95,.90,.80),vec3(.30,.52,.88),smoothstep(.05,.75,y));h=mix(h,vec3(.80,.72,.60),smoothstep(.12,-.05,y)*.75);h=mix(h,vec3(.34,.50,.47),smoothstep(-.05,-.45,y));
  h+=vec3(1.,.95,.85)*2.6*pow(max(dot(d,normalize(vec3(-.45,-.75,-.5))),0.),38.);h+=vec3(1.)*.5*smoothstep(.10,.0,abs(y-.42-.1*d.x));}
 else{float y=-d.y;h=mix(vec3(.50,.58,.50),vec3(1.0,1.04,.90),smoothstep(-.35,.75,y));h+=vec3(.9,1.,.92)*(1.6*pow(max(dot(d,normalize(vec3(-.3,-.9,-.3))),0.),14.)*(.35+ks*1.5));}
 return h;}
`;
const TURK=Math.PI*2;
class Havuz{
  constructor(c){this.c=c;this.P=[];this.D=[];this.ol=[];this.S=0;this.sv=0;this.hd=0;this.n=0;this.el={x:.5,y:0,v:0,g:0};this.on={}}
  async kur(){if(this.g||this.yok)return;const g=this.g=GL.ac(this.c,{preserveDrawingBuffer:true,depth:true,alpha:false,antialias:true});if(!g){this.yok=1;return}
    const[a,m]=await Promise.all(['trevi/cephe.avif','trevi/cmaske.avif'].map(GL.yuk));this.ara=a.naturalHeight/a.naturalWidth;this.fo=GL.doku(g,a,{mip:1});this.fm=GL.doku(g,m);this.bos=g.createVertexArray();
    const kap=(w,tk,mip)=>{const d=g.createTexture();g.bindTexture(g.TEXTURE_2D,d);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,w[0],w[1],0,g.RGBA,g.UNSIGNED_BYTE,null);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,tk);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,tk);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,mip?g.LINEAR_MIPMAP_LINEAR:g.LINEAR);const e=g.getExtension('EXT_texture_filter_anisotropic');if(e)g.texParameterf(g.TEXTURE_2D,e.TEXTURE_MAX_ANISOTROPY_EXT,6);const f=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,d,0);return{d,f,w}};
    this.ks=kap([512,512],g.REPEAT,1);this.ze=kap([1024,1024],g.MIRRORED_REPEAT,1);this.nm=kap([1024,512],g.CLAMP_TO_EDGE,1);
    /* kostik: birbirini süpüren dalgaların odakladığı ışık ağı */
    this.pK=GL.prog(g,TRV,`in vec2 v;out vec4 o;uniform float t;void main(){vec2 p=mod(v*6.28318530718,6.28318530718)-250.;vec2 i=p;float c=1.;for(int n=0;n<5;n++){float T=t*(1.-3.5/float(n+1));i=p+vec2(cos(T-i.x)+sin(T+i.y),sin(T-i.y)+cos(T+i.x));c+=1./length(vec2(p.x/(sin(i.x+T)/.005),p.y/(cos(i.y+T)/.005)));}c/=5.;c=1.17-pow(c,1.4);float k=pow(abs(c),7.);o=vec4(sqrt(min(k*.8,1.)),0.,0.,1.);}`);
    const pZ=GL.prog(g,TRV,`in vec2 v;out vec4 o;${GUR}void main(){vec2 q=v*2.;/* 2x2 birimlik mermer döşeme */
 vec2 s=q/vec2(.66667,.5);s.x+=.5*mod(floor(s.y),2.);vec2 id=floor(s),f=fract(s);vec2 k=min(f,1.-f)*vec2(.66667,.5);float dz=min(k.x,k.y)+.004*(gur(q*40.)-.5);
 float der=smoothstep(.002,.012,dz);float b=bul(q*3.+id*5.);float da=abs(bul(q*2.2+id*9.+vec2(b*1.8))-.5);float dm=smoothstep(.06,.0,da);float gr=gur(q*90.)*.5+gur(q*210.)*.5;
 vec3 c=mix(vec3(.80,.80,.74),vec3(.93,.91,.85),b);c*=.92+.12*h1(id);c=mix(c,vec3(.55,.62,.60),dm*.35);c*=.90+.18*gr;c=mix(c,c*vec3(.72,.80,.66),smoothstep(.45,.8,bul(q*1.4+20.))*.6);c*=mix(.42,1.,der);o=vec4(c,1.);}`);
    const yk=this.yukseklik(),hd=GL.doku(g,yk),pN=GL.prog(g,TRV,`in vec2 v;out vec4 o;uniform sampler2D f;void main(){vec2 k=vec2(v.x,1.-v.y);vec2 e=vec2(1./2048.,1./1024.);float a=texture(f,k-vec2(e.x,0.)).r,b=texture(f,k+vec2(e.x,0.)).r,c=texture(f,k-vec2(0.,e.y)).r,d=texture(f,k+vec2(0.,e.y)).r;o=vec4(clamp((a-b)*1.6+.5,0.,1.),clamp((c-d)*1.6+.5,0.,1.),texture(f,k).r,1.);}`);
    this.tam(pZ,this.ze);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,hd);this.tam(pN,this.nm);[this.ze,this.nm].forEach(k=>{g.bindTexture(g.TEXTURE_2D,k.d);g.generateMipmap(g.TEXTURE_2D)});
    this.pA=GL.prog(g,TRV,`in vec2 v;out vec4 o;uniform sampler2D f,m,ks,ze;uniform vec4 fr;${DUN}${GUR}${AKIS}
float K(vec2 q,float l){float a=textureLod(ks,q,l).r;return a*a;}
vec3 ustu(vec2 q){float yp=fr.x,b=fr.y;vec2 u=vec2(q.x,(q.y-yp)/b);vec3 gok=vec3(.07,.36,.70);
 if(u.y<.02){vec3 a=textureLod(f,vec2(u.x,.012),4.).rgb;float k=smoothstep(.02,-.42,u.y);return mix(mix(a,a*vec3(.55,.80,.96),k),texture(f,vec2(u.x,max(u.y,.002))).rgb,smoothstep(-.0,.02,u.y));}
 float uf=.77;/* havuzun ufku */vec2 d=vec2(0.);float hv=0.,par=0.;vec2 mk=u.y<1.?texture(m,u).rg:vec2(0.,1.);hv=mk.g*(1.-mk.r);float y=max(u.y-uf,.02);
 float de=.12/y;vec2 w=vec2((q.x-.5)*de*2.6,de*5.);
 if(hv>.01){vec2 n=vec2(0.);n+=vec2(gur(w*3.+vec2(t*.5,t*.9)),gur(w*3.3+vec2(-t*.7,t*.5)+7.))-.5;n+=.6*(vec2(gur(w*7.+vec2(-t*.9,t*1.2)),gur(w*7.6+vec2(t*1.1,t*.6)+3.))-.5);n+=.35*(vec2(gur(w*17.+vec2(t*1.6,t*.8)),gur(w*18.+vec2(-t*1.3,t)+5.))-.5);
  for(int i=0;i<4;i++){float g=t-ol[i].y;if(g>0.&&g<5.){vec2 e=vec2(q.x-ol[i].x,(L-q.y)*3.4);float r=length(e),R=g*.42;float k=sin((r-R)*44.)*exp(-pow((r-R)*6.,2.))*exp(-g*.9)*ol[i].z;n+=normalize(e+1e-5)*k*2.2;par+=max(k,0.)*.35;}}
  d=n;}
 vec3 c;float ge=smoothstep(.885,.940,u.y+.012*(gur(vec2(q.x*30.,t*.3))-.5));
 vec3 A=vec3(0.);if(ge<1.)A=akit(f,min(u+d*hv*vec2(.012,.010),vec2(1.,.985)),mk,t,1.);
 if(ge>0.){vec2 zq=w*.55+d*.10;float k1=K(zq*.8+vec2(t*.01,0.),0.),k2=K(zq*.8+vec2(.013,.01),1.);vec3 dip=vec3(.38,.72,.67)*(.78+.25*gur(w*1.1+3.))+vec3(.95,1.,.92)*vec3(k1*.55,mix(k1,k2,.5)*.65,k2*.6);
  float yy=clamp(.80-(u.y-.88)*1.05+d.y*.10,.12,.86);vec3 yn=textureLod(f,vec2(u.x+d.x*.045,yy),2.6).rgb;float fn=clamp(.24+d.y*.62,.04,.75);vec3 B=mix(dip*mix(1.,.80,smoothstep(.9,1.3,u.y)),yn*vec3(.92,1.02,1.02),fn);
  B+=vec3(1.)*pow(clamp(.5+d.x*.6+d.y*.75,0.,1.),16.)*.95;c=mix(A,B,ge);}else c=A;
 c+=vec3(.9,1.,.96)*par*hv;float p1=gur(w*9.+vec2(t*1.3,-t*.7)),p2=gur(w*11.+vec2(-t*1.2,t*1.5)+3.);c+=vec3(1.)*pow(p1*p2,4.)*1.8*hv;return c;}
vec3 alti(vec2 q,float yl){float ZE=.60*hr,TA=.30*hr;vec3 rd=vec3(q.x-.5,q.y-L-TA,1.);float dal=0.;vec3 c;float z;
 vec3 sac=mix(vec3(.20,.62,.62),vec3(.03,.36,.42),smoothstep(-.32,.55,rd.y/hr));
 if(rd.y>.004){z=ZE/rd.y;vec2 p=rd.xz*z;vec2 b=(vec2(gur(p*7.+t*.5),gur(p*7.3-t*.45))-.5)*.010;vec3 m=texture(ze,(p+b)*.5).rgb;vec2 k=p*.85+vec2(t*.012,t*.02);float l=log2(max(z*.6,1.));vec3 ka=vec3(K(k,l),K(k+vec2(.006,.004),l),K(k+vec2(.012,.008),l));float kb=K(k*.53+vec2(.3,.1)-t*.013,l+1.);c=m*(vec3(.52,.62,.58)+vec3(2.5,2.45,2.2)*ka+kb*vec3(1.1,1.15,1.05));}
 else{z=-TA/min(rd.y,-.004);vec2 p=rd.xz*z;vec2 n=vec2(gur(p*5.+vec2(t*.6,t*.4)),gur(p*5.5-vec2(t*.5,-t*.3)+4.))-.5;n+=.5*(vec2(gur(p*13.+t),gur(p*14.-t*1.1))-.5);float l=log2(max(z*.7,1.));float k=K(p*.9+n*.16+t*.02,l);float pn=smoothstep(-.12,.42,n.y+n.x*.5);c=mix(vec3(.05,.40,.45),vec3(.30,.70,.68),pn);c+=vec3(.95,1.,.97)*k*1.1+pow(pn,6.)*.22;}
 vec3 e=exp(-SIS*max(z-.6,0.)*.52);c=c*e+sac*(1.-e);
 /* ışık huzmeleri */float is=0.;float s0=h1(gl_FragCoord.xy)*.07;for(int i=0;i<7;i++){float s=.35+(float(i)+s0*8.)*.30;if(s>z)break;vec3 p=rd*s;vec2 k=p.xz+vec2(.42,.16)*(p.y+TA);is+=K(k*.50+vec2(t*.010,0.),2.6)*exp(-s*.42)*exp(-(p.y+TA)*.55);}c+=vec3(.55,.95,.86)*is*.30;
 float g=q.y-yl;c+=vec3(.5,.9,.85)*exp(-g*34.)*.35;return c;}
void main(){vec2 q=vec2(v.x,v.y*hr+S);float yl=dalga(q.x);float px=1.6*fwidth(q.y);float a=smoothstep(-px,px,q.y-yl);vec3 c=vec3(0.);if(a<1.)c=ustu(vec2(q.x,q.y));if(a>0.)c=mix(c,alti(q,yl),a);
 /* suyun cama değen ince kenarı */float g=q.y-yl;float kk=clamp((L-yl)*14.,0.,1.);c=mix(c,c*vec3(.45,.72,.74),smoothstep(-.016,-.002,g)*smoothstep(px,-px,g)*.75);c+=vec3(.92,1.,.98)*(exp(-pow((g-.0035)/.0032,2.))*.70+kk*.55*exp(-max(g,0.)*22.)*step(0.,g));
 c=c*(1.+.10*c)/(1.+.10);o=vec4(c,1.);}`);
    /* para */
    const KOD=`${DUN}vec4 yan(vec3 p){vec2 e=vec2(p.x/p.z+.5,p.y/p.z+L+.30*hr);return vec4((e.x*2.-1.)*p.z,(1.-(e.y-S)/hr*2.)*p.z,(p.z*1.002-.2)*1.,p.z);}`;
    this.pP=GL.prog(g,`${KOD}layout(location=0)in vec4 k;layout(location=1)in vec4 yr;layout(location=2)in vec4 ac;out vec3 wn,wp;out vec2 fu;out float yz,ty,cz;uniform float ek;
mat3 dn(vec3 a){float c=cos(a.x),s=sin(a.x),d=cos(a.y),e=sin(a.y),f=cos(a.z),g=sin(a.z);mat3 X=mat3(1.,0.,0.,0.,c,s,0.,-s,c),Y=mat3(d,0.,-e,0.,1.,0.,e,0.,d),Z=mat3(f,g,0.,-g,f,0.,0.,0.,1.);return Z*X*Y;}
void main(){float th=k.x,r=k.y,h=k.z;mat3 M=dn(ac.xyz);vec3 l=vec3(cos(th)*r,-h,sin(th)*r);vec3 n=k.w>1.5?vec3(cos(th),0.,sin(th)):k.w>.5?normalize(vec3(cos(th),-sign(h),sin(th))):vec3(0.,-sign(h),0.);wn=M*n;wp=yr.xyz+M*l*yr.w;fu=vec2(cos(th),sin(th))*r;yz=k.w>.5?0.:sign(h);ty=ac.w;cz=th;gl_Position=yan(wp);}`,
    `in vec3 wn,wp;in vec2 fu;in float yz,ty,cz;out vec4 o;uniform sampler2D nm,ks;uniform float un;${DUN}${CEV}
void main(){vec3 n=normalize(wn);float r=length(fu);float tp=floor(ty+.01),ma=fract(ty+.01);float h=.6;vec3 X=dFdx(wp),Y=dFdy(wp);
 if(abs(yz)>.5){vec2 uv=fu*.5+.5;if(yz>0.)uv.y=1.-uv.y;uv=vec2(uv.x*.5+(yz>0.?0.:.5),uv.y);vec3 s=texture(nm,uv).rgb;h=s.z;vec2 b=(s.xy-.502)*2.;if(yz>0.)b.y=-b.y;
  vec2 dX=dFdx(fu),dY=dFdy(fu);float de=dX.x*dY.y-dX.y*dY.x;if(abs(de)>1e-9){vec3 T=(X*dY.y-Y*dX.y)/de,B=(-X*dY.x+Y*dX.x)/de;n=normalize(n+(normalize(T)*b.x+normalize(B)*b.y)*1.15);}}
 else{float d=sin(cz*150.);n=normalize(n+.22*d*normalize(cross(n,vec3(.2,1.,.1))));h=.55+.2*d;}
 vec2 e=vec2(wp.x/wp.z+.5,wp.y/wp.z+L+.30*hr);float su=smoothstep(-.002,.002,e.y-dalga(e.x))*un;
 vec3 V=normalize(wp);if(dot(n,V)>0.)n=normalize(n-V*dot(n,V)*1.05);vec3 R=reflect(V,n);
 vec3 alt=vec3(1.,.66,.23),gum=vec3(.86,.85,.80),bak=vec3(.93,.50,.30),F;float ic=step(abs(yz),1.5)*(abs(yz)>.5?smoothstep(.685,.675,r):0.);F=tp<.5?mix(alt,gum,ic):tp<1.5?alt:tp<2.5?bak:mix(gum,alt,ic);
 vec2 kk=(wp.xz+vec2(.42,.16)*(wp.y-.6*hr))*.85+vec2(t*.012,t*.02);float k=textureLod(ks,kk,.6).r;k*=k;
 vec3 E=cevre(R,su,k);float ndl=max(dot(n,normalize(vec3(-.4,-.85,-.35))),0.);float ka=mix(.42,1.,smoothstep(.25,.75,h));
 vec3 c=F*E*ka*(su>.5?.80:1.22);c+=F*ndl*(su>.5?vec3(.18,.30,.28)+vec3(1.1,1.12,1.)*k*1.25:vec3(.46,.45,.42));float fr=pow(1.-abs(dot(n,V)),4.);c+=E*fr*.35;
 c=mix(c,c*vec3(.66,.66,.58)+vec3(.02,.04,.035),ma*.85);
 if(su>.0){vec3 sac=mix(vec3(.20,.62,.62),vec3(.03,.36,.42),smoothstep(-.32,.55,(e.y-L-.30*hr)/hr));vec3 a=exp(-SIS*max(wp.z-.6,0.)*.52);vec3 w=c*a+sac*(1.-a);c=mix(c,w,su);}
 o=vec4(c,1.);}`);
    this.pG=GL.prog(g,`${KOD}layout(location=1)in vec4 yr;layout(location=2)in vec4 ac;out vec2 q;out float al;uniform float zem;void main(){vec2 c=vec2(float(gl_VertexID&1),float(gl_VertexID>>1))*2.-1.;float y=zem-yr.y;float b=1.35+y*1.1;q=c;al=.62/(1.+y*7.);vec3 p=vec3(yr.x+.42*y+.010+c.x*yr.w*b,zem,yr.z+.16*y+.004+c.y*yr.w*b);gl_Position=yan(p);}`,'in vec2 q;in float al;out vec4 o;void main(){float d=length(q);float a=smoothstep(1.,.45,d)*al;o=vec4(vec3(.0,.10,.12)*a,a);}');
    /* damla ve kabarcık */
    this.pD=GL.prog(g,`${DUN}layout(location=0)in vec4 k;layout(location=1)in vec2 e;out float ty,al;uniform float olc;void main(){gl_Position=vec4(k.x*2.-1.,1.-(k.y-S)/hr*2.,0.,1.);gl_PointSize=max(k.z*olc,1.5);ty=k.w;al=e.x;}`,
    `in float ty,al;out vec4 o;void main(){vec2 q=gl_PointCoord*2.-1.;float r=length(q);if(r>1.)discard;float k=smoothstep(1.,.86,r);vec3 c;float a;
 if(ty<.5){a=(.38+.5*smoothstep(.35,1.,r))*k;c=mix(vec3(.80,.97,.97),vec3(.30,.66,.70),smoothstep(-.4,.9,q.y));c+=vec3(1.)*smoothstep(.40,.12,length(q-vec2(-.32,-.38)));a=max(a,smoothstep(.40,.12,length(q-vec2(-.32,-.38))));}
 else{float ke=smoothstep(.55,.97,r);a=(.10+.62*ke)*k;c=mix(vec3(.55,.92,.90),vec3(.96,1.,1.),smoothstep(.3,-.8,q.y));float p=smoothstep(.34,.10,length(q-vec2(-.34,-.42)));c+=p;a=max(a,p);}
 a*=al;o=vec4(c*a,a);}`);
    /* para ağı */
    const N=44,B=[[0,-.075,0],[.94,-.075,0],[.94,-.075,1],[1,-.055,1],[1,-.055,2],[1,.055,2],[1,.055,1],[.94,.075,1],[.94,.075,0],[0,.075,0]],V=[],I=[];B.forEach(([r,h,w])=>{for(let i=0;i<=N;i++)V.push(i/N*TURK,r,h,w)});for(let b=0;b<9;b+=2)for(let i=0;i<N;i++){const a=b*(N+1)+i,d=a+N+1;I.push(a,d,a+1,a+1,d,d+1)}this.ni=I.length;
    const vb=(d,h=g.STATIC_DRAW)=>{const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,d,h);return b};this.va=g.createVertexArray();g.bindVertexArray(this.va);vb(new Float32Array(V));g.enableVertexAttribArray(0);g.vertexAttribPointer(0,4,g.FLOAT,false,0,0);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint16Array(I),g.STATIC_DRAW);
    this.MX=460;this.ob=vb(this.MX*32,g.DYNAMIC_DRAW);[1,2].forEach((l,i)=>{g.enableVertexAttribArray(l);g.vertexAttribPointer(l,4,g.FLOAT,false,32,i*16);g.vertexAttribDivisor(l,1)});
    this.vg=g.createVertexArray();g.bindVertexArray(this.vg);g.bindBuffer(g.ARRAY_BUFFER,this.ob);[1,2].forEach((l,i)=>{g.enableVertexAttribArray(l);g.vertexAttribPointer(l,4,g.FLOAT,false,32,i*16);g.vertexAttribDivisor(l,1)});
    this.vd=g.createVertexArray();g.bindVertexArray(this.vd);this.db=vb(420*24,g.DYNAMIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,4,g.FLOAT,false,24,0);g.enableVertexAttribArray(1);g.vertexAttribPointer(1,2,g.FLOAT,false,24,16);g.bindVertexArray(null)}
  /* paranın iki yüzünün kabartması (kendi çizimimiz) */
  yukseklik(){const c=document.createElement('canvas');c.width=1024;c.height=512;const x=c.getContext('2d');x.fillStyle='#6a6a6a';x.fillRect(0,0,1024,512);
    const yuz=(ox,f)=>{x.save();x.translate(ox+256,256);const da=(r,s,w)=>{x.beginPath();x.arc(0,0,r,0,TURK);if(w){x.lineWidth=w;x.strokeStyle=s;x.stroke()}else{x.fillStyle=s;x.fill()}};da(256,'#707070');da(244,'#d8d8d8',22);da(174,'#4a4a4a',7);da(170,'#808080',3);
      for(let i=0;i<64;i++){const a=i/64*TURK;x.beginPath();x.arc(Math.cos(a)*221,Math.sin(a)*221,5.5,0,TURK);x.fillStyle='#c8c8c8';x.fill()}
      const ya=(m,r,a0,ar,p)=>{x.font=`800 ${p}px Georgia,serif`;x.textAlign='center';x.textBaseline='middle';x.fillStyle='#d6d6d6';[...m].forEach((h,i)=>{const a=a0+(i-(m.length-1)/2)*ar;x.save();x.rotate(a);x.translate(0,-r);x.fillText(h,0,0);x.restore()})};f(da,ya);x.restore()};
    yuz(0,(da,ya)=>{ya('FONTANA·DI·TREVI',197,0,.135,31);ya('ROMA',-197,0,-.15,31);x.fillStyle=x.strokeStyle='#cfcfcf';
      /* kemer, sütunlar, alınlık, heykel, su */x.fillRect(-118,-92,236,13);x.fillRect(-104,-112,208,16);x.beginPath();x.moveTo(-34,-112);x.quadraticCurveTo(0,-152,34,-112);x.fill();[-108,-72,56,92].forEach(q=>{x.fillRect(q,-76,16,120);x.fillRect(q-4,-78,24,9);x.fillRect(q-4,38,24,9)});x.lineWidth=9;x.beginPath();x.moveTo(-38,46);x.lineTo(-38,-24);x.arc(0,-24,38,Math.PI,0);x.lineTo(38,46);x.stroke();
      x.fillStyle='#e4e4e4';x.beginPath();x.arc(1,-26,10,0,TURK);x.fill();x.beginPath();x.moveTo(-13,-14);x.quadraticCurveTo(0,-22,15,-14);x.lineTo(19,14);x.lineTo(13,48);x.lineTo(-12,48);x.lineTo(-9,12);x.lineTo(-24,2);x.closePath();x.fill();
      x.fillStyle='#bdbdbd';x.beginPath();x.moveTo(-136,62);x.quadraticCurveTo(-90,44,-52,58);x.quadraticCurveTo(0,40,56,58);x.quadraticCurveTo(96,44,136,62);x.lineTo(118,84);x.lineTo(-118,84);x.fill();x.strokeStyle='#dedede';x.lineWidth=7;for(let k=0;k<3;k++){x.beginPath();for(let i=-108+k*18;i<=108-k*18;i+=4)x[i===-108+k*18?'moveTo':'lineTo'](i,100+k*17+5*Math.sin(i*.13+k));x.stroke()}});
    yuz(512,(da,ya)=>{x.fillStyle='#d2d2d2';[-1,1].forEach(y=>{for(let i=0;i<9;i++){const a=Math.PI/2+y*(.28+i*.26),r=132;[-1,1].forEach(b=>{x.save();x.translate(Math.cos(a)*r,Math.sin(a)*r);x.rotate(a+(y>0?1:-1)*Math.PI/2+b*.55);x.beginPath();x.ellipse(b*4+ (y>0?0:0),-17,8.5,21,0,0,TURK);x.fill();x.restore()})}});
      x.fillStyle='#e2e2e2';x.font='900 190px Georgia,serif';x.textAlign='center';x.textBaseline='middle';x.fillText('1',0,4);for(let i=0;i<12;i++){const a=i/12*TURK;x.save();x.translate(Math.cos(a)*197,Math.sin(a)*197);x.rotate(a);x.beginPath();for(let k=0;k<10;k++){const q=k/10*TURK,r=k%2?6:15;x[k?'lineTo':'moveTo'](Math.cos(q)*r,Math.sin(q)*r)}x.fill();x.restore()}});
    const d=document.createElement('canvas');d.width=1024;d.height=512;const y=d.getContext('2d');y.filter='blur(1.6px)';y.drawImage(c,0,0);return d}
  tam(p,h){const g=this.g;g.bindFramebuffer(g.FRAMEBUFFER,h?h.f:null);g.viewport(0,0,...(h?h.w:[this.c.width,this.c.height]));g.disable(g.DEPTH_TEST);g.disable(g.BLEND);g.useProgram(p.p);g.bindVertexArray(this.bos);if(p.u.t)g.uniform1f(p.u.t,this.t||0);g.drawArrays(g.TRIANGLES,0,3)}
  boyut(M){if(!this.db)return;this.M=M;this.olc=tuval(this.c,M,this.az||2);this.hr=kis(M.H/M.W,.62,2.6);this.L=this.hr*.80;this.Sb=this.hr*.765;const b=this.ara,q=this.hr>1.5?.4*this.hr-.36:this.L-1.02*b;this.fr=[q,b,0,0];this.zem=.60*this.hr;this.tav=-.30*this.hr;this.yigin();this.P.forEach(p=>{if(p.a==='dip'){p.y+=this.zem-(p.zm??this.zem);p.zm=this.zem}})}
  /* dipteki eski paralar: kümeler hâlinde, üst üste */
  yigin(){let s=77;const r=()=>(s=(s*16807)%2147483647)/2147483647,g=()=>(r()+r()+r()-1.5)/1.5;this.E=[];const K=Array.from({length:7},(_,i)=>{const z=[1.45,1.9,2.5,2.2,3.2,3.6,4.4][i];return[(r()-.5)*.9*z*(i%2?1:.8),z]});
    for(let i=0;i<350;i++){let x,z;if(r()<.62){const k=K[r()*7|0];x=k[0]+g()*.62;z=k[1]+g()*.62}else{z=.94+Math.pow(r(),.8)*4;x=(r()-.5)*1.25*z}if(z<.93)z=.95+r()*.4;if(Math.abs(x)>.72*z)continue;const ty=[0,1,1,2,2,2,3,0][r()*8|0];this.E.push(this.otur({x,z,R:.066+.016*r(),yw:r()*TURK,ty:ty+.35+.6*r()},r()))}}
  /* paranın yerine oturması: altındaki paraya yaslanır */
  otur(p,q=.5){const T=[...(this.E||[]),...this.P.filter(o=>o.a==='dip'&&o!==p)],th=.075*p.R;let h=0,b=null;for(const o of T){const d=Math.hypot(o.x-p.x,o.z-p.z);if(d<(o.R+p.R)*.86){const u=(o.h||0)+.15*o.R*(d<p.R*.5?1:.62);if(u>h){h=u;b=[o,d]}}}
    p.h=Math.min(h,.16);p.ax=(q-.5)*.05;p.az=(q-.5)*-.04;if(b&&b[1]>p.R*.4){const a=Math.min(.30,.15*p.R/b[1]*1.6),ux=(p.x-b[0].x)/b[1],uz=(p.z-b[0].z)/b[1];p.az+=ux*a;p.ax-=uz*a;p.h*=.75}p.y=this.zem-th-p.h;p.zm=this.zem;p.a=p.a||'eski';return p}
  /* yüzey (cam hattı) */
  elde(){const Z=.56,e=this.el;const yw=(this.hr*.872)+e.y;return{x:(e.x-.5)*Z,y:(yw-this.L-.30*this.hr)*Z,z:Z,u:e.x,yw}}
  at(vx,g){/* vx yatay hız, g güç 0–1 */
    const b=this.elde(),z=1.03,u1=kis(b.u+vx*.28,.13,.87);const p={a:'hava',t:0,T:1.02+.38*g,u0:b.u,y0:b.yw,z0:b.z,u1,z1:z,tepe:.62+.34*g,f:1.9,fv:-(17+15*g),R:.075,yw:this.el.w||0,ty:0,ax:0,az:0,g,no:++this.n,hx:(Math.random()-.5)*.5,hz:1.14+Math.random()*.50+g*.22};this.P.push(p);this.son=p;this.el.g=-.55;this.el.x=.5;this.el.y=0;this.el.tut=0;this.dur='hava';this.on.firlat?.(g);return p}
  dalis(p){const g=.75+.35*p.g;this.ol.unshift([p.u1,this.t,g,0]);this.ol.length=Math.min(4,this.ol.length);const yL=this.L,r=Math.random;for(let i=0;i<110;i++){const a=(r()-.5)*2,h=.35+r()*.95;this.D.push({x:p.u1+a*.035,y:yL-.005,vx:a*(.10+.42*r())*g,vy:-h*g*(1.15-.55*Math.abs(a)),s:.004+.019*Math.pow(r(),2.2),ty:0,o:1.6,b:r()*.07})}
    for(let i=0;i<64;i++)this.D.push({x:p.u1+(r()-.5)*.07,y:yL+.01+r()*.03,vx:(r()-.5)*.16,vy:.30+r()*.75,s:.004+.013*Math.pow(r(),2.2),ty:1,o:1.2+r()*2,b:r()*.12,f:r()*6});p.a='su';p.t=0;const W=this.dun(p.u1,yL+.004,p.z1);p.x=W[0];p.y=W[1];p.z=W[2];p.vy=1.15;p.vx=0;p.x0=p.x;p.z0=p.z;const hed=Math.max(-.40,Math.min(.40,p.x*1.1+p.hx*.5));p.xh=hed*Math.min(p.hz,1.6);this.on.dalis?.(p)}
  dun(u,yw,z){return[(u-.5)*z,(yw-this.L-.30*this.hr)*z,z]}
  her(t,dt){if(!this.db||!this.fr)return;this.t=t;const hr=this.hr,e=this.el;e.g+=dt;let hed=this.hd;const s=this.son;
    for(const p of this.P){if(p.a==='hava'){p.t+=dt;const q=Math.min(1,p.t/p.T),k=q;p.f+=p.fv*dt;const yl=this.L;const a=4*p.tepe;p.u=lerp(p.u0,p.u1,k);p.ym=lerp(p.y0,yl,k)-a*k*(1-k)*.62*(hr/1.88);p.zz=lerp(p.z0,p.z1,Math.pow(k,.7));const W=this.dun(p.u,p.ym,p.zz);p.x=W[0];p.y=W[1];p.z=W[2];p.ax=p.f;p.az=.16*Math.sin(p.t*5);if(q>=1)this.dalis(p)}
      else if(p.a==='su'){p.t+=dt;const son=this.zem;p.vy+=(.50-p.vy)*Math.min(1,dt*3.2);p.y+=p.vy*dt;const T=kis((p.y-this.tav)/(son-this.tav),0,1),yu=kis((son-p.y)/.35,0,1);p.fv+=(0-p.fv)*Math.min(1,dt*3.4);p.f+=p.fv*dt;/* salınarak iner */
        const sal=Math.sin(p.t*3.3+p.no),am=kis(p.t*1.2-.3,0,1)*yu;const du=Math.round(p.f/Math.PI)*Math.PI;p.f+=(du-p.f)*Math.min(1,dt*2.4*kis(p.t-.2,0,1));p.ax=p.f+.42*am*Math.cos(p.t*2.6);p.az=.62*am*Math.cos(p.t*3.3+p.no);p.x=lerp(p.x0,p.xh,smo(T))+.085*am*sal;p.z=lerp(p.z0,p.hz,smo(T));p.yw+=dt*.5*yu;if(yu>.5&&(p.kb=(p.kb||0)-dt)<0&&p.t<1.8){p.kb=.05+p.t*.09;const w=this.ek(p);this.D.push({x:w[0]+(Math.random()-.5)*.09,y:w[1]-.02,vx:0,vy:0,s:.004+.009*Math.random(),ty:1,o:2,b:0,f:p.t*9})}
        if(p.y>son-.01-(p.hb??(p.hb=this.taban(p)))){p.a='dip';const k=p.ax,f=((Math.round(p.f/Math.PI)%2)+2)%2;p.ters=f*Math.PI;this.otur(p);p.k0=t;p.hh=[p.ax,p.az];this.on.dip?.(p);for(let i=0;i<9;i++){const w=this.ek(p);this.D.push({x:w[0]+(Math.random()-.5)*.09,y:w[1],vx:(Math.random()-.5)*.1,vy:-.02,s:.003+Math.random()*.006,ty:1,o:1.6,b:Math.random()*.15,f:i})}}}}
    if(s){if(s.a==='hava'&&s.t/s.T>.50)hed=.42*hr;if(s.a==='su')hed=kis(this.ek(s)[1]-.46*hr,.42*hr,this.Sb);if(s.a==='dip')hed=this.Sb;if(s.a==='hava'&&s.t/s.T<=.5)hed=-.0}if(e.tut||!s)hed=0;this.hd=hed;
    const w=e.tut?7:s&&s.a==='su'?5:4.2;this.sv+=((hed-this.S)*w*w-this.sv*2*w)*dt;this.S+=this.sv*dt;this.S=kis(this.S,-.2,this.Sb);
    const gr=1.55;this.D=this.D.filter(d=>{if((d.b-=dt)>0)return 1;d.o-=dt;if(d.ty){d.vy+=(-.26-d.s*14-d.vy)*Math.min(1,dt*3.6);d.vx*=1-dt*2;d.x+=(d.vx+.05*Math.sin(t*7+d.f))*dt;d.y+=d.vy*dt;return d.o>0&&d.y>this.L+.006}d.vy+=gr*dt;d.x+=d.vx*dt;d.y+=d.vy*dt;return d.o>0&&d.y<this.L+.01});
    this.ciz()}
  taban(p){const q={...p,x:p.xh,z:p.hz};this.otur(q);return q.h}
  ek(p){return[p.x/p.z+.5,p.y/p.z+this.L+.30*this.hr]}
  ciz(){const g=this.g,M=this.M,hr=this.hr;if(g.isContextLost())return;this.tam(this.pK,this.ks);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.ks.d);g.generateMipmap(g.TEXTURE_2D);
    const T=[this.fo,this.fm,this.ks.d,this.ze.d,this.nm.d];T.forEach((d,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,d)});const O=new Float32Array(16).fill(-99);this.ol.forEach((a,i)=>O.set(a,i*4));
    const or=p=>{g.useProgram(p.p);const u=p.u;g.uniform1f(u.t,this.t);g.uniform1f(u.S,this.S);g.uniform1f(u.L,this.L);g.uniform1f(u.hr,hr);u.ol&&g.uniform4fv(u.ol,O);u.f&&g.uniform1i(u.f,0);u.m&&g.uniform1i(u.m,1);u.ks&&g.uniform1i(u.ks,2);u.ze&&g.uniform1i(u.ze,3);u.nm&&g.uniform1i(u.nm,4);u.fr&&g.uniform4fv(u.fr,this.fr);u.zem&&g.uniform1f(u.zem,this.zem);u.olc&&g.uniform1f(u.olc,this.c.width)};
    g.bindFramebuffer(g.FRAMEBUFFER,null);g.viewport(0,0,this.c.width,this.c.height);g.depthMask(true);g.clear(g.DEPTH_BUFFER_BIT);or(this.pA);this.tam(this.pA);
    const A=[],k=(p,ax=p.ax,az=p.az,y=p.y)=>A.push(p.x,y,p.z,p.R,ax,p.yw,az,p.ty);const alt=this.S+hr>this.L+.01;
    if(alt)for(const p of this.E)k(p);for(const p of this.P){if(p.a==='dip'){const q=this.t-p.k0,b=q<1.1?Math.exp(-q*5)*.42:0;k(p,p.ax+p.ters+b*Math.cos(q*(24+q*30)),p.az+b*Math.sin(q*(24+q*30)),p.y-b*.09)}}const nd=A.length/8;for(const p of this.P)if(p.a==='su')k(p);const nu=A.length/8;for(const p of this.P)if(p.a==='hava')k(p);
    const e=this.el;if(e.g>0&&this.S<.3*hr&&(e.tut||!this.P.some(p=>p.a==='hava'||p.a==='su'))){const b=this.elde(),o=smo(kis(e.g/.45,0,1)),zi=sakin||e.tut?0:Math.max(0,Math.sin(kis((e.g%3.2-1.5)/.7,0,1)*Math.PI)),y=b.y+(1-o)*.30-zi*.045+(e.tut?0:.006*Math.sin(this.t*1.6));e.w=.0;k({x:b.x,z:b.z,R:.075,yw:0,ty:0},1.9+.10*Math.sin(this.t*1.1)-zi*.35-(e.eg||0),.12*Math.sin(this.t*.8),y)}
    const n=Math.min(A.length/8,this.MX);g.bindBuffer(g.ARRAY_BUFFER,this.ob);g.bufferSubData(g.ARRAY_BUFFER,0,new Float32Array(A.slice(0,n*8)));
    if(alt&&nu){or(this.pG);g.bindVertexArray(this.vg);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.disable(g.DEPTH_TEST);g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,Math.min(n,nu));g.disable(g.BLEND)}
    or(this.pP);g.uniform1f(this.pP.u.un,1);g.bindVertexArray(this.va);g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL);
    const el=Math.min(n,nu);g.drawElementsInstanced(g.TRIANGLES,this.ni,g.UNSIGNED_SHORT,0,el);
    /* eldeki ve havadaki para camın önündedir: su sisi yok */if(el<n){g.uniform1f(this.pP.u.un,0);g.clear(g.DEPTH_BUFFER_BIT);g.bufferSubData(g.ARRAY_BUFFER,0,new Float32Array(A.slice(el*8,n*8)));g.drawElementsInstanced(g.TRIANGLES,this.ni,g.UNSIGNED_SHORT,0,n-el)}
    g.disable(g.DEPTH_TEST);const D=[];for(const d of this.D)if(d.b<=0)D.push(d.x,d.y,d.s,d.ty,Math.min(1,d.o*2.2),0);const m=Math.min(D.length/6,420);if(m){or(this.pD);g.bindVertexArray(this.vd);g.bindBuffer(g.ARRAY_BUFFER,this.db);g.bufferSubData(g.ARRAY_BUFFER,0,new Float32Array(D.slice(0,m*6)));g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.drawArrays(g.POINTS,0,m);g.disable(g.BLEND)}g.bindVertexArray(null)}
}
const smo=x=>x*x*(3-2*x);
