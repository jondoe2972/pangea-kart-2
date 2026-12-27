(()=>{
const $=(s,k=document)=>k.querySelector(s),$$=(s,k=document)=>[...k.querySelectorAll(s)];
const K=$('#k'),Y=$('#yol'),CV=$('#cv'),C=CV.getContext('2d');
const sakin=matchMedia('(prefers-reduced-motion:reduce)').matches;
const kis=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),lerp=(a,b,t)=>a+(b-a)*t,yum=(a,b,v)=>{v=kis((v-a)/(b-a));return v*v*(3-2*v)},R=Math.random,TAU=Math.PI*2;
let W=0,H=0,D=1,p=0,hiz=0,son=0,t=0;

/* ---------- derinlik: kartta nerede kaç metre ---------- */
const YER=[0,1.3,2.55,3.85,5.1,6.25,7.45,9.55,10.8,11.9];                         // sahnelerin başı (ekran boyu)
const DER=[[.83,0],[1.7,5],[2.95,8],[4.3,15],[5.6,25],[6.7,45],[7.85,80],[7.96,80],[8.6,110],[10.05,616],[99,616]];
function metre(c){if(c<=.83)return 0;let i=0;while(DER[i+1][0]<c)i++;const a=DER[i],b=DER[i+1];return lerp(a[1],b[1],(c-a[0])/(b[0]-a[0]))}
function yeri(m){let i=0;while(i<DER.length-2&&DER[i+1][1]<m)i++;const a=DER[i],b=DER[i+1];return lerp(a[0],b[0],(m-a[1])/(b[1]-a[1]||1))}

/* ---------- ölçü ---------- */
const kap={};
function tuval(c,w,h){const d=Math.min(devicePixelRatio||1,2);c.width=Math.round(w*d);c.height=Math.round(h*d);const g=c.getContext('2d');g.setTransform(d,0,0,d,0,0);return g}
function olc(){
  W=K.clientWidth;H=K.clientHeight;D=Math.min(devicePixelRatio||1,2);CV.width=W*D;CV.height=H*D;
  const w=Math.max(W,(.83*H+26)/(2200/1180)),s=w/1180,ust=Math.min(0,.83*H-.07*H-1721*s),k=$('#kapak');
  k.style.cssText=`width:${w}px;margin-left:${-w/2}px;top:${ust}px`;$('#k-kes').style.height=1721*s+'px';$('#k-bal').style.top=811*s+'px';$('#k-kop').style.top=1616*s+'px';
  Object.assign(kap,{s,ust,x:(W-w)/2,cizgi:ust+1721*s});
  agOlc();yagOlc();fenOlc();soOlc();kureOlc();boyCiz();
}

/* ---------- resimler sırası gelince ---------- */
function yukle(k){if(!k||k.hazir)return;k.hazir=1;$$('img[data-s]',k).forEach(m=>{m.src=m.dataset.s});if(k.id=='s8')soyKur()}
const BOL=$$('#yol section');
let eski=-9;function sira(){const i=Math.round(p*2);if(i===eski)return;eski=i;BOL.forEach((b,n)=>{if(Math.abs(YER[n]-p)<2.6)yukle(b)})}

/* ---------- ses ---------- */
const SES={};
function ses(id){return SES[id]||(SES[id]=Object.assign(new Audio(`balina/${id}.mp3`),{preload:'auto'}))}
function cal(id,bas=0){for(const k in SES)if(k!==id)SES[k].pause();const a=ses(id);try{a.currentTime=bas}catch(e){}const q=a.play();q&&q.catch(()=>{});return a}
function sus(){for(const k in SES)SES[k].pause()}

/* ---------- su: baloncuk, damla, halka, kar ---------- */
const KB=[],DM=[],HL=[],KAR=[];
const BB=document.createElement('canvas');BB.width=BB.height=64;{const g=BB.getContext('2d'),r=g.createRadialGradient(24,22,2,32,32,30);r.addColorStop(0,'#ffffffcc');r.addColorStop(.16,'#ffffff30');r.addColorStop(.7,'#dff4ff1c');r.addColorStop(.93,'#ffffff9c');r.addColorStop(1,'#ffffff00');g.fillStyle=r;g.beginPath();g.arc(32,32,31,0,TAU);g.fill()}
for(let i=0;i<60;i++)KAR.push({x:R(),y:R(),z:.35+R()*.65,f:R()*TAU});
function baloncuk(x,y,n,yay=30,guc=1){if(sakin)n=Math.min(n,6);for(let i=0;i<n&&KB.length<240;i++)KB.push({x:x+(R()-.5)*yay,y:y+(R()-.5)*yay*.7,r:(1.5+R()*R()*13)*guc,f:R()*TAU,g:R()*.5,v:50+R()*90})}
function sicrat(x,y,n,yay,guc=1,dip=y+p*H+8){if(sakin)return;for(let i=0;i<n&&DM.length<260;i++){const a=-Math.PI/2+(R()-.5)*1.5,v=(120+R()*420)*guc;DM.push({x:x+(R()-.5)*yay,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:.8+R()*R()*4.2,dip})}}
function halka(x,y,son_,v,kal=2,renk='255,255,255'){HL.push({x,y,r:4,son:son_,v,kal,renk})}
let firla=0;
function suCiz(dt,dy){
  C.setTransform(D,0,0,D,0,0);C.clearRect(0,0,W,H);
  const cizgi=(.83-p)*H,ic=kis(1-cizgi/H);                                          // ekranın ne kadarı su altında
  if(!ustte&&ic>.02){
    const ka=.5*yum(.05,.6,ic)*(p>8?.6:1);C.fillStyle='#e8f6ff';
    for(const k of KAR){k.y=((k.y-dy/H*k.z*.55+dt*.006*k.z)%1+1)%1;const y=k.y*H;if(y<cizgi+8)continue;C.globalAlpha=ka*k.z*(.6+.4*Math.sin(t*.8+k.f));const r=1.5*k.z;if(firla){C.fillRect(k.x*W,y,1.4,60*k.z)}else{C.beginPath();C.arc(k.x*W+Math.sin(t*.3+k.f)*8,y,r,0,TAU);C.fill()}}
    // sağ kenar cetveli
    C.fillStyle='#fff';const ust=metre(p),alt=metre(p+1);
    const adim=alt<=34?1:alt<=112?5:20;for(let m=Math.max(0,Math.ceil(ust/adim)*adim);m<=Math.min(616,alt);m+=adim){const y=(yeri(m)-p)*H;if(y<70||y>H)continue;const b=m%(adim*5)==0;C.globalAlpha=b?.8:.42;C.fillRect(W-(b?15:8),y-.5,b?15:8,1.2)}
  }
  C.globalAlpha=1;
  for(let i=HL.length;i--;){const h=HL[i];h.r+=h.v*dt;h.y-=dy;const o=1-h.r/h.son;if(o<=0){HL.splice(i,1);continue}C.globalAlpha=o*.85;C.strokeStyle=`rgb(${h.renk})`;C.lineWidth=h.kal*(.4+o);C.beginPath();C.arc(h.x,h.y,h.r,0,TAU);C.stroke()}
  for(let i=KB.length;i--;){const b=KB[i];if(b.g>0){b.g-=dt;b.y-=dy;continue}b.y-=b.v*dt*(.6+b.r*.045)+dy;b.x+=Math.sin(t*5+b.f)*.7;b.r+=dt*.7;if(b.y<Math.max(-30,ustte?-30:cizgi)||b.y>H*2.2){KB.splice(i,1);continue}if(b.y<H+30){C.globalAlpha=.9;C.drawImage(BB,b.x-b.r,b.y-b.r,b.r*2,b.r*2)}}
  C.fillStyle='#fff';for(let i=DM.length;i--;){const d=DM[i];d.vy+=980*dt;d.x+=d.vx*dt;d.y+=d.vy*dt-dy;if(d.y>H+20||d.vy>0&&d.y+p*H>d.dip){DM.splice(i,1);continue}C.globalAlpha=.9;C.beginPath();C.arc(d.x,d.y,d.r,0,TAU);C.fill()}
  C.globalAlpha=1;if(gemiT)gemiCiz(dt);
}

/* ---------- 0: kapakta sıçrayış ---------- */
let kalk=sakin?1:0,batE=1.2,sicr=0;
function kapakCiz(dt){
  if(p>.95&&!firla)return;const tam=$('#k-tam'),bal=$('#k-bal');
  if(kalk<1){kalk=Math.min(1,kalk+dt/1.35);sicr+=dt;if(sicr>.03&&kalk<.62){sicr=0;sicrat(kap.x+330*kap.s,kap.cizgi-p*H,5,360*kap.s,.8)}}
  const b=Math.max(1.12*Math.pow(1-kalk,2.6),yum(.03,.52,p)*1.15),tamam=kalk>=1&&p<.012;
  tam.style.opacity=tamam?1:0;tam.style.transitionDuration=tamam?'.5s':'.08s';
  bal.style.transform=`translate3d(${(-760*b*kap.s*.55).toFixed(1)}px,${(760*b*kap.s).toFixed(1)}px,0)`;
  if(p>.05&&p<.5&&hiz>.05){sicr+=dt;if(sicr>.05){sicr=0;sicrat(kap.x+330*kap.s,kap.cizgi-p*H,4,420*kap.s,.62)}}
  batE=b;
}

/* ---------- 1: nefes ---------- */
const nef={bas:0,say:0,sig:0},NS=$('#nsay'),HK=$('#halka');
function nBas(e){if(nef.bas)return;e.preventDefault&&e.preventDefault();nef.bas=t||.001;nef.say=0;$('#tut').classList.add('bas');$('#nefes').classList.add('dal');NS.className='sayi';HK.style.opacity=1;$('#nyaz').textContent='O da seninle birlikte tuttu.'}
function nBirak(){if(!nef.bas)return;const s=t-nef.bas;nef.bas=0;$('#tut').classList.remove('bas');$('#nefes').classList.remove('dal');$('#karart').style.opacity=0;
  if(s<1.5){NS.className='';NS.textContent='Basılı tut';HK.style.opacity=0;$('#nyaz').textContent='Parmağını düğmenin üstünde tut, dayanamayınca bırak.';return}
  const n=Math.floor(s),k=Math.max(1,Math.round(2700/n));nef.say=.001;nef.n=n;NS.className='sayi dk';baloncuk(W*.09,H*.17+W*.16,46,60);
  $('#nyaz').textContent=`${n} saniye tuttun. O 45 dakikada çıkar: senin ${k.toLocaleString('tr-TR')} katın.`}
function nefes(dt){
  if(nef.bas){const s=t-nef.bas;NS.textContent=Math.floor(s);HK.style.strokeDasharray=`${(s%60)/60*100} 100`;$('#karart').style.opacity=Math.min(.9,s/22);nef.sig+=dt;if(nef.sig>1.6){nef.sig=0;baloncuk(W*.1,H*.17+W*.18,3,14,.6)}}
  else if(nef.say){nef.say+=dt/2.8;const q=kis(nef.say),e=q*q*(3-2*q),v=lerp(nef.n,2700,e);NS.textContent=`${Math.floor(v/60)}.${String(Math.floor(v%60)).padStart(2,'0')}`;HK.style.strokeDasharray=`${q<1?(e*45*100)%100:100} 100`;if(nef.say>2.1){nef.say=0;NS.className='';NS.textContent='Bir daha'}}
}
{const b=$('#tut');b.addEventListener('pointerdown',e=>{try{b.setPointerCapture(e.pointerId)}catch(_){}nBas(e)});for(const o of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(o,nBirak);b.addEventListener('contextmenu',e=>e.preventDefault());b.addEventListener('touchstart',e=>e.preventDefault(),{passive:false});b.addEventListener('keydown',e=>{if((e.key==' '||e.key=='Enter')&&!e.repeat)nBas(e)});b.addEventListener('keyup',e=>{if(e.key==' '||e.key=='Enter')nBirak()})}

/* ---------- 2: yavru ---------- */
$('#syav').onclick=()=>{cal('fisilti');const y=(YER[2]-p)*H+H*.16+W*.40;for(let i=0;i<3;i++)setTimeout(()=>halka(W*.10,y,46,34,1.6),i*520);$('#yyaz').textContent='Duydun mu? Telefonu kulağına yaklaştır. Yavruyu ancak yanındaki annesi duyar.'};
$('#serk').onclick=()=>{cal('bagir');for(let i=0;i<7;i++)setTimeout(()=>halka(W*.5,H*1.02,H*1.25,H*.62,5,'255,190,160'),i*480);$('#yyaz').textContent='Bu da şarkı söyleyen erkek. Onu 30 kilometre öteden duyarlar. Aynı kaydı bir kısık, bir açık çaldık: aradaki fark gerçek.'};

/* ---------- 3: kabarcık ağı ---------- */
const AC=$('#agc'),TT=$('#tutamak');let AG=null;
const ag={a:-2.3,hedef:null,yon:1,dolu:new Uint8Array(40),n:0,k:[],oto:false,bit:0,sk:1,yol:0},BLK=[];
const balik=new Image;balik.src='balina/balik.webp';const kusB=new Image;kusB.src='balina/kus.webp';
for(let i=0;i<96;i++)BLK.push({a:R()*TAU,r:Math.sqrt(R()),v:.7+R()*.8,f:R()*TAU,b:.75+R()*.5});
function agOlc(){const w=W,h=Math.min(1.04*W,.60*H);AG=tuval(AC,w,h);Object.assign(ag,{w,h,cx:w/2,cy:h/2,R:Math.min(w*.345,h*.355)})}
function agSifir(){ag.dolu.fill(0);ag.n=0;ag.k=[];ag.oto=false;ag.bit=0;ag.sk=1;$('#agyaz').textContent='Balinayı tut, balıkların çevresinde bir tur döndür.';$('#agoto').disabled=false}
function agAci(e){const r=AC.getBoundingClientRect();return Math.atan2(e.clientY-r.top-ag.cy,e.clientX-r.left-ag.cx)}
TT.addEventListener('pointerdown',e=>{if(ag.bit)return;try{TT.setPointerCapture(e.pointerId)}catch(_){}ag.hedef=agAci(e);ag.oto=false;e.preventDefault()});
TT.addEventListener('pointermove',e=>{if(ag.hedef!=null)ag.hedef=agAci(e)});
for(const o of['pointerup','pointercancel'])TT.addEventListener(o,()=>ag.hedef=null);
TT.addEventListener('keydown',e=>{const d=e.key=='ArrowRight'?1:e.key=='ArrowLeft'?-1:0;if(d){e.preventDefault();e.stopPropagation();agGit(d*.22)}});
$('#agoto').onclick=()=>{if(ag.bit)return;ag.oto=true;$('#agoto').disabled=true};
function agGit(d){ag.a+=d;if(Math.abs(d)>.001)ag.yon=Math.sign(d);ag.yol+=Math.abs(d);const n=Math.floor((((ag.a/TAU)%1)+1)%1*40);if(!ag.dolu[n]){ag.dolu[n]=1;ag.n++}
  while(ag.yol>.042){ag.yol-=.042;for(let i=0;i<2;i++)ag.k.push({a:ag.a-ag.yon*(.18+R()*.05),r:ag.R+(R()-.5)*20,b:2.4+R()*5.5,s:0,f:R()*TAU})}}
function agCiz(dt){
  const g=AG,{cx,cy}=ag,Rr=ag.R;g.clearRect(0,0,ag.w,ag.h);
  if(!ag.bit){if(ag.hedef!=null){let d=ag.hedef-ag.a;d=((d+Math.PI)%TAU+TAU)%TAU-Math.PI;agGit(kis(d,-4.4*dt,4.4*dt))}else if(ag.oto)agGit(1.9*dt);else if(ag.n<3)ag.a+=Math.sin(t*1.3)*dt*.09;
    if(ag.n>=39){ag.bit=t;$('#agyaz').textContent='Kapandı…';ag.oto=false;setTimeout(avAc,1150)}}
  const dl=ag.n/40;ag.sk+=((ag.bit?.36:1-.34*dl)-ag.sk)*(1-Math.exp(-dt*3));
  const bx=Math.cos(ag.a),by=Math.sin(ag.a),ka=Rr*.10*(ag.bit?0:1),Rs=Rr*.60*ag.sk;
  // sürünün gölgesi
  const gr=g.createRadialGradient(cx-bx*ka,cy-by*ka,2,cx-bx*ka,cy-by*ka,Rs*1.35);gr.addColorStop(0,'#02335a99');gr.addColorStop(1,'#02335a00');g.fillStyle=gr;g.fillRect(0,0,ag.w,ag.h);
  if(balik.complete&&balik.naturalWidth)for(const b of BLK){b.a+=b.v*dt*(1+dl*1.6);const r=Rs*(b.r*(.92+.16*Math.sin(t*1.1+b.f))),x=cx-bx*ka+Math.cos(b.a)*r,y=cy-by*ka+Math.sin(b.a)*r*.94,o=b.a+Math.PI/2+Math.sin(t*2+b.f)*.25,u=27*b.b;g.save();g.translate(x,y);g.rotate(o);g.globalAlpha=.62+.38*Math.max(0,Math.sin(o*2+t*1.4));g.drawImage(balik,-u/2,-u*.127,u,u*.253);g.restore()}
  g.globalAlpha=1;
  for(const k of ag.k){k.s=Math.min(1,k.s+dt*1.7);const s=k.b*(.3+.7*k.s),r=k.r-(ag.bit?(t-ag.bit)*Rr*.22:0),x=cx+Math.cos(k.a)*r+Math.sin(t*3+k.f)*1.6,y=cy+Math.sin(k.a)*r+Math.cos(t*2.6+k.f)*1.6;g.drawImage(BB,x-s,y-s,s*2,s*2)}
  if(kusB.complete&&kusB.naturalWidth){const hb=Math.min(ag.w*.40,166),wb=hb*460/642,x=cx+bx*Rr,y=cy+by*Rr,q=ag.a+ag.yon*Math.PI/2;g.save();g.globalAlpha=ag.bit?kis(1-(t-ag.bit)*1.5):1;g.translate(x,y);g.rotate(q+Math.PI/2+ag.yon*.1+Math.sin(t*2.2)*.03);g.drawImage(kusB,-wb/2,-hb*.42,wb,hb);g.restore();TT.style.transform=`translate(${x.toFixed(1)}px,${(y+AC.offsetTop).toFixed(1)}px)`}
}
function avAc(){const a=$('#av');a.hidden=false;void a.offsetWidth;a.classList.add('acik');setTimeout(()=>{sicrat(W*.45,(YER[3]-p)*H+H*.56,110,W*.75,1.25);baloncuk(W*.45,(YER[3]-p)*H+H*.7,20,200)},330)}
$('#agyine').onclick=()=>{const a=$('#av');a.classList.remove('acik');setTimeout(()=>{a.hidden=true},620);agSifir()};

/* ---------- 4: gerçek şarkı ---------- */
const ZARF='00000000000000000000112477aebeikmmrwyxzxyzuvtpqnjophfmlgc888673232221111001000000000000000011112122222222233344332221000000000000000000000000011100011237acdggfddc889779behlovyvrvtmhfhi8aa87544333211100000000000000000000000000000000000000000000000100101011110001002359accdefffgghkihgfd97433210000000000000000000000000000000000000000000001111111111111234468adfhghhiiiihhgdaa5210000001113579cghhigeda87410001100101000000000124568888abbccba989854322111111111111112247aceghiijkjjihfca97544344322100000000000000000112367899abcdffiijihiheaa765321000111236acefhhhghgcb95221000000000000011211112233457885321221100111000000000000000000000013435679bcdfgijkmpyzzzzzzzzzzwxzzzztjhg975432332210000000000000001111123333445576569866654432111111001211111001112110000000000000000000112235568emprnptuuzzzzzzzzvxzvnnkfb332132110000000001000000000';
const guc=s=>parseInt(ZARF[kis(Math.floor(s*20),0,ZARF.length-1)]||'0',36)/35;
const sar={oku:0,son:0,yankiT:0};let gemiT=0,gemiSus=false;const S4=$('#s4'),CB=$('#cal');
const SA=()=>ses('sarki');
CB.onclick=()=>{const a=SA();if(a.paused){if(gemiSus){gemiSus=false;$('#gemi').textContent='Üstünden gemi geçir'}for(const k in SES)if(k!='sarki')SES[k].pause();const q=a.play();q&&q.catch(()=>{})}else a.pause()};
SA().addEventListener('play',()=>{CB.setAttribute('aria-pressed',true);CB.setAttribute('aria-label','Şarkıyı durdur');S4.classList.add('calar')});
for(const o of['pause','ended'])SA().addEventListener(o,()=>{CB.setAttribute('aria-pressed',false);CB.setAttribute('aria-label','Şarkıyı dinle');S4.classList.remove('calar')});
$('#gemi').onclick=()=>{if(gemiT)return;const a=SA();if(a.paused&&!gemiSus){a.play().catch(()=>{});setTimeout(gemiGec,1500);const g=ses('gecis');g.muted=true;g.play().then(()=>{g.pause();g.muted=false;g.currentTime=0}).catch(()=>{g.muted=false})}else if(gemiSus){CB.click();$('#szaz').textContent='Hawaii açıkları, 16 Şubat 2019. Yalnız erkekler söyler. Bir şarkı 20 dakikayı bulur, sonra baştan başlar.'}else gemiGec()};
function gemiGec(){gemiT=t;$('#gemig').style.visibility='visible';const g=ses('gecis');try{g.currentTime=0}catch(e){}g.play().catch(()=>{});$('#gemi').disabled=true;$('#gur').classList.add('ac');$('#szaz').textContent='Gemi geliyor. Dinle.'}
function gemiCiz(dt){
  const s=t-gemiT,x=lerp(W*1.05,-W*3.1,s/12.6);
  if(s>2.2&&!gemiSus){const a=SA();if(guc(a.currentTime)<.12||s>5){a.pause();gemiSus=true;$('#szaz').textContent='Sustu. Japonya’da gemi 1.200 metreden yakın geçince balinaların çoğu en az yarım saat ses çıkarmadı.'}}
  if(s>13){gemiT=0;$('#gemi').disabled=false;$('#gemi').textContent='Yeniden söylesin';$('#gur').classList.remove('ac');$('#gemig').style.visibility='hidden';return}
  $('#gemig').style.transform=`translate3d(${x.toFixed(1)}px,0,0)`;
  gemiGur(dt);
}
{const c=$('#kopuk'),g=c.getContext('2d');for(let i=0;i<520;i++){const u=Math.pow(R(),1.5),x=10+u*580,y=60+(R()-.5)*(26+u*78),r=2+R()*R()*9*(1-u*.4);g.globalAlpha=(1-u)*.95;g.drawImage(BB,x-r,y-r,r*2,r*2)}}
let gurT=0;const GG=$('#gur').getContext('2d');$('#gur').width=180;$('#gur').height=46;
function gemiGur(dt){gurT+=dt;if(gurT<.05)return;gurT=0;const m=GG.getImageData(4,0,176,46);GG.putImageData(m,0,0);const s=yum(0,3.4,t-gemiT)*(1-yum(9,12.6,t-gemiT));for(let x=176;x<180;x++)for(let y=0;y<46;y++){const v=s*(.25+.75*R())*(.35+.65*y/46);GG.clearRect(x,y,1,1);GG.fillStyle=`rgba(255,196,170,${v.toFixed(2)})`;GG.fillRect(x,y,1,1)}}
function sarki(dt){
  const a=SES.sarki,z=$('#iz');if(!a)return;let s=a.currentTime||0;if(!a.paused){sar.oku+=dt;if(Math.abs(sar.oku-s)>.22)sar.oku=s;s=sar.oku}else sar.oku=s;
  const k=z.clientHeight/300;z.style.transform=`translate3d(${(-s*44*k).toFixed(1)}px,0,0)`;const g=a.paused?0:guc(s);
  CB.style.transform=`scale(${(1+g*.2).toFixed(3)})`;sar.yankiT+=dt;if(g>.42&&sar.yankiT>.30){sar.yankiT=0;halka(W*.5,(YER[4]-p)*H+H*.41,H*.75,H*.36,1.5+g*3)}
}

/* ---------- 5: şarkı okyanusu geçer ---------- */
const NOK=[['Avustralya',13.23,64.08,'a'],['',17.72,60],['Tonga',28.66,56.23,'t'],['',31,51.01],['',39.58,56.18],['Fransız Polinezyası',47.27,52.96,'p'],['Ekvador',92.44,46.8,'e']];
const KYZ=['Doğu Avustralya’da bir erkek yeni bir şarkı tutturdu.','Yeni Kaledonya’da duyan erkekler eskisini bırakıp bunu öğrendi.','Tonga, Samoa, Cook Adaları. Hepsi aynı şarkıya geçti.','','','İki yılda Fransız Polinezyası’na vardı.','Oradan Ekvador’a. Toplam 14.000 kilometreden uzun bir yol: şarkı balinadan balinaya geçerek ilerliyor.'];
let KC=null,kSe=0,kT=-1,kN=-1,kEg=[];
function kureOlc(){const h=Math.min(W,.58*H);kSe=h;KC=tuval($('#kurec'),h,h);const y=$('#yerler');y.innerHTML='';NOK.forEach((n,i)=>{if(!n[0])return;const s=document.createElement('span');s.textContent=n[0];s.dataset.i=i;const q={a:'left:4%;top:69%',t:'left:19%;top:44.5%',p:'left:41%;top:57%',e:'right:3%;top:38.5%'}[n[3]];s.style.cssText=q;if(i<=kN||i==0)s.className='v';y.append(s)});
  kEg=[];const P=NOK.map(n=>[n[1]/100*h,n[2]/100*h]);for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],m=[(a[0]+b[0])/2,(a[1]+b[1])/2-(i==5?h*.10:h*.022)],n=i==5?70:20;for(let j=0;j<n;j++){const u=j/n;kEg.push([(1-u)**2*a[0]+2*u*(1-u)*m[0]+u*u*b[0],(1-u)**2*a[1]+2*u*(1-u)*m[1]+u*u*b[1],i+u])}}kEg.push([...P[6],6])}
