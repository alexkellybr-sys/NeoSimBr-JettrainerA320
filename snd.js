/* NEOSIMBR — sons de alerta estilo Airbus, sintetizados (criados pela NEOSIMBR, sem gravações de terceiros) */
window.NEO_SND=(function(){
 let ctx=null;const AC=()=>{if(!ctx)ctx=new (window.AudioContext||window.webkitAudioContext)();if(ctx.state!=='running')ctx.resume().catch(()=>{});return ctx};
 /* parâmetros ajustáveis (a página sons.html permite afinar e copiar os valores) */
 const P={
  crc:{f:1340,rate:0.27,dec:0.45,vol:0.55},
  chime:{f:1340,dec:1.1,vol:0.6},
  cav:{f:392,step:0.11,vol:0.45},
  click:{f:2600,gap:0.12,vol:0.6},
  cchord:{f:523.25,dur:1.5,vol:0.35},
  cricket:{f:4200,rate:0.24,vol:0.35},
  buzz:{f:420,dur:0.9,vol:0.35},
  horn:{f:440,on:0.55,off:0.25,vol:0.4},
  dingdong:{f1:1100,f2:880,vol:0.5}
 };
 let loops={};
 const out=v=>{const c=AC(),g=c.createGain();g.gain.value=v;g.connect(c.destination);return g};
 /* sino: parciais inarmônicos com decaimento exponencial (som de "chime" de cockpit) */
 function bell(t,f,dec,vol,dst){const c=AC();[[1,1],[2.01,0.45],[2.76,0.28],[4.07,0.16],[5.43,0.08]].forEach(([m,a])=>{const o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=f*m;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol*a,t+0.004);g.gain.exponentialRampToValueAtTime(0.0001,t+dec*(1.2-m*0.12));o.connect(g).connect(dst);o.start(t);o.stop(t+dec+0.05)})}
 function tone(t,f,d,type,vol,dst,att=0.01){const c=AC(),o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+att);g.gain.setValueAtTime(vol,t+Math.max(att,d-0.03));g.gain.linearRampToValueAtTime(0,t+d);o.connect(g).connect(dst);o.start(t);o.stop(t+d+0.02)}
 const S={
  chime(){const c=AC(),p=P.chime;bell(c.currentTime+0.02,p.f,p.dec,p.vol,out(1))},
  crc(){stop('crc');const p=P.crc,dst=out(1);let n=0;const tick=()=>{const c=AC();bell(c.currentTime+0.01,p.f,p.dec,p.vol,dst);n++};tick();loops.crc=setInterval(tick,p.rate*1000)},
  cav(){const c=AC(),p=P.cav,dst=out(1);const seq=[1,1.335,1.682,2,1.682,2];let t=c.currentTime+0.02;seq.forEach((m,i)=>{const d=i===seq.length-1?0.5:p.step;['sawtooth','square'].forEach((ty,k)=>tone(t,p.f*m*(k?1.003:1),d,ty,p.vol*(k?0.12:0.22),dst,0.008));t+=p.step+0.02})},
  click(){const c=AC(),p=P.click,dst=out(1);for(let i=0;i<3;i++){const t=c.currentTime+0.02+i*p.gap;tone(t,p.f,0.025,'square',p.vol,dst,0.001);tone(t,p.f*0.5,0.03,'triangle',p.vol*0.6,dst,0.001)}},
  cchord(){const c=AC(),p=P.cchord,dst=out(1);[1,1.26,1.498,2].forEach(m=>tone(c.currentTime+0.02,p.f*m,p.dur,'sine',p.vol,dst,0.03))},
  cricket(){stop('cricket');const p=P.cricket,dst=out(1);const tick=()=>{const c=AC();for(let i=0;i<3;i++)tone(c.currentTime+i*0.035,p.f,0.022,'square',p.vol*0.5,dst,0.002)};tick();loops.cricket=setInterval(tick,p.rate*1000*4);
   try{if(window.speechSynthesis){const u=new SpeechSynthesisUtterance('STALL');u.lang='en-US';u.rate=1;loops.stallv=setInterval(()=>{speechSynthesis.cancel();speechSynthesis.speak(new SpeechSynthesisUtterance('STALL'))},2000);speechSynthesis.speak(u)}}catch(e){}},
  buzz(){const c=AC(),p=P.buzz,dst=out(1);tone(c.currentTime+0.02,p.f,p.dur,'square',p.vol*0.5,dst,0.005);tone(c.currentTime+0.02,p.f*1.5,p.dur,'sawtooth',p.vol*0.15,dst,0.005)},
  horn(){stop('horn');const p=P.horn,dst=out(1);const tick=()=>{const c=AC();tone(c.currentTime+0.01,p.f,p.on,'sawtooth',p.vol*0.4,dst,0.01);tone(c.currentTime+0.01,p.f*1.25,p.on,'square',p.vol*0.15,dst,0.01)};tick();loops.horn=setInterval(tick,(p.on+p.off)*1000)},
  dingdong(){const c=AC(),p=P.dingdong,dst=out(1);bell(c.currentTime+0.02,p.f1,0.9,p.vol,dst);bell(c.currentTime+0.55,p.f2,1.2,p.vol,dst)}
 };
 function stop(k){const ks=k?[k]:Object.keys(loops);ks.forEach(x=>{clearInterval(loops[x]);delete loops[x]});if(!k||k==='cricket'){clearInterval(loops.stallv);delete loops.stallv;try{speechSynthesis.cancel()}catch(e){}}}
 /* sons reais enviados pelo Alex (arquivos em snd/) */
 const W={};const wav=(n,loop)=>{try{let a=W[n];if(!a){a=W[n]=new Audio('snd/'+n+'.mp3');a.preload='auto'}a.loop=!!loop;a.currentTime=0;a.play().catch(()=>{})}catch(e){}};const wavStop=n=>{const a=W[n];if(a){a.pause();a.currentTime=0}};
 return {wav,wavStop,P,play:(k)=>S[k]&&S[k](),stop,ac:AC};
})();
