/* İpek Yolu: gerçek uydu rengi ve gerçek yükselti üstünde batıya akan ipek kumaş. Yol yaklaşıktır, yükseklik abartılıdır. */
'use strict';
const Ipek=(()=>{
const W=24,N=46,EN=89,BOY=17,KC=Math.cos(38*Math.PI/180),YK=.000105,YG=.80;
const YOL=[[113.5,34.6],[108.95,34.27],[106.2,34.9],[103.8,36.05],[100.45,38.7],[97.4,39.8],[94.66,40.14],[92,41.7],[89.2,42.6],[86.1,41.7],[83,41.5],[80.3,40.9],[78,40.0],[75.99,39.47],[73.6,39.75],[71.8,40.3],[69.6,40.1],[66.97,39.65],[64.4,39.6],[62.2,37.7],[58.8,36.3],[55,36.0],[51.4,35.6],[48.4,35.1],[45.6,35.9],[43.1,36.5],[40,36.9],[37.16,36.3],[35.6,37.1],[33.2,37.9],[31.2,39.2],[28.98,41.02],[26.6,41.9],[24.2,42.4],[20,42.6],[14,43]];
const KENT=[108.95,94.66,75.99,66.97,37.16,28.98];
/* yolu eşit aralıkla örnekle ve yumuşat */
const Y=[];{const P=YOL,cr=(a,b,c,d,t)=>.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t),H=[];for(let i=0;i<P.length-1;i++)for(let j=0;j<24;j++){const q=[P[Math.max(0,i-1)],P[i],P[i+1],P[Math.min(P.length-1,i+2)]],t=j/24;H.push([cr(q[0][0],q[1][0],q[2][0],q[3][0],t)*KC,cr(q[0][1],q[1][1],q[2][1],q[3][1],t)])}
  let s=0,k=.1;Y.push([...H[0]]);for(let i=1;i<H.length;i++){let a=H[i-1],b=H[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]),c=0;while(s+l-c>=k){c+=k-s;s=0;const u=c/l;Y.push([a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u])}s+=l-c}
  for(let r=0;r<3;r++){const Z=Y.map(p=>[...p]);for(let i=0;i<Y.length;i++){let x=0,y=0,w=0;for(let j=-12;j<=12;j++){const q=Z[Math.min(Z.length-1,Math.max(0,i+j))],g=Math.exp(-j*j/60);x+=q[0]*g;y+=q[1]*g;w+=g}Y[i]=[x/w,y/w]}}}
