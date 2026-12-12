/* Gelo e chuva — glossário e manual NEOSIMBR (estrutura FCOM ATA 30) */
window.ICE_DOC={
gloss:[
['ANTI-ICE','Antigelo: impede o gelo de se formar (ar quente ou calor elétrico).','Anti-ice: prevents ice from forming (hot air or electrical heat).'],
['DE-ICE','Degelo: retira gelo já formado; no solo é feito com fluido.','De-ice: removes ice already formed; on ground it is done with fluid.'],
['WING ANTI ICE','Ar quente do pneumático nos slats 3, 4 e 5 de cada asa; um botão para as duas asas.','Pneumatic hot air on slats 3, 4 and 5 of each wing; one pushbutton for both wings.'],
['ENG ANTI ICE','Ar do compressor de alta de cada motor no lábio da entrada de ar; um botão por motor.','High pressure compressor air of each engine to the air intake lip; one pushbutton per engine.'],
['TELESCOPIC DUCT','Duto telescópico que leva o ar quente aos slats e acompanha a extensão deles.','Telescopic duct that carries hot air to the slats and follows their extension.'],
['GROUND TEST','No solo, as válvulas da asa abrem 30 s e fecham sozinhas; reabrem na decolagem.','On ground, the wing valves open for 30 s and close by themselves; they reopen at lift-off.'],
['PROBE/WINDOW HEAT','Botão do aquecimento elétrico: AUTO (sem luz) ou ON (azul, contínuo).','Electrical heating pushbutton: AUTO (no light) or ON (blue, continuous).'],
['PHC','Probe Heat Computer: comanda e monitora o aquecimento das sondas.','Probe Heat Computer: controls and monitors probe heating.'],
['WHC','Window Heat Computer: dois computadores para para-brisas e janelas.','Window Heat Computer: two computers for windshields and windows.'],
['PITOT','Sonda de pressão total (velocidade); aquecida.','Total pressure (speed) probe; heated.'],
['STATIC PORT','Tomada de pressão estática (altitude); aquecida.','Static pressure port (altitude); heated.'],
['AOA','Sonda de ângulo de ataque; aquecida.','Angle of attack probe; heated.'],
['TAT','Sonda de temperatura total; aquecida só em voo.','Total air temperature probe; heated in flight only.'],
['DRAIN MAST','Dreno de água servida aquecido; calor reduzido no solo.','Heated waste-water drain mast; reduced heat on ground.'],
['ICE DETECTOR','Dois detectores na parte dianteira de baixo da fuselagem (opcional).','Two detectors on the lower forward fuselage (optional).'],
['VISUAL ICE INDICATOR','Indicador externo entre os para-brisas, com luz.','External indicator between the windshields, with a light.'],
['ICING CONDITIONS','OAT (solo/decolagem) ou TAT (voo) abaixo de 10 °C com umidade visível.','OAT (ground/takeoff) or TAT (flight) below 10 °C with visible moisture.'],
['SAT −40 °C','Abaixo disso o antigelo pode ficar desligado (exceto na descida).','Below it anti-ice may be off (except in descent).'],
['IGNITION memo','Ignição contínua automática quando uma válvula de antigelo do motor abre.','Automatic continuous ignition when an engine anti-ice valve opens.'],
['ICE NOT DET','Memo: sem gelo detectado por 3 min ou mais com WING ligado.','Memo: no ice detected for 3 min or more with WING on.'],
['WIPER','Limpadores elétricos SLOW/FAST; máximo 230 kt com limpador ligado.','Electric wipers SLOW/FAST; maximum 230 kt with wiper on.'],
['RAIN RPLNT','Repelente de chuva (se instalado); nunca em vidro seco.','Rain repellent (if installed); never on dry glass.'],
['AIR DATA SWTG','Seletor que troca ADR 1 ou 2 pelo ADR 3 (CAPT 3 / F/O 3).','Selector that replaces ADR 1 or 2 with ADR 3 (CAPT 3 / F/O 3).'],
['THRUST LIM PENALTY','Penalidade de potência quando uma válvula de antigelo fica presa aberta.','Thrust penalty when an anti-ice valve is stuck open.']
],
manual:[
{n:'30-00-10',t:{pt:'Descrição geral',en:'General description'},b:{pt:'Ar quente: slats 3, 4 e 5 de cada asa e entradas de ar dos motores.\nCalor elétrico: para-brisas, janelas laterais, pitot, tomadas estáticas, AOA, TAT e drenos.\nLimpadores elétricos nos para-brisas. Detecção de gelo opcional.\nComandos no overhead; memos no E/WD; indicações da asa na página BLEED.',en:'Hot air: slats 3, 4 and 5 of each wing and engine air intakes.\nElectrical heat: windshields, side windows, pitot, static ports, AOA, TAT and drains.\nElectric windshield wipers. Optional ice detection.\nControls on the overhead; memos on the E/WD; wing indications on the BLEED page.'}},
{n:'30-10-10',t:{pt:'Antigelo das asas',en:'Wing anti-ice'},b:{pt:'Uma válvula por asa, ar do pneumático. No solo: 30 s de teste e fecha. Não usar bleed do APU com WING ligado. Válvula presa aberta: penalidade de potência; no solo, ENG BLEED do lado afetado OFF.',en:'One valve per wing, pneumatic air. On ground: 30 s test then closes. Do not use APU bleed with WING on. Valve stuck open: thrust penalty; on ground, affected side ENG BLEED OFF.'},info:['wing','sd']},
{n:'30-20-10',t:{pt:'Antigelo dos motores',en:'Engine anti-ice'},b:{pt:'Ar de alta pressão de cada motor no lábio da entrada. A válvula abre sem energia elétrica. Com uma válvula aberta: ignição contínua, N1 de lenta maior e limite de N1 menor.',en:'High pressure air of each engine to the intake lip. The valve opens without electrical power. With one valve open: continuous ignition, higher idle N1 and lower N1 limit.'},info:['eng1']},
{n:'30-30-10',t:{pt:'Sondas e janelas',en:'Probes and windows'},b:{pt:'AUTO: aquece em voo, ou no solo com um motor ligado (TAT sem calor e para-brisa em baixa potência no solo). ON: contínuo. Falha do pitot do comandante: AIR DATA em CAPT 3.',en:'AUTO: heats in flight, or on ground with one engine running (TAT not heated and windshield at low power on ground). ON: continuous. Captain pitot failure: AIR DATA to CAPT 3.'},info:['probe','ad-NORM']},
{n:'30-40-10',t:{pt:'Chuva',en:'Rain'},b:{pt:'Limpadores SLOW/FAST, máximo 230 kt com limpador ligado; não usar em vidro seco. Em OFF, o limpador para fora da visão.',en:'Wipers SLOW/FAST, maximum 230 kt with wiper on; do not use on dry glass. In OFF, the wiper stops out of view.'},info:['wip-L-OFF']},
{n:'30-50-10',t:{pt:'Memos e alertas ECAM (resumo NEOSIMBR)',en:'ECAM memos and cautions (NEOSIMBR summary)'},tbl:[['Mensagem / Message','Ação / Action'],['ENG A.ICE · IGNITION · WING A.ICE · ICE NOT DET','memos verdes'],['ICE DETECTED','ENG 1 e ENG 2 ANTI ICE ON'],['SEVERE ICE DETECTED','WING ANTI ICE ON'],['WING A.ICE SYS FAULT','WING OFF · evitar gelo'],['WING A.ICE L(R) VALVE OPEN','voo: penalidade de potência · solo: ENG BLEED OFF do lado'],['L(R) WINDSHIELD','evitar gelo'],['CAPT (F/O) PITOT','AIR DATA CAPT 3 (F/O 3)']]}
]};
