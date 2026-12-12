/* APU — glossário e manual NEOSIMBR (estrutura FCOM ATA 49) */
window.APU_DOC={
gloss:[
['APU','Auxiliary Power Unit: turbina auxiliar no cone de cauda que fornece energia elétrica e ar de sangria.','Auxiliary Power Unit: auxiliary turbine in the tail cone supplying electrical power and bleed air.'],
['ECB','Electronic Control Box: comanda partida, rotação, proteções e cortes do APU.','Electronic Control Box: controls APU start, speed, protections and shutdowns.'],
['AIR INTAKE FLAP','Porta de admissão de ar do APU; abre com MASTER SW ON.','APU air intake flap; opens with MASTER SW ON.'],
['LOAD COMPRESSOR','Compressor que fornece o ar de sangria do APU.','Compressor that supplies APU bleed air.'],
['APU GENERATOR','Gerador AC do APU (115 V / 400 Hz).','APU AC generator (115 V / 400 Hz).'],
['STARTER','Motor de partida elétrico do APU (baterias, energia externa ou AC do avião).','APU electric starter (batteries, external power or aircraft AC).'],
['MASTER SW','Botão do painel APU: ON energiza e abre a porta; OFF corta (com resfriamento se o bleed foi usado); FAULT em auto/emergency shutdown.','APU panel pushbutton: ON powers and opens the flap; OFF shuts down (with cool-down if bleed was used); FAULT on auto/emergency shutdown.'],
['START pb','ON azul: partida em andamento; AVAIL verde: APU disponível.','Blue ON: start in progress; green AVAIL: APU available.'],
['AVAIL','APU disponível para fornecer energia e ar (N acima de ≈95%).','APU available to supply power and air (N above ≈95%).'],
['APU BLEED pb','Painel AIR COND: ON azul abre a APU BLEED valve com o APU disponível.','AIR COND panel: blue ON opens the APU BLEED valve with the APU available.'],
['APU GEN pb','Painel ELEC: apagado = gerador ligado; OFF = desligado.','ELEC panel: dark = generator on; OFF = off.'],
['APU FIRE pb','Painel FIRE: emergency shutdown do APU e arma o agente extintor.','FIRE panel: APU emergency shutdown and arms the extinguishing agent.'],
['APU SHUT OFF pb','No painel de energia externa (trem do nariz): emergency shutdown pelo pessoal de solo.','On the external power panel (nose gear): emergency shutdown by ground staff.'],
['N','Rotação do APU em %.','APU speed in %.'],
['EGT','Temperatura dos gases de escape do APU.','APU exhaust gas temperature.'],
['FLAP OPEN','Indicação verde na página APU: porta de admissão toda aberta.','Green APU page indication: intake flap fully open.'],
['COOL DOWN','Após usar o bleed, o APU roda ≈2 min antes de parar; dá para cancelar com MASTER ON enquanto houver AVAIL.','After bleed use, the APU runs ≈2 min before stopping; it can be cancelled with MASTER ON while AVAIL is shown.'],
['APU AUTO SHUT DOWN','Corte automático por EGT, sobrevelocidade, partida lenta, baixa pressão de óleo e outros.','Automatic shutdown for EGT, overspeed, slow start, low oil pressure and others.'],
['APU EMER SHUT DOWN','Corte de emergência: fogo (no solo com descarga automática), APU FIRE pb ou APU SHUT OFF pb.','Emergency shutdown: fire (on the ground with automatic discharge), APU FIRE pb or APU SHUT OFF pb.'],
['LOW OIL LEVEL','Aviso verde pulsante: óleo perto do mínimo (≈60 h de operação restante).','Green pulsing advisory: oil near minimum (≈60 h of operation left).'],
['FUEL LO PR','Âmbar na partida: baixa pressão de combustível do APU (é um aviso).','Amber during start: low APU fuel pressure (advisory).'],
['APU AVAIL memo','Memo verde no E/WD com o APU disponível.','Green E/WD memo with the APU available.'],
['APU BLEED memo','Memo verde no E/WD com o APU BLEED em uso.','Green E/WD memo with APU BLEED in use.'],
['RED DISC','Disco vermelho de sobrepressão do extintor do APU, verificado na inspeção externa.','Red APU extinguisher overpressure disc, checked on the walk-around.'],
['TAIL CONE','Cone de cauda, área não pressurizada onde fica o APU.','Tail cone, unpressurized area where the APU is.']
],
manual:[
{n:'49-10-10',t:{pt:'Descrição geral',en:'General description'},b:{pt:'O APU fica no cone de cauda, não pressurizado, e torna o avião independente de energia e ar de solo. Fornece energia elétrica (gerador) e ar de sangria para partida dos motores e ar-condicionado. A partida usa as baterias, energia externa ou AC do avião. A ECB controla a sequência, a rotação e as proteções.',en:'The APU is in the unpressurized tail cone and makes the aircraft independent of ground power and air. It supplies electrical power (generator) and bleed air for engine start and air conditioning. Start uses batteries, external power or aircraft AC. The ECB controls the sequence, speed and protections.'}},
{n:'49-10-20',t:{pt:'Controles',en:'Controls'},tbl:[['Comando / Control','Local / Location','Função / Function'],['MASTER SW','painel APU / APU panel','energiza, abre a porta, corte / powers, opens flap, shutdown'],['START','painel APU / APU panel','inicia a partida; AVAIL / starts; AVAIL'],['APU BLEED','AIR COND','abre a válvula de sangria / opens bleed valve'],['APU GEN','ELEC','liga/desliga o gerador / generator on/off'],['APU FIRE','FIRE','emergency shutdown + agente / + agent'],['APU SHUT OFF','painel externo / external panel','emergency shutdown no solo / on ground']]},
{n:'49-10-30',t:{pt:'Indicações — página APU',en:'Indications — APU page'},tbl:[['Item','Normal','Anormal / Abnormal'],['AVAIL','verde','—'],['APU GEN','carga, V, Hz verdes','OFF / âmbar'],['APU BLEED','válvula e PSI','âmbar'],['N','verde','vermelho / red'],['EGT','verde','vermelho acima do limite / red above limit'],['FLAP OPEN','verde','—'],['LOW OIL LEVEL','—','verde pulsando (aviso) / green pulsing (advisory)'],['FUEL LO PR','—','âmbar (aviso) / amber (advisory)']]},
{n:'49-10-40',t:{pt:'Operação normal',en:'Normal operation'},tbl:[['Fase / Phase','Ação / Action'],['Inspeção / Walk-around','porta fechada, entrada e escape livres, disco vermelho / door closed, intake and exhaust clear, red disc'],['Partida / Start','MASTER SW ON → START → AVAIL (≈95% N)'],['Uso / Use','APU BLEED ON para ar; APU GEN para energia / for air; for power'],['Corte / Shutdown','APU BLEED OFF → MASTER SW OFF (2 min se bleed usado / if bleed used)']]},
{n:'49-10-50',t:{pt:'Limitações de altitude',en:'Altitude limitations'},tbl:[['Uso / Use','Até / Up to'],['APU BLEED, 2 packs','15 000 ft'],['APU BLEED, 1 pack','20 000 ft (APS 3200) · 22 500 ft (131-9A)'],['Ajuda na partida do motor / Engine start assist','20 000 ft'],['Partida só com baterias / Battery start','25 000 ft'],['Operação, partida e ELEC / Operation, start and ELEC','39 000 ft']]},
{n:'49-10-60',t:{pt:'Procedimentos anormais',en:'Abnormal procedures'},tbl:[['Alerta / Alert','Ações / Actions','Observação / Note'],['APU AUTO SHUT DOWN','MASTER SW OFF','INOP: APU'],['APU EMER SHUT DOWN','MASTER SW OFF','APU SHUT OFF pb ou APU FIRE pb'],['APU FIRE','APU FIRE P/B PUSH; AGENT DISCH; MASTER SW OFF','no solo: corte e descarga automáticos / on ground: automatic shutdown and discharge']]}
]};
