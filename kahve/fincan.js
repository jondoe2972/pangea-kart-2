/* fincan.js: üç boyutlu fincan ve tabak. Porselenin deseni, tahta ve kahve gerçek fotoğraftan; telve deseni Telve'den gelir.
   Bütün parçalar tek ağda. Kamera uzayı: göz sıfırda, -z'ye bakar */
'use strict';
/* Telve: her fincanda yeni bir desen kurar. İnce bir telve zarı serilir, üstünden yüzlerce damla süzülür; her damla önündeki en ince yeri izler,
   geçtiği yolu temizler, kıyısına telve bırakır. Böylece gerçek fincandaki gibi birleşip dallanan beyaz yollar oluşur.
   Tane ve kırık kenarlar gerçek bir fincandaki telvenin fotoğrafından gelir. */
const BICIM={
  kus:'M-1.02 .30C-.86 .16-.70 .06-.52 .0C-.62-.34-.60-.70-.38-1.0C-.22-.78-.02-.62 .12-.38C.20-.44 .30-.50 .42-.50C.55-.50 .64-.42 .68-.32L.96-.22L.68-.13C.64 .04 .54 .16 .40 .24C.20 .37-.06 .38-.30 .30C-.42 .34-.60 .40-.80 .52C-.76 .42-.76 .38-.74 .34C-.84 .35-.94 .34-1.02 .30Z',
  balik:'M1.0 .02C.84-.22 .50-.44 .10-.42C-.20-.40-.42-.24-.60-.07C-.72-.20-.86-.34-1.04-.40C-.98-.24-.93-.12-.93 .02C-.93 .16-.98 .30-1.05 .46C-.86 .40-.72 .26-.60 .12C-.42 .30-.18 .44 .12 .45C.50 .46 .84 .26 1.0 .02Z',
  kalp:'M0 .86C-.22 .60-.72 .28-.88-.10C-1.02-.46-.80-.80-.46-.82C-.24-.83-.07-.70 .02-.50C.12-.72 .32-.86 .54-.80C.86-.72 .98-.40 .86-.06C.72 .30 .22 .58 0 .86Z',
  yol:'M-.30 1.05C-.52 .74-.42 .50-.12 .30C.14 .12 .20-.02 .0-.20C-.26-.42-.24-.70 .10-1.05L.32-1.0C.12-.72 .10-.52 .30-.34C.56-.10 .52 .14 .24 .36C.02 .54-.02 .74 .16 1.02Z'
};
const Telve={
  W:4080,H:1216,w:2040,h:608,
  /* fotoğraf: solda ince tane, sağda gerçek akış izleri */
  async yukle(){const i=await GL.yuk('kahve/telve.avif'),n=1024,c=document.createElement('canvas');c.width=n*2;c.height=n;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0,n*2,n);const d=x.getImageData(0,0,n*2,n).data,E=this.E=new Uint8Array(n*n*4);
    for(let j=0;j<n;j++)for(let k=0;k<n;k++){const q=(j*n+k)*4,z=(j*n*2+k)*4;E[q]=d[z];E[q+1]=d[z+n*4];E[q+3]=255}c.width=0},
  /* biçim: noktalar (doku pikseli), hafifçe eğilip bükülür ki çizim gibi durmasın */
  hat:{},
  yol(ad){if(!this.hat[ad]){const s=document.createElementNS('http://www.w3.org/2000/svg','path');s.setAttribute('d',BICIM[ad]);const L=s.getTotalLength();this.hat[ad]=Array.from({length:150},(_,i)=>s.getPointAtLength(L*i/150))}return this.hat[ad]},
  kenar(ad,o,ters,egim){const H=this.yol(ad),n=150,P=[],f=[0,1,2,3].map(()=>[R()*6.3,R()*6.3]),c=Math.cos(egim),q=Math.sin(egim);
    for(let i=0;i<n;i++){const p=H[i];let x=p.x,y=p.y;const a=x+.045*Math.sin(y*4.1+f[0][0])+.018*Math.sin(y*11+f[1][0]),b=y+.045*Math.sin(x*3.7+f[0][1])+.018*Math.sin(x*12+f[1][1]);x=a*ters;y=b;P.push([(x*c-y*q)*o,(x*q+y*c)*o])}return P},
  /* üreteç: her adımda biraz çalışır. Yeni desen arka planda hazırlanır, gec() ile öne alınır */
  gec(){Object.assign(this,this.yeni)},
  *dose(secim){const Q=this.yeni={};{const W=this.W/4,H=this.H/4,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d',{willReadFrequently:true}),ar=this.W/secim.length;
    for(const ad of secim){this.yol(ad);yield}
    Q.bicim=secim.map((ad,i)=>{const o=({yol:.32,balik:.30,kus:.31,kalp:.265}[ad])*this.H*(.95+R()*.1);return{ad,o,cx:ar*i+(R()-.5)*ar*.10,cy:this.H*(.435+R()*.04),P:this.kenar(ad,o,ad==='kalp'?1:R()<.5?1:-1,(R()-.5)*.24)}});
    const ciz=(bul,k)=>{x.filter='none';x.fillStyle='#000';x.fillRect(0,0,W,H);x.filter=`blur(${bul}px)`;x.fillStyle=x.strokeStyle='#fff';x.lineJoin='round';for(const b of Q.bicim)for(const d of[-this.W,0,this.W]){x.beginPath();b.P.forEach(([p,q],i)=>x[i?'lineTo':'moveTo']((p+b.cx+d)/4,(q+b.cy)/4));x.closePath();x.fill();if(k){x.lineWidth=k;x.stroke()}}x.filter='none';const d=x.getImageData(0,0,W,H).data,o=new Float32Array(W*H);for(let i=0;i<W*H;i++)o[i]=d[i*4]/255;return o};
    yield;Q.ic=ciz(3.2,0);yield;Q.dis=ciz(11,30);yield;c.width=0}
    const{w,h}=this,{ic,dis}=Q,qw=w/2,T=new Float32Array(w*h),TP=6.2831853,
    gz=(cx,cy)=>{const n=Math.round(w/cx),m=(h/cy|0)+3,d=Float32Array.from({length:n*m},()=>R()*2-1),kx=n/w;return(i,j)=>{const x=i*kx,y=j/cy,a=x|0,b=y|0;let u=x-a,v=y-b;u=u*u*(3-2*u);v=v*v*(3-2*v);const p=d[b*n+a%n],q=d[b*n+(a+1)%n],r=d[b*n+n+a%n],s=d[b*n+n+(a+1)%n];return p+(q-p)*u+(r-p+(p-q-r+s)*u)*v}},
    dal=Array.from({length:7},(_,i)=>[2+R()*(3+i*3)|0,R()*TP,1/(1+i*.5)]),kiyi=(u,b)=>{let s=0;for(let i=0;i<7;i++)s+=Math.abs(Math.sin(u*TP/2*dal[i][0]+dal[i][1]+b))*dal[i][2];return s/3.1},
    n1=gz(70,230),n2=gz(26,150),n3=gz(9,16),n4=gz(17,17),n5=gz(4,5),n6=gz(8,95),n7=gz(44,40),yer=(M,i,j)=>M[Math.min(303,j>>1)*qw+(i>>1)];
    /* 1. zar: ağız temiz, kıyıda ince telve çizgileri, dibe doğru birikinti */
    for(let j=0;j<h;j++){const v=j/h;for(let i=0;i<w;i++){const u=i/w,k=kiyi(u,0),k2=kiyi(u,2.6),v0=.075+.105*k+.004*n3(i,j),v1=v0-.022-.03*kiyi(u,1.7),z=kis((v-v0)/.012),q=yum(.10,.62,yer(dis,i,j)+.42*n7(i,j)+.34*n2(i,j)+.12*n4(i,j)-.06)*(1-yum(.70,.86,v));
        let d=.40+.30*n1(i,j)+.20*n2(i,j)+.13*n6(i,j)+.05*n3(i,j)+.16*yum(.45,.8,v);d=Math.max(.04,d)*z;
        d+=.26*Math.exp(-(((v-v0-.007)/.0065)**2))*(.5+.5*n4(i,j))+.13*Math.exp(-(((v-v1)/.004)**2))*(.45+.6*n4((i+700)%w,j));
        d+=.75*yum(.685+.05*n1(i,j)+.13*k2+.035*n4(i,j),.945+.03*k2,v)*(1+.26*n4(i,j)+.24*n3(i,j)+.14*n5(i,j));d*=1-.95*q;T[j*w+i]=d}if(j%8===0)yield}
    /* 2. damlalar: temizler (al>0) ya da telve bırakır (al<0) */
    const at=(x,y)=>{const i=((x|0)%w+w)%w,j=y<0?0:y>=h?h-1:y|0;return T[j*w+i]+yer(ic,i,j)*2.2},
    damla=(x,y,yon,boy,r0,r1,al)=>{let a=(R()-.5)*.8,ek=0;for(let n=0;n<boy;n++){const t=n/boy,D=7,s=Math.sin(a),c=Math.cos(a),sl=Math.sin(a-.55),cl=Math.cos(a-.55),sr=Math.sin(a+.55),cr=Math.cos(a+.55),l=at(x+sl*D,y+cl*D*yon),m=at(x+s*D,y+c*D*yon),g=at(x+sr*D,y+cr*D*yon);
        if(al>0){if(l<m||g<m)a+=l<g?-.20:.20}else if(m>1.5)a+=l<g?.2:-.2;a+=(al>0?.17:.07)*n4(((x|0)%w+w)%w,kis(y,0,h-1));a*=.955;x+=s;y+=c*yon;if(y<2||y>h-3)break;
        const xi=((Math.round(x)%w)+w)%w,yi=y|0,su=T[yi*w+xi];if(al>0&&su<.09)ek=Math.min(ek+.02,1.5);const r=(r0+(r1-r0)*t+ek)*(1+.28*n5(xi,yi)),q=Math.ceil(r+2.2);
        for(let j=-q;j<=q;j++){const Y=yi+j;if(Y<0||Y>=h)continue;for(let i=-q;i<=q;i++){const e=Math.hypot(i-(x-Math.round(x)),j-(y-yi)),X=xi+i<0?xi+i+w:xi+i>=w?xi+i-w:xi+i,p=Y*w+X;if(al>0){if(e<r)T[p]*=1-al*(1-e*e/(r*r)*.5);else if(e<r+1.9&&T[p]>.12)T[p]+=.0065*Math.min(1,T[p]*2)}else if(e<r)T[p]=Math.max(T[p],-al*(1-.45*e/r)*(.55+.45*t))}}}
      if(al<0){const r=r1*1.7;for(let j=-9;j<=9;j++)for(let i=-9;i<=9;i++){const e=Math.hypot(i,j*(j<0?.6:1)),Y=(y|0)+j,X=((Math.round(x)+i)%w+w)%w;if(e<r&&Y>=0&&Y<h)T[Y*w+X]=Math.max(T[Y*w+X],-al*1.15*(.7+.3*e/r))}}};
    for(let k=0;k<820;k++){const y=h*(.09+.62*Math.pow(R(),1.35));damla(R()*w,y,1,(h*.86-y)*(.35+.65*R()),.8,1.5+R()*1.1,.62);if(k%14===0)yield}
    /* dipten yukarı saçaklar: kümeler hâlinde */for(let k=0;k<34;k++){const x=R()*w,n=1+R()*6|0,y=h*(.72+.07*R());for(let q=0;q<n;q++)damla(x+(R()-.5)*70,y+(R()-.5)*30,-1,40+230*R()*R(),1.1+R()*1.6,.6,.35+.3*R());if(k%3===0)yield}
    for(let k=0;k<52;k++){damla(R()*w,h*(.14+.2*R()),1,90+260*R(),1.1,1.8+R()*1.7,-(.34+.34*R()));if(k%10===0)yield}
    for(const b of Q.bicim)for(let k=0;k<4;k++){const P=b.P[R()*b.P.length|0];if(P[1]>.12*b.o)damla((P[0]+b.cx)/2,(P[1]+b.cy)/2-4,1,60+130*R(),1.8+R(),1.2+R()*1.2,-(.5+.3*R()))}yield;
    /* 3. porselenin yaklaşık yarısı açık kalacak biçimde dengele */
    const S=new Uint32Array(256);let N=0;for(let j=h*.08|0;j<h*.78;j+=2)for(let i=0;i<w;i+=3){if(yer(dis,i,j)>.3)continue;S[Math.min(255,T[j*w+i]*200)|0]++;N++}let c=0,e=0;while(e<255&&c<N*.50)c+=S[e++];const kay=kis(e/200-.13,-.08,.32);yield;
    /* 4. saklı biçimler: açık porselenin üstünde koyu telve, kenarı taneli */
    const O=Q.O=new Uint8Array(w*h);for(let j=0;j<h;j++){const v=j/h,al=1-yum(.80,.95,v);for(let i=0;i<w;i++){const p=j*w+i;let t=T[p]-kay*al;if(t>.13)t=lerp(.13+.95*Math.pow(t-.13,1.38),t,1-al);const m=(ic[Math.min(303,j>>1)*qw+(i>>1)]*3+ic[Math.min(303,(j>>1)+(j&1))*qw+((i>>1)+(i&1))%qw])/4;
        if(m>.02){let k=kis((m-.5+.13*n4(i,j)+.10*n3(i,j)+.10*n5(i,j))*4.6+.5);k=k*k*(3-2*k);t=t*(1-k)+k*(.80+.17*n4(i,j)+.08*n5(i,j)+.10*n2(i,j))}T[p]=t}if(j%12===0)yield}
    /* biçimin kenarına kılcal çatlaklar: temiz kesik gibi durmasın */
    for(const b of Q.bicim)for(let k=0;k<46;k++){const P=b.P[R()*b.P.length|0],m=Math.hypot(P[0],P[1])||1,ya=(R()-.5)*1.9;let x=(P[0]*1.03+b.cx)/2,y=(P[1]*1.03+b.cy)/2,a=Math.atan2(-P[1]/m,-P[0]/m)+ya;const boy=(R()<.2?30:13)*(.4+R())*(b.ad==='yol'?.6:1),r0=.8+R()*.9;for(let n=0;n<boy;n++){a+=(R()-.5)*.5;x+=Math.cos(a);y+=Math.sin(a);const r=r0*(1-.6*n/boy);for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){const X=((x+i|0)%w+w)%w,Y=kis(y+j|0,0,h-1),e=Math.hypot(X-x,Y-y);if(e<r+.4)T[Y*w+X]*=lerp(.25,.8,n/boy)}}}yield;
    for(let p=0;p<w*h;p++)O[p]=kis(T[p]/1.25)*255
  }};

