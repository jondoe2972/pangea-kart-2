/* Ay tozu: parmak, gerçek yükseklik alanını kazar; güneş fotoğraftakiyle aynı yerden vurur, kenarlar kabarır, çukur gölgede kalır. */
window.Toz=function(cv,foto,hazir){
const gl=cv.getContext('webgl2',{alpha:false,antialias:false});if(!gl)return null;gl.getExtension('EXT_color_buffer_float');gl.getExtension('OES_texture_float_linear');
const N=512,M=Math.round(N*2214/1180),A=new Float32Array(N*M);
// pütür: 128'lik döşenen yumuşak gürültü
const NZ=(()=>{const q=128,a=new Float32Array(q*q);for(const[k,g]of[[1,.30],[3,.55],[7,.60]]){let b=new Float32Array(q*q).map(()=>Math.random()*2-1);for(let t=0;t<2;t++){const c=new Float32Array(q*q);for(let y=0;y<q;y++)for(let x=0;x<q;x++){let v=0;for(let i=-k;i<=k;i++)v+=t?b[y*q+((x+i+q)%q)]:b[((y+i+q)%q)*q+x];c[y*q+x]=v/Math.sqrt(2*k+1)}b=c}for(let i=0;i<a.length;i++)a[i]+=b[i]*g}return(x,y)=>a[(y&127)*128+(x&127)]})();
const vs=`#version 300 es
in vec2 a;out vec2 v;void main(){v=a*.5+.5;v.y=1.-v.y;gl_Position=vec4(a,0.,1.);}`,
fs=`#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D F,Y;uniform vec2 S,O;uniform vec2 G;
float h(vec2 u){return texture(Y,u).r;}
float r1(vec2 p){p=fract(p*vec2(.1031,.1127));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float gn(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return mix(mix(r1(i),r1(i+vec2(1,0)),f.x),mix(r1(i+vec2(0,1)),r1(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 u=O+(v-.5)*S;vec3 c=texture(F,u).rgb;vec2 e=1./vec2(${N}.,${M}.);float z=h(u);
 float ax=(h(u+vec2(e.x*1.5,0.))-h(u-vec2(e.x*1.5,0.)))/3.,ay=(h(u+vec2(0.,e.y*1.5))-h(u-vec2(0.,e.y*1.5)))/3.;
 float kaz=clamp(abs(z)*1.6+length(vec2(ax,ay))*3.,0.,1.);
 if(kaz>.004){float n=(gn(u*vec2(290.,545.))-.5)*.55+(gn(u*vec2(640.,1200.))-.5)*.4;
  vec2 L=normalize(G);float eg=dot(vec2(ax,ay),L);float dif=clamp(.40+eg*2.9+n*.16*kaz,.05,1.08);
  // kısa gölge yürüyüşü: güneşe doğru bak, daha yüksek kenar var mı
  float g=1.;for(int i=1;i<15;i++){float s=float(i)*1.15;float q=h(u-L*e*s)-z-s*.066;g=min(g,1.-clamp(q*5.,0.,1.));}
  vec3 t=textureLod(F,u,3.5).rgb;vec3 y=mix(vec3(.47,.465,.45),vec3(dot(t,vec3(.333))),.25)*dif/.44;y*=mix(.05,1.,g);c=mix(c,y*mix(1.,clamp(dot(c,vec3(.333))/max(dot(t,vec3(.333)),.10),.4,1.5),.35),smoothstep(.02,.30,kaz));}
 o=vec4(c,1.);}`;
const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(x));return x},P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,vs));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(P);gl.useProgram(P);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(P,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
const U={};for(const n of['F','Y','S','O','G'])U[n]=gl.getUniformLocation(P,n);gl.uniform1i(U.F,0);gl.uniform1i(U.Y,1);gl.uniform2f(U.G,-.62,.36);
const tF=gl.createTexture(),tY=gl.createTexture(),ay=(f)=>{for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,f],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v)};
let W=1,H=1,S=[1,1],O=[.5,.5],ok=0,kir=[1e9,1e9,-1,-1];
gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,tY);gl.texStorage2D(gl.TEXTURE_2D,1,gl.R16F,N,M);ay(gl.LINEAR);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,N,M,gl.RED,gl.FLOAT,A);
const m=new Image;m.onload=()=>{gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tF);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,m);gl.generateMipmap(gl.TEXTURE_2D);ay(gl.LINEAR_MIPMAP_LINEAR);ok=1;o.ciz();hazir&&hazir()};m.src=foto;
const isle=(x,y)=>[(O[0]+(x/W-.5)*S[0])*N,(O[1]+(y/H-.5)*S[1])*M];
// yuvarlak uçla kaz: ortası çöker, kenara küçük bir set birikir
function kaz(cx,cy,r,d){const R=r*2.05,x0=Math.max(0,cx-R|0),x1=Math.min(N-1,cx+R+1|0),y0=Math.max(0,cy-R|0),y1=Math.min(M-1,cy+R+1|0);for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const q=Math.hypot(x-cx,y-cy)/r;if(q>2)continue;const i=y*N+x;if(q<1){const h=-d*Math.pow(1-q*q,.55)*(1+.085*NZ(x,y));if(A[i]>h)A[i]+=(h-A[i])*.85}else{const h=d*.17*Math.exp(-((q-1.26)*(q-1.26))*11)*Math.max(0,.62+.52*NZ(x+37,y+61));if(A[i]<h&&A[i]>-.06*d)A[i]=h}}
 kir=[Math.min(kir[0],x0),Math.min(kir[1],y0),Math.max(kir[2],x1),Math.max(kir[3],y1)]}
const o={N,M,A,
 boy(w,h,q){W=w;H=h;cv.width=Math.round(w*q);cv.height=Math.round(h*q);gl.viewport(0,0,cv.width,cv.height);const R=1180/2214,e=w/h;S=[e>R?1:e/R,e>R?R/e:1];o.ciz()},
 cizgi(x0,y0,x1,y1,r=11,d=1){const a=isle(x0,y0),b=isle(x1,y1),k=N*S[0]/W,n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/(r*k*.28)));for(let i=0;i<=n;i++)kaz(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n,r*k,d)},
 yukle(){kir=[0,0,N-1,M-1]},duzle(){A.fill(0);o.yukle();o.ciz()},
 sol(k){let v=0;for(let i=0;i<A.length;i++)if(A[i]){A[i]*=k;if(Math.abs(A[i])<.01)A[i]=0;else v=1}o.yukle();return v},
 ciz(){if(!ok)return;if(kir[2]>=0){gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,tY);const y0=kir[1],n=kir[3]-y0+1;gl.texSubImage2D(gl.TEXTURE_2D,0,0,y0,N,n,gl.RED,gl.FLOAT,A,y0*N);kir=[1e9,1e9,-1,-1]}gl.uniform2f(U.S,...S);gl.uniform2f(U.O,...O);gl.drawArrays(gl.TRIANGLES,0,3)},
 bitir(){gl.getExtension('WEBGL_lose_context')?.loseContext()}};return o};