$('#sal').onclick=()=>{kT=0;kN=0;$$('#yerler span').forEach((s,i)=>s.classList.toggle('v',!i));$('#sal').disabled=true};
function kureCiz(dt){
  const g=KC,h=kSe;g.clearRect(0,0,h,h);if(kT>=0&&kT<6)kT=Math.min(6,kT+dt*(kT<5?1.05:.42));const n=Math.floor(kT+.0001);
  if(kT>=0&&n!==kN){kN=n;if(KYZ[n])$('#kyaz').textContent=KYZ[n];const s=$(`#yerler span[data-i="${n}"]`);s&&s.classList.add('v');if(n==6){$('#sal').disabled=false;$('#sal').textContent='Bir daha sal'}}
  if(kT>=0){g.lineCap='round';g.lineJoin='round';for(const[w,c]of[[7,'#ff7b4a33'],[2.6,'#ff8f62']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();let e=null;for(let i=0;i<kEg.length;i++){const q=kEg[i];if(q[2]>kT)break;const o=Math.sin(i*1.5-t*9)*2.6*Math.min(1,(kT-q[2])*3);const x=q[0],y=q[1]+o;e?g.lineTo(x,y):g.moveTo(x,y);e=[x,y]}g.stroke()}}
  NOK.forEach((q,i)=>{const x=q[1]/100*h,y=q[2]/100*h,v=kT>=i||i==0;g.globalAlpha=v?1:.4;g.fillStyle=v?'#ff8f62':'#fff';g.beginPath();g.arc(x,y,v?4.5:2.6,0,TAU);g.fill();if(v){const f=(t*.55+i*.23)%1;g.globalAlpha=(1-f)*.8;g.strokeStyle='#ffc3a8';g.lineWidth=1.4;g.beginPath();g.arc(x,y,5+f*(kT<0?46:22),0,TAU);g.stroke()}});g.globalAlpha=1;
}

/* ---------- 6: seksen metre ---------- */
let YG=null;const DAL=[];function yagOlc(){YG=tuval($('#yag'),W,H)}
for(let i=0;i<100;i++){const u=i<88;DAL.push({x:.04+.86*((i*.6180339)%1),d:u?.05+.335*Math.pow(R(),.72):.47+.46*R(),b:-R()*9,u})}
function yagCiz(dt){const g=YG;g.clearRect(0,0,W,H);g.lineCap='round';for(const q of DAL){q.b+=dt;if(q.b<0)continue;const v=.42,y=Math.min(q.d,q.b*v),bit=q.b-q.d/v,o=bit<0?1:kis(1-(bit-3.2)/1.4);if(o<=0){q.b=-R()*2.4;continue}const x=q.x*W,Yy=y*H,kr=y>.40,iz=Math.min(Yy,H*.2)*(bit>0?kis(1-bit*1.6):1);if(iz>1){const l=g.createLinearGradient(0,Yy-iz,0,Yy);l.addColorStop(0,'#ffffff00');l.addColorStop(1,kr?'#ff8f62cc':'#d9f1ff8c');g.strokeStyle=l;g.lineWidth=kr?2.2:1.5;g.beginPath();g.moveTo(x,Yy-iz);g.lineTo(x,Yy);g.stroke()}g.globalAlpha=o;g.fillStyle=kr?'#ff8f62':'#e6f6ff';g.beginPath();g.arc(x,Yy,kr?3.4:2.3,0,TAU);g.fill();g.globalAlpha=1}}

/* 110–442 m arası: Eyfel Kulesi, aynı ölçekte çizgi çizim (metre cinsinden) */
{const E=[[0,62.5],[28,46],[57.6,34.5],[85,26],[115.7,19.4],[150,13.6],[190,9.2],[235,6.4],[276,5]],I=[[0,37.5],[28,28.5],[57.6,20.2],[85,14],[115.7,9.6],[150,5],[190,1.4],[205,0]];
const ara=(L,h)=>{let i=0;while(i<L.length-2&&L[i+1][0]<h)i++;const a=L[i],b=L[i+1],u=kis((h-a[0])/(b[0]-a[0]));return lerp(a[1],b[1],u)},Q=h=>330-h;let A='',X='';
const ciz=(L,s,son_)=>{let o='';for(let h=0;h<=son_;h+=6)o+=(h?'L':'M')+(s*ara(L,h)).toFixed(1)+' '+Q(h).toFixed(1);return o+'L'+(s*ara(L,son_)).toFixed(1)+' '+Q(son_).toFixed(1)};
for(const s of[-1,1]){A+=ciz(E,s,276)+ciz(I,s,205);const kat=[];let h=0;while(h<205){kat.push(h);h+=Math.max(5,(ara(E,h)-ara(I,h))*.62)}kat.push(205);for(let i=0;i<kat.length-1;i++){const a=kat[i],b=kat[i+1];if(a>52&&a<62||a>110&&a<120)continue;const e1=s*ara(E,a),i1=s*ara(I,a),e2=s*ara(E,b),i2=s*ara(I,b);X+=`M${e1.toFixed(1)} ${Q(a).toFixed(1)}L${i2.toFixed(1)} ${Q(b).toFixed(1)}M${i1.toFixed(1)} ${Q(a).toFixed(1)}L${e2.toFixed(1)} ${Q(b).toFixed(1)}M${e2.toFixed(1)} ${Q(b).toFixed(1)}L${i2.toFixed(1)} ${Q(b).toFixed(1)}`}}
for(let h=205;h<272;){const b=h+ara(E,h)*1.25,e=ara(E,h),f=ara(E,b);X+=`M${-e} ${Q(h)}L${f} ${Q(b)}M${e} ${Q(h)}L${-f} ${Q(b)}M${-f} ${Q(b)}H${f}`;h=b}
const kat=(h,w,y)=>`M${-w} ${Q(h)}H${w}V${Q(h+y)}H${-w}Z`;A+=kat(55,37.5,6)+kat(113.5,21.5,5)+kat(274,8.2,4)+`M-5 ${Q(278)}V${Q(288)}H5V${Q(278)}M-4 ${Q(288)}Q0 ${Q(302)} 4 ${Q(288)}M0 ${Q(297)}V0`;
A+=`M-37 ${Q(8)}Q-30 ${Q(47)} 0 ${Q(49)}T37 ${Q(8)}M-33 ${Q(8)}Q-27 ${Q(42)} 0 ${Q(44)}T33 ${Q(8)}`;
$('#kule').insertAdjacentHTML('afterbegin',`<svg viewBox="-65 0 130 330"><path d="${X}" stroke-width=".55" opacity=".5"/><path d="${A}" stroke-width="1.05" opacity=".9"/></svg>`)}

/* ---------- 7: fener ---------- */
const BUL=[['Göz',549,939,'Gözünde tek tür renk algılayıcı var. Dünyayı renksiz görür.'],['Yumrular',392,612,'Her yumrudan bir kıl çıkar, dibi sinir doludur. Kedinin bıyığı gibi suyu yoklar.'],['Oluklar',318,860,'Avını suyla birlikte yutarken boğazı bu oluklardan körük gibi açılır.'],['Kol',178,1300,'Boyunun üçte biri kadar, 4,6 metreyi bulur. Kenarındaki çıkıntılar rüzgâr türbini kanatlarına örnek oldu.']];
const fen={x:0,y:0,tx:0,ty:0,dok:null,el:false,bul:new Set},FE=$('#fener'),KRN=$('#karanlik');
{const g=KRN.getContext('2d'),r=g.createRadialGradient(128,128,0,128,128,128);r.addColorStop(0,'rgba(3,13,29,0)');r.addColorStop(.062,'rgba(3,13,29,.04)');r.addColorStop(.098,'rgba(3,13,29,.62)');r.addColorStop(.125,'rgba(3,13,29,.93)');r.addColorStop(.17,'rgba(2,10,24,.99)');r.addColorStop(.23,'rgba(2,10,24,1)');r.addColorStop(1,'rgba(2,10,24,1)');g.fillStyle=r;g.fillRect(0,0,256,256)}
function fenYer(x,y){const s=Math.max(W/1180,H/2214);return[(W-1180*s)/2+x*s,(H-2214*s)/2+y*s]}
function fenOlc(){if(!fen.el){fen.x=fen.tx=W*.62;fen.y=fen.ty=H*.62}const b=$('#bul');b.innerHTML='';BUL.forEach((q,i)=>{const[x,y]=fenYer(q[1],q[2]),s=document.createElement('span');s.style.cssText=`left:${x}px;top:${y}px`;if(x>W*.58)s.className='sag';if(fen.bul.has(i))s.classList.add('v');const n=document.createElement('i'),e=document.createElement('em');e.textContent=q[0];s.append(n,e);b.append(s)});$('#fcip').innerHTML=BUL.map((q,i)=>`<span class="${fen.bul.has(i)?'v':''}">${q[0]}</span>`).join('')}
function fenGit(x,y){fen.el=true;FE.classList.add('t');fen.tx=kis(x,10,W-10);fen.ty=kis(y,H*.08,H*.76)}
FE.addEventListener('pointerdown',e=>{const r=K.getBoundingClientRect();try{FE.setPointerCapture(e.pointerId)}catch(_){}fen.dok=[e.clientX-r.left-fen.x,e.clientY-r.top-fen.y];fen.el=true;FE.classList.add('t');e.preventDefault()});
FE.addEventListener('pointermove',e=>{if(!fen.dok)return;const r=K.getBoundingClientRect();fenGit(e.clientX-r.left-fen.dok[0],e.clientY-r.top-fen.dok[1])});
for(const o of['pointerup','pointercancel'])FE.addEventListener(o,()=>fen.dok=null);
FE.addEventListener('keydown',e=>{const d={ArrowLeft:[-24,0],ArrowRight:[24,0],ArrowUp:[0,-24],ArrowDown:[0,24]}[e.key];if(d){e.preventDefault();e.stopPropagation();fenGit(fen.tx+d[0],fen.ty+d[1])}});
$('#fsah').addEventListener('click',e=>{const r=$('#fsah').getBoundingClientRect();fenGit(e.clientX-r.left,e.clientY-r.top)});
function fenCiz(dt){
  if(fen.bul.size>3)return;if(!fen.el&&!sakin){fen.tx=W*(.62+.16*Math.sin(t*.5));fen.ty=H*(.63+.07*Math.sin(t*.83))}
  const k=1-Math.exp(-dt*(fen.dok?26:7));fen.x+=(fen.tx-fen.x)*k;fen.y+=(fen.ty-fen.y)*k;KRN.style.transform=`translate3d(${fen.x}px,${fen.y}px,0)`;FE.style.transform=`translate3d(${fen.x}px,${fen.y}px,0)`;
  if(fen.el)BUL.forEach((q,i)=>{if(fen.bul.has(i))return;const[x,y]=fenYer(q[1],q[2]);if(Math.hypot(x-fen.x,y-fen.y)<62){fen.bul.add(i);$$('#bul span')[i].classList.add('v');$$('#fcip span')[i].classList.add('v');$('#fyaz').textContent=q[3];halka(x,(YER[7]-p)*H+y,70,90,2,'255,143,98');if(fen.bul.size>3){FE.hidden=true;setTimeout(()=>{KRN.style.opacity=0},1300)}}})
}

/* ---------- 8: soy ağacı, sonar ---------- */
// kimlik, ad, halka, açı, tam ad, boy, metin, yer, çeken, dip rengi, ses, açık zemin
const SOY=[['mavi','Mavi',1,-90,'Mavi balina','31 metreye kadar','Yaşamış en büyük hayvan. Sesi insan kulağına fazla kalın, duyasın diye 8 kat hızlandırdık.','','Paul Coddington','#254e8a',9],
['gri','Gri',1,90,'Gri balina','14 metre','Her yıl Meksika’nın sıcak koylarında doğurur, yazı Alaska’nın kuzeyinde geçirir.','','José Francisco Colorado-Dapa','#205440',5],
['gercek','Gerçek',2,-160,'Güney gerçek balinası','16 metreye kadar','Yavaş yüzdüğü için avcılar onu “doğru balina” sayardı, adı oradan kaldı. Duyduğun ses kuzeydeki kardeş türünün.','','Tomás Tamagno','#1a7576',5],
['kasalot','Kaşalot',3,40,'Kaşalot','18 metreye kadar','Dişli balinaların en irisi. 600 metreye iner, 45 dakika kalır. Karanlıkta yolunu bu tıklamaların yankısıyla bulur.','','Jannis Ackermann','#01526d',6],
['beluga','Beluga',3,84,'Beluga','3,4–4,6 metre','Boynunu çevirebilen tek balina. O kadar çok öter ki denizciler ona deniz kanaryası demiş.','','Marilyne Busque-Dubois','#4a5879'],
['orka','Orka',3,128,'Orka','8 metreye kadar','Yunus ailesinin en irisi. Her ailenin kendi ağzı var, yavrular onu annesinden öğrenir.','','steve b','#c6c7cb',7,1],
['afalina','Afalina',3,172,'Şişe burunlu yunus','2–4 metre','Türkiye’nin bütün denizlerinde yaşar. Her birinin kendine özgü bir ıslığı vardır, adı gibi.','','Laura Gaudette','#92b8d5',0,1],
['pembe','Pembe yunus',3,-144,'Amazon nehir yunusu','2,5 metreye kadar','Amazon’un bulanık suyunda yaşar. Nehir taşınca ormana girer, ağaçların arasında avlanır.','','Fábio Olmos','#5f5c58'],
['mutur','Mutur',3,-100,'Mutur','1,5–1,8 metre','En küçük balinalardan. Karadeniz’de de yaşar, boyu bir insan kadar.','','Simon Colenutt','#91a5c6',0,1],
['baiji','Çin nehir yunusu',3,-52,'Çin nehir yunusu','2,5 metreye kadar','Yangtze Nehri’nde yaşardı. 2006’da altı hafta arandı, bir tane bile bulunamadı.','','','#0b2036'],
['suaygiri','Su aygırı',4,0,'Su aygırı','5 metreye kadar','Balinaların yaşayan en yakın kara akrabası. Araştırmacılara göre yolları 55 milyon yıl önce ayrıldı.','','Jean-Paul Boerekamps','#9f9585',0,1]];
const HAL=[0,.315,.54,.795,.985],YIL=['',10,30,35,55];let SO=null,so={},SOB=[];
const KUM='<svg viewBox="0 0 24 24"><path d="M6 3h12M6 21h12M7 3c0 5 4 6 5 9-1 3-5 4-5 9M17 3c0 5-4 6-5 9 1 3 5 4 5 9M10 19h4"/></svg>';
function soOlc(){const w=W,h=Math.min(1.03*W,.59*H);SO=tuval($('#sonarc'),w,h);so={w,h,cx:w/2,cy:h*.525,R:Math.min(w*.475,h*.455)};SOB.forEach(b=>soYer(b))}
function soYer(b){const q=b.q,a=(q?q[3]:0)*Math.PI/180,r=q?HAL[q[2]]*so.R:0;b.x=so.cx+Math.sin(a)*r;b.y=so.cy-Math.cos(a)*r;b.el.style.left=b.x+'px';b.el.style.top=b.y+'px'}
function soyKur(){const L=$('#lomboz');L.innerHTML='';SOB=[];const ekle=(q,im,ad,cls)=>{const b=document.createElement('button');if(cls)b.className=cls;if(im)b.style.backgroundImage=`url(${im})`;b.setAttribute('aria-label',ad);const e=document.createElement('em');e.textContent=ad;b.append(e);L.append(b);const o={el:b,q,s:0};SOB.push(o);soYer(o);return b};
  ekle(null,'balina/y/kambur.webp','Kambur','biz').onclick=()=>soYaz('Kambur balina. ','Merkezde o var. Halka büyüdükçe akrabalık uzaklaşır.');
  SOY.forEach(q=>{const b=ekle(q,q[0]=='baiji'?'':`balina/y/${q[0]}.webp`,q[1],q[0]=='baiji'?'yok':q[0]=='suaygiri'?'sol':'');if(q[0]=='baiji')b.insertAdjacentHTML('afterbegin',KUM);b.onclick=()=>akraba(q)});
  soYaz('','Halkalardaki sayı, araştırmacılara göre kaç milyon yıl önce ayrıldıkları. Bir akrabaya dokun: fotoğrafı, bazılarının gerçek sesi var.')}
function soYaz(a,m){const y=$('#soyaz');y.textContent='';const p_=document.createElement('span');if(a){const b=document.createElement('b');b.textContent=a;p_.append(b)}p_.append(m);y.append(p_)}
function sonar(dt){
  const g=SO,{cx,cy,R:Rr,w,h}=so,sw=(t*.9)%TAU;g.clearRect(0,0,w,h);
  g.lineWidth=1;for(let i=1;i<5;i++){g.globalAlpha=.22;g.strokeStyle='#9fd8ff';g.beginPath();g.arc(cx,cy,HAL[i]*Rr,0,TAU);g.stroke()}
  if(!sakin)for(let i=0;i<34;i++){const a=sw-Math.PI/2-i*.026;g.globalAlpha=.20*(1-i/34);g.fillStyle='#7ed3ff';g.beginPath();g.moveTo(cx,cy);g.arc(cx,cy,Rr*1.0,a-.03,a);g.fill()}
  // dallar: ortadan yukarı gövde, her halkada akrabalara giden yay
  g.globalAlpha=.95;g.strokeStyle='#f3f1ea';g.lineCap='round';g.lineWidth=2.4;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx,cy-HAL[4]*Rr);g.stroke();g.lineWidth=2;
  for(let i=1;i<4;i++){const A=SOY.filter(q=>q[2]==i).map(q=>q[3]),a0=Math.min(0,...A),a1=Math.max(0,...A);g.beginPath();g.arc(cx,cy,HAL[i]*Rr,(a0-90)*Math.PI/180,(a1-90)*Math.PI/180);g.stroke()}
  g.font='600 13px Sora,sans-serif';g.textAlign='left';for(let i=1;i<4;i++){const y=cy-HAL[i]*Rr;g.globalAlpha=1;g.fillStyle='#ff8f62';g.beginPath();g.arc(cx,y,4.5,0,TAU);g.fill();g.fillStyle='#ffd2bd';g.fillText(YIL[i],cx+8,y+15)}g.fillText(YIL[4],cx+31,cy-HAL[4]*Rr+4);
  for(const b of SOB){if(!b.q)continue;let a=((b.q[3]*Math.PI/180)%TAU+TAU)%TAU,d=((sw-a)%TAU+TAU)%TAU;if(d<.1&&t-b.s>1&&!sakin){b.s=t;if(b.q[0]!='baiji'){b.el.classList.remove('vur');void b.el.offsetWidth;b.el.classList.add('vur')}}}
  g.globalAlpha=1;
}
let akSes=null;
function akraba(q){
  const k=$('#akr');sus();k.className=q[11]?'ac':'';k.style.setProperty('--r',q[9]);k.style.backgroundImage=q[0]=='baiji'?'':`url(balina/z/${q[0]}-b.webp)`;k.innerHTML='';
  if(q[0]=='baiji'){const d=document.createElement('div');d.className='kumsa';d.innerHTML=KUM;k.append(d)}
  else{const f=document.createElement('figure'),m=new Image;m.src=`balina/y/${q[0]}-b.webp`;m.alt=q[4];f.append(m);k.append(f)}
  const a=document.createElement('div');a.className='ay';const h=document.createElement('h3');h.textContent=q[4];const o=document.createElement('p');o.className='ol';o.textContent=q[5];const y=document.createElement('p');y.textContent=q[6];a.append(h,o,y);
  if(q[10]){const s=document.createElement('div');s.className='ses';s.innerHTML=`<button aria-label="Sesini dinle"><svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z"/></svg></button><div><img src="balina/y/iz-${q[0]}.webp" alt=""><i></i></div>`;const b=$('button',s),c=$('i',s);b.onclick=()=>{akSes={a:cal('y/'+q[0]),c,g:s.lastElementChild}};a.append(s)}
  if(q[0]=='baiji'){const s=document.createElement('p');s.className='ol';s.style.marginTop='18px';s.textContent='Sesi yok.';a.append(s)}
  const b=document.createElement('button');b.className='hap don';b.textContent='Soy ağacına dön';b.onclick=akKapa;k.append(a,b);k.hidden=false;k.scrollTop=0;b.focus({preventScroll:true})}
