/* Cabine — glossário e manual NEOSIMBR (estrutura FCOM ATA 25 / CIDS) */
window.CAB_DOC={
gloss:[
['CIDS','Cabin Intercommunication Data System: comanda, testa e monitora os sistemas da cabine (dois diretores).','Cabin Intercommunication Data System: controls, tests and monitors cabin systems (two directors).'],
['DIRECTOR','Computador do CIDS; um ativo e outro em reserva imediata.','CIDS computer; one active and one in hot standby.'],
['DEU','Decoder Encoder Unit: liga o diretor à cabine, passageiros e tripulação.','Decoder Encoder Unit: links the director to cabin, passengers and crew.'],
['FAP','Forward Attendant Panel: painel do purser (luzes, áudio, água, evacuação).','Forward Attendant Panel: purser panel (lights, audio, water, evacuation).'],
['PTP','Programming and Test Panel, com o módulo CAM (configuração da cabine).','Programming and Test Panel, with the CAM module (cabin layout).'],
['CAM','Cabin Assignment Module: software com a configuração da cabine do operador.','Cabin Assignment Module: software with the operator cabin layout.'],
['AAP','Aft Attendant Panel: painel do posto traseiro esquerdo.','Aft Attendant Panel: aft left station panel.'],
['AIP','Attendant Indication Panel: mostra mensagens de chamadas e sistemas.','Attendant Indication Panel: shows call and system messages.'],
['ACP (cabine)','Area Call Panel: rosa = tripulação; azul = passageiro; âmbar = lavatório (piscando = fumaça).','Area Call Panel: pink = crew; blue = passenger; amber = lavatory (flashing = smoke).'],
['HANDSET','Fone dos comissários: PA, interfone, CAPT, EMER CALL, RESET.','Attendant handset: PA, interphone, CAPT, EMER CALL, RESET.'],
['EVAC COMMAND','Comando de evacuação da cabine de comando: ON + EVAC piscando, buzinas.','Evacuation command from the cockpit: ON + flashing EVAC, horns.'],
['HORN SHUT OFF','Cala a buzina EVAC da cabine de comando.','Silences the cockpit EVAC horn.'],
['CAPT & PURS / CAPT','Seletor: o purser dispara para o avião todo, ou só avisa o comandante.','Selector: the purser triggers aircraft-wide, or only alerts the Captain.'],
['PBE','Protective Breathing Equipment (capuz anti-fumaça).','Protective Breathing Equipment (smoke hood).'],
['CABIN CREW AT STATIONS','Callout de alerta à tripulação de cabine (ficar a bordo, pronta).','Alert callout to cabin crew (stay on board, ready).'],
['PASSENGERS EVACUATION','Callout de evacuação, junto com o comando EVAC.','Evacuation callout, together with the EVAC command.']
],
manual:[
{n:'25-10-10',t:{pt:'CIDS',en:'CIDS'},b:{pt:'Dois diretores (ativo e reserva), DEUs, FAP e PTP (com CAM), AAP, AIP, ACP e fones. Comanda luzes, PA, interfone, chamadas, sinais e evacuação.',en:'Two directors (active and standby), DEUs, FAP and PTP (with CAM), AAP, AIP, ACP and handsets. Controls lights, PA, interphone, calls, signs and evacuation.'},info:['fap','acp']},
{n:'25-10-20',t:{pt:'Chamadas',en:'Calls'},b:{pt:'CAPT no fone: buzzer e ATT âmbar nos ACP; atender com CAB. EMER CALL: CALL/ON piscando, ATT piscando, três buzzers longos. RESET no fone termina.',en:'CAPT on the handset: buzzer and amber ATT on the ACPs; answer with CAB. EMER CALL: CALL/ON flashing, ATT flashing, three long buzzers. RESET on the handset ends it.'},info:['hs']},
{n:'25-10-30',t:{pt:'Evacuação',en:'Evacuation'},b:{pt:'Painel EVAC: COMMAND, HORN SHUT OFF, seletor CAPT & PURS / CAPT. Da cabine de comando: alerta no avião todo. Do purser: com CAPT & PURS, avião todo; com CAPT, só buzina 3 s e EVAC piscando na cabine de comando.',en:'EVAC panel: COMMAND, HORN SHUT OFF, CAPT & PURS / CAPT selector. From the cockpit: aircraft-wide alert. From the purser: with CAPT & PURS, aircraft-wide; with CAPT, only a 3 s horn and flashing EVAC in the cockpit.'},info:['ev-cmd']},
{n:'25-60-10',t:{pt:'Equipamentos de emergência',en:'Emergency equipment'},b:{pt:'Máscaras de oxigênio (geradores de 2, 3 ou 4 máscaras), garrafas portáteis, PBE, extintores, lanternas, megafones, primeiros socorros, coletes, ELT, machado (conforme operador).',en:'Oxygen masks (generators of 2, 3 or 4 masks), portable bottles, PBE, extinguishers, flashlights, megaphones, first aid, life vests, ELT, crash axe (per operator).'}},
{n:'25-90-10',t:{pt:'Tripulação mínima',en:'Minimum crew'},tbl:[[{pt:'Avião',en:'Aircraft'},{pt:'Comissários mín.',en:'Min. cabin crew'},{pt:'Passageiros máx.',en:'Max passengers'}],[{pt:'A320',en:'A320'},{pt:'4',en:'4'},{pt:'180',en:'180'}],[{pt:'A319',en:'A319'},{pt:'3',en:'3'},{pt:'145',en:'145'}]]}
]};
