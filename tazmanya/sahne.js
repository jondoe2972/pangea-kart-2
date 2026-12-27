/* 1900’lerin başından gerçek cam negatif. Çizgilere dokundukça gerçek deriden ölçülen kürk rengi yayılır, hayvanlar canlanır, sonra avlu boş kalır.
   Ölçüler 1290×2340’lık fotoğrafın pikselidir. */
'use strict';
class Avlu{
 constructor(c){this.c=c;this.g=GL.ac(c,{alpha:false,antialias:false});
  /* sırttaki 14 çizginin yolu */
  this.Z=[[478,308,478,335,483,350],[497,308,494,330,496,360],[515,308,511,335,515,370],[534,308,532,335,539,385],[560,308,556,335,566,388],[586,308,583,335,598,390],[615,308,610,335,628,390],[645,306,641,335,653,395],[680,302,680,345,695,400],[728,296,720,330,705,385],[775,302,752,345,738,430],[820,318,796,360,785,420,750,480],[863,342,850,375,836,410],[893,380,880,398,868,415]].map(a=>a.map((v,i)=>v+(i%2?580:70)));
  this.gx=60;this.gy=740;this.gw=286;this.gh=168;this.ga=4}
 async yukle(){const g=this.g,al=f=>new Promise((o,h)=>{const i=new Image;i.onload=()=>o(i);i.onerror=h;i.src='tazmanya/'+f+'.webp'});
  const B=await Promise.all(['gri','renkli','bos','maske'].map(al));this.d=B.map(b=>GL.doku(g,b));
  const n=this.gw*this.gh;this.D=this.Z.map(z=>{const F=new Float32Array(n);for(let y=0,k=0;y<this.gh;y++)for(let x=0;x<this.gw;x++,k++){const X=this.gx+x*4+2,Y=this.gy+y*4+2;let m=1e9;for(let i=0;i<z.length-2;i+=2){const a=z[i],b=z[i+1],u=z[i+2]-a,v=z[i+3]-b,s=kis(((X-a)*u+(Y-b)*v)/(u*u+v*v)),p=X-a-u*s,q=Y-b-v*s;m=Math.min(m,p*p+q*q)}F[k]=Math.sqrt(m)}return F});
  this.A=new Uint8Array(n);this.kt=g.createTexture();g.bindTexture(g.TEXTURE_2D,this.kt);for(const[a,b]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,b);this.kir=1;
  this.P=GL.prog(g,'out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}',`in vec2 v;out vec4 o;uniform sampler2D gr,re,bo,ma,kt;uniform vec2 en;uniform vec3 kam;uniform float t,can,zem,yok,par;uniform vec2 pr;uniform vec2 gz;
  float h1(vec2 q){q=fract(q*vec2(.1031,.1030));q+=dot(q,q.yx+33.33);return fract((q.x+q.y)*q.x);}
  float gur(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
  const vec2 B=vec2(1290.,2340.);const vec3 L=vec3(.299,.587,.114);
  float cu(vec2 p,vec2 c,vec2 r){p=(p-c)/r;return exp(-dot(p,p));}
  vec2 on_(vec2 p){vec2 d=vec2(0.);
   float n=sin(t*1.75);d.y-=(p.y-1000.)*.017*n*cu(p,vec2(470.,1000.),vec2(150.,95.));d.y+=2.2*n*cu(p,vec2(640.,1062.),vec2(130.,34.));
   /* kuyruk */
   float y=p.y-980.,xk=950.+.7716*y-.000721*y*y,w=smoothstep(10.,380.,y)*smoothstep(-52.,-26.,p.x-xk);
   d.x+=w*w*(15.*sin(t*.83)+5.*sin(t*2.1+1.))*step(0.,y);
   /* baş ve kulak */
   float b=1.-smoothstep(170.,372.,p.x);b*=1.-smoothstep(1010.,1080.,p.y);float a=.020*sin(t*.52)+.007*sin(t*1.37+2.);vec2 q=p-vec2(350.,930.);d+=b*vec2(-q.y,q.x)*a;
   float k=pow(max(0.,sin(t*.71+.6)),60.);d.x+=9.*k*sin(t*38.)*cu(p,vec2(290.,806.),vec2(20.,26.));
   return d;}
  vec2 ar_(vec2 p){vec2 d=vec2(0.);float b=cu(p,vec2(608.,730.),vec2(92.,92.));d+=b*vec2(5.5*sin(t*.61+1.),1.8*sin(t*.93));d.y+=(1.-smoothstep(330.,452.,p.x))*(452.-p.x)*.045*sin(t*1.02+.4);
   d.y-=1.8*sin(t*1.9)*cu(p,vec2(560.,850.),vec2(100.,60.));return d;}
  /* göz kırpma: üst kapağın kürkü aşağı iner */
  float gk(vec2 p,vec2 c,float r){p-=c;return exp(-pow(dot(p,p)/(r*r),2.));}
  void main(){vec2 p=(v*en-vec2(en.x*.5,en.y*kam.z))/pr.x+kam.xy;vec2 u=p/B;
   vec3 zb=texture(bo,u).rgb;float g0=texture(gr,u).r;
   float dz=length((p-vec2(740.,960.))*vec2(1.,.8)),nz=gur(p*.018)*160.+gur(p*.07)*50.;float zr=smoothstep(0.,170.,zem*2100.-dz-nz);
   vec3 zem_=mix(vec3(dot(zb,L)),zb,zr);
   float hz=smoothstep(0.,.18,can);
   vec2 pf=p-on_(p)*hz,pa=p-ar_(p)*hz;
   pf.y-=12.*gz.x*gk(pf,vec2(228.,883.),13.);pa.y-=12.*gz.y*(gk(pa,vec2(564.,729.),13.)+gk(pa,vec2(622.,734.),13.));
   vec2 uf=pf/B,ua=pa/B;float mf=texture(ma,uf).r,mr=texture(ma,ua).g;
   vec3 cf=texture(re,uf).rgb,cr=texture(re,ua).rgb;float gf=texture(gr,uf).r,gq=texture(gr,ua).r;
   float kr=texture(kt,(pf-vec2(60.,740.))/vec2(1144.,672.)).r;float lif=gur(vec2(pf.x*.10+pf.y*.05,pf.y*.32));kr=smoothstep(.22,.62,kr*1.12-(lif-.5)*.42*(1.-smoothstep(.75,1.,kr)));
   float ka=smoothstep(0.,120.,zem*2100.-length(p-vec2(740.,960.))-nz*.5);
   vec3 F=mix(vec3(gf),cf,kr),A=mix(vec3(gq),cr,ka);
   /* yok oluş: önce açık kürk, en son koyu çizgiler dağılır */
   float n1=gur(p*.55)*.5+h1(floor(p*.9))*.5;float df=n1*.34+(1.-smoothstep(.12,.52,gf))*.66,da=n1*.34+(1.-smoothstep(.10,.46,gq))*.66;
   float e=yok*1.32-.16;mf*=1.-smoothstep(df-.10,df+.06,e);mr*=1.-smoothstep(da-.10,da+.06,e);
   vec3 c=mix(zem_,A,mr);c=mix(c,F,mf);
   /* başta fotoğrafın kendisi, hiç dokunulmamış */
   float ham=(1.-smoothstep(0.,.10,can+yok))*(1.-smoothstep(0.,.04,zem));float ink=texture(ma,u).r;vec3 H=mix(vec3(g0),texture(re,u).rgb,ink*kr);c=mix(c,H,ham);
   c+=(h1(floor(v*en*par)+fract(t*7.)*91.)-.5)*.030;
   o=vec4(clamp(c,0.,1.),1.);}`);this.v=g.createVertexArray()}
 /* çizgilerden yayılan renk */
 renk(r){const D=this.D,A=this.A,n=A.length,I=[];for(let i=0;i<14;i++)if(r[i]>0)I.push(i);let ay=I.length;if(!ay&&!this.dolu){return}this.dolu=ay>0;
  for(let k=0;k<n;k++){let m=0;for(let j=0;j<ay;j++){const i=I[j],v=(r[i]-D[i][k])*.055+.5;if(v>m)m=v}A[k]=m>1?255:m*255}this.kir=1}
 ciz(s){const g=this.g,u=this.P.u,W=this.c.width,H=this.c.height;if(g.isContextLost())return;g.viewport(0,0,W,H);g.useProgram(this.P.p);g.bindVertexArray(this.v);
  g.activeTexture(g.TEXTURE4);g.bindTexture(g.TEXTURE_2D,this.kt);if(this.kir){g.pixelStorei(g.UNPACK_ALIGNMENT,1);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);g.texImage2D(g.TEXTURE_2D,0,g.R8,this.gw,this.gh,0,g.RED,g.UNSIGNED_BYTE,this.A);this.kir=0}
  this.d.forEach((d,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,d)});['gr','re','bo','ma','kt'].forEach((n,i)=>u[n]&&g.uniform1i(u[n],i));g.activeTexture(g.TEXTURE0);
  const o=W/s.W;g.uniform2f(u.en,W,H);g.uniform3f(u.kam,s.x,s.y,s.a);g.uniform2f(u.pr,s.o*o,0);g.uniform1f(u.t,s.t);g.uniform1f(u.can,s.can);g.uniform1f(u.zem,s.zem);g.uniform1f(u.yok,s.yok);g.uniform1f(u.par,1.4/o);g.uniform2f(u.gz,s.g1,s.g2);
  g.drawArrays(g.TRIANGLES,0,3)}}
