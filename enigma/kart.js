'use strict';
const SIRA=['QWERTZUIO','ASDFGHJK','PYXCVBNML'];
const dizi=(t,s)=>SIRA.map(r=>`<div>${[...r].map(h=>`<${t} ${t==='button'?'type="button" aria-label="'+h+'"':''} data-h="${h}" class="${s}">${h}</${t}>`).join('')}</div>`).join('');
Kur('enigma','M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 3v5M12 16v5M3 12h5M16 12h5',[
['kapak','Enigma',{html:`<img class="f" src="enigma/kutu.avif" alt="Tahta kutusunda bir Enigma makinesi"><h1 aria-label="Enigma">${[...'ENIGMA'].map(h=>`<b class="tus" aria-hidden="true">${h}</b>`).join('')}</h1><p>Alman ordusunun ünlü şifre makinesidir. Arkadaşına gizli mesaj yaz.</p>`}],
['makine','Gizli mesajını yaz',{html:`<div id="em"><div id="bant" role="status"><span id="b1"></span><span id="b2"></span></div><div id="cark" data-tut="dik"></div><div id="lamba" aria-hidden="true">${dizi('i','lam')}</div><div id="tuslar" data-tut="yan">${dizi('button','tus')}</div><div id="ed"><button class="i" id="esil">Baştan</button><button class="d" id="ecoz">Geri çöz</button><button class="d kir" id="egon">Şifreyi gönder</button><p id="eb">Çarkları çevir, anahtarın olsun. Sonra yaz.</p></div></div>`}],
['gercek','1941’den gerçek mesaj',{html:`<div class="kagit"><h2>1941’den gerçek mesaj</h2><p>7 Temmuz 1941. Bir Alman birliği bunu telsizden yolladı. Karttaki makine şimdi çözüyor.</p><pre id="gm" aria-label="Çözülen mesaj"></pre><p id="ga">“Kurtinowa’dan gelen keşif birliği, Sebej’in kuzeybatısında…”</p></div>`}],
['ayar','Kaç ayar var?',{f:'iki',alt:'Yan yana Enigma makineleri, önlerinde fiş kabloları',p:'Almanya, İkinci Dünya Savaşı’nda mesajlarını bu makineyle şifreledi. Makinenin yaklaşık 159 kentilyon ayarı vardı. Bu sayı, 159’un yanına 18 sıfır demektir.',c:'#e9dfc6',y:'#1b1712',op:'20% 50%'}],
['donen','Her tuşta döner',{f:'rotor',alt:'Tahta kutuda iki yedek çark',yer:'ust',p:'Aynı harfe iki kez bas, iki ayrı harf çıkar. Çünkü çark her basışta bir adım döner.',c:'#b9d3cf',y:'#12221f',op:'34% 60%'}],
['kusur','Tek kusuru',{f:'parmak',alt:'Enigma’nın tuşuna basan bir parmak',p:'Hiçbir harf kendisi olarak çıkmaz: A asla A olmaz. Kodu kıranlar tam buradan girdi.',c:'#f2c230',y:'#1b1712',op:'50% 60%'}],
['polonya','İlk kıranlar Polonyalı',{f:'camda',alt:'Camın ardında bir Enigma',yer:'ust',p:'Marian Rejewski, Aralık 1932’de makineyi hiç görmeden çarkların tellerini hesapladı.',c:'#e6b7a9',y:'#2a0f0a',op:'50% 60%'}],
['bombe','Makineyi makine kırdı',{f:'tambur',alt:'Bombe makinesinin bakır halkalı tamburu',p:'Bombe bir ton ağırlığındaydı, bütün gün olası ayarları denerdi. Yaklaşık 211 tane yapıldı.',c:'#c9571f',op:'50% 50%'}],
['turing','Turing yalnız değildi',{f:'turing',alt:'Alan Turing’in taş levhalardan yapılmış heykeli, önünde Enigma',yer:'ust',p:'Bletchley Park’ta 1945’te 9.000’e yakın kişi çalışıyordu. Dörtte üçü kadındı.',c:'#c9ccd2',y:'#16181c',op:'46% 6%'}],
['deniz','Ağa takılan daktilo',{f:'bilim',alt:'Müzede fişleri takılı bir Enigma',p:'2020’de dalgıçlar Baltık’ta “eski daktilo” sandıkları bir Enigma çıkardı. Fotoğraftaki Londra’da, müzede.',c:'#1d4b5c',op:'40% 60%'}],
['zaman','Defter',{h:'Enigma defteri',zaman:[['1918','Arthur Scherbius patent başvurusu yaptı.'],['1932','Rejewski çarkları çözdü.'],['Temmuz 1939','Polonyalılar bildiklerini İngiliz ve Fransızlara verdi.'],['Mart 1940','İlk Bombe çalıştı.'],['Mayıs 1941','İngiliz gemisi Bulldog, U-110’dan bir Enigma aldı.'],['1974','Sır yaklaşık 30 yıl sonra açıldı.'],['2013','Turing’e kraliyet affı çıktı.']]}],
['sss','Merak edilenler',{sss:[['Enigma ne işe yarardı?','Alman ordusu telsiz mesajlarını onunla şifrelerdi. Düşman mesajı duysa bile anlayamazdı.'],['Kırılması neden önemliydi?','İngilizler Alman denizaltılarının yerini mesajlardan öğrendi. Yük gemileri onlardan uzak yollara yönlendirildi ve birçok gemi kurtuldu.'],['Enigma’yı Turing mi kırdı?','Tek başına değil. Önce Polonyalılar kırdı, sonra binlerce kişi çalıştı.'],['Nasıl çözülür?','Aynı ayarı kur, şifreyi yaz. Düz yazı çıkar.'],['Neden kırıldı?','Askerler hep aynı kalıpları yazdı. Her sabahki hava raporunda “hava” sözcüğü beklenirdi.'],['Savaşı kısalttı mı?','“En az iki yıl” diyen tarihçi var, karşı çıkan da var.'],['Kaç tane kaldı?','Yaklaşık 300 tanesi biliniyor. Biri 2019’da 800.000 dolara satıldı.'],['Bugün güvenli mi?','Hayır. 2017’de kiralık bilgisayarlar 13 dakikada kırdı.']]}],
['son','Sıra sende',{f:'daktilo',alt:'Londra’daki Churchill Müzesi’nde bir Enigma',p:'Üç harflik anahtarını yalnız arkadaşına söyle. Şifreyi herkes görebilir.',c:'#15130f',op:'50% 60%',son:1}]
],{k:['Çark telleri: Crypto Museum ve Wikipedia, Enigma rotor details','1941 mesajı: Franklin Heath, Enigma Sample Messages','Ayar sayısı: Wolfram MathWorld','Pyry buluşması: GCHQ','Marian Rejewski, Wikipedia','Bletchley Park ve The National Museum of Computing','2017 denemesi: Enigma Pattern şirketi','Alman Patent Ofisi (DPMA) ve HistoryNet: Enigma'],
n:'Karttaki makine gerçek tellerle çalışır: I, II, III. çark, B yansıtıcısı. Fiş tablosu takılmadı. 1930 ve 1941’den iki tarihî mesajı doğru çözdüğü denendi. Ç, Ğ, İ, Ö, Ş, Ü yerine C, G, I, O, S, U yazılır, boşluk yerine X konur.',
f:['Kapak: Fleeting Shadow, Flickr, CC BY','İki makine ve müzedeki makine: David Holt, Flickr, CC BY-SA','Yedek çarklar: Luiyo, Flickr, CC BY-SA','Parmak ve tambur: brewbooks, Flickr, CC BY-SA','Camdaki makine, Turing heykeli: Cargo Cult, Flickr, CC BY. Heykel: Stephen Kettle','Son sayfa: Loz Flowers, Flickr, CC BY-SA'],
fn:'Fotoğraflar yapay zekâ ile büyütüldü, küçük yazılar bozulmuş olabilir.'});
/* başlık: telgraf bandı parçaları */
$$('.foto .pn h2').forEach(h=>{h.innerHTML=h.textContent.split(' ').reduce((a,w)=>{const s=a.at(-1);if(s&&(s+' '+w).length<=13)a[a.length-1]=s+' '+w;else a.push(w);return a},[]).map((w,i)=>`<span style="rotate:${[-1.2,.7,-.5][i%3]}deg">${w}</span>`).join('<br>')});

