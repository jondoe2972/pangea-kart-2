/* murekkep.js: parşömen harita, karaya işleyen mürekkep, gemiler ve sayfa geçişi */
'use strict';
const KV='out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}';
const KG=`float h1(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
float gu(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float fb(vec2 q){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*gu(q);q=mat2(1.6,1.2,-1.2,1.6)*q+3.1;a*=.5;}return s/.9375;}`;
/* a dokusu: R geliş zamanı (ay×3), G kıyıya uzaklık. m: ay (0 = Ocak 1346), kr: üst ve alt karartmanın sınırları (v) */
const HR=`in vec2 v;out vec4 o;uniform sampler2D a;uniform vec2 uo,us,en;uniform float m,t;uniform vec4 kr;${KG}
void main(){vec2 u=uo+v*us,D=vec2(640.,1390.);vec2 p=u*D;vec3 q=texture(a,u).rgb;float sd=(q.g*255.-128.)/6.;sd+=(gu(p*.55)-.5)*.7;float px=us.x*D.x/en.x;
 float ay=q.r*85.;
 /* parşömen */
 float b1=fb(p*.021+4.),b2=fb(p*.10),lf=gu(p*vec2(.9,2.6)),tn=h1(floor(p*2.2));
 vec3 ka=mix(vec3(.70,.655,.565),vec3(.905,.87,.785),b1*.75+b2*.35);ka*=.955+.05*lf+.03*tn;ka*=1.-.30*smoothstep(.60,.80,fb(p*.045+20.));
 ka*=mix(.60,1.,smoothstep(0.,7.,sd));
 /* tepeler: küçük mürekkep taramaları */
 float dg=smoothstep(.56,.72,fb(p*.030+9.));vec2 c=p*vec2(.12,.15);c.x+=mod(floor(c.y),2.)*.5;vec2 ci=floor(c),cf=fract(c)-.5;float hv=h1(ci+3.);float te=abs(cf.y+.18-abs(cf.x)*(.9+hv*.5))*7.;float ts=smoothstep(1.,.35,te)*step(abs(cf.x),.30)*step(.42,hv);ts+=smoothstep(.9,.3,abs(cf.x-cf.y*.55-.10)*9.)*step(-.12,cf.y)*step(cf.y,.12)*step(.42,hv)*.6;ka=mix(ka,vec3(.36,.29,.22),ts*dg*.42*smoothstep(3.,8.,sd));
 /* deniz */
 float dl=gu(p*vec2(.05,.5)+vec2(t*.10,sin(p.x*.06+t*.25)*.7));vec3 de=mix(vec3(.052,.054,.060),vec3(.088,.090,.097),fb(p*.03+t*.01));de+=smoothstep(.62,.9,dl)*.022;
 float z=-sd,cz=0.;cz+=smoothstep(1.1*max(px,.5),0.,abs(z-2.6))*.55;cz+=smoothstep(1.1*max(px,.5),0.,abs(z-5.6))*.34;cz+=smoothstep(1.1*max(px,.5),0.,abs(z-9.4))*.19;cz+=smoothstep(1.1*max(px,.5),0.,abs(z-14.))*.10;de+=cz*vec3(.60,.53,.40)*.62;
 /* mürekkep: kâğıdın dokusuna göre öne sızar */
 float w=(fb(p*.055+2.)-.5)*5.+(fb(p*.17)-.5)*1.5;float d=m-ay-w*.62;float dm=abs(gu(p*vec2(.30,.24)+fb(p*.12)*5.)-.5)*2.;d+=smoothstep(.16,.0,dm)*1.5*smoothstep(-3.4,-.2,d);
 float mu=smoothstep(-.25,.85,d);vec3 ka2=mix(vec3(.052,.046,.045),vec3(.125,.105,.098),fb(p*.055)*.8+.25*lf-.1);ka2+=vec3(.05,.012,.008)*exp(-max(d,0.)*.22);
 float on=exp(-pow((d-.05)*1.5,2.))*step(.3,m);vec3 k=mix(ka,ka2,mu);k=mix(k,vec3(.44,.10,.065),on*.80);k*=1.-.35*smoothstep(-3.5,0.,d)*(1.-mu);
 float ky=smoothstep(-px*.6,px*.6,sd);vec3 r=mix(de,k,ky);float al=exp(-abs(sd)*abs(sd)/max(px*px*.5,.32));r=mix(r,vec3(.80,.62,.30)*mix(1.,.80,mu),al*.92);
 float g=smoothstep(kr.x,kr.y,v.y)*(1.-smoothstep(kr.z,kr.w,v.y));r=mix(vec3(.045,.041,.040),r,.05+.95*g);
 r*=1.-.30*pow(abs(v.x-.5)*2.,3.);r+=(h1(v*en+fract(t))-.5)*.014;o=vec4(r,1.);}`;
