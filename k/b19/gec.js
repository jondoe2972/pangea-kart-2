/* Oyun sürerken sayfa kilitlenir; bu düğme her zaman çıkış verir.
   Kart KB.gec() tanımlarsa düğme önce sahneyi sonuna getirir (true döner), yoksa sonraki sayfaya geçer. */
{const b=document.createElement('button');b.id='atla';b.type='button';b.hidden=true;b.innerHTML='Geç<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l8 7-8 7M13 5l8 7-8 7"/></svg>';
const s=document.createElement('style');s.textContent='#atla{position:absolute;right:12px;top:calc(max(20px,3.4cqh) + 52px);z-index:7;display:flex;align-items:center;gap:7px;min-height:44px;padding:0 15px 0 18px;border:0;border-radius:99px;background:#000000a6;color:#fff;font-weight:700;font-size:16px;line-height:1;cursor:pointer}#atla[hidden]{display:none}#atla svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}#atla:focus-visible{outline:3px solid #fff}';
document.head.append(s);(document.querySelector('#kapat')?.parentNode||document.body).append(b);
const bak=()=>{b.hidden=yol.style.overflowY!=='hidden'||!!KB.gecYok};
new MutationObserver(bak).observe(yol,{attributes:true,attributeFilter:['style']});bak();
b.onclick=e=>{e.stopPropagation();if(KB.gec?.())return;yol.style.overflowY='';b.hidden=true;KB.git(Math.round(KB.p)+1,1)}}
/* yön kilidi: kilit.js */
{const k=document.createElement('script');k.src='kilit.js';document.body.append(k)}
