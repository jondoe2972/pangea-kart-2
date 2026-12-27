/* tac.js: Tac Mahal sahnesi. Yapı ve bahçe gerçek fotoğraftır; ışığı, gökyüzü ve sudaki yansıması burada hesaplanır.
   Sahne ölçüsü: 2048x1362 (y aşağı), ufuk 717, yapının ortası 941. */
'use strict';
const TAM0='void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(q*2.-1.,0.,1.);}';
const GUNFS=`uniform sampler2D yapi,yon,on,maske,gur,ay;uniform vec4 gz;uniform float H,t,yil,ayP,bul,sis,don,iz,rz;uniform vec3 zen,ort,ufk,gun,gr,amb,yer,bi,bg,sr;uniform vec4 ayk;out vec4 o;
float h1(vec2 q){q=fract(q*vec2(.1031,.11369));q+=dot(q,q.yx+19.19);return fract((q.x+q.y)*q.x*7.13);}
vec3 goky(vec2 s){float e=(717.-s.y)/45.;/* derece */vec3 c=mix(ufk,ort,smoothstep(0.,11.,e));c=mix(c,zen,smoothstep(8.,40.,e));
 float yk=exp(-max(e,0.)*.11)*exp(-pow((s.x-941.-gun.x*1500.)/1500.,2.));c+=sr*yk;
 if(yil>.003){vec2 p=s-vec2(941.,-500.);float r=length(p),a=atan(p.y,p.x)+don;for(int k=0;k<2;k++){float g=k==0?17.:29.;float i=floor(r/g+float(k)*.5);float R=(i+.5-float(k)*.5)*g;float n=max(3.,floor(6.2831853*max(R,4.)/(g*1.25)));float u=fract(a/6.2831853)*n;float j=floor(u);float h=h1(vec2(i*7.+float(k)*91.,j+3.)),h2=h1(vec2(j*3.+1.,i*5.+float(k)*17.));float pr=k==0?pow(h,13.)*.9:pow(h,30.)*2.6;if(pr>.02){float da=(u-j-.5-(h2-.5)*.4)*6.2831853/n*R,dr=r-R-(h1(vec2(h,h2)*97.)-.5)*g*.4;float L=min(iz*R,g*.5);da=max(abs(da)-L,0.);float w=(k==0?.95:1.45)*rz;float d=(da*da+dr*dr)/(w*w);float tw=.75+.25*sin(t*(1.5+3.*h2)+h2*40.);c+=mix(vec3(.72,.84,1.),vec3(1.,.88,.72),h2*h2)*exp(-d)*pr*tw*yil*1.5/(1.+L*.10)*smoothstep(2.,17.,e);}}
  c+=vec3(.85,.92,1.)*exp(-dot(p,p)/(5.*rz*rz))*yil;}
 if(ayP>.003){vec2 p=(s-ayk.xy)/ayk.z;float d=length(p);vec3 ac=mix(vec3(1.,.62,.30),vec3(.95,.97,1.),ayk.w);c+=ac*ayP*(.26*exp(-max(d-1.,0.)*1.1)+.07*exp(-max(d-1.,0.)*.22));if(d<1.04){vec3 m=texture(ay,p*.485+.5).rgb;m=pow(m,vec3(1.5))*1.65;float k=smoothstep(1.02,.97,d);c=mix(c,m*ac*1.25+.02,k*ayP);}}
 if(bul>.003&&e>-1.){float f=1./(e*.05+.42);vec2 q=vec2((s.x-941.)*.00105*f,f*1.35)+vec2(t*.0011,0.);vec2 w=texture(gur,q*.55+.3).rg-.5;float n=texture(gur,q*.42+w*.10).r*.62+texture(gur,q*vec2(1.1,1.5)+w*.2).g*.30+texture(gur,q*3.1).b*.13;float d=smoothstep(.50,.80,n);vec2 sy=vec2(gun.x*.05,-.045);float n2=texture(gur,(q+sy)*.42+w*.10).r*.62+texture(gur,(q+sy)*vec2(1.1,1.5)+w*.2).g*.30+.065;float l=exp(-max(n2-.44,0.)*7.);d*=bul*smoothstep(-.5,3.,e)*(1.-.62*smoothstep(15.,26.,e));c=mix(c,mix(bg,bi,l),d*.92);}
 c=mix(c,ufk,sis*.75*exp(-max(e,0.)*.5));return c;}
/* yapı: gerçek fotoğrafın rengi, yüzey yönü ve derinliğiyle yeniden ışıklanır */
const vec2 TB=vec2(1650.,905.);
vec2 yapU(vec2 s){return vec2(s.x-351.6+.0041*(s.y-39.6),s.y-39.6-.0041*(s.x-351.6))/.7255/TB;}
vec3 yapiR(vec2 s,vec2 u,vec3 al){vec4 g=texture(yon,u);vec3 n=vec3(g.rg*2.-1.,0.);n.z=sqrt(max(.03,1.-dot(n.xy,n.xy)));float z=g.b*640.-400.;
 float l0=dot(al,vec3(.33)),lx=dot(texture(yapi,u+vec2(1.6/1650.,0.)).rgb,vec3(.33)),ly=dot(texture(yapi,u+vec2(0.,1.6/905.)).rgb,vec3(.33));n=normalize(n+vec3(-(lx-l0),(ly-l0),0.)*.9);
 vec3 L=normalize(gun);float gl=1.;if(z>-320.){vec3 p=vec3(0.,0.,z);float st=5.;float en=0.;for(int i=0;i<22;i++){p+=L*st;st*=1.14;vec2 q=u+vec2(p.x,-p.y)/TB;if(q.y<0.||q.x<0.||q.x>1.||p.z>230.)break;vec4 k=textureLod(yon,q,0.);float hz=k.b*640.-400.;float f=hz-p.z;if(hz>-390.)en=max(en,smoothstep(8.,34.+st*.6,f)*smoothstep(230.,120.,f));}gl=1.-en;}
 float d=dot(n,L);float dd=max(d,0.)*gl;vec3 ss=gr*vec3(1.,.62,.46)*.16*smoothstep(-.45,.35,d)*(.35+.65*gl);
 float cat=.5+.5*n.y;vec3 is=amb*mix(.62,1.,cat)+yer*(1.-cat)*.8+gr*dd+ss;vec3 hv=normalize(L+vec3(0.,.1,1.));is+=gr*gl*pow(max(dot(n,hv),0.),24.)*.10;
 vec3 a=pow(al,vec3(2.2));a=mix(a,a*a*(3.-2.*a),.35);vec3 c=a*is;return c;}
vec3 bahR(vec2 s,vec2 u){vec3 a=pow(texture(on,u).rgb,vec3(2.2));float ye=smoothstep(700.,760.,s.y);float g=dot(a,vec3(.3,.6,.1));vec3 L=normalize(gun);vec3 is=amb*1.15+gr*mix(.45*max(L.z,.2),max(L.y,.10)*1.25+.10,ye);float tr=smoothstep(.055,.012,g);tr*=smoothstep(22.,34.,abs(s.x-941.));float yp=texture(gur,s*.013).b*.6+texture(gur,s*.031).r*.7;a+=tr*(vec3(.008,.019,.006)+a*vec3(.3,1.,.2))*(.15+1.25*smoothstep(.45,.85,yp));vec3 c=a*1.75*is;return c;}
vec3 ust(vec2 s,bool dd){vec3 c=goky(s);vec2 u=yapU(s);if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){vec4 a=texture(yapi,u);if(a.a>.01){vec3 y=yapiR(s,u,a.rgb);y=mix(y,mix(ufk,ort,.25),clamp(sis*(.06+.66*smoothstep(420.,720.,s.y)),0.,.85));c=mix(c,y,a.a);}}
 vec2 f=vec2(s.x/2048.,s.y/1362.);if(s.y>150.){vec2 e=clamp(f,.001,.999);float m=texture(maske,e).r;if(m>.01){vec3 b=bahR(s,e);float uz=exp(-max(s.y-716.,0.)/70.);b=mix(b,mix(ufk,ort,.2),sis*.40*uz);c=mix(c,b,m);}}
 return c;}
vec3 ton(vec3 c){c=max(c,0.);c=c*(1.+c*.12)/(1.+c*.42);c*=1.16;return pow(clamp(c,0.,1.),vec3(1./2.2));}
void main(){vec2 s=gz.xy+vec2(gl_FragCoord.x,H-gl_FragCoord.y)*gz.z;vec2 f=vec2(s.x/2048.,s.y/1362.);float su=s.y>740.?texture(maske,clamp(f,.001,.999)).g:0.;vec3 c=vec3(0.);
 if(su<.995)c=ust(s,true);
 if(su>.005){float dy=s.y-717.,z=1./(dy+4.);vec2 w=vec2(s.x-941.,2578.)*z*1.6;
  vec2 n=(texture(gur,w*vec2(.05,.07)+vec2(t*.004,t*.010)).rg-.5)*.7+(texture(gur,w*vec2(.17,.23)+vec2(-t*.012,t*.022)).gr-.5)*.7+(texture(gur,w*vec2(.5,.7)+vec2(t*.03,-t*.05)).rb-.5)*.45;
  float g=dy/645.;vec2 r=vec2(s.x+n.x*(3.+30.*g),1434.-s.y+n.y*(16.+92.*g));r.y=min(r.y,708.);vec3 y=ust(r,false);
  float F=mix(.93,.60,smoothstep(0.,1.,g))+n.y*.25;float bn=dot(pow(texture(on,f).rgb,vec3(2.2)),vec3(.3,.6,.1));float mt=texture(gur,w*vec2(.35,.25)+.37).b;vec3 dip=vec3(.115,.185,.165)*(.75+.5*mt)*(amb*1.1+gr*max(normalize(gun).y,.05)*.8);
  y=y*clamp(F,0.,1.)*vec3(.95,.99,1.)+dip*(1.-F*.55);
  float ks=smoothstep(.0,.9,su);c=mix(c,y,ks);}
 vec2 q=gl_FragCoord.xy;c=ton(c)+(h1(q+fract(t)*61.)-.5)/200.;o=vec4(c,1.);}`;
