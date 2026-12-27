/* Sekoya dilimi: her halka bir yıl. Ölçek değişse de halkalar yeniden hesaplanır, bulanmaz. */
'use strict';
class Dilim{
  constructor(c){Object.assign(this,{c,yas:2200,s:.5,cx:.5,cy:1,hs:.5,hcx:.5,hcy:1,isr:-1,sen:-1})}
  kur(){const g=this.g=GL.ac(this.c,{preserveDrawingBuffer:true});if(!g)return;this.va=g.createVertexArray();this.p=GL.prog(g,'out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}',`in vec2 v;uniform vec2 en,m;uniform float s,ya,is,sn,o_;out vec4 o;
float h1(float n){return fract(sin(n*127.1+3.7)*43758.5453);}float h(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*43758.5453);}float g(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}float b(vec2 q){return .5*g(q)+.27*g(q*2.03+7.)+.15*g(q*4.1+3.)+.08*g(q*8.3);}
void main(){vec2 d=(v*en-m)/s;/* yıl biriminde */float r0=length(d);vec2 y=d/max(r0,1e-3);float dal=b(y*2.6+r0*.0016)-.5+(b(y*9.+4.)-.5)*.16;float r=r0*(1.+dal*.10);float px=1./s;
 float kb=ya*1.0;vec3 c;if(r<ya){float t=r;/* halka genişliği yıldan yıla değişir */float i=floor(t),f=t-i;float w=mix(.35,.75,h1(i));float gec=smoothstep(w-.25,w+.15,f)*(1.-smoothstep(.93,1.,f));float gor=1.-smoothstep(.22,.75,px);
  float a1=b(vec2(t/9.,1.)),a2=b(vec2(t/47.,5.)),a3=g(vec2(t/2.6,9.));float or=.35+.45*(a1-.5)+.8*(a2-.5)+.45*(a3-.5)*(1.-smoothstep(.8,3.2,px));float ko=mix(or,gec*.85+.10*a1,gor);
  float yu=t/ya;vec3 A=mix(vec3(.86,.50,.28),vec3(.78,.36,.19),smoothstep(0.,.9,yu)),K=mix(vec3(.50,.20,.09),vec3(.36,.11,.05),yu);float di=smoothstep(ya-95.,ya-60.,t);A=mix(A,vec3(.96,.80,.58),di);K=mix(K,vec3(.70,.44,.24),di);c=mix(A,K,clamp(ko,0.,1.));
  /* ışınlar ve lif */float an=atan(d.y,d.x);c*=.93+.12*g(vec2(an*260.,t*.02))+.05*(h(floor(v*en))-.5);
  /* kuruma çatlakları */for(int k=0;k<5;k++){float fk=float(k),a0=fk*1.257+.5+.4*h1(fk);float q=an-a0-(b(vec2(t*.010,fk*7.))-.5)*.10;q-=6.28318*floor(q/6.28318+.5);float bo=smoothstep(ya*(.25+.3*h1(fk+9.)),ya*.95,t);float e=abs(q)*t-bo*5.5*(.6+.8*g(vec2(t*.05,fk)));c=mix(vec3(.13,.05,.03),c,smoothstep(-1.2,1.,e/max(px,.6))*bo+1.-bo);}
  c=mix(c,vec3(.22,.08,.04),smoothstep(6.,0.,t)*.8);
 }else{float t=(r-ya)/(ya*.085);float l=b(vec2(atan(d.y,d.x)*52.,t*3.));float ke=1.-smoothstep(.80,1.0,t+(b(y*22.)-.5)*.9);c=mix(vec3(.42,.20,.11),vec3(.17,.08,.05),l*.9+t*.3)*(.7+.6*g(vec2(atan(d.y,d.x)*210.,t*9.)));c=mix(vec3(.055,.10,.07),c,ke);}
 if(is>=0.){float e=abs(r-is)*s;float L=1.-smoothstep(1.2*o_,2.6*o_,e);c=mix(c,vec3(1.,.95,.80),L);c+=vec3(1.,.70,.30)*exp(-e/(9.*o_))*.35;}
 if(sn>=0.&&r>sn&&r<ya){float al=.5+.5*smoothstep(0.,2.*o_,(r-sn)*s);c=mix(c,mix(c,vec3(dot(c,vec3(.4,.5,.1))),.55)*vec3(.40,.86,.42),.92*al);}
 o=vec4(c,1.);}`);this.iyi=1}
  boyut(M){tuval(this.c,M,1.75);this.o=this.c.width/M.W}
  /* s: css piksel / yıl */
  ciz(dt=1){const g=this.g,k=1-Math.exp(-dt*4.2);if(!this.iyi||g.isContextLost())return;this.s*=Math.pow(this.hs/this.s,k);/* merkez: bakılan yarıçap sabit kalsın */this.f=(this.f??this.hf)+(this.hf-(this.f??this.hf))*k;this.ey=(this.ey??this.hey)+(this.hey-(this.ey??this.hey))*k;const W=this.c.width,H=this.c.height,u=this.p.u,o=this.o,my=this.ey*H+this.f*this.s*o;this.my=my/o;g.viewport(0,0,W,H);g.useProgram(this.p.p);g.bindVertexArray(this.va);g.uniform2f(u.en,W,H);g.uniform2f(u.m,W*.5,my);g.uniform1f(u.s,this.s*o);g.uniform1f(u.ya,this.yas);g.uniform1f(u.is,this.isr);g.uniform1f(u.sn,this.sen);g.uniform1f(u.o_,o);g.drawArrays(g.TRIANGLES,0,3)}
}
