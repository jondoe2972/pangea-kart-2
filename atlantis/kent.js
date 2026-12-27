/* kent.js: Platon'un halka kenti. 1 birim = 1 stadyon (yaklaşık 185 m). Yapıların yüksekliği görülsün diye büyütüldü. */
'use strict';
/* Yunan vazolarındaki sarmal dalga: kapakta, denizde ve sayfa geçişinde aynı süs kullanılır */
const dalgaSus=(w=512,h=256)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,w,h);x.strokeStyle=x.fillStyle='#fff';x.lineCap=x.lineJoin='round';
 for(const o of[-1,0,1]){x.save();x.translate(o*w,0);x.scale(w/200,h/100);x.lineWidth=11;x.beginPath();x.moveTo(-6,86);x.bezierCurveTo(48,86,62,14,112,14);x.bezierCurveTo(152,14,160,70,120,70);x.bezierCurveTo(94,70,92,38,116,38);x.bezierCurveTo(124,38,128,46,124,51);x.stroke();
  x.beginPath();x.moveTo(-6,86);x.bezierCurveTo(48,86,60,20,100,15);x.bezierCurveTo(74,44,84,86,140,86);x.closePath();x.fill();x.fillRect(-2,82,204,9);x.restore()}return c};
const KNT_GOK=`uniform vec3 cam,gun,ay;uniform float gc,zmn,sev;/* gc: 0 gündüz ışığı, 1 gece */
float h1(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
float gu(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float fb(vec2 q){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*gu(q);q=mat2(1.6,1.2,-1.2,1.6)*q+3.1;a*=.5;}return s;}
vec3 gok(vec3 r,float ay_){float y=max(r.y,0.),ku=smoothstep(-.16,.10,gun.y);float a=dot(r,gun)*.5+.5;
 vec3 te=mix(vec3(.022,.009,.012),vec3(.14,.020,.018),ku),or=mix(vec3(.085,.020,.018),vec3(.60,.092,.040),ku),uf=mix(vec3(.24,.055,.026),vec3(1.45,.50,.17),ku);
 uf=mix(uf*.62,uf*1.08,pow(a,3.));vec3 c=mix(uf,or,smoothstep(0.,.20,y));c=mix(c,te,smoothstep(.12,.72,y));
 float b=fb(vec2(atan(r.x,r.z)*3.2+zmn*.004,y*13.));c=mix(c,c*.42,smoothstep(.50,.78,b)*smoothstep(.02,.10,y)*smoothstep(.75,.25,y)*.75);
 float g=acos(clamp(dot(r,gun),-1.,1.));c+=vec3(1.,.40,.10)*exp(-g*6.)*.42*ku;
 if(ay_>0.){float e=.0025;c=mix(c,vec3(4.,1.0,.55),smoothstep(.056+e,.056-e,g)*smoothstep(-.022,-.014,r.y)*smoothstep(-.12,.0,gun.y));
  float m=acos(clamp(dot(r,ay),-1.,1.));c=mix(c,vec3(1.35,.98,.64)*(.80+.2*gu(r.xy*70.)),smoothstep(.030+e,.030-e,m)*gc);
  vec2 s=vec2(atan(r.x,r.z)*46.,asin(clamp(r.y,-1.,1.))*46.),si=floor(s);float hh=h1(si);c+=vec3(1.,.72,.50)*step(.955,hh)*smoothstep(.16,.02,length(fract(s)-.5-.5*(vec2(h1(si+3.),h1(si+7.))-.5)))*gc*(.5+.5*sin(zmn*1.7+hh*900.))*smoothstep(.03,.22,y);}
 c+=vec3(.95,.62,.42)*exp(-acos(clamp(dot(r,ay),-1.,1.))*5.)*.10*gc;return c;}`;
const KNT_V=`in vec3 a;in vec3 n;in vec4 i0;in vec4 i1;/* x,z,taban,dönüş · en,boy,derinlik,çeşit */uniform mat4 vp,gp;uniform vec4 yk;uniform float gzl;uniform vec2 bag;out vec3 P,N,L;out vec4 G;flat out vec2 C;out float mb;
void main(){float ks=floor(i1.w/10.),m=i1.w-ks*10.;int k=int(ks);float dy=yk[k];vec3 q=a*vec3(i1.x,i1.y,i1.z);float c=cos(i0.w),s=sin(i0.w);q=vec3(c*q.x+s*q.z,q.y,-s*q.x+c*q.z);vec3 e=n/max(vec3(i1.x,i1.y,i1.z),1e-4);e=normalize(vec3(c*e.x+s*e.z,e.y,-s*e.x+c*e.z));
 P=q+vec3(i0.x,i0.z+dy,i0.y);N=e;L=a;mb=a.y;C=vec2(m,fract(sin(dot(i0.xy,vec2(12.9898,78.233)))*43758.5453));G=gp*vec4(P+e*.012,1.);vec3 W=P;gl_Position=gzl>.5?G:vp*vec4(W,1.);}`;
