/* Gordion düğümü: her ip lif demeti olarak tek tek çizilir. Merkez çizgisi parça parça yay (konum tabanlı) benzetimiyle yürür;
   çekince sıkışır, kesilince lifler sırayla kopar ve ip açılır, pim çekilince düğüm gevşeyip düşer. */
'use strict';
const Dugum=(()=>{
const {sin,cos,PI,hypot,min,max,abs,floor,sqrt,exp}=Math;
const rs=n=>{let s=n;return()=>(s=(s*16807)%2147483647)/2147483647};
const H=.2,YR=.262,DIREK=.98,BZ=-1.72; /* nokta aralığı, ip yarıçapı, direk yarıçapı, boyunduruk derinliği */
const PIM={o:[.0,.42,.40],d:[.76,.50,.42]};{const n=hypot(...PIM.d);PIM.d=PIM.d.map(v=>v/n)}
/* ---- ipin yolu: iç sarım + üstünde örgü (sıra sıra alttan üstten) */
function yol(){const r=rs(77),I=[];
  /* örgü: p tur, q dirsek */
  const p=5,q=7,N=2400,Hh=1.50,T=[],faz=.35;
  const gu=(t,k,f)=>sin(t*k+f);
  for(let i=0;i<N;i++){const t=i/N*2*PI,y=Hh*sin(q*t+faz)*(1+.05*gu(t,3,1)),th=p*t+.11*gu(t,4,.7)+.07*gu(t,11,2.1);T.push([th,y+.10*gu(t,2,.4)+.05*gu(t,9,3),0])}
  /* kesişmeleri bul, sırayla üst/alt ver */
  const K=[],k0=Array.from({length:N},(_,i)=>i),dl=(a,b)=>{let d=(a-b)%(2*PI);if(d>PI)d-=2*PI;if(d<-PI)d+=2*PI;return d};
  const st=6;for(let i=0;i<N;i+=st)for(let j=i+st*3;j<N;j+=st){if(N-j+i<st*3)continue;const a=T[i],b=T[(i+st)%N],c=T[j],d=T[(j+st)%N];const cx=dl(c[0],a[0]);if(abs(cx)>.5||abs(c[1]-a[1])>.5)continue;const ax=0,ay=a[1],bx=dl(b[0],a[0]),by=b[1],dx=cx+dl(d[0],c[0]),dy=d[1],cy=c[1];
      const D=(bx-ax)*(dy-cy)-(by-ay)*(dx-cx);if(abs(D)<1e-9)continue;const u=((cx-ax)*(dy-cy)-(cy-ay)*(dx-cx))/D,v=((cx-ax)*(by-ay)-(cy-ay)*(bx-ax))/D;if(u>=0&&u<1&&v>=0&&v<1)K.push([i+u*st,K.length],[j+v*st,K.length-0])}
  /* K'de her kesişme iki kez; ikilinin ilkinde üstse ötekinde alt */
  const G=[];for(let i=0;i<K.length;i+=2){G.push([K[i][0],i/2],[K[i+1][0],i/2])}G.sort((a,b)=>a[0]-b[0]);const gor={};G.forEach((g,i)=>{g[2]=g[1] in gor?-gor[g[1]]:(i%2?1:-1);gor[g[1]]=g[2]});
  for(let i=0;i<N;i++){let a=0,w=0;for(const g of G){let d=abs(i-g[0]);d=min(d,N-d);const k=exp(-d*d/(34*34));a+=k*g[2];w+=k}T[i][2]=a/max(w,.35)}
  const prof=y=>{const u=min(1,abs(y)/1.95);return 1.50+.50*sqrt(max(0,1-u*u))}; /* yumru biçimi */
  I.push({kapali:true,P:T.map(([th,y,z])=>{const R0=prof(y)+z*YR*1.02;return[R0*sin(th),y,R0*cos(th)]})});
  /* iç sarım: direğe sıkı sarılı */
  const S=[];for(let i=0;i<=1500;i++){const u=i/1500,th=u*6.4*2*PI+.4;S.push([(DIREK+YR+.03)*sin(th),-1.72+u*3.44+.05*sin(th*1.7),(DIREK+YR+.03)*cos(th)])}
  I.push({kapali:false,P:S});
  /* boyunduruğu tutan bağ: arkadan dolanan iki sıkı sarım */
  for(const[yon,X]of[[1,2.42],[-1,-2.5]]){const Q=[];for(let i=0;i<=900;i++){const u=i/900,th=u*4*2*PI+1.2;Q.push([X+yon*(-.80+u*1.6)*.62+.04*sin(th*2.3),.05+(.80+YR)*cos(th)*1.0,BZ+(.80+YR)*sin(th)])}I.push({kapali:false,P:Q,sabit:true})}
  return I}
/* eşit aralığa böl */
const bol=(P,kap)=>{const Q=kap?[...P,P[0]]:P,L=[0];for(let i=1;i<Q.length;i++)L.push(L[i-1]+hypot(Q[i][0]-Q[i-1][0],Q[i][1]-Q[i-1][1],Q[i][2]-Q[i-1][2]));const T=L[L.length-1],n=Math.round(T/H),o=[];let j=0;for(let i=0;i<(kap?n:n+1);i++){const s=T*i/n;while(j<L.length-2&&L[j+1]<s)j++;const u=(s-L[j])/(L[j+1]-L[j]||1);o.push([0,1,2].map(k=>Q[j][k]+(Q[j+1][k]-Q[j][k])*u))}return o};

class Sim{
  constructor(){
    const Y=yol().map(i=>({...i,N:bol(i.P,i.kapali)}));let n=0;this.ip=Y.map(i=>{const o={b:n,n:i.N.length,kapali:i.kapali,sabit:i.sabit};n+=o.n;return o});this.n=n;
    const F=()=>new Float32Array(n*3);this.x=F();this.o=F();this.d=F();this.v=F();this.N=F();let j=0;for(const i of Y)for(const p of i.N){this.x.set(p,j*3);j++}
    this.kim=new Int16Array(n);this.ip.forEach((i,k)=>this.kim.fill(k,i.b,i.b+i.n));
    /* bağlar: i → son(i) */
    this.sn=new Int32Array(n).fill(-1);for(const i of this.ip){for(let k=0;k<i.n-1;k++)this.sn[i.b+k]=i.b+k+1;if(i.kapali)this.sn[i.b+i.n-1]=i.b}
    this.on=new Int32Array(n).fill(-1);this.sn.forEach((b,a)=>{if(b>=0)this.on[b]=a});
    this.L=new Float32Array(n).fill(H);
    this.kes=[];this.dc=new Float32Array(n).fill(9);this.pr=new Float32Array(n);this.ci=new Float32Array(n);
    this.hafiza=1;this.yer=0;this.sikma=0;this.pimd=0;this.direk=true;this.tut=null;this.uy=0;this.zem=-99;
    /* yolu yerine otur: önce hafızasız gevşet */
    this.d.set(this.x);for(let t=0;t<90;t++){this.o.set(this.x);for(let i=0;i<n*3;i++)this.x[i]+=(this.d[i]-this.x[i])*.06;this.bag(.9,1);this.carp(t>20?.9:.5);this.engel(0)}
    this.L0=new Float32Array(n);for(let i=0;i<n;i++)if(this.sn[i]>=0){const b=this.sn[i];this.L[i]=max(.12,hypot(this.x[i*3]-this.x[b*3],this.x[i*3+1]-this.x[b*3+1],this.x[i*3+2]-this.x[b*3+2]))}
    this.L0.set(this.L);this.d.set(this.x);this.o.set(this.x);this.d0=this.d.slice();this.cerceve0();this.ilk={x:this.x.slice(),N:this.N.slice(),sn:this.sn.slice(),on:this.on.slice()}}
  sifir(){const i=this.ilk;this.x.set(i.x);this.o.set(i.x);this.d.set(this.d0);this.N.set(i.N);this.sn.set(i.sn);this.on.set(i.on);this.v.fill(0);this.L.set(this.L0);this.kes=[];this.dc.fill(9);this.pr.fill(0);this.hafiza=1;this.yer=0;this.sikma=0;this.pimd=0;this.direk=true;this.tut=null;this.uy=0;this.dy=0}
  bag(k,it){const x=this.x;for(let r=0;r<it;r++){for(let i=0;i<this.n;i++){const b=this.sn[i];if(b<0)continue;const ax=i*3,bx=b*3;let dx=x[bx]-x[ax],dy=x[bx+1]-x[ax+1],dz=x[bx+2]-x[ax+2];const l=hypot(dx,dy,dz)||1e-6,e=(l-this.L[i])/l*.5*k*(this.zay?this.zay[i]:1);dx*=e;dy*=e;dz*=e;x[ax]+=dx;x[ax+1]+=dy;x[ax+2]+=dz;x[bx]-=dx;x[bx+1]-=dy;x[bx+2]-=dz}}}
  egil(k){const x=this.x;for(let i=0;i<this.n;i++){let b=this.sn[i];if(b<0)continue;b=this.sn[b];if(b<0)continue;const ax=i*3,bx=b*3;const dx=x[bx]-x[ax],dy=x[bx+1]-x[ax+1],dz=x[bx+2]-x[ax+2],l=hypot(dx,dy,dz)||1e-6,m=(this.L[i]+this.L[this.sn[i]])*.975;if(l<m){const e=(l-m)/l*.5*k;x[ax]+=dx*e;x[ax+1]+=dy*e;x[ax+2]+=dz*e;x[bx]-=dx*e;x[bx+1]-=dy*e;x[bx+2]-=dz*e}}}
  carp(k){const x=this.x,D=YR*1.9,D2=D*D,h=D,M=new Map(),n=this.n,anh=(a,b,c)=>(a+64)*16641+(b+64)*129+c+64;
    for(let i=0;i<n;i++){const a=anh(floor(x[i*3]/h),floor(x[i*3+1]/h),floor(x[i*3+2]/h));const q=M.get(a);q?q.push(i):M.set(a,[i])}
    for(let i=0;i<n;i++){const cx=floor(x[i*3]/h),cy=floor(x[i*3+1]/h),cz=floor(x[i*3+2]/h);for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(let c=-1;c<2;c++){const q=M.get(anh(cx+a,cy+b,cz+c));if(q)for(const j of q){if(j<=i)continue;if(this.kim[i]===this.kim[j]){let f=j-i;const I=this.ip[this.kim[i]];if(I.kapali)f=min(f,I.n-f);if(f<4)continue}
      const dx=x[j*3]-x[i*3],dy=x[j*3+1]-x[i*3+1],dz=x[j*3+2]-x[i*3+2],d2=dx*dx+dy*dy+dz*dz;if(d2<D2&&d2>1e-9){const d=sqrt(d2),e=(D-d)/d*.5*k;x[i*3]-=dx*e;x[i*3+1]-=dy*e;x[i*3+2]-=dz*e;x[j*3]+=dx*e;x[j*3+1]+=dy*e;x[j*3+2]+=dz*e}}}}}
  engel(sur){const zm=this.zem,x=this.x,o=this.o,R=DIREK+YR,Rb=.80+YR,Pr=.17+YR,po=PIM.o,pd=PIM.d,ds=(this.dy||0);for(let i=0;i<this.n;i++){const a=i*3;let dx=x[a],dz=x[a+2],l=hypot(dx,dz);if(x[a+1]<zm&&this.kim[i]<2){x[a+1]=zm;if(sur){x[a]-=(x[a]-o[a])*.5;x[a+2]-=(x[a+2]-o[a+2])*.5}}
      if(l<R&&x[a+1]<2.55-ds+YR){const e=(R-l)/max(l,1e-5);x[a]+=dx*e;x[a+2]+=dz*e;if(sur){for(let k=0;k<3;k++)x[a+k]-=(x[a+k]-o[a+k])*sur}}
      if(!this.boyunyok&&this.kim[i]<2){dx=x[a+1]-.05;dz=x[a+2]-BZ;l=hypot(dx,dz);if(l<Rb&&this.serbest){const e=(Rb-l)/max(l,1e-5);x[a+1]+=dx*e;x[a+2]+=dz*e;if(sur)for(let k=0;k<3;k++)x[a+k]-=(x[a+k]-o[a+k])*sur}}
      if(this.pimd<2.2){const qx=x[a]-po[0]-pd[0]*this.pimd,qy=x[a+1]-po[1]-pd[1]*this.pimd,qz=x[a+2]-po[2]-pd[2]*this.pimd,t=max(0,qx*pd[0]+qy*pd[1]+qz*pd[2]),ex=qx-pd[0]*t,ey=qy-pd[1]*t,ez=qz-pd[2]*t,m=hypot(ex,ey,ez);if(m<Pr&&t<4.4){const e=(Pr-m)/max(m,1e-5);x[a]+=ex*e;x[a+1]+=ey*e;x[a+2]+=ez*e}}}}
  /* kesik ekle: i ile sn[i] arası, başlama anı t0, süresi s */
  kesik(i,t0,s){this.kes.push({i,b:this.sn[i],t0,s,p:0,bitti:false,id:this.kes.length+1})}
  adim(dt){const n=this.n,x=this.x,o=this.o,v=this.v,d=this.d;this.uy+=dt;
    /* kopma */
    for(const c of this.kes){if(c.bitti)continue;const q=(this.uy-c.t0)/c.s;if(q>0){c.p=min(1,q);this.L[c.i]=this.L0[c.i]+.42*c.p*c.p;if(c.p>=1){c.bitti=true;this.on[c.b]=-1;this.sn[c.i]=-1;this.kopar?.(c)}}}
    if(this.kes.length)this.uzaklik();
    const g=-15*this.yer,sn=exp(-dt*(this.yer>.1?1.1:7));
    for(let i=0;i<n;i++){const a=i*3;if(this.ip[this.kim[i]].sabit)continue;v[a+1]+=g*dt;for(let k=0;k<3;k++){v[a+k]*=sn;o[a+k]=x[a+k];x[a+k]+=v[a+k]*dt}}
    const h=this.hafiza,s=1-this.sikma*.02;
    if(this.tut){const t=this.tut,a=t.i*3;for(let j=-5;j<=5;j++){let q=t.i;for(let k=0;k<abs(j)&&q>=0;k++)q=j<0?this.on[q]:this.sn[q];if(q<0)continue;const w=exp(-j*j/7)*.5;for(let k=0;k<3;k++)x[q*3+k]+=(this.ilk.x[q*3+k]+t.h[k]*exp(-j*j/16)-x[q*3+k])*w}}
    for(let r=0;r<3;r++){
      if(h>.002){const k=h*(this.tut?.13:.3);for(let i=0;i<n;i++){const a=i*3;if(this.ip[this.kim[i]].sabit)continue;x[a]+=(d[a]*s-x[a])*k;x[a+1]+=(d[a+1]*(1-this.sikma*.028)-x[a+1])*k;x[a+2]+=(d[a+2]*s-x[a+2])*k}}
      this.bag(1,this.yer>.1?4:2);if(this.yer>.1){this.egil(.55);this.carp(.6);this.engel(r===2?this.surt??.05:0)}else if(this.tut||h<.9){this.engel(0);if(r===2)this.carp(.5)}}
    for(let i=0;i<n*3;i++){v[i]=(x[i]-o[i])/dt;v[i]=v[i]>14?14:v[i]<-14?-14:v[i]}
    this.cerceve()}
  /* kılıç: x+eğim çizgisindeki bütün ön ipler, soldan sağa ya da sağdan sola sırayla */
  bic(y0,eg,yon){const x=this.x,r=rs(9),K=[];for(let i=0;i<this.n;i++){const b=this.sn[i];if(b<0||this.kim[i]>1)continue;const f=q=>x[q*3+1]-y0-eg*x[q*3];if(x[i*3+2]<.15||f(i)*f(b)>0||f(i)===f(b))continue;K.push(i)}
    /* yan yana iki kesik kalmasın */const A=[];for(const i of K)if(!A.some(j=>this.kim[i]===this.kim[j]&&abs(i-j)<5))A.push(i);
    A.sort((a,b)=>(x[b*3+2]-x[a*3+2]));const m=A.length;A.forEach((i,k)=>{const u=k/max(1,m-1);this.kesik(i,this.uy+.10+u*1.25+r()*.12,.42+.5*r()+(k===m-1?.55:0))});this.serbest=true;return m}
  uzaklik(){const{dc,pr,ci}=this;dc.fill(9);for(const c of this.kes){if(c.p<=0)continue;let q=c.i,s=-H*.5;for(let k=0;k<12&&q>=0;k++){if(abs(s)<abs(dc[q])){dc[q]=s;pr[q]=c.p;ci[q]=c.id}q=this.on[q];s-=H}q=c.b;s=H*.5;for(let k=0;k<12&&q>=0;k++){if(abs(s)<abs(dc[q])){dc[q]=s;pr[q]=c.p;ci[q]=c.id}q=this.sn[q]<0?-1:this.sn[q];s+=H}}}
  /* teğet boyunca taşınan dikme */
  cerceve0(){for(const I of this.ip){let nx=0,ny=1,nz=0;for(let k=0;k<I.n;k++){const i=I.b+k;[nx,ny,nz]=this.dik(i,nx,ny,nz)}if(I.kapali){/* kapanıştaki burkulmayı dağıt */const t=this.teg(I.b),a=[nx,ny,nz],b=[...this.N.subarray(I.b*3,I.b*3+3)],c=[t[1]*b[2]-t[2]*b[1],t[2]*b[0]-t[0]*b[2],t[0]*b[1]-t[1]*b[0]],A=Math.atan2(a[0]*c[0]+a[1]*c[1]+a[2]*c[2],a[0]*b[0]+a[1]*b[1]+a[2]*b[2]);for(let k=0;k<I.n;k++){const i=I.b+k,q=this.teg(i),n=this.N.subarray(i*3,i*3+3),w=-A*k/I.n,C=cos(w),S=sin(w),m=[q[1]*n[2]-q[2]*n[1],q[2]*n[0]-q[0]*n[2],q[0]*n[1]-q[1]*n[0]];for(let j=0;j<3;j++)n[j]=n[j]*C+m[j]*S}}}}
  teg(i){const x=this.x,I=this.ip[this.kim[i]],a=I.kapali?I.b+(i-I.b-1+I.n)%I.n:max(I.b,i-1),b=I.kapali?I.b+(i-I.b+1)%I.n:min(I.b+I.n-1,i+1);let p=a,q=b;if(this.on[i]<0)p=i;if(this.sn[i]<0)q=i;if(p===q){p=a;q=b}const dx=x[q*3]-x[p*3],dy=x[q*3+1]-x[p*3+1],dz=x[q*3+2]-x[p*3+2],l=hypot(dx,dy,dz)||1;return[dx/l,dy/l,dz/l]}
  dik(i,nx,ny,nz){const t=this.teg(i),k=nx*t[0]+ny*t[1]+nz*t[2];nx-=t[0]*k;ny-=t[1]*k;nz-=t[2]*k;let l=hypot(nx,ny,nz);if(l<1e-3){nx=t[1];ny=-t[0];nz=0;l=hypot(nx,ny)||1}nx/=l;ny/=l;nz/=l;this.N[i*3]=nx;this.N[i*3+1]=ny;this.N[i*3+2]=nz;return[nx,ny,nz]}
  cerceve(){for(let i=0;i<this.n;i++)this.dik(i,this.N[i*3],this.N[i*3+1],this.N[i*3+2])}
}
/* ---- çizim ---- */
const NIP=15,ORT=`
uniform highp sampler2D ya,yb,yc;uniform mat4 VP,LV;uniform vec3 goz,isik;uniform float sik,ku;uniform vec2 ipb;uniform float ipk;
float hh(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
int sar(int i){int n=int(ipb.y);if(ipk>.5){i=((i%n)+n)%n;}else i=clamp(i,0,n-1);return i+int(ipb.x);}
/* s: ip üstünde nokta sırası → yer, teğet, dikmeler, kesiğe uzaklık */
void mer(float s,out vec3 P,out vec3 T,out vec3 N,out vec3 B,out vec3 K){int i=int(floor(s));float f=s-float(i);
 vec4 a=texelFetch(ya,ivec2(sar(i-1),0),0),b=texelFetch(ya,ivec2(sar(i),0),0),c=texelFetch(ya,ivec2(sar(i+1),0),0),d=texelFetch(ya,ivec2(sar(i+2),0),0);
 vec4 kb=texelFetch(yc,ivec2(sar(i),0),0),kc=texelFetch(yc,ivec2(sar(i+1),0),0),ka=texelFetch(yc,ivec2(sar(i-1),0),0),kd=texelFetch(yc,ivec2(sar(i+2),0),0);
 bool kop=kb.x<0.&&kc.x>0.&&abs(kb.x)<.15;bool bit=kop&&kb.y>=1.;
 if(ka.x<0.&&kb.x>0.&&abs(ka.x)<.15&&ka.y>=1.)a=2.*b-c; if(kc.x<0.&&kd.x>0.&&abs(kc.x)<.15&&kc.y>=1.)d=2.*c-b;
 if(bit){if(f<.5){vec3 t=normalize(b.xyz-a.xyz);P=b.xyz+t*f*.2;T=t;}else{vec3 t=normalize(d.xyz-c.xyz);P=c.xyz-t*(1.-f)*.2;T=t;}}
 else{float f2=f*f,f3=f2*f;P=.5*(2.*b.xyz+(c.xyz-a.xyz)*f+(2.*a.xyz-5.*b.xyz+4.*c.xyz-d.xyz)*f2+(3.*b.xyz-a.xyz-3.*c.xyz+d.xyz)*f3);T=normalize((c.xyz-a.xyz)+(2.*a.xyz-5.*b.xyz+4.*c.xyz-d.xyz)*2.*f+(3.*b.xyz-a.xyz-3.*c.xyz+d.xyz)*3.*f2);}
 vec3 n0=texelFetch(yb,ivec2(sar(i),0),0).xyz,n1=texelFetch(yb,ivec2(sar(i+1),0),0).xyz;N=bit?(f<.5?n0:n1):mix(n0,n1,f);N=normalize(N-T*dot(N,T));B=cross(T,N);
 float dc=kop?mix(kb.x,kc.x,f):(f<.5?kb.x+sign(kb.x)*0.+f*.2:kc.x-(1.-f)*.2);if(abs(kb.x)>5.&&abs(kc.x)>5.)dc=9.;
 K=vec3(dc,f<.5?kb.y:kc.y,f<.5?kb.z:kc.z);}
vec3 lif(float s,float yn,out vec3 P,out vec3 T,out vec3 N,out vec3 B,out vec3 K,out float br){
 mer(s,P,T,N,B,K);float st=floor(yn/5.),j=mod(yn,5.),R=${YR.toFixed(3)};
 float w1=st*2.0944+s*.2*2.55,w2=j*1.2566-s*.2*5.6+st;
 vec3 e=cos(w1)*N+sin(w1)*B;vec3 e2=cos(w2)*N+sin(w2)*B;
 float vr=.9+.2*hh(vec2(yn,ipb.x+floor(s*.13)));
 vec3 of=e*R*.50+e2*R*.315*vr;br=0.;
 /* kopan lif: açılıp dağılır */
 float d=abs(K.x);if(d<2.){float th=.04+.92*hh(vec2(yn*1.7+K.z*3.1,K.z));br=smoothstep(th,th+.05,K.y);float sg=sign(K.x),u=smoothstep(.85,0.,d);
  float r1=hh(vec2(yn,K.z+.3)),r2=hh(vec2(yn+7.,K.z));
  vec3 disa=normalize(of+1e-4);float ac=br*u*u;
  of+=disa*ac*(.12+.26*r1)+ac*vec3(r2-.5,-.10-.32*r2,r1-.3)*.42+T*sg*br*u*(.05+.17*r1);
  of*=1.-.22*(1.-br)*smoothstep(.5,0.,d)*smoothstep(0.,.25,K.y);}
 return of;}
`;
const LV=ORT+`layout(location=0)in vec2 k;/* halka 0–1 sıra, açı */uniform float nh;out vec3 vP,vN,vT;out vec4 vK;out vec2 vS;out float vR;
void main(){float s=k.x,yn=float(gl_InstanceID);vec3 P,T,N,B,K;float br;vec3 of=lif(s,yn,P,T,N,B,K,br);vec3 P1,T1,N1,B1,K1;float b1;vec3 o1=lif(s+.12,yn,P1,T1,N1,B1,K1,b1);
 vec3 C=P+of,t=normalize(P1+o1-C);if(abs(K.x)<.14&&br>.5)t=T;float R=${YR.toFixed(3)};
 vec3 u=normalize(of-t*dot(of,t)+1e-5),w=cross(t,u);float r=R*.268*(1.-.62*br*smoothstep(.75,0.,abs(K.x)));if(abs(K.x)<.3&&br<.5)r*=1.-.45*smoothstep(0.,.5,K.y)*smoothstep(.3,0.,abs(K.x));
 vec3 n=cos(k.y)*u+sin(k.y)*w;vec3 X=C+n*r;vP=X;vN=n;vT=t;vK=vec4(K.x,br,yn,K.z);vS=vec2(s*.2,k.y);vR=length(X-P)/R;gl_Position=VP*vec4(X,1.);}`;
const KV=`layout(location=0)in vec3 k;layout(location=1)in vec3 n;layout(location=2)in vec3 t;layout(location=3)in vec3 uv;uniform mat4 VP,M;out vec3 vP,vN,vT;out vec3 vU;void main(){vec4 q=M*vec4(k,1.);vP=q.xyz;vN=mat3(M)*n;vT=mat3(M)*t;vU=uv;gl_Position=VP*q;}`;
const GO=`uniform highp sampler2DShadow go;uniform mat4 LV;uniform vec3 isik,goz;uniform vec2 ek;uniform float par;
float h3(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
float gol(vec3 P,vec3 N,float yay){vec4 l=LV*vec4(P+N*.035,1.);vec3 q=l.xyz*.5+.5;if(q.x<.002||q.x>.998||q.y<.002||q.y>.998)return 1.;float a=h3(gl_FragCoord.xy)*6.28,s=0.;for(int i=0;i<12;i++){float r=sqrt((float(i)+.5)/12.),w=float(i)*2.4+a;s+=texture(go,vec3(q.xy+vec2(cos(w),sin(w))*r*yay,q.z-.0011));}return s/12.;}
vec3 ton(vec3 c){c=max(c,0.);c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);return pow(c,vec3(1./2.2));}
const vec3 IS=vec3(3.35,2.95,2.45);vec3 gok(vec3 n){return mix(vec3(.30,.235,.245),vec3(.60,.58,.72),n.y*.5+.5)+vec3(.10,.085,.10)*max(n.z,0.);}
`;
const LF=GO+`in vec3 vP,vN,vT;in vec4 vK;in vec2 vS;in float vR;uniform highp sampler2D yd;uniform sampler2D ah;uniform vec3 ipb3;uniform vec3 renk;uniform vec3 me;out vec4 o;
float gu(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h3(i),h3(i+vec2(1,0)),f.x),mix(h3(i+vec2(0,1)),h3(i+1.),f.x),f.y);}
void main(){if(vK.y>.5){float g=.075+.11*h3(vec2(round(vK.z),round(vK.w)*2.+step(0.,vK.x)));if(abs(vK.x)<g)discard;}
 float a=vS.y/6.2832,s=vS.x;vec3 T=normalize(vT),N=normalize(vN),W=cross(T,N);
 /* lif telleri: ip boyunca ince çizgiler, hafif burulmuş */
 float yn=vK.z;vec2 q=vec2(a*13.+s*1.8+yn*7.,s*1.5+yn*3.);float f1=gu(q*vec2(1.,1.)),f2=gu(q*vec2(2.7,3.1)+9.),f3=gu(vec2(a*34.+s*4.4,s*3.2+yn));
 float e=.35,g1=(gu(q+vec2(e,0.))-f1)/e,g2=(gu(vec2((a*34.+s*4.4)+e,s*3.2+yn))-f3)/e;N=normalize(N+W*(-g1*.62-g2*.42));
 float lf=.5*f1+.25*f2+.25*f3;
 float br=gu(vec2(s*.55+yn*1.3,yn*3.7)),y2=h3(vec2(yn,ipb3.x+3.));
 vec3 al=mix(vec3(.205,.082,.034),vec3(.60,.335,.150),smoothstep(.15,.85,lf*.72+br*.34));al*=.80+.36*y2;al=mix(al,al*vec3(.72,.60,.55),smoothstep(.62,.9,gu(vec2(s*.23+ipb3.x,2.)))*.7);al=mix(al,vec3(.70,.47,.27),smoothstep(.60,.95,f3)*.5);al*=renk;
 float uc=vK.y*smoothstep(.30,.03,abs(vK.x));al=mix(al,vec3(.70,.46,.24),uc*.55);
 /* düğüm içi kararma */
 vec3 D=normalize(vP-me);float i=clamp(s/.2,0.,ipb3.y-1.)+ipb3.x;vec4 ao=texelFetch(yd,ivec2(int(i),0),0);vec3 on=ao.xyz;float kap=ao.w;
 float yo=dot(N,on);float A=clamp(1.-kap*(.55+.62*yo),.05,1.);A=mix(A,1.,uc*.15);float ic=mix(.16,1.,smoothstep(.55,1.18,vR));A*=ic;
 float G=gol(vP,N,.0042);vec3 L=isik,V=normalize(goz-vP),Hh=normalize(L+V);float nl=max(dot(N,L),0.),sr=max(dot(N,L)*.6+.4,0.)*.35;
 float th=dot(T,Hh),sp=pow(sqrt(max(0.,1.-th*th)),46.)*smoothstep(-.1,.5,dot(N,L));
 vec3 c=al*(IS*(nl*.92+sr*.35)*G*mix(ic,1.,.35)+gok(N)*A*1.02);
 c+=al*al*IS*.30*(1.-A)*G*nl;                        /* iplerin birbirine verdiği sıcak ışık */
 c+=vec3(1.,.86,.66)*sp*G*.20*A*(.4+lf);float kn=pow(1.-max(dot(N,V),0.),3.);c+=vec3(.62,.58,.74)*kn*.22*A;
 o=vec4(ton(c*par),1.);}`;
/* tüy gibi ince lifler */
const TV=ORT+`layout(location=0)in vec2 k;uniform vec2 kst;out vec3 vP,vN,vT;out float vG,vU,vX;void main(){float id=float(gl_InstanceID);float h0=hh(vec2(id,ipb.x+1.)),h2=hh(vec2(id*1.3,ipb.x+5.)),h4=hh(vec2(id*.7,ipb.x+9.)),h5=hh(vec2(id*2.1,ipb.x+2.));
 float s=kst.x>=0.?kst.x+.5+(h5>.5?1.:-1.)*(.12+h0*2.4):h0*(ipb.y-1.2),yn=floor(h2*15.);vec3 P,T,N,B,K;float br;vec3 of=lif(s,yn,P,T,N,B,K,br);vec3 u=normalize(of),w=cross(T,u);float yk=br*smoothstep(.55,.0,abs(K.x));
 float L=(.07+.24*h4*h4)*(1.+1.5*yk)*(kst.x>=0.?.4+yk:1.);float sg=yk>.01?sign(K.x)*-1.:(h5>.5?1.:-1.);vec3 d=normalize(T*sg*(1.1+yk)+u*(.25+.75*h5)+w*(h4-.5)*1.2);
 vec3 c=P+of+u*${(YR*.2).toFixed(3)};float t=k.x;vec3 q=c+d*L*t+(u*(h2-.35)+w*(h0-.5)*1.3)*L*t*t*.8+vec3(0.,-.16,0.)*L*t*t;vec3 td=normalize(d+(u*(h2-.35)+w*(h0-.5)*1.3)*t*1.6);
 vec3 V=normalize(goz-q);vec3 y=normalize(cross(td,V));float kl=(.0042+.0045*h5)*(1.-.75*t);q+=y*kl*k.y;vP=q;vT=td;vN=normalize(u+V*.4);vG=h4;vU=t;vX=step(1.,step(abs(K.x),.05)*br);gl_Position=VP*vec4(q,1.);}`;
const TF=GO+`in vec3 vP,vN,vT;in float vG,vU,vX;uniform vec3 renk;out vec4 o;void main(){if(vX>.5)discard;vec3 al=mix(vec3(.34,.17,.07),vec3(.66,.42,.21),vG)*renk;float G=gol(vP,vN,.003);vec3 V=normalize(goz-vP),Hh=normalize(isik+V);float th=dot(vT,Hh),df=sqrt(max(0.,1.-pow(dot(vT,isik),2.)));vec3 c=al*(IS*df*.62*G+gok(vN)*.75)+vec3(1.,.9,.7)*pow(sqrt(max(0.,1.-th*th)),60.)*.35*G;o=vec4(ton(c*par),1.);}`;
/* katı cisimler: 0 duvar, 1 ahşap, 2 tunç, 3 çelik */
const KF=GO+`float gu(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h3(i),h3(i+vec2(1,0)),f.x),mix(h3(i+vec2(0,1)),h3(i+1.),f.x),f.y);}in vec3 vP,vN,vT;in vec3 vU;uniform sampler2D ah,si;uniform int mat;uniform float dug,saf;uniform vec3 boya;out vec4 o;
void main(){vec3 N=normalize(vN),V=normalize(goz-vP),L=isik;vec3 c;
 if(mat==0){vec2 u=vP.xy*.105+vec2(.5,.52);vec3 a=texture(si,u).rgb;a=pow(a,vec3(2.2));float lu=dot(a,vec3(.33));a=mix(vec3(lu),a,1.4)*vec3(1.0,.90,1.17)*1.0;float G=gol(vP,vec3(0.,0.,1.),.016);float dr=length((vP.xy-vec2(-.6,.6))*vec2(.9,.62));
  float te=exp(-dot(vP.xy-vec2(.4,-.3),vP.xy-vec2(.4,-.3))*.075)*.30*dug;
  c=a*(IS*.62*mix(.13,1.,G)*(1.10-.034*dr)+vec3(.46,.42,.52)*(1.-te));}
 else if(mat==1){vec2 u=vU.xy;vec2 gx=dFdx(u)*vec2(1.,.5),gy=dFdy(u)*vec2(1.,.5);vec3 a=pow(textureGrad(ah,vec2(u.x,fract(u.y)*.496+.002),gx,gy).rgb,vec3(2.2)),nm=textureGrad(ah,vec2(u.x,fract(u.y)*.496+.502),gx,gy).rgb*2.-1.;vec3 T=normalize(vT-N*dot(vT,N)),B=cross(N,T);N=normalize(T*nm.y*1.25+B*nm.x*1.25+N*nm.z);
  a*=boya;float G=gol(vP,N,.006);float te=0.;vec2 yk=vec2(length(vP.xz),vP.y);if(vU.z>.5&&vU.z<1.5)te=dug*.93*smoothstep(2.55,1.55,abs(vP.y-.02));if(vU.z>1.5&&vU.z<2.5)te=dug*.8*exp(-pow(max(abs(vP.x)-1.2,0.)/.8,2.));if(vU.z>2.5)te=dug*.75*smoothstep(2.6,1.7,length(vP));
  float ku=mix(.55,1.,smoothstep(-.6,.5,nm.z+dot(a,vec3(1.))));vec3 Hh=normalize(L+V);
  c=a*(IS*max(dot(N,L),0.)*G+gok(N)*(1.-te)*ku)+vec3(1.,.9,.78)*pow(max(dot(N,Hh),0.),26.)*.10*G*(1.-te);c+=vec3(.6,.56,.72)*pow(1.-max(dot(N,V),0.),4.)*.12*(1.-te);}
 else if(mat==3){/* dövme çelik: ortası sırtlı, ağzı parlak, boyuna ince taş izleri, yer yer kararmış */
  float z=vU.y,az=abs(z),k=(1.-az)*vU.z,x=vU.x;vec3 T=normalize(vT),W=normalize(cross(T,N));
  float iz=gu(vec2(x*2.2,z*70.))*.5+gu(vec2(x*5.,z*170.+7.))*.5,le=gu(vec2(x*1.7,z*2.2+3.))*.6+gu(vec2(x*5.3,z*7.))*.4;
  float ag=smoothstep(.085,.07,k),sirt=smoothstep(.055,.0,az);N=normalize(N+W*((iz-.5)*.22+sign(z)*(ag*.55-.12+.20*az))+T*(le-.5)*.10);
  vec3 Rf=reflect(-V,N),Hh=normalize(L+V);float G=gol(vP,N,.004),th=dot(T,Hh);
  float gk=smoothstep(-.55,.95,Rf.y+.35*Rf.z),sp=pow(sqrt(max(0.,1.-th*th)),90.)*smoothstep(.72,1.,dot(N,Hh));
  vec3 F=mix(vec3(.40,.385,.40),vec3(.23,.19,.175),smoothstep(.52,.80,le)*.75*(1.-ag));F*=.72+.56*iz;
  vec3 e=mix(vec3(.10,.065,.075),vec3(.74,.66,.74),gk);e*=.55+.6*smoothstep(-2.6,2.2,-vP.x+vP.y);
  c=F*e*(.40+.60*G)*(1.4+ag*1.6)+F*IS*sp*G*1.1+vec3(.9,.85,.8)*sirt*.10*G;}
 else{const bool cel=false;vec3 Rf=reflect(-V,N);float G=gol(vP,N,.004);float cz=cel?h3(vec2(floor(vU.y*620.),floor(vU.x*3.)))*.10+h3(vec2(floor(vU.y*140.),1.))*.05:h3(floor(vU.xy*vec2(90.,40.)))*.12;
  float gk=smoothstep(-.35,.75,Rf.y+cz*2.2-.1),kt=smoothstep(.30,.9,dot(Rf,normalize(vec3(-.55,.5,.65))));
  vec3 F=cel?vec3(.66,.66,.72):vec3(.86,.55,.24);vec3 en1=mix(vec3(.07,.05,.055),vec3(.80,.76,.88),gk)+vec3(1.,.92,.8)*kt*2.6;
  c=F*en1*(cel?.88:.62)*(.45+.55*G)+F*IS*max(dot(N,L),0.)*G*.13;if(!cel){float pa=smoothstep(.45,.75,h3(floor(vU.xy*vec2(23.,9.)))*.4+.5*sin(vU.x*9.)*sin(vU.y*4.)+.3);c=mix(c,vec3(.12,.20,.15)*(IS*.5*G+.4),pa*.30);}}
 o=vec4(ton(c*par),1.);if(saf<1.)o*=saf;}`;
/* ---- dizeyler */
const car=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],bir=a=>{const n=hypot(...a);return a.map(v=>v/n)},dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const carp=(a,b)=>{const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+r]*b[c*4+k];o[c*4+r]=s}return o};
const bak=(e,m,u)=>{const f=bir([0,1,2].map(i=>m[i]-e[i])),s=bir(car(f,u)),t=car(s,f);return new Float32Array([s[0],t[0],-f[0],0,s[1],t[1],-f[1],0,s[2],t[2],-f[2],0,-dot(s,e),-dot(t,e),dot(f,e),1])};
const orto=(w,h,n,f)=>new Float32Array([1/w,0,0,0,0,1/h,0,0,0,0,-2/(f-n),0,0,0,-(f+n)/(f-n),1]);
const BIR=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);
/* döndürme yüzeyi: eksen boyunca halkalar. eks: 'y'|'x'|vektör */
function silindir(o,d,uz,yr,tur,uo,n=40,m=36,bas=0){const a=abs(d[1])<.9?[0,1,0]:[1,0,0],s=bir(car(d,a)),t=car(s,d),V=[],I=[];for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const u=i/n,w=u*2*PI,v=j/m,c=cos(w),q=sin(w),r=yr(v,w),e=1e-3,dr=(yr(min(1,v+e),w)-yr(max(0,v-e),w))/(2*e*uz),dw=(yr(v,w+.02)-yr(v,w-.02))/(.04*r);const R1=[0,1,2].map(k=>s[k]*c+t[k]*q),R2=[0,1,2].map(k=>-s[k]*q+t[k]*c),N=bir([0,1,2].map(k=>R1[k]-d[k]*dr-R2[k]*dw));V.push(...[0,1,2].map(k=>o[k]+d[k]*(bas+uz*v)+R1[k]*r),...N,...d,u*uo[0],(uz*v)*uo[1],tur)}
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a0=j*(n+1)+i,b=a0+n+1;I.push(a0,b,a0+1,a0+1,b,b+1)}return{V,I}}