function akKapa(){$('#akr').hidden=true;sus();akSes=null}

/* ---------- 9: yüzeye fırla ---------- */
let ustte=false;
$('#firla').onclick=()=>{if(firla)return;sus();if(sakin){Y.scrollTop=0;ustAc(0);return}firla=1;Y.style.overflowY='hidden';Y.style.scrollSnapType='none';kalk=0;const b0=Y.scrollTop,t0=performance.now(),S=2500;baloncuk(W*.5,H*.7,60,W);
  const adim=z=>{const q=kis((z-t0)/S),e=q<.5?4*q*q*q:1-Math.pow(-2*q+2,3)/2;Y.scrollTop=b0*(1-e);kalk=0;if(R()<.7)baloncuk(R()*W,H*(.7+R()*.5),4,W*.6,1.3);if(q<1){requestAnimationFrame(adim);return}
    firla=0;kalk=.02;$('#beyaz').animate([{opacity:.95},{opacity:0}],{duration:700,easing:'ease-out'});sicrat(kap.x+330*kap.s,kap.cizgi,120,W*.8,1.35);
    setTimeout(()=>{$('#beyaz').animate([{opacity:0},{opacity:1,offset:.45},{opacity:0}],{duration:900});setTimeout(()=>{ustAc(0);Y.style.overflowY='';Y.style.scrollSnapType=''},400)},2300)};
  requestAnimationFrame(adim)};

