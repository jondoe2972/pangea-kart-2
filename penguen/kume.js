/* kume.js: kutup gecesinde birbirine sokulan yüzlerce imparator penguen. Beden örneklenmiş üçgenlerle, tüy ve renkler gölgelendiricide. */
'use strict';
const KU={N:300,r:.178,ru:[.50,-.866],/* rüzgârın gittiği yön (x,z) */isik:[-.80,.56,.06]};
/* ---- penguenin bedeni: y, z ortası, yarı en, yarı derinlik (metre) ---- */
const HALKA=[[.028,-.012,.070,.075],[.05,-.008,.112,.122],[.10,-.004,.142,.156],[.19,.004,.160,.180],[.32,.012,.168,.192],[.46,.016,.166,.189],[.60,.014,.156,.176],[.71,.008,.142,.159],[.80,.002,.122,.137],[.865,.002,.100,.114],[.915,.010,.082,.095],[.955,.020,.071,.086],[1.0,.028,.066,.083],[1.04,.030,.060,.077],[1.075,.027,.047,.062],[1.098,.022,.028,.038],[1.108,.018,.001,.001]];
const penguenAg=(ns,nf,ince)=>{const V=[],I=[];
  const yuzey=(nu,nv,f,kisim,kapali)=>{const b=V.length/8,e=.0008;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=i/nu,v=j/nv,p=f(u,v);const u1=f(u+e,v),u0=f(u-e,v),v1=f(u,Math.min(1,v+e)),v0=f(u,Math.max(0,v-e)),a=[u1[0]-u0[0],u1[1]-u0[1],u1[2]-u0[2]],c=[v1[0]-v0[0],v1[1]-v0[1],v1[2]-v0[2]];let n=[a[1]*c[2]-a[2]*c[1],a[2]*c[0]-a[0]*c[2],a[0]*c[1]-a[1]*c[0]],l=Math.hypot(...n)||1;n=n.map(q=>q/l*kapali);V.push(...p,...n,kisim[0],kisim[1])}
    for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=b+j*(nu+1)+i,c=a+nu+1;I.push(a,a+1,c,a+1,c+1,c)}};
  const cr=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);
  const hal=v=>{const k=HALKA.length-1,x=v*k,i=Math.min(k-1,Math.floor(x)),t=x-i,q=j=>HALKA[kis(j,0,k)];return[0,1,2,3].map(m=>cr(q(i-1)[m],q(i)[m],q(i+1)[m],q(i+2)[m],t))};
  yuzey(nf,ns,(u,v)=>{const[y,z,rx,rz]=hal(v),a=u*2*Math.PI,s=Math.sin(a),c=Math.cos(a),k=Math.pow(Math.pow(Math.abs(s),2.15)+Math.pow(Math.abs(c),2.15),-1/2.15);
    /* yüz gagaya doğru uzar, ense düz iner */const on=c>0?Math.pow(c,7)*.030*Math.exp(-Math.pow((y-1.002)/.026,2)):0,ens=c<0?-c*.022*Math.exp(-Math.pow((y-.90)/.07,2)):0;return[Math.max(rx,0)*s*k,y,z+Math.max(rz,0)*c*k+on-ens]},[0,0],1);
  /* gaga: ince, ucu hafif aşağı */
  yuzey(ince?10:6,ince?8:3,(u,v)=>{const a=u*2*Math.PI,r=Math.pow(1-v,.62)*(1-.25*v);return[Math.sin(a)*.0135*r,1.006+Math.cos(a)*.0165*r+.006*v-.026*v*v,.112+v*.094]},[1,0],-1);
  /* kanatlar: omuzdan sarkan uzun, yassı kürek */
  for(const s of[-1,1])yuzey(ince?10:6,ince?14:6,(u,v)=>{const a=u*2*Math.PI,g=(.050*Math.pow(Math.sin(Math.min(1,v*1.05+.10)*Math.PI),.55)*(1-.30*v)),q=v*.39;const out=.126+.040*Math.sin(Math.min(1,v*1.7)*1.57)-.004*v;return[s*(out+Math.sin(a)*(.0085*(1-.55*v))),.795-q,-.018-.030*v+Math.cos(a)*g]},[2,s],-s);
  /* ayaklar ve kuyruk */
  for(const s of[-1,1])yuzey(ince?16:6,ince?5:2,(u,v)=>{const a=u*2*Math.PI,c=Math.cos(a),k=.5+.5*Math.cos(3*(a)),on=c>0?c:0,r=Math.cos(v*1.57);return[s*(.062+.018*on*r)+Math.sin(a)*.046*r*(1+.25*on),.004+.030*Math.sin(v*1.57)*(1-.35*on),.055+c*(.062+.045*on*k)*r]},[3,s],1);
  yuzey(ince?8:5,ince?5:2,(u,v)=>{const a=u*2*Math.PI;return[Math.sin(a)*.045*(1-.45*v),.105-.085*v+Math.cos(a)*.014*(1-.6*v),-.135-.115*v]},[4,0],1);
  return{V:new Float32Array(V),I:new Uint16Array(I)}};
