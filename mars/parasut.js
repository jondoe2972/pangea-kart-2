/* Mars paraşütü: 80 dilim, 4 halka. Harf → 10 dilim (NASA'nın düzeni). Üç boyutlu kubbe, alttan bakış. */
'use strict';
const HARF=s=>s.toLocaleUpperCase('tr').replace(/[ÇĞİÖŞÜÂÎÛ]/g,h=>({Ç:'C',Ğ:'G',İ:'I',Ö:'O',Ş:'S',Ü:'U',Â:'A',Î:'I',Û:'U'}[h])).replace(/[^A-Z ]/g,'');
const PAR={bit:new Uint8Array(320),
  /* halkalar: her söz öncekinin bittiği yerden başlar (sarmal). Boş yer: bir kez 000, sonra hep 1. */
  koy(L){this.bit.fill(0);let y=0;for(let h=0;h<4;h++){const n=L[h].length,o=h<3?y:0;for(let i=0;i<8;i++){const v=i<n?L[h][i]:i===n?127:1023;for(let b=0;b<10;b++)this.bit[h*80+(o+i*10+b)%80]=v>>(9-b)&1}y+=n*10}}};
const TUR='#ee5b22',AKB='#f7efe2';
/* düz çizim: geçiş, yedek ve afiş için. r: yarıçap, dl: iç boşluk */
function parDuz(x,cx,cy,r,o={}){const S=[.07,.27,.50,.74,.80,1],d=o.don||0,bir=Math.PI/40,ic=o.ic||0;
  for(let h=0;h<4;h++){let a=S[h]+(h===3?.06:0),b=S[h+1];if(h===3){a=.80;b=1}a=Math.max(a,ic)*r;b*=r;if(b<=a)continue;
    for(const renk of[0,1]){x.fillStyle=renk?TUR:AKB;x.beginPath();for(let i=0;i<80;i++){if(PAR.bit[h*80+i]!==renk)continue;const t=d-Math.PI/2+i*bir,u=t+bir+.002;x.moveTo(cx+Math.cos(t)*a,cy+Math.sin(t)*a);x.arc(cx,cy,b,t,u);x.arc(cx,cy,a,u,t,true)}x.fill()}}}
