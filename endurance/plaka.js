'use strict';
/* Geçiş: cam plaka. Eski sayfa cam negatife döner, ağır bir cam gibi yatıp kalkar; altındaki yeni sayfa banyoda ters görüntüdür,
   gümüş bir çizgi aşağıdan yukarı geçerken gerçek renklerine kavuşur */
const Plaka=(()=>{const FS=`in vec2 v;out vec4 o;uniform sampler2D a,b;uniform float p,y;uniform vec2 en;
float h1(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
float gur(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
float yu(float a,float b,float x){x=clamp((x-a)/(b-a),0.,1.);return x*x*(3.-2.*x);}
/* cam negatif: aydınlık yerler koyu gümüş, koyu yerler saydam cam */
vec3 neg(vec3 c){float l=dot(c,vec3(.32,.48,.20));vec3 n=mix(vec3(.815,.868,.842),vec3(.075,.090,.090),pow(l,1.15));return mix(n,1.-c,.10);}
void main(){vec2 q=v;if(y<0.)q.y=1.-q.y;float as=en.y/en.x;
 #define SX(t,c) textureLod(t,vec2((c).x,y<0.?1.-(c).y:(c).y),0.).rgb
 /* altta: yeni sayfa, banyo tepsisinde */
 float su=1.-yu(.62,.95,p);vec2 d=vec2(gur(q*vec2(5.,5.*as)+p*3.)-gur(q*vec2(6.,6.*as)+vec2(7.,-p*4.)),gur(q*vec2(4.,4.*as)+vec2(3.,p*3.5))-.5);
 vec3 yb=SX(b,clamp(q+d*.010*su,0.,1.));vec3 n=neg(yb)+(pow(max(0.,1.-abs(d.x)*2.3),3.)-.3)*.055*su;
 float s=yu(.44,.985,p),hat=(1.-q.y)-s*1.16+.07+(gur(vec2(q.x*6.,p*5.))-.5)*.07;vec3 c=mix(n,yb,smoothstep(.022,-.022,hat));
 float kn=exp(-hat*hat*2400.)*step(.001,s)*(1.-yu(.94,1.,p));c+=vec3(.92,.97,.95)*kn*(.30+.50*gur(q*vec2(26.,40.)+p*9.));
 /* üstte: eski sayfa, cam plaka */
 float k=yu(.10,.66,p),kk=k*k,aci=kk*1.02,co=cos(aci),si=sin(aci);const float D=2.0;
 vec2 S=vec2((q.x-.5)/as,q.y-.5);float cy=-kk*1.42+.0,boy=1.-.045*yu(.0,.24,p);
 float w=D*(S.y-cy)/(D*co-S.y*(-si)*1.);float z=1.-w*si/D;float X=S.x*z;vec2 u=vec2(X*as/boy+.5,w/boy+.5);
 /* gölge */
 float gl=yu(0.,.2,p)*(1.-kk);vec2 g=abs(u-vec2(.5,.52))-.5;float ds=length(max(g*vec2(1.,as),0.));c*=1.-.42*gl*exp(-ds*ds*70.);
 vec2 m=abs(u-.5);float kal=.0085*yu(0.,.2,p);vec2 kp=vec2(kal,kal/as);
 if(m.x<.5+kp.x&&u.y>-.5&&u.y>0.-kp.y&&u.y<1.+kp.y*(1.+2.5*k)){
  vec3 ey=SX(a,clamp(u,0.,1.));float don=smoothstep(0.,.22,p*1.35-gur(q*vec2(3.,3.*as))*.10);vec3 e=mix(ey,neg(ey),don);
  /* camın üstünden geçen ışık */
  float pr=u.y*.8+u.x*.35-1.5*yu(.08,.6,p)+.25;e+=vec3(.95,1.,.98)*(exp(-pr*pr*60.)*.20+exp(-pow(pr-.13,2.)*500.)*.12)*yu(.04,.16,p);
  if(m.x>.5||m.y>.5)e=mix(vec3(.30,.50,.45),vec3(.78,.94,.88),.5+.5*sin(u.y*9.+p*14.));
  c=e;}
 o=vec4(c,1.);}`;
let g,P,va,D=[];
return async function(e,n,yon,degis){const c=$('#gecis');if(sakin){c.style.display='none';degis();return}
 const o=Math.min(devicePixelRatio||1,1.5),W=Math.round(this.W*o),H=Math.round(this.H*o);
 if(!g){g=GL.ac(c,{preserveDrawingBuffer:false});if(!g){degis();return}P=GL.prog(g,'out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}',FS);va=g.createVertexArray()}
 if(g.isContextLost()){g=null;degis();return}if(c.width!==W||c.height!==H){c.width=W;c.height=H}
 const u=P.u,dk=i=>{const t=GL.doku(g,i);D.push(t);return t};D.splice(0).forEach(t=>g.deleteTexture(t));this.sn[e].ciz?.();const e1=dk(this.resim(e,o));let e2=null;
 const ciz=p=>{g.viewport(0,0,W,H);g.disable(g.BLEND);g.useProgram(P.p);g.bindVertexArray(va);[[u.a,e1],[u.b,e2||e1]].forEach(([l,t],i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t);g.uniform1i(l,i)});g.uniform1f(u.p,p);g.uniform1f(u.y,yon);g.uniform2f(u.en,W,H);g.drawArrays(g.TRIANGLES,0,3)};
 ciz(0);c.style.display='block';degis();e2=dk(this.resim(n,o));
 /* cam sesi, sonra sıvı */
 Ses.ton(2350,.030,.55,'sine',.10,2280);Ses.ton(3720,.016,.35,'sine',.10);Ses.vur(900,.6,.05,.5,'bandpass',.12,420);Ses.vur(1500,.8,.045,.55,'bandpass',.55,2600);
 await oynat(1300,q=>ciz(q));c.style.display='none'}})();