const M=Y.length,yer=(s,L=Y)=>{s=Math.min(M-1.001,Math.max(0,s*10));const i=s|0,u=s-i;return L[i].map((v,k)=>v+(L[i+1][k]-v)*u)};
const DUR=KENT.map(lo=>{let b=0,e=9;Y.forEach((p,i)=>{const d=Math.abs(p[0]/KC-lo);if(d<e){e=d;b=i}});return b/10});
const nor=a=>{const n=Math.hypot(...a)||1;return a.map(v=>v/n)},car=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const GUN=nor([-.72,-.42,.36]);
const ORT=`uniform mat4 VP;uniform vec3 goz;uniform sampler2D yk;
vec2 uvv(vec2 p){return vec2((p.x/${KC.toFixed(6)}-${W}.)/${EN}.,(${N}.-p.y)/${BOY}.);}
float yuks(vec2 p,float l){vec2 u=uvv(p);float h=textureLod(yk,clamp(u,.001,.999),l).r;vec2 k=min(u,1.-u);return h*h*8000.*${YK}*smoothstep(0.,.03,k.y);}
float h1(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
float gu(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
`;
const HAVA=`uniform vec3 sis,gun;uniform float uz;vec3 gok(vec3 d){float e=max(d.z,0.);vec3 c=mix(vec3(.915,.905,.735),vec3(.60,.775,.745),smoothstep(.0,.34,e));float g=max(dot(normalize(d.xy),normalize(gun.xy)),0.);return c+vec3(.10,.065,-.02)*pow(g,5.)*exp(-e*7.);}
vec3 havala(vec3 c,vec3 X){vec3 d=X-goz;float m=length(d);float s=1.-exp(-pow(m/uz,2.1));return mix(c,gok(vec3(normalize(d).xy,.0)),s);}`;
const AV=ORT+`layout(location=0)in vec2 k;uniform vec3 bk;uniform vec2 dn;out vec2 vP;out vec3 vX;void main(){float d=.15+k.y*k.y*30.;vec2 l=vec2(k.x*(1.4+d*.72),d-1.2);vec2 p=bk.xy+vec2(l.x*dn.y+l.y*dn.x,-l.x*dn.x+l.y*dn.y);vec3 X=vec3(p,yuks(p,0.));X.z-=dot(l,l)*.0016;vP=p;vX=X;gl_Position=VP*vec4(X,1.);}`;
const AF=ORT+HAVA+`in vec2 vP;in vec3 vX;out vec4 o;uniform sampler2D a,b,c,tb;uniform float uc,gen;uniform vec3 bas;
float golge(vec3 p){float H=.62;float g=0.;for(int k=0;k<2;k++){vec2 q=p.xy+gun.xy/gun.z*H*.55;float x=clamp((bas.y-q.x)/bas.x,0.,1022.);vec4 e=mix(texelFetch(tb,ivec2(int(x),0),0),texelFetch(tb,ivec2(int(x)+1,0),0),fract(x));H=max(e.z-p.z,.1);float u=uc-e.y,v=abs(q.y-e.x)*e.w/gen;g=(1.-smoothstep(.62,1.18,v))*smoothstep(-.15,.5,u);}return g;}
vec3 al(vec2 u,vec2 x,vec2 y){float t=u.x*3.;vec2 q=vec2(clamp(fract(t),.0004,.9996),u.y);x.x*=3.;y.x*=3.;return t<1.?textureGrad(a,q,x,y).rgb:t<2.?textureGrad(b,q,x,y).rgb:textureGrad(c,q,x,y).rgb;}
void main(){vec2 u=uvv(vP),x=dFdx(u),y=dFdy(u);vec2 q=clamp(u,vec2(.0003),vec2(.9997));vec3 z=al(q,x,y);
 /* yakında uydu karesinin yumuşaklığını gizleyen ince arazi dokusu */
 float m=length(vX-goz);float in1=gu(vP*46.)*.5+gu(vP*103.)*.3+gu(vP*221.)*.2;z*=1.+(in1-.5)*.34*smoothstep(9.,2.,m);
 float su=smoothstep(.0,.10,z.b-z.r)*step(textureLod(yk,q,0.).r,.12);vec3 bk2=normalize(vX-goz);vec3 n=normalize(vec3(gu(vP*60.)-.5,gu(vP*60.+9.)-.5,5.));vec3 r=reflect(bk2,n);z=mix(z,mix(z,gok(r),.30)+vec3(1.,.93,.72)*pow(max(dot(r,gun),0.),60.)*.8,su);
 z*=1.-golge(vX)*vec3(.52,.47,.40);z=pow(z,vec3(1.28))*vec3(1.04,1.05,.99);
 vec2 k=min(u,1.-u);float kn=smoothstep(.0,.05,k.x)*smoothstep(0.,.09,k.y);vec3 h=havala(z,vX);o=vec4(mix(gok(vec3(bk2.xy,0.)),h,kn),1.);}`;
