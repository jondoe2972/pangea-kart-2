/* Tunguska ormanı: karaçam gövdeleri (kökü, kırık dalları ve yeşil tacıyla) ve bunların yukarıdan görünen canlı sahnesi.
   Birimler metre. x doğu, y kuzey, z yukarı. Ağaç ayaktayken gövdesi z ekseni boyunca uzanır. */
'use strict';
const Orman=(()=>{
const TAU=Math.PI*2;
const rasgele=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const cap=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],bir=a=>{const l=Math.hypot(...a)||1;return[a[0]/l,a[1]/l,a[2]/l]};
/* boru: eksen noktaları P, yarıçaplar r, k kenar. m: 0 gövde, 1 kök ve toprak */
function boru(O,P,r,k,m,u0,vk){const n=P.length,b=O.p.length/3;let X=null;
  for(let i=0;i<n;i++){const a=P[Math.max(0,i-1)],c=P[Math.min(n-1,i+1)],d=bir([c[0]-a[0],c[1]-a[1],c[2]-a[2]]);
    if(!X)X=bir(cap(d,Math.abs(d[2])>.9?[1,0,0]:[0,0,1]));else{const q=X[0]*d[0]+X[1]*d[1]+X[2]*d[2];X=bir([X[0]-d[0]*q,X[1]-d[1]*q,X[2]-d[2]*q])}const Y=cap(d,X);
    for(let j=0;j<=k;j++){const t=j/k*TAU,s=Math.sin(t),e=Math.cos(t),N=[X[0]*e+Y[0]*s,X[1]*e+Y[1]*s,X[2]*e+Y[2]*s],R=typeof r[i]==='number'?r[i]:r[i](t);
      O.p.push(P[i][0]+N[0]*R,P[i][1]+N[1]*R,P[i][2]+N[2]*R);O.n.push(...N);O.u.push(u0+j/k,vk*i,m)}}
  for(let i=0;i<n-1;i++)for(let j=0;j<k;j++){const a=b+i*(k+1)+j;O.i.push(a,a+1,a+k+1,a+1,a+k+2,a+k+1)}}
/* gövde: c ayrıntı (1 yakın, 0 uzak) */
function govde(tohum,c){const q=rasgele(tohum),O={p:[],n:[],u:[],i:[]},L=17+q()*6,R=.19+q()*.10,n=c?13:6,P=[],r=[],ex=q()*TAU,em=.10+q()*.35,kir=q()<.45?.62+q()*.2:1;
  for(let i=0;i<n;i++){const t=i/(n-1)*kir,z=t*L;P.push([Math.sin(t*3+ex)*em*t-Math.sin(ex)*em*t,Math.cos(t*2.6+ex)*em*t-Math.cos(ex)*em*t,z]);r.push(R*(Math.pow(1-t*.93,.85)+.55*Math.exp(-z*1.9)))}
  boru(O,P,r,c?10:5,0,q(),c?.9:2);
  const yer=z=>{const s=Math.min(n-1.001,z/L/kir*(n-1)),i=Math.floor(s),f=s-i;return[P[i][0]+(P[i+1][0]-P[i][0])*f,P[i][1]+(P[i+1][1]-P[i][1])*f,z,r[i]+(r[i+1]-r[i])*f]};
  /* kopmuş dal dipleri */
  const D=c?38:13;for(let k=0;k<D;k++){const z=L*kir*(.16+.80*Math.pow((k+.6*q())/D,.85)),a=k*2.4+q()*.8,[x,y,Z,R0]=yer(z),l=(q()<.26?.9+q()*1.5:.15+q()*.6)*(1.15-.65*z/L),eg=(q()-.35)*.5,d=[Math.cos(a),Math.sin(a)],ks=c?4:2,A=[];
    for(let i=0;i<ks;i++){const t=i/(ks-1);A.push([x+d[0]*(R0*.6+l*t),y+d[1]*(R0*.6+l*t),Z+l*(eg*t-.22*t*t)+(i===ks-1?(q()-.5)*.1:0)])}
    const rr=.018+.028*Math.min(1,l);boru(O,A,A.map((_,i)=>rr*(1-.8*i/(ks-1))),c?4:3,0,q(),.4)}
  /* sökülmüş kök tablası: toprak ve dışa yayılan, eğri kökler. Bazı ağaçların kökü küçük, çünkü gövde dipten kopmuş */
  const f=[q()*9,q()*9,q()*9],T=[.74,.92,.40,.62][tohum%4]*(.9+q()*.25),kz=T*.62,S=(c?[-.55,-.42,-.12,.14,.42]:[-.5,-.1,.42]).map(z=>[0,0,z*kz-.12]),sr=c?[.2,.66,1,.72,.36]:[.35,1,.42];
  boru(O,S,sr.map(o=>t=>T*o*(1+.24*Math.sin(t*2+f[0])+.20*Math.sin(t*5+f[1])+.15*Math.sin(t*8+f[2]))),c?16:7,1,0,.5);
  const K=c?17:6;for(let k=0;k<K;k++){const a=k/K*TAU+(q()-.5)*.9,l=T*(1.15+q()*1.5),e=(q()-.5)*2.4,A=[],ks=c?6:2,zz=(q()-.5)*.9;for(let i=0;i<ks;i++){const t=i/(ks-1),w=a+e*t*t*.8;A.push([Math.cos(w)*l*(.2+.8*t),Math.sin(w)*l*(.2+.8*t),-.1+zz*t*t*T+Math.sin(t*5+k)*.05])}boru(O,A,A.map((_,i)=>(.045+.06*q())*(1.25-1.12*i/(ks-1))),c?5:3,1,q(),.4)}
  /* yeşil dallar: her biri dokulu bir yaprak */
  const Dl=[],M=54;for(let k=0;k<M;k++){const t=(k+.5)/M,z=L*(.20+.80*Math.pow(t,.92)),a=k*2.39996+q()*.5,l=(.45+3.0*Math.pow(1-t,.72))*(.75+.45*q()),[x,y]=z<L*kir*.99?yer(z):[P[n-1][0],P[n-1][1]];Dl.push([x,y,z,a,l,-.10+.55*t+(q()-.5)*.35,q()])}
  return{...O,L:L*kir,Lt:L,R,dal:Dl}}
/* tacın iki üçgenli dalları */
function tac(G,adim=1){const O={p:[],n:[],u:[],i:[]};G.dal.forEach(([x,y,z,a,l,eg,s],k)=>{if(k%adim)return;const e=adim>1?1.28:1,c=Math.cos(a),d=Math.sin(a),w=l*.47*e,b=O.p.length/3,ro=(s-.5)*.9;
  for(let i=0;i<3;i++)for(const y0 of[-1,1]){const t=i/2,h=l*e*t,Z=z+h*Math.sin(eg)-l*.20*t*t+y0*w*Math.sin(ro)*.5;O.p.push(x+c*h*Math.cos(eg)-d*w*y0,y+d*h*Math.cos(eg)+c*w*y0,Z);const N=bir([c*(.35+.5*t)-d*y0*.25,d*(.35+.5*t)+c*y0*.25,.75]);O.n.push(...N);O.u.push(y0*.5+.5,t,s)}
  for(let i=0;i<2;i++){const q=b+i*2;O.i.push(q,q+1,q+2,q+1,q+3,q+2)}});return O}
/* ağaçların yeri: ortada ayakta kalanlar, çevrede kökü ortaya bakan devrikler */
function yerler(yari,sik,tohum=5){const q=rasgele(tohum),A=[],a=1/Math.sqrt(sik),n=Math.ceil(yari/a);
  for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){const x=(i+(q()-.5)*.95+(j&1)*.5)*a,y=(j+(q()-.5)*.95)*a,d=Math.hypot(x,y),s=q(),b=q(),c=q(),v=Math.floor(q()*4),e=q();if(d>yari)continue;
    const ay=d<20||d<40&&s>(d-20)/20*1.05,sap=(b+c-1)*.34+(e<.04?(b-.5)*2.2:0);
    A.push([x,y,Math.atan2(y,x)+sap,ay?(b*b*.11):Math.PI/2-.012-.035*c,.62+.50*s,v,e,ay?1:0,c*.42])}
  return A}
return{rasgele,govde,tac,yerler}})();
if(typeof module!=='undefined')module.exports=Orman;
