/* NEOSIMBR — maestro de voz: toca o MP3 gravado (vozes Azure) quando existe; senão usa a voz do navegador */
(function(){
const S=window.speechSynthesis;if(!S||window.NEO_VOZ)return;
const orig=S.speak.bind(S),origCancel=S.cancel.bind(S);
let MAN=null,aud=null;
const lista=()=>fetch('voz/index.json',{cache:'no-cache'}).then(r=>r.ok?r.json():{});
lista().then(j=>{MAN=j||{}}).catch(()=>{MAN={}});
const norm=s=>String(s==null?'':s).replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
const fnv=s=>{let x=0x811c9dc5;for(const b of new TextEncoder().encode(s)){x^=b;x=Math.imul(x,0x01000193)>>>0}return ('0000000'+x.toString(16)).slice(-8)};
const key=(lang,txt,papel)=>fnv(String(lang||'pt').slice(0,2).toLowerCase()+'|'+(papel||'')+'|'+norm(txt));
let ger=0;
/* No celular o som só toca se nascer de um toque na tela. Um único tocador, liberado no primeiro toque, serve para todas as falas. */
const MUDO='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=',T=new Audio();T.setAttribute('playsinline','');T.preload='auto';let livre=0,abrindo=0,espera=null,avis=null;
const solta=()=>{if(T._url){URL.revokeObjectURL(T._url);T._url=''}};
const some=()=>{espera=null;if(avis){avis.remove();avis=null}};
const parar=()=>{ger++;some();if(aud){aud=null;try{T.pause()}catch(e){}solta()}};
const conta=u=>1500+norm(u.text).length*80,acaba=u=>{try{u.onend&&u.onend({type:'end',utterance:u})}catch(e){}};
/* voz do navegador com proteção: se ela não falar, a aula segue em vez de ficar esperando */
const nativa=u=>{const id=ger,f0=u.onend,s0=u.onstart;let foi=0,ini=0;const fim=e=>{if(foi)return;foi=1;clearTimeout(k);u.onend=f0;try{f0&&f0.call(u,e||{type:'end',utterance:u})}catch(x){}};u.onend=fim;u.onstart=e=>{ini=1;try{s0&&s0.call(u,e)}catch(x){}};
 const k=setTimeout(()=>{if(ini||id!==ger){if(id===ger)setTimeout(fim,conta(u)*2);return}fim()},2500);try{return orig(u)}catch(e){fim()}};
const pede=()=>{if(avis||!document.body)return;const en=/^en/.test((espera&&espera.u.lang)||document.documentElement.lang||'');avis=document.createElement('button');avis.type='button';avis.textContent=en?'🔊 Tap to turn the sound on':'🔊 Toque para ligar o som';
 avis.style.cssText='position:fixed;left:50%;bottom:max(24px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:2147483000;min-height:56px;padding:0 26px;border:0;border-radius:28px;background:#ffd21f;color:#0a1c3a;font:700 18px Saira,Arial,sans-serif;box-shadow:0 8px 30px #000a;white-space:nowrap';document.body.append(avis)};
function toca1(src,u,blob){solta();if(blob)T._url=src;const id=ger,eu={u};aud=eu;T.muted=false;
 const vale=()=>aud===eu&&id===ger,fim=()=>{if(!vale())return;aud=null;clearTimeout(eu.k);solta();acaba(u)},falha=()=>{if(!vale())return;aud=null;clearTimeout(eu.k);nativa(u)};
 T.onended=fim;T.onerror=falha;T.src=src;try{T.playbackRate=u.rate&&u.rate>0.5&&u.rate<2?u.rate:1}catch(e){}
 const anda=()=>{livre=1;eu.k=setTimeout(fim,((isFinite(T.duration)&&T.duration>0?T.duration/(T.playbackRate||1)*1000:conta(u)*2)+4000))};
 const p=T.play();if(p&&p.then)p.then(()=>{if(vale())anda()},e=>{if(!vale())return;if(e&&e.name==='NotAllowedError'){livre=0;espera={u,eu,tenta:()=>{const q=T.play();q&&q.then&&q.then(()=>{if(vale()){some();anda()}},()=>{})}};pede()}else if(!e||e.name!=='AbortError')falha()});
 setTimeout(()=>{try{u.onstart&&u.onstart({type:'start',utterance:u})}catch(e){}},0)}
const tocar=toca1;
/* primeiro toque: libera o tocador; se havia uma fala esperando, toca */
const toque=()=>{if(espera)return espera.tenta();if(livre||abrindo||aud)return;abrindo=1;const g0=ger;try{T.src=MUDO;const p=T.play();const ok=()=>{abrindo=0;livre=1;if(g0===ger&&!aud){try{T.pause()}catch(e){}}T.muted=false},no=()=>{abrindo=0;T.muted=false};p&&p.then?p.then(ok,no):ok()}catch(e){abrindo=0}};
for(const n of['touchend','pointerup','click','keydown'])addEventListener(n,toque,{capture:true,passive:true});
const V=window.NEO_VOZ={key,faltando:[],on:true,falando:()=>!!aud};
S.speak=function(u){
 const papel=window.NEO_VOZ_PAPEL||'';window.NEO_VOZ_PAPEL='';
 try{
  if(V.on&&u&&MAN){
   const lang=u.lang||document.documentElement.lang||'pt';
   let f=MAN[key(lang,u.text,papel)];if(!f&&papel)f=MAN[key(lang,u.text,'')];
   if(f&&/\.nsv$/.test(f)){
    if(!window.NEO_VOZ_KEY)f=null;   /* áudio do curso pago: cifrado; sem a chave do aluno, usa a voz do navegador */
    else{parar();const id=++ger;
     const pega=n=>fetch('voz/'+n).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>crypto.subtle.decrypt({name:'AES-GCM',iv:new Uint8Array(b,0,12)},window.NEO_VOZ_KEY,new Uint8Array(b,12)));
     /* não achou: a voz pode ter sido trocada com a página aberta; busca a lista de novo e tenta mais uma vez */
     const de_novo=()=>lista().then(j=>{const k=Object.keys(MAN).find(q=>MAN[q]===f);if(j&&Object.keys(j).length)MAN=j;const n=k&&MAN[k];if(!n)throw 0;return pega(n)});
     pega(f).catch(de_novo)
      .then(pt=>{if(id!==ger)return;tocar(URL.createObjectURL(new Blob([pt],{type:'audio/mpeg'})),u,true)})
      .catch(()=>{if(id===ger){nativa(u)}});
     return}
   }
   if(f){parar();++ger;tocar('voz/'+f,u,false);return}
   if(V.faltando.length<500)V.faltando.push({lang,papel,texto:norm(u.text)});
  }
 }catch(e){}
 parar();return nativa(u)};
S.cancel=function(){parar();return origCancel()};
try{const P=Object.getPrototypeOf(S),d=Object.getOwnPropertyDescriptor(P,'speaking');if(d&&d.get)Object.defineProperty(S,'speaking',{configurable:true,get(){return !!aud||d.get.call(S)}})}catch(e){}
})();
