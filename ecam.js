/* ECAM A320 — curso interativo NEOSIMBR (textos, desenhos e lógica próprios; simplificado para fins didáticos) */
window.ECAM_NEO=(()=>{
let L='pt';const T=(pt,en)=>({pt,en});const x=o=>typeof o==='string'?o:o?(o[L]??o.pt):'';
const TXT={
 title:T('ATA 31 · ECAM — curso interativo NEOSIMBR','ATA 31 · ECAM — NEOSIMBR interactive course'),
 listen:T('Ouvir','Listen'),stop:T('Parar','Stop'),auto:T('Narração automática','Auto narration'),prev:T('Anterior','Previous'),next:T('Próximo','Next'),
 subj:T('Assuntos','Subjects'),done:T('Módulo concluído','Module completed'),need:T('Sua vez: execute a ação na cabine.','Your turn: perform the action in the cockpit.'),
 mP:T('Praticar livre (ECAM)','Free practice (ECAM)'),mE:T('Exercícios','Exercises'),mG:T('Glossário','Glossary'),mF:T('Manual NEOSIMBR (FCOM)','NEOSIMBR manual (FCOM)'),
 ovh:T('Overhead — painel ELEC (usado no exemplo de falha)','Overhead — ELEC panel (used in the failure example)'),ped:T('Comandos usados nos exemplos','Controls used in the examples'),ecp:T('',''),
 ewd:T('E/WD — Engine / Warning Display (ECAM superior)','E/WD — Engine / Warning Display (upper ECAM)'),sd:T('SD — System Display (ECAM inferior)','SD — System Display (lower ECAM)'),glare:T('Alertas principais','Master alerts'),snd:T('Som','Sound'),
 vE:T('ECAM (ao vivo)','ECAM (live)'),vA:T('Fases de voo','Flight phases'),vL:T('Onde fica','Location'),vI:T('E/WD grande','Large E/WD'),vS:T('SD grande','Large SD'),
 fwd:T('Ativar','Activate'),fails:T('Falhas (instrutor)','Failures (instructor)'),reset:T('Reiniciar','Reset'),
 check:T('Verificar','Check'),ok:T('Correto!','Correct!'),nok:T('Ainda não. Observe o ECAM e tente de novo.','Not yet. Watch the ECAM and try again.'),ex:T('Exercício','Exercise'),
 sumHint:T('Clique em qualquer comando ou indicação para ver todos os estados.','Click any control or indication to see all its states.'),states:T('Toque em cada estado:','Tap each state:'),allsym:T('Todos os itens:','All items:'),
 sndT:T('Sons de alerta (sintetizados):','Alert sounds (synthesized):'),sc1:T('Chime único — MASTER CAUTION','Single chime — MASTER CAUTION'),sc2:T('CRC — MASTER WARNING','CRC — MASTER WARNING'),sstop:T('Parar som','Stop sound'),mwHint:T('Aperte MASTER WARN para silenciar.','Press MASTER WARN to silence.'),
 gsearch:T('Buscar termo…','Search term…'),fcomnote:T('Mesma estrutura e nomes do FCOM (ATA 31, ECAM), com texto NEOSIMBR. No avião real, use sempre a documentação oficial do operador.','Same structure and names as the FCOM (ATA 31, ECAM), with NEOSIMBR text. On the real aircraft, always use the operator official documentation.'),
 notsim:T('Página simplificada NEOSIMBR.','Simplified NEOSIMBR page.'),
 note:T('Curso NEOSIMBR baseado no estudo do sistema. Lógica e valores simplificados: conferir com a documentação atual do seu operador.','NEOSIMBR course based on the system study. Simplified logic and values: check against your operator current documentation.'),
 gnd:T('No solo','On ground'),fl:T('Em voo','In flight'),tog:T('Teclas do ECAM: a tecla da página acende verde. CLR e STS acendem quando há algo para limpar ou ver.','ECAM keys: the page key lights green. CLR and STS light when there is something to clear or see.')
};
const t=k=>x(TXT[k]);
/* fases de voo do FWC (1 a 10) */
const PH=[null,T('Energia elétrica','Electrical power'),T('1º motor ligado','1st engine started'),T('Potência de decolagem','Takeoff power'),T('80 kt','80 kt'),T('Decolagem (lift off)','Lift off'),T('1500 ft','1500 ft'),T('800 ft','800 ft'),T('Toque','Touchdown'),T('80 kt (pouso)','80 kt (landing)'),T('2º motor cortado','2nd engine shutdown')];
const BASE={ph:6,eng:1,thr:'CL',flaps:0,gear:0,pk:0,brk:0,splr:0,signs:1,cabin:1,abrk:'',trim:0,tocfg:0,tocfgOk:0,apu:0,ext:0,gen1:1,gen1F:0,cfgF:0,eng1F:0,hydGF:0,uprF:0,lwrF:0,xfrE:'NORM',
 sd:'CRZ',hold:'',ewd:[],sts:[],clr:[],canc:[],rcl:0,mw:0,mc:0,live:0,brtU:1,brtL:1,fob:9800,gw:62.4,tat:-26,sat:-49,utc:'14H35',tomemo:0,ldgmemo:0,genTry:0,stsRem:0};
let st;const clone=o=>JSON.parse(JSON.stringify(o));const mk=()=>clone(BASE);
const calc=()=>{};
const tick=()=>{if(!((mode==='P'||mode==='E'))&&!st.live)return;autoAlert();render()};
/* ---------- módulos ---------- */
const M=[];
const CRZ={ph:6,eng:1,thr:'CL',flaps:0,gear:0,sd:'CRZ',pk:0};
const GATE={ph:1,eng:0,thr:'IDLE',flaps:0,gear:1,pk:1,apu:1,sd:'DOOR',signs:0,cabin:0,splr:0,abrk:'',fob:9800,gw:64.2,tat:22,sat:22,utc:'09H10'};
M.push({id:'sys',name:T('1. Sistema ECAM','1. ECAM system'),base:CRZ,subj:[[0,T('Telas','Displays')],[4,T('Níveis de alerta','Alert levels')],[9,T('Painel do ECAM','ECAM control panel')]],scenes:[
 {t:T('O ECAM (Electronic Centralized Aircraft Monitoring) mostra parâmetros de motor, combustível e sistemas, e avisa a tripulação dos problemas com o procedimento a seguir.','The ECAM (Electronic Centralized Aircraft Monitoring) shows engine, fuel and system parameters, and warns the crew of problems with the procedure to follow.'),v:'L'},
 {t:T('Duas telas no centro do painel: em cima o E/WD (motores, combustível, flaps, alertas e memos); embaixo o SD (páginas de sistema e dados fixos).','Two displays in the center of the panel: on top the E/WD (engines, fuel, flaps, warnings and memos); below the SD (system pages and permanent data).'),hl:['ewd','sd']},
 {t:T('Dois FWC (Flight Warning Computers) geram alertas, memos e sons; dois SDAC captam os dados dos sistemas; três DMC desenham as telas.','Two FWCs (Flight Warning Computers) generate warnings, memos and sounds; two SDACs acquire system data; three DMCs generate the displays.'),v:'L'},
 {t:T('Filosofia "dark cockpit": com tudo normal, nenhuma luz acesa no overhead e nenhum alerta no ECAM. Qualquer luz é informação.','"Dark cockpit" philosophy: with everything normal, no light on in the overhead and no ECAM alert. Any light is information.')},
 {t:T('Nível 3 (o mais grave): vermelho, CRC contínuo e MASTER WARN piscando. Exige ação imediata (ex.: fogo, configuração errada na decolagem).','Level 3 (most serious): red, continuous repetitive chime and flashing MASTER WARN. Needs immediate action (e.g. fire, wrong takeoff configuration).'),s:{cfgF:1,ph:3,eng:1,thr:'TOGA',mw:1},hl:['mw','ewd']},
 {t:T('Nível 2: âmbar, chime único e MASTER CAUT. Pede atenção, mas não ação imediata.','Level 2: amber, single chime and MASTER CAUT. Needs awareness, not immediate action.'),s:Object.assign({},CRZ,{cfgF:0,mw:0,gen1F:1,mc:1}),hl:['mc','ewd']},
 {t:T('Nível 1: âmbar, sem som nem luz master — só monitorar (ex.: perda de redundância).','Level 1: amber, no sound nor master light — monitor only (e.g. loss of redundancy).'),s:{gen1F:0,mc:0,hydGF:1}},
 {t:T('Memos: lembretes em verde (ou âmbar) para funções ligadas temporariamente: ex. SEAT BELTS, APU AVAIL, T.O e LDG memo.','Memos: green (or amber) reminders for temporarily used functions: e.g. SEAT BELTS, APU AVAIL, T.O and LDG memos.'),s:{hydGF:0,apu:1}},
 {t:T('Em cada alerta: título sublinhado (sistema + falha), ações em azul (somem ao serem feitas), condições em branco. Falhas secundárias aparecem com * na direita.','In each alert: underlined title (system + failure), actions in blue (they disappear when done), conditions in white. Secondary failures appear with * on the right.'),s:{apu:0,gen1F:1},hl:['ewd']},
 {t:T('Painel do ECAM no pedestal: brilho das duas telas, T.O CONFIG, EMER CANC, as teclas das páginas e CLR, STS, RCL.','ECAM control panel on the pedestal: brightness of both displays, T.O CONFIG, EMER CANC, the page keys and CLR, STS, RCL.'),s:{gen1F:0},hl:['p-ecp']},
 {t:T('A tecla de uma página mostra aquela página no SD e acende verde. Aperte HYD.','A page key shows that page on the SD and lights green. Press HYD.'),need:['ecp-HYD'],hint:T('Não. Aperte HYD no painel do ECAM.','No. Press HYD on the ECAM panel.')},
 {t:T('Página HYD com os três sistemas (verde, azul e amarelo). Apertando de novo, volta ao modo automático. ALL mostra uma página após a outra (segurando, mudam a cada segundo).','HYD page with the three systems (green, blue and yellow). Pressing again returns to automatic mode. ALL shows one page after the other (held, they change every second).'),s:{sd:'HYD'},hl:['ecp-ALL'],end:1}
].map(s=>Object.assign({v:'E'},s))});
M.push({id:'ewd',name:T('2. E/WD em detalhe','2. E/WD in detail'),base:CRZ,subj:[[0,T('Motores','Engines')],[4,T('Combustível e flaps','Fuel and flaps')],[6,T('Área de alertas e memos','Warning and memo area')]],scenes:[
 {t:T('Parte de cima do E/WD: parâmetros principais dos motores (aqui IAE V2500): EPR em cima (parâmetro de potência), EGT no meio, N1 embaixo, N2 e FF (fluxo) em números.','Top part of the E/WD: primary engine parameters (here IAE V2500): EPR on top (thrust parameter), EGT in the middle, N1 below, N2 and FF (fuel flow) as numbers.'),hl:['ewd']},
 {t:T('No alto à direita, o modo e o limite de potência do FADEC (CL, FLX, MCT, TOGA) com o valor de EPR limite.','Top right, the FADEC thrust limit mode and value (CL, FLX, MCT, TOGA) with the limit EPR value.')},
 {t:T('Ponteiro verde = normal; âmbar = acima do limite de atenção; vermelho = limite excedido. Em CFM, o parâmetro de potência é N1.','Green pointer = normal; amber = above caution limit; red = limit exceeded. On CFM, the thrust parameter is N1.'),s:{thr:'TOGA'}},
 {t:T('Na partida: válvula de partida, ignição (A/B) e combustível aparecem perto do N2 (veja Motores).','During start: start valve, ignition (A/B) and fuel appear near N2 (see Power plant).'),s:{thr:'CL'}},
 {t:T('FOB: combustível total a bordo. Âmbar se os dados de combustível estiverem degradados.','FOB: total fuel on board. Amber if fuel data are degraded.')},
 {t:T('Indicação de slats/flaps: S e F com a posição (1, 1+F, 2, 3, FULL). Ao mover, em ciano até chegar.','Slat/flap indication: S and F with the position (1, 1+F, 2, 3, FULL). While moving, in cyan until reached.'),s:{flaps:2}},
 {t:T('Área de baixo, à esquerda: alertas com o procedimento ou os memos. À direita: falhas secundárias, memos especiais e lembretes (ex.: LAND ASAP, STS).','Lower area, left: alerts with the procedure or the memos. Right: secondary failures, special memos and reminders (e.g. LAND ASAP, STS).'),s:{flaps:0,gen1F:1}},
 {t:T('Quando o procedimento não cabe, aparece a seta verde (há mais linhas embaixo). STS na base: existe página STATUS para revisar.','When the procedure does not fit, the green arrow appears (more lines below). STS at the bottom: there is a STATUS page to review.'),s:{gen1F:0,hydGF:1,clr:['HYD G RSVR LO AIR PR']},end:1}
].map(s=>Object.assign({v:'E'},s))});
M.push({id:'sd',name:T('3. SD e páginas de sistema','3. SD and system pages'),base:CRZ,subj:[[0,T('Dados fixos','Permanent data')],[1,T('Páginas','Pages')],[13,T('Páginas automáticas','Automatic pages')]],scenes:[
 {t:T('Embaixo do SD, sempre: TAT e SAT, hora UTC e peso bruto (GW). Acima, a página do sistema.','At the bottom of the SD, always: TAT and SAT, UTC time and gross weight (GW). Above, the system page.'),hl:['sd']},
 {t:T('Vamos ver todas. Aperte ENG (parâmetros secundários dos motores: óleo, vibração, válvulas).','Let us see them all. Press ENG (secondary engine parameters: oil, vibration, valves).'),need:['ecp-ENG'],hint:T('Aperte ENG.','Press ENG.')},
 {t:T('Agora BLEED.','Now BLEED.'),s:{sd:'ENG'},need:['ecp-BLEED'],hint:T('Aperte BLEED.','Press BLEED.')},
 {t:T('PRESS.','PRESS.'),s:{sd:'BLEED'},need:['ecp-PRESS'],hint:T('Aperte PRESS.','Press PRESS.')},
 {t:T('ELEC (AC e DC).','ELEC (AC and DC).'),s:{sd:'PRESS'},need:['ecp-ELEC'],hint:T('Aperte ELEC.','Press ELEC.')},
 {t:T('HYD.','HYD.'),s:{sd:'ELEC'},need:['ecp-HYD'],hint:T('Aperte HYD.','Press HYD.')},
 {t:T('FUEL.','FUEL.'),s:{sd:'HYD'},need:['ecp-FUEL'],hint:T('Aperte FUEL.','Press FUEL.')},
 {t:T('APU.','APU.'),s:{sd:'FUEL'},need:['ecp-APU'],hint:T('Aperte APU.','Press APU.')},
 {t:T('COND.','COND.'),s:{sd:'APU'},need:['ecp-COND'],hint:T('Aperte COND.','Press COND.')},
 {t:T('DOOR (portas e oxigênio).','DOOR (doors and oxygen).'),s:{sd:'COND'},need:['ecp-DOOR'],hint:T('Aperte DOOR.','Press DOOR.')},
 {t:T('WHEEL.','WHEEL.'),s:{sd:'DOOR'},need:['ecp-WHEEL'],hint:T('Aperte WHEEL.','Press WHEEL.')},
 {t:T('F/CTL.','F/CTL.'),s:{sd:'WHEEL'},need:['ecp-FCTL'],hint:T('Aperte F/CTL.','Press F/CTL.')},
 {t:T('Há ainda CRUISE (só automática em cruzeiro) e STATUS (tecla STS). Aperte F/CTL de novo para voltar ao automático.','There are also CRUISE (automatic in cruise only) and STATUS (STS key). Press F/CTL again to return to automatic.'),s:{sd:'FCTL'},need:['ecp-FCTL'],hint:T('Aperte F/CTL de novo.','Press F/CTL again.')},
 {t:T('Páginas automáticas pela fase de voo: no solo DOOR; após a partida WHEEL; na decolagem ENG; no cruzeiro CRUISE; com o trem baixado WHEEL. Um alerta chama a página do sistema afetado. Veja a aba Fases de voo.','Automatic pages by flight phase: on ground DOOR; after engine start WHEEL; at takeoff ENG; in cruise CRUISE; with gear down WHEEL. An alert calls the affected system page. See the Flight phases tab.'),s:{sd:'CRZ'},v:'A',end:1}
].map(s=>Object.assign({v:'E'},s))});
M.push({id:'nor',name:T('4. Operação normal','4. Normal operation'),base:GATE,subj:[[0,T('Preparação','Preparation')],[5,T('T.O memo e T.O CONFIG','T.O memo and T.O CONFIG')],[11,T('Fases e inibições','Phases and inhibitions')],[15,T('Pouso','Landing')]],scenes:[
 {t:T('Na preparação, com energia, as telas ECAM acendem e o SD mostra DOOR. Confira o brilho das telas no painel do ECAM.','In preparation, with power, the ECAM displays come on and the SD shows DOOR. Check the display brightness on the ECAM panel.'),hl:['brtU','brtL']},
 {t:T('Aperte RCL para revisar alertas (inclusive os cancelados ou inibidos). Sem nada: NORMAL por 5 s.','Press RCL to review alerts (including cancelled or inhibited ones). With nothing: NORMAL for 5 s.'),need:['ecp-RCL'],hint:T('Aperte RCL.','Press RCL.')},
 {t:T('NORMAL: nenhum alerta guardado. Veja o STATUS: aperte STS.','NORMAL: no stored alert. Check STATUS: press STS.'),s:{rcl:1},need:['ecp-STS'],hint:T('Aperte STS.','Press STS.')},
 {t:T('STATUS NORMAL. Os memos atuais aparecem no E/WD (aqui APU AVAIL, PARK BRK).','STATUS NORMAL. Current memos show on the E/WD (here APU AVAIL, PARK BRK).'),s:{rcl:0,sd:'STS'}},
 {t:T('Motores ligados (fase 2): a página automática vira WHEEL. Os memos de táxi aparecem conforme os sistemas.','Engines running (phase 2): the automatic page becomes WHEEL. Taxi memos appear depending on the systems.'),s:{ph:2,eng:1,apu:0,pk:0,sd:'WHEEL'}},
 {t:T('Antes da decolagem, o T.O memo aparece (2 min após o 2º motor ou ao apertar T.O CONFIG): itens azuis = falta fazer; verdes = feito.','Before takeoff, the T.O memo appears (2 min after the 2nd engine or when T.O CONFIG is pressed): blue items = still to do; green = done.'),s:{tomemo:1}},
 {t:T('Arme o autobrake MAX, sinais ON, cabine pronta, spoilers armados e flaps de decolagem (fizemos por você — veja as linhas ficarem verdes).','Arm autobrake MAX, signs ON, cabin ready, spoilers armed and takeoff flaps (we did it for you — watch the lines turn green).'),s:{abrk:'MAX',signs:1,cabin:1,splr:1,flaps:1}},
 {t:T('Agora o teste T.O CONFIG: simula potência de decolagem e checa slats/flaps, pitch trim, speed brakes, freios, trim do leme etc. Aperte T.O CONFIG.','Now the T.O CONFIG test: it simulates takeoff power and checks slats/flaps, pitch trim, speed brakes, brakes, rudder trim etc. Press T.O CONFIG.'),need:['tocfg'],hint:T('Não. Aperte T.O CONFIG.','No. Press T.O CONFIG.')},
 {t:T('Tudo certo: T.O CONFIG NORMAL no memo. Se algo estivesse errado, viria o alerta vermelho (ex.: CONFIG FLAPS NOT IN T.O CONFIG).','All good: T.O CONFIG NORMAL in the memo. If something were wrong, the red warning would come (e.g. CONFIG FLAPS NOT IN T.O CONFIG).'),s:{tocfgOk:1}},
 {t:T('Teste de novo com os flaps recolhidos (colocamos em 0). Aperte T.O CONFIG.','Test again with flaps retracted (we set 0). Press T.O CONFIG.'),s:{flaps:0,tocfgOk:0},need:['tocfg'],hint:T('Aperte T.O CONFIG.','Press T.O CONFIG.')},
 {t:T('Alerta vermelho de configuração, CRC e MASTER WARN: corrija antes de decolar. Flaps de volta em 1.','Red configuration warning, CRC and MASTER WARN: fix it before takeoff. Flaps back to 1.'),s:{cfgF:1,mw:1},hl:['ewd','mw']},
 {t:T('Decolagem (fases 3 a 5): aparece T.O INHIBIT magenta — a maioria dos alertas fica inibida para não distrair (exceto os mais graves). O SD mostra ENG.','Takeoff (phases 3 to 5): T.O INHIBIT appears in magenta — most alerts are inhibited not to distract (except the most serious). The SD shows ENG.'),s:{cfgF:0,mw:0,flaps:1,ph:4,thr:'FLX',sd:'ENG',tomemo:0},v:'A',hl:['ewd']},
 {t:T('Acima de 1500 ft (fase 6): sem inibição, SD em CRUISE depois de recolher os flaps.','Above 1500 ft (phase 6): no inhibition, SD on CRUISE after flap retraction.'),s:{ph:6,thr:'CL',flaps:0,sd:'CRZ',gear:0},v:'A'},
 {t:T('Uma caution inibida na decolagem aparece depois da fase 5; com RCL você revê o que foi inibido.','A caution inhibited on takeoff appears after phase 5; with RCL you can review what was inhibited.'),v:'A'},
 {t:T('Na aproximação, abaixo de 2000 ft com trem baixado, aparece o LDG memo: LDG GEAR DN, SIGNS ON, CABIN READY, SPLRS ARM, FLAPS FULL (ou CONF 3).','On approach, below 2000 ft with gear down, the LDG memo appears: LDG GEAR DN, SIGNS ON, CABIN READY, SPLRS ARM, FLAPS FULL (or CONF 3).'),s:{ph:6,gear:1,ldgmemo:1,flaps:3,sd:'WHEEL',splr:0}},
 {t:T('Complete: flaps FULL e spoilers armados (feito). Todas as linhas verdes.','Complete: flaps FULL and spoilers armed (done). All lines green.'),s:{flaps:4,splr:1}},
 {t:T('Abaixo de 800 ft (fases 7 e 8): LDG INHIBIT magenta. Depois do pouso e do corte dos motores (fase 10), o ciclo recomeça.','Below 800 ft (phases 7 and 8): LDG INHIBIT in magenta. After landing and engine shutdown (phase 10), the cycle restarts.'),s:{ph:7,ldgmemo:0},v:'A',end:1}
].map(s=>Object.assign({v:'E'},s))});
M.push({id:'abn',name:T('5. Procedimentos ECAM','5. ECAM procedures'),base:CRZ,subj:[[0,T('Caution (nível 2)','Caution (level 2)')],[11,T('EMER CANC e RCL','EMER CANC and RCL')]],scenes:[
 {t:T('Cruzeiro tranquilo… Clique em Ativar.','Quiet cruise… Click Activate.'),need:['fwd'],hint:T('Clique em Ativar.','Click Activate.')},
 {t:T('Chime e MASTER CAUT. O primeiro piloto que vê anuncia o título. Aperte MASTER CAUT.','Chime and MASTER CAUT. The first pilot who sees it announces the title. Press MASTER CAUT.'),s:{gen1F:1,mc:1,sd:'ELEC'},need:['mc'],hint:T('Não. Aperte MASTER CAUT.','No. Press MASTER CAUT.')},
 {t:T('ELEC GEN 1 FAULT e a página ELEC chamada sozinha (GEN 1 âmbar). O PF diz "ECAM ACTIONS" e mantém o voo; o PNF lê e faz. Primeira ação: GEN 1 OFF THEN ON — aperte GEN 1.','ELEC GEN 1 FAULT and the ELEC page called automatically (amber GEN 1). The PF says "ECAM ACTIONS" and flies; the PNF reads and acts. First action: GEN 1 OFF THEN ON — press GEN 1.'),s:{mc:0},need:['gen1'],hint:T('Não. Aperte GEN 1 (painel ELEC).','No. Press GEN 1 (ELEC panel).')},
 {t:T('Desligado. Agora ligue de novo (aperte GEN 1).','Off. Now switch it back on (press GEN 1).'),s:{gen1:0},need:['gen1'],hint:T('Aperte GEN 1 de novo.','Press GEN 1 again.')},
 {t:T('O reset não funcionou: a próxima linha pede GEN 1 OFF. Aperte GEN 1.','The reset did not work: the next line calls GEN 1 OFF. Press GEN 1.'),s:{gen1:1,genTry:1},need:['gen1'],hint:T('Aperte GEN 1.','Press GEN 1.')},
 {t:T('Ação feita, a linha azul some. Com o APU disponível, a próxima linha seria APU GEN (aqui o GEN 2 alimenta tudo pelo BUS TIE). Pergunte "CLEAR ELEC?" e, com o "CLEAR ELEC" do PF, aperte CLR.','Action done, the blue line disappears. With the APU available, the next line would be APU GEN (here GEN 2 feeds everything through the BUS TIE). Ask "CLEAR ELEC?" and, with the PF "CLEAR ELEC", press CLR.'),s:{gen1:0},need:['ecp-CLR'],hint:T('Não. Aperte CLR.','No. Press CLR.')},
 {t:T('Sem mais alertas: o STATUS aparece sozinho. Leia: INOP SYS GEN 1. Pergunte "REMOVE STATUS?" e aperte CLR.','No more alerts: STATUS appears automatically. Read: INOP SYS GEN 1. Ask "REMOVE STATUS?" and press CLR.'),s:{clr:['ELEC GEN 1 FAULT'],sd:'STS'},need:['ecp-CLR'],hint:T('Aperte CLR.','Press CLR.')},
 {t:T('Fim: "ECAM ACTIONS COMPLETE". O lembrete STS fica no E/WD; o STATUS volta na aproximação para o briefing.','End: "ECAM ACTIONS COMPLETE". The STS reminder stays on the E/WD; STATUS comes back on approach for the briefing.'),s:{sd:'CRZ'},hl:['ewd']},
 {t:T('Ordem do tratamento: voar, navegar, comunicar; depois ECAM: ler, fazer, confirmar, limpar alertas; STATUS; e só então outras listas (QRH) se houver.','Handling order: fly, navigate, communicate; then ECAM: read, act, confirm, clear alerts; STATUS; and only then other lists (QRH) if any.')},
 {t:T('Ações irreversíveis (FIRE p/b, ENG MASTER OFF, IDG, etc.) exigem confirmação dos dois pilotos antes de executar.','Irreversible actions (FIRE p/b, ENG MASTER OFF, IDG, etc.) need confirmation by both pilots before execution.')},
 {t:T('Nível 1 sem som: ex. HYD G RSVR LO AIR PR. Clique em Ativar.','Level 1 without sound: e.g. HYD G RSVR LO AIR PR. Click Activate.'),s:{gen1F:0,gen1:1,clr:[],genTry:0,sd:'CRZ'},need:['fwd'],hint:T('Clique em Ativar.','Click Activate.')},
 {t:T('Sem chime nem master: só o texto âmbar. Se o alerta fosse falso ou já tratado, EMER CANC cancela a caution até o fim do voo (fica CANCELLED CAUTION no STATUS). Aperte EMER CANC.','No chime nor master: only the amber text. If the alert were spurious or already handled, EMER CANC cancels the caution for the rest of the flight (CANCELLED CAUTION on STATUS). Press EMER CANC.'),s:{hydGF:1,sd:'HYD'},need:['emer'],hint:T('Não. Aperte EMER CANC.','No. Press EMER CANC.')},
 {t:T('Cancelada. Num warning (vermelho), EMER CANC só cala o som — o alerta fica. Para rever o que foi cancelado ou limpo, use RCL.','Cancelled. On a warning (red), EMER CANC only silences the sound — the alert stays. To review what was cancelled or cleared, use RCL.'),s:{canc:['HYD G RSVR LO AIR PR']},need:['ecp-RCL'],hint:T('Aperte RCL.','Press RCL.')},
 {t:T('RCL mostra de novo o alerta. Apertar RCL mais de 3 s também traz de volta as cautions canceladas.','RCL shows the alert again. Holding RCL more than 3 s also brings back cancelled cautions.'),s:{rcl:2},end:1}
].map(s=>Object.assign({v:'E'},s))});
M.push({id:'more',name:T('6. Além do CBT — falhas de tela e callouts','6. Beyond the CBT — display failures and callouts'),base:CRZ,subj:[[0,T('Falha de tela','Display failure')],[5,T('Callouts','Callouts')]],scenes:[
 {t:T('Se a tela de cima (E/WD) falhar, o E/WD passa sozinho para a tela de baixo. Clique em Ativar.','If the upper display (E/WD) fails, the E/WD moves automatically to the lower display. Clicking Activate.'),need:['fwd'],hint:T('Clique em Ativar.','Click Activate.')},
 {t:T('Agora só uma tela, com o E/WD. Para ver uma página de sistema, segure a tecla da página (aqui: aperte ELEC) — ela aparece no lugar do E/WD enquanto a tecla está apertada.','Now only one display, with the E/WD. To see a system page, hold the page key (here: press ELEC) — it replaces the E/WD while the key is pressed.'),s:{uprF:1},need:['ecp-ELEC'],hint:T('Aperte ELEC.','Press ELEC.')},
 {t:T('Página ELEC no lugar do E/WD (no avião, enquanto segura; aqui, até apertar de novo). Aperte ELEC de novo para voltar ao E/WD.','ELEC page instead of the E/WD (on the aircraft, while held; here, until pressed again). Press ELEC again to return to the E/WD.'),s:{hold:'ELEC'},need:['ecp-ELEC'],hint:T('Aperte ELEC de novo.','Press ELEC again.')},
 {t:T('Com as duas telas do ECAM perdidas, ECAM/ND XFR leva o E/WD para o ND do comandante ou do copiloto. Coloque em CAPT.','With both ECAM displays lost, ECAM/ND XFR takes the E/WD to the Captain or F/O ND. Set CAPT.'),s:{hold:'',lwrF:1},need:['xfrE-CAPT'],hint:T('Não. ECAM/ND XFR em CAPT.','No. ECAM/ND XFR to CAPT.')},
 {t:T('O E/WD aparece no ND 1. Telas de volta (uprF/lwrF limpos).','The E/WD appears on ND 1. Displays back (uprF/lwrF cleared).'),s:{xfrE:'CAPT'}},
 {t:T('Callouts padrão Airbus no ECAM: quem vê anuncia o TÍTULO; PF: "I HAVE CONTROLS, ECAM ACTIONS"; PNF lê e executa: "GEN 1… OFF THEN ON"; a cada fim de alerta: "CLEAR ELEC?" — PF: "CLEAR ELEC".','Airbus standard ECAM callouts: whoever sees it announces the TITLE; PF: "I HAVE CONTROLS, ECAM ACTIONS"; PNF reads and acts: "GEN 1… OFF THEN ON"; at each alert end: "CLEAR ELEC?" — PF: "CLEAR ELEC".'),s:{xfrE:'NORM',uprF:0,lwrF:0}},
 {t:T('No STATUS: "REMOVE STATUS?" — "REMOVE STATUS". No fim: "ECAM ACTIONS COMPLETE". Ações irreversíveis: "CONFIRM… ENG 1 MASTER?" — "CONFIRMED".','On STATUS: "REMOVE STATUS?" — "REMOVE STATUS". At the end: "ECAM ACTIONS COMPLETE". Irreversible actions: "CONFIRM… ENG 1 MASTER?" — "CONFIRMED".'),end:1}
].map(s=>Object.assign({v:'E'},s))});

const HLX={sys:{1:['ewd','sd'],3:['ew-memoL'],4:['mw','ew-memoL'],5:['mc','ew-memoL','sd-body'],6:['ew-memoL'],7:['ew-memoL','ew-memoR'],8:['ew-memoL'],9:['p-ecp','brtU','brtL','tocfg','emer','ecp-CLR','ecp-STS','ecp-RCL'],11:['sd-title','sd-body','ecp-HYD','ecp-ALL']},
 ewd:{0:['ew-epr','ew-egt','ew-n1','ew-n2','ew-ff'],1:['ew-lim'],2:['ew-epr','ew-lim'],3:['ew-n2','ew-ff'],4:['ew-fob'],5:['ew-flap'],6:['ew-memoL','ew-memoR'],7:['ew-memoL','ew-sts']},
 sd:{0:['sd-title','sd-tat','sd-utc','sd-gw'],1:['sd-title'],2:['sd-title'],3:['sd-title'],4:['sd-title'],5:['sd-title'],6:['sd-title'],7:['sd-title'],8:['sd-title'],9:['sd-title'],10:['sd-title'],11:['sd-title'],12:['sd-title'],13:['sd-title']},
 nor:{0:['brtU','brtL','sd-title'],2:['ew-memoL'],3:['sd-title','sd-body','ew-memoR'],4:['sd-title','ew-memoL','ew-memoR'],5:['ew-memoL','tocfg'],6:['ew-memoL'],8:['ew-memoL'],10:['ew-memoL','mw'],11:['ew-memoR','sd-title','ew-lim'],12:['sd-title','ew-flap'],13:['ecp-RCL'],14:['ew-memoL'],15:['ew-memoL','ew-flap'],16:['ew-memoR']},
 abn:{2:['ew-memoL','sd-body'],3:['ew-memoL'],4:['ew-memoL'],5:['ew-memoL','ecp-CLR'],6:['sd-title','sd-body','ecp-CLR'],7:['ew-sts'],11:['ew-memoL','sd-body'],12:['ew-memoL'],13:['ew-memoL']},
 more:{1:['sd-body'],2:['sd-body'],3:['p-sw'],4:['p-sw'],5:['ew-memoL'],6:['ew-memoL']}};
M.find(z=>z.id==='ewd').scenes.forEach(c=>c.v='I');M.find(z=>z.id==='sd').scenes.forEach((c,i)=>{if(i>=1&&i<=12)c.v='S'});
Object.entries(HLX).forEach(([id,o])=>{const m=M.find(z=>z.id===id);if(m)Object.entries(o).forEach(([i,h])=>{if(m.scenes[i])m.scenes[i].hl=h})});
const S_=(pt,en,p)=>[T(pt,en),p||{}];
const INFO={
 'ewd':[T('E/WD','E/WD'),[S_('Motores, FOB, flaps e memos (normal)','Engines, FOB, flaps and memos (normal)'),S_('Alerta nível 3 vermelho (com CRC e MASTER WARN)','Level 3 red warning (with CRC and MASTER WARN)',{cfgF:1,ph:3,thr:'TOGA'}),S_('Alerta nível 2 âmbar (chime e MASTER CAUT)','Level 2 amber caution (chime and MASTER CAUT)',{gen1F:1}),S_('T.O memo / LDG memo','T.O memo / LDG memo',{ph:2,tomemo:1})]],
 'sd':[T('SD','SD'),[S_('Página automática pela fase (DOOR, WHEEL, ENG, CRUISE)','Automatic page by phase (DOOR, WHEEL, ENG, CRUISE)'),S_('Página chamada por alerta','Page called by an alert',{gen1F:1,sd:'ELEC'}),S_('STATUS: limitações, INOP SYS, CANCELLED CAUTION','STATUS: limitations, INOP SYS, CANCELLED CAUTION',{sd:'STS',gen1F:1,clr:['ELEC GEN 1 FAULT'],gen1:0})]],
 'ecp-HYD':[T('Teclas de página','Page keys'),[S_('Aperta: mostra a página (luz verde); de novo: volta ao automático','Press: shows the page (green light); again: back to automatic',{sd:'HYD'}),S_('ALL: todas as páginas em sequência','ALL: all pages in sequence',{sd:'ENG'})]],
 'ecp-CLR':[T('CLR / STS / RCL','CLR / STS / RCL'),[S_('CLR (acesa): limpa o alerta ou o STATUS depois de tratado','CLR (lit): clears the alert or STATUS after handling',{gen1F:1}),S_('STS: mostra o STATUS (se não houver: NORMAL por 5 s)','STS: shows STATUS (if none: NORMAL for 5 s)',{sd:'STS'}),S_('RCL: traz de volta alertas limpos ou inibidos; >3 s também os cancelados','RCL: recalls cleared or inhibited alerts; >3 s also cancelled ones',{rcl:1})]],
 'emer':[T('EMER CANC e T.O CONFIG','EMER CANC and T.O CONFIG'),[S_('EMER CANC em warning: cala o som; em caution: cancela até o fim do voo','EMER CANC on a warning: silences; on a caution: cancels for the rest of the flight',{canc:['HYD G RSVR LO AIR PR'],sd:'STS'}),S_('T.O CONFIG: testa a configuração de decolagem; normal = T.O CONFIG NORMAL','T.O CONFIG: tests takeoff configuration; normal = T.O CONFIG NORMAL',{ph:2,tomemo:1,tocfgOk:1,flaps:1,abrk:'MAX',signs:1,cabin:1,splr:1})]],
 'mw':[T('MASTER WARN / MASTER CAUT','MASTER WARN / MASTER CAUT'),[S_('MASTER WARN vermelho piscando: nível 3 (aperte para calar)','Flashing red MASTER WARN: level 3 (press to silence)',{mw:1,cfgF:1,ph:3,thr:'TOGA'}),S_('MASTER CAUT âmbar: nível 2','Amber MASTER CAUT: level 2',{mc:1,gen1F:1})]]
};
M.push({id:'sum',name:T('7. Resumo','7. Summary'),base:Object.assign({},CRZ),summary:1,scenes:[{t:T('Resumo: clique em cada comando e indicação para revisar todos os estados.','Summary: click each control and indication to review all states.')}]});
const EXS=[
 {s:Object.assign({},CRZ),t:T('Mostre a página de combustível no SD.','Show the fuel page on the SD.'),ok:()=>st.sd==='FUEL'},
 {s:Object.assign({},GATE,{ph:2,eng:1,apu:0,pk:0,tomemo:1,abrk:'MAX',signs:1,cabin:1,splr:1,flaps:1}),t:T('Antes de alinhar: faça o teste de configuração de decolagem.','Before lining up: do the takeoff configuration test.'),ok:()=>st.tocfgOk},
 {s:Object.assign({},CRZ,{gen1F:1,sd:'ELEC'}),t:T('ELEC GEN 1 FAULT. Faça todas as ações e limpe até o STATUS.','ELEC GEN 1 FAULT. Do all actions and clear up to STATUS.'),ok:()=>st.clr.includes('ELEC GEN 1 FAULT')&&!st.gen1},
 {s:Object.assign({},CRZ,{hydGF:1,sd:'HYD'}),t:T('Caution sem importância já tratada: cancele-a até o fim do voo.','Unimportant caution already handled: cancel it for the rest of the flight.'),ok:()=>st.canc.length>0},
 {s:Object.assign({},CRZ,{uprF:1,lwrF:1}),t:T('As duas telas do ECAM apagaram. Recupere o E/WD.','Both ECAM displays went blank. Recover the E/WD.'),ok:()=>st.xfrE!=='NORM'},
 {s:Object.assign({},GATE),t:T('Preparação: revise os alertas guardados.','Preparation: review stored alerts.'),ok:()=>st.rcl>0},
 {s:Object.assign({},CRZ,{sd:'HYD'}),t:T('Volte o SD para o modo automático (página de cruzeiro).','Return the SD to automatic mode (cruise page).'),ok:()=>st.sd==='CRZ'}
];
/* ---------- desenho ---------- */
const G='#2fd47a',A='#ffb020',W='#e7eef9',CY='#22c8ec',R='#ff4d4d',HL='#ffd21f',MG='#ff4fe0',BL='#3fb8ff',F='font-family="Saira,Arial,sans-serif"';
let fOpen=false,emsg='',hl=[],mi=0,si=0,mode='C',vw='E',ex=0,root,needIdx=0,autoSay=true,info=null,infoSt=0,holdT=null,blink=0;
const H=id=>hl.includes(id);
const tx=(x0,y0,s,c,sz=14,a='middle',ex2='')=>`<text x="${x0}" y="${y0}" fill="${c}" font-size="${sz}" text-anchor="${a}" ${F} ${ex2}>${s}</text>`;
const hb=(id,x0,y0,w,h)=>H(id)?`<rect class="hlp" x="${x0}" y="${y0}" width="${w}" height="${h}" rx="6" fill="#ffd21f1a" stroke="${HL}" stroke-width="3" pointer-events="none"/>`:'';
const PR=(cx,cy,r,d)=>{const a=d*Math.PI/180;return[cx+r*Math.sin(a),cy-r*Math.cos(a)]};
const arc=(cx,cy,r,d0,d1,c,w=2)=>{const[a,b]=PR(cx,cy,r,d0),[e,f]=PR(cx,cy,r,d1);return `<path d="M${a} ${b} A${r} ${r} 0 ${d1-d0>180?1:0} 1 ${e} ${f}" fill="none" stroke="${c}" stroke-width="${w}"/>`};
const autoPage=()=>{const p=st.ph;if(p<=1)return 'DOOR';if(p===2)return 'WHEEL';if(p>=3&&p<=5)return 'ENG';if(p===6)return st.gear?'WHEEL':'CRZ';return 'WHEEL'};
/* parâmetros dos motores (valores ilustrativos IAE V2500) */
const EP={IDLE:[1.004,465,22.1,59.7,420],CL:[1.318,562,82.5,91.2,1180],FLX:[1.421,640,90.4,95.5,2900],TOGA:[1.497,688,92.8,96.8,3150]};
const engV=n=>{if(!st.eng)return[1.000,28,0,0,0];const v=EP[st.thr]||EP.IDLE;return v.map((k,i)=>i===0?k:+(k+(n===2?(i===1?-2:i===4?0:-0.1):0)).toFixed(1))};
const LIM=()=>st.ph<=2||st.ph>=8?['TOGA','1.407']:st.thr==='TOGA'?['TOGA','1.497']:st.thr==='FLX'?['FLX','1.421']:['CL','1.318'];
/* mostrador redondo estilo ECAM: escala branca, faixa vermelha, ponteiro e caixa digital */
const gauge=(cx,cy,r,fr,val,red=.88,big=0)=>{const d0=-140,d1=85,dr=d0+(d1-d0)*red,dp=d0+(d1-d0)*Math.max(0,Math.min(1.05,fr));let g=arc(cx,cy,r,d0,dr,W,2.2)+arc(cx,cy,r,dr,d1,R,4);
 for(let i=0;i<=5;i++){const d=d0+(d1-d0)*i/5,[a,b]=PR(cx,cy,r,d),[e,f]=PR(cx,cy,r-7,d);g+=`<line x1="${a}" y1="${b}" x2="${e}" y2="${f}" stroke="${d>dr?R:W}" stroke-width="2"/>`}
 const[a,b]=PR(cx,cy,r+4,dp),[e,f]=PR(cx,cy,r*.15,dp);const pc=fr>red?R:G;g+=`<line x1="${e}" y1="${f}" x2="${a}" y2="${b}" stroke="${pc}" stroke-width="3.2" stroke-linecap="round"/>`;
 const bw=big?60:48,bh=big?24:20;return g+`<rect x="${cx-bw/2+r*.35}" y="${cy+4}" width="${bw}" height="${bh}" fill="#000" stroke="#8a96a3" stroke-width="1.2"/>`+tx(cx+r*.35+bw/2-4,cy+bh-1,val,pc,big?19:16,'end','font-weight="600"')};
/* E/WD 480x560 */
const ewdIn=()=>{let g=`<rect width="480" height="560" fill="#030608"/>`;const e1=engV(1),e2=engV(2);
 const epr=v=>(v-1)/0.7,egt=v=>v/900,n1=v=>v/110;
 g+=gauge(88,92,58,epr(e1[0]),e1[0].toFixed(3),.86,1)+gauge(258,92,58,epr(e2[0]),e2[0].toFixed(3),.86,1);
 g+=tx(173,82,'EPR',W,15)+tx(173,100,'',CY,12);
 const lm=LIM();g+=tx(470,30,lm[0],CY,17,'end')+tx(470,54,lm[1],G,19,'end','font-weight="600"');
 g+=gauge(88,198,42,egt(e1[1]),String(e1[1]),.92)+gauge(258,198,42,egt(e2[1]),String(e2[1]),.92)+tx(173,192,'EGT',W,14)+tx(173,209,'°C',CY,12);
 g+=gauge(88,292,42,n1(e1[2]),e1[2].toFixed(1),.95)+gauge(258,292,42,n1(e2[2]),e2[2].toFixed(1),.95)+tx(173,286,'N1',W,14)+tx(173,303,'%',CY,12);
 g+=tx(118,352,e1[3].toFixed(1),G,18,'end','font-weight="600"')+tx(288,352,e2[3].toFixed(1),G,18,'end','font-weight="600"')+tx(173,346,'N2',W,14)+tx(173,360,'%',CY,11);
 g+=tx(118,384,String(e1[4]),G,18,'end','font-weight="600"')+tx(288,384,String(e2[4]),G,18,'end','font-weight="600"')+tx(173,378,'FF',W,14)+tx(173,392,'KG/H',CY,10);
 /* FOB e flaps */
 g+=tx(330,262,'FOB :',W,15,'start')+tx(452,262,String(Math.round(st.fob/10)*10),G,18,'end','font-weight="600"')+tx(470,262,'KG',CY,12,'end');
 const FN=['','1+F','2','3','FULL'],fx=318,fy=318;g+=tx(fx+6,fy-16,'S',W,13)+tx(fx+132,fy-16,'F',W,13);
 const sp=[[fx+40,fy-14],[fx+26,fy-8],[fx+12,fy-2],[fx,fy+4]],fp=[[fx+96,fy-14],[fx+108,fy-10],[fx+120,fy-6],[fx+132,fy-2],[fx+144,fy+3]];
 const si_=[0,1,2,2,3][st.flaps],fi=[0,1,2,3,4][st.flaps];sp.forEach(([a,b],i)=>{g+=`<rect x="${a-3}" y="${b-3}" width="6" height="6" fill="${i<=si_&&st.flaps?G:'#30404a'}"/>`});fp.forEach(([a,b],i)=>{g+=`<rect x="${a-3}" y="${b-3}" width="6" height="6" fill="${i<=fi&&st.flaps?G:'#30404a'}"/>`});
 g+=`<path d="M${fx+50} ${fy-18} L${fx+90} ${fy-18} L${fx+86} ${fy-12} L${fx+54} ${fy-12} Z" fill="none" stroke="${W}" stroke-width="1.5"/>`+(st.flaps?tx(fx+70,fy+18,FN[st.flaps],G,16):'');
 /* separação das áreas */
 g+=`<line x1="10" y1="404" x2="470" y2="404" stroke="${W}" stroke-width="1.6"/><line x1="312" y1="412" x2="312" y2="550" stroke="${W}" stroke-width="1.6"/>`;
 let y=430;const Lft=st.ewd.filter(l=>!l.r),Rt=st.ewd.filter(l=>l.r);
 Lft.slice(0,7).forEach(l=>{if(l.t1){const w1=l.t1.length*9.6;g+=tx(14,y,l.t1,l.c==='R'?R:A,16,'start',`text-decoration="underline"`)+tx(14+w1+8,y,l.t2,l.c==='R'?R:A,16,'start')}else{const c={B:BL,G:G,W:W,A:A,R:R,M:MG}[l.c]||W;g+=tx(l.ind?30:14,y,l.tx,c,16,'start')}y+=19});
 if(Lft.length>7)g+=`<path d="M150 540 l8 10 l8 -10 Z" fill="${G}"/>`;
 y=430;Rt.forEach(l=>{const c={B:BL,G:G,W:W,A:A,R:R,M:MG}[l.c]||W;g+=tx(322,y,l.tx,c,16,'start');y+=19});
 g+=hb('ew-epr',18,22,304,112)+hb('ew-lim',396,8,80,56)+hb('ew-egt',28,146,294,86)+hb('ew-n1',28,240,294,88)+hb('ew-n2',56,332,250,30)+hb('ew-ff',56,364,250,34)+hb('ew-fob',322,238,156,34)+hb('ew-flap',312,284,166,60)+hb('ew-memoL',6,410,302,146)+hb('ew-memoR',316,410,160,116)+hb('ew-sts',196,526,70,32);
 if(st.stsRem)g+=`<rect x="204" y="532" width="54" height="22" fill="none" stroke="${W}" stroke-width="1.4"/>`+tx(231,549,'STS',W,15);
 return g};
/* SD 480x480 — páginas */
const tl=(s)=>tx(14,28,s,W,18,'start','text-decoration="underline"');
const bx=(x0,y0,w,h,lab,c=W,sub='',sc=G)=>`<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="none" stroke="${c===A?A:'#8a96a3'}" stroke-width="1.4"/>`+tx(x0+w/2,y0+18,lab,c,14)+(sub?tx(x0+w/2,y0+36,sub,sc,13):'');
const pageSVG=p=>{let g='';const gen1ok=st.gen1&&!st.gen1F;
 if(p==='ENG'){g+=tl('ENG');g+=tx(240,70,'F.USED',W,13)+tx(240,86,'KG',CY,11)+tx(150,80,'1460',G,17,'end')+tx(330,80,'1480',G,17,'start');
  g+=tx(240,128,'OIL',W,14)+tx(240,146,'QT',CY,11);[[120,150],[360,150]].forEach(([a,b])=>{g+=arc(a,b,38,-120,120,W)+`<line x1="${a}" y1="${b}" x2="${PR(a,b,34,40)[0]}" y2="${PR(a,b,34,40)[1]}" stroke="${G}" stroke-width="3"/>`+tx(a+8,b+30,'17.5',G,15)});
  g+=tx(240,226,'PSI',CY,11);[[120,240],[360,240]].forEach(([a,b])=>{g+=arc(a,b,34,-120,120,W)+`<line x1="${a}" y1="${b}" x2="${PR(a,b,30,st.eng?10:-110)[0]}" y2="${PR(a,b,30,st.eng?10:-110)[1]}" stroke="${G}" stroke-width="3"/>`+tx(a,b+28,st.eng?'62':'0',G,15)});
  g+=tx(240,312,'°C',CY,11)+tx(120,312,st.eng?'95':'25',G,16)+tx(360,312,st.eng?'94':'25',G,16);
  g+=tx(240,350,'VIB',W,13)+tx(240,368,'N1',W,12)+tx(240,388,'N2',W,12)+tx(150,368,'0.8',G,15)+tx(330,368,'0.9',G,15)+tx(150,388,'1.2',G,15)+tx(330,388,'1.1',G,15)}
 else if(p==='BLEED'){g+=tl('BLEED');const on=st.eng;g+=`<path d="M70 330 V190 H410 V330" fill="none" stroke="${on?G:A}" stroke-width="2.5"/><path d="M240 190 V120" stroke="${G}" stroke-width="2.5"/>`;
  g+=`<circle cx="240" cy="190" r="11" fill="none" stroke="${G}" stroke-width="2"/><line x1="229" y1="190" x2="251" y2="190" stroke="${G}" stroke-width="2"/>`+tx(240,218,'X BLEED',W,11);
  [[70,'1'],[410,'2']].forEach(([a,n])=>{g+=`<circle cx="${a}" cy="330" r="11" fill="none" stroke="${on?G:A}" stroke-width="2"/><line x1="${a}" y1="319" x2="${a}" y2="341" stroke="${on?G:A}" stroke-width="2"/>`+tx(a,370,n,W,16)+tx(a+40,280,on?'45':'XX',G,14)+tx(a+40,296,'PSI',CY,10)+tx(a+40,312,on?'180':'XX',G,14)+tx(a+40,328,'°C',CY,10)});
  g+=bx(110,90,90,44,'PACK 1',W,on?'ON':'',G)+bx(280,90,90,44,'PACK 2',W,on?'ON':'',G)+tx(240,104,'RAM AIR',W,11)+tx(240,404,'APU',W,13)+`<circle cx="240" cy="380" r="9" fill="none" stroke="${st.apu&&!on?G:'#6c7782'}" stroke-width="2"/>`}
 else if(p==='PRESS'){g+=tl('CAB PRESS');[[110,'ΔP','PSI',st.ph<=2?'0.0':'7.6',.7],[240,'V/S','FT/MIN',st.ph<=2?'0':'150',.5],[370,'CAB ALT','FT',st.ph<=2?'10':'6500',.55]].forEach(([a,l,u,v,f])=>{g+=tx(a,90,l,W,14)+tx(a,106,u,CY,10)+arc(a,180,48,-130,130,W)+`<line x1="${a}" y1="180" x2="${PR(a,180,44,-130+260*f)[0]}" y2="${PR(a,180,44,-130+260*f)[1]}" stroke="${G}" stroke-width="3"/>`+tx(a,250,v,G,18,'middle','font-weight="600"')});
  g+=tx(60,320,'LDG ELEV',W,13,'start')+tx(200,320,'AUTO',G,13,'start')+tx(260,320,'2450',G,15,'start')+tx(310,320,'FT',CY,11,'start');g+=bx(60,350,90,40,'SYS 1',G)+bx(330,350,90,40,'OUTFLOW',W,'',G)+tx(240,388,'SAFETY',W,12)}
 else if(p==='ELEC'){g+=tl('ELEC');g+=bx(40,60,110,44,'BAT 1',W,'28 V',G)+bx(330,60,110,44,'BAT 2',W,'28 V',G)+bx(185,60,110,44,'DC BAT',G);
  g+=bx(40,140,110,40,'DC 1',G)+bx(185,140,110,40,'DC ESS',G)+bx(330,140,110,40,'DC 2',G)+bx(40,210,110,40,'AC 1',G)+bx(185,210,110,40,'AC ESS',G)+bx(330,210,110,40,'AC 2',G);
  g+=tx(240,286,'TR1  ESS TR  TR2',W,11);
  const gc=gen1ok?W:A;g+=`<rect x="40" y="300" width="110" height="88" fill="none" stroke="${gen1ok?'#8a96a3':A}" stroke-width="1.6"/>`+tx(95,320,'GEN 1',gc,15)+(st.gen1?(st.gen1F?tx(95,345,'XX',A,14)+tx(95,365,'',A,12):tx(95,342,'27 %',G,13)+tx(95,360,'115 V',G,13)+tx(95,378,'400 HZ',G,13)):tx(95,348,'OFF',W,15));
  g+=bx(330,300,110,88,'GEN 2',W)+tx(385,342,gen1ok?'31 %':'62 %',G,13)+tx(385,360,'115 V',G,13)+tx(385,378,'400 HZ',G,13);
  g+=bx(185,320,110,50,'APU GEN',W,st.apu?'AVAIL':'',G);
  g+=`<path d="M95 300 V250 M385 300 V250" stroke="${G}" stroke-width="2"/>`+(!gen1ok?`<path d="M150 230 H330" stroke="${G}" stroke-width="2"/>`+tx(240,200,'BUS TIE',W,10):'')}
 else if(p==='HYD'){g+=tl('HYD');[['GREEN',90,st.hydGF],['BLUE',240,0],['YELLOW',390,0]].forEach(([n,a,lo])=>{const on=st.eng||n==='BLUE'&&st.eng;g+=tx(a,62,n,W,15)+`<path d="M${a} 70 L${a-8} 84 L${a+8} 84 Z" fill="${G}"/>`+tx(a,108,on?'3000':'0',on?G:A,18,'middle','font-weight="600"')+`<line x1="${a}" y1="116" x2="${a}" y2="300" stroke="${on?G:A}" stroke-width="2.5"/>`;
  g+=`<rect x="${a-26}" y="170" width="52" height="34" fill="none" stroke="${on?G:A}" stroke-width="1.6"/>`+tx(a,192,n==='BLUE'?'ELEC':(n==='GREEN'?'ENG 1':'ENG 2'),W,11)+tx(a,226,n==='BLUE'?'':'PUMP',W,10);
  g+=`<rect x="${a-12}" y="300" width="24" height="70" fill="none" stroke="${lo?A:W}" stroke-width="1.4"/><rect x="${a-10}" y="320" width="20" height="48" fill="${lo?A:G}"/>`+(lo?tx(a,392,'LO AIR PRESS',A,10):'')});
  g+=tx(165,150,'PTU',W,12)+`<path d="M110 160 H370" stroke="${G}" stroke-width="1.6" stroke-dasharray="4 4"/>`}
 else if(p==='FUEL'){g+=tl('FUEL');g+=tx(240,74,'F.USED',W,13)+tx(240,90,'1+2',W,11)+tx(240,110,'2940',G,17)+tx(285,110,'KG',CY,11,'start');
  g+=`<path d="M20 230 L60 180 H420 L460 230 L420 300 H60 Z" fill="none" stroke="${W}" stroke-width="1.6"/><line x1="160" y1="180" x2="160" y2="300" stroke="${W}"/><line x1="320" y1="180" x2="320" y2="300" stroke="${W}"/><line x1="80" y1="180" x2="80" y2="300" stroke="${W}"/><line x1="400" y1="180" x2="400" y2="300" stroke="${W}"/>`;
  const q=Math.round(st.fob/10)*10,ctr=Math.max(0,q-8500),wg=Math.round((q-ctr)/2);g+=tx(50,262,'275',G,13)+tx(120,262,String(wg-275),G,16)+tx(240,262,String(ctr),G,16)+tx(360,262,String(wg-275),G,16)+tx(430,262,'275',G,13);
  g+=tx(240,350,'FOB',W,14)+tx(240,374,String(q),G,20,'middle','font-weight="600"')+tx(300,374,'KG',CY,11,'start')}
 else if(p==='APU'){g+=tl('APU');g+=(st.apu?tx(240,60,'AVAIL',G,18):'')+tx(120,120,'N',W,14)+tx(120,136,'%',CY,11)+arc(120,200,48,-130,130,W)+tx(130,236,st.apu?'100':'0',G,18)+tx(360,120,'EGT',W,14)+tx(360,136,'°C',CY,11)+arc(360,200,48,-130,130,W)+tx(370,236,st.apu?'402':'25',G,18);
  g+=bx(170,300,140,50,'APU GEN',W,st.apu?'115 V  400 HZ':'',G)+tx(240,400,'APU BLEED',W,12)}
 else if(p==='COND'){g+=tl('COND');g+=tx(400,28,'TEMP :',W,13,'end')+tx(420,28,'°C',CY,11,'start');g+=`<path d="M40 220 Q40 150 110 150 H440 V290 H110 Q40 290 40 220 Z" fill="none" stroke="${W}" stroke-width="1.6"/><line x1="170" y1="150" x2="170" y2="290" stroke="${W}"/><line x1="310" y1="150" x2="310" y2="290" stroke="${W}"/>`;
  [['CKPT',105,'22','20'],['FWD',240,'23','21'],['AFT',375,'24','22']].forEach(([n,a,v,s])=>{g+=tx(a,180,n,W,14)+tx(a,214,v,G,18)+tx(a,250,s,CY,14)});g+=tx(240,340,'HOT AIR',W,13)+`<circle cx="240" cy="370" r="10" fill="none" stroke="${G}" stroke-width="2"/>`}
 else if(p==='DOOR'){g+=tl('DOOR/OXY');g+=`<path d="M190 60 Q240 30 290 60 V380 Q240 410 190 380 Z" fill="none" stroke="${W}" stroke-width="1.6"/>`;
  const dr=(y,l)=>`<rect x="176" y="${y}" width="14" height="22" fill="${st.ph<=1&&y===90?A:'none'}" stroke="${st.ph<=1&&y===90?A:G}" stroke-width="1.6"/><rect x="290" y="${y}" width="14" height="22" fill="none" stroke="${G}" stroke-width="1.6"/>`+tx(130,y+16,l,st.ph<=1&&y===90?A:W,11);
  g+=dr(90,'CABIN')+dr(220,'EMER EXIT')+dr(330,'CABIN')+tx(240,170,'CARGO',W,11)+tx(240,300,'BULK',W,11)+tx(410,80,'CKPT OXY',W,12,'end')+tx(470,80,'1850 PSI',G,12,'end');
  if(st.ph<=1)g+=tx(330,108,'FWD CABIN',A,11,'start')}
 else if(p==='WHEEL'){g+=tl('WHEEL');const gd=st.gear;const tri=(a,b)=>gd?`<path d="M${a-16} ${b} L${a+16} ${b} L${a} ${b+18} Z" fill="none" stroke="${G}" stroke-width="2"/><path d="M${a-38} ${b} L${a-6} ${b} L${a-22} ${b+18} Z" fill="none" stroke="${G}" stroke-width="2"/>`:'';
  g+=[0,1,2,3,4].map(i=>`<path d="M${60+i*26} ${70+i*2} l18 -4" stroke="${st.splr?G:G}" stroke-width="3"/><path d="M${420-i*26} ${70+i*2} l-18 -4" stroke="${G}" stroke-width="3"/>`).join('')+tx(240,58,'SPLRS',W,0)+tri(250,96)+tx(240,90,'',W,12)+tx(240,150,gd?'':'L/G UP',W,12);
  g+=tx(240,186,'BRAKES',W,13)+tx(240,208,'°C',CY,11)+tx(240,232,'REL',W,12)+tx(240,280,'NORM BRK',G,12)+tx(240,300,'A/SKID',G,12);
  [[100,'1','2'],[380,'3','4']].forEach(([a,n1,n2])=>{g+=tri(a+22,120)+tx(a-28,210,'105',G,15)+tx(a+28,210,'110',G,15)+`<path d="M${a-50} 222 h44 M${a+6} 222 h44" stroke="${G}" stroke-width="2"/>`+tx(a-28,250,n1,W,13)+tx(a+28,250,n2,W,13)+`<rect x="${a-50}" y="260" width="44" height="80" rx="6" fill="none" stroke="#8a96a3"/><rect x="${a+6}" y="260" width="44" height="80" rx="6" fill="none" stroke="#8a96a3"/>`});
  g+=tx(240,350,st.abrk?'AUTO BRK':'',G,13)+tx(240,370,st.abrk||'',G,13)+tx(240,404,st.pk?'PARK BRK ON':'',A,12)}
 else if(p==='FCTL'){g+=tl('F/CTL');g+=`<path d="M40 110 Q240 70 440 110" fill="none" stroke="${W}" stroke-width="1.6"/>`+[1,2,3,4,5].map(i=>`<path d="M${70+i*22} ${96-i*1.6} l0 -12" stroke="${G}" stroke-width="3"/><path d="M${410-i*22} ${96-i*1.6} l0 -12" stroke="${G}" stroke-width="3"/>`).join('')+tx(240,64,'SPD BRK',W,12);
  [[60,'L AIL'],[420,'R AIL']].forEach(([a,n])=>{g+=tx(a,160,n,W,12)+`<line x1="${a}" y1="170" x2="${a}" y2="260" stroke="${W}"/><path d="M${a-8} 214 l8 -6 l8 6 l-8 6 Z" fill="${G}"/>`});
  [[150,'L ELEV'],[330,'R ELEV']].forEach(([a,n])=>{g+=tx(a,300,n,W,12)+`<line x1="${a}" y1="310" x2="${a}" y2="400" stroke="${W}"/><path d="M${a-8} 354 l8 -6 l8 6 l-8 6 Z" fill="${G}"/>`});
  g+=tx(240,186,'G B Y',G,14)+tx(240,320,'PITCH TRIM',W,11)+tx(240,338,'0.5° UP',G,13)+tx(240,390,'RUD',W,12)+`<path d="M200 410 Q240 430 280 410" fill="none" stroke="${W}"/><line x1="240" y1="412" x2="240" y2="424" stroke="${G}" stroke-width="3"/>`}
 else if(p==='CRZ'){g+=tl('CRUISE');g+=tx(70,70,'ENG',W,14,'start')+tx(240,94,'F.USED',W,12)+tx(240,110,'KG',CY,10)+tx(170,102,'1460',G,15,'end')+tx(310,102,'1480',G,15,'start')+tx(240,140,'OIL',W,12)+tx(240,156,'QT',CY,10)+tx(170,148,'16.0',G,15,'end')+tx(310,148,'16.5',G,15,'start');
  g+=tx(240,186,'VIB N1',W,12)+tx(170,188,'0.8',G,15,'end')+tx(310,188,'0.9',G,15,'start')+tx(240,210,'N2',W,12)+tx(170,212,'1.2',G,15,'end')+tx(310,212,'1.1',G,15,'start');
  g+=`<line x1="20" y1="236" x2="460" y2="236" stroke="#5b6b78"/>`+tx(70,262,'AIR',W,14,'start')+tx(330,262,'LDG ELEV AUTO',W,12,'start')+tx(400,282,'2450',G,14,'start');
  g+=tx(110,300,'ΔP',W,12)+tx(110,322,'7.6',G,16)+tx(240,300,'CAB V/S',W,12)+tx(240,322,'0',G,16)+tx(370,300,'CAB ALT',W,12)+tx(370,322,'6500',G,16);
  g+=tx(110,370,'CKPT 22',G,13)+tx(240,370,'FWD 23',G,13)+tx(370,370,'AFT 24',G,13)}
 else if(p==='STS'){g+=tx(240,30,'STATUS',W,18,'middle','text-decoration="underline"');if(!st.sts.length)g+=tx(240,200,'NORMAL',G,20);else{let y=80;st.sts.forEach(l=>{g+=tx(l.r?250:20,l.r?(l.y0||80)+(l.i||0)*20:y,l.tx,{W:W,A:A,B:BL,G:G}[l.c]||W,15,'start',l.u?'text-decoration="underline"':'');if(!l.r)y+=22})}}
 return g};
const sdIn=(page)=>{let g=`<rect width="480" height="480" fill="#030608"/>`+pageSVG(page||st.sd);
 g+=`<line x1="10" y1="428" x2="470" y2="428" stroke="${W}" stroke-width="1.4"/><line x1="170" y1="434" x2="170" y2="474" stroke="${W}" stroke-width="1.2"/><line x1="300" y1="434" x2="300" y2="474" stroke="${W}" stroke-width="1.2"/>`;
 const sg=v=>(v>0?'+':'')+v;g+=tx(14,448,'TAT',W,13,'start')+tx(92,448,sg(st.tat),G,15,'end')+tx(98,448,'°C',CY,12,'start')+tx(14,468,'SAT',W,13,'start')+tx(92,468,sg(st.sat),G,15,'end')+tx(98,468,'°C',CY,12,'start');
 const [hh,mm]=st.utc.split('H');g+=tx(214,460,hh,G,17,'end')+tx(222,460,'H',CY,12)+tx(232,460,mm,G,15,'start');
 g+=tx(312,456,'GW',W,13,'start')+tx(432,456,st.eng||st.ph>1?String(Math.round(st.gw*10)*100):'--',G,16,'end')+tx(468,456,'KG',CY,12,'end');
 g+=hb('sd-title',6,6,200,34)+hb('sd-body',6,42,468,382)+hb('sd-tat',6,432,162,44)+hb('sd-utc',172,432,126,44)+hb('sd-gw',302,432,172,44);
 return g};
/* conjunto das telas conforme falhas, brilho e ECAM/ND XFR */
const blank=(w,h)=>`<rect width="${w}" height="${h}" fill="#000"/>`+tx(w/2,h/2,L==='en'?'DISPLAY OFF':'TELA APAGADA','#33404c',14);
const ecamTwo=(scale=.72)=>{const up=!st.uprF&&st.brtU,lw=!st.lwrF&&st.brtL;let a,b;
 if(up){a=ewdIn();b=lw?sdIn():blank(480,480)}else if(lw){a=blank(480,560);b=st.hold?sdIn(st.hold):`<g transform="translate(34,0) scale(0.857)">${ewdIn()}</g>`}else{a=blank(480,560);b=blank(480,480)}
 const fr=(c,y,h,id)=>`<g transform="translate(20,${y})"><rect x="-12" y="-12" width="504" height="${h+24}" rx="10" fill="#2a3440" stroke="${H(id)?HL:'#151b22'}" stroke-width="${H(id)?4:2}"/><g data-id="${id}" class="sym">${c}</g></g>`;
 let s=fr(a,16,560,'ewd')+fr(b,612,480,'sd');let hgt=1110;
 if(st.xfrE!=='NORM'&&!up&&!lw){s+=`<g transform="translate(20,1126)"><rect x="-12" y="-12" width="504" height="584" rx="10" fill="#2a3440"/>${tx(240,8,'ND '+(st.xfrE==='CAPT'?'1 (CAPT)':'2 (F/O)'),'#cfd8e3',12)}<g transform="translate(0,14)">${ewdIn()}</g></g>`;hgt=1720}
 return `<svg viewBox="0 0 520 ${hgt}" style="width:100%;max-width:${Math.round(560*scale)}px;max-height:${scale>1?"calc(100vh - 150px)":"none"};display:block;margin:auto" role="img" aria-label="ECAM">${s}</svg>`};
/* fases de voo */
const phSVG=()=>{let g=`<rect width="700" height="330" rx="10" fill="#0b1426"/>`;const xs=i=>30+(i-1)*70;
 g+=`<path d="M30 250 L170 250 L240 250 L310 150 L380 90 L450 90 L520 160 L590 250 L660 250" fill="none" stroke="#5a7aa0" stroke-width="3"/>`;
 g+=`<rect x="${xs(3)-4}" y="40" width="${70*3-62}" height="22" rx="4" fill="#ff4fe033"/>`+tx(xs(4),56,'T.O INHIBIT',MG,12)+`<rect x="${xs(7)-4}" y="40" width="${70*2-62}" height="22" rx="4" fill="#ff4fe033"/>`+tx(xs(7)+35,56,'LDG INHIBIT',MG,12);
 const AP=['','DOOR','WHEEL','ENG','ENG','ENG','CRUISE','WHEEL','WHEEL','WHEEL','DOOR'];
 for(let i=1;i<=10;i++){const on=st.ph===i;g+=`<g data-id="ph-${i}" class="sym"><circle cx="${xs(i)}" cy="200" r="16" fill="${on?HL:'#1c2a3e'}" stroke="${H('ph-'+i)?HL:'#5a7aa0'}" stroke-width="2"/>${tx(xs(i),206,String(i),on?'#0a1c3a':W,14,'middle','font-weight="700"')}</g>`+tx(xs(i),286,x(PH[i]).split(' (')[0].slice(0,13),'#cfd8e3',9.5)+tx(xs(i),306,AP[i],G,10)}
 g+=tx(16,306,'SD:',G,10,'start')+tx(350,24,L==='en'?'FWC flight phases (click a phase in practice mode)':'Fases do FWC (clique numa fase no modo prática)','#cfd8e3',12);
 return `<svg viewBox="0 0 700 330" style="width:100%;display:block">${g}</svg>`};
const locSVG=()=>window.PHOT.loc(['mip','ped'],L==='en',{ck:1});
const PG='#5b6e7e',LBL='#f2f5f8';
const scr=(x0,y0)=>`<circle cx="${x0}" cy="${y0}" r="4.5" fill="#8796a3" stroke="#2c3843"/>`;
const zt=(x0,y0,s,sz=11,c=LBL,a='middle',w=700)=>`<text x="${x0}" y="${y0}" fill="${c}" font-size="${sz}" font-weight="${w}" text-anchor="${a}" ${F} pointer-events="none">${s}</text>`;
const DEFS=`<defs><radialGradient id="ec-kn" cx="45%" cy="38%" r="70%"><stop offset="0" stop-color="#f4f6f8"/><stop offset=".7" stop-color="#cfd6dc"/><stop offset="1" stop-color="#9aa6b0"/></radialGradient><linearGradient id="ec-key" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2f35"/><stop offset="1" stop-color="#121519"/></linearGradient></defs>`;
const rot=(key,cx,cy,lab,pos,R_=30,RW=36,live=1)=>{const cur=live?st[key]:pos[1][0];let s=zt(cx,cy-R_-14,lab,8.5);const ang=(pos.find(p=>p[0]===cur)||pos[0])[2];
 pos.forEach(([v,l,a])=>{const r=(a-90)*Math.PI/180,lx=cx+R_*Math.cos(r),ly=cy+R_*Math.sin(r)+3,id=key+'-'+v;s+=live?`<g data-id="${id}" class="sym"><rect x="${lx-RW/2}" y="${ly-10}" width="${RW}" height="14" rx="3" fill="${H(id)?'#ffd21f55':'#ffffff00'}" stroke="${H(id)?HL:'none'}"/>${zt(lx,ly,l,7.2,cur===v?'#fff':'#c9d2da','middle',cur===v?800:600)}</g>`:zt(lx,ly,l,7.2,'#c9d2da','middle',600)});
 const r=(ang-90)*Math.PI/180;return s+`<circle cx="${cx}" cy="${cy}" r="15" fill="#2c3843"/><circle cx="${cx}" cy="${cy}" r="12" fill="url(#ec-kn)"/><path d="M${cx-3} ${cy} L${cx+12*Math.cos(r)} ${cy+12*Math.sin(r)} L${cx+3} ${cy} Z" fill="#2c3843" stroke="#2c3843" stroke-width="3" transform="rotate(0)"/>`};
/* tecla do painel do ECAM com barra verde (desenho NEOSIMBR) */
const ek=(id,cx,cy,lab,on,w=50,h=34,bar=1,lc=LBL)=>`<g data-id="${id}" class="sym"><rect x="${cx-w/2}" y="${cy-h/2}" width="${w}" height="${h}" rx="4" fill="url(#ec-key)" stroke="${H(id)?HL:'#07090b'}" stroke-width="${H(id)?3:1.5}"/>${bar?`<rect x="${cx-w/2+8}" y="${cy-h/2+5}" width="${w-16}" height="4" rx="1" fill="${on?'#3dff8a':'#1d3326'}" ${on?'style="filter:drop-shadow(0 0 3px #3dff8a)"':''}/>`:''}${zt(cx,cy+(bar?10:4),lab,lab.length>5?8:9.5,lc)}</g>`;
const knob=(id,cx,cy,lab,on)=>`<g data-id="${id}" class="sym">${zt(cx,cy-36,lab,8)}${zt(cx-28,cy+30,'OFF',7.5,'#d3dbe2')}${zt(cx+28,cy+30,'BRT',7.5,'#d3dbe2')}<circle cx="${cx}" cy="${cy}" r="24" fill="${H(id)?'#ffd21f55':'#ffffff00'}" stroke="${H(id)?HL:'none'}" stroke-width="2"/>${arc(cx,cy,30,-130,130,'#d3dbe2',1.2)}<circle cx="${cx}" cy="${cy}" r="18" fill="#2c3843"/><circle cx="${cx}" cy="${cy}" r="15" fill="url(#ec-kn)"/><line x1="${cx}" y1="${cy}" x2="${PR(cx,cy,13,on?100:-125)[0]}" y2="${PR(cx,cy,13,on?100:-125)[1]}" stroke="#2c3843" stroke-width="3.5" stroke-linecap="round"/></g>`;
const ecpSVG=()=>{const P=window.PHOT;let g='';
 const SW=[['att',122,'k_sw1.png'],['ad',262,'k_sw2.png'],['eis',405,'k_sw3.png'],['xfrE',545,'k_sw4.png']];
 SW.forEach(([k,cx,img])=>{const o=k==='xfrE'?['CAPT','NORM','FO']:['CAPT3','NORM','FO3'];g+=P.sel(H,k,k,img,cx-42,108,84,cx,150,o,st[k]||'NORM',[-50,0,50],[[o[0],cx-60,102,44],['NORM',cx-2,72,52],[o[2],cx+58,102,44]],44)});
 g+=P.zone(H,'p-sw',4,4,667,201,{noclick:1});
 const sd=st.hold||st.sd,clrOn=st.ewd.some(l=>!l.memo&&!l.r)||st.sd==='STS';
 return `<div style="display:grid;gap:8px"><div style="max-width:620px">${P.svg('p_switching.jpg',675,209,g,'SWITCHING',0)}</div><div class="${H('p-ecp')?'hlb':''}">${P.ecp(H,sd==='F/CTL'?'FCTL':sd,{full:1,clr:clrOn})}</div></div>`};
const ovhSVG=()=>{const P=window.PHOT;const g=P.pb(H,'gen1',207,174,68,66,'FAULT',st.gen1F&&st.gen1,'OFF',!st.gen1,'#fff')+P.pb(H,'apugen',393,174,68,66,'FAULT',0,'',0,'#fff')+P.pb(H,'gen2',857,174,68,66,'FAULT',0,'',0,'#fff');
 return P.svg('p_elec.jpg',1127,257,g,'ELEC',0,'',"170 120 790 137")};
const panel=()=>`<div class="ovh2" style="background:#2b3440">${ovhSVG()}</div><p class="note hl6" style="margin-top:12px">${L==='en'?'Pedestal: SWITCHING and ECAM control panel':'Pedestal: SWITCHING e painel de controle do ECAM'}</p><div class="ovh2" style="background:#2b3440">${ecpSVG()}<p class="note" style="margin:0;color:#cfd8e3">${t('tog')}</p></div>`;
const ecpH=()=>'';
const FL=[['gen1F','ELEC GEN 1 FAULT'],['hydGF','HYD G RSVR LO AIR PR'],['cfgF','CONFIG (T.O)'],['uprF','UPPER ECAM DU FAIL'],['lwrF','LOWER ECAM DU FAIL']];
const sim=()=>{const sc=mode==='C'&&M[mi].scenes[si],need=sc&&sc.need||[];let h='<div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap">';
 if(mode==='P'||mode==='E'){const b=(id,lab)=>`<button data-id="${id}" style="min-height:36px">${lab}</button>`;h+=b('sw-ph',(L==='en'?'Flight phase: ':'Fase de voo: ')+st.ph+' — '+x(PH[st.ph]))+b('sw-flap','FLAPS '+['0','1','2','3','FULL'][st.flaps])+b('sw-gear',(L==='en'?'Gear ':'Trem ')+(st.gear?'DOWN':'UP'))+b('sw-pk','PARK BRK '+(st.pk?'ON':'OFF'))}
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
const deriveEwd=()=>{const E=[],S=[];const shown=n=>!st.clr.includes(n)&&(!st.canc.includes(n)||st.rcl===2);
 const al=(t1,t2,c,o={})=>E.push(Object.assign({t1,t2,tx:t1+' '+t2,c},o));
 if(st.cfgF)al('CONFIG','FLAPS NOT IN T.O CONFIG','R');
 if(st.gen1F&&shown('ELEC GEN 1 FAULT')){al('ELEC','GEN 1 FAULT','A');if(st.gen1&&!st.genTry)E.push({tx:'-GEN 1 ........ OFF THEN ON',c:'B',ind:1});else if(!st.gen1&&!st.genTry)E.push({tx:'-GEN 1 ........ OFF THEN ON',c:'B',ind:1});else if(st.gen1&&st.genTry)E.push({tx:'-GEN 1 .................. OFF',c:'B',ind:1})}
 if(st.hydGF&&shown('HYD G RSVR LO AIR PR'))al('HYD','G RSVR LO AIR PR','A',{l1:1});
 if(st.gen1F){S.push({tx:'INOP SYS',c:'W',u:1,r:1,y0:80,i:0},{tx:'GEN 1',c:'A',r:1,y0:80,i:1})}
 if(st.canc.length){S.push({tx:'CANCELLED CAUTION',c:'W',u:1});st.canc.forEach(n=>S.push({tx:n,c:'W'}))}
 const alerts=E.length>0;
 if(!alerts){const it=(lab,v1,v2,ok)=>E.push({tx:ok?lab+' '+v2:lab+' '+'.'.repeat(Math.max(3,14-lab.length))+' '+v1,c:ok?'G':'B',memo:1,ind:1});
  if(st.tomemo){E.push({tx:'T.O',c:'W',memo:1});it('AUTO BRK','MAX','MAX',st.abrk==='MAX');it('SIGNS','ON','ON',st.signs);it('CABIN','CHECK','READY',st.cabin);it('SPLRS','ARM','ARM',st.splr);it('FLAPS','T.O','T.O',st.flaps>=1&&st.flaps<=3);it('T.O CONFIG','TEST','NORMAL',st.tocfgOk)}
  else if(st.ldgmemo){E.push({tx:'LDG',c:'W',memo:1});it('LDG GEAR','DN','DN',st.gear);it('SIGNS','ON','ON',st.signs);it('CABIN','CHECK','READY',st.cabin);it('SPLRS','ARM','ARM',st.splr);it('FLAPS','FULL','FULL',st.flaps===4)}
  else{if(st.rcl===1)E.push({tx:'NORMAL',c:'G',memo:1});if(st.signs){E.push({tx:'SEAT BELTS',c:'G',memo:1},{tx:'NO SMOKING',c:'G',memo:1})}}}
 const r=t_=>E.push({tx:t_[0],c:t_[1],memo:1,r:1});
 if(st.ph>=3&&st.ph<=5)r(['T.O INHIBIT','M']);if(st.ph>=7&&st.ph<=8)r(['LDG INHIBIT','M']);if(st.pk)r(['PARK BRK','G']);if(st.apu)r(['APU AVAIL','G']);if(st.abrk&&!st.tomemo&&st.ph>=6)r(['AUTO BRK '+st.abrk,'G']);
 st.ewd=E;st.sts=S;st.stsRem=S.length>0&&st.sd!=='STS'&&st.clr.length>0?1:0};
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
  if(okk){if(id==='mw'){crcStop()}enter(si+1);return}if(id==='mw'||id==='mc'){act0(id);return}root.querySelector('#ec-msg').innerHTML=`<span class="bad">${x(sc.hint)}</span>`;if(autoSay)speak(x(sc.hint));return}
  if(id==='mw'||id==='mc'||id.startsWith('snd')||id.startsWith('ecp-')||id==='brtU'||id==='brtL'||id.startsWith('xfrE'))return act0(id);return}
 act0(id)};