/* kumaş: u uca uzaklık, v enine -1..1 */
const KUM=`uniform sampler2D yo;uniform float uc,z,gen,hiz,gez;uniform vec4 tut;uniform vec3 cek;uniform vec2 kiv;
void orta(float u,out vec3 P,out vec2 T){float s=(uc-u)*10.;ivec2 b=ivec2(${M-1},0);float i=clamp(floor(s),0.,${M-2}.);vec4 a=texelFetch(yo,ivec2(int(i),0),0),c=texelFetch(yo,ivec2(int(i)+1,0),0);vec4 q=mix(a,c,clamp(s-i,0.,1.));P=q.xyz;float q1=clamp(i-14.,0.,${M-1}.),q2=clamp(i+14.,0.,${M-1}.);T=normalize(texelFetch(yo,ivec2(int(q2),0),0).xy-texelFetch(yo,ivec2(int(q1),0),0).xy);}
float sirt(float x){x=abs(fract(x)*2.-1.);return 1.-sqrt(x*x+.012);}
/* kıvrım yüksekliği: büyük salınım, uzun yumuşak kıvrımlar, ince kırışıklar */
float tepe(float x){x=1.-abs(x*2.-1.);return x*x*(3.-2.*x);}
float kat(float u,float v,out float ince){float s=v*.55+.22*u;float w=gu(vec2(u*.36+z*.09,v*.8+3.))*1.2+gu(vec2(u*.8-z*.13,v*1.3+9.))*.5;
 float b=.13*sin(u*.95+z*.95+v*.8)+.060*sin(u*1.9+z*1.45-v*1.2+w*1.6)+.018*sin(u*3.9+z*2.3+v*2.+w*2.5);
 float f1=gu(vec2(u*.38+z*.09+w*.35,s*2.5+w*.9+4.)),f2=gu(vec2(u*.75-z*.12+w*.5,v*3.1-u*.35+w*1.3+17.)),f3=gu(vec2(u*1.5+z*.17+w,v*7.5+w*2.4));
 float k1=tepe(f1),k2=tepe(f2),k3=tepe(f3);float g=mix(1.,1.55,hiz);ince=k1*.66+k2*.30;float ucu=exp(-u*1.1);
 return b*(1.+.45*hiz)*(1.-.35*ucu)+(.215*k1+.085*k2+.013*k3)*g*(1.-.45*ucu)+ucu*.10*sin(z*2.3+v*1.8)-.11*pow(abs(v),3.)*(1.+.8*sin(u*1.3+z*.8+sign(v)*1.4));}
vec3 kumas(float u,float v,out float ince){vec3 P;vec2 T;orta(u,P,T);vec2 E=vec2(-T.y,T.x);float h=kat(u,v,ince);
 float yan=.16*sin(u*.8+z*.55)+.07*sin(u*1.9+z*1.1);float bur=-.10+.20*sin(u*.46-z*.33+1.)+.09*sin(u*1.0+z*.5);float x=v*gen*(1.-.09*ince+.04*sin(u*1.1+z*.6));
 P.xy+=E*(yan+x*cos(bur));P.z+=h+x*sin(bur);
 if(tut.w>.001){vec2 d=vec2(u-tut.x,(v-tut.y)*gen);float r=length(d);float a=atan(d.y,d.x);float e=exp(-r*1.55);P+=cek*tut.w*e;P.z+=tut.w*(.30*exp(-r*2.6)+.055*sin(a*7.+gu(vec2(a*2.,r))*3.)*r*exp(-r*1.9)*2.2);ince=mix(ince,.5+.5*sin(a*7.),.35*tut.w*e*smoothstep(0.,.4,r));}
 return P;}
`;
const KV=ORT+KUM+`layout(location=0)in vec2 k;uniform float boy;out vec3 vX,vN,vT;out vec3 vU;void main(){float u=k.x*k.x*boy*.55+k.x*boy*.45,v=k.y,i0,i1,i2;vec3 P=kumas(u,v,i0),A=kumas(u+.022,v,i1),B=kumas(u,v+.016,i2);vec3 t=A-P,b=B-P;vN=normalize(cross(b,t));vT=normalize(t);vX=P;vU=vec3(u,v,i0);gl_Position=VP*vec4(P,1.);}`;
const KF=ORT+HAVA+`in vec3 vX,vN,vT;in vec3 vU;out vec4 o;uniform sampler2D d1,d2;uniform float cep,o1,o2,gen,z;
void main(){vec2 q=vec2(vU.y*.70,vU.x*.70/gen);vec2 r1=vec2(q.x,q.y*o1)+vec2(.5,0.),r2=vec2(q.x,q.y*o2)+vec2(.5,0.);
 /* yeni desen uçtan başlar, iplik iplik ilerler */
 float ip=h1(floor(vec2(vU.y*gen*170.,3.)))*.55+gu(vec2(vU.y*5.,vU.x*2.))*1.3+h1(floor(vec2(vU.y*gen*60.,vU.x*46.)))*.35;float y=smoothstep(-.10,.10,cep-vU.x-ip);
 vec3 e1=texture(d1,r1).rgb,e2=texture(d2,r2).rgb;vec3 c=mix(e1,e2,y);float sinir=smoothstep(.75,0.,abs(cep-vU.x-.8))*step(.001,cep)*step(cep,19.);
 vec3 V=normalize(goz-vX),n=normalize(vN);float arka=dot(n,V)<0.?1.:0.;if(arka>.5)n=-n;
 /* dokuma: çözgü ve atkı iplikleri, uzakta kendiliğinden silinir */
 vec2 t=vec2(vU.y*gen*132.,vU.x*132.);float fw=max(length(fwidth(t)),1e-4);float yk1=smoothstep(.9,.25,fw);vec3 T=normalize(vT),B=normalize(cross(n,T));float dk=sin(t.x*6.2832+3.1416*floor(t.y))*yk1,dk2=sin(t.y*6.2832)*yk1;n=normalize(n+B*dk*.13+T*dk2*.09);
 /* ipliğin düzensizliği ışıkta görünür */
 float tel=gu(vec2(vU.y*gen*190.,vU.x*3.))-.5;float tel2=gu(vec2(vU.y*gen*38.,vU.x*1.2))-.5;n=normalize(n+B*(tel*.075+tel2*.05));
 vec3 L=gun,H=normalize(L+V);float nl=dot(n,L);float sar=smoothstep(-.38,.92,nl);float gec=pow(clamp(-nl*.6+.3,0.,1.),1.5);
 float lu=dot(c,vec3(.3,.55,.15));vec3 al=pow(c,vec3(1.5))*1.10;
 float ao=mix(.30,1.08,smoothstep(.03,.60,vU.z));
 /* ipek parıltısı: iplik boyunca yayılan yön bağımlı ışık (iki iplik yönü) */
 float th=dot(T,H),bh=dot(B,H),nh=max(dot(n,H),0.);float s1=exp(-(th*th/.36+bh*bh/.018)/(.02+nh*nh))*step(0.,nl+.25),s2=exp(-(bh*bh/.30+th*th/.03)/(.02+nh*nh))*step(0.,nl+.25);
 float nv=max(dot(n,V),0.);float fr=pow(1.-nv,3.2);vec3 R=reflect(-V,n);vec3 yan=gok(vec3(R.xy,max(R.z,-.1)));if(R.z<0.)yan=mix(yan,vec3(.62,.50,.33),smoothstep(0.,-.35,R.z));
 vec3 isik=vec3(1.18,1.05,.82);vec3 g=al*(isik*sar*1.28+mix(vec3(.30,.26,.18),vec3(.44,.54,.52),.5+.5*n.z)*.50)*ao+al*isik*gec*.35;
 float ps=mix(.62,1.18,smoothstep(.25,.7,lu));
 g+=(al*.80+vec3(.20))*isik*(s1*1.15+s2*.70)*ps*ao;g+=yan*(fr*.42+.045)*mix(vec3(1.),c*1.5,.45)*ao;
 g+=vec3(1.,.92,.70)*sinir*y*(1.-y)*1.1;
 if(arka>.5)g*=vec3(.80,.78,.74);
 float ke=1.-abs(vU.y);float kn=smoothstep(0.,.02,ke);g*=mix(1.18,1.,smoothstep(.0,.045,ke));
 g=1.-exp(-g*1.55);g=pow(g,vec3(.92));g=havala(g,vX);o=vec4(g,1.);}`;
