/* su.js: gerçek fotoğraftaki suyu akıtan sahne. a: bugün (ahisgett + scazon), b: 1969 (NMGiovannucci), m: maskeler (su, perde/pencere, gök).
   q: kol (0 gündüz, .5 gece, 1 = 1969). Ölçüler sahne pikseli: 1014 x 1650 */
'use strict';
const SuFs=`in vec2 v;uniform sampler2D a,b,m;uniform float t,q,kr;uniform vec4 k;out vec4 o;
const vec2 B=vec2(1014.,1650.);
float h1(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13+p.y*3.7);}
float gu(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float fb(vec2 p){return .53*gu(p)+.27*gu(p*2.07+5.3)+.13*gu(p*4.3+1.7)+.07*gu(p*8.9+9.1);}
vec3 A(vec2 p){return texture(a,p/B).rgb;}
float M(float n,vec2 p){vec2 u=clamp(p/B,.002,.998);return texture(m,vec2(u.x,(u.y+n)/3.)).r;}
float lu(vec3 c){return dot(c,vec3(.299,.587,.114));}
void main(){
  vec2 P=k.xy+v*k.zw;P.y=P.y>1648.?3296.-P.y:P.y;
  vec3 A0=A(P);float K0=texture(b,P/B).r,su=M(0.,P);
  float lip=549.-.0145*P.x+2.*sin(P.x*.021),wl=1066.+74.*smoothstep(0.,560.,P.x),gok=M(2.,P);
  float w=q<.5?1.-q:max(0.,.5-(q-.5)*1.16);                 // kalan su
  float gc=smoothstep(.08,.46,q)*(1.-smoothstep(.56,.84,q)); // gece
  float es=smoothstep(.80,1.,q),bw=smoothstep(.60,.93,q);    // eskiye dönüş
  float r=P.y-lip,pf=smoothstep(-1.,5.,r)*(1.-smoothstep(235.,345.,r))*(1.-smoothstep(957.,966.,P.x+r*.02));
  // 1969 kayası: kireçtaşı rengi, ıslakken koyu
  vec3 ky=mix(vec3(.035,.04,.04),vec3(.56,.52,.45),smoothstep(.04,.62,K0));ky=mix(ky,vec3(.90,.87,.79),smoothstep(.55,.98,K0));
  float sl=.30*w+.18*(1.-smoothstep(.5,.9,q));vec3 is=ky*(1.-1.5*sl);
  vec3 c=A0;
  // ---- perde: su dudaktan ayrıldığı andan beri düşüyor
  float R0=max(r,0.),ta=(-34.+sqrt(1156.+2.*88.*R0))/88.,z=t-ta;
  float T=1.15,ph=t/T+gu(vec2(P.x*.05,7.))*1.7,f0=fract(ph),f1=fract(ph+.5),hz=30.+9.5*sqrt(R0*1.6);
  float d0=hz*(f0-.35)*T,d1=hz*(f1-.35)*T,y0=R0-d0,y1=R0-d1;y0=y0<0.?-y0*.55:y0;y1=y1<0.?-y1*.55:y1;
  vec2 q0=vec2(P.x,lip+y0+1.),q1=vec2(P.x,lip+y1+1.);
  vec3 ak=mix(A(q0),A(q1),abs(1.-2.*f0));
  float ip=gu(vec2(P.x*.34,z*3.4)),bu=gu(vec2(P.x*.055+3.,z*1.7)),in_=gu(vec2(P.x*.85,z*6.));
  float ku=.55*ip+.3*bu+.15*in_;
  ak*=.80+.42*ku;ak=mix(ak,vec3(.97,.99,1.),smoothstep(.62,.86,ku)*.42);
  float hf=(t-ta)*.02;
  // incelme: yatağın yüksek yerleri önce kurur; kalan su derinliğine göre örter, düştükçe iplere ayrılır
  float xs=P.x+2.6*sin(R0*.019+P.x*.05)+1.2*sin(R0*.055+P.x*.17+t*.3);
  float yt=.42*gu(vec2(P.x*.021+4.,2.7))+.30*gu(vec2(xs*.064,5.1))+.18*gu(vec2(xs*.19,1.3+R0*.004))+.10*gu(vec2(xs*.52,8.+R0*.007));
  yt+=.20*(lu(A(vec2(P.x,lip+30.)))-.66)+(ku-.5)*(.06+.16*smoothstep(20.,240.,R0));
  float sv0=q<.5?mix(-.25,.375,pow(q*2.,.8)):mix(.375,.90,pow(clamp((q-.5)/.42,0.,1.),.9));
  float dr=max(0.,yt-sv0-R0*.00022*smoothstep(.1,.5,q)),ip2=gu(vec2(xs*.42,z*2.1)),ip3=gu(vec2(xs*1.05,z*3.6));
  float ka=1.-exp(-dr*mix(40.,15.,smoothstep(.1,.45,q))*(.45+.75*ip2+.45*ip3));ka*=step(q,.935);
  vec3 yag=is+vec3(.16,.19,.19)*smoothstep(.60,.95,gu(vec2(P.x*.6,z*4.2)))*(1.-smoothstep(.55,.85,q))+is*.25*w;
  vec3 pr=mix(yag,ak*mix(.90,1.05,smoothstep(.2,.9,ka)),ka);float ince=1.;
  float pm=pf*mix(1.,su,1.-smoothstep(.05,.32,q));pm=max(pm*step(0.,r),pf*smoothstep(.12,.45,q));
  c=mix(c,pr,pm);
  // ---- moloz: taşların arasından inen köpük, sonra 1969'un kuru taşları
  float kn=9.*(gu(P*vec2(.05,.03))-.5)+5.*(gu(P*.17)-.5),mo=smoothstep(215.,330.,r)*(1.-smoothstep(wl-13.+kn,wl+9.+kn,P.y));
  if(mo>.001){float T2=1.5,p2=t/T2+gu(P*.009)*1.1,g0=fract(p2),g1=fract(p2+.5);vec2 vl=vec2(3.*sin(P.y*.02+P.x*.013),40.);
    vec2 s0=P-vl*(g0-.5)*T2,s1=P-vl*(g1-.5)*T2;float k0=smoothstep(.35,.9,su),m0=k0*smoothstep(.35,.9,M(0.,s0)),m1=k0*smoothstep(.35,.9,M(0.,s1));
    vec3 kf=mix(mix(A0,A(s0),m0),mix(A0,A(s1),m1),abs(1.-2.*g0));
    kf*=1.+su*.22*(gu(vec2(P.x*.11,P.y*.05-t*2.2))-.5);
    float eg=P.x+16.*sin(P.y*.012+P.x*.007)+7.*sin(P.y*.031+P.x*.021),nf=.42*gu(vec2(eg*.085,P.y*.022-t*.55))+.34*gu(vec2(eg*.21,P.y*.05-t*1.3))+.24*gu(vec2(eg*.5,P.y*.12-t*2.6)),az=smoothstep(.10,.5,q);
    nf=mix(nf,gu(P*vec2(.03,.024)+vec2(0.,-t*.12)),.42);float kp=su*smoothstep(.27,.66,nf+.75*(1.-az));                       // köpük azalır
    kf=mix(mix(kf,kf*vec3(.60,.60,.55),az*su),kf,kp);
    float n2=fb(P*.021+9.),ac=smoothstep(n2-.13,n2+.13,(q-.46)*2.35);         // kuru taşlar açılır
    c=mix(c,mix(kf,is,ac),mo);}
  // ---- üst ırmak
  float ur=smoothstep(476.,492.,P.y)*(1.-smoothstep(-3.,1.,r));
  if(ur>.001){float p3=t/1.7+gu(P*.02),g0=fract(p3),g1=fract(p3+.5);vec2 vl=vec2(-10.,5.);vec2 s0=P-vl*(g0-.5),s1=P-vl*(g1-.5);
    vec3 ir=mix(mix(A0,A(s0),su*M(0.,s0)),mix(A0,A(s1),su*M(0.,s1)),abs(1.-2.*g0));ir*=1.+su*.3*(gu(vec2(P.x*.06+t*.9,P.y*.4))-.5);
    float n3=gu(vec2(P.x*.018,P.y*.16)),ac=smoothstep(n3-.2,n3+.2,(q-.40)*2.2);c=mix(c,mix(ir,ky,ac),ur*max(su,smoothstep(.45,.8,q)));}
  // ---- alttaki ırmak
  float ne=smoothstep(wl-13.+kn,wl+9.+kn,P.y);
  if(ne>.001){float p4=t/3.2+gu(P*vec2(.006,.02))*1.3,g0=fract(p4),g1=fract(p4+.5);vec2 vl=vec2(-34.,2.5)*(.7+.6*gu(P*.008+3.));
    vec2 dl=vec2(2.4*sin(P.y*.07+t*1.1+P.x*.02),1.1*sin(P.x*.05-t*1.3));vec2 s0=P-vl*(g0-.5)*1.6+dl,s1=P-vl*(g1-.5)*1.6+dl;s0.y=max(s0.y,wl+4.);s1.y=max(s1.y,wl+4.);s0.y=min(s0.y,1640.);s1.y=min(s1.y,1640.);
    vec3 ir=mix(A(s0),A(s1),abs(1.-2.*g0));ir*=1.+.13*(fb(vec2(P.x*.013+t*.16,P.y*.055-t*.05))-.5);
    c=mix(c,ir,ne);}
  // ---- sis
  float sy=(P.y-(lip+262.))/118.,sb=exp(-sy*sy)*(1.-smoothstep(960.,1080.,P.x));
  float s1=fb(P*vec2(.0062,.0085)+vec2(t*.035,t*.11)),s2=fb(P*vec2(.013,.017)+vec2(-t*.05,t*.17)+4.);
  float si=sb*smoothstep(.30,.86,.6*s1+.4*s2+.17)*(.95*w*w+.05*w)*(1.-smoothstep(.80,.93,q));
  c=mix(c,vec3(.95,.975,.98),clamp(si*1.05,0.,.9));
  // ---- gece: ışıklandırılmış şelale
  if(gc>.001){float L=lu(c),ys=clamp(P.y/430.,0.,1.);
    vec3 gz=mix(vec3(.07,.30,.34),vec3(.98,.76,.66),pow(ys,1.9)*.86)+(lu(A0)-.80)*vec3(.34,.26,.25)*ys;
    vec3 g=c*vec3(.25,.36,.385)+vec3(.006,.024,.028);
    float sv=max(pf*ka,max(mo*su*.8*(1.-smoothstep(.55,.8,q)),si));sv=max(sv,ur*su*.35);
    float ay=.78+.22*sin(P.x*.0105+1.2);g+=pow(L,1.35)*vec3(.72,.86,.87)*sv*ay*.95;g+=is*vec3(.34,.42,.42)*pf*(1.-ka)*.7;
    float yn=exp(-max(P.y-wl,0.)/105.);float yz=.55*gu(vec2(P.x*.012+t*.10,P.y*.16-t*.5))+.45*gu(vec2(P.x*.035-t*.12,P.y*.38+t*.4));g+=ne*vec3(.40,.60,.58)*(yn*.95+.13)*(.18+1.1*smoothstep(.25,.85,yz))*(.6+.6*L);
    g=mix(g,gz,gok);if(P.y<455.)g+=vec3(1.,.78,.42)*M(1.,P)*1.05*(1.-gok);c=mix(c,g,gc);}
  // ---- 1969: renk çekilir, gerçek fotoğraf kalır
  float dis=1.-max(pf,mo);vec3 e=vec3(K0);float L=lu(c);
  c=mix(c,vec3(clamp((L-.5)*1.05+.5,0.,1.)),bw);c=mix(c,e,mix(smoothstep(.70,.97,q),smoothstep(.64,.95,q),dis));
  c*=1.-kr*smoothstep(1120.,1330.,P.y);
  o=vec4(c,1.);}`;