const tmo={};const pulse=k=>{st[k]=1;if(k==='tstA')st.didA=1;clearTimeout(tmo[k]);tmo[k]=setTimeout(()=>{if(st){st[k]=0;autoAlert();render()}},3500)};
const SMAP={'ecp-ENG':'ecp-HYD','ecp-BLEED':'ecp-HYD','ecp-PRESS':'ecp-HYD','ecp-ELEC':'ecp-HYD','ecp-FUEL':'ecp-HYD','ecp-APU':'ecp-HYD','ecp-COND':'ecp-HYD','ecp-DOOR':'ecp-HYD','ecp-WHEEL':'ecp-HYD','ecp-FCTL':'ecp-HYD','ecp-ALL':'ecp-HYD','ecp-STS':'ecp-CLR','ecp-RCL':'ecp-CLR',tocfg:'emer',brtU:'sd',brtL:'sd',xfrE:'sd',gen1:'sd'};
const PAGES=['ENG','BLEED','PRESS','ELEC','HYD','FUEL','APU','COND','DOOR','WHEEL','FCTL'];let rclT=null;
const act0=id=>{
 if(id==='mw'){crcStop();st.mw=0;render();return}if(id==='mc'){st.mc=0;render();return}if(id==='snd1'){single();return}if(id==='snd2'){crcStart();st.mw=1;render();return}if(id==='snd0'){crcStop();st.mw=0;render();return}
 const key=id.includes('-')?id.slice(0,id.indexOf('-')):id,val=id.slice(id.indexOf('-')+1);
 if(mode==='S'){const k=SMAP[id]||SMAP[key]||id;if(INFO[k])showInfo(k,0);return}
 const top=st.ewd.find(l=>!l.memo&&l.t1);
 if(key==='ecp'){const p=val;
  if(p==='CLR'){if(top){st.clr.push(top.tx);if(top.c==='R'){st.cfgF=0;crcStop();st.mw=0}if(!st.ewd.some(l=>l.t1&&l.tx!==top.tx)&&st.sts.length)st.sd='STS'}else if(st.sd==='STS')st.sd=autoPage();else st.hold=''}
  else if(p==='STS'){st.sd=st.sd==='STS'?autoPage():'STS'}
  else if(p==='RCL'){st.rcl=st.canc.length?2:1;clearTimeout(rclT);rclT=setTimeout(()=>{if(st){st.rcl=0;autoAlert();render()}},5000)}
  else if(p==='ALL'){const cur=PAGES.indexOf(st.hold||st.sd);const nx=PAGES[(cur+1)%PAGES.length];if(st.uprF||!st.brtU)st.hold=nx;else st.sd=nx}
  else{if(st.uprF||!st.brtU){st.hold=st.hold===p?'':p}else st.sd=st.sd===p?autoPage():p}}
 else if(id==='emer'){if(top&&top.c==='R'){crcStop();st.mw=0}else if(top){st.canc.push(top.tx);st.mc=0}}
 else if(id==='tocfg'){if(st.flaps<1||st.flaps>3||st.splr===0&&false){st.cfgF=1;lastAlert=''}else{st.tocfgOk=1;st.tomemo=st.ph<=2?1:st.tomemo}}
 else if(id==='gen1'){if(st.gen1){st.gen1=0}else{st.gen1=1;if(st.gen1F)st.genTry=1}}
 else if(id==='brtU'||id==='brtL'){st[id]=st[id]?0:1}
 else if(key==='xfrE'){st.xfrE=val}
 else if(key==='ph'&&(mode==='P')){st.ph=+val;st.sd=autoPage()}
 else if(id==='sw-ph'){st.ph=st.ph%10+1;const S={1:{eng:0,thr:'IDLE',gear:1,pk:1,apu:1},2:{eng:1,apu:0,pk:0,thr:'IDLE',tomemo:1},3:{thr:'FLX',tomemo:0},4:{},5:{gear:0},6:{thr:'CL',flaps:0},7:{gear:1,flaps:4,thr:'IDLE'},8:{},9:{},10:{eng:0}}[st.ph];Object.assign(st,S);st.sd=autoPage();st.ldgmemo=st.ph===6&&st.gear?1:0}
 else if(id==='sw-flap'){st.flaps=(st.flaps+1)%5}else if(id==='sw-gear'){st.gear=st.gear?0:1;st.ldgmemo=st.gear&&st.ph===6?1:0;if(st.sd==='CRZ'||st.sd==='WHEEL')st.sd=autoPage()}else if(id==='sw-pk'){st.pk=st.pk?0:1}
 else if(id==='rs'){st=Object.assign(mk(),clone(CRZ))}
 autoAlert();render()};
