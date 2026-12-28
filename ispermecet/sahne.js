/* Uyuyan kaşalotlar: gövde çizgisi ve derisi gerçek bir su altı fotoğrafından (Gabriel Barathieu, CC BY-SA 2.0) çıkarıldı, sahne canlı hesaplanır */
'use strict';
const Sur=(()=>{
const PR=[[0.0,0.014,0.0193],[0.0028,0.0231,0.0204],[0.0072,0.028,0.025],[0.0124,0.0366,0.0331],[0.0183,0.0467,0.0422],[0.0247,0.0548,0.0498],[0.0316,0.0602,0.0555],[0.0389,0.0644,0.0596],[0.0465,0.0671,0.0626],[0.0546,0.0684,0.0644],[0.0629,0.0689,0.0654],[0.0715,0.0691,0.0662],[0.0805,0.0697,0.0666],[0.0896,0.0703,0.0665],[0.0991,0.071,0.0658],[0.1088,0.072,0.0646],[0.1187,0.0728,0.0633],[0.1288,0.0739,0.0627],[0.1391,0.0753,0.0622],[0.1496,0.0771,0.062],[0.1604,0.0788,0.0622],[0.1713,0.0803,0.0628],[0.1824,0.0819,0.0638],[0.1937,0.0836,0.0651],[0.2051,0.0855,0.0665],[0.2167,0.0874,0.0681],[0.2285,0.0894,0.0696],[0.2405,0.0916,0.0711],[0.2526,0.0939,0.0725],[0.2648,0.0958,0.074],[0.2772,0.0973,0.0755],[0.2898,0.0988,0.0769],[0.3025,0.1002,0.0782],[0.3153,0.101,0.0793],[0.3283,0.1011,0.0802],[0.3414,0.1005,0.0809],[0.3546,0.0998,0.0816],[0.3679,0.0989,0.0822],[0.3814,0.0978,0.083],[0.395,0.0968,0.0839],[0.4088,0.0962,0.0848],[0.4226,0.0956,0.0858],[0.4366,0.0951,0.0868],[0.4507,0.0947,0.0878],[0.4649,0.0939,0.0888],[0.4792,0.0935,0.0898],[0.4937,0.0939,0.0909],[0.5082,0.0939,0.092],[0.5229,0.0935,0.0933],[0.5376,0.0934,0.0946],[0.5525,0.0936,0.0959],[0.5675,0.094,0.0969],[0.5825,0.0954,0.0975],[0.5977,0.0976,0.0976],[0.613,0.0978,0.0969],[0.6284,0.0912,0.0956],[0.6438,0.0814,0.0937],[0.6594,0.0751,0.0914],[0.6751,0.0703,0.089],[0.6908,0.0664,0.0865],[0.7067,0.0624,0.084],[0.7226,0.0577,0.0815],[0.7387,0.0529,0.079],[0.7548,0.0483,0.0765],[0.771,0.0433,0.074],[0.7873,0.0378,0.0713],[0.8037,0.0341,0.0682],[0.8202,0.0323,0.0646],[0.8368,0.0295,0.0621],[0.8534,0.0234,0.0559],[0.8702,0.0158,0.0479],[0.887,0.0137,0.0402]];
/* ---- gövde ---- */
const orgu=()=>{
  const V=[],I=[];/* x sırt, y boy (baş yukarı), z yan, u, v, tür */
  const ekle=(sat,sut,f)=>{const b=V.length/9;for(let i=0;i<=sat;i++)for(let j=0;j<=sut;j++){const q=f(i/sat,j/sut,i,j);V.push(q[0],q[1],q[2],0,0,0,q[3],q[4],q[5])}
    for(let i=0;i<sat;i++)for(let j=0;j<sut;j++){const a=b+i*(sut+1)+j,c=a+sut+1;I.push(a,c,a+1,a+1,c,c+1)}return[b,V.length/9]};
  const s1=(a,b,x)=>yum(a,b,x);
  const pr=t=>{let k=0;while(k<PR.length-2&&PR[k+1][0]<t)k++;const[a,b]=[PR[k],PR[k+1]],q=kis((t-a[0])/(b[0]-a[0]||1));return[lerp(a[1],b[1],q),lerp(a[2],b[2],q)]};
  const kes=t=>{const[d,e]=pr(t);let c=(d-e)/2,r=(d+e)/2;c*=1-.9*s1(.62,.86,t);const w=r*lerp(lerp(.8,.97,s1(.1,.4,t)),.5,s1(.58,.88,t));return[c,r,w]};
  const N=PR.length;
  ekle(N+1,56,(q,j,i)=>{const t=i===0?-.0035:i>N?.9:PR[i-1][0],f=j*Math.PI*2;let[c,r,w]=kes(kis(t,0,.887));if(i===0)r=w=.0001;if(i>N){r*=.35;w*=.35}
    const v=f>Math.PI?2-f/Math.PI:f/Math.PI,bas=1-s1(.2,.34,t),sn=Math.sin(f),cs=Math.cos(f);
    let z=Math.sign(sn)*Math.pow(Math.abs(sn),.88)*w;z*=1-.42*bas*s1(.55,.95,v);
    return[c+r*cs,.5-t,z,kis(t/.887),v,0]});
  /* alt çene */
  ekle(16,14,(q,j)=>{const t=.062+q*.215,[c,r]=kes(t),f=j*Math.PI*2,k=Math.sqrt(kis(q*7))*Math.sqrt(kis((1-q)*3)),h=lerp(.0065,.014,q)*k,w=lerp(.0065,.028,q*q)*k;return[c-r*.985+lerp(.003,.011,q)+Math.cos(f)*h,.5-t,Math.sin(f)*w,.3+q*.2,.62+.1*Math.cos(f),1]});
  /* kuyruk yüzgeçleri */
  for(const y of[-1,1])ekle(16,20,(u,j)=>{const on=.862+.094*Math.pow(u,1.32),ar=.938+.03*Math.sin(Math.PI*Math.min(1,u*1.15+.02))-.0*u+.012*u,a=j*Math.PI*2,k=(1-Math.cos(a))/2,ka=.0105*Math.pow(1-u*.97,.75)*Math.sin(a)*(1-.55*k)*1.3;return[kes(.88)[0]+ka+.018*u*u,.5-lerp(on,Math.max(ar,on+.002),k),y*(.002+u*.137),.72+.2*k,.2+u*.45,2]});
  /* göğüs yüzgeçleri */
  for(const y of[-1,1])ekle(12,14,(u,j)=>{const a=j*Math.PI*2,k=(1-Math.cos(a))/2-.5,en=.0235*Math.sqrt(Math.max(0,1-Math.pow(Math.abs(u*1.9-.85)/1.06,2.6)))+.0006,ka=.0062*(1-u*.7)*Math.sin(a),[c,r,w]=kes(.312);const L=.07*u;
    return[c-r*.42-L*.42+k*en*1.1*.75+ka*.3,.5-.312-L*.8+k*en*1.5*.4,y*(w*.84+L*.30+ka),.35+u*.1,.45+k*.2,3]});
  /* yüzey dikleri */
  for(let i=0;i<I.length;i+=3){const[a,b,c]=[I[i]*9,I[i+1]*9,I[i+2]*9],p=[V[b]-V[a],V[b+1]-V[a+1],V[b+2]-V[a+2]],q=[V[c]-V[a],V[c+1]-V[a+1],V[c+2]-V[a+2]],n=[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]];for(const k of[a,b,c])for(let m=0;m<3;m++)V[k+3+m]+=n[m]}
  /* dikiş yerlerini birleştir */
  const D={};for(let i=0;i<V.length;i+=9){const k=[V[i+8],V[i],V[i+1],V[i+2]].map(x=>Math.round(x*4e4)).join();(D[k]=D[k]||[]).push(i)}
  for(const L of Object.values(D)){const n=[0,0,0];for(const i of L)for(let m=0;m<3;m++)n[m]+=V[i+3+m];const u=Math.hypot(...n)||1;for(const i of L)for(let m=0;m<3;m++)V[i+3+m]=n[m]/u}
  /* yön denetimi: gövdede dışa bakmalı */
  let ters=0;for(let i=0;i<400;i++){const k=(200+i)*9;ters+=V[k]*V[k+3]+V[k+2]*V[k+5]}if(ters<0)for(let i=0;i<V.length;i+=9)for(let m=3;m<6;m++)V[i+m]*=-1;
  return{V:new Float32Array(V),I:new Uint16Array(I)}};
/* ---- su: ortak hesap ---- */
const SU=`
uniform float t,ac;uniform vec2 en;uniform vec3 kam;uniform mat3 bak;uniform float od;
const vec3 GS=normalize(vec3(-.52,.84,-.16));
float h1(vec2 q){q=fract(q*vec2(.1031,.1030));q+=dot(q,q.yx+33.33);return fract((q.x+q.y)*q.x);}
float gr(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float fb(vec2 q){return .55*gr(q)+.28*gr(q*2.07+3.1)+.17*gr(q*4.3+7.7);}
/* suyun yüzünden kırılan ışık ağı */
float ag(vec2 q){vec2 w=vec2(gr(q*.9+t*.21),gr(q*.9+9.-t*.19))*1.3;float a=1.-abs(2.*gr(q*1.5+w+t*.27)-1.),b=1.-abs(2.*gr(q*2.3-w*1.3-t*.25+5.)-1.),c=1.-abs(2.*gr(q*3.4+w*.8+t*.3+11.)-1.);return pow(a,3.2)*.42+pow(b,3.4)*.34+pow(a*b,3.)*1.1+pow(a*c,3.)*.8;}
vec3 sur(vec3 r){float y=r.y;
  vec3 c=mix(vec3(.155,.325,.425),vec3(.35,.565,.665),smoothstep(-.75,-.12,y));
  c=mix(c,vec3(.63,.80,.86),smoothstep(-.2,.26,y));c=mix(c,vec3(.90,.965,.985),smoothstep(.16,.72,y));
  float g=max(dot(r,GS),0.);c+=vec3(.42,.40,.34)*pow(g,3.)*.55+vec3(.5,.47,.4)*pow(g,14.)*.6;return c;}
/* ışık huzmeleri: güneşin ekrandaki yerinden yelpaze */
float huz(vec3 r){vec3 a=normalize(cross(GS,vec3(0,0,1))),b=cross(GS,a);float o=atan(dot(r,b),dot(r,a)),u=acos(clamp(dot(r,GS),-1.,1.));
  float n=gr(vec2(o*9.+t*.05,t*.07))*.55+gr(vec2(o*23.-t*.06,3.+t*.09))*.32+gr(vec2(o*51.+t*.04,7.))*.16;n=smoothstep(.42,.86,n);
  return n*exp(-u*1.05)*smoothstep(.05,.4,u);}
vec3 son(vec3 c,vec2 q){vec2 k=q-.5;c*=1.-dot(k,k)*.34;c=c*(1.+c*.12)/(1.+c*.16);float g=h1(gl_FragCoord.xy+fract(t)*91.7)-.5;c+=g*.028;return c;}
`;
const ARKA=`in vec2 v;out vec4 o;`+SU+`
void main(){vec2 q=v*2.-1.;vec3 r=normalize(bak*vec3(q.x*en.x/en.y*od,q.y*od,-1.));vec3 c=sur(r);
  if(r.y>.02){float d=(15.-kam.y)/r.y;vec2 p=kam.xz+r.xz*d;float s=exp(-d*.036);
    vec2 w=vec2(fb(p*.22+t*.13),fb(p*.22+4.-t*.12))*2.2;
    float n=1.-abs(2.*fb(p*vec2(.42,.62)+w+t*.16)-1.),m=1.-abs(2.*fb(p*vec2(1.25,1.7)-w*1.4+t*.3)-1.),gy=exp(-length(p-kam.xz-GS.xz/GS.y*(15.-kam.y))*.075);
    float k=smoothstep(.45,1.05,n)*.62+pow(n,7.)*.35+pow(m,3.)*.30*exp(-d*.03);vec3 dal=mix(vec3(.42,.66,.76),vec3(.78,.92,.96),smoothstep(.2,.8,fb(p*.34+w*.6)));dal+=k*vec3(.55,.50,.44)*(.55+1.6*gy);c=mix(c,dal,s*.93);}
  c+=huz(r)*vec3(.30,.31,.28)*.95;
  /* suda asılı tozlar */
  for(int i=0;i<3;i++){float z=2.2+float(i)*2.6;vec2 p=r.xy/-min(r.z,-.2)*z*1.6+kam.xy*vec2(1.,1.)*1.6+vec2(t*.05,t*-.03)*float(i+1);vec2 k=floor(p*2.4),f=fract(p*2.4)-.5;float h=h1(k+float(i)*17.);vec2 e=(vec2(h1(k+3.),h1(k+8.))-.5)*.7;c+=smoothstep(.055,.0,length(f-e))*step(.72,h)*(.10+.12*fract(h*31.));}
  o=vec4(son(c,v),1.);}`;
const VS=`layout(location=0)in vec3 P;layout(location=1)in vec3 N;layout(location=2)in vec3 U;
uniform mat3 bak;uniform vec3 kam,yer,don;uniform float boy,buk,cir,fz,od,en2,yonu,yat;out vec3 n,p,u,m;out float ky;
vec3 dz(vec3 a,float w){float c=cos(w),s=sin(w);return vec3(a.x*c-a.y*s,a.x*s+a.y*c,a.z);}
vec3 dy(vec3 a,float w){float c=cos(w),s=sin(w);return vec3(a.x*c+a.z*s,a.y,-a.x*s+a.z*c);}
vec3 dx(vec3 a,float w){float c=cos(w),s=sin(w);return vec3(a.x,a.y*c-a.z*s,a.y*s+a.z*c);}
void main(){vec3 a=P,b=N;float k=clamp(.5-P.y,0.,1.),q=max(k-.38,0.);
  float x=buk*q*q*1.6+cir*k*k*k*sin(fz-k*4.4)*.17,e=buk*q*3.2+cir*(3.*k*k*sin(fz-k*4.4)-4.4*k*k*k*cos(fz-k*4.4))*.17;
  a.x+=x;b=dz(b,e);if(U.z>1.5&&U.z<2.5){float s=abs(P.z);a.x-=cir*s*s*3.*cos(fz-4.6);}
  a=dy(dx(dz(a,don.y),yat),yonu);b=dy(dx(dz(b,don.y),yat),yonu);
  m=P*boy;p=a*boy+yer;n=b;u=U;ky=k;vec3 c=(p-kam)*bak;float zn=.25,zf=90.;gl_Position=vec4(c.x/(od*en2),c.y/od,(-c.z*(zf+zn)-2.*zf*zn)/(zf-zn),-c.z);}`;
const FS=`in vec3 n,p,u,m;in float ky;out vec4 o;uniform sampler2D dr;uniform float tn,goz;uniform vec3 gz;`+SU+`
/* eski diş çizikleri ve başta küçük yuvarlak vantuz izleri */
float yara(vec2 q,float k){float o=0.;for(int i=0;i<3;i++){float n=i==0?.62:i==1?1.15:2.1;vec2 w=q*n+k*13.+float(i)*5.3,c=floor(w),f=fract(w)-.5;float h=h1(c+float(i)*7.),h2=h1(c+19.);if(h<.45)continue;float an=(h2-.5)*1.5+(h>.8?1.3:0.);vec2 e=f-(vec2(h1(c+3.),h1(c+5.))-.5)*.3;e=vec2(e.x*cos(an)+e.y*sin(an),e.y*cos(an)-e.x*sin(an));e.y+=e.x*e.x*(h2-.5)*.9;float bo=.16+.20*h2,uc=max(0.,1.-abs(e.x)/bo);float ge=(.0035+.004*h)*n*sqrt(uc)+1e-4,pay=fwidth(e.y)*.7;o=max(o,(1.-smoothstep(ge,ge+pay+.004*n,abs(e.y)))*step(.001,uc)*min(uc*3.,1.)*ge/(ge+pay)*(.45+.55*gr(vec2(e.x*30.,h*9.))));}
 vec2 w=q*2.6+k*7.,c=floor(w),f=fract(w)-.5;float h=h1(c+41.);if(h>.80&&q.x>.8){vec2 e=f-(vec2(h1(c+43.),h1(c+47.))-.5)*.5;float R=.07+.09*h1(c+53.),d=abs(length(e)-R);o=max(o,smoothstep(.016+fwidth(d),.004,d)*.75*smoothstep(.25,.75,gr(e*9.+h*50.)));}return o;}
void main(){vec3 N=normalize(n),V=normalize(kam-p);vec3 r=-V;float d=length(kam-p);
  vec2 uv=vec2(u.x,clamp(u.y,.01,.99));float yn=sign(m.z+1e-5);uv.x+=yn>0.?0.:.0;
  float a=texture(dr,uv).r;
  /* arka gövdenin uzunlamasına kırışıkları */
  float kr=fb(vec2(m.y*1.1+tn*7.,u.y*46.+gr(vec2(m.y*2.,tn))*5.))*.6+fb(vec2(m.y*3.7,u.y*88.+tn))*.4;float kk=smoothstep(.26,.42,ky)*(1.-smoothstep(.84,.9,ky))*step(u.z,.5);
  float ya=exp(-d*.16);float ince=fb(vec2(m.y*24.,u.y*150.)+tn*5.),por=gr(vec2(m.y*70.,u.y*420.));float ciz=yara(vec2(m.y,u.y*4.6),tn)*step(u.z,.5);float yk=a*2.2+kr*kk*.62+fb(vec2(m.y*9.,u.y*60.))*.16+(ince*.13+por*.015)*ya+ciz*.05;
  /* göz: başın yanında, çenenin üstünde */
  vec2 e=vec2(m.y-gz.x,(u.y-gz.y)*gz.z);float eg=length(e*vec2(1.,1.35)),gd=u.z<.5?1.:0.;
  float kap=exp(-eg*eg*260.)*gd;float ew=eg*(1.+.55*fb(e*21.+3.)+.25*fb(e*55.));float kiv=(1.-abs(sin(ew*62.)))*exp(-eg*11.)*smoothstep(.026,.045,eg)*gd*(.35+.9*gr(e*vec2(9.,30.)+2.));yk+=kap*.75-kiv*.30;
  /* yüzeyi dokudan kabart */
  vec3 dpx=dFdx(p),dpy=dFdy(p);vec3 R1=cross(dpy,N),R2=cross(N,dpx);float dt=dot(dpx,R1);vec2 dh=vec2(dFdx(yk),dFdy(yk));
  float yakin=exp(-d*.045);vec3 gg=sign(dt)*(dh.x*R1+dh.y*R2);vec3 Nb=normalize(abs(dt)*N-gg*.05*yakin*min(1.,1./(1.+dot(dh,dh)*.0)));
  vec3 al=mix(vec3(.115,.125,.135),vec3(.62,.62,.60),clamp((a-.12)*1.55,0.,1.));
  al*=.80+.40*fb(m.yx*1.7+tn*11.);al*=1.+(ince-.5)*.7*ya;al+=ciz*.20*(.4+ya);al*=1.-kiv*.4;al*=mix(1.,.80+.4*kr,kk);
  if(u.z>.5&&u.z<1.5)al=mix(al,vec3(.42,.42,.41),.38);if(u.z>1.5)al*=.86;if(u.z>2.5)al=al*.62+.02;
  float ust=Nb.y*.5+.5,gn=max(dot(Nb,GS)*.62+.38,0.);
  vec3 L=mix(vec3(.20,.33,.40),vec3(.78,.90,.93),ust*ust*.7+ust*.3)*.62;
  vec2 cq=p.xz-GS.xz/GS.y*p.y;float isk=ag(cq*.85+vec2(p.y*.05));float der=exp(-(9.-p.y)*.045);
  float dy_=max(dot(N,GS)*.75+.25,0.);L+=vec3(1.05,1.02,.93)*gn*.62*der;L+=vec3(1.1,1.06,.95)*isk*dy_*der*1.25;
  vec3 c=al*L*1.55;
  /* ıslak deri parlaması ve kenardaki su ışığı */
  vec3 H=normalize(GS+V);c+=pow(max(dot(Nb,H),0.),18.)*.055*der*(.4+1.2*ince);float fr=pow(1.-max(dot(N,V),0.),3.);c+=sur(reflect(r,N))*fr*.17;
  /* göz yuvarı */
  if(gd>.5){float ic=length(e*vec2(1.,1./max(goz,.02)));float g=(1.-smoothstep(.026,.031,ic))*step(.03,goz);vec3 gc=mix(vec3(.030,.026,.024),vec3(.20,.13,.075),smoothstep(.011,.023,length(e)));gc+=smoothstep(.0075,.003,length(e-vec2(.010,-.008)))*vec3(.95,.98,1.)+smoothstep(.02,.0,length(e-vec2(-.006,.009)))*.10;c=mix(c,gc,g);float kc=exp(-pow((abs(e.y*1.)-max(goz,.0)*.028)/.0045,2.))*(1.-smoothstep(.028,.036,abs(e.x)));c*=1.-kc*.65;}
  float sis=1.-exp(-max(d-1.2,0.)*.052);vec3 su=sur(r);vec3 so=su;
  c=mix(c,so,clamp(sis,0.,.985));c+=huz(r)*vec3(.30,.31,.28)*.95*smoothstep(2.,26.,d);
  o=vec4(son(c,gl_FragCoord.xy/en),1.);}`;
/* ---- sahne ---- */
let g,A,B,va,ib,n,dk,W=0,H=0,cv;
const BAL=[/* x,y,z (baş-kuyruk ortası), boy, yön, eğim */
 [-15.5,-2.6,-3,10.6,.5,.03,.02],[-9.6,-.6,-12,11.2,2.3,-.04,.03],[-6.8,-4.2,1.6,9.4,3.9,.05,-.03],[-2.6,-1.4,-7.2,11.6,1.2,.02,.04],[.9,-3.6,-17,10.8,5.1,-.05,.02],[3.4,-2.2,1.9,10.2,2.75,.03,-.02],[7.6,-.9,-9.4,11.4,.1,-.03,.03],[11.4,-4.4,-2.2,9.2,4.4,.04,.03],[17.5,-1.7,-14,11.6,1.8,.02,-.04],[-20,-3,-15,11,3,.02,.02],[24,-3.4,-5,10.5,5.6,.03,.03],
 /* uyanan */[15.6,-1.55,-1.6,10.8,2.2,.0,.0]];
const UY=BAL.length-1;
const S={ac:0,hz:0,goz:0,uyan:-1,t:0};
const kamera=s=>{const x=lerp(-14.5,13.35,s),z=lerp(9.5,6.2,yum(0,.5,s))+Math.sin(s*Math.PI*2.2)*1.7-lerp(0,6.55,yum(.78,1,s)),y=lerp(-.3,1.12,yum(.72,1,s))+Math.sin(s*7)*.35;return[x,y,z]};
const cekil=u=>yum(1.7,6.8,u);
return{BAL,UY,S,
 async kur(c){cv=c;g=GL.ac(c,{antialias:true,depth:true,alpha:false});if(!g)return 0;const im=await GL.yuk('ispermecet/deri.avif');
  A=GL.prog(g,GL.tam,ARKA);B=GL.prog(g,VS,FS);const o=orgu();n=o.I.length;va=g.createVertexArray();g.bindVertexArray(va);const vb=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,vb);g.bufferData(g.ARRAY_BUFFER,o.V,g.STATIC_DRAW);for(let i=0;i<3;i++){g.enableVertexAttribArray(i);g.vertexAttribPointer(i,3,g.FLOAT,false,36,i*12)}ib=g.createBuffer();g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,ib);g.bufferData(g.ELEMENT_ARRAY_BUFFER,o.I,g.STATIC_DRAW);g.bindVertexArray(null);dk=GL.doku(g,im,{mip:1,tekrar:0});return 1},
 boyut(w,h,k){if(!g)return;const o=k||Math.min(devicePixelRatio||1,1.6);W=Math.round(w*o);H=Math.round(h*o);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}},
 kamera,
 ciz(t,s,k={}){if(!g||g.isContextLost()||!W)return;let[kx,ky,kz]=k.kam||kamera(s);const gc=S.uyan>0?cekil(S.uyan):0;kx-=gc*3.2;ky-=gc*3.4;kz+=gc*11.5;
  /* bakış: yana süzülürken hafif ileri; sonda uyanana döner */
  const he=k.bak||0,yaw=lerp(lerp(.16,-.30,yum(0,.75,s)),k.sonYaw??-.74,yum(.78,1,s))*(1-gc*.62)+he,pit=(k.pit??lerp(.09,.05,s))-gc*.12-yum(8,13,S.uyan)*.16+Math.sin(t*.4)*.006,cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pit),sp=Math.sin(pit);
  const sag=[cy,0,-sy],geri=[sy*cp,-sp,cy*cp],yuk=[geri[1]*sag[2]-geri[2]*sag[1],geri[2]*sag[0]-geri[0]*sag[2],geri[0]*sag[1]-geri[1]*sag[0]],M3=new Float32Array([...sag,...yuk,...geri]),od=k.od||.62;
  g.viewport(0,0,W,H);g.disable(g.BLEND);
  const ortak=u=>{g.uniform1f(u.t,t);u.en&&g.uniform2f(u.en,W,H);g.uniform3f(u.kam,kx,ky,kz);g.uniformMatrix3fv(u.bak,false,M3);g.uniform1f(u.od,od)};
  g.disable(g.DEPTH_TEST);g.depthMask(false);g.useProgram(A.p);ortak(A.u);g.bindVertexArray(va);g.drawArrays(g.TRIANGLES,0,3);
  g.enable(g.DEPTH_TEST);g.depthMask(true);g.clear(g.DEPTH_BUFFER_BIT);g.useProgram(B.p);const u=B.u;ortak(u);g.uniform1f(u.en2,W/H);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,dk);g.uniform1i(u.dr,0);g.disable(g.CULL_FACE);
  const uy=S.uyan;
  BAL.map((b,i)=>[i,Math.hypot(b[0]-kx,b[2]-kz)]).sort((a,b)=>a[1]-b[1]).forEach(([i])=>{const[x,y,z,L,yw,e1,e2]=BAL[i];const f=i*1.7,gec=i===UY?2.5:2.4+((i*37)%10)*.22,q=uy<0?0:Math.max(0,uy-gec),dn=yum(0,4.2,q),dal=q*q*.16*(1+.1*(i%3)),ile=Math.max(0,q-1.2);
   const tl=e1+Math.sin(t*.21+f)*.022+dn*2.35;
   g.uniform3f(u.yer,x-Math.sin(dn*2.35)*Math.cos(yw)*ile*.75+Math.sin(t*.13+f)*.12,y+Math.sin(t*.27+f)*.16-Math.max(0,dal-.2)*1.15+dn*1.1,z+Math.sin(dn*2.35)*Math.sin(yw)*ile*.75);
   g.uniform3f(u.don,0,tl,0);g.uniform1f(u.boy,L);g.uniform1f(u.buk,.12*Math.sin(f)+dn*(1-yum(1.5,6,q))*.5);g.uniform1f(u.cir,dn*.9);g.uniform1f(u.fz,q*2.1+f);g.uniform1f(u.tn,(i*.37)%1);
   g.uniform1f(u.yonu,yw+Math.sin(t*.11+f)*.05);g.uniform1f(u.yat,e2);
   g.uniform1f(u.goz,i===UY?S.goz:0);g.uniform3f(u.gz,L*(.5-.229),.525,L*.105);g.drawElements(g.TRIANGLES,n,g.UNSIGNED_SHORT,0)});
  g.bindVertexArray(null)}
}})();
