/* Ekmeği böl: gerçek somun fotoğrafı ortasından yarılır, iki yarı kitap gibi açılır, içinden gerçek ekmek içi fotoğrafı çıkar.
   Birim: 1 = somun fotoğrafının 1024'lük ölçüsünde bir nokta. Yükseklikler ekmek içi fotoğrafının kenarından ölçüldü. */
'use strict';
const EKG={"s":[6,63,115,159,196,227,251,272,289,302,312,319,324,326,326,324,324,324,325,329,335,342,348,353,358,360,360,357,350,339,325,308,290,270,248,224,205,185,164,134,79],"g":[48,123,171,209,238,262,279,293,305,316,327,337,346,355,362,367,367,366,366,368,371,374,375,374,371,365,358,349,338,327,314,300,285,270,254,235,214,186,156,134,6],"hs":[8,129,189,209,223,236,247,255,263,273,284,292,298,302,303,304,305,306,307,310,311,309,307,308,308,307,304,298,290,281,270,257,243,231,222,215,207,195,177,152,8],"hg":[8,152,183,205,221,233,245,256,265,275,285,295,301,306,309,311,313,315,318,320,320,320,319,317,315,312,308,305,300,294,289,284,277,266,255,244,230,214,196,167,8]};
class Bol{
 constructor(c){this.c=c;const g=this.g=GL.ac(c,{antialias:true,alpha:false});if(!g)return;
  const V='uniform vec4 kam;uniform vec2 ek;/* kam: merkez xy, ölçek (css/birim), dikey ofset */\nvec4 yer(vec2 p){vec2 q=(p-kam.xy)*kam.z+vec2(0.,kam.w);return vec4(q.x/ek.x*2.,-q.y/ek.y*2.,0.,1.);}\n';
  this.Z=GL.prog(g,V+'uniform vec4 kutu;out vec2 v;out vec2 b;void main(){vec2 k=vec2(gl_VertexID&1,gl_VertexID>>1);v=k;b=kutu.xy+k*kutu.zw;gl_Position=yer(b);}',
  `in vec2 v;in vec2 b;uniform sampler2D a;uniform vec4 gol;/* yarı eni, boşluk, koyuluk */out vec4 o;
   float e(vec2 p,vec2 r){vec2 q=p/r;float k=length(q);return (k-1.)*min(r.x,r.y);}
   void main(){vec3 c=texture(a,v).rgb;float x=abs(b.x-12.),w=gol.x*.5;float d=e(vec2(x-w-gol.y,b.y-20.),vec2(w+6.,424.));
    float s=1.-smoothstep(-26.,74.,d);float s2=1.-smoothstep(-20.,16.,e(vec2(abs(b.x)-w-gol.y,b.y-3.),vec2(w,432.)));
    float ic=(1.-smoothstep(gol.y*.6,gol.y+30.,abs(b.x)))*(1.-smoothstep(330.,450.,abs(b.y)));
    c*=1.-gol.z*max(max(s*.62,s2*.80),ic*.72);o=vec4(c,1.);}`);
  this.Y=GL.prog(g,V+`layout(location=0)in vec4 p;layout(location=1)in vec4 q;/* p: X y z tür, q: uv, en, dip */uniform float th,bo,yn;out vec2 v;out float tu,zr,kn;out vec3 n0,n1;
   void main(){float c=cos(th),s=sin(th);float x=p.x*c-p.z*s;vec2 w=vec2(yn*(x-bo),p.y);v=q.xy;tu=p.w;zr=p.z/310.;kn=q.w;
    vec3 n=p.w<.5?normalize(vec3(p.x/(q.z*q.z)*1.6,p.y/190000.,max(p.z,30.)/96100.*1.0)):vec3(1.,0.,0.);n0=vec3(n.x*yn,n.yz);n1=vec3((n.x*c-n.z*s)*yn,n.y,n.x*s+n.z*c);gl_Position=yer(w);}`,
  `in vec2 v;in float tu,zr,kn;in vec3 n0,n1;uniform sampler2D a,b;uniform float th,yn;out vec4 o;
   void main(){vec3 L=normalize(vec3(-.38,-.42,.82));float k=th/.98;
    if(tu<.5){vec4 c=texture(a,v);float l=(.34+.66*max(dot(normalize(n1),L),0.))/(.34+.66*max(dot(normalize(n0),L),0.));c.rgb*=mix(1.,clamp(l,.30,1.14),smoothstep(0.,.25,k));float al=1.-smoothstep(.965,1.,kn);al*=mix(1.,smoothstep(.026,.040,min(v.y,1.-v.y)),smoothstep(.05,.25,k));
      /* kırık kenarda kabuğun ince açık kesiti */float kr=smoothstep(.035,.0,kn)*smoothstep(0.,.08,k);c.rgb=mix(c.rgb,c.rgb*1.12+vec3(.05,.035,.015),kr*.6);o=vec4(c.rgb*al,al);}
    else{vec4 c=texture(b,v);float al=smoothstep(.35,.75,c.a);vec3 e=c.rgb;float g=dot(e,vec3(.3,.59,.11));
      e=mix(vec3(g),e,1.10)*vec3(1.08,.965,.82);e=mix(e,e*e*(3.-2.*e),.35);
      float on=smoothstep(-.30,.75,zr+k*1.55-.45);float l=mix(.62,1.,smoothstep(0.,.65,k))*mix(.22,1.,on);l*=.95-.07*yn;
      /* gölgede kalan iç, sıcak ışıkla parlar */e*=l*mix(vec3(1.18,.90,.62),vec3(1.),smoothstep(.25,.95,l));o=vec4(e*al,al);}}`);
  this.T=GL.prog(g,GL.tam,`in vec2 v;uniform sampler2D d,m;uniform vec2 ek;uniform vec4 bu;/* güç, T, dal, merkez y */uniform vec2 kay;uniform float mo;out vec4 o;
   float lo;float dm(vec2 q){return textureLod(d,q,lo).r;}
   void main(){vec2 p=vec2(v.x-.5,(1.-v.y)-bu.w)*ek/ek.x;/* x −.5..5, y aşağı */
    if(mo>.5){/* gözeneğin içi: gerçek yakın çekim, parlaklıktan derinlik */
      float or=ek.x/ek.y,R=1000./1366.;vec2 q=v;q.y=1.-q.y;float z=mix(1.75,1.,1.-pow(1.-bu.z,2.2));vec2 s=or<R?vec2(or/R,1.):vec2(1.,R/or);vec2 c0=vec2(.58,.70);vec2 cc=mix(c0,vec2(.5)+vec2(.06,0.),smoothstep(0.,1.,bu.z));
      vec2 u=(q-.5)*s/z*.94+cc;vec2 yr=s/z*.47;u+=clamp(cc,yr,1.-yr)-cc;
      float der=dot(textureLod(m,u,5.2).rgb,vec3(.33));u+=(der-.42)*kay*.030;
      vec3 c=texture(m,u).rgb;float g=dot(c,vec3(.33));
      /* sıcak ışık yandan süzülür, oyuklar içeriden kızarır */
      float is=exp(-pow(length((q-vec2(.5+kay.x*.55,.34+kay.y*.12))*vec2(1.,1./or*.62)),2.)*2.6);
      c*=.62+.62*is;c+=vec3(.20,.060,.010)*smoothstep(.34,.04,der)*smoothstep(.30,.02,g)*(.35+.65*is)*smoothstep(.12,.40,u.x);
      c*=mix(1.,mix(.20,1.,smoothstep(.12,.42,q.y)),smoothstep(.35,.75,bu.z));o=vec4(c,1.)*smoothstep(0.,.30,bu.z);return;}
    float T=bu.y,y=p.y;lo=mix(4.4,2.5,smoothstep(-.05,.50,-y));/* dipte dağınık, yükseldikçe tel tel */vec2 q=vec2(p.x*.60+.5,y*.56);
    vec2 w=vec2(dm(q*.55+vec2(.1,T*.030))-.4,dm(q.yx*.6+vec2(T*.018,.3))-.4);
    float a=dm(q+w*.16+vec2(.0,T*.085)),b=dm(q*1.35+w*.22+vec2(.37,T*.13));float s=pow(a*b*2.2,1.15)+.30*a*a;
    float yk=-y;/* yukarı */float en=.20+.26*smoothstep(-.2,.7,yk);float ms=exp(-pow(abs(p.x+w.x*.35)/en,2.))*smoothstep(-.52,-.12,yk)*(1.-smoothstep(.30,.95,yk));
    s=max(s-.05,0.)*bu.x*mix(1.6,5.2,smoothstep(.10,.50,yk));s=.60*(1.-exp(-s/.60))*ms;/* düz beyaz lekeye dönmesin */o=vec4(vec3(1.,.985,.95)*s,s);}`);
  this.kur()}
 kur(){const g=this.g,NY=80,NX=16,al=(d,i)=>{const f=(i/NY)*40,k=Math.min(39,Math.floor(f)),t=f-k;return d[k]*(1-t)+d[k+1]*t};
  let r=7;const h=i=>{const x=Math.sin(i*127.1+r)*43758.5453;return x-Math.floor(x)},gr=x=>{const i=Math.floor(x),f=x-i,u=f*f*(3-2*f);return h(i)*(1-u)+h(i+1)*u-.5};
  /* yırtık çizgisi: düz kesik değil */
  const yr=(y,z)=>{const u=Math.min(1,(438-Math.abs(y))/70);return u*(gr(y*.011+3)*46+gr(y*.034+9)*10+gr(y*.11+z*.05+5)*4+gr(z*.022+y*.006+40)*20)};
  this.M=[0,1].map(sg=>{const W=sg?EKG.g:EKG.s,H=sg?EKG.hg:EKG.hs,P=[],I=[],J=[];
   for(let i=0;i<=NY;i++){const y=-438+876*i/NY,w=al(W,i),hh=al(H,i);for(let j=0;j<=NX;j++){const t=1-Math.pow(1-j/NX,1.7),e=yr(y,hh)*(sg?1:-1)*-1;/* X: içeriden dışarı eksi */
      const X=-(w*t)+(1-t)*e,z=hh*Math.pow(Math.max(0,1-Math.pow(Math.min(1,t),2.3)),.55);P.push(X,y,z,0,((sg?-X:X)+400)/800,(y+460)/920,Math.max(w,60),t)}}
   for(let i=0;i<NY;i++)for(let j=NX-1;j>=0;j--){const a=i*(NX+1)+j,b=a+NX+1;I.push(a,b,a+1,b,b+1,a+1)}
   const o=P.length/8,K=14;for(let i=0;i<=NY;i++){const y=-450+900*i/NY;for(let j=0;j<=K;j++){const z=-4+329*j/K,e=yr(y,z)*(sg?1:-1)*-1;P.push(e,y,z*1.02,1,.5-y/906,(sg*.5)+.5*(1-(z+0)/325),1,0)}}
   for(let i=0;i<NY;i++)for(let j=0;j<K;j++){const a=o+i*(K+1)+j,b=a+K+1;I.push(a,b,a+1,b,b+1,a+1)}
   const va=g.createVertexArray();g.bindVertexArray(va);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array(P),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,4,g.FLOAT,false,32,0);g.enableVertexAttribArray(1);g.vertexAttribPointer(1,4,g.FLOAT,false,32,16);
   g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint16Array(I),g.STATIC_DRAW);return[va,I.length]});g.bindVertexArray(null);this.bos=g.createVertexArray()}
 async yukle(){const L=await Promise.all(['masa','somun','ic','buhar','makro'].map(n=>GL.yuk(`ekmek/${n}.avif`))),g=this.g;this.d=L.map((i,k)=>GL.doku(g,i,{mip:true,alfa:0,tekrar:k===3}));
  g.bindTexture(g.TEXTURE_2D,this.d[3]);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.MIRRORED_REPEAT);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.MIRRORED_REPEAT);this.var=1}
 /* q: 0–1 yarılma, bu: buhar, dal: 0–1 gözeneğe giriş, T: saniye */
 olcek(W,H){return Math.max(Math.min(W*.955/735,H*(H<620?.555:.60)/876),H*.545/900)}
 ciz({q=0,bu=0,dal=0,T=0,W,H,kx=0,ky=0}){const g=this.g;if(!this.var||g.isContextLost())return;const e=q*q*(3-2*q),th=1.0*(q<.12?q*.9:.108+(1-.108)*Math.pow((q-.12)/.88,1.25)),u1=Math.max(0,(q-.55)/.45),bo=(q>0?1.5:0)+9*u1*u1*(3-2*u1);
  const z0=this.olcek(W,H),d1=Math.min(1,dal/.5),dz=d1*d1*(3-2*d1),S=z0*(1+4.2*dz*dz),hx=-168,hy=-190,ko=H*(H<620?.062:.045);g.viewport(0,0,this.c.width,this.c.height);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);
  const kam=[hx*dz,hy*dz,S,ko*(1-dz)],kur=P=>{g.useProgram(P.p);P.u.kam&&g.uniform4f(P.u.kam,...kam);P.u.ek&&g.uniform2f(P.u.ek,W,H)},bag=(n,t)=>{g.activeTexture(g.TEXTURE0+n);g.bindTexture(g.TEXTURE_2D,this.d[t])};
  if(dal<.86){kur(this.Z);bag(0,0);g.uniform1i(this.Z.u.a,0);g.uniform4f(this.Z.u.kutu,-500,-900,1000,1800);
   const yar=Math.sqrt((350*Math.cos(th))**2+(305*Math.sin(th))**2);g.uniform4f(this.Z.u.gol,yar,bo*(q>0?1:0),.96,0);g.bindVertexArray(this.bos);g.drawArrays(g.TRIANGLE_STRIP,0,4);
   kur(this.Y);const u=this.Y.u;bag(0,1);bag(1,2);g.uniform1i(u.a,0);g.uniform1i(u.b,1);g.uniform1f(u.th,th);g.uniform1f(u.bo,q>0?bo:0);for(let i=0;i<2;i++){g.uniform1f(u.yn,i?-1:1);g.bindVertexArray(this.M[i][0]);g.drawElements(g.TRIANGLES,this.M[i][1],g.UNSIGNED_SHORT,0)}}
  g.bindVertexArray(this.bos);const u=this.T.u;
  if(bu>.004&&dal<.5){kur(this.T);bag(0,3);bag(1,4);g.uniform1i(u.d,0);g.uniform1i(u.m,1);g.uniform1f(u.mo,0);g.uniform2f(u.kay,0,0);g.uniform4f(u.bu,bu*(1-dz),T,0,.545);g.drawArrays(g.TRIANGLES,0,3)}
  if(dal>.36){kur(this.T);bag(0,3);bag(1,4);g.uniform1i(u.d,0);g.uniform1i(u.m,1);g.uniform1f(u.mo,1);g.uniform2f(u.kay,kx,ky);g.uniform4f(u.bu,0,T,(dal-.36)/.64,0);g.drawArrays(g.TRIANGLES,0,3)}}
}
