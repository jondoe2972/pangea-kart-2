/* Ada: gerçek müze modellerinden kesilmiş dodolar, gerçek Mauritius kumsalında. Boy ve gölge, ufka olan uzaklığa göre hesaplanır. */
'use strict';
class Ada{
  constructor(c){this.c=c;this.x=c.getContext('2d');this.N=42;this.OM=64;this.d=[]}
  async kur(at){const i=new Image;i.src=at;await i.decode();this.i=i;
    this.K=[[0,0,443,.537,0],[451,0,505,.503,1],[964,0,304,.349,1],[1276,0,409,.557,1],[0,448,298,.615,0],[306,448,423,.6,0],[737,448,396,.696,0],[1141,448,361,.626,0]]}
  /* x0,w: görünen sahnenin yeri; ufuk ve yer: resmin ekrandaki yükseklikleri */
  yerles(W,H,o,ufuk,ust,alt){this.W=W;this.H=H;this.o=o;let s=41;const r=()=>(s=(s*16807)%2147483647)/2147483647,D=[],B=.72,gen=Math.min(W,H*1.7);
    const koy=(x,y,n)=>{const b=B*(y-ufuk)*(n?.93+.14*r():1.06);for(const q of D){const dx=Math.abs(q.x-x),dy=Math.abs(q.y-y),m=(q.b+b)/2;if(dy<.17*m&&dx<.86*m||dy<.42*m&&dx<.46*m||dy<.1*m&&dx<1*m)return 0}
      let e=-1,t=0;for(let k=0;k<8;k++){let u=1e9;for(const q of D)if(q.k===k)u=Math.min(u,Math.hypot((q.x-x)/m0(q,b),(q.y-y)/m0(q,b)*2)+q.n*0);if(!n)u=k===0?1e9:0;u*=.85+.3*r();if(u>e){e=u;t=k}}
      D.push({x,y,b,k:t,f:n?r()<.5:0,ton:r()*2-1,n,a:this.d[n]?.a??1});return 1},m0=(q,b)=>(q.b+b)/2;
    koy(W*.5,alt-8,0);for(let n=1;n<this.N;n++){for(let i=0;i<260;i++){const v=r(),y=ust+(alt-6-ust)*Math.pow(v,1.15),x=W/2+(r()-.5)*gen*1.04;if(koy(x,y,n))break}}
    D.forEach((q,i)=>{q.n=i});/* sıra: 0 en son kalan */
    for(const q of D){q.t=kis((q.y-ust)/(alt-ust),0,1);this.resim(q)}
    this.d=D;this.s=[...D].sort((a,b)=>a.y-b.y)}
  resim(q){const[X,Y,G,ax,sag]=this.K[q.k],o=this.o,h=Math.max(8,Math.round(q.b*o)),w=Math.round(h*G/440),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.imageSmoothingQuality='high';
    if(q.f){x.translate(w,0);x.scale(-1,1)}x.drawImage(this.i,X,Y,G,440,0,0,w,h);x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='source-atop';const dol=s=>{x.fillStyle=s;x.fillRect(0,0,w,h)};
    dol(q.ton<0?`rgba(52,30,22,${-q.ton*.34})`:`rgba(226,205,186,${q.ton*.20})`);
    let g=x.createLinearGradient(w,0,0,h*.35);g.addColorStop(0,'rgba(255,232,205,.24)');g.addColorStop(.45,'rgba(255,232,205,0)');g.addColorStop(1,'rgba(24,8,44,.30)');dol(g);
    g=x.createLinearGradient(0,h*.5,0,h);g.addColorStop(0,'rgba(30,10,40,0)');g.addColorStop(.82,'rgba(30,10,40,.34)');g.addColorStop(1,'rgba(60,34,50,.18)');dol(g);
    dol(`rgba(158,146,172,${.34*(1-q.t)*(1-q.t)})`);
    /* gölge: aynı siluet, küçük çizilip büyütülünce yumuşar */
    const k=Math.max(10,Math.min(46,h/5)),z=document.createElement('canvas'),kw=k*w/h;z.width=Math.ceil(kw+8);z.height=Math.ceil(k+8);const y=z.getContext('2d');y.imageSmoothingQuality='high';y.drawImage(c,4,4,kw,k);y.globalCompositeOperation='source-in';y.fillStyle='#1d0c2c';y.fillRect(0,0,99,99);
    q.c=c;q.w=w;q.h=h;q.ax=q.f?1-ax:ax;q.z=z;q.kx=h/k}
  /* yas: 0-..; hangi dodo kaldı */
  hedef(yas){for(const q of this.d)q.v=q.n===0?yas<=this.OM:yas<this.OM*(1-q.n/this.d.length)}
  adim(dt,git){let ay=0;for(const q of this.d){const h=q.v?1:0;if(q.a!==h){const e=q.a;q.a=h>q.a?Math.min(1,q.a+dt*4):Math.max(0,q.a-dt*2.1);if(!h&&e===1&&git)git();ay=1}}return ay}
  hemen(){for(const q of this.d)q.a=q.v?1:0}
  ciz(ak){const{x,o,W,H}=this;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,W*o,H*o);x.imageSmoothingQuality='high';this.ort(ak);
    for(const q of this.s)if(q.a>.01){const e=q.a*q.a*(3-2*q.a),X=q.x*o,Y=q.y*o,h=q.h;x.globalAlpha=e*(.30+.14*q.t);const z=q.z,kx=q.kx;/* yere düşen gölge sola yatar */
      x.setTransform(kx,0,.62*kx,.20*kx,X-(q.ax*q.w)-4*kx-.62*(h+4*kx)+h*.02,Y-.20*(h+4*kx)-h*.035);x.drawImage(z,0,0);
      x.setTransform(1,0,0,1,X-h*.02,Y-h*.035);x.scale(h*.30,h*.062);x.globalAlpha=e*.62;const g=x.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'#1d0c2c');g.addColorStop(.45,'rgba(29,12,44,.62)');g.addColorStop(1,'rgba(29,12,44,0)');x.fillStyle=g;x.fillRect(-1,-1,2,2)}
    x.setTransform(1,0,0,1,0,0);
    for(const q of this.s)if(q.a>.01){x.globalAlpha=q.a*q.a*(3-2*q.a);x.drawImage(q.c,Math.round(q.x*o-q.ax*q.w),Math.round(q.y*o-q.h))}
    /* ömür ilerledikçe akşam çöker */
    this.ort(ak*.42)}
  ort(ak){const{x,o,W,H}=this;x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;if(ak>0){const g=x.createLinearGradient(0,0,0,H*o);g.addColorStop(0,`rgba(38,10,62,${.56*ak})`);g.addColorStop(.5,`rgba(120,34,72,${.34*ak})`);g.addColorStop(1,`rgba(40,14,58,${.36*ak})`);x.fillStyle=g;x.fillRect(0,0,W*o,H*o)}}
}
