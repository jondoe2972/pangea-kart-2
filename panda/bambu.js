/* Bambu yığını: her dal 150 gramdır. Gerçek fotoğraflardan kesilmiş dal, sap ve yapraklar düşer, üst üste birikir. */
'use strict';
class Yigin{
  constructor(c){this.c=c;this.x=c.getContext('2d');this.n=0;this.d=[];this.sur=0}
  async kur(at){const i=new Image;i.src=at;await i.decode();
    const K=[[8,0,620,285],[648,0,620,285],[8,290,620,285],[648,290,620,285],[8,586,606,38],[648,586,524,32],[8,636,326,78],[348,636,326,78]];
    this.S=K.map(([x,y,w,h])=>[0,.2,.42].map(k=>{const c=document.createElement('canvas');c.width=w;c.height=h;const q=c.getContext('2d');q.drawImage(i,x,y,w,h,0,0,w,h);if(k){q.globalCompositeOperation='source-atop';q.fillStyle=`rgba(4,26,8,${k})`;q.fillRect(0,0,w,h)}return c}));
    const g=document.createElement('canvas');g.width=192;g.height=1024;const q=g.getContext('2d');q.translate(192,0);q.rotate(Math.PI/2);q.drawImage(i,0,762,1024,200,0,0,1024,192);this.sap=g;
    /* sabit tohum: aynı kilo hep aynı yığını verir */
    let s=9;const r=()=>(s=(s*16807)%2147483647)/2147483647;const N=150;
    for(let k=0;k<N;k++){const f=(k+1)/N,w=.36+.40*Math.pow(f,.42),h=.06+.74*Math.pow(f,.80);let u=(r()+r()+r())/1.5-1;u=Math.sign(u)*Math.pow(Math.abs(u),.8);
      const y=h*Math.pow(1-u*u*.96,1.15)*(.80+.2*r()),t=k%6===4?4+(r()*2|0):r()*4|0;
      this.d.push({t,x:u*w,y,a:(r()-.5)*1.0+u*.5+(r()<.5?Math.PI:0),b:(t>3?.66:.72)*(.85+.3*r()),v:0,e:0,o:0,dn:(r()-.5)*3,sx:(r()-.5)*.5});
      if(k%3===0){const z=(r()-.5)*2;this.d.push({t:6+(r()*2|0),x:z*(w+.10),y:Math.max(0,h*(1-z*z)*.9),a:r()*6.3,b:.15*(.8+.5*r()),v:0,e:0,o:0,yp:1,dn:(r()-.5)*7,sx:(r()-.5)*.9})}}
    this.va=1}
  /* kg: yığındaki bambu */
  hedef(kg){let k=Math.round(kg/.15),n=0;for(const q of this.d){if(!q.yp&&k--<=0)break;n++}this.n=n}
  sifir(){this.sur=0;this.d.forEach(q=>{q.v=q.e=q.o=0})}
  /* s: metre başına nokta, X Y: yığının yere değdiği orta */
  adim(dt,dus){let ay=0;this.sur+=dt*46;
    for(let i=0;i<this.d.length;i++){const q=this.d[i];
      if(i<this.n){if(!q.v){if(this.sur>=1){this.sur-=1;q.v=1;q.e=0;q.o=1}}else if(q.v===1){const o=q.e;q.e=Math.min(1,q.e+dt/(q.yp?1.15:.62));q.o=1;if(o<1&&q.e>=1&&dus&&!q.yp)dus()}else{q.v=1}}
      else if(q.v){q.v=2;q.o-=dt*5;if(q.o<=0){q.v=q.e=q.o=0}}
      if(q.v===1&&q.e<1||q.v===2)ay=1}
    if(this.sur>3)this.sur=3;return ay||this.d.some((q,i)=>i<this.n&&!q.v)}
  hepsi(){this.d.forEach((q,i)=>{q.v=i<this.n?1:0;q.e=q.o=i<this.n?1:0})}
  ciz(o,W,H,X,Y,m){const x=this.x;x.setTransform(o,0,0,o,0,0);x.clearRect(0,0,W,H);if(!this.va)return;
    let say=0;for(const q of this.d)if(q.e>.9&&!q.yp)say++;if(say){const gw=m*(.42+.40*Math.pow(say/150,.42)),g=x.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'rgba(2,16,4,.62)');g.addColorStop(.62,'rgba(2,16,4,.42)');g.addColorStop(1,'rgba(2,16,4,0)');x.save();x.translate(X,Y+m*.02);x.scale(gw*1.12,m*.15);x.fillStyle=g;x.fillRect(-1,-1,2,2);x.restore()}
    for(let i=0;i<this.d.length;i++){const q=this.d[i];if(!q.v)continue;const g=this.n-i,k=q.e<1?0:g>46?2:g>18?1:0,S=this.S[q.t][k];
      let e=q.e*q.e;if(q.yp)e=q.e*(1.6-.6*q.e);const ty=Y-q.y*m,yy=lerp(-m*.35,ty,e),kal=1-q.e,sal=q.yp?Math.sin(q.e*9+i)*.10*kal*m*2:0,b=q.b*m/S.width;
      const ez=q.e>.86&&q.e<1&&!q.yp?Math.sin((q.e-.86)/.14*Math.PI)*m*.012:0;
      x.globalAlpha=q.v===2?Math.max(0,q.o):1;x.save();x.translate(X+q.x*m+q.sx*kal*m+sal,yy+ez-(q.v===2?(1-q.o)*m*.25:0));x.rotate(q.a+q.dn*kal);x.scale(b,b*(q.yp?.8:1));x.drawImage(S,-S.width/2,-S.height/2);x.restore()}
    x.globalAlpha=1}
}
