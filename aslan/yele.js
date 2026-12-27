/* yele.js: gerçek fotoğraftaki yeleyi tel tel dalgalandıran, uzatan ve rengini değiştiren sahne.
   a fotoğraf · m haritalar (üstten alta: yele maskesi, tel dokusu, koyulaşma sırası) · f akış (üst yarı: derinlik, yön y, yön x; alt yarı: maske, dış uzaklık, itme)
   Yüz hiç kımıldamaz. Yeni teller fotoğraftaki kılların yönünü izler ve rengini köküne düşen pikselden alır. */
'use strict';
const YeleOrt=`uniform sampler2D a,m,f;uniform vec2 en;uniform float t,ruz,boy,renk,kat;
float h1(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13+p.y*3.7);}
float gu(vec2 p){vec2 i=floor(p),q=fract(p);q=q*q*(3.-2.*q);return mix(mix(h1(i),h1(i+vec2(1,0)),q.x),mix(h1(i+vec2(0,1)),h1(i+1.),q.x),q.y);}
vec3 A1(vec2 u){u=clamp(u,.003,.997);return textureLod(f,vec2(u.x,u.y*.5),0.).rgb;}
vec3 A2(vec2 u){u=clamp(u,.003,.997);return textureLod(f,vec2(u.x,.5+u.y*.5),0.).rgb;}
float H(float n,vec2 u){u=clamp(u,.001,.999);return texture(m,vec2(u.x,(n+clamp(u.y,.002,.998))/kat)).r;}
float H0(float n,vec2 u){u=clamp(u,.001,.999);return textureLod(m,vec2(u.x,(n+clamp(u.y,.002,.998))/kat),0.).r;}
vec2 yon(vec2 u){vec3 k=A1(u);vec2 d=(k.bg-.5)*2.;return d/max(length(d),.2);}
/* rüzgâr: sağdan esen, tutam tutam ilerleyen dalga. dönüş: tele dik sapma (sahne pikseli) */
float sal(vec2 P,float i){float q=gu(P*.0052+vec2(t*.42,-t*.08)),r=gu(P*.0135+vec2(t*.95,t*.12)+7.),s=gu(P*.034+vec2(t*1.7,-t*.3)+3.);
  float es=.45+.9*smoothstep(.25,.8,gu(vec2(t*.23+P.x*.0011,2.)));
  return ruz*es*pow(i,1.25)*(19.*(q-.5)*2.+11.*(r-.5)*2.+4.5*(s-.5)*2.+6.*sin(t*1.55+P.x*.0085+q*5.));}
float lu(vec3 c){return dot(c,vec3(.299,.587,.114));}
vec3 sari(float L){vec3 c=mix(vec3(.235,.170,.115),vec3(.715,.590,.430),smoothstep(.0,.50,L));return mix(c,vec3(.985,.935,.81),smoothstep(.44,.98,L));}
vec3 kara(float L){vec3 c=mix(vec3(.016,.011,.011),vec3(.155,.102,.074),smoothstep(.0,.17,L));return mix(c,vec3(.60,.46,.36),smoothstep(.13,.60,L));}
/* renk: 0 sarı, .42 fotoğrafın kendisi, 1 kara. ortalama parlaklık yer değiştirir, kılın kendi ışığı kalır */
vec3 boya(vec3 c,vec2 u,float M,float te,float si,vec3 orta){
  float L=lu(c),B=max(lu(orta),.03),r=clamp(L/B,.25,2.6);si*=1.3;
  float ac=smoothstep(.42,.0,renk),x=(renk-.42)/.58*1.12-.12,ky=smoothstep(si-.17,si+.17,x),yr=smoothstep(si-.62,si-.05,x)*step(.42,renk);
  float ko=1.-smoothstep(.10,.42,B);                               // zaten koyu yer
  float r1=mix(r,.66+.68*te,ko*.55);
  vec3 s=sari(clamp((mix(B,.52,.55+.38*ko)+.05*ac)*pow(r1,1.12),0.,1.));s=mix(s,s*(c/max(L,.02)),.10*(1.-ko));
  vec3 y=c*mix(vec3(1.),vec3(.50,.40,.34)*(.75+.5*te),yr);         // ara ton: kestane
  vec3 k=kara(clamp((.026+.235*B)*pow(r,2.3)*(.50+1.0*te),0.,1.));
  vec3 o=mix(c,s,ac*M);if(renk<=.421)return o;o=mix(o,y,M);return mix(o,k,ky*M*.98);}`;
