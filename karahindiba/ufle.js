/* ufle.js: "Üfle" sahnesi. Gerçek tepe fotoğrafının önünde tel tel hesaplanan karahindiba. */
'use strict';
class Ufle{
 constructor(c){this.c=c;const S=this.S=new Tohum(c,{n:170,tel:matchMedia('(prefers-reduced-motion:reduce)').matches?60:96});this.g=S.g;if(!this.g)return;const g=this.g;
  this.Pz=GL.prog(g,GL.tam,`in vec2 v;out vec4 o;uniform sampler2D f;uniform vec3 b;/* cx,cy,yükseklik */uniform float as,bu,gd,pr;uniform vec2 gn;
   vec3 dd(vec3 a){return a*a;}
   void main(){vec2 s=vec2(v.x,1.-v.y);vec2 u=b.xy+(s-.5)*vec2(b.z*.667*as,b.z);vec4 t=vec4(0.);
    if(bu<.004)t=vec4(textureLod(f,vec2(u.x,max(u.y,.004)),max(0.,log2(b.z*1366./1500.))).rgb,1.);
    else{float lo=max(0.,log2(bu*1366.*.34));for(int i=0;i<24;i++){float r=sqrt((float(i)+.5)/24.),a=float(i)*2.39996;vec2 q=u+vec2(cos(a)*.667,sin(a))*r*bu;vec3 k=textureLod(f,vec2(q.x,max(q.y,.004)),lo).rgb;float w=.4+dot(k,k);t+=vec4(k*w,w);}t/=t.w;}
    vec3 k=t.rgb;float gm=smoothstep(.80,.96,min(k.r,min(k.g,k.b)))*smoothstep(.36,.20,u.y);
    float h=u.y;vec3 g0=mix(mix(vec3(.97,.64,.53),vec3(.70,.45,.64),smoothstep(.17,-.09,h)),vec3(.36,.26,.54),smoothstep(-.0,-.40,h)),g1=mix(mix(vec3(1.,.90,.80),vec3(.93,.82,.93),smoothstep(.17,.02,h)),vec3(.70,.70,.93),smoothstep(.06,-.10,h));
    vec2 d=(u-gn)/vec2(.667,1.);float r=length(d),is=exp(-r*r*13.),yk=exp(-r*11.);
    g0+=vec3(1.,.50,.20)*(.15*is+.55*yk);g0=mix(g0,vec3(1.,.95,.80),smoothstep(.040+bu*.5,.030-bu*.1,r));
    vec3 ye=k*mix(vec3(.60,.53,.60),vec3(.66,.74,.50),smoothstep(.2,.7,h));ye+=vec3(1.,.56,.30)*(is*.22+yk*.22);ye=mix(ye,vec3(.70,.45,.58),.35*smoothstep(.36,.2,h));
    vec3 gu=pow(k,vec3(.84))*mix(vec3(.96,.93,1.),vec3(1.,1.10,.80),smoothstep(.20,.32,h));gu=mix(vec3(dot(gu,vec3(.3,.6,.1))),gu,1.12);
    vec3 A=mix(ye,g0,gm),B=mix(gu,g1,gm);k=mix(A,B,gd);
    k*=1.-.22*(1.-gd)*smoothstep(.35,.95,length((v-.5)*vec2(.9,1.)));k+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.23)))*43758.5)-.5)/200.;o=vec4(k,1.);}`);
  this.Pc=GL.prog(g,`layout(location=0)in vec2 q;layout(location=1)in vec4 a;/* u,v,açılma anı,rasgele */uniform vec3 b;uniform float as,z;uniform sampler2D zf;out vec2 t,qq;out float so;
   void main(){float s=clamp((z-a.z)/1.1,0.,1.);s=1.-pow(1.-s,3.)*(1.-2.2*s);float r=fract(a.w*7.),y=(a.y-.225)*(.0058+.0045*a.w+.0095*smoothstep(.66,.97,a.y));vec2 u=a.xy+vec2(q.x*y*.667,-q.y*y)*s*vec2(r<.5?-1.:1.,1.);vec2 e=(u-b.xy)/vec2(b.z*.667*as,b.z)+.5;gl_Position=vec4(e.x*2.-1.,1.-e.y*2.,0.,1.);t=vec2((floor(r*2.99)+q.x*.5+.5)/4.,.5-q.y*.5);vec3 zz=textureLod(zf,a.xy,3.).rgb;so=(.86+.22*fract(a.w*31.))*mix(.66,1.12,smoothstep(.10,.50,dot(zz,vec3(.33))));qq=vec2(q.y,a.w*40.+q.x*5.);if(s<=0.)gl_Position=vec4(2.);}`,
   `in vec2 t,qq;in float so;out vec4 o;uniform sampler2D f;uniform float gd;void main(){vec4 c=texture(f,t);c*=smoothstep(-.75,-.35,qq.x+.18*sin(qq.y*3.)+.14*sin(qq.y*7.));c.rgb*=so*mix(vec3(.70,.60,.62),vec3(1.05,1.02,.95),gd);o=c;}`);
  const Q=atob(KHYER),u=new Uint8Array(Q.length);for(let i=0;i<u.length;i++)u[i]=Q.charCodeAt(i);const D=new Uint16Array(u.buffer),r=Tohum.rast(9);this.nc=D.length/2;this.F=new Float32Array(this.nc*4);for(let i=0;i<this.nc;i++)this.F.set([D[i*2]/65535,D[i*2+1]/65535,1e3,r()],i*4);
  this.vc=g.createVertexArray();g.bindVertexArray(this.vc);const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);this.fb=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,this.fb);g.bufferData(g.ARRAY_BUFFER,this.F,g.DYNAMIC_DRAW);g.enableVertexAttribArray(1);g.vertexAttribPointer(1,4,g.FLOAT,false,0,0);g.vertexAttribDivisor(1,1);g.bindVertexArray(null);
  this.Y=Tohum.yonler(170);S.kati(this.Y);this.GUN=[.205,.135];this.bastan()}
 async yukle(){if(!this.g||this.hazir)return;const L=await Promise.all(['tepe','dane','cicek'].map(f=>GL.yuk('karahindiba/'+f+'.webp'))),g=this.g;this.tp=GL.doku(g,L[0],{mip:1});this.S.dane(L[1]);this.ck=GL.doku(g,L[2],{alfa:1,mip:1});this.hazir=1}
 bastan(){const r=Tohum.rast(21),K0=TOH.GOVDE*.97+TOH.DANE+TOH.SAP;this.t=0;this.st=0;this.tu=0;this.kopan=0;this.gd=0;this.kk=0;this.esinti=[];this.sal=[0,0];this.sv=[0,0];
  this.P=this.Y.map((n,i)=>({i,n,R:K0*(.985+.035*r()),f:r()*6.28,df:(r()-.5)*.9,b:[0,0,0],bv:[0,0,0],e:2.9+6.2*r()*r()+2.2*r(),k:0,p:[0,0,0],v:[0,0,0],a:n.slice(),fz:r()*50,s:0,al:1,l:null,r:[r(),r(),r(),r()]}));
  for(let i=0;i<this.nc;i++)this.F[i*4+2]=1e3;this.ftaze=1;this.as=this.as||.53;this.genel=0;this.adim(1/60)}
 /* üfleme: ekranda (0-1) bir noktadan geçen hava, hız dünya birimi/sn */
 puf(x,y,vx,vy){const h=.364*5.74*2,w=h*this.as;this.esinti.push({x:(x-.5)*w,y:(.5-y)*h,vx:vx*w,vy:-vy*h,o:1});if(this.esinti.length>14)this.esinti.shift()}
 hepsi(g){this.genel=Math.max(this.genel||0,g)}
 kop(q,F){q.k=1;q.kt=this.t;this.kopan++;q.v=[F[0]*.20+q.n[0]*.5,F[1]*.20+q.n[1]*.4+.25,F[2]*.2+q.n[2]*.5-.2];const l=Math.hypot(...q.v),m=2.6;if(l>m)q.v=q.v.map(z=>z*m/l);
  const R=q.r,yk=R[2]<.06?1.3+R[3]*.9:R[2]<.28?2.6+R[3]*3:5.6+R[3]*15,H=.364*yk,W=H*this.as;q.sl=[(R[0]*2-1)*W*1.02,(R[1]*1.30-.80)*H,-yk]}
 adim(dt){this.t+=dt;const t=this.t,G=this.genel||0,E=this.esinti;let sx=0,sy=0;for(const e of E){sx+=e.vx*e.o;sy+=e.vy*e.o;e.o*=Math.exp(-dt*7)}while(E.length&&E[0].o<.03)E.shift();
  /* sapın salınımı */const s=this.sal,v=this.sv;v[0]+=(-s[0]*26-v[0]*2.6+sx*.10+Math.sin(t*.9)*.12)*dt;v[1]+=(-s[1]*30-v[1]*3+sy*.05)*dt;s[0]=kis(s[0]+v[0]*dt,-.35,.35);s[1]=kis(s[1]+v[1]*dt,-.2,.2);
  if(!this.st&&this.kopan>5){this.st=1;this.basladi?.()}
  if(this.st===1&&(this.tu+=dt)&&(this.kopan>100||this.tu>8))this.uc();
  if(this.st>=2)this.tu+=dt;
  if(this.st===2&&this.tu>7.4)this.kon();
  const kk=this.kk=this.st>=2?yum(0,8.6,this.tu):0;
  if(this.st===3){const z=this.tu-this.tk;this.gd=yum(3.0,7.2,z);if(z>8.2){this.st=4;this.bitti?.()}}
  this.hy=[-3.4*yum(.4,5,this.st>=2?this.tu:0)+s[0],-.06-3.6*yum(.8,5.4,this.st>=2?this.tu:0)+s[1]*.4,-.9*kk];
  for(const q of this.P){if(!q.k){
    const px=q.n[0]*q.R+this.hy[0],py=q.n[1]*q.R+this.hy[1],pz=q.n[2]*q.R;let F=[Math.sin(t*1.3+q.fz)*.10,Math.sin(t*1.1+q.fz*2.)*.06,0];
    for(const e of E){const dx=px-e.x,dy=py-e.y,d=dx*dx+dy*dy,w=Math.exp(-d/.075)*e.o*(pz<0?.75:1),hz=Math.hypot(e.vx,e.vy);F[0]+=(e.vx*.9+dx*hz*.5)*w;F[1]+=(e.vy*.9+dy*hz*.5+hz*.12)*w;F[2]-=hz*.35*w}
    if(G){F[0]+=(G*(.9+q.n[0]*.5+.4*Math.sin(t*9+q.fz)));F[1]+=G*(.35+q.n[1]*.3);F[2]-=G*.6}
    if(this.st===2){const w=yum(0,1.6,this.tu)*(3+q.r[0]*9);F[0]+=w;F[1]+=w*.35;F[2]-=w*.3}
    for(let j=0;j<3;j++){q.bv[j]+=((F[j]*.10-q.b[j])*120-q.bv[j]*9)*dt;q.b[j]=kis(q.b[j]+q.bv[j]*dt,-.9,.9)}
    const m=Math.hypot(...F),yn=m?(F[0]*q.n[0]+F[1]*q.n[1]+F[2]*q.n[2])/m:0,yk=m?F[1]/m:0;/* yukarı ve dışarı itilen daha kolay kopar */
    if(m>q.e*(1.12-.30*yn-.22*yk)&&R()<dt*16)this.kop(q,F);
    const a=[q.n[0]+q.b[0],q.n[1]+q.b[1],q.n[2]+q.b[2]],l=Math.hypot(...a);q.a=a.map(z=>z/l);const Z=TOH.GOVDE*.97,Rr=q.R-Z;for(let j=0;j<3;j++)q.p[j]=q.n[j]*Z*(j===1?.86:1)+q.a[j]*Rr+this.hy[j]}
   else{const ya=t-q.kt;let hx,hy,hz,k=1.5;const dl=Math.sin(ya*.7+q.fz),d2=Math.sin(ya*1.07+q.fz*1.7);
    if(q.l){/* konma */const L=q.l,z=kis((this.tu-L.t0)/L.sr);if(z>0&&!L.b)L.b=q.p.slice();if(L.b){const e=z*z*(3-2*z),y=1-(1-z)*(1-z),sv=Math.sin(z*3.14)*.5;const N=[L.b[0]+(L.h[0]-L.b[0])*e+dl*sv*.5,L.b[1]+(L.h[1]-L.b[1])*(z<1?z*z*.65+.35*z:1)+sv*.35*q.r[3],L.b[2]+(L.h[2]-L.b[2])*y];for(let j=0;j<3;j++){q.v[j]=(N[j]-q.p[j])/Math.max(dt,.004);q.p[j]=N[j]}q.s=z;if(z>=1)q.al=L.kal?Math.max(0,1-this.gd*1.6):Math.max(0,q.al-dt*1.6);hx=null}else hx=0}
    else hx=0;
    if(hx!==null){const w=yum(.25,2.2,ya),sl=q.sl,T=[sl[0]+dl*.35,sl[1]+d2*.28,sl[2]+5.74+dl*.3];const g2=this.st===1?.55:1.15;for(let j=0;j<3;j++){const d=T[j]-q.p[j];const h=kis(d*.55,-g2*1.6,g2*1.6)*w+(j===0?.30*(1-w):j===1?.16*(1-w):-.1*(1-w));q.v[j]+=(h-q.v[j])*dt*(1.1+.8*w)}
     for(const e of E){const c=5.74-q.p[2],o=c/5.74,dx=q.p[0]-e.x*o,dy=q.p[1]-e.y*o,w=Math.exp(-(dx*dx+dy*dy)/(.16*o*o))*e.o*Math.min(1,o);q.v[0]+=e.vx*w*dt*3;q.v[1]+=e.vy*w*dt*3}
     if(G){q.v[0]+=G*dt*.25;q.v[1]+=G*dt*.10}
     for(let j=0;j<3;j++)q.p[j]+=q.v[j]*dt}
    /* paraşüt yukarı, tohum aşağı: sarkaç gibi salınarak doğrulur */
    const yk=1-Math.exp(-dt*1.6),A=[(q.r[1]-.5)*.5-q.v[0]*.16-(this.st===2?.22:0)+.20*Math.sin(ya*1.9+q.fz)*Math.exp(-ya*.12)+.10*dl,1,(q.r[2]-.5)*.4-q.v[2]*.10+.18*Math.cos(ya*1.6+q.fz)*Math.exp(-ya*.12)+.10];const l=Math.hypot(...A);for(let j=0;j<3;j++)q.a[j]+=(A[j]/l-q.a[j])*yk;const m=Math.hypot(...q.a)||1;for(let j=0;j<3;j++)q.a[j]/=m;q.f+=q.df*dt}}
  if(this.genel)this.genel=this.genel<.05?0:this.genel*Math.exp(-dt*3.2)}
 uc(){this.st=2;this.tu=0;this.ucus?.()}
 bgb(){const k=this.kk;return[.215+.285*k,.105+.287*yum(.18,1,k)-.03*Math.sin(k*3.14),1.15-.29*yum(.1,1,k)]}
 kon(){this.st=3;this.tk=this.tu;const r=Tohum.rast(31),n=this.nc,U=[];const B=[.5,.392,.86],W=B[2]*.667*this.as;
  /* her tohuma çayırda bir yer: ekrandaki yeri ile uzaklığı */
  const og=[];for(let i=0;i<n;i++){const u=this.F[i*4],v=this.F[i*4+1];if(Math.abs(u-B[0])<W*.5&&v<B[1]+B[2]*.47)og.push(i)}
  let kl=0;for(const q of this.P){if(!q.k)this.kop(q,[2,1,-1]);const i=og[Math.floor(Math.pow(r(),.8)*og.length)],u=this.F[i*4],v=this.F[i*4+1],kal=v>.70&&kl<8,yk=kal?3.6+r()*2:kis(4.4/(v-.225),6,60),sx=(u-B[0])/W,sy=(v-B[1])/B[2];if(kal)kl++;
   q.l={h:[sx*2*.364*this.as*yk,-sy*2*.364*yk+(kal?.52:.3),5.74-yk],t0:this.tu+r()*2.4,sr:1.9+r()*1.3,kal};U.push([u,v,q.l.t0+q.l.sr])}
  for(let i=0;i<n;i++){const u=this.F[i*4],v=this.F[i*4+1],o=v-.2;let m=1e3;for(const p of U){const d=Math.hypot((u-p[0])*1.5,(v-p[1])*2.2)/o;m=Math.min(m,p[2]+d*2.6)}this.F[i*4+2]=Math.max(m,this.tk+3.1)+.4+r()*1.5}this.ftaze=1}
 boyut(W,H){this.as=W/H}
 ciz(){const g=this.g,c=this.c,W=c.width,H=c.height;if(!g||!this.hazir||!W)return;this.as=W/H;const S=this.S,b=this.bgb(),kk=this.kk,bu=.030*(1-yum(.05,.75,kk));g.bindFramebuffer(g.FRAMEBUFFER,null);g.viewport(0,0,W,H);g.depthMask(true);g.clearColor(0,0,0,1);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);
  g.disable(g.DEPTH_TEST);g.disable(g.BLEND);let u=this.Pz.u;g.useProgram(this.Pz.p);g.bindVertexArray(null);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.tp);g.uniform1i(u.f,0);g.uniform3f(u.b,...b);g.uniform1f(u.as,this.as);g.uniform1f(u.bu,bu<.0015?0:bu);g.uniform1f(u.gd,this.gd);g.uniform2f(u.gn,...this.GUN);g.drawArrays(g.TRIANGLES,0,3);
  if(this.st>=3){u=this.Pc.u;g.useProgram(this.Pc.p);g.bindBuffer(g.ARRAY_BUFFER,this.fb);if(this.ftaze){g.bufferSubData(g.ARRAY_BUFFER,0,this.F);this.ftaze=0}g.bindVertexArray(this.vc);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.bindTexture(g.TEXTURE_2D,this.ck);g.uniform1i(u.f,0);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,this.tp);g.uniform1i(u.zf,1);g.activeTexture(g.TEXTURE0);g.uniform3f(u.b,...b);g.uniform1f(u.as,this.as);g.uniform1f(u.z,this.tu);g.uniform1f(u.gd,this.gd);g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,this.nc)}
  /* güneşin yönü: fotoğraftaki yerinden */
  const gx=(this.GUN[0]-b[0])/(b[2]*.667*this.as),gy=(this.GUN[1]-b[1])/b[2],l0=[gx*2*.364*this.as,-gy*2*.364,-1],l=Math.hypot(...l0);const e={gun:l0.map(z=>z/l),od:5.0,di:.0052,kal:.36+.10*kk,ort:.90,r0:[.53,.46,.64],r1:[1.10,.95,.80],ko:.58+.3*this.gd};
  S.bak(W,H,40/57.2958,[0,0,5.74],[0,0,-1]);if(this.hy[1]>-3.4){e.yer=this.hy;e.eg=.6;S.cizKati(e)}
  const L=this.P.filter(q=>q.al>.01&&q.p[2]<5.55).sort((a,b)=>a.p[2]-b.p[2]),T=S.T;L.forEach((q,i)=>{const k=i*12;T[k]=q.p[0];T[k+1]=q.p[1];T[k+2]=q.p[2];T[k+3]=1;Tohum.q(q.a,q.f,T,k+4);T[k+8]=1-.35*(q.l&&q.s>=1?1:0);T[k+9]=q.al;T[k+10]=0;T[k+11]=1});S.cizTohum(L.length,e)}
}
