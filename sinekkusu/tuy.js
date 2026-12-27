/* Boğaz tüyü: boya yok, renk ışığın açısından doğar. Parmak = ışık. */
'use strict';
class Tuy{
  constructor(c){this.c=c}
  async kur(u){const g=this.g=GL.ac(this.c,{preserveDrawingBuffer:true});if(!g)return;this.va=g.createVertexArray();this.p=GL.prog(g,'out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}',`in vec2 v;uniform vec2 en,l,iz,kay;uniform float t,ol,ac;uniform sampler2D r;out vec4 o;
float lu(vec3 c){return dot(c,vec3(.3,.55,.15));}
vec3 spek(float x){return .5+.5*cos(6.28318*(x+vec3(0.,.33,.62)));}
void main(){vec2 q=(v*en-kay)/ol;/* resim pikseli 0..1 */vec2 u=q/iz;vec2 uu=clamp(u,.001,.999);vec3 c=texture(r,uu).rgb;vec2 px=1.6/iz;
 /* yakut maske */vec3 cb=textureLod(r,uu,3.).rgb*.6+c*.4;float ks=cb.r-max(cb.g*1.25,cb.b*1.05);float mk=smoothstep(.07,.20,ks)*smoothstep(.36,.41,u.y)*(1.-smoothstep(.86,.90,u.y))*smoothstep(.34,.39,u.x)*(1.-smoothstep(.86,.90,u.x));
 float L=lu(c);vec2 gr=vec2(lu(texture(r,uu+vec2(px.x,0.)).rgb)-lu(texture(r,uu-vec2(px.x,0.)).rgb),lu(texture(r,uu+vec2(0.,px.y)).rgb)-lu(texture(r,uu-vec2(0.,px.y)).rgb));
 /* boğaz bir silindir: her tüy biraz başka yöne bakar */vec2 m=vec2(.615,.62);vec2 b=(u-m)/vec2(.24,.27);vec3 n=normalize(vec3(b.x*.95+gr.x*2.2,b.y*.75+gr.y*2.2,1.1));vec2 lq=(l*en-kay)/ol/iz;vec3 li=normalize(vec3((lq-u)*vec2(iz.x/iz.y,1.)*1.7,.85));vec3 hv=normalize(li+vec3(0.,0.,1.));float f=pow(max(dot(n,hv),0.),11.);float y=smoothstep(.10,.80,f);
 float rk=max(c.r,.02);float dok=clamp(.5+(lu(c)-lu(textureLod(r,uu,4.).rgb))*5.,.0,1.)*.65+.35*smoothstep(.2,1.,rk);vec3 koyu=vec3(.022,.026,.024)+vec3(.075,.10,.075)*dok*dok;vec3 kor=mix(vec3(.62,.0,.12),vec3(1.,.09,.10),y)*(.30+1.0*dok);kor=mix(kor,vec3(1.,.50,.14)*(.35+dok),smoothstep(.86,1.,f)*.5);kor+=vec3(1.,.30,.62)*smoothstep(.18,.42,f)*(1.-smoothstep(.42,.72,f))*.42*dok;vec3 tuy=mix(koyu,kor*1.10,y);
 /* sırt ve baş: yeşil ışıltı */float ye=smoothstep(.0,.10,c.g-max(c.r*.98,c.b*1.2))*(1.-smoothstep(.40,.46,u.y))*smoothstep(.30,.40,u.x)*(1.-smoothstep(.84,.90,u.x))*(1.-smoothstep(.0,.03,.27-u.y));float dl=distance((lq-u)*vec2(iz.x/iz.y,1.),vec2(0.));float isik=.34+1.0*exp(-dl*dl*3.2);
 vec3 z=c*isik;z=mix(z,z*vec3(.7,1.5,.8)+vec3(.0,.10,.02)*isik,ye*.5*exp(-dl*dl*6.));vec3 s=mix(z,tuy*(.75+.25*isik),mk);
 vec2 ke=smoothstep(vec2(0.),vec2(.06),u)*smoothstep(vec2(0.),vec2(.06),1.-u);if(u.y<0.||u.y>1.||u.x<0.||u.x>1.)s=c*isik;o=vec4(mix(s,c,ac),1.);}`);try{const i=await GL.yuk(u);this.d=GL.doku(g,i,{mip:1});this.iz=[i.naturalWidth,i.naturalHeight];this.iyi=1}catch(_){}}
  ciz(l,t,ust,ac=0){const g=this.g,W=this.c.width,H=this.c.height;if(!this.iyi||g.isContextLost())return;const h=H*(1-ust),ol=Math.max(W/this.iz[0],h/this.iz[1]);const x=kis(W*.5-this.iz[0]*ol*.60,W-this.iz[0]*ol,0),y=H-this.iz[1]*ol*(1);g.viewport(0,0,W,H);g.useProgram(this.p.p);g.bindVertexArray(this.va);const u=this.p.u;g.uniform2f(u.en,W,H);g.uniform2f(u.l,...l);g.uniform2f(u.iz,...this.iz);g.uniform2f(u.kay,x,y);g.uniform1f(u.ol,ol);g.uniform1f(u.t,t);g.uniform1f(u.ac,ac);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.d);g.uniform1i(u.r,0);g.drawArrays(g.TRIANGLES,0,3)}
}