/* ---------- yüzeydeki sayfalar ---------- */
const U=$('#ust'),YA=$('#yan'),ART=$$('#yan article');let sayfa=-1;
function ustAc(i){ustte=true;U.hidden=false;$('#olcer').firstChild.textContent='Yüzey';$('#olcer').childNodes[1].textContent='';sayfa=-1;YA.scrollLeft=i*W;yanBak()}
function ustKapa(){ustte=false;U.hidden=true;$('#olcer').childNodes[1].textContent=' m';mE=-1}
function yanBak(){const i=kis(Math.round(YA.scrollLeft/W),0,4);if(i===sayfa)return;sayfa=i;[i,i+1].forEach(n=>ART[n]&&yukle(ART[n]));$('#geri').disabled=!i;$('#ileri').disabled=i==4;if(i==0&&!ku.tur)kuTur();if(i==1)boyCiz();if(i==2&&sn.i<0)snSor();if(i==3)balonKur()}
YA.addEventListener('scroll',yanBak,{passive:true});
function yanGit(d){YA.scrollTo({left:kis(sayfa+d,0,4)*W,behavior:sakin?'auto':'smooth'})}
$('#geri').onclick=()=>yanGit(-1);$('#ileri').onclick=()=>yanGit(1);
$('#yine').onclick=()=>{ustKapa();Y.scrollTop=0;kalk=sakin?1:0};