const KORTAK=`uniform mat4 vp,lvp;uniform vec3 goz,isk;uniform float t,tip,isi,aur,ayd;
const vec3 SIS=vec3(.034,.058,.094);const vec3 AY=vec3(.80,.93,1.16);const vec3 YES=vec3(.10,.62,.40);
float h1(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*43758.5453);}
float gu(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float fb(vec2 q){return .53*gu(q)+.27*gu(q*2.03+7.)+.13*gu(q*4.1+3.)+.07*gu(q*8.3+1.);}
vec3 ton(vec3 x){x*=1.18;x=(x*(2.51*x+.03))/(x*(2.43*x+.59)+.14);return pow(clamp(x,0.,1.),vec3(1./2.2));}
vec3 kizil(float k){k=clamp(k,0.,1.);vec3 a=mix(vec3(.02,.01,.10),vec3(.30,.02,.48),smoothstep(0.,.28,k));a=mix(a,vec3(.86,.12,.34),smoothstep(.24,.50,k));a=mix(a,vec3(1.,.55,.08),smoothstep(.48,.74,k));return mix(a,vec3(1.,.97,.72),smoothstep(.74,1.,k));}
float sisl(float d){return 1.-exp(-d*mix(.022,.105,tip));}`;
const GOLGE=`uniform highp sampler2DShadow sm;float gol(vec3 p){vec4 q=lvp*vec4(p,1.);vec3 s=q.xyz*.5+.5;if(any(lessThan(s,vec3(0.)))||any(greaterThan(s,vec3(1.))))return 1.;float e=1./1024.;s.z-=.0016;return .25*(texture(sm,s+vec3(e,e*.4,0.))+texture(sm,s+vec3(-e*.4,e,0.))+texture(sm,s+vec3(-e,-e*.4,0.))+texture(sm,s+vec3(e*.4,-e,0.)));}`;
const PV=`layout(location=0)in vec3 p;layout(location=1)in vec3 n;layout(location=2)in vec2 k;layout(location=3)in vec4 a0;layout(location=4)in vec4 a1;layout(location=5)in vec4 a2;
vec3 dx(vec3 q,float a){float c=cos(a),s=sin(a);return vec3(q.x,q.y*c-q.z*s,q.y*s+q.z*c);}vec3 dz(vec3 q,float a){float c=cos(a),s=sin(a);return vec3(q.x*c-q.y*s,q.x*s+q.y*c,q.z);}vec3 dy(vec3 q,float a){float c=cos(a),s=sin(a);return vec3(q.x*c+q.z*s,q.y,q.z*c-q.x*s);}
/* a0: x z yön tohum · a1: baş eğimi, yalpa, kanat, adım · a2: sıkışıklık, sıcaklık, kar, boy */
void boz(inout vec3 q,inout vec3 m){float w=k.x==1.?1.:k.x==0.?smoothstep(.80,1.0,q.y):0.;float b=a1.x*w;vec3 pv=vec3(0.,.86,-.01);q=dx(q-pv,b)+pv;m=dx(m,b);q.y-=.05*w*max(a1.x,0.);
 if(k.x==0.){float ne=smoothstep(.62,.92,q.y);q.z+=ne*max(a1.x,0.)*.035;}
 if(k.x==2.){float f=a1.z*k.y;vec3 om=vec3(k.y*.12,.80,-.01);q=dz(q-om,f)+om;m=dz(m,f);}
 if(k.x==3.){q.y+=max(0.,sin(a1.w)*k.y)*.03;q.z+=cos(a1.w)*k.y*.035*step(.001,abs(a1.y));}
 float ya=k.x==3.?0.:a1.y;q=dz(q,ya);m=dz(m,ya);float e=fract(a0.w*7.3);q.xz*=.95+.10*e;q*=a2.w;q=dy(q,a0.z);m=dy(m,a0.z);q.xz+=a0.xy;}`;
