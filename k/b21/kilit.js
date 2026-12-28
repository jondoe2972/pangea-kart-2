/* Oyun sayfasında yana ya da çapraz sürükleme sayfayı geçirmez; sayfa yalnız düz yukarı-aşağı kaydırınca geçer.
   Kaydırma yönü bütün kartlarda aynıdır: yukarı kaydır = sonraki sayfa. */
{const Y=typeof yol!=='undefined'&&yol.addEventListener?yol:[...document.querySelectorAll('#k *')].find(e=>/^y/.test(getComputedStyle(e).scrollSnapType));
if(Y){let b=null;const sayfa=()=>Math.round(Y.scrollTop/Y.clientHeight),oyun=()=>typeof OY==='undefined'?null:sayfa()===OY;
Y.addEventListener('touchstart',e=>{const t=e.touches[0];if(e.touches.length>1){if(b)b.k=1;return}const o=oyun(),r=Y.getBoundingClientRect();
 /* oyun alanı sıkı, alttaki yazı bölümü gevşek; oyunsuz sayfada hiç karışmaz */
 b={x:t.clientX,y:t.clientY,k:0,or:o===false?0:o===null?1.5:(t.clientY-r.top)<r.height*.68?3:1.2}},{passive:true});
Y.addEventListener('touchmove',e=>{if(!b||!b.or||b.k===2)return;if(b.k===1){if(e.cancelable)e.preventDefault();return}const t=e.touches[0],x=Math.abs(t.clientX-b.x),y=Math.abs(t.clientY-b.y);if(x+y<6)return;b.k=y>x*b.or?2:1;if(b.k===1&&e.cancelable)e.preventDefault()},{passive:false});
for(const a of['touchend','touchcancel'])Y.addEventListener(a,e=>{if(!e.touches.length)b=null},{passive:true})}}
/* Düğmenin ya da ad kutusunun üstünden başlayan düz kaydırma da sayfayı geçirir */
if(typeof yol!=='undefined'&&typeof KB!=='undefined'&&document.querySelector('#sahne')){const A=document.querySelector('#sahne');let b=null;
A.addEventListener('touchstart',e=>{const t=e.touches[0];b=e.touches.length>1||e.target.closest('input[type=range]')||getComputedStyle(e.target).touchAction==='none'?null:{x:t.clientX,y:t.clientY}},{passive:true});
A.addEventListener('touchend',e=>{if(!b)return;const t=e.changedTouches[0],x=t.clientX-b.x,y=t.clientY-b.y;b=null;if(Math.abs(y)<50||Math.abs(y)<Math.abs(x)*2||yol.style.overflowY==='hidden')return;const n=Math.round(KB.p)-Math.sign(y);if(n>=0&&n<yol.children.length){document.activeElement?.blur?.();KB.git(n,1)}},{passive:true})}
