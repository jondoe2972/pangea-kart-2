/* İniş arazisi: Kartal'ın indiği gerçek yer (uydu fotoğrafından), 10,8 derecelik sabah güneşiyle. */
window.Inis=function(cv,YER,hazir){
const gl=cv.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'});if(!gl)return null;
const NX=120,NY=300,L=YER.L,af=gl.getExtension('EXT_texture_filter_anisotropic');
const vs=`#version 300 es
precision highp float;
in vec2 a;uniform vec2 C,f,r;uniform float zc,F,en,y0,dn,df,L,lo,hi;uniform sampler2D Y;out vec3 w;out float d;
float yk(vec2 p){vec2 u=p/L*512.-.5,i=floor(u),t=u-i;t=t*t*(3.-2.*t);vec4 q;for(int k=0;k<4;k++){ivec2 o=ivec2(k&1,k>>1);ivec2 j=ivec2(mod(i+vec2(o),512.));vec2 s=texelFetch(Y,j,0).rg*255.;q[k]=(s.r*256.+s.g)/65535.;}return lo+(hi-lo)*mix(mix(q.x,q.y,t.x),mix(q.z,q.w,t.x),t.y);}
void main(){float D=dn*pow(df/dn,a.y),X=a.x*1.2*en*D/F;vec2 p=C+f*D+r*X;vec2 m=smoothstep(vec2(0.),vec2(50.),p)*(1.-smoothstep(vec2(L-50.),vec2(L),p));
 float z=yk(p)*(1.-smoothstep(1500.,3000.,D));z-=D*D/3474800.;w=vec3(p,z);d=D;gl_Position=vec4(F*X/en,y0*D+F*(z-zc),(D-dn)/(df-dn)*D*1.998-D*.999,D);}`;
const fs=`#version 300 es
precision highp float;precision highp int;
in vec3 w;in float d;uniform sampler2D T0,Tg,T1,T2,M;uniform vec3 P;uniform vec2 C;uniform float zc,L,toz,sn,isi;out vec4 o;
const float cE=.98229,sE=.18738;
float h1(vec2 p){p=fract(p*vec2(.1031,.1127));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float gn(vec2 p){vec2 i=floor(p),t=p-i;t=t*t*(3.-2.*t);return mix(mix(h1(i),h1(i+vec2(1,0)),t.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),t.x),t.y);}
void main(){vec2 p=w.xy,e=min(p,L-p);float ic=smoothstep(6.,60.,min(e.x,e.y));
 float g=texture(Tg,p/L).r;float a=mix(mix(g,sqrt(g*texture(Tg,p/L*.37+.3).r),smoothstep(900.,2600.,d)),texture(T0,p/L).r,ic)/.36;
 float b=texture(T1,p/64.).r/.375,c=texture(T2,p/3.2).r/.375;
 b=mix(b,1.,smoothstep(160.,700.,d)*.8);c=mix(c,1.,smoothstep(16.,60.,d));
 float I=a*mix(1.,b,.92)*mix(1.,c,.85);
 // Kartal'ın gölgesi: güneş ışını, aracın düzlemini nerede kesiyor
 float t=(P.x-p.x)/cE;float go=0.,hal=0.;
 vec3 v=normalize(vec3(p-C,w.z-zc));vec3 s0=vec3(-cE,0.,-sE);
 if(t>0.){vec2 q=vec2(.5-(p.y-P.y)/10.2,(w.z+t*sE-P.z)/9.4);float bl=t*.0093*25.;go=q.y<1.&&q.y>-.2?textureLod(M,vec2(q.x,1.-q.y),clamp(log2(max(bl,1.)),0.,7.)).r:0.;}
 vec3 u=normalize(vec3(P.xy-C,P.z+3.5-zc));hal=exp(-max(0.,1.-dot(v,s0))*26.);
 I*=1.+.42*hal;I*=1.-.965*go;
 // toz: motorun altından dışarı, yere yapışık
 if(toz>0.){vec2 q=p-P.xy;float R=length(q)+.001,an=atan(q.y,q.x);float n=gn(vec2(an*21.,log(R)*3.1-sn*4.2))*.6+gn(vec2(an*57.,log(R)*4.7-sn*6.5))*.4;float k=toz*smoothstep(70.,6.,R)*smoothstep(.2,.78,n+toz*.32-.1);I=mix(I,1.15+.35*n,clamp(k,0.,.94));}
 float ph=dot(v,s0)*.5+.5;I*=mix(.86,1.12,ph);
 vec3 k=vec3(1.,.976,.93)*I*.36*isi;k=1.-exp(-k*1.55);k=pow(k,vec3(.86))*1.06;
 k+=(h1(gl_FragCoord.xy+sn*37.)-.5)*.028;o=vec4(k,1.);}`;
const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(x));return x};
const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.bindAttribLocation(pr,0,'a');gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))console.error(gl.getProgramInfoLog(pr));gl.useProgram(pr);
const U={};for(let i=gl.getProgramParameter(pr,gl.ACTIVE_UNIFORMS)-1;i>=0;i--){const n=gl.getActiveUniform(pr,i).name;U[n]=gl.getUniformLocation(pr,n)}
const A=new Float32Array((NX+1)*(NY+1)*2),I=new Uint32Array(NX*NY*6);let k=0;for(let j=0;j<=NY;j++)for(let i=0;i<=NX;i++){A[k++]=i/NX*2-1;A[k++]=j/NY}
k=0;for(let j=NY-1;j>=0;j--)for(let i=0;i<NX;i++){const a=j*(NX+1)+i,b=a+NX+1;I.set([a,a+1,b,b,a+1,b+1],k);k+=6}
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,A,gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,I,gl.STATIC_DRAW);gl.enable(gl.DEPTH_TEST);gl.clearColor(.012,.012,.016,1);
const ad=['T0','Tg','T1','T2','Y','M','K'],dos=['t0','tg','t1','t2','y0','lm','kaya'];let kalan=7;const YZ=new Float32Array(512*512);
ad.forEach((n,i)=>{if(U[n])gl.uniform1i(U[n],i);const m=new Image;m.onload=()=>{if(!gl)return;gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);
  if(n=='Y'){gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,m);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
    const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(m,0,0);const q=x.getImageData(0,0,512,512).data;for(let j=0;j<YZ.length;j++)YZ[j]=YER.lo+(YER.hi-YER.lo)*(q[j*4]*256+q[j*4+1])/65535}
  else if(n=='M'){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillRect(0,0,256,256);x.globalCompositeOperation='source-over';x.drawImage(m,2,2,252,252);const q=x.getImageData(0,0,256,256),e=document.createElement('canvas');e.width=e.height=256;const z=e.getContext('2d',{willReadFrequently:true});z.drawImage(m,2,2,252,252);const s=z.getImageData(0,0,256,256);for(let j=0;j<s.data.length;j+=4)s.data[j]=s.data[j+1]=s.data[j+2]=s.data[j+3],s.data[j+3]=255;x.putImageData(s,0,0);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)}
  else if(n=='K'){gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,m);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)}
  else{gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,m);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);if(af)gl.texParameterf(gl.TEXTURE_2D,af.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(12,gl.getParameter(af.MAX_TEXTURE_MAX_ANISOTROPY_EXT)))}
  if(!--kalan){kayaKur();hazir&&hazir()}};m.src='apollo/'+dos[i]+UZANTI_(dos[i])});
