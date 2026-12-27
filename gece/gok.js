/* Gökyüzü: yıldızlar, takımyıldızlar, Samanyolu, Ay ve gezegenler. Yer: Türkiye'nin ortası (39° K, 35° D). */
'use strict';
const DR=Math.PI/180,EN=39*DR,BOY=35;
const YIL=(()=>{const s=atob(YV),n=s.length/6,b=new DataView(new ArrayBuffer(s.length));for(let i=0;i<s.length;i++)b.setUint8(i,s.charCodeAt(i));const o=new Float32Array(n*5);for(let i=0;i<n;i++){const a=b.getUint16(i*6,true)/65535*2*Math.PI,d=b.getInt16(i*6+2,true)/32767*Math.PI/2,c=Math.cos(d);o.set([c*Math.cos(a),c*Math.sin(a),Math.sin(d),b.getUint8(i*6+4)/255*8-1.6,b.getUint8(i*6+5)/255],i*5)}return o})();
const vek=(a,d)=>{a*=DR;d*=DR;const c=Math.cos(d);return[c*Math.cos(a),c*Math.sin(a),Math.sin(d)]};
const TK=TKM.map(([k,ad,L])=>{const l=L.map(q=>{const r=[];for(let i=0;i<q.length;i+=2)r.push(vek(q[i],q[i+1]));return r}),m=[0,0,0];let n=0;l.forEach(q=>q.forEach(v=>{n++;for(let i=0;i<3;i++)m[i]+=v[i]}));const b=Math.hypot(...m);return{k,ad,l,m:m.map(v=>v/b)}});
/* gün sayısı (2000 başından), düşük duyarlıklı gök hesabı: Schlyter */
const gunNo=ms=>ms/864e5-10956;
const yst=ms=>{const j=ms/864e5+2440587.5-2451545;return((280.46061837+360.98564736629*j+BOY)%360+360)%360};
const kep=(M,e)=>{let E=M+e*Math.sin(M)*(1+e*Math.cos(M));for(let i=0;i<6;i++)E-=(E-e*Math.sin(E)-M)/(1-e*Math.cos(E));return E};
const S_=v=>Math.sin(v*DR),C_=v=>Math.cos(v*DR);
function gokCisim(ms){const d=gunNo(ms),ob=23.4393-3.563e-7*d,o={};
  const ws=282.9404+4.70935e-5*d,es=.016709-1.151e-9*d,Ms=356.047+.9856002585*d,E=kep(Ms*DR,es),xv=Math.cos(E)-es,yv=Math.sqrt(1-es*es)*Math.sin(E),rs=Math.hypot(xv,yv),ls=Math.atan2(yv,xv)/DR+ws,xs=rs*C_(ls),ys=rs*S_(ls);
  const eq=(x,y,z)=>{const Y=y*C_(ob)-z*S_(ob),Z=y*S_(ob)+z*C_(ob),r=Math.hypot(x,Y,Z);return[x/r,Y/r,Z/r]};
  o.gunes=eq(xs,ys,0);
  const yor=(N,i,w,a,e,M)=>{const E=kep(((M%360+360)%360)*DR,e),x=a*(Math.cos(E)-e),y=a*Math.sqrt(1-e*e)*Math.sin(E),v=Math.atan2(y,x)/DR,r=Math.hypot(x,y);return[r*(C_(N)*C_(v+w)-S_(N)*S_(v+w)*C_(i)),r*(S_(N)*C_(v+w)+C_(N)*S_(v+w)*C_(i)),r*S_(v+w)*S_(i)]};
  { /* Ay */const N=125.1228-.0529538083*d,w=318.0634+.1643573223*d,M=115.3654+13.0649929509*d,p=yor(N,5.1454,w,60.2666,.0549,M);let lo=Math.atan2(p[1],p[0])/DR,la=Math.atan2(p[2],Math.hypot(p[0],p[1]))/DR,r=Math.hypot(...p);
    const Ls=Ms+ws,Lm=M+w+N,D=Lm-Ls,F=Lm-N;lo+=-1.274*S_(M-2*D)+.658*S_(2*D)-.186*S_(Ms)-.059*S_(2*M-2*D)-.057*S_(M-2*D+Ms)+.053*S_(M+2*D)+.046*S_(2*D-Ms)+.041*S_(M-Ms)-.035*S_(D)-.031*S_(M+Ms)-.015*S_(2*F-2*D)+.011*S_(M-4*D);la+=-.173*S_(F-2*D)-.055*S_(M-F-2*D)-.046*S_(M+F-2*D)+.033*S_(F+2*D)+.017*S_(2*M+F);
    o.ay=eq(C_(lo)*C_(la),S_(lo)*C_(la),S_(la));o.r=r;const uz=((lo-ls)%360+360)%360;o.uz=uz;o.ayd=(1-Math.cos(uz*DR)*C_(la))/2}
  const G=[['Venüs',76.6799+2.4659e-5*d,3.3946,54.891+1.38374e-5*d,.72333,.006773,48.0052+1.6021302244*d,'#fff6dc',3.6],['Mars',49.5574+2.11081e-5*d,1.8497,286.5016+2.92961e-5*d,1.523688,.093405,18.6021+.5240207766*d,'#ff9d6b',2.6],['Jüpiter',100.4542+2.76854e-5*d,1.303,273.8777+1.64505e-5*d,5.20256,.048498,19.895+.0830853001*d,'#ffe9c4',3.2],['Satürn',113.6634+2.3898e-5*d,2.4886,339.3939+2.97661e-5*d,9.55475,.055546,316.967+.0334442282*d,'#f2dfae',2.4]];
  o.gez=G.map(([ad,N,i,w,a,e,M,renk,b])=>{const p=yor(N,i,w,a,e,M);return{ad,renk,b,v:eq(p[0]+xs,p[1]+ys,p[2])}});return o}
