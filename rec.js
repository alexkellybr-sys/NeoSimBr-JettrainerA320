/* Gravadores A320 — curso interativo NEOSIMBR (textos, desenhos e lógica próprios; simplificado para fins didáticos) */
window.REC_NEO=(()=>{
let L='pt';const T=(pt,en)=>({pt,en});const x=o=>typeof o==='string'?o:o?(o[L]??o.pt):'';
const TXT={
 title:T('ATA 31 · Gravadores — curso interativo NEOSIMBR','ATA 31 · Recorders — NEOSIMBR interactive course'),
 listen:T('Ouvir','Listen'),stop:T('Parar','Stop'),auto:T('Narração automática','Auto narration'),prev:T('Anterior','Previous'),next:T('Próximo','Next'),
 subj:T('Assuntos','Subjects'),done:T('Módulo concluído','Module completed'),need:T('Sua vez: execute a ação na cabine.','Your turn: perform the action in the cockpit.'),
 mP:T('Praticar livre (gravadores)','Free practice (recorders)'),mE:T('Exercícios','Exercises'),mG:T('Glossário','Glossary'),mF:T('Manual NEOSIMBR (FCOM)','NEOSIMBR manual (FCOM)'),
 ovh:T('Overhead — painel RCDR','Overhead — RCDR panel'),ped:T('Pedestal — DFDR EVENT, AIDS PRINT e impressora','Pedestal — DFDR EVENT, AIDS PRINT and printer'),ecp:T('',''),
 glare:T('Alertas principais','Master alerts'),snd:T('Som','Sound'),
 vE:T('Gravadores (ao vivo)','Recorders (live)'),vX:T('Onde ficam no avião','Where they are'),vL:T('Cabine','Cockpit'),
 fwd:T('Ativar','Activate'),fails:T('Falhas (instrutor)','Failures (instructor)'),reset:T('Reiniciar','Reset'),
 check:T('Verificar','Check'),ok:T('Correto!','Correct!'),nok:T('Ainda não. Confira o painel RCDR e o estado dos gravadores.','Not yet. Check the RCDR panel and the recorders status.'),ex:T('Exercício','Exercise'),
 sumHint:T('Clique em qualquer comando ou indicação para ver todos os estados.','Click any control or indication to see all its states.'),states:T('Toque em cada estado:','Tap each state:'),allsym:T('Todos os itens:','All items:'),
 sndT:T('Sons (sintetizados):','Sounds (synthesized):'),sc1:T('Tom do CVR TEST','CVR TEST tone'),sc2:T('CRC — MASTER WARN','CRC — MASTER WARN'),sstop:T('Parar som','Stop sound'),mwHint:T('Aperte MASTER WARN para silenciar.','Press MASTER WARN to silence.'),
 gsearch:T('Buscar termo…','Search term…'),fcomnote:T('Mesma estrutura e nomes do FCOM (ATA 31, Gravadores), com texto NEOSIMBR. No avião real, use sempre a documentação oficial do operador.','Same structure and names as the FCOM (ATA 31, Recorders), with NEOSIMBR text. On the real aircraft, always use the operator official documentation.'),
 note:T('Curso NEOSIMBR baseado no estudo do sistema. Lógica e valores simplificados (capacidades variam por modelo de gravador): conferir com a documentação do seu operador.','NEOSIMBR course based on the system study. Simplified logic and values (capacities vary by recorder model): check against your operator documentation.'),
 tog:T('RCDR: GND CTL liga CVR e DFDR no solo; CVR TEST e CVR ERASE com freio de estacionamento. Pedestal: DFDR EVENT marca um evento; AIDS PRINT imprime um relatório.','RCDR: GND CTL powers CVR and DFDR on ground; CVR TEST and CVR ERASE with parking brake. Pedestal: DFDR EVENT sets an event mark; AIDS PRINT prints a report.')
};
const t=k=>x(TXT[k]);
const BASE={ph:'GND',eng:0,pk:1,gnd:0,tPwr:0,tOff:99,wasEng:0,cvrT:0,erase:0,ev:[],prt:0,prtN:0,dfdrF:0,cvrF:0,ewd:[],mw:0,mc:0,live:0,didT:0};
let st;const clone=o=>JSON.parse(JSON.stringify(o));const mk=()=>clone(BASE);
const calc=()=>{};
const tick=()=>{};
const cvrRec=()=>!st.cvrF&&(st.eng||st.gnd||(!st.wasEng&&st.tPwr<5)||(st.wasEng&&st.tOff<5));
const dfdrRec=()=>!st.dfdrF&&(st.eng||st.gnd||(st.wasEng&&st.tOff<5));
/* ---------- módulos ---------- */
const M=[];
const GND={ph:'GND',eng:0,pk:1,tPwr:0};
const CRZ={ph:'CRZ',eng:1,pk:0,wasEng:1,tPwr:60};
M.push({id:'sys',name:T('1. Sistema','1. System'),base:Object.assign({},GND,{tPwr:20}),subj:[[0,T('DFDR','DFDR')],[4,T('CVR','CVR')],[6,T('AIDS','AIDS')]],scenes:[
 {t:T('Gravador digital de dados de voo (DFDR): grava automaticamente as últimas 25 horas dos parâmetros obrigatórios. Fica na cauda.','Digital Flight Data Recorder (DFDR): automatically records the last 25 hours of mandatory parameters. It is in the tail.'),v:'X',hl:['tl-dfdr']},
 {t:T('Os dados ficam numa caixa à prova de fogo e de impacto (laranja, apesar do nome "caixa-preta"), com um sinalizador subaquático (ULB) que emite por cerca de 30 dias.','The data are stored in a fire and shock proof box (orange, despite the name "black box"), with an underwater locator beacon (ULB) transmitting for about 30 days.'),v:'X',hl:['tl-dfdr','tl-ulb']},
 {t:T('A operação é automática. No overhead, painel RCDR: GND CTL permite ligar os gravadores manualmente no solo.','Operation is automatic. On the overhead, RCDR panel: GND CTL allows switching the recorders on manually on ground.'),hl:['p-rcdr','r-gnd']},
 {t:T('No pedestal, DFDR EVENT põe uma marca de evento na gravação, para a análise depois do voo achar o momento.','On the pedestal, DFDR EVENT sets an event mark on the recording, so the post-flight analysis can find the moment.'),hl:['r-event']},
 {t:T('Gravador de voz (CVR): grava os microfones dos pilotos e o microfone de ambiente da cabine de comando (as últimas 2 horas, nos gravadores modernos). Também na cauda, com ULB.','Cockpit Voice Recorder (CVR): records the pilot microphones and the cockpit area microphone (the last 2 hours, on modern recorders). Also in the tail, with ULB.'),v:'X',hl:['tl-cvr']},
 {t:T('O CVR tem CVR TEST (tom) e CVR ERASE (apagar) no painel RCDR, ambos só no solo com freio de estacionamento.','The CVR has CVR TEST (tone) and CVR ERASE (erase) on the RCDR panel, both only on ground with parking brake.'),hl:['r-test','r-erase']},
 {t:T('AIDS (Aircraft Integrated Data System): monitora sistemas para a manutenção e imprime relatórios automaticamente em certas fases do voo na impressora do pedestal.','AIDS (Aircraft Integrated Data System): monitors systems for maintenance and automatically prints reports in some flight phases on the pedestal printer.'),hl:['r-printer']},
 {t:T('AIDS PRINT: os pilotos podem pedir um "retrato" instantâneo dos parâmetros dos sistemas. (Em aviões mais novos é o ACMS, com relatórios pelo MCDU.)','AIDS PRINT: the pilots can request an instant "snapshot" of the system parameters. (On newer aircraft it is the ACMS, with reports through the MCDU.)'),hl:['r-aids'],end:1}
].map(s=>Object.assign({v:'E'},s))});
M.push({id:'nor',name:T('2. Operação normal','2. Normal operation'),base:Object.assign({},GND,{tPwr:20}),subj:[[0,T('Preparação','Preparation')],[3,T('Teste do CVR','CVR test')],[5,T('Voo','Flight')],[9,T('Corte','Shutdown')]],scenes:[
 {t:T('No portão, freio de estacionamento aplicado. Com energia, o CVR gravou 5 minutos e parou; o DFDR está parado. Ligue os gravadores: aperte GND CTL.','At the gate, parking brake set. With power, the CVR recorded for 5 minutes and stopped; the DFDR is stopped. Switch the recorders on: press GND CTL.'),need:['r-gnd'],hint:T('Não. Aperte GND CTL (painel RCDR).','No. Press GND CTL (RCDR panel).')},
 {t:T('Luz azul ON: CVR e DFDR energizados (veja ao vivo).','Blue ON light: CVR and DFDR energized (see live).'),s:{gnd:1},hl:['r-gnd','lv-cvr','lv-dfdr']},
 {t:T('Teste do CVR: segure CVR TEST.','CVR test: hold CVR TEST.'),need:['r-test'],hint:T('Aperte CVR TEST.','Press CVR TEST.')},
 {t:T('Tom ouvido: teste bom.','Tone heard: good test.'),s:{cvrT:1,didT:1}},
 {t:T('Imprima um relatório AIDS para a manutenção: aperte AIDS PRINT.','Print an AIDS report for maintenance: press AIDS PRINT.'),s:{cvrT:0},need:['r-aids'],hint:T('Aperte AIDS PRINT (pedestal).','Press AIDS PRINT (pedestal).')},
 {t:T('Relatório saindo na impressora. Agora o 1º motor liga: a luz ON apaga — os gravadores passam para AUTO e gravam até 5 min depois do corte dos motores.','Report coming out of the printer. Now the 1st engine starts: the ON light goes out — the recorders go to AUTO and record until 5 min after engine shutdown.'),s:{prt:1,prtN:1,eng:1,gnd:0,wasEng:1,ph:'TAXI'},hl:['r-gnd','lv-cvr','lv-dfdr']},
 {t:T('Em voo. Algo incomum aconteceu (ex.: turbulência forte): marque na gravação com DFDR EVENT.','In flight. Something unusual happened (e.g. severe turbulence): mark it on the recording with DFDR EVENT.'),s:{ph:'CRZ',prt:0,pk:0},need:['r-event'],hint:T('Aperte DFDR EVENT (pedestal).','Press DFDR EVENT (pedestal).')},
 {t:T('Marca de evento gravada (linha amarela na faixa do DFDR). Informe no relatório de voo.','Event mark recorded (yellow line on the DFDR strip). Report it in the flight report.'),s:{ev:[1]},hl:['lv-dfdr']},
 {t:T('Uma falha do DFDR gera caution no ECAM, sem ações para os pilotos (é item de manutenção/MEL).','A DFDR failure generates an ECAM caution, with no actions for the pilots (it is a maintenance/MEL item).'),s:{dfdrF:1},hl:['ewd']},
 {t:T('Chegada: motores cortados. CVR e DFDR continuam gravando por 5 minutos e param.','Arrival: engines shut down. CVR and DFDR keep recording for 5 minutes and stop.'),s:{dfdrF:0,ph:'GND',eng:0,pk:1,tOff:0},hl:['lv-cvr','lv-dfdr']},
 {t:T('Depois de 5 minutos, tudo parado. Se o operador pede, CVR ERASE (segurar, solo, freio aplicado) apaga a gravação. Nunca depois de incidente.','After 5 minutes, all stopped. If the operator requires, CVR ERASE (hold, ground, parking brake) erases the recording. Never after an incident.'),s:{tOff:6},hl:['r-erase'],end:1}
].map(s=>Object.assign({v:'E'},s))});
M.push({id:'more',name:T('3. Além do CBT','3. Beyond the CBT'),base:Object.assign({},CRZ),scenes:[
 {t:T('O que o DFDR grava: horários, altitudes, velocidades, atitudes, comandos de voo, posições de superfícies, potência dos motores, alertas, modos do piloto automático… centenas de parâmetros.','What the DFDR records: times, altitudes, speeds, attitudes, flight controls, surface positions, engine thrust, warnings, autopilot modes… hundreds of parameters.')},
 {t:T('QAR (Quick Access Recorder), opcional: cópia dos dados num cartão de fácil retirada, usada pelo programa de análise de dados de voo (FDM/FOQA) da empresa.','QAR (Quick Access Recorder), optional: copy of the data on an easily removed card, used by the company flight data monitoring program (FDM/FOQA).')},
 {t:T('Depois de um incidente ou acidente: não apague o CVR; muitos operadores mandam puxar o disjuntor do CVR (e do DFDR) após o pouso para preservar as gravações. Siga o seu manual.','After an incident or accident: do not erase the CVR; many operators require pulling the CVR (and DFDR) circuit breaker after landing to preserve the recordings. Follow your manual.')},
 {t:T('Lembre: o microfone de ambiente grava tudo na cabine de comando. Disciplina de "cabine estéril" abaixo de 10 000 ft.','Remember: the area microphone records everything in the cockpit. "Sterile cockpit" discipline below 10,000 ft.'),end:1}
].map(s=>Object.assign({v:'E'},s))});
const S_=(pt,en,p)=>[T(pt,en),p||{}];
const INFO={
 'r-gnd':[T('GND CTL','GND CTL'),[S_('Apagado: AUTO (motores cortados = parado no solo)','Off: AUTO (engines off = stopped on ground)'),S_('ON azul: CVR e DFDR ligados no solo','Blue ON: CVR and DFDR powered on ground',{gnd:1}),S_('Motor ligado: AUTO, gravando (luz apagada)','Engine running: AUTO, recording (light off)',{eng:1,wasEng:1,ph:'CRZ',pk:0})]],
 'r-test':[T('CVR TEST / CVR ERASE','CVR TEST / CVR ERASE'),[S_('CVR TEST: tom (solo, freio aplicado, CVR ligado)','CVR TEST: tone (ground, parking brake, CVR on)',{gnd:1,cvrT:1}),S_('CVR ERASE: apaga (solo, freio aplicado, segurar 2 s)','CVR ERASE: erases (ground, parking brake, hold 2 s)',{erase:1})]],
 'r-event':[T('DFDR EVENT / AIDS PRINT','DFDR EVENT / AIDS PRINT'),[S_('DFDR EVENT: marca de evento','DFDR EVENT: event mark',{eng:1,wasEng:1,ev:[1],ph:'CRZ'}),S_('AIDS PRINT: relatório na impressora','AIDS PRINT: report on the printer',{prt:1,prtN:1})]],
 'ewd':[T('ECAM','ECAM'),[S_('DFDR com falha: caution sem ações','DFDR failure: caution without actions',{dfdrF:1,eng:1,wasEng:1,ph:'CRZ'}),S_('CVR com falha','CVR failure',{cvrF:1,eng:1,wasEng:1,ph:'CRZ'})]]
};
M.push({id:'sum',name:T('4. Resumo','4. Summary'),base:Object.assign({},GND),summary:1,scenes:[{t:T('Resumo: clique em cada comando e indicação para revisar todos os estados.','Summary: click each control and indication to review all states.')}]});
const EXS=[
 {s:Object.assign({},GND,{tPwr:20}),t:T('Preparação: ligue os gravadores no solo.','Preparation: switch the recorders on, on ground.'),ok:()=>st.gnd},
 {s:Object.assign({},GND,{tPwr:20}),t:T('Teste o CVR.','Test the CVR.'),ok:()=>st.didT},
 {s:Object.assign({},CRZ),t:T('Turbulência severa: marque o evento na gravação.','Severe turbulence: mark the event on the recording.'),ok:()=>st.ev.length>0},
 {s:Object.assign({},GND,{tPwr:20}),t:T('A manutenção pediu um relatório dos sistemas agora.','Maintenance asked for a system report now.'),ok:()=>st.prtN>0}
];
/* ---------- desenho ---------- */
const G='#2fd47a',A='#ffb020',W='#e7eef9',CY='#22c8ec',R='#ff4d4d',HL='#ffd21f',MG='#ff4fe0',BL='#3fb8ff',F='font-family="Saira,Arial,sans-serif"';
let fOpen=false,emsg='',hl=[],mi=0,si=0,mode='C',vw='E',ex=0,root,needIdx=0,autoSay=true,info=null,infoSt=0,holdT=null,blink=0;
const H=id=>hl.includes(id);
const tx=(x0,y0,s,c,sz=14,a='middle',ex2='')=>`<text x="${x0}" y="${y0}" fill="${c}" font-size="${sz}" text-anchor="${a}" ${F} ${ex2}>${s}</text>`;
const hb=(id,x0,y0,w,h,r=8)=>H(id)?`<rect class="hlp" x="${x0}" y="${y0}" width="${w}" height="${h}" rx="${r}" fill="#ffd21f22" stroke="${HL}" stroke-width="4" pointer-events="none"/>`:'';
const PG='#5b6e7e',LBL='#f2f5f8';
const scr=(x0,y0)=>`<circle cx="${x0}" cy="${y0}" r="4" fill="#8796a3" stroke="#2c3843"/>`;
const zt=(x0,y0,s,sz=11,c=LBL,a='middle',w=700)=>`<text x="${x0}" y="${y0}" fill="${c}" font-size="${sz}" font-weight="${w}" text-anchor="${a}" ${F} pointer-events="none">${s}</text>`;
const DEFS=`<defs><linearGradient id="rc-key" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2f35"/><stop offset="1" stop-color="#121519"/></linearGradient><linearGradient id="rc-or" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff8a2a"/><stop offset="1" stop-color="#d65a00"/></linearGradient></defs>`;
const pb=(id,cx,cy,l1,lo,lc,guard)=>`<g data-id="${id}" class="sym">${zt(cx,cy-32,l1,8.5)}<rect x="${cx-27}" y="${cy-24}" width="54" height="50" rx="3" fill="#16191d" stroke="${H(id)?HL:'#0d1114'}" stroke-width="${H(id)?3:1.5}"/><rect x="${cx-21}" y="${cy-19}" width="42" height="18" fill="#0d1013"/><rect x="${cx-21}" y="${cy+3}" width="42" height="18" fill="#0d1013"/>${zt(cx,cy+16,lo,8.5,lc)}${guard?`<path d="M${cx-30} ${cy-24} h60 v-5 h-60 Z" fill="#c22"/>`:''}</g>`;
const ovhSVG=()=>{const P=window.PHOT;let g=P.pb(H,'r-gnd',207,38,92,92,'',0,'ON',st.gnd,CY)+P.btn(H,'r-erase',400,82,40,0)+P.btn(H,'r-test',548,82,40,st.cvrT)+(st.cvrT?P.chip(548,134,'TEST ♪'):'');
 return P.svg('p_rcdr.jpg',671,141,g,'RCDR',H('p-rcdr'))};
const pedSVG=()=>{let g=DEFS+`<rect x="2" y="2" width="696" height="236" rx="8" fill="${PG}" stroke="#2c3843" stroke-width="3"/>`+scr(12,12)+scr(688,12)+scr(12,228)+scr(688,228);
 g+=`<g data-id="r-event" class="sym">${zt(120,40,'DFDR',9)}<rect x="90" y="50" width="60" height="44" rx="4" fill="url(#rc-key)" stroke="${H('r-event')?HL:'#07090b'}" stroke-width="${H('r-event')?3:1.5}"/>${zt(120,77,'EVENT',10)}</g>`;
 g+=`<g data-id="r-aids" class="sym">${zt(120,130,'AIDS',9)}<rect x="90" y="140" width="60" height="44" rx="4" fill="url(#rc-key)" stroke="${H('r-aids')?HL:'#07090b'}" stroke-width="${H('r-aids')?3:1.5}"/>${zt(120,167,'PRINT',10)}</g>`;
 /* impressora */
 g+=`<g data-id="r-printer" class="sym"><rect x="230" y="40" width="420" height="170" rx="8" fill="#3b4148" stroke="${H('r-printer')?HL:'#1d2125'}" stroke-width="${H('r-printer')?4:2}"/><rect x="260" y="60" width="360" height="14" rx="3" fill="#15181b"/>${zt(440,196,'PRINTER',9,'#cfd6dc')}`;
 if(st.prt){g+=`<rect x="300" y="20" width="280" height="${st.prt?54:0}" fill="#fbfbf6" stroke="#ccc"/>`;['AIDS REPORT  <01>','ENG 1  N1 82.5  EGT 562  OIL 16','ENG 2  N1 82.4  EGT 560  OIL 16','APU  —  CAB ALT 6500  ΔP 7.6'].forEach((l,i)=>g+=`<text x="310" y="${32+i*11}" font-size="8.5" font-family="Courier New,monospace" fill="#222">${l}</text>`)}
 g+=`</g>`+zt(440,140,L==='en'?'(pedestal — reports from AIDS / ACARS)':'(pedestal — relatórios do AIDS / ACARS)',9,'#cfd6dc',600);
 return `<svg viewBox="0 0 700 240" style="width:100%;display:block" role="img" aria-label="DFDR EVENT AIDS PRINT">${g}</svg>`};
const panel=()=>`<div class="ovh2" style="background:#2b3440">${ovhSVG()}</div><p class="note hl6" style="margin-top:12px">${t('ped')}</p><div class="ovh2" style="background:#2b3440">${pedSVG()}<p class="note" style="margin:0;color:#cfd8e3">${t('tog')}</p></div>`;
const ecpH=()=>'';
/* ao vivo: estado dos gravadores */
const liveSVG=()=>{let g=`<rect width="480" height="430" rx="12" fill="#0b1426"/>`;const en=L==='en';
 const row=(id,y,name,rec,fail,cap)=>{const st_=fail?(en?'FAULT':'FALHA'):rec?(en?'RECORDING':'GRAVANDO'):(en?'STOPPED':'PARADO');const c=fail?A:rec?G:'#6c7782';
  let s=`<rect x="16" y="${y}" width="448" height="120" rx="10" fill="#13203a" stroke="#5a7aa0"/>`+tx(32,y+26,name,W,15,'start','font-weight="700"')+tx(32,y+46,cap,'#9fb0c9',11,'start');
  s+=(rec&&!fail?`<circle cx="430" cy="${y+22}" r="7" fill="${R}" class="blk"/>`:'')+tx(416,y+27,st_,c,13,'end','font-weight="700"');
  s+=`<rect x="32" y="${y+62}" width="416" height="34" rx="4" fill="#06101e" stroke="#2c3e5a"/>`;for(let i=0;i<52;i++){const h=rec&&!fail?6+((i*37)%17):2;s+=`<rect x="${36+i*8}" y="${y+79-h/2}" width="4" height="${h}" fill="${c}" opacity=".8"/>`}
  if(id==='dfdr')st.ev.forEach((e,i)=>{s+=`<rect x="${380-i*30}" y="${y+60}" width="4" height="38" fill="${HL}"/>`+tx(384-i*30,y+112,'EVENT',HL,10)});
  return s+hb('lv-'+id,10,y-6,460,132)};
 const mode_=st.eng?'AUTO':st.gnd?'GND CTL':(!st.wasEng&&st.tPwr<5)?(en?'5 min after power-up':'5 min após energizar'):(st.wasEng&&st.tOff<5)?(en?'5 min after shutdown':'5 min após o corte'):'—';
 g+=row('cvr',16,'CVR — Cockpit Voice Recorder',cvrRec(),st.cvrF,en?'last 2 h · pilot mikes + area mike':'últimas 2 h · microfones dos pilotos + ambiente');
 g+=row('dfdr',150,'DFDR — Digital Flight Data Recorder',dfdrRec(),st.dfdrF,en?'last 25 h · mandatory parameters':'últimas 25 h · parâmetros obrigatórios');
 g+=tx(32,300,(en?'Mode: ':'Modo: ')+mode_,W,14,'start')+tx(32,324,(en?'Engines: ':'Motores: ')+(st.eng?'ON':'OFF')+'  ·  PARK BRK '+(st.pk?'ON':'OFF')+'  ·  '+(st.ph==='GND'?(en?'ground':'solo'):(en?'in flight':'em voo')),'#cfd8e3',12,'start');
 if(st.erase)g+=tx(32,350,en?'CVR erasing…':'CVR apagando…',A,13,'start');if(st.cvrT)g+=tx(32,350,en?'CVR TEST tone ♪':'Tom do CVR TEST ♪',G,13,'start');
 const E=st.ewd.filter(l=>l.t1);g+=`<rect x="16" y="366" width="448" height="50" rx="6" fill="#030608"/>`+(E.length?E.map((l,i)=>tx(28,392+i*18,l.t1+' '+l.t2,A,14,'start')).join(''):tx(28,396,en?'E/WD: no recorder alert':'E/WD: nenhum alerta de gravador','#6c7782',12,'start'))+hb('ewd',12,362,456,58);
 return `<svg viewBox="0 0 480 430" style="width:100%;display:block">${g}</svg>`};
const tailSVG=()=>{let g=`<rect width="700" height="320" rx="12" fill="#9fc3e6"/>`;
 g+=`<path d="M20 190 Q30 130 130 122 H520 L640 70 H680 L660 150 Q650 190 600 196 H120 Q40 210 20 190 Z" fill="#f4f6f8" stroke="#8c959d" stroke-width="2"/><path d="M560 100 L640 20 H680 L660 110 Z" fill="#e8ecef" stroke="#8c959d"/>`;
 g+=`<rect x="540" y="140" width="110" height="46" rx="6" fill="#00000010" stroke="#5a6a7a" stroke-dasharray="4 3"/>`;
 g+=`<g data-id="tl-cvr" class="sym"><rect x="550" y="150" width="40" height="28" rx="3" fill="url(#rc-or)" stroke="#7a3400"/>${tx(570,168,'CVR','#2b1200',10,'middle','font-weight="700"')}</g><g data-id="tl-dfdr" class="sym"><rect x="598" y="150" width="44" height="28" rx="3" fill="url(#rc-or)" stroke="#7a3400"/>${tx(620,168,'DFDR','#2b1200',10,'middle','font-weight="700"')}</g><g data-id="tl-ulb" class="sym"><rect x="640" y="160" width="14" height="8" rx="3" fill="#333"/></g>`;
 g+=hb('tl-cvr',544,144,52,40)+hb('tl-dfdr',592,144,56,40)+hb('tl-ulb',634,152,26,24);
 g+=tx(560,232,L==='en'?'Recorders in the tail (orange boxes, "black boxes")':'Gravadores na cauda (caixas laranja, as "caixas-pretas")','#0a1c3a',13,'end','font-weight="600"');
 g+=`<rect x="80" y="246" width="250" height="60" rx="8" fill="url(#rc-or)" stroke="#7a3400"/>`+tx(205,270,'FLIGHT RECORDER','#1a0a00',14,'middle','font-weight="800"')+tx(205,290,'DO NOT OPEN','#1a0a00',12,'middle','font-weight="700"')+`<rect x="330" y="262" width="40" height="26" rx="6" fill="#2b2f33"/>`+tx(350,302,'ULB','#0a1c3a',11);
 g+=tx(420,280,L==='en'?'ULB: underwater beacon (~30 days)':'ULB: sinalizador subaquático (~30 dias)','#0a1c3a',12,'start');
 return `<svg viewBox="0 0 700 320" style="width:100%;display:block">${g}</svg>`};
const locSVG=()=>window.PHOT.loc(['ovh','ped'],L==='en',{ck:1,names:{ovh:'OVERHEAD: RCDR',ped:'PEDESTAL: DFDR EVENT · PRINTER'}});
const FL=[['dfdrF','DFDR FAULT'],['cvrF','CVR FAULT']];
const sim=()=>{const sc=mode==='C'&&M[mi].scenes[si],need=sc&&sc.need||[];let h='<div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap">';
 if(mode==='P'||mode==='E'){h+=`<button data-id="sw-eng" style="min-height:36px">${L==='en'?'Engines ':'Motores '}${st.eng?'ON':'OFF'}</button><button data-id="sw-t" style="min-height:36px">${L==='en'?'+5 min':'Avançar 5 min'}</button><button data-id="sw-pk" style="min-height:36px">PARK BRK ${st.pk?'ON':'OFF'}</button>`}
 else if(need.includes('fwd'))h+=`<button class="pri${H('fwd')?' hl':''}" data-id="fwd">${t('fwd')} ›</button>`;
 h+='</div>';if(mode==='P')h+=`<details style="margin-top:10px" ${fOpen?'open':''}><summary style="cursor:pointer;font-weight:600">${t('fails')}</summary><div class="row" style="margin-top:8px;flex-wrap:wrap">${FL.map(([k,n])=>`<label class="row" style="gap:6px"><input type="checkbox" data-fl="${k}" ${st[k]?'checked':''} style="width:20px;min-height:20px"> ${n}</label>`).join('')}<button data-id="rs">${t('reset')}</button></div></details>`;return h};
let tickT=null;
/* voz e sons */
const speak=s=>{try{const S=window.speechSynthesis;if(!S)return;S.cancel();const u=new SpeechSynthesisUtterance(s);const v=S.getVoices().find(v=>v.lang&&v.lang.toLowerCase().startsWith(L==='en'?'en':'pt'));if(v)u.voice=v;u.lang=L==='en'?'en-US':'pt-BR';S.speak(u)}catch(e){}};
const hush=()=>{try{window.speechSynthesis&&window.speechSynthesis.cancel()}catch(e){}};
let AC=null,crcT=null,sndOn=true,lastAlert='';
const ac=()=>{try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();return AC}catch(e){return null}};
const chime=(f=1060,dur=.9,vol=.22)=>{const c=ac();if(!c||!sndOn)return;if(c.state!=='running'){c.resume().then(()=>chime(f,dur,vol)).catch(()=>{});return}const t0=c.currentTime+.02,g=c.createGain();g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(vol,t0+.01);g.gain.exponentialRampToValueAtTime(.001,t0+dur);g.connect(c.destination);[[f,1],[f*2.01,.35],[f*2.98,.15]].forEach(([fr,a])=>{const o=c.createOscillator(),og=c.createGain();o.type='sine';o.frequency.value=fr;og.gain.value=a;o.connect(og);og.connect(g);o.start(t0);o.stop(t0+dur+.05)})};
const single=()=>chime(1060,1.1,.25);const crcStart=()=>{crcStop();if(!sndOn)return;if(window.NEO_SND){NEO_SND.wav('master_warning',1);crcT=1;return}const k=()=>chime(1250,.32,.2);k();crcT=setInterval(k,380)};const crcStop=()=>{if(crcT){clearInterval(crcT);crcT=null}window.NEO_SND&&NEO_SND.wavStop('master_warning')};
const alertCheck=()=>{const top=st.ewd&&st.ewd.find(l=>!l.memo);const key=top?top.tx:'';if(key===lastAlert)return;lastAlert=key;if(!top||top.l1||['W','C','G'].includes(top.c)){crcStop();st.mw=0;st.mc=0;return}if(st.ewd.some(l=>l.c==='R')){st.mw=1;st.mc=0;crcStart()}else{crcStop();st.mw=0;st.mc=1;single()}};
const deriveEwd=()=>{const E=[];
 if(st.dfdrF)E.push({t1:'RECORDER',t2:'DFDR FAULT',tx:'RECORDER DFDR FAULT',c:'A'});
 if(st.cvrF)E.push({t1:'RECORDER',t2:'CVR FAULT',tx:'RECORDER CVR FAULT',c:'A'});
 st.ewd=E};
const autoAlert=()=>{deriveEwd();alertCheck()};
/* cenas */
const buildState=()=>{const m=M[mi];st=Object.assign(mk(),clone(m.base));for(let i=0;i<=si;i++)Object.assign(st,clone(m.scenes[i].s||{}));const mw0=st.mw;deriveEwd();st.mw=mw0;calc()};
const enter=(i,say=true)=>{const m=M[mi];const prev=st;si=Math.max(0,Math.min(m.scenes.length-1,i));needIdx=0;info=null;buildState();const sc=m.scenes[si];hl=sc.hl||[];vw=sc.v||'E';
 if(sc.need)sc.need.forEach(n=>{if(n!=='fwd'&&n!=='mc'&&n!=='mw')hl=[...hl,n];});if(sc.need&&sc.need.includes('mw'))st.mw=1;
 alertCheck();render();if(say&&autoSay)speak(x(sc.t)+(sc.say2?'. '+sc.say2:''))};
const showInfo=(k,i)=>{info=k;infoSt=i;vw='E';st=Object.assign(mk(),INFO[k][1][i][1]);hl=[k];calc();render()};
let sprT=null;
const act=id=>{
 if(mode==='C'){const sc=M[mi].scenes[si];if(sc.need){const want=sc.need[needIdx];const okk=sc.any?sc.need.includes(id):id===want;
  if(okk){if(id==='mw'){crcStop()}enter(si+1);return}if(id==='mw'||id==='mc'){act0(id);return}root.querySelector('#rc-msg').innerHTML=`<span class="bad">${x(sc.hint)}</span>`;if(autoSay)speak(x(sc.hint));return}
  return act0(id)}
 act0(id)};
const tmo={};const pulse=k=>{st[k]=1;if(k==='tstA')st.didA=1;clearTimeout(tmo[k]);tmo[k]=setTimeout(()=>{if(st){st[k]=0;autoAlert();render()}},3500)};
const SMAP={'r-gnd':'r-gnd','r-test':'r-test','r-erase':'r-test','r-event':'r-event','r-aids':'r-event','r-printer':'r-event','tl-cvr':'r-gnd','tl-dfdr':'r-gnd','tl-ulb':'r-gnd'};
const tmV={};const pv=(k,v,ms,off)=>{st[k]=v;clearTimeout(tmV[k]);tmV[k]=setTimeout(()=>{if(st){st[k]=off;render()}},ms)};
const act0=id=>{
 if(id==='mw'){crcStop();st.mw=0;render();return}if(id==='mc'){st.mc=0;render();return}if(id==='snd1'){chime(800,1.6,.12);return}if(id==='snd2'){crcStart();st.mw=1;render();return}if(id==='snd0'){crcStop();st.mw=0;render();return}
 if(mode==='S'){const k=SMAP[id];if(k&&INFO[k])showInfo(k,0);return}
 if(id==='r-gnd'){st.gnd=st.gnd?0:1}
 else if(id==='r-test'){if((st.gnd||st.eng)&&st.pk&&st.ph==='GND'&&!st.cvrF){pv('cvrT',1,3000,0);st.didT=1;chime(800,1.6,.12)}}
 else if(id==='r-erase'){if(st.pk&&st.ph==='GND'&&!st.eng)pv('erase',1,3000,0)}
 else if(id==='r-event'){if(dfdrRec())st.ev=[...st.ev,1].slice(-4)}
 else if(id==='r-aids'){st.prt=1;st.prtN++;clearTimeout(tmV.p);tmV.p=setTimeout(()=>{if(st){st.prt=0;render()}},6000)}
 else if(id==='sw-eng'){if(st.eng){st.eng=0;st.tOff=0;st.ph='GND'}else{st.eng=1;st.wasEng=1;st.gnd=0}}
 else if(id==='sw-t'){st.tPwr+=5;st.tOff+=5}
 else if(id==='sw-pk'){st.pk=st.pk?0:1}
 else if(id==='rs'){st=Object.assign(mk(),clone(GND))}
 autoAlert();render()};
/* documentação */
const docs=()=>{const D=window.REC_DOC;if(!D)return '';if(mode==='G')return `<input id="rc-gq" placeholder="${t('gsearch')}" style="max-width:360px;margin-bottom:12px"><table class="gl"><tbody id="rc-gl">${D.gloss.slice().sort((a,b)=>a[0].localeCompare(b[0])).map(([k,p,e])=>`<tr data-g="${(k+' '+p+' '+e).toLowerCase().replace(/"/g,'')}"><th>${k}</th><td>${L==='en'?e:p}</td></tr>`).join('')}</tbody></table>`;
 const sec=s=>{let b=`<h3 id="rcf-${s.n}" style="margin:24px 0 8px"><span class="fcn">${s.n}</span> ${x(s.t)}</h3>`;if(s.tbl)b+=`<div class="scroll"><table class="gl">${s.tbl.map((r,i)=>`<tr>${r.map(c=>i?`<td>${x(c)}</td>`:`<th>${x(c)}</th>`).join('')}</tr>`).join('')}</table></div>`;if(s.b)b+=x(s.b).split('\n').map(l=>`<p style="margin:4px 0">${l}</p>`).join('');if(s.info)b+=s.info.map(k=>`<div class="card" style="margin:8px 0;padding:12px 16px"><b>${x(INFO[k][0])}</b><ul style="margin:6px 0 0">${INFO[k][1].map(l=>`<li>${x(l[0])}</li>`).join('')}</ul></div>`).join('');return b};
 return `<p class="note">${t('fcomnote')}</p><div class="row" style="gap:6px;flex-wrap:wrap">${D.manual.map(s=>`<button class="chip" style="min-height:34px;background:none" data-fc="${s.n}">${s.n}</button>`).join('')}</div>${D.manual.map(sec).join('')}`};
