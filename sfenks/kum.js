'use strict';
/* Kumdan çıkar: gerçek fotoğrafın derinliği üstünde, gerçek yığılma açısıyla akan kum.
   Birimler metre: X sağ, Y yukarı (zemin 0), Z ileri. Fotoğraf ölçeği 1024x768 (u,v), odak 995, göz 8,8 m */
const Kum=(()=>{
const F=995,HC=8.8,YH=375,XC=512,DX=.28,NX=192,NZ=200,X0=-32,Z0=8,N=NX*NZ,SX0=40,SY0=-560,SW=768,SH=1328;
const ORT=`uniform vec4 g;uniform float t;
float h1(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
float gur(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float bul(vec2 q){return .5*gur(q)+.27*gur(q*2.03+7.3)+.15*gur(q*4.1+3.1)+.08*gur(q*8.3+1.7);}\n`;
/* zemin: fotoğraf */
const FV='out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}';
const FF=ORT+`in vec2 v;uniform sampler2D tF;out vec4 o;void main(){vec2 p=g.xy+v*g.zw;vec3 c=texture(tF,(p-vec2(${SX0}.,${SY0}.))/vec2(${SW}.,${SH}.)).rgb;/* göğün üstü: aynı rengin süren geçişi */float x=(p.x-40.)/768.-.5,y=p.y<0.?-170.*(1.-exp(p.y/170.)):p.y;vec3 s=vec3(0.7025,0.8284,0.9307)+vec3(-0.0948,-0.0740,-0.0322)*x+vec3(-0.3399,-0.2829,-0.1769)*x*x+vec3(0.000367,0.000389,0.000196)*y;c=mix(s,c,smoothstep(10.,80.,p.y));o=vec4(c+(h1(gl_FragCoord.xy)-.5)*.012,1.);}`;
/* kum yüzeyi */
const SV=ORT+`uniform highp sampler2D tH;out vec3 w;out float go,is;
const vec3 G=normalize(vec3(-13.2,19.,7.3));
/* başın ve gövdenin kuma düşen gölgesi: güneşe doğru kaba bir biçimle ölçülür */
float bic(vec3 p){vec3 a=(p-vec3(.7,15.9,38.6))/vec3(4.3,4.3,3.9);float d=(length(a)-1.)*3.9;
 vec2 b=p.xz-vec2(.6,38.8);d=min(d,max(length(b/vec2(1.,.95))-3.1,p.y-13.5));
 vec2 e=vec2(.70,.714),q=p.xz-vec2(-.6,37.6);float s=dot(q,e),y=dot(q,vec2(-e.y,e.x));d=min(d,max(max(abs(y)-mix(5.6,4.4,clamp(p.y/11.,0.,1.)),max(-s,s-40.)),p.y-10.6));return d;}
void main(){ivec2 c=ivec2(gl_VertexID%${NX},gl_VertexID/${NX});vec4 h=texelFetch(tH,c,0);w=vec3(${X0}.+float(c.x)*${DX},h.y,${Z0}.+float(c.y)*${DX});
 float u=${F}.*w.x/w.z+${XC}.,y=${YH}.-${F}.*(w.y-${HC})/w.z;gl_Position=vec4(((u-g.x)/g.z*2.-1.)*w.z,(1.-(y-g.y)/g.w*2.)*w.z,w.z-15.8,w.z);
 is=step(.004,h.x);float l=1.;if(h.x>.01){float s=.5;for(int i=0;i<16;i++){float d=bic(w+G*s);l=min(l,.5+.5*d/(.10+s*.045));s+=max(.45,d*.8);if(l<=0.||s>32.)break;}
  /* kum yığınlarının kendi gölgesi */
  for(int i=1;i<7;i++){float k=float(i*i)*.16+.3;vec3 p=w+G*k;vec2 q=(p.xz-vec2(${X0}.,${Z0}.))/${DX};vec4 z=textureLod(tH,(q+.5)/vec2(${NX}.,${NZ}.),0.);l=min(l,1.-smoothstep(-.05,.30+k*.05,z.y-p.y)*step(.01,z.x));}}
 go=clamp(l,0.,1.);}`;
const SF=ORT+`precision highp sampler2D;in vec3 w;in float go,is;uniform sampler2D tH,tD;uniform float duz;out vec4 o;const vec3 G=normalize(vec3(-13.2,19.,7.3));
vec4 H(vec2 q){return textureLod(tH,q,0.);}
float der(ivec2 c){vec3 d=texelFetch(tD,clamp(c,ivec2(0),ivec2(767)),0).rgb;return (floor(d.r*255.+.5)*256.+floor(d.g*255.+.5))/65535./40.;}
void main(){vec2 m=vec2(${NX}.,${NZ}.),q=((w.xz-vec2(${X0}.,${Z0}.))/${DX}+.5)/m,e=1./m;vec4 h=H(q);
 /* taşın önünde mi: dört komşu derinliğin karışımı, kenar yumuşak olur */
 vec2 f=vec2(${F}.*w.x/w.z+${XC}.-${SX0}.,${YH}.-${F}.*(w.y-${HC})/w.z)-.5;ivec2 c=ivec2(floor(f));vec2 k=fract(f);float z=1./w.z+.00006,on=1.;
 if(f.y>-1.&&f.x>-1.&&f.x<768.){vec4 a=step(vec4(der(c),der(c+ivec2(1,0)),der(c+ivec2(0,1)),der(c+1)),vec4(z));on=mix(mix(a.x,a.y,k.x),mix(a.z,a.w,k.x),k.y);}
 float al=on*smoothstep(.015,.11,h.x)*smoothstep(.10,.30,is);if(al<.01)discard;
 float px=w.z/${F}.*g.z/900.;/* bir pikselin metre karşılığı */
 vec2 gr=vec2(H(q+vec2(e.x,0.)).y-H(q-vec2(e.x,0.)).y,H(q+vec2(0.,e.y)).y-H(q-vec2(0.,e.y)).y)/(2.*${DX});float dik=length(gr);vec2 yo=dik>.02?-gr/dik:vec2(0.,-1.);
 float ak=smoothstep(.0008,.012,h.z),bz=clamp(h.w+ak,0.,1.);
 /* rüzgâr dalgacıkları: sakin yüzeyde */
 vec2 rp=w.xz;float bu=bul(rp*.13)*5.+bul(rp*.55)*.8,fz=dot(rp,vec2(.52,.86))*11.+bu*2.2,ra=(1.-bz)*smoothstep(.55,.18,dik)*smoothstep(.09,.02,px)*smoothstep(.15,.75,gur(rp*.16+4.));
 float dg=sin(fz),dy=cos(fz+.35*dg);vec2 rn=vec2(.52,.86)*dy*.62*ra;
 /* tane ve küçük topaklar */
 float n1=bul(rp*3.1),n2=gur(rp*15.),n3=gur(rp*47.);float s1=smoothstep(.40,.06,px*6.),s2=smoothstep(.40,.06,px*22.);
 vec2 tn=(vec2(bul(rp*3.3+9.),bul(rp*3.3+31.))-.5)*(.36+.7*bz)+(vec2(gur(rp*11.),gur(rp*11.+50.))-.5)*.42*s1*(.5+.7*bz);
 /* akan kum: yokuş aşağı süzülen ince damarlar (akış yönünde ortalanan taneler) */
 float a1=fract(t*.6),a2=fract(t*.6+.5),da=0.;if(ak>.01){for(int i=0;i<7;i++){float b=(float(i)-3.)*.16;da+=mix(gur((rp-yo*(a1*1.9+b))*8.)*.65+gur((rp-yo*(a1*1.9+b))*21.)*.35,gur((rp-yo*(a2*1.9+b)+7.)*8.)*.65+gur((rp-yo*(a2*1.9+b)+7.)*21.)*.35,abs(a1-.5)*2.);}da=(da/7.-.5)*2.6;vec2 yn=vec2(-yo.y,yo.x);tn+=yn*da*ak*.55;}
 vec3 n=normalize(vec3(-gr.x-rn.x-tn.x*.55,1.,-gr.y-rn.y-tn.y*.55));
 float ndl=max(dot(n,G),0.),lam=smoothstep(0.,.95,ndl)*.25+ndl*.86;float gol=go*mix(1.,smoothstep(.0,.10,ndl),1.);
 vec3 A=mix(vec3(.80,.595,.35),vec3(.92,.725,.47),smoothstep(.1,.9,n1));/* küçük taşlar */{vec2 y=rp*2.1,yi=floor(y),yf=fract(y)-.5;float r=h1(yi+5.);vec2 of=(vec2(h1(yi+17.),h1(yi+41.))-.5)*.7;float d=length((yf-of)*vec2(1.,1.5));float b=.05+.09*h1(yi+3.);float ta=step(.80,r)*(1.-h.z*0.)*smoothstep(b,b*.55,d);A=mix(A,vec3(.42,.32,.21)*(.7+.9*smoothstep(.02,-.05,yf.x-of.x)),ta*.75*smoothstep(.05,.02,px)*(1.-ak));}A=mix(A,A*vec3(.90,.84,.76),bz*.55);A*=1.+(n2-.5)*.15*s1+(n3-.5)*.22*s2+da*ak*.32+dg*ra*.06;
 float gk=.5+.5*n.y;vec3 I=vec3(1.16,1.05,.86)*lam*gol+vec3(.235,.275,.335)*gk+vec3(.15,.105,.055)*(1.-gol*.6)*smoothstep(1.4,.1,dik);
 /* taşın dibinde yumuşak karartı */
 float kom=0.;for(int i=0;i<6;i++){float b=float(i)*1.047+.4;vec4 y=H(q+vec2(cos(b),sin(b))*e*2.6);kom+=step(y.x,.012);}I*=1.-.30*kom/6.;
 vec3 C=A*I;C=1.-exp(-C*1.62);C=pow(C,vec3(1./1.55));
 /* uzaklık pusu */
 C=mix(C,vec3(.90,.89,.85),smoothstep(34.,66.,w.z)*.30);C+=(h1(gl_FragCoord.xy+fract(t)*31.)-.5)*.035;
 /* kumul sırtında savrulan ince toz */
 float to=smoothstep(.62,.9,bul(vec2(rp.x*.5-t*2.6,rp.y*.9)))*(1.-ak)*.10*duz;C=mix(C,vec3(.97,.90,.76),to);
 o=vec4(C*al,al);}`;
/* savrulan taneler */
const PV=ORT+`layout(location=0) in vec4 a;layout(location=1) in vec2 b;out float s;uniform float oy;void main(){gl_Position=vec4((a.x-g.x)/g.z*2.-1.,1.-(a.y-g.y)/g.w*2.,0.,1.);gl_PointSize=a.z*oy;s=a.w;}`;
const PF=ORT+`in float s;uniform float oy;out vec4 o;void main(){vec2 q=gl_PointCoord*2.-1.;float d=dot(q,q);if(d>1.)discard;if(s<0.){float a=(1.-d)*(1.-d)*-s;o=vec4(vec3(.90,.80,.62)*a,a);}else{vec3 c=mix(vec3(.62,.45,.25),vec3(.98,.86,.62),clamp(.75-q.y*.5-q.x*.3,0.,1.));float a=smoothstep(1.,.5,d)*min(1.,s);o=vec4(c*a,a);}}`;
/* ilk yüzey: boynuna kadar gömülü */
const yu=(a,b,x)=>{x=(x-a)/(b-a);x=x<0?0:x>1?1:x;return x*x*(3-2*x)};
const hh=(x,y)=>{const s=Math.sin(x*41.3+y*289.1)*43758.5453;return s-Math.floor(s)},gu=(x,y)=>{const i=Math.floor(x),j=Math.floor(y);let f=x-i,k=y-j;f=f*f*(3-2*f);k=k*k*(3-2*k);return(hh(i,j)*(1-f)+hh(i+1,j)*f)*(1-k)+(hh(i,j+1)*(1-f)+hh(i+1,j+1)*f)*k};
const ilkY=(x,z)=>{const r=Math.hypot(x-.5,(z-39)*.9),y=5.1+7.0*yu(9,37,z)-3.1*yu(41,64,z);let h=y-1.5*yu(5,24,r)-.6*yu(20,40,-x)+.75*Math.exp(-(((x-9)/7)**2+((z-40)/7)**2));h+=(gu(x*.13+3,z*.15)-.5)*1.5+(gu(x*.34,z*.38+9)-.5)*.42;h-=.9*Math.exp(-(((x-.2)/4.4)**2+((z-34.5)/2.6)**2));return Math.max(h,.5)};
class S{
 constructor(c){this.c=c;const g=this.g=GL.ac(c,{alpha:false,antialias:true,preserveDrawingBuffer:true});if(!g)return;
  this.A=GL.prog(g,FV,FF);this.B=GL.prog(g,SV,SF);this.P=GL.prog(g,PV,PF);this.va=g.createVertexArray();
  const I=new Uint16Array((NX-1)*(NZ-1)*6);let n=0;for(let j=NZ-2;j>=0;j--)for(let i=0;i<NX-1;i++){const a=j*NX+i,b=a+NX;I[n++]=a;I[n++]=a+1;I[n++]=b;I[n++]=b;I[n++]=a+1;I[n++]=b+1}
  this.nI=n;g.bindVertexArray(this.va);const ib=g.createBuffer();g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,ib);g.bufferData(g.ELEMENT_ARRAY_BUFFER,I,g.STATIC_DRAW);
  this.pv=g.createVertexArray();g.bindVertexArray(this.pv);this.pb=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,this.pb);this.pd=new Float32Array(1400*4);g.bufferData(g.ARRAY_BUFFER,this.pd,g.DYNAMIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,4,g.FLOAT,false,0,0);g.bindVertexArray(null);
  this.T=new Float32Array(N);this.s=new Float32Array(N);this.h=new Float32Array(N);this.ak=new Float32Array(N);this.bz=new Float32Array(N);this.ilk=new Float32Array(N);this.V=new Float32Array(N*4);this.tan=[];this.akis=0;this.gr=[92,-360,600,1128]}
 async yukle(){const g=this.g,[f,d,y]=await Promise.all(['sahne','derin','yer'].map(n=>GL.yuk('sfenks/'+n+UZANTI_(n))));this.tF=GL.doku(g,f);
  g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL,g.NONE);this.tD=GL.doku(g,d);for(const q of[g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,q,g.NEAREST);g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL,g.BROWSER_DEFAULT_WEBGL);
  const c=document.createElement('canvas');c.width=NX;c.height=NZ;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(y,0,0);const p=x.getImageData(0,0,NX,NZ).data;for(let i=0;i<N;i++)this.T[i]=(p[i*4]*256+p[i*4+1])/65535*24;
  for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const k=j*NX+i;this.ilk[k]=Math.max(0,ilkY(X0+i*DX,Z0+j*DX)-this.T[k])}
  this.tH=g.createTexture();g.bindTexture(g.TEXTURE_2D,this.tH);g.texStorage2D(g.TEXTURE_2D,1,g.RGBA16F,NX,NZ);for(const[a,b]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,b);
  this.bas();this.hazir=1}
 bas(k=1){for(let i=0;i<N;i++){this.s[i]=this.ilk[i]*k;this.ak[i]=0;this.bz[i]=0}this.tan.length=0;for(let i=0;i<12;i++)this.kay();this.ak.fill(0);this.yaz()}
 /* yığılma açısı: durağan kum 34°, akmaya başlayan kum 30° */
 kay(){const{s,T,h,ak}=this;for(let i=0;i<N;i++)h[i]=T[i]+s[i];
  const D=[[1,0,1],[0,1,1],[1,1,1.414],[-1,1,1.414]];let top=0;for(const[a,b,l]of D){const o=b*NX+a,st=.674*DX*l,ha=.575*DX*l,q=l>1.1?.14:.20;
   for(let j=0;j<NZ-b;j++){const i0=j*NX+(a<0?1:0),i1=j*NX+NX-(a>0?1:0);for(let i=i0;i<i1;i++){const k=i+o,d=h[i]-h[k];if(d>ha){if(s[i]>0){const e=d-(ak[i]>.0015?ha:st);if(e>0){const m=Math.min(s[i],e*q);s[i]-=m;s[k]+=m;h[i]-=m;h[k]+=m;ak[i]+=m*.35;ak[k]+=m*.35;top+=m}}}else if(-d>ha){if(s[k]>0){const e=-d-(ak[k]>.0015?ha:st);if(e>0){const m=Math.min(s[k],e*q);s[k]-=m;s[i]+=m;h[k]-=m;h[i]+=m;ak[k]+=m*.35;ak[i]+=m*.35;top+=m}}}}}}
  return top}
 /* ekrandaki noktadan kuma ışın */
 bul(u,v){for(let z=12;z<62;z+=.25){const x=(u-XC)/F*z,y=HC-(v-YH)/F*z,i=Math.round((x-X0)/DX),j=Math.round((z-Z0)/DX);if(i<0||i>=NX||j<0||j>=NZ)continue;const k=j*NX+i;if(y<=this.T[k]+this.s[k])return[x,z,this.s[k]]}return null}
 kaz(x,z,r,m,vx,vz){const{s,bz,ak}=this,n=Math.ceil(r/DX),ci=(x-X0)/DX,cj=(z-Z0)/DX;for(let j=Math.max(1,Math.floor(cj)-n);j<=Math.min(NZ-2,cj+n);j++)for(let i=Math.max(1,Math.floor(ci)-n);i<=Math.min(NX-2,ci+n);i++){const d=Math.hypot(i-ci,j-cj)*DX/r;if(d>=1)continue;const k=j*NX+i,q=Math.min(s[k],m*(1-d*d)*(1-d*d)*(.7+.6*R()));s[k]-=q;bz[k]=Math.min(1,bz[k]+q*2.5);
   /* bir kısmı parmağın gittiği yana yığılır */
   const a=Math.round(i+vx*(2.2/DX)),b=Math.round(j+vz*(2.2/DX));if(a>0&&a<NX-1&&b>0&&b<NZ-1&&(vx||vz)){const y=b*NX+a;s[y]+=q*.38;bz[y]=Math.min(1,bz[y]+q);ak[y]+=q*.05}}}
 /* bütün kumu indir: oran 0-1, yön önden arkaya */
 indir(dt,p){const{s,bz,ak}=this;for(let j=0;j<NZ;j++){const on=yu(0,.30,p*1.35-j/NZ*.42);for(let i=0;i<NX;i++){const k=j*NX+i;if(s[k]<=0)continue;const q=Math.min(s[k],dt*on*(1.7+1.5*this.gu[k]));s[k]-=q;bz[k]=Math.min(1,bz[k]+q*.8);ak[k]+=q*.045}}}
 gom(dt){const{s,bz,ilk}=this;for(let i=0;i<N;i++){const d=ilk[i]-s[i];s[i]+=d>0?Math.min(d,dt*(3.2+3*this.gu[i])):Math.max(d,-dt*4);bz[i]*=1-dt*.9}}
 yuru(dt){if(!this.gu){this.gu=new Float32Array(N);for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++)this.gu[j*NX+i]=gu(i*.09,j*.09)*.6+gu(i*.31+5,j*.27)*.4}
  const ak=this.ak,q=Math.exp(-dt*5.5);for(let i=0;i<N;i++){ak[i]*=q;if(ak[i]>.0009)this.bz[i]=Math.min(1,this.bz[i]+ak[i]*4)}let t=0;for(let i=0;i<4;i++)t+=this.kay();this.akis+=(t-this.akis)*.2;
  for(const p of this.tan){p.t+=dt;p.x+=p.a*dt;p.y+=p.b*dt;if(p.z>9){p.a*=1-dt*1.5;p.b-=dt*6}else{p.b+=dt*620;p.a*=1-dt*.8}}this.tan=this.tan.filter(p=>p.t<p.o)}
 sac(u,v,vx,vy,n){for(let i=0;i<n&&this.tan.length<1300;i++){const a=R()*6.28,k=R();this.tan.push({x:u+Math.cos(a)*22*k,y:v+Math.sin(a)*12*k,a:vx*(.25+.5*R())+Math.cos(a)*60*k,b:-60-190*R()*R()+vy*.25,z:.45+R()*R()*1.2,t:0,o:.5+R()*.5})}if(R()<.5&&this.tan.length<1340)this.tan.push({x:u+(R()-.5)*30,y:v,a:vx*.22,b:-26,z:46+R()*50,t:0,o:1.2+R()*.8})}
 toz(){/* çok akan yerden kalkan ince toz */for(let d=0;d<14;d++){const k=(R()*N)|0;if(this.ak[k]>.010&&this.s[k]>.05&&this.tan.length<1360){const x=X0+(k%NX)*DX,z=Z0+((k/NX)|0)*DX,y=this.T[k]+this.s[k],i=Math.round((XC+F*x/z)),j=Math.round(YH-F*(y-HC)/z);this.tan.push({x:i,y:j,a:14+R()*16,b:-10,z:30+R()*55,t:0,o:1+R()*.8})}}}
 yaz(){const{s,T,V,ak,bz}=this;for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const k=j*NX+i,a=k*4,q=s[k];let y=T[k]+q;if(q<=.004){let t=0,n=0;for(let b=j?-1:0;b<=(j<NZ-1?1:0);b++)for(let c=i?-1:0;c<=(i<NX-1?1:0);c++){const o=k+b*NX+c;if(s[o]>.004){t+=T[o]+s[o];n++}}if(n)y=t/n}V[a]=q;V[a+1]=y;V[a+2]=ak[k];V[a+3]=bz[k]}this.kirli=1}
 cer(W,H,z=1,kx=0){const as=H/W,w=Math.min(600,SH/as)*z,h=w*as;this.gr=[392-w*.5+kx,768-h,w,h]}
 ciz(t,duz=1){const g=this.g,c=this.c;if(!g||!this.hazir||g.isContextLost())return;g.viewport(0,0,c.width,c.height);g.disable(g.DEPTH_TEST);g.disable(g.BLEND);g.depthMask(true);g.clear(g.DEPTH_BUFFER_BIT);g.bindVertexArray(this.va);
  const kur=P=>{g.useProgram(P.p);g.uniform4fv(P.u.g,this.gr);P.u.t&&g.uniform1f(P.u.t,t%600)},dk=(P,ad,i,T)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,T);P.u[ad]&&g.uniform1i(P.u[ad],i)};
  if(this.kirli){g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.tH);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);g.texSubImage2D(g.TEXTURE_2D,0,0,0,NX,NZ,g.RGBA,g.FLOAT,this.V);this.kirli=0}
  kur(this.A);dk(this.A,'tF',0,this.tF);g.drawArrays(g.TRIANGLES,0,3);
  g.enable(g.DEPTH_TEST);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);kur(this.B);dk(this.B,'tH',0,this.tH);dk(this.B,'tD',1,this.tD);g.uniform1f(this.B.u.duz,duz);g.drawElements(g.TRIANGLES,this.nI,g.UNSIGNED_SHORT,0);g.disable(g.DEPTH_TEST);
  if(this.tan.length){const n=Math.min(1400,this.tan.length),d=this.pd;this.tan.slice(0,n).forEach((p,i)=>{const k=1-p.t/p.o;d[i*4]=p.x;d[i*4+1]=p.y;d[i*4+2]=p.z>9?p.z*(1+p.t*.8):p.z*1.5;d[i*4+3]=p.z>9?-.16*Math.sin(Math.PI*Math.min(1,p.t/p.o)):k*2.2});kur(this.P);g.uniform1f(this.P.u.oy,c.width/this.gr[2]);g.bindVertexArray(this.pv);g.bindBuffer(g.ARRAY_BUFFER,this.pb);g.bufferSubData(g.ARRAY_BUFFER,0,d,0,n*4);g.drawArrays(g.POINTS,0,n);g.bindVertexArray(null)}g.disable(g.BLEND)}
}
return{S}})();
