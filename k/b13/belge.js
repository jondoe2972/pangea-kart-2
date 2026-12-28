/* Belge kartlarının sayfaları: dava (hâkim sensin), imza, mühür, çizgi, dil + silindirde dönen kapak adı. Hepsi yalnız dokununca ilerler. */
{const q=(s,e)=>e.querySelector(s),Q=(s,e=document)=>[...e.querySelectorAll(s)];
/* dava: soru → karar → sıradaki dava */
Q('.dava').forEach(z=>{const T=Q('.yigin>*',z),SO=Q('.so',z),CE=Q('.ce',z),SN=q('.son',z),say=q('.say',z),ad=z.dataset.ad,N=SO.length;let n=0,d=0;
 const ac=e=>T.forEach(t=>t.classList.toggle('ac',t===e)),yaz=()=>say.textContent=n<N?`${ad} ${n+1} / ${N}`:`Bildiğin: ${d} / ${N}`,git=i=>{n=i;ac(n<N?SO[n]:SN);yaz()};
 SO.forEach((s,i)=>Q('.sec button',s).forEach((b,j)=>b.onclick=()=>{const o=j==s.dataset.dogru;if(o)d++;q('.sonuc',CE[i]).textContent=o?'Bildin. ':'Değil. ';ac(CE[i]);tit(o?[10,40,10]:14)}));
 CE.forEach((c,i)=>q('.sonra',c).onclick=()=>git(i+1));q('.sonra',SN).onclick=()=>{d=0;git(0)};
 z.koy=x=>{const i=Math.min(N,Math.round(x*N*2)/2);n=Math.floor(i);if(i%1){yaz();ac(CE[n])}else git(n)};yaz()});
/* imza: parmakla atılır, çizgi hızlanınca incelir */
Q('.imza').forEach(z=>{const K=q('.kagit',z),c=q('canvas',K),x=c.getContext('2d'),ne=q('.ne',z),ilk=ne.innerHTML,sil=q('.sil',z),V=JSON.parse(z.dataset.ne||'[]'),renk=z.dataset.renk||'#1d1a2b';let C=[],b=null;
 const boy=()=>{const r=Math.min(2.5,devicePixelRatio||1);c.width=K.clientWidth*r;c.height=K.clientHeight*r;x.setTransform(r,0,0,r,0,0);x.lineCap=x.lineJoin='round';x.strokeStyle=x.fillStyle=renk;hep()},
 cek=(a,i)=>{const p=a[i-1],o=a[i-2]||p,s=a[i],m=(u,v)=>[(u.x+v.x)/2,(u.y+v.y)/2];x.lineWidth=(p.w+s.w)/2;x.beginPath();x.moveTo(...m(o,p));x.quadraticCurveTo(p.x,p.y,...m(p,s));x.stroke()},
 hep=()=>{x.clearRect(0,0,c.width,c.height);C.forEach(a=>{if(a.length===1){x.beginPath();x.arc(a[0].x,a[0].y,2.6,0,7);x.fill()}for(let i=1;i<a.length;i++)cek(a,i)})},
 bak=()=>{const P=C.flat();sil.disabled=!P.length;K.classList.toggle('dolu',!!P.length);if(!P.length){ne.innerHTML=ilk;return}const X=P.map(p=>p.x),o=(Math.max(...X)-Math.min(...X))/K.clientWidth;ne.innerHTML=(V.find(v=>o<v[0])||V.at(-1)||['',ilk])[1]},
 yer_=e=>{const r=c.getBoundingClientRect(),s=r.width/K.clientWidth||1;return{x:(e.clientX-r.left)/s,y:(e.clientY-r.top)/s,t:e.timeStamp}};
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);const p=yer_(e);p.w=3.4;b=[p];C.push(b);K.classList.add('dolu')};
 c.onpointermove=e=>{if(!b)return;const p=yer_(e),o=b.at(-1),u=Math.hypot(p.x-o.x,p.y-o.y);if(u<1.5)return;const h=u/Math.max(1,p.t-o.t);p.w=o.w*.72+Math.max(1.3,5-h*2.6)*.28;b.push(p);cek(b,b.length-1)};
 c.onpointerup=c.onpointercancel=()=>{if(!b)return;b=null;hep();bak()};sil.onclick=()=>{C=[];hep();bak()};
 z.koy=k=>{const W=K.clientWidth,H=K.clientHeight,a=[];for(let i=0;i<70;i++){const t=i/69;a.push({x:W*(.1+.78*k*t),y:H*(.55+.22*Math.sin(t*17)*(1-t*.5)-.1*Math.sin(t*5)),w:2+1.6*Math.abs(Math.cos(t*17))})}C=k?[a]:[];hep();bak()};
 new ResizeObserver(boy).observe(K);boy();bak()});
