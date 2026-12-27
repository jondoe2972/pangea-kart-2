/* Fatih'in yaşları: her yaş, derinliği hesaplanmış gerçek bir minyatür, tablo ya da yer fotoğrafı. Yaş değişince bakış eski sahnenin içinden geçip yenisine varır. */
'use strict';
const SahneFs=`in vec2 v;uniform sampler2D A,B,dA,dB;uniform float u,t;uniform vec2 en,ka,kb,ba,bb;uniform vec3 oa,ob,ze;uniform vec4 yr,fa,fb,fc,fd,su;out vec4 o;
float h1(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*43758.5453);}float gur(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float fb2(vec2 q){return .55*gur(q)+.3*gur(q*2.1+7.)+.15*gur(q*4.3+3.);}vec2 ay(vec2 k){return clamp(1.-abs(1.-abs(k)),.002,.998);}
/* bayrak: verilen elipsin içinde kumaş dalgalanır */
vec2 bay(vec2 q,vec4 f){if(f.z<=0.)return vec2(0.);vec2 e=(q-f.xy)/f.zw;float r=dot(e,e);if(r>1.)return vec2(0.);float w=(1.-r)*(1.-r),s=e.x*4.2+e.y*1.7-t*3.1;return w*vec2(.006*sin(s*1.3+1.),.011*sin(s))*min(1.,f.z*7.);}
/* derinlik haritasında ışın yürüt: z ileri gidiş, s yana kayış, bl hız bulanıklığı */
vec3 vur(sampler2D C,sampler2D D,vec2 q,vec2 c,float z,vec2 s,vec4 f1,vec4 f2,float bl,out float dr){
  float d=1.,h=0.;vec2 k=q,kp=q;float hp=0.,dp=1.;
  for(float i=0.;i<=24.;i++){d=1.-i/24.;k=c+(q-c)/max(.2,1.+z*(.14+1.36*d))-s*(d-.42);h=texture(D,ay(k)).r;if(h>=d-.02)break;kp=k;hp=h;dp=d;}
  float a=dp-hp,b=max(h-d,0.);k=mix(kp,k,clamp(a/(a+b+1e-4),0.,1.));dr=h;
  vec2 e=k+bay(k,f1)+bay(k,f2);vec3 r=texture(C,ay(e)).rgb;
  if(bl>.001){float j=h1(q*en);for(float i=1.;i<6.;i++)r+=texture(C,ay(e-(e-c)*bl*h*(i-j)/5.)).rgb;r/=6.;}return r;}
void main(){vec2 P=v*en,q=(P-yr.xy)/yr.zw;float ust=smoothstep(su.x,su.y,P.y),alt=smoothstep(su.z,su.w,P.y);if(ust*alt<=0.){o=vec4(ze,1.);return;}
  float da=0.,db=0.;vec3 r,a,b;
  if(u<=0.)r=vur(A,dA,oa.xy+(q-oa.xy)/oa.z,ka,0.,ba,fa,fb,0.,da);
  else{float g=fb2(q*vec2(5.,6.)+3.)-.5,w=1.-u;
    /* eski sahnenin içinden geçilir: uzaklar önce erir, yakındakiler büyüyüp yanımızdan geçer */
    a=vur(A,dA,oa.xy+(q-oa.xy)/oa.z,ka,3.6*pow(u,2.1),ba,fa,fb,.16*u,da);float o1=mix(.06,.66,smoothstep(.05,.95,da)),pa=1.-smoothstep(o1,o1+.20,u+g*.22);
    b=vur(B,dB,ob.xy+(q-ob.xy)/ob.z,kb,-.17*w*w,bb,fc,fd,0.,db);
    /* uzaklık havası */
    a=mix(a,ze*1.02,smoothstep(0.,.42,u)*.72*(1.-da));b=mix(ze*1.02,b,smoothstep(.10+.18*(1.-db),.52+.22*(1.-db),u));
    r=mix(b,a,pa);}
  r=mix(ze,r,ust);r=mix(ze,r,alt);r+=(h1(P+fract(t)*7.)-.5)*.016*ust*alt;o=vec4(r,1.);}`;