/* ekvator → doğu,kuzey,yukarı (θ derece: yıldız saati) */
const ufk=th=>{const c=Math.cos(th*DR),s=Math.sin(th*DR),f=Math.sin(EN),g=Math.cos(EN);return[-s,c,0, -f*c,-f*s,g, g*c,g*s,f]};
const carp=(m,v)=>[m[0]*v[0]+m[1]*v[1]+m[2]*v[2],m[3]*v[0]+m[4]*v[1]+m[5]*v[2],m[6]*v[0]+m[7]*v[1]+m[8]*v[2]];
/* bakış: az (kuzeyden doğuya), yük; satırlar sağ, yukarı, ileri */
const bakis=(az,al)=>{const a=az*DR,h=al*DR,s=Math.sin(a),c=Math.cos(a),k=Math.sin(h),n=Math.cos(h);return[c,-s,0,-s*k,-c*k,n,s*n,c*n,k]};
const mm=(a,b)=>{const o=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)o.push(a[i*3]*b[j]+a[i*3+1]*b[3+j]+a[i*3+2]*b[6+j]);return o};
const Gok={th:0,az:180,al:42,fov:92,iz:0,ciz_:1,cizgi:1,parla:0,hedef:null,secili:null,tkm:null,cis:null,yer:1,mw:1,
  kur(c,u){this.c=c;this.u=u;this.x=u.getContext('2d');const g=this.g=GL.ac(c,{alpha:false,antialias:false});if(!g)return this.iyi=0;
    this.p1=GL.prog(g,GL.tam,`in vec2 v;uniform vec2 olc;uniform mat3 C,E;uniform float yer,mw,sis;out vec4 o;
float h(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float n(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+1.),f.x),f.y),f.z);}
float fb(vec3 p){return n(p)*.5+n(p*2.1+3.)*.26+n(p*4.3+9.)*.14+n(p*9.1+5.)*.1;}
void main(){vec2 q=(v*2.-1.)*olc;float r=dot(q,q)*.25;vec3 k=vec3(q,1.-r)/(1.+r);vec3 d=C*k;/* doğu,kuzey,yukarı */
 float u=d.z;vec3 g=mix(vec3(.085,.15,.34),vec3(.030,.050,.150),smoothstep(-.02,.75,u));g+=vec3(.16,.13,.17)*exp(-max(u,0.)*7.5)*.75;
 vec3 e=E*d;/* ekvator */
 float b=dot(e,vec3(-.8677,-.1981,.4560));float gm=dot(e,vec3(-.0549,-.8734,-.4838));float gl=dot(e,vec3(.4941,-.4448,.7470));
 float nz=fb(e*7.),n2=fb(e*3.2+4.);float w=mix(.10,.21,smoothstep(-.2,1.,gm));float bb=b+(n2-.5)*.10;float ban=exp(-bb*bb/(w*w));float par=mix(.22,1.,smoothstep(-.7,.95,gm))+.28*exp(-pow(acos(clamp(gl,-1.,1.))/.7,2.));
 float toz=smoothstep(.44,.66,fb(e*5.2+11.))*exp(-pow(b+.0,2.)/.006)*smoothstep(-.5,.7,gm+gl*.4);
 vec3 sm=mix(vec3(.40,.46,.72),vec3(.98,.80,.66),smoothstep(.1,.95,gm)*exp(-b*b*30.));g+=sm*ban*par*(.35+nz*1.1)*(1.-toz*.78)*.42*mw*smoothstep(-.02,.35,u);
 float a=atan(d.x,d.y);float ds=.030+.045*n(vec3(cos(a)*2.4,sin(a)*2.4,1.))+.028*n(vec3(cos(a)*7.,sin(a)*7.,5.))+.008*n(vec3(cos(a)*30.,sin(a)*30.,8.));float d2=.012+.03*n(vec3(cos(a)*5.,sin(a)*5.,21.))+.012*n(vec3(cos(a)*60.,sin(a)*60.,2.));
 float px=.0022*olc.x;g=mix(g,vec3(.045,.062,.135),smoothstep(ds+px,ds-px,u)*yer);g=mix(g,vec3(.012,.016,.036),smoothstep(d2+px,d2-px,u)*yer);
 g+=(h(vec3(gl_FragCoord.xy,3.))-.5)*.012;o=vec4(g*sis,1.);}`);
    this.p2=GL.prog(g,`layout(location=0)in vec3 v;layout(location=1)in vec2 m;uniform mat3 A,U;uniform vec2 olc;uniform float px,t,ek,yer;out vec3 r;out float a;void main(){vec3 h=v*U;vec3 k=v*A;float z=1.+k.z;gl_Position=vec4(2.*k.xy/olc,0.,max(z,.0001));if(z<.12||h.z<.012*yer)gl_Position=vec4(9.,9.,0.,1.);
 float s=pow(2.512,-m.x*.5);float b=px*(1.05+3.1*s);float al=clamp(1.35-m.x*.16,.18,1.);float q=fract(sin(dot(v.xy,vec2(12.9,78.2)))*43758.);al*=1.-.28*smoothstep(.0,.6,1.-h.z)*(.5+.5*sin(t*(3.+q*5.)+q*40.));gl_PointSize=b*3.4;a=al*ek*smoothstep(0.,.12,h.z+(1.-yer));
 r=mix(vec3(.62,.76,1.),mix(vec3(1.,.98,.94),vec3(1.,.70,.42),smoothstep(.45,.9,m.y)),smoothstep(.1,.45,m.y));}`,`in vec3 r;in float a;out vec4 o;void main(){vec2 q=gl_PointCoord*2.-1.;float d=dot(q,q);if(d>1.)discard;float k=smoothstep(.16,.05,d)+.30*pow(1.-d,3.);vec3 c=mix(r,vec3(1.),smoothstep(.10,.0,d)*.75);o=vec4(c*k*a,k*a*0.);}`);
    this.va=g.createVertexArray();g.bindVertexArray(this.va);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,YIL,g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,3,g.FLOAT,false,20,0);g.enableVertexAttribArray(1);g.vertexAttribPointer(1,2,g.FLOAT,false,20,12);this.bos=g.createVertexArray();this.iyi=g.getError()===0&&!g.isContextLost()?1:0},
  boyut(w,h){const o=Math.min(devicePixelRatio||1,2);this.o=o;this.w=w;this.h=h;for(const c of[this.c,this.u]){if(!c)continue;c.width=Math.round(w*o);c.height=Math.round(h*o)}},
  olc(){const k=2*Math.tan(this.fov*DR/4);return[k,k*this.h/this.w]},
  /* gök yönü → ekran (kare noktası, css px) */
  yan(v){const k=carp(this.A,v),z=1+k[2];if(z<.25)return null;const[a,b]=this.e;return[(2*k[0]/z/a+1)*.5*this.w,(1-2*k[1]/z/b)*.5*this.h]},
  yuk(v){return Math.asin(kis(carp(this.U,v)[2],-1,1))/DR},
  ciz(t){this.U=ufk(this.th);this.C=bakis(this.az,this.al);this.A=mm(this.C,this.U);this.e=this.olc();const g=this.g,x=this.x,o=this.o;
    if(this.iyi&&!g.isContextLost()){const w=this.c.width,h=this.c.height;g.viewport(0,0,w,h);g.disable(g.BLEND);let u=this.p1.u;g.useProgram(this.p1.p);g.bindVertexArray(this.bos);g.uniform2f(u.olc,...this.e);g.uniformMatrix3fv(u.C,false,T3(this.C));g.uniformMatrix3fv(u.E,false,T3(this.U));g.uniform1f(u.yer,this.yer);g.uniform1f(u.mw,this.mw);g.uniform1f(u.sis,1);g.drawArrays(g.TRIANGLES,0,3);
      g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE);u=this.p2.u;g.useProgram(this.p2.p);g.bindVertexArray(this.va);const N=this.iz?Math.min(64,Math.ceil(Math.abs(this.iz)/.22)+1):1;g.uniform2f(u.olc,...this.e);g.uniform1f(u.px,o*(this.w>600?1.25:1));g.uniform1f(u.t,t);g.uniform1f(u.yer,this.yer);
      for(let i=0;i<N;i++){const U=N>1?ufk(this.th-this.iz*i/(N-1)):this.U;g.uniformMatrix3fv(u.A,false,T3(N>1?mm(this.C,U):this.A));g.uniformMatrix3fv(u.U,false,T3(U));g.uniform1f(u.ek,N>1?(.42*(1-i/N)+.06)*Math.min(1,26/N):1);g.drawArrays(g.POINTS,0,N>1?1100:YIL.length/5)}}
    x.setTransform(o,0,0,o,0,0);x.clearRect(0,0,this.w,this.h);
    if(!this.iyi){x.fillStyle='#0a1330';x.fillRect(0,0,this.w,this.h);x.fillStyle='#fff';for(let i=0;i<1500;i++){const v=YIL.subarray(i*5,i*5+3);if(carp(this.U,v)[2]<0)continue;const p=this.yan(v);if(!p)continue;const r=Math.max(.5,2.6-YIL[i*5+3]*.45);x.beginPath();x.arc(p[0],p[1],r,0,7);x.fill()}}
    if(this.cizgi>.01)this.cizgiler(x);if(this.cis&&this.parla>.01)this.cisimler(x)},
  cizgiler(x){const S=this.secili;x.lineCap='round';x.textAlign='center';for(const k of TK){const s=S===k.k,g=this.yuk(k.m);if(this.tkm&&!this.tkm.includes(k.k))continue;x.strokeStyle=s?'#ffd9e6':'#9fc3ff';x.globalAlpha=this.cizgi*(s?1:.42)*(this.yer?yum(-4,10,g):1);if(x.globalAlpha<.02)continue;x.lineWidth=s?2:1.1;x.beginPath();let gor=0;for(const l of k.l){let o=null;for(const v of l){const p=this.yer&&carp(this.U,v)[2]<.0?null:this.yan(v);if(p&&o){const d=Math.hypot(p[0]-o[0],p[1]-o[1]);if(d<this.h*1.2&&d>14){const u=5/d;x.moveTo(lerp(o[0],p[0],u),lerp(o[1],p[1],u));x.lineTo(lerp(p[0],o[0],u),lerp(p[1],o[1],u));gor=1}}o=p}}x.stroke();
      if(gor&&this.adlar!==0){const p=this.yan(k.m);if(p&&p[0]>30&&p[0]<this.w-30&&p[1]>90&&p[1]<this.h-20){x.globalAlpha=this.cizgi*(s?1:.8)*yum(2,14,g);x.fillStyle=s?'#ffd9e6':'#cfe0ff';x.font=`${s?600:500} ${s?19:14}px "Red Hat Text",sans-serif`;x.fillText(k.ad,p[0],p[1])}}}x.globalAlpha=1},
  cisimler(x){const c=this.cis;x.textAlign='left';for(const q of c.gez){if(carp(this.U,q.v)[2]<.02)continue;const p=this.yan(q.v);if(!p)continue;x.globalAlpha=this.parla;const g=x.createRadialGradient(p[0],p[1],0,p[0],p[1],q.b*4.4);g.addColorStop(0,q.renk);g.addColorStop(.25,q.renk);g.addColorStop(.32,q.renk+'55');g.addColorStop(1,q.renk+'00');x.fillStyle=g;x.beginPath();x.arc(p[0],p[1],q.b*4.4,0,7);x.fill();x.fillStyle='#fff';x.font='600 15px "Red Hat Text",sans-serif';if(p[0]<this.w-70)x.fillText(q.ad,p[0]+11,p[1]+5);else{x.textAlign='right';x.fillText(q.ad,p[0]-11,p[1]+5);x.textAlign='left'}}
    if(carp(this.U,c.ay)[2]>.01){const p=this.yan(c.ay);if(p){const f=.03,q=c.ay.map((v,i)=>v+f*(c.gunes[i]-v)),n=Math.hypot(...q),s=this.yan(q.map(v=>v/n))||[p[0],p[1]+100],a=Math.atan2(s[1]-p[1],s[0]-p[0]);x.globalAlpha=this.parla;aycik(x,p[0],p[1],15,c.uz,a);x.fillStyle='#fff';x.font='600 15px "Red Hat Text",sans-serif';x.fillText('Ay',p[0]+21,p[1]+5)}}x.globalAlpha=1}};