const YeleFs=`in vec2 v;uniform vec4 k;uniform vec3 zem;uniform vec4 per;uniform float isi,sy;out vec4 o;
${YeleOrt}
void main(){vec2 P=k.xy+v*k.zw,Q=P;
  if(isi>.01){float y=1.-A2(P/en).g;float g=isi*(1.-smoothstep(.55,1.,1.-y))*(1.-A2(P/en).r);Q+=g*vec2(9.*(gu(vec2(P.x*.016,P.y*.012+t*1.5))-.5)+5.*(gu(vec2(P.x*.05,P.y*.028+t*2.6))-.5),6.*(gu(vec2(P.x*.02+9.,P.y*.014+t*1.6))-.5));}
  vec2 u=Q/en;vec3 q=A2(u);vec2 d=yon(u);float te0=H(1.,u);
  vec2 n=vec2(-d.y,d.x);float M0=q.r,w=sal(Q,q.b)*mix(.25,1.,smoothstep(.0,.3,M0+.6*smoothstep(.5,.0,q.g)));
  vec2 S=Q-d*q.b*boy*100.-n*w*(1.+.56*(te0-.5)*M0)-vec2(-1.,.15)*ruz*5.*q.b;vec2 s=S/en;s.x=s.x<0.?-s.x:s.x>1.?2.-s.x:s.x;
  if(sy>.5){float A=H(0.,s);vec3 c=texture(a,s).rgb;float e=sal(Q+n*16.,q.b)-w;c*=1.+clamp(e*.022,-.12,.18)*(.5+H(1.,s));A*=smoothstep(per.x,per.y,P.y);o=vec4(c*A,A);return;}
  vec3 c=texture(a,s).rgb,orta=textureLod(a,clamp(s,0.,1.),5.2).rgb;
  float M=H(0.,s),te=H(1.,s),si=H(2.,s);
  c=boya(c,s,M,te,si,orta);
  /* eğilen tutam ışığı başka yakalar */
  float e=sal(Q+n*16.,q.b)-w;c*=1.+.13*M*smoothstep(-.2,1.,dot(d,vec2(.55,-.84)))*q.b;c*=1.+clamp(e*.022,-.12,.18)*M*(.5+te);
  /* sayfa zeminine geçiş: üstte pus, altta tel tel */
  float ust=smoothstep(per.x,per.y,P.y),al=smoothstep(per.z,per.w,P.y+(te0-.5)*70.*M);
  c=mix(zem,c,ust*(1.-al));o=vec4(c,1.);}`;
const TelVs=`layout(location=0)in vec4 p;layout(location=1)in vec4 r;layout(location=2)in vec2 b;uniform vec4 k;uniform vec2 ek;uniform vec4 per;out vec4 c;out float w;
${YeleOrt}
void main(){vec2 u=p.xy/en,ru=r.xy/en;float s=r.z,to=r.w,ya=b.x;vec3 q=A2(u);vec2 d=yon(u),n=vec2(-d.y,d.x);
  float son=mix(.46,1.,smoothstep(-1.,1.,boy+.9*(to-.5)));
  vec2 P=p.xy+d*q.b*boy*100.+n*sal(p.xy+(to-.5)*46.,min(1.,q.b+.10*s))*(.85+.5*to+.35*s)+vec2(-1.,.15)*ruz*(5.*q.b+7.*s*s*to);
  vec2 dk=normalize(p.zw),nk=vec2(-dk.y,dk.x);float olc=ek.x/k.z;     // cihaz pikseli / sahne pikseli
  float kal=max(.62,b.y*olc)*(1.-.75*s*s);w=kal;
  P+=nk*ya*(kal*.5+.5)/olc;gl_Position=vec4((P-k.xy)/k.zw*vec2(2.,-2.)+vec2(-1.,1.),0.,1.);
  vec3 A=textureLod(a,ru,2.4).rgb,O=textureLod(a,ru,5.2).rgb;float te=to;vec3 h=boya(A,ru,1.,te,H0(2.,ru),O);
  /* ışık: sağ üstten güneş. tele dik gelen ışık parlar (Kajiya-Kay) */
  vec2 g=normalize(vec2(.55,-.84));float tl=dot(dk,g),df=sqrt(max(0.,1.-tl*tl)),sp=pow(max(0.,sqrt(max(0.,1.-pow(dot(dk,normalize(vec2(.42,-.62))),2.)))),26.);
  float Lh=lu(h);h*=.70+.62*to*df+.16;h+=mix(vec3(.20,.15,.10),vec3(.13,.115,.11),smoothstep(.3,.1,Lh))*sp*to*to*(.75+.5*smoothstep(.25,.08,Lh));
  float ust=smoothstep(per.x,per.y,P.y),al=smoothstep(per.z,per.w,P.y+(to-.5)*110.);
  float op=smoothstep(0.,.14,s)*(1.-smoothstep(son*.62,son,s))*(.26+.44*to)*(1.-.55*smoothstep(0.,.25,A2(p.xy/en).g))*ust*(1.-al);
  c=vec4(h,op);vK=ya*(kal*.5+.5);}`.replace('out float w;','out float w;out float vK;');
