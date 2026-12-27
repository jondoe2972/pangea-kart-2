'use strict';
/* O günü çevir: gerçek bir kıyı fotoğrafı, gerçek gökyüzü ve gerçek dalga fotoğrafı üstünde 66 milyon yıl önceki gün. Işık, su, cam boncuklar ve kül canlandırma */
const Gun=(()=>{
const FS=`in vec2 v;out vec4 o;uniform sampler2D tA,tM,tK,tW,tD,tE;uniform float asp,t,pr;
uniform vec4 cis;/* x,y,güç,iz */uniform vec4 ates;/* parlama, kubbe, kor, karanlık */uniform vec4 olay;/* sarsıntı, boncuk, dalga, su altı */uniform vec4 son;/* gece, ağaçsız, eğrelti, kül */
const float HZ=.506,FA=1.7051;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec2 h2(vec2 p){float n=h1(p);return vec2(n,h1(p+n*17.3+3.1));}
float gur(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float bul(vec2 p){return .52*gur(p)+.26*gur(p*2.03+7.3)+.14*gur(p*4.1+3.7)+.08*gur(p*8.3+1.9);}
/* gök: X sağa, Y yukarı, birim fotoğraf eni; ufuk Y=0, çarpma yönü X=0 */
vec3 gok(vec3 gun,vec2 q,float r0){float r=length(q*vec2(1.,1.12));float a=atan(q.y,q.x);
 float k=texture(tK,vec2(q.x*.42+.46+t*.0016,1.-q.y*.92-.03)).r;k=smoothstep(.30,.80,k);
 float bi=bul(vec2(a*2.6,r*3.4-t*.035)+k);float kar=ates.w;
 vec3 pas=mix(vec3(.055,.045,.047),vec3(.50,.385,.325),k*k*.82+.18*bi);pas*=1.-.50*smoothstep(.1,1.,q.y);
 pas=mix(pas,vec3(.62,.27,.12),.55*ates.z*exp(-q.y*4.2)*(.55+.45*bi));
 pas+=vec3(1.,.36,.10)*ates.z*exp(-q.y*9.)*exp(-q.x*q.x*2.2)*(.35+.5*bi);
 float R=kar*2.1;float c=smoothstep(R,R*.72-.02,r+(bi-.5)*.62*min(R,.9));c*=step(.001,kar);
 float kn=smoothstep(R*.62,R*.86,r+(bi-.5)*.5*min(R,.9))*c;
 vec3 g=mix(gun,pas,c);g+=vec3(.95,.62,.38)*kn*(1.-smoothstep(.35,.9,kar))*(.25+.55*k)*.7;
 /* ateş kubbesi */
 float D=ates.y;if(D>.001){vec2 kq=q/(D+.05);float n=bul(kq*3.1+vec2(3.,-t*.12))-.5;n+=.35*(bul(kq*8.+n*1.6-vec2(0.,t*.2))-.5);float d=r/D+n*.50;float ic=smoothstep(1.02,.62,d);vec3 al=mix(mix(vec3(.93,.42,.15),vec3(.46,.29,.22),smoothstep(.55,.98,d+n*.25)),vec3(1.,.93,.78),smoothstep(.74,.10,d-n*1.1));al=mix(al,vec3(.42,.20,.13),.75*smoothstep(.35,.75,bi)*kar*2.);g=mix(g,al,ic*(1.-smoothstep(.45,.75,kar)));g+=vec3(1.,.72,.42)*.32*exp(-r/(D*1.1+.02))*(1.-smoothstep(.4,.8,kar));}
 float F=ates.x;g=g*(1.+F*1.2)+vec3(1.,.965,.90)*F*(.42+1.6*exp(-r*2.1));
 g*=mix(vec3(1.),vec3(.62,.58,.64),son.x);g+=vec3(.85,.25,.07)*son.x*.60*exp(-q.y*9.)*(.35+.65*gur(vec2(q.x*5.,t*.35)))*(.4+.6*gur(vec2(q.x*2.3+4.,2.)));
 return g;}
/* göktaşı: ikinci güneş */
vec3 tas(vec2 q){if(cis.z<.001)return vec3(0.);vec2 d=q-cis.xy;float r=length(d);vec2 y=normalize(vec2(.42,.91));float b=dot(d,y),e=abs(dot(d,vec2(y.y,-y.x)));float iz=b>0.?exp(-e*e/(.00006+.0009*b))*exp(-b/(.10+.35*cis.w))*cis.w:0.;
 return cis.z*(vec3(1.,.97,.90)*(smoothstep(.030,.018,r)*2.+.0016/(r*r+.0012)+.05/(r+.09))+vec3(1.,.86,.66)*iz*1.1);}
/* kızgın cam boncuklar */
vec3 bon(vec2 p){vec3 s=vec3(0.);if(olay.y<.001)return s;for(int i=0;i<5;i++){float f=float(i);float sn=.16+.045*f,ol=(i==4?17.:82./(1.+f*.62));vec2 q=vec2(p.x+p.y*sn,p.y)*ol;float hz=(.50+.33*f)*ol;float kx=floor(q.x),h=h1(vec2(kx,f*7.+1.));float L=mix(5.,11.,h);float yy=(q.y-t*hz*(.8+.5*h))/L+h*37.;float ky=floor(yy);vec2 r=h2(vec2(kx,ky)+f*31.);if(r.x>olay.y*(i==4?.12:.80-.10*f))continue;
  float fx=fract(q.x)-.5-(r.y-.5)*.62,fy=fract(yy);float bas=smoothstep(.86,.835,fy),ku=pow(clamp((fy-.12)/.72,0.,1.),4.);float w=.060+.012*f;float g=exp(-fx*fx/(w*w*(.20+.80*ku)))*ku*bas;float pa=exp(-(fx*fx+pow((fy-.835)*L,2.)*.55)/(w*w*1.6));
  s+=(vec3(1.,.47,.17)*g*.95+vec3(1.,.90,.68)*pa*1.25)*(.30+.80*r.y)*(i==4?.75:.62+.12*f);}return s;}
/* kül ve is taneleri */
float kul(vec2 p){float s=0.;for(int i=0;i<3;i++){float f=float(i),ol=26./(1.+f*.9);vec2 q=p*ol+vec2(sin(t*.35+f*2.+p.y*3.)*.5+t*.12,-t*(.55+.35*f));vec2 c=floor(q),h=h2(c+f*19.);vec2 d=fract(q)-.5-(h-.5)*.55;d.x*=1.+.6*sin(t*1.3+h.x*20.);s+=step(.52,h.y)*smoothstep(.13,.03,length(d))*(.35+.65*h.x);}return s;}
void main(){vec2 sc=v;float sa=olay.x;sc+=sa*vec2(gur(vec2(t*13.,1.))-.5,gur(vec2(t*15.,8.))-.5)*vec2(.034,.022);sc.y+=sa*.010*sin(sc.x*9.+t*21.);
 vec2 p=asp>FA?vec2(1.-FA/asp*(1.-sc.x),sc.y):vec2(sc.x,HZ+(sc.y-HZ)*asp/FA);
 float sol=.34;vec2 q=vec2(p.x-sol,(HZ-p.y)*FA);vec3 m=texture(tM,p).rgb;float kar=ates.w,F=ates.x;vec3 c;
 float ag=m.r*(1.-son.y),su=1.-smoothstep(HZ-.0009,HZ+.0009,p.y);
 /* ışığın yöne bağlı rengi */
 vec3 isik=mix(vec3(1.),vec3(.40,.31,.265),kar);isik=mix(isik,vec3(.44,.40,.42),son.x);isik+=vec3(.55,.22,.08)*ates.z*.20;
 if(p.y<HZ){vec3 gun=texture(tA,p).rgb;if(son.y>0.&&m.r>.01)gun=mix(gun,vec3(.45,.62,.78),m.r);c=gok(gun,q,0.);c+=tas(q);
  /* uzaktaki dinozorlar */}
 else{float d=p.y-HZ,z=1./(d*FA+.010);vec2 W=vec2(q.x*z,z),V=vec2(q.x*5.2,4.2)*sqrt(z)*.80;float ak=mix(1.,2.6,max(kar,sa))*(1.+.8*son.x);
  float n1=gur(vec2(V.x*2.1+t*.22,V.y*4.4+t*.75)),n2=gur(vec2(V.x*5.3-t*.31+n1*.8,V.y*10.+t*1.15)),n3=gur(vec2(V.x*13.+t*.4,V.y*24.-t*1.7+n2));vec2 e=vec2(n1-.5+(n2-.5)*.6,n2-.5+(n3-.5)*.5);
  vec2 y=p+e*vec2(.0058,.0040)*ak*smoothstep(.0,.10,d)*(1.-m.g);y.y=max(y.y,HZ+.002);
  vec3 a=texture(tA,y).rgb,b=textureLod(tA,vec2(y.x,min(y.y,.94)),4.6).rgb;float kp=1.+(n2+n3-1.)*.26*(1.-m.g);
  vec3 deniz=mix(a,b*(.50+.5*n1)*kp,max(kar*.92,son.x));deniz*=isik*mix(vec3(1.),vec3(.86,.95,1.),kar);
  /* göğün sudaki yansıması */
  vec2 yq=vec2(q.x+(n2-.5)*.10*smoothstep(0.,.2,d),d*FA*1.05+.004+(n1+n2-1.)*(.045+.42*d));yq.y=abs(yq.y);vec3 yan=gok(textureLod(tA,vec2(p.x,HZ-yq.y/FA),2.).rgb,yq,1.);float fr=.05+.80*exp(-d*7.5);fr*=.55+.9*n2;
  deniz=mix(deniz,yan,clamp(fr*max(max(kar,F*.8),son.x*.8),0.,.93));
  /* parıltı yolu */
  float pi=mix(.34,smoothstep(.54,.88,n2*.52+n3*.48+.05),smoothstep(.006,.10,d));if(cis.z>0.){float gx=(q.x-cis.x)/(.035+.42*d);deniz+=vec3(1.,.95,.84)*cis.z*exp(-gx*gx)*pi*(1.25-d);}
  float gz=q.x/(.10+.9*d+ates.y*.8);deniz+=vec3(1.,.74,.46)*(min(1.,ates.y*4.)*(1.-kar)*.75+ates.z*.42)*exp(-gz*gz)*pi*exp(-d*2.2)*(1.-son.x*.8);deniz+=vec3(1.,.97,.9)*F*(.30+.9*pi*exp(-d*2.));
  /* boncuk düşen yerde halkalar */
  if(olay.y>.01){for(int i=0;i<2;i++){vec2 g=vec2(W.x*2.1+float(i)*3.7,log(z)*7.+float(i)*.5);vec2 id=floor(g);float tk=t*1.5+h1(id)*9.;vec2 h=h2(id+floor(tk));vec2 f=(fract(g)-.5-(h-.5)*.5)*vec2(1.,1.);float u=fract(tk),r=length(f);deniz+=vec3(1.,.70,.42)*step(h.x,olay.y*.75)*(smoothstep(.030,.0,abs(r-u*.24))*(1.-u)*(1.-u)*.30+smoothstep(.07,.0,r)*pow(1.-u,7.)*1.6)*(1.-m.g);}}
  vec3 kum=texture(tA,p).rgb;kum=mix(kum,textureLod(tA,p,1.).rgb*.92,kar)*isik*(1.+.45*F)+vec3(1.,.97,.9)*F*.34;kum=mix(kum,kum*vec3(.62,.60,.64)+vec3(.020,.018,.018),son.y);
  c=mix(deniz,kum,m.g*smoothstep(HZ,HZ+.004,p.y));}
 /* dinozorlar kumsalın ucunda */
 if(son.y<.5&&son.z<.5){vec2 g=(p-vec2(.300,.4852))/vec2(.250,.0268);g.x+=.002*sin(t*.5);if(g.x>0.&&g.x<1.&&g.y>0.&&g.y<1.){vec4 s=texture(tD,g);float yk=smoothstep(.5,.0,g.y);s.rgb=mix(s.rgb,vec3(.50,.64,.70)*s.a,.20);s.rgb*=mix(vec3(1.),isik*1.3,.9);s.rgb+=s.a*vec3(1.,.9,.75)*F*.22;c=c*(1.-s.a)+s.rgb;}
  else if(g.x>0.&&g.x<1.&&g.y>=1.&&g.y<1.8){float s=texture(tD,vec2(g.x+(gur(vec2(g.x*40.,p.y*900.+t*2.))-.5)*.03,2.-g.y)).a;c=mix(c,c*.55,s*.55*(1.8-g.y)/.8);}}
 if(ag>.004){vec2 y=p+vec2((gur(vec2(p.y*20.,t*.9))-.5)*.0018*smoothstep(HZ,.36,p.y)*(1.+7.*sa),0.);vec3 a=texture(tA,y).rgb;float l=dot(a,vec3(.3,.59,.11));a=mix(a,vec3(l)*vec3(1.1,.95,.8),kar*.55);a=a*isik*(1.-.22*kar)+vec3(1.,.95,.86)*F*(.20+l*.7);a+=vec3(1.,.45,.16)*ates.z*l*.22;c=mix(c,a,ag);}
 /* kara silueti yok; kumsal tek başına kalır */
 /* dev dalga */
 float da=olay.z;if(da>.001){float e=da*da*(3.-2.*da);float gen=mix(1.25,2.35,pow(e,1.4));/* görünen dalga eni (ekran enine göre) */float u=(sc.x-.60)/gen+.56+.018*sin(t*.23);float sy=mix(.52,1.18,e);float tep=mix(HZ+.034,.115,pow(e,1.75));/* sırtın ekrandaki yeri */
  float yy=(sc.y-tep)*asp/gen/ .5133/sy+.052;yy-=.012*sin(u*9.+t*.8)*e;vec2 w=vec2(u,yy);float a=0.;vec3 r=vec3(0.);if(yy>0.){vec2 z2=w;z2+=vec2(gur(vec2(u*16.+t*.5,yy*26.-t*1.3))-.5,gur(vec2(u*20.-t*.4,yy*22.-t*1.7))-.5)*.0085;z2.y=min(z2.y,.985);vec4 s=texture(tW,z2);r=s.a>0.?s.rgb/max(s.a,.02):s.rgb;a=s.a;}
  float al=mix(.30,1.5,e);a*=smoothstep(al,al*.45,yy);
  float l=dot(r,vec3(.3,.59,.11));r=mix(vec3(l),r,.62)*vec3(1.18,1.04,.94)*1.35+vec3(.012,.012,.012);r+=vec3(1.,.52,.24)*smoothstep(.16,.45,l)*(.30+.4*ates.z);r=mix(r,vec3(.30,.235,.20),(1.-e)*.62);r*=1.-.35*smoothstep(.1,.6,yy)*e;
  c*=1.-.55*e*a;c=mix(c,r,a);
  /* sırttan savrulan su tozu */
  float s=exp(-pow((yy-.045)/(.055),2.))*bul(vec2(u*20.-t*1.4,yy*24.+t*.5));c+=vec3(.55,.45,.40)*s*s*.95*e;}
 c+=bon(vec2(sc.x,sc.y*asp))*(1.-olay.w)*(1.-son.z);
 if(olay.w>.001){vec2 k=vec2(sc.x*2.,sc.y*asp*2.);vec2 e=vec2(bul(k*1.1+vec2(t*.35,-t*.9)),bul(k*1.2+vec2(5.-t*.4,t*.7)));vec3 s=vec3(0.);float ak=t*.9;for(int i=0;i<6;i++){float f=float(i)*.030;vec2 b=vec2(sc.x*.46+.27+(e.x-.5)*.10+f*.25,abs(fract((sc.y*asp*.30-ak*.32+f+(e.y-.5)*.12)*.5)*2.-1.)*.40+.36);s+=textureLod(tW,b,1.2).rgb;}s/=6.;float l=dot(s,vec3(.3,.59,.11));vec2 kp=vec2(sc.x*22.+(e.x-.5)*5.,sc.y*asp*22.-t*6.);vec2 kc=floor(kp),kh=h2(kc);float kb=step(.80,kh.x)*smoothstep(.06+.20*kh.y,.0,length(fract(kp)-.5-(kh-.5)*.4));s=mix(vec3(l),s,.7)*vec3(1.08,1.12,1.0)*(1.1+.8*e.x)+vec3(.045,.062,.062)*(.6+e.y)+vec3(.35,.38,.36)*kb*.35;s*=1.35-sc.y*.85;float kn=smoothstep(0.,1.,olay.w*1.7-(1.-sc.y)*.55-(e.x-.5)*.5);c=mix(c,s*(1.-.75*son.x),kn);}
 if(son.z>.001){vec2 u=asp>1.4996?vec2(.46+(sc.x-.5)*1.4996/asp,sc.y):vec2(sc.x,.5+(sc.y-.5)*asp/1.4996);float gir=1.+.10*(1.-son.z);u=(u-vec2(.42,.42))/gir+vec2(.42,.42);vec3 e=texture(tE,u).rgb;float l=dot(e,vec3(.3,.59,.11)),ye=smoothstep(.02,.16,min(e.r,e.g)-e.b);e=mix(vec3(l)*vec3(.98,.99,1.02),e*vec3(.98,1.06,.92),ye);e*=mix(.62+.55*ye,1.,smoothstep(.55,1.,son.z));e*=1.-.55*smoothstep(.24,.0,sc.y);float n=bul(vec2(sc.x*3.,sc.y*asp*3.-t*.05));c=mix(c,e,smoothstep(0.,1.,son.z*2.6-n*1.6-abs(sc.y-.42)*.35*(1.-son.z)));}
 if(son.w>.001){float k=kul(vec2(sc.x,sc.y*asp));c=mix(c,vec3(.62,.61,.60)*(1.-.62*son.x*(1.-son.z)),clamp(k,0.,1.)*.60*son.w);}
 c=mix(c,vec3(dot(c,vec3(.3,.59,.11))),clamp(.12*kar+F*.75,0.,1.));c=c/(1.+max(vec3(0.),c-.82)*.62);c+=(h1(v*913.+fract(t))-.5)*.018;o=vec4(clamp(c,0.,1.),1.);}`;
class S{
 constructor(c){this.c=c;const g=this.g=GL.ac(c,{alpha:false,preserveDrawingBuffer:true});if(!g)return;this.P=GL.prog(g,'out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}',FS);this.va=g.createVertexArray();this.T=[]}
 async yukle(){const g=this.g,I=await Promise.all(['a','m','k','w','d','e'].map(n=>GL.yuk('chicxulub/'+n+'.webp')));for(const[i,m]of I.entries()){this.T.push(GL.doku(g,m,{alfa:i===3||i===4,mip:i!==1}));await bekle(0)}this.hazir=1}
 ciz(K,t){const g=this.g,u=this.P.u,c=this.c;if(!g||!this.hazir||g.isContextLost())return;g.viewport(0,0,c.width,c.height);g.disable(g.BLEND);g.useProgram(this.P.p);g.bindVertexArray(this.va);['tA','tM','tK','tW','tD','tE'].forEach((a,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,this.T[i]);g.uniform1i(u[a],i)});
  g.uniform1f(u.asp,c.height/c.width);g.uniform1f(u.t,t);for(const k of['cis','ates','olay','son'])g.uniform4fv(u[k],K[k]);g.drawArrays(g.TRIANGLES,0,3)}
}
const y=(a,b,v)=>{v=kis((v-a)/(b-a));return v*v*(3-2*v)};
/* p: 0 sabah, 1 yıllar sonra */
S.kur=(p,sade)=>{const g=kis((p-.06)/.095),gi=Math.pow(g,2.2),F=y(.145,.185,p)*(1-y(.20,.275,p)),dal=y(.60,.735,p)*(p<.80?1:0),su=y(.715,.755,p)*(1-y(.795,.845,p)),gece=y(.77,.83,p);
 return{cis:[lerp(.36,.015,gi),lerp(.80,.0,gi),p>.055&&p<.17?y(.055,.085,p)*(.45+.75*g):0,y(.08,.14,p)],
  ates:[F*(sade?.45:.80),p<.14?0:.42*y(.150,.31,p)+.16*y(.30,.42,p),y(.25,.40,p)*(1-.55*y(.62,.74,p))*(1-gece),y(.235,.46,p)],
  olay:[sade?0:y(.29,.325,p)*(1-y(.375,.425,p))*.95,y(.43,.50,p)*(1-.62*y(.60,.68,p))*(1-y(.76,.80,p)),dal,su],son:[gece,p>.75?1:0,y(.875,.95,p),y(.80,.86,p)]}};
return{S}})();