class Su{constructor(c){this.c=c;this.q=0;this.g=GL.ac(c,{alpha:false,preserveDrawingBuffer:true})}
  async yukle(){const g=this.g;if(!g||this.P)return;const[a,b,m]=await Promise.all(['niagara/bugun.avif','niagara/kuru.avif','niagara/maske.avif'].map(x=>GL.yuk(x)));this.d=[a,b,m].map((i,n)=>GL.doku(g,i,{mip:n<2}));this.P=GL.prog(g,'out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}',SuFs);this.va=g.createVertexArray();this.hz=1}
  /* görülen yer: ırmak kıyısı ekranın altından üçte birde, sağ kenar şelalenin bittiği yer */
  bak(W,H){const u=H<620?1560:1512;let s=Math.max(H/u,W/1014);const w=W/s,h=H/s,x=Math.max(0,Math.min(1014-w,1000-w)),y=Math.max(0,1116-(H<620?.588:.655)*h);return[x,y,w,h]}
  ciz(t,W,H){const g=this.g,P=this.P;if(!P||g.isContextLost())return;const u=P.u;g.viewport(0,0,this.c.width,this.c.height);g.useProgram(P.p);g.bindVertexArray(this.va);this.d.forEach((d,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,d);g.uniform1i(u['abm'[i]],i)});g.uniform1f(u.t,t);g.uniform1f(u.q,this.q);g.uniform1f(u.kr,.34);g.uniform4f(u.k,...this.bak(W,H));g.drawArrays(g.TRIANGLES,0,3)}}