const FVs=`layout(location=0)in vec3 p;layout(location=1)in vec3 n;layout(location=2)in vec3 q;/* q: doku u, doku v, parça */
uniform mat4 M;uniform mat3 N;uniform vec4 pr;out vec3 vp,vn,vq,vo;
void main(){vec3 c=(M*vec4(p,1.)).xyz;vp=c;vn=N*n;vq=q;vo=p;float d=-c.z;gl_Position=vec4(pr.x*c.x+pr.z*d,pr.y*c.y+pr.w*d,d-.1,d);}`;
const FFs=`in vec3 vp,vn,vq,vo;uniform sampler2D ta,tl,sp,kh,gr;uniform mat3 N;uniform float t,don,ko,tz,kur,odak,oku,so,gz;uniform vec4 dm[8];uniform vec2 og;out vec4 o;
const float PI2=6.2831853;
float h1(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.13+p.y*3.7);}
float gu(vec2 p,float w){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=mod(i.x,w),b=mod(i.x+1.,w);return mix(mix(h1(vec2(a,i.y)),h1(vec2(b,i.y)),f.x),mix(h1(vec2(a,i.y+1.)),h1(vec2(b,i.y+1.)),f.x),f.y);}
float kut(vec2 p,vec2 b,float y){vec2 d=abs(p)-b;return 1.-smoothstep(-y,y,max(d.x,d.y));}
/* oda: üstte geniş pencere, yumuşak tavan */
vec3 oda(vec3 r){vec3 c=mix(vec3(.30,.29,.28),vec3(.80,.82,.84),smoothstep(-.4,.9,r.z*.6+r.y*.5));
  vec2 w=vec2(r.x+.42,r.y-.52)/max(.25,r.z+.35);c+=vec3(1.9,1.95,2.)*kut(w,vec2(.30,.24),.09)*step(0.,r.z+.3);return c;}
const vec3 EM=vec3(.72,1.18,1.80),KT=vec3(.135,.076,.047);
/* ıslaklık: telve yukarıdan aşağı süzülür, parmak parmak; ince yerler önce açılır */
float isl(vec2 u,float T){float a=gu(vec2(u.x*9.,1.),9.),b=gu(vec2(u.x*31.,u.y*2.4),31.),c=gu(vec2(u.x*84.,u.y*5.-tz*.35),84.);
  float s=tz-(u.y*2.9+a*1.3+b*.8)+(.42-T)*1.5;return 1.-smoothstep(-.25,2.0,s+(c-.5)*.8);}
vec2 tan2(vec2 u){return texture(gr,u*vec2(4080.,1216.)/1024.*1.36).rg;}
vec4 film(vec2 u,out float w){/* x: kalınlık · y: kabarıklık · z: tane */vec2 g=tan2(u);float T=texture(tl,u).r*1.25;
  T+=(g.y-.86)*.42*smoothstep(.10,.32,T)*(1.-smoothstep(.62,.9,T));w=isl(u,T);
  float gk=gu(vec2(u.x*20.,3.),20.),ak=gu(vec2(u.x*58.,u.y*9.-tz*(.55+.5*gk)),58.),ip=gu(vec2(u.x*150.,u.y*11.-tz*(1.+.8*gk)),150.);
  float ag=smoothstep(.015,.085,u.y+.035*gu(vec2(u.x*14.,7.),14.)-.02),y=T*.55*(1.-.88*w)+w*(ak*.9+ip*.35);T=mix(T,min(T,.34),smoothstep(.15,.75,w))+w*(.80+.34*(ak-.5))*ag;
  for(int i=0;i<8;i++){vec4 d=dm[i];if(d.w<=0.)continue;float yy=u.y-d.y,x=abs(fract(u.x-d.x+.0035*sin(u.y*23.+d.x*70.)+.5)-.5)*4.4,q=d.z*(1.+.30*sin(u.y*40.+d.x*90.));
    float bas=length(vec2(x,min(0.,yy)*.6+max(0.,yy)*1.3)),kuy=smoothstep(d.y-.5,d.y-.05,u.y)*step(yy,0.)*(1.-smoothstep(q*.35,q*.8,x)),dam=1.-smoothstep(q*.75,q*1.15,bas),k=d.w*max(kuy*.55,dam);
    T+=k*.75;w=max(w,k);y+=d.w*(sqrt(max(0.,1.-bas*bas/(q*q*1.3)))*1.1*step(bas,q*1.14)+kuy*.35);}
  return vec4(clamp(T+smoothstep(.985,1.02,u.y)*.9,0.,1.3),y,g.x,0.);}
/* zarın rengi: ışık telveden geçip porselenden döner; ince yer bej, kalın yer koyu kahve */
vec3 zar(float T,float g,out float ort){ort=smoothstep(.095,.175,T+(g-.5)*.16);float k=clamp(T,0.,1.3),x=(1.35*min(k,.15)+ort*(2.75*k*sqrt(k)+.15*(1.-smoothstep(.14,.24,T))))*(1.+(g-.5)*1.7*(1.-.4*k));x+=smoothstep(.66,.84,g)*.85*smoothstep(.03,.13,T);x=max(x,0.);
  return .97*exp(-x*EM)+KT*(1.-exp(-1.25*x))*(.72+.56*g);}
void main(){vec3 n=normalize(vn),v=normalize(-vp);if(!gl_FrontFacing&&vq.z>2.5&&vq.z<3.5)n=-n;float nv=max(dot(n,v),0.),fr=.035+.6*pow(1.-nv,5.);
  vec3 por=vec3(.955,.95,.94),c=por;float P=vq.z,yan=.80+.20*smoothstep(-.6,.9,n.z*.8+n.y*.35-n.x*.25);
  if(P<.5){/* tabağın yüzü */vec2 r=vo.xy;c=texture(ta,.5+vec2(r.x,-r.y)/2.44*.488).rgb;float d=length(r-og);c*=1.-.42*so*(1.-smoothstep(.9,1.75,d));if(gz>0.){float an=atan(r.y,r.x),e=.05*sin(an*2.+1.)+.035*sin(an*5.+2.6)+.02*sin(an*9.)+.05*gu(r*9.+3.,99.),q=length(r+vec2(.06,-.04))+e;c=mix(c,KT*vec3(1.25,1.1,1.)*(.86+.22*gu(r*26.+30.,999.)+.35*smoothstep(.55,.95,q)),gz*(1.-smoothstep(.985,1.0,q)));c=mix(c,c*vec3(.74,.52,.36),gz*.75*smoothstep(.985,1.,q)*(1.-smoothstep(1.,1.09,q)));}c*=.93+.07*yan;}
  else if(P<1.5){/* düz porselen */c=por*(1.-.10*smoothstep(0.,.2,abs(length(vo.xy)-1.18)-.0)*0.);}
  else if(P<2.5){/* fincanın dışı: aynı takımın deseni */float a=vq.x*PI2*2./3.,r=mix(.835,.335,vq.y);vec2 k=.5+vec2(cos(a),-sin(a))*r*.488;c=textureGrad(ta,k,dFdx(vo.xy)*.2,dFdy(vo.xy)*.2).rgb;c=mix(por,c,smoothstep(.0,.02,vq.y)*(1.-smoothstep(.98,1.,vq.y)));}
  else if(P<3.5){/* iç duvar ve telve */vec2 u=vec2(.25-vq.x+don,vq.y);bool dip=u.y>1.;vec2 us=dip?vec2(vo.x*.188+.5,.66+vo.y*.40):u;
    float w,w2,ort;vec4 f=film(us,w);vec2 e=vec2(1./4080.,1./1216.)*3.;float y1=film(us+vec2(e.x,0.),w2).y,y2=film(us+vec2(0.,e.y),w2).y,hy=f.y,D=f.x,g=f.z;
    if(dip){w=isl(vec2(.5,1.05),.8);vec2 q=vo.xy*5.;hy=.10*gu(q+tz*.3,64.);y1=.10*gu(q+vec2(.12,0.)+tz*.3,64.);y2=.10*gu(q-vec2(0.,.12)+tz*.3,64.);D=1.3;}
    float dp=dip?1.:smoothstep(.90,1.,u.y+.02*gu(vec2(us.x*40.,2.),40.));D+=dp*.8;g=mix(g,.12+.42*gu(vo.xy*150.+40.,999.)+.34*gu(vo.xy*52.+9.,999.),dp);
    vec3 tu=normalize(cross(N*vec3(0.,0.,1.),n)),tv=cross(n,tu);if(dip){tu=N*vec3(1.,0.,0.);tv=N*vec3(0.,-1.,0.);}float yas=w*(.30+.70*kur);
    vec3 nm=normalize(n+(tu*(y1-hy)+tv*(y2-hy))*(dip?1.:2.6)*smoothstep(.12,.35,D));
    /* porselen: derine indikçe hafif gölge, pencerenin yumuşak parlaması */
    float z=vo.z/1.6,gol=mix(.60,1.,smoothstep(-.02,.86,z))*(.86+.16*smoothstep(-.7,.7,dot(n,normalize(vec3(-.55,.35,.7)))));
    vec3 k=zar(D,g,ort);k*=mix(1.,mix(.72,1.14,max(dot(nm,normalize(vec3(-.35,.62,.70))),0.)),ort)*mix(1.,.62,yas*ort);
    c=k*por*gol*mix(vec3(.985,.99,1.),vec3(1.),smoothstep(0.,.5,z));
    vec3 rn=reflect(-v,n),rf=reflect(-v,nm);float ac=1.-ort*.9,fg=.045+.75*pow(1.-max(dot(nm,v),0.),4.);
    c+=ac*(oda(rn)*fr*.30+vec3(1.)*(.16*pow(max(dot(rn,normalize(vec3(-.30,-.62,.72))),0.),34.)+.10*pow(max(dot(rn,normalize(vec3(.42,-.30,.85))),0.),60.)));
    c+=ort*yas*(oda(rf)*fg*.55+vec3(1.,.95,.88)*(.62*pow(max(dot(rf,normalize(vec3(-.16,-.80,.58))),0.),44.)+.10*pow(max(dot(rf,normalize(vec3(.25,-.70,.66))),0.),10.)+.40*pow(max(dot(rf,normalize(vec3(-.30,.70,.62))),0.),30.)+.10*pow(max(dot(rf,normalize(vec3(.35,.5,.7))),0.),9.)));
    if(odak>.001){float ic=texture(sp,u).r*step(abs(fract(u.x-oku+.5)-.5),.13);/* şeklin çevresi aydınlık kalır, uzağı sıcak bir loşluğa geçer */float is=smoothstep(.02,.42,.5*textureLod(sp,u,4.6).r+.3*textureLod(sp,u,5.6).r+.2*textureLod(sp,u,6.4).r)*step(abs(fract(u.x-oku+.5)-.5),.2);c*=mix(vec3(1.),mix(vec3(.50,.42,.355),vec3(1.,.985,.955),is),odak);c+=odak*ic*vec3(.05,.028,.016);}
    o=vec4(c,1.);return;}
  else if(P<4.5){/* kahvenin yüzü: fotoğraf */vec2 r=vo.xy/ko;vec2 k=vec2(.4541,.4170)+vec2(r.x,-r.y)*.2215;c=texture(kh,k).rgb*mix(.62,1.,smoothstep(.55,1.45,vo.z));}
  c*=yan;c+=oda(reflect(-v,n))*fr*.55*step(P,3.9);o=vec4(c,1.);}`;