const T3=m=>new Float32Array(m);
/* Ay: aydınlık yarısı Güneş'e (a açısı) bakar */
function aycik(x,cx,cy,r,uz,a){const k=Math.cos(uz*DR);x.save();x.translate(cx,cy);x.rotate(a);const h=x.createRadialGradient(0,0,r*.8,0,0,r*3.4);h.addColorStop(0,`rgba(255,246,220,${.40*(1-k)/2+.05})`);h.addColorStop(1,'rgba(255,246,220,0)');x.fillStyle=h;x.beginPath();x.arc(0,0,r*3.4,0,7);x.fill();x.fillStyle='#262e4c';x.beginPath();x.arc(0,0,r,0,7);x.fill();x.fillStyle='#fff7e2';x.beginPath();x.arc(0,0,r,-Math.PI/2,Math.PI/2);x.ellipse(0,0,Math.abs(k)*r,r,0,Math.PI/2,-Math.PI/2,k>0);x.fill();x.restore()}
const ayAdi=u=>u<9||u>351?'yeni aydı, gökte görünmüyordu':u<80?'incecik bir hilaldi':u<101?'ilk dördündü, yarısı aydınlıktı':u<165?'dolunaya yaklaşıyordu':u<195?'dolunaydı':u<259?'dolunaydan yeni çıkmıştı':u<281?'son dördündü, yarısı aydınlıktı':'incelen bir hilaldi';
