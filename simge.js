/* Simge: heykel ya da kabartma fotoğrafında dokunulan parça aydınlanıp yaklaşır, öbürleri kararır, altında anlamı yazar. Dokunulmazsa sırayla gezer.
   const s=Simge('#sayfa .simge',veri); Motor'a sn:{sayfa:s} diye verilir. Kullanım: kalip/KALIP.md, "simge". */
'use strict';
const Simge=(sec,v)=>{
  const k=$(sec),L=v.parca,N=L.length,[X0,Y0,GW,GH]=v.kad||[0,0,v.en,v.boy],KR=v.koyu||'14,8,6',KG=v.guc??.72,YK=v.yak||1.35;
  k.classList.add('simge');
  k.innerHTML=`<canvas class="sg-f" data-tut="yan" tabindex="0" role="img" aria-label="${v.alt||''}"></canvas>${v.h?`<h2>${v.h}</h2>`:''}<div class="sg-y">${[{ad:v.bad||'',s:v.bas||''},...L].map(p=>`<div>${p.ad?`<b>${p.ad}</b>`:''}<p>${p.s}</p></div>`).join('')}</div><small class="sg-i">${v.ipucu||'Figürlere dokun'}</small>${v.imza?`<small class="sg-im">${v.imza}</small>`:''}`;
  const c=$('canvas',k),x=c.getContext('2d'),Yz=[...$('.sg-y',k).children],D=document.createElement('canvas'),d=D.getContext('2d');
  let im=null,M=[],w=L.map(()=>0),kam=[X0+GW/2,Y0+GH/2,1],hed=[...kam],n=-1,sur=0,W=0,H=0,o=1,kir=1,dur=0;
  /* parçanın sınırı: yol (köşeler) ya da c ([x,y,yatay,dikey yarıçap]); ölçüler fotoğrafın pikseli */
  const yol=(q,p,s)=>{q.beginPath();for(const y of p.yol||[]){y.forEach(([a,b],i)=>q[i?'lineTo':'moveTo'](a*s,b*s));q.closePath()}if(p.c)for(const e of(Array.isArray(p.c[0])?p.c:[p.c])){q.moveTo((e[0]+e[2])*s,e[1]*s);q.ellipse(e[0]*s,e[1]*s,e[2]*s,e[3]*s,0,0,7)}};
  const kutu=p=>{let a=1e9,b=1e9,e=-1e9,f=-1e9;for(const y of p.yol||[])for(const[u,t]of y){a=Math.min(a,u);e=Math.max(e,u);b=Math.min(b,t);f=Math.max(f,t)}if(p.c)for(const q of(Array.isArray(p.c[0])?p.c:[p.c])){a=Math.min(a,q[0]-q[2]);e=Math.max(e,q[0]+q[2]);b=Math.min(b,q[1]-q[3]);f=Math.max(f,q[1]+q[3])}return[a,b,e,f]};
  /* yumuşak kenarlı maske; gölge ile yapılır, çünkü Safari tuvalde bulanıklaştırma bilmez */
  const maske=p=>{const s=Math.min(1,640/Math.max(v.en,v.boy)),m=document.createElement('canvas');m.width=Math.round(v.en*s);m.height=Math.round(v.boy*s);const q=m.getContext('2d');q.shadowColor='#000';q.shadowBlur=(v.yumusak||14)*s*2;q.shadowOffsetX=5000;q.translate(-5000,0);yol(q,p,s);q.fill();q.fill();return m};
  const olc=()=>Math.max(W/GW,H/GH);
  const bak=i=>{const t=olc();if(i<0)hed=[X0+GW*(v.ox??.5),Y0+GH*(v.oy??.5),1];else{const b=kutu(L[i]),z=kis(Math.min(W/t/(b[2]-b[0]),H/t/(b[3]-b[1]))*.94,1,L[i].yak||YK);hed=[(b[0]+b[2])/2,(b[1]+b[3])/2,z]}
    const g=W/t/hed[2]/2,h=H/t/hed[2]/2;hed[0]=kis(hed[0],X0+g,X0+GW-g);hed[1]=kis(hed[1],Y0+h,Y0+GH-h)};
  const sec1=(i,el)=>{n=i;sur=0;dur=el?5:0;Yz.forEach((e,j)=>e.classList.toggle('v',j===i+1));bak(i);if(sakin){kam=[...hed];w=w.map((_,j)=>+(j===i))}kir=1;if(el)k.classList.add('dokundu')};
  const sure=()=>{const m=Yz[n+1].textContent;return n<0&&!v.bas?1.6:Math.max(3.4,1.5+m.split(/\s+/).length*.36)};
  const ciz=()=>{if(!im||!W)return;const t=olc()*kam[2]*o,ox=c.width/2-kam[0]*t,oy=c.height/2-kam[1]*t;x.globalAlpha=1;x.globalCompositeOperation='source-over';x.imageSmoothingQuality='high';x.drawImage(im,ox,oy,v.en*t,v.boy*t);
    const T=Math.min(1,w.reduce((a,b)=>a+b,0));if(T>.004){const q=.5;d.globalCompositeOperation='source-over';d.globalAlpha=1;d.clearRect(0,0,D.width,D.height);d.fillStyle='rgb('+KR+')';d.globalAlpha=KG*T;d.fillRect(0,0,D.width,D.height);d.globalCompositeOperation='destination-out';w.forEach((a,i)=>{if(a>.004){d.globalAlpha=a;d.drawImage(M[i],ox*q,oy*q,v.en*t*q,v.boy*t*q)}});x.drawImage(D,0,0,c.width,c.height);
      /* seçilen parça biraz aydınlanır */
      d.globalCompositeOperation='source-over';d.globalAlpha=1;d.clearRect(0,0,D.width,D.height);w.forEach((a,i)=>{if(a>.004){d.globalAlpha=a;d.drawImage(M[i],ox*q,oy*q,v.en*t*q,v.boy*t*q)}});d.globalAlpha=1;d.globalCompositeOperation='source-in';d.fillStyle=v.isik||'#fff3da';d.fillRect(0,0,D.width,D.height);x.globalCompositeOperation='soft-light';x.globalAlpha=v.parlak??.38;x.drawImage(D,0,0,c.width,c.height);x.globalAlpha=1;x.globalCompositeOperation='source-over'}
    /* fotoğrafın kenarı sayfa rengine karışır: ken:[renk,üst pay,alt pay] */
    if(v.ken){const[r,u,a]=v.ken,G=(y0,y1)=>{const g=x.createLinearGradient(0,y0,0,y1);for(let i=0;i<=8;i++){const s=i/8;g.addColorStop(s,`rgba(${r},${1-s*s*(3-2*s)})`)}x.fillStyle=g;x.fillRect(0,Math.min(y0,y1),c.width,Math.abs(y1-y0))};if(u)G(-1,c.height*u);if(a)G(c.height+1,c.height*(1-a))}
    kir=0};
  const boyut=()=>{const r=c.getBoundingClientRect();if(!r.width)return;W=c.clientWidth;H=c.clientHeight;o=Math.min(devicePixelRatio||1,3);c.width=Math.round(W*o);c.height=Math.round(H*o);D.width=c.width>>1;D.height=c.height>>1;const y=[...hed];bak(n);if(sakin||y[2]===1&&n<0)kam=[...hed];kir=1;ciz()};
  /* dokunuş: parmağın altındaki parça, yoksa en yakını; yana kaydırınca sıradaki */
  const bul=(px,py)=>{const r=c.getBoundingClientRect(),t=olc()*kam[2],u=kam[0]+(px-r.left-W/2)/t,s=kam[1]+(py-r.top-H/2)/t;let iyi=-1,en=1e9;L.forEach((p,i)=>{yol(d,p,1);const ic=d.isPointInPath(u,s),b=kutu(p),A=(b[2]-b[0])*(b[3]-b[1]),m=ic?-1/A:Math.hypot(Math.max(b[0]-u,0,u-b[2]),Math.max(b[1]-s,0,s-b[3]))+1e-6*A;if(m<en){en=m;iyi=i}});return iyi};
  let p=null;c.addEventListener('pointerdown',e=>{p=e.isPrimary?[e.clientX,e.clientY]:null});c.addEventListener('pointercancel',()=>p=null);
  c.addEventListener('pointerup',e=>{if(!p||!im)return;const a=e.clientX-p[0],b=e.clientY-p[1];p=null;if(Math.hypot(a,b)<14){const i=bul(e.clientX,e.clientY);sec1(sakin&&i===n?(n+1)%N:i,1)}else if(Math.abs(a)>40&&Math.abs(a)>Math.abs(b)*2)sec1(((n<0?a<0?-1:N:n)+(a<0?1:-1)+N)%N,1)});
  return{oku:()=>({n,kam,w}),sec:sec1,
    async yukle(){if(im)return;try{const i=await GL.yuk(v.f);M=L.map(maske);im=i;boyut()}catch(h){console.error(h)}},
    gir(){kam=[X0+GW/2,Y0+GH/2,1];w=w.map(()=>0);boyut();sec1(-1);kam=[...hed];ciz()},boyut,
    tus(e){if(document.activeElement!==c)return;const y=e.key==='ArrowRight'||e.key==='Enter'||e.key===' '?1:e.key==='ArrowLeft'?-1:0;if(y){sec1(((n<0&&y<0?N:n)+y+N)%N,1);return true}},
    her(z,dt){if(!im)return;if(!sakin){sur+=dt;if(sur>sure()+dur)sec1(n+1>=N?-1:n+1);
        const e=1-Math.exp(-dt*3.4),f=1-Math.exp(-dt*4.6);let fark=0;w=w.map((a,i)=>{const h=+(i===n),y=a+(h-a)*f;fark+=Math.abs(h-y);return Math.abs(h-y)<.002?h:y});kam=kam.map((a,i)=>{const y=a+(hed[i]-a)*e;fark+=Math.abs(hed[i]-y)/(i<2?GW:1);return y});if(fark>.0015)kir=1}
      if(kir)ciz()}}};
