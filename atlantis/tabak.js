/* tabak.js: kapaktaki pişmiş toprak tabak. Platon'un halka kenti Yunan vazosu süsleriyle çizildi; halkalar ters yönlerde döner. */
'use strict';
const TBK=(()=>{const K='#120605',T='#c33a17',A='#ffd9a4',M='#7d1524';
 const tv=(w,h,z)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle=z;x.fillRect(0,0,w,h);x.lineCap=x.lineJoin='round';return[c,x]};
 const y=d=>new Path2D(d);
 /* kırık çizgili kenar süsü (meander) */
 const mean=()=>{const[c,x]=tv(256,256,T);x.strokeStyle=K;x.lineWidth=25;x.lineCap='butt';x.lineJoin='miter';for(const o of[-256,0,256]){x.beginPath();x.moveTo(o-20,210);x.lineTo(o+36,210);x.lineTo(o+36,46);x.lineTo(o+214,46);x.lineTo(o+214,160);x.lineTo(o+128,160);x.lineTo(o+128,104);x.stroke();x.beginPath();x.moveTo(o+36,210);x.lineTo(o+300,210);x.stroke()}x.fillStyle=K;x.fillRect(0,0,256,10);x.fillRect(0,246,256,10);return c};
 /* evler, surlar ve serviler */
 const ev=()=>{const[c,x]=tv(1024,256,T);x.fillStyle=K;x.fillRect(0,232,1024,24);x.fillRect(0,0,1024,9);const cz=(d,f=K)=>{x.fillStyle=f;x.fill(y(d))},ci=(d,l=4,f=T)=>{x.strokeStyle=f;x.lineWidth=l;x.stroke(y(d))};
  const tap=(a,w,h,n)=>{const t=232-h;cz(`M${a} 232V${t+14}H${a+w}V232z`);cz(`M${a-12} ${t+16}L${a+w/2} ${t-34}L${a+w+12} ${t+16}z`);cz(`M${a+w/2-6} ${t-30}a6 9 0 1 1 12 0z`,A);ci(`M${a+8} ${t+6}L${a+w/2} ${t-22}L${a+w-8} ${t+6}z`,3.5,A);for(let i=1;i<n;i++)ci(`M${a+w*i/n} ${t+26}V226`,9);ci(`M${a-4} ${t+20}H${a+w+4}`,4)};
  const sv=(a,h)=>{cz(`M${a} 232C${a-26} ${232-h*.2} ${a-15} ${232-h*.7} ${a} ${232-h}C${a+15} ${232-h*.7} ${a+26} ${232-h*.2} ${a} 232z`);ci(`M${a} ${232-h*.78}V222`,2.6)};
  const evc=(a,w,h)=>{cz(`M${a} 232V${232-h}H${a+w}V232z`);cz(`M${a-7} ${234-h}L${a+w*.28} ${198-h}H${a+w*.72}L${a+w+7} ${234-h}z`,M);ci(`M${a+w*.36} 232V${232-h*.5}H${a+w*.64}V232`,4);ci(`M${a+w*.2} ${232-h*.78}h${w*.16}M${a+w*.64} ${232-h*.78}h${w*.16}`,6)};
  const kul=(a,h)=>{cz(`M${a} 232V${232-h}h-7v-22h14v10h12v-10h14v10h12v-10h14v22h-7V232z`);ci(`M${a+4} ${246-h}H${a+48}M${a+4} ${276-h}H${a+48}`,3.5);ci(`M${a+26} ${262-h}v16`,7)};
  tap(40,176,120,6);sv(262,150);evc(292,92,84);evc(396,74,60);sv(500,112);kul(534,142);evc(608,86,78);sv(722,164);tap(762,130,94,5);sv(926,128);evc(950,62,62);return c};
 /* siyah figürlü gemiler ve yunuslar */
 const gemi=()=>{const[c,x]=tv(1024,512,T);const cz=(d,f=K)=>{x.fillStyle=f;x.fill(y(d))},ci=(d,l=4,f=T)=>{x.strokeStyle=f;x.lineWidth=l;x.stroke(y(d))};x.fillStyle=K;x.fillRect(0,0,1024,14);
  for(let i=0;i<17;i++){const a=i*64;x.beginPath();x.arc(a,520,42,Math.PI,0);x.fill();ci(`M${a-26} 512a26 26 0 0 1 52 0`,4);}
  x.save();x.translate(30,12);
  cz('M52 396C40 330 30 262 74 214C96 192 128 206 122 232C112 216 92 224 88 250C84 300 110 326 150 330L470 330C520 326 548 300 566 262C574 246 596 252 590 270C580 304 570 330 566 352L640 374L560 390C420 412 160 414 52 396z');
  ci('M96 344H546M110 372C260 386 430 384 560 368',5);ci('M530 346a12 12 0 1 1 .1 0',5,A);cz('M524 346a6 6 0 1 1 12 0a6 6 0 1 1 -12 0',A);
  for(let i=0;i<13;i++){const a=150+i*29;ci(`M${a} 352L${a-34} 446`,6,K);cz(`M${a-30} 436l-14 22 10 4 10 -22z`)}
  ci('M96 330L44 452',10,K);cz('M50 432l-18 34 16 6 14 -34z');
  ci('M318 330V52',11,K);ci('M166 70H470',9,K);cz('M172 74C190 150 184 214 152 262C250 288 372 288 484 262C452 214 446 150 464 74z',K);
  ci('M212 80C224 150 220 214 200 266M264 80C270 150 268 214 260 274M318 80V278M372 80C366 150 368 214 376 274M424 80C412 150 416 214 436 266',3.6);ci('M184 122H452M182 172H454M170 224H466',3.6);
  cz('M284 142a34 34 0 1 1 68 0a34 34 0 1 1 -68 0',M);ci('M284 142a34 34 0 1 1 68 0a34 34 0 1 1 -68 0',4,A);
  ci('M170 72L88 250M466 72L560 290M318 54L108 236M318 54L556 268',3.2,K);x.restore();
  const yun=(a,b,r,s)=>{x.save();x.translate(a,b);x.rotate(r);x.scale(s,s);cz('M-92 26C-60 -34 14 -50 66 -14C82 -10 98 -2 108 8C96 14 78 16 66 14C30 34 -20 20 -66 34C-72 52 -86 64 -104 66C-98 52 -100 44 -108 34C-120 28 -128 14 -128 2C-114 4 -100 14 -92 26z');cz('M-6 -40C-2 -62 -18 -72 -34 -74C-30 -58 -38 -44 -44 -34z');cz('M22 20C20 40 8 50 -8 54C-6 42 -8 30 -10 22z');ci('M-74 26C-30 2 20 4 62 10',4);ci('M62 -4a4 4 0 1 1 .1 0',5,A);x.restore()};
  yun(790,150,-.35,1.06);yun(886,330,.28,1.12);yun(716,300,-.08,.0001);return c};
 /* göbek: tapınak ve güneş */
 const gob=()=>{const S=1024,[c,x]=tv(S,S,T);const cz=(d,f=K)=>{x.fillStyle=f;x.fill(y(d))},ci=(d,l=4,f=T)=>{x.strokeStyle=f;x.lineWidth=l;x.stroke(y(d))};
  x.save();x.translate(512,300);for(let i=0;i<32;i++){x.rotate(Math.PI/16);cz(i&1?'M-11 -178L0 -262L11 -178z':'M-14 -178L0 -330L14 -178z')}cz('M-160 0a160 160 0 1 1 320 0a160 160 0 1 1 -320 0');cz('M-142 0a142 142 0 1 1 284 0a142 142 0 1 1 -284 0',A);x.restore();
  cz('M150 1024C190 830 250 800 330 780H694C774 800 834 830 874 1024z');cz('M226 744H798V792H226z');cz('M262 712H762V752H262z');ci('M230 750H794M266 794H758',5);
  cz('M286 470H738V716H286z',M);for(let i=0;i<6;i++){const a=300+i*78.8;cz(`M${a} 470H${a+34}L${a+38} 714H${a-4}z`);cz(`M${a-12} 456h58l-8 26h-42z`);ci(`M${a+11} 492V702M${a+23} 492V702`,3.6)}
  cz('M250 404H774V462H250z');for(let i=0;i<12;i++)ci(`M${276+i*43} 418v30M${288+i*43} 418v30`,4);ci('M252 412H772',4);cz('M222 408L512 250L802 408z');ci('M292 392L512 274L732 392z',6,A);cz('M480 372a32 32 0 1 1 64 0a32 32 0 1 1 -64 0',A);cz('M500 256C480 226 500 206 512 192C524 206 544 226 524 256z');cz('M222 408c-26 -10 -28 -34 -14 -48c4 18 18 26 36 34zM802 408c26 -10 28 -34 14 -48c-4 18 -18 26 -36 34z');
  for(let j=0;j<3;j++)ci(`M${206-j*16} ${850+j*52}C400 ${822+j*52} 624 ${822+j*52} ${818+j*16} ${850+j*52}`,5);return c};
 return{K,T,A,M,mean,ev,gemi,gob}})();
