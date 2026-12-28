'use strict';
/* Satürn: ışın izleme. Doku ve halka çizgileri Cassini fotoğraflarından. Birim: gezegenin ekvator yarıçapı. */
class Saturn{
  constructor(c){this.c=c;const g=this.g=GL.ac(c,{alpha:false});this.iyi=!!g;if(!g)return;c.addEventListener('webglcontextlost',e=>{e.preventDefault();this.iyi=0;this.hazir=0});
    this.P=GL.prog(g,GL.tam,`in vec2 v;out vec4 o;uniform vec2 ek;uniform vec3 cam,sx,sy,sz,gun;uniform float odak,don,soluk,ofs,yil;uniform sampler2D bul,hal;
const float b=.902,Q=60268.;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float kure(vec3 p,vec3 d,out float t2){p.y/=b;d.y/=b;float A=dot(d,d),B=dot(p,d),C=dot(p,p)-1.,D=B*B-A*C;if(D<0.)return-1.;D=sqrt(D);t2=(-B+D)/A;return(-B-D)/A;}
vec4 halka(float r,float g){float x=(r*Q-74000.)/66600.;return x<0.||x>1.?vec4(0):textureGrad(hal,vec2(x,.5),vec2(g,0),vec2(0));}
float n1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h1(vec2(i,3.1)),h1(vec2(i+1.,3.1)),f);}
vec3 yildiz(vec3 d){vec3 r=vec3(0);for(int k=0;k<2;k++){float s=k==0?90.:170.;vec2 q=vec2(d.x/(1.2+abs(d.z)),d.y/(1.2+abs(d.z)))*s*1.4+step(0.,d.z)*31.,i=floor(q),f=fract(q)-.5;float a=h1(i+float(k)*7.);if(a>.968){vec2 z=(vec2(h1(i+3.),h1(i+9.))-.5)*.6;float m=length(f-z)*.9;float w=smoothstep(.075,.0,m)*(a-.968)*30.;r+=w*mix(vec3(.7,.8,1.),vec3(1.,.86,.7),h1(i+5.));}}return r;}
void main(){vec2 q=(v*2.-1.)*vec2(ek.x/ek.y,1.);q.y+=ofs;vec3 d=normalize(sz*odak+sx*q.x+sy*q.y);
 vec3 c=yildiz(d)*.75;float t2,t=kure(cam,d,t2);bool gz=t>0.;
 if(gz){vec3 p=cam+d*t,n=normalize(vec3(p.x,p.y/(b*b),p.z));float l=dot(n,gun),la=asin(clamp(p.y/b,-1.,1.)),lo=atan(p.z,p.x)+don;
  vec3 a=texture(bul,vec2(lo/6.28318,.5-la/3.14159)).rgb;a=pow(a,vec3(2.1));a=mix(vec3(dot(a,vec3(.33))),a,1.25);
  /* halkanın gölgesi */float g=1.;float s=-p.y/gun.y;if(s>0.){vec2 h=p.xz+gun.xz*s;g=1.-halka(length(h),.002).a*.86;}
  float mu=max(dot(n,-d),0.);vec3 e=a*(smoothstep(-.03,.35,l)*max(l,0.)*g*1.25+.012);e*=mix(vec3(.72,.8,.95),vec3(1),smoothstep(0.,.5,mu));e+=a*vec3(1.,.8,.5)*.022*smoothstep(-.9,.1,l);c=e*1.15;}
 /* halka */float th=-cam.y/d.y;if(th>0.&&(!gz||th<t)){vec3 p=cam+d*th;float r=length(p.xz);if(r>1.2&&r<2.34){float gr=clamp(fwidth(r)*Q/66600.,0.,.05);vec4 h=halka(r,gr);{float R=r*Q;float a=smoothstep(60.,12.,fwidth(R)),b1=smoothstep(12.,2.,fwidth(R));float m=1.+a*(n1(R/34.)-.5)*.55+b1*(n1(R/6.)-.5)*.5;h.rgb*=clamp(m,.3,1.5);h.a*=clamp(m*1.05,.35,1.);}float ayni=step(0.,cam.y*gun.y);float ay=abs(gun.y);
   float ph=pow(max(dot(-d,gun),0.),2.);vec3 k=pow(h.rgb,vec3(2.3))*vec3(1.05,.93,.76)*(.42+.5*smoothstep(0.,.16,ay)+.12*ph);vec3 al=pow(h.rgb,vec3(1.6))*.5*h.a*exp(-2.2*h.a)*2.;vec3 e=mix(al,k,ayni);
   float t3;float gg=kure(p+gun*.0001,gun,t3);float gol=1.;{vec3 P=p,D=gun;P.y/=b;D.y/=b;float B=dot(P,D),C=dot(P,P),A=dot(D,D);float m=C-B*B/A;if(B<0.)gol=smoothstep(.975,1.02,sqrt(max(m,0.)));}
   e*=gol*.985+.015;float ince=clamp(abs(d.y)*9.,.0,1.);float A=1.-pow(1.-h.a,1./max(abs(d.y)*2.2,.12));A*=smoothstep(0.,.012,abs(d.y)+.004);c=mix(c,e,clamp(A,0.,1.));}}
 c=1.-exp(-c*1.55);c=pow(clamp(c,0.,1.),vec3(1./2.2));c+=(h1(v*ek)-.5)/255.;o=vec4(c*(1.-soluk),1.);}`);
    g.bindVertexArray(g.createVertexArray());this.hazir=0}
  async yukle(){const g=this.g,[a,b]=await Promise.all([GL.yuk('saturn/bulut.avif'),GL.yuk('saturn/halka.png')]);this.tb=GL.doku(g,a,{mip:1,tekrar:1});this.th=GL.doku(g,b,{mip:1});this.hazir=1}
  boy(w,h,o){this.c.width=Math.round(w*o);this.c.height=Math.round(h*o)}
  /* B: halka eğimi (derece), az: bakış yönü, u: uzaklık, od: odak, yan: ekranda yatırma, gun: güneş yönü */
  ciz(o){const g=this.g,P=this.P,r=Math.PI/180;if(!this.hazir)return;const B=o.B*r,a=(o.az||0)*r,z0=[Math.cos(B)*Math.sin(a),Math.sin(B),Math.cos(B)*Math.cos(a)],cam=o.cam||z0.map(v=>v*o.u),hd=o.hedef||[0,0,0];let z=hd.map((v,i)=>v-cam[i]);const n=v=>{const m=Math.hypot(...v)||1;return v.map(q=>q/m)},x=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];z=n(z);let X=n(x(z,[0,1,0])),Y=x(X,z);const y=(o.yan||0)*r,c=Math.cos(y),s=Math.sin(y);const X2=X.map((v,i)=>v*c+Y[i]*s),Y2=Y.map((v,i)=>v*c-X[i]*s);
    if(this.va0)g.bindVertexArray(this.va0);g.viewport(0,0,this.c.width,this.c.height);g.useProgram(P.p);g.uniform2f(P.u.ek,this.c.width,this.c.height);g.uniform3fv(P.u.cam,cam);g.uniform3fv(P.u.sx,X2);g.uniform3fv(P.u.sy,Y2);g.uniform3fv(P.u.sz,z);g.uniform3fv(P.u.gun,n(o.gun));g.uniform1f(P.u.odak,o.od);g.uniform1f(P.u.don,o.don||0);g.uniform1f(P.u.soluk,o.soluk||0);g.uniform1f(P.u.ofs,o.ofs||0);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.tb);g.uniform1i(P.u.bul,0);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,this.th);g.uniform1i(P.u.hal,1);g.drawArrays(g.TRIANGLES,0,3)}
}
/* Satürn'ün Güneş çevresindeki yeri: Kepler. Döner: halkaların eğimi (derece) */
const SY=10759.22;
function egim(ms){const e=.0565,M0=(ms-Date.UTC(2003,6,26))/864e5/SY*2*Math.PI;let E=M0;for(let i=0;i<6;i++)E=E-(E-e*Math.sin(E)-M0)/(1-e*Math.cos(E));const n=2*Math.atan2(Math.sqrt(1+e)*Math.sin(E/2),Math.sqrt(1-e)*Math.cos(E/2)),l=93.06*Math.PI/180+n;return Math.asin(Math.sin(26.73*Math.PI/180)*Math.sin(l-173.5*Math.PI/180))*180/Math.PI}
/* halkanın içi: tek tek buz parçaları (temsilî) */
Saturn.prototype.buz=function(o){const g=this.g;if(!this.hazir)return;if(!this.Z){const n=this.zn=150,d=new Float32Array(n*7),r=i=>{const s=Math.sin(i*127.1+3.7)*43758.5453;return s-Math.floor(s)};
    const L=Array.from({length:n},(_,i)=>{const b=i<5?1:0;return[(r(i)-.5)*22,(r(i+500)-.5)*(b?5:9),r(i+900)*30,b?.9+r(i+40)*.9:.06+Math.pow(r(i+77),3.2)*.75,r(i+5)*6.28,r(i+15)*6.28,r(i+25)]});this.zl=L;
    this.Z=GL.prog(g,`layout(location=0)in vec4 a;layout(location=1)in vec3 b;uniform vec2 ek;uniform float od,yan;out vec2 v;flat out vec3 k;flat out float z,rr;void main(){v=vec2(gl_VertexID&1,gl_VertexID>>1)*2.-1.;v*=1.25;k=b;z=a.z;rr=a.w;vec2 p=a.xy+v*a.w;float c=cos(yan),s=sin(yan);p=mat2(c,s,-s,c)*p;gl_Position=vec4(p*od*vec2(ek.y/ek.x,1.),0.,max(a.z,.01));}`,
`in vec2 v;flat in vec3 k;flat in float z,rr;out vec4 o;uniform float a,t;uniform vec3 gun;
float h(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
float y(vec3 p){return n(p*1.7)*.55+n(p*4.1)*.24+n(p*9.7)*.1+n(p*21.)*.05;}
void main(){float an=atan(v.y,v.x);vec3 s=k*7.;float L=length(v),R=.72+.42*(n(vec3(cos(an),sin(an),0.)*1.5+s)-.35)+.05*n(vec3(cos(an),sin(an),0.)*7.+s);float d=L/R;float w=fwidth(d)*1.5+max(0.,(2.4-z)*.12);float A=1.-smoothstep(1.-w,1.,d);if(A<=0.)discard;
 vec3 N=vec3(v/R,sqrt(max(0.,1.-d*d)));float c=cos(t*.05*(k.z-.5)+k.x),q=sin(t*.05*(k.z-.5)+k.x);vec3 P=vec3(N.x*c-N.y*q,N.x*q+N.y*c,N.z)+s;float e=.035,b=y(P);vec3 G=vec3(y(P+vec3(e,0,0))-b,y(P+vec3(0,e,0))-b,y(P+vec3(0,0,e))-b)/e;N=normalize(N-G*.62);
 float l=max(dot(N,gun),0.);vec3 r=mix(vec3(.96,.97,1.),vec3(.93,.85,.73),n(P*1.3+4.));r*=.55+.75*b;vec3 C=r*(l*1.5+.05)+r*vec3(1.,.82,.5)*.13*max(0.,-N.x*.6+.3);C+=pow(max(dot(N,normalize(gun+vec3(0,0,1))),0.),40.)*.35*l;
 float s2=exp(-z*.055);C*=.25+.9*s2;C=1.-exp(-C*1.7);C=pow(C,vec3(1./2.2));float g=A*a*smoothstep(30.,22.,z)*smoothstep(.55,1.5,z);o=vec4(C*g,g);}`);
    this.zv=g.createVertexArray();g.bindVertexArray(this.zv);this.zb=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,this.zb);g.bufferData(g.ARRAY_BUFFER,d.byteLength,g.DYNAMIC_DRAW);for(const[i,s,f]of[[0,4,0],[1,3,16]]){g.enableVertexAttribArray(i);g.vertexAttribPointer(i,s,g.FLOAT,false,28,f);g.vertexAttribDivisor(i,1)}this.zd=d;this.va0=g.createVertexArray()}
  const n=this.zn,L=this.zl.map(q=>{const w=q.slice();w[2]=((q[2]-o.yol)%30+30)%30;return w}).sort((a,b)=>b[2]-a[2]);L.forEach((q,i)=>this.zd.set(q,i*7));const P=this.Z;g.useProgram(P.p);g.bindVertexArray(this.zv);g.bindBuffer(g.ARRAY_BUFFER,this.zb);g.bufferSubData(g.ARRAY_BUFFER,0,this.zd);
  g.uniform2f(P.u.ek,this.c.width,this.c.height);g.uniform1f(P.u.od,o.od||1.5);g.uniform1f(P.u.yan,(o.yan||0)*Math.PI/180);g.uniform1f(P.u.a,o.a);g.uniform1f(P.u.t,o.t);g.uniform3fv(P.u.gun,o.gun);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,n);g.disable(g.BLEND);g.bindVertexArray(this.va0)};
/* yazıyı halka gibi yay üstüne dizer. L: satırlar, r: ilk satırın yarıçapı */
function yayYaz(x,L,{cx,cy,r,p,lh=1.12,renk='#fff',font='900 {p}px Unbounded, sans-serif'}){x.save();x.font=font.replace('{p}',p);x.fillStyle=renk;x.textBaseline='alphabetic';x.textAlign='left';L.forEach((s,i)=>{const R=r-i*p*lh,w=x.measureText(s).width;let a=-w/2/R,o='';for(const h of s){const b=x.measureText(o+h).width-w/2;const k=x.measureText(h).width;const t=(b-k/2)/R;x.save();x.translate(cx+Math.sin(t)*R,cy-Math.cos(t)*R);x.rotate(t);x.fillText(h,-k/2,0);x.restore();o+=h}});x.restore()}