/* günün anları: renkler görünen değer (sRGB), içeride doğrusala çevrilir. d: gece yarısından başlayan döngü 0–1 */
const GUN=(()=>{const x=(...a)=>a;return[
 [0,{zen:x(.008,.03,.13),ort:x(.03,.10,.29),ufk:x(.10,.21,.42),gr:x(.62,.80,1.22),gs:.66,amb:x(.15,.26,.52),ag:.55,yer:.35,bi:x(.42,.52,.72),bg:x(.06,.10,.21),sr:x(0,0,0),yil:.85,ay:1,bul:.32,sis:.10}],
 [.17,{zen:x(.03,.07,.20),ort:x(.17,.21,.42),ufk:x(.48,.38,.52),gr:x(.60,.66,1.),gs:.28,amb:x(.32,.34,.58),ag:.60,yer:.35,bi:x(.62,.46,.62),bg:x(.13,.14,.30),sr:x(.30,.13,.12),yil:.50,ay:0,bul:.45,sis:.34}],
 [.25,{zen:x(.25,.40,.70),ort:x(.72,.62,.80),ufk:x(1.,.74,.70),gr:x(1.,.60,.50),gs:1.75,amb:x(.74,.58,.76),ag:.52,yer:.45,bi:x(1.,.76,.72),bg:x(.62,.50,.68),sr:x(.62,.34,.20),yil:0,ay:0,bul:.62,sis:.40}],
 [.36,{zen:x(.24,.47,.80),ort:x(.55,.74,.93),ufk:x(.92,.90,.86),gr:x(1.,.90,.76),gs:1.15,amb:x(.70,.78,.92),ag:.62,yer:.6,bi:x(1.,.98,.94),bg:x(.70,.74,.84),sr:x(.12,.09,.05),yil:0,ay:0,bul:.72,sis:.16}],
 [.50,{zen:x(.09,.33,.72),ort:x(.30,.58,.90),ufk:x(.72,.86,.96),gr:x(1.,.985,.95),gs:1.42,amb:x(.72,.82,.96),ag:.60,yer:.95,bi:x(1.,1.,1.),bg:x(.70,.78,.88),sr:x(0,0,0),yil:0,ay:0,bul:.92,sis:.05}],
 [.63,{zen:x(.17,.38,.70),ort:x(.50,.68,.85),ufk:x(.95,.88,.74),gr:x(1.,.84,.58),gs:1.40,amb:x(.70,.74,.84),ag:.60,yer:.7,bi:x(1.,.95,.84),bg:x(.66,.68,.76),sr:x(.12,.08,.02),yil:0,ay:0,bul:.80,sis:.10}],
 [.73,{zen:x(.12,.27,.58),ort:x(.80,.60,.55),ufk:x(1.,.77,.40),gr:x(1.,.70,.28),gs:2.7,amb:x(.62,.54,.62),ag:.42,yer:.5,bi:x(1.,.80,.50),bg:x(.60,.42,.46),sr:x(.95,.55,.12),yil:0,ay:0,bul:.80,sis:.14}],
 [.80,{zen:x(.08,.11,.31),ort:x(.36,.26,.50),ufk:x(.86,.44,.42),gr:x(.90,.42,.46),gs:.42,amb:x(.46,.40,.64),ag:.62,yer:.4,bi:x(.90,.46,.46),bg:x(.24,.20,.40),sr:x(.42,.14,.08),yil:.25,ay:.5,bul:.62,sis:.24}],
 [.865,{zen:x(.015,.04,.14),ort:x(.07,.13,.32),ufk:x(.20,.25,.45),gr:x(.70,.76,1.05),gs:.40,amb:x(.20,.28,.52),ag:.62,yer:.35,bi:x(.44,.50,.70),bg:x(.07,.11,.23),sr:x(0,0,0),yil:.8,ay:1,bul:.34,sis:.14}]]})();
