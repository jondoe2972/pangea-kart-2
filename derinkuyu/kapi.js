/* kapi.js: "Kapıyı kapat" sahnesi. Odanın ışığı önceden hesaplandı (kandil, uzaktan yaklaşan üç meşale yeri, delikten sızan ışık ayrı katmanlar);
   burada gerçek zamanda karışır. Taş her karede ışın-teker kesişimiyle çizilir; yüzü Derinkuyu'daki gerçek kapı taşının fotoğrafındandır. */
'use strict';
const KAPI_FS=`in vec2 v;out vec4 o;uniform sampler2D a0,a1,a2,a3,a4;uniform vec4 kad,kd2,tas,isk;uniform vec3 mes,md;uniform float t,dis,tit,yz;
const vec3 C=vec3(0.,-4.3,1.08),KA=vec3(1.,.76,.52),ME=vec3(1.,.62,.36);const float TX=.29263,A=2.16447,R0=.79,CZ=.775,RH=.080,YF=-.385,YB=-.055;
float h1(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*43758.5453);}float gu(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
vec3 kr(vec3 c){return c*c;}vec3 ton(vec3 x){x=x*(1.+x*.12)/(1.+x);return pow(clamp(x*1.12,0.,1.),vec3(.4545));}
vec3 kat(float k,vec2 u){return texture(a2,vec2((k+clamp(u.x,.004,.996))/5.,u.y)).rgb;}
float kn(float q){return .010*sin(2.*q+.6)+.007*sin(5.*q+2.1)+.0045*sin(11.*q+.3)+.003*sin(23.*q+1.7);}
/* oda noktasına meşale ışığı: taş arada mı? delikten geçen dar demet de sayılır */
float gor(vec3 P,vec3 T,vec2 c,float tu){if(tu>.5)return 1.;if(P.y>-.3)return .25+.75*isk.w;float k=(-.22-P.y)/(T.y-P.y),l=length((P+(T-P)*k).xz-c);return (smoothstep(R0-.09,R0+.08,l)*(.4+.6*isk.w)+1.6*(1.-smoothstep(.035,.105,l)));}
vec2 iz(vec3 L){vec3 d=L-C;float i=d.y*.99981-d.z*.01951;return vec2(d.x,d.y*.01951+d.z*.99981)/(i*TX);}
vec3 yuzey(vec2 q,vec3 P,vec3 n,vec3 alb,float ao){vec3 F=vec3(-.9,-3.6,1.7)-P,K=vec3(.835,-.80,1.325)-P;float f=length(F),k=length(K);
 vec3 e=KA*(max(dot(n,F/f),0.)*30./(f*f)*.0253*1.5*isk.x+max(dot(n,K/k),0.)*6.5/(k*k)*.0253*isk.y*smoothstep(.42,.02,P.x)*2.6);
 e+=vec3(.150,.092,.062)*(.72+.28*n.z)*isk.x*ao+vec3(.050,.056,.060)*(.62-.38*n.z)*ao*isk.x;return alb*e;}
vec3 ic(vec2 u){vec2 s=vec2(u.x*2.-1.,(.5-u.y)*2.*A),U=clamp(u,.002,.998);vec3 d=normalize(vec3(s.x*TX,.99981+s.y*TX*.01951,-.01951+s.y*TX*.99981));
 vec3 L0=kr(texture(a0,U).rgb)*S0,L1=kr(texture(a1,U).rgb)*S1,Lu=kr(kat(0.,U))*S2,Lo=kr(kat(1.,U))*S3,Lk=kr(kat(2.,U))*S5;
 float on=smoothstep(.38,.62,kat(3.,U).g),tu=smoothstep(.38,.62,kat(4.,U).g);
 float tw=(mix(0.,-.72,on)-C.y)/d.y,ty=d.z<-.001?-C.z/d.z:1e5;vec3 P=C+d*min(tw,ty);vec2 c=vec2(tas.x,CZ);
 float g=1.,ao=1.;if(P.y>-.95&&on<.5&&tu<.5){vec3 F=vec3(-.9,-3.6,1.7);float k=(-.22-P.y)/(F.y-P.y);if(k>0.)g=mix(.30,1.,smoothstep(R0-.04,R0+.11,length((P+(F-P)*k).xz-c)));ao=1.-.50*exp(-max(length(P.xz-c)-R0,0.)/.075)*smoothstep(-.95,-.42,P.y);}
 float kx=length(s-iz(vec3(.86,-.76,1.31)));vec3 b=L0*isk.x*g*ao*(1.+(isk.y/max(isk.x,.01)-1.)*exp(-kx*kx*9.));
 vec3 M=Lu*mes.x*gor(P,vec3(1.5,4.75,1.25),c,tu)+Lo*mes.y*gor(P,vec3(.72,3.05,1.22),c,tu)+L1*mes.z*gor(P,md,c,tu);
 b+=M*mix(1.,ao,.5)+Lk*isk.z*(1.-tu)*.9;
 /* taş */
 vec3 Pf=C+d*((YF-C.y)/d.y);vec2 r=Pf.xz-c;float ro=length(r),th=atan(r.y,r.x),q=th+tas.y,Re=R0+kn(q),w=max(fwidth(ro),.0015),ye=smoothstep(-1.42,-.86,Pf.x)*.62+.38;
 vec3 T=vec3(0.);float al=smoothstep(Re+w,Re-w,ro);
 if(ro<Re+w*2.){vec2 l=ro*vec2(cos(q),sin(q)),k=.5+vec2(l.x,-l.y)/(2.*R0*1.02);vec3 alb=pow(texture(a3,vec2(clamp(k.x,.002,.998)*.5,k.y)).rgb,vec3(2.2))*1.55,m=texture(a3,vec2(.5+clamp(k.x,.002,.998)*.5,k.y)).rgb;
  vec2 n2=(m.xy*2.-1.)*2.1;float cs=cos(tas.y),sn=sin(tas.y);n2=vec2(n2.x*cs+n2.y*sn,-n2.x*sn+n2.y*cs);vec3 n=normalize(vec3(n2.x,-1.,n2.y));float bv=smoothstep(Re-.055,Re,ro);n=normalize(n+vec3(r.x,0.,r.y)/max(ro,.01)*bv*1.4);
  T=yuzey(q*vec2(1.),Pf,n,alb*(.45+.55*m.z),ye)*(1.-.45*bv*step(r.y,0.));
  float hw=max(w,.002);if(ro<RH+hw){vec3 Pb=C+d*((YB-C.y)/d.y);vec2 rb=Pb.xz-c;float ic_=smoothstep(RH+hw,RH-hw,ro),go=smoothstep(RH+hw,RH-hw,length(rb));vec3 du=alb*(vec3(.018,.011,.008)+ME*(mes.x*.03+mes.y*.10+mes.z*.55)*smoothstep(-RH,RH,-rb.y+rb.x*.3));
   vec3 is=b*1.25+ME*(mes.y*.05+mes.z*.55);T=mix(T,mix(du,is,go),ic_);}}
 else{vec2 co=C.xz-c;float a=dot(d.xz,d.xz),bb=dot(co,d.xz),cc=dot(co,co)-Re*Re,D=bb*bb-a*cc;if(D>0.&&cc>0.){float t1=(-bb-sqrt(D))/a,y=C.y+d.y*t1;if(y>YF&&y<YB){vec3 Pr=C+d*t1;vec2 nr=normalize(Pr.xz-c);float qr=atan(nr.y,nr.x)+tas.y;vec3 alb=pow(texture(a3,vec2(.25+.15*cos(qr),.5+.30*sin(qr)+(y+.22)*.10)).rgb,vec3(2.2))*1.35;vec3 n=normalize(vec3(nr.x,-.10,nr.y));
   T=yuzey(vec2(0),Pr,n,alb,ye*.50);vec3 Lz=vec3(.45,1.8,1.25)-Pr;float lz=length(Lz);T+=alb*ME*max(dot(n,Lz/lz),0.)*(mes.x*.10+mes.y*.45+mes.z*1.3)/(lz)*.42;al=1.;}}}
 b=mix(b,T,al*(1.-on));
 /* kandil alevi */
 vec2 e=s-iz(vec3(.835,-.80,1.312));e.x+=(gu(vec2(t*3.1,2.))-.5)*.012*max(e.y*30.,0.);float al2=smoothstep(1.,.2,length(vec2(e.x*62.,(e.y-.018)*(e.y>.018?25.:44.))));b+=(vec3(3.4,2.1,.95)*al2+KA*vec3(1.,.8,.6)*.34*exp(-dot(e,e)*55.))*isk.y;
 /* delikten süzülen demet */
 if(isk.z>.001){vec3 H=vec3(tas.x,YF,CZ),n=normalize(H-md),w0=C-H;float bb=dot(d,n),d0=dot(d,w0),e0=dot(n,w0),dn=max(1.-bb*bb,.02),tc=max((e0-bb*d0)/dn,0.),sc=max(tc*bb-d0,0.);vec3 q0=w0+d*sc-n*tc;float rb=.062+.085*tc,I=exp(-dot(q0,q0)/(rb*rb))*exp(-tc*.75)/sqrt(dn);
  I*=.55+.9*gu(vec2(tc*7.-t*.25,dot(q0,vec3(9.,0.,14.))+t*.12))*gu(vec2(tc*3.1+t*.1,4.));if((H+n*tc).z<0.)I=0.;b+=ME*vec3(1.,.92,.74)*I*.25*isk.z*(1.-on);
  vec2 hs=s-iz(H);b+=ME*isk.z*vec3(1.,.92,.74)*(.17*exp(-dot(hs,hs)*26.)+.045*exp(-dot(hs,hs)*3.));}
 vec2 om=s-vec2(.02,-.17);b+=ME*(mes.x*.005+mes.y*.012+mes.z*.026)*exp(-dot(om,om)*2.2)*isk.w;
 return b*1.75;}
vec3 ds(vec2 u){vec2 q=(u-vec2(.478,.528))/vec2(.345,.232);float m=smoothstep(1.02,.86,pow(pow(abs(q.x),3.2)+pow(abs(q.y),3.2),.3125));vec2 U=clamp(u+vec2(tit*.0016*m,0.),.002,.998);vec3 L=kr(texture(a4,U).rgb)*S4;
 float f=.88+.24*gu(vec2(t*4.3,1.))+(u.x-.5)*.55*(gu(vec2(t*5.7,7.))-.5);vec2 h=(u-vec2(.5015,.5205))*vec2(1.,A);L+=KA*.075*exp(-dot(h,h)*900.)*(.8+.3*gu(vec2(t*3.,3.)));return L*f*.92*(1.-.16*abs(tit)*m*0.);}
void main(){vec2 w=vec2(v.x,1.-v.y);vec3 c=vec3(0.);if(dis<1.)c+=ic(w*kad.xy+kad.zw)*(1.-dis);if(dis>0.)c+=ds(w*kd2.xy+kd2.zw)*dis;
 float g=mix(1.,.40,smoothstep(.40,.06,w.y)*yz)*mix(1.,.42,smoothstep(.70,.95,w.y)*yz);vec2 k=w-.5;c*=g*(1.-dot(k,k)*.35);c=ton(c);c=mix(c,c*c*(3.-2.*c),.42)*1.04;o=vec4(c+(h1(gl_FragCoord.xy+fract(t)*61.)-.5)/160.,1.);}`;
