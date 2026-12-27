/* Enigma I / M3: I-II-III, yansıtıcı B. Gerçek teller; çift adım dahil. */
'use strict';
const EN_={I:['EKMFLGDQVZNTOWYHXUSPAIBRCJ','Q'],II:['AJDKSIRUXBLHWTMCQGZNPYFVOE','E'],III:['BDFHJLCPRTXVZNYEIWGAKMUSQO','V'],IV:['ESOVPZJAYQUIRHXLNFTGKDCMWB','J'],V:['VZBRGITYUPSDNHLXAWMJQOFECK','Z']},EY={A:'EJMZALYXVBWFCRQUONTSPIKHGD',B:'YRUHQSLDPXNGOKMIEBFZCWVJAT'};
const no_=h=>h.charCodeAt(0)-65,hf_=n=>String.fromCharCode(65+(n%26+26)%26);
class Enigma{constructor(yer='AAA',{r=['I','II','III'],y='B',h=[1,1,1],f=''}={}){this.r=r.map(k=>EN_[k]);this.y=EY[y];this.h=h.map(v=>v-1);this.p=[...yer].map(no_);this.f={};for(const k of f.split(' ').filter(Boolean)){this.f[k[0]]=k[1];this.f[k[1]]=k[0]}}
  get yer(){return this.p.map(hf_).join('')}
  adim(){const[s,o,g]=this.p,c=i=>hf_(this.p[i])===this.r[i][1],co=c(1),cg=c(2);if(co){this.p[0]=(s+1)%26;this.p[1]=(o+1)%26}else if(cg)this.p[1]=(o+1)%26;this.p[2]=(g+1)%26}
  bas(q){this.adim();q=this.f[q]||q;let x=no_(q);const g=(i,x,t)=>{const k=this.p[i]-this.h[i],a=((x+k)%26+26)%26,b=t?this.r[i][0].indexOf(hf_(a)):no_(this.r[i][0][a]);return((b-k)%26+26)%26};for(const i of[2,1,0])x=g(i,x,0);x=no_(this.y[x]);for(const i of[0,1,2])x=g(i,x,1);q=hf_(x);return this.f[q]||q}
  yaz(m){return[...m].map(q=>this.bas(q)).join('')}}
