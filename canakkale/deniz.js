/* Nusret'in gecesi: Çanakkale Boğazı'nda sisli gece ve sabah.
   Dünya ekseni: x doğu, y yukarı, z kuzey, birim metre. Ufuktaki tepeler gerçek yükselti verisinden, uzaklıklarıyla birlikte gelir.
   Dalgalar rüzgâr tayfından her karede hesaplanır; uzaktaki görülmeyen küçük eğimler pürüz olarak ışığa katılır.
   Işıldak huzmesi sisin içinde saçılan ışıktır: bakış çizgisi ile huzme ekseninin en yakın noktasından hesaplanır. */
'use strict';
const Bogaz=(()=>{
const N=128,TP=Math.PI*2;
const Dalga=function(L,ruz,yon,guc,tohum){let s=tohum;const rs=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296},gs=()=>Math.sqrt(-2*Math.log(rs()+1e-9))*Math.cos(TP*rs());
  const n=N*N,A=()=>new Float32Array(n),ar=A(),ai=A(),w=A(),kx=A(),ky=A(),kp=.855*9.81/(ruz*ruz);let e=0;
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const q=j*N+i,x=(i<N/2?i:i-N)*TP/L,y=(j<N/2?j:j-N)*TP/L,k=Math.hypot(x,y);kx[q]=x;ky[q]=y;w[q]=Math.sqrt(9.81*k+7.4e-5*k*k*k);if(k<1e-6||i===N/2||j===N/2)continue;
    const c=(x*Math.cos(yon)+y*Math.sin(yon))/k,D=.10+.90*Math.pow(Math.max(0,c),2.5),F=Math.exp(-1.25*(kp/k)**2)/k**3.7*Math.exp(-((k*L/TP/(N*.44))**4))*D,a=Math.sqrt(F);ar[q]=a*gs();ai[q]=a*gs();e+=(ar[q]**2+ai[q]**2)*k*k*2}
  const m=guc/Math.sqrt(e);for(let q=0;q<n;q++){ar[q]*=m;ai[q]*=m}Object.assign(this,{ar,ai,w,kx,ky,zr:A(),zi:A(),yr:A(),yi:A()});
  /* küçülen katmanlar: eğim ortalaması + eğim karesinin ortalaması */
  this.kat=[];for(let b=N;b>=1;b>>=1)this.kat.push(new Float32Array(b*b*4))};
const cosT=new Float32Array(N/2),sinT=new Float32Array(N/2);for(let i=0;i<N/2;i++){cosT[i]=Math.cos(TP*i/N);sinT[i]=Math.sin(TP*i/N)}
const ters=new Uint8Array(N);for(let i=0;i<N;i++){let r=0;for(let b=0;b<7;b++)if(i>>b&1)r|=64>>b;ters[i]=r}
const ur=new Float32Array(N),ui=new Float32Array(N);
const fft1=(R,I,o,a)=>{for(let i=0;i<N;i++){const q=o+ters[i]*a;ur[i]=R[q];ui[i]=I[q]}for(let h=1;h<N;h<<=1){const st=N/(2*h);for(let i=0;i<N;i+=2*h)for(let j=0,t=0;j<h;j++,t+=st){const c=cosT[t],s=sinT[t],p=i+j,q=p+h,x=ur[q]*c-ui[q]*s,y=ur[q]*s+ui[q]*c;ur[q]=ur[p]-x;ui[q]=ui[p]-y;ur[p]+=x;ui[p]+=y}}for(let i=0;i<N;i++){R[o+i*a]=ur[i];I[o+i*a]=ui[i]}};
Dalga.prototype.an=function(t){const{ar,ai,w,kx,ky,zr,zi,yr,yi,kat}=this;
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const q=j*N+i,m=((N-j)%N)*N+(N-i)%N,c=Math.cos(w[q]*t),s=Math.sin(w[q]*t),hr=ar[q]*c-ai[q]*s+ar[m]*c-ai[m]*s,hi=ar[q]*s+ai[q]*c-ar[m]*s-ai[m]*c,x=kx[q],y=ky[q];
    zr[q]=-x*hi-y*hr;zi[q]=x*hr-y*hi;yr[q]=hr;yi[q]=hi}
  for(const[R,I]of[[zr,zi],[yr,yi]]){for(let j=0;j<N;j++)fft1(R,I,j*N,1);for(let i=0;i<N;i++)fft1(R,I,i,N)}
  const a=kat[0];for(let q=0,p=0;q<N*N;q++,p+=4){const x=zr[q],y=zi[q];a[p]=x;a[p+1]=y;a[p+2]=x*x+y*y;a[p+3]=yr[q]}
  for(let l=1,b=N/2;b>=1;l++,b>>=1){const u=kat[l-1],v=kat[l],B=b*2;for(let j=0;j<b;j++)for(let i=0;i<b;i++){const o=(j*b+i)*4,p=(j*2*B+i*2)*4,r=p+B*4;for(let k=0;k<4;k++)v[o+k]=(u[p+k]+u[p+4+k]+u[r+k]+u[r+4+k])*.25}}
  return kat};
