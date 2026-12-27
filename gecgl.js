/* gecgl.js: ayrılan sayfanın resmini kartın kendi gölgelendiricisiyle eriten ortak geçiş kabı.
   fs içinde: a (eski sayfa), p (0→1), y (yön), t (saniye), en (piksel), v (0–1, y aşağı). çıktı: o (önceden çarpılmış saydamlık) */
'use strict';
const GecGL=(fs,ms=950,ses,baska)=>{let g,P,va,dk;return async function(e,n,yon,degis){
  const c=$('#gecis'),o=Math.min(devicePixelRatio||1,1.5),W=Math.round(this.W*o),H=Math.round(this.H*o);
  if(!g){g=GL.ac(c,{preserveDrawingBuffer:false});if(!g){degis();return}P=GL.prog(g,'out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}',
   'in vec2 v;uniform sampler2D a;uniform float p,y,t;uniform vec2 en;out vec4 o;float h1(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*43758.5453);}float gur(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}float bul(vec2 q){return .5*gur(q)+.27*gur(q*2.03+7.)+.15*gur(q*4.1+3.)+.08*gur(q*8.3+1.);}\n'+fs);va=g.createVertexArray()}
  if(g.isContextLost()){g=null;degis();return}
  if(c.width!==W||c.height!==H){c.width=W;c.height=H}
  const R1=this.resim(e,o);if(dk)g.deleteTexture(dk);dk=GL.doku(g,R1);const u=P.u;
  const ciz=(p,t)=>{g.viewport(0,0,W,H);g.disable(g.BLEND);g.useProgram(P.p);g.bindVertexArray(va);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,dk);u.a&&g.uniform1i(u.a,0);u.p&&g.uniform1f(u.p,p);u.y&&g.uniform1f(u.y,yon);u.t&&g.uniform1f(u.t,t);u.en&&g.uniform2f(u.en,W,H);baska&&baska(g,u,this,e,n);g.drawArrays(g.TRIANGLES,0,3)};
  ciz(0,0);c.style.display='block';degis();ses&&ses(yon,n);await oynat(ms,q=>ciz(q,q*ms/1000));c.style.display='none'}};