/* zemin: tahta, gölge, başlangıçta fotoğraftaki fincan */
const ZFs=`in vec2 v;uniform sampler2D th,kh;uniform vec4 z;uniform vec2 en;uniform vec3 g1,g2;uniform vec4 fo;uniform float bl,ac,us;out vec4 o;
void main(){vec2 p=v*en;if(us>.5){vec2 q=(p-fo.xy)/fo.z;float m=(1.-smoothstep(.972,.984,length(q)))*fo.w;o=vec4(texture(kh,.5+q*.4917).rgb*m,m);return;}vec2 k=(p-z.xy)/z.zw;vec3 c=textureLod(th,k,bl*6.).rgb;if(bl>.05){c=(c+textureLod(th,k+vec2(.03,.02)*bl,bl*6.).rgb+textureLod(th,k-vec2(.02,.03)*bl,bl*6.).rgb)/3.;}
  c=mix(c,vec3(.93,.945,.95),bl*.62);
  float d=length(p-g1.xy)/g1.z;c*=1.-g2.x*(1.-smoothstep(1.-g2.y,1.+g2.y,d));d=length(p-g1.xy+vec2(-.02,-.03)*g1.z)/g1.z;c*=1.-g2.z*(1.-smoothstep(.97,1.05,d));
  if(fo.w>0.){vec2 q=(p-fo.xy)/fo.z;float r=length(q);vec3 f=texture(kh,.5+q*.4917).rgb;c=mix(c,f,(1.-smoothstep(.972,.984,r))*fo.w);}
  o=vec4(mix(c,vec3(.965,.968,.965),ac),1.);}`;