const KNT_F=`in vec3 P,N,L;in vec4 G;flat in vec2 C;in float mb;out vec4 o;uniform float kes;uniform mediump sampler2DShadow gm;${KNT_GOK}
float gol(){vec3 q=G.xyz/G.w*.5+.5;if(q.x<0.||q.y<0.||q.x>1.||q.y>1.||q.z>1.)return 1.;float s=0.;for(int i=0;i<4;i++)s+=texture(gm,vec3(q.xy+(vec2(i&1,i>>1)-.5)*.0011,q.z-.0016));return s*.25;}
void main(){if(kes>.5&&P.y<sev-.01)discard;float m=C.x,k=C.y;vec3 n=normalize(N),r=normalize(P-cam);float R=length(P.xz);vec3 t;float met=0.,isk=0.,pr=.4;
 float n1=gu(P.xz*9.),n2=fb(P.xz*1.3);
 if(m<.5){/* zemin */t=mix(vec3(.46,.20,.105),vec3(.66,.33,.17),n2)*(.82+.3*n1);if(R>13.6){float td=step(.5,fract(P.x*.55+.2*sin(P.z*.4)))*.5+step(.55,fract(P.z*.42+.1))*.5;t=mix(t,mix(vec3(.12,.050,.028),vec3(.24,.095,.040),td*.6+.4*n2),.9*smoothstep(13.8,14.6,R));t=mix(t,vec3(.10,.035,.025),smoothstep(.4,1.3,P.y));}
  if(n.y<.6)t=mix(vec3(.20,.070,.040),vec3(.55,.26,.14),fract(P.y*9.)>.10?1.:.35)*(.8+.3*n1);
  else{float an=atan(P.x,P.z)+.7854,ya=abs(fract(an/1.5708+.5)-.5)*1.5708*R;t=mix(t,vec3(.62,.30,.15),smoothstep(.22,.19,ya)*step(R,13.6)*.8);}}
 else if(m<1.5){t=mix(vec3(.80,.46,.28),vec3(1.0,.80,.58),k);/* ev */
  if(n.y>.25){t=mix(vec3(.55,.105,.040),vec3(.80,.26,.10),fract(k*7.));t*=.80+.28*step(.35,fract(L.x*7.));}
  else{vec2 w=vec2(abs(L.x)>.49?L.z:L.x,L.y*1.35);vec2 f=fract(w*vec2(3.,2.));float p=step(.30,f.x)*step(f.x,.68)*step(.30,f.y)*step(f.y,.80)*step(L.y,.98);t*=1.-.62*p;isk=p*step(.22,fract(k*31.+floor(w.x*3.)*.37));}}
 else if(m<2.5){t=vec3(1.0,.47,.19);met=1.;float tas=min(smoothstep(0.,.10,fract(P.y*13.)),1.);t*=.80+.24*tas;t*=.86+.3*gu(vec2(atan(P.x,P.z)*R*5.,P.y*8.));}/* orikalkum */
 else if(m<3.5){t=mix(vec3(.055,.045,.020),vec3(.13,.085,.030),mb)*(.7+.6*k);}/* ağaç */
 else if(m<4.5){t=vec3(1.0,.88,.70);pr=.8;}/* mermer */
 else if(m<5.5){t=vec3(1.0,.70,.28);met=1.;}/* altın çatı */
 else{t=vec3(.80,.46,.27)*(.75+.35*step(.12,fract(L.z*24.)));}/* köprü */
 float ku=smoothstep(-.10,.06,gun.y);vec3 ld=ku>.0?gun:normalize(ay+vec3(0.,.5,0.));float is=max(dot(n,ld),0.),gg=gol();vec3 lc=ku>.0?mix(vec3(2.4,.80,.28),vec3(4.4,2.75,1.45),smoothstep(.0,.17,gun.y))*ku:vec3(1.75,1.12,.80)*smoothstep(-.10,-.24,gun.y);
 vec3 am=mix(vec3(.17,.080,.070),vec3(.46,.20,.15),ku)*(.62+.38*n.y)+mix(vec3(.010),vec3(.17,.045,.020),ku)*(1.-n.y)*.5;
 float ao=m>.5&&m<1.5?mix(.42,1.,smoothstep(0.,.75,mb)):1.;vec3 c=t*(am*ao+lc*is*gg);
 if(met>.5){vec3 y=reflect(r,normalize(n+.10*(vec3(gu(P.xz*17.+P.y*9.),gu(P.zx*15.),gu(P.xy*19.))-.5)));vec3 g=gok(normalize(vec3(y.x,abs(y.y)+.02,y.z)),0.);float sp=pow(max(dot(y,ld),0.),16.);c=c*.62+t*g*1.7+vec3(1.,.72,.42)*lc*sp*1.3*gg+t*.06;}
 float yan=isk*smoothstep(.05,-.10,gun.y)*smoothstep(sev-.0,sev+.05,P.y);c+=vec3(2.6,1.15,.32)*yan*(.8+.2*sin(zmn*3.+k*60.));
 if(m<.5&&n.y>.6&&R<13.6)c+=vec3(1.,.40,.10)*.34*smoothstep(.0,-.12,gun.y)*n2*smoothstep(sev,sev+.05,P.y);
 float dd=length(P-cam);c=mix(c,gok(normalize(vec3(r.x,.015,r.z)),0.),1.-exp(-pow(dd/150.,2.)));
 if(P.y<sev){float d=(sev-P.y)/max(-r.y,.16);c=mix(vec3(.030,.008,.006)*mix(.5,1.6,ku),c*vec3(.95,.55,.42),exp(-d*2.6));}
 c=c/(1.+.30*c);c+=(h1(gl_FragCoord.xy)-.5)*.006;o=vec4(c,1.);}`;
