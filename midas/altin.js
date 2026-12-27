/* altin.js: fotoğraftan kabartma çıkarır, altın gibi parlatır. Dokunulan yerden yayılır, suyla akıp gider. */
'use strict';
const ALTIN=`vec3 rampa(float v){v=clamp(v,0.,1.);vec3 a=vec3(.10,.035,.008),b=vec3(.46,.22,.035),c=vec3(.88,.58,.13),d=vec3(1.,.86,.46),e=vec3(1.,.985,.86);return v<.3?mix(a,b,v/.3):v<.58?mix(b,c,(v-.3)/.28):v<.82?mix(c,d,(v-.58)/.24):mix(d,e,(v-.82)/.18);}
float hh(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*43758.5453);}float gg(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+1.),f.x),f.y);}`;
class Altin{
  constructor(c){this.c=c;this.s=[];this.su=0;this.x=.5;this.y=.5}
  kur(){const g=this.g=GL.ac(this.c,{preserveDrawingBuffer:true});if(!g)return;this.va=g.createVertexArray();this.P=GL.prog(g,'out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}',
`in vec2 v;out vec4 o;uniform sampler2D r,h;uniform vec2 en,rn,yer;uniform vec3 s[32];uniform int n;uniform float t,su,A;uniform vec2 eg;${ALTIN}
vec3 kab(vec2 u){vec4 q=texture(h,u);return q.rgb;}float H(vec2 u){vec3 q=kab(u);return q.r*.10+q.g*.42+q.b*1.25;}
void main(){vec2 S=en/rn;float k=max(S.x,S.y);vec2 u=(v*en-(en-rn*k)*yer)/(rn*k);
 float ak=su*1.35-v.y-.05+.05*sin(v.x*9.+t*2.)+.03*sin(v.x*23.-t*3.);float yu=su>0.?smoothstep(0.,.02,ak):0.;float kn=su>0.?exp(-abs(ak)*16.):0.;
 vec2 w=vec2(gg(vec2(v.x*22.,v.y*7.-t*3.))-.5,gg(vec2(v.x*18.+9.,v.y*8.-t*4.))-.5)*kn*.05;u+=w;
 vec3 f=texture(r,u).rgb;float l=dot(f,vec3(.3,.59,.11));vec2 e=vec2(1./560.);e.x*=rn.y/rn.x;
 float hx=H(u+vec2(e.x,0))-H(u-vec2(e.x,0)),hy=H(u+vec2(0,e.y))-H(u-vec2(0,e.y));vec2 e2=e*4.;float bx=H(u+vec2(e2.x,0))-H(u-vec2(e2.x,0)),by=H(u+vec2(0,e2.y))-H(u-vec2(0,e2.y));
 vec3 nn=normalize(vec3(-(hx*7.+bx*4.),(hy*7.+by*4.),1.));vec3 L=normalize(vec3(-.45+eg.x,.65+eg.y,.62));float d=dot(nn,L);vec3 R0=reflect(vec3(0,0,-1),nn);float ba=sin((R0.x*1.1+R0.y*1.7+eg.x*1.2)*4.6+l*2.4);
 float V=.20+l*.46+d*.24+ba*.13+(hx+hy)*1.2;vec3 au=rampa(V);au+=vec3(1.,.93,.7)*pow(max(d,0.),46.)*.75;au+=vec3(1.,.8,.4)*pow(max(dot(nn,normalize(vec3(.7-eg.x,-.3,.45))),0.),22.)*.18;
 vec2 hc=floor(v*en/9.);float pi=hh(hc);if(pi>.985){vec2 q=fract(v*en/9.)-.5;float z=pow(max(0.,sin(t*(1.+pi*40.-39.)*2.+pi*900.)),12.);au+=vec3(1.,.96,.8)*z*max(0.,.035/(abs(q.x)*abs(q.y)*14.+.03)-.12)*exp(-dot(q,q)*14.);}
 vec2 p=vec2(v.x,v.y*A);float m=9.;for(int i=0;i<n;i++)m=min(m,length(p-s[i].xy)-s[i].z);m+=(gg(p*9.)-.5)*.10+(gg(p*34.)-.5)*.035+(l-.5)*.05;
 float al=n>0?smoothstep(.012,-.012,m):0.;float on=n>0?exp(-abs(m)*34.):0.;al*=1.-yu;on*=1.-yu;
 vec3 c=mix(f,au,al)+vec3(1.,.72,.28)*on*.9;if(su>0.){float z=smoothstep(.45,.0,abs(ak+.12));float se=gg(vec2(v.x*60.,v.y*5.-t*5.));c+=rampa(.75)*z*smoothstep(.62,.9,se)*(1.-yu)*.45;c=mix(c,vec3(.72,.93,.95),kn*.55*gg(vec2(v.x*30.,v.y*30.-t*6.)));}
 o=vec4(c,1.);}`);this.iyi=1}
  resim(i,yx=.5,yy=.5){const g=this.g,W=i.width||i.naturalWidth,H=i.height||i.naturalHeight,b=(w,k)=>{const c=document.createElement('canvas');c.width=w;c.height=Math.max(2,Math.round(w*H/W));const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(k,0,0,c.width,c.height);return c};const a=b(512,i);let m=b(256,a);m=b(128,m);let z=b(64,m);z=b(30,z);const geri=k=>{let q=k;for(const w of[k.width*2,k.width*4,512]){if(w<=512)q=b(w,q)}return q};const c=document.createElement('canvas');c.width=512;c.height=a.height;const x=c.getContext('2d',{willReadFrequently:true}),al=k=>{x.drawImage(k,0,0,c.width,c.height);return x.getImageData(0,0,c.width,c.height).data};const d1=al(a),d2=al(geri(m)),d3=al(geri(z)),o=x.createImageData(c.width,c.height),l=(d,j)=>d[j]*.3+d[j+1]*.59+d[j+2]*.11;for(let j=0;j<o.data.length;j+=4){o.data[j]=l(d1,j);o.data[j+1]=l(d2,j);o.data[j+2]=l(d3,j);o.data[j+3]=255}x.putImageData(o,0,0);
    if(this.d){g.deleteTexture(this.d);g.deleteTexture(this.h)}this.d=GL.doku(g,i);this.h=GL.doku(g,c);this.rn=[W,H];this.yer=[yx,yy];this.s=[];this.su=0}
  boyut(M){if(!this.iyi)return;tuval(this.c,M,1.6);this.A=M.H/M.W}
  dok(x,y,r=.015){const y2=y*this.A,k=this.s[this.s.length-1];if(k&&Math.hypot(k[0]-x,k[1]-y2)<.05)return;if(this.s.length<32)this.s.push([x,y2,r]);this.su=0}
  oran(){let m=0;const N=14;for(let i=0;i<N;i++)for(let j=0;j<N;j++){const x=(i+.5)/N,y=(j+.5)/N*this.A;if(this.s.some(q=>Math.hypot(q[0]-x,q[1]-y)<q[2]))m++}return m/N/N}
  ciz(t,eg=[0,0]){const g=this.g,u=this.P.u;if(!this.d)return;g.viewport(0,0,this.c.width,this.c.height);g.useProgram(this.P.p);g.bindVertexArray(this.va);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,this.d);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,this.h);g.uniform1i(u.r,0);g.uniform1i(u.h,1);g.uniform2f(u.en,this.c.width,this.c.height);g.uniform2f(u.rn,...this.rn);g.uniform2f(u.yer,...this.yer);g.uniform1f(u.t,t);g.uniform1f(u.su,this.su);g.uniform1f(u.A,this.A);g.uniform2f(u.eg,...eg);g.uniform1i(u.n,this.s.length);const f=new Float32Array(96);this.s.forEach((q,i)=>f.set(q,i*3));g.uniform3fv(u.s,f);g.drawArrays(g.TRIANGLES,0,3)}
}