/* küçük matris/dördey yardımcıları */
const Dq={eks(x,y,z,a){const s=Math.sin(a/2);return[x*s,y*s,z*s,Math.cos(a/2)]},carp(a,b){return[a[3]*b[0]+a[0]*b[3]+a[1]*b[2]-a[2]*b[1],a[3]*b[1]-a[0]*b[2]+a[1]*b[3]+a[2]*b[0],a[3]*b[2]+a[0]*b[1]-a[1]*b[0]+a[2]*b[3],a[3]*b[3]-a[0]*b[0]-a[1]*b[1]-a[2]*b[2]]},
  mat(q){const[x,y,z,w]=q;return[1-2*(y*y+z*z),2*(x*y+z*w),2*(x*z-y*w),2*(x*y-z*w),1-2*(x*x+z*z),2*(y*z+x*w),2*(x*z+y*w),2*(y*z-x*w),1-2*(x*x+y*y)]},
  uy(m,p){return[m[0]*p[0]+m[3]*p[1]+m[6]*p[2],m[1]*p[0]+m[4]*p[1]+m[7]*p[2],m[2]*p[0]+m[5]*p[1]+m[8]*p[2]]},
  ara(a,b,t){let d=a[0]*b[0]+a[1]*b[1]+a[2]*b[2]+a[3]*b[3],s=1;if(d<0){d=-d;s=-1}if(d>.9995)return a.map((v,i)=>v+(b[i]*s-v)*t);const o=Math.acos(d),k=Math.sin(o),x=Math.sin((1-t)*o)/k,y=Math.sin(t*o)/k*s;return a.map((v,i)=>v*x+b[i]*y)},
  bak(e,h){/* göz e, hedef h, yukarı +z: fincan uzayından kameraya dönüş */const f=h.map((v,i)=>v-e[i]),l=Math.hypot(...f);f.forEach((v,i)=>f[i]=v/l);const r=[f[1],-f[0],0],m=Math.hypot(r[0],r[1]);r[0]/=m;r[1]/=m;const u=[r[1]*f[2]-r[2]*f[1],r[2]*f[0]-r[0]*f[2],r[0]*f[1]-r[1]*f[0]];
    const a=[r[0],u[0],-f[0],r[1],u[1],-f[1],r[2],u[2],-f[2]],t=a[0]+a[4]+a[8];let q;if(t>0){const s=Math.sqrt(t+1)*2;q=[(a[5]-a[7])/s,(a[6]-a[2])/s,(a[1]-a[3])/s,s/4]}else if(a[0]>a[4]&&a[0]>a[8]){const s=Math.sqrt(1+a[0]-a[4]-a[8])*2;q=[s/4,(a[3]+a[1])/s,(a[6]+a[2])/s,(a[5]-a[7])/s]}else if(a[4]>a[8]){const s=Math.sqrt(1+a[4]-a[0]-a[8])*2;q=[(a[3]+a[1])/s,s/4,(a[7]+a[5])/s,(a[6]-a[2])/s]}else{const s=Math.sqrt(1+a[8]-a[0]-a[4])*2;q=[(a[6]+a[2])/s,(a[7]+a[5])/s,s/4,(a[1]-a[3])/s]}return q}};
