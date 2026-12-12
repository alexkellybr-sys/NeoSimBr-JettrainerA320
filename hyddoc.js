/* Glossário e Manual NEOSIMBR — Hidráulico (estrutura no padrão FCOM, ATA 29; texto próprio NEOSIMBR) */
window.HYD_DOC=(()=>{
const T=(pt,en)=>({pt,en});
const gloss=[
 ['A/THR','Autothrust — empuxo automático','Autothrust'],
 ['ELEC PUMP','Bomba elétrica. Azul: liga sozinha com um motor funcionando (ou no solo com um motor ligado). Amarela: comandada pelo piloto e também usada para abrir/fechar as portas de carga.','Electric pump. Blue: runs automatically with an engine running. Yellow: pilot controlled and also used to operate the cargo doors.'],
['HAND PUMP','Bomba manual do sistema amarelo, no solo, para abrir e fechar as portas de carga sem energia elétrica.','Yellow system hand pump, on the ground, to open and close the cargo doors without electrical power.'],
['LEAK MEASUREMENT VALVE','Válvula em cada sistema, antes dos comandos de voo primários, usada pela manutenção para medir vazamentos.','Valve in each system, upstream of the primary flight controls, used by maintenance to measure leaks.'],
['RSVR PRESSURIZATION','Os reservatórios são pressurizados com ar de sangria (ou do sistema pneumático) para evitar cavitação das bombas.','The reservoirs are pressurized with bleed air (from the pneumatic system) to prevent pump cavitation.'],
['GROUND SERVICE PANEL','Painel de serviço no solo para abastecer os reservatórios e conectar pressão hidráulica externa.','Ground service panel to fill the reservoirs and connect external hydraulic pressure.'],
['BRAKE ACCU','Acumulador dos freios no sistema amarelo: mantém o freio de estacionamento e alguns acionamentos dos freios alternados sem bombas.','Yellow system brake accumulator: holds the parking brake and some alternate braking applications without pumps.'],
['ACCU','Acumulador: reserva de fluido sob pressão que estabiliza o sistema e absorve picos','Accumulator: pressurized fluid reserve that steadies the system and absorbs surges'],
 ['ALTN BRK','Freio alternado (sistema amarelo)','Alternate brakes (yellow system)'],
 ['APPR PROC','Procedimento de aproximação mostrado na página STATUS','Approach procedure shown on the STATUS page'],
 ['AUTO','Modo automático de um botão (luz apagada)','Pushbutton automatic mode (light off)'],
 ['CAUTION','Alerta âmbar: exige atenção, sem ação imediata','Amber alert: needs awareness, no immediate action'],
 ['CLR','Tecla Clear do ECP: limpa a mensagem ou página revisada','ECP Clear key: clears the reviewed message or page'],
 ['ECAM','Electronic Centralized Aircraft Monitoring — sistema de monitoramento centralizado','Electronic Centralized Aircraft Monitoring'],
 ['ECP','ECAM Control Panel — painel com as teclas das páginas do ECAM','ECAM Control Panel — keys for the ECAM pages'],
 ['EDP','Engine Driven Pump — bomba hidráulica acionada pelo motor','Engine Driven Pump'],
 ['ELAC','Elevator Aileron Computer — computador de profundor e aileron','Elevator Aileron Computer'],
 ['ELEC OVHT','Superaquecimento da bomba elétrica','Electric pump overheat'],
 ['E/WD','Engine/Warning Display — tela superior do ECAM (motores e alertas)','Engine/Warning Display — upper ECAM screen'],
 ['F/CTL','Flight Controls — comandos de voo','Flight Controls'],
 ['FAULT','Luz âmbar no botão: falha detectada no sistema daquele botão','Amber pushbutton light: failure detected in that system'],
 ['FSOV','Fire Shut-Off Valve — válvula de corte de fogo entre reservatório e bomba do motor','Fire Shut-Off Valve between reservoir and engine pump'],
 ['INOP SYS','Sistemas inoperantes listados na página STATUS','Inoperative systems listed on the STATUS page'],
 ['LAND ASAP','Pousar o mais cedo possível (vermelho: no aeródromo adequado mais próximo)','Land as soon as possible (red: nearest suitable airport)'],
 ['LO AIR PR','Baixa pressão de ar no reservatório','Reservoir low air pressure'],
 ['LO LVL','Nível baixo de fluido no reservatório','Reservoir low fluid level'],
 ['LO PR','Pressão baixa (bomba ou sistema)','Low pressure (pump or system)'],
 ['MEMO','Mensagem verde de informação no E/WD (ex.: HYD PTU)','Green information message on the E/WD (e.g. HYD PTU)'],
 ['N/W STRG','Nose Wheel Steering — direção da bequilha','Nose Wheel Steering'],
 ['NORM BRK','Freio normal (sistema verde)','Normal brakes (green system)'],
 ['OVHT','Overheat — superaquecimento','Overheat'],
 ['pb sw','Pushbutton switch — botão do painel (overhead)','Pushbutton switch'],
 ['PF','Pilot Flying — piloto que voa','Pilot Flying'],
 ['PM','Pilot Monitoring — piloto que monitora (antes chamado PNF)','Pilot Monitoring (formerly PNF)'],
 ['PNF','Pilot Non Flying — nome antigo do PM','Pilot Non Flying — older name for PM'],
 ['Priority valve','Válvula de prioridade: corta consumidores pesados com pressão baixa, preservando os comandos de voo','Cuts off heavy users at low pressure, keeping flight controls supplied'],
 ['PSI','Pounds per Square Inch — unidade de pressão (libras por polegada quadrada)','Pounds per Square Inch'],
 ['PTU','Power Transfer Unit — transfere potência entre verde e amarelo sem misturar fluidos','Power Transfer Unit — transfers power between green and yellow without mixing fluids'],
 ['RAT','Ram Air Turbine — turbina de ar de emergência que pressuriza o azul','Ram Air Turbine — emergency air turbine that pressurizes blue'],
 ['RCL','Recall — chama de volta alertas já limpos','Recall — brings back cleared alerts'],
 ['RSVR','Reservoir — reservatório','Reservoir'],
 ['SD','System Display — tela inferior do ECAM (páginas de sistema)','System Display — lower ECAM screen'],
 ['SEC','Spoiler Elevator Computer — computador de spoiler e profundor','Spoiler Elevator Computer'],
 ['SPD BRK','Speed brakes — freios aerodinâmicos (spoilers)','Speed brakes (spoilers)'],
 ['STS','Status — página e lembrete de status','Status — page and reminder'],
 ['SYS LO PR','Pressão baixa no sistema inteiro','Whole system low pressure'],
 ['WARNING','Alerta vermelho: ação imediata necessária','Red alert: immediate action required']
];
const P=s=>s;
const manual=[
 {n:'29-00',t:T('HIDRÁULICO — APRESENTAÇÃO DO CAPÍTULO','HYDRAULIC — CHAPTER PRESENTATION'),b:T(
  P('Manual NEOSIMBR organizado na mesma estrutura do manual de operação da tripulação (FCOM), capítulo ATA 29, para que o aluno encontre as informações no mesmo lugar quando usar a documentação oficial do operador.\n• 29-10 Descrição\n• 29-20 Comandos e indicações\n• 29-30 Alertas ECAM\n• 29-40 Alimentação elétrica'),
  P('NEOSIMBR manual organized in the same structure as the flight crew operating manual (FCOM), ATA chapter 29, so students find information in the same place when using the operator official documentation.\n• 29-10 Description\n• 29-20 Controls and indicators\n• 29-30 ECAM alerts\n• 29-40 Electrical supply'))},
 {n:'29-10-10',t:T('DESCRIÇÃO — GERAL','DESCRIPTION — GENERAL'),b:T(
  'O avião tem três sistemas hidráulicos independentes: VERDE (GREEN), AZUL (BLUE) e AMARELO (YELLOW). Cada um tem o seu próprio reservatório. Não há transferência de fluido entre os sistemas.\nPressão normal de operação: 3000 psi. Com a RAT: cerca de 2500 psi.\nA PTU, entre o verde e o amarelo, transfere potência hidráulica de um para o outro sem misturar os fluidos.',
  'The aircraft has three independent hydraulic systems: GREEN, BLUE and YELLOW. Each has its own reservoir. No fluid is transferred between systems.\nNormal operating pressure: 3000 psi. With the RAT: about 2500 psi.\nThe PTU, between green and yellow, transfers hydraulic power from one to the other without mixing fluids.')},
 {n:'29-10-20',t:T('GERAÇÃO DE PRESSÃO','PRESSURE GENERATION'),b:T(
  'Geração principal:\n• VERDE: bomba acionada pelo motor 1 (EDP).\n• AZUL: bomba elétrica.\n• AMARELO: bomba acionada pelo motor 2 (EDP).\nGeração auxiliar:\n• PTU: verde ⇄ amarelo.\n• Bomba elétrica amarela: comando manual no overhead ou automático com a operação das portas de carga.\n• RAT: pressuriza o azul em emergência.\n• Bomba manual amarela: só para as portas de carga, sem energia elétrica a bordo.',
  'Main generation:\n• GREEN: engine 1 driven pump (EDP).\n• BLUE: electric pump.\n• YELLOW: engine 2 driven pump (EDP).\nAuxiliary generation:\n• PTU: green ⇄ yellow.\n• Yellow electric pump: manual control on the overhead or automatic with cargo door operation.\n• RAT: pressurizes blue in an emergency.\n• Yellow hand pump: for cargo doors only, with no power on board.')},
 {n:'29-10-30',t:T('COMPONENTES','COMPONENTS'),b:T(
  '• Reservatórios: pressurizados por ar, para manter a pressão na entrada das bombas e evitar cavitação. Indicam nível, temperatura e pressão de ar.\n• Acumuladores: um por sistema; estabilizam a pressão e absorvem variações bruscas de demanda.\n• Válvulas de prioridade: com pressão baixa, cortam os consumidores de grande consumo e preservam os comandos de voo.\n• Válvulas de corte de fogo (verde e amarelo): entre o reservatório e a bomba do motor; fecham com o botão de fogo do motor correspondente.\n• Válvulas de medição de vazamento: usadas pela manutenção para medir vazamentos internos.',
  '• Reservoirs: air-pressurized to keep pressure at the pump inlet and avoid cavitation. They indicate level, temperature and air pressure.\n• Accumulators: one per system; they steady pressure and absorb sudden demand changes.\n• Priority valves: at low pressure, they cut off heavy users and keep flight controls supplied.\n• Fire shutoff valves (green and yellow): between reservoir and engine pump; they close with the matching engine fire pushbutton.\n• Leak measurement valves: used by maintenance to measure internal leaks.')},
 {n:'29-10-40',t:T('DISTRIBUIÇÃO — PRINCIPAIS CONSUMIDORES','DISTRIBUTION — MAIN USERS'),tbl:[
  [T('Sistema','System'),T('Consumidores','Users')],
  [T('VERDE','GREEN'),T('Trem de pouso, freios normais, comandos de voo, reversor 1, PTU','Landing gear, normal brakes, flight controls, reverser 1, PTU')],
  [T('AZUL','BLUE'),T('Comandos de voo, gerador de emergência','Flight controls, emergency generator')],
  [T('AMARELO','YELLOW'),T('Freios alternados e de estacionamento, steering da bequilha, comandos de voo, portas de carga, reversor 2, PTU','Alternate and parking brakes, nose wheel steering, flight controls, cargo doors, reverser 2, PTU')]],
  b:T('Os comandos de voo recebem dos três sistemas: o avião continua controlável mesmo com dois sistemas perdidos. Spoilers: 1 e 5 verde, 2 e 4 amarelo, 3 azul.\nObs.: a alimentação do steering pode variar conforme o modelo e as modificações do avião; confirme na documentação do seu operador.','Flight controls are fed by all three systems: the aircraft stays controllable even with two systems lost. Spoilers: 1 and 5 green, 2 and 4 yellow, 3 blue.\nNote: steering supply may vary with aircraft model and modifications; confirm in your operator documentation.')},
 {n:'29-10-50',t:T('PTU — UNIDADE DE TRANSFERÊNCIA DE POTÊNCIA','PTU — POWER TRANSFER UNIT'),b:T(
  'Duas unidades hidráulicas ligadas por um eixo. A unidade do lado pressurizado funciona como motor; a do outro lado funciona como bomba. Os fluidos não se misturam.\n• Funciona nos dois sentidos.\n• Entra automaticamente quando a diferença de pressão entre verde e amarelo passa de 500 psi.\n• É inibida em algumas condições, por exemplo durante a operação das portas de carga.\n• É testada no início da partida do segundo motor: memo verde HYD PTU no E/WD.',
  'Two hydraulic units joined by a shaft. The unit on the pressurized side works as a motor; the other works as a pump. Fluids never mix.\n• Works both ways.\n• Cuts in automatically when the green/yellow pressure difference exceeds 500 psi.\n• Inhibited in some conditions, for example during cargo door operation.\n• Tested at the start of the second engine: green HYD PTU memo on the E/WD.')},
 {n:'29-10-60',t:T('RAT — TURBINA DE AR DE EMERGÊNCIA','RAT — RAM AIR TURBINE'),b:T(
  '• Estende automaticamente em voo se houver perda total da alimentação AC normal; também pode ser estendida pelo botão RAT MAN ON (com guarda).\n• Pressuriza o sistema azul. Velocidade mínima de operação: 140 kt.\n• Depois de estendida, só pode ser recolhida no solo, pela manutenção.',
  '• Extends automatically in flight on total loss of normal AC power; it can also be extended with the guarded RAT MAN ON pushbutton.\n• Pressurizes the blue system. Minimum operating speed: 140 kt.\n• Once extended, it can only be restowed on the ground by maintenance.')},
 {n:'29-10-70',t:T('BOMBAS ELÉTRICAS','ELECTRIC PUMPS'),b:T(
  '• Bomba elétrica AZUL: em AUTO, funciona com energia AC disponível e pelo menos um motor ligado.\n• Bomba elétrica AMARELA: ligada pelo botão YELLOW ELEC PUMP (luz ON azul) ou automaticamente quando a maçaneta da porta de carga é operada; nesse caso, só as portas de carga recebem pressão.',
  '• BLUE electric pump: in AUTO, runs with AC power available and at least one engine running.\n• YELLOW electric pump: switched on with the YELLOW ELEC PUMP pushbutton (blue ON light) or automatically when a cargo door handle is operated; in that case only the cargo doors receive pressure.')},
 {n:'29-10-80',t:{pt:'Componentes por sistema',en:'Components per system'},tbl:[['Componente / Component','VERDE / GREEN','AZUL / BLUE','AMARELO / YELLOW'],['Bomba do motor / Engine pump','ENG 1','—','ENG 2'],['Bomba elétrica / Electric pump','—','auto','manual + portas de carga / cargo doors'],['Bomba manual / Hand pump','—','—','portas de carga / cargo doors'],['RAT','—','sim / yes','—'],['PTU','verde ↔ amarelo / green ↔ yellow','—','verde ↔ amarelo / green ↔ yellow'],['Acumulador / Accumulator','sim / yes','sim / yes','sim + freios / + brakes'],['Fire shutoff valve','sim / yes','—','sim / yes'],['Priority valve','sim / yes','sim / yes','sim / yes'],['Leak measurement valve','sim / yes','sim / yes','sim / yes'],['Reservatório pressurizado / Pressurized reservoir','sim / yes','sim / yes','sim / yes']]},
{n:'29-20-10',t:T('COMANDOS — PAINEL HYD (OVERHEAD)','CONTROLS — HYD PANEL (OVERHEAD)'),info:['pb-p1','pb-rat','pb-be','pb-ptu','pb-p2','pb-ye']},
 {n:'29-20-20',t:T('INDICAÇÕES — PÁGINA HYD DO ECAM','INDICATIONS — ECAM HYD PAGE'),info:['col-G','sym-press','sym-p1','sym-be','sym-ye','sym-ptu','sym-rat','sym-fsov','sym-qty','sym-temp','sym-eng']},
 {n:'29-30',t:T('ALERTAS ECAM','ECAM ALERTS'),tbl:[
  [T('Mensagem','Message'),T('Cor','Color'),T('Significado','Meaning')],
  [T('HYD G(B)(Y) RSVR OVHT','HYD G(B)(Y) RSVR OVHT'),T('Âmbar','Amber'),T('Superaquecimento do fluido no reservatório','Reservoir fluid overheat')],
  [T('HYD G(B)(Y) RSVR LO AIR PR','HYD G(B)(Y) RSVR LO AIR PR'),T('Âmbar','Amber'),T('Pressão de ar do reservatório baixa','Reservoir air pressure low')],
  [T('HYD G(B)(Y) RSVR LO LVL','HYD G(B)(Y) RSVR LO LVL'),T('Âmbar','Amber'),T('Nível abaixo do alerta','Level below warning')],
  [T('HYD G ENG 1 / Y ENG 2 PUMP LO PR','HYD G ENG 1 / Y ENG 2 PUMP LO PR'),T('Âmbar','Amber'),T('Bomba do motor sem pressão','Engine pump low pressure')],
  [T('HYD B / Y ELEC PUMP LO PR','HYD B / Y ELEC PUMP LO PR'),T('Âmbar','Amber'),T('Bomba elétrica sem pressão','Electric pump low pressure')],
  [T('HYD B / Y ELEC PUMP OVHT','HYD B / Y ELEC PUMP OVHT'),T('Âmbar','Amber'),T('Superaquecimento da bomba elétrica','Electric pump overheat')],
  [T('HYD G(B)(Y) SYS LO PR','HYD G(B)(Y) SYS LO PR'),T('Âmbar','Amber'),T('Sistema sem pressão','System low pressure')],
  [T('HYD PTU FAULT · HYD RAT FAULT','HYD PTU FAULT · HYD RAT FAULT'),T('Âmbar','Amber'),T('Falha da PTU / da RAT','PTU / RAT failure')],
  [T('HYD G+B · G+Y · B+Y SYS LO PR','HYD G+B · G+Y · B+Y SYS LO PR'),T('Vermelho','Red'),T('Perda dupla: LAND ASAP','Dual loss: LAND ASAP')],
  [T('HYD PTU (memo)','HYD PTU (memo)'),T('Verde','Green'),T('PTU funcionando (ex.: teste na partida)','PTU running (e.g. start test)')],
  [T('RAT OUT (STATUS)','RAT OUT (STATUS)'),T('Branco','White'),T('RAT estendida','RAT extended')]]},
 {n:'29-40',t:T('ALIMENTAÇÃO ELÉTRICA','ELECTRICAL SUPPLY'),b:T(
  'As bombas elétricas são alimentadas por barramentos AC; comandos, válvulas e indicações usam barramentos DC. Os barramentos específicos de cada componente estão na documentação do operador.',
  'Electric pumps are supplied by AC buses; controls, valves and indications use DC buses. The specific bus for each component is in the operator documentation.')}
];
return {gloss,manual};
})();
