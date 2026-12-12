/* NEOSIMBR — 10 sessões de 2 h no JetTrainer (20 h por dupla): dados, pré-briefing e ficha do instrutor.
   Cada sessão é liberada pelas aulas certas do site. Texto próprio NEOSIMBR. */
(function(){
const S=(pt,en)=>({pt,en});
/* competências ICAO (Doc 9995 / PANS-TRG Doc 9868) */
const COMP=[['KNO',S('Aplicação de conhecimento','Application of knowledge')],['PRO',S('Aplicação de procedimentos e cumprimento de regulamentos','Application of procedures and compliance')],['FPA',S('Trajetória com automação','Flight path management — automation')],['FPM',S('Trajetória manual','Flight path management — manual')],['COM',S('Comunicação','Communication')],['LTW',S('Liderança e trabalho em equipe','Leadership and teamwork')],['PSD',S('Solução de problemas e decisão','Problem solving and decision making')],['SAW',S('Consciência situacional','Situation awareness')],['WLM',S('Gerenciamento da carga de trabalho','Workload management')]];
const GRADE=[S('1 — insatisfatório','1 — unsatisfactory'),S('2 — mínimo','2 — minimum'),S('3 — adequado','3 — adequate'),S('4 — bom','4 — good'),S('5 — exemplar','5 — exemplary')];
const MEMO={
 uas:S('Velocidade não confiável: AP/FD OFF · A/THR OFF · < THR RED 15°/TOGA · até FL100 10°/CLB · > FL100 5°/CLB · flaps mantidos · speed brake recolhido','Unreliable speed: AP/FD OFF · A/THR OFF · < THR RED 15°/TOGA · to FL100 10°/CLB · > FL100 5°/CLB · keep flaps · retract speed brake'),
 ws:S('Windshear: TOGA · seguir o SRS · não mexer na configuração até sair · sidestick todo atrás se preciso','Windshear: TOGA · follow SRS · no configuration change until clear · full back stick if needed'),
 ed:S('Descida de emergência: máscaras 100 % · ALT puxado · HDG puxado · SPD máx. adequada · SPD BRK FULL','Emergency descent: masks 100% · ALT pull · HDG pull · suitable max SPD · SPD BRK FULL'),
 rto:S('RTO: "STOP" · IDLE · MAX REV · 70 kt REV IDLE · PARK BRK · "ATTENTION, CREW AT STATIONS"','RTO: "STOP" · IDLE · MAX REV · 70 kt REV IDLE · PARK BRK · "ATTENTION, CREW AT STATIONS"'),
 eo:S('Falha em V1: continuar · leme (beta) · VR ~12,5° · GEAR UP · 400 ft ECAM · EO ACC ALT nivelar · green dot LVR MCT','Failure at V1: continue · rudder (beta) · VR ~12.5° · GEAR UP · 400 ft ECAM · EO ACC ALT level · green dot LVR MCT'),
 ga:S('Arremetida: TOGA · "GO AROUND, FLAPS" · POSITIVE CLIMB → GEAR UP · FMA','Go-around: TOGA · "GO AROUND, FLAPS" · POSITIVE CLIMB → GEAR UP · FMA'),
 evac:S('EMER EVAC: PARK BRK · ATC · cabine · ΔP · ENG MASTERS OFF · FIRE P/B · agentes · EVACUATE','EMER EVAC: PARK BRK · ATC · cabin · ΔP · ENG MASTERS OFF · FIRE P/B · agents · EVACUATE'),
 ecam:S('Método: pilotar · identificar · ECAM ACTIONS · CLEAR · STATUS · decidir','Method: fly · identify · ECAM ACTIONS · CLEAR · STATUS · decide'),
 stall:S('Stall / alfa alto: nariz para baixo · nivelar asas · TOGA com cuidado · recuperar','Stall / high AoA: nose down · wings level · TOGA carefully · recover')};
const CO={to:['V1','ROTATE','POSITIVE CLIMB','GEAR UP','FLAPS 1','FLAPS ZERO'],nor:['FLX SRS RWY','THRUST SET','ONE HUNDRED KNOTS','LDG GEAR DOWN','FLAPS FULL','ONE HUNDRED ABOVE','MINIMUM','LANDING','SPOILERS','REVERSE GREEN','DECEL','70 KNOTS'],ga:['GO AROUND, FLAPS','POSITIVE CLIMB','GEAR UP','MAN TOGA, SRS, GA TRK'],abn:['ENGINE FAILURE','ECAM ACTIONS','CLEAR … ?','STATUS?','STOP','MAYDAY ×3','EVACUATE ×3']};
const SESS=[
 {bi:0,t:S('Cabine fria até os motores ligados','Cold cockpit to engines running'),m:S('Energizar o avião, APU, ADIRS, combustível e partida dos dois motores — com flows completos, a dupla dividindo as tarefas.','Power up the aircraft, APU, ADIRS, fuel and start both engines — full flows, crew sharing the tasks.'),
  setup:S('SBFZ, solo, noite · avião frio · bateria → EXT PWR → APU','SBFZ, ground, night · cold aircraft · battery → EXT PWR → APU'),req:[[0,6],[0,5],[0,16],[0,7]],co:[],mem:['ecam'],
  fx:[S('Bateria fraca na partida da APU','Low battery at APU start'),S('ADIRS demora a alinhar (posição)','ADIRS slow to align (position)'),S('Bomba de combustível com FAULT','Fuel pump FAULT'),S('Hot start na partida (FADEC aborta)','Hot start (FADEC aborts)')]},
 {bi:0,t:S('Tour de falhas nos sistemas','Systems failure tour'),m:S('O instrutor provoca falhas e a dupla encontra cada uma no overhead e no ECAM, explicando o que se perde.','The instructor triggers failures and the crew finds each one on the overhead and ECAM, explaining what is lost.'),
  setup:S('Solo e voo nivelado FL100 · AP ligado','Ground and level flight FL100 · AP on'),req:[[0,8],[0,3],[0,9],[0,18]],co:['ECAM ACTIONS','CLEAR … ?','STATUS?'],mem:['ecam'],
  fx:[S('HYD G ENG 1 PUMP LO PR','HYD G ENG 1 PUMP LO PR'),S('CAB PR SYS 1 FAULT','CAB PR SYS 1 FAULT'),S('F/CTL ELAC 1 FAULT','F/CTL ELAC 1 FAULT'),S('ELEC GEN 1 FAULT','ELEC GEN 1 FAULT'),S('BLEED 1 FAULT','BLEED 1 FAULT')]},
 {bi:1,t:S('Do despacho à decolagem','Dispatch to takeoff'),m:S('Briefing, MCDU completo, pushback, partida, táxi e decolagem com todos os callouts.','Briefing, full MCDU, pushback, start, taxi and takeoff with all callouts.'),
  setup:S('SBFZ → SBRF · dia · vento calmo','SBFZ → SBRF · day · calm wind'),req:[[1,0],[1,1],[1,2],[1,3],[1,4],[1,5],[1,6],[1,7],[1,8]],co:CO.to.concat(['FLX SRS RWY','THRUST SET','ONE HUNDRED KNOTS']),mem:[],
  fx:[S('Mudança de pista no táxi (re-briefing)','Runway change while taxiing (re-briefing)'),S('Erro de dados no MCDU para o PM achar','MCDU data error for the PM to catch')]},
 {bi:1,t:S('Subida, cruzeiro, descida e ILS','Climb, cruise, descent and ILS'),m:S('Voo completo com gestão de energia, briefing de aproximação e ILS manual e automático.','Full flight with energy management, approach briefing and manual and automatic ILS.'),
  setup:S('SBFZ → SBRF · nuvens baixas no destino','SBFZ → SBRF · low clouds at destination'),req:[[1,9],[1,10],[1,11]],co:CO.nor,mem:[],
  fx:[S('Atalho do ATC na descida (energia alta)','ATC shortcut on descent (high energy)'),S('Mudança de QNH/pista na final','QNH/runway change on approach')]},
 {bi:1,t:S('LOC, RNP, circling, visual e arremetida','LOC, RNP, circling, visual and go-around'),m:S('Sequência de aproximações diferentes, com uma arremetida no mínimo.','Sequence of different approaches, with a go-around at minimum.'),
  setup:S('SBRF · teto 600 ft · vento cruzado 12 kt','SBRF · ceiling 600 ft · crosswind 12 kt'),req:[[1,12],[1,13],[1,14],[1,15],[1,16],[1,17]],co:CO.nor.concat(CO.ga),mem:['ga'],
  fx:[S('Sem visual no mínimo → arremetida','No visual at minimum → go-around'),S('Pista trocada para circling','Runway changed for circling')]},
 {bi:2,t:S('Decolagem: RTO, V1, windshear, evacuação','Takeoff: RTO, V1, windshear, evacuation'),m:S('Tudo o que pode dar errado na decolagem, com decisões em segundos.','Everything that can go wrong at takeoff, with decisions in seconds.'),
  setup:S('SBFZ · peso alto · noite','SBFZ · heavy · night'),req:[[2,4],[2,7],[2,10],[2,24],[2,25],[2,26]],co:CO.to.concat(['STOP','ENGINE FAILURE','EVACUATE']),mem:['rto','eo','ws','evac'],
  fx:[S('ENG FIRE antes de V1 → RTO','ENG FIRE before V1 → RTO'),S('Falha de motor logo após V1','Engine failure just after V1'),S('Windshear na rotação','Windshear at rotation'),S('Motor com dano na subida','Engine damage in climb'),S('Fogo persistente → evacuação','Persistent fire → evacuation')]},
 {bi:2,t:S('Cruzeiro: descida de emergência, falha dupla, fumaça','Cruise: emergency descent, dual failure, smoke'),m:S('Emergências em altitude, com máscaras, comunicação e decisão de alternativa.','High-altitude emergencies, with masks, communication and diversion decision.'),
  setup:S('FL350 sobre o mar · noite','FL350 over the sea · night'),req:[[2,1],[2,3],[2,8],[2,11],[2,20],[2,22]],co:['MASKS ON','EMERGENCY DESCENT','MAYDAY ×3','ECAM ACTIONS'],mem:['ed','ecam'],
  fx:[S('CAB PR EXCESS CAB ALT','CAB PR EXCESS CAB ALT'),S('DOOR L FWD CABIN + vazamento','DOOR L FWD CABIN + leak'),S('Falha de motor em cruzeiro (drift-down)','Engine failure in cruise (drift-down)'),S('Falha dupla e religamento','Dual failure and relight'),S('AVIONICS SMOKE','AVIONICS SMOKE')]},
 {bi:2,t:S('Sistemas: ADR, IR, FCU, FMGC, hidráulicos, elétrica','Systems: ADR, IR, FCU, FMGC, hydraulics, electrics'),m:S('Falhas de sistemas que mudam a forma de voar e de pousar.','System failures that change how to fly and land.'),
  setup:S('SBRF → SBFZ · IMC','SBRF → SBFZ · IMC'),req:[[2,0],[2,2],[2,9],[2,12],[2,16],[2,17],[2,18],[2,19],[2,21]],co:['ECAM ACTIONS','CLEAR … ?','STATUS?','I HAVE CONTROL'],mem:['ecam'],
  fx:[S('NAV ADR 1 FAULT','NAV ADR 1 FAULT'),S('NAV IR 1 FAULT','NAV IR 1 FAULT'),S('FCU 1+2 FAULT','FCU 1+2 FAULT'),S('FMGC 1+2 FAULT','FMGC 1+2 FAULT'),S('HYD G+B ou G+Y','HYD G+B or G+Y'),S('ELEC EMER CONFIG','ELEC EMER CONFIG'),S('RA 1+2 FAULT','RA 1+2 FAULT')]},
 {bi:2,t:S('Aproximação: motor parado, flaps/slats, velocidade','Approach: engine out, flaps/slats, speed'),m:S('Aproximações e arremetidas com o avião degradado.','Approaches and go-arounds with a degraded aircraft.'),
  setup:S('SBFZ · teto 400 ft · chuva','SBFZ · ceiling 400 ft · rain'),req:[[2,5],[2,6],[2,13],[2,14],[2,15],[2,23]],co:CO.ga.concat(['MINIMUM','LANDING']),mem:['uas','ga','ws','stall'],
  fx:[S('Falha de motor na aproximação','Engine failure on approach'),S('Falha de motor na arremetida','Engine failure in go-around'),S('Flaps/slats travados','Flaps/slats jammed'),S('Velocidade não confiável','Unreliable speed'),S('Windshear na final','Windshear on final')]},
 {bi:'F',t:S('Check final — voo completo surpresa','Final check — full surprise flight'),m:S('Voo completo, falhas desconhecidas pela dupla, avaliado como um check de companhia.','Full flight, failures unknown to the crew, assessed like an airline check.'),
  setup:S('Escolhida pelo instrutor','Chosen by the instructor'),req:'all',co:CO.nor.concat(CO.ga,CO.abn),mem:['ecam','rto','eo','ga','ws','uas','ed','evac'],
  fx:[S('1 falha na decolagem ou subida','1 failure at takeoff or climb'),S('1 falha em cruzeiro','1 failure in cruise'),S('1 falha na aproximação / arremetida','1 failure on approach / go-around')]}];

function x(o,L){return o&&typeof o==='object'?(L==='en'?o.en:o.pt):o}
/* contexto vem do app: {L,B,lessonDone(bi,li),blockDone(bi),pr()} */
function reqOk(s,C){if(s.req==='all')return [0,1,2].every(C.blockDone);return s.req.every(([bi,li])=>C.lessonDone(bi,li))}
function missing(s,C){if(s.req==='all')return [0,1,2].filter(b=>!C.blockDone(b)).map(b=>x(C.B[b].name,C.L));return s.req.filter(([bi,li])=>!C.lessonDone(bi,li)).map(([bi,li])=>x(C.B[bi].lessons[li].n,C.L))}
function unlocked(C){let n=0;for(const s of SESS){if(reqOk(s,C))n++;else break}return n}
const T=(L,pt,en)=>L==='en'?en:pt;
function blockHTML(bi,C,signed){const L=C.L;const list=SESS.map((s,i)=>[s,i]).filter(([s])=>s.bi===bi||(bi===2&&s.bi==='F'));if(!list.length)return '';
 return list.map(([s,i])=>{const ok=reqOk(s,C),sg=signed&&signed[i+1];const miss=ok?'':missing(s,C);
  return `<div class="prac" style="display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap"><span>✈ <b>${T(L,'Sessão','Session')} ${i+1} — ${x(s.t,L)}</b> <span class="note" style="margin:0">· 2 h · ${sg?`<span class="ok">${T(L,'feita','done')} — ${T(L,'média','avg')} ${sg.avg}</span>`:ok?`<span class="ok">${T(L,'liberada para agendar','unlocked to book')}</span>`:`${T(L,'falta estudar','still to study')}: ${miss.slice(0,3).join(', ')}${miss.length>3?' +'+(miss.length-3):''}`}</span></span><button data-pre="${i}">${T(L,'Pré-briefing','Pre-briefing')}</button></div>`}).join('')}
function preHTML(i,C){const L=C.L,s=SESS[i];const st=(bi,li)=>C.lessonDone(bi,li);
 const study=s.req==='all'?[0,1,2].map(b=>`<li>${C.blockDone(b)?'✅':'⬜'} ${x(C.B[b].name,L)}</li>`).join(''):s.req.map(([bi,li])=>`<li>${st(bi,li)?'✅':'⬜'} ${x(C.B[bi].lessons[li].n,L)} <span class="note" style="margin:0">(${x(C.B[bi].name,L)})</span></li>`).join('');
 const sp=t=>`<button type="button" data-say="${t.replace(/"/g,'')}" style="min-height:34px;padding:4px 10px;margin:3px">🔊 ${t}</button>`;
 return `<p class="note" style="margin-top:0">${T(L,'Sessão de 2 h em dupla no JetTrainer','2 h crew session in the JetTrainer')} · ${x(s.setup,L)}</p>
 <h3>${T(L,'Missão','Mission')}</h3><p>${x(s.m,L)}</p>
 <h3>${T(L,'Como funciona','How it works')}</h3><p>${T(L,'10 min de briefing · ~50 min com o aluno 1 como PF · troca de assento · ~50 min com o aluno 2 como PF · 10 min de debriefing com as notas.','10 min briefing · ~50 min with student 1 as PF · seat swap · ~50 min with student 2 as PF · 10 min debriefing with grades.')}</p>
 <h3>${T(L,'Estude antes (libera a sessão)','Study first (unlocks the session)')}</h3><ul>${study}</ul>
 ${s.co.length?`<h3>Callouts</h3><div>${s.co.map(sp).join('')}</div>`:''}
 ${s.mem.length?`<h3>${T(L,'Itens de memória','Memory items')}</h3><ul>${s.mem.map(k=>`<li>${x(MEMO[k],L)}</li>`).join('')}</ul>`:''}
 <h3>${T(L,'Competências avaliadas (ICAO)','Assessed competencies (ICAO)')}</h3><p class="note" style="margin:0">${COMP.map(([k,n])=>`<b>${k}</b> ${x(n,L)}`).join(' · ')}</p>
 <p class="note">${T(L,'As falhas exatas ficam com o instrutor: chegue preparado para qualquer uma das aulas acima.','The exact failures stay with the instructor: come ready for any of the lessons above.')}</p>`}
function sheetHTML(C,pairs,sel){const L=C.L;const p=pairs.find(q=>q.id===sel.p)||pairs[0];if(!p)return `<p class="note">${T(L,'Cadastre uma dupla primeiro.','Register a crew first.')}</p>`;const n=sel.n||1,s=SESS[n-1];
 const sh=((C.sheets()[p.id]||{})[n])||{fx:{},g:{a:{},b:{}},nt:''};
 const opt=(arr,v)=>arr.map(([val,lab])=>`<option value="${val}"${String(val)===String(v)?' selected':''}>${lab}</option>`).join('');
 const gsel=(who,k)=>`<select data-gr="${who}|${k}" style="min-height:34px">${opt([['','—'],...GRADE.map((g,j)=>[j+1,x(g,L)])],sh.g[who][k]||'')}</select>`;
 return `<div class="row" style="gap:10px;flex-wrap:wrap"><label>${T(L,'Dupla','Crew')} <select id="fh-p">${opt(pairs.map(q=>[q.id,'D'+q.id+' — '+q.a+' & '+q.b]),p.id)}</select></label><label>${T(L,'Sessão','Session')} <select id="fh-n">${opt(SESS.map((q,i)=>[i+1,(i+1)+' — '+x(q.t,L)]),n)}</select></label></div>
 <p class="note">${x(s.m,L)} · ${x(s.setup,L)}</p>
 <h4 style="margin:12px 0 6px">${T(L,'Falhas aplicadas','Failures applied')}</h4>${s.fx.map((f,j)=>`<label style="display:flex;gap:8px;align-items:center;margin:4px 0"><input type="checkbox" data-fx="${j}" ${sh.fx[j]?'checked':''} style="width:22px;min-height:22px"> ${x(f,L)}</label>`).join('')}
 <h4 style="margin:14px 0 6px">${T(L,'Notas por competência (1 a 5)','Grades by competency (1 to 5)')}</h4>
 <div class="scroll"><table class="tb"><tr><th>${T(L,'Competência','Competency')}</th><th>${p.a}</th><th>${p.b}</th></tr>${COMP.map(([k,nm])=>`<tr><td><b>${k}</b> ${x(nm,L)}</td><td>${gsel('a',k)}</td><td>${gsel('b',k)}</td></tr>`).join('')}</table></div>
 <label style="display:block;margin-top:10px">${T(L,'Observações do debriefing','Debriefing notes')}<textarea id="fh-nt" rows="3" style="width:100%">${(sh.nt||'').replace(/</g,'&lt;')}</textarea></label>
 <div class="row" style="margin-top:10px;gap:10px"><button class="pri" id="fh-sign">${sh.signed?T(L,'Atualizar ficha assinada','Update signed sheet'):T(L,'Assinar a sessão','Sign the session')}</button><span class="note" id="fh-msg">${sh.signed?T(L,'Assinada em ','Signed on ')+sh.date+' — '+T(L,'média','avg')+' '+sh.avg:''}</span></div>`}
function avgOf(g){const v=[...Object.values(g.a||{}),...Object.values(g.b||{})].map(Number).filter(Boolean);return v.length?(v.reduce((a,b)=>a+b,0)/v.length).toFixed(1):'—'}
window.SIM_SESS={list:SESS,COMP,GRADE,MEMO,reqOk,missing,unlocked,blockHTML,preHTML,sheetHTML,avgOf,title:(i,L)=>x(SESS[i].t,L)};
})();
