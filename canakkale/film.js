/* Sahnenin akışı: kamera, Nusret, ışıldak, gün doğumu ve donanma. s: Nusret'in yolu (metre), f: gündüz filminin saniyesi */
'use strict';
const Film=(()=>{
const DR=Math.PI/180,A0=128*DR,A1=246*DR,BE=40*DR,ARA=13,SON=26*ARA+20;
const yum=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)},kar=(a,b,x)=>a+(b-a)*x;
const sag=a=>[Math.cos(a),-Math.sin(a)],ileri=a=>[Math.sin(a),Math.cos(a)];
const U=[0,1].map(i=>Math.cos(BE)*sag(A0)[i]+Math.sin(BE)*ileri(A0)[i]);
/* gemiler: yanal ve uzaklık başlangıç→duruş, boy (yön işaretli), tür, ad sırası */
const G=[
 {x0:210,x:40,z0:5200,z:1300,b:-119,t:2,ad:0,d:1.5},
 {x0:-120,x:-68,z0:5600,z:1800,b:-131,t:1,ad:1,d:2.1},
 {x0:620,x:135,z0:6000,z:2420,b:-131,t:1,ad:2,d:2.6},
 {x0:-260,x:-190,z0:5400,z:2750,b:-135,t:0,d:.2},
 {x0:40,x:-95,z0:6000,z:3100,b:-119,t:2,d:.6},
 {x0:700,x:300,z0:5900,z:3300,b:-135,t:0,d:.1},
 {x0:-420,x:-390,z0:6600,z:3700,b:-131,t:1,d:.8},
 {x0:380,x:170,z0:6900,z:3900,b:-119,t:2,d:.4},
 {x0:-60,x:-130,z0:7200,z:4300,b:-131,t:1,d:.3}];
const kur=(B,o)=>{/* o: s, t, hiz, yan (-1 solda uzak, 0 geminin arkasında, 1 sağda uzak), f (<0 gece), boyut W,H */
 const d=B.d,p=Math.max(0,Math.min(1,o.s/SON)),f=o.f;
 const geri=yum(-5.6,-1.7,f),gun=yum(-1.7,2.2,f),don=yum(-1.7,2.7,f);
 const D=kar(kar(140,300,Math.pow(p,1.25)),880,geri),h=kar(kar(8.5,34,yum(0,1,p)),215,geri);
 let hor=kar(kar(.40,.375,p),.16,geri);let tv=.30;const az=kar(A0,A1,don);
 const bak=o.s-kar(kar(6,26,p),SON*.5-4,geri),F0=ileri(A0),S0=sag(A0);
 let C=[U[0]*bak-F0[0]*D,h,U[1]*bak-F0[1]*D];
 /* sabah: boğazın girişine dön, alçal */
 d.C=[C[0],kar(h,34,yum(-1.3,3,f)),C[2]];d.az=az;d.tv=kar(tv,.155,yum(-.8,3.2,f));d.hor=kar(hor,.455,yum(-1.4,2.8,f));
 const F=ileri(az),R=sag(az),gx=U[0]*o.s,gz=U[1]*o.s,rx=gx-d.C[0],rz=gz-d.C[2];
 d.gem=f>-.6&&don>.25?[-1e6,1,o.s]:[rx*R[0]+rz*R[1],rx*F[0]+rz*F[1],o.s];if(d.gem[1]<20)d.gem=[-1e6,1,o.s];
 d.yolO=[0,0];d.yolY=U;d.hiz=o.hiz;d.gun=gun;d.aks=yum(6.5,12.5,f);d.ses=1-yum(-1.7,-.2,f);d.sis=kar(kar(.62,.5,geri),kar(1,.42,yum(1,6,f)),yum(-1,1.5,f));
 /* ışıldak */
 const y=o.yan,g0=o.gs??o.s,hx=U[0]*g0,hz=U[1]*g0,ya=y*y*y*230+y*17-6,ile=52+y*y*820+26*(1-p),K=[hx+S0[0]*330+F0[0]*330,52,hz+S0[1]*330+F0[1]*330],Q=[hx+S0[0]*ya+F0[0]*ile,0,hz+S0[1]*ya+F0[1]*ile],b=Q.map((q,i)=>q-K[i]),l=Math.hypot(...b),is=1-yum(.12,.62,Math.abs(y));
 d.isS=[...K,1.05*(1-yum(-4.6,-2.2,f))*o.acik];d.isB=b.map(x=>x/l);d.isA=.0205;d.dn1=is*o.acik*(1-yum(-4.6,-2.2,f));
 /* donanma */
 d.nf=0;if(f>.3){d.nf=G.length;const gel=yum(.3,5.4,f),git=yum(7.6,13.6,f);G.forEach((g,i)=>{const v=gel,z=kar(g.z0,g.z,1-Math.pow(1-v,1.7)),x=kar(g.x0,g.x,v)-(Math.max(0,f-2)*(g.ad===undefined?2.2:2.6));let a=yum(.7+g.d*.35,2.6+g.d*.5,f),en1=1,yon=Math.sign(g.b),Z=z;
   if(g.ad!==undefined)a*=1-yum(5.4+g.ad*.9,7.0+g.ad*.9,f);
   else{const q=yum(7.2+g.d,9.4+g.d,f);en1=Math.max(.16,Math.abs(1-2*q));if(q>.5)yon=-yon;Z=z+git*git*5200;a*=1-yum(10.4+g.d*.6,13.4,f)}
   B.fl.set([x,Z,yon*Math.abs(g.b),a],i*4);B.ft.set([g.t,en1],i*2)});}
 return d};
/* ad yazılarının ekrandaki yeri */
const yer=(B,i,W,H)=>{const d=B.d,X=B.fl[i*4],Z=B.fl[i*4+1],k=1/(Z*d.tv*2);return[W/2+X*k*H,d.hor*H+d.C[1]*k*H,Math.abs(B.fl[i*4+2])*k*H]};
return{kur,yer,G,SON,ARA,yum}})();