const DOG=a=>a.map(v=>Math.sign(v)*Math.abs(v)**2.2);
const anRenk=d=>{d=(d%1+1)%1;let i=GUN.length-1;while(GUN[i][0]>d)i--;const A=GUN[i],B=GUN[(i+1)%GUN.length],b=B[0]||1,k=(d-A[0])/(b-A[0]),q=k*k*(3-2*k),o={};for(const n in A[1]){const u=A[1][n],v=B[1][n];o[n]=Array.isArray(u)?u.map((c,j)=>lerp(c,v[j],q)):lerp(u,v,q)}return o};
/* ışığın yönü: güneş doğudan (sağdan) doğar, batıya (sola) iner; gece aynı yolu ay izler */
const isikYon=d=>{d=(d%1+1)%1;const gunduz=d>.20&&d<.80,k=gunduz?(d-.20)/.60:((d+.20)%1)/.40,a=k*Math.PI,y=Math.sin(a);return{k,gunduz,v:[Math.cos(a)*.95,.10+y*(gunduz?.78:.60),.30+.34*y]}};
class Gun{constructor(c){this.c=c;this.d=.235;this.v=0;this.don=0;this.iz=0}
 async kur(){if(this.g||this.yok)return;const g=this.g=GL.ac(this.c,{preserveDrawingBuffer:true,alpha:false});if(!g){this.yok=1;return}const Y='tacmahal/',I=await Promise.all(['yapi','yon','on','maske','gur','ay'].map(n=>GL.yuk(Y+n+'.webp')));this.P=GL.prog(g,TAM0,GUNFS);this.va=g.createVertexArray();this.T=I.map((i,n)=>[['yapi','yon','on','maske','gur','ay'][n],GL.doku(g,i,{mip:n===0||n===4||n===5||n===2,tekrar:n===4})]);this.iyi=1}
 boyut(m){if(!m)return;this.o=tuval(this.c,m,(m.W>700?1.25:1.75)*(this.ka||1));this.W=m.W;this.Hs=m.H}
 ciz(z,d=this.d){const g=this.g,u=this.P.u,c=this.c;if(!c.width||g.isContextLost())return;const W=this.W,H=this.Hs,sc=Math.min(2040/W,Math.max(1262/W,1560/H));let y0=1362-H*sc;if(y0>-150)y0=-150;const q=sc/this.o,x0=941-W*sc/2,r=anRenk(d),L=isikYon(d);g.viewport(0,0,c.width,c.height);g.useProgram(this.P.p);g.bindVertexArray(this.va);this.T.forEach(([n,t],i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t);u[n]&&g.uniform1i(u[n],i)});
  const f=(n,...a)=>u[n]&&g['uniform'+a.length+'f'](u[n],...a),e=(a,k=1)=>DOG(a).map(v=>v*k);f('gz',x0,y0,q,0);f('H',c.height);f('t',z);f('yil',r.yil);f('ayP',L.gunduz?0:r.ay*kis(Math.min(L.k,1-L.k)*14,0,1));f('bul',r.bul);f('sis',r.sis);f('don',this.don);f('iz',this.iz);f('rz',Math.max(1,q*.62));
  f('zen',...e(r.zen));f('ort',...e(r.ort));f('ufk',...e(r.ufk));f('gun',...L.v);f('gr',...e(r.gr,r.gs));f('amb',...e(r.amb,r.ag));f('yer',...e(r.gr,r.yer*.35));f('bi',...e(r.bi));f('bg',...e(r.bg));f('sr',...e(r.sr));
  const a=L.k*Math.PI;f('ayk',941+Math.cos(a)*500,690-Math.sin(a)*800,54,kis(Math.sin(a)*1.6,0,1));g.drawArrays(g.TRIANGLES,0,3)}}
