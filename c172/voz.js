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
const parar=()=>{ger++;if(aud){const a=aud;aud=null;try{a.pause();if(a._blob)URL.revokeObjectURL(a.src);a.src=''}catch(e){}}};
function tocar(src,u,blob){const a=new Audio(src);a._blob=blob;aud=a;
 const fim=()=>{if(aud!==a)return;aud=null;if(blob)URL.revokeObjectURL(src);try{u.onend&&u.onend({type:'end',utterance:u})}catch(e){}};
 const falha=()=>{if(aud!==a)return;aud=null;try{orig(u)}catch(e){}};
 a.onended=fim;a.onerror=falha;
 try{a.playbackRate=u.rate&&u.rate>0.5&&u.rate<2?u.rate:1}catch(e){}
 const p=a.play();if(p&&p.catch)p.catch(falha);
 setTimeout(()=>{try{u.onstart&&u.onstart({type:'start',utterance:u})}catch(e){}},0)}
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
      .catch(()=>{if(id===ger){try{orig(u)}catch(e){}}});
     return}
   }
   if(f){parar();++ger;tocar('voz/'+f,u,false);return}
   if(V.faltando.length<500)V.faltando.push({lang,papel,texto:norm(u.text)});
  }
 }catch(e){}
 return orig(u)};
S.cancel=function(){parar();return origCancel()};
try{const P=Object.getPrototypeOf(S),d=Object.getOwnPropertyDescriptor(P,'speaking');if(d&&d.get)Object.defineProperty(S,'speaking',{configurable:true,get(){return !!aud||d.get.call(S)}})}catch(e){}
})();