const TBK_F=`in vec2 v;out vec4 o;uniform vec2 en,mk;uniform float rr,zmn,ac;uniform sampler2D ds,mn,ek_,gm,gb;
float h1(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
float gu(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float fb(vec2 q){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*gu(q);q=mat2(1.6,1.2,-1.2,1.6)*q+3.1;a*=.5;}return s;}
/* çatlaklar */float cat(vec2 q){vec2 i=floor(q),f=fract(q);float a=9.,b=9.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(x,y),w=vec2(h1(i+g),h1(i+g+17.));float d=length(g+w-f);if(d<a){b=a;a=d;}else b=min(b,d);}return b-a;}
const vec3 K=vec3(.050,.018,.014),T=vec3(.68,.165,.055),A=vec3(1.,.80,.52);
vec3 ser(sampler2D s,float a,float r,float i,float d,float n,float hiz){vec2 u=vec2(a/6.28318*n+zmn*hiz,1.-(r-i)/(d-i));float pr=n/6.28318/(r*rr),py=1./((d-i)*rr);return textureGrad(s,u,vec2(pr,0.),vec2(0.,py)).rgb;}
void main(){vec2 p=vec2(gl_FragCoord.x,en.y-gl_FragCoord.y)-mk;float R=length(p)/rr,a=atan(p.x,-p.y),e=1./rr;vec2 q=p/rr;vec3 c=K;float met=0.,hh=0.;
 if(R<.250){c=textureGrad(gb,q/.5+.5,vec2(2.*e,0.),vec2(0.,2.*e)).rgb;}
 else if(R<.272){met=1.;hh=sin((R-.250)/.022*3.14159);}
 else if(R<.375){float m=ser(ds,a,R,.272,.375,8.,.030).r;c=mix(K,T,m);}
 else if(R<.390){met=1.;hh=sin((R-.375)/.015*3.14159);}
 else if(R<.545){c=ser(ek_,a,R,.390,.545,4.,-.006).rgb;}
 else if(R<.560){met=1.;hh=sin((R-.545)/.015*3.14159);}
 else if(R<.625){c=mix(K,T,ser(ds,-a,R,.560,.625,20.,.050).r);}
 else if(R<.690){c=mix(K,T,ser(ds,a,R,.625,.690,22.,.050).r);}
 else if(R<.705){met=1.;hh=sin((R-.690)/.015*3.14159);}
 else if(R<.790){c=ser(mn,a,R,.705,.790,48.,-.012).rgb;}
 else if(R<.805){met=1.;hh=sin((R-.790)/.015*3.14159);}
 else if(R<1.075){c=ser(gm,-a,R,.805,1.075,11.,-.020).rgb;}
 else if(R<1.18){float n=56.,f=abs(fract(a/6.28318*n)-.5)*2.,g=(R-1.075)/.105;c=mix(K,T,smoothstep(.03,-.03,f-(1.-g)*.86));}
 else if(R<1.215){c=T;}else{c=K;}
 float si=smoothstep(.10,.45,c.r-c.b*.6);/* 1: çıplak kil, 0: parlak sır */
 float n=fb(q*7.),n2=gu(q*210.);
 c*=mix(vec3(.80,.74,.72),vec3(1.16,1.10,1.02),n);c*=1.-.10*n2*si;float ck=cat(q*9.+.35*vec2(gu(q*14.),gu(q*14.+5.)));c*=mix(1.,mix(1.,.55,smoothstep(.022,.0,ck)),step(.52,gu(q*2.3+4.)));
 /* gezen ışık: sır parlar, kil mat kalır */
 vec2 lp=vec2(sin(zmn*.23)*.55,-.62+.16*cos(zmn*.19));vec2 nn=q*.55+.012*vec2(gu(q*60.)-.5,gu(q*60.+9.)-.5)+.10*vec2(n-.5,fb(q*6.+9.)-.5);float d=length(nn-lp*.62);float ay=.55+.75*exp(-d*d*3.2);
 c*=ay*1.12;c+=vec3(1.,.70,.46)*(exp(-d*d*46.)*.34+exp(-d*d*9.)*.085)*(1.-si*.85);
 if(met>.5){vec2 g=normalize(q+1e-5);float sn=dot(g,normalize(lp-q*.5));float y=pow(abs(sn),3.)*.9+.16+.55*pow(max(0.,cos(a*3.+zmn*.5+n*2.)),10.);c=mix(vec3(.30,.080,.022),vec3(1.12,.60,.25),kis(y))*(.35+.85*hh);c+=vec3(.6,.42,.22)*pow(hh,6.)*y*.6;}
 float dis=smoothstep(1.215,1.235,R);c=mix(c,vec3(.075,.020,.015)*(.6+.8*fb(q*4.))*ay,dis);c*=1.-.65*smoothstep(.10,.0,abs(R-1.232))*dis;
 c*=ac;c=c/(1.+.15*c);o=vec4(c+(h1(gl_FragCoord.xy)-.5)*.008,1.);}`.replace('kis(y)','clamp(y,0.,1.)');