/* yumuşak, dikişsiz bulut dokusu (256): r ve g iki ayrı katman */
const bulutDoku=()=>{const n=256,o=new Uint8Array(n*n*4);let s=77;const rs=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296};
  for(let c=0;c<4;c++){const f=new Float32Array(n*n);let g=.5,top=0;for(let b=c<2?4:16;b<=128;b*=2){const r=new Float32Array(b*b).map(rs);for(let j=0;j<n;j++)for(let i=0;i<n;i++){const x=i/n*b,y=j/n*b,x0=x|0,y0=y|0;let u=x-x0,v=y-y0;u=u*u*u*(u*(u*6-15)+10);v=v*v*v*(v*(v*6-15)+10);const x1=(x0+1)%b,y1=(y0+1)%b;f[j*n+i]+=g*((r[y0*b+x0]*(1-u)+r[y0*b+x1]*u)*(1-v)+(r[y1*b+x0]*(1-u)+r[y1*b+x1]*u)*v)}top+=g;g*=.52}
    for(let q=0;q<n*n;q++)o[q*4+c]=Math.max(0,Math.min(255,((f[q]/top-.5)*1.9+.5)*255))}return o};
const VS='out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}';
const FS=`in vec2 v;out vec4 o;uniform vec2 en;uniform vec3 C;uniform float aks,az,tv,hor,t,gun,ses,hiz,sis,dn1;uniform vec2 yolO,yolY;uniform float dm[26];uniform vec3 gem;uniform vec4 isS;uniform vec3 isB;uniform float isA;
uniform int nf;uniform vec4 fl[10];uniform vec2 ft[10];uniform sampler2D d1,d2,pano,nus,filo,nz;
const float ARA=13.;
float h1(vec2 q){vec3 p=fract(vec3(q.xyx)*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float ss(float a,float b,float x){return smoothstep(a,b,x);}
vec3 lin(vec3 c){return pow(c,vec3(2.2));}
/* ay, bulutların arkasında */
const vec3 AY=vec3(.55,.36,-.755);
const vec3 GN=vec3(-.9330,.150,-.3270);
vec3 gok(vec3 d){d=normalize(d);float e=max(d.y,0.);vec2 u=d.xz/(e+.16)*.115;
 float b=texture(nz,u+vec2(t*.0009,.1)).r*.62+texture(nz,u*2.7-vec2(t*.0016,0.)).g*.38;
 float m=max(dot(d,normalize(AY)),0.);
 vec3 g=mix(vec3(.0118,.0136,.0132),vec3(.0032,.0041,.0042),ss(0.,.34,e))*(.50+1.0*b);
 g+=vec3(.215,.220,.198)*(pow(m,14.)*.10+pow(m,60.)*.24+pow(m,420.)*.8)*(.05+1.9*b*b*b);
 vec3 s=mix(vec3(.560,.585,.580),vec3(.330,.362,.370),ss(0.,.45,e))*(.80+.40*b);s+=vec3(.30,.285,.25)*pow(max(dot(d,normalize(vec3(-.35,.30,-.88))),0.),7.)*.65*(1.-aks);
 float mg=max(dot(d,normalize(GN)),0.);s=mix(s,s*vec3(.90,.875,.85),aks);s+=vec3(1.,.90,.78)*aks*(pow(mg,18.)*.16+pow(mg,150.)*.34+pow(mg,2600.)*.9)*(.55+.75*b);
 return mix(g,s,gun);}
vec3 pusr(vec3 d){return gok(normalize(vec3(d.x,length(d.xz)*.035,d.z)));}
/* sisin içindeki huzme: o noktasından d yönüne, en çok zm uzağa */
float huzme(vec3 o0,vec3 d,float zm){if(isS.w<.002)return 0.;vec3 w0=o0-isS.xyz;float bb=dot(d,isB),dd=dot(d,w0),e=dot(isB,w0),q=max(1.-bb*bb,2e-4);
 float a=(bb*e-dd)/q,s=(e-bb*dd)/q;s=max(s,1.);a=max(dot(isS.xyz+isB*s-o0,d),0.);
 vec3 P=o0+d*a,K=isS.xyz+isB*s;float r=length(P-K),w=.9+s*isA,rr=r*r/(w*w),g=exp(-rr*rr*.9)*(.72+.28*exp(-rr*3.))+.085*exp(-r/(w*2.2));
 float son=ss(-1.,1.,(zm-a)/(w/sqrt(q)*.8+1.));
 vec2 f=P.xz*.0042+vec2(P.y*.013,0.);float n=texture(nz,f*vec2(1.,1.7)+vec2(t*.004,t*.0013)).r*.6+texture(nz,f*3.3+vec2(-t*.007,P.y*.02)).g*.4;
 return isS.w*g*w/sqrt(q)/(w*w)*son*exp(-(s*.0011+a*.0004))*(.35+1.25*n)*(1.+.9*pow(max(bb,0.),6.));}
float aydin(vec3 P){vec3 w=P-isS.xyz;float s=dot(w,isB);if(s<1.||isS.w<.002)return 0.;float r=length(w-isB*s),W=.9+s*isA;return isS.w*exp(-pow(r/W,4.)*.9)/(W*W)*exp(-s*.00075);}
/* karşı kıyı: gerçek tepeler */
vec4 kiyi(vec3 d){float a=degrees(atan(d.x,d.z));a=a<0.?a+360.:a;float e=degrees(atan(d.y,length(d.xz)));if(e>-.15)e=max(e,.012);vec2 u=vec2((a-95.)/180.,1.-e/3.2);if(e<0.||e>3.2||u.x<0.||u.x>1.)return vec4(0.);
 vec4 p=textureLod(pano,u,0.);float D=300.*exp(p.r*4.7303);float k=ss(.35,.65,p.b);
 vec3 r=mix(vec3(.0016,.0021,.0019),vec3(.115,.128,.105)*(.55+1.1*p.g),gun);
 float b=texture(nz,vec2(a*.045+t*.0012,e*.10)).r,yt=exp(-e*1.1);
 float sg=mix(3600.,5200.,gun)*mix(1.25,.55,sis*(yt*.7+.3))*(1.25-.75*b);vec3 c=mix(pusr(d)*mix(1.12,1.,gun),r,exp(-D/sg));return vec4(c,k);}
/* gemi: gerçek fotoğraftan */
vec4 gemi(vec2 p,float lod){vec2 u=vec2(p.x/37.+.5,1.-(p.y+.35)/16.9);if(u.x<.0||u.x>1.||u.y<0.||u.y>1.)return vec4(0.);return textureLod(nus,u,lod);}
/* donanma: 1915 fotoğraflarından siluetler ve dumanları */
vec4 filoya(vec2 q,float zb,bool yan){vec4 c=vec4(0.);for(int i=0;i<nf;i++){vec4 f=fl[i];if(f.w<.004||f.y<20.)continue;float D=f.y;if(D>zb)continue;vec2 p=q*D;p.x-=f.x;float y=p.y+C.y;float L=abs(f.z),en1=L*ft[i].y;
  vec3 pc=vec3(gun);float T=exp(-D/mix(1900.,3300.,ss(.0,1.,sis)));
  vec2 u=vec2(p.x/en1*sign(f.z)*.961+.5,1.-(y/L*.961*1024./420.+10./420.));
  float a=0.;if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){vec3 m=textureLod(filo,u,yan?2.5:clamp(log2(1024./(L/D/tv*en.y*.5)),0.,6.)).rgb;a=ft[i].x<.5?m.r:ft[i].x<1.5?m.g:m.b;a=ss(.12,.85,a);}
  /* duman: bacadan çıkar, rüzgârla sola uzar */
  float by=L*.205,bx=(ft[i].x<.5?.03:ft[i].x<1.5?.04:-.03)*en1*sign(f.z);vec2 s=vec2(-(p.x-bx),y-by)/L;float dy=0.;
  if(!yan&&s.x>-.06&&s.x<2.6&&s.y>-.12&&s.y<1.2){float x=max(s.x,0.),mr=.30*pow(x,.55),w=.028+.13*pow(x,.78);vec2 nu=vec2(s.x*.32+t*.013+float(i)*.37,s.y*.55-x*.12);float n=texture(nz,nu).r*.55+texture(nz,nu*2.9+vec2(t*.02,0.)).g*.45;
   float r=(s.y-mr-(n-.5)*.22*pow(x+.02,.5))/w;dy=exp(-r*r*1.4)*ss(-.03,.03,s.x)*exp(-x*1.05)*ss(.26,.72,n+.30*exp(-x*3.))*.92;}
  float ta=max(a,dy*(1.-a))*f.w;if(ta<.004)continue;vec3 k=mix(vec3(.030,.034,.034),vec3(.075,.078,.074),dy*(1.-a))*mix(1.,1.25,ss(0.,L*.2,y));
  /* su üstünde ince pus: gövdenin dibi erir */
  T*=mix(.62,1.,ss(0.,L*.10,y));c.rgb=mix(c.rgb,k*T,1.-c.a>0.?0.:0.);c=c+(1.-c.a)*vec4(k*ta,ta)*vec4(vec3(1.),1.)*vec4(vec3(T),T);
 }return c;}
/* küçük alçak sis yığınları */
float sisli(float x,float y,float z0,float k){float n=texture(nz,vec2(x*.0021*k+t*.0021,z0*.13+y*.006)).r*.65+texture(nz,vec2(x*.0067*k-t*.0032,z0*.31+y*.017)).g*.35;return ss(.44,.86,n);}
void main(){float asp=en.x/en.y;vec2 X=vec2((v.x*2.-1.)*asp,(hor-v.y)*2.)*tv;
 vec3 F=vec3(sin(az),0.,cos(az)),G=vec3(cos(az),0.,-sin(az)),dc=F+G*X.x+vec3(0.,X.y,0.);float dl=length(dc);vec3 d=dc/dl;
 float zt=1e6;vec3 c;bool su=X.y<-.0004;vec3 pus=pusr(d);
 if(!su){c=gok(d);vec4 k=kiyi(d);c=mix(c,mix(pus,c,.35+.65*(1.-gun)),exp(-max(d.y,0.)/.013));c=mix(c,k.rgb,k.a);zt=9000.;}
 else{ /* deniz */
  float z=C.y/-X.y;vec3 P=C+dc*z;zt=z;
  vec2 a1=P.xz/58.,a2=mat2(.829,.559,-.559,.829)*P.xz/9.3,a3=mat2(.54,-.84,.84,.54)*P.xz/271.;
  vec4 w1=texture(d1,a1),w2=texture(d2,a2),w3=texture(d1,a3);vec2 s2=mat2(.829,-.559,.559,.829)*w2.xy,s3=mat2(.54,.84,-.84,.54)*w3.xy;
  float hv=.75+.75*texture(nz,P.xz*.0011+vec2(t*.002,0.)).r;/* esinti lekeleri */
  vec4 w4=texture(d2,mat2(.31,.95,-.95,.31)*P.xz/2.3);vec2 s4=mat2(.31,-.95,.95,.31)*w4.xy;vec2 S=(w1.xy+s2*hv+s3*.40+s4*.62*hv);float va=max(w1.z-dot(w1.xy,w1.xy),0.)+max(w2.z-dot(w2.xy,w2.xy),0.)*hv*hv+.16*max(w3.z-dot(w3.xy,w3.xy),0.)+.38*max(w4.z-dot(w4.xy,w4.xy),0.)*hv*hv+.0004;
  /* dümen suyu */
  vec2 q=P.xz-yolO;float yl=dot(q,yolY),yn=dot(q,vec2(yolY.y,-yolY.x));float gr=gem.z-yl;float iz=0.;
  if(gem.x>-1e5){float w=2.2+pow(max(gr,0.),.62)*.55;iz=ss(w*1.25,w*.55,abs(yn))*ss(-4.,16.,gr)*exp(-max(gr,0.)*.012)*hiz;
   float ka=(abs(yn)-max(gr+12.,0.)*.30-1.)/(1.6+.02*gr);float kd=exp(-ka*ka)*ss(-14.,0.,gr)*exp(-max(gr,0.)*.014)*hiz;S+=vec2(yolY.y,-yolY.x)*sign(yn)*kd*.20*sin(ka*3.);
   float kb=texture(nz,P.xz*.061).b*.6+texture(nz,P.xz*.19+t*.03).a*.4;va+=iz*.006;S+=(vec2(kb,texture(nz,P.zx*.09).b)-.5)*iz*.28;iz*=ss(.42,.75,kb);}
  /* suya inen mayınların halkaları */
  float hal=0.;{float i=clamp(floor(yl/ARA+.5),0.,25.);float ya=dm[int(i)];if(ya>=0.){vec2 m=vec2(yl-i*ARA,yn);float r=length(m),px=z*tv*2./en.y,py=px*z/max(C.y,1.);float yb=length(m/max(r,.01)*vec2(1.));vec2 yv=m.x*yolY+m.y*vec2(yolY.y,-yolY.x);float kf=abs(dot(yv,F.xz))/max(r,.01),kal=mix(px,py,kf*kf);
    float r1=.6+ya*2.6,pk=exp(-pow((r-r1)/(.55+ya*.25),2.))*exp(-ya*.9);S+=(yv/max(r,.05))*sin((r-r1)*4.5)*pk*.55;
    float ro=1.15+1.5*(1.-exp(-ya*1.1)),gn=.20+.14*exp(-ya)+kal*.85,en2=min(1.,(.18)/gn*1.9);
    hal=exp(-pow((r-ro)/gn,2.))*en2*(.34+1.5*exp(-ya*1.5))+.16*exp(-r*r/(ro*ro*1.1))*(.35+exp(-ya*.7))+.045*exp(-r/ro*.75);hal*=ss(0.,.25,ya)*(1.+.12*sin(t*1.3+i));}}
  vec3 n=normalize(vec3(-S.x,1.,-S.y));float cs0=dot(-d,n),cs=sqrt(max(cs0,0.)*max(cs0,0.)+va*.55+.0006);float Fr=.02+.98*pow(1.-min(cs,1.),5.);
  vec3 R=reflect(d,n);R.y=abs(R.y)+va*1.4+.004;R=normalize(R);
  vec3 ys=gok(R);vec4 k=kiyi(normalize(vec3(R.x,R.y,R.z)));ys=mix(ys,k.rgb,k.a*ss(.05,.005,va));
  /* geminin sudaki koyu yansıması */
  if(gem.x>-1e5){vec3 rc=vec3(dot(R,G),R.y,dot(R,F));float zp=dot(P-C,F);float dz=gem.y-zp;if(dz>0.&&rc.z>.05){float tt=dz/rc.z;vec2 h=vec2(dot(P-C,G)+rc.x*tt-gem.x,rc.y*tt);vec4 g=gemi(h,4.2+min(log2(1.+tt*.2),2.));ys=mix(ys,vec3(.0007,.0009,.0009),ss(.05,.8,g.a)*.85);}}
  if(nf>0){vec3 rc=vec3(dot(R,G),R.y,dot(R,F));float zp=z;vec4 g=vec4(0.);for(int i=0;i<nf;i++){vec4 f=fl[i];if(f.w<.004)continue;float dz=f.y-zp;if(dz<0.)continue;float tt=dz/max(rc.z,.05);vec2 h=vec2(X.x*z+rc.x*tt-f.x,(rc.y*.6+.012)*tt);float L=abs(f.z);vec2 u=vec2(h.x/(L*ft[i].y)*sign(f.z)*.961+.5,1.-h.y/L*.961*1024./420.);if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){vec3 m=textureLod(filo,u,5.6).rgb;float a=(ft[i].x<.5?m.r:ft[i].x<1.5?m.g:m.b)*f.w*exp(-f.y/2300.);g.a=max(g.a,ss(.0,.9,a));}}ys*=1.-.62*g.a;}
  float hy=huzme(P+vec3(0.,.2,0.),R,2500.)*.6+huzme(P+vec3(0.,.2,0.),normalize(vec3(R.x,R.y+.05,R.z)),2500.)*.4;ys+=vec3(1.,.965,.885)*hy*.85;
  vec3 gv=mix(vec3(.0008,.0013,.0012),vec3(.052,.071,.067),gun)*(1.+2.2*clamp(w1.w*.8+w3.w*.35,-.35,.6));
  c=mix(gv,ys,Fr);
  /* ay ışığının parıltısı */
  {vec3 H=normalize(normalize(AY)-d);vec2 sl=-H.xz/max(H.y,.02)-S;float v2=va+.0035;float D=exp(-dot(sl,sl)/v2)/v2;c+=vec3(.95,.97,.90)*D*.0000230*(1.-gun)*(.2+1.6*texture(nz,P.xz*.0017+t*.002).g)/max(cs,.05);
   if(aks>0.){vec3 H2=normalize(normalize(GN)-d);vec2 s3b=-H2.xz/max(H2.y,.02)-S;float v3=va*1.15+.0022;c+=vec3(1.,.90,.77)*aks*exp(-dot(s3b,s3b)/v3)/v3*.00055/max(cs,.05);}}
  /* huzmenin suya düştüğü yer */
  float ay=aydin(P);if(ay>1e-6){vec3 Lb=normalize(isS.xyz-P),H=normalize(Lb-d);vec2 sl=-H.xz/max(H.y,.02)-S;float v2=va*1.3+.003;float D=exp(-dot(sl,sl)/v2)/v2;c+=vec3(1.,.96,.87)*ay*(.35+D*.10*Fr/max(cs,.04));}
  c+=vec3(.86,.92,.86)*(iz*mix(.0085,.36,gun));
  c+=vec3(1.,.985,.93)*hal*.36*ses*(.75+.5*w2.w*8.);
  float fs=exp(-z/mix(2600.,3000.,gun)*mix(.7,1.5,sis));c=mix(pus,c,fs);}
 /* donanma */
 if(nf>0){vec4 f=filoya(X,zt>8000.?1e5:zt,false);c=mix(c,c*0.,0.);c=c*(1.-f.a)+f.rgb;}
 /* Nusret */
 float zs=zt;if(gem.x>-1e5){vec2 h=X*gem.y;h.x-=gem.x;h.y+=C.y;float lod=max(log2(1120./37.*gem.y*tv*2./en.y),0.);vec4 g=gemi(h,lod);if(g.a>.003&&h.y>-.3){vec3 al=lin(g.rgb/max(g.a,.02));float us=ss(0.,16.,h.y);
   vec3 is=mix(vec3(.0150,.0165,.0156)*(.45+.95*us),vec3(.8),gun);vec3 gc=al*is+vec3(.0003);
   /* arkadaki huzmeden kenar ışığı */
   vec4 g2=gemi(h+vec2(.16,.10),lod+1.);float ke=clamp(g.a-g2.a,0.,1.);vec3 Pg=C+dc*gem.y;float yk=huzme(Pg,normalize(vec3(isS.x-Pg.x,2.,isS.z-Pg.z)),200.)*.0+aydin(Pg)*6.;gc+=vec3(1.,.96,.87)*(ke*dn1*.030*us+al*dn1*.0050*(.3+us))+al*yk*vec3(1.,.96,.87);
   float T=exp(-gem.y/1500.);gc=mix(pus,gc,T);gc=gc*T+pus*(1.-T);c=mix(c,gc,g.a);if(g.a>.5)zs=gem.y;}}
 /* huzme gözle sahne arasında */
 c+=vec3(1.,.965,.885)*huzme(C,d,zs*dl);
 /* suyun üstünde gezen sis */
 {float ks=0.;for(int i=0;i<3;i++){float zz=i==0?gem.y>1.?gem.y*.62:300.:i==1?700.:1900.;if(zz*dl>zs*dl&&zt<8000.&&zz>zt)continue;if(zs<zt&&zz>zs)continue;float y=X.y*zz+C.y,x=dot(C,G)+X.x*zz;float hh=i==0?7.:i==1?20.:52.;float al=exp(-max(y,0.)/hh)*ss(-hh*.6,hh*.25,y)*sisli(x,y,float(i)+1.,i==0?6.:i==1?2.2:1.);ks=1.-(1.-ks)*(1.-al*(i==0?.10:.22)*sis);}
  c=mix(c,pus*mix(1.25,1.03,gun)+vec3(1.,.97,.9)*dn1*.006,ks);}
 /* film: yumuşak omuz, hafif kararan köşe, gren */
 c*=1./mix(1./9.5,1./1.32,gun);c=c*(1.+c*.10)/(1.+c*.92);c=pow(max(c,0.),vec3(1./2.2));
 c=mix(c,c*c*(3.-2.*c),.22);c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,.92);
 float ko=length((v-vec2(.5,.52))*vec2(.95,1.));c*=1.-.42*ko*ko*mix(1.,.45,gun);
 float gn=h1(gl_FragCoord.xy+fract(t*7.13)*417.)+h1(gl_FragCoord.xy*1.03+fract(t*3.7)*211.)-1.;c+=gn*mix(.026,.020,gun)*(1.-.5*c);
 o=vec4(c+vec3(.012,.014,.013),1.);}`;