const D={k:[0,3,0],m:'',s:'',e:null,t:0,mes:0,no:0},lam={},tus={};let M;
$$('#lamba i').forEach(e=>lam[e.dataset.h]=e);$$('#tuslar button').forEach(e=>tus[e.dataset.h]=e);
/* çarklar */
const CK=$('#cark');CK.innerHTML=[0,1,2].map(i=>`<div class="ck" role="spinbutton" tabindex="0" aria-label="${i+1}. çark"><div class="pul"></div></div>`).join('');const ck=$$('.ck').map(e=>({e,p:$('.pul',e),a:0,v:0}));
const cizCark=()=>ck.forEach((c,i)=>{const y=c.v,n=Math.round(y),f=y-n;let h='';for(let k=-2;k<=2;k++){const a=(k-f)*31;h+=`<b style="transform:rotateX(${-a}deg) translateZ(1.55em);opacity:${Math.max(0,Math.cos(a*Math.PI/180)**2)}">${hf_(((n+k)%26+26)%26)}</b>`}if(c.h!==h){c.h=h;c.p.innerHTML=h}c.e.setAttribute('aria-valuetext',hf_(((n%26)+26)%26))});
const hedef=()=>D.e?D.e.p:D.k;
function kurk(){D.e=new Enigma(D.k.map(hf_).join(''));D.m='';D.s='';bant()}
const beslik=s=>s.replace(/(.{5})(?=.)/g,'$1 ');
function bant(){const bos=!D.m;$('#b1').textContent=bos?'':beslik(D.m);$('#b2').textContent=bos?'':beslik(D.s);$('#ed').classList.toggle('bos',bos);dal($('#eb'),bos?`Çarkları çevir, anahtarın olsun: ${D.k.map(hf_).join('')}. Sonra yaz.`:`Anahtarın ${D.k.map(hf_).join('')}`);for(const e of[$('#b1'),$('#b2')])e.scrollLeft=1e4;$('#bant').classList.toggle('bos',bos)}
function yak(h){Object.values(lam).forEach(e=>e.classList.remove('y'));lam[h].classList.add('y');clearTimeout(D.sn);D.sn=setTimeout(()=>lam[h].classList.remove('y'),650)}
const tik=()=>{Ses.vur(190,1.2,.5,.07,'lowpass');Ses.vur(2300,2,.16,.04);Ses.vur(900,3,.14,.05,'bandpass',.05)};
function bas(h,oto){if(D.mes&&!oto)return;if(D.m.length>=60)return;tik();navigator.vibrate?.(8);const q=D.e.bas(h);D.m+=h;D.s+=q;const b=tus[h];b.classList.add('b');setTimeout(()=>b.classList.remove('b'),110);yak(q);bant()}
$('#tuslar').addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(b){Ses.ac();e.preventDefault();bas(b.dataset.h)}});
$('#tuslar').addEventListener('click',e=>{const b=e.target.closest('button');if(b&&e.detail===0)bas(b.dataset.h)});
/* çark sürükleme: anahtarı değiştirir, mesaj baştan başlar */
ck.forEach((c,i)=>{let s=null;const koy=n=>{n=((n%26)+26)%26;if(n===D.k[i])return;D.k[i]=n;Ses.vur(1700,4,.12,.03);kurk()};
  c.e.addEventListener('pointerdown',e=>{if(D.mes)return;s=[e.clientY,D.k[i],0];if(D.m)kurk();try{c.e.setPointerCapture(e.pointerId)}catch(_){}} );
  c.e.addEventListener('pointermove',e=>{if(!s)return;const d=(s[0]-e.clientY)/22;s[2]=Math.max(s[2],Math.abs(d));koy(s[1]+Math.round(d))});
  c.e.addEventListener('pointerup',()=>{if(s&&s[2]<.4)koy(D.k[i]+1);s=null});c.e.addEventListener('pointercancel',()=>s=null);
  c.e.addEventListener('keydown',e=>{const y={ArrowUp:1,ArrowDown:-1}[e.key];if(y&&!D.mes){e.preventDefault();e.stopPropagation();koy(D.k[i]+y)}})});