/* kuyruk */
const KY=[['Disko Körfezi, Grönland','24 Ağustos 2023','165,154,141','159,165,176'],['Monterey Körfezi, Kaliforniya','14 Kasım 2024','199,209,229','190,200,221'],['Fundy Körfezi, Kanada','3 Eylül 2022','175,201,208','97,132,158'],['Monterey Körfezi, Kaliforniya','16 Ağustos 2026','143,137,136','193,196,201'],['Maine açıkları, ABD','26 Temmuz 2018','138,191,244','126,180,236'],['Monterey Körfezi, Kaliforniya','31 Ağustos 2022','120,166,212','114,158,198'],['Santa Barbara Kanalı, ABD','16 Mayıs 2023','189,191,188','161,163,161']];
const ku={tur:0,dog:0,sir:[],bek:false};const kar=a=>{for(let i=a.length;i--;){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function kuTur(){if(!ku.tur){ku.sir=kar([0,1,2,3,4,5,6]).slice(0,4);ku.dog=0}const n=ku.sir[ku.tur];ku.tur++;ku.ilk=true;ku.bek=false;const q=KY[n],f=$('#kfoto'),m=new Image;m.alt='Suyun üstüne kalkmış balina kuyruğu';m.src=`balina/q/f${n+1}.webp`;f.innerHTML='';f.append(m);$('#u0').style.background=`linear-gradient(rgb(${q[2]}) 22%,rgb(${q[3]}) 52%)`;
  $('#kkaz').textContent=ku.tur==1?'Altındaki desen hiçbir balinada aynı değil. Bu hangisi?':'Peki bu?';const s=kar([n,...kar([0,1,2,3,4,5,6].filter(x=>x!=n)).slice(0,3)]),k=$('#kkart');k.innerHTML='';
  s.forEach((x,i)=>{const b=document.createElement('button');b.setAttribute('aria-label',`${i+1}. desen`);const r=new Image;r.alt='';r.src=`balina/q/d${x+1}.webp`;b.append(r);b.dataset.d=x==n?1:0;b.onclick=()=>{if(ku.bek)return;if(x!=n){ku.ilk=false;b.className='degil';$('#kkaz').textContent='Bu değil. Beyazların yerine, kenarın kıvrımına bak.';return}
    ku.bek=true;if(ku.ilk)ku.dog++;b.className='dogru';$$('button',k).forEach(z=>z!=b&&(z.className='degil'));$('#kkaz').textContent=`Doğru. ${q[0]}, ${q[1]}.`;setTimeout(()=>ku.tur<4?kuTur():kuSon(),2300)};k.append(b)})}
function kuSon(){$('#kkaz').textContent=`Dördün ${['hiçbirini','birini','ikisini','üçünü','dördünü de'][ku.dog]} ilk bakışta tanıdın. Bilim insanları 120.000’den fazla kamburu böyle ayırt ediyor.`.replace('Dördün hiçbirini ilk bakışta tanıdın','İlk bakışta hiçbirini tanıyamadın');const k=$('#kkart');k.innerHTML='';const b=document.createElement('button');b.className='hap';b.textContent='Bir daha oyna';b.onclick=()=>{ku.tur=0;kuTur()};k.append(b)}

/* boy */
const ADAM='<path d="M20 2.500a7 8 0 1 1 0 16 7 8 0 1 1 0-16M9 24C12 21 16 20.500 20 20.500S28 21 31 24C34 30 36.500 42 37.500 53 37.800 56.200 34.400 56.600 33.800 53.600 32.600 46 31 39 29 34 29 42 28.500 47 28.800 53 29.400 64 28.400 82 27 96 26.700 99 22.600 99 22.200 96 21.800 84 21 72 20 62 19 72 18.200 84 17.800 96 17.400 99 13.300 99 13 96 11.600 82 10.600 64 11.200 53 11.500 47 11 42 11 34 9 39 7.400 46 6.200 53.600 5.600 56.600 2.200 56.200 2.500 53 3.500 42 6 30 9 24Z"/>'.replace(/(\d)00(?=[^\d])/g,'$1');
function boyCiz(){const b=+$('#bsur').value,s=Math.max(W/1180,H/2098),ox=(W-1180*s)/2,oy=(H-2098*s)/2-.13*H,A=[598,596],Z=[534,1826],x0=ox+A[0]*s,y0=oy+A[1]*s,L=Math.hypot(Z[0]-A[0],Z[1]-A[1])*s,ac=Math.atan2(Z[1]-A[1],Z[0]-A[0])*180/Math.PI-90,h=L*b/1500,w=h*.4,n=1500/b;let g='';for(let i=0;i<Math.ceil(n);i++)g+=`<g transform="translate(${(-w/2).toFixed(1)} ${(i*h).toFixed(1)}) scale(${(h/100).toFixed(4)})">${ADAM}</g>`;
  $('#boyc').innerHTML=`<svg width="${W}" height="${H}" style="left:0;top:0"><defs><clipPath id="bk"><rect x="-60" y="0" width="120" height="${L.toFixed(1)}"/></clipPath></defs><g transform="translate(${x0.toFixed(1)} ${y0.toFixed(1)}) rotate(${ac.toFixed(2)})"><g clip-path="url(#bk)" fill="#ff7b4a" stroke="#4a1604" stroke-width="2.200" stroke-linejoin="round" style="paint-order:stroke">${g}</g></g></svg>`;
  $('#bson').textContent='Boyun '+b+' cm';$('#byaz').textContent=`15 metrelik bir kambur, uç uca ${n.toFixed(1).replace('.',',').replace(',0','')} sen eder. Yalnız kolu 4,6 metre.`}
$('#bsur').addEventListener('input',boyCiz);

/* balık mı memeli mi */
const SN=[['y/orka-b',1,'Orka','Yunus ailesinin en irisi. Soluk almak için hep yüzeye çıkar.','#7b8791'],['s-kopekbaligi',0,'Balina köpekbalığı','Adı balina, kendisi balık. Dünyanın en büyük balığı: 18,8 metreye ulaşanı ölçüldü.','#0b4f7d'],['s-denizinegi',1,'Deniz ineği','Ot yer, yavrusunu emzirir. Yaşayan en yakın akrabalarından biri fil.','#1d5f63'],['s-manta',0,'Manta vatozu','Köpekbalıklarının akrabası. Yüzgeçlerini kanat gibi çırpar.','#0c4466'],['y/mutur-b',1,'Mutur','Karadeniz’de de yaşar. Sırt yüzgeci köpekbalığına benzer ama kuyruğu yatıktır.','#5f7391'],['s-gunesbaligi',0,'Güneş balığı','Yan yatıp güneşlenir, yüzgecini gören onu köpekbalığı sanır.','#2a5674'],['y/afalina-b',1,'Şişe burunlu yunus','Balık gibi görünür. Ama ciğeriyle soluk alır, yavrusunu emzirir.','#6d93b2']];
const sn={i:-1,d:0};
function snSor(){sn.i++;const f=$('#sfoto'),e=$('img',f);if(sn.i>=SN.length){sn.i=-1;sn.d=0;return snSor()}const q=SN[sn.i],m=new Image;m.alt='Bu hangisi?';m.src=`balina/${q[0]}.webp`;m.style.zIndex=1;f.prepend(m);if(e){e.style.zIndex=2;e.classList.add('gitti');setTimeout(()=>e.remove(),520)}$('#u2').style.backgroundImage=`url(balina/z/${q[0].split('/').pop()}.webp)`;$('#u2').style.backgroundColor=q[4];
  $('#syaz').textContent=sn.i?'Peki bu?':'İpucu kuyrukta: balığınki dik durur, sağa sola gider. Memelininki yatıktır, aşağı yukarı gider.';
  $('#sbut').innerHTML='<button class="hap dolu" data-m="0">Balık</button><button class="hap dolu" data-m="1">Memeli</button>'}
$('#sbut').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.m==null){snSor();return}const q=SN[sn.i],d=+b.dataset.m==q[1];if(d)sn.d++;const y=$('#syaz');y.textContent='';const s=document.createElement('span'),h=document.createElement('b');h.textContent=`${d?'Doğru':'Değil'}: ${q[2]}, ${q[1]?'memeli':'balık'}. `;const so_=sn.i==SN.length-1;s.append(h,q[3]+(so_?` Yedide ${sn.d} doğru.`:''));y.append(s);$('#sbut').innerHTML=`<button class="hap dolu">${so_?'Baştan':'Sıradaki'}</button>`;$('#sbut button').focus({preventScroll:true})};

