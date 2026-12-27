/* Kafatası sayfası ve 59 çizgi */
'use strict';
/* gerçek kafatası ve alt çene; iki fotoğrafın ölçeği cetvellerinden eşitlendi */
const Cene={r:{},async yukle(){await Promise.all(['ust','cene'].map(f=>new Promise(o=>{const i=new Image;i.onload=i.onerror=o;i.src='tazmanya/'+f+'.webp';this.r[f]=i})))},
 ciz(c,W,H,t0,t1,p){const o=Math.min(devicePixelRatio||1,2);if(c.width!==Math.round(W*o)||c.height!==Math.round(H*o)){c.width=Math.round(W*o);c.height=Math.round(H*o)}const x=c.getContext('2d');x.setTransform(o,0,0,o,0,0);x.clearRect(0,0,W,H);
  const{ust:U,cene:C}=this.r;if(!U?.naturalWidth||!C?.naturalWidth)return;const h=t1-t0,A=27*Math.PI/180,B=53*Math.PI/180,k=Math.min(W*.80/1121,h/1545),jx=W-Math.max(212*k+4,(W-1000*k)*.5-6),jy=t0+k*655;
  const g=(r,a,s,X,Y)=>{x.save();x.translate(jx,jy);x.rotate(a);x.scale(k*s,k*s);x.shadowColor='#1b240f73';x.shadowBlur=26*o*k*2;x.shadowOffsetX=6*o;x.shadowOffsetY=16*o;x.drawImage(r,-X,-Y);x.restore()};
  g(C,-B*p,.779,1445,245);g(U,A*p,1,1121,362);
  const q=kis((p-.75)/.25);if(q>0){x.save();x.globalAlpha=q;x.strokeStyle='#f3f1e4';x.lineWidth=2.2;x.lineCap='round';const R=560*k;x.beginPath();x.arc(jx,jy,R,Math.PI+A*p-.02-(A+B)*p*q+0,Math.PI+A*p-.06);x.stroke();x.fillStyle='#f6f4e8';x.font='400 '+Math.round(330*k)+'px Cizgi';x.textAlign='center';x.textBaseline='middle';const m=Math.PI+(A-B)/2,G=905*k;x.fillText('80°',jx+Math.cos(m)*G,jy+Math.sin(m)*G);x.restore()}}};
/* 59 gün: her çizgi bir gün, sonuncusu bir nokta kadar */
const Gun={n:-1,ciz(c,W,H,y,p){const o=Math.min(devicePixelRatio||1,2),w=Math.round(W*o),h=Math.round(H*o),x=c.getContext('2d');if(c.width!==w||c.height!==h||p<this.p||this.y!==y){c.width=w;c.height=h;this.n=0;this.y=y;this.zemin(x,W,H,o,y)}this.p=p;x.setTransform(o,0,0,o,0,0);const S=Math.floor(p*59+.001);for(;this.n<S;this.n++)this.bir(x,this.n,W,y)},
 r(i){const v=Math.sin(i*127.1+3.7)*43758.5453;return v-Math.floor(v)},
 zemin(x,W,H,o,y){x.setTransform(o,0,0,o,0,0);for(let i=0;i<5200;i++){const a=this.r(i)*W,b=this.r(i+.5)*(y+90),l=7+this.r(i+.3)*11,k=1-kis((b-y)/90);x.strokeStyle=this.r(i+.7)>.5?`rgba(94,62,38,${.13*k})`:`rgba(255,240,214,${.20*k})`;x.lineWidth=.8;x.beginPath();x.moveTo(a,b);x.quadraticCurveTo(a+1.5,b+l*.6,a+3.5,b+l);x.stroke()}},
 bir(x,i,W,y){const u=i/58,ad=(W-30)/58,X=15+i*ad,L=y*(1-.965*Math.pow(u,1.35))*(1-.05*this.r(i+9)*(i<56)),k=ad*(.68-.33*u);
  for(let j=0,n=Math.max(8,L*.8|0);j<n;j++){const s=j/n,b=s*L,g=k*Math.pow(1-s,.45)*.5,e=X+5*Math.sin(s*2.4)*(1-u*.7);const q=this.r(i*71+j);x.strokeStyle=q>.75?'#5a3a24':q>.35?'#2f1c12':'#20120b';x.lineWidth=1.15;
   for(let m=0;m<3;m++){const a=(this.r(i*31+j*7+m)*2-1)*g;x.beginPath();x.moveTo(e+a,b-3);x.lineTo(e+a+1.4*(q-.3),Math.min(L+3,b+5+4*q));x.stroke()}}}};
