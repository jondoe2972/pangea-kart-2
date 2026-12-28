/* sahne.js: Türkiye kıyısı bir traverten havuzu gibi (harita) ve yerde biriken gaz gölü */
'use strict';
const HF=`in vec2 v;out vec4 o;uniform sampler2D m,a;uniform vec2 uo,us,pm;uniform float t;${GUR}
void main(){vec2 u=uo+v*us;vec2 w=vec2(g2(u*vec2(26.,56.)),g2(u*vec2(26.,56.)+9.))-.5;vec3 M=texture(m,u+w*.002).rgb;float d=(M.r*255.-128.)/1.0;/* kıyıya uzaklık, içeride artı */
 vec2 p=u*vec2(1.,2.168);float ta=texture(a,p*3.1).r,ti=texture(a,p*1.35+.3).r;
 /* kara: teras teras kireç */
 float dz=smoothstep(104.,70.,d);float yk=d+(fb(p*9.)-.5)*22.;float bs=yk/11.,ka=fract(bs);float kn=smoothstep(.0,.10,ka)*smoothstep(1.,.80,ka);
 vec3 k=vec3(.80,.86,.88)+vec3(.20,.17,.15)*smoothstep(.25,.75,ta*.6+ti*.5);k*=mix(1.,.90+.12*ka,dz);k-=vec3(.16,.11,.08)*(1.-kn)*mix(.0,1.,dz)*smoothstep(110.,8.,d);k=mix(k,vec3(.98,.99,.99),smoothstep(5.,0.,d)*.8);
 /* ova: Büyük beyazlığın içinde hafif bakır ışık */k=mix(k,k*vec3(1.0,.955,.93),smoothstep(.45,.75,fb(p*5.+4.))*.6);
 /* deniz: kıyıdan basamak basamak derinleşen su */
 float D=max(0.,-d)+(fb(p*11.+2.)-.5)*16.*smoothstep(0.,12.,-d)*smoothstep(110.,60.,-d);float q=D/13.,ba=floor(q)+smoothstep(.70,1.,fract(q));float dp=1.-exp(-ba*.36);
 vec3 s=mix(vec3(.66,.90,.90),vec3(.055,.36,.45),dp);s=mix(s,vec3(.10,.44,.52),M.g*.5*smoothstep(4.,14.,-d));
 float ks=isk(p*vec2(30.)+(vec2(g2(p*7.+t*.05),g2(p*7.+4.-t*.04))-.5)*3.,t*.45)*(.4+.9*g2(p*5.+t*.03));s+=ks*vec3(.26,.36,.34)*(1.-dp*.72);float kr=smoothstep(.62,.72,fract(q))*smoothstep(.86,.74,fract(q))*exp(-ba*.42);s+=kr*vec3(.34,.24,.22);
 s*=1.-.30*smoothstep(-9.,0.,d)*step(d,0.);
 float ky=smoothstep(-.9,.9,d);vec3 c=mix(s,k,ky);
 /* Pamukkale: küçük havuz ve buhar */
 vec2 r=(p-pm*vec2(1.,2.168));float R=length(r*vec2(1.,1.25))+.0014*sin(atan(r.y,r.x)*3.+1.);float hv=smoothstep(.0215,.0195,R);c=mix(c,vec3(1.),smoothstep(.0275,.024,R));c=mix(c,vec3(.17,.72,.79)+isk(p*150.,t*.6)*.35,hv);c=mix(c,c*.78,smoothstep(.034,.026,R)*(1.-smoothstep(.0275,.025,R))*step(0.,r.y+.01));
 float yu=-r.y;float bx=r.x-(fb(vec2(yu*22.-t*.5,3.))-.5)*yu*1.1;float bu=smoothstep(.0,.02,yu)*exp(-yu*13.)*exp(-bx*bx/(.00012+yu*yu*.12))*(.45+.9*fb(vec2(p.x*36.,p.y*26.+t*.8)));c=mix(c,vec3(.36,.68,.74),clamp(bu*.75,0.,.6)*ky);
 o=vec4(c,1.);}`;