/* documentação */
const docs=()=>{const D=window.ECAM_DOC;if(!D)return '';if(mode==='G')return `<input id="ec-gq" placeholder="${t('gsearch')}" style="max-width:360px;margin-bottom:12px"><table class="gl"><tbody id="ec-gl">${D.gloss.slice().sort((a,b)=>a[0].localeCompare(b[0])).map(([k,p,e])=>`<tr data-g="${(k+' '+p+' '+e).toLowerCase().replace(/"/g,'')}"><th>${k}</th><td>${L==='en'?e:p}</td></tr>`).join('')}</tbody></table>`;
 const sec=s=>{let b=`<h3 id="ecf-${s.n}" style="margin:24px 0 8px"><span class="fcn">${s.n}</span> ${x(s.t)}</h3>`;if(s.tbl)b+=`<div class="scroll"><table class="gl">${s.tbl.map((r,i)=>`<tr>${r.map(c=>i?`<td>${x(c)}</td>`:`<th>${x(c)}</th>`).join('')}</tr>`).join('')}</table></div>`;if(s.b)b+=x(s.b).split('\n').map(l=>`<p style="margin:4px 0">${l}</p>`).join('');if(s.info)b+=s.info.map(k=>`<div class="card" style="margin:8px 0;padding:12px 16px"><b>${x(INFO[k][0])}</b><ul style="margin:6px 0 0">${INFO[k][1].map(l=>`<li>${x(l[0])}</li>`).join('')}</ul></div>`).join('');return b};
 return `<p class="note">${t('fcomnote')}</p><div class="row" style="gap:6px;flex-wrap:wrap">${D.manual.map(s=>`<button class="chip" style="min-height:34px;background:none" data-fc="${s.n}">${s.n}</button>`).join('')}</div>${D.manual.map(sec).join('')}`};
