/* Yaşayan fotoğraf: duman ve alev, elle çizilmiş akış haritasıyla yürür; kamera yakından uzağa çekilir, sarsılır. */
window.Canli=function(cv,LISTE){
const gl=cv.getContext('webgl2',{alpha:false,antialias:false});if(!gl)return null;
const vs=`#version 300 es
in vec2 a;out vec2 v;void main(){v=a*.5+.5;v.y=1.-v.y;gl_Position=vec4(a,0.,1.);}`,
fs=`#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D T,A,Y;uniform vec4 G,R;uniform float t,kv,pr,yv,kar;
vec3 al(vec2 u){vec3 c=texture(T,u).rgb;if(yv>.001){vec2 q=(u-R.xy)/R.zw;vec2 e=min(q,1.-q);float m=smoothstep(0.,.05,min(e.x,e.y))*yv;if(m>0.)c=mix(c,texture(Y,q).rgb,m);}return c;}
void main(){vec2 u=G.xy+(v-.5)*G.zw;vec3 a=texture(A,u).rgb;vec2 f=(a.rg-.5)*2.;f*=step(.02,length(f));
 float p=fract(t),q=fract(t+.5);vec3 c=al(u);
 if(length(f)>.03){vec3 x=al(u-f*p*kv),y=al(u-f*q*kv);c=mix(x,y,abs(p*2.-1.));}
 float k=.5+.5*sin(t*31.)*sin(t*47.+1.7);c*=1.+pr*a.b*(.10+.16*k);c+=vec3(1.,.72,.38)*pr*a.b*a.b*.05*k;
 o=vec4(c*kar,1.);}`;
const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(x));return x},P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,vs));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(P);gl.useProgram(P);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const l=gl.getAttribLocation(P,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);
const U={};for(const n of['T','A','Y','G','R','t','kv','pr','yv','kar'])U[n]=gl.getUniformLocation(P,n);gl.uniform1i(U.T,0);gl.uniform1i(U.A,1);gl.uniform1i(U.Y,2);
const dk={};let ol=0;
function yuk(ad){if(dk[ad])return dk[ad];const t=dk[ad]={t:gl.createTexture(),ok:0};gl.bindTexture(gl.TEXTURE_2D,t.t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,1,1,0,gl.RGB,gl.UNSIGNED_BYTE,new Uint8Array([ad[0]=='a'?128:6,ad[0]=='a'?128:6,0]));
 const m=new Image;m.onload=()=>{if(ol)return;gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);gl.bindTexture(gl.TEXTURE_2D,t.t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,m);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);t.ok=1};m.src='apollo/'+ad+UZANTI_(ad);return t}
LISTE.forEach(k=>{yuk(k.f);yuk(k.a);k.y&&yuk(k.y)});
let W=1,H=1;
return{boy(w,h,q){W=w;H=h;cv.width=Math.round(w*q);cv.height=Math.round(h*q);gl.viewport(0,0,cv.width,cv.height)},
 hazir:k=>dk[LISTE[k].f].ok&&(!LISTE[k].y||dk[LISTE[k].y].ok),
 // cx,cy: bakılan nokta, z: büyütme, t: akış zamanı, g: alev gücü, sx,sy: sarsıntı
 ciz(i,cx,cy,z,t,g,sx=0,sy=0,kar=1){const k=LISTE[i],R=1180/2214,e=W/H;let gw=e>R?1:e/R,gh=e>R?R/e:1;gw/=z;gh/=z;cx=Math.min(1-gw/2,Math.max(gw/2,cx))+sx*gw;cy=Math.min(1-gh/2,Math.max(gh/2,cy))+sy*gh;
  gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,dk[k.f].t);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,dk[k.a].t);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,dk[k.y||k.f].t);
  gl.uniform4f(U.G,cx,cy,gw,gh);const r=k.r||[0,0,1,1];gl.uniform4f(U.R,...r);gl.uniform1f(U.yv,k.y?Math.min(1,Math.max(0,(z-1.15)/.6)):0);gl.uniform1f(U.t,t*k.hz);gl.uniform1f(U.kv,k.kv*g);gl.uniform1f(U.pr,g);gl.uniform1f(U.kar,kar);gl.drawArrays(gl.TRIANGLES,0,3)},
 bitir(){ol=1;gl.getExtension('WEBGL_lose_context')?.loseContext()}}};
