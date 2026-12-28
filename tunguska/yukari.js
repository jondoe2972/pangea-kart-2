/* Ormanın yukarıdan görünen canlı sahnesi (WebGL 2). Ağaçlar gerçek gövdeler olarak çizilir; gölgeleri güneşin yönüne göre yere düşer. */
'use strict';
const Yukari=(()=>{
const GUN=(()=>{const a=128*Math.PI/180,e=27*Math.PI/180;return[Math.cos(a)*Math.cos(e),Math.sin(a)*Math.cos(e),Math.sin(e)]})();
const ISIK=`uniform vec3 su,goz;uniform vec4 dal_;uniform float bey;/* dal_: dalga yarıçapı, toz, ortadaki ışık, ışığın genişliği */
vec3 son(vec3 c,vec3 w){float d=length(w.xy);c+=vec3(1.,.90,.74)*dal_.z*exp(-d*d/(2.*dal_.w*dal_.w))*(vec3(dot(c,vec3(.33)))*1.5+c*.7+.10);float g=(d-dal_.x)/11.;c=mix(c,vec3(.80,.77,.72),dal_.y*exp(-g*g));
 float uz=length(goz-w);c=mix(c,vec3(.80,.82,.90),1.-exp(-max(uz-170.,0.)*.0010));c=c*(1.+c*.12)/(1.+c*.18);return mix(c,vec3(1.,.985,.95),bey);}`;
const VS=(tur)=>`layout(location=0)in vec3 p;layout(location=1)in vec3 n;layout(location=2)in vec3 u;layout(location=3)in vec4 A;layout(location=4)in vec4 B;uniform mat4 M;uniform vec3 su;uniform float gol;out vec3 w,N,U;out vec2 C;
 vec3 don(vec3 q){float c=cos(A.w),s=sin(A.w);q=vec3(q.x*c+q.z*s,q.y,-q.x*s+q.z*c);c=cos(A.z);s=sin(A.z);return vec3(q.x*c-q.y*s,q.x*s+q.y*c,q.z);}
 void main(){vec3 q=p*B.x;${tur?'q.xy*=max(B.z,.001);':''}w=don(q)+vec3(A.xy,B.y);N=don(n);U=u;C=vec2(B.z,B.w);if(gol>.5){float z=max(w.z,0.);w=vec3(w.xy-su.xy/su.z*z,.03);}gl_Position=M*vec4(w,1.);}`;
const FG=`in vec3 w,N,U;in vec2 C;uniform sampler2D kab;uniform float gol;out vec4 o;${ISIK}
 void main(){if(gol>.5){o=vec4(.030,.036,.066,.60);return;}vec3 n=normalize(N);float t=texture(kab,vec2(U.x*.9+C.y*7.,U.y*.33+C.y*3.)).r;t=mix(.55,1.25,t);
  vec3 r=mix(vec3(.80,.78,.75)*mix(.55,1.12,fract(C.y*17.3)),vec3(.30,.235,.19),C.x*.9)*t;r=mix(r,vec3(.255,.175,.125)*t*(.7+.5*fract(C.y*9.)),clamp(U.z,0.,1.));
  float l=max(dot(n,su),0.);vec3 g=r*(l*vec3(1.42,1.26,1.04)+mix(vec3(.26,.25,.24),vec3(.50,.54,.66),n.z*.5+.5));g*=mix(.50,1.,smoothstep(0.,.5,w.z));o=vec4(son(g,w),1.);}`;
const FT=`in vec3 w,N,U;in vec2 C;uniform sampler2D kab;uniform float gol;out vec4 o;${ISIK}
 void main(){vec4 t=texture(kab,vec2(U.x,1.-U.y));if(gol>.5){if(t.a<.35)discard;o=vec4(.030,.036,.066,.60);return;}float a=(t.a-.36)/max(fwidth(t.a),.0001)+.5;if(a<.05)discard;
  float y=dot(t.rgb,vec3(.33));vec3 r=mix(mix(vec3(.22,.36,.10),vec3(.42,.52,.13),C.y),vec3(.095,.20,.095),step(.80,C.y))*mix(.45,1.65,smoothstep(.10,.55,y))*mix(.50,1.12,smoothstep(0.,.75,U.y));vec3 n=normalize(N);float l=max(dot(n,su)*.65+.35,0.);
  vec3 g=r*(l*vec3(1.45,1.30,1.02)+vec3(.30,.34,.42));o=vec4(son(g,w),clamp(a,0.,1.));}`;
const VZ='layout(location=0)in vec2 p;uniform mat4 M;out vec3 w;void main(){w=vec3(p*900.,0.);gl_Position=M*vec4(w,1.);}';
const FZ=`in vec3 w;uniform sampler2D kab;uniform float can;out vec4 o;${ISIK}
 float h(vec2 q){q=fract(q*vec2(.1031,.1030));q+=dot(q,q.yx+33.33);return fract((q.x+q.y)*q.x);}float gu(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}float bu(vec2 q){return gu(q)*.55+gu(q*2.1+7.)*.3+gu(q*4.3+3.)*.15;}
 void main(){vec3 a=texture(kab,w.xy/48.+.5).rgb,b=texture(kab,mat2(.8,.6,-.6,.8)*w.xy/57.+.23).rgb;vec3 c=mix(a,b,smoothstep(.44,.56,bu(w.xy/21.+40.)));c*=c;/* doğrusal */
  float m=bu(w.xy/46.+11.),k=bu(w.xy/33.+71.);c*=1.75;c=mix(c,vec3(dot(c,vec3(.34)))*vec3(1.32,1.30,1.16),smoothstep(.50,.72,m)*.75*(1.-.7*can));c*=mix(vec3(1.),vec3(.62,.50,.42),smoothstep(.56,.74,k)*(1.-.6*can));c*=mix(vec3(1.),vec3(.70,.92,.52),can*.8);o=vec4(son(sqrt(max(c,0.))*sqrt(max(c,0.))*1.,w),1.);}`;
const carp=(a,b)=>{const o=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+j]*b[i*4+k];o[i*4+j]=s}return o};
const DON=`vec3 _g(vec3 c){return pow(max(c,0.),vec3(.4545));}`;
return class{
  constructor(c){this.c=c;const g=this.g=GL.ac(c,{antialias:true,stencil:true,depth:true,alpha:false});if(!g)return;this.kur()}
  kur(){const g=this.g,son=f=>f.replace('out vec4 o;','out vec4 o_;vec4 o;'+DON).replace(/\}\s*$/,'')+'o_=vec4(_g(o.rgb),o.a);}';
    const gv=f=>son(f).replace(/if\(gol>\.5\)\{o=(vec4\([^;]*\));return;\}/,'if(gol>.5){o_=$1;return;}').replace(/discard;o=(vec4\([^;]*\));return;\}/,'discard;o_=$1;return;}');
    this.pg=GL.prog(g,VS(0),gv(FG));this.pt=GL.prog(g,VS(1),gv(FT));this.pz=GL.prog(g,VZ,son(FZ));
    this.zv=g.createVertexArray();g.bindVertexArray(this.zv);const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
    this.ib=g.createBuffer();const T=[8,21,38,59];this.ag=[];
    for(let i=0;i<4;i++){const y=Orman.govde(T[i],1),u=Orman.govde(T[i],0);this.ag.push([this.vao(y),this.vao(u),this.vao(Orman.tac(y)),this.vao(Orman.tac(y,2))])}
    this.A=Orman.yerler(300,.052);const n=this.A.length;this.t=Float32Array.from(this.A,a=>a[3]);this.D=new Float32Array(n*8);this.say=0;g.clearColor(.8,.82,.9,1)}
  vao(O){const g=this.g,v=g.createVertexArray(),n=O.p.length/3,d=new Float32Array(n*9);for(let i=0;i<n;i++)d.set([O.p[i*3],O.p[i*3+1],O.p[i*3+2],O.n[i*3],O.n[i*3+1],O.n[i*3+2],O.u[i*3],O.u[i*3+1],O.u[i*3+2]],i*9);g.bindVertexArray(v);const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,d,g.STATIC_DRAW);for(let k=0;k<3;k++){g.enableVertexAttribArray(k);g.vertexAttribPointer(k,3,g.FLOAT,false,36,k*12)}
    const e=g.createBuffer();g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,e);g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint16Array(O.i),g.STATIC_DRAW);g.enableVertexAttribArray(3);g.enableVertexAttribArray(4);g.vertexAttribDivisor(3,1);g.vertexAttribDivisor(4,1);g.bindVertexArray(null);return{v,n:O.i.length}}
  async yukle(){const g=this.g,[a,b,c]=await Promise.all(['zemin','kabuk','dal'].map(k=>GL.yuk(`tunguska/${k}.avif`)));this.zt=GL.doku(g,a,{tekrar:1,mip:1});this.kt=GL.doku(g,b,{tekrar:1,mip:1});this.dt=GL.doku(g,c,{mip:1});this.hazir=1}
  /* bakış: x,y yerdeki nokta; h yükseklik; e eğim (rad); d dönüş */
  kamera(o,en,boy){const{x,y,h,e,d=0}=o,f=1/Math.tan(20*Math.PI/180),n=3,z=1400,s=Math.sin(e),k=Math.cos(e),cd=Math.cos(d),sd=Math.sin(d),R=h/Math.max(k,.2),G=[x+sd*s*R,y-cd*s*R,k*R];this.goz=G;
    const sa=[cd,sd,0],il=[-sd*s,cd*s,-k],yu=[-sd*k,cd*k,s],nk=a=>-(a[0]*G[0]+a[1]*G[1]+a[2]*G[2]);
    const V=[sa[0],yu[0],-il[0],0,sa[1],yu[1],-il[1],0,sa[2],yu[2],-il[2],0,nk(sa),nk(yu),-nk(il),1],as=en/boy,P=[f/as,0,0,0,0,f,0,0,0,0,(z+n)/(n-z),-1,0,0,2*z*n/(n-z),0];
    this.f=f;this.as=as;this.il=il;this.sa=sa;this.yu=yu;return this.M=carp(P,V)}
  /* s: {x,y,h,e,d, W dalga yarıçapı, toz, isik, gen, bey, can} */
  ciz(s){const g=this.g;if(!this.hazir)return;const en=this.c.width,boy=this.c.height,M=this.kamera(s,en,boy),A=this.A,n=A.length,{W=1e9,toz=0,isik=0,gen=30,bey=0,can=0}=s,G=this.goz;
    /* görünen ağaçları seç */
    const K=[[],[],[],[],[],[],[],[]],ta=this.t,ca=this.ca||(this.ca=new Float32Array(n)),sx=this.as/this.f,sy=1/this.f;
    for(let i=0;i<n;i++){const a=A[i],r=Math.hypot(a[0],a[1]),X=a[0]-G[0],Y=a[1]-G[1],Z=4-G[2],q=X*this.il[0]+Y*this.il[1]+Z*this.il[2];
      const u=X*this.sa[0]+Y*this.sa[1],v=X*this.yu[0]+Y*this.yu[1]+Z*this.yu[2],pay=26;if(q<-pay||Math.abs(u)>q*sx+pay||Math.abs(v)>q*sy+pay)continue;
      const e=r-W+a[6]*5,k=e<=0?0:e>=20?1:e/20,y=k*k*(3-2*k);let t=a[3];if(!a[7]&&k>0){t=a[3]*(1-y)+(a[6]-.5)*.05*y;if(e>9)t+=.10*Math.sin((e-9)*.34)*Math.exp(-(e-9)*.075)}ta[i]=t;const c=(e+16)/17;ca[i]=c<=0?0:c>=1?1:c*c*(3-2*c);
      K[a[5]*2+(Math.hypot(q,0)<(s.yakin||135)?0:1)].push(i)}
    const D=this.D;let o=0;const B=K.map(L=>{const b=o;for(const i of L){const a=A[i],h=a[7]?-1.15:a[8]*.9+.12;D.set([a[0],a[1],a[2],ta[i],a[4],h*Math.min(1,ta[i]/1.2)+(a[7]?0:-.42*(1-Math.min(1,ta[i]/1.2))),ca[i],a[6]],o*8);o++}return[b,L.length]});this.say=o;
    g.bindBuffer(g.ARRAY_BUFFER,this.ib);g.bufferData(g.ARRAY_BUFFER,D.subarray(0,o*8),g.DYNAMIC_DRAW);
    g.viewport(0,0,en,boy);g.disable(g.BLEND);g.depthMask(true);g.enable(g.DEPTH_TEST);g.disable(g.CULL_FACE);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT|g.STENCIL_BUFFER_BIT);
    const or=(p,t,gol)=>{g.useProgram(p.p);const u=p.u;g.uniformMatrix4fv(u.M,false,M);u.su&&g.uniform3fv(u.su,GUN);u.goz&&g.uniform3fv(u.goz,G);u.dal_&&g.uniform4f(u.dal_,W>1e8?-1e4:W,toz,isik,gen);u.bey&&g.uniform1f(u.bey,bey);u.can&&g.uniform1f(u.can,can);u.gol&&g.uniform1f(u.gol,gol);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,t);g.uniform1i(u.kab,0)};
    const kume=(j,l,b)=>{const m=this.ag[j][l],[of,sa]=b;if(!sa)return;g.bindVertexArray(m.v);g.bindBuffer(g.ARRAY_BUFFER,this.ib);g.vertexAttribPointer(3,4,g.FLOAT,false,32,of*32);g.vertexAttribPointer(4,4,g.FLOAT,false,32,of*32+16);g.drawElementsInstanced(g.TRIANGLES,m.n,g.UNSIGNED_SHORT,0,sa)};
    or(this.pz,this.zt,0);g.bindVertexArray(this.zv);g.drawArrays(g.TRIANGLE_STRIP,0,4);
    /* gölgeler: her nokta bir kez kararır */
    g.enable(g.STENCIL_TEST);g.stencilFunc(g.EQUAL,0,255);g.stencilOp(g.KEEP,g.KEEP,g.INCR);g.enable(g.BLEND);g.blendFunc(g.SRC_ALPHA,g.ONE_MINUS_SRC_ALPHA);g.depthMask(false);const sis=bey>.96;
    if(!sis){or(this.pg,this.kt,1);for(let j=0;j<4;j++){kume(j,1,B[j*2]);kume(j,1,B[j*2+1])}const yes=can>0||W<1e8;if(yes){or(this.pt,this.dt,1);for(let j=0;j<4;j++){kume(j,3,B[j*2]);kume(j,3,B[j*2+1])}}
      g.disable(g.STENCIL_TEST);g.disable(g.BLEND);g.depthMask(true);or(this.pg,this.kt,0);for(let j=0;j<4;j++){kume(j,0,B[j*2]);kume(j,1,B[j*2+1])}
      if(yes){g.enable(g.SAMPLE_ALPHA_TO_COVERAGE);or(this.pt,this.dt,0);for(let j=0;j<4;j++){kume(j,2,B[j*2]);kume(j,3,B[j*2+1])}g.disable(g.SAMPLE_ALPHA_TO_COVERAGE)}}
    g.disable(g.STENCIL_TEST);g.disable(g.BLEND);g.depthMask(true);g.bindVertexArray(null)}
}})();
