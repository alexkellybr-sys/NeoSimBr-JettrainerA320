/* Pneumático — glossário e manual NEOSIMBR (estrutura FCOM ATA 36) */
window.PNEU_DOC={
gloss:[
['BLEED AIR','Ar de alta pressão retirado do compressor do motor (ou do APU).','High-pressure air taken from the engine compressor (or the APU).'],
['IP PORT','Porta de pressão intermediária do compressor: fonte normal de sangria.','Intermediate pressure compressor port: normal bleed source.'],
['HP PORT','Porta de alta pressão: usada quando a IP não tem pressão suficiente (motor em idle).','High pressure port: used when IP pressure is not enough (engine at idle).'],
['HP VALVE','Válvula automática que corta ou permite o ar da porta HP.','Automatic valve that cuts off or allows HP port air.'],
['BLEED VALVE','Válvula de corte e regulagem de pressão de cada motor (≈ 44 psi no duto).','Each engine shutoff and pressure regulating valve (≈ 44 psi in the duct).'],
['PRECOOLER','Trocador de calor que usa ar do fan para resfriar a sangria.','Heat exchanger using fan air to cool the bleed air.'],
['FAN AIR VALVE','Regula o ar do fan no precooler para controlar a temperatura.','Regulates fan air through the precooler to control temperature.'],
['BMC','Bleed Monitoring Computer: dois, um por motor, interligados.','Bleed Monitoring Computer: two, one per engine, interconnected.'],
['LEAK DETECTION LOOP','Sensor ao longo dos dutos quentes (fuselagem, asas, pilones) que avisa o BMC de vazamento.','Sensor along the hot ducts (fuselage, wings, pylons) that warns the BMC of a leak.'],
['X BLEED VALVE','Válvula de crossbleed que liga ou isola os lados esquerdo e direito.','Crossbleed valve that connects or isolates the left and right sides.'],
['X BLEED selector','Seletor de barra SHUT / AUTO / OPEN no painel AIR COND.','SHUT / AUTO / OPEN bar selector on the AIR COND panel.'],
['APU BLEED VALVE','Válvula de corte do ar do APU; tem prioridade sobre a sangria dos motores.','APU air shutoff valve; has priority over engine bleed.'],
['APU BLEED pb','Botão do painel AIR COND: ON azul abre a APU BLEED valve com o APU funcionando.','AIR COND panel pushbutton: blue ON opens the APU BLEED valve with the APU running.'],
['ENG BLEED pb','Botão de cada motor: apagado automático, OFF fecha a válvula, FAULT falha.','Per-engine pushbutton: dark automatic, OFF closes the valve, FAULT failure.'],
['GND HP CONNECTION','Conexão para unidade de ar de alta pressão no solo (lado esquerdo).','Connection for a high-pressure ground air unit (left side).'],
['BLEED page','Página do SD com sangria, válvulas, pressões e temperaturas.','SD page with bleed, valves, pressures and temperatures.'],
['WING ANTI ICE','Antigelo das asas: usa ar quente do pneumático nos slats.','Wing anti-ice: uses hot pneumatic air on the slats.'],
['AIR ENG 1(2) BLEED FAULT','Falha da sangria do motor (superaquecimento, sobrepressão, vazamento…): X BLEED OPEN.','Engine bleed failure (overheat, overpressure, leak…): X BLEED OPEN.'],
['AIR L(R) WING LEAK','Vazamento de ar quente na asa: isolar o lado, antigelo OFF, evitar gelo.','Hot air leak in the wing: isolate the side, anti-ice OFF, avoid icing.'],
['AIR X BLEED FAULT','X BLEED valve em desacordo com a posição pedida: controle manual.','X BLEED valve disagrees with commanded position: manual control.'],
['APU BLEED memo','Memo verde no E/WD com o APU BLEED em uso.','Green E/WD memo with APU BLEED in use.'],
['IN-LINE / CROSS-LINE','Símbolo de válvula no ECAM: em linha = aberta; cruzada = fechada.','ECAM valve symbol: in-line = open; cross-line = closed.'],
['AMBER VALVE','Válvula âmbar: posição em desacordo ou em trânsito.','Amber valve: position disagree or in transit.'],
['ENGINE START AIR','Ar do APU, do outro motor ou de solo usado no motor de partida pneumático.','Air from the APU, the other engine or the ground used by the pneumatic starter.'],
['WATER PRESSURIZATION','O pneumático pressuriza o tanque de água potável.','The pneumatic system pressurizes the potable water tank.'],
['HYD RESERVOIR PRESSURIZATION','O pneumático pressuriza os reservatórios hidráulicos.','The pneumatic system pressurizes the hydraulic reservoirs.']
],
manual:[
{n:'36-10-10',t:{pt:'Descrição geral',en:'General description'},b:{pt:'O sistema pneumático fornece ar de alta pressão ao ar-condicionado e pressurização, antigelo das asas, pressurização da água e dos reservatórios hidráulicos e partida dos motores. Fontes: sangria dos motores, APU e ar de solo HP. Dois BMCs controlam e monitoram; loops detectam vazamentos e o BMC isola a área.',en:'The pneumatic system supplies high-pressure air to air conditioning and pressurization, wing anti-ice, water and hydraulic reservoir pressurization and engine starting. Sources: engine bleed, APU and HP ground air. Two BMCs control and monitor; loops detect leaks and the BMC isolates the area.'}},
{n:'36-10-20',t:{pt:'Sangria do motor',en:'Engine bleed'},tbl:[['Componente / Component','Função / Function'],['IP port','fonte normal / normal source'],['HP port + HP valve','abre com IP baixa (idle) / opens with low IP (idle)'],['Bleed valve','corte e regulagem ≈ 44 psi / shutoff and regulation ≈ 44 psi'],['Precooler + fan air valve','regula a temperatura / regulates temperature']]},
{n:'36-10-30',t:{pt:'Crossbleed, APU e ar de solo',en:'Crossbleed, APU and ground air'},b:{pt:'A X BLEED valve liga os dois lados. Em AUTO, abre com a APU BLEED valve aberta e fecha em caso de vazamento (exceto durante a partida). A APU BLEED valve tem prioridade: com ela aberta, as bleed valves dos motores fecham. O ar de solo HP entra no lado esquerdo; para partir o motor 2 com ar de solo, X BLEED em OPEN.',en:'The X BLEED valve links both sides. In AUTO, it opens with the APU BLEED valve open and closes on a leak (except during start). The APU BLEED valve has priority: with it open, the engine bleed valves close. HP ground air enters on the left side; to start engine 2 with ground air, X BLEED OPEN.'}},
{n:'36-10-40',t:{pt:'Controles — painel AIR COND',en:'Controls — AIR COND panel'},tbl:[['Comando / Control','Normal','Outros / Others'],['ENG 1(2) BLEED','apagado / dark','OFF branco / white; FAULT âmbar / amber'],['APU BLEED','conforme a fase / per phase','ON azul / blue; FAULT âmbar / amber'],['X BLEED','AUTO','SHUT / OPEN']]},
{n:'36-10-50',t:{pt:'Indicações — página BLEED',en:'Indications — BLEED page'},tbl:[['Item','Normal','Anormal / Abnormal'],['Válvulas / Valves','verde em linha ou cruzada / green in-line or cross-line','âmbar: desacordo / amber: disagree'],['Pressão / Pressure','verde','âmbar: sem pressão ou fora de faixa / amber: none or out of range'],['Temperatura / Temperature','verde','âmbar: alta / amber: high'],['Números dos motores / Engine numbers','brancos (funcionando) / white (running)','âmbar (parados) / amber (stopped)'],['GND','só no solo / ground only','—'],['ANTI ICE','setas verdes / green arrows','âmbar / amber']]},
{n:'36-10-60',t:{pt:'Operação normal',en:'Normal operation'},tbl:[['Fase / Phase','Ação / Action'],['Preparação / Preparation','ENG BLEED apagados, X BLEED AUTO, APU BLEED ON com APU'],['Partida / Start','ar do APU (ou solo; motor 2 primeiro: X BLEED OPEN)'],['Após partida / After start','APU BLEED OFF → bleed dos motores abre, X BLEED fecha'],['Decolagem / Takeoff','HP valves fecham com empuxo / close with thrust'],['Após pouso / After landing','APU BLEED ON antes do corte; OFF antes de cortar o APU']]},
{n:'36-10-70',t:{pt:'Procedimentos anormais',en:'Abnormal procedures'},tbl:[['Alerta / Alert','Ações / Actions','STATUS'],['AIR ENG 1(2) BLEED FAULT','X BLEED OPEN; com WING A.ICE: PACK 1(2) OFF','INOP: ENG 1(2) BLEED'],['AIR L(R) WING LEAK','X BLEED SHUT (se aberta); WING ANTI ICE OFF; evitar gelo / avoid icing','INOP: WING A.ICE'],['AIR X BLEED FAULT','X BLEED MAN CTL','—']]}
]};
