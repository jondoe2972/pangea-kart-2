/* teras.js: gerçek teras fotoğrafının üstünde akan sıcak su. Su taşın eğimini izler, havuzlar sırayla dolar ve kenarından taşar; geçtiği yer kireçle beyazlar. */
'use strict';
const TV='out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}';
const GUR=`float h1(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
float g2(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 q){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*g2(q);q=q*2.03+vec2(17.1,9.3);a*=.5;}return s;}
float isk(vec2 p,float t){p=mod(p,6.2831853)-250.;vec2 i=p;float c=1.;for(int n=0;n<4;n++){float T=t*(1.-3.5/float(n+1));i=p+vec2(cos(T-i.x)+sin(T+i.y),sin(T-i.y)+cos(T+i.x));c+=1./length(vec2(p.x/(sin(i.x+T)/.005),p.y/(cos(i.y+T)/.005)));}c/=4.;c=1.17-pow(c,1.4);return clamp(pow(abs(c),8.),0.,1.);}`;
const TF=`in vec2 v;out vec4 o;uniform sampler2D a,m,s;uniform vec2 uo,us;uniform float t,ip;${GUR}
void main(){vec2 u=uo+v*us;vec4 S=texture(s,u);float f=S.r,B=(texture(m,u).b*255.-128.)/3.;/* içeride 0..40 */
 vec3 T=texture(a,u).rgb;float l=dot(T,vec3(.3,.59,.11));float gok=smoothstep(.330,.322,u.y)*smoothstep(.10,.2,T.b-T.r);
 float ns=fb(u*vec2(70.,120.));
 /* kireç: geçilen yer beyazlar */
 float K=smoothstep(.06,.58,S.g+(fb(u*vec2(34.,30.))-.5)*.62+(ns-.5)*.3)*smoothstep(.02,.2,S.g)*(1.-gok);vec3 ak=mix(vec3(.46,.62,.71),vec3(1.,1.,.985),smoothstep(.06,.66,l))*(.20+.80*pow(l,.60));vec3 c=mix(T,ak,K*.94);
 /* duvardan ve yamaçtan süzülen su */
 float w=fb(vec2(u.x*46.+3.*g2(u*vec2(20.,9.)),u.y*30.));float ak1=g2(vec2(u.x*230.+w*7.,u.y*52.-t*7.)),ak2=g2(vec2(u.x*120.+w*5.,u.y*26.-t*4.6));float cz=ak1*.55+ak2*.45;
 float su=smoothstep(.06,.34,f+(cz-.5)*.46*smoothstep(0.,.12,f));
 vec2 e=vec2(ip,0.);float lx=dot(texture(a,u+e.xy).rgb-texture(a,u-e.xy).rgb,vec3(.33)),ly=dot(texture(a,u+e.yx).rgb-texture(a,u-e.yx).rgb,vec3(.33));
 vec3 sc=c*vec3(.86,.955,.98)+vec3(.0,.02,.03);sc*=mix(vec3(1.),vec3(.74,.90,.93),.75*smoothstep(.62,.25,cz));sc+=pow(cz,3.)*vec3(.62,.70,.72)*(.5+f);sc+=max(0.,-lx-ly)*.9*vec3(.8,.95,1.);c=mix(c,sc,su*(1.-gok)*.9);
 /* gökten dökülen su */
 float gs=smoothstep(.12,.60,f+(cz-.5)*.7*smoothstep(0.,.25,f))*gok;c=mix(c,vec3(.80,.94,.96)+pow(cz,3.)*.4,gs*.80);
 /* havuz */
 float d=B/40.,L=S.b;float kiyi=d-(1.-L)*.95+(ns-.5)*.07*(1.-L);float hv=smoothstep(0.,.055,kiyi)*step(.01,L)*smoothstep(-.3,1.2,B);
 if(hv>0.){vec2 p=u*vec2(1.,2.16);float dp=clamp(kiyi*1.25,0.,1.);
  float g0=g2(p*vec2(60.,120.)+vec2(t*.9,t*.5)),gx=g2(p*vec2(60.,120.)+vec2(.8+t*.9,t*.5))-g0,gy=g2(p*vec2(60.,120.)+vec2(t*.9,.8+t*.5))-g0;float h0=g2(p*vec2(150.,330.)-vec2(t*1.3,t*.8));vec2 n=vec2(gx,gy)*.9+vec2(h0-.5)*.18;
  vec3 z=texture(a,u+n*.0055*dp).rgb;float zl=dot(z,vec3(.3,.59,.11));vec3 zm=mix(vec3(.72,.80,.80),vec3(1.),smoothstep(.12,.55,zl))*(.52+.56*pow(zl,.5));
  vec3 q=zm*exp(-vec3(1.55,.36,.27)*dp*1.15);q=mix(q,vec3(.40,.77,.82),.40*dp);
  q+=isk(p*vec2(95.,170.)+n*1.6,t*.55)*vec3(.55,.60,.52)*(1.-.35*dp)*.42*smoothstep(.1,.7,g2(p*vec2(16.,30.)));
  float fr=.16+.26*smoothstep(.9,0.,d)+.10*sin(p.y*90.+g0*3.)*(1.-dp);q=mix(q,mix(vec3(.60,.82,.88),vec3(.93,.98,.99),clamp(.5+n.y*3.2,0.,1.)),fr);
  float pr=pow(clamp(g2(p*vec2(300.,820.)-vec2(t*2.,t*1.2))*.62+g0*.5,0.,1.),14.)*smoothstep(.35,.85,g2(p*vec2(14.,40.)+t*.2));q+=pr*1.8;
  q+=smoothstep(.10,.0,abs(kiyi-.02))*.16*(1.-L*.6);q+=f*.3*cz;
  c=mix(c,q,hv);}
 /* buhar */
 float bu=0.;for(int i=1;i<6;i++){float y=float(i)*.021;vec4 q=texture(s,u+vec2((fb(vec2(u.x*7.,u.y*9.+t*.12))-.5)*.05,y));bu+=(q.a*.9+q.r*.35)*(1.-float(i)*.13);}
 float du=fb(vec2(u.x*6.+fb(u*vec2(5.,9.)+vec2(0.,t*.16))*1.6,u.y*11.+t*.34));bu*=smoothstep(.30,.74,du)*.52;bu+=smoothstep(.10,0.,abs(u.y-.335))*.16*smoothstep(.35,.8,du);c=mix(c,vec3(.965,.985,.99),clamp(bu,0.,.72));
 c=mix(c,vec3(.04,.25,.31),.72*smoothstep(.915,1.,v.y));o=vec4(c,1.);}`;