/* render */
const drawRight=()=>{const el=root&&root.querySelector('#ec-right');if(!el)return;const tabs=`<div class="seg" style="margin-bottom:8px">${['E','I','S','A','L'].map(v=>`<button data-vw="${v}" aria-selected="${vw===v}">${t('v'+v)}</button>`).join('')}</div>`;let body;
 if(vw==='E')body=`<p class="note hl6">${t('ewd')} / ${t('sd')}</p>`+ecamTwo(1.2);else if(vw==='A')body=phSVG()+`<div style="margin-top:10px">${ecamTwo(.8)}</div>`;else if(vw==='I')body=`<svg viewBox="0 0 480 560" style="width:100%;display:block">${(!st.uprF&&st.brtU)?ewdIn():blank(480,560)}</svg>`;else if(vw==='S')body=`<svg viewBox="0 0 480 480" style="width:100%;display:block">${(!st.lwrF&&st.brtL)?sdIn(st.hold||''):blank(480,480)}</svg>`;else body=`<p class="note hl6">${t('vL')}</p>${locSVG()}`;
 el.innerHTML=tabs+body};
const render=()=>{calc();const m=M[mi];
 root.querySelector('#ec-mods').innerHTML=M.map((mm,i)=>`<button data-mod="${i}" aria-selected="${(mode==='C'||mode==='S')&&i===mi}">${x(mm.name)}</button>`).join('')+['P','E','G','F'].map(k=>`<button data-mod="${k}" aria-selected="${mode===k}">${t('m'+k)}</button>`).join('');
 const isDoc=mode==='G'||mode==='F';root.querySelector('.acg').hidden=isDoc;root.querySelector('#ec-nav').hidden=isDoc;root.querySelector('#ec-doc').innerHTML=isDoc?docs():'';if(isDoc){root.querySelector('#ec-top').innerHTML='';return}
 let top='';
 if(mode==='C'){const sc=m.scenes[si];top=`<div class="row" style="justify-content:space-between;gap:8px">${m.subj?`<select id="ec-subj" style="max-width:320px"><option value="">${t('subj')}…</option>${m.subj.map(([i,n])=>`<option value="${i}">${x(n)}</option>`).join('')}</select>`:'<span></span>'}<span class="row" style="gap:6px"><span class="st">${si+1}/${m.scenes.length}</span><button data-h="say">${t('listen')}</button><button data-h="hush">${t('stop')}</button><label class="row" style="gap:6px;font-size:14px"><input type="checkbox" id="ec-auto" ${autoSay?'checked':''} style="width:18px;min-height:18px"> ${t('auto')}</label></span></div><p class="say">${x(sc.t)}</p>${sc.need?`<p class="note" style="margin:0">${t('need')}</p>`:''}`}
 if(mode==='S')top=`<div class="card" style="margin-bottom:10px"><b>${t('sndT')}</b><div class="row" style="gap:8px;margin-top:8px"><button data-id="snd1">${t('sc1')}</button><button data-id="snd2">${t('sc2')}</button><button data-id="snd0">${t('sstop')}</button></div></div><p class="say">${t('sumHint')}</p><div class="row" style="gap:6px;flex-wrap:wrap"><span class="note" style="margin:0">${t('allsym')}</span>${Object.keys(INFO).map(k=>`<button class="chip" style="min-height:34px;${info===k?'background:var(--navy);color:#fff':'background:none'}" data-info="${k}">${x(INFO[k][0]).split(' (')[0]}</button>`).join('')}</div>${info?`<div class="card" style="margin-top:10px"><b>${x(INFO[info][0])}</b><p class="note" style="margin:4px 0 8px">${t('states')}</p><div style="display:grid;gap:6px">${INFO[info][1].map((l,i)=>`<button data-st="${i}" class="${i===infoSt?'pri':''}" style="text-align:start;min-height:40px">${x(l[0])}</button>`).join('')}</div></div>`:''}`;
 if(mode==='E')top=`<div class="row" style="justify-content:space-between"><b>${t('ex')} ${ex+1}/${EXS.length}</b><button data-h="say">${t('listen')}</button></div><p class="say">${x(EXS[ex].t)}</p>`;
 if(mode==='P')top=`<p class="say">${t('mP')}: ${L==='en'?'change the flight phase, flaps, gear and park brake, insert failures (instructor), and use the ECAM control panel: page keys, CLR, STS, RCL, EMER CANC, T.O CONFIG and the display brightness knobs.':'troque a fase de voo, flaps, trem e freio de estacionamento, insira falhas (instrutor) e use o painel do ECAM: teclas de página, CLR, STS, RCL, EMER CANC, T.O CONFIG e o brilho das telas.'}</p>`;
 root.querySelector('#ec-top').innerHTML=top;
 root.querySelector('#ec-left').innerHTML=`<p class="note hl6">${t('glare')}</p><div class="glr"><button data-id="mw" class="mst mw${st.mw?' lit':''}"><span>MASTER</span><span>WARN</span></button><button data-id="mc" class="mst mc${st.mc?' lit':''}"><span>MASTER</span><span>CAUT</span></button><label class="row" style="gap:6px;font-size:14px;margin-inline-start:auto;color:#e7eef9"><input type="checkbox" id="ec-snd" ${sndOn?'checked':''} style="width:18px;min-height:18px"> ${t('snd')}</label></div>${st.mw?`<p class="bad" style="margin:6px 0 0;font-size:14px">${t('mwHint')}</p>`:''}<p class="note hl6" style="margin-top:12px">${t('ovh')}</p>${panel()}<p class="note hl6" style="margin-top:12px">${t('ecp')}</p>${ecpH()}${sim()}`;
 drawRight();const sc=mode==='C'&&m.scenes[si];
 root.querySelector('#ec-nav').innerHTML=mode==='C'?`<button data-h="prev" ${si?'':'disabled'}>‹ ${t('prev')}</button><span id="ec-msg" aria-live="polite">${sc.end?`<span class="ok">${t('done')}</span>`:''}</span><button class="pri" data-h="next" ${si<m.scenes.length-1&&!sc.need?'':'disabled'}>${t('next')} ›</button>`:mode==='E'?`<button data-h="eprev" ${ex?'':'disabled'}>‹ ${t('prev')}</button><span id="ec-msg" aria-live="polite">${emsg}</span><span class="row"><button class="pri" data-h="check">${t('check')}</button><button data-h="enext" ${ex<EXS.length-1?'':'disabled'}>${t('next')} ›</button></span>`:'<span id="ec-msg"></span>'};