const Bogaz=function(cs){this.cs=cs;this.g=GL.ac(cs,{antialias:false,alpha:false});if(!this.g)return;const g=this.g;this.P=GL.prog(g,VS,FS);this.va=g.createVertexArray();
  this.D=[new Dalga(58,5.2,2.5,.062,11),new Dalga(9.3,3.4,2.1,.075,29)];this.an=g.getExtension('EXT_texture_filter_anisotropic');
  this.dt=this.D.map(()=>{const d=g.createTexture();g.bindTexture(g.TEXTURE_2D,d);g.texStorage2D(g.TEXTURE_2D,8,g.RGBA16F,N,N);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);if(this.an)g.texParameterf(g.TEXTURE_2D,this.an.TEXTURE_MAX_ANISOTROPY_EXT,8);return d});
  this.nz=g.createTexture();g.bindTexture(g.TEXTURE_2D,this.nz);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,256,256,0,g.RGBA,g.UNSIGNED_BYTE,bulutDoku());g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);
  this.dm=new Float32Array(26).fill(-1);this.fl=new Float32Array(40);this.ft=new Float32Array(20);
  this.d={C:[0,9,0],aks:0,az:2.2,tv:.3,hor:.42,gun:0,ses:1,hiz:0,sis:.6,dn1:0,yolO:[0,0],yolY:[1,0],gem:[-1e6,1,0],isS:[0,0,0,0],isB:[1,0,0],isA:.02,nf:0}};