class Teras{constructor(c){this.c=c;this.p=null;this.oto=0;this.dok=0;this.bos=0;this.dolu=0}
 async kur(){if(this.g||this.yok)return;const g=this.g=GL.ac(this.c,{preserveDrawingBuffer:true,alpha:false});if(!g){this.yok=1;return}
  try{const[a,b]=await Promise.all([GL.yuk('pamukkale/teras.webp'),GL.yuk('pamukkale/terasm.webp')]);this.R=[a.width,a.height];this.ta=GL.doku(g,a,{mip:1});this.tm=GL.doku(g,b);const w=this.w=b.width,h=this.h=b.height,k=document.createElement('canvas');k.width=w;k.height=h;const x=k.getContext('2d',{willReadFrequently:true});x.drawImage(b,0,0);this.hazirla(x.getImageData(0,0,w,h).data)}catch(e){this.yok=1;return}
  this.P=GL.prog(g,TV,TF);this.va=g.createVertexArray();this.ts=g.createTexture();g.bindTexture(g.TEXTURE_2D,this.ts);g.texStorage2D(g.TEXTURE_2D,1,g.RGBA8,this.w,this.h);[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]].forEach(q=>g.texParameteri(g.TEXTURE_2D,...q));this.iyi=1}
 hazirla(D){const w=this.w,h=this.h,N=w*h,id=this.id=new Uint8Array(N),nx=this.nx=new Float32Array(N),sx=this.sx=new Int8Array(N);let H=0;for(let i=0;i<N;i++){id[i]=Math.round(D[i*4]/12);if(id[i]>H)H=id[i];const a=D[i*4+1]/255*Math.PI,cx=Math.cos(a),cy=Math.max(.02,Math.sin(a));nx[i]=Math.abs(cx)/(Math.abs(cx)+cy);sx[i]=cx<0?-1:1}
  this.H=H;this.f=new Float32Array(N);this.k=new Float32Array(N);this.V=new Float32Array(H+1);this.C=new Float32Array(H+1);this.b=new Uint8Array(N*4);this.bh=new Float32Array(N);for(let i=0;i<N;i++)this.C[id[i]]++;for(let j=1;j<=H;j++)this.C[j]=this.C[j]*.42+30;this.C[0]=1;
  /* taşma ağzı: havuzun ön kenarındaki hücreler, suyun az çok geçtiği yerler */
  this.ag=[...Array(H+1)].map(()=>[]);for(let i=w;i<N-w;i++)if(!id[i]&&id[i-w]){const s=Math.sin((i%w)*.9+id[i-w]*3)*.5+Math.sin((i%w)*.37+id[i-w])*.5;this.ag[id[i-w]].push([i,Math.max(.05,.55+s)])}this.ag.forEach(a=>{const t=a.reduce((q,e)=>q+e[1],0)||1;a.forEach(e=>e[1]/=t)});
  /* her hücreye en yakın havuzun düzeyi */const e=this.ey=Uint8Array.from(id);for(let n=0;n<4;n++){const q=Uint8Array.from(e);for(let i=w+1;i<N-w-1;i++)if(!q[i])e[i]=q[i-1]||q[i+1]||q[i-w]||q[i+w]}}
 boyut(M){if(!this.iyi)return;tuval(this.c,M,2);const A=M.W/M.H,I=this.R[0]/this.R[1];this.us=A>I?[1,I/A]:[A/I,1];this.uo=[(1-this.us[0])*.5,(1-this.us[1])*.35]}
 adim(dt){const{w,h,id,nx,sx,f,k,V,C}=this,N=w*h;
  if(this.src){const[X,Y]=this.src,r=4;for(let y=-2;y<=2;y++)for(let x=-r;x<=r;x++){const a=X+x,b=Y+y;if(a<1||b<0||a>w-2||b>h-2)continue;const i=b*w+a,q=.17*this.guc*Math.exp(-x*x/7)*(.6+.8*R());if(id[i])V[id[i]]+=q;else f[i]+=q}}
  for(let y=h-2;y>=0;y--){const o=y*w;for(let x=0;x<w;x++){const i=o+x,a=f[i];if(a<.004)continue;let q=Math.max(0,a-.012)*(a>1?.92:.74);const j=q*nx[i],d=q-j;f[i]=a-q;let n=i+w;if(id[n])V[id[n]]+=d;else f[n]+=d;const X=x+sx[i];if(X<0||X>=w)continue;n=o+X;if(id[n])V[id[n]]+=j;else f[n]+=j}}
  for(let i=N-w;i<N;i++)f[i]=0;
  for(let j=1;j<=this.H;j++){let E=V[j]-C[j];if(E>0){E=Math.min(E,V[j]*.03);V[j]-=E;for(const[a,q]of this.ag[j])f[a]+=E*q}}}
 her(t,dt){if(!this.iyi)return;dt=Math.min(dt,.05);const{w,h,id,ey,f,k,V,C,b}=this,N=w*h;let p=this.p;this.guc=1.3;if(!p&&this.oto>0){this.oto-=dt;p=[.36+.10*Math.sin(this.oto*1.3),.31];this.guc=.8}
  this.src=p?[Math.round(p[0]*w),Math.round(kis(p[1],0,.97)*h)]:null;if(this.p){this.dok+=dt;this.bos=0}else this.bos+=dt;
  this.ar=(this.ar||0)+dt*200;let n=Math.min(8,this.ar|0);this.ar-=n;if(this.ar>8)this.ar=0;while(n-->0)this.adim();
  let D=0;for(let j=1;j<=this.H;j++){if(V[j]>=C[j]*.985)D++;V[j]=Math.max(0,V[j]-C[j]*dt*(p?0:.006))}this.dolu=D;
  const bh=this.bh,sn=1-dt*.55;for(let i=0;i<N;i++){const a=f[i];if(a>0)f[i]=a*sn-dt*.002;if(f[i]<0)f[i]=0;const e=id[i],l=e?Math.min(1,V[e]/C[e]):0,y=e?l:Math.min(1,a*2.4);if(y>.03&&k[i]<1)k[i]=Math.min(1,k[i]+dt*(e?.6*y:.55+a*3.));bh[i]+=(y-bh[i])*dt*1.1;
   const q=i*4,E=ey[i];b[q]=Math.min(255,Math.sqrt(a)*230);b[q+1]=k[i]*255;b[q+2]=E?Math.min(255,V[E]/C[E]*255):0;b[q+3]=bh[i]*255}
  /* kireç kenarı yumuşasın */for(let s=0;s<700;s++){const i=1+w+(R()*(N-2*w-2)|0),m=Math.max(k[i-1],k[i+1],k[i-w]);if(m>k[i])k[i]+=(m-k[i])*.12}
  const g=this.g,u=this.P.u;g.bindTexture(g.TEXTURE_2D,this.ts);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,false);g.texSubImage2D(g.TEXTURE_2D,0,0,0,w,h,g.RGBA,g.UNSIGNED_BYTE,b);
  g.bindFramebuffer(g.FRAMEBUFFER,null);g.viewport(0,0,this.c.width,this.c.height);g.useProgram(this.P.p);g.bindVertexArray(this.va);[['a',this.ta],['m',this.tm],['s',this.ts]].forEach(([n,q],i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,q);g.uniform1i(u[n],i)});g.activeTexture(g.TEXTURE0);g.uniform2f(u.uo,...this.uo);g.uniform2f(u.us,...this.us);g.uniform1f(u.t,t);g.uniform1f(u.ip,1.6/this.R[0]);g.drawArrays(g.TRIANGLES,0,3)}
 /* ekran noktası (0–1) → fotoğraf */
 yer(x,y){return[this.uo[0]+x*this.us[0],this.uo[1]+y*this.us[1]]}
}