class Gor{constructor(c,D){this.c=c;this.D=D||{};this.P={};this.oz=2;this.us=[1,1];this.uo=[0,0]}
 async kur(){if(this.g||this.yok)return this.iyi;const g=this.g=GL.ac(this.c,{preserveDrawingBuffer:true,alpha:false});if(!g){this.yok=1;return 0}try{const k=Object.keys(this.D),I=await Promise.all(k.map(n=>GL.yuk('karaolum/'+this.D[n])));this.T={};k.forEach((n,i)=>this.T[n]=GL.doku(g,I[i]))}catch(e){this.yok=1;return 0}this.va=g.createVertexArray();return this.iyi=1}
 prog(n,fs){if(this.iyi&&!this.P[n])this.P[n]=GL.prog(this.g,KV,fs)}
 yerles(M,I,ya=.5){const A=M.W/M.H;this.us=A>I?[1,I/A]:[A/I,1];this.uo=[(1-this.us[0])*.5,(1-this.us[1])*ya]}
 boyut(M,I,ya){this.yerles(M,I,ya);if(this.iyi)tuval(this.c,M,this.oz)}
 yer(x,y,M){return[(x-this.uo[0])/this.us[0]*M.W,(y-this.uo[1])/this.us[1]*M.H]}
 ciz(n,U={}){if(!this.iyi||!this.P[n])return;const g=this.g,{p,u}=this.P[n];g.viewport(0,0,this.c.width,this.c.height);g.disable(g.BLEND);g.useProgram(p);g.bindVertexArray(this.va);let i=0;for(const k in this.T){if(!u[k])continue;g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,this.T[k]);g.uniform1i(u[k],i++)}
  u.uo&&g.uniform2f(u.uo,...this.uo);u.us&&g.uniform2f(u.us,...this.us);u.en&&g.uniform2f(u.en,this.c.width,this.c.height);for(const k in U){if(!u[k])continue;const x=U[k];Array.isArray(x)?g[`uniform${x.length}f`](u[k],...x):g.uniform1f(u[k],x)}g.drawArrays(g.TRIANGLES,0,3)}
}
/* tarihi bilinen kentler: ad, tarih, x, y, ay, yazının yönü */
const KENT=[['Kefe','1346',.8503,.4744,9,-1,-12],['İstanbul','1347',.7551,.5312,17.2,-1,-13],['Messina','Ekim 1347',.5010,.5745,21,0,18],['Paris','Haziran 1348',.2830,.4424,29,1,5],['Kahire','Eylül 1348',.8539,.6548,32,-1,4],['Londra','Kasım 1348',.2561,.4089,34,1,-7]];
/* gemi yolları (temsilî): [başlangıç ayı, bitiş ayı, noktalar] */
const YOL=[[13,17,[[.845,.482],[.787,.513],[.759,.529]]],[17.4,21,[[.752,.534],[.703,.546],[.681,.574],[.652,.598],[.58,.60],[.503,.577]]],[18,22,[[.752,.534],[.70,.549],[.688,.58],[.735,.60],[.818,.641]]],[21.2,24,[[.499,.572],[.466,.560],[.415,.530],[.384,.503]]],[21.2,24.3,[[.505,.579],[.553,.571],[.561,.550],[.50,.515],[.452,.494]]],[21.3,24,[[.497,.578],[.47,.583],[.418,.582],[.345,.555],[.316,.513]]],[24,29.6,[[.313,.513],[.24,.545],[.15,.567],[.068,.5755],[.022,.565],[.004,.533],[.012,.49],[.06,.472],[.12,.44],[.142,.431],[.215,.421]]],[35,43.5,[[.272,.407],[.315,.385],[.335,.35],[.352,.318]]]];
const YB=YOL.map(([,,n])=>{const L=[0];for(let i=1;i<n.length;i++)L.push(L[i-1]+Math.hypot(n[i][0]-n[i-1][0],(n[i][1]-n[i-1][1])*2.17));return L});
/* yoldaki nokta: Catmull-Rom ile yumuşak */
const yolda=(j,k)=>{const n=YOL[j][2],L=YB[j],s=k*L[L.length-1];let i=1;while(i<L.length-1&&L[i]<s)i++;const f=(s-L[i-1])/(L[i]-L[i-1]),P=q=>n[kis(q,0,n.length-1)],[a,b,c,d]=[P(i-2),P(i-1),P(i),P(i+1)],h=e=>.5*(2*b[e]+(c[e]-a[e])*f+(2*a[e]-5*b[e]+4*c[e]-d[e])*f*f+(3*b[e]-a[e]-3*c[e]+d[e])*f*f*f);return[h(0),h(1)]};
const gemiCiz=(x,X,Y,b,yon,al)=>{x.save();x.translate(X,Y);x.scale(b*yon,b);x.globalAlpha=al;x.lineJoin='round';x.shadowColor='#0b0908';x.shadowBlur=6;x.fillStyle='#5a1a12';x.strokeStyle='#e8dcc0';x.lineWidth=.09;x.beginPath();x.moveTo(-.95,-.12);x.quadraticCurveTo(-.7,.52,0,.52);x.quadraticCurveTo(.7,.52,1.05,-.22);x.lineTo(.62,-.02);x.lineTo(-.55,-.02);x.closePath();x.fill();x.shadowBlur=0;x.stroke();
 x.fillStyle='#eadfc6';x.beginPath();x.moveTo(-.46,-1.22);x.lineTo(.46,-1.22);x.quadraticCurveTo(.86,-.70,.42,-.20);x.lineTo(-.42,-.20);x.quadraticCurveTo(-.10,-.7,-.46,-1.22);x.fill();x.strokeStyle='#a02418';x.lineWidth=.15;x.beginPath();x.moveTo(.13,-1.2);x.quadraticCurveTo(.5,-.7,.10,-.2);x.moveTo(-.28,-.72);x.lineTo(.62,-.72);x.stroke();x.restore()};