const TOZ_VS=`layout(location=0)in vec4 p;layout(location=1)in vec2 k;uniform vec3 e;out vec2 q;void main(){q=k;gl_Position=vec4(p.xy/e.xy*2.-1.,0.,1.);gl_Position.y*=-1.;gl_PointSize=min(p.z*e.z,240.);}`,
TOZ_FS=`in vec2 q;out vec4 o;uniform vec3 r;uniform float t;float h1(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*43758.5453);}float gu(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
void main(){vec2 u=gl_PointCoord-.5;float d=length(u)*2.,a;if(q.y<1.)a=smoothstep(1.,.55,d);else{float n=gu(u*3.4+q.y*7.)*.6+gu(u*7.+q.y*3.)*.4;a=smoothstep(1.,.0,d+(n-.5)*.9);a*=a;}a*=q.x;o=vec4(r*a,a);}`;
const Kapi=(()=>{
  const X0=-1.12,R0=.79,ISIK={S0:.9,S1:.6,S2:.35,S3:.35,S4:1.6,S5:.35};
  let g,P,Q,va,vb,D,M,c,o=1,hz=1,yav=0,X,V,E,ss,sv,evre,zm,kap,gec,mq,tit,sar,dene,ipucu,yuv,cak,ugul,adim,T=[],hazir=0,at=0,ek=0;
  const N=170,tz=new Float32Array(N*6);
  const durum=n=>{evre=n;const s=$('#kapi');s.dataset.e=n;const m=[,'Geçit kapandı. Işık yalnız taşın ortasındaki delikten sızıyor.',,'Taş dışarıdan kımıldamıyor.'][n];if(m)dal($('#ko'),m)};
  const toz=(tur,x,y,vx,vy,b,a,om)=>{if(T.length>=N)T.shift();T.push({tur,x,y,vx,vy,b,a,om,y0:0,s:1+R()*8})};
  /* sahne koordinatı (m) -> ekran (css piksel) */
  const kadr=()=>{const s=Math.max(M.W/760,M.H/1645),kw=M.W/(760*s),kh=M.H/(1645*s);return[kw,kh,(1-kw)/2,(1-kh)*.5]};
  const ekr=(x,y,z)=>{const dy=y+4.3,dz=z-1.08,i=dy*.99981-dz*.01951,a=x/(i*.29263),b=(dy*.01951+dz*.99981)/(i*.29263),k=kadr();return[((a+1)/2-k[2])/k[0]*M.W,(.5-b/2/2.16447-k[3])/k[1]*M.H]};
  const kapandi=()=>{X=0;V=0;E=0;kap=0;durum(1);sar=sakin?0:1;Ses.vur(150,.8,1,.75,'lowpass',0,38);Ses.ton(62,.55,.85,'sine',0,30);Ses.vur(1900,.7,.17,.45,'highpass');[1.25,1.62,2.5].forEach((q,i)=>Ses.vur(88-i*8,1,.26,.28,'lowpass',q,46));
    try{navigator.vibrate?.(45)}catch(e){}
    for(let i=0;i<(sakin?8:26);i++){const a=-.72+i/26*1.5,[x,y]=ekr(a,-.4,.02);toz(1,x,y-R()*10,(R()-.5)*46,-8-R()*24,60+R()*80,.16+R()*.12,1.6+R()*1.8)}
    for(let i=0;i<(sakin?14:70);i++){const[x,y]=ekr(-.7+R()*1.4,-.42,1.62+R()*.1);toz(0,x,y,(R()-.5)*20,R()*40,.9+R()*1.7,.55+R()*.4,1.2)}};
  const cek=m=>{ipucu=0;$('#ok').classList.add('yok');if(evre===0)E=Math.min(E+m*(.23+kis((zm-9)/9)*.30),.34);else if(evre===2||evre===3)dene+=m};
  const S={oyun:1,
    async yukle(){if(hazir)return;hazir=1;await 0;while(!window.M)await bekle(5);M=window.M;c=$('#kc');const Y=await Promise.all(['ic0','ic1','ic2','tas','dis'].map(n=>GL.yuk('derinkuyu/'+n+'.webp')));
      g=/WEBGLSIZ/.test(location.search)?null:GL.ac(c,{alpha:false});if(!g){$('#kapi').classList.add('glsiz');return}
      const kur=()=>{P=GL.prog(g,GL.tam,KAPI_FS.replace(/\bS(\d)\b/g,(m,n)=>{const v=ISIK['S'+n];return v%1?String(v):v+'.'}));Q=GL.prog(g,TOZ_VS,TOZ_FS);D=Y.map(i=>GL.doku(g,i));va=g.createVertexArray();vb=g.createVertexArray();g.bindVertexArray(vb);const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,tz.byteLength,g.DYNAMIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,4,g.FLOAT,false,24,0);g.enableVertexAttribArray(1);g.vertexAttribPointer(1,2,g.FLOAT,false,24,16);vb.b=b;g.bindVertexArray(null)};
      kur();c.addEventListener('webglcontextlost',e=>e.preventDefault());c.addEventListener('webglcontextrestored',kur);S.boyut()},
    boyut(){if(!M||!g)return;o=Math.min(devicePixelRatio||1,2)*hz;const w=Math.round(M.W*o),h=Math.round(M.H*o);if(c.width!==w||c.height!==h){c.width=w;c.height=h}},
    gir(m){M=m||window.M;X=X0;V=E=ss=sv=0;zm=0;kap=0;gec=0;mq=0;tit=0;sar=0;dene=0;ipucu=1;adim=0;T=[];durum(0);if(m)M.gb.hidden=false;dal($('#ko'),'');$('#ok').classList.remove('yok');S.boyut();S.konum()},
    konum(){if(!M)return;const[x,y]=ekr(-.72,-.4,.78),[x2]=ekr(-.05,-.4,.78),k=$('#ok');k.style.left=x+'px';k.style.top=y+'px';k.style.setProperty('--yol',(x2-x)+'px')},
    cik(){yuv?.kes();cak?.kes();ugul?.kes();yuv=cak=ugul=null},
    dur(){S.ciz()},
    bas(){},
    tus(e){if(evre<1&&e.key==='ArrowRight'){cek(.55);return true}if(evre===2&&e.key==='ArrowRight'){dene+=.4;return true}return false},
    her(t,dt){if(!M||X===undefined)return;zm+=evre?0:dt;const gx=X;
      /* ağır taş: çekişin gücü birikir, eşiği aşınca yerinden oynar, sürtünmeyle durur */
      if(evre===0){if(zm>21)E=Math.max(E,.2);const es=V>.03?0:.035,h=E>es?Math.min(E*4.6,.62):0;V+=(h-V)*Math.min(1,dt*(h>V?4.2:7));if(!h&&V<.012){if(V>0)sv-=.10;V=0}
        X+=V*dt;E=Math.max(0,E-V*dt-dt*.012);tit=V?0:kis(E/.035)*Math.sin(t*70);if(X>=0)kapandi()}
      sv+=(-ss*90-sv*9)*dt;ss+=sv*dt;const hiz=(X-gx)/Math.max(dt,.001);
      if(!yuv&&Ses.var){yuv=Ses.akis(170,.9,'lowpass');cak=Ses.akis(1150,.7);ugul=Ses.akis(420,1.6)}
      const k=kis(hiz/.5);yuv?.koy(k*.85,120+k*130,.05);cak?.koy(k*.085*(.6+R()*.8),850+k*600,.04);ugul?.koy(evre===0?.012+mq*.045:evre===1?.006:.03,360+R()*140,.25);
      if(k>.05&&R()<dt*9*k)Ses.vur(330+R()*420,10,.13*k,.13,'bandpass',0,210);
      if(k>.04&&!sakin){at+=dt*k*46;while(at>1){at--;const[x,y]=ekr(-1+R()*1.7,-.42,1.66);toz(0,x,y,(R()-.5)*10,8+R()*26,.8+R()*1.5,.5+R()*.4,1.3);if(R()<.34){const[a,b]=ekr(X+(R()-.5)*.3,-.42,.03);toz(1,a,b,(R()-.5)*30,-6-R()*16,26+R()*46,.10+R()*.10,1.1+R())}}}
      /* meşaleler yaklaşır; geçit kapanınca hemen arkaya yığılırlar */
      if(evre===0)mq=kis(zm/19);else{kap+=dt;mq=Math.min(1,mq+dt*.9)}
      adim-=dt;if(adim<0&&evre===0){adim=.46-mq*.12+R()*.05;Ses.vur(96+R()*22,1.2,.05+.30*mq*mq,.13,'lowpass')}
      if(evre===2&&Math.abs(dene)>.02){tit=Math.sin(t*64)*kis(Math.abs(dene)*3);ek+=Math.abs(dene);dene*=Math.exp(-dt*9);if(!sakin&&R()<dt*26){const a=.17+R()*.6;toz(0,M.W*a,M.H*(.33-.05*Math.sin((a-.17)/.6*3.14)),0,20+R()*30,1+R()*1.6,.7,1.1)}if(R()<dt*7)Ses.vur(120+R()*60,2,.34,.16,'lowpass',0,70)}else if(evre>1){tit*=Math.exp(-dt*14);dene=0}
      if(evre===2&&ek>1.1){durum(3);M.gb.hidden=true;Ses.vur(110,1,.5,.35,'lowpass',0,50)}
      sar=Math.max(0,sar-dt*1.9);for(const p of T){p.y0+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.tur)p.vx*=1-dt*1.1,p.vy*=1-dt*1.2,p.b+=dt*26;else p.vy+=dt*420}T=T.filter(p=>p.y0<p.om);
      if(!g){S.duz();return}
      /* duran sahnede 30 kare yeter; yavaş telefonda çözünürlük düşer */
      yav=yav*.96+dt*.04;if(yav>.029&&hz>.62&&t>2){hz=Math.max(.6,hz-.15);yav=.017;S.boyut()}ek2++;if(!k&&!T.length&&!sar&&!gec&&Math.abs(tit)<.02&&ek2%2)return;S.ciz(t)},
    ciz(t=performance.now()/1000%600){if(!g||g.isContextLost()||X===undefined)return;const f=(a,b)=>.86+.28*(Math.sin(t*a)*.5+Math.sin(t*b+1.7)*.3+Math.sin(t*(a+b)*1.3)*.2),kp=evre?yum(0,1.1,kap):0,k=kadr(),ac=kis(1-(X+1.0)/.95),W=c.width,H=c.height,u=P.u;
      const z=evre===2&&gec<1?gec:0,bz=1+(sakin?0:yum(0,1,gec)*7),h=[.5,.5+.1635/2.16447*1.16],s=(kx,ky,ox,oy)=>[kx/bz,ky/bz,h[0]+(ox-h[0])/bz,h[1]+(oy-h[1])/bz],sx=sar?Math.sin(t*58)*.0045*sar*sar:0,sy=sar?Math.cos(t*47)*.0035*sar*sar:0;
      g.viewport(0,0,W,H);g.disable(g.BLEND);g.useProgram(P.p);g.bindVertexArray(va);D.forEach((d,i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,d);g.uniform1i(u['a'+i],i)});g.activeTexture(g.TEXTURE0);
      const q=s(...k),dz=1.10-.10*yum(.4,1,gec);g.uniform4f(u.kad,q[0],q[1],q[2]+sx,q[3]+sy);g.uniform4f(u.kd2,k[0]/dz,k[1]/dz,.5+(k[2]-.5)/dz,.525+(k[3]-.525)/dz);
      const x=X+ss+tit*(evre?0:.0016);g.uniform4f(u.tas,x,(x-X0)/R0,0,0);
      const kf=f(7.3,11.9),sn=1-kp*.46;g.uniform4f(u.isk,sn*(1-.02*kf),sn*(.82+.2*kf),kp*(.9+.3*(kf-.86)),ac);
      const uz=yum(0,.22,mq)*(1-yum(.5,.78,mq)),or=yum(.30,.62,mq)*(1-yum(.78,1,mq)*.75),ya=yum(.66,1,mq);g.uniform3f(u.mes,uz*4.2*f(9.1,13.7),or*2.9*f(8.3,15.1),ya*1.9*f(10.7,14.3)*(1-.25*yum(6,10,kap)));
      g.uniform3f(u.md,.16+.22*Math.sin(t*.7)*(evre?1:0)+(evre?.10:0),evre?lerp(1.35,.62,kp):1.35,evre?lerp(1.26,1.47,kp)+.05*Math.sin(t*1.1):1.26);
      g.uniform1f(u.t,t%97);g.uniform1f(u.dis,evre<2?0:sakin?yum(0,1,gec):yum(.42,.62,gec));g.uniform1f(u.tit,evre>1?tit:0);g.uniform1f(u.yz,1);g.drawArrays(g.TRIANGLES,0,3);
      if(T.length){let i=0;for(const p of T){const a=p.a*(p.tur?yum(0,.12,p.y0)*(1-yum(.25,1,p.y0/p.om)):1-yum(.75,1,p.y0/p.om));tz.set([p.x,p.y,p.b,0,a,p.tur?p.s:0],i*6);i++}
        g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.useProgram(Q.p);g.bindVertexArray(vb);g.bindBuffer(g.ARRAY_BUFFER,vb.b);g.bufferSubData(g.ARRAY_BUFFER,0,tz.subarray(0,i*6));g.uniform3f(Q.u.e,M.W,M.H,W/M.W);const l=1-kp*.35;g.uniform3f(Q.u.r,.80*l,.62*l,.50*l);g.drawArrays(g.POINTS,0,i);g.disable(g.BLEND)}
      g.bindVertexArray(null)},
    /* WebGL yoksa: aynı oda resmi, üstünde dönen taş */
    duz(){const e=$('#kt'),z=$('#kz');if(!e)return;const d=evre>1?'dis':'ic0';if(z.dataset.r!==d&&!z.dataset.src){z.dataset.r=d;z.src='derinkuyu/'+d+'.webp'}e.hidden=evre>1;const[x,y]=ekr(X,-.385,.775),[x2]=ekr(X+R0*1.02,-.385,.775),r=x2-x;e.style.cssText=`width:${2*r}px;height:${2*r}px;transform:translate(${x-r}px,${y-r}px) rotate(${(X-X0)/R0}rad)`},
    bagla(){const a=$('#oy');let p=null;a.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;p={x:e.clientX,id:e.pointerId};try{a.setPointerCapture(e.pointerId)}catch(h){}});
      a.addEventListener('pointermove',e=>{if(!p||e.pointerId!==p.id||!M)return;const d=(e.clientX-p.x)/M.W*2.4;p.x=e.clientX;if(evre===0?d>0:d)cek(evre===0?d:Math.abs(d))});
      for(const n of['pointerup','pointercancel','lostpointercapture'])a.addEventListener(n,()=>p=null);
      $('#dd').onclick=()=>{if(evre!==1)return;durum(2);ek=0;dene=0;T=[];oynat(sakin?500:1250,q=>gec=q);Ses.vur(300,.8,.12,.9,'lowpass',0,90)};$('#yd').onclick=()=>S.gir(M)}};
  let ek2=0;Object.defineProperty(S,'hal',{get:()=>({X,V,E,evre,zm,gec,hz,n:T.length})});
  return S})();
