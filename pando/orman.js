/* orman.js: gerçek Pando fotoğrafı üstünde kök ağı. Dokunulan gövdeden ışık toprağa iner, köklerden bütün gövdelere yayılır */
'use strict';
const OW=1080,OH=2820,OGY=1764; // sahne resminin boyu; ağaçların kapladığı yükseklik
/* gövdeler: kalınlık, sonra tabandan yukarı x,y noktaları */
const OG=[[14,21,1552,21,1494,15,1462],[33,41,1554,64,1304,86,1064,95,928],[30,80,1558,76,1428,81,1188,94,924],[16,112,1561,112,1503,113,1447],[24,126,1562,145,1376,193,1200,214,1104],[22,154,1563,170,1385,191,1265],[10,199,1565,231,1283,261,1011,268,851],[14,242,1594,241,1328,263,952],[16,257,1597,262,1523,272,1435],[24,296,1604,304,1450,323,1210],[32,327,1602,329,1480,331,1375],[26,341,1600,338,1398,344,1262],[10,362,1600,368,1446,379,1326],[12,405,1603,406,1545,410,1489],[28,425,1604,444,1386,474,1178,480,1066],[24,449,1621,459,1403,474,1195,481,1067],[24,464,1625,482,1455,517,1191],[34,509,1632,526,1430,563,1238,570,1142],[17,539,1632,550,1478,579,1262],[12,569,1632,566,1430,570,1142],[8,588,1632,596,1406,585,1270],[14,605,1632,613,1454,621,1334],[11,631,1634,631,1576,636,1512],[14,656,1637,653,1507,652,1419],[9,673,1642,686,1440,723,1248,741,1144],[10,685,1646,697,1540,711,1460],[14,725,1662,729,1556,731,1484],[10,742,1668,750,1394,771,1218],[11,756,1673,757,1519,761,1279],[32,787,1677,787,1475,801,1283,828,1163],[9,804,1683,799,1465,827,1161],[28,848,1695,841,1560,838,1450,844,1290],[20,863,1690,864,1536,873,1424],[10,876,1686,878,1532,875,1420],[9,983,1712,983,1606,979,1534],[14,1012,1725,1012,1619,1020,1483],[30,1039,1738,1039,1512,1036,1240]];
const OT=[[-300,1500],[-78,1530],[38,1555],[84,1559],[195,1563],[239,1594],[293,1604],[427,1604],[451,1624],[505,1632],[610,1632],[664,1639],[754,1673],[783,1676],[843,1697],[919,1697],[984,1712],[1042,1740],[1164,1757],[1400,1800]];
const oTab=x=>{for(let i=1;i<OT.length;i++)if(x<=OT[i][0]){const[a,b]=OT[i-1],[c,d]=OT[i];return b+(d-b)*(x-a)/(c-a)}return 1800};
/* gövdenin y yüksekliğindeki yeri */
const oX=(g,y)=>{for(let i=3;i<g.length;i+=2)if(y>=g[i+1]||i+2>=g.length){const a=g[i-2],b=g[i-1],c=g[i],d=g[i+1];return a+(c-a)*Math.max(-.4,Math.min(1.7,(y-b)/(d-b||1)))}return g[1]};
/* kök ağı: yüzeye yakın uzanan uzun yan kökler, onlardan ayrılan dallar. Yerleşim temsilî */
const kokAgi=()=>{let sd=20241;const R=()=>{sd=sd+0x6D2B79F5|0;let t=Math.imul(sd^sd>>>15,1|sd);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 const X=[],Y=[],W=[],S=[],D=[],yol=[];// noktalar, kalınlık, ölçek, komşular; yol: kök başına nokta sırası
 const ol=(x,y)=>{const b=oTab(x);return .34+1.02*Math.max(0,Math.min(1,(y-b)/(OH-b)))};
 const bag=(a,b,m)=>{D[a].push(b,m);D[b].push(a,m)};
 const kok=(x,y,th0,n,w0,der,bas,hedef)=>{let th=th0,gz=0,on=bas;const L=[];if(bas>=0)L.push(bas);
  for(let i=0;i<n;i++){const s=ol(x,y),st=13*s;gz=gz*.78+(R()-.5)*.62;th+=(th0-th)*.07+gz*.30;const tb=oTab(x);
   if(hedef!==undefined){const hy=tb+hedef*(OH-tb)+Math.sin(x*.011+hedef*20)*34*s;th=Math.max(-.9,Math.min(.9,(hy-y)*.012/s+gz*.9))}
   else{if(y<tb+7)th=Math.abs(th)||.3;if(y>OH-30)th=-Math.abs(th)}
   x+=Math.cos(th)*st;y+=Math.sin(th)*st*(.46+.42*s);if(x<-90||x>OW+90)break;
   const k=X.length,t=i/n;X.push(x);Y.push(Math.max(y,tb+3));S.push(s);W.push(Math.max(.55,w0*(hedef!==undefined?1:Math.pow(1-t,.75)*.92+.08))*(s/.34)**.72);D.push([]);if(on>=0)bag(on,k,1);on=k;L.push(k);
   if(der<3&&i>2&&i<n-3&&R()<(der===0?.085:der===1?.075:.04)*(s<.5?.62:1)){const y1=R()<.5?-1:1;kok(x,y,th+y1*(.45+R()*.75),Math.round((hedef!==undefined?16+R()*30:n*.55*(1-t)+5)*(der>1?.6:1)),W[k]/(s/.34)**.72*(.42+R()*.25),der+1,k)}}
  if(L.length>2)yol.push(L)};
 [.055,.15,.27,.41,.58,.77,.95].forEach((h,i)=>kok(-86,oTab(-86)+h*(OH-oTab(-86)),0,400,3.0+(i*7%4)*.8,0,-1,h));
 const T=OG.map(g=>{const x=g[1],y=oTab(x)+2,k=X.length,n=g[0]>22?3:g[0]>12?2:1;X.push(x);Y.push(y);S.push(.34);W.push(g[0]*.17+1);D.push([]);for(let j=0;j<n;j++){const a=Math.PI*(.07+.86*((j+.5)/n+(R()-.5)*.24/n*2));kok(x,y,a,Math.round(26+R()*34+g[0]),Math.min(5.2,1.7+g[0]*.10),0,k)}return k});
 /* birbirine değen kökler kaynaşır */
 const H=new Map,C=16;for(let i=0;i<X.length;i++){const a=X[i]/C|0,b=Y[i]/C|0;for(let p=-1;p<2;p++)for(let q=-1;q<2;q++){const l=H.get((a+p)*4096+b+q);if(l)for(const j of l){if(Math.abs(i-j)<4)continue;const d=Math.hypot(X[i]-X[j],(Y[i]-Y[j])*1.4);if(d<9*S[i]+3)bag(i,j,.8)}}const k=a*4096+b;H.has(k)?H.get(k).push(i):H.set(k,[i])}
 return{X:Float32Array.from(X),Y:Float32Array.from(Y),W,S,D,yol,T}};
/* en kısa yol: ışığın her noktaya varış sırası */
const oYol=(A,b)=>{const n=A.X.length,d=new Float64Array(n).fill(1e9),h=[[0,b]];d[b]=0;const it=v=>{let i=h.length;h.push(v);while(i){const p=i-1>>1;if(h[p][0]<=v[0])break;h[i]=h[p];i=p}h[i]=v},al=()=>{const u=h[0],v=h.pop();if(h.length){let i=0;for(;;){let c=2*i+1;if(c>=h.length)break;if(c+1<h.length&&h[c+1][0]<h[c][0])c++;if(h[c][0]>=v[0])break;h[i]=h[c];i=c}h[i]=v}return u};
 while(h.length){const[e,u]=al();if(e>d[u])continue;const k=A.D[u];for(let i=0;i<k.length;i+=2){const v=k[i],w=e+k[i+1];if(w<d[v]){d[v]=w;it([w,v])}}}return d};
const OKV=`layout(location=0)in vec4 p;layout(location=1)in vec2 n;layout(location=2)in float a;uniform vec4 km;out vec3 q;out float va;
void main(){float g=p.w*1.0+2.2;vec2 s=(p.xy+n*p.z*g-vec2(km.z,km.w))*km.xy;q=vec3(p.z*g,p.w,p.x);va=a;gl_Position=vec4(s.x*2.-1.,1.-s.y*2.,0.,1.);}`;
/* kök: r ışık, g gövde gölgesi, b kaplama */
const OKF=`in vec3 q;in float va;out vec4 o;uniform float t,ts,T,es,px;
void main(){float u=q.x/q.y,k=smoothstep(q.y+px,q.y-px,abs(q.x));if(k<=0.)discard;float z=sqrt(max(0.,1.-u*u)),d=t-va,L=step(0.,d);
 float e=L*(.30+1.15*exp(-d*2.4)+.9*exp(-d*d*70.));e+=L*.26*pow(.5+.5*sin(va*7.-T*2.6+q.z*.004),6.);
 if(ts<900.){float f=t-ts;e+=step(0.,f)*(1.1*exp(-f*1.5));}e=max(e,es*.42);
 o=vec4(min(1.,e*.55*(.35+.65*z)),(.25+.75*z)*(.8+.2*sin(q.x*3.+q.z*.35)),1.,1.)*k;}`;
const OBF=`in vec2 v;out vec4 o;uniform sampler2D f,m,a,k;uniform vec2 en,dk;uniform float sc,cam,t,tb,ts,T,q,du,ac,es,hz,gd;
float h1(vec2 s){s=fract(s*vec2(123.34,456.21));s+=dot(s,s+45.32);return fract(s.x*s.y);}
float gu(vec2 s){vec2 i=floor(s),g=fract(s);g=g*g*(3.-2.*g);return mix(mix(h1(i),h1(i+vec2(1,0)),g.x),mix(h1(i+vec2(0,1)),h1(i+1.),g.x),g.y);}
const vec2 S=vec2(${OW}.,${OH}.);
void main(){vec2 e=vec2(v.x,1.-v.y),P=vec2(e.x*en.x,e.y*en.y)/sc+vec2(0.,cam);vec4 M=texture(m,P/S);
 /* yapraklar: her biri kendi evresinde titrer */
 float yk=clamp((1600.-P.y)/1100.,0.,1.),y=M.r,n1=gu(P*.155),n2=gu(P*.13+31.),n3=gu(P*.021+7.);
 float sl=(sin(T*1.6+P.x*.010)+.6*sin(T*2.7+P.x*.021+P.y*.006))*q*(1.+2.6*yk);
 vec2 jt=vec2(sin(T*(13.+n3*5.)+n1*17.),cos(T*(11.+n3*4.)+n2*17.))*q*2.6;vec2 u=(P+y*jt+vec2(sl*(y+.35*M.g*yk),0.))/S;
 vec3 F=texture(f,u).rgb,b3=textureLod(f,P/S,3.2).rgb;
 float w1=sin(T*(5.6+n3*2.)+n1*26.+n2*9.),pr=pow(max(0.,w1),6.),gl=pow(max(0.,-w1),3.);
 /* ışığın varışı */
 vec2 ga=vec2(P.x/${OW}.,(P.y+(gu(P*.06)-.5)*26.)/${OGY}.);ga.x+=(gu(P*.05+5.)-.5)*.018+(gu(P*.013+2.)-.5)*.075;float d=t-texture(a,ga).r,L=smoothstep(0.,.30,d),pk=L*exp(-max(0.,d-.08)*2.0),f2=ts<900.?step(ts,t)*exp(-(t-ts)*.85):0.;
 L=max(L,es);float lm=dot(F,vec3(.3,.59,.11));
 vec3 ge=mix(vec3(lm),F,.66)*vec3(.50,.565,.68);vec3 n=F;
 n=mix(F,mix(ge,F*1.04,L),du);
 n+=y*F*vec3(1.30,1.02,.55)*(pk*.62+f2*.50+du*L*.08)*(.55+.75*lm);
 n+=M.g*vec3(1.,.72,.26)*(pk*.95+f2*.34+du*L*.22)*(.30+.70*lm);
 n*=1.+y*q*(pr*(.55+f2*.6)-.34*gl)*smoothstep(.16,.36,lm);n+=y*vec3(1.,.90,.52)*pr*q*q*smoothstep(.40,.72,lm)*(.20+.55*f2);
 /* ışığın havaya taşan parıltısı */
 float b5=textureLod(m,P/S,4.).r+textureLod(m,P/S,3.).g*.6;n+=vec3(1.,.72,.22)*b5*(pk*.17+f2*.10)*(1.-.5*y);
 float gk=max(0.,1.-M.r-M.g-M.b);n=mix(n,F*mix(vec3(1.),mix(vec3(.60,.66,.74),vec3(1.03,.99,.90),L*.75),du)+vec3(1.,.74,.30)*b5*(pk*.16+f2*.10),gk);
 /* toprak: saydamlaşınca altındaki kökler görünür */
 if(M.b>.003){float s=.34+1.02*clamp((P.y-dk.y)/(${OH}.-dk.y),0.,1.);vec2 g=(P-dk)/vec2(s,s*.62);float uz=length(g)+(gu(P*.02)-.5)*90.,on=(t-tb)*1900.;
  float A=max(smoothstep(on,on-260.,uz)*ac,gd),hl=exp(-pow((uz-on)/70.,2.))*ac*exp(-max(0.,t-tb)*1.0)*step(tb,t);
  float lf=dot(F,vec3(.3,.59,.11)),lb=dot(b3,vec3(.3,.59,.11));vec2 kr=e+vec2((lf-lb)*.010,(lb-lf)*.008)*A;kr.y=1.-kr.y;
  vec4 K=texture(k,kr);float bl=textureLod(k,kr,2.2).r*.55+textureLod(k,kr,3.6).r*.85+textureLod(k,kr,5.0).r*1.1;
  float dr=clamp((P.y-dk.y)/900.,0.,1.);
  vec3 tp=mix(vec3(.235,.150,.092),vec3(.135,.085,.056),dr)*(.66+.62*gu(P*.035)*(.6+.8*gu(P*.17)))+b3*.10;
  vec3 kk=mix(vec3(.20,.125,.075),vec3(.62,.45,.29),K.g)*(.42+bl*1.3);tp=mix(tp,kk,K.b*.94);
  float E=K.r/max(K.b,.35)*K.b;tp+=vec3(1.,.70,.12)*E*1.05+vec3(1.,.90,.44)*E*E*1.35+vec3(1.,.95,.80)*pow(E,5.)*2.2;
  tp+=vec3(1.,.66,.14)*bl*.44+vec3(1.,.82,.32)*bl*bl*.16;
  float dp=smoothstep(en.y-26.,en.y-84.,e.y*en.y);tp*=.42+.58*dp;tp+=(F-b3)*(.30+bl*.55)*dp;tp+=vec3(1.,.78,.36)*hl*(.22+.8*lf);
  vec3 us=mix(F,mix(vec3(lf),F,.55)*vec3(.42,.46,.55),du)+F*vec3(1.4,.95,.4)*bl*.55*(1.-A);
  n=mix(n,mix(us,tp,A*.965),M.b);n*=1.-(1.-dp)*.30*M.b;}
 /* üstte sabah aydınlığı: yazı burada durur */
 float hh=hz*(1.-.20*du),z=smoothstep(hh,hh*mix(.40,.62,du),e.y*en.y);n=mix(n,mix(vec3(.957,.960,.935),vec3(.85,.87,.885),du),z*.93);
 float mx=max(n.r,max(n.g,n.b));if(mx>.80)n=mix(n*(.80+.20*(1.-exp(-(mx-.80)/.20)))/mx,vec3(.80+.20*(1.-exp(-(mx-.80)/.20))),clamp((mx-1.15)*.35,0.,.55));
 o=vec4(n+(h1(e*913.+T)-.5)*.008,1.);}`;
class Orman{
 constructor(c){this.c=c;this.t=1e3;this.ts=1e3;this.tb=0;this.q=.2;this.du=0;this.ac=0;this.es=0;this.gd=0;this.cam=100;this.hz=170;this.yz=170;this.o=1;this.sec=-1;this.T=0}
 async kur(){if(this.hzr)return this.iyi;this.hzr=1;if(!this.dn){this.dn=1;this.c.addEventListener('webglcontextlost',e=>e.preventDefault());this.c.addEventListener('webglcontextrestored',()=>{this.hzr=0;this.t=this.ts=1e3;this.ac=this.gd=this.es=this.du=0;this.kur().then(()=>{this.boyut(this,this.oz);this.ilerle(0);this.ciz()})})}const[f,m]=await Promise.all([GL.yuk('pando/sahne.webp'),GL.yuk('pando/maske.webp')]);this.f=f;this.A=kokAgi();const g=this.g=GL.ac(this.c,{alpha:false});if(!g){this.x=this.c.getContext('2d');return this.iyi=0}
  this.pk=GL.prog(g,OKV,OKF);this.pb=GL.prog(g,GL.tam,OBF);this.df=GL.doku(g,f,{mip:1});this.dm=GL.doku(g,m,{mip:1});
  this.da=g.createTexture();g.bindTexture(g.TEXTURE_2D,this.da);for(const[k,v]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,k,v);
  this.GW=90;this.GH=147;this.kok();this.varis(null);this.va0=g.createVertexArray();this.fb=g.createFramebuffer();this.dk=g.createTexture();return this.iyi=1}
 /* kökleri üçgen şeride çevir */
 kok(){const g=this.g,A=this.A,V=[],N=[],I=[];this.vi=[];for(const L of A.yol){const b=V.length/4;L.forEach((k,i)=>{const p=L[Math.max(0,i-1)],r=L[Math.min(L.length-1,i+1)];let x=A.X[r]-A.X[p],y=A.Y[r]-A.Y[p];const h=Math.hypot(x,y)||1;x/=h;y/=h;const w=i===0&&L.length>1?A.W[L[1]]:A.W[k];for(const s of[-1,1]){V.push(A.X[k],A.Y[k],s,w);N.push(-y,x);this.vi.push(k)}if(i){const q=b+i*2;I.push(q-2,q-1,q,q-1,q+1,q)}})}
  this.va=g.createVertexArray();g.bindVertexArray(this.va);const bf=(l,n,d,u)=>{const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,d,u);g.enableVertexAttribArray(l);g.vertexAttribPointer(l,n,g.FLOAT,false,0,0);return b};
  bf(0,4,new Float32Array(V),g.STATIC_DRAW);bf(1,2,new Float32Array(N),g.STATIC_DRAW);this.ba=bf(2,1,new Float32Array(this.vi.length).fill(1e3),g.DYNAMIC_DRAW);const e=g.createBuffer();g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,e);g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint32Array(I),g.STATIC_DRAW);this.ni=I.length;g.bindVertexArray(null)}
 /* dokunulan gövdeye göre varış süreleri */
 varis(s,yt){const g=this.g,A=this.A,{GW,GH}=this,G=new Float32Array(GW*GH).fill(1e3);
  if(s!==null){const d=oYol(A,A.T[s]),tb=this.tb=.10+Math.max(0,OG[s][2]-yt)/2300;let mx=0;for(const k of A.T)mx=Math.max(mx,d[k]);this.dk0=[A.X[A.T[s]],A.Y[A.T[s]]];const Z=this.Z=2.35,su=v=>tb+.12+Z*Math.pow(v/mx,.80);
   this.vt=A.T.map((k,i)=>i===s?tb:su(d[k]));if(g){const a=new Float32Array(this.vi.length);for(let i=0;i<a.length;i++)a[i]=su(d[this.vi[i]]);g.bindBuffer(g.ARRAY_BUFFER,this.ba);g.bufferSubData(g.ARRAY_BUFFER,0,a)}this.vk=Float32Array.from(d,su);
   for(let j=0;j<GH;j++){const y=(j+.5)*OGY/GH,XX=OG.map(g=>oX(g,y));for(let i=0;i<GW;i++){const x=(i+.5)*OW/GW;let en=1e3;for(let n=0;n<OG.length;n++){const by=OG[n][2],u=by-y;if(u<-60)continue;const w=OG[n][0]*.55+10+Math.max(0,Math.min(1,(u-260)/320))*(26+OG[n][0]*2.6),q=Math.abs(x-XX[n])/w;if(q>5)continue;
    const v=(n===s?(y>yt?(y-yt)/2300:(yt-y)/1250):this.vt[n]+Math.max(0,u)/1500)+q*q*.16+q*.06;if(v<en)en=v}G[j*GW+i]=en}}
   for(let r=0;r<2;r++){const H=G.slice();for(let j=1;j<GH-1;j++)for(let i=0;i<GW;i++){let t=0,w=0;for(let q=-1;q<2;q++)for(let k=-2;k<3;k++){const c=i+k;if(c>=0&&c<GW){t+=Math.min(9,H[(j+q)*GW+c]);w++}}G[j*GW+i]=t/w}}
   this.son=Math.max(...this.vt)}
  if(g){g.bindTexture(g.TEXTURE_2D,this.da);g.pixelStorei(g.UNPACK_ALIGNMENT,4);g.texImage2D(g.TEXTURE_2D,0,g.R16F,GW,GH,0,g.RED,g.FLOAT,G)}}
 boyut(m,e=1.75){this.W=m.W;this.H=m.H;const o=Math.min(devicePixelRatio||1,e);this.oz=o;this.c.width=Math.round(m.W*o);this.c.height=Math.round(m.H*o);this.sc=m.W/OW;const gv=m.H/this.sc;this.c0=Math.max(0,Math.min(210,OH-gv-300,574-(this.yz+14)/this.sc));this.c1=Math.min(OH-gv,this.c0+310);
  if(this.g){const g=this.g,w=this.kw=Math.round(this.c.width*.8),h=this.kh=Math.round(this.c.height*.8);g.bindTexture(g.TEXTURE_2D,this.dk);g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,w,h,0,g.RGBA,g.UNSIGNED_BYTE,null);for(const[k,v]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,k,v);g.bindFramebuffer(g.FRAMEBUFFER,this.fb);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,this.dk,0);g.bindFramebuffer(g.FRAMEBUFFER,null)}}
 /* ekrandaki noktaya en yakın gövde */
 bul(x,y){const X=x/this.sc,Y=y/this.sc+this.cam;let en=1e9,b=0;OG.forEach((g,i)=>{const u=Math.max(0,Math.abs(X-oX(g,Math.min(Y,g[2])))-g[0]*.5)+(g[0]<12?9:0);if(u<en){en=u;b=i}});return[b,Math.max(620,Math.min(Y,OG[b][2]-6))]}
 /* bir gövdeden başlat */
 basla(b,yt){const v=this.t<900;this.sec=b;this.varis(b,yt);this.gd=v?1:0;this.es=v?1:0;this.gd0=this.gd;this.t=0;this.ts=1e3;this.Ts=this.son+.62;this.ac=1}
 /* zaman çizgisi: karart, aşağı in, yayıl, birlikte parla */
 ilerle(dt){this.T+=dt;if(this.t>900){this.cam=this.c0;this.q=.2;return}const t=this.t+=dt,T=this.Ts,y=(a,b)=>{const v=Math.max(0,Math.min(1,(t-a)/(b-a)));return v*v*v*(v*(v*6-15)+10)};
  if(t>=T&&this.ts>900)this.ts=T;this.gd=this.gd0*(1-y(0,.4));this.es=this.gd0*(1-y(0,.45));
  this.du=y(0,.55)*(1-y(T-.02,T+.55));this.cam=this.c0+(this.c1-this.c0)*y(.12,1.35)*(1-y(T-1.0,T+.45));
  this.q=t<T?.2-.15*y(T-.7,T-.1):.2+.85*Math.exp(-(t-T)*.42)}
 /* az hareket isteyene: ışık yayılmış son hâl */
 son_(b,yt){this.basla(b,yt);this.t=this.Ts+2.4;this.ts=this.Ts;this.gd=this.es=this.du=0;this.q=0;this.cam=this.c0}
 get bitti(){return this.t>this.Ts}
 ciz(){const g=this.g;if(!g)return this.duz();if(g.isContextLost())return;const{W,H,sc}=this,u=this.pk.u;g.bindVertexArray(this.va);
  g.bindFramebuffer(g.FRAMEBUFFER,this.fb);g.viewport(0,0,this.kw,this.kh);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);
  if(this.ac>.01||this.gd>.01){g.useProgram(this.pk.p);g.enable(g.BLEND);g.blendEquation(g.MAX);g.blendFunc(g.ONE,g.ONE);g.uniform4f(u.km,sc/W,sc/H,0,this.cam);g.uniform1f(u.t,this.t);g.uniform1f(u.ts,this.ts);g.uniform1f(u.T,this.T);g.uniform1f(u.es,this.es);g.uniform1f(u.px,.8/(sc*this.oz*.8));g.drawElements(g.TRIANGLES,this.ni,g.UNSIGNED_INT,0);g.disable(g.BLEND)}
  g.bindFramebuffer(g.FRAMEBUFFER,null);g.bindTexture(g.TEXTURE_2D,this.dk);g.generateMipmap(g.TEXTURE_2D);
  const b=this.pb.u;g.useProgram(this.pb.p);g.bindVertexArray(this.va0);g.viewport(0,0,this.c.width,this.c.height);[this.df,this.dm,this.da,this.dk].forEach((d,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,d);g.uniform1i(b['fmak'[i]],i)});g.activeTexture(g.TEXTURE0);
  g.uniform2f(b.en,W,H);g.uniform2f(b.dk,...(this.dk0||[500,1630]));for(const k of['sc','cam','t','tb','ts','T','q','du','ac','es','hz','gd'])g.uniform1f(b[k],this[k]);g.drawArrays(g.TRIANGLES,0,3)}
 /* WebGL yoksa: fotoğraf ve parlayan kök çizgileri */
 duz(){const x=this.x,o=this.c.width/this.W,k=this.sc*o;if(!x||!this.f)return;x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-over';x.drawImage(this.f,0,this.cam,OW,this.H/this.sc,0,0,this.c.width,this.c.height);x.setTransform(k,0,0,k,0,-this.cam*k);
  const p=this.ac;if(p>.01){const y=t=>{x.beginPath();x.moveTo(-9,oTab(-9)+t);for(let i=0;i<=1100;i+=40)x.lineTo(i,oTab(i)+t);x.lineTo(1100,OH);x.lineTo(-9,OH);x.closePath()};for(const[t,a]of[[4,.45],[26,.72]]){y(t);x.fillStyle=`rgba(30,19,12,${a*p})`;x.fill()}x.save();y(0);x.clip();x.lineJoin='round';const A=this.A;for(const[w,r]of[[4.2,`rgba(255,150,30,${.13*p})`],[2,`rgba(255,190,70,${.5*p})`],[.8,`rgba(255,240,190,${.95*p})`]]){x.strokeStyle=r;for(const L of A.yol){x.beginPath();x.lineWidth=A.W[L[1]]*w;let on=0;for(const n of L){if(this.vk&&this.vk[n]>this.t){on=0;continue}x[on?'lineTo':'moveTo'](A.X[n],A.Y[n]);on=1}x.stroke()}}x.restore();
   x.globalCompositeOperation='lighter';x.lineCap='round';OG.forEach((G,j)=>{if(this.vt&&this.vt[j]>this.t)return;x.beginPath();x.lineWidth=G[0]*.8;x.strokeStyle=`rgba(255,180,50,${.30*p})`;for(let i=1;i<G.length;i+=2)x[i>1?'lineTo':'moveTo'](G[i],G[i+1]);x.stroke()});x.globalCompositeOperation='source-over'}
  x.setTransform(o,0,0,o,0,0);if(p>.01){const a=x.createLinearGradient(0,this.H-96,0,this.H-34);a.addColorStop(0,'rgba(26,17,11,0)');a.addColorStop(1,'rgba(26,17,11,.86)');x.fillStyle=a;x.fillRect(0,this.H-96,this.W,96)}const z=x.createLinearGradient(0,this.hz*.42,0,this.hz);z.addColorStop(0,'rgba(244,245,238,.93)');z.addColorStop(1,'rgba(244,245,238,0)');x.fillStyle=z;x.fillRect(0,0,this.W,this.hz)}
}
