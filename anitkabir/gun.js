'use strict';
/* Anıtkabir'de bir gün: revaktan mozoleye bakan üç boyutlu sahne. Dolaylı ışık önceden ışın izlemeyle hesaplandı, güneşin gölgeleri her karede yeniden hesaplanır. */
const Gun=(()=>{
const VS=`layout(location=0) in vec3 p;layout(location=1) in vec3 n;layout(location=2) in vec3 q;layout(location=3) in vec2 l;uniform mat4 V;out vec3 w;out vec2 u,s;flat out vec3 N;flat out int m;void main(){w=p;N=n;u=q.xy;m=int(q.z+.5);s=l;gl_Position=V*vec4(p,1.);}`;
const ORT=`uniform vec3 G,GR,AR,LR,C;uniform float sk,ex,zz,yild;uniform vec4 gk;uniform sampler2D gok;
float h1(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*43758.5453);}
vec3 gk1(float i,vec2 e){vec2 h=vec2(mod(i,3.),floor(i/3.+.01));vec2 q=clamp(e,vec2(.004),vec2(.996));return texture(gok,(h+q)/3.).rgb;}
vec3 goge(vec3 d){float az=atan(d.x,d.z)*57.2958,al=asin(clamp(d.y,-1.,1.))*57.2958;vec2 e=vec2(az/260.+.55,(52.-al)/56.);vec3 c=mix(gk1(gk.x,e),gk1(gk.y,e),gk.z);
 /* ufukta Ankara'nın sırtları ve gece ışıkları */float a1=1.9+1.1*sin(az*.045+1.)+.7*sin(az*.13+.4)+.28*sin(az*.41)+.10*sin(az*1.3),a2=.9+.55*sin(az*.09+2.2)+.35*sin(az*.23)+.16*sin(az*.9+1.)+.08*sin(az*2.9);
 c=mix(c,c*vec3(.80,.84,.90),smoothstep(a1+.10,a1-.10,al)*.55);c=mix(c,c*vec3(.66,.70,.76),smoothstep(a2+.06,a2-.06,al)*.75);
 if(sk>.9&&al>a1){vec2 q=vec2(az*1.1*cos(al*.0174),al*1.1),k=floor(q),f=fract(q)-.5;float r=h1(k+17.);f-=(vec2(h1(k+3.1),h1(k+7.7))-.5)*.7;c+=vec3(.86,.90,1.)*step(.74,r)*smoothstep(.055,.0,length(f))*(sk-.9)*10.*yild*(.15+.75*h1(k+5.)*h1(k+2.));}
 if(sk>0.&&al<a2){vec2 q=vec2(az*2.4,al*5.5),k=floor(q),f=fract(q)-.5;float r=h1(k);f-=(vec2(h1(k+3.1),h1(k+7.7))-.5)*.6;c+=vec3(1.,.74,.42)*step(.62,r)*smoothstep(.20,.0,length(f*vec2(1.,1.)))*sk*(.25+.75*h1(k+9.));}
 return c;}
vec3 ton(vec3 c){c*=ex;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);return pow(clamp(c,0.,1.),vec3(1./2.2));}
vec3 son(vec3 c,vec2 f){float g=h1(f+fract(zz)*61.)-.5;return c+g*.018;}`;
const FS=`in vec3 w;in vec2 u,s;flat in vec3 N;flat in int m;out vec4 o;
uniform sampler2D tr,ta,me,ay,is;uniform float T,KA[9];uniform float XS[8];
${ORT}
const float W=${'@W'},A=${'@ARA'},HS=${'@HS'},ZA=${'@ZA'},TV=${'@TV'},Y0=${'@Y0'},ZT=${'@ZT'},YT=${'@YT'},ZM=${'@ZM'},yb=${'@y0'},HM=${'@HM'},HB=${'@HB'},CW=${'@CW'},ZC=${'@ZC'},D=${'@D'};
/* güneşin önünde duran bir kutu: 1 = tam gölge */
float kutu(vec3 p,vec3 a,vec3 b,float y){vec3 iv=1./(G+step(abs(G),vec3(1e-4))*1e-4),x=(a-p)*iv,z=(b-p)*iv,mi=min(x,z),ma=max(x,z);float n=max(max(mi.x,mi.y),max(mi.z,0.)),f=min(ma.x,min(ma.y,ma.z));float r=max(n,.02)*.0075;return smoothstep(-r,r*3.,f-n)*step(0.,f);}
/* eşit aralıklı sütun sırası, z yönünde kalınlığı olan */
float sira(vec3 p,vec3 g,float z0,float z1,float y0,float y1,float ust,float ar,float en,float kay,float x0,float x1){float za=g.z>0.?max(p.z,z0):min(p.z,z1),zb=g.z>0.?z1:z0;if(abs(g.z)<1e-3||(zb-za)*g.z<=.002)return 0.;
 float ta1=(za-p.z)/g.z,tb=(zb-p.z)/g.z,r=max(ta1,.05)*.0062+.004;float xa=p.x+g.x*ta1,xb=p.x+g.x*tb,xm=(xa+xb)*.5,hw=en*.5+abs(xb-xa)*.5;if(xm<x0-hw||xm>x1+hw)return 0.;
 float ya=p.y+g.y*ta1,yc=p.y+g.y*tb;float k=0.;float l=mod(xm-kay,ar)-ar*.5;for(int i=-1;i<2;i++)k+=smoothstep(hw+r,hw-r,abs(l+float(i)*ar));k=min(k,1.)*smoothstep(y1+r,y1-r,ya)*smoothstep(y0-r,y0+r,yc);
 float b=smoothstep(y1-r,y1+r,yc)*smoothstep(ust+r,ust-r,ya);return max(k,b);}
float golge(vec3 p){float k=0.;
 if(p.z<118.){k=max(k,sira(p,G,-W,0.,-.1,HS,TV+1.3,A,W,0.,-60.,60.));k=max(k,sira(p,G,ZA,ZA+W,-.1,HS,TV+1.3,A,W,0.,-60.,60.));k=max(k,kutu(p,vec3(-60,TV+.17,ZA-.5),vec3(60,TV+1.35,.55),1.));
  /* yandaki revaklar */vec3 q=vec3(p.z,p.y,p.x),h=vec3(G.z,G.y,G.x);if(G.x>0.)k=max(k,max(sira(q,h,42.,43.1,Y0,HS,TV+1.3,A,W,0.,2.,104.),kutu(p,vec3(41.6,TV,2),vec3(49,TV+1.35,106),1.)));else k=max(k,max(sira(q,h,-43.1,-42.,Y0,HS,TV+1.3,A,W,0.,2.,104.),kutu(p,vec3(-49,TV,2),vec3(-41.6,TV+1.35,106),1.)));}
 float us=yb+HM+4.;
 if(p.z<ZM&&G.z>0.)k=max(k,kutu(p,vec3(-HB,YT-6.,ZM),vec3(HB,us,ZM+D),1.));
 else if(p.z>ZT+1.){k=max(k,kutu(p,vec3(-HB,yb+HM,ZM),vec3(HB,us,ZM+D),1.));if(G.z<0.){float t=(ZM-p.z)/G.z;if(t>0.){float ta1=max((ZM+CW-p.z)/G.z,0.),r=t*.0062+.01,xa=p.x+G.x*ta1,xb=p.x+G.x*t,xm=(xa+xb)*.5,hw=CW*.5+abs(xb-xa)*.5,c=0.;for(int i=0;i<8;i++)c+=smoothstep(hw+r,hw-r,abs(xm-XS[i]));c+=smoothstep(hw+.37+r,hw+.37-r,abs(abs(xm)-HB+1.1));k=max(k,min(c,1.)*step(p.y+G.y*ta1,yb+HM));}}
  vec3 q=vec3(p.z,p.y,p.x),h=vec3(G.z,G.y,G.x);float ar=(D-2.2)/13.;if(p.z>ZM+.05){if(G.x>0.)k=max(k,sira(q,h,HB-1.5,HB,YT,yb+HM,us,ar,1.45,ZM+.7+ar*.5,ZM,ZM+D));else k=max(k,sira(q,h,-HB,-HB+1.5,YT,yb+HM,us,ar,1.45,ZM+.7+ar*.5,ZM,ZM+D));k=max(k,max(kutu(p,vec3(4.9,yb,ZC),vec3(15.6,us,ZM+D-7.),1.),kutu(p,vec3(-15.6,yb,ZC),vec3(-4.9,us,ZM+D-7.),1.)));}}
 return clamp(k,0.,1.);}
float kn(int k,vec2 q){vec2 h=vec2(float(k%4),float(k/4));return texture(is,(h+q)*vec2(.25,1./3.)).r;}
void main(){vec3 c;vec2 M=u;float par=0.,iss=0.;vec3 em=vec3(0);
 if(m==0||m==12||m==14||m==16){c=texture(tr,M/4.16).rgb;if(m==16){float y=w.y-HS;c=mix(c,vec3(.80,.66,.45),.35);float k=smoothstep(.0,.03,abs(y-.30))*smoothstep(.0,.03,abs(y-.42))*smoothstep(0.,.025,abs(y-.60));c*=mix(.55,1.,k)*mix(1.,.8,step(.60,y));}if(m==14)c=mix(c,vec3(.83,.76,.64),.62);if(m==12){/* dik taş örgü */c=texture(tr,vec2(w.y-yb,w.x*.8)/4.16+.13).rgb*1.02;}}
 else if(m==9){vec2 k=vec2(fract((abs(w.x)-22.3)/15.),clamp((YT-w.y)/(YT-Y0),0.,1.));c=mix(texture(tr,M/4.16).rgb,texture(ay,vec2(k.x*.70,.004+k.y*.300)).rgb*1.05,.85);}
 else if(m==3){vec2 k=vec2(fract(w.x/A),(w.z-ZA-W)/(-ZA-2.*W));c=texture(ta,k).rgb;}
 else if(m==2){vec2 k=(w.xz-vec2(0,4.2))/8.4;if(w.z<4.6||abs(w.x)>39.6||w.z>102.){c=texture(tr,w.zx/vec2(5.4,4.16)).rgb;c=mix(c,vec3(dot(c,vec3(.33)))*vec3(1.12,1.04,.92),.74)*1.10;}else{c=texture(me,k).rgb*1.06;}par=.5;}
 else if(m==1){vec2 k=w.xz/vec2(.72,1.3);k.y+=step(1.,mod(k.x,2.))*.5;vec2 f=fract(k);c=texture(tr,w.zx/3.1).rgb;c=mix(c,vec3(dot(c,vec3(.33))),.86)*mix(.50,.60,h1(floor(k)));float d=min(min(f.x,1.-f.x)*.72,min(f.y,1.-f.y)*1.3);c*=mix(.62,1.,smoothstep(.002,.012,d));if(abs(w.z+.55)<.62||abs(w.z-ZA-.55)<.62)c=texture(tr,w.xz/4.16).rgb*.86;par=.8;}
 else if(m==5||m==13){c=texture(tr,(N.y<.5?M:w.xz)/vec2(4.16,3.)).rgb;c=mix(c,vec3(dot(c,vec3(.33)))*vec3(1.10,1.03,.92),.78)*(m==5?1.18:1.05);if(m==13&&N.y>.5&&w.z<ZT)c*=1.05;}
 else if(m==6){c=texture(tr,M/4.16).rgb*vec3(.80,.72,.66);if(N.z<-.5){vec2 k=vec2((abs(w.x)-4.9)/10.7,1.-(w.y-yb)/(HM+1.));if(w.x<0.)k.x=1.-k.x;float y=texture(ay,vec2(.002+k.x*.496,.402+k.y*.596)).r;y*=smoothstep(0.,.02,k.y);c=mix(c,vec3(.93,.72,.30),y*.8);iss=y;}}
 else if(m==15){vec2 k=vec2(fract(w.x/2.72),clamp(1.-fract((M.y)/.42),0.,1.));c=texture(ay,vec2(.002+k.x*.496,.334+(1.-clamp(s.y*0.+(w.y-(yb+HM+3.4))/.42,0.,1.))*.058)).rgb*1.05;}
 else if(m==17){vec2 k=vec2(abs(w.z-(ZA*.5)),w.y);c=texture(tr,M/4.16).rgb*.95;if(k.x<.95&&k.y<3.3){float ic=step(k.x,.82)*step(k.y,3.16);c=mix(vec3(.62,.50,.34),vec3(.05,.045,.04),ic);if(k.x<.55&&k.y>.0&&k.y<2.7)em=(AR*1.1+LR*.12)*step(.02,k.y);}}
 else if(m==7){vec2 k=vec2((w.x+5.)/10.,1.-(w.y-yb)/(HM+1.));float ic=step(.22,k.x)*step(k.x,.78)*step(.18,k.y);vec2 q=vec2((k.x-.22)/.56,(k.y-.18)/.82);float y=texture(ay,vec2(.510+q.x*.288,.402+q.y*.596)).r*ic;c=vec3(.10,.08,.06);em=y*(AR*.50+LR*.40);}
 else c=vec3(.13,.11,.10);
 if(m!=3&&m!=2)c=mix(c,vec3(dot(c,vec3(.36,.52,.12))),.26);else if(m==2)c=mix(c,vec3(dot(c,vec3(.33)))*vec3(1.06,1.01,.93),.38);
 c=pow(c,vec3(2.2));
 vec3 S=GR*max(dot(N,G),0.);if(S.r>1e-4){S*=1.-golge(w+N*.02);if(m==8)S*=.6;}
 float e0=kn(0,s);e0*=e0;float ed=0.;for(int i=0;i<9;i++)if(KA[i]>0.){float v=kn(i+1,s);ed+=v*v*KA[i];}ed*=${'@SM'};
 float el=kn(10,s);el*=el*${'@LM'};if(m==8){e0=.5;ed=.1;el=.05;}
 vec3 I=S+AR*e0+GR*vec3(1.,.90,.74)*ed*1.15+LR*el;
 vec3 r=c*I+em;
 if(m==6)r+=vec3(1.,.72,.26)*iss*(LR*.10+GR*.02);
 vec3 v=normalize(w-C);
 if(par>0.&&N.y>.5){vec3 q=reflect(v,N);float f=pow(1.-max(-dot(v,N),0.),5.);vec3 g=pow(goge(vec3(q.x,abs(q.y)+.03,q.z)),vec3(2.2));r+=g*f*par*.28*(m==1?e0*2.2:1.);
  if(LR.r>.01){float t=(ZC-w.z)/max(q.z,1e-3);vec2 a=vec2(abs(w.x+q.x*t),w.y+abs(q.y)*t-yb);if(q.z>0.)r+=LR*(.012+f*.8)*par*smoothstep(26.,2.,a.x)*smoothstep(-6.,7.,a.y)*smoothstep(30.,4.,a.y);}
  vec3 hh=normalize(G-v);r+=S*pow(max(dot(hh,N),0.),90.)*f*2.2*par;}
 vec3 z=ton(r);
 /* uzakta hafif pus */float d=length(w-C);vec3 g=goge(normalize(vec3(v.x,.035,v.z)));z=mix(z,g,(1.-exp(-d*.00085))*.55);
 o=vec4(son(z,gl_FragCoord.xy),1.);}`;
const VG=`out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=q*2.-1.;gl_Position=vec4(v,.99999,1.);}`;
const FG=`in vec2 v;out vec4 o;uniform vec4 pr;uniform vec2 dn;${ORT}
void main(){vec3 d=vec3(v.x*pr.x,(v.y+pr.w)*pr.y,1.);d=normalize(vec3(d.x*dn.x+d.z*dn.y,d.y,d.z*dn.x-d.x*dn.y));vec3 c=goge(d);c=pow(c,vec3(.98,1.,1.02));o=vec4(son(c,gl_FragCoord.xy),1.);}`;
const lerp=(a,b,t)=>a+(b-a)*t,kis=t=>t<0?0:t>1?1:t,yu=(a,b,x)=>{x=kis((x-a)/(b-a));return x*x*(3-2*x)};
/* saatler ve ışık: [saat, güneş rengi, gök rengi, lamba, poz] */
const IS=[[6.6,[0,0,0],[.030,.040,.062],1,3.2],[7.2,[0,0,0],[.10,.115,.150],.55,2.9],[7.5,[.12,.06,.025],[.17,.175,.20],.1,2.5],[7.85,[1.05,.56,.27],[.21,.22,.26],0,2.5],[8.75,[2.2,1.52,.95],[.27,.32,.41],0,2.0],[10.5,[3.0,2.52,1.95],[.31,.39,.52],0,1.5],[12.5,[3.2,2.78,2.25],[.33,.42,.57],0,.98],[14.6,[3.0,2.46,1.83],[.31,.38,.49],0,.92],[16,[2.6,1.80,1.06],[.27,.31,.39],0,1.08],[16.9,[1.9,.98,.40],[.22,.24,.31],0,1.32],[17.35,[.95,.42,.17],[.17,.175,.235],.05,1.6],[17.62,[.0,.0,.0],[.125,.125,.18],.4,1.9],[18.1,[0,0,0],[.055,.060,.105],1,2.3],[19.2,[0,0,0],[.013,.017,.036],1,2.7]];
class S{constructor(c,V,GK){this.c=c;this.V=V;this.GK=GK;this.saat=8;this.g=null;const g=c.getContext('webgl2',{alpha:false,antialias:true,powerPreference:'high-performance'});if(!g)return;this.g=g;const O=V.o;
  const sf=v=>{const s=String(v);return/[.e]/.test(s)?s:s+'.'};this.FS=FS.replace(/@(\w+)/g,(_,k)=>k==='SM'||k==='LM'?sf(V[k]):sf(O[k]));
  c.addEventListener('webglcontextlost',e=>{e.preventDefault();this.hazir=0})}
 static gunes(h){const R=Math.PI/180,H=(h-12.54)*15*R,la=39.93*R,de=-17.1*R,y=Math.asin(Math.sin(la)*Math.sin(de)+Math.cos(la)*Math.cos(de)*Math.cos(H)),az=Math.atan2(Math.sin(H),Math.cos(H)*Math.sin(la)-Math.tan(de)*Math.cos(la))+Math.PI,r=az-52*R;return{y:y/R,az:az/R,d:[Math.sin(r)*Math.cos(y),Math.sin(y),Math.cos(r)*Math.cos(y)]}}
 async yukle(yol){const g=this.g,im=a=>new Promise((e,h)=>{const i=new Image;i.onload=()=>(i.decode?i.decode():Promise.resolve()).then(()=>e(i),()=>e(i));i.onerror=()=>h(new Error(a));i.src=yol+'d-'+a+'.webp'}),D=await Promise.all(['trav','tavan','meydan','ayrinti','isik','gok'].map(im));
  this.D=D.map((i,k)=>GL.doku(g,i,k<3?{mip:1,tekrar:1}:k===3?{mip:1}:{}));
  g.bindTexture(g.TEXTURE_2D,this.D[0]);const e=g.getExtension('EXT_texture_filter_anisotropic');if(e)for(const k of[0,1,2]){g.bindTexture(g.TEXTURE_2D,this.D[k]);g.texParameterf(g.TEXTURE_2D,e.TEXTURE_MAX_ANISOTROPY_EXT,8)}
  this.P=GL.prog(g,VS,this.FS);this.Q=GL.prog(g,VG,FG);
  const A=[],I=[],{V}=this,sx=V.S,sy=V.T;V.P.forEach((p0,ii)=>{const tek=ii>=V.REP[0]&&ii<V.REP[1];for(let t0=tek?-13:0;t0<(tek?6:1);t0++){const p=p0;if(tek&&t0>-1&&0)continue;const o=p.slice(0,3),u=p.slice(3,6),v=p.slice(6,9),n=p.slice(9,12),m=p[12],k=p.slice(13,15),[x,y,w,h]=p.slice(15);if(tek){o[0]+=t0*V.o.ARA;if(m===0){k[0]+=((t0*1.73+ii*.9)%4+4)%4;k[1]+=(((t0*5+ii*3)%8+8)%8)*.52}}const b=A.length/11,L=a=>Math.hypot(...a),lu=L(u),lv=L(v);
    for(const[s,t]of[[0,0],[1,0],[1,1],[0,1]])A.push(o[0]+u[0]*s+v[0]*t,o[1]+u[1]*s+v[1]*t,o[2]+u[2]*s+v[2]*t,...n,k[0]+lu*s,k[1]+lv*t,m,(x+.5+(w-1)*s)/sx,(y+.5+(h-1)*t)/sy);I.push(b,b+1,b+2,b,b+2,b+3)}});
  /* meşale çanakları */const O=V.o,pr=[[.42,0],[.36,.10],[.20,.30],[.24,.40],[.80,.72],[1.02,.98],[.98,1.02],[.0,.93]];for(const s of[-1,1])for(let q=0;q<4;q++){const X=s*(25+q*4.6),Z=O.ZT-3.3,Yy=O.YT+.28,b=A.length/11,n=14;pr.forEach(([r,y])=>{for(let i=0;i<=n;i++){const a=i/n*6.2832;A.push(X+Math.cos(a)*r,Yy+y,Z+Math.sin(a)*r,Math.cos(a)*.8,y>.98?.7:-.2,Math.sin(a)*.8,0,0,8,0,0)}});for(let j=0;j<pr.length-1;j++)for(let i=0;i<n;i++){const a=b+j*(n+1)+i;I.push(a,a+1,a+n+2,a,a+n+2,a+n+1)}}
  this.va=g.createVertexArray();g.bindVertexArray(this.va);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array(A),g.STATIC_DRAW);[[0,3,0],[1,3,12],[2,3,24],[3,2,36]].forEach(([i,n,o])=>{g.enableVertexAttribArray(i);g.vertexAttribPointer(i,n,g.FLOAT,false,44,o)});
  g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint16Array(I),g.STATIC_DRAW);this.n=I.length;this.bos=g.createVertexArray();this.hazir=1}
 isik(h){let i=0;while(i<IS.length-2&&IS[i+1][0]<h)i++;const a=IS[i],b=IS[i+1],t=kis((h-a[0])/(b[0]-a[0])),m=(x,y)=>x.map((v,k)=>lerp(v,y[k],t));return{G:m(a[1],b[1]),A:m(a[2],b[2]),L:lerp(a[3],b[3],t),E:lerp(a[4],b[4],t)}}
 /* bakış: sabah revaktan mozoleye bakılır, öğlen revak boyunca yürünür, ikindide meydana çıkılır */
 bakis(h){const d=yu(8.6,11.6,h)-yu(13.9,15.6,h),v=yu(15.0,18.3,h),o=yu(9,11.5,h),y=yu(11,14.4,h);return{x:-5.8*y*(1-yu(15.55,17.0,h)),y:1.62-v*.55,z:-6.05+o*2.95+v*36,a:-1.42*d,t:lerp(lerp(.70,.80,d),.44,yu(15.2,18.3,h)),k:lerp(lerp(.30,.10,d),.12,yu(14.6,18,h))}}
 ciz(z=0){if(!this.hazir)return;const g=this.g,c=this.c,h=this.saat,O=this.V.o,q=S.gunes(h),L=this.isik(h),B=this.b=this.bakis(h),en=c.width/c.height;
  /* dar ekranda yatay açı korunur */const ty=Math.max(B.t,B.t*.532/en),tx=ty*en,k=B.k,n=.15,f=900;
  const ca=Math.cos(B.a),sa=Math.sin(B.a),zz=(f+n)/(f-n),dr=B.x*ca-B.z*sa,df=B.x*sa+B.z*ca;
  const V=new Float32Array([ca/tx,-k*sa,zz*sa,sa, 0,1/ty,0,0, -sa/tx,-k*ca,zz*ca,ca, -dr/tx,-B.y/ty+k*df,-df*zz-2*f*n/(f-n),-df]);
  const gk=this.GK;let i=0;while(i<gk.length-2&&gk[i+1][0]<h)i++;const gt=kis((h-gk[i][0])/(gk[i+1][0]-gk[i][0]));
  const K=new Float32Array(9),SA=this.V.SA;if(h<=SA[0])K[0]=1;else if(h>=SA[8])K[8]=1;else{let j=0;while(SA[j+1]<h)j++;const t=(h-SA[j])/(SA[j+1]-SA[j]);K[j]=1-t;K[j+1]=t}
  g.viewport(0,0,c.width,c.height);g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL);g.disable(g.BLEND);g.disable(g.CULL_FACE);g.clear(g.DEPTH_BUFFER_BIT);
  const ort=(P,u)=>{g.uniform3f(u.G,...q.d);g.uniform3f(u.GR,...L.G);g.uniform3f(u.AR,...L.A);g.uniform3f(u.LR,1.0*L.L*this.lam,.62*L.L*this.lam,.29*L.L*this.lam);g.uniform3f(u.C,B.x,B.y,B.z);g.uniform1f(u.ex,L.E);g.uniform1f(u.sk,L.L);g.uniform1f(u.yild,yu(18.2,18.9,h));g.uniform1f(u.zz,z);g.uniform4f(u.gk,i,i+1,gt,0);g.activeTexture(g.TEXTURE5);g.bindTexture(g.TEXTURE_2D,this.D[5]);g.uniform1i(u.gok,5)};
  g.useProgram(this.P.p);const u=this.P.u;ort(this.P,u);g.uniformMatrix4fv(u.V,false,V);[u.tr,u.ta,u.me,u.ay,u.is].forEach((l,j)=>{g.activeTexture(g.TEXTURE0+j);g.bindTexture(g.TEXTURE_2D,this.D[j]);g.uniform1i(l,j)});const kl=u.KA||g.getUniformLocation(this.P.p,'KA'),xl=u.XS||g.getUniformLocation(this.P.p,'XS');g.uniform1fv(kl,K);g.uniform1fv(xl,new Float32Array(O.XS));
  g.bindVertexArray(this.va);g.drawElements(g.TRIANGLES,this.n,g.UNSIGNED_SHORT,0);
  g.useProgram(this.Q.p);ort(this.Q,this.Q.u);g.uniform4f(this.Q.u.pr,tx,ty,0,k);g.uniform2f(this.Q.u.dn,ca,sa);g.bindVertexArray(this.bos);g.drawArrays(g.TRIANGLES,0,3)}
}
S.prototype.lam=.55;S.IS=IS;return S})();