class Sahne{
  constructor(c,D){this.c=c;this.D=D;this.g=GL.ac(c,{alpha:false,preserveDrawingBuffer:true});if(!this.g)this.x=c.getContext('2d');this.T=new Map;this.im=[];this.u=0;this.yn=1;this.t=0;this.o={a:[.5,.5,1],b:[.5,.5,1]};
    c.addEventListener('webglcontextlost',e=>{e.preventDefault();this.T.clear();this.P=null});c.addEventListener('webglcontextrestored',()=>this.kur())}
  kur(){const g=this.g;if(!g||this.P)return;this.P=GL.prog(g,'out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}',SahneFs);this.va=g.createVertexArray()}
  /* dosyalar gerektikçe iner: ilk dosya sayfa açılmadan, ötekiler arkadan */
  dosya(f){return this.im[f]?.p||(this.im[f]={},this.im[f].p=GL.yuk(this.D.renk[f]).then(i=>{this.im[f].i=i}).catch(()=>{delete this.im[f]}))}
  async yukle(ad){this.kur();if(!this.dr)this.dr=await GL.yuk(this.D.der);await this.dosya(this.D.s[ad].f);if(!this.a)this.a=ad;for(let f=0;f<this.D.renk.length;f++)await this.dosya(f)}
  var(ad){return!!this.im[this.D.s[ad].f]?.i&&!!this.dr}
  /* bir levhayı ekran kartına koy; en çok beş levha durur */
  al(ad){const g=this.g,s=this.D.s[ad];let T=this.T.get(ad);if(T){this.T.delete(ad);this.T.set(ad,T);return T}
    const kes=(im,x,y,w,h)=>{const k=document.createElement('canvas');k.width=w;k.height=h;k.getContext('2d').drawImage(im,x*w,y*h,w,h,0,0,w,h);const d=GL.doku(g,k);k.width=0;return d};
    T=[kes(this.im[s.f].i,s.x,s.y,960,1200),kes(this.dr,s.dx,s.dy,240,300)];this.T.set(ad,T);if(this.T.size>5)for(const[k,E]of this.T)if(k!==this.a&&k!==this.b&&k!==ad){E.forEach(d=>g.deleteTexture(d));this.T.delete(k);break}return T}
  /* od: bakışın sahnedeki yeri [x,y,yakınlık] */
  git(ad,yn,od,hemen){if(hemen){if(!this.var(ad)){this.bek=[ad,yn,od,1];return}this.a=ad;this.b=null;this.u=0;this.bek=null;this.o.a=[...od];this.h=od;return}
    if(this.b||!this.var(ad)){this.bek=[ad,yn,od];return}this.bek=null;if(ad===this.a){this.h=od;return}this.b=ad;this.yn=yn;this.u=0;this.o.b=[...od];this.hb=od}
  adim(dt,t){this.t=t;if(this.b){const ac=this.bek&&this.bek[0]!==this.b;this.u+=dt/(ac?.6:1.6);if(this.u>=1){this.a=this.b;this.b=null;this.u=0;this.o.a=this.o.b;this.h=this.hb}}
    else if(this.h){const k=1-Math.exp(-dt*2.4);for(let i=0;i<3;i++)this.o.a[i]+=(this.h[i]-this.o.a[i])*k}
    if(!this.b&&this.bek){const b=this.bek;this.bek=null;this.git(...b)}}
  ciz(W,H,yr,su,ze,sal=1){if(!this.a||!this.var(this.a))return;if(!this.g)return this.duz(W,H,yr,su,ze);const g=this.g,P=this.P;if(!P||g.isContextLost())return;const n=P.u,S=this.D.s,A=S[this.a],B=S[this.b||this.a],tb=this.al(this.b||this.a),ta=this.al(this.a),t=this.t;
    g.viewport(0,0,this.c.width,this.c.height);g.useProgram(P.p);g.bindVertexArray(this.va);
    /* yaş küçülürken aynı yolculuk geriye oynar */
    const ge=this.b&&this.yn<0,u=this.b?(ge?1-this.u:this.u):0,e=lerp(u,u*u*(3-2*u),.55),x=(.034*Math.sin(t*.42)+(this.ex||0))*sal,y=.016*Math.sin(t*.31+1)*sal,o=[0,0,0,0],X=ge?B:A,Z=ge?A:B,ox=this.o.a,oz=this.b?this.o.b:this.o.a;
    (ge?[tb,ta]:[ta,tb]).forEach((d,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,d[0]);g.activeTexture(g.TEXTURE2+i);g.bindTexture(g.TEXTURE_2D,d[1])});['A','B','dA','dB'].forEach((k,i)=>g.uniform1i(n[k],i));
    g.uniform1f(n.u,this.b?kis(e,.0011,.9995):0);g.uniform1f(n.t,t%400);g.uniform2f(n.en,W,H);g.uniform2f(n.ka,...X.c);g.uniform2f(n.kb,...Z.c);g.uniform2f(n.ba,x*X.p,y*X.p);g.uniform2f(n.bb,x*Z.p,y*Z.p);g.uniform3f(n.oa,...(ge?oz:ox));g.uniform3f(n.ob,...(ge?ox:oz));
    g.uniform4f(n.yr,...yr);g.uniform4f(n.su,...su);g.uniform4f(n.fa,...(X.b?.[0]||o));g.uniform4f(n.fb,...(X.b?.[1]||o));g.uniform4f(n.fc,...(Z.b?.[0]||o));g.uniform4f(n.fd,...(Z.b?.[1]||o));g.uniform3f(n.ze,...ze);g.drawArrays(g.TRIANGLES,0,3)}
  /* WebGL yoksa: aynı görüntüler düz, yumuşak geçişle */
  duz(W,H,yr,su,ze){const x=this.x,o=this.c.width/W,k=(ad,al)=>{const s=this.D.s[ad];x.globalAlpha=al;x.drawImage(this.im[s.f].i,s.x*960,s.y*1200,960,1200,...yr);x.globalAlpha=1},z=a=>`rgba(${ze.map(v=>Math.round(v*255))},${a})`;x.setTransform(o,0,0,o,0,0);x.fillStyle=z(1);x.fillRect(0,0,W,H);k(this.a,1);if(this.b)k(this.b,this.u);
    for(const[a,b]of[[su[0],su[1]],[su[2],su[3]]]){const g=x.createLinearGradient(0,a,0,b);g.addColorStop(0,z(1));g.addColorStop(.5,z(.5));g.addColorStop(1,z(0));x.fillStyle=g;b>a?x.fillRect(0,0,W,b):x.fillRect(0,b,W,H-b)}}
}