/* merak edilenler */
const SR=[['Dişi yok mu?',30,'Yok. Üst çenesinden, saç fırçası gibi lifli levhalar sarkar: her yanda 270–400 tane. Ağız dolusu suyu bunlardan süzer, balık içeride kalır.','disler','#4a6f8f'],['Adı neden kambur?',31,'Dalmadan önce sırtını öbür balinalardan çok büker, sırt yüzgeci kambur gibi çıkar. Adı avcılardan kaldı.','q/f3','#6a92a8'],['Neden sıçrar?',29,'Kesin bilinmiyor. Suya vuruşu uzaktan duyulduğu için haberleşme olduğu düşünülüyor. Bir genç balina dört saatte 52 kez sıçradı.','k-tam','#33557f'],['Orkalara neden karışır?',32,'Bilim insanları 115 olay topladı: kamburlar orkaların avına dalıp onları kovalıyor. Av çoğu zaman başka bir tür. Nedenini kimse kesin bilmiyor.','y/orka-b','#7b8791'],['Nasıl uyur?',27,'Yunuslarda beynin yarısı uyur, öbür yarısı soluğu kollar. Bir kamburun beynini uykuda ölçen henüz olmadı.','nefes','#1762a7'],['Kaç tane kaldı?',28,'1966’da avı yasaklandığında birkaç bin kalmıştı. Bugün yeniden on binlercesi yüzüyor.','av','#5b666b']];
const BYR=[[5,24],[46,20],[69,40],[36,45],[4,53],[60,66]];
function balonKur(){const k=$('#balon');if(k.childElementCount)return;SR.forEach((q,i)=>{const b=document.createElement('button');b.className='b';b.textContent=q[0];b.style.cssText=`left:${BYR[i][0]}cqw;top:${BYR[i][1]}cqh;width:${q[1]}cqw;height:${q[1]}cqw;animation-delay:${-i*1.7}s`;b.onclick=()=>{const r=b.getBoundingClientRect(),u=K.getBoundingClientRect();baloncuk(r.left-u.left+r.width/2,r.top-u.top+r.height/2,16,r.width*.7,.8);b.classList.add('pat');setTimeout(()=>cevap(q,b),240)};k.append(b)})}
function cevap(q,b){const c=document.createElement('div');c.id='cev';const tm=q[3]=='k-tam'||q[3]=='av'||q[3]=='fiskiye';c.style.backgroundColor=q[4];const zm={disler:'disler','y/orka-b':'orka-b'}[q[3]];c.style.backgroundImage=`url(balina/${q[3]}.webp)`+(zm?`,url(balina/z/${zm}.webp)`:'');c.style.backgroundRepeat='no-repeat';c.style.backgroundSize=tm?'cover':zm?'100% auto,100% 100%':'100% auto';c.style.backgroundPosition=tm?'50% 30%':q[3]=='disler'?'50% 0,0 0':'50% 18cqh'+(zm?',0 0':'');
  const d=document.createElement('div'),h=document.createElement('b'),y=document.createElement('p'),g=document.createElement('button');h.textContent=q[0];y.textContent=q[2];g.className='hap dolu';g.textContent='Öbür sorular';g.onclick=()=>{c.remove();b.classList.remove('pat')};d.append(h,y,g);c.append(d);$('#u3').append(c);g.focus({preventScroll:true})}

