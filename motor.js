/* Altı kartın ortak iskeleti: bölüm değiştirme, kaydırma, klavye, liste, yükleme, ses kilidi. Görünüş ve geçiş her kartın kendi dosyasında. */
'use strict';
const $=(s,k=document)=>k.querySelector(s),$$=(s,k=document)=>[...k.querySelectorAll(s)];
const kis=(v,a=0,b=1)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,yum=(a,b,v)=>{v=kis((v-a)/(b-a));return v*v*(3-2*v)},R=Math.random;
const nf=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g,'.');
const sakin=matchMedia('(prefers-reduced-motion:reduce)').matches;
const dal=(e,s)=>{if(e.textContent!==s)e.textContent=s};
const bekle=ms=>new Promise(o=>setTimeout(o,ms));
const oynat=(ms,f)=>new Promise(o=>{let s=0;const d=t=>{s=s||t;const p=kis((t-s)/ms);f(p);p<1?requestAnimationFrame(d):o()};requestAnimationFrame(d)});
const Rekor={al(k){try{return+localStorage.getItem('pangea2-'+k)||0}catch(e){return 0}},koy(k,v){try{localStorage.setItem('pangea2-'+k,v)}catch(e){}}};
/* ses: ilk dokunuşta açılır */
const Ses={c:null,b:null,
  ac(){try{this.c=this.c||new(window.AudioContext||window.webkitAudioContext)();if(this.c.state!=='running')this.c.resume()}catch(e){}return this.c},
  get var(){return this.c&&this.c.state==='running'},
  gur(){if(!this.b){const n=this.c.sampleRate*2,b=this.c.createBuffer(1,n,this.c.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=R()*2-1;this.b=b}return this.b},
  /* tek vuruş: süzülmüş gürültü */
  vur(f,q,g,s,tip='bandpass',gec=0,f2=0){if(!this.var)return;const c=this.c,t=c.currentTime+gec,b=c.createBufferSource(),k=c.createBiquadFilter(),a=c.createGain();b.buffer=this.gur();b.loop=true;k.type=tip;k.frequency.setValueAtTime(f,t);if(f2)k.frequency.exponentialRampToValueAtTime(f2,t+s);k.Q.value=q;a.gain.setValueAtTime(.0001,t);a.gain.linearRampToValueAtTime(g,t+Math.min(.012,s*.2));a.gain.exponentialRampToValueAtTime(.0001,t+s);b.connect(k).connect(a).connect(c.destination);b.start(t,R()*1.5);b.stop(t+s+.02)},
  ton(f,g,s,tip='sine',gec=0,f2=0){if(!this.var)return;const c=this.c,t=c.currentTime+gec,o=c.createOscillator(),a=c.createGain();o.type=tip;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+s);a.gain.setValueAtTime(.0001,t);a.gain.linearRampToValueAtTime(g,t+Math.min(.02,s*.25));a.gain.exponentialRampToValueAtTime(.0001,t+s);o.connect(a).connect(c.destination);o.start(t);o.stop(t+s+.02)},
  /* sürekli gürültü: {f,g} ayarlanır */
  akis(f,q,tip='bandpass'){if(!this.var)return null;const c=this.c,b=c.createBufferSource(),k=c.createBiquadFilter(),a=c.createGain();b.buffer=this.gur();b.loop=true;k.type=tip;k.frequency.value=f;k.Q.value=q;a.gain.value=0;b.connect(k).connect(a).connect(c.destination);b.start();return{k,a,koy(g,f,h=.08){const t=c.currentTime;a.gain.setTargetAtTime(g,t,h);if(f)k.frequency.setTargetAtTime(f,t,h)},kes(){a.gain.setTargetAtTime(0,c.currentTime,.1);setTimeout(()=>b.stop(),700)}}},
  dosya:{},async cal(u,g=1,hiz=1){if(!this.var)return null;const c=this.c;try{let b=this.dosya[u];if(!b)b=this.dosya[u]=await c.decodeAudioData(await(await fetch(u)).arrayBuffer());const s=c.createBufferSource(),a=c.createGain();s.buffer=b;s.playbackRate.value=hiz;a.gain.value=g;s.connect(a).connect(c.destination);s.start();return{s,a}}catch(e){return null}}};
