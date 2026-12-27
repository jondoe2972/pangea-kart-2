/* av: basılı tut = koş, kaydır = dön. Hızlar gerçek: çita en çok 26 m/sn (93 km/sa), dönüşü yanal 1,3 g ile sınırlı */
'use strict';
const G={hal:'yok',el:0,ex:0,iz:[],toz:[],ag:[]},sar=a=>Math.atan2(Math.sin(a),Math.cos(a));
for(let i=0;i<46;i++)G.ag.push([(R()-.5)*320,(R()-.5)*320,6+R()*5,R()*9]);
function avKur(){Object.assign(G,{hal:'bekle',t:0,sure:0,guc:1,el:0,ex:0,ks:0,c:{x:0,z:0,a:0,v:0,f:0,w:0,g:0},g:{x:1.2,z:23,a:1.9,v:0,f:0,w:0,g:0,ot:1,sn:0,yon:0,kal:0},kam:null,ka:0,iz:[],toz:[],top:0,son:0,yol:0})}
function avBasla(){G.hal='av';G.sure=0;G.kac=.42}
const gAdim=(h,dt,boy)=>{h.f=(h.f+dt*(h.v/boy+(h.v>.3?.9:0))*Math.PI*2)%(Math.PI*2);h.g+=(kis(h.v/9)-h.g)*Math.min(1,dt*7);h.x+=Math.sin(h.a)*h.v*dt;h.z+=Math.cos(h.a)*h.v*dt};
function avHer(dt0){
  const dt=dt0*(G.hal==='yakala'?lerp(.40,.012,yum(0,1.3,G.t)):1),c=G.c,g=G.g;G.t+=dt0;
  let dx=g.x-c.x,dz=g.z-c.z,d=Math.hypot(dx,dz);G.d=d;
  if(G.hal==='av'){G.sure+=dt;
    /* ceylan */
    G.kac-=dt;g.ot+=((G.kac<.3?0:1)-g.ot)*Math.min(1,dt*9);
    if(G.kac<0){const uz=Math.atan2(dx,dz);if(!g.bas){g.bas=1;g.kal=sar(uz-g.a);g.sn=1.7}
      g.sn-=dt;if(g.sn<0&&Math.abs(g.kal)<.05){g.sn=(d<7?1.1:1.6)+R()*1.2;const kc=sar(g.a-uz);g.kal=(R()<.5+(kc>0?-.28:.28)?1:-1)*(.55+R()*.65);G.donus=(G.donus||0)+1}
      const don=Math.sign(g.kal)*Math.min(Math.abs(g.kal)/Math.max(dt,.001),17/Math.max(g.v,7)*Math.min(1,Math.abs(g.kal)*5+.25));g.w+=(don-g.w)*Math.min(1,dt*11);g.a+=g.w*dt;g.kal-=g.w*dt;const vh=Math.abs(g.kal)>.12?12.5:19.8;g.v+=kis(vh-g.v,-12*dt,8.2*dt)}
    /* çita */
    const er=sar(Math.atan2(dx,dz)-c.a),wm=Math.min(1.9,14/Math.max(c.v,3)),bos=G.guc<=0,kos=G.el&&!bos;
    const w=kis(G.ex*1.15+kis(er*1.6,-.6,.6),-1,1)*wm;c.w+=(w-c.w)*Math.min(1,dt*8);c.a+=c.w*dt;
    if(kos)c.v+=Math.min(9.5,150/Math.max(c.v,1))*dt*(1-c.v/27.6)*1.25;else c.v+=(Math.max(bos?0:11,c.v-7*dt)-c.v)*(c.v>11||bos?1:0)*(bos?1:1);
    c.v=kis(c.v,0,25.9);if(bos)c.v=Math.max(0,c.v-5*dt);
    G.guc=kis(G.guc-(kos?dt/13*(.35+.65*(c.v/26)**2):c.v>1?dt/60:0));G.yol+=c.v*dt;G.top=Math.max(G.top,c.v);
    if(d<1.8){G.hal='yakala';G.t=0;for(let i=0;i<16;i++)tozAt((c.x+g.x)/2+(R()-.5),(c.z+g.z)/2+(R()-.5),1.4);Ses.vur(120,1,.5,.35,'lowpass',0,50);Ses.vur(900,1,.2,.6,'bandpass',0,200)}
    else if(bos&&c.v<4||d>75){G.hal='kacti';G.t=0}
  }else if(G.hal==='kacti'){c.v=Math.max(0,c.v-5*dt);c.w*=.95;g.w*=.9;g.v+=(20-g.v)*dt}
  else if(G.hal==='yakala'){g.w*=.9;c.w*=.9;const u=Math.min(1,dt0*5),hx=g.x-Math.sin(g.a)*.95+Math.cos(g.a)*.30,hz=g.z-Math.cos(g.a)*.95-Math.sin(g.a)*.30;c.x+=(hx-c.x)*u;c.z+=(hz-c.z)*u;c.a+=sar(g.a-c.a)*u;c.v=g.v}
  gAdim(c,dt,6.6);gAdim(g,dt,5.2);if(c.v<.5)c.f=0;
  /* izler, toz, ayak sesi */
  G.ks+=dt*c.v;if(G.ks>1.65){G.ks=0;if(c.v>3){G.iz.push([c.x+(R()-.5)*.24,c.z+(R()-.5)*.3,1]);const y=kis(c.v/22);Ses.vur(70+R()*30,1.2,.30*y,.09,'lowpass');Ses.vur(2600,1,.035*y,.05)}if(g.v>5)G.iz.push([g.x,g.z,.8]);if(Math.abs(c.w*c.v)>9)tozAt(c.x,c.z,.8);if(Math.abs(g.w*g.v)>9&&d<40)tozAt(g.x,g.z,.9)}
  G.iz.forEach(i=>i[2]-=dt*.42);G.iz=G.iz.filter(i=>i[2]>0).slice(-46);G.toz.forEach(q=>{q[4]-=dt*1.1;q[3]+=dt*.8;q[1]+=dt*.35});G.toz=G.toz.filter(q=>q[4]>0).slice(-40)}