$('#esil').onclick=()=>{D.no++;D.mes=0;kurk()};
/* geri çöz: aynı anahtar, şifre tuşlanır, düz yazı lambalarda */
$('#ecoz').onclick=async()=>{if(D.mes||!D.m)return;const no=++D.no,s=D.s;D.mes=1;dal($('#eb'),'Aynı anahtar, şifre yeniden tuşlanıyor');D.e=new Enigma(D.k.map(hf_).join(''));D.m='';D.s='';await bekle(700);for(const h of s){if(no!==D.no)return;bas(h,1);await bekle(sakin?30:Math.max(130,330-s.length*5))}if(no!==D.no)return;D.mes=0;dal($('#eb'),'İşte mesajın. Arkadaşın da böyle okuyacak.');const m=D.s;D.e=new Enigma(D.k.map(hf_).join(''));D.s=D.e.yaz(m);D.m=m};
$('#egon').onclick=()=>{if(D.mes||!D.s)return;const s=D.s;Afis.ac(async(x,W,H)=>{await Promise.all([document.fonts.load('90px "Special Elite"','Şİğ'),document.fonts.load('700 34px "Archivo Narrow"','Şİğ')]).catch(()=>0);
  x.fillStyle='#15130f';x.fillRect(0,0,W,H);const im=$('#kapak .f');if(im.naturalWidth){const k=Math.max(W/im.naturalWidth,1060/im.naturalHeight);x.globalAlpha=.9;x.drawImage(im,(W-im.naturalWidth*k)/2,0,im.naturalWidth*k,im.naturalHeight*k);x.globalAlpha=1}
  x.save();x.translate(W/2,1190);x.rotate(-.018);x.shadowColor='#000a';x.shadowBlur=50;x.shadowOffsetY=20;x.fillStyle='#efe5cc';x.fillRect(-480,-610,960,1190);x.shadowColor='#0000';x.strokeStyle='#1b171233';x.lineWidth=2;for(let y=-380;y<540;y+=74){x.beginPath();x.moveTo(-430,y);x.lineTo(430,y);x.stroke()}
  x.fillStyle='#b3261a';x.textAlign='center';x.font='100px "Special Elite"';x.fillText('GİZLİ MESAJ',0,-450);x.fillStyle='#1b1712';const n=s.length,f=n<=15?118:n<=30?100:82;x.font=f+'px "Special Elite"';const G=s.match(/.{1,5}/g),kac=f>100?2:3,L=[];for(let i=0;i<G.length;i+=kac)L.push(G.slice(i,i+kac).join('  '));L.forEach((l,i)=>x.fillText(l,0,-260+i*f*1.28));
  x.font='700 40px "Archivo Narrow"';x.fillText('Pangea’da Enigma’yı aç. Anahtarı kur, bu harfleri yaz.',0,440,880);x.fillStyle='#b3261a';x.font='62px "Special Elite"';x.fillText('Anahtarı bana sor.',0,524);x.restore()},'gizli-mesaj');
  dal($('#afis p'),`Anahtarın ${D.k.map(hf_).join('')}. Onu ayrıca söyle.`)};

