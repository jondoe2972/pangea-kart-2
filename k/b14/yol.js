/* yol.js: parmakla gezilen uydu küresi (sayfa türü "yol"). Kendi kendine ilerlemez; kullanıcı çubuğu, küreyi ya da düğmeleri kullanır. */
$$('section.yol').forEach(z=>{
 const D=JSON.parse(z.dataset.yol),fig=$('figure',z),c1=$('.kure',z),c2=$('.cizgi',z),x2=c2.getContext('2d'),T=$$('.yigin>*',z),B=$$('.bal',z),ray=$('.ray',z),bas=$('b',ray),IZ=$('u',ray),N=D.d.length,r=Math.PI/180;
 const vek=a=>{const p=a[0]*r,l=a[1]*r;return[Math.cos(p)*Math.sin(l),Math.sin(p),Math.cos(p)*Math.cos(l)]},ara=(a,b)=>Math.acos(sin(-1,1,a[0]*b[0]+a[1]*b[1]+a[2]*b[2])),kay=(a,b,t)=>{const w=ara(a,b);if(w<1e-6)return a;const s=Math.sin(w),p=Math.sin((1-t)*w)/s,q=Math.sin(t*w)/s;return[a[0]*p+b[0]*q,a[1]*p+b[1]*q,a[2]*p+b[2]*q]};
 const P=D.p.map(vek),Q=[P[0]],U=[0],DUR=[];let boy=0;if(D.d[0]===0)DUR[0]=0;
 P.forEach((a,i)=>{if(!i)return;const b=P[i-1],w=ara(b,a),n=Math.max(1,Math.ceil(w/r/1.2));for(let k=1;k<=n;k++){Q.push(kay(b,a,k/n));U.push(boy+w*k/n)}boy+=w;const d=D.d.indexOf(i);if(d>=0)DUR[d]=boy});
 const yerde=l=>{let a=0,b=U.length-1;while(a<b-1){const m=a+b>>1;U[m]<=l?a=m:b=m}return kay(Q[a],Q[b],U[b]>U[a]?sin(0,1,(l-U[a])/(U[b]-U[a])):0)},uz=u=>{const i=sin(0,N-2,Math.floor(u));return DUR[i]+(DUR[i+1]-DUR[i])*(u-i)};
 const DV=D.d.map(i=>P[i]),AC=[];for(let i=0;i<N-1;i++){let m=0;const S=[0,.25,.5,.75,1].map(f=>yerde(DUR[i]+(DUR[i+1]-DUR[i])*f));for(const a of S)for(const b of S)m=Math.max(m,ara(a,b));AC.push(m)}
 let W=0,H=0,u=0,hed=0,ca=0,gl=null,pr=null,un={},hazir=0;
 const sig=a=>sin(W*.47,Math.max(W*.47,D.azami),.6*Math.min(W,H)/(2*Math.sin(Math.min(a,2.6)/2)));
 const yari=u=>{const i=sin(0,N-2,Math.floor(u)),f=u-i,g=i=>sig(Math.min(AC[Math.max(0,i-1)],AC[Math.min(N-2,i)])),lg=Math.log,w=Math.sin(Math.PI*sin(0,1,f))**1.3;return Math.exp((1-w)*(lg(g(i))*(1-yum(f))+lg(g(i+1))*yum(f))+w*lg(Math.min(sig(AC[i]),g(i),g(i+1))))};
 function glKur(){gl=c1.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false});if(!gl)return;const S=(t,s)=>{const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(h));gl.attachShader(pr,h)};pr=gl.createProgram();
  S(gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}');
  S(gl.FRAGMENT_SHADER,`precision highp float;uniform vec2 c,m;uniform float s,boya;uniform sampler2D t0,t1;uniform vec4 b;uniform float var1;uniform vec3 kara,su,hale;
void main(){vec2 p=(gl_FragCoord.xy-c)/s;float d=dot(p,p);if(d>1.){float h=exp(-(sqrt(d)-1.)*15.)*.55;gl_FragColor=vec4(hale*h,h);return;}
vec3 n=vec3(p,sqrt(1.-d));float cl=cos(m.y),sl=sin(m.y);vec3 q=vec3(n.x,n.y*cl+n.z*sl,n.z*cl-n.y*sl);float la=asin(clamp(q.y,-1.,1.)),lo=m.x+atan(q.x,q.z);
vec3 a=texture2D(t0,vec2(fract(lo/6.2831853+.5),.5-la/3.14159265)).rgb;
if(var1>.5){vec2 g=vec2(mod(lo-b.x,6.2831853)/(b.z-b.x),(b.w-la)/(b.w-b.y));vec2 k=smoothstep(vec2(0.),vec2(.05),g)*smoothstep(vec2(0.),vec2(.05),1.-g);if(g.x<1.&&g.y>0.&&g.y<1.)a=mix(a,texture2D(t1,g).rgb,k.x*k.y);}
float l=dot(a,vec3(.3,.55,.15)),dz=smoothstep(.0,.1,a.b-a.r-.02);
vec3 x=pow(a,vec3(.74))*1.12;x=mix(vec3(dot(x,vec3(.3,.55,.15))),x,1.18);
vec3 y=mix(kara*(.62+l*1.05),su*(.82+l*1.5),dz);x=mix(x,y,boya);
x*=mix(.5,1.,pow(n.z,.5));x+=hale*pow(1.-n.z,3.2)*.55;gl_FragColor=vec4(x,1.);}`);
  gl.linkProgram(pr);gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
  for(const k of['c','m','s','boya','t0','t1','b','var1','kara','su','hale'])un[k]=gl.getUniformLocation(pr,k);gl.uniform1i(un.t0,0);gl.uniform1i(un.t1,1);gl.uniform1f(un.boya,D.boya||0);const ren=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255);gl.uniform3fv(un.kara,ren(D.kara||'#c9b58a'));gl.uniform3fv(un.su,ren(D.su||'#12324a'));gl.uniform3fv(un.hale,ren(D.hale||'#8fc7ff'));gl.uniform1f(un.var1,0);
  if(D.b)gl.uniform4f(un.b,D.b[1]*r,D.b[0]*r,D.b[3]*r,D.b[2]*r);
  const dok=(i,f,son)=>{const e=new Image;e.onload=()=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,e);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);son();ciz()};e.onerror=()=>console.error('küre dokusu yok',f);e.src=f};
  dok(0,'dunya.avif',()=>hazir=1);if(D.bolge){const b=D.bolge,g=f=>dok(1,f,()=>gl.uniform1f(un.var1,1));if(b[0]!=='@')g(b);else if(window.PK)g(PK[b.slice(1)]);else addEventListener('pakgel',()=>g(PK[b.slice(1)]),{once:true})}}
 function ciz(){if(!W)return;const q=Math.min(2,devicePixelRatio||1),m=yerde(uz(u)),la=Math.asin(m[1]),lo=Math.atan2(m[0],m[2]),R=yari(u),cx=W/2,cy=H*(D.oy||.66);
  if(gl&&hazir){gl.viewport(0,0,c1.width,c1.height);gl.uniform2f(un.c,cx*q,(H-cy)*q);gl.uniform2f(un.m,lo,la);gl.uniform1f(un.s,R*q);gl.drawArrays(gl.TRIANGLES,0,3)}
  const cl=Math.cos(la),sl=Math.sin(la),co=Math.cos(lo),so=Math.sin(lo),ek=v=>{const x=v[0]*co-v[2]*so,k=v[2]*co+v[0]*so;return[cx+R*x,cy-R*(v[1]*cl-k*sl),v[1]*sl+k*cl]},l=uz(u),st=getComputedStyle(z),vu=D.iz||'#ffd34d';
  x2.setTransform(q,0,0,q,0,0);x2.clearRect(0,0,W,H);x2.lineCap=x2.lineJoin='round';
  if(D.kip!=='yer'){for(const son of[1,0]){x2.beginPath();let a=0;for(let j=0;j<Q.length;j++){if(!son&&U[j]>l)break;const p=ek(Q[j]);if(p[2]<.02){a=0;continue}a?x2.lineTo(p[0],p[1]):x2.moveTo(p[0],p[1]);a=1}if(!son)x2.lineTo(cx,cy);x2.setLineDash(son?[2,8]:[]);if(!son){x2.strokeStyle='#0009';x2.lineWidth=7;x2.stroke()}x2.strokeStyle=son?'#ffffffb0':vu;x2.lineWidth=son?2.5:4;x2.stroke()}x2.setLineDash([])}
  DV.forEach((v,i)=>{const p=ek(v),k=sin(0,1,1-Math.abs(u-i)*2.6),b=B[i];if(p[2]>0){x2.beginPath();x2.arc(p[0],p[1],6,0,TAU);x2.fillStyle='#fff';x2.fill();x2.lineWidth=3;x2.strokeStyle=i<=u+.02||D.kip==='yer'?vu:'#0008';x2.stroke()}if(b){const g=yum(k)*(p[2]>0?1:0);b.style.transform=`translate(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px) scale(${g.toFixed(3)})`;b.style.visibility=g>.02?'inherit':'hidden';if(g>.02){x2.beginPath();x2.moveTo(p[0]-9*g,p[1]-26*g);x2.lineTo(p[0]+9*g,p[1]-26*g);x2.lineTo(p[0],p[1]-7);x2.closePath();x2.fillStyle='#fff';x2.fill()}}});
  if(D.kip!=='yer'){x2.beginPath();x2.arc(cx,cy,8,0,TAU);x2.fillStyle=vu;x2.fill();x2.lineWidth=3;x2.strokeStyle='#fff';x2.stroke()}
  const s=Math.round(u);T.forEach((e,i)=>e.classList.toggle('ac',i===s));bas.style.left=IZ.style.width=u/(N-1)*100+'%';ger.disabled=hed<=0;ile.disabled=hed>=N-1}
 const don=()=>{const f=hed-u,h=Math.sign(f)*Math.min(Math.abs(f)*.2,.045);u=Math.abs(f)<.002?hed:u+h;ciz();if(u!==hed)requestAnimationFrame(don);else ca=0},cal=()=>{if(!ca){ca=1;requestAnimationFrame(don)}};
 const ger=$('.ger',z),ile=$('.ile',z);ger.onclick=()=>{hed=Math.max(0,Math.ceil(hed-.01)-1);tit(6);cal()};ile.onclick=()=>{hed=Math.min(N-1,Math.floor(hed+.01)+1);tit(6);cal()};
 let b=0;const o=e=>{const g=ray.getBoundingClientRect();hed=sin(0,N-1,(e.clientX-g.left)/g.width*(N-1));cal()},bir=()=>{if(b){b=0;hed=Math.round(hed);tit(6);cal()}};
 ray.onpointerdown=e=>{b=1;ray.setPointerCapture(e.pointerId);o(e)};ray.onpointermove=e=>b&&o(e);ray.onpointerup=ray.onpointercancel=bir;
 let x0=0,h0=0,g=0;fig.onpointerdown=e=>{g=1;x0=e.clientX;h0=hed;fig.setPointerCapture(e.pointerId)};fig.onpointermove=e=>{if(g){hed=sin(0,N-1,h0-(e.clientX-x0)/(W*.6));cal()}};fig.onpointerup=fig.onpointercancel=()=>{if(g){g=0;hed=Math.round(hed);cal()}};
 const boyla=()=>{const w=fig.clientWidth,h=fig.clientHeight;if(!w||w===W&&h===H)return;W=w;H=h;const q=Math.min(2,devicePixelRatio||1);for(const c of[c1,c2]){c.width=Math.round(w*q);c.height=Math.round(h*q)}ciz()};
 const i=L.indexOf(z);let bek=setInterval(()=>{if(Math.abs(KB.p-i)<1.6&&!pr)glKur();boyla()},220);addEventListener('resize',()=>setTimeout(boyla,60));
 z.koy=x=>{u=hed=x*(N-1);ciz()};z.duraklar=N});
