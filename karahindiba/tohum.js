/* tohum.js: karahindiba tohumlarını tel tel çizen motor (WebGL2). Bir örnek = bir tohum.
   Tohumun kendi eksenleri: başlangıç noktası tellerin çıktığı göbek, +y dışarı (tellere doğru), sap ve tohum -y yönünde. */
'use strict';
const TOH={SAP:.50,DANE:.17,TEL:.31,GOVDE:.215};
class Tohum{
 constructor(c,o={}){this.c=c;const g=this.g=GL.ac(c,{antialias:true,alpha:!!o.alfa,preserveDrawingBuffer:!!o.sakla});if(!g)return;this.n=o.n||170;this.tel=o.tel||96;this.seg=o.seg||5;this.kur()}
 kur(){const g=this.g,ORT=`uniform mat4 vp;uniform vec3 goz,gun;uniform vec2 en;uniform float od,di,gk;/* od: netlik uzaklığı, di: açıklık */
  vec3 don(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
  float coc(float z){return min(di*abs(1./max(z,.12)-1./od)*en.y,en.y*.05);}`;
 /* teller ve sap: ekrana bakan ince şerit */
 const VS=ORT+`layout(location=0)in vec4 a;layout(location=1)in vec4 b;layout(location=2)in vec4 ip;layout(location=3)in vec4 iq;layout(location=4)in vec4 is;
  out float yk,al,sv;out vec3 rk;uniform vec3 r0,r1;uniform float kal;
  vec3 nok(float s){if(b.w>.5)return vec3(.012*sin(s*3.14),-s*${TOH.SAP.toFixed(3)},0.);
   float ac=mix(1.42,b.x,is.x),L=b.y*(.9+.1*is.x),e=ac+(.10-b.z*.27)*s*s;return vec3(cos(a.z)*cos(e),sin(e),sin(a.z)*cos(e))*L*s+vec3(0.,.004,0.);}
  void main(){float s=a.x;vec3 p=nok(s),q=nok(s+.02),P=don(iq,p*ip.w)+ip.xyz,Q=don(iq,q*ip.w)+ip.xyz;vec4 A=vp*vec4(P,1.),B=vp*vec4(Q,1.);
   vec2 d=(B.xy/B.w-A.xy/A.w)*en;float l=length(d);d=l>1e-5?d/l:vec2(1.,0.);vec2 n=vec2(-d.y,d.x);
   float g0=b.w>.5?.0062*(1.+.5*s*s):.0026*(1.-.62*s),px=g0*ip.w*gk/A.w*kal,W=max(px,1.15)+coc(A.w);
   al=min(1.,px/W)*is.y*(b.w>.5?1.:mix(.22,1.,smoothstep(0.,.42,s)));yk=a.y;sv=s;gl_Position=vec4(A.xy+n*a.y*W/en*A.w*1.25,A.zw);
   vec3 T=normalize(Q-P),V=normalize(P-goz);float il=max(0.,dot(V,gun));vec3 dy=normalize(don(iq,vec3(0.,1.,0.)));float ark=.5+.5*dot(dy,gun);/* arkadan gelen ışık */
   float th=dot(T,normalize(gun-V)),sp=pow(max(0.,1.-th*th),26.);float tk=.62+.76*fract(a.w*7.31);
   vec3 k=mix(r0,r1,.16+.84*pow(il,5.));k*=tk*(.50+.42*ark+.34*pow(il,40.)+.75*sp*is.w);
   if(b.w>.5)k=mix(vec3(.50,.36,.30),vec3(.95,.78,.60),pow(il,6.))*(.75+.6*sp);else k*=1.+.5*smoothstep(.10,.0,s);
   rk=k;if(A.w<.1)gl_Position=vec4(2.,2.,2.,1.);}`;
 this.Pt=GL.prog(g,VS,`in float yk,al,sv;in vec3 rk;out vec4 o;uniform float ort;void main(){float k=1.-yk*yk;k*=k;float A=al*k*1.35;o=vec4(rk*A,A*ort);}`);
 /* tohumun danesi: gerçek fotoğraftan kesilmiş, eksen boyunca ekrana döner */
 this.Pd=GL.prog(g,ORT+`layout(location=0)in vec2 a;layout(location=2)in vec4 ip;layout(location=3)in vec4 iq;layout(location=4)in vec4 is;out vec2 v;out float bl,al,gl;
  void main(){float y=-${(TOH.SAP-.03).toFixed(3)}-a.y*${(TOH.DANE+.03).toFixed(3)};vec3 P=don(iq,vec3(0.,y,0.)*ip.w)+ip.xyz,T=don(iq,vec3(0.,1.,0.)),V=normalize(P-goz);vec3 N=cross(T,V);N/=max(length(N),.12);
   P+=N*(a.x-.5)*.066*ip.w;vec4 A=vp*vec4(P,1.);gl_Position=A.w<.1?vec4(2.,2.,2.,1.):A;v=vec2(a.x,a.y);bl=log2(max(1.,max(1.,coc(A.w))*440./(.2*ip.w*gk/A.w)));al=is.y;gl=pow(max(0.,dot(V,gun)),8.);}`,
  `in vec2 v;in float bl,al,gl;out vec4 o;uniform sampler2D dn;uniform float ko;void main(){vec4 c=textureLod(dn,v,bl);if(c.a<.02)discard;o=vec4(c.rgb*(ko+.55*gl*vec3(1.,.72,.5)),c.a)*al;}`);
 /* katı parçalar: göbek, çanak yaprakları, sap */
 this.Pk=GL.prog(g,ORT+`layout(location=0)in vec3 a;layout(location=1)in vec3 n;layout(location=5)in vec4 u;uniform vec3 yer;uniform float eg;out vec3 N,P;out vec4 q;
  void main(){vec3 p=a;float h=min(0.,p.y+.1);p.x+=eg*h*h*.12;P=p+yer;N=n;q=u;gl_Position=vp*vec4(P,1.);}`,
  `in vec3 N,P;in vec4 q;out vec4 o;uniform vec3 goz,gun;uniform sampler2D cu;uniform vec3 gok,yes;uniform float ac;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}
  void main(){vec3 n=normalize(N),V=normalize(goz-P);if(dot(n,V)<0.)n=-n;float ar=max(0.,dot(-V,gun)),kn=pow(1.-max(0.,dot(n,V)),2.4),wr=.5+.5*dot(n,gun),ust=.5+.5*n.y;vec3 al;float tr=0.;
   if(q.w<.5){al=texture(cu,q.xy).rgb;tr=.12;}
   else if(q.w<1.5){al=mix(vec3(.16,.20,.07),vec3(.34,.24,.15),q.y*q.y)*(.8+.4*abs(sin(q.x*9.)));tr=.55*(1.-abs(q.x-.5));}
   else{float c=q.x;al=mix(vec3(.42,.45,.22),vec3(.50,.33,.25),smoothstep(-.3,-2.4,P.y-0.)*.8+.06*sin(c*19.));al*=.94+.05*sin(c*63.+sin(P.y*5.)*.6)+.05*(h(floor(vec2(c*40.,P.y*30.)))-.5);tr=.40;}
   vec3 isk=mix(yes,gok,ust)*(.55+.45*ac)+vec3(1.,.72,.48)*(wr*wr*.35);vec3 k=al*isk;k+=al*vec3(1.35,.95,.55)*tr*pow(ar,3.)*1.3;k+=vec3(1.,.74,.5)*kn*(.18+.8*pow(ar,3.))*.6;o=vec4(k,1.);}`);
 /* şerit ağları */
 const D=[],I=[],serit=(m,f)=>{const b=D.length/8;for(let i=0;i<=m;i++)for(const s of[-1,1])D.push(...f(i/m,s));for(let i=0;i<m;i++){const k=b+i*2;I.push(k,k+1,k+2,k+2,k+1,k+3)}};
 const r=Tohum.rast(11);for(let j=0;j<this.tel;j++){const f=(j+r()*.8)/this.tel*6.2832,t=.30+(r()-.5)*.42+(j%3-1)*.10,L=TOH.TEL*(.84+.22*r()),z=r(),w=r();serit(this.seg,(s,y)=>[s*.98,y,f,w,t,L,z,0])}
 this.nt=I.length;const b=D.length;serit(this.seg*2,(s,y)=>[s*.98,y,0,.5,0,0,0,1]);this.ns=I.length-this.nt;
 const va=this.va=g.createVertexArray();g.bindVertexArray(va);const vb=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,vb);g.bufferData(g.ARRAY_BUFFER,new Float32Array(D),g.STATIC_DRAW);
 g.enableVertexAttribArray(0);g.vertexAttribPointer(0,4,g.FLOAT,false,32,0);g.enableVertexAttribArray(1);g.vertexAttribPointer(1,4,g.FLOAT,false,32,16);const ib=g.createBuffer();g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,ib);g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint16Array(I),g.STATIC_DRAW);
 this.T=new Float32Array(this.n*12);this.tb=g.createBuffer();const or=()=>{g.bindBuffer(g.ARRAY_BUFFER,this.tb);for(let i=0;i<3;i++){g.enableVertexAttribArray(2+i);g.vertexAttribPointer(2+i,4,g.FLOAT,false,48,i*16);g.vertexAttribDivisor(2+i,1)}};g.bindBuffer(g.ARRAY_BUFFER,this.tb);g.bufferData(g.ARRAY_BUFFER,this.T.byteLength,g.DYNAMIC_DRAW);or();
 this.vd=g.createVertexArray();g.bindVertexArray(this.vd);const db=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,db);g.bufferData(g.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);or();g.bindVertexArray(null)}
 static rast(t){return()=>{t|=0;t=t+0x6D2B79F5|0;let r=Math.imul(t^t>>>15,1|t);r=r+Math.imul(r^r>>>7,61|r)^r;return((r^r>>>14)>>>0)/4294967296}}
 /* tohumların göbekteki yönleri: ayçiçeği dizilişi, sapın geldiği yer boş */
 static yonler(n){const L=[],r=Tohum.rast(5);for(let i=0;i<n;i++){const y=1-(i+.5)/n*1.80,k=Math.sqrt(1-y*y),f=i*2.399963+(r()-.5)*.16,v=[Math.cos(f)*k+(r()-.5)*.05,y+(r()-.5)*.05,Math.sin(f)*k+(r()-.5)*.05],u=Math.hypot(...v);L.push(v.map(q=>q/u))}return L}
 /* +y ekseni a yönüne, sonra eksen çevresinde f kadar */
 static q(a,f,o,k){let x=a[2],z=-a[0],w=1+a[1];if(w<1e-4){x=1;z=0;w=0}const l=1/Math.hypot(x,z,w);x*=l;z*=l;w*=l;const s=Math.sin(f/2),c=Math.cos(f/2);o[k]=x*c-z*s;o[k+1]=w*s;o[k+2]=z*c+x*s;o[k+3]=w*c}
 kati(Y){/* göbek + çanak + sap */const g=this.g,V=[],I=[],K=TOH.GOVDE,ek=(p,n,u)=>{V.push(...p,...n,...u);return V.length/10-1};
  const A=26,B=18;for(let i=0;i<=B;i++)for(let j=0;j<=A;j++){const t=i/B*Math.PI,f=j/A*6.28319,n=[Math.sin(t)*Math.cos(f),Math.cos(t),Math.sin(t)*Math.sin(f)];ek([n[0]*K,n[1]*K*.86,n[2]*K],n,[j/A,i/B,0,0])}
  for(let i=0;i<B;i++)for(let j=0;j<A;j++){const k=i*(A+1)+j;I.push(k,k+1,k+A+1,k+A+1,k+1,k+A+2)}
  const r=Tohum.rast(3);for(let j=0;j<21;j++){const f=(j+r()*.6)/21*6.283*1.0+(j%2)*.1,dis=j%3===0,L=(dis?.30:.42)*(.85+.3*r()),w=dis?.030:.036,kv=.5+r()*1.1,b=V.length/10,C=Math.cos(f),S=Math.sin(f);let R=.10,y=-.17,ac=-.15-(dis?0:.35);const m=8;
   for(let i=0;i<=m;i++){const s=i/m,ww=w*Math.pow(1-s,.6)*(.7+.6*s*(1-s)*2)+.001,nr=[C*Math.cos(ac+1.57),Math.sin(ac+1.57),S*Math.cos(ac+1.57)];for(const q of[-1,1])ek([C*R-S*ww*q,y,S*R+C*ww*q],[nr[0]-S*q*.5,nr[1],nr[2]+C*q*.5],[q*.5+.5,s,0,1]);ac-=kv/m*(1+s*1.6);R+=Math.cos(ac)*L/m;R=Math.max(R,.055);y+=Math.sin(ac)*L/m}
   for(let i=0;i<m;i++){const k=b+i*2;I.push(k,k+1,k+2,k+2,k+1,k+3)}}
  const b=V.length/10,M=30,Z=12;for(let i=0;i<=M;i++)for(let j=0;j<=Z;j++){const f=j/Z*6.2832,R=.046+.03*Math.exp(-i*1.2),n=[Math.cos(f),0,Math.sin(f)];ek([n[0]*R,-.13-i*.2,n[2]*R],n,[j/Z,i/M,0,2])}for(let i=0;i<M;i++)for(let j=0;j<Z;j++){const k=b+i*(Z+1)+j;I.push(k,k+1,k+Z+1,k+Z+1,k+1,k+Z+2)}
  this.nk=I.length;this.vk=g.createVertexArray();g.bindVertexArray(this.vk);const v=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,v);g.bufferData(g.ARRAY_BUFFER,new Float32Array(V),g.STATIC_DRAW);[[0,3,0],[1,3,12],[5,4,24]].forEach(([l,n,o])=>{g.enableVertexAttribArray(l);g.vertexAttribPointer(l,n,g.FLOAT,false,40,o)});const ib=g.createBuffer();g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,ib);g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint16Array(I),g.STATIC_DRAW);g.bindVertexArray(null);
  /* göbeğin derisi: tohumların oturduğu çukurlar */
  const c=document.createElement('canvas');c.width=1024;c.height=512;const x=c.getContext('2d');x.fillStyle='#ccc9a6';x.fillRect(0,0,1024,512);for(let i=0;i<5000;i++){x.fillStyle=`rgba(${r()<.5?'255,250,225':'120,125,80'},${.05+r()*.10})`;x.fillRect(r()*1024,r()*512,2+r()*7,1+r()*4)}
  Y.forEach(d=>{const t=Math.acos(d[1]),f=(Math.atan2(d[2],d[0])/6.28319+1)%1,yg=1/Math.max(.2,Math.sin(t));for(const e of[-1,0,1]){const X=(f+e)*1024,Yy=t/Math.PI*512;x.save();x.translate(X,Yy);x.scale(yg,1);let q=x.createRadialGradient(0,0,2,0,0,15);q.addColorStop(0,'rgba(60,40,24,.95)');q.addColorStop(.26,'rgba(96,70,40,.8)');q.addColorStop(.36,'rgba(250,246,222,.95)');q.addColorStop(1,'rgba(250,246,222,0)');x.fillStyle=q;x.beginPath();x.arc(0,0,15,0,7);x.fill();x.restore()}});
  this.cu=GL.doku(g,c,{mip:1})}
 bak(W,H,ac,goz,yon){/* ac: dikey görüş (radyan) */const f=1/Math.tan(ac/2),n=.05,u=220,a=W/H;this.en=[W,H];this.gk=f*H/2;const z=[-yon[0],-yon[1],-yon[2]],l=Math.hypot(...z),Z=z.map(q=>q/l);let X=[Z[2],0,-Z[0]];const lx=Math.hypot(...X);X=X.map(q=>q/lx);const Y=[Z[1]*X[2]-Z[2]*X[1],Z[2]*X[0]-Z[0]*X[2],Z[0]*X[1]-Z[1]*X[0]],d=k=>-(k[0]*goz[0]+k[1]*goz[1]+k[2]*goz[2]);
  const V=[X[0],Y[0],Z[0],0,X[1],Y[1],Z[1],0,X[2],Y[2],Z[2],0,d(X),d(Y),d(Z),1],P=[f/a,0,0,0,0,f,0,0,0,0,(u+n)/(n-u),-1,0,0,2*u*n/(n-u),0],M=this.vp=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++){let s=0;for(let k=0;k<4;k++)s+=P[k*4+j]*V[i*4+k];M[i*4+j]=s}this.goz=goz;this.X=X;this.Y=Y;this.Z=Z;return M}
 ort(P,e){const g=this.g,u=P.u;g.useProgram(P.p);g.uniformMatrix4fv(u.vp,false,this.vp);u.goz&&g.uniform3fv(u.goz,this.goz);u.gun&&g.uniform3fv(u.gun,e.gun);u.en&&g.uniform2f(u.en,...this.en);u.od&&g.uniform1f(u.od,e.od);u.di&&g.uniform1f(u.di,e.di);u.gk&&g.uniform1f(u.gk,this.gk);return u}
 cizKati(e){const g=this.g,u=this.ort(this.Pk,e);g.uniform3fv(u.yer,e.yer||[0,0,0]);g.uniform1f(u.eg,e.eg||0);g.uniform3fv(u.gok,e.gok||[.62,.5,.72]);g.uniform3fv(u.yes,e.yes||[.22,.26,.14]);g.uniform1f(u.ac,e.ac??1);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.cu);g.uniform1i(u.cu,0);g.enable(g.DEPTH_TEST);g.depthMask(true);g.disable(g.BLEND);g.bindVertexArray(this.vk);g.drawElements(g.TRIANGLES,this.nk,g.UNSIGNED_SHORT,0)}
 /* T: örnek başına [x,y,z,ölçek, q4, açıklık, saydamlık, -, parıltı] */
 cizTohum(m,e){const g=this.g;if(!m)return;g.bindBuffer(g.ARRAY_BUFFER,this.tb);g.bufferSubData(g.ARRAY_BUFFER,0,this.T.subarray(0,m*12));g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);e.der===false?g.disable(g.DEPTH_TEST):g.enable(g.DEPTH_TEST);g.depthMask(false);
  if(this.dn){const u=this.ort(this.Pd,e);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.dn);g.uniform1i(u.dn,0);g.uniform1f(u.ko,e.ko??.62);g.bindVertexArray(this.vd);g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,m)}
  const u=this.ort(this.Pt,e);g.uniform3fv(u.r0,e.r0||[.55,.50,.66]);g.uniform3fv(u.r1,e.r1||[1.25,.98,.72]);g.uniform1f(u.kal,e.kal||1);g.uniform1f(u.ort,e.ort??.55);g.bindVertexArray(this.va);
  g.drawElementsInstanced(g.TRIANGLES,this.ns,g.UNSIGNED_SHORT,this.nt*2,m);g.drawElementsInstanced(g.TRIANGLES,Math.round(this.tel*(e.seyrek||1))*this.seg*6,g.UNSIGNED_SHORT,0,m);g.depthMask(true)}
 dane(i){this.dn=GL.doku(this.g,i,{alfa:1,mip:1})}
}