// ---- kayalar: gerçek taramalardan çekilmiş şeffaf kareler
const vk=`#version 300 es
precision highp float;in vec2 a;in vec4 b;in float c;uniform vec2 C,f,r;uniform float zc,F,en,y0,dn,df;out vec2 u;out float d;
void main(){vec2 e=b.xy-C;float D=dot(e,f),X=dot(e,r);float s=b.w*1.25;X+=(a.x-.5)*s;float Z=b.z+(a.y-.248)*s-D*D/3474800.;d=D;float m=mod(c,4.),n=floor(c/4.);u=vec2((m+clamp(a.x,.004,.996))/4.,(n+1.-clamp(a.y,.004,.996))/2.);gl_Position=D<1.5?vec4(2.,2.,2.,1.):vec4(F*X/en,y0*D+F*(Z-zc),((D-1.8*b.w-dn)/(df-dn)*1.998-.999)*D,D);}`,
fk=`#version 300 es
precision highp float;in vec2 u;in float d;uniform sampler2D K;uniform float isi;out vec4 o;void main(){vec4 q=texture(K,u);if(q.a<.03)discard;vec3 k=pow(q.rgb/max(q.a,.02),vec3(1.12))*1.02*isi;o=vec4(k*q.a,q.a);}`;
const pk=gl.createProgram();gl.attachShader(pk,sh(gl.VERTEX_SHADER,vk));gl.attachShader(pk,sh(gl.FRAGMENT_SHADER,fk));['a','b','c'].forEach((n,i)=>gl.bindAttribLocation(pk,i,n));gl.linkProgram(pk);if(!gl.getProgramParameter(pk,gl.LINK_STATUS))console.error(gl.getProgramInfoLog(pk));
const V={};for(let i=gl.getProgramParameter(pk,gl.ACTIVE_UNIFORMS)-1;i>=0;i--){const n=gl.getActiveUniform(pk,i).name;V[n]=gl.getUniformLocation(pk,n)}
const vaK=gl.createVertexArray(),bK=gl.createBuffer(),nK=YER.kaya.length,KD=new Float32Array(nK*5);
const kayaKur=()=>{const psi=20*Math.PI/180,f=[-Math.cos(psi),-Math.sin(psi)];const q=YER.kaya.map((k,i)=>({k,i,d:k[0]*f[0]+k[1]*f[1]})).sort((a,b)=>b.d-a.d);q.forEach((e,j)=>{KD.set([e.k[0],e.k[1],o.yer(e.k[0],e.k[1]),e.k[2]*1.12,e.i*5%8],j*5)});
 gl.bindVertexArray(vaK);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
 gl.bindBuffer(gl.ARRAY_BUFFER,bK);gl.bufferData(gl.ARRAY_BUFFER,KD,gl.STATIC_DRAW);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,4,gl.FLOAT,false,20,0);gl.vertexAttribDivisor(1,1);gl.enableVertexAttribArray(2);gl.vertexAttribPointer(2,1,gl.FLOAT,false,20,16);gl.vertexAttribDivisor(2,1);gl.bindVertexArray(null)};