const GF=`in vec2 v;out vec4 o;uniform sampler2D a,g;uniform vec2 uo,us,en;uniform float t,yz,yt,var,bg;${GUR}
void main(){vec2 u=uo+v*us;float as=en.x/en.y;vec2 p=vec2(v.x*as,v.y);
 vec3 c=texture(a,u).rgb;float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,.55)*vec3(.74,.93,1.)*.74;c*=mix(1.,.42,smoothstep(.0,.55,yt-v.y+.12));c*=.72+.4*exp(-pow((v.x-.5)*2.1,2.));c+=mix(vec3(.95,.44,.34),vec3(.62,.40,.52),smoothstep(0.,.20,yt-v.y))*exp(-pow((v.y-yt+.075)/.105,2.))*(.42+.30*exp(-pow((v.x-.5)*2.4,2.)));
 /* yer */float yr=smoothstep(yz-.004,yz+.012,v.y);c=mix(c,c*.55+vec3(.02,.05,.06),yr*.7);
 vec4 F=texture(g,v);
 float dl=(fb(vec2(p.x*5.+t*.16,t*.10))-.5)*.030+(g2(vec2(p.x*17.-t*.35,t*.3))-.5)*.008;float d=v.y-(yz-(yz-yt)*var)-dl;/* gaz yüzünün altında artı */
 float n=fb(vec2(p.x*4.5+fb(p*5.+t*.07)*1.4-t*.05,p.y*9.-t*.035));float ic=smoothstep(-.004,.05,d);
 /* gölgeler */float fg=F.a;vec3 gc=mix(vec3(.012,.055,.075),vec3(.03,.10,.12),v.y);vec4 fk=texture(g,v+vec2(.004,-.0025));float kn=max(0.,F.a-fk.a);gc+=kn*vec3(.75,.95,1.)*.55;
 vec3 sis=mix(vec3(.30,.60,.62),vec3(.80,.93,.90),clamp(n*1.25-.05+.25*exp(-abs(d)*24.),0.,1.));float yo=ic*(.50+.62*smoothstep(.25,.75,n))*(1.-.25*smoothstep(yz,1.,v.y));
 c=mix(c,sis,clamp(yo*.80,0.,.88));c=mix(c,gc,fg*.94);c=mix(c,sis,clamp(yo*fg*.46,0.,.6));
 /* yüzey */c+=exp(-abs(d)*150.)*vec3(.55,.66,.62)*(.35+.8*n)*var;
 c+=smoothstep(.06,0.,abs(d+.03))*step(d,0.)*.05*n*var;
 c*=1.-.55*smoothstep(yz+.05,1.,v.y);c=mix(c,vec3(.02,.09,.12),.80*smoothstep(bg,bg*.82,v.y));
 o=vec4(c+(h1(v*en)-.5)*.012,1.);}`;
