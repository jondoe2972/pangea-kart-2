/* Adını eski yazıyla yaz. Yazılan ad yalnız bu cihazda kalır, hiçbir yere gönderilmez. */
(()=>{
const temiz=s=>s.toLocaleLowerCase('tr').replace(/[âàáä]/g,'a').replace(/[îíìï]/g,'i').replace(/[ûúù]/g,'u').replace(/[êéèë]/g,'e').replace(/[^a-zçğıöşü]/g,'').replace(/x/g,'ks');
const UN=/[aeıioöuü]/,KAL=/[aıou]/;
const KUR={
 harf(ad,h){return[...ad].filter(c=>h[c]).map(c=>[c,h[c],c])},
 /* Fenike: ünlü yazılmaz; ad ünlüyle başlıyorsa alf konur */
 sessiz(ad,h){const o=[];for(const c of ad){if(UN.test(c)){if(!o.length)o.push(['a',h.a,c]);else o[o.length-1][2]+=c}else if(h[c])o.push([c,h[c],c])}return o},
 /* Göktürk: ünsüz yanındaki ünlüye göre kalın ya da ince; a ile e yalnız sonda yazılır */
 gokturk(ad,h){const D={ğ:'g',v:'b',w:'b',f:'p',h:'k',q:'k',c:'ç',j:'ç'},A=[...ad],o=[];let bek='';
  A.forEach((c,i)=>{if(UN.test(c)){if((c==='a'||c==='e')&&i<A.length-1){bek+=c;return}const k=c==='e'?'a':c==='i'?'ı':c==='u'?'o':c==='ü'?'ö':c;o.push([k,h[k],bek+c]);bek='';return}
   const u=UN.test(A[i+1]||'')?A[i+1]:[...A.slice(0,i)].reverse().find(x=>UN.test(x))||A.slice(i).find(x=>UN.test(x))||'e',n=D[c]||c;
   let k=n;if(n==='k')k=u==='ı'?'kı':u==='o'||u==='u'?'ko':u==='ö'||u==='ü'?'kö':u==='a'?'k1':'k2';else if(!h[n])k=n+(KAL.test(u)?1:2);
   if(h[k])o.push([k,h[k],bek+c]);bek=''});return o}};
document.querySelectorAll('.yaz').forEach(z=>{
 const T=JSON.parse(z.dataset.yaz),g=z.querySelector('input'),S=z.querySelector('.satir'),a=z.querySelector('.ne');
 let son='';
 const sec=b=>{S.querySelectorAll('.im').forEach(x=>x.classList.toggle('ac',x===b));a.innerHTML=`<b>${b.dataset.h}</b> ${b.dataset.ac}`};
 const yaz=(ad,ilk)=>{const L=KUR[T.kural](temiz(ad),T.h).slice(0,T.enCok);if(!L.length)return;const m=ad+'|'+L.length;if(m===son)return;son=m;
  const n=L.length,k=n<=4?n:n<=10?Math.ceil(n/2):Math.ceil(n/3);S.style.setProperty('--k',k);S.style.setProperty('--sr',Math.ceil(n/k));
  S.innerHTML=L.map(([,x,h],i)=>`<button class="im" style="--i:${i}" data-h="${h.toLocaleUpperCase('tr')}" data-ac="${x[1]}" aria-label="${h}"><b>${x[0]}</b><i>${h}</i></button>`).join('');
  S.classList.toggle('yeni',!ilk);sec(S.lastElementChild&&ilk?S.firstElementChild:S.lastElementChild)};
 S.addEventListener('click',e=>{const b=e.target.closest('.im');if(b)sec(b)});
 g.addEventListener('input',()=>{const v=g.value;if(temiz(v)){yaz(v);try{localStorage.setItem('eskiyazi-ad',v)}catch{}}else{son='';yaz(T.ornek,1)}});
 g.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter')g.blur()});
 g.addEventListener('blur',()=>{window.scrollTo(0,0)});
 let ilk='';try{ilk=localStorage.getItem('eskiyazi-ad')||''}catch{}
 if(ilk){g.value=ilk;yaz(ilk,1)}if(!son)yaz(T.ornek,1);
 z.koy=x=>{const A=['Ali','Zeynep','Şükrü','Muhammed','Abdurrahman'];g.value=A[Math.round(x*4)];yaz(g.value)}});
})();