/* gerçek yükselti ve uydu verisinden kabartma: s ilerledikçe şelale geriler, arkasında vadi açılır */
const YerFs=`in vec2 v;uniform sampler2D a,b,m;uniform float s,t;uniform vec2 n;uniform vec4 k;out vec4 o;
float h1(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13+p.y*3.7);}
float gu(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float fb(vec2 p){return .53*gu(p)+.27*gu(p*2.07+5.3)+.13*gu(p*4.3+1.7)+.07*gu(p*8.9+9.1);}
void main(){vec2 u=k.xy+v*k.zw;vec3 A=texture(a,u).rgb,B=texture(b,u).rgb;float S=texture(m,u).r,q=fb(u*vec2(70.,120.)+vec2(0.,t*.25));
  float w=mix(.010,.030,s),g=1.-smoothstep(-w,w,S-s+(q-.5)*w*2.2);g=max(g,smoothstep(.985,1.,s));vec3 c=mix(A,B,g);
  float r=mix(.013,.040,s*s);vec2 e=(u-n)*vec2(1.,1.9)/r;float d=length(e*vec2(.62,1.)+vec2(0.,.35)),sis=exp(-d*d*.9)*smoothstep(.22,.72,fb(u*vec2(46.,80.)+vec2(t*.1,t*.55))+.34*exp(-d*d));
  c=mix(c,vec3(1.),clamp(sis*1.25,0.,1.));o=vec4(c,1.);}`;
