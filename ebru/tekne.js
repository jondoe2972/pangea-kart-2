/* Tekne: suyun üstünde yüzen boya. Damla komşularını iter, biz sürükler, tarak hepsini çeker. */
'use strict';
class Tekne{
  constructor(c,zemin='#efe6d2'){this.c=c;this.x=c.getContext('2d');this.zemin=zemin;this.L=[];this.b=[];this.t=[];this.kir=1;this.A=1.8}
  boyut(M,o=2){tuval(this.c,M,o);this.A=this.c.height/this.c.width;this.kir=1}
  temizle(){this.L=[];this.b=[];this.t=[];this.kir=1}
  /* yeni damla: r0'dan r1'e büyür */
  damla(x,y,r,renk,ms=520){const n=kis(Math.round(r*420),18,72),p=[],r0=.0025;for(let i=0;i<n;i++){const a=i/n*6.2832;p.push(x+Math.cos(a)*r0,y+Math.sin(a)*r0)}const d={c:renk,p};this.L.push(d);this.b.push({d,x,y,r0,r,s:r0,t:0,ms});if(ms<=0)this.adim(1);return d}
  it(x,y,dx,dy,r=.06){/* parmak: yakındaki boya parmakla gider */const k=1/(r*r),R=r*2.7;for(const d of this.L){const p=d.p;if(d.k&&(x<d.k[0]-R||x>d.k[2]+R||y<d.k[1]-R||y>d.k[3]+R))continue;for(let i=0;i<p.length;i+=2){const a=p[i]-x,b=p[i+1]-y,q=(a*a+b*b)*k;if(q<7){const w=Math.exp(-q);p[i]+=dx*w;p[i+1]+=dy*w}}this.bol(d)}for(const b of this.b){const a=b.x-x,c=b.y-y,q=(a*a+c*c)*k;if(q<7){const w=Math.exp(-q);b.x+=dx*w;b.y+=dy*w}}this.kir=1}
  tara(o){/* o: {dik:1|0, ar, g, yon, ms} */this.t.push(Object.assign({t:0,z:0,ar:.12,g:.3,yon:1,ms:900,dik:1,kay:0},o))}
  bol(d,e=.014){const p=d.p,n=p.length;let u=0,x0=9,y0=9,x1=-9,y1=-9;for(let i=0;i<n;i+=2){const j=(i+2)%n,a=p[j]-p[i],b=p[j+1]-p[i+1];if(a*a+b*b>e*e)u++;const X=p[i],Y=p[i+1];if(X<x0)x0=X;if(X>x1)x1=X;if(Y<y0)y0=Y;if(Y>y1)y1=Y}d.k=[x0,y0,x1,y1];if(!u||n>3600)return;const q=[];for(let i=0;i<n;i+=2){const j=(i+2)%n,X=p[i],Y=p[i+1],a=p[j]-X,b=p[j+1]-Y,l=Math.hypot(a,b);q.push(X,Y);if(l>e){const h=(i+n-2)%n,m=(j+2)%n;/* Catmull ortası: köşe bırakmaz */q.push((-p[h]+9*X+9*p[j]-p[m])/16,(-p[h+1]+9*Y+9*p[j+1]-p[m+1])/16)}}d.p=q}
  adim(dt){let is=0;for(const b of this.b){is=1;b.t+=dt*1000;const q=b.ms<=0?1:kis(b.t/b.ms,0,1),s=b.r0+(b.r-b.r0)*(1-Math.pow(1-q,3)),f=s*s-b.s*b.s,o=s/b.s;if(f>0)for(const d of this.L){const p=d.p;if(d===b.d){for(let i=0;i<p.length;i+=2){p[i]=b.x+(p[i]-b.x)*o;p[i+1]=b.y+(p[i+1]-b.y)*o}}else for(let i=0;i<p.length;i+=2){const x=p[i]-b.x,y=p[i+1]-b.y,h=x*x+y*y+1e-9,w=Math.sqrt(1+f/h);p[i]=b.x+x*w;p[i+1]=b.y+y*w}this.bol(d)}for(const c of this.b)if(c!==b){const x=c.x-b.x,y=c.y-b.y,h=x*x+y*y+1e-6,w=Math.sqrt(1+f/h);c.x=b.x+x*w;c.y=b.y+y*w}b.s=s;b.bit=q>=1}
    if(is)this.b=this.b.filter(b=>!b.bit);
    const T=this.t[0];if(T){is=1;T.t+=dt*1000;const q=kis(T.t/T.ms,0,1),z=T.g*(q*q*(3-2*q)),dz=(z-T.z)*T.yon,e=T.ar*.2;T.z=z;for(const d of this.L){const p=d.p;for(let i=0;i<p.length;i+=2){const a=T.dik?p[i]:p[i+1],m=Math.abs(((a-T.kay)/T.ar%1+1)%1-.5)*T.ar,f=Math.pow(.5,(T.ar/2-m)/e)*dz;if(T.dik)p[i+1]+=f;else p[i]+=f}this.bol(d,.011)}if(q>=1)this.t.shift()}
    if(is)this.kir=1;return is}
  serp(R,n=26,r0=.018,r1=.07,ms=700,ust){for(let i=0;i<n;i++)this.damla(Math.random()*1.1-.05,(ust??0)+Math.random()*(this.A-(ust??0)),lerp(r0,r1,Math.random()**1.7),R[i%R.length],ms*(.7+Math.random()*.6))}
  ciz(){if(!this.kir)return;this.kir=0;this.resim(this.x,0,0,this.c.width,this.c.height)}
  static doku(){if(!this.dk){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d'),d=x.createImageData(256,256);for(let i=0;i<65536;i++){const v=128+(Math.random()-.5)*70+(Math.random()<.03?-46:0);d.data.set([v,v,v,255],i*4)}x.putImageData(d,0,0);this.dk=c}return this.dk}
  resim(x,X,Y,W,H){const o=W;x.save();x.beginPath();x.rect(X,Y,W,H);x.clip();x.fillStyle=this.zemin;x.fillRect(X,Y,W,H);x.translate(X,Y);x.lineJoin='round';for(const d of this.L){const p=d.p;if(p.length<6)continue;if(d.k&&(d.k[2]<0||d.k[0]>1||d.k[3]<0||d.k[1]>H/W))continue;x.beginPath();x.moveTo(p[0]*o,p[1]*o);for(let i=2;i<p.length;i+=2)x.lineTo(p[i]*o,p[i+1]*o);x.closePath();x.fillStyle=d.c;x.fill();x.strokeStyle='#0000001f';x.lineWidth=Math.max(1,o*.0016);x.stroke()}
    x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='soft-light';x.globalAlpha=.55;x.fillStyle=x.createPattern(Tekne.doku(),'repeat');x.fillRect(X,Y,W,H);x.restore()}
}