/* render */
const drawRight=()=>{const el=root&&root.querySelector('#rc-right');if(!el)return;const tabs=`<div class="seg" style="margin-bottom:8px">${['E','X','L'].map(v=>`<button data-vw="${v}" aria-selected="${vw===v}">${t('v'+v)}</button>`).join('')}</div>`;let body;
 if(vw==='E')body=liveSVG();else if(vw==='X')body=tailSVG()+`<div style="margin-top:10px">${liveSVG()}</div>`;else body=`<p class="note hl6">${t('vL')}</p>${locSVG()}`;
 el.innerHTML=tabs+body};
const render=()=>{calc();const m=M[mi];
 root.querySelector('#rc-mods').innerHTML=M.map((mm,i)=>`<button data-mod="${i}" aria-selected="${(mode==='C'||mode==='S')&&i===mi}">${x(mm.name)}</button>`).join('')+['P','E','G','F'].map(k=>`<button data-mod="${k}" aria-selected="${mode===k}">${t('m'+k)}</button>`).join('');
 const isDoc=mode==='G'||mode==='F';root.querySelector('.acg').hidden=isDoc;root.querySelector('#rc-nav').hidden=isDoc;root.querySelector('#rc-doc').innerHTML=isDoc?docs():'';if(isDoc){root.querySelector('#rc-top').innerHTML='';return}
 let top='';
 if(mode==='C'){const sc=m.scenes[si];top=`<div class="row" style="justify-content:space-between;gap:8px">${m.subj?`<select id="rc-subj" style="max-width:320px"><option value="">${t('subj')}…</option>${m.subj.map(([i,n])=>`<option value="${i}">${x(n)}</option>`).join('')}</select>`:'<span></span>'}<span class="row" style="gap:6px"><span class="st">${si+1}/${m.scenes.length}</span><button data-h="say">${t('listen')}</button><button data-h="hush">${t('stop')}</button><label class="row" style="gap:6px;font-size:14px"><input type="checkbox" id="rc-auto" ${autoSay?'checked':''} style="width:18px;min-height:18px"> ${t('auto')}</label></span></div><p class="say">${x(sc.t)}</p>${sc.need?`<p class="note" style="margin:0">${t('need')}</p>`:''}`}
 if(mode==='S')top=`<div class="card" style="margin-bottom:10px"><b>${t('sndT')}</b><div class="row" style="gap:8px;margin-top:8px"><button data-id="snd1">${t('sc1')}</button><button data-id="snd2">${t('sc2')}</button><button data-id="snd0">${t('sstop')}</button></div></div><p class="say">${t('sumHint')}</p><div class="row" style="gap:6px;flex-wrap:wrap"><span class="note" style="margin:0">${t('allsym')}</span>${Object.keys(INFO).map(k=>`<button class="chip" style="min-height:34px;${info===k?'background:var(--navy);color:#fff':'background:none'}" data-info="${k}">${x(INFO[k][0]).split(' (')[0]}</button>`).join('')}</div>${info?`<div class="card" style="margin-top:10px"><b>${x(INFO[info][0])}</b><p class="note" style="margin:4px 0 8px">${t('states')}</p><div style="display:grid;gap:6px">${INFO[info][1].map((l,i)=>`<button data-st="${i}" class="${i===infoSt?'pri':''}" style="text-align:start;min-height:40px">${x(l[0])}</button>`).join('')}</div></div>`:''}`;
 if(mode==='E')top=`<div class="row" style="justify-content:space-between"><b>${t('ex')} ${ex+1}/${EXS.length}</b><button data-h="say">${t('listen')}</button></div><p class="say">${x(EXS[ex].t)}</p>`;
 if(mode==='P')top=`<p class="say">${t('mP')}: ${L==='en'?'use GND CTL, CVR TEST/ERASE, DFDR EVENT and AIDS PRINT, start/stop the engines, advance time and insert failures (instructor).':'use GND CTL, CVR TEST/ERASE, DFDR EVENT e AIDS PRINT, ligue/corte os motores, avance o tempo e insira falhas (instrutor).'}</p>`;
 root.querySelector('#rc-top').innerHTML=top;
 root.querySelector('#rc-left').innerHTML=`<p class="note hl6">${t('glare')}</p><div class="glr"><button data-id="mw" class="mst mw${st.mw?' lit':''}"><span>MASTER</span><span>WARN</span></button><button data-id="mc" class="mst mc${st.mc?' lit':''}"><span>MASTER</span><span>CAUT</span></button><label class="row" style="gap:6px;font-size:14px;margin-inline-start:auto;color:#e7eef9"><input type="checkbox" id="rc-snd" ${sndOn?'checked':''} style="width:18px;min-height:18px"> ${t('snd')}</label></div>${st.mw?`<p class="bad" style="margin:6px 0 0;font-size:14px">${t('mwHint')}</p>`:''}<p class="note hl6" style="margin-top:12px">${t('ovh')}</p>${panel()}<p class="note hl6" style="margin-top:12px">${t('ecp')}</p>${ecpH()}${sim()}`;
 drawRight();const sc=mode==='C'&&m.scenes[si];
 root.querySelector('#rc-nav').innerHTML=mode==='C'?`<button data-h="prev" ${si?'':'disabled'}>‹ ${t('prev')}</button><span id="rc-msg" aria-live="polite">${sc.end?`<span class="ok">${t('done')}</span>`:''}</span><button class="pri" data-h="next" ${si<m.scenes.length-1&&!sc.need?'':'disabled'}>${t('next')} ›</button>`:mode==='E'?`<button data-h="eprev" ${ex?'':'disabled'}>‹ ${t('prev')}</button><span id="rc-msg" aria-live="polite">${emsg}</span><span class="row"><button class="pri" data-h="check">${t('check')}</button><button data-h="enext" ${ex<EXS.length-1?'':'disabled'}>${t('next')} ›</button></span>`:'<span id="rc-msg"></span>'};