const psi=20*Math.PI/180,f=[-Math.cos(psi),-Math.sin(psi)],r=[Math.sin(psi),-Math.cos(psi)],F=1.72;let W=0,H=0;
const o={f,r,F,D:24,psi,
 yer(x,y){const u=x/L*512-.5,v=y/L*512-.5,i=Math.floor(u),j=Math.floor(v),a=u-i,b=v-j,g=(p,q)=>YZ[((q%512+512)%512)*512+(p%512+512)%512];return(g(i,j)*(1-a)+g(i+1,j)*a)*(1-b)+(g(i,j+1)*(1-a)+g(i+1,j+1)*a)*b},
 boy(w,h,q){W=w;H=h;cv.width=Math.round(w*q);cv.height=Math.round(h*q);gl.viewport(0,0,cv.width,cv.height)},
 // P: aracın ayak noktası (x,y,z mutlak), y0: ufkun ekran yeri (-1..1), kz: kameranın ayaklara göre yüksekliği
 ciz(P,y0,kz,toz,sn,isi=1){gl.useProgram(pr);gl.bindVertexArray(null);const C=[P[0]-f[0]*o.D,P[1]-f[1]*o.D],zg=o.yer(C[0],C[1]),zc=Math.max(P[2]+kz,zg+.6),en=W/H;o.C=C;o.zc=zc;o.y0=y0;o.en=en;const alt=Math.max(.5,zc-zg);
  gl.uniform2f(U.C,C[0],C[1]);gl.uniform2f(U.f,f[0],f[1]);gl.uniform2f(U.r,r[0],r[1]);gl.uniform1f(U.zc,zc);gl.uniform1f(U.F,F);gl.uniform1f(U.en,en);gl.uniform1f(U.y0,y0);
  const dn=Math.max(1.6,(alt-6)*F/(1.04+y0)*.8);gl.uniform1f(U.dn,dn);gl.uniform1f(U.df,26000);gl.uniform1f(U.L,L);gl.uniform1f(U.lo,YER.lo);gl.uniform1f(U.hi,YER.hi);gl.uniform3f(U.P,P[0],P[1],P[2]);gl.uniform1f(U.toz,toz);gl.uniform1f(U.sn,sn);gl.uniform1f(U.isi,isi);
  gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.drawElements(gl.TRIANGLES,I.length,gl.UNSIGNED_INT,0);
  gl.useProgram(pk);gl.uniform1i(V.K,6);gl.uniform2f(V.C,C[0],C[1]);gl.uniform2f(V.f,f[0],f[1]);gl.uniform2f(V.r,r[0],r[1]);gl.uniform1f(V.zc,zc);gl.uniform1f(V.F,F);gl.uniform1f(V.en,en);gl.uniform1f(V.y0,y0);gl.uniform1f(V.isi,isi);gl.uniform1f(V.dn,dn);gl.uniform1f(V.df,26000);
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);gl.bindVertexArray(vaK);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,nK);gl.bindVertexArray(null);gl.depthMask(true);gl.disable(gl.BLEND)},
 // dünya noktasını ekrana düşür (0..1, 0..1), arkadaysa null
 nokta(x,y,z){const a=x-o.C[0],b=y-o.C[1],d=a*f[0]+b*f[1];if(d<1)return null;const X=a*r[0]+b*r[1];return[.5+.5*F*X/d/o.en,.5-.5*(o.y0+F*(z-d*d/3474800-o.zc)/d),d]},
 bitir(){gl.getExtension('WEBGL_lose_context')?.loseContext()}};
return o};