const CSS=`<style>.ovh2{background:#5b6b78;padding:12px;border-radius:10px;display:grid;gap:12px}.ovh2.small{padding:10px}.ovh2.hlb{outline:3px solid #ffd21f}.orow{display:flex;gap:10px;flex-wrap:wrap;align-items:flex-start;justify-content:space-between}.orow.r3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr)) minmax(0,1.6fr) repeat(2,minmax(0,1fr));gap:6px;justify-items:center}.r3 .sel button{padding:0 4px;font-size:10px}.r3 .pbk{width:100%;max-width:60px}
.pbk{display:flex;flex-direction:column;align-items:center;gap:6px;background:none;border:0;padding:0;min-height:0;color:#fff;cursor:pointer;width:64px}.pbl{font:600 10.5px/1.1 Saira,Arial,sans-serif;text-align:center;min-height:24px;color:#fff}
.pbf{width:100%;max-width:60px;aspect-ratio:1;background:#16191d;border:2px solid #2a2f35;border-radius:4px;display:grid;grid-template-rows:1fr 1fr;place-items:center;font:700 12px Saira,Arial,sans-serif}.pbf i{font-style:normal}.pbk.hl .pbf,.hlb{outline:3px solid #ffd21f;outline-offset:2px;border-radius:8px}
.selw,.knw{display:flex;flex-direction:column;align-items:center;gap:2px}.rot{width:112px;height:auto;display:block}.hz{cursor:pointer}.kv{font:600 10px Saira,Arial,sans-serif;color:#cfd8e3;opacity:.8}.sel{display:flex;background:#16191d;border-radius:8px;padding:3px;gap:2px}.sel button{min-height:34px;padding:0 8px;font:600 11px Saira,Arial,sans-serif;background:none;color:#9fb0c9;border:0}.sel button.on{background:#e7eef9;color:#0a1c3a}
.kn{display:flex;align-items:center;gap:4px}.kn button{min-height:32px;width:30px;padding:0;background:#16191d;color:#fff;border:1px solid #444c56;font-size:18px}.dial{width:46px;height:46px;border-radius:50%;background:radial-gradient(circle at 50% 40%,#3a4350,#16191d);border:2px solid #2a2f35;display:grid;place-items:center;position:relative}
.dial::before{content:"";position:absolute;width:3px;height:18px;background:#fff;top:3px;left:calc(50% - 1.5px);transform-origin:50% 20px;transform:rotate(var(--a))}.dial b{font:600 10px Saira,Arial;color:#ffd21f;margin-top:22px}.kl{display:flex;justify-content:space-between;width:110px;font:600 9.5px Saira,Arial;color:#cfd8e3}.kl i{font-style:normal}
.ecp{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:6px;background:#2b3440;padding:10px;border-radius:10px}.ecp button{min-height:38px;padding:0 2px;font:600 11px Saira,Arial,sans-serif;background:#16191d;color:#e7eef9;border:1px solid #444c56;border-radius:6px}.ecp button.on{color:#2fd47a;border-color:#2fd47a}.ecp button.clr{color:#ffb020}.ecp button.hl,button.hl{outline:3px solid #ffd21f;outline-offset:2px}
.acg{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:16px;align-items:start}.say{font-size:17px;margin:8px 0}.hl6{margin:0 0 6px}.sym{cursor:pointer}
.glr{display:flex;gap:10px;align-items:center;background:#1a222c;padding:10px;border-radius:10px}.mst{display:flex;flex-direction:column;align-items:center;justify-content:center;width:84px;min-height:52px;border-radius:6px;font:700 12px/1.1 Saira,Arial,sans-serif;background:#16191d;border:2px solid #2a2f35;color:#3a3f47;padding:4px}.mst.mw.lit{background:#3a0a0a;color:#ff4d4d;border-color:#ff4d4d;box-shadow:0 0 14px #ff4d4d88}.mst.mc.lit{background:#3a2a05;color:#ffb020;border-color:#ffb020;box-shadow:0 0 14px #ffb02088}
.gl{border-collapse:collapse;width:100%}.gl th,.gl td{text-align:start;padding:8px 10px;border-bottom:1px solid var(--line);vertical-align:top;font-size:15px}.gl th{white-space:nowrap;font-family:Saira,Arial,sans-serif}.fcn{font-family:Saira,Arial,sans-serif;background:var(--navy);color:var(--yl);border-radius:6px;padding:2px 8px;font-size:14px;margin-inline-end:6px}
.ill{overflow:hidden;border-radius:12px;background:#0b1426}.ill img{display:block;width:100%;height:auto;animation:kb 16s ease-in-out infinite alternate;transform-origin:45% 50%}@keyframes kb{0%{transform:scale(1)}100%{transform:scale(1.12) translate(-2%,1%)}}
.spin{animation:vspin .8s linear infinite}@keyframes vspin{to{transform:rotate(360deg)}}.flow{stroke-dasharray:10 8;animation:hflow 1s linear infinite}@keyframes hflow{to{stroke-dashoffset:-18}}@media(prefers-reduced-motion:reduce){.ill img,.flow,.spin{animation:none}}
.fpn{background:#4f5f6c;border-radius:8px;padding:6px 4px 8px;display:grid;gap:4px}.fpt{font:700 11px Saira,Arial;color:#fff;text-align:center;letter-spacing:.08em}.ped2{background:#2b3440;border-radius:10px;padding:10px;display:grid;gap:10px}.prow{display:flex;gap:10px;justify-content:space-between;align-items:flex-start;flex-wrap:wrap}.cg{display:flex;flex-direction:column;gap:4px;align-items:center}.cgl{font:600 10.5px Saira,Arial;color:#cfd8e3;text-align:center}.vsel{flex-wrap:wrap;justify-content:center}.apb,.tob,.pdb,.kn .rst{width:auto!important;padding:0 6px;font-size:10px}.rst{min-height:34px;padding:0 10px;font:700 11px Saira,Arial;background:#16191d;color:#e7eef9;border:1px solid #444c56;border-radius:6px}.apb.on{color:#2fd47a;border-color:#2fd47a}.tob{background:#5a1010;color:#fff;border-color:#a33}.pdb.on{color:#22c8ec;border-color:#22c8ec}.lcd{font:600 13px 'Courier New',monospace;color:#ffb020;background:#0b0f14;padding:6px 8px;border-radius:4px;min-width:70px;text-align:center}.prl{display:flex;gap:8px;align-items:center;background:#16191d;border:1px solid #444c56;border-radius:6px;padding:4px 10px;font:700 12px Saira,Arial;cursor:pointer}
.hlp{animation:hlp 1.2s ease-in-out infinite}@keyframes hlp{50%{stroke-opacity:.35;fill-opacity:.4}}#ec-right{position:sticky;top:8px;align-self:start}@media(max-width:820px){#ec-right{position:static}}@media(max-width:820px){.acg{grid-template-columns:minmax(0,1fr)}.ecp{grid-template-columns:repeat(4,minmax(0,1fr))}}</style>`;
const CSSx=s=>s.replace(/[^a-zA-Z0-9-]/g,'\\$&');
const open=(container,lang)=>{L=lang;root=container;mi=0;si=0;mode='C';ex=0;st=null;lastAlert='';
 root.innerHTML=CSS+`<div class="seg" id="ec-mods" style="margin-bottom:12px"></div><div id="ec-top"></div><div id="ec-doc"></div><div class="acg" style="margin-top:8px"><div id="ec-left"></div><div id="ec-right"></div></div><div class="row" id="ec-nav" style="justify-content:space-between;margin-top:14px"></div><p class="note">${t('note')}</p>`;
 root.addEventListener('pointerdown',e=>{const hb=e.target.closest('[data-id^="man-"]');if(hb&&(mode==='P'||mode==='E')){const id=hb.dataset.id;clearInterval(holdT);holdT=setInterval(()=>act(id),160)}const c=ac();if(c&&c.state!=='running')c.resume().catch(()=>{})},{passive:true});
 root.addEventListener('toggle',e=>{if(e.target.tagName==='DETAILS')fOpen=e.target.open},true);const rel=()=>{if(holdT){clearInterval(holdT);holdT=null}if(st&&st.mv){st.mv=0;render()}};window.addEventListener('pointerup',rel);window.addEventListener('pointercancel',rel);
 root.addEventListener('click',e=>{const md=e.target.closest('[data-mod]'),vb=e.target.closest('[data-vw]'),h=e.target.closest('[data-h]'),el=e.target.closest('[data-id]'),inf=e.target.closest('[data-info]'),sb=e.target.closest('[data-st]'),fc=e.target.closest('[data-fc]');
  if(inf){showInfo(inf.dataset.info,0);return}if(sb){showInfo(info,+sb.dataset.st);return}if(fc){const e2=root.querySelector("#ecf-"+CSSx(fc.dataset.fc));e2&&e2.scrollIntoView({behavior:'smooth',block:'start'});return}
  if(md){hush();crcStop();lastAlert='';const v=md.dataset.mod;Object.values(tmo).forEach(clearTimeout);if(v==='G'||v==='F'){mode=v;render();return}if(v==='P'){mode='P';st=Object.assign(mk(),clone(CRZ));hl=[];vw='E';autoAlert();render()}else if(v==='E'){mode='E';ex=0;emsg='';st=Object.assign(mk(),clone(EXS[0].s));hl=[];vw='E';autoAlert();render()}else{mi=+v;mode=M[mi].summary?'S':'C';if(mode==='S'){st=Object.assign(mk(),clone(M[mi].base));hl=[];info=null;infoSt=0;vw='E';render();if(autoSay)speak(x(M[mi].scenes[0].t))}else{st=null;enter(0)}}return}
  if(vb){vw=vb.dataset.vw;drawRight();return}
  if(h){const a=h.dataset.h;if(a==='say')speak(mode==='E'?x(EXS[ex].t):x(M[mi].scenes[si].t));if(a==='hush')hush();if(a==='next')enter(si+1);if(a==='prev')enter(si-1,false);
   if(a==='enext'||a==='eprev'){emsg='';ex+=a==='enext'?1:-1;st=Object.assign(mk(),clone(EXS[ex].s));lastAlert='';autoAlert();render()}
   if(a==='check'){calc();emsg=EXS[ex].ok()?`<span class="ok">${t('ok')}</span>`:`<span class="bad">${t('nok')}</span>`;root.querySelector('#ec-msg').innerHTML=emsg}return}
  if(el){e.preventDefault();act(el.dataset.id)}});
 root.addEventListener('input',e=>{if(e.target.id==='ec-gq'){const q=e.target.value.toLowerCase();root.querySelectorAll('#ec-gl tr').forEach(r=>r.hidden=!!q&&!r.dataset.g.includes(q))}});
 root.addEventListener('change',e=>{if(e.target.id==='ec-subj'&&e.target.value!=='')enter(+e.target.value);if(e.target.id==='ec-auto')autoSay=e.target.checked;if(e.target.id==='ec-snd'){sndOn=e.target.checked;if(!sndOn)crcStop()}const f=e.target.closest('[data-fl]');if(f){const k=f.dataset.fl;st[k]=f.checked?1:0;calc();autoAlert();render()}});
 clearInterval(tickT);tickT=setInterval(()=>{if(root&&root.isConnected&&st){blink=!blink;tick()}else clearInterval(tickT)},500);
 enter(0)};
return {open,hush:()=>{hush();crcStop();clearInterval(tickT)},title:l=>TXT.title[l==='en'?'en':'pt']};
})();
