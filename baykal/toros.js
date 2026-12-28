/* Sayfa geçişi: torosy. Kalın buz levhaları bir hat boyunca dikilir, birbirine yaslanır, sonra iki yana devrilir. */
'use strict';
const Toros=(ms=1180)=>{let g,Ps,Pz,va,dk,ct,L=null,img=null,nt;GL.yuk('baykal/catlak.avif').then(i=>img=i,()=>{});
  const VS='layout(location=0)in vec3 p;layout(location=1)in vec3 n;out vec3 l,w,nn;uniform mat3 uR;uniform vec3 uO,uP;uniform vec2 uE;uniform float uY;void main(){vec3 q=uR*(p-uP)+uP+uO;l=p;w=q;nn=uR*n;float z=uE.y-q.z;gl_Position=vec4(q.x*2./uE.x,(q.y-.5)*2.*uY,(z*z-.02)/(z+3.)*.3-.0,z/uE.y);gl_Position.z=(z-.2)/(uE.y+3.)*2.*gl_Position.w-gl_Position.w;}';
  const FS=`in vec3 l,w,nn;out vec4 o;uniform mat3 uR;uniform sampler2D c,a,nz;uniform vec2 uE,en;uniform float uS,uY,uK,uA,uT;const vec3 SG=vec3(5.4,.62,.52);
   vec4 g4(vec2 q){return texture(nz,q/256.);}
   vec3 cat(vec2 q){vec3 k=texture(c,q).rgb;return vec3(k.xy*k.xy*.156,k.z);}
   void main(){vec3 V=normalize(vec3(w.x,(w.y-.5),0.)-vec3(0.,0.,uE.y)+vec3(0.,0.,w.z)),N=normalize(nn);if(dot(N,V)>0.)N=-N;vec3 S=normalize(vec3(-.55,.62,.56)),Vl=V*uR,Nl=N*uR;
    vec3 bn=(g4(l.xy*60.+uS*9.).xyz-.5)*.10+(g4(l.xy*17.+l.z*90.+uS*5.).xyz-.5)*.10;N=normalize(N+bn);vec3 T=refract(Vl,Nl,1./1.31);float cs=clamp(dot(-V,N),0.,1.),F=.02+.98*pow(1.-cs,5.);
    /* levhanın içi: ışın kalınlık boyunca yol alır, beyaz çatlak düzlemlerinden geçer */
    float yol=min(uT/max(abs(T.z),.35),uT*2.2);if(abs(Nl.z)<.5)yol=uT*2.6;vec3 I=vec3(0.),Tr=vec3(1.);float up=smoothstep(-.1,1.1,l.y),nl=max(dot(N,S),0.);
    vec3 isi=mix(vec3(.34,.58,.62),vec3(1.02,.98,.90),.18+.82*nl)*mix(.50,1.05,up);
    float jt=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))));for(int i=0;i<12;i++){float d=(float(i)+jt)/12.*yol;vec3 p=l+T*d;vec2 q=p.xy*.52+vec2(uS*.37,uS*.61)+p.z*vec2(.5,-.35);vec3 k=cat(q);float r=gn_(p.xy*24.+k.z*30.),v=smoothstep(.026,.0,k.x)*(.15+.85*r*r)+1.5*smoothstep(.0050,.001,k.x)+.9*smoothstep(.0032,.0005,k.y);
      v+=.55*smoothstep(.62,.95,g4(vec2(p.x*9.+p.y*26.,p.y*7.-p.x*15.)+uS*17.).g)*r;float al=clamp(v*.30,0.,.8);vec3 s=exp(-SG*d);I+=Tr*al*mix(vec3(.60,.88,.91),vec3(.97,1.04,1.04),.25+.75*nl)*mix(s,vec3(1.),.45);Tr*=1.-al;I+=Tr*isi*vec3(.05,.50,.52)*(.04+.12*g4(p.xy*9.+uS*31.).b)*s;}
    vec3 ab=exp(-SG*yol);{vec3 k=cat(l.xy*.52+vec2(uS*.37,uS*.61)+l.z*vec2(.5,-.35));float e=max(fwidth(k.x),.0004),z=smoothstep(.0016+e,.0010,k.x)*.9+.55*smoothstep(.0009+e,.0004,k.y);z*=step(.5,abs(Nl.z));I=mix(I,vec3(.86,1.12,1.14),clamp(z,0.,.95));Tr*=1.-clamp(z,0.,.95);}
    /* arkada kalan: önce eski sayfa, sonra derin turkuaz */vec2 u=vec2(w.x/uE.x+.5,.5-(w.y-.5)*uY)+T.xy*vec2(.05,-.05*uY);vec3 ar=mix(mix(vec3(.02,.40,.45),vec3(.30,.88,.86),clamp(up*.75+.5*(g4(l.xy*5.+uS*7.).r-.5)+.25*(g4(l.xy*19.+uS).g-.5),0.,1.)),texture(a,clamp(u,0.,1.)).rgb,uK);
    vec3 col=I+Tr*ab*ar*mix(.9,1.,uK);
    /* kesik yüzler: büyüme çizgileri, daha doygun */float ke=smoothstep(.8,.3,abs(Nl.z));if(ke>0.){float s=gn_(vec2(l.x*70.+l.y*70.,l.z*22.)),t2=g4(vec2(l.x*14.+l.y*14.,l.z*150.)).r;vec3 k=mix(vec3(.015,.30,.35),vec3(.42,.86,.86),clamp(.18+.62*s+.35*(t2-.5)+.55*nl,0.,1.))*(.70+.55*nl+.2*up);col=mix(col,k,ke*.86);}
    /* gökten yansıma ve güneş */vec3 R=reflect(V,N);vec3 gok=mix(vec3(.62,.83,.92),vec3(.95,.98,1.),smoothstep(-.3,.7,R.y));col=mix(col,gok,F*.7+.03);float sp=max(dot(R,S),0.);col+=vec3(.95,1.,.97)*(.55*pow(sp,70.)+.13*pow(sp,9.));
    /* kırağı ve kar tozu */float kr=smoothstep(.60,.86,gn_(l.xy*15.+uS*3.)*.6+gn_(l.xy*52.+uS)*.4+.12*Nl.y);col=mix(col,mix(vec3(.55,.80,.84),vec3(.92,1.05,1.07),nl),kr*.45);
    col*=uA;col=col/(1.+.22*dot(col,vec3(.33)));o=vec4(min(col,1.),1.);}`.replace('void main(){',' float gn_(vec2 q){return texture(nz,q/256.).r*.6+texture(nz,q*2.3/256.+.3).g*.4;}\nvoid main(){');
  const FZ=`in vec2 v;out vec4 o;uniform sampler2D a;uniform float uK,uG,uY,uX;void main(){vec2 u=vec2(v.x,1.-v.y);float yy=uY>0.?v.y:1.-v.y;float s=uG*(smoothstep(uX+.34,uX-.05,yy))*.75;if(uK>.5){vec3 c=texture(a,u).rgb*(1.-s);o=vec4(c,1.);}else o=vec4(0.,.06*s,.07*s,s*.8);}`;
  const kur=()=>{/* levhalar: çokgen + kalınlık + pahlı kenar */
    const V=[],l=[];let sd=5;const r=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
    const ekle=(P,t,o)=>{const b0=V.length/6,b=.0085,n=P.length,cx=P.reduce((s,p)=>s+p[0],0)/n,cy=P.reduce((s,p)=>s+p[1],0)/n,Q=P.map((p,i)=>{const a=P[(i+n-1)%n],c=P[(i+1)%n],u=(x,y)=>{const h=Math.hypot(x,y);return[x/h,y/h]},e1=u(p[0]-a[0],p[1]-a[1]),e2=u(c[0]-p[0],c[1]-p[1]),n1=[-e1[1],e1[0]],n2=[-e2[1],e2[0]],k=1+n1[0]*n2[0]+n1[1]*n2[1];return[p[0]+(n1[0]+n2[0])/k*b,p[1]+(n1[1]+n2[1])/k*b]}),h=t/2;
      const u3=(A,B,C)=>{const x=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],y=[C[0]-A[0],C[1]-A[1],C[2]-A[2]];let N=[x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]];const m=Math.hypot(...N)||1;for(const q of[A,B,C])V.push(...q,N[0]/m,N[1]/m,N[2]/m)},d4=(A,B,C,D)=>{u3(A,B,C);u3(A,C,D)};
      for(let i=1;i<n-1;i++)u3([...Q[0],h],[...Q[i],h],[...Q[i+1],h]);
      for(let i=0;i<n;i++){const j=(i+1)%n;d4([...P[i],h-b],[...P[j],h-b],[...Q[j],h],[...Q[i],h]);d4([...P[i],-h],[...P[j],-h],[...P[j],h-b],[...P[i],h-b])}
      l.push(Object.assign({b:b0,n:V.length/6-b0,t,s:r()*20},o))};
    const lev=(w,h,eg)=>{const a=w/2;return[[-a,-.10],[a,-.10],[a*(1+.10*r()),h*(.50+.2*r())],[a*(.62+.2*r()),h*(.86+.08*r())],[a*eg,h],[-a*(.55+.25*r()),h*(.80+.12*r())],[-a*(1+.10*r()),h*(.45+.2*r())]]};
    /* arka sıra ekranı kapatır, ön sıra kısalı uzunlu dikilir */
    for(let i=0;i<5;i++){const x=(i-2)*.150;ekle([[-.115,-.12],[.115,-.12],[.122,1.12+.08*r()],[.02+.05*r(),1.26+.07*r()],[-.118,1.13+.08*r()]],.075,{x,z:-.20+.025*(i%2),d:.05+.045*Math.abs(i-2)+.03*r(),y:i<2.5&&(i!==2)?-1:1,k:.46+.035*(2-Math.abs(i-2))+.02*r(),e:(r()-.5)*.05})}
    [[-.235,.36,.74,.2],[.03,.33,.92,-.35],[.262,.35,.66,.4],[-.10,.30,.50,-.1],[.17,.27,.42,.5]].forEach(([x,w,h,eg],i)=>ekle(lev(w,h,eg),.095+.03*r(),{x,z:.0+.085*(i>2?1.6:i%2),d:.0+.05*i*(i>2?.5:1)+.02*r(),y:x<0?-1:1,k:.50+.03*i,e:(r()-.5)*.20}));
    return{v:new Float32Array(V),l}};
  const E=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x};
  return async function(e,n,yon,degis){const c=$('#gecis'),o=Math.min(devicePixelRatio||1,1.6),W=Math.round(this.W*o),H=Math.round(this.H*o);
    if(!g){g=GL.ac(c,{antialias:true,depth:true,preserveDrawingBuffer:false});if(!g){degis();return}Ps=GL.prog(g,VS,FS);Pz=GL.prog(g,GL.tam,FZ);const k=kur();L=k.l;va=g.createVertexArray();g.bindVertexArray(va);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,k.v,g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,3,g.FLOAT,false,24,0);g.enableVertexAttribArray(1);g.vertexAttribPointer(1,3,g.FLOAT,false,24,12);g.bindVertexArray(null);
      const d=new Uint8Array(256*256*4);let s=11;for(let i=0;i<d.length;i++){s=(s*1103515245+12345)&0x7fffffff;d[i]=s>>16}nt=g.createTexture();g.bindTexture(g.TEXTURE_2D,nt);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,256,256,0,g.RGBA,g.UNSIGNED_BYTE,d);g.generateMipmap(g.TEXTURE_2D)}
    if(g.isContextLost()){g=null;degis();return}if(!ct&&img)ct=GL.doku(g,img,{tekrar:1,mip:1});if(!ct){try{img=img||await GL.yuk('baykal/catlak.avif');ct=GL.doku(g,img,{tekrar:1,mip:1})}catch(h){degis();return}}
    if(c.width!==W||c.height!==H){c.width=W;c.height=H}const R1=this.resim(e,o);if(dk)g.deleteTexture(dk);dk=GL.doku(g,R1);const en=W/H,FZK=1.9;
    const ciz=p=>{g.viewport(0,0,W,H);g.clearColor(0,0,0,0);g.disable(g.DEPTH_TEST);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,dk);
      const kap=p<.485;g.useProgram(Pz.p);g.uniform1i(Pz.u.a,0);g.uniform1f(Pz.u.uK,kap?1:0);g.uniform1f(Pz.u.uY,yon);g.uniform1f(Pz.u.uG,kap?E(0,.10,p):1-E(.62,.97,p));g.uniform1f(Pz.u.uX,kap?1.25*E(.02,.42,p):1.3);g.bindVertexArray(va);g.drawArrays(g.TRIANGLES,0,3);
      g.enable(g.DEPTH_TEST);g.disable(g.BLEND);g.useProgram(Ps.p);const u=Ps.u;g.uniform1i(u.a,0);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,ct);g.uniform1i(u.c,1);g.activeTexture(g.TEXTURE2);g.bindTexture(g.TEXTURE_2D,nt);g.uniform1i(u.nz,2);g.uniform2f(u.uE,en,FZK);u.en&&g.uniform2f(u.en,W,H);g.uniform1f(u.uY,yon);g.uniform1f(u.uK,1-E(.40,.485,p));const ol=Math.max(1,en/.53);
      for(const b of L){/* dikilme: önümüzde yatarken hattan yukarı itilir, hafif aşıp yerine oturur */
        const a=E(b.d,b.d+.27,p);if(a<=0)continue;const s=1-a,dk1=1-Math.pow(s,2.2)*(1+0*a),sal=a>=1?.030*Math.exp(-(p-b.d-.27)*26)*Math.sin((p-b.d-.27)*64):0,rx=(1-dk1)*1.32+sal,dy=-(1-dk1)*.62;
        /* devrilme: kendi alt köşesinden yana yatar, hızlanır */
        const t=E(b.k,b.k+.40,p),th=-b.y*1.92*t*t*(1.25-.25*t),cz=Math.cos(th+b.e),sz=Math.sin(th+b.e),cx=Math.cos(rx),sx=Math.sin(rx),yz=t*t*.10;
        g.uniformMatrix3fv(u.uR,false,[cz,sz,0,-sz*cx,cz*cx,sx,sz*sx,-cz*sx,cx]);g.uniform3f(u.uP,b.y*.11,-.06,0);g.uniform3f(u.uO,b.x*ol+b.y*t*t*.34*ol,dy-t*t*.26,b.z+yz);g.uniform1f(u.uS,b.s);g.uniform1f(u.uT,b.t);g.uniform1f(u.uA,b.z<-.1?.80:1);g.drawArrays(g.TRIANGLES,b.b,b.n)}};
    ciz(0);c.style.display='block';let dg=0;
    /* buzun sesi: tok kırılma, sonra uzayan tiz ıslık */Ses.vur(120,1.2,.30,.5,'lowpass',.02,60);Ses.vur(1900,.8,.07,.10,'bandpass',.05);Ses.ton(1900,.030,.5,'sine',.16,260);Ses.vur(900,.7,.07,.28,'bandpass',.55,240);
    await oynat(ms,q=>{if(q>=.5&&!dg){dg=1;degis()}ciz(q)});if(!dg)degis();c.style.display='none'}};