/* ---------- künye ---------- */
const FOT=[['Kapak: Monterey Körfezi, 2 Ağustos 2021','Bud Lensing'],['Yüzen balina: K’gari, Avustralya, 23 Ağustos 2022','timr49'],['Yavru: Tonga, 1 Eylül 2019','n_armstrong'],['Baş aşağı balina: Brisbane açıkları, 27 Haziran 2022','Jean-Paul Boerekamps'],['Fenerli sahne: Tahiti, 5 Eylül 2026','Hugh Chan'],['Tepeden: Ushuaia, 23 Nisan 2025','Federico Muñoz'],['Açık ağız: San Francisco açıkları, 9 Eylül 2023','Rob Foster'],['Üç açık ağız: Monterey, 23 Ekim 2015','Ken-ichi Ueda'],['Soluk veren balina','Irene'],['Son: Antarktika Yarımadası, 20 Aralık 2024','Ryan F. Mandelbaum'],['Kuyruklar','steve b, Dean Hester, Bex Goreham, Cricket Raspet, Joshua Smith'],['Mavi balina','Paul Coddington'],['Gri balina','José Francisco Colorado-Dapa'],['Güney gerçek balinası','Tomás Tamagno'],['Kaşalot','Jannis Ackermann'],['Beluga','Marilyne Busque-Dubois'],['Orka','steve b'],['Şişe burunlu yunus','Laura Gaudette'],['Amazon nehir yunusu','Fábio Olmos'],['Mutur','Simon Colenutt'],['Su aygırı','Jean-Paul Boerekamps'],['Balina köpekbalığı','Daniel Benák'],['Deniz ineği','Josiah Londerée'],['Manta','Cricket Raspet'],['Güneş balığı','Tony Gilbert'],['Ringalar','Roland Gromes']];
$('#kac').onclick=()=>{const k=$('#kunye');k.hidden=false;k.innerHTML='<h3>Fotoğraflar ve sesler</h3><p>Hepsi doğada çekilmiş gerçek fotoğraf. iNaturalist’te paylaşanlar; CC0, CC BY ya da CC BY-SA izniyle. Kapaktaki göğün üst kısmı ile son fotoğrafın üstü ve altı tamamlandı. Fener sahnesinde su karartıldı.</p><ul></ul><p>Sesler: NOAA SanctSound kayıtları, kamuya açık. Yerküre: Natural Earth.</p>';FOT.forEach(f=>{const l=document.createElement('li');l.textContent=f[0]+'. '+f[1];$('ul',k).append(l)})};

