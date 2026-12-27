/* isin.js: gerçek bir el filminden parmak parmak bükülen röntgen. Yoğunluklar toplanır, sonra renge çevrilir. */
'use strict';
const EL={w:1280,h:1818,bilek:[213,1590],uc:[[88,340],[325,122],[583,52],[878,178],[1216,816]],/* serçe, yüzük, orta, işaret, başparmak */
  p:[[[264,885],[171,631],[115,484],[80,328]],[[399,817],[369,480],[339,262],[322,100]],[[552,785],[572,420],[580,196],[583,36]],[[740,817],[819,486],[862,305],[884,160]],[[693,1397],[943,1146],[1103,939],[1226,802]]]};
const kc=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],kb=(a,b)=>{const d=b[0]*b[0]+b[1]*b[1]||1e-9;return[(a[0]*b[0]+a[1]*b[1])/d,(a[1]*b[0]-a[0]*b[1])/d]},kt=(a,b)=>[a[0]+b[0],a[1]+b[1]],kf=(a,b)=>[a[0]-b[0],a[1]-b[1]],kd=(a)=>Math.hypot(a[0],a[1]),ky=a=>[Math.cos(a),Math.sin(a)];
class Isin{constructor(c,resim){this.c=c;this.src=resim;this.par=new Map;this.ay=1;/* 1: sağ el */this.poz=0;this.ac=0;this.fl=0;this.neg=0;this.dal=[];this.a=null;this.uc=null;this.can=0}
  async kur(){if(this.g||this.yok)return;const g=GL.ac(this.c,{preserveDrawingBuffer:true});if(!g){this.yok=1;return}this.g=g;
    const f16=g.getExtension('EXT_color_buffer_float')||g.getExtension('EXT_color_buffer_half_float');this.hf=!!f16;
    const im=await GL.yuk(this.src);this.T=GL.doku(g,im,{mip:1});this.ag(g);
    this.E=GL.prog(g,`layout(location=0)in vec2 q;layout(location=1)in vec4 bi;layout(location=2)in vec4 bw;uniform vec4 m[36];uniform vec2 en;out vec2 uv0;out float yg;void main(){vec2 p=vec2(0.);float y=0.;for(int i=0;i<4;i++){int k=int(bi[i])*2;p+=bw[i]*vec2(dot(m[k].xyz,vec3(q,1.)),dot(m[k+1].xyz,vec3(q,1.)));y+=bw[i]*m[k].w;}yg=y;uv0=q/vec2(1280.,1818.);gl_Position=vec4(p.x/en.x*2.-1.,1.-p.y/en.y*2.,0.,1.);}`,
    `in vec2 uv0;in float yg;out vec4 o;uniform sampler2D el;void main(){float uz=max(0.,uv0.y-.978);vec2 uv=vec2(uv0.x+.0035*sin(uz*41.)*smoothstep(0.,.05,uz)-.03*uz,min(uv0.y,.978+.012*(1.-exp(-uz*30.))));vec2 s=vec2(uv.x*.6660,uv.y);vec2 f=vec2(.6680+clamp(uv.x,0.,.995)*.3320,uv.y*.4985);float b=texture(el,s).r,e=texture(el,f).r,z=texture(el,f+vec2(0.,.5005)).r;b=max(0.,b-.03);e=max(0.,e-.03);if(uv.x<0.||uv.x>1.||uv.y<0.)b=e=0.;b*=1.-.10*smoothstep(0.,.2,uz)+.05*sin(uz*63.+uv0.x*9.)*smoothstep(0.,.1,uz);o=vec4(b*yg,e*yg,z,1.)*${this.hf?'1.':'.5'};}`);
    this.B=GL.prog(g,GL.tam,`in vec2 v;out vec4 o;uniform sampler2D a;uniform vec2 d;void main(){vec4 s=texture(a,v)*.227;s+=(texture(a,v+d*1.385)+texture(a,v-d*1.385))*.316;s+=(texture(a,v+d*3.23)+texture(a,v-d*3.23))*.0703;o=s;}`);
    this.S=GL.prog(g,GL.tam,`in vec2 v;out vec4 o;uniform sampler2D a,b1,b2;uniform vec2 en;uniform float t,ac,fl,neg,poz,grn,cz;uniform vec4 par[5];uniform vec2 mer;uniform vec3 dl;float h1(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*43758.5453);}
void main(){vec2 P=vec2(v.x,1.-v.y)*en;float olc=en.x/393.;vec4 d=texture(a,v)*${this.hf?'1.':'2.'};vec4 g1=texture(b1,v)*${this.hf?'1.':'2.'},g2=texture(b2,v)*${this.hf?'1.':'2.'};float b=d.r,e=d.g,z=min(d.b,1.3);
 /* ışın bir noktadan açılır */
 float dr=dl.z>0.?smoothstep(dl.z*1.15,dl.z*.55,length(P-dl.xy)):0.;float go=max(poz,dr*step(.001,dl.z));float kn=dl.z>0.?exp(-pow((length(P-dl.xy)-dl.z*.9)/(46.*olc),2.))*fl:0.;
 float bb=b*go,zz=z*go;
 /* karanlık: et pembe, kemik asit yeşili */
 float al=1.-smoothstep(.25,1.05,length((P-mer)/en*vec2(1.05,.92)));vec3 k=vec3(.062,.012,.110)+vec3(.20,.012,.20)*al*(.45+.55*go);k+=vec3(.95,.05,.42)*g2.g*.22*(.35+.65*ac);
 float et=1.-exp(-(e*1.1+.42*smoothstep(.03,.4,e)));float kena=clamp((e-g1.g)*2.2+.5,0.,1.);vec3 pe=mix(vec3(.93,.02,.40),vec3(1.,.20,.56),kena);k=mix(k,pe,min(1.,et*1.35)*mix(.50,.92,go)*(.86+.14*ac));
 float kb=1.-exp(-bb*3.7);vec3 kr=mix(vec3(1.,.44,.40),vec3(.70,1.,.06),smoothstep(.02,.36,bb));kr=mix(kr,vec3(.96,1.,.62),smoothstep(.40,.85,bb));kr=mix(kr,vec3(1.),smoothstep(.85,1.4,bb));k=mix(k,kr*(.40+.95*smoothstep(.0,.72,bb)),kb);
 k+=vec3(.62,1.,.06)*(g1.r*.34+g2.r*.34)*go*(1.+fl*1.6)*(1.-.45*kb);
 k=mix(k,vec3(1.,1.,.94),smoothstep(.25,.7,zz));k+=vec3(.9,1.,.5)*g1.b*go*.55;
 for(int i=0;i<5;i++)if(par[i].z>0.){float r=length(P-par[i].xy)/olc;k+=vec3(1.,.55,.75)*par[i].z*(exp(-r*r/900.)*.24+exp(-pow((r-30.-par[i].w*26.)/2.4,2.))*.55*(1.-par[i].w));}
 k+=vec3(.95,1.,.55)*kn*.9;
 /* aydınlık baskı: sarı-yeşil kâğıt, pembe et, koyu kemik */
 vec3 l=vec3(.835,1.,.10);l=mix(l,vec3(.93,1.,.36),.5*al);{float ep=1.-exp(-e*3.4);vec3 pk=mix(vec3(1.,.42,.60),vec3(1.,.07,.42),smoothstep(.25,1.,ep));l=mix(l,pk,smoothstep(0.,.75,ep));}l*=mix(vec3(1.),vec3(.135,.035,.20),kb*.0+min(1.,(1.-exp(-b*2.7))*1.08)*poz);l=mix(l,vec3(.07,.01,.11),smoothstep(.2,.7,z)*poz);
 vec3 c=mix(k,l,neg);
 c+=(h1(floor(P/olc*1.6)+floor(t*24.)*.37)-.5)*grn*(1.-.4*neg);
 /* tarama ışığı */
 c+=mix(vec3(.9,1.,.4),vec3(1.),neg)*exp(-pow((P.y/en.y-cz)*70.,2.))*.5*step(0.,cz);
 c=mix(c,vec3(.98,1.,.86),clamp(fl*fl*.92,0.,1.));o=vec4(clamp(c,0.,1.),1.);}`);
    this.boyut2()}
  ag(g){const X=80,Y=150,Yk=2750,V=[],I=[],W=[];/* kemikler: 0 el ayası, 1 önkol, 2+3*f+i parmaklar */
    const par=[[0,[213,1500],[552,785]]];[[250,1330,264,885],[380,1290,399,817],[500,1300,552,785],[600,1330,740,817],[430,1420,560,1400],[640,1110,640,1112]].forEach(s=>par.push([0,[s[0],s[1]],[s[2],s[3]]]));par.shift();
    par.push([1,[235,1640],[220,2900]],[1,[330,1640],[300,2900]],[1,[520,1640],[500,2900]]);EL.p.forEach((f,i)=>{for(let j=0;j<3;j++)par.push([2+3*i+j,f[j],f[j+1]])});
    const uz=(p,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=kis(((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy));return Math.hypot(p[0]-a[0]-dx*t,p[1]-a[1]-dy*t)};
    for(let y=0;y<=Y;y++)for(let x=0;x<=X;x++){const p=[-20+x/X*1320,y/Y*Yk];V.push(...p);let dp=1e9;for(const[k,a,b]of par)if(k===0)dp=Math.min(dp,uz(p,a,b));let w;
      if(p[1]>1470){const q=yum(1480,1720,p[1]);w=[[0,1-q],[1,q],[0,0],[0,0]]}else{let f=0,df=1e9;EL.p.forEach((c,i)=>{for(let j=0;j<3;j++){const u=uz(p,c[j],c[j+1]);if(u<df){df=u;f=i}}});const c=EL.p[f],n=f>3?3:5,q=Math.pow(dp,n)/(Math.pow(dp,n)+Math.pow(df,n)+1e-6),gs=f>3?[60,30,30]:[34,24,20];
        const e=[0,1,2].map(j=>{const A=j?c[j-1]:f>3?[640,1450]:EL.bilek,B=c[j],C=c[j+1],d1=kf(B,A),d2=kf(C,B),l1=kd(d1),l2=kd(d2),n=[d1[0]/l1+d2[0]/l2,d1[1]/l1+d2[1]/l2],l=kd(n);return yum(-gs[j],gs[j],((p[0]-B[0])*n[0]+(p[1]-B[1])*n[1])/l)});
        const s0=q*(f>3?Math.max(e[0],df<60?yum(-70,20,c[0][1]-p[1]+(p[0]-c[0][0])):0):e[0]);w=[[0,1-s0],[2+3*f,s0*(1-e[1])],[3+3*f,s0*e[1]*(1-e[2])],[4+3*f,s0*e[1]*e[2]]]}
      const s=1;W.push(...w.map(v=>v[0]));W.push(...w.map(v=>v[1]/s))}
    for(let y=0;y<Y;y++)for(let x=0;x<X;x++){const i=y*(X+1)+x;I.push(i,i+1,i+X+1,i+1,i+X+2,i+X+1)}
    this.va=g.createVertexArray();g.bindVertexArray(this.va);const b=(d,l,n,s,o)=>{g.enableVertexAttribArray(l);g.vertexAttribPointer(l,n,g.FLOAT,false,s,o)};g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array(V),g.STATIC_DRAW);b(0,0,2,8,0);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array(W),g.STATIC_DRAW);b(0,1,4,32,0);b(0,2,4,32,16);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint16Array(I),g.STATIC_DRAW);this.nI=I.length;g.bindVertexArray(null);this.v0=g.createVertexArray();this.m=new Float32Array(144)}
  boyut(M){this.M=M;this.W=M.W;this.H=M.H;this.o=tuval(this.c,M,2);if(this.g)this.boyut2()}
  boyut2(){const g=this.g,w=this.c.width,h=this.c.height;if(this.fw===w&&this.fh===h||!w)return;this.fw=w;this.fh=h;const y=(w,h)=>{const t=g.createTexture(),f=g.createFramebuffer();g.bindTexture(g.TEXTURE_2D,t);this.hf?g.texImage2D(g.TEXTURE_2D,0,g.RGBA16F,w,h,0,g.RGBA,g.HALF_FLOAT,null):g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,w,h,0,g.RGBA,g.UNSIGNED_BYTE,null);for(const[a,b]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,b);g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);return{t,f,w,h}};(this.F||[]).forEach(f=>{g.deleteTexture(f.t);g.deleteFramebuffer(f.f)});const q=(k)=>[Math.max(4,w/k|0),Math.max(4,h/k|0)];this.F=[y(w,h),y(...q(4)),y(...q(4)),y(...q(14)),y(...q(14))]}
  /* dinlenme duruşu: tabanı s ölçekli, orta parmak ucu (x,y)'de */
  dinlen(s,x,y,aci=0){this.s0=s;const a=[s*Math.cos(aci),s*Math.sin(aci)];this.ra=a;this.rb=kf([x,y],kc(a,this.z(EL.uc[2])));if(!this.a){this.a=[...a];this.b=[...this.rb];this.uc=EL.uc.map(u=>kt(kc(a,this.z(u)),this.b))}}
  z(p,ay=this.ay){return ay>0?[EL.w-p[0],p[1]]:p}
  /* dokunuşları parmaklara dağıt: en az zorlayan dizilişi seç */
  eslestir(){const P=[...this.par.values()].slice(0,5),n=P.length;if(!n)return;let en=null;const den=(ay,d)=>{const f=this.uy(P,d,ay),a=f.a,s0=this.s0;let c=0;P.forEach((p,i)=>{const e=kf(kt(kc(a,this.z(EL.uc[d[i]],ay)),f.b),p.p);c+=(e[0]*e[0]+e[1]*e[1])/(s0*s0)/9000});c+=Math.pow(Math.atan2(a[1],a[0]),2)*3+Math.pow(Math.log(kd(a)/s0),2)*4+(ay!==this.ay?.9:0);P.forEach((p,i)=>{if(p.f!==undefined&&p.f!==d[i])c+=.55;if(d[i]===3)c-=.12;if(d[i]===0)c+=.06});if(n===2&&d.includes(4)&&!d.includes(3))c+=.3;if(!en||c<en.c)en={c,d:[...d],ay}};
    const gez=(ay,d)=>{if(d.length===n){den(ay,d);return}for(let f=0;f<5;f++)if(!d.includes(f))gez(ay,[...d,f])};if(n===1&&!this.can){const R=[0,1,2,3,4].map(f=>{const u=kt(kc(this.ra,this.z(EL.uc[f])),this.rb);return Math.abs(u[0]-P[0].p[0])+.35*Math.abs(u[1]-P[0].p[1])-(f===3?14:0)});en={d:[R.indexOf(Math.min(...R))],ay:this.ay}}else{gez(1,[]);gez(-1,[])}
    if(en.ay!==this.ay){this.ay=en.ay;this.a=null;this.dinlen(this.s0,...this.dn);const f=this.uy(P,en.d,en.ay);this.a=f.a;this.b=f.b;this.uc=EL.uc.map(u=>kt(kc(f.a,this.z(u)),f.b))}P.forEach((p,i)=>p.f=en.d[i]);this.can=1}
  uy(P,d,ay){const n=P.length,Z=P.map((p,i)=>this.z(EL.uc[d[i]],ay)),mz=Z.reduce(kt,[0,0]).map(v=>v/n),mp=P.reduce((s,p)=>kt(s,p.p),[0,0]).map(v=>v/n);let u=[0,0],l=0;const L=450000;P.forEach((p,i)=>{const z=kf(Z[i],mz),q=kf(p.p,mp);u=kt(u,kc([z[0],-z[1]],q));l+=z[0]*z[0]+z[1]*z[1]});let a0=[this.s0,0];if(n===1&&this.ra){const A=this.ra,z=this.z(EL.uc[d[0]],ay),m=this.z(EL.p[d[0]][0],ay),e=kc(A,kf(z,m)),D=kf(mp,kt(kc(A,z),this.rb)),u=kb(D,e),x=kis(u[0]*.62,-.34,.07),y=kis(u[1]*.62,-.26,.26);return{a:A,b:kt(this.rb,kf(D,kc(e,[x,y])))}}let a=[(u[0]+L*a0[0])/(l+L),(u[1]+L*a0[1])/(l+L)];const r=kis(kd(a),this.s0*.84,this.s0*1.5),t=kis(Math.atan2(a[1],a[0]),-.75,.75);a=[r*Math.cos(t),r*Math.sin(t)];return{a,b:kf(mp,kc(a,mz))}}
  dok(id,x,y){const v=this.par.get(id);if(v){v.p=[x,y];return}if(this.par.size>4)return;this.par.set(id,{p:[x,y],t:0});this.eslestir();if(this.par.size===1||this.fl<.25){this.fl=1;this.poz0=this.poz}if(this.poz<.5){this.dal=[x,y,1]}}
  birak(id){this.par.delete(id);if(!this.par.size)this.can=0}
  her(t,dt,O={}){if(!this.g||!this.uc)return;const P=[...this.par.values()].filter(p=>p.f!==undefined),n=P.length;
    let ha=this.ra,hb=this.rb;if(n){const f=this.uy(P,P.map(p=>p.f),this.ay);ha=f.a;hb=f.b;this.sa=ha;this.sb=hb}else if(this.kal){ha=this.sa||ha;hb=this.sb||hb}
    const q=1-Math.exp(-dt*(n?17:4)),oa=this.a;this.a=kt(this.a,kf(ha,this.a).map(v=>v*q));this.b=kt(this.b,kf(hb,this.b).map(v=>v*q));
    const ku=O.kivir??1,sk=sakin?.25:1;
    for(let f=0;f<5;f++){const p=P.find(p=>p.f===f);let h,k;const dz=kt(kc(this.a,this.z(EL.uc[f])),this.b);if(p){h=p.p;k=1-Math.exp(-dt*42);p.t+=dt}else if(this.kal&&!n&&this.son){h=this.son[f];k=q}else{const mc=kt(kc(this.a,this.z(EL.p[f][0])),this.b),d=kf(dz,mc),w=t*(.55+f*.07)+f*1.9,c=1-(.035+.035*Math.sin(w))*ku*sk,s=.028*Math.sin(t*.43+f*1.3)*ku*sk;h=kt(mc,kc(d,[c*Math.cos(s),c*Math.sin(s)]));k=1-Math.exp(-dt*(n?13:5))}
      this.uc[f]=kt(this.uc[f],kf(h,this.uc[f]).map(v=>v*k))}
    if(n)this.son=this.uc.map(u=>[...u]);
    if(this.dal.length){this.dal[2]+=dt*this.H*2.6;if(this.dal[2]>this.H*2.3){this.dal=[];this.poz=1}}
    this.fl*=Math.exp(-dt*(sakin?9:5.2));if(this.fl<.004)this.fl=0;this.ac+=((n?1:0)-this.ac)*Math.min(1,dt*4);
    this.kemik();this.ciz(t,O)}
  kemik(){const m=this.m,a=this.a,s=kd(a),ay=this.ay;
    const yaz=(k,A,B,o,V,l,en,y)=>{/* o çevresinde: eksen boyunca V, dik yönde en */const e=[(B[0]-A[0])/l,(B[1]-A[1])/l],v=[V[0]/l,V[1]/l],vl=kd(v)||1e-6,n=[-v[1]/vl*en,v[0]/vl*en];
      const ax=v[0]*e[0]+n[0]*-e[1],bx=v[0]*e[1]+n[0]*e[0],ayy=v[1]*e[0]+n[1]*-e[1],by=v[1]*e[1]+n[1]*e[0];/* p'=o+M(p-A) */const X=ay>0?-1:1;const cx=ay>0?EL.w:0;/* z.x = cx + X*x */const i=k*8;m[i]=ax*X;m[i+1]=bx;m[i+2]=o[0]-ax*A[0]-bx*A[1]+ax*cx;m[i+3]=y;m[i+4]=ayy*X;m[i+5]=by;m[i+6]=o[1]-ayy*A[0]-by*A[1]+ayy*cx;m[i+7]=0};
    const w=this.z(EL.bilek),W=kt(kc(a,w),this.b);yaz(0,[0,0],[0,1000],this.b,kc(a,[0,1000]),1000,s,1);
    const t=Math.atan2(a[1],a[0])*.35;yaz(1,w,[w[0],w[1]+1000],W,kc([s*Math.cos(t),s*Math.sin(t)],[0,1000]),1000,s,1);
    for(let f=0;f<5;f++){const J=EL.p[f].map(p=>this.z(p)),u=this.z(EL.uc[f]),mc=kt(kc(a,J[0]),this.b),r=kf(u,J[0]);let d=kf(this.uc[f],mc);const rs=kc(a,r);let o=kb(d,rs),or=kis(kd(o),.46,1.14),aci=kis(Math.atan2(o[1],o[0]),f>3?-.75:-.5,f>3?.75:.5);
      let c=[1,1,1];if(or<1){let x=0,y=1.35;const L=[0,1,2].map(j=>kd(kf(J[j+1],J[j]))),T=L[0]+L[1]+L[2],K=[.9,.72,1.];for(let i=0;i<12;i++){const k=(x+y)/2;(L[0]*Math.cos(K[0]*k)+L[1]*Math.cos(K[1]*k)+L[2]*Math.cos(K[2]*k))/T>or?x=k:y=k}c=K.map(v=>Math.cos(v*x))}else c=[or,or,or];
      const dn=ky(aci),V=[0,1,2].map(j=>kc(kc(a,kf(J[j+1],J[j])),dn).map(v=>v*c[j]));let S=mc;for(let j=0;j<3;j++){const l=kd(kf(J[j+1],J[j]));yaz(2+3*f+j,J[j],J[j+1],S,V[j],l,s*(c[j]<1?1:1),Math.min(1.7,1/Math.max(.5,c[j])));S=kt(S,V[j])}}}
  ciz(t,O={}){const g=this.g,F=this.F;if(g.isContextLost())return;const bag=(f)=>{g.bindFramebuffer(g.FRAMEBUFFER,f?f.f:null);g.viewport(0,0,f?f.w:this.fw,f?f.h:this.fh)},dk=(i,t,u)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t);g.uniform1i(u,i)};
    bag(F[0]);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE);g.useProgram(this.E.p);g.bindVertexArray(this.va);g.uniform4fv(this.E.u.m,this.m);g.uniform2f(this.E.u.en,this.W,this.H);dk(0,this.T,this.E.u.el);g.drawElements(g.TRIANGLES,this.nI,g.UNSIGNED_SHORT,0);g.disable(g.BLEND);
    g.bindVertexArray(this.v0);g.useProgram(this.B.p);const bl=(a,b,x,y)=>{bag(b);dk(0,a.t,this.B.u.a);g.uniform2f(this.B.u.d,x,y);g.drawArrays(g.TRIANGLES,0,3)};bl(F[0],F[1],2/F[0].w*1.3,0);bl(F[1],F[2],0,1.2/F[1].h);bl(F[2],F[1],1.6/F[1].w,0);bl(F[1],F[2],0,1.6/F[1].h);bl(F[2],F[3],1.4/F[3].w,0);bl(F[3],F[4],0,1.4/F[3].h);bl(F[4],F[3],2.2/F[3].w,0);bl(F[3],F[4],0,2.2/F[3].h);
    bag(null);const S=this.S,u=S.u;g.useProgram(S.p);dk(0,F[0].t,u.a);dk(1,F[2].t,u.b1);dk(2,F[4].t,u.b2);const o=this.o;g.uniform2f(u.en,this.fw,this.fh);g.uniform1f(u.t,t%97);g.uniform1f(u.ac,this.ac);g.uniform1f(u.fl,this.fl*(sakin?.35:1));g.uniform1f(u.neg,O.neg||0);g.uniform1f(u.poz,this.poz);g.uniform1f(u.grn,(O.grn??.05));g.uniform1f(u.cz,O.cz??-1);
    const mer=kt(kc(this.a,this.z([560,900])),this.b);g.uniform2f(u.mer,mer[0]*o,mer[1]*o);g.uniform3f(u.dl,(this.dal[0]||0)*o,(this.dal[1]||0)*o,(this.dal[2]||0)*o);const p=new Float32Array(20);[...this.par.values()].slice(0,5).forEach((v,i)=>p.set([v.p[0]*o,v.p[1]*o,1,Math.min(1,v.t*1.6)],i*4));g.uniform4fv(u.par,p);g.drawArrays(g.TRIANGLES,0,3)}
}
