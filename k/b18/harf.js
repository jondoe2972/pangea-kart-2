/* Yazı kartlarının sayfaları: soy (harfi geriye sar), cevir (kartı çevir, oku), dugum (sayıyı ipe düğümle) */
(()=>{
const q=(s,e)=>e.querySelector(s),Q=(s,e)=>[...e.querySelectorAll(s)],tit=v=>navigator.vibrate?.(v),sik=(a,b,x)=>Math.min(b,Math.max(a,x));
/* işaretin gerçek sınırlarını ölçer: her yazı tipinde aynı boyda ve tam ortada dursun */
const cv=document.createElement('canvas').getContext('2d'),olcu=g=>{const s=getComputedStyle(g);cv.font=`${s.fontWeight} 200px ${s.fontFamily}`;cv.textAlign='left';const m=cv.measureText(g.textContent),n=v=>v/200;return{l:n(m.actualBoundingBoxLeft),r:n(m.actualBoundingBoxRight),u:n(m.actualBoundingBoxAscent),a:n(m.actualBoundingBoxDescent),w:n(m.width),A:n(m.fontBoundingBoxAscent),D:n(m.fontBoundingBoxDescent)}},
 kay=(m,y=1)=>`translate(${((m.w-(m.r-m.l))/2*y).toFixed(3)}em,${(((m.u-m.a)-(m.A-m.D))/2).toFixed(3)}em)`;
/* bir işaret eriyip ötekine dönüşür; yalnız parmakla ya da düğmeyle ilerler */
Q('.soy',document).forEach(z=>{
 const D=Q('.dizge',z),S=Q('.secim button',z),T=Q('.yigin>div',z),N=q('.nok',z),g=q('.ger',z),l=q('.ile',z),O=q('.oyun',z);let h=0,v=0,ca=0,b=null;
 const boyla=()=>{const W=O.clientWidth,H=O.clientHeight;if(!W||!H)return;D.forEach(d=>{const M=[...d.children].map(e=>{const g=q('.gl',e),m=olcu(g);return{e,g,m,k:Math.min(W*.64/(m.l+m.r),H*.74/(m.u+m.a))}}),o=Math.min(...M.map(x=>x.k));M.forEach(({e,g,m,k})=>{const y=e.dataset.ters?-1:1;g.style.fontSize=((d.dataset.ortak?o:k)*(+e.dataset.b||1)).toFixed(1)+'px';g.style.transform=kay(m,y)+(y<0?' scaleX(-1)':'')})})};
 new ResizeObserver(boyla).observe(O);document.fonts.ready.then(boyla);document.fonts.addEventListener('loadingdone',boyla);
 const A=()=>[...D[h].children],bas=()=>D.slice(0,h).reduce((a,d)=>a+d.children.length,0);
 const ciz=()=>{const a=A(),K=a.length-1,i=sik(0,Math.max(0,K-1),Math.floor(v)),t=sik(0,1,v-i);a.forEach((e,j)=>{const w=j===i?1-t:j===i+1?t:0;e.style.opacity=w<.003?0:w>.997?1:Math.pow(w,.4);e.style.filter=w<.003||w>.997?'none':`blur(${Math.min(8/w-8,60).toFixed(1)}px)`});O.classList.toggle('erir',t>.003&&t<.997);
  const k=Math.round(sik(0,K,v)),c=bas();T.forEach((e,j)=>e.classList.toggle('ac',j===c+k));[...N.children].forEach((e,j)=>{e.hidden=j>K;e.classList.toggle('ac',j===k)});g.disabled=k===0;l.disabled=k===K};
 const git=x=>{cancelAnimationFrame(ca);x=sik(0,A().length-1,x);const w=v,t0=performance.now(),f=t=>{const u=Math.min(1,(t-t0)/620);v=w+(x-w)*(u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2);if(u===1)v=x;ciz();if(u<1)ca=requestAnimationFrame(f)};ca=requestAnimationFrame(f)};
 const sec=i=>{h=i;v=0;D.forEach((d,j)=>d.hidden=j!==i);S.forEach((s,j)=>s.classList.toggle('ac',j===i));ciz()};
 O.onpointerdown=e=>{cancelAnimationFrame(ca);b={x:e.clientX,v,t:performance.now()};O.setPointerCapture(e.pointerId)};O.onpointermove=e=>{if(b){v=sik(0,A().length-1,b.v-(e.clientX-b.x)/(O.clientWidth*.55));ciz()}};
 O.onpointerup=O.onpointercancel=()=>{if(!b)return;const d=v-b.v,hiz=performance.now()-b.t<300&&Math.abs(d)>.08;const y=hiz?Math.round(b.v)+Math.sign(d):Math.round(v);b=null;git(y)};
 g.onclick=()=>git(Math.round(v)-1);l.onclick=()=>{tit(8);git(Math.round(v)+1)};S.forEach((s,i)=>s.onclick=()=>sec(i));
 z.koy=x=>{if(S.length>1)sec(Math.round(x*(S.length-1)));v=x>=1?A().length-1:x*(A().length-1);ciz()};ciz()});
Q('.cevir',document).forEach(z=>{const B=Q('.ka',z),T=Q('.yigin>div',z),orta=()=>Q('.ka .gl',z).forEach(g=>g.style.transform=kay(olcu(g)));document.fonts.ready.then(orta);document.fonts.addEventListener('loadingdone',orta);const goster=k=>T.forEach((t,j)=>t.classList.toggle('ac',j===k));
 const cev=(i,a)=>{B[i].classList.toggle('cevrik',a);B[i].setAttribute('aria-pressed',a?'true':'false')};
 B.forEach((b,i)=>{b.setAttribute('aria-pressed','false');b.onclick=()=>{const a=!b.classList.contains('cevrik');cev(i,a);tit(9);const hep=B.every(x=>x.classList.contains('cevrik'));goster(a?i+1:0);if(a&&hep&&z.dataset.bitti){clearTimeout(z.son);T.at(-1).dataset.son&&(z.son=setTimeout(()=>z.classList.add('tamam'),500))}else z.classList.remove('tamam')}});
 z.koy=x=>{B.forEach((_,i)=>cev(i,i<Math.round(x*B.length)));goster(Math.round(x*B.length))}});
/* kipu: üstte binler, altta birler; birler basamağı tek uzun düğümdür */
Q('.dugum',document).forEach(z=>{const c=q('canvas',z),x=c.getContext('2d'),g=q('input',z),E=q('.adlar',z),ne=q('.ne',z),R=JSON.parse(z.dataset.renk),AD=['bin','yüz','on','bir'];let sayi=z.dataset.ornek;
 const kar=(a,b,t)=>{const p=h=>h[0]==='#'?[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)):h.match(/\d+/g).map(Number),A=p(a),B=p(b);return'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*t))+')'};
 const oval=(X,Y,a,b,aci,r)=>{x.save();x.translate(X,Y);x.rotate(aci);const G=x.createRadialGradient(-a*.25,-b*.5,0,0,0,a);G.addColorStop(0,kar(r,'#ffffff',.42));G.addColorStop(.45,r);G.addColorStop(1,kar(r,'#000000',.5));x.fillStyle=G;x.beginPath();x.ellipse(0,0,a,b,0,0,7);x.fill();x.lineWidth=Math.max(.6,b*.07);x.strokeStyle=kar(r,'#000000',.62);x.stroke();
  x.strokeStyle=kar(r,'#000000',.3);x.lineWidth=Math.max(.5,b*.06);for(const k of[-.42,0,.42]){x.beginPath();x.ellipse(0,b*k,a*.86,b*.34,0,3.5,5.9);x.stroke()}x.restore()};
 const ip=(x0,y0,x1,y1,w,r)=>{const L=Math.hypot(x1-x0,y1-y0),aci=Math.atan2(y1-y0,x1-x0),ad=w*.5;x.save();x.shadowColor='#0008';x.shadowBlur=w*.7;x.shadowOffsetY=w*.28;x.strokeStyle=kar(r,'#000000',.55);x.lineWidth=w*.94;x.lineCap='round';x.beginPath();x.moveTo(x0,y0);x.lineTo(x1,y1);x.stroke();x.restore();
  for(let s=0;s<=L;s+=ad)oval(x0+Math.cos(aci)*s,y0+Math.sin(aci)*s,w*.6,w*.3,aci+.62,r)};
 const dug=(X,Y,w,r)=>{oval(X-w*.16,Y-w*.1,w*.98,w*.56,-.5,r);oval(X+w*.1,Y+w*.14,w*.94,w*.42,.42,kar(r,'#ffffff',.08))};
 const uzun=(X,Y,n,w,r)=>{for(let i=0;i<n;i++)oval(X,Y+i*w*.62,w*1.04,w*.36,-.2,kar(r,'#ffffff',i%2?.1:0))};
 const sekiz=(X,Y,w,r)=>{oval(X-w*.2,Y,w*.94,w*.42,.62,r);oval(X+w*.2,Y+w*.62,w*.94,w*.42,-.62,kar(r,'#ffffff',.1))};
 const ciz=()=>{const k=Math.min(2,devicePixelRatio||1),W=c.clientWidth,H=c.clientHeight;if(!W||!H)return;c.width=W*k;c.height=H*k;x.setTransform(k,0,0,k,0,0);
  const s=(sayi||'0').padStart(4,'0').slice(-4),D=[...s].map(Number),X=W*.36,ust=Math.max(16,H*.045);let en=0;
  /* düğüm kalınlığı, bütün sayı ipe sığacak kadar */
  const olc=w=>{let y=ust+w*2.2;const Y=[];D.forEach((d,i)=>{Y.push(y);y+=(i===3?(d===1?w*1.3:Math.max(1,d*.62)*w):Math.max(1,d*1.22)*w)+w*1.7});return[Y,y]};
  let w=26;while(w>9&&olc(w)[1]>H-w*.6)w-=.5;const[Y,son]=olc(w);
  const YAN=[[.09,.82],[.62,.9],[.8,.74],[.94,.86]];YAN.forEach(([a,b],i)=>{x.globalAlpha=.42;ip(W*a,ust,W*a+(i%2?4:-5),H*b,w*.5,R[(i+1)%R.length])});x.globalAlpha=1;
  ip(X,ust,X,Math.min(H-w*.5,son),w*.74,R[0]);ip(-20,ust,W+20,ust,w*1.05,R[1]);uzun(X,ust-w*.42,2,w*.92,R[0]);
  D.forEach((d,i)=>{if(!d)return;if(i===3){d===1?sekiz(X,Y[i]+w*.4,w,R[0]):uzun(X,Y[i]+w*.3,d,w,R[0])}else for(let j=0;j<d;j++)dug(X,Y[i]+w*.5+j*w*1.22,w,R[0])});
  E.innerHTML=D.map((d,i)=>{const hy=i===3?(d===1?w*1.3:Math.max(1,d*.62)*w):Math.max(1,d*1.22)*w;return`<span style="left:${X+w*1.7}px;top:${Y[i]+hy/2}px"${d?'':' class="bos"'}><b>${d}</b> ${AD[i]}${d?'':', düğüm yok'}</span>`}).join('')};
 const yaz=v=>{const t=v.replace(/\D/g,'').slice(0,4);if(g.value!==t)g.value=t;sayi=t||z.dataset.ornek;ciz()};
 g.addEventListener('input',()=>yaz(g.value));g.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter')g.blur()});g.addEventListener('blur',()=>scrollTo(0,0));
 z.koy=a=>yaz(['1999','2007','1985','1960','2011'][Math.round(a*4)]);z.gel=ciz;new ResizeObserver(ciz).observe(c);ciz()});
})();