const tozAt=(x,z,s)=>G.toz.push([x+(R()-.5)*.4,.16,z+(R()-.5)*.4,.28*s+R()*.2,.5,R()*9]);
function avCiz(A,t,dt){
  const c=G.c,g=G.g,dx=g.x-c.x,dz=g.z-c.z,d=Math.hypot(dx,dz),bak=G.hal==='bekle'||G.hal==='yok',k=G.kam;
  /* kamera yönü: gidişle ceylan arası */
  const he=c.a+kis(sar(Math.atan2(dx,dz)-c.a),-1.1,1.1)*(d<3?.35:.80);if(!k)G.ka=he;G.ka+=sar(he-G.ka)*Math.min(1,dt*(bak?9:4.2));
  let a=G.ka,uz=3.3+kis(c.v/26)*.5,y=1.5,yn=.38,by=.42,bo=6;
  let hed;if(bak){const s=.52+.07*Math.sin(t*.3);hed={x:c.x+Math.sin(a+Math.PI-s)*3.3,y:1.05,z:c.z+Math.cos(a+Math.PI-s)*3.3,bx:c.x+Math.sin(a)*1.2+Math.cos(a)*-.45,by:-.25,bz:c.z+Math.cos(a)*1.2+Math.sin(a)*.45}}
  else if(G.hal==='yakala'){const s=1.95-Math.min(G.t,6)*.10,mx=(c.x+g.x)/2,mz=(c.z+g.z)/2;hed={x:mx+Math.sin(c.a+s)*4.3,y:.72,z:mz+Math.cos(c.a+s)*4.3,bx:mx,by:.05,bz:mz}}
  else{const sx=Math.cos(a)*yn,sz=-Math.sin(a)*yn;hed={x:c.x-Math.sin(a)*uz+sx,y,z:c.z-Math.cos(a)*uz+sz,bx:c.x+Math.sin(a)*bo+sx*.6,by,bz:c.z+Math.cos(a)*bo+sz*.6}}
  if(!k)G.kam=hed;else{const u=G.hal==='av'||G.hal==='kacti'?Math.min(1,dt*(G.sure<1?5:16)):Math.min(1,dt*(bak?3.2:5));const v=c.v*dt*(G.hal==='yakala'?lerp(.40,.012,yum(0,1.3,G.t)):1);/* arkada kalmasın */for(const p of['x','bx'])k[p]+=Math.sin(c.a)*v*(1-u);for(const p of['z','bz'])k[p]+=Math.cos(c.a)*v*(1-u);for(const p in hed)k[p]+=(hed[p]-k[p])*u}
  const K=G.kam,s=kis((c.v-9)/17),r=sakin?0:s*.014,tx=(R()-.5)*r,ty=(R()-.5)*r;
  const yat=bak?.62+.03*Math.sin(t*2):kis(.62-G.sure*3);
  const wrap=(v,m)=>v+Math.round((m-v)/320)*320;
  A.ciz({goz:[K.x+tx,K.y+ty,K.z],bak:[K.bx,K.by,K.bz],aci:lerp(.80,1.06,yum(24,5,d))+s*.12,yan:-c.w*.10,t,
    hayvan:[{tur:'cita',x:c.x,z:c.z,isi:(1-G.guc)*1.05,M:poz(TUR.cita,{x:c.x,z:c.z,a:c.a,f:c.f,g:c.g,kv:kis(c.w*.55,-.9,.9),yat})},{tur:'ceylan',x:g.x,z:g.z,isi:0,M:poz(TUR.ceylan,{x:g.x,z:g.z,a:g.a,f:g.f,g:g.g,kv:kis(g.w*.5,-.9,.9),ot:bak?.5+.5*Math.tanh(3*Math.sin(t*.55+1)):g.ot})}],
    iz:G.iz.flatMap(([x,z,a])=>[x,z,.13,0,a*.9,0,0]),toz:G.toz.flatMap(([x,y,z,s,a,h])=>[x,y,z,s,a,h,0]),agac:G.ag.flatMap(([x,z,b,h])=>{x=wrap(x,c.x);z=wrap(z,c.z);const u=Math.hypot(x-K.x,z-K.z);return u<13?[]:[x,z,b,0,0,h,0]})})}
/* yandan koşu: hız ve adım sayfaları */
function kosuCiz(A,t,o){const x=o.yol,a=Math.PI/2,s=o.s||0;const M=poz(TUR.cita,{x,z:0,a,f:o.f,g:1,kv:0});
  A.ciz({goz:[x+.06+(o.kay||0),.62,-(o.uz||2.6)],bak:[x+.06+(o.kay||0),o.by??.40,0],aci:o.aci||.98,t,hayvan:[{tur:'cita',x,z:0,isi:o.isi??.35,M}],iz:[],toz:[],agac:G.ag.flatMap(([ax,z,b,h])=>[ax+Math.round((x-ax)/320)*320,30+Math.abs(z)*.6,b,0,0,h,0])})}
