'use strict';
/* Geçiş: aşınma. Sayfa Sfenksin gövdesi gibi taş tabakalarına ayrılır; yumuşak tabakalar önce oyulur, sertler kabartma kalır, sonra hepsi kum olup rüzgârla akar */
const Asin=(()=>{
const FS=`in vec2 v;uniform sampler2D tA;uniform float p,en,yn;out vec4 o;
float h1(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
float gur(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
/* tabaka sertliği 0 yumuşak, 1 sert */
float ser(vec2 q){float y=q.y+(gur(vec2(q.x*1.7,q.y*2.+3.))-.5)*.05+(gur(q*vec2(7.,9.))-.5)*.014;float a=gur(vec2(y*13.,.5)),b=gur(vec2(y*31.,9.5));return smoothstep(.24,.76,a*.72+b*.28+(gur(q*vec2(16.,34.))-.5)*.16);}
float on(vec2 q,float s){return p*2.25-q.x*.62-s*.60-(gur(q*vec2(5.,11.)+2.)-.5)*.22-.02;}
/* oyuk derinliği */
float der(vec2 q){return smoothstep(0.,.62,on(q,ser(q)));}
void main(){vec2 q=vec2(v.x,(1.-v.y)*yn/en);float s=ser(q),t=on(q,s),d=smoothstep(0.,.62,t);
 vec2 e=vec2(.004,0.);float dy=der(q+e.yx)-der(q-e.yx),dx=der(q+e.xy)-der(q-e.xy);
 /* üstteki sert tabakanın gölgesi */
 float g=0.;for(int i=1;i<7;i++)g=max(g,d-der(q-vec2(.004,.0075)*float(i))-.045*float(i));
 float su=gur(vec2(q.x*26.-p*30.,q.y*150.)),ta=h1(floor(gl_FragCoord.xy/1.6));
 vec2 uv=vec2(v.x-d*.012*(1.-s)-max(t-.45,0.)*.10*su,v.y+dy*.004);vec4 r=texture(tA,vec2(uv.x,1.-uv.y));
 float n1=gur(q*70.),n2=gur(q*190.);vec3 tas=mix(vec3(.80,.62,.36),vec3(.95,.82,.57),s*.6+n1*.4)*(.86+.24*n2);
 float L=dot(r.rgb,vec3(.3,.59,.11));vec3 c=mix(r.rgb,tas*(.55+.62*L),smoothstep(.02,.55,d)*.92);
 c*=1.+clamp(dy*1.5+dx*1.1,-.55,.40);c*=1.-.62*clamp(g*1.7,0.,1.);c*=1.+(n2-.5)*.30*d;
 /* kum olup dağılma: tane tane eksilir */
 float a=1.-smoothstep(.0,.10,t-.56-(su*.6+ta*.4)*.34);
 /* rüzgârla akan taneler */
 float ak=smoothstep(.40,.62,t)*(1.-smoothstep(.95,1.32,t));float iz=step(.62+.30*smoothstep(.6,1.3,t),gur(vec2(q.x*34.-p*62.,q.y*330.+sin(q.x*9.)*4.)))*ak;
 vec3 kc=mix(vec3(.74,.55,.31),vec3(.98,.86,.62),ta);float A=max(a,iz*.85);c=mix(kc,c,a);
 float to=smoothstep(.45,.75,t)*(1.-smoothstep(.85,1.35,t))*.26*gur(vec2(q.x*4.-p*9.,q.y*13.));c=mix(vec3(.93,.82,.62),c,A/(A+to*(1.-A)+1e-4));A=A+to*(1.-A);o=vec4(c*A,A);}`;
let g,P,va;
return async function(e,n,yon,degis){const c=$('#gecis'),o=Math.min(devicePixelRatio||1,1.6),W=Math.round(this.W*o),H=Math.round(this.H*o);
 if(!g){g=GL.ac(c);if(!g){degis();return}P=GL.prog(g,GL.tam,FS);va=g.createVertexArray()}
 if(g.isContextLost()){g=null;degis();return}if(c.width!==W||c.height!==H){c.width=W;c.height=H}
 const T=GL.doku(g,this.resim(e,o)),ciz=p=>{g.viewport(0,0,W,H);g.disable(g.BLEND);g.useProgram(P.p);g.bindVertexArray(va);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,T);g.uniform1i(P.u.tA,0);g.uniform1f(P.u.p,p);g.uniform1f(P.u.en,W);g.uniform1f(P.u.yn,H);g.drawArrays(g.TRIANGLES,0,3)};
 ciz(0);c.style.display='block';degis();Ses.vur(900,.6,.09,.9,'bandpass',0,2600);Ses.vur(4200,.5,.07,.9,'highpass',.25,6500);
 await oynat(1250,q=>ciz(q));c.style.display='none';g.deleteTexture(T)}})();