class Dugum{
  constructor(cv){this.cv=cv;this.g=GL.ac(cv,{alpha:false,antialias:true,preserveDrawingBuffer:true});cv.addEventListener('webglcontextlost',e=>{e.preventDefault();this.hazir=false})}
  async yukle(){if(!this.g||this.hazir)return;const g=this.g,[ah,si]=await Promise.all(['ahsap','siva'].map(a=>GL.yuk('iskender/'+a+UZANTI_(a))));if(this.hazir)return;this.sim=new Sim();
    const bos='void main(){}',gf='in vec4 vK;in float vR;in vec3 vP,vN,vT;in vec2 vS;'+'float h3(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}void main(){if(vK.y>.5&&abs(vK.x)<.075+.11*h3(vec2(round(vK.z),round(vK.w)*2.+step(0.,vK.x))))discard;}';
    this.PL=GL.prog(g,LV,LF);this.PLg=GL.prog(g,LV,gf);this.PT=GL.prog(g,TV,TF);this.PK=GL.prog(g,KV,KF);this.PKg=GL.prog(g,KV,bos);
    for(const p of[this.PL,this.PT,this.PK])if(!g.getProgramParameter(p.p,g.LINK_STATUS))throw new Error('gölgelendirici');
    this.dA=GL.doku(g,ah,{mip:1,tekrar:1});this.dS=GL.doku(g,si,{mip:1,tekrar:1});
    /* ip halkaları: en uzun ip kadar */
    const S=this.sim,ag=(I,ADM,YH)=>{const n=Math.ceil((I.kapali?I.n:I.n-1)/ADM),V=new Float32Array((n+1)*YH*2),X=[];let k=0;for(let i=0;i<=n;i++)for(let j=0;j<YH;j++){V[k++]=(I.kapali?I.n:I.n-1)*i/n;V[k++]=j/YH*2*PI}for(let i=0;i<n;i++)for(let j=0;j<YH;j++){const a=i*YH+j,b=i*YH+(j+1)%YH;X.push(a,a+YH,b,b,a+YH,b+YH)}const va=g.createVertexArray();g.bindVertexArray(va);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,V,g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint32Array(X),g.STATIC_DRAW);return[va,X.length]};
    /* ince ağ, zorlanan telefon için seyrek ağ, gölge için en seyrek ağ */
    this.ipler=S.ip.map(I=>({I,ag:[ag(I,.40,5),ag(I,.55,4),ag(I,.75,3)]}));
    {const V=[];const m=5;for(let i=0;i<=m;i++)V.push(i/m,-1,i/m,1);this.tuy=g.createVertexArray();g.bindVertexArray(this.tuy);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array(V),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);this.tn=V.length/2}
    const F=(w)=>{const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA32F,w,1,0,g.RGBA,g.FLOAT,null);for(const p of[g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,p,g.NEAREST);for(const p of[g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,p,g.CLAMP_TO_EDGE);return t};
    this.dy=[0,1,2,3].map(()=>F(S.n));this.tp=[0,1,2,3].map(()=>new Float32Array(S.n*4));
    /* gölge haritası */
    const G=this.GB=(g.getParameter(g.MAX_TEXTURE_SIZE)>=4096)?1536:1024;this.dG=g.createTexture();g.bindTexture(g.TEXTURE_2D,this.dG);g.texImage2D(g.TEXTURE_2D,0,g.DEPTH_COMPONENT24,G,G,0,g.DEPTH_COMPONENT,g.UNSIGNED_INT,null);for(const p of[g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,p,g.LINEAR);for(const p of[g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,p,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_COMPARE_MODE,g.COMPARE_REF_TO_TEXTURE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_COMPARE_FUNC,g.LEQUAL);
    this.fG=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,this.fG);g.framebufferTexture2D(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.TEXTURE_2D,this.dG,0);g.drawBuffers([g.NONE]);g.readBuffer(g.NONE);g.bindFramebuffer(g.FRAMEBUFFER,null);
    /* katılar */
    const kt=(w,k)=>{const q=cos(k*w+.3);return 1-.045*(1-abs(q))},K=(q)=>{const va=g.createVertexArray();g.bindVertexArray(va);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array(q.V),g.STATIC_DRAW);[[0,3,0],[1,3,12],[2,3,24],[3,3,36]].forEach(([i,n,o])=>{g.enableVertexAttribArray(i);g.vertexAttribPointer(i,n,g.FLOAT,false,48,o)});g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint32Array(q.I),g.STATIC_DRAW);return{va,n:q.I.length}};
    const dal1=(v,f)=>.022*sin(v*23+f)+.016*sin(v*51+f*2);
    this.kDirek=K(silindir([0,-9,0],[0,1,0],11.55,(v,w)=>{const u=(1-v)*11.55;const uc=u<.34?sqrt(max(0,1-Math.pow(1-u/.34,2)))*.30+.70:1;return(v>=1?.001:DIREK*uc*kt(w,4)*(1+dal1(v,w)))},1,[2.1,.17],56,90));
    this.kBoy=K(silindir([-9,.05,BZ],[1,0,0],18,(v,w)=>.80*kt(w,3)*(1+dal1(v*1.7,w+2)),2,[1.8,.15],48,90));
    this.kPim=K(silindir(PIM.o,PIM.d,3.72,(v,w)=>.165*(1+.02*sin(w*5+v*9)),3,[.5,.22],24,24,-.7));
    const bs=(v)=>v<.08?.17+.35*v/.08*.9:v>.9?.34*sqrt(max(0,1-Math.pow((v-.9)/.1,2)))+.001:.30+.045*cos((v-.5)*8);this.kBas=K(silindir(PIM.o,PIM.d,.46,(v,w)=>bs(v),4,[3,2],36,30,3.0));
    this.kHal=K(silindir(PIM.o,PIM.d,.13,(v,w)=>.165+.062*sqrt(max(0,1-Math.pow(v*2-1,2)))+.001,4,[3,2],30,10,2.66));
    this.kDuv=K({V:[[-16,-16],[16,-16],[-16,16],[16,16]].flatMap(([x,y])=>[x,y,-4.1,0,0,1,1,0,0,0,0,0]),I:[0,1,2,2,1,3]});
    /* kılıç: yaprak biçimli, ortası sırtlı. x boyunca, ucu solda */
    {const V=[],I=[],n=60,LZ=7.6,en=u=>{const t=u*LZ;return u<.13?.40*Math.pow(u/.13,.72):.40+.085*sin((u-.13)*3.3)-(u>.6?.10*(u-.6):0)};for(const y of[1,-1]){for(let i=0;i<=n;i++){const u=i/n,x=-u*LZ,w=en(u)+.002,k=.085*min(1,u*7+.15);const nr=(sg)=>bir([0,y*w,sg*k]);const b=V.length/12;for(const[z,h,sg]of[[-w,0,-1],[0,k,-1],[0,k,1],[w,0,1]])V.push(x,h*y,z,...nr(sg),1,0,0,u*LZ,z/w,w)}const b=(y>0?0:(n+1)*4);for(let i=0;i<n;i++)for(const j of[0,2]){const a=b+i*4+j;I.push(a,a+4,a+1,a+1,a+4,a+5)}}this.kKil=K({V,I})}
    this.isik=bir([-.52,.66,.62]);this.LV=carp(orto(6.7,5.5,2,24),bak(this.isik.map(v=>v*12),[0,0,-.6],[0,1,0]));
    this.kilic=null;this.don=[0,0];this.golge();this.hazir=true;this.esit(true)}
  /* çevredeki ipler ve direk ne kadar kapatıyor: yönlü */
  golge(){const S=this.sim,x=S.x,T=this.tp[3],n=S.n,M=new Map(),h=.62,an=(a,b,c)=>(a+64)*16641+(b+64)*129+c+64;for(let i=0;i<n;i+=1){const a=an(floor(x[i*3]/h),floor(x[i*3+1]/h),floor(x[i*3+2]/h));const q=M.get(a);q?q.push(i):M.set(a,[i])}
    for(let i=0;i<n;i++){let ax=0,ay=0,az=0,tp=0;const X=x[i*3],Y=x[i*3+1],Z=x[i*3+2],cx=floor(X/h),cy=floor(Y/h),cz=floor(Z/h);for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(let c=-1;c<2;c++){const q=M.get(an(cx+a,cy+b,cz+c));if(q)for(const j of q){if(abs(j-i)<4&&S.kim[i]===S.kim[j])continue;const dx=x[j*3]-X,dy=x[j*3+1]-Y,dz=x[j*3+2]-Z,d2=dx*dx+dy*dy+dz*dz;if(d2>.42)continue;const w=.055/(d2+.05)*(1-d2/.42);tp+=w;const l=w/sqrt(d2+1e-5);ax+=dx*l;ay+=dy*l;az+=dz*l}}
      const l=hypot(X,Z);if(l<2.6&&Y<2.6){const w=.9*exp(-(l-DIREK-YR)*1.3);tp+=w;ax-=X/l*w;az-=Z/l*w}
      const m=hypot(ax,ay,az)+1e-5,k=1-exp(-tp*.62);T[i*4]=ax/m;T[i*4+1]=ay/m;T[i*4+2]=az/m;T[i*4+3]=k*min(1,.45+m/tp*.75)}}
  esit(ao){this.gd=1;const S=this.sim,g=this.g,[A,B,C,D]=this.tp;for(let i=0;i<S.n;i++){A[i*4]=S.x[i*3];A[i*4+1]=S.x[i*3+1];A[i*4+2]=S.x[i*3+2];B[i*4]=S.N[i*3];B[i*4+1]=S.N[i*3+1];B[i*4+2]=S.N[i*3+2];C[i*4]=S.dc[i];C[i*4+1]=S.pr[i];C[i*4+2]=S.ci[i]}if(ao)this.golge();
    g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,false);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);this.dy.forEach((t,i)=>{if(i===3&&!ao)return;g.bindTexture(g.TEXTURE_2D,t);g.texSubImage2D(g.TEXTURE_2D,0,0,0,S.n,1,g.RGBA,g.FLOAT,this.tp[i])})}
  kam(){const W=this.cv.width,H1=this.cv.height,as=W/H1,oz=this.oz||1; /* düğüm genişliği ekran enine göre */
    const yan=3.05,z=11.5,f=z/(yan/oz),[a,b]=this.don,e=[z*sin(a)*cos(b),z*sin(b),z*cos(a)*cos(b)];this.gz=e;const n=2,F=40,kay=this.kay||0;const P=new Float32Array([f,0,0,0,0,f*as,0,0,0,kay,-(F+n)/(F-n),-1,0,0,-2*F*n/(F-n),0]);return this.VP=carp(P,bak(e,[0,0,0],[0,1,0]))}
  ekran(p){const m=this.VP,w=m[3]*p[0]+m[7]*p[1]+m[11]*p[2]+m[15];return[(m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12])/w*.5+.5,.5-(m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13])/w*.5,w]}
  /* kılıcın yeri: q 0→1 giriş */
  kilicKoy(q,y0,eg,yon){const X=bir([yon<0?-1:1,(yon<0?-1:1)*eg,0]),Z0=bir([0,-.50,.86]),Y=bir(car(Z0,X)),Z=car(X,Y),k=(1-q),u=2.75-k*(6.5+k*5),z=DIREK+.36+k*1.6,x=X[0]*u;this.kilic=new Float32Array([...X,0,...Y,0,...Z,0,x,y0+eg*x+.16+k*.3,z,1])}
  ciz(){if(!this.hazir)return;const g=this.g,S=this.sim,VP=this.kam();
    const bag=(P,i,t,ad,tip=g.TEXTURE_2D)=>{if(P.u[ad]){g.activeTexture(g.TEXTURE0+i);g.bindTexture(tip,t);g.uniform1i(P.u[ad],i)}};
    const ort=(P,V)=>{g.useProgram(P.p);const u=P.u;u.VP&&g.uniformMatrix4fv(u.VP,false,V);u.LV&&g.uniformMatrix4fv(u.LV,false,this.LV);u.isik&&g.uniform3f(u.isik,...this.isik);u.goz&&g.uniform3f(u.goz,...this.gz);u.par&&g.uniform1f(u.par,this.par||.60);bag(P,0,this.dy[0],'ya');bag(P,1,this.dy[1],'yb');bag(P,2,this.dy[2],'yc');bag(P,3,this.dy[3],'yd');this.gc||bag(P,4,this.dG,'go');bag(P,5,this.dA,'ah');bag(P,6,this.dS,'si')};
    const pt=[1,0,0,0,0,1,0,0,0,0,1,0,...PIM.d.map(v=>v*S.pimd),1],by=[1,0,0,0,0,1,0,0,0,0,1,0,0,-(this.boyd||0),0,1],dk=[1,0,0,0,0,1,0,0,0,0,1,0,0,-(S.dy||0),0,1];pt[13]-=this.pimy||0;
    const kati=(P,gl)=>{const u=P.u,q=(k,mat,M,b)=>{if(u.mat){g.uniform1i(u.mat,mat);b&&g.uniform3f(u.boya,...b)}g.uniformMatrix4fv(u.M,false,M);g.bindVertexArray(k.va);g.drawElements(g.TRIANGLES,k.n,g.UNSIGNED_INT,0)};if(u.dug)g.uniform1f(u.dug,this.dug??1);if(u.saf)g.uniform1f(u.saf,1);
      if(!gl)q(this.kDuv,0,BIR);q(this.kBoy,1,by,[1.15,.92,.76]);q(this.kDirek,1,dk,[1.62,1.22,.94]);if(S.pimd<9){q(this.kPim,1,pt,[2.3,1.55,1.02]);q(this.kBas,2,pt);q(this.kHal,2,pt)}if(this.kilic)q(this.kKil,3,this.kilic)};
    const ipler=(P,sv)=>{const u=P.u;for(const k of this.ipler){g.uniform2f(u.ipb,k.I.b,k.I.n);g.uniform1f(u.ipk,k.I.kapali?1:0);u.ipb3&&g.uniform3f(u.ipb3,k.I.b,k.I.n,0);u.renk&&g.uniform3f(u.renk,...(k.I.sabit?[.80,.74,.72]:S.kim[k.I.b]===1?[.86,.80,.76]:[1,1,1]));g.bindVertexArray(k.ag[sv][0]);g.drawElementsInstanced(g.TRIANGLES,k.ag[sv][1],g.UNSIGNED_INT,0,NIP)}};
    g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL);g.disable(g.BLEND);g.disable(g.CULL_FACE);
    if(this.gd){this.gd=0;this.gc=1;g.bindFramebuffer(g.FRAMEBUFFER,this.fG);g.viewport(0,0,this.GB,this.GB);g.clear(g.DEPTH_BUFFER_BIT);g.activeTexture(g.TEXTURE4);g.bindTexture(g.TEXTURE_2D,null);g.disable(g.CULL_FACE);g.enable(g.POLYGON_OFFSET_FILL);g.polygonOffset(1.5,2);
    ort(this.PKg,this.LV);kati(this.PKg,1);ort(this.PLg,this.LV);ipler(this.PLg,2);g.disable(g.POLYGON_OFFSET_FILL)}
    this.gc=0;g.bindFramebuffer(g.FRAMEBUFFER,null);g.viewport(0,0,this.cv.width,this.cv.height);g.clear(g.DEPTH_BUFFER_BIT);
    ort(this.PK,VP);kati(this.PK);ort(this.PL,VP);this.PL.u.me&&g.uniform3f(this.PL.u.me,0,0,0);ipler(this.PL,this.kaba?1:0);
    ort(this.PT,VP);for(const k of this.ipler){const u=this.PT.u;g.uniform2f(u.ipb,k.I.b,k.I.n);g.uniform1f(u.ipk,k.I.kapali?1:0);u.renk&&g.uniform3f(u.renk,1,1,1);g.bindVertexArray(this.tuy);g.uniform2f(u.kst,-1,0);g.drawArraysInstanced(g.TRIANGLE_STRIP,0,this.tn,Math.round(k.I.n*(this.tuyn||7)));for(const c of S.kes)if(c.p>.05&&c.i>=k.I.b&&c.i<k.I.b+k.I.n){g.uniform2f(u.kst,c.i-k.I.b,0);g.drawArraysInstanced(g.TRIANGLE_STRIP,0,this.tn,Math.round(150*c.p))}}
    g.bindVertexArray(null);}
}
Object.assign(Dugum,{Sim,PIM,YR});return Dugum})();