const GKV=`out vec2 v;void main(){v=vec2((gl_VertexID<<1)&2,gl_VertexID&2)*2.-1.;gl_Position=vec4(v,.99999,1.);}`;
const GKF=ORT+HAVA+`in vec2 v;out vec4 o;uniform mat3 yn;void main(){vec3 d=normalize(yn*vec3(v,1.));vec3 c=gok(d);float b=gu(d.xy/max(d.z+.05,.03)*1.1+4.)*.6+gu(d.xy/max(d.z+.05,.03)*2.7)*.4;c+=vec3(.08,.075,.055)*smoothstep(.5,.85,b)*smoothstep(.03,.25,d.z);o=vec4(c+(h1(gl_FragCoord.xy*.013)-.5)/255.,1.);}`;
class S{
  constructor(cv){this.cv=cv;this.g=GL.ac(cv,{alpha:false,antialias:true,preserveDrawingBuffer:true});this.s=DUR[0];this.z=0;this.hiz=0;this.tut=[0,0,0,0];this.cek=[0,0,0];this.d=[0,0];this.cep=0;this.uc=0;cv.addEventListener('webglcontextlost',e=>{e.preventDefault();this.hazir=false})}
  async yukle(){if(!this.g||this.hazir)return;const g=this.g,I=await Promise.all(['yer1','yer2','yer3','yuk','desen'].map(a=>GL.yuk('ipekyolu/'+a+'.webp')));if(this.hazir)return;
    g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL,g.NONE);
    this.P={a:GL.prog(g,AV,AF),k:GL.prog(g,KV,KF),s:GL.prog(g,GKV,GKF)};for(const p of Object.values(this.P))if(!g.getProgramParameter(p.p,g.LINK_STATUS))throw new Error('gölgelendirici');
    this.T=I.slice(0,4).map(i=>GL.doku(g,i,{mip:1}));
    this.D=[0,1,2,3,4,5].map(i=>{const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(I[4],i*640,0,640,640,0,0,512,512);return GL.doku(g,c,{mip:1,tekrar:1})});
    /* yol boyunca kumaşın yüksekliği: arazinin üstünden geçen yumuşak çizgi */
    const c=document.createElement('canvas');c.width=1068;c.height=238;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(I[3],0,0,1068,238);const hy=x.getImageData(0,0,1068,238).data,yk=(X,Yy)=>{const i=Math.min(1067,Math.max(0,Math.round((X/KC-W)/EN*1068))),j=Math.min(237,Math.max(0,Math.round((N-Yy)/BOY*238))),h=hy[(j*1068+i)*4]/255;return h*h*8000*YK};
    const h=Y.map((p,i)=>{let m=0;const q=Y[Math.min(M-1,i+1)],r=Y[Math.max(0,i-1)],l=Math.hypot(q[0]-r[0],q[1]-r[1])||1,e=[-(q[1]-r[1])/l,(q[0]-r[0])/l];for(let k=-6;k<=6;k++)m=Math.max(m,yk(p[0]+e[0]*k*.15,p[1]+e[1]*k*.15));return m});
    const m1=h.map((_,i)=>{let m=0;for(let k=-7;k<=7;k++)m=Math.max(m,h[Math.min(M-1,Math.max(0,i+k))]);return m});this.Y3=Y.map((p,i)=>{let a=0,w=0;for(let k=-26;k<=26;k++){const e=Math.exp(-k*k/260);a+=m1[Math.min(M-1,Math.max(0,i+k))]*e;w+=e}return[p[0],p[1],a/w+.52]});
    const t=this.yo=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA32F,M,1,0,g.RGBA,g.FLOAT,new Float32Array(this.Y3.flatMap(p=>[...p,1])));for(const[a,b]of[[g.TEXTURE_MIN_FILTER,g.NEAREST],[g.TEXTURE_MAG_FILTER,g.NEAREST],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,b);
    /* boylama göre yol: enlem, yol payı, yükseklik, eğim */{const x0=Y[0][0],x1=Y[M-1][0],n=1024,a=(x0-x1)/(n-1),F=new Float32Array(n*4);let j=0;for(let i=0;i<n;i++){const X=x0-i*a;while(j<M-2&&Y[j+1][0]>X)j++;const p=this.Y3[j],q=this.Y3[j+1],u=Math.min(1,Math.max(0,(p[0]-X)/(p[0]-q[0]||1))),l=Math.hypot(q[0]-p[0],q[1]-p[1])||1;F.set([p[1]+(q[1]-p[1])*u,(j+u)/10,p[2]+(q[2]-p[2])*u,Math.abs(q[0]-p[0])/l],i*4)}this.bas=[a,x0,0];const t=this.tb=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA32F,n,1,0,g.RGBA,g.FLOAT,F);for(const k of[g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,k,g.NEAREST)}
    const ag=(n,m,f)=>{const V=new Float32Array((n+1)*(m+1)*2),X=new Uint32Array(n*m*6);let k=0;for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const q=f(i/n,j/m);V[k++]=q[0];V[k++]=q[1]}k=0;for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i,b=a+n+1;X.set([a,a+1,b,a+1,b+1,b],k);k+=6}const va=g.createVertexArray();g.bindVertexArray(va);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,V,g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ELEMENT_ARRAY_BUFFER,X,g.STATIC_DRAW);g.bindVertexArray(null);return[va,k]};
    this.ar=ag(190,240,(a,b)=>[a*2-1,b]);this.ku=ag(90,330,(a,b)=>[b,a*2-1]);this.bos=g.createVertexArray();this.hazir=true}
  kam(){const p=yer(this.s,this.Y3),i=yer(this.s+1.6,this.Y3),e=yer(this.s-1.6,this.Y3),t=nor([i[0]-e[0],i[1]-e[1]]),en=this.cv.width/this.cv.height,K=this.K||(this.K={yan:.40,geri:3.7,yuk:2.9,egim:-.50,fov:.60,sag:-.15});
    const c=Math.cos(-K.yan),s=Math.sin(-K.yan),d=[t[0]*c-t[1]*s,t[0]*s+t[1]*c];/* bakış: gidişin biraz sağına */
    const go=[p[0]-t[0]*K.geri*.55-d[0]*K.geri*.45+d[1]*K.sag,p[1]-t[1]*K.geri*.55-d[1]*K.geri*.45-d[0]*K.sag,p[2]+K.yuk],F=nor([d[0],d[1],K.egim]),Rr=nor(car(F,[0,0,1])),U=car(Rr,F),f=1/Math.tan(K.fov/ (en>.7?1.25:1)),n=.15,uz=60;
    this.goz=go;this.dn=d;const q=[f/en,f];const A=[Rr,U,F.map(v=>-v)],o=A.map(a=>-dot(a,go));
    const V=[];for(let k=0;k<3;k++){const x=A[0][k]*q[0],y=A[1][k]*q[1],z=A[2][k]*(uz+n)/(n-uz),w=-A[2][k];V.push(x,y,z,w)}V.push(o[0]*q[0],o[1]*q[1],o[2]*(uz+n)/(n-uz)+2*uz*n/(n-uz),-o[2]);this.VP=V;this.yn=[...Rr.map(v=>v/q[0]),...U.map(v=>v/q[1]),...F];this.Fw=F}
  /* ekrandaki nokta (0..1) → kumaşta u,v */
  bul(x,y){const X=x*2-1,Yy=1-y*2,m=this.yn,d=[m[0]*X+m[3]*Yy+m[6],m[1]*X+m[4]*Yy+m[7],m[2]*X+m[5]*Yy+m[8]],h=yer(this.s,this.Y3)[2];if(d[2]>-.02)return null;const t=(h-this.goz[2])/d[2],p=[this.goz[0]+d[0]*t,this.goz[1]+d[1]*t];let b=0,e=1e9;for(let i=0;i<M;i++){const q=(Y[i][0]-p[0])**2+(Y[i][1]-p[1])**2;if(q<e){e=q;b=i}}const a=Y[Math.max(0,b-3)],c=Y[Math.min(M-1,b+3)],l=Math.hypot(c[0]-a[0],c[1]-a[1])||1,E=[-(c[1]-a[1])/l,(c[0]-a[0])/l];return{u:this.s+this.ON-b/10,v:Math.max(-1,Math.min(1,((p[0]-Y[b][0])*E[0]+(p[1]-Y[b][1])*E[1])/this.gen)),p}}
  ciz(){const g=this.g;if(!g||!this.hazir)return;this.kam();const uc=this.s+this.ON+this.uc;g.viewport(0,0,this.cv.width,this.cv.height);g.clearDepth(1);g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL);g.disable(g.BLEND);g.clear(g.DEPTH_BUFFER_BIT);
    const kur=(P,L)=>{g.useProgram(P.p);const u=P.u;const f=(n,v)=>{const l=u[n];if(l===undefined)return;if(Array.isArray(v)){if(v.length===2)g.uniform2fv(l,v);else if(v.length===3)g.uniform3fv(l,v);else if(v.length===4)g.uniform4fv(l,v)}else g.uniform1f(l,v)};
      u.VP&&g.uniformMatrix4fv(u.VP,false,this.VP);f('goz',this.goz);f('gun',GUN);f('uz',this.uz);f('z',this.z);f('uc',uc);f('gen',this.gen);f('hiz',this.hiz);f('tut',this.tut);f('cek',this.cek);f('boy',this.boy);f('cep',this.cep);let b=0;for(const n in L)if(u[n]!==undefined){g.activeTexture(g.TEXTURE0+b);g.bindTexture(g.TEXTURE_2D,L[n]);g.uniform1i(u[n],b++)}return f};
    kur(this.P.s,{yk:this.T[3]});this.P.s.u.yn&&g.uniformMatrix3fv(this.P.s.u.yn,false,this.yn);g.bindVertexArray(this.bos);g.depthMask(false);g.drawArrays(g.TRIANGLES,0,3);g.depthMask(true);
    let f=kur(this.P.a,{a:this.T[0],b:this.T[1],c:this.T[2],yk:this.T[3],tb:this.tb});f('bas',this.bas);f('bk',[this.goz[0],this.goz[1],0]);f('dn',this.dn);g.bindVertexArray(this.ar[0]);g.drawElements(g.TRIANGLES,this.ar[1],g.UNSIGNED_INT,0);
    f=kur(this.P.k,{yo:this.yo,yk:this.T[3],d1:this.D[this.d[0]],d2:this.D[this.d[1]]});f('o1',ORAN[this.d[0]]);f('o2',ORAN[this.d[1]]);g.bindVertexArray(this.ku[0]);g.drawElements(g.TRIANGLES,this.ku[1],g.UNSIGNED_INT,0)}
}
const ORAN=[1.203,.545,1.013,1.053,1.09,.615];
Object.assign(S.prototype,{ON:4.5,gen:.92,boy:13,uz:13.5});
return{S,DUR,KENT,ORAN,KC,yer}})();