class Sahne{constructor(c,fs,D){this.c=c;this.fs=fs;this.D=D}
 async kur(){if(this.g||this.yok)return;const g=this.g=GL.ac(this.c,{preserveDrawingBuffer:true,alpha:false});if(!g){this.yok=1;return}try{const I=await Promise.all(Object.values(this.D).map(u=>GL.yuk('pamukkale/'+u)));this.R=[I[0].width,I[0].height];this.T={};Object.keys(this.D).forEach((k,i)=>this.T[k]=GL.doku(g,I[i],{mip:1,tekrar:this.D[k]==='tas.avif'}))}catch(e){this.yok=1;return}this.P=GL.prog(g,TV,this.fs);this.va=g.createVertexArray();this.iyi=1}
 boyut(M,ya=.5){if(!this.iyi)return;tuval(this.c,M,this.oz||2);const A=M.W/M.H,I=this.R[0]/this.R[1];this.us=A>I?[1,I/A]:[A/I,1];this.uo=[(1-this.us[0])*.5,(1-this.us[1])*ya]}
 resim(k,cv){const g=this.g;if(this.T[k])g.deleteTexture(this.T[k]);this.T[k]=GL.doku(g,cv,{alfa:1})}
 ciz(t,U={}){if(!this.iyi)return;const g=this.g,u=this.P.u;g.bindFramebuffer(g.FRAMEBUFFER,null);g.viewport(0,0,this.c.width,this.c.height);g.useProgram(this.P.p);g.bindVertexArray(this.va);let i=0;for(const k in this.T){if(!u[k])continue;g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,this.T[k]);g.uniform1i(u[k],i++)}g.uniform2f(u.uo,...this.uo);g.uniform2f(u.us,...this.us);u.t&&g.uniform1f(u.t,t);for(const k in U){if(!u[k])continue;const x=U[k];x.length?g.uniform2f(u[k],...x):g.uniform1f(u[k],x)}g.drawArrays(g.TRIANGLES,0,3)}
}
/* sade gölge insan: boyu değiştikçe oranı da değişir (küçük çocuğun başı büyüktür). x, y: ayak ortası; b: boy cm; s: cm başına piksel */
const insan=(x,X,Y,b,s,r)=>{const k=yum(55,165,b),B=b*s,hb=B*lerp(.245,.132,k),om=B*lerp(.115,.118,k),kl=B*lerp(.40,.505,k)/* kasık */,ot=B-hb*1.13/* omuz çizgisi */;x.save();x.translate(X,Y);x.scale(1,-1);x.fillStyle=x.strokeStyle=r;x.lineCap=x.lineJoin='round';
 x.beginPath();x.ellipse(0,B-hb*.5,hb*.385,hb*.5,0,0,7);x.fill();x.beginPath();x.rect(-hb*.17,ot-hb*.12,hb*.34,hb*.4);x.fill();
 /* gövde */x.beginPath();x.moveTo(-hb*.16,ot+hb*.10);x.bezierCurveTo(-om*.5,ot,-om*.95,ot-B*.004,-om*1.03,ot-B*.045);x.bezierCurveTo(-om*.86,ot-B*.14,-om*.66,ot-B*.2,-om*.76,kl-B*.012);x.lineTo(om*.76,kl-B*.012);x.bezierCurveTo(om*.66,ot-B*.2,om*.86,ot-B*.14,om*1.03,ot-B*.045);x.bezierCurveTo(om*.95,ot-B*.004,om*.5,ot,hb*.16,ot+hb*.10);x.fill();
 for(const q of[-1,1]){/* bacak */x.beginPath();x.moveTo(q*om*.78,kl+B*.03);x.bezierCurveTo(q*om*.86,kl*.75,q*om*.66,kl*.55,q*om*.66,kl*.45);x.bezierCurveTo(q*om*.72,kl*.3,q*om*.56,kl*.12,q*om*.54,B*.022);x.lineTo(q*om*.80,B*.004);x.lineTo(q*om*.78,0);x.lineTo(q*om*.18,0);x.lineTo(q*om*.20,B*.03);x.bezierCurveTo(q*om*.16,kl*.25,q*om*.16,kl*.42,q*om*.13,kl*.55);x.lineTo(q*om*.02,kl);x.fill();
  /* kol */x.beginPath();x.moveTo(q*om*.70,ot-B*.004);x.bezierCurveTo(q*om*1.18,ot-B*.012,q*om*1.20,ot-B*.10,q*om*1.22,ot-B*.17);x.bezierCurveTo(q*om*1.30,ot-B*.26,q*om*1.32,ot-B*.31,q*om*1.30,ot-B*.385);x.bezierCurveTo(q*om*1.28,ot-B*.415,q*om*1.10,ot-B*.415,q*om*1.10,ot-B*.38);x.bezierCurveTo(q*om*1.10,ot-B*.29,q*om*1.0,ot-B*.24,q*om*.97,ot-B*.17);x.bezierCurveTo(q*om*.90,ot-B*.12,q*om*.8,ot-B*.07,q*om*.70,ot-B*.004);x.fill()}
 x.restore()};