/* ---------- menü, kapat, gezinme ---------- */
const MN=[['0 m','Sıçrayış',0],['5 m','Nefesini tut',1],['9 m','Yavrunun fısıltısı',2],['15 m','Kabarcık ağı',3],['25 m','Gerçek şarkısı',4],['47 m','Okyanus aşan şarkı',5],['80 m','Işığın bittiği yer',6],['616 m','Fenerle bak',7],['','Soy ağacı',8],['Yüzey','Kuyruğundan tanı',10],['','Yanında sen',11],['','Balık mı, memeli mi',12],['','Merak edilenler',13]];
const M=$('#menu');MN.forEach(q=>{const b=document.createElement('button'),s=document.createElement('b');s.textContent=q[0];b.append(s,q[1]);b.onclick=()=>{menu(false);git(q[2])};M.append(b)});
function menu(a){M.hidden=!a;$('#olcer').setAttribute('aria-expanded',a)}
$('#olcer').onclick=()=>menu(M.hidden);
K.addEventListener('pointerdown',e=>{if(!M.hidden&&!e.target.closest('#menu,#olcer'))menu(false)});
function git(n,ani){if(n>9){ustte?YA.scrollTo({left:(n-10)*W,behavior:'smooth'}):ustAc(n-10);return}if(ustte)ustKapa();const h=YER[n]*H;Math.abs(h-Y.scrollTop)>H*2.2||ani||sakin?Y.scrollTop=h:Y.scrollTo({top:h,behavior:'smooth'})}
$$('[data-git]').forEach(b=>b.onclick=()=>git(+b.dataset.git));
$('#kapat').onclick=()=>{if(!$('#kunye').hidden){$('#kunye').hidden=true;return}if(!$('#akr').hidden){akKapa();return}if(!M.hidden){menu(false);return}sus();if(parent!==window)parent.postMessage('kart-kapat','*');else if(history.length>1)history.back();else location.href='index.html'};
addEventListener('keydown',e=>{if(e.key=='Escape'){$('#kapat').click();return}if(e.target.matches&&e.target.matches('input,button#tutamak,button#fener')||!$('#akr').hidden||!$('#kunye').hidden)return;
  if(ustte){if(e.key=='ArrowRight'){e.preventDefault();yanGit(1)}else if(e.key=='ArrowLeft'){e.preventDefault();yanGit(-1)}return}
  const i=YER.findIndex((y,n)=>n==9||YER[n+1]>p+.02);if(e.key=='ArrowDown'||e.key=='PageDown'){e.preventDefault();git(Math.min(9,p<YER[i]-.02?i:i+1))}else if(e.key=='ArrowUp'||e.key=='PageUp'){e.preventDefault();git(Math.max(0,p>YER[i]+.02?i:i-1))}});
document.addEventListener('visibilitychange',()=>{if(document.hidden)sus()});

/* ---------- döngü ---------- */
let mE=-1;const yak=(n,d=1)=>Math.abs(p-YER[n])<d;
function kare(z){
  const dt=Math.min(.05,(z-son)/1000||.016);son=z;t+=dt;const q=Y.scrollTop/H,dy=(q-p)*H;hiz=lerp(hiz,(q-p)/dt,.3);p=q;sira();
  if(!ustte){
    kapakCiz(dt);const m=Math.round(metre(p+.5));if(m!==mE){mE=m;$('#olcer b').textContent=m}
    const I=$('#isik img');I.style.opacity=(yum(.55,1.1,p)*(1-yum(4.6,5.6,p))*.9).toFixed(3);
    if(yak(1))nefes(dt);if(yak(3)&&$('#av').hidden)agCiz(dt);if(yak(4))sarki(dt);if(yak(5))kureCiz(dt);if(yak(6))yagCiz(dt);if(yak(7))fenCiz(dt);if(yak(8))sonar(dt);
    if(SES.sarki&&!SES.sarki.paused&&(p<4.4||p>7.2))SES.sarki.pause();if(p>.35&&p<1.05&&hiz>.25&&R()<.5)baloncuk(W*(.2+R()*.5),(.83-p)*H+60+R()*120,3,90);
  }
  if(akSes){const a=akSes.a;akSes.c.style.left=(a.duration?a.currentTime/a.duration*100:0)+'%'}
  suCiz(dt,dy);requestAnimationFrame(kare);
}
let gE=0;addEventListener('resize',()=>{const o=p,s=sayfa;olc();Y.scrollTop=o*H;if(ustte)YA.scrollLeft=s*W});
olc();yukle(BOL[0]);yukle(BOL[1]);const bas=+(location.hash.match(/s(\d+)/)||[])[1];if(bas){kalk=1;git(bas,true)}requestAnimationFrame(kare);
window.KB={git,ag,nef,fen,ku,sn,avAc,ustAc,akraba,SOY,get p(){return p}};
})();