/* kapak: gerçek fotoğraf, havuzun suyu kıpırdar */
const SUFS=`uniform sampler2D a,gur;uniform vec4 gz;uniform float H,t;out vec4 o;
void main(){vec2 s=gz.xy+vec2(gl_FragCoord.x,H-gl_FragCoord.y)*gz.z;vec2 E=vec2(1374.,2048.);float dy=s.y-1183.;vec2 u=s;
 if(dy>0.){float L=mix(600.,-6.,(s.y-1240.)/(1880.-1240.)),R=mix(762.,1374.,(s.y-1240.)/(1880.-1240.));float m=smoothstep(4.,40.,s.x-L)*smoothstep(4.,40.,R-s.x)*smoothstep(1232.,1275.,s.y);
  m*=1.-smoothstep(1700.,1790.,s.y)*smoothstep(560.,640.,s.x);m*=1.-smoothstep(1880.,1930.,s.y);float orta=smoothstep(8.,34.,abs(s.x-686.));m*=mix(orta,1.,.12);
  float z=1./(dy+20.);vec2 w=vec2(s.x-686.,2600.)*z*1.6;vec2 n=(texture(gur,w*vec2(.06,.08)+vec2(t*.004,t*.012)).rg-.5)*.8+(texture(gur,w*vec2(.2,.28)+vec2(-t*.012,t*.026)).gr-.5)*.6+(texture(gur,w*vec2(.55,.8)+vec2(t*.03,-t*.05)).rb-.5)*.35;float g=dy/860.;u+=n*vec2(5.+26.*g,16.+70.*g)*m;o=texture(a,u/E);o.rgb*=1.+n.y*.22*m;}else o=texture(a,u/E);
 if(s.y<0.){vec3 c=texture(a,vec2(s.x/E.x,.004)).rgb;o=vec4(mix(c,c*vec3(.86,.92,.99),smoothstep(0.,-500.,s.y)),1.);}o.a=1.;}`;
