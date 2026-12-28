/* Geçiş: sayfa dik ağaç gövdelerine ayrılır. Gövdeler ortadan dışa doğru köklerinden yatar, altından yeni sayfa çıkar.
   Geri giderken aynı hareket tersine oynar: yatan gövdeler kalkar ve önceki sayfa olur. */
'use strict';
const Devril=(()=>{let g,P,v,N=0,D=[];const KS=9,HS=14;
const VS=`layout(location=0)in vec3 a;/* gövde no, enine 0-1, boyuna 0-1 */uniform float p,n,gol;uniform vec2 en;out vec2 T;out float A,E,S;
 float h(float x){return fract(sin(x*91.7+3.1)*43758.5);}
 void main(){float i=a.x,w=1./n,x0=(i+.5)*w,s=x0<.5?-1.:1.,u=abs(x0-.5)*2.,g=.24*u+.05*h(i),q=clamp((p-g)/.80,0.,1.);q=pow(q,2.1);
  float ac=q*(1.54+.05*h(i+9.)),r=.5*w*en.x*mix(1.,.80+.35*h(i+4.),smoothstep(0.,.12,p))*mix(1.,mix(1.12,.62,a.z),smoothstep(0.,.14,p));
  float e=(a.y-.5)*2.;vec2 k=vec2(x0*en.x,en.y*(1.01+.03*h(i)*smoothstep(0.,.25,p))),b=vec2(e*r,-(1.-0.)*a.z*en.y*1.03);
  b.x+=sin(a.z*4.+i)*r*.20*smoothstep(0.,.2,p);
  float c=cos(ac*s),d=sin(ac*s);vec2 o=vec2(b.x*c-b.y*d,b.x*d+b.y*c);k.y+=q*q*q*en.y*.12;vec2 m=k+o;if(gol>.5)m+=vec2(.035,.030)*en.x*smoothstep(0.,.3,p)*(.4+a.z);
  float yk=1.+.10*sin(clamp(ac,0.,1.57))*a.z;m=(m-en*.5)*yk+en*.5;
  T=vec2(x0+e*.5*w,1.-a.z*1.03+.01);A=e;S=i;E=q;gl_Position=vec4(m/en*vec2(2.,-2.)+vec2(-1.,1.),u*.5+i*.0005,1.);}`;
const FS=`in vec2 T;in float A,E,S;uniform sampler2D a,kab;uniform float p,gol;out vec4 o;
 void main(){float k=smoothstep(0.,.10,p);if(gol>.5){float y=(1.-A*A)*.40*k*(1.-smoothstep(.75,1.,p));o=vec4(.06,.09,.10,1.)*y;return;}
  vec3 c=texture(a,clamp(T,vec2(.001),vec2(.999))).rgb;float b=texture(kab,vec2(A*.16+S*.37,T.y*1.5+S*.21)).r;vec3 kb=mix(vec3(.20,.21,.20),vec3(.86,.86,.88),b)*(.80+.3*fract(S*.618));
  float an=smoothstep(.02,.55,E)*.80+smoothstep(.62,1.,abs(A))*.55*k;c=mix(c,kb,clamp(an,0.,.92));c*=mix(1.,.60+.52*(1.-A)*.72+.10*b,k);c*=1.-.45*k*smoothstep(.80,1.,abs(A));
  float sa=smoothstep(1.,.93,abs(A)/max(1.-fwidth(A),.5));o=vec4(c*mix(1.,sa,k),mix(1.,sa,k));}`;
return async function(e,n,yon,degis){const c=$('#gecis'),o=Math.min(devicePixelRatio||1,1.5),W=Math.round(this.W*o),H=Math.round(this.H*o),M=22;
 if(!g||g.isContextLost()){g=GL.ac(c,{antialias:true,preserveDrawingBuffer:false});if(!g){degis();return}D=[];P=GL.prog(g,VS,FS);v=g.createVertexArray();g.bindVertexArray(v);const d=[],x=[];
  for(let j=0;j<M;j++){const i=j%2?M-1-(j>>1):j>>1/* önce kenardakiler çizilir, ortadakiler onların üstüne yatar */,b=d.length/3;for(let y=0;y<=HS;y++)for(let k=0;k<=KS;k++)d.push(i,k/KS,y/HS);for(let y=0;y<HS;y++)for(let k=0;k<KS;k++){const q=b+y*(KS+1)+k;x.push(q,q+1,q+KS+1,q+1,q+KS+2,q+KS+1)}}
  let b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array(d),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,3,g.FLOAT,false,0,0);b=g.createBuffer();g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,b);g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint16Array(x),g.STATIC_DRAW);N=x.length;Devril.k=0}
 if(!Devril.k&&Devril.r.naturalWidth)Devril.k=GL.doku(g,Devril.r,{tekrar:1,mip:1});if(c.width!==W||c.height!==H){c.width=W;c.height=H}D.splice(0).forEach(t=>g.deleteTexture(t));
 const pay=N/M;let tx;const ciz=p=>{g.viewport(0,0,W,H);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.disable(g.DEPTH_TEST);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.useProgram(P.p);g.bindVertexArray(v);const u=P.u;g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,tx);g.uniform1i(u.a,0);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,Devril.k||tx);g.uniform1i(u.kab,1);g.activeTexture(g.TEXTURE0);g.uniform1f(u.p,p);g.uniform1f(u.n,M);g.uniform2f(u.en,W,H);
  if(p<=0){g.uniform1f(u.gol,0);g.drawElements(g.TRIANGLES,N,g.UNSIGNED_SHORT,0);return}for(let i=0;i<M;i++)for(const f of[1,0]){g.uniform1f(u.gol,f);g.drawElements(g.TRIANGLES,pay,g.UNSIGNED_SHORT,i*pay*2)}};
 const cat=(f,z,s)=>Ses.vur(f,1.4,s,.10,'bandpass',z);
 if(yon>0){tx=GL.doku(g,this.resim(e,o));D.push(tx);ciz(0);c.style.display='block';degis();cat(900,.02,.10);cat(620,.10,.09);cat(760,.17,.07);Ses.vur(130,.6,.24,.9,'lowpass',.45,60);await oynat(1200,ciz)}
 else{/* yeni sayfanın resmi için sayfa önce açılır, gövdeler onun üstünde kalkar */const E=this.resim(e,o);const k=document.createElement('canvas');k.className='resimsiz';k.width=W;k.height=H;k.getContext('2d').drawImage(E,0,0);k.style.cssText='position:absolute;inset:0;width:100%;height:100%;z-index:29;pointer-events:none';this.K.append(k);degis();tx=GL.doku(g,this.resim(n,o));D.push(tx);ciz(1);c.style.display='block';Ses.vur(110,.6,.18,.8,'lowpass',0,170);cat(700,.75,.07);try{await oynat(1100,q=>ciz(1-q))}finally{k.remove()}}
 c.style.display='none'}})();
Devril.r=new Image;Devril.r.src='tunguska/kabuk.avif';
