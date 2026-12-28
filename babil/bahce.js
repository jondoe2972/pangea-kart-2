/* bahce.js: Babil'in Asma Bahçeleri canlandırması. Üç hâl (kuru, yeşil, harabe) önceden üç boyutlu ışınla çizildi;
   gölgelendirici bunları su, büyüme ve yıkım değerlerine göre her an yeniden birleştirir. Telefonda yalnız birkaç doku okuması yapar. */
'use strict';
const BG={K:[.075,.2125,.533333,.7875],M:[.15149,.712705,.68491,-.964818,-.04402,.259207,-3.83146,23.31456,-10.302],Mi:[.2313599,-.964818,-.0088941,.4524994,-.04402,.028976,.93801,.2592074,-.0281847],BL:34.9973,BP:1.7,
 /* suyun düştüğü yerler: kat, x, y, yarı en, başladığı y */
 S:[[4,.6764,.4012,.0223,.3025],[3,.7353,.5021,.0316,.3896],[2,.6174,.6309,.0366,.5026],[1,.728,.8066,.0502,.6504],[0,.7149,.8713,.0602,.8222],[4,.3149,.4062,.0269,.311],[3,.3269,.5035,.0232,.3955],[2,.1351,.6262,.0331,.5042],[1,.1691,.7914,.0327,.6441],[0,.1243,.8514,.0392,.8053],[5,.5732,.3096,.02,.2441]],
 fs:`in vec2 v;out vec4 o;
uniform sampler2D A,B,C,D,E,N;uniform vec4 G,K;uniform vec4 P[6];uniform vec2 Q[6];uniform float t,su,faz,kum,gun,ya,donus;uniform mat3 M,Mi;uniform vec4 Y;uniform vec2 en;
const float BL=34.9973,BP=1.7,U=.52,BO=.97,EN=.485;
float par(vec3 c){return dot(c,vec3(.30,.59,.11));}
vec3 gokr(vec3 c,float y){float L=par(c);vec3 g=mix(vec3(.035,.20,.24),vec3(.13,.42,.44),smoothstep(.0,.20,y));g=mix(g,vec3(.62,.68,.56),smoothstep(.12,.36,y));g=mix(g,vec3(.99,.78,.50),smoothstep(.26,.56,y));return g*(.62+.40*L)+vec3(1.,.86,.66)*smoothstep(.66,.98,L)*.30;}
void main(){
 vec2 uv=vec2(v.x,1.-v.y)*G.zw+G.xy;float dis=max(0.,abs(uv.x-.5)-.5);uv.x=1.-abs(1.-mod(uv.x,2.));
 vec4 bn=texelFetch(N,ivec2(gl_FragCoord.xy)&255,0),n0=texture(N,uv*vec2(1.3,2.6)),n1=texture(N,uv*vec2(7.,14.)+.37),n2=texture(N,uv*vec2(21.,42.)+.11);
 vec2 ds=vec2(textureSize(D,0));vec3 d=texelFetch(D,ivec2(clamp(uv+(bn.ra-.5)/ds,vec2(0.),vec2(.9995))*ds),0).rgb;
 int kd=int(d.g*255.+.5),dr=kd/42;kd-=dr*42;int tur=kd/6,kat=kd-tur*6;bool ga=dr==1;vec4 p=P[kat];vec2 q=Q[kat],w=uv;
 if(tur==4){float yk=clamp((uv.y-.84)/.16,0.,1.);vec2 r=texture(N,vec2(uv.x*1.7+t*.013,uv.y*8.-t*.05)).gb+texture(N,vec2(uv.x*4.1-t*.021,uv.y*19.-t*.09)).bg-1.;w+=r*vec2(.010,.013)*(.35+yk);w.y=max(w.y,uv.y-.012*yk-.002);}
 else if(tur==2){float s=sin(t*1.15+uv.y*34.+n0.g*9.)*.6+sin(t*2.3+uv.x*60.+d.r*5.)*.4;w.x+=s*.0013*d.r*p.y;w.y+=s*.0004*d.r*p.y;}
 float th=0.,ke=0.;if(kum>0.){float ty=(uv.y-.15)/.74;vec2 tg=vec2(uv.x*42.+mod(floor(uv.y*124.),2.)*.5,uv.y*124.);float tn=texelFetch(N,ivec2(floor(tg))&255,0).r;th=ty+(n0.g-.5)*.34+(tn-.5)*.15;ke=kum*1.5-.16;if(tur!=4&&!ga){float kay=smoothstep(ty-.40,ty+.12,ke);w.y-=kay*kay*.07;w.x+=(n0.g-.5)*.03*kay;}}
 vec3 a=texture(A,w).rgb,b=texture(B,w).rgb,c;float L=par(a),k=0.;
 vec3 isl=clamp(mix(vec3(L),a,1.85)*vec3(.50,.60,.66)+vec3(-.02,0.,.015),0.,1.);
 vec3 a0=a;a=ga?mix(mix(a,vec3(.93,.84,.70),.45),gokr(a,uv.y),gun):mix(a,vec3(.93,.84,.70),(1.-gun)*(.10+.16*d.b));
 if(ga)b=max(b+clamp((par(b)-.36)/(max(par(a0),.50)-.36),0.,1.)*(a-a0),vec3(0.));
 float is_=tur==2?(dr>1?P[dr-1].x:0.):p.x;vec3 ar=ga?a:mix(a,isl,smoothstep(.0,.6,is_*1.6-n1.b*.6));
 if(tur==1)c=mix(ar,b,smoothstep(0.,.72,p.y*(1.-clamp(p.w,0.,1.))*1.30-n1.b*.45));
 else if(tur==6)c=mix(a,b,ya);else if(tur==0&&!ga)c=a;
 else if(tur==2||tur==0){
  float e=d.r,g=p.y*1.07,sy=0.;if(tur==0){e=1.;for(int i=0;i<4;i++){vec3 q4=texelFetch(D,ivec2(clamp(w+(vec2(float(i&1),float(i>>1))-.5)*1.8/ds,vec2(0.),vec2(.9995))*ds),0).rgb;int g4=int(q4.g*255.+.5)%42;if(g4/6==2){sy=1.;if(q4.r<e){e=q4.r;p=P[g4%6];}}}g=p.y*1.07;k=sy*smoothstep(e,e+.085,g);}
  else {vec2 wt=clamp(w,vec2(0.),vec2(.9995))*ds-.5,wf=fract(wt);ivec2 wi=ivec2(floor(wt)),wm=ivec2(ds)-1;for(int i=0;i<4;i++){ivec2 o2=ivec2(i&1,i>>1);vec3 q4=texelFetch(D,clamp(wi+o2,ivec2(0),wm),0).rgb;float e4=(int(q4.g*255.+.5)%42)/6==2?q4.r:e,ag=(o2.x==1?wf.x:1.-wf.x)*(o2.y==1?wf.y:1.-wf.y);k+=ag*smoothstep(e4,e4+.10,g);}}float nz=.55*n2.r+.45*n1.g;k*=1.-smoothstep(-.06,.06,p.w*1.12-mix(nz,1.-e*.8,.35));
  vec3 y=b;float Lb=par(b);y=mix(y,y*vec3(1.75,1.62,.55)+vec3(.035,.07,0.),(1.-smoothstep(0.,.20,g-e))*(1.-p.y*p.y)*.8);
  vec3 sr=mix(vec3(1.62,1.20,.42),vec3(1.12,.76,.44),smoothstep(.45,1.,p.z))*(Lb*1.05+.015);y=mix(y,sr,smoothstep(0.,1.,p.z*1.6-n1.g*.6));c=mix(ar,y,k);}
 else if(tur==3){
  float f=d.r,go=(q.y<=0.?1.:smoothstep(q.y-.05,q.y+.03,f))*(1.-smoothstep(q.x-.06,q.x+.001,f+.001));go*=step(.001,q.x);
  float lf=texture(N,vec2(uv.x*7.,uv.y*1.5-t*.42)).g*.55+texture(N,vec2(uv.x*19.,uv.y*2.8-t*.78)).b*.6;c=b*(.60+.86*lf)+vec3(.16,.19,.20)*smoothstep(.60,.86,lf)*step(.01,f);c=mix(ar,c,go);}
 else if(tur==4){c=mix(a*vec3(.92,.98,.94),b,ya);float yk_=clamp((uv.y-.84)/.16,0.,1.),pr=texture(N,vec2(uv.x*2.3+t*.011,uv.y*(26.-9.*yk_)-t*.07)).b*.62+texture(N,vec2(uv.x*3.7-t*.017,uv.y*(37.-14.*yk_)+t*.05)).g*.46;c+=vec3(1.,.82,.52)*smoothstep(.66,.92,pr)*(.10+.32*gun*ya);}
 else{vec3 h=Mi*vec3((uv.x-.5)*EN,1.,U-uv.y*BO);c=mix(a,b,(1.-smoothstep(0.,1.2,h.x/h.z-su*BL)));}
 /* ufuk pusu */
 float hf=exp(-pow(abs(uv.y-.5528)/.017,2.))*.72;vec3 hr=mix(vec3(.91,.83,.72),vec3(.97,.81,.56),gun);if(tur==0)c=mix(c,hr,hf);
 /* burgu: tek resim, eksen boyunca kaydırılarak döner */
 if(tur!=4||uv.y<.95){vec3 h=Mi*vec3((uv.x-.5)*EN,1.,U-uv.y*BO);float s=h.x/h.z,r=h.y/h.z;
  if(abs(r)<1.05&&s>.9&&s<BL+.7&&dis<=0.){vec3 z=M*vec3(s-faz*BP,r,1.);vec2 j=vec2(z.x/z.y/EN+.5,(U-z.z/z.y)/BO);j=(j-K.xy)/K.zw;float uz=(M*vec3(s,r,1.)).y,dz=4.*(exp2(d.b*6.)-1.);
   vec2 je=vec2(clamp(j.x,.004,.996)*.5,j.y);vec4 e=mix(texture(E,je),texture(E,je+vec2(.5,0.)),(1.-smoothstep(-.7,.7,s-su*BL)));e*=(1.-smoothstep(BL,BL+.12,s)*step(.21,abs(r)))*smoothstep(1.15,1.45,s+r*.12);
   float ms=smoothstep(.015,.10,e.b-e.r)*step(s,su*BL);e.rgb+=ms*e.a*(vec3(.10,.16,.17)+vec3(.55,.62,.60)*smoothstep(.55,.8,texture(N,vec2(r*.5+t*.12,s*.31-faz*.5-t*.1)).g));
   if(tur==2&&dz<uz-1.&&k>.4)e*=0.;
   c=c*(1.-e.a)+e.rgb;}}
 /* gün batımında ıslak parıltı */
 float Lc=par(c);c+=vec3(1.,.86,.58)*smoothstep(.52,.95,Lc)*smoothstep(.60,.86,texture(N,uv*vec2(30.,60.)+vec2(t*.05,-t*.07)).r*.6+n1.g*.5)*ya*gun*(tur==0?0.:.42)*p.y;
 c=mix(c,c*vec3(1.10,1.02,.90)+vec3(.012,.004,0.),gun*(tur==0?.0:.5));
 /* yıkım: üstten aşağı kuma dönüş */
 if(kum>0.){vec3 R=texture(C,uv).rgb;float m=smoothstep(th-.015,th+.045,ke),on=smoothstep(th-.50,th-.02,ke),Lk=par(c),iz=ke-th;bool rg=uv.y<.5528;
  R=rg?mix(mix(R,vec3(.93,.84,.70),.45),gokr(R,uv.y),gun):mix(R*mix(vec3(1.),vec3(1.05,.96,.84),gun),vec3(.97,.80,.55),(1.-smoothstep(.5528,.70,uv.y))*.62*gun);
  R=mix(R,hr,hf);
  if(!ga)c=mix(c,vec3(.95,.76,.52)*(.12+1.02*Lk),on*(tur==4?.25:.86));
  float ak=texture(N,vec2(uv.x*9.,uv.y*1.3-t*.70)).b*.6+texture(N,vec2(uv.x*23.,uv.y*2.2-t*1.2)).b*.5,bt=smoothstep(-.12,.02,iz)*(1.-smoothstep(.04,.55,iz))*(ga?0.:1.)*step(uv.y,.885);
  c=mix(c,R,m);c=mix(c,vec3(.93,.76,.53)*(.55+.55*ak),smoothstep(.50,.92,ak)*bt*.62);
  float tz=texture(N,vec2(uv.x*.55+t*.012,uv.y*.9+t*.035)).b*.6+texture(N,vec2(uv.x*1.4-t*.02,uv.y*2.1+t*.06)).g*.45,by=sin(min(1.,kum)*3.1416);c=mix(c,vec3(.92,.77,.57)*(.72+.4*tz),smoothstep(.42,.90,tz)*by*smoothstep(.30,.62,uv.y)*(1.-smoothstep(.80,1.,uv.y))*.90);}
 c*=1.-.55*min(1.,dis*2.2);
 /* yazı altı */
 float y=1.-v.y;c=mix(c,vec3(.010,.085,.085),Y.y*(1.-smoothstep(Y.x*.45,Y.x*1.22,y)));c=mix(c,vec3(.006,.060,.062),Y.w*smoothstep(Y.z-.10,Y.z+.05,y));
 o=vec4(c+(bn.r-.5)/255.,1.);}`,
 pv:`in vec4 q;in vec4 r;uniform vec4 G;uniform vec2 en;out vec4 k;void main(){vec2 a=(q.xy-G.xy)/G.zw;gl_Position=vec4(a.x*2.-1.,1.-a.y*2.,0.,1.);gl_PointSize=q.z/G.w*en.y;k=vec4(q.w,r.xyz);}`,
 pf:`in vec4 k;out vec4 o;uniform float ek;void main(){vec2 a=gl_PointCoord*2.-1.;if(k.w<.5){float s=sin(k.y),c=cos(k.y);a=mat2(c,s,-s,c)*a;a.y*=1.5+2.*abs(sin(k.y*1.7));float d=1.-smoothstep(.72,.95,abs(a.x)+a.y*a.y*2.6);vec3 r=mix(vec3(.78,.50,.12),vec3(.42,.27,.12),k.z)*(.75+.5*abs(sin(k.y*2.)));o=vec4(r,1.)*d*k.x;}else{float d=max(0.,1.-dot(a,a));if(k.w<1.5)o=vec4(vec3(.93,.98,.97),.55)*d*d*k.x;else if(k.w>2.5)o=vec4(mix(vec3(.93,.77,.56),vec3(.80,.63,.45),k.z),1.)*d*d*k.x;else{float s=sin(k.y),c=cos(k.y);a=mat2(c,s,-s,c)*a;float q=step(abs(a.x),.86)*step(abs(a.y),.46);o=vec4(mix(vec3(.90,.70,.49),vec3(.50,.35,.24),k.z)*(.82+.36*a.y),1.)*q*k.x;}}}`};