class Su{constructor(c){this.c=c}
 async kur(){if(this.g||this.yok)return;const g=this.g=GL.ac(this.c,{preserveDrawingBuffer:true,alpha:false});if(!g){this.yok=1;return}const[a,b]=await Promise.all([GL.yuk('tacmahal/kapak.webp'),GL.yuk('tacmahal/gur.webp')]);this.P=GL.prog(g,TAM0,SUFS);this.va=g.createVertexArray();this.a=GL.doku(g,a,{mip:1});this.b=GL.doku(g,b,{mip:1,tekrar:1});this.iyi=1}
 boyut(m){if(!m)return;this.o=tuval(this.c,m,2);this.W=m.W;this.H=m.H}
 ciz(z){const g=this.g,u=this.P.u,c=this.c;if(!c.width||g.isContextLost())return;const W=this.W,H=this.H,sc=Math.min(1374/W,Math.max(1010/W,1700/H)),q=sc/this.o,x0=687-W*sc/2,y0=W/H>.8?Math.max(0,1500-H*sc):2010-H*sc;g.viewport(0,0,c.width,c.height);g.useProgram(this.P.p);g.bindVertexArray(this.va);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.a);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,this.b);g.uniform1i(u.a,0);g.uniform1i(u.gur,1);g.uniform4f(u.gz,x0,y0,q,0);g.uniform1f(u.H,c.height);g.uniform1f(u.t,z);g.drawArrays(g.TRIANGLES,0,3)}}