const resim=async(g,u,alfa,mip)=>{const i=await GL.yuk(u),d=g.createTexture();g.bindTexture(g.TEXTURE_2D,d);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,alfa);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,i);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);if(mip)g.generateMipmap(g.TEXTURE_2D);for(const[a,b]of[[g.TEXTURE_MIN_FILTER,mip?g.LINEAR_MIPMAP_LINEAR:g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,b);return d};
Bogaz.prototype={async yukle(){const g=this.g;[this.pn,this.ns,this.fo]=await Promise.all([resim(g,'canakkale/ufuk.avif',false,false),resim(g,'canakkale/nusret.avif',true,true),resim(g,'canakkale/filo.avif',false,true)])},
 ciz(t,tek){const{g,P,d}=this,u=P.u;if(!this.fo||g.isContextLost())return;const c=this.cs;this.say=(this.say||0)+1;
  this.D.forEach((w,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,this.dt[i]);if(tek&&(this.say&1)!==i)return;w.an(t+60).forEach((k,l)=>g.texSubImage2D(g.TEXTURE_2D,l,0,0,N>>l,N>>l,g.RGBA,g.FLOAT,k))});
  [this.pn,this.ns,this.fo,this.nz].forEach((x,i)=>{g.activeTexture(g.TEXTURE2+i);g.bindTexture(g.TEXTURE_2D,x)});
  g.viewport(0,0,c.width,c.height);g.disable(g.BLEND);g.useProgram(P.p);g.bindVertexArray(this.va);
  ['d1','d2','pano','nus','filo','nz'].forEach((n,i)=>u[n]&&g.uniform1i(u[n],i));g.uniform2f(u.en,c.width,c.height);g.uniform1f(u.t,t);
  for(const n of['aks','az','tv','hor','gun','ses','hiz','sis','dn1','isA'])u[n]&&g.uniform1f(u[n],d[n]);for(const n of['C','gem','isB'])u[n]&&g.uniform3f(u[n],...d[n]);for(const n of['yolO','yolY'])u[n]&&g.uniform2f(u[n],...d[n]);g.uniform4f(u.isS,...d.isS);g.uniform1fv(u.dm,this.dm);g.uniform1i(u.nf,d.nf);g.uniform4fv(u.fl,this.fl);g.uniform2fv(u.ft,this.ft);
  g.drawArrays(g.TRIANGLES,0,3)}};
return Bogaz})();