/* 1941 mesajı */
const GS='EDPUDNRGYSZRCXNUYTPOMRMBOFKTBZREZKMLXLVEFGUEYSIOZVEQMIKUBPMMYLKLTTDEISMDICAGYKUACTCDOMOHWXMUUIAUBSTSLRNBZSZWNRFXWFYSSXJZVIJHIDISHPRKLKAYUPADTXQSPINQMATLPIFSVKDASCTACDPBOPVHJK',GD=new Enigma('BLA',{r:['II','IV','V'],h:[2,21,12],f:'AV BS CG DL FU HZ IN KM OW RX'}).yaz(GS);
const gm=$('#gm');gm.innerHTML=[...GS].slice(0,120).map((h,i)=>`<i>${h}</i>`+(i%5===4?' ':'')).join('');const gi=$$('i',gm);
async function coz(){const no=++D.no;gi.forEach((e,i)=>{e.textContent=GS[i];e.className=''});$('#ga').classList.remove('g');await bekle(sakin?0:900);for(let i=0;i<gi.length;i++){if(no!==D.no)return;gi[i].textContent=GD[i];gi[i].className='c';if(i%2===0){Ses.vur(2100,3,.05,.03);await bekle(sakin?0:42)}}$('#ga').classList.add('g')}

const gc=$('#gecis'),gx=gc.getContext('2d');
M=new Motor({sn:{
  makine:{oyun:1,gir(){D.no++;D.mes=0;if(!D.e||!D.m)kurk();ck.forEach((c,i)=>c.v=hedef()[i])},cik(){D.no++;D.mes=0},her(t,dt){const h=hedef();ck.forEach((c,i)=>{let f=((h[i]-c.v)%26+26)%26;if(f>13)f-=26;c.v+=Math.abs(f)<.004?f:f*Math.min(1,dt*16)});cizCark()},
    tus(e){const h=e.key.toLocaleUpperCase('tr').replace(/[ÇĞİÖŞÜ]/g,q=>({Ç:'C',Ğ:'G',İ:'I',Ö:'O',Ş:'S',Ü:'U'}[q]));if(/^[A-Z]$/.test(h)){bas(h);return true}if(e.key==='Backspace'){kurk();return true}}},
  gercek:{gir(){gi.forEach((e,i)=>{e.textContent=GS[i];e.className=''});$('#ga').classList.remove('g')},bas:coz,cik(){D.no++}}
},
/* geçiş: sayfa altı çarka bölünür, her dilim harflerin üstünden yuvarlanıp yeni sayfada durur */
gec:!sakin&&(async function(e,n,yon,degis){const o=Math.min(devicePixelRatio||1,1.5),W=gc.width=Math.round(this.W*o),H=gc.height=Math.round(this.H*o),A=this.resim(e,o);const N=6,g=W/N,b=H/7,T=H*1.0,ts=[0,1,2,3,4,5].map(()=>R()*26|0);let B=null;
  const son=new Array(N).fill(0),ciz=p=>{gx.fillStyle='#0b0a08';gx.fillRect(0,0,W,H);for(let i=0;i<N;i++){const q=kis((p*1.34-(yon>0?i:N-1-i)*.068)),u=q<.5?4*q*q*q:1-Math.pow(-2*q+2,3)/2,y=-yon*u*(H+T);gx.save();gx.beginPath();gx.rect(i*g,0,Math.ceil(g),H);gx.clip();const x0=i*g;
      if(y>-H&&y<H)gx.drawImage(A,x0,0,g,H,x0,y,g,H);const dy=yon>0?y+H:y-T;if(dy<H&&dy>-T){gx.fillStyle='#d9cda9';gx.fillRect(x0,dy,g,T);gx.fillStyle='#1b1712';gx.font=`${b*.62}px "Special Elite"`;gx.textAlign='center';gx.textBaseline='middle';for(let k=0;k<7;k++)gx.fillText(hf_(ts[i]+k),x0+g/2,dy+(k+.55)*b);gx.fillStyle='#1b171244';for(let k=0;k<=7;k++)gx.fillRect(x0,dy+k*b,g,1.5*o)}
      const ny=yon>0?y+H+T:y-T-H;if(B&&ny<H&&ny>-H)gx.drawImage(B,x0,0,g,H,x0,ny,g,H);
      if(u>0&&u<1){const l=gx.createLinearGradient(0,0,0,H);l.addColorStop(0,'#000c');l.addColorStop(.24,'#0000');l.addColorStop(.76,'#0000');l.addColorStop(1,'#000c');gx.globalAlpha=Math.min(1,Math.sin(u*Math.PI)*1.5);gx.fillStyle=l;gx.fillRect(x0,0,g,H);gx.globalAlpha=1}gx.fillStyle='#000';if(q>0&&q<1){gx.fillRect(x0,0,1.5*o,H)}gx.restore();const c=Math.floor(u*8);if(c!==son[i]){son[i]=c;Ses.vur(1500+i*120,4,.07,.03)}}};
  ciz(0);gc.style.display='block';degis();await new Promise(r=>requestAnimationFrame(r));B=this.resim(n,o);await oynat(950,ciz);gc.style.display='none'}),
boyut(){panoOlc()},
async on(){window.M=M=this;await Promise.all([document.fonts.load('40px "Special Elite"','Şİğ'),document.fonts.load('700 16px "Archivo Narrow"','ğş')]).catch(()=>0);kaynakBagla(this);kurk();this.boyut()}
});