const FH=1.625,ZS=.13,GD=11,GE=[1.24,-2.2],TR=2.44,TO=.968;/* fincan boyu, tabağın çukuru, göz yüksekliği ve yeri, tabak yarıçapı */
class Fincan{
  constructor(c){this.c=c;const g=this.g=GL.ac(c,{antialias:true,alpha:false});this.don=0;this.tz=-3;this.odak=0;this.oku=0;this.dm=new Float32Array(32);this.d=[...Array(8)].map(()=>({s:9}));if(!g)return;
    this.F=GL.prog(g,FVs,FFs);this.Z=GL.prog(g,'out vec2 v;void main(){vec2 q=vec2((gl_VertexID<<1)&2,gl_VertexID&2);v=vec2(q.x,1.-q.y);gl_Position=vec4(q*2.-1.,.9999,1.);}',ZFs);this.bos=g.createVertexArray();this.orgu()}
  ag(){return this.g&&!this.g.isContextLost()}
  /* yüzeyler: döndürülen kesitler + kulp */
  orgu(){const g=this.g,yum=(P,k)=>{const o=[];for(let i=0;i<P.length-1;i++)for(let j=0;j<k;j++){const t=j/k,q=n=>P[Math.max(0,Math.min(P.length-1,n))],a=q(i-1),b=q(i),c=q(i+1),d=q(i+2);o.push([0,1].map(m=>.5*(2*b[m]+(c[m]-a[m])*t+(2*a[m]-5*b[m]+4*c[m]-d[m])*t*t+(3*b[m]-a[m]-3*c[m]+d[m])*t*t*t)))}o.push(P[P.length-1]);return o};
    const NS=128,parca=(L)=>{const V=[],I=[];for(const[P,no,vf]of L){const b=V.length/9;let s=0;const S=P.map((p,i)=>s+=i?Math.hypot(p[0]-P[i-1][0],p[1]-P[i-1][1]):0);P.forEach((p,i)=>{const a=P[Math.max(0,i-1)],c=P[Math.min(P.length-1,i+1)],dx=c[0]-a[0],dz=c[1]-a[1],l=Math.hypot(dx,dz)||1,nr=dz/l,nz=-dx/l,v=vf?vf(p,S[i],s):S[i]/s;for(let k=0;k<=NS;k++){const q=k/NS*Math.PI*2,x=Math.cos(q),y=Math.sin(q);V.push(p[0]*x,p[0]*y,p[1],nr*x,nr*y,nz,k/NS,v,no)}});
        for(let i=0;i<P.length-1;i++)for(let k=0;k<NS;k++){const a=b+i*(NS+1)+k,c=a+NS+1;I.push(a,a+1,c,c,a+1,c+1)}}return[V,I]};
    const ic=yum([[.962,1.612],[.952,1.57],[.925,1.38],[.892,1.1],[.846,.8],[.778,.53],[.69,.335],[.585,.215],[.46,.162],[.25,.145],[0,.14]],7);
    /* iç kesit: v=1 duvarın bittiği yer */let s=0,sd=0;const S=ic.map((p,i)=>{s+=i?Math.hypot(p[0]-ic[i-1][0],p[1]-ic[i-1][1]):0;if(p[0]>.50)sd=s;return s});this.kes=ic.map((p,i)=>[S[i]/sd,p[0],p[1]]);
    const[V,I]=parca([[yum([[0,.075],[.40,.075],[.455,.06],[.475,.012],[.50,0],[.545,.004],[.575,.05],[.605,.11],[.675,.175]],4),1],[yum([[.675,.175],[.752,.29],[.838,.52],[.90,.8],[.944,1.1],[.974,1.38],[.992,1.55]],8),2,(p,a,b)=>1-a/b],[yum([[.992,1.55],[.999,1.595],[.99,1.622],[.972,1.624],[.962,1.612]],4),1],[ic,3,(p,a)=>a/sd]]);
    /* kulp */const kn=V.length/9,KN=26,KM=14,ka=2.36,cx=Math.cos(ka),cy=Math.sin(ka);for(let i=0;i<=KN;i++){const t=i/KN,a=lerp(-1.42,1.42,t),r=.91+.62*Math.max(0,Math.cos(a))**.8,z=.93+.46*Math.sin(a)+.05,dr=-.62*.8*Math.sin(a)*Math.max(.05,Math.cos(a))**-.2,dz=.46*Math.cos(a),l=Math.hypot(dr,dz);const nr=dz/l,nz=-dr/l;for(let j=0;j<=KM;j++){const q=j/KM*6.2832,u=Math.cos(q)*.050,w=Math.sin(q)*.115;const R0=r+nr*u,Z=z+nz*u;const N0=[nr*Math.cos(q)/.05,Math.sin(q)/.115,nz*Math.cos(q)/.05],L=Math.hypot(...N0);V.push(R0*cx-w*cy,R0*cy+w*cx,Z,(N0[0]*cx-N0[1]*cy)/L,(N0[0]*cy+N0[1]*cx)/L,N0[2]/L,t,j/KM,1)}}
    for(let i=0;i<KN;i++)for(let j=0;j<KM;j++){const a=kn+i*(KM+1)+j,b=a+KM+1;I.push(a,b,a+1,a+1,b,b+1)}
    const T=parca([[yum([[0,.10],[.62,.10],[.70,.112],[.80,.12],[1.3,.165],[1.8,.235],[2.2,.31],[2.40,.355]],6).reverse(),0],[yum([[2.40,.355],[2.438,.35],[2.43,.325],[2.2,.265],[1.8,.19],[1.42,.13],[1.33,.10],[1.30,.012],[1.24,0],[1.18,.012],[1.15,.07],[1.0,.075],[0,.075]],5).reverse(),1]]),K=parca([[[[1,0],[.5,0],[0,0]],4]]);
    const kur=([V,I])=>{const a=g.createVertexArray();g.bindVertexArray(a);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array(V),g.STATIC_DRAW);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint32Array(I),g.STATIC_DRAW);[0,1,2].forEach(i=>{g.enableVertexAttribArray(i);g.vertexAttribPointer(i,3,g.FLOAT,false,36,i*12)});g.bindVertexArray(null);return{a,n:I.length}};
    this.mf=kur([V,I]);this.mt=kur(T);this.mk=kur(K)}
  async yukle(){const g=this.g,[ta,th,kh]=await Promise.all(['tabak','tahta','fincan'].map(n=>GL.yuk('kahve/'+n+'.avif')));this.ta=GL.doku(g,ta,{mip:1});this.th=GL.doku(g,th,{mip:1});this.kh=GL.doku(g,kh,{mip:1});this.to=th.naturalWidth/th.naturalHeight;
    const b=(r,x)=>{const t=GL.doku(g,null,{tekrar:1});g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);g.texImage2D(g.TEXTURE_2D,0,g.R8,1,1,0,g.RED,g.UNSIGNED_BYTE,new Uint8Array([x]));return t};this.tl=b(0,190);this.sp=b(0,0);await Telve.yukle();
    this.gr=GL.doku(g,null,{tekrar:1});g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,1024,1024,0,g.RGBA,g.UNSIGNED_BYTE,Telve.E);this.mip(g)}
  mip(g){g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);const e=g.getExtension('EXT_texture_filter_anisotropic');if(e)g.texParameterf(g.TEXTURE_2D,e.TEXTURE_MAX_ANISOTROPY_EXT,4)}
  /* kurulan desen ekran kartına */
  yaz(){const g=this.g,{W,H,w,h,O,ic}=Telve,n=W/4*H/4,b=new Uint8Array(n);for(let i=0;i<n;i++)b[i]=kis(ic[i]*1.6-.3)*255;
    g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);g.pixelStorei(g.UNPACK_ALIGNMENT,1);g.bindTexture(g.TEXTURE_2D,this.sp);g.texImage2D(g.TEXTURE_2D,0,g.R8,W/4,H/4,0,g.RED,g.UNSIGNED_BYTE,b);this.mip(g);
    g.bindTexture(g.TEXTURE_2D,this.tl);g.texImage2D(g.TEXTURE_2D,0,g.R8,w,h,0,g.RED,g.UNSIGNED_BYTE,O);this.mip(g);g.pixelStorei(g.UNPACK_ALIGNMENT,4)}
  olc(W,H){this.W=W;this.H=H;this.r=Math.min(W*.48,H*.285);this.cx=W/2;this.cy=H*.605;this.u=this.r/TR;
    /* son görünüş: gözün fincan içindeki yeri */const e=this.e1=[0,-.66,2.12],h=[0,.80,.98-.0];this.q1=Dq.bak(e,h);const m=Dq.mat(this.q1);this.p1=Dq.uy(m,e).map(v=>-v);const ty=1/Math.tan(.655),tx=ty*H/W;this.pr1=[tx,ty,0,H/W<1.82?-.02:.0]}
  /* dış görünüşün izdüşümü */
  pr0(z=1){const a=2*this.u*z/this.W,b=2*this.u*z/this.H;return[a*GD,b*GD,a*GE[0]+2*this.cx/this.W-1,b*GE[1]+1-2*this.cy/this.H]}
  /* dünya (tahta z=0) → kamera */
  cam(p){return[p[0]-GE[0],p[1]-GE[1],p[2]-GD]}
  ciz(d){/* d: fq,fp fincan (dördey, kamera uzayı yer) · tq,tp tabak · pr · ko kahve boyu (0 yok) · bl zemin bulanıklığı · gol gölge [x,y,r,koyuluk,yumuşaklık,değme] · foto · ac */
    const g=this.g,c=this.c,W=c.width,H=c.height;g.viewport(0,0,W,H);g.disable(g.BLEND);g.disable(g.CULL_FACE);g.clearDepth(1);g.enable(g.DEPTH_TEST);g.depthMask(true);g.clear(g.DEPTH_BUFFER_BIT);
    const dok=(i,t,u)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t);u&&g.uniform1i(u,i)};
    {const u=this.Z.u;g.disable(g.DEPTH_TEST);g.useProgram(this.Z.p);g.bindVertexArray(this.bos);dok(0,this.th,u.th);dok(1,this.kh,u.kh);const z=(d.zz||1),w=Math.max(this.W,this.H*this.to)*z*1.02,h=w/this.to;g.uniform4f(u.z,(this.W-w)/2,(this.H-h)/2,w,h);g.uniform2f(u.en,this.W,this.H);const s=d.gol||[0,0,1,0,.3,0];g.uniform3f(u.g1,s[0],s[1],s[2]);g.uniform3f(u.g2,s[3],s[4],s[5]);g.uniform4f(u.fo,this.cx,this.cy,this.r*z,d.foto>=1?1:0);g.uniform1f(u.bl,d.bl||0);g.uniform1f(u.ac,d.ac||0);g.uniform1f(u.us,0);g.drawArrays(g.TRIANGLES,0,3);g.enable(g.DEPTH_TEST)}
    if(d.foto>=1)return;const u=this.F.u;g.useProgram(this.F.p);dok(0,this.ta,u.ta);dok(1,this.tl,u.tl);dok(2,this.sp,u.sp);dok(3,this.kh,u.kh);dok(4,this.gr,u.gr);g.uniform1f(u.t,d.t||0);g.uniform1f(u.don,this.don);g.uniform1f(u.tz,this.tz);g.uniform1f(u.kur,d.kur??1);g.uniform1f(u.odak,this.odak);g.uniform1f(u.oku,this.oku);g.uniform1f(u.so,d.so??0);g.uniform2f(u.og,0,0);g.uniform1f(u.gz,d.gz||0);
    const D=this.dm;this.d.forEach((k,i)=>{D[i*4]=k.x||0;D[i*4+1]=k.y||0;D[i*4+2]=k.g||.02;D[i*4+3]=k.k||0});g.uniform4fv(u.dm,D);g.uniform4f(u.pr,...d.pr);
    const mod=(q,p)=>{const m=Dq.mat(q);g.uniformMatrix3fv(u.N,false,m);g.uniformMatrix4fv(u.M,false,[m[0],m[1],m[2],0,m[3],m[4],m[5],0,m[6],m[7],m[8],0,p[0],p[1],p[2],1]);return m};
    if(d.tp){const m=mod(d.tq,d.tp).map(v=>v*TO);g.uniformMatrix4fv(u.M,false,[m[0],m[1],m[2],0,m[3],m[4],m[5],0,m[6],m[7],m[8],0,...d.tp,1]);g.bindVertexArray(this.mt.a);g.drawElements(g.TRIANGLES,this.mt.n,g.UNSIGNED_INT,0)}
    const m=mod(d.fq,d.fp);g.bindVertexArray(this.mf.a);g.drawElements(g.TRIANGLES,this.mf.n,g.UNSIGNED_INT,0);
    if(d.ko>0){const z=lerp(.2,1.50,d.ko),r=this.yaricap(z)*1.004;g.uniform1f(u.ko,r);const k=[0,0,z],a=Dq.uy(m,k);g.uniformMatrix4fv(u.M,false,[m[0]*r,m[1]*r,m[2]*r,0,m[3]*r,m[4]*r,m[5]*r,0,m[6],m[7],m[8],0,a[0]+d.fp[0],a[1]+d.fp[1],a[2]+d.fp[2],1]);g.uniform1f(u.ko,1);g.bindVertexArray(this.mk.a);g.drawElements(g.TRIANGLES,this.mk.n,g.UNSIGNED_INT,0)}
    if(d.foto>0){const u=this.Z.u;g.disable(g.DEPTH_TEST);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.useProgram(this.Z.p);g.bindVertexArray(this.bos);dok(1,this.kh,u.kh);g.uniform1f(u.us,1);g.uniform4f(u.fo,this.cx,this.cy,this.r,d.foto);g.drawArrays(g.TRIANGLES,0,3)}
    g.bindVertexArray(null)}
  yaricap(z){const K=this.kes;for(let i=1;i<K.length;i++)if(K[i][2]<=z){const t=(z-K[i][2])/(K[i-1][2]-K[i][2]);return lerp(K[i][1],K[i-1][1],t)}return .5}
  /* doku noktası → ekran (son görünüşte) */
  ekran(X,Y,pr=this.pr1){const v=Y/Telve.H,K=this.kes;let i=1;while(i<K.length-1&&K[i][0]<v)i++;const t=kis((v-K[i-1][0])/(K[i][0]-K[i-1][0])),r=lerp(K[i-1][1],K[i][1],t),z=lerp(K[i-1][2],K[i][2],t),a=6.2831853*(.25+this.don-X/Telve.W),m=this.m1||(this.m1=Dq.mat(this.q1)),p=Dq.uy(m,[r*Math.cos(a),r*Math.sin(a),z]).map((q,j)=>q+this.p1[j]),d=-p[2];return d<.05?null:[((pr[0]*p[0]/d+pr[2])*.5+.5)*this.W,(.5-(pr[1]*p[1]/d+pr[3])*.5)*this.H]}
}
