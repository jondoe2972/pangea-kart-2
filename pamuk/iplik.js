'use strict';
/* Pamuk: kozadan çekilen lifler büküle büküle ip, ip ilmek, ilmek kumaş, kumaş tişört olur. Birimler css pikseli, y aşağı. */
class Iplik{
 constructor(c){this.c=c;const g=this.g=GL.ac(c,{antialias:true,depth:true,alpha:false,preserveDrawingBuffer:true});if(!g)return;
  const PX='uniform vec2 en;vec4 ek(vec2 p,float z){return vec4(p.x/en.x*2.-1.,1.-p.y/en.y*2.,z,1.);}';
  const KO='float h(float n){return fract(sin(n*12.9898)*43758.5453);}';
  this.P={
  z:GL.prog(g,'out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,.999,1.);}',
   `in vec2 v;uniform sampler2D A,G;uniform vec2 en,an,ta,ce;uniform vec4 yr;uniform float ku,mi,ka;out vec4 o;
   void main(){vec2 p=v*en;vec2 d=p-an;float r=en.x*.16;p-=ce*exp(-dot(d,d)/(r*r));vec2 e=p-ta;float q=length(e/vec2(en.x*.40,en.x*.44));p=ta+e*(1.+.42*ku*exp(-q*q*q*q));
   vec3 a=texture(A,(p-yr.xy)/yr.zw).rgb;a*=mix(1.,.50,ka*smoothstep(.46,.0,v.y));vec3 b=texture(G,v).rgb;b=mix(b,b*b*1.05,.25)*(1.+.42*smoothstep(.36,.62,v.y));o=vec4(mix(a,b,mi),1.);}`),
  l:GL.prog(g,PX+KO+`uniform vec2 A,C,B;uniform float uc,RT,RY,kay,tw,Le,fw,sa,den;uniform vec3 re;out vec3 k;const int M=34;
   vec2 yo(float u){float t=clamp(u/Le,-.2,1.2);return mix(mix(A,C,t),mix(C,B,t),t);}
   vec3 yer(float u,float id,out vec2 n,out float ce){float a=h(id)*6.283,rr=sqrt(h(id+.31));float tuy=step(.93,h(id+.77));
    vec2 T=normalize(yo(u+2.)-yo(u-2.)+1e-4);n=vec2(-T.y,T.x);if(n.y>0.)n=-n;
    float bu=RT*exp(-max(u,0.)/max(RT*1.25,1.)),R=RY*(1.+.10*sin((u-kay)*.031)+.07*sin((u-kay)*.083+2.))+bu;R*=1.-.45*uc*smoothstep(Le-90.,Le,u);
    float th=a+tw*(u-kay*.35)*(1.-exp(-max(u,0.)/max(RT*1.6,1.)))+.35*sin(u*.05+id);
    float r=R*rr*(1.+.10*sin(u*.11+id*3.));r+=tuy*RY*(.35+1.3*h(id+.5))*(RT>.5?1.:.55)*pow(abs(sin(u*.026/max(RY*.09,.2)+id*5.)),2.);
    ce=cos(th);vec2 p=yo(u)+n*(ce*r);float yb=bu/max(RT,1.);p+=yb*RT*.32*vec2(sin(u*.09+id*7.),cos(u*.08+id*4.));return vec3(p,sin(th)*r);}
   void main(){float id=float(gl_InstanceID)+1.;int i=gl_VertexID/2;float sd=float(gl_VertexID%2)*2.-1.,f=float(i)/float(M);
    float lf=Le<200.?Le*.8:mix(90.,190.,h(id+.13))*(h(id+.77)>.93?.42:1.),tot=Le+lf+30.,u=mod(h(id+.9)*tot+kay,tot)-lf+f*lf-6.;u=clamp(u,min(RT*2.3*h(id+.07),Le*.45)-6.,Le+8.-uc*pow(h(id+.61),1.6)*min(Le*.75,120.));
    vec2 n,n2;float ce,c2;vec3 p=yer(u,id,n,ce),q=yer(u+1.5,id,n2,c2);vec2 t=normalize(q.xy-p.xy+1e-4);
    float w=fw*(1.-.55*pow(abs(f*2.-1.),4.));vec2 s=p.xy+vec2(-t.y,t.x)*sd*w;
    float de=sqrt(h(id+.31)),L=.40+.36*clamp(ce*.5+.5,0.,1.)+.26*clamp(p.z/(RY+RT*.3+.01),-.6,1.);L*=.62+.42*de;L*=.86+.26*h(id+.21);float up=dot(t,normalize(vec2(.8,-.6)));L+=.16*pow(1.-up*up,10.)*de;
    L=mix(L,.80+.12*h(id+.3),exp(-max(u,0.)/max(RT*.8,1.))*step(1.,RT));w*=RT>.5?mix(.62,1.,smoothstep(0.,RT*2.,u)):1.;s=p.xy+vec2(-t.y,t.x)*sd*w;k=mix(re,RT>.5?vec3(.945,.955,.98):vec3(1.,.985,.955),clamp(L*1.12,0.,1.));if(sa>.5)k=vec3(0.);
    gl_Position=ek(s+(sa>.5?vec2(RY*.55,RY*.9):vec2(0.)),sa>.5?.6:-p.z/400.);if(h(id+.44)>den)gl_Position=vec4(2.,2.,2.,1.);}`,
   'in vec3 k;uniform float sa;out vec4 o;void main(){o=sa>.5?vec4(0.,0.,0.,.05):vec4(k,1.);}'),
  k:GL.prog(g,PX+KO+`uniform vec2 or,sp;uniform float s,kat,ns,fx,yo,s0,al;uniform vec2 cc;out vec2 v;out float a,L;
   void main(){int n=int(cc.y-cc.x);float c=cc.x+float(gl_InstanceID%n),r=s0+float(gl_InstanceID/n);vec2 q=vec2(float(gl_VertexID&1),float(gl_VertexID>>1));
    float top=floor(ns),gr=ns-top,x=c+.5,vr=1.;if(r>top)vr=0.;else if(r==top){float d=yo>0.?fx-x:x-fx;vr=smoothstep(-.35,.45,d);}
    vec2 b=sp*s;vec2 p=vec2(or.x+x*s,or.y-(r+.5)*.8*s);vec2 e=(q-.5)*b;e.y=mix(b.y*.5+(e.y-b.y*.5)*vr,e.y,step(.999,vr));
    v=vec2((q.x+kat)/3.,q.y);v.x=mix(v.x,(kat+.5)/3.,.002);a=step(.02,vr)*step(0.,r)*al;L=.96+.08*h(c*3.1+r*7.7);gl_Position=ek(p+e,0.);}`,
   'in vec2 v;in float a,L;uniform sampler2D S;out vec4 o;void main(){vec4 t=texture(S,v);float l=t.r/max(t.a,.004);l=pow(clamp(l*1.24*L,0.,1.),1.15);vec3 c=mix(vec3(.27,.20,.19),vec3(1.,.99,.965),l);o=vec4(c*t.a,t.a)*a;}'),
  t:GL.prog(g,PX+`uniform vec4 d;uniform float pa;out vec2 q;out vec2 bo;void main(){vec2 u=vec2(float(gl_VertexID&1),float(gl_VertexID>>1));bo=d.zw;vec2 p=(u*(1.+2.*pa/d.zw)-pa/d.zw);q=p;gl_Position=ek(d.xy+p*d.zw,0.);}`,
   `in vec2 q,bo;uniform sampler2D T;uniform vec2 ad;uniform float al,go,gz;out vec4 o;void main(){vec2 p=q*bo;vec2 e=min(p,bo-p);float m=min(e.x,e.y);
    if(go>.5){vec2 k=abs(p-bo*.5)-bo*.5;float r=length(max(k,0.))+min(max(k.x,k.y),0.);float s=1.-smoothstep(-gz*.7,gz,r);o=vec4(vec3(.10,.09,.16)*0.,s*s*.42*al);return;}
    vec2 st=vec2(q.x,1.-q.y)*ad;float dl=.35*sin(st.y*.9)*.12;float l=texture(T,vec2(st.x/4.,-st.y/5.)).r;l=pow(clamp(l*1.24,0.,1.),1.15);
    float kv=smoothstep(0.,bo.x*.035,e.x);l*=mix(.80,1.,kv)*mix(1.05,1.,smoothstep(bo.x*.02,bo.x*.05,e.x));l*=1.-.05*q.y+.03*sin(q.x*7.+q.y*3.);
    vec3 c=mix(vec3(.27,.20,.19),vec3(1.,.99,.965),clamp(l,0.,1.));float a=smoothstep(-.6,.6,m)*al;o=vec4(c*a,a);}`),
  g:GL.prog(g,PX+`uniform vec4 d;uniform vec2 kd;out vec2 v;void main(){vec2 u=vec2(float(gl_VertexID&1),float(gl_VertexID>>1));v=u;gl_Position=ek(d.xy+kd+u*d.zw,0.);}`,
   KO+`in vec2 v;uniform sampler2D T;uniform float al,sa,do_,dk,hy;uniform vec2 ce,me;out vec4 o;void main(){vec4 t=texture(T,v);if(sa>.5){float a=textureLod(T,v,4.).a;o=vec4(0.,0.,0.,a*.34*al*dk);return;}
    vec2 p=(v*vec2(1006.,901.)-me)/128.,i=floor(p+.5),f=p+.5-i;float r=length(i)*.115+.10*h(i.x*3.7+i.y*11.3);if(i==vec2(0.))r=-1.;float g=smoothstep(0.,.05,do_*1.02-r);
    vec2 e=min(f,1.-f);float di=smoothstep(.0,.035,min(e.x,e.y));vec3 c=t.rgb/max(t.a,.004);c=mix(c*.80,c,mix(di,1.,dk));c+=.35*(1.-smoothstep(0.,.16,do_*1.02-r))*g*(1.-dk);
    float ha=hy*(1.-g);c*=1.+.10*exp(-pow((v.x+v.y*.35-ce.x)/.13,2.));float a=t.a*max(g,ha*.30);vec3 hc=mix(vec3(1.),c,g);o=vec4(min(hc,1.05)*a,a)*al;}`)};
  this.va=g.createVertexArray();this.D={}}
 async yukle(kapak){const g=this.g,[z,s,t,go]=await Promise.all(['ipzemin','kapmalar','ilmek','gomlek'].map(n=>GL.yuk('pamuk/'+n+'.avif')));this.D={A:GL.doku(g,z,{}),S:GL.doku(g,s,{alfa:true,mip:true}),T:GL.doku(g,t,{mip:true,tekrar:true}),K:GL.doku(g,go,{alfa:true,mip:true})};
  /* kapaktaki gerçek tarla ve gök, bulanık zemin olur */const c=document.createElement('canvas');c.width=48;c.height=90;const x=c.getContext('2d');x.drawImage(kapak,0,kapak.naturalHeight*.0,kapak.naturalWidth,kapak.naturalHeight*.66,0,0,48,90);const y=document.createElement('canvas');y.width=10;y.height=18;const w=y.getContext('2d');w.imageSmoothingQuality='high';w.drawImage(c,0,0,10,18);this.D.G=GL.doku(g,y,{});this.hazir=1}
 boy(W,H,o){this.W=W;this.H=H;const c=this.c,w=Math.round(W*o),h=Math.round(H*o);if(c.width!==w||c.height!==h){c.width=w;c.height=h}const k=Math.max(W/1100,H/2200),a=1100*k,b=2200*k;this.yr=[(W-a)/2,(H-b)*.55,a,b];this.o=o}
 im(x,y){const r=this.yr;return[r[0]+r[2]*x,r[1]+r[3]*y]}
 u(P,o){const g=this.g;g.useProgram(P.p);for(const k in o){const l=P.u[k],v=o[k];if(!l)continue;typeof v==='number'?g.uniform1f(l,v):g['uniform'+v.length+'fv'](l,v)}}
 dk(P,n,t){const g=this.g;g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,t);P.u[n]&&g.uniform1i(P.u[n],0)}
 basla(){const g=this.g;g.viewport(0,0,this.c.width,this.c.height);g.bindVertexArray(this.va);g.disable(g.BLEND);g.enable(g.DEPTH_TEST);g.depthMask(true);g.clearColor(0,0,0,1);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA)}
 zemin(an,ce,ku,mi,ka){const g=this.g,P=this.P.z;this.u(P,{en:[this.W,this.H],an,ce,ta:this.im(.50,.735),yr:this.yr,ku,mi,ka});g.disable(g.DEPTH_TEST);g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,this.D.G);P.u.G&&g.uniform1i(P.u.G,1);this.dk(P,'A',this.D.A);g.drawArrays(g.TRIANGLES,0,3)}
 ip(o){const g=this.g,P=this.P.l;const{A,B,C}=o;let L=0,p=A;for(let i=1;i<=12;i++){const t=i/12,x=(1-t)*(1-t)*A[0]+2*t*(1-t)*C[0]+t*t*B[0],y=(1-t)*(1-t)*A[1]+2*t*(1-t)*C[1]+t*t*B[1];L+=Math.hypot(x-p[0],y-p[1]);p=[x,y]}
  const n=Math.round(kis(o.n*(L/420+.35),200,o.n*2)),fw=Math.max(.42/this.o,o.fw||.5);const b={en:[this.W,this.H],A,B,C,RT:o.RT,RY:o.RY,kay:o.kay,tw:o.tw,Le:Math.max(L,8),fw,uc:o.uc||0,re:o.re||[.33,.22,.17],den:1};
  if(o.golge){g.disable(g.DEPTH_TEST);g.enable(g.BLEND);this.u(P,{...b,sa:1,fw:fw*2,den:o.golge});g.drawArraysInstanced(g.TRIANGLE_STRIP,0,70,n)}
  g.disable(g.BLEND);g.enable(g.DEPTH_TEST);this.u(P,{...b,sa:0});g.drawArraysInstanced(g.TRIANGLE_STRIP,0,70,n)}
 ilmek(or,s,ns,fx,yo,al){const g=this.g,P=this.P.k,W=this.W;const c0=Math.max(0,Math.floor(-or[0]/s)-1),c1=Math.min(130,Math.ceil((W-or[0])/s)+1),r0=Math.max(0,Math.floor((or[1]-this.H)/(s*.8))-2),r1=Math.floor(ns)+1;if(c1<=c0||r1<=r0)return;g.disable(g.DEPTH_TEST);g.enable(g.BLEND);
  this.u(P,{en:[W,this.H],or,s,sp:[336/192,408/192],ns,fx,yo,s0:r0,cc:[c0,c1],al});this.dk(P,'S',this.D.S);for(const k of[0,1,2]){g.uniform1f(P.u.kat,k);g.drawArraysInstanced(g.TRIANGLE_STRIP,0,4,(c1-c0)*(r1-r0))}}
 kumas(x,y,w,h,ad,al,gz){const g=this.g,P=this.P.t;g.disable(g.DEPTH_TEST);g.enable(g.BLEND);const U={en:[this.W,this.H],ad,al,gz:gz||1};if(gz){this.u(P,{...U,d:[x+gz*.25,y+gz*.5,w,h],pa:gz*2,go:1});this.dk(P,'T',this.D.T);g.drawArrays(g.TRIANGLE_STRIP,0,4)}this.u(P,{...U,d:[x,y,w,h],pa:1.5,go:0});this.dk(P,'T',this.D.T);g.drawArrays(g.TRIANGLE_STRIP,0,4)}
 gomlek(d,me,do_,dk,al,hy,isik){const g=this.g,P=this.P.g;g.disable(g.DEPTH_TEST);g.enable(g.BLEND);const U={en:[this.W,this.H],d,me,do_,dk,al,hy,ce:[isik,0]};if(dk>0){this.u(P,{...U,sa:1,kd:[5,10]});this.dk(P,'T',this.D.K);g.drawArrays(g.TRIANGLE_STRIP,0,4)}this.u(P,{...U,sa:0,kd:[0,0]});this.dk(P,'T',this.D.K);g.drawArrays(g.TRIANGLE_STRIP,0,4)}
}
