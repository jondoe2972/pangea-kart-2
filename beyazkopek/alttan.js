/* alttan.js: köpekbalığının derinden yüzeye bakışı. Su yüzeyi kırılma hesabıyla, canlılar eklemli modellerle çizilir. */
'use strict';
const m3={ca(a,b){const o=new Array(9);for(let i=0;i<3;i++)for(let j=0;j<3;j++)o[i*3+j]=a[i*3]*b[j]+a[i*3+1]*b[3+j]+a[i*3+2]*b[6+j];return o},v(a,x){return[a[0]*x[0]+a[1]*x[1]+a[2]*x[2],a[3]*x[0]+a[4]*x[1]+a[5]*x[2],a[6]*x[0]+a[7]*x[1]+a[8]*x[2]]},
  x(a){const c=Math.cos(a),s=Math.sin(a);return[1,0,0,0,c,-s,0,s,c]},y(a){const c=Math.cos(a),s=Math.sin(a);return[c,0,s,0,1,0,-s,0,c]},z(a){const c=Math.cos(a),s=Math.sin(a);return[c,-s,0,s,c,0,0,0,1]},
  /* a yönünü b yönüne en kısa yoldan çevirir */
  yay(a,b){const n=v=>{const l=Math.hypot(...v);return v.map(q=>q/l)};a=n(a);b=n(b);const[x,y,z]=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],c=a[0]*b[0]+a[1]*b[1]+a[2]*b[2],k=1/Math.max(1+c,.001);return[c+k*x*x,k*x*y-z,k*x*z+y,k*x*y+z,c+k*y*y,k*y*z-x,k*x*z-y,k*y*z+x,c+k*z*z]}};
