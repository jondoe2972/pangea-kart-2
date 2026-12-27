'use strict';
/* Saatin arkası ve çan odası. Durağan katmanlar ışık izlemeyle önceden hesaplandı (gündüz ışığı ve fener ışığı ayrı ayrı);
   akreple yelkovanın gölgesi, para, sarkaç, odak, gün ışığı, çekiç ve titreşim burada canlı çizilir. */
const SaatGL=(()=>{
const TEPE='out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}';
const ORTAK=`in vec2 v;out vec4 o;uniform vec2 en;uniform float T;
const float TN=.4452287,AS=.5555556,HY=-1.55;const vec3 KO=vec3(0.,.215,0.),KF=vec3(0.,-.2334454,.9723699),KU=vec3(0.,.9723699,.2334454);
float h1(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*43758.5453);}
vec2 kadraj(vec2 s){float a=en.x/en.y;return a<=AS?vec2(.5+(s.x-.5)*a/AS,s.y):vec2(s.x,.5+(s.y-.5)*AS/a);}
vec3 isin(vec2 q){return normalize(KF+vec3((2.*q.x-1.)*TN*AS,0.,0.)+KU*((1.-2.*q.y)*TN));}
vec3 ac(vec3 c){return pow(c,vec3(2.2));}
vec3 ton(vec3 x){x=max(x,0.);x=x*(2.51*x+.03)/(x*(2.43*x+.59)+.14);return pow(clamp(x,0.,1.),vec3(1./2.2));}
const vec3 OPAL=vec3(.9255,.9412,.9333);
`;
/* 1: arka plan (gerçek kadranın demirleri, gölge akrep ve yelkovan) */
const F1=ORTAK+`uniform sampler2D aA,aB,el;uniform vec3 dis;uniform float fen,sa,sb,dk;
float yelk(vec2 p,float ac,float lod){float s=sin(ac),c=cos(ac);float u=dot(p,vec2(s,c))*565.,w=dot(p,vec2(c,-s))*565.;vec2 t=vec2(141.44+w*2.08,1177.28-u*2.08)/vec2(568.,1547.);return abs(w)>66.||t.y<0.||t.y>1.?0.:textureLod(el,t,lod).a;}
float akr(vec2 p,float ac,float lod){float s=sin(ac),c=cos(ac);float u=dot(p,vec2(s,c))*565.,w=dot(p,vec2(c,-s))*565.;vec2 t=vec2(427.44+w*2.08,678.08-u*2.08)/vec2(568.,1547.);return abs(w)>66.||t.y<0.||u<-158.?0.:textureLod(el,t,lod).a;}
void main(){vec2 q=vec2(v.x,v.y*1.18-.18);vec3 A=ac(texture(aA,v).rgb),B=ac(texture(aB,v).rgb)*.625;vec3 d=isin(q);float t=14./d.z;vec2 p=vec2(-d.x*t,KO.y+d.y*t-HY)/3.5;float r=length(p);
 float g=0.;if(r<1.){float y=0.;if(sb<.004)y=yelk(p,sa,2.6);else for(int i=0;i<7;i++)y+=yelk(p,sa-sb*(float(i)+h1(gl_FragCoord.xy))/7.,2.6)/7.;g=max(y,akr(p,dk,2.6))*smoothstep(1.,.985,r);}
 vec3 c=A*dis*(1.-g*.95)+B*fen*(1.-g*.3);o=vec4(sqrt(clamp(c/4.,0.,1.)),1.);}`;
/* 2: önde sarkaç, para, raf; odak kayması */
const F2=ORTAK+`uniform sampler2D bg,kA,kB,rA,rB,pr;uniform vec3 dis,pC,pN;uniform vec2 kay;uniform float fen,od,yak,sal,pB,pS,isi,ust;uniform int pV;
vec3 arka(vec2 q){vec2 z=vec2(.5,.37);q=z+(q-z)/(1.+.10*yak)+kay;vec2 u=vec2(q.x,1.-(q.y+.18)/1.18);float r=.034*(1.-od);float M=en.y;vec3 c=vec3(0.);
 if(r<.0012){c=texture(bg,u).rgb;c*=c;}else{float lod=max(0.,log2(r*M/2.1));float f0=h1(gl_FragCoord.xy)*6.283;float w=0.;for(int i=0;i<30;i++){float k=sqrt((float(i)+.5)/30.),f=f0+float(i)*2.39996;vec2 e=vec2(cos(f)/AS,sin(f)/1.18)*k*r;vec3 s=textureLod(bg,u+e,lod).rgb;s*=s;float a=.6+dot(s,vec3(.7));c+=s*a;w+=a;}c/=w;}
 vec3 b=textureLod(bg,u,5.).rgb,b2=textureLod(bg,u,6.5).rgb;return c*4.+(b*b*.30+b2*b2*.42);}
vec4 kat(sampler2D a,sampler2D b,vec2 u,float bl,vec2 ol,float kb){if(bl<.0008){vec4 s=texture(a,u);return vec4((ac(s.rgb)*.08333*dis+ac(texture(b,u).rgb)*kb*fen)*s.a,s.a);}
 vec4 c=vec4(0.);float lod=max(0.,log2(bl*en.y/2.4)),f0=h1(gl_FragCoord.xy+3.)*6.283;for(int i=0;i<16;i++){float k=sqrt((float(i)+.5)/16.),f=f0+float(i)*2.39996;vec2 e=vec2(cos(f)*AS,sin(f))*k*bl*ol;e.x/=AS*AS;vec4 s=textureLod(a,u+e,lod);if(u.x+e.x<0.||u.x+e.x>1.)s.a=0.;c+=vec4((ac(s.rgb)*.08333*dis+ac(textureLod(b,u+e,lod).rgb)*kb*fen)*s.a,s.a);}return c/16.;}
/* para: gerçek bir 1863 penisinin fotoğrafı, kalınlığı olan yuvarlak levha */
const float PR=.0154,PH=.00085;
vec4 para(vec3 d,float px){vec3 N=normalize(pN),t=normalize(cross(vec3(0.,0.,1.),N)),b=cross(N,t);float dn=dot(d,N);vec4 c=vec4(0.);if(abs(dn)<1e-3)return c;float yon=dn<0.?1.:-1.;
 vec3 lk=normalize(vec3(-.36,.55,-.05)-pC);
 for(int i=0;i<9;i++){float h=yon*PH*(1.-float(i)*.25);float s=dot(pC+N*h-KO,N)/dn;if(s<=0.)continue;vec3 p=KO+d*s-pC-N*h;float r=length(p);float a=smoothstep(PR+px*s*.7,PR-px*s*.7,r);if(a<=0.)continue;
  vec3 k,n;float ro;if(i==0){float cs=cos(pS),sn=sin(pS);vec2 e=vec2(dot(p,t),dot(p,b))/PR*.985;e=mat2(cs,sn,-sn,cs)*e;vec2 u=.5+.5*vec2(-e.x*yon,-e.y);vec3 x=ac(textureLod(pr,u,.4).rgb);float dd=1./256.;float lx=textureLod(pr,u+vec2(dd,0.),1.).g-textureLod(pr,u-vec2(dd,0.),1.).g,ly=textureLod(pr,u+vec2(0.,dd),1.).g-textureLod(pr,u-vec2(0.,dd),1.).g;
    vec2 g=-vec2(-lx*yon,-ly)*1.5;g=mat2(cs,-sn,sn,cs)*g;float kn=smoothstep(PR*.945,PR,r);n=normalize(N*yon+t*g.x+b*g.y+normalize(p+1e-6)*kn*.55);k=x*1.15;ro=.30;}
  else{n=normalize(p);k=vec3(.17,.085,.045);ro=.42;}
  float df=max(dot(n,lk),0.);vec3 hh=normalize(lk-d);float sp=pow(max(dot(n,hh),0.),mix(90.,24.,ro));vec3 rf=reflect(d,n);
  /* kadranın aydınlığı parada yansır */
  vec2 w=rf.z>.02?(pC.xy+rf.xy*(14./rf.z)-vec2(0.,HY))/3.5:vec2(9.);float yn=smoothstep(2.1,.35,length(w))*step(.02,rf.z);
  k*=vec3(.80,.70,.62);vec3 q=k*(fen*(vec3(1.,.80,.56)*(df*.62+.12))+dis*(.10+.10*max(n.z,0.)))+(k*2.1+.02)*(fen*vec3(1.,.8,.56)*sp*1.0+dis*yn*.34);
  if(i==0)q*=.55+.45*smoothstep(PR,PR*.93,r)*1.;float al=(1.-c.a)*a;c.rgb+=q*al;c.a+=al;if(c.a>.99)break;}
 return c;}
void main(){vec2 q=kadraj(v);float px=2.*TN/en.y;vec3 c=arka(q);
 /* odak arkaya geçerken yakındaki parçalar büyüyüp yana ve aşağı kayar */
 float z=1.+1.9*yak*yak;vec2 f=vec2(.5-1.15*yak*yak,.70+.55*yak*yak);
 vec2 k=vec2(.5,.70)+(q-vec2(.5,.70)-vec2(1.05*yak*yak,.10*yak))/z;
 vec2 e=(k-vec2(.5,-.9))*vec2(AS,1.);float cs=cos(sal),sn=sin(sal);e=vec2(e.x*cs+e.y*sn,-e.x*sn+e.y*cs);vec2 ks=e/vec2(AS,1.)+vec2(.5,-.9);
 vec2 u=vec2((ks.x-.10)/.80,(ks.y+.18)/1.18);float bl=.030*od;
 if(yak<.995){
  vec4 s=u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.?kat(kA,kB,u,bl,vec2(1.25,.85),.77):vec4(0.);
  vec3 dp=isin(pV==2?ks:k);
  if(pV>0){float yp=pV==2?0.:-.004;float t=(yp-KO.y)/dp.y;vec3 g=KO+dp*t;float yk=max(pC.y-yp,0.);vec2 l=g.xz-pC.xz-vec2(.5,-.35)*yk*.35;float ko=smoothstep(PR+.004+yk*.35,PR*.7-yk*.1,length(l))*.72/(1.+yk*55.);if(pV==2||pC.y>.0)s.rgb*=1.-ko*step(ks.y,.80);
   vec2 u2=vec2(k.x,(k.y-.70)/.30);if(pV==1)u2.y+=0.;}
  c=c*(1.-s.a)+s.rgb;
  vec4 P=vec4(0.);if(pV>0)P=para(dp,px/z);if(pV==2)c=c*(1.-P.a*(1.-od))+P.rgb*(1.-od);
  vec2 kr=vec2(k.x,k.y-.42*yak);vec2 ur=vec2(kr.x,(kr.y-.70)/.30);if(ur.y>0.&&ur.y<1.){vec4 r=kat(rA,rB,ur,bl,vec2(1.,3.3),.385);if(pV==1){float t=(-.004-KO.y)/dp.y;vec3 g=KO+dp*t;float yk=max(pC.y+.004,0.);float ko=smoothstep(PR+.005+yk*.4,PR*.7,length(g.xz-pC.xz-vec2(.5,-.35)*yk*.35))*.70/(1.+yk*40.);r.rgb*=1.-ko;}c=c*(1.-r.a)+r.rgb;}
  if(pV==1)c=c*(1.-P.a)+P.rgb;}
 c*=isi;c=ton(c);
 c+=(h1(gl_FragCoord.xy+fract(T)*61.)-.5)*.018;
 float ka=smoothstep(ust,ust-.13,v.y);c=mix(c,OPAL,ka);
 o=vec4(clamp(c,0.,1.),1.);}`;
/* 3: çan odası */
const F3=ORTAK+`uniform sampler2D ca,ce;uniform vec4 kt;uniform float vu,vz,ce1,gir,ust,sars;
void main(){vec2 q=kadraj(v);q.x+=max(0.,1.-en.x/en.y/AS)*.27+.022;vec2 z=vec2(.60,.52);float b=1.02+.16*(1.-gir)*(1.-gir);q=z+(q-z)/b+vec2(sin(T*.23)*.0035,cos(T*.31)*.0022+.05*(1.-gir));q+=vec2(sin(vz*71.),cos(vz*83.))*.0042*sars;
 /* çan titrer: ağız iki yana esner */
 float g=smoothstep(.36,.60,q.y)*smoothstep(.68,.63,q.y)*smoothstep(.42,.36,abs(q.x-.485));float a=vu*.0075*g;vec3 c;
 if(a<.0002)c=texture(ca,q).rgb;else{c=vec3(0.);for(int i=0;i<5;i++){float k=float(i)/4.*2.-1.;c+=texture(ca,q+vec2(a*k*sign(q.x-.485+1e-4)*(abs(q.x-.485)*2.6),a*.25*k)).rgb*.2;}}
 /* çekicin gölgesi ve çekiç */
 float ug=ce1;vec2 ds=(q-vec2(.835,.609))*vec2(AS,1.);c*=1.-.45*exp(-dot(ds,ds)/(.0006+.004*ug))*(1.-min(1.,ug*2.4))*step(q.x,.86);
 vec2 m=vec2(.9187,.3416),e=(q-m)*vec2(AS,1.);float ac1=ug*.36;vec4 H=vec4(0.);int n=ug>.02&&ug<.9?4:1;for(int i=0;i<n;i++){float w=ac1+float(i)*.012*sars*0.;float s=sin(w),k=cos(w);vec2 p=vec2(e.x*k-e.y*s,e.x*s+e.y*k)/vec2(AS,1.)+m;vec2 u=(p-kt.xy)/(kt.zw-kt.xy);if(u.x>0.&&u.y>0.&&u.x<1.&&u.y<1.){vec4 h=texture(ce,u);H+=vec4(h.rgb*h.a,h.a);}}H/=float(n);c=c*(1.-H.a)+H.rgb;
 /* ışıkta uçuşan toz; vuruşta kirişlerden dökülür */
 float tz=0.;for(int i=0;i<22;i++){float f=float(i);vec2 r=vec2(h1(vec2(f,1.)),h1(vec2(f,2.)));float ya=fract(r.y+T*(.010+.012*r.x)+vu*0.);vec2 p=vec2(fract(r.x+.03*sin(T*.4+f)),.26+ya*.74);float R=.0010+.0016*h1(vec2(f,5.));tz+=smoothstep(R*2.2,0.,length((q-p)*vec2(AS,1.)))*(.25+.35*h1(vec2(f,7.)));}
 if(vz<3.&&vu>.0)for(int i=0;i<26;i++){float f=float(i)+40.;float x=h1(vec2(f,1.)),w=max(0.,vz-h1(vec2(f,3.))*.7);vec2 p=vec2(x+.01*sin(w*5.+f),.29+w*w*.10+w*.06*h1(vec2(f,4.)));float R=.0011+.0014*h1(vec2(f,5.));tz+=smoothstep(R*2.,0.,length((q-p)*vec2(AS,1.)))*.55*smoothstep(3.,1.6,vz)*step(.001,w);}
 c=mix(c,vec3(1.,.97,.90),min(tz,.8));
 c+=(h1(gl_FragCoord.xy+fract(T)*61.)-.5)*.016;
 c=mix(c,OPAL,max(smoothstep(ust,ust-.13,v.y),1.-smoothstep(0.,.55,gir)));o=vec4(clamp(c,0.,1.),1.);}`;
return class{
 constructor(c){this.c=c;const g=this.g=GL.ac(c,{alpha:false});if(!g)return;c.addEventListener('webglcontextlost',e=>{e.preventDefault();this.hazir=0});
  this.P=[F1,F2,F3].map(f=>GL.prog(g,TEPE,f));this.va=g.createVertexArray();this.fb=g.createFramebuffer();this.fw=0}
 async yukle(){const g=this.g,A='bigben/',AD=['arka','arkab','el','sark','sarkb','raf','rafb','para','can','cekic'];const I=await Promise.all(AD.map(a=>GL.yuk(A+a+'.webp')));this.D={};I.forEach((i,k)=>this.D[AD[k]]=GL.doku(g,i,{mip:!/^(can|cekic|arka)/.test(AD[k])}));this.hazir=1}
 bag(p,L){const g=this.g;L.forEach(([ad,d],i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,d);p.u[ad]&&g.uniform1i(p.u[ad],i)});g.activeTexture(g.TEXTURE0)}
 ciz(s){const g=this.g;if(!this.hazir||g.isContextLost())return;const W=this.c.width,H=this.c.height,D=this.D;g.disable(g.BLEND);g.bindVertexArray(this.va);
  const U=(p,o)=>{for(const k in o){const u=p.u[k];if(!u)continue;const v=o[k];Array.isArray(v)?g['uniform'+v.length+'f'](u,...v):g.uniform1f(u,v)}};
  if(s.can){const p=this.P[2];g.bindFramebuffer(g.FRAMEBUFFER,null);g.viewport(0,0,W,H);g.useProgram(p.p);this.bag(p,[['ca',D.can],['ce',D.cekic]]);U(p,{en:[W,H],T:s.T,kt:s.kt,vu:s.vu,vz:s.vz,ce1:s.ce,gir:s.gir,ust:s.ust2,sars:s.sars});g.drawArrays(g.TRIANGLES,0,3);return}
  const w=Math.round(Math.min(W,1080)),h=Math.round(w*1.8*1.18);
  if(this.fw!==w){this.fw=w;this.fd&&g.deleteTexture(this.fd);const t=this.fd=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texStorage2D(g.TEXTURE_2D,Math.floor(Math.log2(h))+1,g.RGBA8,w,h);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.MIRRORED_REPEAT);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);g.bindFramebuffer(g.FRAMEBUFFER,this.fb);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0)}
  let p=this.P[0];g.bindFramebuffer(g.FRAMEBUFFER,this.fb);g.viewport(0,0,w,h);g.useProgram(p.p);this.bag(p,[['aA',D.arka],['aB',D.arkab],['el',D.el]]);U(p,{en:[w,h],T:s.T,dis:s.dis,fen:s.fen,sa:s.sa,sb:s.sb,dk:s.dk});g.drawArrays(g.TRIANGLES,0,3);
  g.bindFramebuffer(g.FRAMEBUFFER,null);g.bindTexture(g.TEXTURE_2D,this.fd);g.generateMipmap(g.TEXTURE_2D);
  p=this.P[1];g.viewport(0,0,W,H);g.useProgram(p.p);this.bag(p,[['bg',this.fd],['kA',D.sark],['kB',D.sarkb],['rA',D.raf],['rB',D.rafb],['pr',D.para]]);U(p,{en:[W,H],T:s.T,dis:s.dis,fen:s.fen,od:s.od,yak:s.yak,sal:s.sal,pC:s.pC,pN:s.pN,pS:s.pS,isi:s.isi,ust:s.ust,kay:s.kay});g.uniform1i(p.u.pV,s.pV);g.drawArrays(g.TRIANGLES,0,3)}
}})();
