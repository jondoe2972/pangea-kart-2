/* at.js: Tahta At'ın karnı. Önceden hesaplanmış ışık geçişleri (gün, iki meşale, ay, açık kapı) burada canlı karışır;
   aralıklardan arkadaki kent görünür, göz aralığa dayanınca yakın tahtaya geçilir. */
'use strict';
const AT_FS=`in vec2 v;out vec4 o;
uniform sampler2D gun,kat,mas,dg,d3;const vec2 AB=vec2(3200.,3336.);
uniform vec2 en,par,hed,goz;uniform float t,z,wG,wA,wL,wR,wN,gol,sars,miz,kap,ile,kara,lao,kb,bakY,nef,toz,sup;
float h1(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*43758.5453);}
float gu(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float bu(vec2 q){return .5*gu(q)+.27*gu(q*2.03+7.)+.15*gu(q*4.1+3.)+.08*gu(q*8.3+1.);}
vec3 li(vec3 c){return pow(c,vec3(2.2));}
float K(vec2 u,vec2 k){u=clamp(u,.001,.999);return pow(texture(kat,(k+u)*.5).r,2.2);}
float M(vec2 u,vec2 k){u=clamp(u,.0015,.9985);return texture(mas,(k+u)/vec2(3.,2.)).r;}
/* alev: gövdeye bindirilen canlı ateş */
vec3 alev(vec2 q,float s,float tt){q/=s;if(abs(q.x)>1.4||q.y<-.3||q.y>2.6)return vec3(0.);float n=bu(vec2(q.x*2.2+s*90.,q.y*1.5-tt*2.4));float x=q.x+(n-.5)*.9*q.y*.7;float w=.52*(1.-q.y/2.1)*smoothstep(-.25,.25,q.y);float a=smoothstep(w,w*.15-.04,abs(x)*(1.+.5*n))*smoothstep(2.2,.5,q.y+n*.9);return mix(vec3(1.,.20,.02),vec3(1.,.72,.30),a*a)*a*2.3;}
/* dışarısı: q 0–1 (y aşağı) kendi resminde */
vec3 disG(vec2 q){vec3 c=li(texture(dg,clamp(q,.002,.998)*vec2(1600.,1200.)/AB).rgb);
 vec2 k0=vec2(.41,.54),k1=vec2(.62,.96);vec2 r=(q-k0)/(k1-k0);if(all(greaterThan(r,vec2(0.)))&&all(lessThan(r,vec2(1.)))){float f=clamp(lao,0.,7.);float i=floor(f),j=min(i+1.,7.);vec2 b=clamp(r,.004,.996);vec2 kk=vec2(336.,504.)/AB,oy=vec2(0.,1200.)/AB;vec3 A=li(texture(dg,oy+vec2((i+b.x)*kk.x,b.y*kk.y)).rgb),B=li(texture(dg,oy+vec2((j+b.x)*kk.x,b.y*kk.y)).rgb);float e=min(min(r.x,1.-r.x),min(r.y,1.-r.y));c=mix(c,mix(A,B,smoothstep(.25,.75,f-i)),smoothstep(0.,.06,e));}
 float g=exp(-length((q-vec2(.512,.47))*vec2(1.3,2.2))*5.);c+=vec3(1.,.55,.2)*g*.32;float d=bu(vec2(q.x*5.-t*.10,q.y*9.+t*.02));c=mix(c,vec3(.92,.50,.24),smoothstep(.42,.58,q.y)*smoothstep(.95,.55,q.y)*(.08+.30*d*d));return c*1.35;}
vec3 disK(vec2 q){vec3 c=li(texture(dg,(vec2(1600.,0.)+clamp(q,.002,.998)*vec2(1600.,1200.))/AB).rgb);
 vec2 k0=vec2(.20,.54),k1=vec2(.77,.88);vec2 r=(q-k0)/(k1-k0);if(all(greaterThan(r,vec2(0.)))&&all(lessThan(r,vec2(1.)))){float f=mod(t*6.,8.);float i=floor(f),j=mod(i+1.,8.);vec2 b=clamp(r,.003,.997);vec2 kk=vec2(912.,408.)/AB,oy=vec2(0.,1704.)/AB;vec2 ci=vec2(mod(i,2.),floor(i/2.)),cj=vec2(mod(j,2.),floor(j/2.));vec3 A=li(texture(dg,oy+(ci+b)*kk).rgb),B=li(texture(dg,oy+(cj+b)*kk).rgb);float e=min(min(r.x,1.-r.x),min(r.y,1.-r.y));c=mix(c,mix(A,B,smoothstep(.2,.8,f-i)),smoothstep(0.,.05,e));}
 float ti=.86+.14*gu(vec2(t*7.,1.))+.08*sin(t*23.);c*=mix(1.,ti,smoothstep(.9,.2,length((q-vec2(.5,.66))*vec2(1.,1.4))));
 float ort=mix(1.,smoothstep(.02,.10,dot(c,vec3(.33))),smoothstep(.585,.61,q.y));vec2 a=vec2((q.x-.5)*1600.,(.652-q.y)*1200.);if(abs(a.x)<120.){vec3 F=max(alev(a,72.,t),max(alev(a-vec2(-20.,0.),46.,t*1.2+7.),alev(a-vec2(21.,0.),50.,t*1.1+3.)));float fa=clamp(max(F.r,F.g)*.8,0.,1.)*ort;c=mix(c,F,fa);c+=vec3(1.,.45,.12)*exp(-length((a-vec2(0.,50.))*vec2(1.,.75))/55.)*.35*ti*ort*smoothstep(120.,60.,abs(a.x));}
 return c*1.5;}
vec3 disN(vec2 q){vec3 c=li(texture(d3,clamp(q,.002,.998)).rgb);float w=smoothstep(.368,.374,q.y)*smoothstep(.405,.392,q.y)*step(.24,q.x);float l=dot(c,vec3(.33));c*=mix(1.,.45+.75*gu(vec2(q.x*420.,q.y*900.-t*2.2)),w*smoothstep(.02,.2,l));c=mix(c,c*vec3(.50,.60,.76)/(1.+l*.9),w);vec2 ay=(q-vec2(.6495,.1878))*vec2(2000.,2178.);c+=vec3(.62,.74,1.)*(exp(-length(ay)/70.)*.16+exp(-length(ay)/20.)*.25);float is=smoothstep(.02,.14,c.r-c.b*1.4);c*=1.+is*(.18*sin(t*9.+q.x*60.)+.22*(gu(vec2(t*6.,floor(q.x*20.)))-.5));return c*1.45;}
vec3 dis(vec2 q){vec3 c=vec3(0.);if(wG>.01)c+=disG(q)*wG;if(wA>.01)c+=disK(q)*wA;if(wN>.01){vec2 p=vec2(.5+(q.x-.5)*.62,.40+(q.y-.45)*.52);c+=disN(p)*wN;}return c;}
/* atın içi: u kendi karesinde */
vec3 ic(vec2 u,float asp){vec2 u0=u;
 float d=M(u0,vec2(2.,0.));for(int i=0;i<2;i++){d=M(u0+par*(.32/max(d,.12)-.42),vec2(2.,0.));}u=u0+par*(.32/max(d,.12)-.42);
 float ti=.80+.20*gu(vec2(t*6.3,2.))+.07*sin(t*19.),t2=.78+.22*gu(vec2(t*5.1,9.))+.06*sin(t*23.);
 float du=.80+.42*bu(vec2(u.x*3.+t*.05,u.y*2.2-t*.035));
 /* dışarıda yürüyen adamın gölgesi ve at çekilirken kayan gölgeler */
 float gk=1.-.86*exp(-pow((u.x+(u.y-.45)*.16-gol)*5.2,2.))*step(-.5,gol);gk*=mix(1.,.25+.9*smoothstep(.3,.62,gu(vec2(u.x*3.2-t*2.6,u.y*.6+t*.3))),sup);
 vec3 g=li(texture(gun,vec2(u.x/1.4,u.y)).rgb);
 if(miz>.01){vec2 s=(u-vec2(.34,.32))/vec2(.40,.40);if(s.x>0.&&s.x<1.&&s.y>0.&&s.y<1.){vec3 q=li(texture(gun,vec2((1.+s.x*.4)/1.4,s.y*.4)).rgb);float e=min(min(s.x,1.-s.x),min(s.y,1.-s.y));g=mix(g,q,miz*smoothstep(0.,.08,e));}}
 vec3 c=g*wG*gk*mix(1.,du,.6);
 float gl=dot(g,vec3(.33));c=mix(c,c*vec3(1.05,.93,.80),.5);
 vec3 al=vec3(1.,.43,.13);
 if(wL+wR>.01){c+=K(u,vec2(0.,0.))*al*2.1*wL*ti*du;c+=K(u,vec2(1.,0.))*al*2.1*wR*t2*du;c+=g*al*.02*(wL+wR);}
 if(wN>.01){float a=K(u,vec2(0.,1.)),b=K(u,vec2(1.,1.));c+=mix(a,b,smoothstep(.05,.9,kap))*vec3(.50,.68,1.)*1.5*wN*mix(1.,du,.5);c+=g*vec3(.45,.6,1.)*.012*wN;}
 float m=smoothstep(.25,.75,M(u,vec2(0.,0.)));vec2 dq=vec2(.5+(u.x-.5)*.55,.47+(u.y-.46)*.62)-par*.8;vec3 D=dis(dq);
 vec3 ga=D*mix(1.5,1.,z)+(c*.65)*(1.-.8*z)*(wG+.35);ga*=mix(1.,gk,.85*wG);c=mix(c,ga,m*min(1.,wG+wA+wN));
 /* kapak: alttan menteşeli, dışa düşer */
 if(kap>.002){float ac=smoothstep(.3,.7,M(u,vec2(1.,0.)));
  vec2 dq2=vec2(.5+(u.x-.5)*mix(.62,.62,ile),.43+(u.y-.46)*.60)-par*.8;vec3 D2=disN(dq2)*wN;
  float ic_=step(.3300,u.x)*step(u.x,.6705)*step(.252,u.y)*step(u.y,.6790);vec3 k=mix(c,D2,ic_);
  float th=kap*1.72;/* kapak düzlemi */vec2 ek=vec2((u.x-.5)*1.1412,(.5-u.y)*1.4265);vec3 R=normalize(vec3(ek.x,1.,ek.y));float eg=-.053;R=vec3(R.x,R.y*cos(eg)-R.z*sin(eg),R.y*sin(eg)+R.z*cos(eg));
  vec3 C=vec3(0.,-3.05,.94);/* menteşe başlangıçta */vec3 U=vec3(0.,sin(th),cos(th)),N=vec3(0.,cos(th),-sin(th));float q=-dot(C,N)/dot(R,N);vec3 P=C+R*q;float s=dot(P,U);
  if(q>0.&&s>0.&&s<1.62&&abs(P.x)<.54){vec3 P0=vec3(P.x,0.,s)-C;float cb=cos(-eg),sb=sin(-eg);vec3 Q=vec3(P0.x,P0.y*cb-P0.z*sb,P0.y*sb+P0.z*cb);vec2 w=vec2(.5+Q.x/Q.y/1.1412,.5-Q.z/Q.y/1.4265);float mm=smoothstep(.25,.75,M(w,vec2(0.,0.)));vec3 tk=(li(texture(gun,vec2(w.x/1.4,w.y)).rgb)*.10+K(w,vec2(0.,1.))*.6)*vec3(.50,.68,1.)*mix(1.6,.5,kap);k=mix(tk,k,mm*(1.-ic_*0.));}
  c=mix(c,k,max(ic_,(q>0.&&s>0.&&s<1.62&&abs(P.x)<.54)?1.:0.)*smoothstep(0.,.02,kap));}
 return c;}
void main(){vec2 q=v;float asp=en.x/en.y;
 vec2 s=asp<.8?vec2(.5+(q.x-.5)*asp/.72,(q.y-.1)/.9):vec2(q.x,.46+(q.y-.5)*.8/asp);float ust=asp<.8?smoothstep(-.03,.10,s.y):1.;
 s+=sars*vec2(sin(t*61.),cos(t*53.))*.010;
 vec3 c=vec3(0.);float yz=smoothstep(.55,.92,z);/* yakın plana geçiş */
 if(ile<.999&&yz<.999){float b=mix(1.,.16,smoothstep(0.,1.,z));vec2 u=mix(hed,s,1.)+(s-hed)*(b-1.);
  if(ile>0.){vec2 m=vec2(.5,.47);u=m+(s-m)*mix(1.,.17,ile*ile);}
  c=ic(u,asp)*mix(ust,1.,max(smoothstep(0.,.5,z),smoothstep(.2,.7,ile)));
  /* toz: ışığın içinde süzülen parçacıklar */
  if(ile<.5){float is=dot(textureLod(gun,vec2(clamp(s.x,.01,.99)/1.4,s.y),4.).rgb,vec3(.33));is=is*is*(wG*1.6+wN*.30+(wL+wR)*.25);for(int i=0;i<4;i++){float f=float(i);vec2 g=s*vec2(.8,1.)*(9.+f*7.)+vec2(t*(.05+.03*f)+f*3.7+par.x*(6.-f),-t*(.09-.05*toz)*(1.+f*.3)+f*1.9);g+=.35*vec2(sin(t*.4+g.y),cos(t*.33+g.x));vec2 id=floor(g);float h=h1(id+f*17.);vec2 p=fract(g)-.5-(vec2(h1(id+3.),h1(id+8.))-.5)*.7;float r=.028+.05*h;c+=vec3(1.,.86,.66)*mix(vec3(1.),vec3(.6,.8,1.),wN)*smoothstep(r,r*.2,length(p))*step(.45-.35*toz,h)*is*(.35+.65*sin(t*(.7+h)+h*30.)*.5+.32)*(1.+toz*2.);}}
 }
 if(yz>.001){vec2 y=vec2((q.x-.5)*asp/.8,q.y-.5)*.66;y*=mix(2.6,1.,smoothstep(.4,1.,z));vec2 k=vec2(y.x-goz.x*.21,y.y)+.5;vec2 kc=clamp(k,.002,.998);float a=smoothstep(.12,.88,M(kc,vec2(1.,1.)));float l=pow(M(kc,vec2(0.,1.)),2.2);
  float e=en.x/en.y;vec2 dq=vec2(.5+(q.x-.5)*e*.62+goz.x*.30,.52+(q.y-.5)*.80+goz.y*.10);if(wG>.5)dq=vec2(.512+(q.x-.5)*e*.56+goz.x*.30,.60+(q.y-.5)*.74+goz.y*.10);
  vec3 D=dis(dq);vec3 kr=vec3(1.,.72,.45)*wG*.9+vec3(1.,.42,.13)*wA*.55*(.85+.15*gu(vec2(t*7.,1.)))+vec3(.5,.68,1.)*wN*.5;vec3 T=l*kr*.85;vec3 Y=mix(D,T,a);c=mix(c,Y,yz);}
 if(ile>0.){float e=en.x/en.y;float f=smoothstep(.55,1.,ile);float ge=.78;vec2 dq=e<.92?vec2(.5+(q.x-.5)*e*ge*1.12,bakY+(q.y-.5)*ge):vec2(q.x,bakY+(q.y-.5)*.92/e);dq.x+=goz.x*.16;vec3 D=disN(dq);c=mix(c,D,f);}
 float r=length((q-.5)*vec2(1.,1.15));c*=1.-smoothstep(.35,.86,r)*(.62+.0*nef);c*=1.-nef*smoothstep(.62-.40*nef,.95-.3*nef,r+.03*kb);
 c*=1.-kara;c=c/(1.+c*.22)*1.12;c=pow(max(c,0.),vec3(1./2.2));vec2 gp=floor(q*en);c+=(fract(52.9829189*fract(dot(gp+floor(t*24.)*5.588,vec2(.06711056,.00583715))))-.5)*.014;o=vec4(c,1.);}`;