class Bahce{
 constructor(c){this.c=c;this.g=GL.ac(c,{alpha:false,preserveDrawingBuffer:true});this.oz=Math.min(devicePixelRatio||1,2);this.sS=.016;this.sN=0;this.p=[];this.Y=[.25,.5,.85,.7];this.sifir()}
 sifir(){this.w=[0,0,0,0,0,0];this.b=[0,0,0,0,0,0];this.y=[0,0,0,0,0,0];this.d=[0,0,0,0,0,0];this.h=[0,0,0,0,0,0];this.k=[0,0,0,0,0,0];this.su=0;this.faz=0;this.kum=0;this.gun=0;this.tam=0;this.t=0;this.om=0;this.hal='bas'}
 static gurultu(){const n=256,d=new Uint8Array(n*n*4),r=(a=>()=>{a=a*1664525+1013904223>>>0;return a/4294967296})(7),L=[8,16,32,64,128].map(m=>{const q=new Float32Array(m*m);for(let i=0;i<m*m;i++)q[i]=r();return[m,q]});
  const al=(i,x,y)=>{const[m,q]=L[i],f=n/m,a=x/f,b=y/f,X=a|0,Y=b|0;let u=a-X,v=b-Y;u=u*u*(3-2*u);v=v*v*(3-2*v);const X1=(X+1)%m,Y1=(Y+1)%m;return(q[Y*m+X]*(1-u)+q[Y*m+X1]*u)*(1-v)+(q[Y1*m+X]*(1-u)+q[Y1*m+X1]*u)*v};
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=(y*n+x)*4;d[i]=r()*256;d[i+1]=255*kis((al(1,x,y)-.5)*1.25+.5);d[i+2]=255*kis((al(0,x,y)*.42+al(1,x,y)*.27+al(2,x,y)*.17+al(3,x,y)*.09+al(4,x,y)*.05-.5)*1.7+.5);d[i+3]=r()*256}return[n,d]}
 async yukle(){if(this.hz)return;const g=this.g;if(!g)return;const[A,B,C,D,E]=await Promise.all(['kuru','yesil','harabe','veri','burgu'].map(f=>GL.yuk('babil/'+f+UZANTI_(f))));
  this.P=GL.prog(g,GL.tam,BG.fs);this.R=GL.prog(g,BG.pv,BG.pf);this.va=g.createVertexArray();const[n,d]=Bahce.gurultu();
  const N=GL.doku(g,null,{tekrar:1});g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,n,n,0,g.RGBA,g.UNSIGNED_BYTE,d);
  g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL,g.NONE);const VD=GL.doku(g,D);g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL,g.BROWSER_DEFAULT_WEBGL);/* veri resmi: renk çevirisi yok */
  this.T=[GL.doku(g,A),GL.doku(g,B),GL.doku(g,C),VD,GL.doku(g,E,{alfa:1}),N];
  this.vb=g.createVertexArray();g.bindVertexArray(this.vb);this.bf=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,this.bf);this.pd=new Float32Array(8*220);g.bufferData(g.ARRAY_BUFFER,this.pd.byteLength,g.DYNAMIC_DRAW);
  for(const[a,o]of[['q',0],['r',16]]){const l=g.getAttribLocation(this.R.p,a);g.enableVertexAttribArray(l);g.vertexAttribPointer(l,4,g.FLOAT,false,32,o)}g.bindVertexArray(null);
  /* yaprakların düşeceği yerler */
  const c=document.createElement('canvas');c.width=D.width;c.height=D.height;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(D,0,0);const V=x.getImageData(0,0,c.width,c.height).data;this.yer=[[],[],[],[],[],[]];
  for(let i=0;i<60000;i++){const X=R()*c.width|0,Y=R()*c.height|0,k=V[(Y*c.width+X)*4+1]%42;if((k/6|0)===2&&this.yer[k%6].length<220)this.yer[k%6].push([X/c.width,Y/c.height])}
  this.hz=1}
 boyut(W,H){this.W=W;this.H=H;const c=this.c,z=Math.max(.7,Math.min(this.oz,Math.sqrt(1.2e6/W/H))),w=Math.max(1,Math.round(W*z)),h=Math.max(1,Math.round(H*z));if(c.width!==w||c.height!==h){c.width=w;c.height=h}
  const as=W/H;let sv=1,su=as/.5;if(su>1&&as<.75){sv=1/su;su=1}else if(as>=.75){sv=.8;su=sv*as/.5}this.G0=this.G=[(1-su)*(su>1?.5:.56),(1-sv)*.42,su,sv]}
 /* bir adım: tur = parmağın bu karede attığı tur */
 adim(dt,tur){
  this.t+=dt;const o=this.om=lerp(this.om,tur/dt,1-Math.exp(-dt*7)),don=o>.16;this.faz=(this.faz+Math.min(o,2.2)*dt*1.05)%1;if(this.kum>0){this.kum=Math.min(1.02,this.kum+dt*(this.kum<.1?.14:.205));return}
  const it=don?1:0;this.su=kis(this.su+(don?.06+Math.min(o,1.9)*.20:-.17)*dt,0,1);
  const w=this.w,b=this.b,y=this.y,d=this.d,h=this.h,q=this.k;
  for(let i=5;i>=0;i--){/* i. kattaki şelale: kaynağı i. katın suyu */
   const kay=i===5?this.su>=.995&&don:w[i]>.45;
   if(kay&&q[i]<=0)h[i]=Math.min(1.03,h[i]+dt*1.25);else if(h[i]>0){q[i]+=dt*2.1;if(q[i]>1.05){q[i]=0;h[i]=0}}
   if(i<5){const g=h[i+1]>.97&&q[i+1]<=0;w[i]=kis(w[i]+(g?dt*1.7:-dt*(h[i+1]>0?.0:.95)),0,1);
    if(w[i]>.35){if(d[i]>0){b[i]*=1-kis(d[i]);d[i]=0}y[i]=Math.max(0,y[i]-dt*.9);b[i]=Math.min(1,b[i]+dt*(.255+.05*(4-i)))}else if(b[i]>0){y[i]=Math.min(1,y[i]+dt*.80);if(y[i]>.75)d[i]+=dt*.58;if(d[i]>1.1){b[i]=y[i]=d[i]=0}}}}
  const ya=b.slice(0,5).reduce((a,v)=>a+v,0)/5;if(ya>.985)this.tam=1;this.gun=kis(this.gun+(ya>.5&&don?dt*.26:ya<.1&&this.tam!==1?-dt*.2:0),0,1);
  const bit=b.slice(0,5).every(v=>v<=0)&&!don&&h.every(v=>v<=0);if(this.tam&&bit){this.kum=.001;this.tam=2}
  this.hal=this.kum>0?'kum':this.tam===1?(don||w[4]>.45?'yesil':'solar'):ya>0&&!don&&w[3]<.3&&y.some(v=>v>.1)?'solar':h[5]>0?'akar':this.su>0?(don?'cikar':'iner'):'bas'}
 par(dt){/* düşen yapraklar ve su sisi */
  const p=this.p;for(let i=0;i<5;i++)if(this.y[i]>.45&&this.b[i]>0&&this.yer[i].length&&p.length<120&&R()<dt*26){const[x,y]=this.yer[i][R()*this.yer[i].length|0];p.push({x,y,s:.007+.007*R(),r:R()*6.3,w:(R()-.5)*6,vy:.02,f:R()*6.3,c:R(),a:0,e:0,m:0})}
  if(this.kum<=0)for(const[k,x,y,w]of BG.S)if(this.h[k]>1&&this.k[k]<=0&&p.length<200&&R()<dt*6)p.push({x:x+(R()-.5)*2.4*w,y:y-.004,s:w*(1.3+R()*1.5),r:0,w:0,vy:-.012-.012*R(),f:0,c:0,a:0,e:0,m:1});
  if(this.kum>0&&this.kum<1){const on=.15+.74*(this.kum*1.5-.16);if(on<.80){if(p.length<170&&R()<dt*46){const x=R()*.92,y=on+(R()-.5)*.20;if(y>.22+Math.max(0,x-.72)*.9)p.push({x,y,s:.005+.007*R(),r:R()*6.3,w:(R()-.5)*9,vy:.02,f:0,c:R(),a:1,e:0,m:2})}
   if(p.length<170&&R()<dt*17){const x=R()*1.02,y=kis(on+.02+R()*.20,.30,.84);p.push({x,y,s:.13+.16*R(),r:0,w:.02*(R()-.3),vy:-.012+.05*R(),f:0,c:R(),a:0,e:0,m:3})}}}
  const d=this.pd;let n=0;for(let i=p.length-1;i>=0;i--){const q=p[i];q.e+=dt;if(q.m===2){q.vy+=dt*.42;q.y+=q.vy*dt;q.r+=q.w*dt;q.a=kis((.885-q.y)*30);if(q.y>.885){p.splice(i,1);continue}}else if(q.m){q.y+=q.vy*dt;q.a=Math.sin(Math.min(1,q.e/1.5)*Math.PI)*.075;if(q.m===3){q.x+=q.w*dt;q.s+=dt*.03;q.a=Math.sin(Math.min(1,q.e/2.4)*Math.PI)*.34}if(q.m===1?q.e>1.5:q.e>2.4){p.splice(i,1);continue}}else{q.vy=Math.min(.11,q.vy+dt*.09);q.y+=q.vy*dt;q.x+=Math.sin(q.e*2.6+q.f)*.022*dt;q.r+=q.w*dt;q.a=Math.min(1,q.e*4)*kis((.90-q.y)*22);if(q.y>.90||q.e>6){p.splice(i,1);continue}}
   if(n<220){d.set([q.x,q.y,q.s,q.a,q.r,q.c,q.m,0],n*8);n++}}return n}
 ciz(t,dt=0){const g=this.g;if(!g||!this.hz||!this.G||g.isContextLost())return;const{P,T}=this,u=P.u,c=this.c,zq=kis((this.kum-.42)/.58),zs=zq*zq*(3-2*zq),[gx,gy,gw,gh]=this.G0,zw=gw/1.26,zh=gh/1.26;/* yıkılırken kalıntıya yavaşça yaklaş */this.G=zs?[lerp(gx,.535-.5*zw,zs),lerp(gy,.655-.545*zh,zs),lerp(gw,zw,zs),lerp(gh,zh,zs)]:this.G0;const ya=this.b.slice(0,5).reduce((a,v,i)=>a+v*(1-this.y[i]*.8),0)/5;
  g.viewport(0,0,c.width,c.height);g.disable(g.BLEND);g.useProgram(P.p);g.bindVertexArray(this.va);'ABCDEN'.split('').forEach((n,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,T[i]);g.uniform1i(u[n],i)});
  g.uniform4fv(u.G,this.G);g.uniform4fv(u.K,BG.K);g.uniform4fv(u.P,this.w.flatMap((w,i)=>[w,this.b[i],this.y[i],this.d[i]]));g.uniform2fv(u.Q,this.h.flatMap((h,i)=>[h,this.k[i]]));g.uniform1f(u.t,t%600);g.uniform1f(u.su,this.su);g.uniform1f(u.faz,this.faz);g.uniform1f(u.kum,this.kum);g.uniform1f(u.gun,this.gun);g.uniform1f(u.ya,ya);g.uniformMatrix3fv(u.M,false,BG.M);g.uniformMatrix3fv(u.Mi,false,BG.Mi);g.uniform4fv(u.Y,this.Y);
  g.drawArrays(g.TRIANGLES,0,3);const n=this.par(dt);if(n){g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.useProgram(this.R.p);g.bindVertexArray(this.vb);g.bindBuffer(g.ARRAY_BUFFER,this.bf);g.bufferSubData(g.ARRAY_BUFFER,0,this.pd,0,n*8);g.uniform4fv(this.R.u.G,this.G);g.uniform2f(this.R.u.en,c.width,c.height);g.drawArrays(g.POINTS,0,n);g.disable(g.BLEND)}g.bindVertexArray(null)}
}