/* geçiş: sarmaşıklar büyür, sayfa mermere döner, sonra duvarda bir kemer açılır */
const GECFS=`uniform sampler2D kk,zm,gr2;vec2 ka(vec2 w,float A){float x=abs(w.x-.5)*2.;if(A>.75)x=abs(mod(x*A/.541+1.,2.)-1.);return vec2(clamp(x,.002,.998),w.y);}
float kF(vec2 q){float h=max(0.,-(q.y+.10))/.40;return pow(pow(abs(q.x)/.29,1.28)+pow(h,1.85),.62);}
float km(vec2 q){float e=.004,F=kF(q);vec2 gd=vec2(kF(q+vec2(e,0.))-F,kF(q+vec2(0.,e))-F)/e;float d=(1.-F)/max(length(gd),1.2);return min(d,.5-q.y);}
void main(){float A=en.x/en.y;float z=clamp((p-.43)/.55,0.,1.);float oz=1.+z*z*1.5;vec2 w=(v-vec2(.5,.62))/oz+vec2(.5,.62);vec2 k=ka(w,A);
 float pr=smoothstep(-.12,.56,p)*1.13-.11;vec4 T=texture(zm,k);float t1=T.r;float tas=smoothstep(0.,.025,pr-t1);float mr=smoothstep(0.,.085,pr*1.06-t1-T.g*.20-.01);mr=max(mr,smoothstep(.40,.45,p));tas=max(tas,smoothstep(.40,.45,p));
 vec3 c=texture(a,v).rgb;c*=1.-.25*smoothstep(-.04,0.,pr*1.06-t1-T.g*.20-.015);
 vec2 mv=vec2(w.x*A,w.y);float n=texture(gr2,mv*.55).r,n2=texture(gr2,mv*1.7+n*.3).g,dm=abs(texture(gr2,mv*.42+n2*.10+.4).b-.5);vec3 mm=vec3(.955,.962,.975)-.045*n2;mm-=vec3(.17,.155,.135)*smoothstep(.045,.0,dm)*(.35+.65*n);mm-=.05*smoothstep(.55,.8,n);
 float kn=smoothstep(.0,.5,mr)*(1.-smoothstep(.5,1.,mr));c=mix(c,mm,mr);c+=kn*.14;
 vec4 g=texture(kk,k);float isk=exp(-pow((w.x*A*.6+w.y-(1.55-p*2.1))*5.,2.));vec3 gm=g.rgb*(1.02+.16*(n2-.5))+isk*.22*vec3(1.,.97,.9);float tz=smoothstep(.0,.04,pr-t1)*(1.-smoothstep(.04,.16,pr-t1));gm+=tz*.40*(g.rgb+.15);
 c=mix(c,gm,g.a*tas);c+=isk*.05*mr;
 float R=z<=0.?.0001:.02+pow(z,1.55)*(1.05+A*1.35);vec2 q=vec2((v.x-.5)*A,v.y-.60)/R;float d=km(q)*R;float b=.030+.05*z;
 if(z>0.){float u=-d/b;if(u>0.&&u<1.6){vec3 sr=mix(vec3(.96,.965,.975),mm,.5);sr=mix(sr,vec3(.06,.06,.08),smoothstep(.10,.13,u)*smoothstep(.20,.17,u)+smoothstep(.86,.89,u)*smoothstep(.96,.93,u));float s1=smoothstep(.24,.28,u)*smoothstep(.82,.78,u);float bk=fract(atan(q.x,-(q.y-.05))*7.);float e=abs(bk-.5)*2.;vec3 tc=mix(vec3(.72,.19,.09),vec3(.08,.18,.55),step(.5,fract(floor(atan(q.x,-(q.y-.05))*7.)*.5)));sr=mix(sr,tc*(.8+.5*n2),s1*smoothstep(.98,.90,e+abs(u-.53)*2.4));float kc=smoothstep(1.6,1.0,u);c=mix(c*(1.-.35*kc*step(1.,u)),sr,step(u,1.));}
 if(d>0.){float al=.62*exp(-d/(b*1.1));al*=1.-smoothstep(.75,1.,z);float aa=smoothstep(0.,.0025,d);o=mix(vec4(c,1.),vec4(vec3(.02,.03,.06)*al,al),aa)*smoothstep(1.,.95,p);return;}}
 o=vec4(c,1.)*smoothstep(1.,.95,p);}`;
const kakmaGec=ses=>{let I=null,D=null,gg=null;Promise.all(['kakma','zaman','gur'].map(n=>GL.yuk('tacmahal/'+n+'.webp'))).then(r=>I=r).catch(()=>0);
 const G=GecGL(GECFS,1650,ses,(g,u)=>{if(gg!==g){gg=g;D=I.map((i,n)=>GL.doku(g,i,{tekrar:n===2,mip:1}))}['kk','zm','gr2'].forEach((n,i)=>{g.activeTexture(g.TEXTURE1+i);g.bindTexture(g.TEXTURE_2D,D[i]);u[n]&&g.uniform1i(u[n],i+1)})});
 return async function(e,n,y,degis){if(!I){degis();return}return G.call(this,e,n,y,degis)}};