class Kabartma{constructor(c){this.c=c;this.s=0;this.g=GL.ac(c,{alpha:false,preserveDrawingBuffer:true})}
  async yukle(){const g=this.g;if(!g||this.P)return;const[a,b,m]=await Promise.all(['niagara/yer1.avif','niagara/yer2.avif','niagara/yer3.avif'].map(x=>GL.yuk(x)));this.d=[a,b,m].map(i=>GL.doku(g,i));this.P=GL.prog(g,'out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}',YerFs);this.va=g.createVertexArray()}
  /* object-fit:cover ile aynı kırpma */
  bak(W,H){const r=W/H,i=1000/1900,y=this.g?(H<620?.03:H<840?.045:0):0;return r<i?[.5-.5*r/i,y,r/i,1]:[0,y+.5-.5*i/r,1,i/r]}
  ciz(t,W,H,n){const g=this.g,P=this.P;if(!P||g.isContextLost())return;const u=P.u;g.viewport(0,0,this.c.width,this.c.height);g.useProgram(P.p);g.bindVertexArray(this.va);this.d.forEach((d,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,d);g.uniform1i(u['abm'[i]],i)});g.uniform1f(u.t,t);g.uniform1f(u.s,this.s);g.uniform2f(u.n,n[0],n[1]);g.uniform4f(u.k,...this.bak(W,H));g.drawArrays(g.TRIANGLES,0,3)}}
