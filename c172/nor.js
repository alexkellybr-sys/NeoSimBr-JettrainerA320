/* NEOSIMBR — Procedimentos normais (bloco 2): motor comum das lições.
   Cada lição (NOR_DATA[k]) tem módulos com cenas: texto + quem faz (PF/PM/CM1/CM2) + vista (painel com foto ou documento)
   + itens destacados em amarelo + ações que o aluno executa. Também: prática do fluxo, exercícios, resumo/checklist,
   glossário PT/EN e manual NEOSIMBR no formato FCOM (PRO-NOR-SOP). Texto próprio da NEOSIMBR. */
window.NOR_NEO=(function(){
 const YH='#ffd21f';
 let L='pt',root=null,K=null,D=null,mode='C',mi=0,si=0,st={},hl=[],need=[],done=[],msg='',ex=0,eAns=null,pIdx=0,pErr=0,pT0=0,autoSay=true;
 const x=o=>o==null?'':typeof o==='string'?o:(o[L]||o.pt||'');
 const T={mods:['Módulos','Modules'],prac:['Prática do fluxo','Flow practice'],ex:['Exercícios','Exercises'],sum:['Resumo / checklist','Summary / checklist'],gl:['Glossário','Glossary'],man:['Manual NEOSIMBR (FCOM)','NEOSIMBR manual (FCOM)'],
  next:['Próximo','Next'],prev:['Anterior','Previous'],say:['Ouvir','Listen'],stop:['Parar','Stop'],auto:['Narração automática','Auto narration'],your:['Sua vez: execute no painel o que está destacado.','Your turn: perform the highlighted action on the panel.'],
  okstep:['Certo.','Correct.'],wrong:['Não é este. ','Not this one. '],done:['Módulo concluído','Module complete'],pstart:['Execute o fluxo na ordem certa, sem dica. O relógio mostra seu tempo.','Perform the flow in the right order, without hints. The clock shows your time.'],
  pfin:['Fluxo completo!','Flow complete!'],errs:['erros','errors'],time:['tempo','time'],again:['Refazer','Again'],check:['Responder','Answer'],right:['Correto!','Correct!'],bad:['Incorreto. ','Incorrect. '],
  role:['Quem faz','Who does it'],search:['Buscar termo…','Search term…'],note:['Curso NEOSIMBR baseado no estudo dos procedimentos Airbus (FCOM/FCTM) e nas cartas do DECEA. Use sempre os procedimentos e as cartas vigentes do seu operador.','NEOSIMBR course based on the study of Airbus procedures (FCOM/FCTM) and DECEA charts. Always use your operator current procedures and charts.']};
 const t=k=>((D&&D.lab&&D.lab[k])||T[k]||[k,k])[L==='en'?1:0];
 const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const H=id=>hl.includes(id)||need.includes(id)&&!done.includes(id);
 /* ---------- narração ---------- */
 const speak=s=>{try{const S=window.speechSynthesis;if(!S)return;S.cancel();const u=new SpeechSynthesisUtterance(String(s).replace(/<[^>]+>/g,' '));u.lang=L==='en'?'en-US':'pt-BR';u.rate=1.02;S.speak(u)}catch(e){}};
 const hush=()=>{try{window.speechSynthesis&&window.speechSynthesis.cancel()}catch(e){}};
 /* ---------- vistas (painéis com foto e documentos) ---------- */
 const P=()=>window.PHOT;
 const ROLEC={PF:'#5ad1ff',PM:'#ffb547',CM1:'#7CFC9A',CM2:'#c9a7ff',CREW:'#e8edf1',CAPT:'#7CFC9A',CMT:'#7CFC9A',FO:'#c9a7ff'};
 /* item de painel genérico: pb (botão iluminado), sw (chave/posições), zone (área) */
 function item(it){const p=P();const v=st[it.id];
  if(it.type==='pb'){const topOn=it.top?(typeof it.topOn==='function'?it.topOn(st):!!st[it.id+'_t']):0;const botOn=typeof it.botOn==='function'?it.botOn(st):(it.botWhen!==undefined?v===it.botWhen:!!v);
   return p.pb(H,it.id,it.x,it.y,it.w,it.h,it.top||'',topOn,it.bot||'',botOn,it.botCol||'#fff',{topCol:it.topCol})}
  if(it.type==='sw'){const pos=it.pos;return `<g data-id="${it.id}" class="sym"><rect x="${it.x}" y="${it.y}" width="${it.w}" height="${it.h}" rx="6" fill="#ffffff01"/>${p.hl(H(it.id),it.x-3,it.y-3,it.w+6,it.h+6)}</g>`+p.chip(it.cx!=null?it.cx:it.x+it.w/2,it.cy!=null?it.cy:it.y-10,String(v!=null?v:pos[0]),it.col)}
  if(it.type==='lev'){const pos=v===it.up?'up':v===it.mid?'mid':'dn';return p.lev(it.img,it.lx,it.ly,it.hw,it.ln,pos)+`<g data-id="${it.id}" class="sym"><rect x="${it.x}" y="${it.y}" width="${it.w}" height="${it.h}" rx="6" fill="#ffffff01"/>${p.hl(H(it.id),it.x-3,it.y-3,it.w+6,it.h+6)}</g>`+p.chip(it.cx,it.cy,String(v))}
  if(it.type==='knob'){const a=(it.angs||{})[v]??0;return p.still(it.img,it.cx-it.S/2,it.cy-it.S/2,it.S,a,it.cx,it.cy)+`<g data-id="${it.id}" class="sym"><circle cx="${it.cx}" cy="${it.cy}" r="${it.S*0.45}" fill="#ffffff01"/>${H(it.id)?`<circle class="hlp" cx="${it.cx}" cy="${it.cy}" r="${it.S*0.48}" fill="#ffd21f22" stroke="${YH}" stroke-width="5"/>`:''}</g>`+p.chip(it.cx,it.chy!=null?it.chy:it.cy+it.S*0.6,String(v))}
  if(it.type==='lcd')return p.lcd(it.x,it.y,it.w,it.h,typeof it.txt==='function'?it.txt(st):it.txt);
  return `<g data-id="${it.id}" class="sym"><rect x="${it.x}" y="${it.y}" width="${it.w}" height="${it.h}" rx="6" fill="#ffffff01"/>${p.hl(H(it.id),it.x-3,it.y-3,it.w+6,it.h+6)}</g>`+(it.lab&&H(it.id)?p.chip(it.x+it.w/2,it.y+it.h+14,x(it.lab),'#ffd21f'):'')}
 function view(k){const V=(window.NOR_VIEWS||{})[k];if(!V)return '';
  if(V.html)return V.html(st,H,L);
  const inner=(V.extra?`<g pointer-events="none">${V.extra(st,H,L)}</g>`:'')+(V.items||[]).slice().sort((a,b)=>(a.type==='zone'?0:1)-(b.type==='zone'?0:1)).map(item).join('');
  return `<p class="note" style="margin:0 0 4px">${x(V.cap)}</p><div style="max-width:${V.maxw||2000}px;margin:0 auto">`+P().svg(V.img,V.w,V.h,inner,x(V.cap)||k,0,'',V.vb)+'</div>';}
 /* ---------- ações ---------- */
 const ALLIT=()=>{const m={};Object.values(window.NOR_VIEWS||{}).forEach(V=>(V.items||[]).forEach(it=>m[it.id]=it));return m};
 function act(id){const it=ALLIT()[id];if(it){if(it.type==='pb')st[id]=!st[id];else if(it.type==='sw'||it.type==='lev'||it.type==='knob'){const pos=it.pos;const i=pos.indexOf(st[id]);st[id]=pos[(i+1)%pos.length]}}
  if(it&&it.on)it.on(st,id);Object.values(window.NOR_ON||{}).forEach(f=>{try{f(st,id)}catch(e){}})}
 /* ---------- render ---------- */
 const curScene=()=>D.M[mi].scenes[si];
 function enter(i){const m=D.M[mi];if(i<0||i>=m.scenes.length)return;si=i;const sc=m.scenes[si];
  if(si===0){st=Object.assign({},D.base||{},m.base||{})}
  if(sc.s)Object.assign(st,sc.s);hl=sc.hl||[];need=sc.need||[];done=[];msg='';render();if(typeof sc.onEnter==='function'){try{sc.onEnter(st)}catch(e){}}if(autoSay)speak(x(sc.t))}
 function head(){const b=(k,l,on)=>`<button data-mod="${k}" class="${on?'on':''}">${l}</button>`;
  if(D.demo)return `<div class="seg" style="margin-bottom:10px;flex-wrap:wrap">${D.M.map((m,i)=>b(i,x(m.name),mode==='C'&&mi===i)).join('')}${(D.locked||[]).map(n=>`<button data-lock="1" style="opacity:.55">🔒 ${x(n)}</button>`).join('')}<button data-lock="1" style="opacity:.55">🔒 ${t('prac')} · ${t('ex')} · ${t('man')}</button></div>`;
  return `<div class="seg" style="margin-bottom:10px;flex-wrap:wrap">${D.M.map((m,i)=>b(i,x(m.name),mode==='C'&&mi===i)).join('')}${b('P',t('prac'),mode==='P')}${b('E',t('ex'),mode==='E')}${b('S',t('sum'),mode==='S')}${b('G',t('gl'),mode==='G')}${b('F',t('man'),mode==='F')}</div>`}
 const demoCTA=()=>`<div class="card" style="margin-top:14px;border:2px solid ${YH}"><h3 style="margin:0 0 6px;color:${YH}">${L==='en'?'End of the free part':'Fim da parte grátis'}</h3><p style="margin:0 0 10px">${x(D.cta)||(L==='en'?'The rest of the lesson, the practice, the exercises and the FCOM-style manual are in the full course.':'O resto da aula, a prática, os exercícios e o manual no formato FCOM estão no curso completo.')}</p><button class="pri" data-h="buy">${L==='en'?'See packages and enroll':'Ver pacotes e me matricular'}</button></div>`;
 function roleTag(r){if(!r)return '';return r.split('+').map(z=>`<span style="display:inline-block;padding:2px 9px;border-radius:12px;font-weight:800;font-size:13px;background:${ROLEC[z]||'#ccc'};color:#0a1c3a;margin-right:4px">${z}</span>`).join('')}
 function render(){if(!root)return;let h=head();
  if(mode==='C'){const m=D.M[mi],sc=m.scenes[si],pend=need.filter(n=>!done.includes(n));
   h+=`<div class="row" style="justify-content:space-between;align-items:center;gap:8px"><b class="st">${si+1}/${m.scenes.length}${si===m.scenes.length-1&&!pend.length?' · '+t('done'):''}</b><span class="row" style="gap:6px"><button data-h="say">${t('say')}</button><button data-h="hush">${t('stop')}</button><label class="row" style="gap:6px;font-size:14px"><input type="checkbox" id="nr-auto" ${autoSay?'checked':''} style="width:18px;min-height:18px"> ${t('auto')}</label></span></div>
   <div class="nr-grid"><div><p class="say" style="font-size:18px;line-height:1.5;margin:8px 0">${sc.role?roleTag(sc.role)+' ':''}${x(sc.t)}</p>${sc.co?`<div class="card" style="padding:10px 14px;margin:8px 0;border-left:4px solid ${YH}"><b>${L==='en'?'Callout':'Callout'}:</b> ${sc.co.map(c=>`<div>${roleTag(c[0])} <i>"${esc(c[1])}"</i></div>`).join('')}</div>`:''}${sc.ck?`<div class="card" style="padding:10px 14px;margin:8px 0">${sc.ck.map(c=>`<div style="display:flex;justify-content:space-between;gap:10px;border-bottom:1px dotted #33507d;padding:3px 0"><span>${esc(c[0])}</span><b>${esc(c[1])}</b></div>`).join('')}</div>`:''}
   ${pend.length?`<p class="note" style="color:${YH}">${t('your')}</p>`:''}<p id="nr-msg" class="note">${msg}</p></div><div id="nr-right">${view(sc.v)}</div></div>
   <div class="row" style="justify-content:space-between;margin-top:12px"><button data-h="prev" ${si===0?'disabled':''}>‹ ${t('prev')}</button><button data-h="next" class="pri" ${pend.length||si===m.scenes.length-1?'disabled':''}>${t('next')} ›</button></div>`;
   if(D.demo&&si===m.scenes.length-1&&!pend.length){h+=mi<D.M.length-1?`<div class="card" style="margin-top:12px;border-left:4px solid ${YH}"><b>${L==='en'?'Part done!':'Parte concluída!'}</b> <button data-mod="${mi+1}" class="pri" style="margin-left:8px">${x(D.M[mi+1].name)} ›</button></div>`:demoCTA()}}
  else if(mode==='P'){const F=D.flow,cur=F.steps[pIdx];if(cur&&cur.s)Object.assign(st,cur.s);const tm=Math.round((Date.now()-pT0)/1000);
   h+=`<p class="note">${x(F.title)} — ${t('pstart')}</p><div class="row" style="gap:14px"><b>${pIdx}/${F.steps.length}</b><span>${t('errs')}: <b>${pErr}</b></span><span>${t('time')}: <b id="nr-tm">${tm}s</b></span><button data-h="preset">${t('again')}</button></div>
   <div class="nr-grid"><div><ol style="padding-inline-start:20px">${F.steps.map((s,i)=>`<li style="opacity:${i<pIdx?1:.45};${i<pIdx?'color:#7CFC9A':''}">${i<pIdx?x(s.lab):'· · ·'}</li>`).join('')}</ol><p id="nr-msg" class="note">${msg}</p></div><div id="nr-right">${cur?view(cur.v):`<div class="card"><h3 style="margin:0">${t('pfin')}</h3><p>${pErr} ${t('errs')} · ${tm}s</p></div>`}</div></div>`}
  else if(mode==='E'){const q=D.ex[ex];
   h+=`<p><b>${t('ex')} ${ex+1}/${D.ex.length}</b></p><p style="font-size:18px">${x(q.q)}</p><div style="display:grid;gap:8px">${q.o.map((o,i)=>`<button data-ans="${i}" class="${eAns===i?(i===q.a?'pri':''):''}" style="text-align:left;${eAns!=null&&i===q.a?'outline:3px solid #7CFC9A':''}${eAns===i&&i!==q.a?';outline:3px solid #ff6b6b':''}">${x(o)}</button>`).join('')}</div>
   <p class="note">${eAns==null?'':eAns===q.a?`<span class="ok">${t('right')}</span> ${x(q.e)}`:`<span class="bad">${t('bad')}</span>${x(q.e)}`}</p>
   <div class="row" style="justify-content:space-between"><button data-h="eprev" ${ex===0?'disabled':''}>‹ ${t('prev')}</button><button data-h="enext" class="pri" ${ex===D.ex.length-1?'disabled':''}>${t('next')} ›</button></div>`}
  else if(mode==='S'){h+=x(D.sum)}
  else if(mode==='G'){h+=`<input id="nr-gq" placeholder="${t('search')}" style="max-width:360px"><table class="tbl" id="nr-gl" style="margin-top:8px"><thead><tr><th>${L==='en'?'Term':'Termo'}</th><th>PT</th><th>EN</th></tr></thead><tbody>${D.gl.map(g=>`<tr><td><b>${esc(g[0])}</b></td><td>${esc(g[1])}</td><td>${esc(g[2])}</td></tr>`).join('')}</tbody></table>`}
  else if(mode==='F'){h+=`<div id="nr-doc" class="card" style="padding:18px 22px">${x(D.man)}</div>`}
  h+=`<p class="note" style="margin-top:14px">${t('note')}</p>`;
  root.innerHTML=CSS+h;
  const a=root.querySelector('#nr-auto');if(a)a.onchange=()=>{autoSay=a.checked};
  const gq=root.querySelector('#nr-gq');if(gq)gq.oninput=()=>{const q=gq.value.toLowerCase();root.querySelectorAll('#nr-gl tbody tr').forEach(r=>r.hidden=!r.textContent.toLowerCase().includes(q))};}
 const CSS=`<style>.nr-grid{display:grid;grid-template-columns:minmax(0,0.9fr) minmax(0,1.1fr);gap:16px;align-items:start;margin-top:8px}@media(max-width:820px){.nr-grid{grid-template-columns:minmax(0,1fr)}}.hlp{animation:hlp 1.2s ease-in-out infinite}@keyframes hlp{50%{stroke-opacity:.35;fill-opacity:.4}}.blk{animation:cblk 1s steps(2,start) infinite}@keyframes cblk{50%{opacity:.2}}#nr-doc h3{margin:18px 0 6px;color:#ffd21f}#nr-doc h4{margin:12px 0 4px}#nr-doc table{width:100%;border-collapse:collapse}#nr-doc td{border-bottom:1px dotted #33507d;padding:4px 6px}.ndoc{background:#f4f1e6;color:#1a1a1a;border-radius:8px;padding:14px 16px;font:14px/1.45 'Courier New',monospace}.ndoc .hl{background:#ffd21f88;outline:3px solid #ffd21f;border-radius:3px}.ndoc h4{font-family:Saira,Arial;margin:0 0 6px;color:#0a1c3a}</style>`;
 function onClick(e){const md=e.target.closest('[data-mod]'),h=e.target.closest('[data-h]'),el=e.target.closest('[data-id]'),an=e.target.closest('[data-ans]');
  if(md){hush();const v=md.dataset.mod;if(v==='P'){mode='P';pIdx=0;pErr=0;pT0=Date.now();st=Object.assign({},D.base||{},D.flow.base||{});hl=[];need=[];msg='';render()}else if('ESGF'.includes(v)){mode=v;eAns=null;render()}else{mode='C';mi=+v;enter(0)}return}
  if(an){eAns=+an.dataset.ans;render();return}
  if(e.target.closest('[data-lock]')){msg='';root.querySelector('#nr-msg')&&(root.querySelector('#nr-msg').innerHTML=demoCTA());return}
  if(h){const a=h.dataset.h;if(a==='buy'){hush();window.NEO_TRIAL_BUY&&window.NEO_TRIAL_BUY();return}if(a==='say')speak(x(curScene().t));if(a==='hush')hush();if(a==='next')enter(si+1);if(a==='prev')enter(si-1);if(a==='enext'){ex++;eAns=null;render()}if(a==='eprev'){ex--;eAns=null;render()}if(a==='preset'){pIdx=0;pErr=0;pT0=Date.now();st=Object.assign({},D.base||{},D.flow.base||{});msg='';render()}return}
  if(el){const id=el.dataset.id;
   if(mode==='C'){const sc=curScene();if(need.some(n=>!done.includes(n))){const nx=need.find(n=>!done.includes(n));if(sc.livre&&(!need.includes(id)||done.includes(id))){act(id);render();return}if(id===nx||(sc.any&&need.includes(id)&&!done.includes(id))){act(id);done.push(id);msg=`<span class="ok">${t('okstep')}</span>`;if(done.length===need.length&&sc.after)Object.assign(st,sc.after)}else{msg=`<span class="bad">${t('wrong')}</span>${x(sc.hint)||''}`}render();return}act(id);render();return}
   if(mode==='P'){const s=D.flow.steps[pIdx];if(!s)return;if(id===s.id){act(id);pIdx++;msg=`<span class="ok">${x(s.lab)}</span>`;if(pIdx>=D.flow.steps.length&&typeof window.NOR_DONE==='function'){try{window.NOR_DONE(K)}catch(e){}}}else{pErr++;msg=`<span class="bad">${t('wrong')}</span>`}render();return}}}
 let tmr=null;
 function open(container,lang,key){L=lang;root=container;K=key;D=window.NOR_DATA[K];mode='C';mi=0;ex=0;eAns=null;
  root.addEventListener('click',onClick);clearInterval(tmr);tmr=setInterval(()=>{if(mode==='P'&&root){const e=root.querySelector('#nr-tm');if(e&&pIdx<D.flow.steps.length)e.textContent=Math.round((Date.now()-pT0)/1000)+'s'}},1000);enter(0)}
 const api=key=>({open:(c,l)=>open(c,l,key),hush:()=>{hush();clearInterval(tmr)},title:l=>{const d=window.NOR_DATA[key];return d?(l==='en'?d.title.en:d.title.pt):''}});
 return {for:api};
})();