class Karin{constructor(c){this.c=c;this.s={};this.sifir()}
  sifir(){this.f='bak1';this.u={z:0,wG:1,wA:0,wL:0,wR:0,wN:0,gol:-1,sars:0,miz:0,kap:0,ile:0,kara:1,lao:0,kb:0,bakY:.40,nef:0,toz:0,sup:0,goz:[0,0],hed:[.5,.45],par:[0,0]};this.p=null;this.sure=0;this.n=0;this.hz=1}
  kur(){if(this.g)return this.hazir;const g=this.g=GL.ac(this.c,{alpha:false,preserveDrawingBuffer:true});if(!g){this.yok=1;return Promise.resolve()}
    this.P=GL.prog(g,'out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}',AT_FS);this.va=g.createVertexArray();this.T=[];
    const al=async(ad,i,gri,mip)=>{const m=await GL.yuk('truva/'+ad+'.webp');if(ad==='maske')this.araliklar(m);const t=g.createTexture();g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,false);gri?g.texImage2D(g.TEXTURE_2D,0,g.R8,g.RED,g.UNSIGNED_BYTE,m):g.texImage2D(g.TEXTURE_2D,0,g.RGB8,g.RGB,g.UNSIGNED_BYTE,m);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,mip?g.LINEAR_MIPMAP_LINEAR:g.LINEAR);if(mip)g.generateMipmap(g.TEXTURE_2D);this.T[i]=t};
    this.c.addEventListener('webglcontextlost',e=>{e.preventDefault();this.iyi=0;this.kayip&&this.kayip()});
    return this.hazir=Promise.all([al('gun',0,0,1),al('kat',1,1),al('maske',2,1),al('dis',3),al('gece',4)]).then(()=>{this.iyi=1}).catch(e=>{console.error(e);this.yok=1})}
  boyut(M){if(!this.g||!M)return;const o=tuval(this.c,M,M.W>700?1.25:1.6);this.o=o}
  /* parmağa en yakın ışık aralığı (işlemci tarafında küçük maske) */
  araliklar(m){const c=document.createElement('canvas');c.width=250;c.height=312;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(m,0,0,m.width/3,m.height/2,0,0,250,312);const d=x.getImageData(0,0,250,312).data;this.A=[];for(let j=40;j<230;j+=2)for(let i=0;i<250;i++)if(d[(j*250+i)*4]>120)this.A.push([i/250,j/312])}
  sahne(x,y){const a=this.c.width/this.c.height;return a<.8?[.5+(x-.5)*a/.72,(y-.1)/.9]:[x,.46+(y-.5)*.8/a]}
  yakin(x,y){const[u,w]=this.sahne(x,y);let e=[.5,.45],b=9;for(const q of this.A||[]){const d=Math.hypot((q[0]-u)*1.2,(q[1]-w)*.8);if(d<b){b=d;e=q}}return e}
  ciz(t){if(!this.iyi)return;const g=this.g,u=this.P.u,s=this.u;g.viewport(0,0,this.c.width,this.c.height);g.disable(g.BLEND);g.useProgram(this.P.p);g.bindVertexArray(this.va);['gun','kat','mas','dg','d3'].forEach((n,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,this.T[i]);u[n]&&g.uniform1i(u[n],i)});u.en&&g.uniform2f(u.en,this.c.width,this.c.height);u.t&&g.uniform1f(u.t,t);for(const k in s)if(u[k])Array.isArray(s[k])?g.uniform2f(u[k],...s[k]):g.uniform1f(u[k],s[k]);g.drawArrays(g.TRIANGLES,0,3)}
}