const KNT_AV='uniform vec3 sag,yuk,on;uniform vec2 tf;out vec3 r;void main(){vec2 v=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;r=on+sag*v.x*tf.x+yuk*v.y*tf.y;gl_Position=vec4(v,.99999,1.);}';
const KNT_AF=`in vec3 r;out vec4 o;${KNT_GOK} void main(){vec3 d=normalize(r);vec3 c=gok(d,1.);if(d.y<0.)c=mix(c,vec3(.02,.006,.005),smoothstep(0.,-.02,d.y)*.0);c=c/(1.+.30*c);o=vec4(c+(h1(gl_FragCoord.xy)-.5)*.007,1.);}`;
const KNT_SV='uniform mat4 vp;uniform vec3 cam;uniform float sev;out vec3 P;void main(){vec2 v=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;P=vec3(cam.x+v.x*900.,sev,cam.z+v.y*900.);gl_Position=vp*vec4(P,1.);}';
/* su: siyah vazo sırı. Üstünde dönen sarmal dalga sıraları var, kent ve gök içinde yansır */
const KNT_SF=`in vec3 P;out vec4 o;uniform sampler2D ya,ds;uniform vec2 en;uniform float cos_;${KNT_GOK}
void main(){vec3 r=normalize(P-cam);float d=length(P-cam),R=length(P.xz),A=atan(P.x,P.z);float sn=exp(-d*.018);
 vec2 q=P.xz*2.2;vec2 e=vec2(gu(q+zmn*.45)-.5,gu(q.yx+8.-zmn*.38)-.5)+.6*vec2(gu(q*2.7-zmn*.7)-.5,gu(q.yx*2.9+zmn*.6)-.5);vec3 n=normalize(vec3(e.x*.10*cos_,1.,e.y*.10*cos_));
 vec2 s=gl_FragCoord.xy/en;s.x+=e.x*.030*cos_*sn;s.y+=(e.y*.050-abs(e.x)*.02)*cos_*sn;vec3 g=texture(ya,s).rgb;float f=.10+.90*pow(1.-max(dot(n,-r),0.),4.);
 /* süs sıraları */float w=.5,id,vv;if(R<14.){id=floor(R/w);vv=fract(R/w);}else{float l=log(R/14.)/.062;id=40.+floor(l);vv=fract(l);w=14.*exp((id-40.)*.062)*.064;}
 float ro=R<14.?(id+.5)*w:14.*exp((id-39.5)*.062);float nn=max(1.,floor(6.28318*ro/(w*2.35)+.5));float yo=mod(id,2.)<.5?1.:-1.;vec2 u=vec2(A/6.28318*nn*yo+zmn*.05,1.-vv);u+=e*.035*cos_;
 vec2 uu=vec2(A/6.28318*nn,P.y);vec2 dx=vec2(dFdx(P.x),dFdy(P.x)),dz=vec2(dFdx(P.z),dFdy(P.z));float px=length(vec2(length(dx),length(dz)));vec2 gx=vec2(dot(vec2(P.z,-P.x),vec2(dFdx(P.x),dFdx(P.z)))/(R*R)/6.28318*nn*yo,-dot(P.xz/R,vec2(dFdx(P.x),dFdx(P.z)))/w),gy=vec2(dot(vec2(P.z,-P.x),vec2(dFdy(P.x),dFdy(P.z)))/(R*R)/6.28318*nn*yo,-dot(P.xz/R,vec2(dFdy(P.x),dFdy(P.z)))/w);
 float m=textureGrad(ds,u,gx,gy).r;float ku=smoothstep(-.10,.10,gun.y);float is=mix(.10,1.,ku);
 vec3 su=vec3(.90,.215,.075)*is;float al=m*mix(.80,.34,smoothstep(14.,120.,R))*smoothstep(260.,60.,d);
 vec3 c=vec3(.022,.007,.005)*(1.+ku)*.8;float ka=mix(.72,.97,f);vec3 cc=c*(1.-f)+g*f*1.05;
 vec3 ld=gun.y>-.10?gun:ay;float sp=pow(max(dot(reflect(r,normalize(vec3(e.x*.20,1.,e.y*.20))),ld),0.),90.);cc+=(gun.y>-.1?vec3(1.6,.62,.20)*ku:vec3(1.25,.86,.60)*smoothstep(-.10,-.24,gun.y))*sp*.9;
 cc=mix(cc,su+g*.12,al*.72);ka=max(ka,al*.9);
 float pu=1.-exp(-pow(d/190.,2.));cc=mix(cc,gok(normalize(vec3(r.x,.002,r.z)),1.),pu);ka=mix(ka,1.,pu);cc=cc/(1.+.22*cc);o=vec4(cc*ka,ka);}`;
