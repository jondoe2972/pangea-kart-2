'use strict';
/* Karanlıkta fotoğraf çek: Hurley’nin gerçek gece fotoğrafı, derinliğiyle birlikte. Her dokunuş o noktada bir magnezyum ışığı patlatır;
   ışık buzların biçimine göre düşer, gölge bırakır, duman yükselir, cam plaka ışığı biriktirir. Sonunda plaka yıkanır: ters görüntü, sonra gerçek fotoğraf. */
const Flas=(()=>{
const A=1428/2044,N=8,ZK=.42;
const ORT=`uniform sampler2D tD;float der(vec2 q){return textureLod(tD,clamp(q,.001,.999),0.).r;}float dey(vec2 q){return textureLod(tD,clamp(q,.001,.999),0.).g;}float h1(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}`;
/* ışığın düştüğü yer: bir kez hesaplanır, küçük dokuya yazılır */
const IS=ORT+`in vec2 v;out vec4 o;uniform vec3 L;
void main(){vec2 q=v;float d=der(q);vec3 P=vec3(q.x,q.y*${A},d*${ZK});vec2 e=vec2(.0040,.0040/${A});
 float dx=(dey(q+vec2(e.x,0))-dey(q-vec2(e.x,0))),dy=(dey(q+vec2(0,e.y))-dey(q-vec2(0,e.y)));
 float buz=smoothstep(.30,.36,d);vec3 n=normalize(vec3(-dx*${ZK}/(2.*.0040),-dy*${ZK}/(2.*.0040),.55));
 vec3 y=L-P;float r=length(y);vec3 l=y/r;float dif=mix(.75,.16+1.05*max(dot(n,l),0.),buz);
 float g=1.;for(int i=1;i<=22;i++){float k=float(i)/23.*.92;k*=k*.35+.65;vec3 s=mix(P,L,k);float ds=der(vec2(s.x,s.y/${A}))*${ZK}-s.z;g=min(g,1.-smoothstep(.006,.030,ds)*.88);}
 g=mix(1.,g,smoothstep(.06,.2,d));
 float az=1.35/(1.+pow(r/.088,2.7));float w=dif*g*az*smoothstep(.015,.07,d);
 o=vec4(vec3(clamp(w,0.,1.)),1.);}`;
const FS=ORT+`in vec2 v;out vec4 o;uniform sampler2D tF,tA,tC;uniform vec4 kam;uniform vec4 U[${N}];uniform float t,ka,son,sk,dpx;uniform vec2 en;
float gur(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float bul(vec2 q){return .52*gur(q)+.27*gur(q*2.07+7.3)+.14*gur(q*4.2+3.1)+.07*gur(q*8.7+1.7);}
float par(float a){return a<0.?0.:a<.045?a/.045:exp(-max(a-.10,0.)*(4.6));}
const vec3 GOK=vec3(.136,.118,.114);
vec3 foto(vec2 q){float u=smoothstep(-.002,.05,q.y);vec3 f=texture(tF,clamp(q,.001,.999)).rgb;vec3 g=GOK+(bul(q*vec2(24.,17.))-.5)*.03;return mix(g,f,u);}
void main(){
 vec2 p=vec2(kam.x+(v.x-.5)*kam.z,kam.y+(v.y-.5)*kam.z*en.y/en.x);/* birim: fotoğrafın eni */
 vec2 q=vec2(p.x,p.y/${A});
 /* çok hafif derinlik kayması */
 float d0=q.y>0.?der(q):0.;q+=vec2(sin(t*.31),.4*cos(t*.23))*.0045*sk*(d0-.45)*vec2(1.,1./${A});
 float d=q.y>0.?der(q):0.;
 vec3 f=foto(q);vec3 fl=f*f;
 float ph=son<0.?0.:son;
 if(ph<.62||son<0.){
  vec2 qa=clamp(q,.001,.999);float ust=smoothstep(-.01,.02,q.y);
  float C=texture(tC,qa).r*ust,Aa=texture(tA,qa).r*ust;
  float par0=par(U[0].w);
  vec3 c=fl*vec3(.90,1.,1.06)*(.010+.012*smoothstep(.25,.8,d));/* yıldız ışığı */
  c+=fl*Aa*vec3(.34,.315,.28);/* plakada biriken */
  c+=fl*C*par0*3.6*mix(vec3(1.,.86,.66),vec3(1.,.99,.97),par0);
  /* gökte seyrek yıldızlar */
  vec2 yc=p*92.;vec2 yi=floor(yc);float yr=h1(yi+3.7);vec2 yo=fract(yc)-.5-(vec2(h1(yi+11.),h1(yi+27.))-.5)*.7;
  c+=vec3(.95,.97,1.)*smoothstep(.968,1.,yr)*exp(-dot(yo,yo)*(60.+150.*h1(yi)))*(.6+.4*sin(t*(1.+yr*2.)+yr*90.))*.55*(1.-smoothstep(.02,.05,d))*(1.-ka*.5)*smoothstep(.36,.10,p.y);
  /* duman: her ışığın ardından yükselir, sonraki ışıkta parlar */
  for(int i=0;i<${N};i++){vec4 u=U[i];if(u.w<0.||u.w>9.)continue;float a=u.w,zl=floor(u.z)/1000.,s=fract(u.z);
   vec2 m=u.xy+vec2(.016*a+.010*sin(a*.8+s*9.),-.004-.055*(1.-exp(-a*.75))-.007*a);float R=.012+.075*(1.-exp(-a*1.15))+.006*a;vec2 w=(p-m)/R;float r2=dot(w,w);
   if(r2<7.){float n=bul(w*1.35+vec2(s*40.,a*.35)),n2=bul(w*3.1+vec2(s*17.,a*.6-n*1.5));float yo=smoothstep(.36,.86,n*.62+n2*.38+.30-r2*.20);yo*=exp(-a*.42)*(1.-exp(-a*9.))*.80;
    yo*=1.-smoothstep(.012,.05,d*${ZK}-zl);/* öndeki buz dumanı örter */
    vec3 y=vec3(p-U[0].xy,.03);float li=par0*(1.9/(1.+dot(y,y)*260.))+.004+.012*ka;float kirli=.70+.6*n2-.25*w.y*.5;c=mix(c,vec3(1.,.95,.88)*li*kirli,clamp(yo,0.,1.));}}
  /* ateşin kendisi: kısa, çok parlak, yukarı açılan bir top; çevresinde kıvılcımlar */
  if(U[0].w>=0.&&U[0].w<1.6){vec4 u=U[0];float a=u.w,zl=floor(u.z)/1000.,s=fract(u.z);vec2 w=p-u.xy;float on=1.-smoothstep(.012,.05,d*${ZK}-zl);float r=length(w);
   float kf=par(a);float an=atan(w.x,-w.y);float dil=.70+.55*gur(vec2(an*2.6+s*30.,a*9.))+.35*max(0.,-w.y/(r+1e-4));float rr=r/(.0165*dil*(1.+a*1.8));
   vec3 cek=vec3(1.,.985,.95)*exp(-rr*rr*.9)*5.*exp(-a*7.5);c+=cek*on;
   c+=vec3(1.,.93,.82)*kf*(.20*exp(-r*26.)+.050*exp(-r*7.));
   for(int i=0;i<16;i++){float fi=float(i),b1=h1(vec2(fi,s*77.)),b2=h1(vec2(fi+31.,s*51.));float ay=(b1-.5)*2.6;vec2 hz=vec2(sin(ay),-cos(ay))*(.05+.12*b2);vec2 k=hz*(1.-exp(-a*3.2))/1.6+vec2(0.,.11*a*a);vec2 z=w-k;float br=exp(-dot(z,z)/(1.1e-6+1.2e-6*b2))*exp(-a*(2.2+2.*b1))*1.6;c+=vec3(1.,.82,.55)*br*on*step(.02,a);}}
  /* havada asılı buz tanecikleri ışıkta parlar */
  if(par0>.01){vec2 g=(p+vec2(t*.006,t*.010))*62.;vec2 gi=floor(g);float r1=h1(gi+9.);vec2 go=fract(g)-.5-(vec2(h1(gi+2.),h1(gi+5.))-.5)*.8;float y=length(p-U[0].xy);c+=vec3(1.)*step(.62,r1)*exp(-dot(go,go)*150.)*par0*.55/(1.+y*y*60.)*max(0.,.4+.6*sin(t*7.+r1*50.));}
  /* göz kamaşması */
  c+=par0*.0035*vec3(1.,.96,.9);
  if(son>=0.)c*=1.-smoothstep(0.,.5,ph);
  c=1.-exp(-c*2.3);o=vec4(sqrt(clamp(c,0.,1.)),1.);
 }else{
  /* plaka banyosu */
  float su=smoothstep(.6,1.2,ph)*(1.-smoothstep(3.7,4.7,ph));
  vec2 dg=vec2(bul(p*9.+vec2(t*.5,0.))-.5,bul(p*9.+vec2(4.,t*.45))-.5);vec2 qs=q+dg*.012*su;vec3 r=foto(qs);float l=dot(r,vec3(.33,.45,.22));
  float yog=smoothstep(.05,.80,l);/* gümüş yoğunluğu: fotoğrafta aydınlık olan yer camda koyudur */
  float gel=smoothstep(.70,2.0,ph-(1.-yog)*.10-bul(p*6.)*.55);
  vec3 cam=vec3(.800,.850,.825)*(.93+.10*bul(p*3.+t*.12));{float d1=gur(p*5.+vec2(t*.35,t*.1))-gur(p*5.6+vec2(-t*.3,3.));cam+=(pow(max(0.,1.-abs(d1)*2.2),3.)-.35)*.10*su;}
  vec3 neg=mix(cam,vec3(.085,.10,.10),pow(yog,.80)*gel);
  neg*=mix(.10,1.,smoothstep(.62,1.05,ph));
  float s=(ph-2.75)/1.45,y=1.-v.y;float hat=y-s*1.35+.10+(gur(vec2(p.x*5.,t*.7))-.5)*.07;
  float ol=smoothstep(.030,-.030,hat);vec3 poz=foto(q);poz=pow(poz,vec3(.96))*1.16;
  vec3 c=mix(neg,poz,ol);float kn=exp(-hat*hat*2600.);c+=vec3(.90,.95,.93)*kn*.42*smoothstep(.0,.1,s)*(.4+1.1*bul(p*vec2(16.,34.)));
  o=vec4(c,1.);
 }
 o.rgb+=(h1(gl_FragCoord.xy+fract(t)*61.)-.5)*(son>4.6?.0:.022);}`;
class S{
 constructor(c){this.c=c;const g=this.g=GL.ac(c,{alpha:false,preserveDrawingBuffer:true});if(!g)return;const V='out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}';
  this.P=GL.prog(g,V,FS);this.I=GL.prog(g,'out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=q;gl_Position=vec4(q*2.-1.,0.,1.);}',IS);this.va=g.createVertexArray();
  this.k=[0,1].map(()=>{const t=GL.doku(g,null);g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,640,448,0,g.RGBA,g.UNSIGNED_BYTE,null);const f=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);g.clearColor(0,0,0,1);g.clear(g.COLOR_BUFFER_BIT);return{t,f}});g.bindFramebuffer(g.FRAMEBUFFER,null);this.L=[]}
 async yukle(){const g=this.g,[f,d]=await Promise.all(['gece','gecede'].map(n=>GL.yuk('endurance/'+n+'.avif')));const a=document.createElement('canvas');a.width=640;a.height=447;const x=a.getContext('2d',{willReadFrequently:true});x.drawImage(d,0,0);this.D=x.getImageData(0,0,640,447).data;this.tF=GL.doku(g,f,{mip:true});
  /* derinlik: ham (r) ve yumuşatılmış (g), kesirli sayı olarak */
  const n=640*447,h=new Float32Array(n);let b=new Float32Array(n);for(let i=0;i<n;i++)b[i]=h[i]=this.D[i*4]/255;
  for(let k=0;k<3;k++){for(const[w,q,di,dj]of[[640,447,1,640],[447,640,640,1]]){const y=new Float32Array(n),r=3;for(let j=0;j<q;j++){let s=0;const o=j*dj;for(let i=-r;i<=r;i++)s+=b[o+Math.min(w-1,Math.max(0,i))*di];for(let i=0;i<w;i++){y[o+i*di]=s/(2*r+1);s+=b[o+Math.min(w-1,i+r+1)*di]-b[o+Math.max(0,i-r)*di]}}b=y}}
  const F=new Float32Array(n*2);for(let i=0;i<n;i++){F[i*2]=h[i];F[i*2+1]=b[i]}
  const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RG16F,640,447,0,g.RG,g.FLOAT,F);for(const[a,v]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_MIN_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,a,v);this.tD=t;this.hazir=1}
 der(x,y){if(!this.D||y<0||y>1||x<0||x>1)return 0;return this.D[(Math.min(446,y*447|0)*640+Math.min(639,x*640|0))*4]/255}
 sil(){const g=this.g;this.L=[];for(const k of this.k){g.bindFramebuffer(g.FRAMEBUFFER,k.f);g.clearColor(0,0,0,1);g.clear(g.COLOR_BUFFER_BIT)}g.bindFramebuffer(g.FRAMEBUFFER,null)}
 /* x,y: fotoğraf birimi (en=1). ışık, dokunulan buzun hemen ardında/üstünde yanar */
 yak(x,y){const g=this.g;let d=Math.max(this.der(x,y/A),this.der(x,Math.min(.99,y/A+.05)),.34);d=Math.min(d,.86);const z=d*ZK+.030;this.L.unshift({x,y,z,s:R(),a:0});this.L.length=Math.min(this.L.length,N);
  g.useProgram(this.I.p);g.bindVertexArray(this.va);g.viewport(0,0,640,448);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.tD);g.uniform1i(this.I.u.tD,0);g.uniform3f(this.I.u.L,x,y,z);
  g.disable(g.BLEND);g.bindFramebuffer(g.FRAMEBUFFER,this.k[1].f);g.drawArrays(g.TRIANGLES,0,3);
  g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_COLOR);g.bindFramebuffer(g.FRAMEBUFFER,this.k[0].f);g.drawArrays(g.TRIANGLES,0,3);g.disable(g.BLEND);g.bindFramebuffer(g.FRAMEBUFFER,null)}
 kam(p){const as=this.c.height/this.c.width;/* p: 0 yakın, 1 geniş */const z=Math.min(lerp(.715,.80,p),1.46/as);return{x:lerp(.458,.485,p),z,y:A-.004-z*as/2,as}}
 yer(vx,vy,p){const k=this.kam(p);return[k.x+(vx-.5)*k.z,k.y+(vy-.5)*k.z*k.as]}
 ciz(K){const g=this.g,c=this.c,u=this.P?.u;if(!g||!this.hazir||g.isContextLost())return;const k=this.kam(K.p);g.viewport(0,0,c.width,c.height);g.disable(g.BLEND);g.useProgram(this.P.p);g.bindVertexArray(this.va);
  [['tF',this.tF],['tD',this.tD],['tA',this.k[0].t],['tC',this.k[1].t]].forEach(([a,t],i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t);g.uniform1i(u[a],i)});
  const U=new Float32Array(N*4);for(let i=0;i<N;i++){const l=this.L[i];U.set(l?[l.x,l.y,Math.round(l.z*1000)+l.s*.98+.01,l.a]:[0,0,0,-1],i*4)}
  g.uniform4fv(u.U,U);g.uniform4f(u.kam,k.x,k.y,k.z,0);g.uniform2f(u.en,c.width,c.height);g.uniform1f(u.t,K.t);g.uniform1f(u.ka,K.ka);g.uniform1f(u.son,K.son);g.uniform1f(u.sk,K.sk);g.drawArrays(g.TRIANGLES,0,3)}
}
return{S,A}})();