const TelFs=`in vec4 c;in float w,vK;out vec4 o;void main(){float a=c.a*clamp(w*.5+.5-abs(vK),0.,1.)*min(1.,w);o=vec4(c.rgb*a,a);}`;
class Yele{
  /* o: {foto,harita,akis,W,H,tel,zemin:[r,g,b],per:[üst0,üst1,alt0,alt1]} */
  constructor(c,o){Object.assign(this,{tel:11000,ruz:1,boy:0,renk:.42,isi:0,kat:3,sy:0,zemin:[0,0,0]},o);this.c=c;this.g=GL.ac(c,{alpha:!!o.sy,preserveDrawingBuffer:true})}
  async yukle(){const g=this.g;if(!g||this.P)return;const I=await Promise.all([this.foto,this.harita,'aslan/akis.webp'].map(x=>GL.yuk(x)));{const[x,w,h]=this.akis,c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d',{willReadFrequently:true}).drawImage(I[2],x,0,w,h,0,0,w,h);I[2]=c}
    this.d=I.map((i,n)=>GL.doku(g,i,{mip:n===0}));
    this.T=GL.prog(g,TelVs,TelFs);this.va=g.createVertexArray();this.telKur(I[2]);
    this.P=GL.prog(g,'out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,0.,1.);}',YeleFs)}
  /* tellerin yolu: kökten başla, akış haritasını izle */
  telKur(c){const w=c.width,h=c.height,x=c.getContext('2d');const D=x.getImageData(0,0,w,h).data,h2=h/2,W=this.W,H=this.H;
    const ok=(X,Y,k)=>{const i=Math.max(0,Math.min(w-1,X/W*w|0)),j=Math.max(0,Math.min(h2-1,Y/H*h2|0))+(k?h2:0),n=(j*w+i)*4;return[D[n],D[n+1],D[n+2]]};
    let s=7;const rr=()=>(s=(s*16807)%2147483647)/2147483647,N=this.tel,K=9,F=10,A=new Float32Array(N*K*2*F),ix=new Uint32Array(N*(K-1)*6);let n=0,dn=0;const L=[];
    while(L.length<N&&dn++<N*60){const X=rr()*W,Y=rr()*H,e=ok(X,Y,1);if(e[0]<238||e[1]>2)continue;const v=ok(X,Y,0)[0]/255;if(rr()>.25+.9*v)continue;L.push([X,Y,v])}
    L.sort((p,q)=>p[2]-q[2]);let o=0,ii=0;
    L.forEach(([X,Y,v],q)=>{const to=rr(),bo=(80+95*v)*(.4+.75*rr()+.5*rr()**6),ka=1.05+1.5*rr()*rr(),sp=(rr()-.5)*.30,kv=(rr()-.5)*.5;let x=X,y=Y,ux=0,uy=0;const b=q*K*2;
      for(let i=0;i<K;i++){const e=ok(x,y,0);let dx=(e[2]/255-.5)*2,dy=(e[1]/255-.5)*2;const a=sp+kv*i/K,l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;const cx=dx*Math.cos(a)-dy*Math.sin(a),cy=dx*Math.sin(a)+dy*Math.cos(a);ux=i?ux*.45+cx*.55:cx;uy=i?uy*.45+cy*.55:cy;
        for(const y0 of[-1,1]){A[o++]=x;A[o++]=y;A[o++]=ux;A[o++]=uy;A[o++]=X;A[o++]=Y;A[o++]=i/(K-1);A[o++]=to;A[o++]=y0;A[o++]=ka}
        if(i<K-1){const p=b+i*2;ix[ii++]=p;ix[ii++]=p+1;ix[ii++]=p+2;ix[ii++]=p+1;ix[ii++]=p+3;ix[ii++]=p+2}
        x+=ux*bo/(K-1);y+=uy*bo/(K-1)}});
    const g=this.g;g.bindVertexArray(this.tv=g.createVertexArray());g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,A.subarray(0,o),g.STATIC_DRAW);[[4,0],[4,16],[2,32]].forEach(([z,f],i)=>{g.enableVertexAttribArray(i);g.vertexAttribPointer(i,z,g.FLOAT,false,40,f)});
    g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ELEMENT_ARRAY_BUFFER,ix.subarray(0,ii),g.STATIC_DRAW);this.nt=ii;g.bindVertexArray(null)}
  ciz(t,K){const g=this.g;if(!this.P||g.isContextLost())return;this.k=K;const W=this.c.width,H=this.c.height;g.viewport(0,0,W,H);
    const bag=P=>{const u=P.u;g.useProgram(P.p);this.d.forEach((d,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,d);const q=u['amf'[i]];q&&g.uniform1i(q,i)});g.uniform4f(u.k,...K);g.uniform2f(u.en,this.W,this.H);for(const n of['ruz','boy','renk','kat','isi','sy'])u[n]&&g.uniform1f(u[n],this[n]);u.t&&g.uniform1f(u.t,t);u.zem&&g.uniform3f(u.zem,...this.zemin);u.per&&g.uniform4f(u.per,...this.per);u.ek&&g.uniform2f(u.ek,W,H)};
    g.disable(g.BLEND);bag(this.P);g.bindVertexArray(this.va);g.drawArrays(g.TRIANGLES,0,3);
    if(this.nt){g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);bag(this.T);g.bindVertexArray(this.tv);g.drawElements(g.TRIANGLES,this.nt*(this.oran||1)/6|0?Math.floor(this.nt*(this.oran||1)/48)*48:0,g.UNSIGNED_INT,0);g.bindVertexArray(null)}}
}
