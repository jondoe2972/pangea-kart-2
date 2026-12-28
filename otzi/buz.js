/* Ötzi: gerçek buzul buzunun içine bakan kamera. Her katman gerçek derinliğinde durur; dokununca kamera buzun içine iner.
   Ölçü: 1 birim = ekran genişliği (beden düzleminde), beden 1,5 birimdir ve eşyalar bedene göre gerçek boylarındadır. */
'use strict';
const BuzFs=`in vec2 v;uniform sampler2D buz,bed,ron,o1,o2,tas,kab;uniform vec2 en;uniform vec3 cam;uniform float t,odak,xr,acik,iz,izy,sis,bas,bul;uniform vec4 k1,k2,k3;uniform vec2 isk;out vec4 o;
const float D=.55,H0=1.1;
float h1(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*43758.5453);}float gur(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float olc(float d){return (H0+D)/max(cam.z+d,.004);}
/* ekrandaki noktanın d derinliğindeki yeri */
vec2 yer(float d,vec2 r){return cam.xy+(v-.5)*vec2(1.,en.y/en.x)/olc(d)+r*d;}
float lod(float d,float tx){float u=max(cam.z+d,.004),tp=tx/(en.x*olc(d)),bl=abs(1./u-1./odak)*.015*en.x*tp;return clamp(log2(max(sqrt(tp*tp+bl*bl),1.)),0.,6.5);}
/* aynalı sarma: buz her yöne sürer */
vec2 say(vec2 q){return 1.-abs(1.-mod(q,2.));}
vec3 B(vec2 p,float ol,float l){return textureLod(buz,say(p*vec2(1.,.636)*ol+.5),l).rgb;}
float G(vec3 c){return dot(c,vec3(.3,.55,.15));}
vec4 esya(sampler2D s,vec2 p,vec4 k,vec2 b,float l){p-=k.xy;float c=cos(k.z),n=sin(k.z);p=mat2(c,-n,n,c)*p;vec2 q=p/b+.5;vec4 r=vec4(0);if(q.x>-.1&&q.x<1.1&&q.y>-.1&&q.y<1.1){r=textureLod(s,q,l);vec2 e=smoothstep(vec2(0),vec2(.012),q)*smoothstep(vec2(0),vec2(.012),1.-q);r*=e.x*e.y;}return r;}
/* hava kabarcıkları: her hücrede bir tane, kenarı koyu, içinde ışık hilali */
vec4 kabar(vec2 p,float ol,float sk,float bl){p*=ol;vec2 i=floor(p),f=fract(p)-.5;float r0=h1(i+7.);if(r0>sk)return vec4(0);vec2 c=(vec2(h1(i+1.),h1(i+2.))-.5)*.62;float r=.03+.11*pow(h1(i+3.),3.);vec2 q=(f-c)/r;q.x*=1.+.5*h1(i+9.);q.y/=1.+1.4*h1(i+4.)*step(.6,h1(i+5.));float e=length(q),w=.10+bl*ol/r;
  float ic=smoothstep(1.+w,1.-w,e);float ke=ic*smoothstep(.45,1.,e);float hi=ic*smoothstep(.55+w,.1,length(q-vec2(-.42,-.48)))+ic*.55*smoothstep(.4+w,.05,length(q-vec2(.40,.52)));return vec4(vec3(.05,.22,.23)*ke*.55+vec3(.95,1.,.98)*hi*.9,clamp(ke*.55+hi*.9,0.,1.));}
void ust(inout vec3 c,vec4 k){c=c*(1.-k.a)+k.rgb;}
/* ipucu kabarcığı: içinden bakılan yer küçülür, kenarında ışık dolaşır */
void ipu(inout vec3 c,vec4 k,vec2 r,float no){float d=.17,u=cam.z+d;if(u<.012)return;vec2 p=yer(d,r)-k.xy;float R=.043,e=length(p)/R;float son=smoothstep(.012,.16,u);if(e>4.)return;
  float par=(1.-k.w*.75)*(.72+.28*sin(t*2.3-no*1.7));c+=vec3(1.,.93,.78)*exp(-e*e*.55)*.34*par*son*k.z;
  if(e<1.12){float ic=smoothstep(1.03,.97,e),z=sqrt(max(1.-e*e,0.));vec2 q=k.xy+p*(-1.5+z*.5);vec3 g=B(q*1.4+.13*no,1.3,2.);g=mix(g,vec3(.97,1.,.985),.22)*(.70+.5*z);g*=mix(1.,.38,smoothstep(.72,1.,e));
    float a=t*.9+no*2.,hl=smoothstep(.34,.0,length(p/R-vec2(-.44,-.50)))+.6*smoothstep(.18,.0,abs(e-.84))*smoothstep(.2,1.,dot(normalize(p),vec2(cos(a),sin(a))));g+=vec3(1.,.97,.88)*hl*(1.15-.6*k.w);c=mix(c,g,ic*son*k.z*(.92-.45*k.w));}}
void main(){vec2 r=vec2(0);float su=smoothstep(0.,.35,cam.z);
  if(su>0.){vec2 p=yer(0.,vec2(0)),e=vec2(.012,0.);float l=4.2;r=vec2(G(B(p+e.xy,1.,l))-G(B(p-e.xy,1.,l)),G(B(p+e.yx,1.,l))-G(B(p-e.yx,1.,l)))*.17*su;}
  vec2 zp=yer(D,r);
  /* derin buz */
  vec2 q=yer(.80,r);vec3 c=mix(vec3(.30,.55,.53),B(q*.8+.31,1.,3.2),.62);
  float gl=exp(-dot(q-isk,q-isk)*1.5);c=c*(.80+.42*gl);
  /* gövdenin buza düşen yumuşak gölgesi */
  vec2 bo=vec2(.858,1.56);vec2 bq=(yer(.66,r)-vec2(.0,bas))/bo+.5;float gg=0.;{vec2 e=smoothstep(vec2(-.12),vec2(.14),bq)*smoothstep(vec2(-.12),vec2(.14),1.-bq);gg=textureLod(bed,bq-vec2(.03,.012),5.2).a*e.x*e.y;}c*=1.-.42*gg*(1.-xr*.6);
  /* beden */
  bq=(zp-vec2(0.,bas))/bo+.5;vec2 e=smoothstep(vec2(-.01),vec2(.02),bq)*smoothstep(vec2(-.01),vec2(.02),1.-bq);float lb;
  lb=lod(D,820.)+1.3*smoothstep(-.2,.6,cam.z);vec4 bd=textureLod(bed,bq,lb)*e.x*e.y;bd.rgb=pow(bd.rgb,vec3(1.12))*vec3(.84,.80,.77);
  /* röntgen: aynı gövde ışığı geçirir */
  float sr=smoothstep(-.10,.10,xr*1.5-.1-((v.y)*.9+.1*gur(v*vec2(5.,9.))));vec3 xc=c;
  if(xr>0.){float x=textureLod(ron,bq,max(lb-1.,0.)).r*e.x*e.y;vec3 zem=mix(vec3(.05,.17,.19),c*vec3(.20,.40,.44),.55);xc=zem+vec3(.62,.93,.97)*x*(.62+.12*gur(zp*70.));c=c*(1.-bd.a)+bd.rgb;c=mix(c,xc,sr);c+=vec3(.75,1.,1.)*exp(-pow((sr-.5)*5.,2.))*.35*step(.001,xr)*step(xr,.999);}
  else c=c*(1.-bd.a)+bd.rgb;
  /* okun geldiği yön: ışıktan bir çizgi */
  if(iz>0.){vec2 a=k3.xy,y=normalize(vec2(-.62,.78)),w=yer(.50,r)-a;float s=dot(w,y),n=abs(dot(w,vec2(-y.y,y.x)));float L=iz*1.9;float g=step(0.,s)*smoothstep(L,L-.10,s);float ke=smoothstep(.0,.03,fract(s*11.-.0))*smoothstep(.62,.58,fract(s*11.));float in_=smoothstep(.0052,.0022,n)*ke;c+=vec3(1.,.52,.32)*exp(-n*n*2600.)*.32*g;c=mix(c,vec3(1.,.70,.52),in_*g);}
  vec3 sut=vec3(.735,.885,.850);float kal=min(cam.z+D,D);float yo=xr*.75*sr;
  c=mix(c,sut*(.93+.12*gl),(1.-exp(-max(kal-.42,0.)*1.6))*(1.-yo));
  /* donmuş eşyalar */
  
  vec2 p4=yer(.42,r);float gv=1.-xr;
  if(cam.z<.9){float gor=smoothstep(.9,.1,cam.z)*gv;
   vec4 s1=esya(o1,p4,vec4(k1.xy+vec2(.004,.012),.32,0.),vec2(.056,.1412),lod(.42,8500.));ust(c,s1*gor);
   vec4 s2=esya(o2,p4,vec4(k2.xy+vec2(0.,.004),.05,0.),vec2(.084,.126),lod(.42,6700.));ust(c,s2*gor);
   vec4 s3=esya(tas,p4,vec4(k3.xy,.62,0.),vec2(.0245,.0358),max(lod(.42,28000.),mix(6.,0.,bul)));s3.rgb=mix(s3.rgb*vec3(.34,.33,.31),s3.rgb*1.05,bul);ust(c,s3*smoothstep(.9,-.1,cam.z)*mix(.80,1.,bul));}
  if(xr>0.){vec4 s3=esya(tas,p4,vec4(k3.xy,.62,0.),vec2(.0245,.0358),lod(.42,28000.));ust(c,s3*sr);float n=length(p4-k3.xy);c+=vec3(.85,1.,1.)*exp(-n*n*900.)*.55*sr*smoothstep(.0,.7,cam.z);}
  /* araya giren buz: beyaz tüller ve kabarcıklar, kamera geçince geride kalır */
  for(int i=0;i<3;i++){float d=.37-float(i)*.13,u=cam.z+d;float s=smoothstep(.015,.13,u);if(s<=0.)continue;float fi=float(i);vec2 p=yer(d,r);float l=lod(d,1024.);
    vec4 k=kabar(p+fi*.37,15.-fi*3.,.30,(abs(1./u-1./odak))*.0011);ust(c,k*s*.55*(1.-yo));
    vec3 b=B(p*(.9+fi*.25)+vec2(.23,.41)*fi+.17,1.,l);float g=smoothstep(.60,.98,G(b))*(.34-.05*fi)*s*(1.-yo);c=mix(c,b*1.06,g);
    c=mix(c,sut*(.86+.26*gl),(1.-exp(-min(u,.13)*sis))*(1.-yo));}
  if(k3.z>.0){ipu(c,k1,r*.2,1.);ipu(c,k2,r*.2,2.);ipu(c,k3,r*.2,3.);}
  /* yüzey */
  if(su>0.){vec2 p=yer(0.,vec2(0));vec3 b=B(p,1.,lod(0.,1024.));float g=G(b);c*=mix(vec3(1.),b*1.28+.04,su*.80*(1.-yo*.7));c+=vec3(.9,1.,.97)*pow(max(g-.70,0.)*3.1,2.)*.30*su*(1.-yo);
   float pa=max(0.,dot(normalize(vec3(-r*42.,1.)),normalize(vec3(-.30+.25*sin(t*.23),-.45,.62))));c+=vec3(1.,1.,.97)*pow(pa,46.)*.16*su*(1.-yo);}
  c*=1.+.10*(gur(v*3.+t*.12)-.5);c+=(h1(v*en+fract(t))-.5)*.014;
  {float m=smoothstep(-.1,.9,cam.z)*(1.-yo);float g=G(c);c=mix(c,mix(vec3(g),c,.72)*1.05+vec3(.018,.012,.012),m);}vec2 w=v-.5;c*=1.-.30*dot(w,w)*(1.-yo);o=vec4(c*acik,1.);}`;