['pointerup','touchend','click','keydown'].forEach(n=>addEventListener(n,()=>Ses.ac(),{passive:true}));

class Motor{
  constructor(o){
    Object.assign(this,o);const K=this.K=$('#k');this.se=$$('.s');this.N=this.se.length;this.ku=0;this.mes=1;this.sira=null;this.sn=this.se.map(s=>o.sn[s.id]||{});
    this.boy();new ResizeObserver(()=>{this.boy();this.boyut?.();this.sn[this.ku].boyut?.()}).observe(K);
    this.L=$('#liste');this.se.forEach((s,i)=>{const b=document.createElement('button');b.textContent=s.dataset.ad;b.onclick=()=>{this.liste(0);this.git(i)};this.L.append(b);s.inert=true});
    this.L.inert=true;
    $('#ileri').onclick=()=>this.git(this.ku+1);$('#geri').onclick=()=>this.git(this.ku-1);$('#menu').onclick=()=>this.liste(!this.acik);
    $('#kapat').onclick=()=>this.acik?this.liste(0):this.kapat();
    const gb=this.gb=document.createElement('button');gb.id='gecd';gb.textContent='Geç';gb.hidden=true;gb.onclick=()=>{const s=this.sn[this.ku];gb.hidden=true;s.gec?s.gec(this):this.git(this.ku+1)};K.append(gb);
    addEventListener('keydown',e=>{const s=this.sn[this.ku];if(e.key==='Escape'){Afis.acik?Afis.kapa():this.acik?this.liste(0):this.kapat();return}if(Afis.acik||e.target.closest?.('input,textarea'))return;if(s.tus?.(e)){e.preventDefault();return}
      if(e.key===' '&&e.target.closest?.('button,a,[role]'))return;
      if(['ArrowDown','ArrowRight','PageDown',' '].includes(e.key)){e.preventDefault();this.git(this.ku+1)}else if(['ArrowUp','ArrowLeft','PageUp'].includes(e.key)){e.preventDefault();this.git(this.ku-1)}});
    /* kaydırma: yalnız düz yukarı (sonraki) ve düz aşağı (önceki). Yana ve çapraz sürükleme hiçbir sayfayı geçirmez.
       Oyun alanı: data-tut="dik" kendi yukarı-aşağı hareketi olan oyun, sayfa hiç geçmez · data-tut="yan" yana ya da dokunarak oynanan oyun, düz kaydırma geçirir
       · data-tut (boş) parmağın her yöne gezdiği oyun, yalnız hızlı ve düz bir kaydırma geçirir */
    let p=null,yut=0;
    const gec=n=>{yut=performance.now()+300;const a=document.activeElement;if(a?.matches?.('input,textarea'))a.blur();setTimeout(()=>this.git(this.ku+n),0)};
    const kayan=h=>{for(;h&&h!==K;h=h.parentElement)if(h.matches?.('.kay')||/auto|scroll/.test(getComputedStyle(h).overflowY))return h;return null};
    K.addEventListener('pointerdown',e=>{if(!e.isPrimary){p=null;return}const h=e.target,q=c=>h.closest?.(c);p=null;if(q('#liste,#afis,.teker,input[type=range],select'))return;
      const o=q('[data-tut]')?.dataset.tut;if(o==='dik')return;const k=kayan(h);if(k&&(e.pointerType==='touch'||k.scrollHeight>k.clientHeight+2))return;
      p={x:e.clientX,y:e.clientY,t:e.timeStamp,X:0,Y:0,s:this.ku,k:o===''?[90,2.6,340]:o==='yan'?[50,2,700]:q('button,a')?[50,2,800]:[50,2,2500]}},true);
    addEventListener('pointermove',e=>{if(p&&e.isPrimary){p.X=Math.max(p.X,Math.abs(e.clientX-p.x));p.Y=Math.max(p.Y,Math.abs(e.clientY-p.y))}},true);
    addEventListener('pointerup',e=>{const q=p;if(!q||!e.isPrimary)return;p=null;const x=Math.abs(e.clientX-q.x),y=e.clientY-q.y,d=Math.abs(y),[uz,or,sr]=q.k;
      if(d<uz||d<Math.max(x,q.X)*or||d<q.Y*.8||e.timeStamp-q.t>sr||q.s!==this.ku)return;gec(y<0?1:-1)},true);
    addEventListener('pointercancel',()=>p=null,true);
    K.addEventListener('click',e=>{if(performance.now()<yut&&e.detail){e.stopPropagation();e.preventDefault()}},true);
    /* yazı sayfası (.kay): dokunuşu tarayıcı üstlenir, bu yüzden burada ayrı ölçülür. Uzun yazıda sonuna gelince bir kez daha yukarı kaydırmak sonraki sayfayı açar */
    let y0=null;K.addEventListener('touchstart',e=>{y0=null;const k=e.touches.length===1&&!e.target.closest?.('#liste,#afis,[data-tut],input[type=range],textarea')&&kayan(e.target);if(k)y0=[k,e.touches[0].clientX,e.touches[0].clientY,k.scrollTop<=2,k.scrollTop+k.clientHeight>=k.scrollHeight-2]},{passive:true,capture:true});
    addEventListener('touchend',e=>{const q=y0;y0=null;if(!q)return;const u=e.changedTouches[0],x=Math.abs(u.clientX-q[1]),y=u.clientY-q[2];if(Math.abs(y)<50||Math.abs(y)<x*2)return;if(y<0?q[4]:q[3])gec(y<0?1:-1)},{passive:true,capture:true});
    addEventListener('wheel',e=>{if(e.target.closest?.('.kay'))return;if(Math.abs(e.deltaY)<18||performance.now()-(this.tk||0)<900)return;this.tk=performance.now();this.git(this.ku+(e.deltaY>0?1:-1))},{passive:true});
    let s=0;this.t=0;const d=t=>{const dt=Math.min(.05,(t-s)/1000||0);s=t;this.t+=dt;this.zm+=dt;if(!document.hidden)try{this.her?.(this.t,dt);this.sn[this.ku].her?.(this.zm,dt)}catch(h){if(!this.mes&&!this.ht){this.ht=1;console.error(h)}}requestAnimationFrame(d)};
    const h=+(location.hash.match(/^#s(\d+)/)||[])[1]||0;this.ku=kis(h,0,this.N-1);this.zm=0;
    Promise.all([this.yukle(this.ku),Promise.race([document.fonts.ready,bekle(1500)]),this.on?.()]).then(()=>{this.degis(this.ku,1);this.mes=0;K.classList.add('hazir');this.sn[this.ku].bas?.(this)});
    requestAnimationFrame(d);
  }
  boy(){const r=this.K.getBoundingClientRect();this.W=r.width;this.H=r.height;this.K.classList.toggle('kisa',r.height/r.width<1.82);this.K.classList.toggle('uzun',r.height/r.width>2.05)}
  img(i){return i.dataset.src?new Promise(o=>{i.onload=i.onerror=()=>i.decode?.().then(o,o)??o();i.src=i.dataset.src;delete i.dataset.src}):i.complete?0:new Promise(o=>{i.addEventListener('load',o);i.addEventListener('error',o)})}
  yukle(n){const s=this.se[n];return s?Promise.race([Promise.all([...$$('img',s).map(i=>this.img(i)),this.sn[n].yukle?.()]),bekle(4000)]):0}
  degis(n,ilk){const e=this.ku;if(!ilk){this.se[e].classList.remove('acik');this.se[e].inert=true;this.sn[e].cik?.(this)}this.ku=n;this.zm=0;const s=this.se[n];s.classList.add('acik');s.inert=false;this.K.dataset.s=s.id;$('#geri').disabled=!n;$('#ileri').disabled=n===this.N-1;$$('button',this.L).forEach((b,i)=>b.setAttribute('aria-current',i===n));
    this.gb.hidden=!this.sn[n].oyun;this.sn[n].gir?.(this);this.gir?.(n);setTimeout(()=>this.yukle(n+1),350);setTimeout(()=>this.yukle(n-1),900)}
  async git(n){if(n<0||n>=this.N||n===this.ku&&!this.mes)return;if(this.mes){this.sira=n;return}this.mes=1;const e=this.ku,yon=n>e?1:-1;await this.yukle(n);this.sn[e].dur?.(this);
    if(sakin||!this.gec){this.degis(n)}else{let y=0;const g=()=>{if(!y){y=1;this.degis(n)}};try{await this.gec(e,n,yon,g)}catch(h){console.error(h);const c=$('#gecis');if(c)c.style.display='none'}g()}
    this.mes=0;this.sn[n].bas?.(this);if(this.sira!==null&&this.sira!==this.ku){const s=this.sira;this.sira=null;this.git(s)}else this.sira=null}
  liste(a){this.acik=!!a;this.L.inert=!a;this.K.classList.toggle('liste',!!a);$('#menu').setAttribute('aria-expanded',!!a);if(a)$$('button',this.L)[this.ku].focus({preventScroll:true})}
  kapat(){if(parent!==window)parent.postMessage('kart-kapat','*');else location.href='index.html'}
  /* bölümün ana fotoğrafı ve ekrandaki yeri (object-fit:cover) */
  foto(n){const i=$('img.f',this.se[n]);if(!i||!i.naturalWidth)return null;const o=getComputedStyle(i).objectPosition.split(' ').map(v=>parseFloat(v)/100),w=i.naturalWidth,h=i.naturalHeight,k=Math.max(this.W/w,this.H/h);return{i,w:w*k,h:h*k,x:(this.W-w*k)*(o[0]||0),y:(this.H-h*k)*(isNaN(o[1])?.5:o[1])}}
}
/* doğum günü: bir kez sorulur, telefonda kalır */
const Dogum={al(){try{const v=localStorage.getItem('pangea-dogum');if(/^\d{4}-\d\d-\d\d$/.test(v||''))return v.split('-').map(Number)}catch(e){}return null},koy(a){try{localStorage.setItem('pangea-dogum',a[0]+'-'+String(a[1]).padStart(2,'0')+'-'+String(a[2]).padStart(2,'0'))}catch(e){}}};
const AYLAR=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
/* üç sütunlu tarih tekeri. e: boş kutu. Döner: {al()} */
function tarihTeker(e,ilk){const simdi=new Date,Y=simdi.getFullYear(),d=ilk||Dogum.al()||[Y-30,6,15],L=[Array.from({length:31},(_,i)=>i+1),AYLAR,Array.from({length:Y-1919},(_,i)=>1920+i)],s=[d[2]-1,d[1]-1,d[0]-1920],H=46;e.className='teker';e.dataset.tut='dik';e.innerHTML='<i></i>'+['Gün','Ay','Yıl'].map((a,k)=>`<div class="kay" tabindex="0" role="spinbutton" aria-label="${a}">${L[k].map(v=>`<b>${v}</b>`).join('')}</div>`).join('');const S=$$('div',e);
  const oku=c=>kis(Math.round(c.scrollTop/H),0,c.children.length-1),bak=c=>{const n=oku(c);if(c._n===n)return;if(c._n!==undefined)Ses.vur(2600,6,.05,.03);c.children[c._n]?.classList.remove('a');c.children[n].classList.add('a');c._n=n;c.setAttribute('aria-valuetext',c.children[n].textContent)};
  S.forEach((c,k)=>{c.addEventListener('scroll',()=>bak(c),{passive:true});c.onkeydown=v=>{const y={ArrowUp:-1,ArrowDown:1}[v.key];if(y){v.preventDefault();v.stopPropagation();c.scrollTop=(oku(c)+y)*H}};[...c.children].forEach((b,i)=>b.onclick=()=>c.scrollTo({top:i*H,behavior:'smooth'}))});
  return{yer(){S.forEach((c,k)=>{c.scrollTop=(c._n??s[k])*H;bak(c)})},al(){const[g,a,y]=S.map(oku),Yi=1920+y,A=a+1,G=Math.min(g+1,new Date(Date.UTC(Yi,A,0)).getUTCDate()),t=[Yi,A,G];if(Date.UTC(Yi,a,G)>Date.now())return null;Dogum.koy(t);return t}}}
/* kişisel afiş: çizer, gösterir, kaydettirir. Kaydetme olmazsa resme basılı tutmak yeter. */
const Afis={async ac(ciz,ad='pangea'){const k=$('#k');let o=$('#afis');if(!o){o=document.createElement('div');o.id='afis';o.innerHTML='<img alt="Kişisel afişin"><p role="status"></p><div><button class="kyd">Kaydet</button><button class="kpt">Kapat</button></div>';k.append(o);$('.kpt',o).onclick=()=>this.kapa()}
  const c=document.createElement('canvas');c.width=1080;c.height=1920;const x=c.getContext('2d');await ciz(x,1080,1920);const b=await new Promise(r=>c.toBlob(r,'image/jpeg',.92)),u=URL.createObjectURL(b);if(this.u)URL.revokeObjectURL(this.u);this.u=u;$('img',o).src=u;const f=new File([b],ad+'.jpg',{type:'image/jpeg'}),p=$('p',o);dal(p,'Kaydet çalışmazsa resme basılı tut.');
  $('.kyd',o).onclick=async()=>{try{if(navigator.canShare?.({files:[f]})){await navigator.share({files:[f]});return}}catch(e){if(e.name==='AbortError')return}
    try{let C=window.claude;try{C=C||parent.claude}catch(_){}const d=C&&await Promise.race([C.use('downloads'),bekle(2500)]);if(d){await d.save({filename:ad+'.jpg',data:b});dal(p,'Kaydedildi.');return}}catch(e){}
    if(!/iP(hone|ad|od)/.test(navigator.userAgent)&&parent===window){const a=document.createElement('a');a.href=u;a.download=ad+'.jpg';a.click();return}dal(p,'Resme basılı tut, sonra kaydet.')};
  this.acik=1;o.classList.add('var');$('.kyd',o).focus({preventScroll:true})},
  kapa(){this.acik=0;$('#afis')?.classList.remove('var')},
  /* satırlara böl */
  satir(x,m,w){const L=[];let s='';for(const k of m.split(' ')){const t=s?s+' '+k:k;if(x.measureText(t).width>w&&s){L.push(s);s=k}else s=t}if(s)L.push(s);return L}};
/* WebGL kısa yolları */
const GL={
  ac(c,o={}){return c.getContext('webgl2',Object.assign({alpha:true,premultipliedAlpha:true,antialias:false,powerPreference:'high-performance'},o))},
  prog(g,v,f){const p=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,v],[g.FRAGMENT_SHADER,f]]){const h=g.createShader(t);g.shaderSource(h,'#version 300 es\nprecision highp float;precision highp int;\n'+s);g.compileShader(h);if(!g.getShaderParameter(h,g.COMPILE_STATUS)&&!g.isContextLost())console.error(g.getShaderInfoLog(h));g.attachShader(p,h)}g.linkProgram(p);const u={};const n=g.getProgramParameter(p,g.ACTIVE_UNIFORMS)||0;for(let i=0;i<n;i++){const a=g.getActiveUniform(p,i).name.replace('[0]','');u[a]=g.getUniformLocation(p,a)}return{p,u}},
  doku(g,i,o={}){const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,false);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!!o.alfa);if(i)g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,i);const w=o.tekrar?g.REPEAT:g.CLAMP_TO_EDGE;g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,w);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,w);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);if(o.mip){g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);const e=g.getExtension('EXT_texture_filter_anisotropic');if(e)g.texParameterf(g.TEXTURE_2D,e.TEXTURE_MAX_ANISOTROPY_EXT,4)}else g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);return t},
  tam:'out vec2 v;void main(){v=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(v*2.-1.,0.,1.);}',
  yuk(u){return new Promise((o,x)=>{const i=new Image;i.onload=()=>i.decode?i.decode().then(()=>o(i),()=>o(i)):o(i);i.onerror=()=>x(new Error(u));i.src=u})}
};
/* sahnenin resmi: zemin, fotoğraflar, tuvaller ve yazılar bir tuvale (geçişler için) */
Motor.prototype.resim=function(n,o=1,once){
  const c=document.createElement('canvas');c.width=Math.round(this.W*o);c.height=Math.round(this.H*o);const x=c.getContext('2d');x.scale(o,o);const k=this.K.getBoundingClientRect(),S=this.se[n];
  const zemin=e=>{const b=getComputedStyle(e).backgroundColor;return b&&!/^rgba\(.*, 0\)$|transparent/.test(b)?b:null};x.fillStyle=zemin(S)||zemin(this.K)||'#000';x.fillRect(0,0,this.W,this.H);if(once)once(x);
  const yer=e=>{const r=e.getBoundingClientRect();return[r.left-k.left,r.top-k.top,r.width,r.height]};
  /* yazı panelinin kenar süsü ::before / ::after ile çiziliyor: geçiş resmine de aynısı */
  const say=(t,L)=>{let v=0;t.replace(/calc|[()]/g,'').replace(/\s*([+-])\s+(?=[\d.])/g,' $1').trim().split(/\s+/).forEach(k=>v+=/%/.test(k)?parseFloat(k)/100*L:parseFloat(k)||0);return v};
  const sus=(e,a,b,w,h)=>{for(const ps of['::after','::before']){const s=getComputedStyle(e,ps);if(s.content==='none'||s.content==='normal')continue;const H=parseFloat(s.height)||0,ty=/^matrix/.test(s.transform)?+s.transform.split(',')[5].replace(')','')||0:0,ters=/^matrix\(1, 0, 0, -1/.test(s.transform),bg=s.backgroundImage;
    const re=s.backgroundColor,cs=getComputedStyle(e),c1=cs.getPropertyValue('--c1').trim();
    x.save();x.translate(a,b+(parseFloat(s.top)||0)+ty);if(ters){x.translate(0,H);x.scale(1,-1)}
    if(/^linear/.test(bg)){const d=x.createLinearGradient(0,0,w,0);[['#b87a1c',0],['#ffe9a6',.28],['#d79a2f',.48],['#fff3c4',.7],['#c08424',1]].forEach(q=>d.addColorStop(q[1],q[0]));x.fillStyle=d}else x.fillStyle=re;
    const cp=s.clipPath,mk=decodeURIComponent((s.maskImage||s.webkitMaskImage||'').replace(/%(?![0-9A-F]{2})/gi,'%25')),yl=mk.match(/path d=['"]([^'"]+)/);
    if(/^polygon/.test(cp)){x.beginPath();cp.slice(8,-1).replace(/^(evenodd|nonzero),\s*/,'').split(/,\s*/).forEach((k,i)=>{const m=k.match(/^(calc\([^)]*\)|\S+)\s+(.+)$/);x[i?'lineTo':'moveTo'](say(m[1],w),say(m[2],H))});x.fill()}
    else if(yl){const P=new Path2D(yl[1]),en=+(mk.match(/svg[^>]* width='(\d+)/)||[])[1],vb=(mk.match(/viewBox='([^']+)/)||[,'0 0 1 1'])[1].split(' ');x.beginPath();x.rect(0,0,w,H);x.clip();if(en)for(let i=0;i<w;i+=en){x.fill(P);x.translate(en,0)}else{x.scale(w/vb[2],H/vb[3]);x.fill(P)}}
    else if(/^radial/.test(bg)){x.fillStyle=(bg.match(/rgba?\([^)]+\)/)||[c1])[0];x.beginPath();x.rect(0,0,w,H);x.clip();for(let i=21;i<w+30;i+=58){x.beginPath();x.arc(i,H,27.5,0,7);x.fill()}}
    else{const r=[s.borderTopLeftRadius,s.borderBottomRightRadius].map(k=>k.split(' ').map(parseFloat));x.beginPath();if(r[0][0]&&r[0][1]){const ry=r[0][1];x.moveTo(0,H);x.lineTo(0,ry);x.ellipse(w,ry,w,ry,0,Math.PI,Math.PI*1.5);x.lineTo(w,H)}else if(r[1][0]&&r[1][1]){const ry=r[1][1];x.moveTo(0,0);x.lineTo(w,0);x.lineTo(w,H-ry);x.ellipse(0,H-ry,w,ry,0,0,Math.PI/2)}else x.rect(0,0,w,H);x.fill()}
    x.restore()}};
  const g=(e)=>{if(e.nodeType===3){const s=e.data;if(!s.trim())return;const cs=getComputedStyle(e.parentElement);x.font=`${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;x.fillStyle=cs.color;if(/, 0\)$/.test(cs.color)||/, 0\)$/.test(cs.webkitTextFillColor||'')){const q=e.parentElement.closest('h1,h2,h3,b')||e.parentElement,u=yer(q),d=x.createLinearGradient(u[0],0,u[0]+u[2],0);[['#b87a1c',0],['#ffe9a6',.28],['#d79a2f',.48],['#fff3c4',.7],['#c08424',1]].forEach(k=>d.addColorStop(k[1],k[0]));x.fillStyle=d}try{x.letterSpacing=cs.letterSpacing==='normal'?'0px':cs.letterSpacing}catch(_){}const m=x.measureText('Hg'),A=m.fontBoundingBoxAscent,D=m.fontBoundingBoxDescent;const re=/\S+/g;let w;const R2=document.createRange();while(w=re.exec(s)){R2.setStart(e,w.index);R2.setEnd(e,w.index+w[0].length);const r=R2.getClientRects()[0];if(!r)continue;const t=cs.textTransform==='uppercase'?w[0].toLocaleUpperCase('tr'):w[0];x.fillText(t,r.left-k.left,r.top-k.top+(r.height-A-D)/2+A)}return}
    if(e.nodeType!==1)return;const cs=getComputedStyle(e);if(cs.display==='none'||+cs.opacity<.05||/resimsiz|giz|gz/.test(e.className.baseVal??e.className))return;const[a,b,w,h]=yer(e);if(b>this.H||b+h<0||!w)return;
    if(e.tagName==='IMG'){if(!e.naturalWidth)return;const iw=e.naturalWidth,ih=e.naturalHeight,p=cs.objectPosition.split(' ').map(v=>parseFloat(v)/100),q=cs.objectFit==='contain'?Math.min(w/iw,h/ih):Math.max(w/iw,h/ih);x.save();x.beginPath();x.rect(a,b,w,h);x.clip();x.drawImage(e,a+(w-iw*q)*p[0],b+(h-ih*q)*p[1],iw*q,ih*q);x.restore();return}
    if(e.tagName==='CANVAS'){if(e.width)x.drawImage(e,a,b,w,h);return}
    if(e.tagName==='svg')return;
    const z=e!==S&&zemin(e);if(z&&e._path){x.save();x.translate(a,b);x.fillStyle=z;x.fill(new Path2D(e._path),'evenodd');x.restore()}else if(z){x.fillStyle=z;const cp=e._yol;if(cp){x.beginPath();cp.forEach(([u,v],i)=>x[i?'lineTo':'moveTo'](a+u*w,b+v));x.fill();if(e._ic){x.fillStyle=e._icR;x.beginPath();e._ic.forEach(([u,v],i)=>x[i?'lineTo':'moveTo'](a+u*w,b+v));x.fill()}}else x.fillRect(a,b,w,h)}
    if(e.classList.contains('pn'))sus(e,a,b,w,h);
    for(const q of e.childNodes)g(q)};
  try{for(const q of S.childNodes)g(q)}catch(e){}
  return c};
