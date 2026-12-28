/* Yeni kartların kurucusu: sayfalar veriden yazılır, görünüş her kartın kendi css dosyasında.
   foto sayfası {f,alt,h,p,yer:'alt'|'ust',c,y,op,ek,ic}; özel sayfa {html}; {sss}, {zaman}, {akr}, {son} */
'use strict';
const Kur=(ad,simge,L,K)=>{const k=document.getElementById('k'),A=ad+'/',S=L.map(([id,b,o],i)=>{const st=[o.c&&'--c:'+o.c,o.y&&'--y:'+o.y,o.op&&'--op:'+o.op,o.st].filter(Boolean).join(';'),src=i?'data-src':'src',bas=(o.h===undefined?b:o.h),h=bas?`<h2>${bas}</h2>`:'';let ic='',sn='';
    if(o.html!==undefined)ic=o.html;
    else if(o.sss){sn='sss-s';ic=`${h}<div class="kay sss">${o.sss.map(([q,a])=>`<button aria-expanded="false">${q}</button><div><p>${a}</p></div>`).join('')}</div>`}
    else if(o.zaman){sn='zam-s';ic=`<div class="kay">${h}<ol class="zam">${o.zaman.map(([y,m])=>`<li><b>${y}</b><span>${m}</span></li>`).join('')}</ol></div>`}
    else if(o.akr){sn='akr-s';ic=`<div class="kay">${h}${o.on||''}${o.akr.map(([f,t,m,p])=>`<article>${f?`<img data-src="${A+f}${window.GU||'.avif'}" alt="" style="object-position:${p||'50% 50%'}">`:''}<div><h3>${t}</h3><p>${m}</p></div></article>`).join('')}</div>`}
    else{sn='foto '+(o.yer||'alt');ic=`<img class="f" ${src}="${A+o.f}${window.GU||'.avif'}" alt="${o.alt||''}"><div class="pn">${h}${o.p?`<p>${o.p}</p>`:''}${o.ic||''}${o.son?'<button class="i" id="kay">Kaynaklar ve fotoğraflar</button>':''}</div>`}
    return`<section class="s ${sn} ${o.ek||''}" id="${id}" data-ad="${b}" style="${st}">${ic}</section>`}).join('');
  const d=(id,e,p)=>`<button id="${id}" aria-label="${e}"><svg viewBox="0 0 24 24"><path d="${p}"/></svg></button>`;
  k.innerHTML=S+d('kapat','Kapat','M6 6l12 12M18 6L6 18')+d('menu','Sayfalar',simge)+d('geri','Önceki','M15 5l-7 7 7 7')+d('ileri','Sonraki','M9 5l7 7-7 7')+`<nav id="liste" aria-label="Sayfalar"></nav><div id="kaynak" class="kay" inert><h3>Kaynaklar</h3><ul>${K.k.map(x=>`<li>${x}</li>`).join('')}</ul>${K.n?`<p>${K.n}</p>`:''}<h3>Fotoğraflar</h3><ul>${K.f.map(x=>`<li>${x}</li>`).join('')}</ul>${K.fn?`<p>${K.fn}</p>`:''}</div><canvas id="gecis" class="resimsiz" aria-hidden="true"></canvas>`;
  document.getElementById('menu').setAttribute('aria-expanded',false);
  k.querySelectorAll('.sss button').forEach(b=>b.onclick=()=>{const a=b.getAttribute('aria-expanded')==='true';k.querySelectorAll('.sss button').forEach(q=>{q.setAttribute('aria-expanded',false);q.nextElementSibling.classList.remove('a')});if(!a){b.setAttribute('aria-expanded',true);b.nextElementSibling.classList.add('a');setTimeout(()=>b.nextElementSibling.scrollIntoView({block:'nearest',behavior:'smooth'}),330)}})};
/* her kartın on() içinde: kaynak panelini bağlar */
const kaynakBagla=m=>{const ac=a=>{m.K.classList.toggle('kay-acik',a);$('#kaynak').inert=!a};$('#kay').onclick=()=>ac(1);const k0=$('#kapat').onclick;$('#kapat').onclick=()=>m.K.classList.contains('kay-acik')?ac(0):k0()};
/* pano yükseklikleri: fotoğraf panonun kapladığı yeri bilir */
const panoOlc=()=>$$('.pn').forEach(p=>p.parentElement.style.setProperty('--ph',p.offsetHeight+'px'));
/* tuvali ekrana göre boyutla */
const tuval=(c,m,e=2)=>{const o=Math.min(devicePixelRatio||1,e);c.width=Math.round(m.W*o);c.height=Math.round(m.H*o);return o};
/* yazı tipi geç gelirse pano yüksekliğini yeniden ölç */
document.fonts?.addEventListener?.('loadingdone',()=>panoOlc());
