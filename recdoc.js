/* Gravadores — glossário e manual NEOSIMBR (estrutura FCOM ATA 31) */
window.REC_DOC={
gloss:[
['DFDR','Digital Flight Data Recorder: grava as últimas 25 h dos parâmetros obrigatórios.','Digital Flight Data Recorder: records the last 25 h of mandatory parameters.'],
['CVR','Cockpit Voice Recorder: grava os microfones dos pilotos e o de ambiente (2 h nos modelos atuais).','Cockpit Voice Recorder: records the pilot and area microphones (2 h on current models).'],
['ULB','Underwater Locator Beacon: sinalizador subaquático preso ao gravador (~30 dias).','Underwater Locator Beacon attached to the recorder (~30 days).'],
['GND CTL','Liga CVR e DFDR no solo; luz ON azul; apaga na partida do 1º motor (AUTO).','Powers CVR and DFDR on ground; blue ON light; goes out at 1st engine start (AUTO).'],
['AUTO','Gravadores ligados com motor em funcionamento e até 5 min após o corte.','Recorders on with an engine running and until 5 min after shutdown.'],
['CVR TEST','Teste com tom; solo, freio de estacionamento, CVR ligado.','Tone test; ground, parking brake, CVR on.'],
['CVR ERASE','Apaga o CVR; solo, freio de estacionamento; nunca após incidente.','Erases the CVR; ground, parking brake; never after an incident.'],
['DFDR EVENT','Botão no pedestal que põe uma marca de evento na gravação.','Pedestal button that sets an event mark on the recording.'],
['AIDS','Aircraft Integrated Data System: monitoramento para a manutenção e relatórios.','Aircraft Integrated Data System: monitoring for maintenance and reports.'],
['AIDS PRINT','Imprime na hora um relatório dos parâmetros dos sistemas.','Prints an instant report of system parameters.'],
['ACMS','Aircraft Condition Monitoring System: sucessor do AIDS em aviões mais novos.','Aircraft Condition Monitoring System: AIDS successor on newer aircraft.'],
['QAR','Quick Access Recorder: cópia dos dados para o programa FDM/FOQA.','Quick Access Recorder: data copy for the FDM/FOQA program.'],
['FDM / FOQA','Programa de monitoramento dos dados de voo da empresa.','Company flight data monitoring program.'],
['AREA MIC','Microfone de ambiente da cabine de comando, gravado pelo CVR.','Cockpit area microphone, recorded by the CVR.']
],
manual:[
{n:'31-30-10',t:{pt:'Descrição geral',en:'General description'},b:{pt:'DFDR (25 h de parâmetros) e CVR (voz) na cauda, em caixas à prova de fogo e impacto com ULB. Painel RCDR no overhead; DFDR EVENT e AIDS PRINT no pedestal; impressora no pedestal.',en:'DFDR (25 h of parameters) and CVR (voice) in the tail, in fire and shock proof boxes with ULB. RCDR panel on the overhead; DFDR EVENT and AIDS PRINT on the pedestal; printer on the pedestal.'}},
{n:'31-30-20',t:{pt:'Comandos',en:'Controls'},b:{pt:'GND CTL (ON azul), CVR ERASE (com guarda), CVR TEST, DFDR EVENT, AIDS PRINT.',en:'GND CTL (blue ON), CVR ERASE (guarded), CVR TEST, DFDR EVENT, AIDS PRINT.'},info:['r-gnd','r-test','r-event']},
{n:'31-30-30',t:{pt:'Operação',en:'Operation'},tbl:[[{pt:'Fase',en:'Phase'},{pt:'CVR',en:'CVR'},{pt:'DFDR',en:'DFDR'}],[{pt:'Energia ligada',en:'Power on'},{pt:'Grava 5 min e para',en:'Records 5 min and stops'},{pt:'Parado',en:'Stopped'}],[{pt:'GND CTL ON',en:'GND CTL ON'},{pt:'Grava',en:'Records'},{pt:'Grava',en:'Records'}],[{pt:'Motor ligado',en:'Engine running'},{pt:'AUTO',en:'AUTO'},{pt:'AUTO',en:'AUTO'}],[{pt:'Após o corte',en:'After shutdown'},{pt:'5 min e para',en:'5 min and stops'},{pt:'5 min e para',en:'5 min and stops'}]]},
{n:'31-30-40',t:{pt:'Falhas',en:'Failures'},b:{pt:'Falha do DFDR ou do CVR gera caution no ECAM, sem ações para os pilotos (item de manutenção/MEL). Após incidente: preservar as gravações conforme o operador.',en:'DFDR or CVR failure generates an ECAM caution, with no actions for the pilots (maintenance/MEL item). After an incident: preserve recordings as per the operator.'},info:['ewd']}
]};