/* kapak: portre hafifçe döner, ışık üstünde yavaşça gezer */
class Kabartma{
  constructor(img,der){this.im=img;this.der=der;const c=this.c=document.createElement('canvas');c.className='kab';c.setAttribute('aria-hidden','true');this.g=GL.ac(c,{preserveDrawingBuffer:true});if(this.g)img.after(c);c.addEventListener('webglcontextlost',()=>{img.style.opacity='';this.P=null;c.remove()})}
  async yukle(){const g=this.g;if(!g||this.P)return;const d=await GL.yuk(this.der);await this.im.decode?.().catch(()=>{});this.P=GL.prog(g,'out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}',`in vec2 v;uniform sampler2D a,d;uniform vec2 s,l,e;out vec4 o;float D(vec2 q){return texture(d,clamp(q,0.,1.)).r;}
void main(){vec2 q=v;for(int i=0;i<7;i++)q=v-s*(D(q)-.35);vec4 c=texture(a,clamp(q,0.,1.));float x=D(q+vec2(e.x,0.))-D(q-vec2(e.x,0.)),y=D(q+vec2(0.,e.y))-D(q-vec2(0.,e.y));vec3 n=normalize(vec3(-x*5.,-y*5.,1.)),L=normalize(vec3(l,.9)),L0=normalize(vec3(-.45,-.45,.9));float k=dot(n,L)-dot(n,L0);
  c.rgb*=1.+clamp(k*.75,-.22,.30);c.rgb+=c.a*vec3(1.,.96,.90)*pow(max(dot(n,normalize(L+vec3(0.,0.,1.))),0.),26.)*.05*dot(c.rgb,vec3(.6));o=vec4(min(c.rgb,c.a),c.a);}`);this.va=g.createVertexArray();this.t=[GL.doku(g,this.im,{alfa:1,mip:1}),GL.doku(g,d)]}
  boyut(){const r=this.im.getBoundingClientRect(),k=this.im.parentElement.getBoundingClientRect(),o=Math.min(devicePixelRatio||1,2);if(!r.width||!this.g)return;Object.assign(this.c.style,{left:r.left-k.left+'px',top:r.top-k.top+'px',width:r.width+'px',height:r.height+'px'});this.c.width=Math.round(r.width*o);this.c.height=Math.round(r.height*o)}
  ciz(t){const g=this.g,P=this.P;if(!P||g.isContextLost()||!this.c.width)return;g.viewport(0,0,this.c.width,this.c.height);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.useProgram(P.p);g.bindVertexArray(this.va);this.t.forEach((d,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,d)});const u=P.u;g.uniform1i(u.a,0);g.uniform1i(u.d,1);g.uniform2f(u.s,.026*Math.sin(t*.55),.010*Math.sin(t*.41+.6)-.004);g.uniform2f(u.l,-.45+.75*Math.sin(t*.38),-.45+.25*Math.sin(t*.29+1));g.uniform2f(u.e,3/480,3/518);g.drawArrays(g.TRIANGLES,0,3);if(!this.ok){this.ok=1;this.im.style.opacity=0}}
}