class Buz{
  constructor(c){this.c=c;this.g=GL.ac(c,{alpha:false,preserveDrawingBuffer:true});this.s={cam:[0,0,1.1],odak:1.65,xr:0,iz:0,sis:1.15,bas:.25,bul:0,k:[[0,0,1,0],[0,0,1,0],[0,0,1,0]]};
    c.addEventListener('webglcontextlost',e=>{e.preventDefault();this.P=null;this.hazir=0});c.addEventListener('webglcontextrestored',()=>this.yukle())}
  async yukle(){if(!this.g||this.hazir)return;const A=['buz','beden','rontgen','hancer','bugday','tas'];this.im=this.im||await Promise.all(A.map(a=>GL.yuk('otzi/'+a+'.avif')));const g=this.g;this.P=GL.prog(g,'out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}',BuzFs);this.va=g.createVertexArray();this.T=this.im.map((i,n)=>GL.doku(g,i,{mip:1,alfa:n!==0&&n!==2}));this.hazir=1}
  ciz(t){const g=this.g,P=this.P;if(!P||g.isContextLost()||!this.hazir)return;const u=P.u,s=this.s,W=this.c.width,H=this.c.height;g.viewport(0,0,W,H);g.useProgram(P.p);g.bindVertexArray(this.va);
    ['buz','bed','ron','o1','o2','tas'].forEach((n,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,this.T[i]);g.uniform1i(u[n],i)});
    const f=(n,...a)=>u[n]&&g['uniform'+a.length+'f'](u[n],...a);f('en',W,H);f('cam',...s.cam);f('t',t%400);f('odak',s.odak);f('xr',s.xr);f('acik',1);f('iz',s.iz);f('sis',s.sis);f('bas',s.bas);f('bul',s.bul);s.k.forEach((k,i)=>f('k'+(i+1),...k));f('isk',.22+.28*Math.sin(t*.19),-.42+.12*Math.sin(t*.27));g.drawArrays(g.TRIANGLES,0,3)}
  /* sahnedeki noktanın ekrandaki yeri (0–1) */
  ekran(x,y,d=.17){const[a,b,h]=this.s.cam,k=1.65/Math.max(h+d,.004),o=this.c.height/this.c.width;return[.5+(x-a)*k,.5+(y-b)*k/o]}
}
