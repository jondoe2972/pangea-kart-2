/* perde.js: Muybridge'in 1878 kartındaki gerçek kareler. at.webp: 12 kare (3x4, 800x600) gövdeye göre hizalı siluet; levha.webp: aynı kartın kâğıdı ve telleri.
   Perde: yukarıda ışıklı perde, altta parmakla çevrilen cam disk. p: diskteki yer (kare), v: saniyedeki kare */
'use strict';
const KG=800,KY=600,ADIM=10,/* 1-10. kareler atın bir tam adımıdır */AT=new Image,LEV=new Image;
const resYuk=(()=>{let s;return()=>s??=Promise.all([[AT,'at'],[LEV,'levha']].map(([i,a])=>new Promise((o,h)=>{i.onload=()=>i.decode().then(o,o);i.onerror=h;i.src='sinemaat/'+a+'.webp'})))})();
const yeniT=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c};
/* i. karenin (0-11) atını çiz: hücrenin [sx,sy,sw,sh] parçası → hedef */
const atCiz=(x,i,X,Y,W,H,sx=0,sy=0,sw=KG,sh=KY)=>x.drawImage(AT,i%3*KG+sx,(i/3|0)*KY+sy,sw,sh,X,Y,W,H);
const kareCiz=(x,i,X,Y,W,H,sx=0,sy=0,sw=KG,sh=KY)=>{x.drawImage(LEV,sx,sy,sw,sh,X,Y,W,H);atCiz(x,i,X,Y,W,H,sx,sy,sw,sh)};
/* yumuşak kenarlı ışık maskesi ve ortası parlak kâğıt */
const KES=[10,34,780,546];
class Perde{
  constructor(c){this.c=c;this.x=c.getContext('2d');this.sifir();this.toz=Array.from({length:46},()=>[R(),R(),R(),R()*6.3])}
  sifir(){this.p=0;this.v=0;this.dur=1;this.i=11;this.sal=0;this.goz=0;this.ilk=1;this.enhiz=0}
  boyut(M,ust){const o=this.o=tuval(this.c,M),W=M.W,H=M.H;this.W=W;this.H=H;
    const alt=H-14,pw=W,ph=pw*KES[3]/KES[2];let r=Math.min(W*.37,(alt-ust-ph-10)/2,190);r=Math.max(r,W*.27);
    const kal=alt-ust-ph-2*r;this.P={x:0,y:ust+Math.max(0,kal*.32),w:pw,h:ph};this.D={x:W/2,y:alt-r-Math.max(0,kal*.10),r};
    /* perde kâğıdı */
    const w=Math.round(pw*o),h=Math.round(ph*o);this.kg=yeniT(w,h);let x=this.kg.getContext('2d');x.drawImage(LEV,...KES,0,0,w,h);
    let g=x.createRadialGradient(w*.5,h*.45,0,w*.5,h*.45,w*.62);g.addColorStop(0,'#ffffff');g.addColorStop(.5,'#e9eef6');g.addColorStop(1,'#8f99a8');x.globalCompositeOperation='multiply';x.fillStyle=g;x.fillRect(0,0,w,h);
    x.globalCompositeOperation='screen';g=x.createRadialGradient(w*.5,h*.42,0,w*.5,h*.42,w*.5);g.addColorStop(0,'rgba(225,235,250,.42)');g.addColorStop(1,'rgba(225,235,250,0)');x.fillStyle=g;x.fillRect(0,0,w,h);
    /* maske: kenarları eriyen ışık dikdörtgeni */
    this.ms=yeniT(w,h);x=this.ms.getContext('2d');const b=Math.round(w*.055),id=x.createImageData(w,h),R0=w*.07;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const qx=Math.abs(i-w/2)-w/2+R0+b*.6,qy=Math.abs(j-h/2)-h/2+R0+b*.6,d=Math.hypot(Math.max(qx,0),Math.max(qy,0))+Math.min(Math.max(qx,qy),0)-R0;id.data[(j*w+i)*4+3]=255*yum(b*.6,-b,d)}x.putImageData(id,0,0);
    this.pr=yeniT(w,h);this.px=this.pr.getContext('2d');
    /* gren */
    if(!this.gn){this.gn=yeniT(256,256);const y=this.gn.getContext('2d'),q=y.createImageData(256,256);for(let i=0;i<65536;i++){const v=R()*255;q.data.set([v,v,v,34],i*4)}y.putImageData(q,0,0)}
    /* oda: perdeden taşan ışık + hüzme */
    this.od=yeniT(W*o,H*o);x=this.od.getContext('2d');x.scale(o,o);x.fillStyle='#07080a';x.fillRect(0,0,W,H);const P=this.P,D=this.D,my=P.y+P.h/2;
    g=x.createRadialGradient(W/2,my,W*.2,W/2,my,W*1.05);g.addColorStop(0,'rgba(150,168,196,.34)');g.addColorStop(.5,'rgba(110,126,152,.15)');g.addColorStop(1,'rgba(80,95,120,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
    this.hz=yeniT(W*o,H*o);x=this.hz.getContext('2d');x.scale(o,o);const y0=D.y-D.r*.80,y1=P.y+P.h*.94;for(let i=0;i<14;i++){const e=.45+i/13*.6;g=x.createLinearGradient(0,y0,0,y1);g.addColorStop(0,'rgba(214,228,250,0)');g.addColorStop(.16,'rgba(214,228,250,.055)');g.addColorStop(.45,'rgba(200,216,242,.030)');g.addColorStop(1,'rgba(190,208,238,.004)');x.fillStyle=g;x.beginPath();x.moveTo(W/2-r*.20*e,y0);x.lineTo(W/2-W*.50*e,y1);x.lineTo(W/2+W*.50*e,y1);x.lineTo(W/2+r*.20*e,y0);x.fill()}
    this.hy=[y0,y1];this.diskKur()}
  diskKur(){const o=this.o,r=this.D.r,n=Math.ceil(2*r*o)+4,m=n/2,R1=r*o;this.dk=yeniT(n,n);let x=this.dk.getContext('2d');x.translate(m,m);
    let g=x.createRadialGradient(0,0,R1*.30,0,0,R1);g.addColorStop(0,'#59606c');g.addColorStop(.22,'#8b94a2');g.addColorStop(.55,'#c3cbd7');g.addColorStop(.86,'#aab3c0');g.addColorStop(1,'#5c636e');x.fillStyle=g;x.beginPath();x.arc(0,0,R1,0,7);x.fill();
    x.lineWidth=R1*.055;x.strokeStyle='#15171b';x.beginPath();x.arc(0,0,R1*.972,0,7);x.stroke();x.lineWidth=Math.max(1,R1*.008);x.strokeStyle='#d5dde8';x.beginPath();x.arc(0,0,R1*.945,0,7);x.stroke();x.strokeStyle='#8993a1';x.beginPath();x.arc(0,0,R1*.996,0,7);x.stroke();
    const w=R1*.50,h=w*KES[3]/KES[2];x.imageSmoothingQuality='high';for(let i=0;i<ADIM;i++){x.save();x.rotate(-i*6.28318/ADIM);atCiz(x,i,-w/2,-R1*.925,w,h,...KES);x.fillStyle='#101216';x.beginPath();x.roundRect(-R1*.011,-R1*.545,R1*.022,R1*.085,R1*.01);x.fill();x.restore()}
    /* hızlı dönerken bulanık hali */
    this.db=yeniT(n,n);const y=this.db.getContext('2d');for(let i=0;i<18;i++){y.setTransform(1,0,0,1,m,m);y.rotate((i/17-.5)*.42);y.globalAlpha=1/(i+1);y.drawImage(this.dk,-m,-m)}
    /* duran ışık: üstteki kare aydınlık, kalanı loş, cam parıltısı */
    this.is=yeniT(n,n);x=this.is.getContext('2d');x.translate(m,m);x.beginPath();x.arc(0,0,R1+1,0,7);x.clip();g=x.createRadialGradient(0,-R1*.74,R1*.12,0,-R1*.74,R1*1.75);g.addColorStop(0,'rgba(6,8,12,0)');g.addColorStop(.16,'rgba(6,8,12,.10)');g.addColorStop(.42,'rgba(6,8,12,.38)');g.addColorStop(1,'rgba(6,8,12,.62)');x.fillStyle=g;x.fillRect(-m,-m,n,n);
    x.globalCompositeOperation='lighter';g=x.createRadialGradient(0,-R1*.74,0,0,-R1*.74,R1*.44);g.addColorStop(0,'rgba(235,243,255,.30)');g.addColorStop(.5,'rgba(220,232,252,.13)');g.addColorStop(1,'rgba(200,215,240,0)');x.fillStyle=g;x.fillRect(-m,-m,n,n);
    for(const a of[-.62,2.52]){x.save();x.rotate(a);g=x.createLinearGradient(-R1*.34,0,R1*.34,0);g.addColorStop(0,'rgba(210,225,250,0)');g.addColorStop(.5,'rgba(210,225,250,.15)');g.addColorStop(1,'rgba(210,225,250,0)');x.fillStyle=g;x.beginPath();x.moveTo(0,0);x.lineTo(-R1*.34,-R1);x.lineTo(R1*.34,-R1);x.fill();x.restore()}}
  /* zaman: sürtünme, yuvaya oturma, kare değişimi */
  ilerle(dt,tut){const v=Math.abs(this.v);
    if(!tut){if(v>1.1)this.v-=Math.sign(this.v)*Math.min(v,(v*.07+.4)*dt);else{const h=Math.round(this.p),d=h-this.p;this.v+=(d*46-this.v*9)*dt;if(Math.abs(d)<.004&&v<.03){this.p=h;this.v=0}}}
    if(tut!==2)this.p+=this.v*dt;
    if(this.dur){if(Math.abs(this.p)<.55)return 0;this.dur=0}
    const n=((Math.round(this.p)%ADIM)+ADIM)%ADIM;if(n===this.i)return 0;this.i=n;this.goz=1;return 1}
  ciz(t,dt){const{x,o,W,H,P,D}=this,v=Math.abs(this.v),hiz=yum(3,14,v);this.goz*=Math.exp(-dt*(9+v));
    /* ışık: yavaşken perde kapağı görünür, hızlanınca titreme küçülür */
    const tit=sakin?1:1-.16*this.goz*(1-hiz)-.022*(.5+.5*Math.sin(t*41)*Math.sin(t*23.7))*(.35+.65*hiz);
    x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.drawImage(this.od,0,0);
    const w=this.pr.width,h=this.pr.height,q=this.px,k=w/KES[2];q.globalCompositeOperation='source-over';q.globalAlpha=1;q.drawImage(this.kg,0,0);atCiz(q,this.i,0,0,w,h,...KES);
    if(!sakin){const gx=R()*256|0,gy=R()*256|0;q.globalCompositeOperation='overlay';q.globalAlpha=.75;for(let a=-gy;a<h;a+=256)for(let b=-gx;b<w;b+=256)q.drawImage(this.gn,b,a);q.globalAlpha=1;q.globalCompositeOperation='source-over';
      if(v>4){this.cz=(this.cz||0)-dt;if(this.cz<0){this.cz=.1+R()*.5;this.cx=R()*w;this.cl=R()<.5}if(this.cl){q.fillStyle='rgba(255,255,255,.16)';q.fillRect(this.cx+R()*2,0,o*.8,h);q.fillStyle='rgba(0,0,0,.4)';q.fillRect(this.cx*.6+w*.1,(this.cx*7)%h,o*1.6,o*2.2)}}}
    q.globalCompositeOperation='destination-in';q.drawImage(this.ms,0,0);
    const sw=sakin?0:hiz*.5*Math.sin(t*17)*o;x.globalAlpha=tit;x.drawImage(this.pr,P.x*o,P.y*o+sw);x.globalAlpha=1;
    /* disk */
    const a=this.p*6.28318/ADIM+this.sal,n=this.dk.width/2,bl=yum(5,16,v);x.setTransform(1,0,0,1,D.x*o,D.y*o);x.fillStyle='#000';x.beginPath();x.arc(0,o*5,D.r*o*1.02,0,7);x.globalAlpha=.5;x.fill();x.globalAlpha=1;x.rotate(a);x.drawImage(this.dk,-n,-n);if(bl>.01){x.globalAlpha=bl*.92;x.drawImage(this.db,-n,-n);x.globalAlpha=1}x.rotate(-a);x.drawImage(this.is,-n,-n);
    x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='lighter';x.globalAlpha=.92*tit;x.drawImage(this.hz,0,0);
    /* hüzmede toz */
    if(!sakin){x.setTransform(o,0,0,o,0,0);x.fillStyle='#dfe9fb';const[y0,y1]=this.hy;for(const s of this.toz){const u=((s[1]+t*(.012+.02*s[2]))%1),yy=lerp(y0,y1-P.h*.1,u),en=lerp(D.r*.18,W*.40,u),xx=D.x+(s[0]*2-1+.12*Math.sin(t*.5+s[3]))*en;x.globalAlpha=.55*(1-u)*(.35+.65*Math.abs(Math.sin(t*.8+s[3])));x.beginPath();x.arc(xx,yy,.5+s[2]*.9,0,7);x.fill()}}
    x.globalCompositeOperation='source-over';x.globalAlpha=1;
    /* göbek ve sayı */
    x.setTransform(o,0,0,o,D.x*o,D.y*o);const rr=D.r*.40;let g=x.createLinearGradient(0,-rr,0,rr);g.addColorStop(0,'#23262c');g.addColorStop(1,'#0a0b0e');x.fillStyle=g;x.beginPath();x.arc(0,0,rr,0,7);x.fill();x.lineWidth=1.5;x.strokeStyle='#8e98a6';x.stroke();
    this.gv=lerp(this.gv||0,v,1-Math.exp(-dt*7));const s=v<.05?0:Math.round(this.gv);x.textAlign='center';x.fillStyle=s?'#ff3b4e':'#eef2f8';x.font=`400 ${rr*.86}px Chonburi,serif`;x.textBaseline='alphabetic';x.fillText(s,0,rr*.33);x.fillStyle='#d9e0ea';x.font=`400 ${Math.max(13,rr*.29)}px "Sorts Mill Goudy",serif`;x.fillText('saniyede',0,-rr*.47);x.fillText('kare',0,rr*.70)}
  sinir(v){return kis(v,-31,31)}
}