const SUFN=`uniform float t;uniform vec2 ak;
vec2 egim(vec2 p){p+=ak;vec2 g=vec2(0.);p+=.35*vec2(sin(p.y*.7+t*.3),cos(p.x*.6-t*.25));const vec4 D[10]=vec4[10](vec4(0.966,0.259,1.5,0.05),vec4(0.469,0.883,2.3,0.05),vec4(0.819,-0.574,3.4,0.046),vec4(-0.225,0.974,4.7,0.046),vec4(0.788,0.616,6.9,0.044),vec4(0.309,-0.951,9.7,0.044),vec4(-0.656,0.755,13.1,0.042),vec4(0.990,-0.139,18.3,0.038),vec4(0.105,0.995,25.7,0.03),vec4(0.643,0.766,36.0,0.022));
for(int i=0;i<10;i++){vec4 d=D[i];float f=dot(d.xy,p)*d.z+t*sqrt(9.8*d.z)*.62+float(i)*1.7;g+=d.xy*d.w*(cos(f)+.45*cos(2.*f+1.3));p+=.05*g;}return g;}
vec3 ortu(vec3 c,vec3 su,float m){vec3 T=exp(-m*vec3(.190,.048,.056));return c*T+su*(1.-exp(-m*.050));}`;
class Alttan{constructor(c){this.c=c;this.goz=1;this.bul=1;this.t=0;this.S=[]}
  kur(){if(this.g)return;const g=this.g=GL.ac(this.c,{preserveDrawingBuffer:true,alpha:false});if(!g){this.yok=1;return}
    this.va=g.createVertexArray();
    this.Z=GL.prog(g,GL.tam,`in vec2 v;out vec4 o;uniform vec2 en;uniform vec3 C,F,U,sg;uniform vec4 kam;uniform vec3 iz[3];uniform float goz;${SUFN}
float h1(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*43758.5453);}float gu(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
void main(){vec2 s=(v*2.-1.-kam.zw)/kam.xy;vec3 d=normalize(vec3(s.x,0.,0.)+U*s.y+F);vec3 su=vec3(.004,.135,.165);vec3 c;
 if(d.y<.03){c=su*.4;}else{float m=-C.y/d.y;vec3 P=C+d*m;vec2 e=egim(P.xz)*(1.-.45*smoothstep(8.,22.,m));
  for(int i=0;i<3;i++){vec2 q=P.xz-iz[i].xy;float r=length(q);e+=normalize(q+.001)*sin(r*11.-t*6.)*.10*exp(-r*1.5)*iz[i].z;}
  vec3 n=normalize(vec3(e.x,-1.,e.y));vec3 r=refract(d,n,1.333);float cs=-dot(d,n);
  vec3 derin=mix(vec3(.0,.085,.105),vec3(.004,.20,.215),smoothstep(.0,.9,d.y));
  if(dot(r,r)<.01){vec3 y=reflect(d,n);c=derin*(1.+.9*smoothstep(-.75,-.2,y.y));c+=vec3(.05,.36,.34)*pow(gu(P.xz*2.4+ak*2.+t*.4),4.)*.6;}
  else{float f0=pow(1.-max(r.y,0.),5.);float T=1.-clamp(.02+f0,0.,1.);vec2 bp=r.xz/(r.y+.25)*1.3;float bu=gu(bp*1.7+3.)*.6+gu(bp*4.1)*.4;vec3 gk=mix(vec3(.50,.80,.86),vec3(.20,.56,.72),smoothstep(.0,.9,r.y));gk=mix(gk,vec3(.92,1.,1.),smoothstep(.40,.80,bu)*.55);float sd=max(dot(r,sg),0.);gk+=vec3(1.,.97,.86)*(pow(sd,240.)*4.5+pow(sd,40.)*.9+pow(sd,9.)*.42);c=mix(derin,gk*1.12,T);}
  c=ortu(c,su,m);}
 /* ışık huzmeleri: güneşin görüntüsünden yayılır */
 vec2 gs=vec2(dot(sg.xz,vec2(1.,0.)),0.);vec3 si=normalize(vec3(sg.x/1.333,sqrt(1.-dot(sg.xz,sg.xz)/1.777),sg.z/1.333));vec2 gp=vec2(si.x,dot(si,U))/dot(si,F);vec2 k=s-gp;float a=atan(k.y,k.x),l=length(k);
 vec2 y=vec2(cos(a),sin(a));float h=gu(y*5.+t*.13)*gu(y*11.-t*.17+4.)*1.6+gu(y*23.+t*.21+9.)*.35;h=smoothstep(.28,1.05,h);c+=vec3(.42,.95,.86)*h*exp(-l*1.7)*smoothstep(.02,.28,l)*.50;
 c+=vec3(.55,1.,.9)*exp(-l*l*9.)*.16;
 for(int i=0;i<3;i++){float fi=float(i);vec2 q=s*(5.+fi*4.)+vec2(sin(t*.12+fi)*.5,-t*(.10+.05*fi)+fi*3.);vec2 id=floor(q);float r=h1(id+fi*17.);vec2 p=fract(q)-.5-(vec2(h1(id+2.),h1(id+5.))-.5)*.7;c+=vec3(.5,.9,.85)*smoothstep(.05,.0,length(p))*step(.72,r)*.13*(.6+.4*sin(t+r*30.));}
 o=vec4(c/(1.+.18*c),1.);}`);
    this.B=GL.prog(g,`layout(location=0)in vec3 p;layout(location=1)in vec3 n;layout(location=2)in vec4 ki;layout(location=3)in vec4 kw;uniform vec4 km[60];uniform mat4 pv;uniform mat3 dn;uniform vec3 yer;out vec3 W,N,R;void main(){vec4 q=vec4(p*2.2,1.);vec3 a=vec3(0.),b=vec3(0.);for(int i=0;i<4;i++){int j=int(ki[i])*3;vec4 x=km[j],y=km[j+1],z=km[j+2];a+=kw[i]*vec3(dot(x,q),dot(y,q),dot(z,q));b+=kw[i]*vec3(dot(x.xyz,n),dot(y.xyz,n),dot(z.xyz,n));}W=dn*a+yer;N=dn*b;R=q.xyz;gl_Position=pv*vec4(W,1.);}`,
    `in vec3 W,N,R;out vec4 o;uniform vec3 C,sg;uniform float tur,goz;${SUFN}
float h1(vec2 q){return fract(sin(dot(q,vec2(12.99,78.2)))*43758.5);}float gu(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float bn(float a,float b,float x){float w=fwidth(x)+.002;return smoothstep(a-w,a+w,x)*smoothstep(b+w,b-w,x);}float us(float a,float x){float w=fwidth(x)+.002;return smoothstep(a-w,a+w,x);}
void main(){if(tur<2.5&&W.y>(tur>1.5?.50:.015)+.03*sin(W.x*3.+t*2.)*sin(W.z*2.6-t))discard;vec3 n=normalize(N);vec3 V=normalize(C-W);if(dot(n,V)<-.35)n=-n;vec3 a;float pr=.0;float ax=abs(R.x);
 if(tur<.5){/* fok */a=mix(vec3(.17,.115,.075),vec3(.36,.265,.185),smoothstep(-.06,.13,R.z));a*=.86+.28*gu(vec2(R.x*120.,R.y*34.));float yz=max(us(.27,ax),1.-us(.30,R.y));a=mix(a,vec3(.055,.043,.038),yz*.88);a=mix(a,vec3(.03),bn(1.925,1.96,R.y));vec2 gz=vec2(ax-.052,R.y-1.852);a=mix(a,vec3(.01),smoothstep(.016,.011,length(gz)));pr=.5;}
 else if(tur<1.5){/* yüzücü */a=vec3(.66,.42,.30);a*=.93+.1*gu(R.xy*9.);a=mix(a,vec3(.80,.03,.10),bn(.76,1.00,R.y)*(1.-us(.27,ax)));a=mix(a,vec3(1.,.86,.05),us(0.,max(R.y-1.665,min(R.y-1.585,.035-R.z)))*(1.-us(.14,ax)));a=mix(a,vec3(.02,.05,.08),bn(1.612,1.645,R.y)*us(.075,R.z)*(1.-us(.14,ax)));pr=.25;}
 else if(tur<2.5){/* sörfçü */a=vec3(.030,.036,.045);a=mix(a,vec3(.0,.50,.72),bn(1.18,1.42,R.y)*us(.13,ax));a=mix(a,vec3(.0,.50,.72),bn(.42,.62,R.y)*us(.12,ax));vec3 tn=vec3(.62,.40,.29);a=mix(a,tn,max(us(1.49,R.y),max(us(.505,ax),1.-us(.095,R.y))));a=mix(a,vec3(.10,.06,.035),us(0.,max(R.y-1.69,min(R.y-1.56,.02-R.z)))*(1.-us(.16,ax)));pr=.3;}
 else{/* tahta */float g=.245;a=vec3(.93,.95,.93);a=mix(a,vec3(1.,.25,.08),max(us(1.36,R.y),bn(.30,.36,R.y)));a=mix(a,vec3(.03,.16,.30),bn(1.30,1.34,R.y));a=mix(a,vec3(.55,.50,.42),(1.-us(.004,ax))*.7);a=mix(a,vec3(.03),us(.040,R.z)*(1.-us(.42,R.y)));pr=.35;}
 float ust=.5+.5*n.y;vec3 gk=vec3(.62,.98,.95)*pow(ust,1.6)*1.5;vec2 e=egim(W.xz*1.6);float kv=1.+.9*clamp(e.x*2.+e.y,-.5,1.);gk+=vec3(1.,.95,.8)*max(dot(n,sg),0.)*1.3*kv;
 vec3 alt=mix(vec3(.030,.060,.062),vec3(1.22,1.10,1.0)*(.16+.84*pow(max(dot(n,V),0.),1.3)),goz);vec3 c=a*(gk+alt);
 float fr=pow(1.-max(dot(n,V),0.),3.);c+=vec3(.25,.75,.72)*fr*(.10+.45*ust)*(.4+.6*goz);c+=vec3(.7,1.,.95)*pow(max(dot(reflect(-V,n),sg),0.),22.)*pr;
 float m=length(C-W);vec3 su=vec3(.004,.135,.165);c=mix(ortu(c,su*.62,m),ortu(c*1.25,su,m*.30),goz);o=vec4(c/(1.+.18*c),1.);}`);
    this.Y=GL.prog(g,GL.tam,`in vec2 v;out vec4 o;uniform sampler2D w;uniform vec2 ad;void main(){vec3 c=texture(w,v).rgb*.1633;float W[6]=float[6](.1531,.1225,.0855,.0510,.0260,.0112);for(int i=0;i<6;i++){vec2 e=ad*float(i+1);c+=(texture(w,v+e).rgb+texture(w,v-e).rgb)*W[i]*.93;}o=vec4(c,1.);}`);
    this.X=GL.prog(g,GL.tam,`in vec2 v;out vec4 o;uniform sampler2D w,b;uniform float goz,bk,t,ka;uniform vec2 en;float h1(vec2 q){return fract(sin(dot(q,vec2(12.99,78.2)))*43758.5);}void main(){vec3 c=mix(texture(w,v).rgb,texture(b,v).rgb,bk);float l=dot(c,vec3(.10,.55,.35));vec3 k=vec3(pow(l,1.25)*1.12)*vec3(.93,1.,.985);vec2 q=v-.5;k*=1.-1.15*dot(q,q);c=mix(k,c*(1.-.45*dot(q,q)),goz);o=vec4(c*ka+(h1(v*en+fract(t))-.5)*mix(.035,.010,goz),1.);}`);
    this.G={};for(const ad in GOVDE){const d=GOVDE[ad],cz=(s,T)=>{const b=Uint8Array.from(atob(s),q=>q.charCodeAt(0));return new T(b.buffer)},va=g.createVertexArray();g.bindVertexArray(va);const kt=(i,v,n,ty,nr)=>{g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,v,g.STATIC_DRAW);g.enableVertexAttribArray(i);g.vertexAttribPointer(i,n,ty,nr,0,0)};
      kt(0,cz(d.p,Int16Array),3,g.SHORT,true);kt(1,cz(d.m,Int8Array),3,g.BYTE,true);kt(2,cz(d.i,Uint8Array),4,g.UNSIGNED_BYTE,false);kt(3,cz(d.w,Uint8Array),4,g.UNSIGNED_BYTE,true);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ELEMENT_ARRAY_BUFFER,cz(d.x,Uint16Array),g.STATIC_DRAW);this.G[ad]={va,n:d.t,k:d.k,e:d.e}}
    g.bindVertexArray(null);this.iyi=1}
  /* alan: canlıların görüneceği ekran dikdörtgeni (css px) */
  boyut(M,alan){this.W=M.W;this.H=M.H;this.al=alan;if(!this.iyi)return;tuval(this.c,M,1.75);this.fb()}
  fb(){const g=this.g,w=this.c.width,h=this.c.height;if(this.f&&this.f.w===w&&this.f.h===h)return;if(this.f){for(const q of this.f.tx)g.deleteTexture(q);for(const q of this.f.rb)g.deleteRenderbuffer(q);for(const q of this.f.fr)g.deleteFramebuffer(q)}
    const f=this.f={w,h,tx:[],rb:[],fr:[]};const dk=(w,h)=>{const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texStorage2D(g.TEXTURE_2D,1,g.RGBA8,w,h);for(const[a,b]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,b);const r=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,r);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);f.tx.push(t);f.fr.push(r);return{t,r,w,h}};
    f.s=dk(w,h);const q=Math.ceil(w/3),z=Math.ceil(h/3);f.a=dk(q,z);f.b=dk(q,z);const ms=Math.min(4,g.getParameter(g.MAX_SAMPLES)),m=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,m);for(const[a,b]of[[g.COLOR_ATTACHMENT0,g.RGBA8],[g.DEPTH_ATTACHMENT,g.DEPTH_COMPONENT24]]){const r=g.createRenderbuffer();g.bindRenderbuffer(g.RENDERBUFFER,r);g.renderbufferStorageMultisample(g.RENDERBUFFER,ms,b,w,h);g.framebufferRenderbuffer(g.FRAMEBUFFER,a,g.RENDERBUFFER,r);f.rb.push(r)}f.fr.push(m);f.m=m;g.bindFramebuffer(g.FRAMEBUFFER,null)}
  /* eklemler: R gövde eksenindeki dönmeler (yoksa ebeveyninki) */
  ekle(k,e,R){const n=k.length,T=new Array(n),o=new Float32Array(n*12);for(let i=0;i<n;i++){const p=e[i],r=R[i]||(R[i]=p<0?[1,0,0,0,1,0,0,0,1]:R[p]),h=[k[i][0],k[i][1],k[i][2]],y=p<0?h:(q=>[q[0]+T[p][0],q[1]+T[p][1],q[2]+T[p][2]])(m3.v(R[p],h)),z=m3.v(r,h);T[i]=[y[0]-z[0],y[1]-z[1],y[2]-z[2]];for(let j=0;j<3;j++){o[i*12+j*4]=r[j*3];o[i*12+j*4+1]=r[j*3+1];o[i*12+j*4+2]=r[j*3+2];o[i*12+j*4+3]=T[i][j]}}return o}
  insan(s,t){const G=this.G.insan,k=G.k,R=[],yn=i=>[k[i][3]-k[i][0],k[i][4]-k[i][1],k[i][5]-k[i][2]],sf=s.tur==='sorfcu',w=(sf?1.75:2.65),f=t*w+s.f,sn=Math.sin,cs=Math.cos,PI=Math.PI;
    const yat=sf?.05*sn(f):.46*sn(f);R[0]=m3.y(yat*.62);R[1]=m3.y(yat*.75);R[2]=m3.y(yat*.9);R[3]=m3.y(yat);if(sf){R[0]=m3.x(.03);R[1]=m3.x(-.06);R[2]=m3.x(-.18);R[3]=m3.ca(m3.y(yat),m3.x(-.28));R[4]=m3.x(-.62);R[5]=m3.x(-.80)}else{R[4]=m3.ca(m3.y(yat*.3),m3.x(.16));R[5]=m3.ca(m3.y(yat*.1),m3.x(.24))}
    for(const[y,b]of[[1,6],[-1,10]]){let q=(f+(y>0?0:PI))%(2*PI);if(q<0)q+=2*PI;/* su içinde yavaş, su üstünde hızlı */q=q<4.1?q/4.1*PI:PI+(q-4.1)/(2*PI-4.1)*PI;const ic=q<PI,u=ic?sn(q):0,di=ic?0:-sn(q),kv=ic?.85*sn(Math.min(1,q/(PI*.82))*PI):-1.0*di;const yuk=.5+.5*cs(q);
      const ox=sf?.62+.10*u+.25*di:.16+.34*u+.75*di,d1=[y*ox,cs(q),(sf?.9:1)*sn(q)],fq=q+kv,ix=sf?.16:lerp(.05,-.28,u)+.5*di,d2=[y*ix,cs(fq),sn(fq)],d3=[y*ix*.6,cs(fq+(ic?-.12*u:0)),sn(fq+(ic?-.12*u:0))];
      const g=R[3];R[b]=m3.ca(g,m3.z(y*.55*yuk));R[b+1]=m3.ca(g,m3.yay(yn(b+1),d1));R[b+2]=m3.ca(g,m3.yay(yn(b+2),d2));R[b+3]=m3.ca(g,m3.yay(yn(b+3),d3))}
    for(const[y,b,z]of[[1,14,0],[-1,17,PI]]){const l=sf?t*1.1+s.f+z:f*3+z,a=sf?.17+.05*sn(l):.17*sn(l)+.02,a2=sf?a+.02+.10*sn(l-.8):a-.20*(1+sn(l-1.2)),x=sf?.10:.05,g=R[0];R[b]=m3.ca(g,m3.yay(yn(b),[y*x,-cs(a),sn(a)]));R[b+1]=m3.ca(g,m3.yay(yn(b+1),[y*x*.6,-cs(a2),sn(a2)]));const a3=a2-.10+(sf?0:.18*sn(l-2.1));R[b+2]=m3.ca(g,m3.yay([.02*y,-.35,1],[-y*.12,-cs(a3),sn(a3)+.1]))}
    return this.ekle(k,G.e,R)}
  fok(s,t){const G=this.G.fok,R=[],sn=Math.sin,P=2.5,f=((t/P+s.f)%1+1)%1,yu=(a,b,x)=>{x=kis((x-a)/(b-a),0,1);return x*x*(3-2*x)};
    /* ön yüzgeç vuruşu: açıl (0-.34), geriye it (.34-.66), süzül */
    const ac=yu(.0,.34,f)-yu(.36,.68,f),it=yu(.30,.48,f)-yu(.50,.80,f),g=t*6.283/P+s.f*6.283;
    R[0]=m3.ca(m3.x(.05*sn(g)),m3.y(.16*sn(t*.7+s.f*9)));R[1]=m3.ca(R[0],m3.ca(m3.x(-.08*sn(g+.6)),m3.z(.10*sn(t*.53+s.f*5))));R[2]=m3.ca(R[1],m3.ca(m3.x(-.06*sn(g+.9)),m3.z(.16*sn(t*.53+s.f*5+.4))));R[3]=m3.ca(R[0],m3.ca(m3.x(.10*sn(g-.9)),m3.z(.06*sn(t*.9+1))));R[4]=m3.ca(R[3],m3.ca(m3.x(.16*sn(g-1.7)),m3.z(.12*sn(t*.9+.2))));
    for(const[y,b]of[[1,5],[-1,7]]){const sup=lerp(-.72,.22,ac),ks=.55*it-.18*ac;R[b]=m3.ca(R[0],m3.ca(m3.z(y*sup),m3.y(-y*ks)));R[b+1]=m3.ca(R[b],m3.ca(m3.z(y*(-.30+.34*ac-.25*it)),m3.y(-y*(.35*it-.45*(yu(.34,.5,f)-yu(.55,.8,f))))));}
    for(const[y,b]of[[1,9],[-1,10]])R[b]=m3.ca(R[4],m3.ca(m3.z(y*(.06+.10*sn(g*1-2.4+y*.5))),m3.x(.12*sn(g-2.2+y*.3))));
    return this.ekle(G.k,G.e,R)}
  kamera(){const{W,H,al}=this,t=this.t,D=7.2,e=.36+.018*Math.sin(t*.31),gx=.16*Math.sin(t*.23),F=[0,Math.cos(e),Math.sin(e)],U=[0,-Math.sin(e),Math.cos(e)];/* alanın içine 4,9 × 5,6 m sığar */const gn=al.g/4.35,yk=al.y2-al.y1,fo=Math.min(gn,yk/5.35)*D/Math.cos(e)*1.0,cy=(al.y1+al.y2)/2,C=[gx,-D,-D*Math.tan(e)+.10*Math.sin(t*.19)];
    const kx=2*fo/W,ky=2*fo/H,ox=(al.x*2/W)-1,oy=1-cy*2/H,n=.5,f=40,A=(f+n)/(f-n),B=-2*f*n/(f-n);const X=[1,0,0],d=v=>-(v[0]*C[0]+v[1]*C[1]+v[2]*C[2]);const s=[...X,d(X)],u=[...U,d(U)],q=[...F,d(F)],pv=new Float32Array(16);for(let i=0;i<4;i++){pv[i*4]=kx*s[i]+ox*q[i];pv[i*4+1]=ky*u[i]+oy*q[i];pv[i*4+2]=A*q[i]+(i===3?B:0);pv[i*4+3]=q[i]}this.K={C,F,U,pv,kam:[kx,ky,ox,oy],fo}}
  /* dünya → ekran (css px) */
  iz(x,y,z){const m=this.K.pv,w=m[3]*x+m[7]*y+m[11]*z+m[15];return[((m[0]*x+m[4]*y+m[8]*z+m[12])/w*.5+.5)*this.W,(.5-(m[1]*x+m[5]*y+m[9]*z+m[13])/w*.5)*this.H,this.K.fo/w]}
  yerles(s){const t=this.t,f=s.f*7,a=s.a+.10*Math.sin(t*.37+f)+.05*Math.sin(t*.83+f*2);return{x:s.x+.16*Math.sin(t*.29+f),z:s.z+.14*Math.sin(t*.35+f*1.7),a}}
  ciz(dt){if(!this.iyi||!this.al)return;const g=this.g;this.t+=dt;const t=this.t,f=this.f;this.kamera();const{C,F,U,pv,kam}=this.K,o=1/Math.hypot(.20,.93,.28),sg=[.20*o,.93*o,.28*o],ak=[.12*t%512,(.78*t)%512];
    const ort=u=>{u.t&&g.uniform1f(u.t,t%900);u.ak&&g.uniform2f(u.ak,...ak);u.C&&g.uniform3f(u.C,...C);u.F&&g.uniform3f(u.F,...F);u.U&&g.uniform3f(u.U,...U);u.sg&&g.uniform3f(u.sg,...sg);u.kam&&g.uniform4f(u.kam,...kam);u.en&&g.uniform2f(u.en,f.w,f.h);u.goz&&g.uniform1f(u.goz,1-this.goz)};
    g.bindFramebuffer(g.FRAMEBUFFER,f.m);g.viewport(0,0,f.w,f.h);g.disable(g.BLEND);g.disable(g.CULL_FACE);g.disable(g.DEPTH_TEST);g.depthMask(true);g.clearDepth(1);g.clear(g.DEPTH_BUFFER_BIT);
    const Y=this.S.map(s=>this.yerles(s));g.useProgram(this.Z.p);g.bindVertexArray(this.va);ort(this.Z.u);const iz=new Float32Array(9);Y.forEach((y,i)=>{iz[i*3]=y.x;iz[i*3+1]=y.z;iz[i*3+2]=this.S[i].tur==='fok'?.5:1});this.Z.u.iz&&g.uniform3fv(this.Z.u.iz,iz);g.drawArrays(g.TRIANGLES,0,3);
    g.enable(g.DEPTH_TEST);g.useProgram(this.B.p);const u=this.B.u;ort(u);g.uniformMatrix4fv(u.pv,false,pv);
    this.S.forEach((s,i)=>{const y=Y[i],c=Math.cos(y.a),q=Math.sin(y.a);/* gövde: baş ileri, karın aşağı */const fk=s.tur==='fok',or=fk?1.0:s.tur==='sorfcu'?1.15:1.0,bat=fk?-.56-.05*Math.sin(t*.8):s.tur==='sorfcu'?.165+.02*Math.sin(t*1.3+i):-.13+.02*Math.sin(t*1.9),eg=fk?0:s.tur==='sorfcu'?0:.05;
      const dn=m3.ca([c,q,0,0,0,-1,-q,c,0],m3.x(eg)),z0=m3.v(dn,[0,or,0]);g.uniformMatrix3fv(u.dn,true,dn);g.uniform3f(u.yer,y.x-z0[0],bat-z0[1],y.z-z0[2]);
      const gv=(ad,mt,tr)=>{const G=this.G[ad];g.uniform4fv(u.km,mt);g.uniform1f(u.tur,tr);g.bindVertexArray(G.va);g.drawElements(g.TRIANGLES,G.n,g.UNSIGNED_SHORT,0)};
      if(fk)gv('fok',this.fok(s,t),0);else{gv('insan',this.insan(s,t),s.tur==='sorfcu'?2:1);if(s.tur==='sorfcu'){const T=new Float32Array([1,0,0,0,0,1,0,.34,0,0,1,.150]);gv('tahta',T,3)}}
      s.ek=this.iz(y.x,-.1,y.z)});
    g.bindFramebuffer(g.READ_FRAMEBUFFER,f.m);g.bindFramebuffer(g.DRAW_FRAMEBUFFER,f.s.r);g.blitFramebuffer(0,0,f.w,f.h,0,0,f.w,f.h,g.COLOR_BUFFER_BIT,g.NEAREST);g.invalidateFramebuffer&&g.invalidateFramebuffer(g.READ_FRAMEBUFFER,[g.COLOR_ATTACHMENT0,g.DEPTH_ATTACHMENT]);g.disable(g.DEPTH_TEST);g.bindVertexArray(this.va);
    const bl=this.bul*this.goz,r=bl*this.K.fo/7.7*.052/* metre cinsinden bulanıklık → px */;if(bl>.02){g.useProgram(this.Y.p);const gec=(k,h,x,y)=>{g.bindFramebuffer(g.FRAMEBUFFER,h.r);g.viewport(0,0,h.w,h.h);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,k);g.uniform1i(this.Y.u.w,0);g.uniform2f(this.Y.u.ad,x,y);g.drawArrays(g.TRIANGLES,0,3)};gec(f.s.t,f.a,r*.45/this.W,0);gec(f.a.t,f.b,0,r*.45/this.H);gec(f.b.t,f.a,r*.62/this.W*.71,r*.62/this.H*.71);gec(f.a.t,f.b,r*.62/this.W*.71,-r*.62/this.H*.71)}
    g.bindFramebuffer(g.FRAMEBUFFER,null);g.viewport(0,0,f.w,f.h);g.useProgram(this.X.p);ort(this.X.u);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,f.s.t);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,f.b.t);g.uniform1i(this.X.u.w,0);g.uniform1i(this.X.u.b,1);g.uniform1f(this.X.u.bk,kis(bl*6,0,1));g.uniform1f(this.X.u.ka,1);g.drawArrays(g.TRIANGLES,0,3)}
}
