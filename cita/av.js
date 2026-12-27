/* Çita kartı: termal kamerada av. Gövdeler yüklenirken koddan örülür (yumuşak birleşen kapsüller), kemiklerle dörtnala koşar. */
'use strict';
/* iskelet: x ileri, y yukarı, z yana. Bacak: [kalça,diz,bilek,pati,uç] */
const TUR={
  cita:{olc:1,ince:.74,
    kok:[-.40,.70],orta:[-.02,.715],gog:[.34,.69],boyun:[.50,.76],bas:[.68,.845],burun:[.815,.80],
    arka:[[-.42,.62],[-.30,.40],[-.50,.215],[-.43,.035],[-.35,.022]],on:[[.36,.60],[.25,.40],[.315,.17],[.33,.035],[.41,.022]],zA:.085,zO:.075,
    kuy:[[-.52,.735],[-.72,.66],[-.92,.56],[-1.12,.50],[-1.29,.52]],kr:[.034,.028,.027,.029,.024],
    gov:[[0,-.42,.69,.118,-.30,.665,.112],[0,-.30,.665,.110,-.02,.655,.112],[1,-.02,.655,.112,.20,.625,.150],[2,.20,.625,.150,.37,.625,.142],[2,.30,.72,.095,.46,.735,.082],[3,.44,.735,.082,.62,.825,.060]],
    kaf:[[4,.655,.845,.072,.715,.835,.058],[4,.715,.82,.050,.795,.795,.033]],kul:[[4,.625,.905,.024,.605,.935,.014,.048]],
    rb:[.088,.046,.027,.027,.026,.022],rf:[.074,.040,.026,.026,.027,.022]},
  ceylan:{olc:1,ince:.70,
    kok:[-.28,.60],orta:[-.02,.60],gog:[.24,.58],boyun:[.33,.64],bas:[.47,.89],burun:[.62,.82],
    arka:[[-.30,.54],[-.20,.38],[-.37,.23],[-.31,.03],[-.27,.02]],on:[[.25,.50],[.19,.36],[.23,.19],[.235,.03],[.27,.02]],zA:.065,zO:.055,
    kuy:[[-.385,.63],[-.43,.60],[-.46,.55],[-.475,.50],[-.48,.47]],kr:[.018,.018,.02,.018,.012],
    gov:[[0,-.30,.585,.100,-.18,.57,.098],[0,-.18,.57,.098,-.02,.555,.106],[1,-.02,.555,.106,.14,.54,.116],[2,.14,.54,.116,.26,.55,.104],[2,.22,.59,.080,.33,.66,.062],[3,.31,.65,.062,.455,.87,.040]],
    kaf:[[4,.455,.89,.048,.51,.875,.041],[4,.51,.87,.038,.61,.822,.021]],kul:[[4,.425,.93,.014,.385,.975,.018,.055]],
    boynuz:[[4,.475,.93,.013,.455,1.05,.012,.022,.032],[4,.455,1.05,.012,.43,1.16,.009,.032,.046],[4,.43,1.16,.009,.45,1.25,.005,.046,.052]],
    rb:[.072,.032,.016,.014,.014,.012],rf:[.052,.027,.015,.013,.014,.012]}
};
/* kemikler: 0 kalça 1 orta 2 göğüs 3 boyun 4 baş 5-8 kuyruk | arka sol 9-12, arka sağ 13-16, ön sol 17-20, ön sağ 21-24 */
function gövde(T){
  const p=[],kap=(b,ax,ay,az,ar,bx,by,bz,br,k=.05,y=1)=>p.push({b,a:[ax,ay,az],d:[bx-ax,by-ay,bz-az],ar,br,k,y});
  for(const[b,ax,ay,ar,bx,by,br]of T.gov)kap(b,ax,ay,0,ar,bx,by,0,br,.06,T.ince);
  for(const[b,ax,ay,ar,bx,by,br]of T.kaf)kap(b,ax,ay,0,ar,bx,by,0,br,.03,.86);
  for(const s of[1,-1]){for(const[b,ax,ay,ar,bx,by,br,z]of T.kul)kap(b,ax,ay,s*z,ar,bx,by,s*(z+.022),br,.012);
    for(const[b,ax,ay,ar,bx,by,br,z,z2]of T.boynuz||[])kap(b,ax,ay,s*z,ar,bx,by,s*z2,br,.006)}
  for(let i=0;i<4;i++)kap(5+i,T.kuy[i][0],T.kuy[i][1],0,T.kr[i],T.kuy[i+1][0],T.kuy[i+1][1],0,T.kr[i+1],.03);
  [[T.arka,9,1,T.zA,T.rb],[T.arka,13,-1,T.zA,T.rb],[T.on,17,1,T.zO,T.rf],[T.on,21,-1,T.zO,T.rf]].forEach(([J,b,s,z,r])=>{for(let i=0;i<4;i++)kap(b+i,J[i][0],J[i][1],s*(z*(i?1.05:.82)),r[i]*(i?1:1),J[i+1][0],J[i+1][1],s*z*1.05,r[i+1],i?.02:.045)});
  const uz=(q,x,y,z)=>{let X=x-q.a[0],Y=y-q.a[1],Z=(z-q.a[2])/q.y,dz=q.d[2]/q.y;const l=q.d[0]*q.d[0]+q.d[1]*q.d[1]+dz*dz,h=kis((X*q.d[0]+Y*q.d[1]+Z*dz)/l);X-=q.d[0]*h;Y-=q.d[1]*h;Z-=dz*h;return(Math.sqrt(X*X+Y*Y+Z*Z)-(q.ar+(q.br-q.ar)*h))*(q.y<1?.86:1)};
  const f=(x,y,z)=>{let d=9;for(const q of p){const e=uz(q,x,y,z);if(e>d+.12&&d<9)continue;const k=q.k,h=Math.max(k-Math.abs(d-e),0)/k;d=Math.min(d,e)-h*h*k*.25}return d};
  /* yüzey ağı (surface nets) */
  const ks=T.boynuz?.0135:.015,x0=Math.min(T.kuy[4][0],-.6)-.06,x1=.90,y0=-.03,y1=T.boynuz?1.30:1.02,z0=-.25,z1=.25,nx=Math.ceil((x1-x0)/ks)+1,ny=Math.ceil((y1-y0)/ks)+1,nz=Math.ceil((z1-z0)/ks)+1,D=new Float32Array(nx*ny*nz).fill(1),I=(i,j,k)=>i+nx*(j+ny*k);
  /* kaba tarama, sonra yalnız yüzey çevresi */
  const B=4;for(let k=0;k<nz;k+=B)for(let j=0;j<ny;j+=B)for(let i=0;i<nx;i+=B){const m=f(x0+(i+B/2)*ks,y0+(j+B/2)*ks,z0+(k+B/2)*ks);if(m>ks*B*1.5)continue;for(let c=k;c<Math.min(nz,k+B);c++)for(let b=j;b<Math.min(ny,j+B);b++)for(let a=i;a<Math.min(nx,i+B);a++)D[I(a,b,c)]=m<-ks*B*1.5?-1:f(x0+a*ks,y0+b*ks,z0+c*ks)}
  const V=[],yer=new Int32Array(nx*ny*nz).fill(-1),K=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]],e=[];
  for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){let s=0;for(let c=0;c<8;c++){e[c]=D[I(i+(c&1),j+(c>>1&1),k+(c>>2))];if(e[c]<0)s|=1<<c}if(!s||s===255)continue;let x=0,y=0,z=0,n=0;for(const[a,b]of K)if((s>>a&1)!==(s>>b&1)){const t=e[a]/(e[a]-e[b]);x+=lerp(a&1,b&1,t);y+=lerp(a>>1&1,b>>1&1,t);z+=lerp(a>>2,b>>2,t);n++}yer[I(i,j,k)]=V.length/3;V.push(x0+(i+x/n)*ks,y0+(j+y/n)*ks,z0+(k+z/n)*ks)}
  const U=[];const d4=(a,b,c,d,t)=>t?U.push(a,b,c,a,c,d):U.push(a,c,b,a,d,c);
  for(let k=1;k<nz-1;k++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const a=D[I(i,j,k)]<0;if(a!==D[I(i+1,j,k)]<0)d4(yer[I(i,j-1,k-1)],yer[I(i,j,k-1)],yer[I(i,j,k)],yer[I(i,j-1,k)],a);if(a!==D[I(i,j+1,k)]<0)d4(yer[I(i-1,j,k-1)],yer[I(i-1,j,k)],yer[I(i,j,k)],yer[I(i,j,k-1)],a);if(a!==D[I(i,j,k+1)]<0)d4(yer[I(i-1,j-1,k)],yer[I(i,j-1,k)],yer[I(i,j,k)],yer[I(i-1,j,k)],a)}
  const n=V.length/3,veri=new Float32Array(n*14);
  for(let i=0;i<n;i++){const x=V[i*3],y=V[i*3+1],z=V[i*3+2],h=.004;let a=f(x+h,y,z)-f(x-h,y,z),b=f(x,y+h,z)-f(x,y-h,z),c=f(x,y,z+h)-f(x,y,z-h);const l=Math.hypot(a,b,c)||1;
    const w=new Map;for(const q of p){const d=Math.max(0,uz(q,x,y,z));const g=Math.exp(-d*(q.b>8?52:34));w.set(q.b,Math.max(w.get(q.b)||0,g))}
    const s=[...w].sort((u,v)=>v[1]-u[1]).slice(0,4);while(s.length<4)s.push([0,0]);const t=s.reduce((u,v)=>u+v[1],0)||1;
    veri.set([x,y,z,a/l,b/l,c/l,s[0][0],s[1][0],s[2][0],s[3][0],s[0][1]/t,s[1][1]/t,s[2][1]/t,s[3][1]/t],i*14)}
  return{veri,sira:new Uint32Array(U)};
}
/* poz: her kemik için 3x4 dönüşüm. g: 0 duruş, 1 dörtnal; f: evre; kv: dönüş; ot: otlama; yer: konum */
function poz(T,o){
  const M=new Float32Array(25*12),{x,z,a,f,g,kv=0,ot=0,yat=0,zip=0}=o,ca=Math.cos(a),sa=Math.sin(a);
  /* düzlem içinde zincir: [açı, eklem (yeni), eklem (duruş)] */
  const bk=[],kur=(i,ac,yeni,eski,yw=0)=>{bk[i]={ac,y:yeni,e:eski,yw}};
  const git=(i,p)=>{const b=bk[i],c=Math.cos(b.ac),s=Math.sin(b.ac),X=p[0]-b.e[0],Y=p[1]-b.e[1];return[b.y[0]+X*c-Y*s,b.y[1]+X*s+Y*c]};
  const es=Math.sin(f),ec=Math.cos(f),cita=T===TUR.cita,ge=cita?1:.62;
  const bel=g*ge*(.30*ec),yuk=g*(.055*Math.sin(f*2+.6)+.02)+zip*.5-yat*.30;
  const o0=[T.orta[0],T.orta[1]+yuk];
  kur(1,g*.05*es,o0,T.orta);
  kur(0,bk[1].ac+bel,o0,T.orta);kur(2,bk[1].ac-bel*.85-ot*.10,o0,T.orta);
  const n=git(2,T.boyun);kur(3,(cita?-.42*g:-.50*g)+bel*.35-ot*1.75-yat*.2+(1-g)*(cita?0:.06),n,T.boyun);
  const h=git(3,T.bas);kur(4,-g*.02+(cita?.05*g:.04*g)-ot*1.0+bk[3].ac*.25,h,T.bas);
  let k=git(0,T.kuy[0]),ka=bk[0].ac*.6+g*(cita?-.34:-.9);for(let i=0;i<4;i++){kur(5+i,ka+Math.sin(f-i*.7)*.12*g*(i+1),k,T.kuy[i],kv*(.16+.20*i));k=git(5+i,T.kuy[i+1]);ka+=g*(cita?-.02:-.1)+(1-g)*(cita?.02:0)}
  const bacak=(b,J,gv,fi,on)=>{const c=Math.cos(fi),s=-Math.sin(fi),don=Math.max(0,s),bas=Math.max(0,-s);
    const u=on?g*(.95*c+.05):g*(.98*c+.10),r=on?1:-1;
    kur(b,u*(cita?1:.92)+(1-g)*bk[gv].ac+bk[gv].ac*.4*g-yat*(on?.7:-.7),git(gv,J[0]),J[0]);
    const d1=on?g*(-1.35*don+.10*bas+.12):g*(-1.05*don*1.0+.22-.10*c);
    kur(b+1,bk[b].ac+d1+yat*(on?1.3:-1.5),git(b,J[1]),J[1]);
    const d2=on?g*(-.95*don-.10*bas):g*(.95*don-.35*Math.max(0,-c)+.10);
    kur(b+2,bk[b+1].ac+d2-yat*(on?.6:-.8),git(b+1,J[2]),J[2]);
    kur(b+3,lerp(bk[b+2].ac*.4,-.5*Math.max(0,-c)+.35*Math.max(0,c),g),git(b+2,J[3]),J[3])};
  bacak(9,T.arka,0,f,0);bacak(13,T.arka,0,f-.42,0);bacak(17,T.on,2,f+2.75,1);bacak(21,T.on,2,f+2.75-.62,1);
  /* yerde tut */
  let en=9;for(const b of[12,16,20,24])en=Math.min(en,git(b,(b<17?T.arka:T.on)[4])[1]);const kal=g>.02?Math.max(0,.02-en):.02-en-0;
  const egil=-kv*.42*g,ce=Math.cos(egil),se=Math.sin(egil);
  for(let i=0;i<25;i++){const b=bk[i],c=Math.cos(b.ac),s=Math.sin(b.ac),yc=Math.cos(b.yw),ys=Math.sin(b.yw);
    /* yerel: p = y + Ryw*Rz(ac)*(q-e) */
    const L=[[yc*c,-yc*s,ys],[s,c,0],[-ys*c,ys*s,yc]],tx=b.y[0],ty=b.y[1]+kal+(zip>0?0:0),to=[tx-(L[0][0]*b.e[0]+L[0][1]*b.e[1]),ty-(L[1][0]*b.e[0]+L[1][1]*b.e[1]),-(L[2][0]*b.e[0]+L[2][1]*b.e[1])];
    /* yatış (x ekseni), sonra yön: ileri = (sin a, cos a) */
    const N=L.concat([to]);/* satır satır */
    const sat=(v)=>{const X=v[0],Y=v[1]*ce-v[2]*se,Z=v[1]*se+v[2]*ce;return[X*sa+Z*ca,Y,X*ca-Z*sa]};
    const c0=sat([L[0][0],L[1][0],L[2][0]]),c1=sat([L[0][1],L[1][1],L[2][1]]),c2=sat([L[0][2],L[1][2],L[2][2]]),t=sat(to);
    M.set([c0[0],c1[0],c2[0],t[0]+x,c0[1],c1[1],c2[1],t[1],c0[2],c1[2],c2[2],t[2]+z],i*12)}
  return M;
}
const RENK=`vec3 isi(float h){h=clamp(h,0.,1.);vec3 a=vec3(.012,.020,.045),b=vec3(.05,.15,.26),c=vec3(.46,.045,.20),d=vec3(.93,.23,.06),e=vec3(1.,.70,.12),f=vec3(1.,.97,.86);
 return h<.22?mix(a,b,h/.22):h<.44?mix(b,c,(h-.22)/.22):h<.64?mix(c,d,(h-.44)/.20):h<.84?mix(d,e,(h-.64)/.20):mix(e,f,(h-.84)/.16);}
 float ka(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 float gu(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(ka(i),ka(i+vec2(1,0)),f.x),mix(ka(i+vec2(0,1)),ka(i+vec2(1,1)),f.x),f.y);}
`;
const UFUK=.17;
class Av{
  constructor(c){this.c=c;const g=this.g=GL.ac(c,{alpha:false,antialias:true});if(!g)return;this.kur()}
  kur(){const g=this.g;
    this.hy=GL.prog(g,`layout(location=0) in vec3 p;layout(location=1) in vec3 n;layout(location=2) in vec4 b;layout(location=3) in vec4 w;uniform mat4 P;uniform vec4 K[75];out vec3 r,N,W;
     void main(){vec4 a=vec4(0),c=vec4(0),d=vec4(0);for(int i=0;i<4;i++){int k=int(b[i])*3;a+=K[k]*w[i];c+=K[k+1]*w[i];d+=K[k+2]*w[i];}vec4 q=vec4(p,1);W=vec3(dot(a,q),dot(c,q),dot(d,q));N=vec3(dot(a.xyz,n),dot(c.xyz,n),dot(d.xyz,n));r=p;gl_Position=P*vec4(W,1);}`,
     RENK+`in vec3 r,N,W;uniform vec3 C;uniform float isi_,tur,sis;out vec4 o;
     float benek(vec2 q){vec2 i=floor(q),f=fract(q);float m=9.,s=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),k=i+g;vec2 c=g+.5+.34*(vec2(ka(k),ka(k+7.3))*2.-1.)-f;float d=length(c)/(.75+.5*ka(k+3.1));m=min(m,d);}return smoothstep(.40,.27,m);}
     void main(){vec3 n=normalize(N),v=normalize(C-W);float ndv=max(dot(n,v),0.);float h;
      float gun=.5+.5*dot(n,normalize(vec3(.45,.75,-.35)));
      if(tur<.5){float g=.62+.10*isi_;g+=.10*exp(-dot(r.xy-vec2(.32,.62),r.xy-vec2(.32,.62))*22.)+.10*exp(-dot(r.xy-vec2(-.36,.58),r.xy-vec2(-.36,.58))*24.);
        g-=.20*smoothstep(.34,.02,r.y)*(1.-isi_*.5);g-=.24*smoothstep(-.55,-1.0,r.x);
        float s=0.;vec2 yz=vec2(atan(r.z*1.25,r.y-.60)*.155,0.);vec2 q=r.x<-.52?vec2(9.):abs(n.y)>5.?r.xz:vec2(r.x,r.y<.46?r.y:.60+yz.x*.9);
        s=benek(vec2(r.x,r.y<.44?r.y+r.z*.4:yz.x+.5)*vec2(24.,24.))*smoothstep(-.60,-.50,r.x)*(1.-smoothstep(.56,.66,r.x));
        float hal=smoothstep(.45,.62,sin(r.x*46.))*smoothstep(-.80,-.88,r.x);s=max(s,hal);
        float yz2=smoothstep(.60,.66,r.x);vec2 go=vec2(r.x-.735,r.y-.838);float goz=exp(-dot(go,go)*3800.);float cz=smoothstep(.010,.003,abs(r.x-.745-(.835-r.y)*.55))*smoothstep(.77,.79,r.y)*smoothstep(.845,.83,r.y);
        g+=.16*goz;s=max(s*(1.-yz2),cz*.9);g-=.10*smoothstep(.80,.82,r.x);
        h=g-s*.15+.07*(gun-.5)+isi_*.13;h-=.34*pow(1.-ndv,2.6);}
      else{float g=.72;g+=.10*exp(-dot(r.xy-vec2(.2,.54),r.xy-vec2(.2,.54))*30.);g-=.22*smoothstep(.30,.02,r.y);float k=smoothstep(.93,.96,r.y)*smoothstep(.38,.42,r.x);g=mix(g,.40+.05*sin(r.y*170.),k*smoothstep(.93,.97,r.y));
        float by=smoothstep(.022,.012,abs(r.y-.545-.10*(r.x+.05)-.012))*smoothstep(-.24,-.18,r.x)*smoothstep(.22,.16,r.x)*step(.05,abs(r.z));g+=by*.20;float ky=smoothstep(-.40,-.43,r.x);g=mix(g,.36,ky);float kc=smoothstep(-.30,-.37,r.x)*(1.-ky);g-=.10*kc;
        h=g+.08*(gun-.5)-.34*pow(1.-ndv,2.4);}
      float u=length(C-W);h=mix(h,${UFUK},1.-exp(-u*sis*(tur<.5?1.:.35)));h+=(ka(gl_FragCoord.xy)-.5)*.018;o=vec4(isi(h),1);}`);
    this.yr=GL.prog(g,`out vec2 v;uniform mat4 T;uniform vec3 C;out vec3 d;void main(){v=vec2((gl_VertexID<<1)&2,gl_VertexID&2);vec2 q=v*2.-1.;vec4 a=T*vec4(q,1,1);d=a.xyz/a.w-C;gl_Position=vec4(q,.99999,1);}`,
     RENK+`in vec2 v;in vec3 d;uniform vec3 C,G;uniform float t,sis;uniform vec4 G2;out vec4 o;
     void main(){vec3 r=normalize(d);float h;if(r.y<-.0005){float u=C.y/-r.y;vec2 p=C.xz+r.xz*u;float az=exp(-u*.05);float n=gu(p*.35)*.5+gu(p*1.3)*.28*exp(-u*.02)+gu(p*6.)*.16*az+gu(p*23.)*.12*exp(-u*.16);h=.10+n*.24;
        for(int i=0;i<2;i++){vec3 q=i==0?G:G2.xyz;vec2 e=p-q.xy;h-=.10*exp(-dot(e,e)*5.)*(1.-q.z);}
        h=mix(h,${UFUK},1.-exp(-u*sis));}
      else{float y=r.y;float a=atan(r.x,r.z);float tep=.035+.05*gu(vec2(a*2.2+3.,1.))+.012*gu(vec2(a*14.,4.));h=mix(${UFUK},.015,smoothstep(0.,.55,y));if(y<tep)h=.12+.03*gu(vec2(a*30.,y*60.));
        vec2 gn=vec2(a-1.2+6.2832*floor((3.14-a+1.2)/6.2832)*0.,y-.42);h+=.05*gu(vec2(a*3.+t*.01,y*9.))*smoothstep(.0,.3,y);}
      h+=(ka(gl_FragCoord.xy+t)-.5)*.02;o=vec4(isi(h),1);}`);
    this.ot=GL.prog(g,`layout(location=0) in vec4 s;uniform mat4 P;uniform vec3 C;uniform vec2 M;uniform float t,L;out float h,u;float ka(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
     void main(){vec2 b=s.xy*L;vec2 q=M+mod(b-M+L*.5,L)-L*.5;vec2 hu=floor((q-b)/L+.5);float bo=(.10+.30*s.z*s.z)*(.6+.7*ka(floor(q*.22)));float a=s.w*6.283;int i=gl_VertexID;float k=i==2?1.:0.;vec2 yn=vec2(cos(a),sin(a));vec3 w=vec3(q.x,0,q.y);w.xz+=yn*(i==0?-1.:i==1?1.:0.)*.011;w.y=k*bo;w.xz+=k*bo*(vec2(.35,.15)+.25*vec2(sin(t*2.+q.x),cos(t*1.7+q.y)))*(.5+s.z);
      u=distance(w,C);float ke=smoothstep(L*.5,L*.38,distance(q,M));if(ke<=0.||u<.5)w.y=-1.;h=mix(.16,.34+.12*s.w,k);gl_Position=P*vec4(w,1);}`,
     RENK+`in float h,u;uniform float sis;out vec4 o;void main(){o=vec4(isi(mix(h,${UFUK},1.-exp(-u*sis))),1);}`);
    this.pr=GL.prog(g,`layout(location=0) in vec4 s;layout(location=1) in vec3 e;uniform mat4 P;uniform vec3 C,S;uniform float tip;out vec2 v;out float a,u,y;
     void main(){int i=gl_VertexID;v=vec2(i&1,i>>1)*2.-1.;vec3 w;if(tip<.5){w=vec3(s.x,.015,s.y)+vec3(v.x,0,v.y)*s.z;}else if(tip<1.5){vec3 up=vec3(0,1,0);w=vec3(s.x,s.y,s.z)+(S*v.x+up*v.y)*s.w;}else{w=vec3(s.x,0,s.y)+S*v.x*s.z*1.1+vec3(0,(v.y+1.)*s.z*.5,0);}a=e.x;y=e.y;u=distance(w,C);gl_Position=P*vec4(w,1);}`,
     RENK+`in vec2 v;in float a,u,y;uniform float tip,sis;out vec4 o;void main(){float r=length(v),k=1.-exp(-u*sis);
      if(tip<.5){float m=smoothstep(1.,.1,r)*a*(1.-k);o=vec4(isi(.36+.44*a)*m,m);}
      else if(tip<1.5){float n=gu(v*2.6+y*9.);float m=smoothstep(1.,.15,r+.55*n-.2)*a*(1.-k);o=vec4(isi(.30+.14*n)*m,m);}
      else{float n=gu(v*vec2(7.,6.)+y*31.)*.6+gu(v*vec2(19.,17.)+y*7.)*.4;float g=0.;float ta=length((v-vec2(.05*sin(y*40.),.52))/vec2(.92,.27));g=smoothstep(1.,.88,ta+(n-.5)*.75);float g2=0.;float x=v.x+.10*sin(v.y*2.+y*9.);float gv=smoothstep(.045,.03,abs(x-(.0)))*step(v.y,.4);float dl=smoothstep(.035,.02,abs(abs(x)-(v.y+.35)*.55))*step(-.35,v.y)*step(v.y,.45);g2=max(gv,dl);float m=max(g,g2);if(m<.5)discard;float h=g>.5?.13+.10*n+.05*v.y:.26;h=mix(h,${UFUK},k);o=vec4(isi(h),1);}}`);
    this.hv={};for(const k in TUR){const m=gövde(TUR[k]),va=g.createVertexArray();g.bindVertexArray(va);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,m.veri,g.STATIC_DRAW);[[0,3,0],[1,3,12],[2,4,24],[3,4,40]].forEach(([l,n,o])=>{g.enableVertexAttribArray(l);g.vertexAttribPointer(l,n,g.FLOAT,false,56,o)});g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ELEMENT_ARRAY_BUFFER,m.sira,g.STATIC_DRAW);this.hv[k]={va,n:m.sira.length}}
    const nO=this.nO=12000,s=new Float32Array(nO*4);for(let i=0;i<s.length;i++)s[i]=R();this.vo=g.createVertexArray();g.bindVertexArray(this.vo);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,s,g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,4,g.FLOAT,false,0,0);g.vertexAttribDivisor(0,1);
    this.vp=g.createVertexArray();g.bindVertexArray(this.vp);this.bp=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,this.bp);[[0,4,0],[1,3,16]].forEach(([l,n,o])=>{g.enableVertexAttribArray(l);g.vertexAttribPointer(l,n,g.FLOAT,false,28,o);g.vertexAttribDivisor(l,1)});g.bindVertexArray(null);
    g.clearColor(0,0,0,1)}
  boy(w,h,d){w=Math.round(w*d);h=Math.round(h*d);if(this.c.width!==w||this.c.height!==h){this.c.width=w;this.c.height=h}}
  /* k: {goz,bak,aci}, hayvanlar:[{tur,M,isi,x,z}], izler, tozlar, agaclar */
  ciz(o){const g=this.g;if(!g||g.isContextLost())return;const W=this.c.width,H=this.c.height,{goz:C,bak:B,aci,t}=o,n=.08,f=600;
    const F=nor([B[0]-C[0],B[1]-C[1],B[2]-C[2]]),yu=o.yan||0,S0=nor(vek(F,[Math.sin(yu)*F[2],Math.cos(yu),-Math.sin(yu)*F[0]])),Y=vek(S0,F),e=1/Math.tan(aci/2),as=W/H;
    const nok=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],q=-(f+n)/(f-n),w=-2*f*n/(f-n),x=e/as,G=[S0,Y,F];
    const P=new Float32Array([S0[0]*x,Y[0]*e,-F[0]*q,F[0],S0[1]*x,Y[1]*e,-F[1]*q,F[1],S0[2]*x,Y[2]*e,-F[2]*q,F[2],-nok(S0,C)*x,-nok(Y,C)*e,nok(F,C)*q+w,-nok(F,C)]);
    const sis=.016;g.viewport(0,0,W,H);g.disable(g.BLEND);g.enable(g.DEPTH_TEST);g.depthMask(true);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);
    const kul=(p)=>{g.useProgram(p.p);p.u.P&&g.uniformMatrix4fv(p.u.P,false,P);p.u.C&&g.uniform3fv(p.u.C,C);p.u.sis&&g.uniform1f(p.u.sis,sis);p.u.t&&g.uniform1f(p.u.t,t%50);p.u.S&&g.uniform3f(p.u.S,S0[0],0,S0[2]);return p.u};
    let u=kul(this.hy);for(const h of o.hayvan){const v=this.hv[h.tur];g.uniform4fv(u.K,h.M);g.uniform1f(u.isi_,h.isi||0);g.uniform1f(u.tur,h.tur==='cita'?0:1);g.bindVertexArray(v.va);g.drawElements(g.TRIANGLES,v.n,g.UNSIGNED_INT,0)}
    u=kul(this.ot);const L=30;g.uniform1f(u.L,L);g.uniform2f(u.M,C[0]+F[0]*L*.42,C[2]+F[2]*L*.42);g.bindVertexArray(this.vo);g.drawArraysInstanced(g.TRIANGLES,0,3,this.nO);
    u=kul(this.pr);g.bindVertexArray(this.vp);g.bindBuffer(g.ARRAY_BUFFER,this.bp);const parca=(tip,d)=>{if(!d.length)return;g.uniform1f(u.tip,tip);g.bufferData(g.ARRAY_BUFFER,new Float32Array(d),g.STREAM_DRAW);g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,d.length/7)};
    parca(2,o.agac||[]);
    /* gök ve zemin */
    u=kul(this.yr);
    g.uniformMatrix4fv(u.T,false,new Float32Array([S0[0]/x,S0[1]/x,S0[2]/x,0,Y[0]/e,Y[1]/e,Y[2]/e,0,F[0]+C[0],F[1]+C[1],F[2]+C[2],1,0,0,0,0]));
    const a=o.hayvan[0]||{x:99,z:99},b=o.hayvan[1]||{x:99,z:99};g.uniform3f(u.G,a.x,a.z,0);g.uniform4f(u.G2,b.x,b.z,0,0);g.depthFunc(g.LEQUAL);g.drawArrays(g.TRIANGLES,0,3);
    u=kul(this.pr);g.bindVertexArray(this.vp);g.bindBuffer(g.ARRAY_BUFFER,this.bp);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.depthMask(false);parca(0,o.iz||[]);parca(1,o.toz||[]);g.depthMask(true);g.disable(g.BLEND);g.bindVertexArray(null)}
}
const nor=v=>{const l=Math.hypot(...v)||1;return v.map(a=>a/l)},vek=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