/* rahip: uzun giysi, başında örtü, elinde asa (170 cm) */
const RAHIP=new Path2D('M0 170C-8 170-12.500 164-12.500 156C-12.500 150-14 145-17 141C-24 138-28 132-29 122C-31 104-31 92-29 84C-28 80-24 79-22 82L-22 60C-24 40-27 20-29 3C-20 0 20 0 29 3C27 20 24 42 22 62L23 92C28 96 34 98 40 98L48 98C51 99 51 105 48 106C40 108 32 107 27 104C29 112 29 124 27 131C25 138 20 140 17 141C14 145 12.500 150 12.500 156C12.500 164 8 170 0 170Z'),ASA=new Path2D('M44 0L48.500 0L48.500 178C50 183 48.500 188 46.200 188C44 188 42.500 183 44 178Z');
/* keçi: sağa bakar, başının tepesi 92 cm */
const KECI=new Path2D('M-52 62C-58 66-60 72-57 76C-53 77-50 74-47 71C-36 74-18 71-4 70C8 70 16 74 22 80C25 84 28 87 32 89C31 95 27 101 21 104C27 105 34 101 37 91C41 91 44 89 47 86L58 77C60 74 58 70 54 70L46 71C44 68 44 62 43 54L41 60C38 56 36 50 33 45L34 24L33 3L36 0L27 0L27 22L25 38C24 40 22 41 20 41L18 22L18 3L20 0L11 0L12 24L11 40C-2 35-16 36-26 41C-28 37-27 30-29 26L-32 3L-30 0L-39 0L-39 25C-42 32-43 38-45 43C-46 37-49 31-49 26L-50 3L-48 0L-57 0L-57 25C-56 34-55 46-54 52C-54 56-53 60-52 62Z');
const yolCiz=(x,P,X,Y,s,r)=>{for(const p of[].concat(P)){x.save();x.translate(X,Y);x.scale(s,-s);x.fillStyle=r;x.fill(p);x.restore()}};
/* geçiş: turkuaz su aşağıdan yükselir, dalgalı yüzü sayfayı örter; su durulunca yeni sayfa altından görünür */
const TASMA=`vec3 su(vec2 q,float T){float s=0.,a=.5;vec2 r=q;for(int i=0;i<3;i++){s+=a*abs(gur(r+T*vec2(.5,.8)*(1.+float(i)*.4))*2.-1.);r=r*2.1+5.;a*=.55;}return vec3(pow(clamp(1.-s*1.25,0.,1.),3.));}
void main(){float A=en.x/en.y;vec2 q=vec2(v.x*A,v.y);float k=y>0.?1.-v.y:v.y;/* k: suyun geldiği kenardan uzaklık */
 float yk=mix(-.10,1.18,smoothstep(0.,.60,p));float d=yk-k+.020*sin(q.x*9.+t*7.)+.012*sin(q.x*21.-t*9.)+.05*(bul(vec2(q.x*3.,t*1.7))-.5);
 float ic=smoothstep(0.,.004,d);vec2 n=vec2(gur(q*9.+t*2.)-.5,gur(q*9.+7.-t*2.)-.5);
 vec3 e=texture(a,v+vec2(0.,(y>0.?1.:-1.)*.03*exp(-max(0.,-d)*26.))).rgb;
 float dr=smoothstep(.42,1.,p+(bul(q*4.+t*.4)-.5)*.34);/* durulma */
 float hz=exp(-d*3.2);vec3 sr=mix(vec3(.07,.43,.51),vec3(.46,.80,.82),clamp(hz+.25*n.x+.15,0.,1.));sr+=su(q*7.+n*.5,t*1.4)*vec3(.55,.62,.55);sr+=exp(-abs(d-.006)*130.)*vec3(.75,.7,.7);sr+=smoothstep(.05,0.,d)*.18;
 float al=ic*(1.-dr);vec3 eski=e;/* suyun altında eski sayfa kısa süre bükülerek görünür */vec3 es=texture(a,clamp(v+n*.05,0.,1.)).rgb;sr=mix(sr,mix(es,sr,.62),smoothstep(.34,.10,p));
 vec3 c=mix(eski,sr,ic);float o1=mix(1.,al,ic);o=vec4(c*o1,o1);}`;