const Cu={iyi:0,ac(c){const g=this.g=GL.ac(c,{antialias:true,alpha:false,preserveDrawingBuffer:true});if(!g)return;this.c=c;
  const ort=`uniform float k,t,sal;uniform vec2 en;uniform vec3 kam;uniform float od;
vec3 yer(float s,float a){float fl=cos(a*40.);float r,y;
 if(s<.72){float q=s/.72;r=mix(.07,1.,q);y=.30*(1.-r*r)+.02*(1.-k);}else{float q=(s-.76)/.24;r=1.+.035*sin(q*3.1);y=-.05-.34*q;}
 float nef=sal*(.05*sin(a*2.+t*7.)+.035*sin(a*3.-t*9.6));r*=mix(.10,1.,k)*(1.+nef*r)*(1.+(1.-k)*.30*fl*r+.012*fl*smoothstep(.2,1.,r));
 y+=(1.-k)*(-.5*r)+sal*.05*sin(a*3.+t*8.)*r+.02*abs(sin(a*40.))*smoothstep(.1,1.,s);
 return vec3(cos(a)*r,y,sin(a)*r);}
vec4 bak(vec3 p){vec2 e=vec2(sin(t*.7)*.10+sin(t*1.9)*.03,cos(t*.53)*.08)*(.22+sal*.8);p.xz+=e*(p.y+2.);vec3 q=p-kam;float d=q.y;return vec4(q.x*od/en.x,-q.z*od/en.y+.02*d,(d-.02)*.5*d/(d+.001)-.02,d);}
`;
  this.p=GL.prog(g,ort+`layout(location=0)in vec2 v;out vec2 u;out vec3 w;void main(){u=v;w=yer(v.x,v.y);gl_Position=bak(w);}`,
  `uniform float k,t,sal,vur,vh,vi;uniform highp usampler2D b;uniform float gun;in vec2 u;in vec3 w;out vec4 o;
void main(){float s=u.x;if(s>.715&&s<.765)discard;float a=u.y/6.2831853*80.;float i=mod(floor(a),80.),f=fract(a);float h=s<.255?0.:s<.485?1.:s<.72?2.:3.;
 float bt=float(texelFetch(b,ivec2(int(i),int(h)),0).r);vec3 c=mix(vec3(.985,.93,.86),vec3(.96,.31,.09),bt);
 vec3 n=normalize(cross(dFdx(w),dFdy(w)));if(n.y>0.)n=-n;vec3 L=normalize(vec3(.55,.75,-.35));
 float ge=.52+.55*max(0.,dot(-n,L))+.16*sin(f*3.14159);/* kumaşın içinden geçen ışık */
 float dk=smoothstep(.035,.0,min(f,1.-f)*.5)+0.;float ha=0.;ha=max(ha,smoothstep(.006,.002,abs(s-.255)));ha=max(ha,smoothstep(.006,.002,abs(s-.485)));ha=max(ha,smoothstep(.70,.712,s)*step(s,.72));ha=max(ha,smoothstep(.775,.767,s)*step(.74,s));ha=max(ha,smoothstep(.988,.996,s));
 c*=ge;c=mix(c,c*.62,dk*.7);c=mix(c,vec3(.93,.80,.62)*ge,ha*.8);
 float secili=step(abs(h-vh),.1)*step(vi*10.-.01,i)*step(i,vi*10.+9.99);c=mix(c,mix(c*.34,c*1.22+.05,secili),vur);
 c=mix(vec3(.86,.55,.35),c,.93);o=vec4(c,1.);}`);
  this.l=GL.prog(g,ort+`layout(location=0)in vec2 v;void main(){vec3 a=yer(1.,v.y),c=vec3(.03,-2.12,.42);gl_Position=bak(mix(a,c,v.x));}`,`uniform float al;out vec4 o;void main(){o=vec4(vec3(.97,.90,.80)*al,al);}`);
  this.z=GL.prog(g,GL.tam,`in vec2 v;uniform float t,oran,hiz;uniform vec2 g0;out vec4 o;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
void main(){vec2 p=(v-.5)*vec2(1.,oran);float r=length(p-g0);vec3 c=mix(vec3(.80,.47,.27),vec3(.55,.27,.15),smoothstep(0.,1.25,length(p)));c+=vec3(1.,.80,.58)*(.55*exp(-r*5.5)+.9*exp(-r*r*160.));
 float a=atan(p.y,p.x),q=length(p);float s=n(vec2(a*9.,q*2.2-t*hiz*2.6))*n(vec2(a*23.,q*3.-t*hiz*4.));c+=vec3(.30,.18,.10)*s*(.25+hiz)*smoothstep(.02,.5,q);c+=(h(gl_FragCoord.xy)-.5)*.02;o=vec4(c,1.);}`);
  const A=96,V=[],I=[];const s=[];for(let i=0;i<=22;i++)s.push(i/22*.72);for(let i=0;i<=8;i++)s.push(.76+i/8*.24);const N=80*6;for(const q of s)for(let j=0;j<=N;j++)V.push(q,j/N*Math.PI*2);
  for(let i=0;i<s.length-1;i++){if(i===22)continue;for(let j=0;j<N;j++){const a=i*(N+1)+j,b=a+N+1;I.push(a,a+1,b,a+1,b+1,b)}}
  this.n=I.length;this.va=g.createVertexArray();g.bindVertexArray(this.va);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array(V),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint32Array(I),g.STATIC_DRAW);
  const LV=[];for(let i=0;i<80;i++)LV.push(0,i/80*6.2831853,1,i/80*6.2831853);this.lv=g.createVertexArray();g.bindVertexArray(this.lv);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array(LV),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);this.bos=g.createVertexArray();
  this.bt=g.createTexture();g.bindTexture(g.TEXTURE_2D,this.bt);for(const q of[g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,q,g.NEAREST);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);this.iyi=g.getError()===0&&!g.isContextLost()},
  yaz(){if(!this.iyi)return;const g=this.g;g.bindTexture(g.TEXTURE_2D,this.bt);g.pixelStorei(g.UNPACK_ALIGNMENT,1);g.texImage2D(g.TEXTURE_2D,0,g.R8UI,80,4,0,g.RED_INTEGER,g.UNSIGNED_BYTE,PAR.bit)},
  /* D:{k açılma, t, sal çalkantı, vur, vh, vi, hiz} */
  ciz(D,W,H,cx=0,cy=0){const g=this.g;if(!this.iyi||g.isContextLost())return;const w=this.c.width,h=this.c.height;g.viewport(0,0,w,h);g.disable(g.DEPTH_TEST);g.disable(g.BLEND);g.useProgram(this.z.p);g.bindVertexArray(this.bos);const z=this.z.u;g.uniform1f(z.t,D.t);g.uniform1f(z.oran,h/w);g.uniform1f(z.hiz,D.hiz);g.uniform2f(z.g0,.30,.42*h/w);g.drawArrays(g.TRIANGLES,0,3);
    if(D.k<=0)return;const m=Math.min(w,h*.62),od=m/w*1.38;const uy=p=>{const u=p.u;g.useProgram(p.p);g.uniform1f(u.k,D.k);g.uniform1f(u.t,D.t);g.uniform1f(u.sal,D.sal);g.uniform2f(u.en,1,h/w);g.uniform3f(u.kam,-cx,-2,cy);g.uniform1f(u.od,od);return u};
    g.clear(g.DEPTH_BUFFER_BIT);g.enable(g.DEPTH_TEST);const u=uy(this.p);g.uniform1f(u.vur,D.vur||0);g.uniform1f(u.vh,D.vh||0);g.uniform1f(u.vi,D.vi||0);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.bt);g.uniform1i(u.b,0);g.bindVertexArray(this.va);g.drawElements(g.TRIANGLES,this.n,g.UNSIGNED_INT,0);
    g.disable(g.DEPTH_TEST);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);const l=uy(this.l);g.uniform1f(l.al,.34);g.bindVertexArray(this.lv);g.drawArrays(g.LINES,0,160);g.disable(g.BLEND)}};