/* sayfa geçişi: birkaç mürekkep lekesi kâğıda işler, birleşir, içlerinden yeni sayfa açılır */
const LEKE=`void main(){vec2 A=vec2(en.x/en.y,1.),q=v*A;float d=9.;for(int i=0;i<7;i++){float f=float(i);vec2 s=vec2(h1(vec2(f,3.7)),h1(vec2(f*2.3,8.1)));s.y=(f+.5+(s.y-.5)*.7)/7.;if(y<0.)s.y=1.-s.y;float g=(y<0.?1.-s.y:s.y)*.20+.05*h1(vec2(f,1.));d=min(d,length(q-s*A)*.95+g);}
 float n=(bul(q*7.)-.5)*.20+(bul(q*26.)-.5)*.075;float dm=smoothstep(.13,.0,abs(gur(q*vec2(19.,17.)+bul(q*9.)*4.)-.5)*2.)*.045;d+=n-dm;
 float e=p*p*(3.-2.*p),c1=mix(-.10,.52,pow(min(p*1.75,1.),.8)),c2=mix(-.22,.62,clamp((p-.40)/.60,0.,1.));
 float mu=smoothstep(.012,-.012,d-c1),ac=smoothstep(-.02,.035,c2-d-.0);vec4 es=texture(a,v);float on=exp(-pow((d-c1+.004)*42.,2.));
 vec3 mk=mix(vec3(.040,.034,.033),vec3(.11,.085,.075),bul(q*16.)*.55);mk+=vec3(.20,.155,.10)*exp(-pow((d-c2-.03)*30.,2.))*.8;vec3 c=mix(es.rgb*(1.-.45*smoothstep(.09,.0,d-c1)),mk,mu);c=mix(c,vec3(.23,.165,.10),on*.75*(1.-ac));float al=1.-ac;o=vec4(c*al,al);}`;
