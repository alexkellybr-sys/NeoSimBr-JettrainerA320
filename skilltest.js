/* NEOSIMBR — Skill Test A320 (check final, sessão 10): guia padronizada do examinador + ficha item a item.
   Estrutura baseada no Part-FCL Appendix 9 (MPA) e na FAP da ANAC. Check PREPARATÓRIO: não substitui o exame da ANAC.
   Texto próprio NEOSIMBR. As cartas, números de performance e procedimentos reais vêm sempre da documentação vigente. */
(function(){
const S=(pt,en)=>({pt,en});
const x=(o,L)=>o&&typeof o==='object'?(L==='en'?o.en:o.pt):o;
const T=(L,pt,en)=>L==='en'?en:pt;
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* Tolerâncias (Appendix 9, Section B) */
const TOL={
 alt:S('Altitude/altura: ±100 ft','Altitude/height: ±100 ft'),
 da:S('Início da arremetida na DA/DH: +50 ft / −0 ft','Go-around start at DA/DH: +50 ft / −0 ft'),
 mda:S('MDA / MAPt: +50 ft / −0 ft','MDA / MAPt: +50 ft / −0 ft'),
 hdg:S('Proa: ±5° (todos os motores) · ±10° (motor parado)','Heading: ±5° (all engines) · ±10° (engine out)'),
 spd:S('Velocidade: ±5 kt (todos os motores) · +10/−5 kt (motor parado)','Speed: ±5 kt (all engines) · +10/−5 kt (engine out)'),
 ils:S('ILS/LPV: até meia escala em localizador e rampa','ILS/LPV: within half scale, localizer and glide path'),
 trk:S('Radial/rota: ±5°','Radial/track: ±5°')};

/* Itens do check. ob=1: obrigatório neste check. set: o que o instrutor prepara no IOS. do: padrão esperado do examinando. tol: tolerâncias. fail: reprovar o item se… */
const SEC=[
 {id:1,n:S('Seção 1 — Preparação do voo','Section 1 — Flight preparation'),it:[
  {c:'1.1',ob:1,n:S('Cálculo de performance','Performance calculation'),
   set:S('Entregue o cartão de dados do Perfil (peso, vento, temperatura, QNH, pista, condição da pista). O examinando calcula FLEX/TOGA, V1/VR/V2 e configuração com a ferramenta de performance da escola.','Hand over the Profile data card (weight, wind, temperature, QNH, runway, runway condition). The candidate computes FLEX/TOGA, V1/VR/V2 and configuration with the school performance tool.'),
   do:S('Dados corretos e cruzados pelo outro piloto; inseridos no MCDU (PERF TAKE OFF) e conferidos em voz alta.','Correct data, cross-checked by the other pilot; entered in the MCDU (PERF TAKE OFF) and read back aloud.'),
   tol:[],fail:S('Velocidades ou FLEX errados e não detectados antes da decolagem; não cruzar os dados.','Wrong speeds or FLEX not detected before take-off; no cross-check.')},
  {c:'1.4',ob:1,n:S('Checklist antes da partida, partida dos motores, rádio/navegação e frequências','Before-start checklist, engine start, radio/nav check, frequencies'),
   set:S('Cabine preparada, APU ligada, portas fechadas. Autorize o push-back e a partida.','Cockpit prepared, APU on, doors closed. Clear push-back and start.'),
   do:S('BEFORE START checklist completo; partida com ENG MODE IGN/START, MASTER ON, monitorando N2, FF, EGT e ignição; reconhece um hot start/stall se acontecer; frequências e auxílios conferidos (FMA, ND, RAD NAV).','Full BEFORE START checklist; start with ENG MODE IGN/START, MASTER ON, monitoring N2, FF, EGT and ignition; recognises a hot start/stall if it happens; frequencies and navaids checked (FMA, ND, RAD NAV).'),
   tol:[],fail:S('Pular itens do checklist; não monitorar a partida; não abortar uma partida anormal.','Skipping checklist items; not monitoring the start; not aborting an abnormal start.')},
  {c:'1.5',ob:1,n:S('Táxi conforme o ATC','Taxi in compliance with ATC'),
   set:S('Dê uma autorização de táxi com uma restrição ("mantenha posição antes da taxiway X").','Give a taxi clearance with a restriction ("hold short of taxiway X").'),
   do:S('Cotejamento correto; teste de freios; táxi na linha central com velocidade adequada; cumpre a restrição; verificação dos comandos de voo.','Correct read-back; brake check; taxi on centreline at a suitable speed; complies with the restriction; flight control check.'),
   tol:[],fail:S('Ultrapassar ponto de espera / entrar em pista sem autorização.','Crossing a holding point / entering a runway without clearance.')},
  {c:'1.6',ob:1,n:S('Checks antes da decolagem','Before take-off checks'),
   set:S('—','—'),
   do:S('BEFORE TAKEOFF checklist até a linha e abaixo da linha; briefing de decolagem com o plano para falha antes e depois de V1 (TEM: ameaças do dia).','BEFORE TAKEOFF checklist down to and below the line; take-off briefing with the plan for failures before and after V1 (TEM: today\'s threats).'),
   tol:[],fail:S('Decolar com configuração errada; sem briefing de emergência.','Taking off with a wrong configuration; no emergency briefing.')}]},
 {id:2,n:S('Seção 2 — Decolagens','Section 2 — Take-offs'),it:[
  {c:'2.1',ob:1,n:S('Decolagem normal','Normal take-off'),
   set:S('Configuração diferente da última decolagem (ex.: CONF 2 em vez de 1+F).','A configuration different from the last take-off (e.g. CONF 2 instead of 1+F).'),
   do:S('"TAKE OFF" · 50 % N1 → FLX/TOGA · PM: "MAN FLX xx, SRS, RWY, A/THR BLUE" · "ONE HUNDRED KNOTS" · "V1" · "ROTATE" ~3°/s até ~15° · "POSITIVE CLIMB" → "GEAR UP" · LVR CLB na redução · flaps nas velocidades F e S.','"TAKE OFF" · 50% N1 → FLX/TOGA · PM: "MAN FLX xx, SRS, RWY, A/THR BLUE" · "ONE HUNDRED KNOTS" · "V1" · "ROTATE" ~3°/s to ~15° · "POSITIVE CLIMB" → "GEAR UP" · LVR CLB at reduction · flaps at F and S speeds.'),
   tol:['hdg','spd'],fail:S('Tail strike/rotação brusca; flaps recolhidos abaixo da velocidade; FMA não anunciado.','Tail strike/abrupt rotation; flaps retracted below speed; FMA not announced.')},
  {c:'2.2',ob:1,n:S('Decolagem por instrumentos (transição para IMC)','Instrument take-off (transition to IMC)'),
   set:S('Teto 300 ft, visibilidade 800 m. Pode ser a mesma decolagem do 2.1.','Ceiling 300 ft, visibility 800 m. Can be the same take-off as 2.1.'),
   do:S('Transição suave para os instrumentos; segue o SRS e a SID; PM monitora e anuncia desvios.','Smooth transition to instruments; follows SRS and the SID; PM monitors and calls deviations.'),
   tol:['hdg','spd','alt'],fail:S('Perder o controle da trajetória ao entrar em IMC.','Losing flight-path control when entering IMC.')},
  {c:'2.3',ob:1,n:S('Decolagem com vento cruzado','Crosswind take-off'),
   set:S('Vento a 90° da pista, 15–20 kt (abaixo do máximo demonstrado no FCOM do operador).','Wind 90° to the runway, 15–20 kt (below the demonstrated maximum, per the operator FCOM).'),
   do:S('Sidestick ligeiramente ao vento no início, neutralizando com a velocidade; leme para manter o eixo; asas niveladas na rotação.','Slight into-wind sidestick at first, neutralised with speed; rudder to keep the centreline; wings level at rotation.'),
   tol:['hdg'],fail:S('Sair do eixo de forma insegura; asa baixa na rotação.','Unsafe deviation from centreline; wing low at rotation.')},
  {c:'2.4',ob:0,n:S('Decolagem no peso máximo (MTOW)','Take-off at maximum take-off mass'),
   set:S('Ajuste ZFW e combustível para o MTOW (ou próximo). Pode ser a mesma decolagem do 2.1/2.2/2.3.','Set ZFW and fuel to MTOW (or close). Can be the same take-off as 2.1/2.2/2.3.'),
   do:S('Performance com TOGA ou FLEX conforme cálculo; rotação mais lenta e atenção à V2.','Performance with TOGA or FLEX as computed; slower rotation and attention to V2.'),
   tol:['spd'],fail:S('Rotação antes de VR; velocidade abaixo de V2 na subida inicial.','Rotation before VR; speed below V2 in the initial climb.')},
  {c:'2.5',ob:1,n:S('Falha de motor entre V1 e V2','Engine failure between V1 and V2'),
   set:S('Falha ou fogo no motor 1 em V1 + 5 kt. Teto 500 ft.','Engine 1 failure or fire at V1 + 5 kt. Ceiling 500 ft.'),
   do:S('Continua a decolagem · leme para centralizar o beta (trapézio azul) · "ROTATE" em VR para ~12,5° · "POSITIVE CLIMB" → "GEAR UP" · nenhuma ação abaixo de 400 ft AGL (exceto trem) · 400 ft: "ECAM ACTIONS" · na EO ACC ALT nivela, acelera, recolhe flaps · green dot: "OPEN CLIMB / MCT" · MAYDAY.','Continues the take-off · rudder to centre the beta (blue trapezoid) · "ROTATE" at VR to ~12.5° · "POSITIVE CLIMB" → "GEAR UP" · no action below 400 ft AGL (except gear) · 400 ft: "ECAM ACTIONS" · at EO ACC ALT level off, accelerate, retract flaps · green dot: "OPEN CLIMB / MCT" · MAYDAY.'),
   tol:['hdg','spd'],fail:S('Velocidade abaixo de V2; desvio de proa > 10°; mexer no motor errado; ação antes de 400 ft.','Speed below V2; heading deviation > 10°; action on the wrong engine; action below 400 ft.')},
  {c:'2.6',ob:1,n:S('Decolagem abortada antes de V1','Rejected take-off before V1'),
   set:S('Aviso de fogo ou falha de motor a ~100 kt (abaixo de V1).','Fire warning or engine failure at ~100 kt (below V1).'),
   do:S('Comandante (assento esquerdo) decide: "STOP" · manetes em IDLE · reverso máximo · PM: "REVERSE GREEN", "DECEL" · "70 KNOTS" → reverso em idle · parada total · PARK BRK · PA "ATTENTION, CREW AT STATIONS" · ECAM · decide evacuar ou não.','Captain (left seat) decides: "STOP" · thrust levers IDLE · max reverse · PM: "REVERSE GREEN", "DECEL" · "70 KNOTS" → reverse idle · full stop · PARK BRK · PA "ATTENTION, CREW AT STATIONS" · ECAM · evacuate or not.'),
   tol:['hdg'],fail:S('Hesitação que leva a passar de V1; sair da pista; não chamar a tripulação.','Hesitation beyond V1; leaving the runway; not alerting the crew.')}]},
 {id:3,n:S('Seção 3 — Manobras e procedimentos em voo','Section 3 — Flight manoeuvres and procedures'),it:[
  {c:'3.4',ob:1,n:S('Sistemas: operação normal e anormal (mínimo 2 falhas)','Systems: normal and abnormal operation (at least 2 failures)'),
   set:S('Duas falhas de sistemas do Perfil (ex.: HYD G SYS LO PR, ELEC GEN 1 FAULT, AIR BLEED 1 FAULT, FUEL imbalance).','Two system failures from the Profile (e.g. HYD G SYS LO PR, ELEC GEN 1 FAULT, AIR BLEED 1 FAULT, FUEL imbalance).'),
   do:S('Método: pilotar → identificar → "ECAM ACTIONS" (PF voa, PM executa e confirma itens críticos) → "CLEAR?" → STATUS → decisão (TEM/FORDEC) e comunicação com ATC, cabine e passageiros.','Method: fly → identify → "ECAM ACTIONS" (PF flies, PM executes and confirms critical items) → "CLEAR?" → STATUS → decision (TEM/FORDEC) and communication with ATC, cabin and passengers.'),
   tol:['alt','hdg','spd'],fail:S('ECAM fora de ordem; ação irreversível sem confirmação; perder o controle do voo durante a falha.','ECAM out of sequence; irreversible action without confirmation; losing flight control during the failure.')},
  {c:'3.6',ob:1,n:S('Procedimentos anormais e de emergência (mínimo 3)','Abnormal and emergency procedures (at least 3)'),
   set:S('Três do Perfil, por exemplo: descida de emergência, velocidade não confiável, fumaça, windshear, TCAS RA, EGPWS. O fogo/falha do 2.5 conta como um deles.','Three from the Profile, e.g. emergency descent, unreliable speed, smoke, windshear, TCAS RA, EGPWS. The fire/failure of 2.5 counts as one.'),
   do:S('Itens de memória sem consulta e na ordem; depois ECAM/QRH; MAYDAY/PAN; decisão segura e briefing de aproximação revisado.','Memory items without reference and in order; then ECAM/QRH; MAYDAY/PAN; safe decision and revised approach briefing.'),
   tol:['alt','hdg','spd'],fail:S('Item de memória errado/omitido; trajetória insegura; não declarar emergência quando devido.','Wrong/omitted memory item; unsafe flight path; not declaring an emergency when due.')},
  {c:'3.8.1',ob:1,n:S('Saída e chegada (SID/STAR) e instruções do ATC','Departure and arrival (SID/STAR) and ATC instructions'),
   set:S('Uma mudança de SID ou de pista na chegada; uma restrição de altitude/velocidade.','A SID or arrival runway change; an altitude/speed restriction.'),
   do:S('FMGS atualizado e cruzado; cumpre restrições; cotejamentos corretos; uso adequado do modo gerenciado/selecionado.','FMGS updated and cross-checked; restrictions met; correct read-backs; proper use of managed/selected modes.'),
   tol:['alt','trk','spd'],fail:S('Desviar da autorização; não cumprir restrição.','Deviating from the clearance; missing a restriction.')},
  {c:'3.8.3.1',ob:1,n:S('ILS manual, sem diretor de voo (raw data)','Manual ILS without flight director (raw data)'),
   set:S('Reposicione a 10 NM na final, 3000 ft. FD OFF nos dois lados, AP OFF. A/THR pode ficar ligado.','Reposition at 10 NM final, 3000 ft. FD OFF both sides, AP OFF. A/THR may stay on.'),
   do:S('Bird (FPV) ligado; estabilizado a 1000 ft; PM anuncia desvios ("SPEED", "GLIDE SLOPE", "LOC"); "MINIMUM" → decisão.','Bird (FPV) on; stabilised at 1000 ft; PM calls deviations ("SPEED", "GLIDE SLOPE", "LOC"); "MINIMUM" → decision.'),
   tol:['ils','spd'],fail:S('Mais de meia escala; não estabilizado e sem arremeter.','More than half scale; not stabilised and no go-around.')},
  {c:'3.8.3.4',ob:1,n:S('ILS manual com um motor inoperante','Manual ILS with one engine inoperative'),
   set:S('Continuação do 2.5 (motor parado). Vento cruzado moderado.','Continuation of 2.5 (engine out). Moderate crosswind.'),
   do:S('Leme e compensador de leme corretos; configuração de pouso conforme STATUS/QRH; estabilizado a 1000 ft.','Correct rudder and rudder trim; landing configuration per STATUS/QRH; stabilised at 1000 ft.'),
   tol:['ils','spd','hdg'],fail:S('Mais de meia escala; velocidade fora de +10/−5 kt; perda de controle direcional.','More than half scale; speed outside +10/−5 kt; loss of directional control.')},
  {c:'3.8.4',ob:1,n:S('Aproximação 2D (não precisão) até a MDA','2D (non-precision) approach to MDA'),
   set:S('RNP ou VOR da carta vigente, teto um pouco abaixo da MDA (força a arremetida).','RNP or VOR from the current chart, ceiling just below MDA (forces the go-around).'),
   do:S('Briefing completo (MDA, MAPt, arremetida); FINAL APP ou TRK/FPA conforme o operador; não descer abaixo da MDA sem visual; arremete no MAPt.','Full briefing (MDA, MAPt, missed approach); FINAL APP or TRK/FPA per operator; no descent below MDA without visual; go-around at MAPt.'),
   tol:['mda','trk','spd'],fail:S('Descer abaixo da MDA sem referência visual.','Descending below MDA without visual reference.')}]},
 {id:4,n:S('Seção 4 — Arremetidas','Section 4 — Missed approach procedures'),it:[
  {c:'4.1',ob:1,n:S('Arremetida com todos os motores (após a 2D)','Go-around with all engines (after the 2D approach)'),
   set:S('Final da 3.8.4 sem visual na MDA/MAPt.','End of 3.8.4 with no visual at MDA/MAPt.'),
   do:S('"GO AROUND, FLAPS" · TOGA · rotação ~15° · "POSITIVE CLIMB" → "GEAR UP" · PM: "MAN TOGA, SRS, GA TRK, A/THR BLUE" · segue a arremetida publicada.','"GO AROUND, FLAPS" · TOGA · rotate ~15° · "POSITIVE CLIMB" → "GEAR UP" · PM: "MAN TOGA, SRS, GA TRK, A/THR BLUE" · flies the published missed approach.'),
   tol:['mda','hdg','spd'],fail:S('Perda de altitude abaixo da MDA na arremetida; não seguir a arremetida publicada.','Height loss below MDA during the go-around; not following the published missed approach.')},
  {c:'4.4',ob:1,n:S('Arremetida manual com o motor crítico inoperante','Manual go-around with the critical engine inoperative'),
   set:S('Final da 3.8.3.4: sem visual na DA.','End of 3.8.3.4: no visual at DA.'),
   do:S('TOGA, leme imediato, rotação até a atitude do SRS, "GEAR UP"; na EO ACC ALT nivela e recolhe; segue a arremetida publicada.','TOGA, immediate rudder, rotate to SRS attitude, "GEAR UP"; at EO ACC ALT level off and clean up; follows the published missed approach.'),
   tol:['da','hdg','spd'],fail:S('Arremeter abaixo de DA −0 ft; velocidade abaixo de VLS; perda de controle direcional.','Going around below DA −0 ft; speed below VLS; loss of directional control.')}]},
 {id:5,n:S('Seção 5 — Pousos','Section 5 — Landings'),it:[
  {c:'5.1',ob:1,n:S('Pouso normal (após o ILS raw data)','Normal landing (after the raw-data ILS)'),
   set:S('Visual a 300 ft na 3.8.3.1, vento cruzado leve.','Visual at 300 ft on 3.8.3.1, light crosswind.'),
   do:S('Flare a ~30 ft, "RETARD" a 20 ft, toque na zona de toque, "SPOILERS", "REVERSE GREEN", "DECEL", "70 KNOTS".','Flare at ~30 ft, "RETARD" at 20 ft, touchdown in the touchdown zone, "SPOILERS", "REVERSE GREEN", "DECEL", "70 KNOTS".'),
   tol:['hdg','spd'],fail:S('Pouso longo/duro; fora do eixo; tail strike.','Long/hard landing; off centreline; tail strike.')},
  {c:'5.5',ob:1,n:S('Pouso com o motor crítico inoperante','Landing with the critical engine inoperative'),
   set:S('Após o 4.4: segunda aproximação monomotor (ILS ou visual), pouso completo.','After 4.4: second single-engine approach (ILS or visual), full-stop landing.'),
   do:S('Configuração conforme STATUS; leme reduzido no flare; reverso só do motor bom; controle direcional na corrida.','Configuration per STATUS; reduce rudder in the flare; reverse on the live engine only; directional control on the roll-out.'),
   tol:['hdg','spd'],fail:S('Perda de controle direcional; pouso fora da zona de toque.','Loss of directional control; touchdown outside the touchdown zone.')}]},
 {id:6,n:S('Seção 6 — CAT II/III (opcional)','Section 6 — CAT II/III (optional)'),it:[
  {c:'6.1',ob:0,n:S('RTO com RVR mínimo','RTO at minimum RVR'),set:S('RVR 125–200 m, falha antes de V1.','RVR 125–200 m, failure before V1.'),do:S('Mesmo padrão do 2.6 mantendo o eixo pelas luzes.','Same as 2.6, keeping the centreline by the lights.'),tol:['hdg'],fail:S('Sair do eixo.','Leaving the centreline.')},
  {c:'6.2',ob:0,n:S('Aproximação CAT II/III com autoland','CAT II/III approach with autoland'),set:S('RVR conforme a categoria; AP1+2.','RVR per category; AP1+2.'),do:S('Briefing CAT; "LAND GREEN" a 350 ft; FMA anunciado; "MINIMUM".','CAT briefing; "LAND GREEN" at 350 ft; FMA called; "MINIMUM".'),tol:['ils'],fail:S('Continuar sem as condições requeridas.','Continuing without the required conditions.')},
  {c:'6.3',ob:0,n:S('Arremetida na DH','Go-around at DH'),set:S('Sem visual na DH.','No visual at DH.'),do:S('Mesmo padrão do 4.1.','Same as 4.1.'),tol:['da'],fail:S('Arremeter abaixo da DH.','Go-around below DH.')},
  {c:'6.4',ob:0,n:S('Pouso com referência visual na DH','Landing with visual reference at DH'),set:S('Visual na DH.','Visual at DH.'),do:S('"LANDING", monitorar o autoland e a desaceleração.','"LANDING", monitor autoland and deceleration.'),tol:['hdg'],fail:S('Não monitorar o autoland.','Not monitoring the autoland.')}]}];
const ALL=SEC.flatMap(s=>s.it);

/* Perfis: o instrutor escolhe A ou B no dia (a dupla não sabe qual). Mesmo padrão para os dois pilotos: cada um voa o perfil como PF. */
const PROF={
 A:{n:S('Perfil A','Profile A'),apt:S('SBFZ — pista em uso, cartas vigentes do AIP Brasil','SBFZ — runway in use, current AIP Brazil charts'),
  card:S('Peso ~ MTOW · vento 90°/18 kt · ISA+10 · QNH 1012 · pista seca','Weight ~ MTOW · wind 90°/18 kt · ISA+10 · QNH 1012 · dry runway'),
  steps:[
   [S('0:00','0:00'),S('Briefing de cabine, cartão de performance, BEFORE START, partida e táxi','Cockpit briefing, performance card, BEFORE START, start and taxi'),'1.1 · 1.4 · 1.5 · 1.6'],
   [S('0:10','0:10'),S('Decolagem 1: FOGO MOTOR 2 a 100 kt → RTO. Reposicionar na cabeceira.','Take-off 1: ENG 2 FIRE at 100 kt → RTO. Reposition at threshold.'),'2.6 · 3.6'],
   [S('0:15','0:15'),S('Decolagem 2: MTOW, vento cruzado, teto 300 ft. SID com mudança de nível pelo ATC.','Take-off 2: MTOW, crosswind, ceiling 300 ft. SID with ATC level change.'),'2.1 · 2.2 · 2.3 · 2.4 · 3.8.1'],
   [S('0:22','0:22'),S('Subida: HYD G SYS LO PR. FL100: ELEC GEN 1 FAULT.','Climb: HYD G SYS LO PR. FL100: ELEC GEN 1 FAULT.'),'3.4'],
   [S('0:28','0:28'),S('FL240: CAB PR EXCESS CAB ALT → descida de emergência.','FL240: CAB PR EXCESS CAB ALT → emergency descent.'),'3.6'],
   [S('0:33','0:33'),S('Vetores: aproximação 2D (RNP/VOR), sem visual na MDA → arremetida.','Vectors: 2D approach (RNP/VOR), no visual at MDA → go-around.'),'3.8.4 · 4.1'],
   [S('0:40','0:40'),S('Reposição 10 NM: ILS raw data FD OFF → pouso.','Reposition 10 NM: raw-data ILS FD OFF → landing.'),'3.8.3.1 · 5.1'],
   [S('0:47','0:47'),S('Reposição na cabeceira: FALHA MOTOR 1 em V1+5 → circuito monomotor → ILS manual → sem visual na DA → arremetida → 2ª aproximação → pouso.','Reposition at threshold: ENG 1 FAILURE at V1+5 → single-engine circuit → manual ILS → no visual at DA → go-around → 2nd approach → landing.'),'2.5 · 3.8.3.4 · 4.4 · 5.5']]},
 B:{n:S('Perfil B','Profile B'),apt:S('SBRF ou SBFZ — pista em uso, cartas vigentes do AIP Brasil','SBRF or SBFZ — runway in use, current AIP Brazil charts'),
  card:S('Peso ~ MTOW · vento 270°/15 kt (cruzado) · ISA+15 · QNH 1010 · pista molhada','Weight ~ MTOW · wind 270°/15 kt (crosswind) · ISA+15 · QNH 1010 · wet runway'),
  steps:[
   [S('0:00','0:00'),S('Briefing de cabine, cartão de performance, BEFORE START, partida e táxi (mudança de pista pelo ATC no táxi).','Cockpit briefing, performance card, BEFORE START, start and taxi (ATC runway change while taxiing).'),'1.1 · 1.4 · 1.5 · 1.6'],
   [S('0:10','0:10'),S('Decolagem 1: FALHA MOTOR 1 a 90 kt → RTO. Reposicionar.','Take-off 1: ENG 1 FAILURE at 90 kt → RTO. Reposition.'),'2.6'],
   [S('0:15','0:15'),S('Decolagem 2: MTOW, vento cruzado, teto 300 ft; SID com restrição de altitude.','Take-off 2: MTOW, crosswind, ceiling 300 ft; SID with altitude restriction.'),'2.1 · 2.2 · 2.3 · 2.4 · 3.8.1'],
   [S('0:22','0:22'),S('Subida: AIR BLEED 1 FAULT. Cruzeiro: FUEL imbalance (vazamento suspeito).','Climb: AIR BLEED 1 FAULT. Cruise: FUEL imbalance (suspected leak).'),'3.4'],
   [S('0:28','0:28'),S('Descida: velocidade não confiável (pitot bloqueado) → itens de memória.','Descent: unreliable speed (blocked pitot) → memory items.'),'3.6'],
   [S('0:33','0:33'),S('Aproximação 2D (RNP/VOR) sem visual na MDA → arremetida com TCAS RA.','2D approach (RNP/VOR), no visual at MDA → go-around with TCAS RA.'),'3.8.4 · 4.1 · 3.6'],
   [S('0:40','0:40'),S('Reposição 10 NM: ILS raw data FD OFF → pouso.','Reposition 10 NM: raw-data ILS FD OFF → landing.'),'3.8.3.1 · 5.1'],
   [S('0:47','0:47'),S('Reposição na cabeceira: FOGO MOTOR 2 em V1+5 → circuito → ILS manual monomotor → arremetida na DA → 2ª aproximação → pouso.','Reposition at threshold: ENG 2 FIRE at V1+5 → circuit → manual single-engine ILS → go-around at DA → 2nd approach → landing.'),'2.5 · 3.8.3.4 · 4.4 · 5.5']]}};

/* resultado pela regra do Appendix 9 (multi-piloto): > 5 itens reprovados = refazer tudo; ≤ 5 = refazer os itens */
function result(m){m=m||{};const f=ALL.filter(i=>m[i.c]==='f').map(i=>i.c),miss=ALL.filter(i=>i.ob&&!m[i.c]).map(i=>i.c);
 return {f,miss,st:f.length>5?'all':f.length?'items':miss.length?'open':'pass'}}
function resHTML(r,L){
 if(r.st==='pass')return `<b class="ok">${T(L,'APROVADO no check preparatório','PASSED the preparatory check')}</b>`;
 if(r.st==='all')return `<b class="bad">${T(L,`REPROVADO: ${r.f.length} itens reprovados (mais de 5) → refazer o check completo após novo treinamento`,`FAILED: ${r.f.length} items failed (more than 5) → retake the full check after further training`)}</b>`;
 if(r.st==='items')return `<b style="color:var(--amb)">${T(L,'PARCIAL: refazer só os itens ','PARTIAL: retake only items ')}${r.f.join(', ')}</b>`;
 return `<span class="note" style="margin:0">${T(L,'Em andamento — faltam itens obrigatórios: ','In progress — mandatory items missing: ')}${r.miss.join(', ')}</span>`}

/* GUIA COMPLETA (só instrutor/admin) */
function guideHTML(L){
 const tl=k=>x(TOL[k],L);
 const prof=k=>{const p=PROF[k];return `<h3>${x(p.n,L)} — ${x(p.apt,L)}</h3><p class="note" style="margin:0 0 6px">${T(L,'Cartão de performance','Performance card')}: ${x(p.card,L)}</p>
  <div class="scroll"><table class="tb"><tr><th>${T(L,'Tempo','Time')}</th><th>${T(L,'O que o instrutor faz no IOS','What the instructor does on the IOS')}</th><th>${T(L,'Itens','Items')}</th></tr>${p.steps.map(s=>`<tr><td>${x(s[0],L)}</td><td>${x(s[1],L)}</td><td><b>${s[2]}</b></td></tr>`).join('')}</table></div>`};
 return `<div class="stg">
 <p class="note" style="margin-top:0">⚠️ ${T(L,'Check PREPARATÓRIO da NEOSIMBR no JetTrainer, no formato do skill test de tipo A320 (Part-FCL Appendix 9 / FAP da ANAC). Não substitui o exame de proficiência da ANAC em FFS certificado. Procedimentos, cartas e números vêm sempre da documentação vigente.','NEOSIMBR PREPARATORY check in the JetTrainer, in the A320 type rating skill test format (Part-FCL Appendix 9 / ANAC FAP). It does not replace the ANAC proficiency check in a certified FFS. Procedures, charts and numbers always come from current documentation.')}</p>
 <h3>1. ${T(L,'Antes do dia (instrutor)','Before the day (instructor)')}</h3><ul>
  <li>${T(L,'Confirme no Admin que os dois alunos concluíram a teoria e as sessões 1 a 9 assinadas.','Confirm in Admin that both students finished the theory and signed sessions 1 to 9.')}</li>
  <li>${T(L,'Escolha o Perfil (A ou B) e NÃO conte para a dupla. Use o perfil que a dupla não voou em treino recente.','Choose the Profile (A or B) and do NOT tell the crew. Use the profile the crew has not flown recently.')}</li>
  <li>${T(L,'Imprima esta guia e o cartão de performance; separe as cartas vigentes (SID, STAR, ILS, RNP/VOR) do aeroporto do perfil.','Print this guide and the performance card; get the current charts (SID, STAR, ILS, RNP/VOR) for the profile airport.')}</li>
  <li>${T(L,'Teste o JetTrainer 30 min antes: falhas do perfil programadas, reposições salvas (cabeceira e 10 NM), som e comunicação funcionando.','Test the JetTrainer 30 min before: profile failures programmed, repositions saved (threshold and 10 NM), sound and comms working.')}</li></ul>
 <h3>2. ${T(L,'Briefing com a dupla (10 min) — leia em voz alta','Briefing with the crew (10 min) — read aloud')}</h3>
 <blockquote style="margin:6px 0;padding:10px 14px;border-left:4px solid var(--acc);background:var(--card)">${T(L,'"Bom dia. Hoje é o check final, no formato de um skill test de A320. Cada um de vocês será PF em um voo completo e PM no voo do colega. Eu faço o papel de ATC, de cabine e de manutenção; não vou ajudar nem dar dicas. Usem os SOPs, os checklists e o ECAM como na companhia. Falhas podem acontecer a qualquer momento. Se eu disser \'congelar\', o simulador para e vocês tiram as mãos dos comandos. Tolerâncias: altitude ±100 ft, proa ±5°, velocidade ±5 kt, ILS até meia escala, MDA e DA sem descer abaixo. Perguntas?"','"Good morning. Today is the final check, in A320 skill test format. Each of you will be PF on a full flight and PM on your colleague\'s flight. I will act as ATC, cabin and maintenance; I will not help or give hints. Use the SOPs, checklists and ECAM as in the airline. Failures can happen at any time. If I say \'freeze\', the simulator stops and hands come off the controls. Tolerances: altitude ±100 ft, heading ±5°, speed ±5 kt, ILS within half scale, no descent below MDA or DA. Questions?"')}</blockquote>
  <ul><li>${T(L,'Faça 3 perguntas de conhecimento ligadas aos itens do perfil (ex.: limites de vento, velocidade de green dot, o que o ECAM manda no GEN FAULT). Respostas erradas vão para a observação do item 1.1 / competência KNO.','Ask 3 knowledge questions linked to the profile items (e.g. wind limits, green dot speed, what ECAM asks for in GEN FAULT). Wrong answers go into item 1.1 notes / competency KNO.')}</li>
  <li>${T(L,'Defina quem é PF primeiro (sorteio). O outro piloto é PM de verdade: ele também é avaliado nas competências.','Decide who is PF first (draw). The other pilot is a real PM: also assessed on competencies.')}</li></ul>
 <h3>3. ${T(L,'Os perfis (o mesmo roteiro para os dois pilotos)','The profiles (same script for both pilots)')}</h3>
 <p>${T(L,'Cada piloto voa o perfil inteiro como PF (~55 min). Troque de assento e repita o MESMO perfil com o outro piloto como PF. Os tempos são guia: se um item atrasar, siga a ordem e não pule itens obrigatórios.','Each pilot flies the full profile as PF (~55 min). Swap seats and repeat the SAME profile with the other pilot as PF. Times are a guide: if an item runs late, keep the order and do not skip mandatory items.')}</p>
 ${prof('A')}${prof('B')}
 <h3>4. ${T(L,'Item por item — o que preparar, o que esperar, quando reprovar','Item by item — what to set, what to expect, when to fail')}</h3>
 ${SEC.map(s=>`<h4 style="margin:14px 0 6px">${x(s.n,L)}</h4>${s.it.map(i=>`<details class="bd" style="margin:6px 0"><summary style="padding:10px 12px"><b>${i.c}</b>&nbsp; ${x(i.n,L)} ${i.ob?`<span class="pill">${T(L,'obrigatório','mandatory')}</span>`:`<span class="pill">${T(L,'opcional','optional')}</span>`}</summary><div class="in" style="padding:0 14px 12px">
  <p style="margin:6px 0"><b>${T(L,'Instrutor prepara','Instructor sets')}:</b> ${x(i.set,L)}</p>
  <p style="margin:6px 0"><b>${T(L,'Padrão esperado','Expected standard')}:</b> ${x(i.do,L)}</p>
  ${i.tol.length?`<p style="margin:6px 0"><b>${T(L,'Tolerâncias','Tolerances')}:</b> ${i.tol.map(tl).join(' · ')}</p>`:''}
  <p style="margin:6px 0"><b>${T(L,'Reprovar o item se','Fail the item if')}:</b> ${x(i.fail,L)}</p></div></details>`).join('')}`).join('')}
 <h3>5. ${T(L,'Regras de avaliação (iguais para todos os instrutores)','Assessment rules (the same for every instructor)')}</h3><ul>
  <li>${T(L,'Cada item recebe Aprovado, Reprovado ou Não avaliado. Na dúvida entre dois, volte ao "Reprovar o item se" do item.','Each item is Pass, Fail or Not assessed. When in doubt, go back to the item\'s "Fail the item if".')}</li>
  <li>${T(L,'Saiu da tolerância e corrigiu rápido, sem risco: aprovado, com observação. Ficou fora, piorou ou precisou de ajuda do instrutor: reprovado.','Out of tolerance but corrected promptly, no risk: pass, with a note. Stayed out, got worse or needed instructor help: fail.')}</li>
  <li>${T(L,'Mais de 5 itens reprovados: refazer o check completo após treinamento. De 1 a 5: refazer só esses itens em outra sessão. A ficha calcula sozinha.','More than 5 items failed: retake the full check after training. From 1 to 5: retake only those items in another session. The sheet works it out.')}</li>
  <li>${T(L,'Situação insegura (ex.: pouso fora da pista, colisão com o solo): congele, o item é reprovado e o check continua no próximo item se for seguro.','Unsafe situation (e.g. runway excursion, ground contact): freeze, the item fails and the check continues with the next item if safe.')}</li>
  <li>${T(L,'Não ensine durante o check. Repetir um item só com nova configuração e anotado na observação.','Do not teach during the check. Repeat an item only with a new set-up and a note.')}</li></ul>
 <h3>6. ${T(L,'Debriefing (10 min)','Debriefing (10 min)')}</h3><ol>
  <li>${T(L,'Cada piloto fala primeiro: o que foi bem e o que faria diferente.','Each pilot speaks first: what went well, what they would do differently.')}</li>
  <li>${T(L,'Instrutor: 2 pontos fortes e até 3 pontos a melhorar por piloto, ligados às competências ICAO.','Instructor: 2 strengths and up to 3 points to improve per pilot, linked to ICAO competencies.')}</li>
  <li>${T(L,'Mostre o resultado da ficha e, se parcial, marque a nova sessão só com os itens a refazer.','Show the sheet result and, if partial, book a new session with only the items to retake.')}</li>
  <li>${T(L,'Assine a ficha. O resultado fica salvo no servidor e aparece para o Admin.','Sign the sheet. The result is saved on the server and shown to Admin.')}</li></ol></div>`}

/* Ficha do skill test (aparece na sessão 10) */
function sheetHTML(L,p,st){st=st||{};const a=st.a||{},b=st.b||{};const ra=result(a),rb=result(b);
 const sel=(who,c,v)=>`<select data-st="${who}|${c}" style="min-height:34px"><option value="">—</option><option value="p"${v==='p'?' selected':''}>${T(L,'Aprovado','Pass')}</option><option value="f"${v==='f'?' selected':''}>${T(L,'Reprovado','Fail')}</option><option value="n"${v==='n'?' selected':''}>${T(L,'Não avaliado','Not assessed')}</option></select>`;
 return `<div class="card" style="margin-top:14px;background:var(--bg)"><h4 style="margin:0 0 6px">✈ ${T(L,'Skill Test A320 — ficha item a item','A320 Skill Test — item-by-item sheet')}</h4>
 <p class="note" style="margin:0 0 8px">${T(L,'Check preparatório no formato do skill test real. Siga a guia do examinador: o resultado é calculado pela regra real (mais de 5 itens reprovados = refazer tudo).','Preparatory check in the real skill test format. Follow the examiner guide: the result uses the real rule (more than 5 failed items = retake all).')}</p>
 <div class="row" style="gap:10px;flex-wrap:wrap;margin-bottom:8px"><button type="button" data-stguide="1">📘 ${T(L,'Guia completa do examinador','Full examiner guide')}</button><button type="button" data-stprint="1">🖨 ${T(L,'Imprimir guia','Print guide')}</button>
 <label>${T(L,'Perfil usado','Profile used')} <select data-stprof="1" style="min-height:34px"><option value="">—</option><option value="A"${st.prof==='A'?' selected':''}>A</option><option value="B"${st.prof==='B'?' selected':''}>B</option></select></label></div>
 <div class="scroll"><table class="tb"><tr><th>${T(L,'Item','Item')}</th><th>${esc(p.a)}</th><th>${esc(p.b)}</th></tr>
 ${SEC.map(s=>`<tr><td colspan="3" style="background:var(--card)"><b>${x(s.n,L)}</b></td></tr>${s.it.map(i=>`<tr><td><b>${i.c}</b> ${x(i.n,L)}${i.ob?'':` <span class="note" style="margin:0">(${T(L,'opcional','optional')})</span>`}</td><td>${sel('a',i.c,a[i.c])}</td><td>${sel('b',i.c,b[i.c])}</td></tr>`).join('')}`).join('')}
 <tr><td><b>${T(L,'Resultado','Result')}</b></td><td>${resHTML(ra,L)}</td><td>${resHTML(rb,L)}</td></tr></table></div></div>`}

function printGuide(L){const w=window.open('','_blank');if(!w)return false;
 w.document.write(`<!doctype html><html lang="${L==='en'?'en':'pt-BR'}"><head><meta charset="utf-8"><title>NEOSIMBR — Skill Test A320</title><style>body{font:14px/1.5 Inter,system-ui,sans-serif;color:#0b1d3a;margin:28px;max-width:900px}h3{margin:22px 0 6px}h4{margin:14px 0 4px}table{border-collapse:collapse;width:100%}td,th{border:1px solid #c9d3e3;padding:6px 8px;text-align:left;vertical-align:top}details{margin:6px 0;border:1px solid #d6dfec;border-radius:8px;padding:6px 10px}summary{font-weight:600}.pill{font-size:11px;border:1px solid #9fb0c9;border-radius:10px;padding:1px 6px;margin-left:6px}.note{color:#4d5d78}blockquote{border-left:4px solid #00843d;margin:6px 0;padding:8px 12px;background:#f3f6fb}@media print{details{break-inside:avoid}}</style></head><body><h2>NEOSIMBR JetTrainer — Skill Test A320</h2>${guideHTML(L).replace(/<details/g,'<details open')}<script>setTimeout(()=>print(),400)<\/script></body></html>`);w.document.close();return true}

window.SKILL_TEST={SEC,ALL,PROF,TOL,result,guideHTML,sheetHTML,printGuide};
})();