const CSS=`<style>.ovh2{background:#5b6b78;padding:12px;border-radius:10px;display:grid;gap:12px}.ovh2.small{padding:10px}.ovh2.hlb{outline:3px solid #ffd21f}.orow{display:flex;gap:10px;flex-wrap:wrap;align-items:flex-start;justify-content:space-between}.orow.r3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr)) minmax(0,1.6fr) repeat(2,minmax(0,1fr));gap:6px;justify-items:center}.r3 .sel button{padding:0 4px;font-size:10px}.r3 .pbk{width:100%;max-width:60px}
.pbk{display:flex;flex-direction:column;align-items:center;gap:6px;background:none;border:0;padding:0;min-height:0;color:#fff;cursor:pointer;width:64px}.pbl{font:600 10.5px/1.1 Saira,Arial,sans-serif;text-align:center;min-height:24px;color:#fff}
.pbf{width:100%;max-width:60px;aspect-ratio:1;background:#16191d;border:2px solid #2a2f35;border-radius:4px;display:grid;grid-template-rows:1fr 1fr;place-items:center;font:700 12px Saira,Arial,sans-serif}.pbf i{font-style:normal}.pbk.hl .pbf,.hlb{outline:3px solid #ffd21f;outline-offset:2px;border-radius:8px}
.selw,.knw{display:flex;flex-direction:column;align-items:center;gap:2px}.rot{width:112px;height:auto;display:block}.hz{cursor:pointer}.kv{font:600 10px Saira,Arial,sans-serif;color:#cfd8e3;opacity:.8}.sel{display:flex;background:#16191d;border-radius:8px;padding:3px;gap:2px}.sel button{min-height:34px;padding:0 8px;font:600 11px Saira,Arial,sans-serif;background:none;color:#9fb0c9;border:0}.sel button.on{background:#e7eef9;color:#0a1c3a}
.kn{display:flex;align-items:center;gap:4px}.kn button{min-height:32px;width:30px;padding:0;background:#16191d;color:#fff;border:1px solid #444c56;font-size:18px}.dial{width:46px;height:46px;border-radius:50%;background:radial-gradient(circle at 50% 40%,#3a4350,#16191d);border:2px solid #2a2f35;display:grid;place-items:center;position:relative}
.dial::before{content:"";position:absolute;width:3px;height:18px;background:#fff;top:3px;left:calc(50% - 1.5px);transform-origin:50% 20px;transform:rotate(var(--a))}.dial b{font:600 10px Saira,Arial;color:#ffd21f;margin-top:22px}.kl{display:flex;justify-content:space-between;width:110px;font:600 9.5px Saira,Arial;color:#cfd8e3}.kl i{font-style:normal}
.ecp{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:6px;background:#2b3440;padding:10px;border-radius:10px}.ecp button{min-height:38px;padding:0 2px;font:600 11px Saira,Arial,sans-serif;background:#16191d;color:#e7eef9;border:1px solid #444c56;border-radius:6px}.ecp button.on{color:#2fd47a;border-color:#2fd47a}.ecp button.clr{color:#ffb020}.ecp button.hl,button.hl{outline:3px solid #ffd21f;outline-offset:2px}
.acg{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:16px;align-items:start}.say{font-size:17px;margin:8px 0}.hl6{margin:0 0 6px}.sym{cursor:pointer}
.glr{display:flex;gap:10px;align-items:center;background:#1a222c;padding:10px;border-radius:10px}.mst{display:flex;flex-direction:column;align-items:center;justify-content:center;width:84px;min-height:52px;border-radius:6px;font:700 12px/1.1 Saira,Arial,sans-serif;background:#16191d;border:2px solid #2a2f35;color:#3a3f47;padding:4px}.mst.mw.lit{background:#3a0a0a;color:#ff4d4d;border-color:#ff4d4d;brc-shadow:0 0 14px #ff4d4d88}.mst.mc.lit{background:#3a2a05;color:#ffb020;border-color:#ffb020;brc-shadow:0 0 14px #ffb02088}
.gl{border-collapse:collapse;width:100%}.gl th,.gl td{text-align:start;padding:8px 10px;border-bottom:1px solid var(--line);vertical-align:top;font-size:15px}.gl th{white-space:nowrap;font-family:Saira,Arial,sans-serif}.fcn{font-family:Saira,Arial,sans-serif;background:var(--navy);color:var(--yl);border-radius:6px;padding:2px 8px;font-size:14px;margin-inline-end:6px}
.ill{overflow:hidden;border-radius:12px;background:#0b1426}.ill img{display:block;width:100%;height:auto;animation:kb 16s ease-in-out infinite alternate;transform-origin:45% 50%}@keyframes kb{0%{transform:scale(1)}100%{transform:scale(1.12) translate(-2%,1%)}}
.spin{animation:vspin .8s linear infinite}@keyframes vspin{to{transform:rotate(360deg)}}.flow{stroke-dasharray:10 8;animation:hflow 1s linear infinite}@keyframes hflow{to{stroke-dashoffset:-18}}@media(prefers-reduced-motion:reduce){.ill img,.flow,.spin{animation:none}}
.fpn{background:#4f5f6c;border-radius:8px;padding:6px 4px 8px;display:grid;gap:4px}.fpt{font:700 11px Saira,Arial;color:#fff;text-align:center;letter-spacing:.08em}.ped2{background:#2b3440;border-radius:10px;padding:10px;display:grid;gap:10px}.prow{display:flex;gap:10px;justify-content:space-between;align-items:flex-start;flex-wrap:wrap}.cg{display:flex;flex-direction:column;gap:4px;align-items:center}.cgl{font:600 10.5px Saira,Arial;color:#cfd8e3;text-align:center}.vsel{flex-wrap:wrap;justify-content:center}.apb,.tob,.pdb,.kn .rst{width:auto!important;padding:0 6px;font-size:10px}.rst{min-height:34px;padding:0 10px;font:700 11px Saira,Arial;background:#16191d;color:#e7eef9;border:1px solid #444c56;border-radius:6px}.apb.on{color:#2fd47a;border-color:#2fd47a}.tob{background:#5a1010;color:#fff;border-color:#a33}.pdb.on{color:#22c8ec;border-color:#22c8ec}.lcd{font:600 13px 'Courier New',monospace;color:#ffb020;background:#0b0f14;padding:6px 8px;border-radius:4px;min-width:70px;text-align:center}.prl{display:flex;gap:8px;align-items:center;background:#16191d;border:1px solid #444c56;border-radius:6px;padding:4px 10px;font:700 12px Saira,Arial;cursor:pointer}
.blk{animation:cblk 1s steps(2,start) infinite}@keyframes cblk{50%{opacity:.2}}.hlp{animation:hlp 1.2s ease-in-out infinite}@keyframes hlp{50%{stroke-opacity:.35;fill-opacity:.4}}@media(max-width:820px){.acg{grid-template-columns:minmax(0,1fr)}.ecp{grid-template-columns:repeat(4,minmax(0,1fr))}}</style>`;
const CSSx=s=>s.replace(/[^a-zA-Z0-9-]/g,'\\$&');
const open=(container,lang)=>{L=lang;root=container;mi=0;si=0;mode='C';ex=0;st=null;lastAlert='';
 root.innerHTML=CSS+`<div class="seg" id="rc-mods" style="margin-bottom:12px"></div><div id="rc-top"></div><div id="rc-doc"></div><div class="acg" style="margin-top:8px"><div id="rc-left"></div><div id="rc-right"></div></div><div class="row" id="rc-nav" style="justify-content:space-between;margin-top:14px"></div><p class="note">${t('note')}</p>`;
 root.addEventListener('pointerdown',e=>{const hb=e.target.closest('[data-id^="man-"]');if(hb&&(mode==='P'||mode==='E')){const id=hb.dataset.id;clearInterval(holdT);holdT=setInterval(()=>act(id),160)}const c=ac();if(c&&c.state!=='running')c.resume().catch(()=>{})},{passive:true});
 root.addEventListener('toggle',e=>{if(e.target.tagName==='DETAILS')fOpen=e.target.open},true);const rel=()=>{if(holdT){clearInterval(holdT);holdT=null}if(st&&st.mv){st.mv=0;render()}};window.addEventListener('pointerup',rel);window.addEventListener('pointercancel',rel);
 root.addEventListener('click',e=>{const md=e.target.closest('[data-mod]'),vb=e.target.closest('[data-vw]'),h=e.target.closest('[data-h]'),el=e.target.closest('[data-id]'),inf=e.target.closest('[data-info]'),sb=e.target.closest('[data-st]'),fc=e.target.closest('[data-fc]');
  if(inf){showInfo(inf.dataset.info,0);return}if(sb){showInfo(info,+sb.dataset.st);return}if(fc){const e2=root.querySelector("#rcf-"+CSSx(fc.dataset.fc));e2&&e2.scrollIntoView({behavior:'smooth',block:'start'});return}
  if(md){hush();crcStop();lastAlert='';const v=md.dataset.mod;Object.values(tmo).forEach(clearTimeout);if(v==='G'||v==='F'){mode=v;render();return}if(v==='P'){mode='P';st=Object.assign(mk(),clone(GND));hl=[];vw='E';autoAlert();render()}else if(v==='E'){mode='E';ex=0;emsg='';st=Object.assign(mk(),clone(EXS[0].s));hl=[];vw='E';autoAlert();render()}else{mi=+v;mode=M[mi].summary?'S':'C';if(mode==='S'){st=Object.assign(mk(),clone(M[mi].base));hl=[];info=null;infoSt=0;vw='E';render();if(autoSay)speak(x(M[mi].scenes[0].t))}else{st=null;enter(0)}}return}
  if(vb){vw=vb.dataset.vw;drawRight();return}
  if(h){const a=h.dataset.h;if(a==='say')speak(mode==='E'?x(EXS[ex].t):x(M[mi].scenes[si].t));if(a==='hush')hush();if(a==='next')enter(si+1);if(a==='prev')enter(si-1,false);
   if(a==='enext'||a==='eprev'){emsg='';ex+=a==='enext'?1:-1;st=Object.assign(mk(),clone(EXS[ex].s));lastAlert='';autoAlert();render()}
   if(a==='check'){calc();emsg=EXS[ex].ok()?`<span class="ok">${t('ok')}</span>`:`<span class="bad">${t('nok')}</span>`;root.querySelector('#rc-msg').innerHTML=emsg}return}
  if(el){e.preventDefault();act(el.dataset.id)}});
 root.addEventListener('input',e=>{if(e.target.id==='rc-gq'){const q=e.target.value.toLowerCase();root.querySelectorAll('#rc-gl tr').forEach(r=>r.hidden=!!q&&!r.dataset.g.includes(q))}});
 root.addEventListener('change',e=>{if(e.target.id==='rc-subj'&&e.target.value!=='')enter(+e.target.value);if(e.target.id==='rc-auto')autoSay=e.target.checked;if(e.target.id==='rc-snd'){sndOn=e.target.checked;if(!sndOn)crcStop()}const f=e.target.closest('[data-fl]');if(f){const k=f.dataset.fl;st[k]=f.checked?1:0;lastAlert='';calc();autoAlert();render()}});
 clearInterval(tickT);tickT=setInterval(()=>{if(root&&root.isConnected&&st){blink=!blink;tick()}else clearInterval(tickT)},500);
 enter(0)};
return {open,hush:()=>{hush();crcStop();clearInterval(tickT)},title:l=>TXT.title[l==='en'?'en':'pt']};
})();
