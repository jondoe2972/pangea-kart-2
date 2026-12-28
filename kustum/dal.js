/* dal.js: gerçek fotoğraftan kesilmiş 143 yaprakçık, her biri kendi menteşesinde.
   Birim: fotoğraf noktası; başlangıç dört dalın birleştiği yer; z bakana doğru. */
'use strict';
class Dal{
  constructor(c,o={}){this.c=c;this.g=c.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:!!o.sakla});this.hazir=0;
    this.kam={x:-330,y:20,s:.34};this.dus=0;this.dh=0;this.t=0;this.eter=0;this.saat=0;this.zem=1;this.kisik=0;this.kuvvet=1;this.sak=o.sakin?.15:1;
    const V=KUSV,RN=i=>{const x=Math.sin(i*127.1+3.7)*43758.5453;return x-Math.floor(x)};
    /* dalların kapanınca döndüğü yön, toplanma açısı */
    this.P=V.r.map((r,j)=>{const s=[0];for(let i=1;i<r.length;i++)s.push(s[i-1]+Math.hypot(r[i][0]-r[i-1][0],r[i][1]-r[i-1][1]));return{r,s,boy:s[s.length-1],yat:[.62,-.6,.66,-.66][j],top:[-.2,.05,-.62,.56][j],kap:0,it:0,ih:0,j}});
    this.Y=V.y.map((a,i)=>{const[p,yan,h,Bx,By,cx,cy,dx,dy,u0,u1,w0,w1,x,y,tw,th]=a,P=this.P[p],k=h*(P.r.length-1),q=Math.min(P.r.length-2,Math.floor(k)),f=k-q;
      const a0=P.r[Math.max(0,q-1)],a1=P.r[Math.min(P.r.length-1,q+2)];let tx=a1[0]-a0[0],ty=a1[1]-a0[1];const n=Math.hypot(tx,ty);tx/=n;ty/=n;let sx=-ty,sy=tx;const sg=dx*sx+dy*sy<0?-1:1;sx*=sg;sy*=sg;
      const T=dx*tx+dy*ty,S=dx*sx+dy*sy,um=(u0+u1)/2,wm=(w0+w1)/2,ub=(Bx-cx)*dx+(By-cy)*dy,wb=(By-cy)*dx-(Bx-cx)*dy;
      /* uç yaprakçıkları öne bakar, sapa yakın olanlar daha dik kapanır */
      return{p,yan,h,sg,Bx,By,tx,ty,sx,sy,th:Math.atan2(S,T),hu:(u1-u0)/2,hw:(w1-w0)/2,du:um-ub,dw:wm-wb,uv:[x/V.a[0],y/V.a[1],tw/V.a[0],th/V.a[1]],r1:RN(i),r2:RN(i+500),r3:RN(i+900),k:0,v:0,hedef:0,zam:1e9,ac:0,L:u1-ub}});
    /* çizim sırası: arka yan önce; her yanda uçtan dibe */
    this.sira=[2,0,1,3].map(p=>{const s=Math.sign(this.P[p].yat),f=y=>(y.sg===s?1:0);return this.Y.filter(y=>y.p===p).sort((a,b)=>f(a)-f(b)||b.h-a.h)});
    this.sig=[];this.son=-99;if(this.g)this.kurGL()}
  async yukle(ad='kustum/'){const[a,b,c,d]=await Promise.all(['zemin','yaprak','sap','damar'].map(n=>GL.yuk(ad+n+'.avif'))),g=this.g;this.tz=GL.doku(g,a,{mip:true});g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.MIRRORED_REPEAT);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.MIRRORED_REPEAT);
    this.ty=GL.doku(g,b,{alfa:true,mip:true});g.texParameterf(g.TEXTURE_2D,g.TEXTURE_MAX_LOD,1.6);this.ts=GL.doku(g,c,{alfa:true,mip:true});this.td=GL.doku(g,d,{alfa:true,mip:true});g.texParameterf(g.TEXTURE_2D,g.TEXTURE_MAX_LOD,1);this.hazir=1}
  kurGL(){const g=this.g,izd=`uniform vec4 kam;uniform vec2 en;const float F=2600.;vec4 iz(vec3 p){float m=F/(F-p.z);vec2 q=(vec2(460.,38.)+(p.xy-vec2(460.,38.))*m-kam.xy)*kam.z;return vec4(q.x/en.x*2.,-(q.y+kam.w)/en.y*2.,0.,1.);}\n`;
    /* yaprakçık */
    this.py=GL.prog(g,izd+`layout(location=0)in vec2 q;layout(location=1)in vec4 C;layout(location=2)in vec4 D;layout(location=3)in vec4 E;layout(location=4)in vec4 U;layout(location=5)in vec4 K;
uniform vec3 isik;uniform float gol;out vec2 uv,k;out vec4 b;flat out float gz;flat out float yn;
void main(){vec3 N=normalize(cross(D.xyz,E.xyz));float ks=K.x,g=C.w;vec2 z=q;vec3 p=C.xyz;
 if(g>.5){z*=vec2(1.06,1.22);p+=vec3(-isik.xy*(4.+9.*ks),-1.);}
 float bk=K.z;p+=D.xyz*z.x+E.xyz*z.y+N*(bk*(1.-z.x*z.x)*length(D.xyz)*.5-.10*ks*z.y*z.y*length(E.xyz));
 vec3 n=normalize(N+D.xyz/length(D.xyz)*bk*z.x*1.1);
 k=z;uv=U.xy+vec2(z.y*.5+.5,z.x*.5+.5)*U.zw;gz=g;yn=K.w;
 b=vec4(n,ks);gl_Position=iz(p);}`,
`in vec2 uv,k;in vec4 b;flat in float gz;flat in float yn;uniform sampler2D a;uniform vec3 isik;uniform float mod;uniform vec3 renk;uniform vec4 kis;out vec4 o;
void main(){float ks=b.w;
 if(gz>.5){float r=length(vec2(k.x*k.x*k.x,k.y));o=vec4(0.,0.,0.,smoothstep(1.02,.45,r)*.40*smoothstep(0.,.35,ks));return;}
 vec4 c=texture(a,uv);if(mod>.5){o=vec4(c.a);return;}
 vec3 n=normalize(b.xyz);float r0=isik.z,ust=smoothstep(-.10,.14,n.z);
 float d=dot(n,isik);
 vec3 al=c.rgb/max(c.a,.02);float l=dot(al,vec3(.3,.6,.1));
 /* üst yüz: fotoğrafın kendi ışığı, açıya göre değişir */
 vec3 u=al*(.56+.44*max(d,0.)/r0);
 /* alt yüz: daha soluk, mat ve gri-yeşil; ışık yaprağın içinden de geçer */
 vec3 am=mix(vec3(l),al,.90)*vec3(1.13,1.06,1.16)+vec3(.012,.016,.010);
 float gk=.5+.5*max(-n.z,0.);vec3 t=am*(.50+.46*gk+.26*max(-d,0.)/r0)+al*vec3(1.05,1.12,.5)*.20*max(d,0.);
 vec3 s=mix(t,u,ust);
 /* dibe doğru koyulaşan iç gölge */
 float ic=mix(1.,mix(.60,1.12,smoothstep(-.95,.25,k.x)),ks);s*=ic;
 s*=mix(1.,.80+.30*smoothstep(-.95,.6,k.y*yn),ks);
 s*=renk;s=mix(s,vec3(dot(s,vec3(.3,.6,.1)))*vec3(.98,1.,1.04),kis.x);
 o=vec4(clamp(s,0.,1.)*c.a,c.a);}`);
    /* düz dokulu şerit: sap ve damarlar */
    this.pd=GL.prog(g,izd+`layout(location=0)in vec3 p;layout(location=1)in vec2 u;out vec2 uv;void main(){uv=u;gl_Position=iz(p);}`,`in vec2 uv;uniform sampler2D a;uniform float mod;uniform vec3 renk;uniform vec4 kis;out vec4 o;void main(){vec4 c=texture(a,uv);if(mod>.5){o=vec4(c.a);return;}c.rgb*=renk;c.rgb=mix(c.rgb,vec3(dot(c.rgb,vec3(.3,.6,.1))),kis.x);o=c;}`);
    /* zemin: gerçek çayır, üstüne yaprağın canlı gölgesi */
    this.pz=GL.prog(g,'uniform vec2 en;out vec2 q;out vec2 w;void main(){w=vec2((gl_VertexID<<1)&2,gl_VertexID&2);q=(w-.5)*en*vec2(1.,-1.);gl_Position=vec4(w*2.-1.,0.,1.);}',
`in vec2 q,w;uniform sampler2D a,go;uniform vec4 kam;uniform vec2 en,kay;uniform vec3 renk;uniform vec4 kis;uniform float t;out vec4 o;
float h1(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*43758.5453);}float gur(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
void main(){vec2 p=(q-vec2(0.,kam.w))/kam.z+kam.xy;vec2 s=(p-vec2(-940.,-1457.))/vec2(1520.,3060.);
 if(kis.x>0.){vec2 z=p*.006;s+=kis.x*.0022*vec2(sin(z.y*2.3+t*1.1)+sin(z.x*1.7-t*.8),sin(z.x*2.1-t));}
 vec3 c=texture(a,s,.0).rgb;float g=texture(go,w-kay).r;c*=1.-.60*g;c*=renk*.86;
 c=mix(c,vec3(dot(c,vec3(.3,.6,.1)))*vec3(.98,1.,1.04),kis.x);o=vec4(c,1.);}`);
    this.pb=GL.prog(g,GL.tam,`in vec2 v;uniform sampler2D a;uniform vec2 d;out vec4 o;void main(){float s=0.,k=0.;for(int i=-7;i<=7;i++){float w=exp(-float(i*i)/22.);s+=texture(a,v+d*float(i)).r*w;k+=w;}o=vec4(s/k);}`);
    const q=[];for(let i=0;i<=10;i++)q.push(i/5-1,-1,i/5-1,1);this.va=g.createVertexArray();g.bindVertexArray(this.va);const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array(q),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
    this.ib=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,this.ib);for(let i=1;i<6;i++){g.enableVertexAttribArray(i);g.vertexAttribDivisor(i,1)}
    this.I=new Float32Array(this.Y.length*2*20);
    this.vd=g.createVertexArray();g.bindVertexArray(this.vd);this.db=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,this.db);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,3,g.FLOAT,false,20,0);g.enableVertexAttribArray(1);g.vertexAttribPointer(1,2,g.FLOAT,false,20,12);
    this.bos=g.createVertexArray();this.fb=[0,1].map(()=>{const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,256,512,0,g.RGBA,g.UNSIGNED_BYTE,null);for(const[k,v]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,k,v);const f=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);return{t,f}});g.bindFramebuffer(g.FRAMEBUFFER,null)}
  /* ---- hareket */
  /* dokunulan yaprakçıktan iki yöne yürüyen işaret; dibe varınca öbür dallara ve sapa geçer */
  dokun(y,guc=1){const t=this.t;this.son=t;const P=this.P[y.p];P.ih+=1.1*this.sak;if(this.eter>.5||!guc)return 0;let ilk=!this.uyarik;this.uyarik=1;
    const hiz=.95/1.55;for(const z of this.Y)if(z.p===y.p){const d=Math.abs(z.h-y.h)*P.boy/330/hiz*.62;this.uyar(z,t+.05+d+z.r1*.05)}
    const dip=t+.25+y.h*P.boy/330/hiz*.62;this.P.forEach(Q=>{if(Q.j===y.p)return;const g=dip+.30+[.0,.12,.22,.30][(Q.j-y.p+4)%4];for(const z of this.Y)if(z.p===Q.j)this.uyar(z,g+z.h*Q.boy/330/hiz*.72+z.r1*.06)});
    this.dt=Math.min(this.dt??1e9,dip+1.35);return ilk}
  uyar(z,t){if(z.hedef===1&&z.k>.6)return;if(t<z.zam)z.zam=t}
  acil(sure=6,bas=0){this.uyarik=0;this.dt=1e9;this.acs=this.t+bas;this.acsure=sure;for(const z of this.Y){z.zam=1e9;z.bek=this.t+bas+(z.h*.28+z.r2*.22)*sure*.6;z.hedef=0;z.asure=sure*(.45+.2*z.r3)}this.dhd=0}
  adim(dt){dt=Math.min(dt,.05);this.t+=dt;const t=this.t;let en=0;
    for(const z of this.Y){if(t>=z.zam){z.zam=1e9;if(!z.hedef){z.hedef=1;z.ses=1}z.hedef=1}
      if(z.hedef){/* hızlı başlar, sonunda yavaşlar */z.v+=((1-z.k)*(95+40*z.r2)-z.v*(17+4*z.r3))*dt;z.k+=z.v*dt;if(z.k>1.02)z.k=1.02}
      else{z.v*=Math.exp(-dt*12);if(t>(z.bek||0)&&z.k>0){const h=dt/(z.asure||3);z.k=Math.max(0,z.k-h*(.25+1.5*Math.min(1,z.k*1.6)*(1.15-.5*z.k)))}}
      en=Math.max(en,z.k)}
    for(const P of this.P){let s=0,n=0;for(const z of this.Y)if(z.p===P.j){s+=z.k;n++}s/=n;P.kap+=(s-P.kap)*(1-Math.exp(-dt*5));P.it+=P.ih*dt;P.ih+=(-P.it*70-P.ih*8)*dt}
    if(t>=(this.dt??1e9)){this.dt=1e9;this.dhd=1}
    this.dh+=(((this.dhd||0)-this.dus)*(this.dhd?16:1.6)-this.dh*(this.dhd?5.2:2.6))*dt;this.dus+=this.dh*dt;return en}
  /* bütün yaprağın dönüşü: sapın şişkin dibinden */
  G(x,y,z,yon){const B=this._B,cb=B[0],sb=B[1],ca=B[2],sa=B[3];let X=yon?x:x-460,Y=yon?y:y-38;const x1=X*cb+z*sb,z1=X*sb-(-z*cb);/* X negatif: aşağı iner */const x2=x1*ca-Y*sa,y2=x1*sa+Y*ca;return yon?[x2,y2,z1]:[x2+460,y2+38,z1]}
  hesap(){const t=this.t,s=this.sak,be=this.dus*.44+Math.sin(t*.7)*.006*s,al=-.10*this.dus+Math.sin(t*.53+1)*.005*s;this._B=[Math.cos(be),Math.sin(be),Math.cos(al),Math.sin(al)];
    const I=this.I;let o=0;const V=(a,k,b,m)=>[a[0]*k+b[0]*m,a[1]*k+b[1]*m,a[2]*k+b[2]*m];
    this.ds=[];
    for(const L of this.sira){const P=this.P[L[0].p],b=P.r[0],kp=P.kap,tp=P.top*kp*kp*.9+Math.sin(t*.9+P.j*2)*.006*s,c=Math.cos(tp),n=Math.sin(tp),ro=P.yat*Math.min(1,kp*1.05)*1.02,cr=Math.cos(ro),sr=Math.sin(ro),eg=-P.it*.5-.10*kp;P._=[c,n,b,eg];
      const yer=(x,y)=>{const X=x-b[0],Y=y-b[1];const u=Math.hypot(X,Y)/P.boy;return this.G(X*c-Y*n+b[0],X*n+Y*c+b[1],eg*u*u*P.boy*.42)},yon=(v)=>this.G(v[0]*c-v[1]*n,v[0]*n+v[1]*c,v[2],1);
      const yan=[[],[]],ss=Math.sign(P.yat);
      for(const z of L){const k=Math.max(0,Math.min(1,z.k)),kf=k*k*(3-2*k),hv=Math.sin(t*1.3+z.r1*6+z.h*4)*.018*s*(1-k);
        const thc=.50+.13*z.r2-(z.h>.9?(z.h-.9)*2.6:0),th=lerp(z.th,Math.min(z.th,thc),kf),fi=(1.36+.16*z.r3)*kf+hv+.0;
        /* dalın kendi dönmesiyle yan ve yukarı yönler */
        const sx=z.sx,sy=z.sy,g=z.sg,S=[sx*cr,sy*cr,g*sr],Z=[-sx*sr*g,-sy*sr*g,cr],T=[z.tx,z.ty,0],Sf=V(S,Math.cos(fi),Z,Math.sin(fi)),D=V(T,Math.cos(th),Sf,Math.sin(th));
        /* genişlik yönü: açık hâlde (−dy,dx) */
        const dn=Math.sign((z.tx*z.sy-z.ty*z.sx))||1,W=V(T,-Math.sin(th)*dn,Sf,Math.cos(th)*dn);
        const bx=z.Bx,by=z.By,B=yer(bx,by),Dg=yon(D),Wg=yon(W),C=[0,1,2].map(i=>B[i]+Dg[i]*z.du+Wg[i]*z.dw);
        z._c=[B[0]+Dg[0]*z.L*.12,B[1]+Dg[1]*z.L*.12,B[2]+Dg[2]*z.L*.12,B[0]+Dg[0]*z.L,B[1]+Dg[1]*z.L,B[2]+Dg[2]*z.L];
        const dar=1-.06*kf;yan[g===ss?1:0].push([C,Dg.map(v=>v*z.hu),Wg.map(v=>v*z.hw*dar),z.uv,kf,g,-.16*kf*(.6+.8*z.r1),dn])}
      const ba=o/20;for(const y of yan)for(const[C,D,W,U,k,g,bk,yw]of y){for(const go of[1,0]){I.set([C[0],C[1],C[2],go,D[0],D[1],D[2],0,W[0],W[1],W[2],0,U[0],U[1],U[2],U[3],k,g,bk,yw],o);o+=20}}
      /* damar şeridi */
      const A=[],N=P.r.length;for(let i=0;i<N;i++){const a=P.r[Math.max(0,i-1)],d=P.r[Math.min(N-1,i+1)];let nx=-(d[1]-a[1]),ny=d[0]-a[0];const m=Math.hypot(nx,ny);nx/=m;ny/=m;const w=7*1.2;for(const e of[-1,1]){const q=yer(P.r[i][0]+nx*e*w,P.r[i][1]+ny*e*w);A.push(q[0],q[1],q[2]-1,P.s[i]/P.boy,(P.j*24+12+e*12)/96)}}
      this.ds.push({ba,n:o/20-ba,A})}
    /* sap */
    const A=[];for(let i=0;i<=12;i++){const x=-60+544*i/12;for(const y of[-61,59]){const q=this.G(x,y,0);A.push(q[0],q[1],q[2],i/12,(y+61)/120)}}this.sapA=A}
  ciz(){if(!this.hazir)return;const g=this.g,c=this.c,W=c.width,H=c.height,o=this.o||1,k=this.kam,en=[W/o,H/o];this.hesap();
    g.bindBuffer(g.ARRAY_BUFFER,this.ib);g.bufferData(g.ARRAY_BUFFER,this.I,g.DYNAMIC_DRAW);
    const si=this.saat*6.283,az=-2.14+this.saat*4.3*(this.saat<1?1:0),yu=.76,is=[Math.cos(az)*.65,Math.sin(az)*.65,yu],ka=[k.x,k.y,k.s,k.oy||0],gn=Math.sin(this.saat*Math.PI),renk=this.renk||[1+.10*gn,1-.03*gn,1-.22*gn],kis=[this.eter*.42,0,0,0];
    const ort=(P,m)=>{g.useProgram(P.p);g.uniform4f(P.u.kam,...ka);g.uniform2f(P.u.en,...en);P.u.isik&&g.uniform3f(P.u.isik,...is);P.u.mod&&g.uniform1f(P.u.mod,m);P.u.renk&&g.uniform3f(P.u.renk,...renk);P.u.kis&&g.uniform4f(P.u.kis,...kis);P.u.a&&g.uniform1i(P.u.a,0)};
    const serit=(A,t,m)=>{ort(this.pd,m);g.bindTexture(g.TEXTURE_2D,t);g.bindVertexArray(this.vd);g.bindBuffer(g.ARRAY_BUFFER,this.db);g.bufferData(g.ARRAY_BUFFER,new Float32Array(A),g.DYNAMIC_DRAW);g.drawArrays(g.TRIANGLE_STRIP,0,A.length/5)};
    const yap=(d,m)=>{ort(this.py,m);g.bindTexture(g.TEXTURE_2D,this.ty);g.bindVertexArray(this.va);g.bindBuffer(g.ARRAY_BUFFER,this.ib);for(let i=0;i<5;i++)g.vertexAttribPointer(i+1,4,g.FLOAT,false,80,d.ba*80+i*16);g.drawArraysInstanced(g.TRIANGLE_STRIP,0,22,d.n)};
    const hep=m=>{this.sapYok||serit(this.sapA,this.ts,m);for(const d of this.ds){serit(d.A,this.td,m);yap(d,m)}};
    g.activeTexture(g.TEXTURE0);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);
    if(this.zem){g.bindFramebuffer(g.FRAMEBUFFER,this.fb[0].f);g.viewport(0,0,256,512);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);hep(1);g.disable(g.BLEND);g.useProgram(this.pb.p);g.bindVertexArray(this.bos);g.uniform1i(this.pb.u.a,0);
      const r=1.5-.7*this.dus,ol=k.s*1.5*r;for(const[a,b,x,y]of[[0,1,ol/en[0],0],[1,0,0,ol/en[1]]]){g.bindFramebuffer(g.FRAMEBUFFER,this.fb[b].f);g.bindTexture(g.TEXTURE_2D,this.fb[a].t);g.uniform2f(this.pb.u.d,x*2,y*2);g.drawArrays(g.TRIANGLES,0,3)}
      g.bindFramebuffer(g.FRAMEBUFFER,null);g.viewport(0,0,W,H);const z=this.pz;ort(z,0);g.uniform1i(z.u.go,1);g.uniform1f(z.u.t,this.t);const h=k.s*(58-34*this.dus);g.uniform2f(z.u.kay,-is[0]*h/en[0],is[1]*h/en[1]);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,this.fb[0].t);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.tz);g.bindVertexArray(this.bos);g.drawArrays(g.TRIANGLES,0,3);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,null);g.activeTexture(g.TEXTURE0);g.enable(g.BLEND)}
    else{g.bindFramebuffer(g.FRAMEBUFFER,null);g.viewport(0,0,W,H);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT)}
    hep(0)}
  /* ekran noktasına en yakın yaprakçık */
  bul(x,y,es=30){const k=this.kam,o=this.o||1,W=this.c.width/o,H=this.c.height/o;let en=es,s=null;const iz=(a,b,c)=>{const m=2600/(2600-c);return[(460+(a-460)*m-k.x)*k.s+W/2,(38+(b-38)*m-k.y)*k.s+(k.oy||0)+H/2]};
    for(const z of this.Y){if(!z._c)continue;const a=iz(...z._c.slice(0,3)),b=iz(...z._c.slice(3)),dx=b[0]-a[0],dy=b[1]-a[1],f=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy+1e-6))),d=Math.hypot(x-a[0]-dx*f,y-a[1]-dy*f);if(d<en){en=d;s=z}}return s}
}