class Kume{constructor(c){this.c=c;this.T=-40;this.evre=0;this.hedef=null;this.tip=1;this.is=0;this.isH=0;this.gt=0;this.kam={e:.23,m:3.5,y:0};this.dal=-9;this.dalT=4;this.ay=1;this.x=1;this.qn=0;this.say=0}
  kur(){if(this.g||this.yok)return;const g=this.g=GL.ac(this.c,{preserveDrawingBuffer:true,antialias:true,alpha:false});if(!g){this.yok=1;return}
    this.bos=g.createVertexArray();
    this.Lp=[penguenAg(46,30,1),penguenAg(17,12,0)].map(a=>this.agKur(a));
    this.PP=GL.prog(g,KORTAK+PV+`out vec3 op,wp,wn;out vec2 kk;flat out vec4 b2;flat out float td;void main(){vec3 q=p,m=n;boz(q,m);op=p;wp=q;wn=m;kk=k;b2=a2;td=a0.w;gl_Position=vp*vec4(q,1.);}`,
`in vec3 op,wp,wn;in vec2 kk;flat in vec4 b2;flat in float td;out vec4 o;`.replace(/^/,KORTAK+GOLGE)+`
void main(){vec3 N=normalize(wn),V=normalize(goz-wp);float uz=length(goz-wp);float y=op.y,a=atan(op.x,op.z-.012);float s=abs(a);
 vec3 siy=vec3(.012,.014,.019),sirt=vec3(.047,.053,.066),bey=vec3(.74,.74,.70);vec3 c;float par=.0,tuy=1.;
 float ge=gu(vec2(a*9.,y*30.)+td*30.)-.5;
 if(kk.x==0.){
  float sn=1.74-.30*smoothstep(.48,.84,y)+.05*ge-.35*smoothstep(.14,.03,y);
  float sr=smoothstep(sn-.035,sn+.045,s);
  float sari=exp(-max(0.,.935-y)/.055)*smoothstep(.5,1.35,s)+.42*exp(-max(0.,.93-y)/.13);
  vec3 on=mix(bey,vec3(.86,.60,.13),clamp(sari,0.,1.)*.9);on*=.93+.10*ge;
  float ser=smoothstep(sn-.06,sn+.02,s)*smoothstep(sn+.40,sn+.14,s)*smoothstep(.42,.60,y)*smoothstep(.905,.875,y);
  vec3 ar=mix(sirt*(.85+.5*gu(vec2(a*70.,y*190.)+td*9.)),siy,ser);
  c=mix(on,ar,sr);
  /* siyah başlık ve kulak ardındaki turuncu leke */
  float en=smoothstep(1.9,2.9,s);float bas=smoothstep(.905-.075*en,.925+.035*en,y+.012*cos(a)+.012*ge);c=mix(c,siy,bas);
  float lx=(s-1.80)/.52;vec2 le=vec2(lx,(y-.936+.020*lx)/(.052-.016*lx));float lk=smoothstep(1.08,.80,length(le)+.16*ge);float ku=exp(-pow((s-1.42)/.34,2.))*smoothstep(.80,.90,y)*smoothstep(.95,.92,y);c=mix(c,vec3(.90,.60,.10),ku*.75);
  vec3 tur=mix(vec3(.93,.58,.12),vec3(.95,.27,.010),smoothstep(.890,.950,y));tur*=.86+.3*gu(vec2(a*60.,y*170.));c=mix(c,tur,lk);
  /* göz */ vec2 gz=vec2((s-.78)/.13,(y-1.030)/.0085);float gg=smoothstep(1.,.5,length(gz));c=mix(c,vec3(.05,.03,.02),gg);par=gg*3.;tuy=1.-gg;
  float ay=smoothstep(.05,.03,y);c=mix(c,siy*2.,ay);
 }else if(kk.x==1.){float v=(op.z-.112)/.094;float alt=smoothstep(.004,-.003,op.y-(1.004+.006*v-.026*v*v));c=mix(siy*1.3,vec3(.80,.27,.16),alt*smoothstep(.02,.12,v)*smoothstep(.92,.72,v)*smoothstep(.002,.006,abs(op.x)+.004*(1.-v)));par=.55;tuy=0.;}
 else if(kk.x==2.){float v=(.795-op.y)/.39;float dis=smoothstep(-.002,.003,op.x*kk.y-(.126+.040*sin(min(1.,v*1.7)*1.57)-.004*v));c=mix(vec3(.62),sirt*.8,dis);float ke=smoothstep(.006,.0,abs(op.z+.018+.03*v+.038*(1.-.3*v)));c=mix(c,vec3(.40),ke*dis*.55);c=mix(c,sirt*.7,smoothstep(.90,.98,v));par=.12;}
 else{c=siy*1.6;par=.10;tuy=kk.x==4.?1.:0.;}
 /* tüy: üst üste binen küçük uçlar */
 float yk=smoothstep(7.5,2.2,uz)*tuy;if(yk>.01){float R=.16;vec2 q=vec2(a*R*92.,y*56.);q+=1.6*(vec2(gu(q*.42+td*9.),gu(q*.42+31.))-.5);float sa=floor(q.y);q.x+=.5*mod(sa,2.)+.3*h1(vec2(sa,3.));vec2 f=fract(q)-vec2(.5,.0);float id=h1(floor(q)+td);float uc=length(vec2(f.x*1.25,f.y-.2));float cz=smoothstep(.62,.30,uc);
  vec3 T=normalize(cross(vec3(0.,1.,0.),N)+1e-4),B=cross(N,T);float cg=gu(vec2(a*22.,y*13.)+td*5.)-.5;N=normalize(N+(T*(f.x*.20+cg*.42+(id-.5)*.30)+B*((f.y-.5)*-.16+(id-.5)*.22))*yk);c*=1.+yk*(.16*(cz-.5)+.34*(id-.5)*(1.-.6*step(.3,c.r))+.25*cg);}
 float iz=fb(vec2(a*2.6+td*50.,y*6.));
 /* sırta yapışan kar */
 float ust=smoothstep(.0,.75,N.y+.32*smoothstep(1.1,2.,s)+.25*dot(N.xz,vec2(-.5,.866)));float kr=smoothstep(.80,1.02,ust*.50+iz*.62+.22*(gu(vec2(a*46.,y*130.))-.3)-.55*smoothstep(.86,.97,y)*step(kk.x,.5)*(1.-N.y))*b2.z*smoothstep(1.09,1.03,y);kr*=kk.x==1.?0.:1.;c=mix(c,vec3(.62,.70,.80),kr*.72);
 float nl=dot(N,isk);float g=gol(wp+N*.02);float dd=max(0.,(nl+.22)/1.22);
 float ao=mix(1.,smoothstep(.05,1.02,wp.y/b2.w),b2.x*.93);ao*=.45+.55*smoothstep(-.02,.30,wp.y);
 vec3 L=AY*1.75*dd*mix(.10,1.,g)*mix(.35,1.,ao)*ayd;
 L+=ao*(vec3(.115,.165,.250)*(.62+.38*N.y)+YES*aur*.17*(.45+.55*max(0.,-N.z*.75+N.y*.5)));
 L+=ao*vec3(.20,.215,.23)*max(0.,dot(N,normalize(vec3(.35,.35,.85))))*.85;
 L+=ao*vec3(1.,.62,.34)*b2.y*b2.y*.14*(.5+.5*N.y);if(b2.w>1.035)L*=1.+.55*b2.y;vec3 r=c*L;
 float fr=pow(1.-max(0.,dot(N,V)),3.2);r+=(AY*.55*max(0.,nl+.45)*mix(.3,1.,g)+YES*aur*.20)*fr*.42*ao*(kk.x==1.?.4:1.);
 vec3 H=normalize(isk+V);r+=AY*g*(par*.9*pow(max(0.,dot(N,H)),90.)+(.018+.03*(1.-tuy))*pow(max(0.,dot(N,H)),14.))*ao*1.6;
 r=mix(r,SIS*1.25,sisl(uz));
 vec3 q=ton(r);
 if(isi>.001){float si=b2.y;float bol=kk.x==1.?.18:kk.x==2.?.05:kk.x==3.?.10:.16*smoothstep(.90,.99,y)+.03;float k=.13+si*.66+bol*(1.-.4*si)+.05*(iz-.5)+.06*(N.y*.5)-.10*(1.-smoothstep(.2,1.,wp.y))*(1.-si);k-=.05*fr*4.*(1.-si)*.5;q=mix(q,kizil(k),isi);}
 o=vec4(q,1.);}`);
    this.PG=GL.prog(g,KORTAK+PV+`void main(){vec3 q=p,m=n;boz(q,m);gl_Position=lvp*vec4(q,1.);}`,`void main(){}`);
    /* gök ve kar zemini tek geçişte */
    this.PZ=GL.prog(g,'out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=q*2.-1.;gl_Position=vec4(v,.99999,1.);}',KORTAK+GOLGE+`in vec2 v;out vec4 o;uniform vec3 kx,ky,kz;uniform vec2 pj;uniform float gt;uniform vec4 km;
float zem(vec2 q){vec2 r=vec2(q.x*.5-q.y*-.866,q.x*-.866-q.y*.5);return .60*fb(vec2(r.x*.55,r.y*1.7))+.25*fb(vec2(r.x*1.9,r.y*5.)+9.)+.10*gu(q*19.);}
void main(){vec3 d=normalize(kz+kx*v.x*pj.x+ky*v.y*pj.y);vec3 c;float sic=0.;
 float el=d.y;float az=atan(d.x,-d.z);
 vec3 gok=mix(vec3(.030,.052,.088),vec3(.004,.008,.020),smoothstep(0.,.42,el));
 vec2 yp=vec2(az*150.,el*150.);vec2 yi=floor(yp);float yl=h1(yi);float pr=smoothstep(.30,.02,length(fract(yp)-.5-.3*(vec2(h1(yi+3.),h1(yi+8.))-.5)))*step(.955,yl);gok+=vec3(.8,.9,1.)*pr*(.35+.65*h1(yi+5.))*.75*smoothstep(.03,.2,el);
 for(int i=0;i<3;i++){float f=float(i);float x=az*(2.0+f*.8)+f*4.+gt*.022*(1.+f*.4);float yk=.075+.085*f+.17*(fb(vec2(x*.8,gt*.035+f*7.))-.42)+.022*sin(x*5.+gt*.18+f);float h=el-yk;float isn=.45+.55*gu(vec2(x*26.+gt*.30,f+gt*.05));isn*=.55+.45*gu(vec2(x*70.-gt*.2,f));float pa=smoothstep(.15,.65,fb(vec2(x*.9-gt*.03,f*3.+gt*.02)));float I=smoothstep(-.004,.014,h)*exp(-max(h,0.)*(8.5-f*1.4))*isn*pa;gok+=(mix(vec3(.10,1.,.50),vec3(.42,.22,.90),smoothstep(.04,.26,h)))*I*(.62-.13*f)*aur;}
 /* ufukta buzdağları */ float bz=0.;{float x=az*3.2+2.;float hh=.030+.050*smoothstep(.50,.60,fb(vec2(floor(x*2.3)*3.7,1.)))*(.7+.3*gu(vec2(x*9.,2.)))+.014*gu(vec2(x*24.,5.))+.004*gu(vec2(x*90.,5.));bz=smoothstep(hh,hh-.003,el);float yz=gu(vec2(x*16.,el*60.))*.5+gu(vec2(x*50.,el*30.))*.5;vec3 b=mix(vec3(.055,.095,.15),vec3(.20,.29,.40),yz*smoothstep(-.01,.06,el));gok=mix(gok,mix(SIS*.8,b*.62*ayd+YES*aur*.02,smoothstep(.0,.030,el)),bz*step(0.,el));}
 gok=mix(gok,SIS*1.15,clamp(tip*.80*exp(-max(el,0.)*4.2)+(1.-tip*.8)*exp(-max(el,0.)*34.),0.,1.));c=gok;
 if(d.y<-.0005){float m=-goz.y/d.y;vec3 w=goz+d*m;float yk=smoothstep(26.,3.,m);vec2 e=vec2(.03,0.)*(1.+m*.12);float z0=zem(w.xz);vec3 N=normalize(vec3(-(zem(w.xz+e.xy)-z0)/e.x*.17,1.,-(zem(w.xz+e.yx)-z0)/e.x*.17));N=normalize(mix(vec3(0.,1.,0.),N,.25+.75*yk));
  float ku=smoothstep(km.z+.7,km.z-.3,length(w.xz-km.xy)+.5*(gu(w.xz*2.)-.5));float iz=gu(w.xz*13.)*gu(w.xz*7.+3.);
  vec3 al=mix(vec3(.80,.86,.93),vec3(.44,.45,.45),ku*(.35+.65*iz));float g=gol(vec3(w.x,0.03,w.z));
  vec3 L=AY*1.05*max(0.,dot(N,isk)*1.25)*mix(.10,1.,g)*ayd+vec3(.105,.150,.225)*(.8+.2*z0)+YES*aur*.10;c=al*L;
  float pi=step(.9965,h1(floor(w.xz*210.)))*smoothstep(7.,2.,m)*g;c+=AY*pi*.75*(.5+.5*sin(h1(floor(w.xz*210.)+2.)*40.+goz.x*30.+goz.z*25.));
  /* yerde sürünen kar */ vec2 r=vec2(dot(w.xz,vec2(.5,-.866)),dot(w.xz,vec2(.866,.5)));float su=fb(vec2(r.x*.55-t*1.5,r.y*3.2+.4*sin(r.x*.8-t)));su=smoothstep(.45,.80,su)*tip;c=mix(c,vec3(.30,.38,.49)*(.6+.4*ayd),su*.75*(1.-ku*.8));
  c=mix(c,SIS*1.15,max(sisl(m),smoothstep(-.035,0.,d.y)));sic=.10+.16*ku;}
 c*=1.-.22*dot(v*vec2(.7,.6),v*vec2(.7,.6));c+=(h1(gl_FragCoord.xy)-.5)*.0035;vec3 q=ton(c);
 if(isi>.001){float k=d.y>0.?mix(.10,.02,smoothstep(0.,.3,el))+.05*bz:sic+.02*gu(v*8.);q=mix(q,kizil(k),isi);}o=vec4(q,1.);}`);
    /* ayak altı gölgeleri */
    this.PB=GL.prog(g,KORTAK+`layout(location=3)in vec4 a0;layout(location=5)in vec4 a2;out vec2 u;out float s;void main(){vec2 q=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;u=q;s=a2.x;gl_Position=vp*vec4(a0.x+q.x*.34,.006,a0.y+q.y*.34,1.);}`,`uniform float isi;in vec2 u;in float s;out vec4 o;void main(){float d=length(u);o=vec4(0.,.005,.012,1.)*(.62*smoothstep(1.,.25,d))*(1.-isi);}`);
    /* uçan kar */
    this.PK=GL.prog(g,KORTAK+`uniform vec4 kr;out vec2 u;out float al;float r(float n){return fract(sin(n*91.7)*47453.5);}void main(){float i=float(gl_InstanceID);vec2 c=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;vec3 b=vec3(9.,4.2,9.);float hz=5.2+3.*r(i+.3);vec3 w=vec3(.50*hz,-.9-.7*r(i+.7),-.866*hz);vec3 p0=vec3(r(i),r(i+.11),r(i+.23))*b+w*t+vec3(.12*sin(t*3.+i),.10*sin(t*2.3+i*2.),0.);vec3 m=goz+vec3(kr.x,0.,kr.y)*3.2;p0=mod(p0-m+b*.5,b)-b*.5+m;vec3 p1=p0-w*.016*(1.+kr.w);vec4 A=vp*vec4(p0,1.),B=vp*vec4(p1,1.);vec2 q=A.xy/max(A.w,.01),q2=B.xy/max(B.w,.01);vec2 y=(q-q2)*vec2(kr.z,1.);float l=length(y);y=l>1e-5?y/l:vec2(1.,0.);vec2 n=vec2(-y.y,y.x);float bo=(.0046+.0062*r(i+.5))/max(A.w,.35)*2.1;vec2 P=mix(q2,q,c.x*.5+.5)*vec2(kr.z,1.)+n*c.y*bo+y*c.x*bo;u=c;al=(A.w>.35&&B.w>.35&&p0.y>0.)?smoothstep(.35,1.1,A.w)*(.35+.65*r(i+.9))*smoothstep(8.5,5.,A.w):0.;gl_Position=vec4(P/vec2(kr.z,1.),0.,1.);if(al<=0.)gl_Position=vec4(2.);}`,`uniform float ko;in vec2 u;in float al;out vec4 o;void main(){float d=exp(-u.y*u.y*3.5)*smoothstep(1.,.35,abs(u.x));float a=d*al*ko;o=vec4(vec3(.80,.88,.97)*a,a);}`);
    /* camdaki ayaz ve üst karartma */
    this.PA=GL.prog(g,'out vec2 v;void main(){v=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(v*2.-1.,0.,1.);}',`in vec2 v;out vec4 o;uniform sampler2D ay;uniform float m,isi,ust,sic;void main(){vec4 a=texture(ay,vec2(v.x,1.-v.y));float b=a.g*smoothstep(a.r-.02,a.r+.16,m*1.12);vec2 e=abs(v-.5)*2.;float ke=pow(max(e.x,e.y*.96),5.);float pus=ke*smoothstep(.15,1.,m)*.55;float al=clamp(b*.80+pus*.62,0.,.94)*(1.-isi*.9);vec3 c=mix(vec3(.55,.70,.86),vec3(.90,.96,1.),b);float kar=max(ust*smoothstep(.56,.92,v.y)*.72,smoothstep(.30,.0,v.y)*.50*(1.-.5*isi));vec3 r=c*al;float A=al+(1.-al)*kar;r+=(1.-al)*kar*vec3(.004,.012,.03);float si=sic*ke*.11*(1.-isi);r+=vec3(1.,.42,.12)*si*(1.-al);o=vec4(r,A);}`);
    this.ayD=GL.doku(g,Kume.ayaz(),{mip:1});
    const S=this.S=1536;this.gD=g.createTexture();g.bindTexture(g.TEXTURE_2D,this.gD);g.texImage2D(g.TEXTURE_2D,0,g.DEPTH_COMPONENT24,S,S,0,g.DEPTH_COMPONENT,g.UNSIGNED_INT,null);for(const[a,b]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_COMPARE_MODE,g.COMPARE_REF_TO_TEXTURE],[g.TEXTURE_COMPARE_FUNC,g.LEQUAL]])g.texParameteri(g.TEXTURE_2D,a,b);
    this.gF=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,this.gF);g.framebufferTexture2D(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.TEXTURE_2D,this.gD,0);g.drawBuffers([g.NONE]);g.bindFramebuffer(g.FRAMEBUFFER,null);
    this.dog();this.iyi=1}
  agKur(a){const g=this.g,vb=g.createBuffer(),ib=g.createBuffer(),va=g.createVertexArray(),ob=g.createBuffer();g.bindVertexArray(va);g.bindBuffer(g.ARRAY_BUFFER,vb);g.bufferData(g.ARRAY_BUFFER,a.V,g.STATIC_DRAW);[[0,3,0],[1,3,12],[2,2,24]].forEach(([l,n,o])=>{g.enableVertexAttribArray(l);g.vertexAttribPointer(l,n,g.FLOAT,false,32,o)});g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,ib);g.bufferData(g.ELEMENT_ARRAY_BUFFER,a.I,g.STATIC_DRAW);g.bindBuffer(g.ARRAY_BUFFER,ob);g.bufferData(g.ARRAY_BUFFER,KU.N*48+96,g.DYNAMIC_DRAW);for(let i=0;i<3;i++){g.enableVertexAttribArray(3+i);g.vertexAttribPointer(3+i,4,g.FLOAT,false,48,i*16);g.vertexAttribDivisor(3+i,1)}g.bindVertexArray(null);return{va,ob,n:a.I.length,d:new Float32Array((KU.N+1)*12),k:0}}
  /* camda büyüyen buz dalları: kırmızı büyüme sırası, yeşil parlaklık */
  static ayaz(){const W=512,H=940,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.fillStyle='rgb(255,0,0)';x.fillRect(0,0,W,H);x.lineCap='round';let t=7;const r=()=>{t=(t*16807)%2147483647;return t/2147483647};
    const dalc=(X,Y,a,b,s,k)=>{const n=Math.max(4,Math.round(b/7)),e=(r()-.5)*.09;for(let i=0;i<n;i++){const X2=X+Math.cos(a)*b/n,Y2=Y+Math.sin(a)*b/n,q=i/n,sr=s+q*.30;x.strokeStyle=`rgb(${Math.min(250,sr*255)|0},${(150+70*r()*(1-q*.5))*(k===0?1:.8)|0},0)`;x.lineWidth=Math.max(.7,(k===0?2.6:1.5)*(1-q*.75));x.beginPath();x.moveTo(X,Y);x.lineTo(X2,Y2);x.stroke();X=X2;Y=Y2;a+=e+(r()-.5)*.05;if(k<2&&i>0)for(const y of[-1,1])if(r()<.86)dalc(X,Y,a+y*(.95+.15*r()),b*(k?.26:.34)*(1-q*.72)*(.6+.6*r()),sr+.015,k+1)}};
    const ce=2*(W+H);for(let i=0;i<120;i++){let p=(i+r())/120*ce,X,Y,a;if(p<W){X=p;Y=0;a=1.57}else if((p-=W)<H){X=W;Y=p;a=3.14}else if((p-=H)<W){X=p;Y=H;a=-1.57}else{X=0;Y=p-W;a=0}const ko=Math.min(X,W-X)<90&&Math.min(Y,H-Y)<170;dalc(X,Y,a+(r()-.5)*1.3,(ko?150:75)*(.45+.9*r()),ko?.02+.18*r():.12+.35*r(),0)}return c}
  dog(){const N=KU.N,P=this.P=[];const s=KU.r*2.02;let k=0;for(let i=0;P.length<N;i++){const r=Math.sqrt(i+.5)*s*.535,a=i*2.399963;P.push({x:Math.cos(a)*r,z:Math.sin(a)*r,px:0,pz:0,vx:0,vz:0,y:0,yh:0,to:R(),bas:R(),adim:R()*6,yal:0,kan:.06,sik:1,isi:0,kar:1,yur:0,dx:0,dz:0,it:0,ag:1})}
    this.yon=Math.atan2(KU.ru[0],KU.ru[1]);for(const p of P){p.yh=this.yon+(R()-.5)*(R()<.22?3.4:.9);p.y=p.yh}
    const b=this.b=P[N-1];b.sen=1;this.Rc=3;this.cx=this.cz=0;b.x=-KU.ru[0]*5.4;b.z=-KU.ru[1]*5.1;b.y=this.yon+.35;b.to=.31;for(let i=0;i<60;i++)this.fizik(1/30);b.x=this.cx-KU.ru[0]*(this.Rc+1.75)+.25;b.z=this.cz-KU.ru[1]*(this.Rc+1.75);b.y=this.yon+.35;for(const p of P)p.isi=this.sicak(p);b.isi=0;this.kam.x=b.x;this.kam.z=b.z}
  derin(p){return kis((this.Rc-Math.hypot(p.x-this.cx,p.z-this.cz))/(this.Rc*.72))}
  sicak(p){return kis(Math.pow(this.derin(p),.75)*(.25+.75*p.sik)*1.04)}
  fizik(dt){const P=this.P,N=P.length,b=this.b,r2=KU.r*2,ru=KU.ru;let sx=0,sz=0,n=0,m2=0;for(const p of P)if(!p.sen&&!p.yur){sx+=p.x;sz+=p.z;n++}sx/=n;sz/=n;for(const p of P)if(!p.sen&&!p.yur)m2+=(p.x-sx)**2+(p.z-sz)**2;this.cx=sx;this.cz=sz;this.Rc=Math.sqrt(m2/n*2)+.08;
    /* dalga: küme sıra sıra minik bir adım atar */
    this.dalT-=dt;if(this.dalT<0&&this.dal<-8){this.dal=-this.Rc-.4;this.dalT=7}if(this.dal>-8){this.dal+=dt*1.35;if(this.dal>this.Rc+.5)this.dal=-9}
    for(const p of P){p.px=p.x;p.pz=p.z;const dx=sx-p.x,dz=sz-p.z,d=Math.hypot(dx,dz)||1;let vx=0,vz=0;
      if(p.sen){if(this.hedef&&!this.kilit){const hx=this.hedef[0]-p.x,hz=this.hedef[1]-p.z,h=Math.hypot(hx,hz);if(h>.12){const v=Math.min(1,h/.5)*(p.sik>.5?.74:1.12);vx=hx/h*v;vz=hz/h*v}}}
      else if(p.yur){const s=p.yur,a=Math.atan2(p.z-sz,p.x-sx)+s*.55,q=this.Rc+.42+.5*p.to,hx=sx+Math.cos(a)*q-p.x,hz=sz+Math.sin(a)*q-p.z,h=Math.hypot(hx,hz)||1,v=2.6+1.*p.to;vx=hx/h*v;vz=hz/h*v;if((p.x-sx)*ru[0]+(p.z-sz)*ru[1]>this.Rc*(.35+.5*p.to))p.yur=0}
      else{const f=p.sik>.75?.030:.55*Math.min(1,d/this.Rc+.1);vx=dx/d*f;vz=dz/d*f;const pr=(p.x-sx)*.94+(p.z-sz)*.34;if(this.dal>-8&&Math.abs(pr-this.dal)<.42){const g=1-Math.abs(pr-this.dal)/.42;vx+=ru[0]*.26*g;vz+=ru[1]*.26*g;p.it=Math.max(p.it,g*.6)}}
      const y=p.sen||p.yur?7:4;p.vx+=(vx-p.vx)*Math.min(1,dt*y);p.vz+=(vz-p.vz)*Math.min(1,dt*y);p.x+=p.vx*dt;p.z+=p.vz*dt;p.ns=0}
    const G=this.G||(this.G=new Map);G.clear();const hc=.62;for(let i=0;i<N;i++){const p=P[i],k=(Math.floor(p.x/hc)+512)*1024+Math.floor(p.z/hc)+512;let l=G.get(k);if(!l)G.set(k,l=[]);l.push(p);p.k=k}
    for(let t=0;t<4;t++)for(const p of P)for(let a=-1;a<2;a++)for(let c=-1;c<2;c++){const l=G.get(p.k+a*1024+c);if(!l)continue;for(const q of l){if(q===p||q.to<=p.to&&q!==p&&!(q.to===p.to&&q.x>p.x))continue;const dx=q.x-p.x,dz=q.z-p.z,d=Math.hypot(dx,dz)||.001;if(t===0&&d<.60){const w=kis((.60-d)/.16);p.ns+=w;q.ns+=w}const mi=r2*(p.yur||q.yur?.9:1);if(d<mi){const s=(mi-d)*.46/d,wp=p.sen?.12:q.sen?1:.5,f=s;p.x-=dx*f*wp*2*.5;p.z-=dz*f*wp*2*.5;q.x+=dx*f*(1-wp)*2*.5;q.z+=dz*f*(1-wp)*2*.5;if(p.sen||q.sen){const o=p.sen?q:p;o.it=Math.min(1,o.it+dt*2.2)}}}}
    for(const p of P){const mx=(p.x-p.px),mz=(p.z-p.pz),h=Math.hypot(mx,mz)/dt;p.sik+=(kis(p.ns/5.2)-p.sik)*Math.min(1,dt*4);p.hz=(p.hz||0)+(Math.min(h,2.6)-(p.hz||0))*Math.min(1,dt*6);p.adim+=Math.min(h,2.6)*dt*(p.yur?17:24);
      let ye=p.yh;if((p.sen||p.yur)&&p.hz>.22)ye=Math.atan2(p.x-p.px,p.z-p.pz);else if(p.sen)ye=p.y;let f=((ye-p.y+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;p.y+=f*Math.min(1,dt*(p.sen?5:p.yur?6:1.2));p.it*=Math.exp(-dt*1.6)}}
  adimla(dt){const n=Math.max(1,Math.min(3,Math.round(dt*60)));for(let i=0;i<n;i++)this.fizik(dt/n);const b=this.b,s=this.sicak(b);b.isi+=(s-b.isi)*Math.min(1,dt*1.5);for(const p of this.P)if(!p.sen)p.isi+=(this.sicak(p)-p.isi)*Math.min(1,dt*.9);
    const hd=-40+77*kis(b.isi*1.06);this.T+=(hd-this.T)*Math.min(1,dt*2.6);this.w=kis((this.T+40)/77);
    if(this.evre===3){this.say-=dt*26;while(this.say<0){this.say++;let e=null,en=1e9;for(const p of this.P)if(!p.sen&&!p.yur){const q=(p.x-this.cx)*KU.ru[0]+(p.z-this.cz)*KU.ru[1]+p.to*.35;if(q<en){en=q;e=p}}if(e&&en<this.Rc){const l=(e.x-this.cx)*KU.ru[1]-(e.z-this.cz)*KU.ru[0];e.yur=l>0?1:-1;e.yur*=-1}}}
    this.gt+=dt*(this.evre===3?5:1);this.isH+=(this.is-this.isH)*Math.min(1,dt*7)}
  boyut(M){if(!this.g)return;this.M=M;this.o=tuval(this.c,M,1.75*this.x)}
  bak(dt){/* göz senin penguenini arkadan izler; içeri girdikçe yükselir */const k=this.kam,b=this.b,w=kis(this.w*1.15),f=Math.min(1,dt*3.2);const dar=this.M.W/this.M.H;k.x+=(b.x-k.x)*f;k.z+=(b.z-k.z)*f;const e=lerp(.115,.76,w*w*(3-2*w)),m=lerp(dar>.9?3.1:2.75,dar>.9?3.6:3.1,w);k.e+=(e-k.e)*Math.min(1,dt*1.6);k.m+=(m-k.m)*Math.min(1,dt*1.6);
    const ya=.42;const z=[Math.sin(ya)*Math.cos(k.e),-Math.sin(k.e),-Math.cos(ya)*Math.cos(k.e)];const hy=lerp(1.02,.92,w),ka2=lerp(dar>.9?0:.20,0,w),hd=[k.x-Math.cos(ya)*ka2,hy,k.z-Math.sin(ya)*ka2];const goz=[hd[0]-z[0]*k.m,hd[1]-z[1]*k.m,hd[2]-z[2]*k.m];
    const X=[-z[2],0,z[0]],l=Math.hypot(...X);X[0]/=l;X[2]/=l;const Y=[X[1]*z[2]-X[2]*z[1],X[2]*z[0]-X[0]*z[2],X[0]*z[1]-X[1]*z[0]];const fo=dar>.9?.42:.52;const pj=[fo*dar,fo];const ka=lerp(.36,.10,w);/* penguen ekranın altında dursun */
    this.K={goz,X,Y:Y.map(q=>-q),z,pj,ka};const yy=this.K.Y;if(yy[1]<0)this.K.Y=yy.map(q=>-q);const n=.12,fr=70,A=1/pj[0],B=1/pj[1],Yy=this.K.Y,d=(a)=>-(a[0]*goz[0]+a[1]*goz[1]+a[2]*goz[2]);
    /* izdüşüm: düşey kaydırma ka */const r=(fr+n)/(fr-n),s=-2*fr*n/(fr-n);const S=[[X[0]*A,X[1]*A,X[2]*A,d(X)*A],[Yy[0]*B-ka*z[0],Yy[1]*B-ka*z[1],Yy[2]*B-ka*z[2],d(Yy)*B-ka*d(z)],[z[0]*r,z[1]*r,z[2]*r,d(z)*r+s],[z[0],z[1],z[2],d(z)]];
    this.vp=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++)this.vp[j*4+i]=S[i][j]}
  yer(nx,ny){/* ekran noktasının (-1..1) yerdeki karşılığı */const{goz,X,Y,z,pj,ka}=this.K,d=[0,1,2].map(i=>z[i]+X[i]*nx*pj[0]+Y[i]*(ny+ka)*pj[1]);const y=Math.min(d[1],-.09),m=(goz[1]-.35)/-y;return[goz[0]+d[0]*m,goz[2]+d[2]*m]}
  isikM(){const I=KU.isik,l=Math.hypot(...I),z=I.map(v=>v/l);let X=[z[2],0,-z[0]],q=Math.hypot(...X);X=X.map(v=>v/q);const Y=[z[1]*X[2]-z[2]*X[1],z[2]*X[0]-z[0]*X[2],z[0]*X[1]-z[1]*X[0]],w=6.2,c=[this.kam.x+.8,.5,this.kam.z-2.6],d=a=>-(a[0]*c[0]+a[1]*c[1]+a[2]*c[2]),S=[X,Y].map(a=>[...a.map(v=>v/w),d(a)/w]);S.push([...z.map(v=>-v/11),-d(z)/11]);const m=new Float32Array(16);for(let i=0;i<3;i++)for(let j=0;j<4;j++)m[j*4+i]=S[i][j];m[15]=1;this.lvp=m;this.isk=z}
  orn(){const g=this.g,b=this.b,e=this.K.goz,z=this.K.z,[A,B]=this.Lp;A.k=B.k=0;const L=this.P;for(const p of L){const dx=p.x-e[0],dz=p.z-e[2];p.uz=dx*z[0]+dz*z[2]}L.sort((p,q)=>p.uz-q.uz);
    for(const p of L){const d=Math.hypot(p.x-e[0],p.z-e[2]);const q=p.sen||A.k<44&&p.uz>.1&&d<4.8?A:B,D=q.d,i=q.k++*12;const yl=Math.min(1,p.hz*1.4)*(p.sen||p.yur?.105:.075);const ne=Math.sin(this.gt*0+performance.now()/1000%600*1.3+p.to*40)*.012;const egB=p.sen?lerp(.10,-.20,this.w):.10+.52*p.bas*p.bas*p.sik+(1-p.sik)*.25-p.it*.35;
      D[i]=p.x;D[i+1]=p.z;D[i+2]=p.y+(p.sen?.0:.05*Math.sin(p.adim*.5)*Math.min(1,p.hz*3));D[i+3]=p.to;D[i+4]=egB+ne;D[i+5]=Math.sin(p.adim)*yl+ne*.5+(p.it*.05*Math.sin(p.to*50));D[i+6]=-.01+p.it*.16+Math.min(1,p.hz)*(p.sen||p.yur?.22:.05);D[i+7]=p.adim;D[i+8]=p.sen?p.sik*.8:p.sik;D[i+9]=p.isi;D[i+10]=p.sen?.80*(1-this.w):lerp(1,.34,p.isi);D[i+11]=(p.sen?1.04:.955+.075*((p.to*13)%1))}
    for(const q of[A,B]){g.bindBuffer(g.ARRAY_BUFFER,q.ob);g.bufferSubData(g.ARRAY_BUFFER,0,q.d,0,q.k*12)}}
  her(dt){if(!this.iyi||!this.M||this.g.isContextLost())return;const z0=performance.now();if(this.z0)this.olc(z0-this.z0);this.z0=z0;dt=Math.min(dt,.05);this.adimla(dt);this.bak(dt);this.isikM();this.orn();this.ciz()}
  /* telefon yorulursa çözünürlüğü düşür */olc(ms){if(navigator.webdriver||ms>400)return;this.q=(this.q||16)*.96+ms*.04;if(++this.qn>70&&this.q>23&&this.x>.62){this.x*=.82;this.qn=0;this.q=16;this.boyut(this.M)}}
  or(P){const g=this.g,u=P.u,t=performance.now()/1000%600;g.useProgram(P.p);u.vp&&g.uniformMatrix4fv(u.vp,false,this.vp);u.lvp&&g.uniformMatrix4fv(u.lvp,false,this.lvp);u.goz&&g.uniform3fv(u.goz,this.K.goz);u.isk&&g.uniform3fv(u.isk,this.isk);u.t&&g.uniform1f(u.t,t);u.tip&&g.uniform1f(u.tip,this.tip);u.isi&&g.uniform1f(u.isi,this.isH);u.aur&&g.uniform1f(u.aur,.72);u.ayd&&g.uniform1f(u.ayd,lerp(1,.72,this.tip));u.sm&&g.uniform1i(u.sm,1);return u}
  ciz(){const g=this.g,W=this.c.width,H=this.c.height,[A,B]=this.Lp,w=this.w,t=performance.now()/1000%600;this.tip=lerp(.86+.14*Math.sin(t*.7)*Math.sin(t*.31),.10,Math.pow(w,.7));
    g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL);g.disable(g.BLEND);g.depthMask(true);
    g.bindFramebuffer(g.FRAMEBUFFER,this.gF);g.viewport(0,0,this.S,this.S);g.clear(g.DEPTH_BUFFER_BIT);g.enable(g.POLYGON_OFFSET_FILL);g.polygonOffset(1.6,3);this.or(this.PG);
    /* gölge için hep kaba beden */g.bindVertexArray(B.va);for(const q of[A,B]){g.bindVertexArray(q.va);g.drawElementsInstanced(g.TRIANGLES,q.n,g.UNSIGNED_SHORT,0,q.k)}
    g.disable(g.POLYGON_OFFSET_FILL);g.bindFramebuffer(g.FRAMEBUFFER,null);g.viewport(0,0,W,H);g.clear(g.DEPTH_BUFFER_BIT);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,this.gD);g.activeTexture(g.TEXTURE0);
    const cz=()=>{const u=this.or(this.PZ),K=this.K;g.uniform3fv(u.kx,K.X);g.uniform3fv(u.ky,K.Y);g.uniform3f(u.kz,K.z[0]+K.Y[0]*K.ka*K.pj[1],K.z[1]+K.Y[1]*K.ka*K.pj[1],K.z[2]+K.Y[2]*K.ka*K.pj[1]);g.uniform2fv(u.pj,K.pj);g.uniform1f(u.gt,this.gt+20);g.uniform4f(u.km,this.cx,this.cz,this.Rc,0);g.bindVertexArray(this.bos);g.drawArrays(g.TRIANGLES,0,3)};
    this.or(this.PP);for(const q of[A,B]){g.bindVertexArray(q.va);g.drawElementsInstanced(g.TRIANGLES,q.n,g.UNSIGNED_SHORT,0,q.k)}
    cz();g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.depthMask(false);this.or(this.PB);for(const q of[A,B]){g.bindVertexArray(q.va);g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,q.k)}
    g.disable(g.DEPTH_TEST);g.bindVertexArray(this.bos);{const u=this.or(this.PK),z=this.K.z;g.uniform4f(u.kr,z[0],z[2],W/H,sakin?.4:1);g.uniform1f(u.ko,(.30+.62*this.tip)*(1-this.isH*.85));g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,Math.round(lerp(110,2300,this.tip)*(sakin?.4:1)))}
    {const u=this.PA.u;g.useProgram(this.PA.p);g.bindTexture(g.TEXTURE_2D,this.ayD);g.uniform1i(u.ay,0);g.uniform1f(u.m,kis(1-w*1.25));g.uniform1f(u.isi,this.isH);g.uniform1f(u.ust,lerp(.55,1,w));g.uniform1f(u.sic,kis(w*3-2));g.drawArrays(g.TRIANGLES,0,3)}g.depthMask(true)}
}