class Tabak{constructor(c){this.c=c}
 kur(){if(this.g||this.yok)return this.iyi;const g=this.g=GL.ac(this.c,{preserveDrawingBuffer:true,alpha:false});if(!g){this.yok=1;return 0}this.P=GL.prog(g,GL.tam,TBK_F);this.v=g.createVertexArray();const d=(c,t=1)=>GL.doku(g,c,{mip:1,tekrar:t});this.d={ds:d(dalgaSus()),mn:d(TBK.mean()),ek_:d(TBK.ev()),gm:d(TBK.gemi()),gb:d(TBK.gob(),0)};return this.iyi=1}
 ciz(mx,my,r,t,ac=1){const g=this.g,u=this.P.u,o=this.o,W=this.c.width,H=this.c.height;if(!this.iyi||g.isContextLost())return;g.viewport(0,0,W,H);g.useProgram(this.P.p);g.bindVertexArray(this.v);let i=0;for(const k in this.d){g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,this.d[k]);g.uniform1i(u[k],i++)}g.uniform2f(u.en,W,H);g.uniform2f(u.mk,mx*o,my*o);g.uniform1f(u.rr,r*o);g.uniform1f(u.zmn,t);g.uniform1f(u.ac,ac);g.drawArrays(g.TRIANGLES,0,3)}
 boyut(M){if(this.iyi)this.o=tuval(this.c,M,2)}}