class Kent{constructor(c){this.c=c;this.oz=2}
 kur(){if(this.g||this.yok)return this.iyi;const g=this.g=GL.ac(this.c,{preserveDrawingBuffer:true,alpha:false,antialias:true});if(!g){this.yok=1;return 0}
  this.B=GL.prog(g,KNT_V,KNT_F);this.A=GL.prog(g,KNT_AV,KNT_AF);this.S=GL.prog(g,KNT_SV,KNT_SF);this.D=GL.prog(g,KNT_V,'out vec4 o;void main(){o=vec4(1.);}');this.bos=g.createVertexArray();
  let t=11;const r=()=>(t=(t*16807)%2147483647)/2147483647,PI=Math.PI;
  const uc=(K,a,b,c)=>{const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];const n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n)||1;for(const p of[a,b,c])K.push(...p,n[0]/l,n[1]/l,n[2]/l)},dq=(K,a,b,c,d)=>{uc(K,a,b,c);uc(K,a,c,d)};
  const kutu=(K=[],x=.5,z=.5,y0=0,y1=1)=>{dq(K,[-x,y0,z],[x,y0,z],[x,y1,z],[-x,y1,z]);dq(K,[x,y0,-z],[-x,y0,-z],[-x,y1,-z],[x,y1,-z]);dq(K,[x,y0,z],[x,y0,-z],[x,y1,-z],[x,y1,z]);dq(K,[-x,y0,-z],[-x,y0,z],[-x,y1,z],[-x,y1,-z]);dq(K,[-x,y1,z],[x,y1,z],[x,y1,-z],[-x,y1,-z]);return K};
  const besik=(K,x,z,y0,y1)=>{dq(K,[-x,y0,z],[x,y0,z],[x,y1,0],[-x,y1,0]);dq(K,[x,y0,-z],[-x,y0,-z],[-x,y1,0],[x,y1,0]);uc(K,[x,y0,z],[x,y0,-z],[x,y1,0]);uc(K,[-x,y0,-z],[-x,y0,z],[-x,y1,0]);return K};
  const EV=besik(kutu(),.56,.6,.96,1.5),KUTU=kutu(),CATI=besik([],.5,.5,0,1),SIL=[],AGA=[];
  for(let i=0;i<8;i++){const a=i/8*2*PI,b=(i+1)/8*2*PI,p=(q,R,y)=>[Math.cos(q)*R,y,Math.sin(q)*R];dq(SIL,p(b,.5,0),p(a,.5,0),p(a,.42,1),p(b,.42,1))}
  for(let i=0;i<6;i++){const a=i/6*2*PI,b=(i+1)/6*2*PI,p=(q,R,y)=>[Math.cos(q)*R,y,Math.sin(q)*R];dq(AGA,p(b,.34,0),p(a,.34,0),p(a,.5,.3),p(b,.5,.3));uc(AGA,p(b,.5,.3),p(a,.5,.3),[0,1,0])}
  /* çevrilerek yapılan parçalar: [yarıçap, yükseklik] dizisi */
  const cev=(L,N=144,bos)=>{const K=[];for(let i=0;i<N;i++){const a=i/N*2*PI,b=(i+1)/N*2*PI;if(bos&&bos((a+b)/2))continue;for(let j=0;j<L.length-1;j++){const[A,B]=[L[j],L[j+1]],p=(q,[R,y])=>[Math.sin(q)*R,y,Math.cos(q)*R];const n0=K.length;dq(K,p(a,A),p(b,A),p(b,B),p(a,B))}}return K};
  const E=[],Q=[],KO=[],CT=[],AG=[],KT=[];const ek=(D,x,z,y,ro,w,h,d,m,k)=>D.push(x,z,y,ro,w,h,d,m+k*10);
  this.H=[];const parca=(K,m,k)=>this.H.push([K,[0,0,0,0,1,1,1,m+k*10]]);const DB=-1.4;
  /* orta ada: rıhtım, sur, teras, tapınak tepesi */
  parca(cev([[2.5,DB],[2.5,.30],[1.75,.32],[1.62,.62],[1.05,.64],[.98,.80],[0,.80]]),0,0);
  parca(cev([[2.5,DB],[2.5,.34],[2.5,.60],[2.42,.60],[2.42,.3]],144,a=>Math.abs(((a-PI/4)%(PI/2)+PI/2)%(PI/2)-0)<.09||Math.abs(((a-PI/4)%(PI/2)+PI/2)%(PI/2)-PI/2)<.09),2,0);
  parca(cev([[1.64,.6],[1.64,.86],[1.58,.86],[1.58,.6]],120,a=>Math.cos(a)>.985),2,0);
  const hal=(i,o,h,k)=>{parca(cev([[o,DB],[o,h],[i,h],[i,DB]],168),0,k);const bs=(R,w)=>a=>{const q=((a-PI/4)%(PI/2)+PI/2)%(PI/2);return Math.min(q,PI/2-q)*R<w};parca(cev([[o,h-.1],[o+.02,h+.30],[o-.07,h+.30],[o-.07,h]],168,bs(o,.26)),2,k);parca(cev([[i+.06,h],[i+.06,h+.17],[i,h+.17],[i,h-.1]],168,bs(i,.26)),2,k);
   const N=Math.round(o*4.2/4)*4;for(let j=0;j<N;j++){const a=(j+.5)/N*2*PI;ek(Q,Math.sin(a)*(o-.02),Math.cos(a)*(o-.02),h-.1,a,.17,.60,.17,2,k)}
   for(let j=0;j<4;j++)for(const s of[-1,1]){const a=PI/4+j*PI/2+s*.30/o;ek(Q,Math.sin(a)*(o-.02),Math.cos(a)*(o-.02),h-.1,a,.22,.80,.22,2,k)}};
  hal(3.5,5.5,.30,1);hal(7.5,10.5,.30,2);
  for(let j=0;j<20;j++){const a=(j+.5)/20*2*PI;ek(Q,Math.sin(a)*2.47,Math.cos(a)*2.47,.2,a,.15,.52,.15,2,0)}
  /* ova: dış kıyı, tarlalar, tepeler; öne doğru denize açılan kanal */
  {const K=[],NA=200,YR=[13.5,13.5,14.4,15.6,17,19,21.5,24.5,28,32,36],gr=(a,b)=>{const s=Math.sin(a*b)*43758.5;return s-Math.floor(s)},nz=(a,k)=>.5+.5*Math.sin(a*3+1.3)*Math.cos(a*5+k*.7),y=(a,j)=>{if(j===0)return DB;const R=YR[j],kan=Math.abs(a>PI?a-2*PI:a)*R,on=Math.cos(a);if(kan<.55)return DB;let h=.28+(j>3?(j-3)*.20*nz(a,j)*(on>.3?.35:1):0)+(j>4?.12*gr(a*10|0,j+3.1):0);const kiy=on>.2?20-6*(on-.2):34;const u=(R-kiy)/3;return Math.max(DB,h-Math.max(0,u)*1.1)},p=(i,j)=>{const a=(i%NA)/NA*2*PI;return[Math.sin(a)*YR[j],y(a,j),Math.cos(a)*YR[j]]};
   for(let i=0;i<NA;i++)for(let j=0;j<YR.length-1;j++)dq(K,p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1));for(let i=0;i<K.length;i+=6)if(K[i+4]<0){K[i+3]*=-1;K[i+4]*=-1;K[i+5]*=-1}parca(K,0,3);this.ova=(a,R)=>{let j=1;while(j<YR.length-2&&YR[j+1]<R)j++;const k=(R-YR[j])/((YR[j+1]-YR[j])||1);return y(a,j)*(1-k)+y(a,j+1)*k}}
  /* köprüler */for(let j=0;j<4;j++){const a=PI/4+j*PI/2;for(const[i,o,k]of[[2.3,3.7,1],[5.3,7.7,2],[10.3,13.7,3]]){const m=(i+o)/2;ek(Q,Math.sin(a)*m,Math.cos(a)*m,.17,a,.36,.13,o-i,6,k);for(let q=1;q<(o-i)*2;q++){const R=i+q/2;ek(Q,Math.sin(a)*R,Math.cos(a)*R,DB,a,.26,-DB+.2,.10,6,k)}}}
  /* evler ve ağaçlar */
  const yolda=(a,R)=>{const q=((a-PI/4)%(PI/2)+PI/2)%(PI/2);return Math.min(q,PI/2-q)*R<.30};
  const ev=(i,o,y,k,s,b)=>{for(let R=i;R<=o+.01;R+=s){const N=Math.floor(2*PI*R/(s*1.02));for(let j=0;j<N;j++){const a=(j+(r()-.5)*.35)/N*2*PI,q=R+(r()-.5)*s*.25;if(yolda(a,q)||r()<.10)continue;const u=r();if(u<.13){ek(AG,Math.sin(a)*q,Math.cos(a)*q,y,0,.09+r()*.05,.22+r()*.22,.09+r()*.05,3,k);continue}const w=s*(.52+r()*.30),h=s*(.42+r()*r()*.85)*b;ek(E,Math.sin(a)*q,Math.cos(a)*q,y,a+(r()<.5?0:PI/2)+(r()-.5)*.12,w,h,s*(.46+r()*.24),1,k)}}};
  ev(1.86,2.25,.31,0,.20,1);ev(3.78,5.22,.30,1,.235,1);ev(7.80,10.2,.30,2,.255,1);
  for(let i=0;i<900;i++){const a=r()*2*PI,R=13.9+Math.pow(r(),1.7)*14,y=this.ova(a,R);if(y<.2)continue;const c=Math.abs(a>PI?a-2*PI:a)*R;if(c<.9)continue;if(r()<.45)ek(AG,Math.sin(a)*R,Math.cos(a)*R,y-.03,0,.12+r()*.08,.25+r()*.3,.12+r()*.08,3,3);else ek(E,Math.sin(a)*R,Math.cos(a)*R,y-.03,a+r()*.3,.16+r()*.16,.11+r()*.1,.14+r()*.09,1,3)}
  /* tapınak: bir stadyon uzunluğunda */
  const TY=.80;ek(Q,0,0,TY,0,.66,.05,1.12,4,0);ek(Q,0,0,TY+.05,0,.60,.05,1.05,4,0);ek(Q,0,0,TY+.1,0,.34,.40,.78,4,0);for(let i=0;i<13;i++)for(const s of[-1,1])ek(KO,s*.26,-.48+i*.08,TY+.1,0,.046,.42,.046,4,0);for(let i=1;i<6;i++)for(const s of[-1,1])ek(KO,-.26+i*.52/6,s*.48,TY+.1,0,.046,.42,.046,4,0);ek(Q,0,0,TY+.52,0,.60,.07,1.05,2,0);ek(CT,0,0,TY+.59,PI/2,1.12,.20,.66,5,0);
  for(const s of[-1,1]){ek(Q,s*1.30,0,.62,0,.22,.20,1.0,4,0);ek(CT,s*1.30,0,.82,PI/2,1.06,.09,.28,5,0);for(let i=0;i<11;i++)ek(KO,s*1.16,-.45+i*.09,.62,0,.034,.20,.034,4,0)}
  for(let i=0;i<26;i++){const a=(i+.5)/26*2*PI;if(Math.abs(Math.sin(a))>.80||Math.cos(a)>.94)continue;ek(AG,Math.sin(a)*1.40,Math.cos(a)*1.40,.62,0,.08,.26+r()*.1,.08,3,0)}
  this.V=[[EV,E],[KUTU,Q],[SIL,KO],[CATI,CT],[AGA,AG],...this.H].map(([K,I])=>this.vao(K,I));
  this.ds=GL.doku(g,dalgaSus(),{tekrar:1,mip:1});
  const GB=this.GB=innerWidth*devicePixelRatio>1400?2048:1536;this.gt=g.createTexture();g.bindTexture(g.TEXTURE_2D,this.gt);g.texStorage2D(g.TEXTURE_2D,1,g.DEPTH_COMPONENT24,GB,GB);for(const[a,b]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_COMPARE_MODE,g.COMPARE_REF_TO_TEXTURE],[g.TEXTURE_COMPARE_FUNC,g.LEQUAL]])g.texParameteri(g.TEXTURE_2D,a,b);
  this.gf=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,this.gf);g.framebufferTexture2D(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.TEXTURE_2D,this.gt,0);g.drawBuffers([g.NONE]);g.readBuffer(g.NONE);
  this.yf=g.createFramebuffer();this.yt=GL.doku(g,null);this.yd=g.createRenderbuffer();g.bindFramebuffer(g.FRAMEBUFFER,null);return this.iyi=1}
 vao(K,I){const g=this.g,v=g.createVertexArray();g.bindVertexArray(v);const ko=(ad,n,s,of,bl)=>{for(const P of[this.B,this.D]){const l=g.getAttribLocation(P.p,ad);if(l<0)continue;g.enableVertexAttribArray(l);g.vertexAttribPointer(l,n,g.FLOAT,false,s,of);g.vertexAttribDivisor(l,bl)}};let b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array(K),g.STATIC_DRAW);ko('a',3,24,0,0);ko('n',3,24,12,0);b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array(I),g.STATIC_DRAW);ko('i0',4,32,0,1);ko('i1',4,32,16,1);return{v,n:K.length/6,i:I.length/8}}
 boyut(M){if(!this.iyi)return;const o=tuval(this.c,M,this.oz),g=this.g,w=this.yw=Math.round(this.c.width*.5),h=this.yh=Math.round(this.c.height*.5);g.bindTexture(g.TEXTURE_2D,this.yt);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,w,h,0,g.RGBA,g.UNSIGNED_BYTE,null);g.bindRenderbuffer(g.RENDERBUFFER,this.yd);g.renderbufferStorage(g.RENDERBUFFER,g.DEPTH_COMPONENT16,w,h);g.bindFramebuffer(g.FRAMEBUFFER,this.yf);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,this.yt,0);g.framebufferRenderbuffer(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.RENDERBUFFER,this.yd);g.bindFramebuffer(g.FRAMEBUFFER,null)}
 /* s: {cam,hedef,kay(dikey kaydırma),fov,gun,ay,gc,sev,yk[4],t,dal} */
 ciz(s){const g=this.g,W=this.c.width,H=this.c.height;if(!this.iyi||g.isContextLost())return;
  const no=a=>{const l=Math.hypot(...a)||1;return a.map(v=>v/l)},ca=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nk=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  const car=(A,B)=>{const o=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++)o[i*4+j]+=A[k*4+j]*B[i*4+k];return o};
  const bak=(e,h,ters)=>{const f=no(h.map((v,i)=>v-e[i])),r=no(ca(f,[0,1,0])),u=ca(r,f);if(ters){/* suda ayna */const m=v=>[v[0],-v[1],v[2]];return bak2([e[0],2*s.sev-e[1],e[2]],m(f),r,m(u))}return bak2(e,f,r,u)},bak2=(e,f,r,u)=>({e,f,r,u,m:new Float32Array([r[0],u[0],-f[0],0,r[1],u[1],-f[1],0,r[2],u[2],-f[2],0,-nk(r,e),-nk(u,e),nk(f,e),1])});
  const ty=Math.tan(s.fov/2),tx=ty*W/H,nr=s.yakin||.3,fr=1400,ky=s.kay||0,pj=new Float32Array([1/tx,0,0,0,0,1/ty,0,0,0,ky,-(fr+nr)/(fr-nr),-1,0,0,-2*fr*nr/(fr-nr),0]);
  const K1=bak(s.cam,s.hedef),K2=bak(s.cam,s.hedef,1),vp1=car(pj,K1.m),vp2=car(pj,K2.m);
  /* gölge */const ku=s.gun[1]>-.10,ld=no(ku?[s.gun[0],Math.max(s.gun[1],.10),s.gun[2]]:[s.ay[0],s.ay[1]+.5,s.ay[2]]),R=s.golR||15,L=bak(ld.map(v=>v*60),[0,0,0]),op=new Float32Array([1/R,0,0,0,0,1/(R*Math.min(1,ld[1]+.35)),0,0,0,0,-2/120,0,0,0,-1,1]),gp=car(op,L.m);
  g.enable(g.DEPTH_TEST);g.disable(g.BLEND);g.disable(g.CULL_FACE);
  const cis=(P,vp,gz,kes,cam)=>{const u=P.u;g.useProgram(P.p);u.vp&&g.uniformMatrix4fv(u.vp,false,vp);u.gp&&g.uniformMatrix4fv(u.gp,false,gp);u.yk&&g.uniform4fv(u.yk,s.yk);u.gzl&&g.uniform1f(u.gzl,gz);u.kes&&g.uniform1f(u.kes,kes);this.or(u,s,cam);if(u.gm){g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.gt);g.uniform1i(u.gm,0)}for(const q of this.V){g.bindVertexArray(q.v);g.drawArraysInstanced(g.TRIANGLES,0,q.n,q.i)}};
  const arka=(K,ter)=>{const u=this.A.u;g.useProgram(this.A.p);g.bindVertexArray(this.bos);this.or(u,s,K.e);g.uniform3fv(u.on,K.f.map((v,i)=>v-K.u[i]*ty*-ky*1));g.uniform3fv(u.sag,K.r);g.uniform3fv(u.yuk,K.u);g.uniform2f(u.tf,tx,ty);g.depthMask(false);g.drawArrays(g.TRIANGLES,0,3);g.depthMask(true)};
  g.bindFramebuffer(g.FRAMEBUFFER,this.gf);g.viewport(0,0,this.GB,this.GB);g.clear(g.DEPTH_BUFFER_BIT);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,null);if(s.kent!==0)cis(this.D,vp1,1,0,s.cam);
  g.bindFramebuffer(g.FRAMEBUFFER,this.yf);g.viewport(0,0,this.yw,this.yh);g.clear(g.DEPTH_BUFFER_BIT);arka(K2);if(s.kent!==0)cis(this.B,vp2,0,1,K2.e);
  g.bindFramebuffer(g.FRAMEBUFFER,null);g.viewport(0,0,W,H);g.clear(g.DEPTH_BUFFER_BIT);arka(K1);if(s.kent!==0)cis(this.B,vp1,0,0,s.cam);
  const u=this.S.u;g.useProgram(this.S.p);g.bindVertexArray(this.bos);this.or(u,s,s.cam);g.uniformMatrix4fv(u.vp,false,vp1);g.uniform2f(u.en,W,H);u.cos_&&g.uniform1f(u.cos_,s.dal??1);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,this.yt);g.uniform1i(u.ya,1);g.activeTexture(g.TEXTURE2);g.bindTexture(g.TEXTURE_2D,this.ds);g.uniform1i(u.ds,2);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.drawArrays(g.TRIANGLES,0,3);g.disable(g.BLEND)}
 or(u,s,cam){const g=this.g;u.cam&&g.uniform3fv(u.cam,cam);u.gun&&g.uniform3fv(u.gun,s.gun);u.ay&&g.uniform3fv(u.ay,s.ay);u.gc&&g.uniform1f(u.gc,s.gc);u.zmn&&g.uniform1f(u.zmn,s.t);u.sev&&g.uniform1f(u.sev,s.sev)}}