/* mühür: dokununca iner, mumu bastırır, belge konuşur */
Q('.muhur').forEach(z=>{const b=q('.mhr',z),T=Q('.yigin>*',z),bas=v=>{z.classList.toggle('basildi',v);T.forEach((t,i)=>t.classList.toggle('ac',i===(v?1:0)))};b.onclick=()=>{const v=!z.classList.contains('basildi');bas(v);if(v)setTimeout(()=>tit([26,30,12]),190)};z.koy=x=>bas(x>.5)});
/* çizgi: haritadaki sınır yana çekilir, en yakın durağa oturur */
Q('.sinir').forEach(z=>{const f=q('figure',z),m=q('img',f),t=q('.tut',f),T=Q('.yigin>*',z),D=JSON.parse(z.dataset.dur);let b=0,x=null,ca=0;
 const X=v=>yer(m,v,50)[0],ciz=()=>{f.style.setProperty('--x',x.toFixed(1)+'px');let k=0;D.forEach((v,i)=>{if(Math.abs(X(v)-x)<Math.abs(X(D[k])-x))k=i});T.forEach((e,i)=>e.classList.toggle('ac',i===k));z.style.setProperty('--k',k/(D.length-1));return k},
 git=v=>{cancelAnimationFrame(ca);const w=x,s=performance.now(),g=n=>{const u=Math.min(1,(n-s)/320);x=w+(v-w)*(1-Math.pow(1-u,3));ciz();if(u<1)ca=requestAnimationFrame(g)};ca=requestAnimationFrame(g)};
 const o=e=>{x=Math.min(f.clientWidth-6,Math.max(6,e.clientX-f.getBoundingClientRect().left));ciz()};
 t.onpointerdown=e=>{cancelAnimationFrame(ca);b=1;t.setPointerCapture(e.pointerId);o(e)};t.onpointermove=e=>b&&o(e);t.onpointerup=t.onpointercancel=()=>{if(!b)return;b=0;const k=ciz();tit(12);git(X(D[k]))};
 const kur=()=>{if(f.clientWidth){x=X(D[z.dataset.k||0]);ciz()}};z.koy=k=>{const i=Math.round(k*(D.length-1));z.dataset.k=i;kur()};m.addEventListener('load',kur);new ResizeObserver(kur).observe(f);kur()});
/* dil: aynı cümle, başka yazı */
Q('.dil').forEach(z=>{const B=Q('.secim button',z),S=Q('.soz>*',z),T=Q('.alt>*',z),boyla=()=>S.forEach(s=>{const A=q('.soz',z);let p=+s.dataset.b||44;s.style.fontSize=p+'px';while((s.scrollHeight>A.clientHeight||s.scrollWidth>A.clientWidth+1)&&p>15){p-=1.5;s.style.fontSize=p+'px'}}),sec=i=>{[B,S,T].forEach(L=>L.forEach((e,j)=>e.classList.toggle('ac',i===j)));tit(8)};B.forEach((b,i)=>b.onclick=()=>sec(i));z.koy=x=>sec(Math.round(x*(B.length-1)));new ResizeObserver(boyla).observe(q('.soz',z));document.fonts.ready.then(boyla);document.fonts.addEventListener('loadingdone',boyla)});
/* silindir: ad, yuvarlak bir tabletin üstüne yazılmış gibi döner */
Q('h1.silindir').forEach(h=>{const S=Q('span',h),bas=performance.now()+500;let e0=-1,W=0;
 const ciz=t=>{const e=+(L[0].style.getPropertyValue('--e')||0),g=h.closest('section').classList.contains('gor')?1-Math.pow(1-Math.min(1,Math.max(0,(t-bas)/1500)),3):0;
  if(e!==e0||g<1||W!==h.clientWidth){e0=e;W=h.clientWidth;S.forEach((s,k)=>{const w=s.offsetWidth,R=w/2/Math.sin(1.12),f=(k%2?1:-1)*((1-g)*2.6+e*2.4);Q('i',s).forEach(i=>{const x0=i.offsetLeft+i.offsetWidth/2-w/2,a=Math.asin(Math.max(-1,Math.min(1,x0/R*.93)))+f,c=Math.cos(a);i.style.transform=`translateX(${(R*Math.sin(a)-x0).toFixed(1)}px) scaleX(${Math.max(.02,c).toFixed(3)})`;i.style.opacity=c<=.03?0:(.35+.65*c).toFixed(2)})})}
  if(g<1||KB.p<1.2)requestAnimationFrame(ciz);else setTimeout(()=>requestAnimationFrame(ciz),400)};document.fonts.ready.then(()=>requestAnimationFrame(ciz))})}
