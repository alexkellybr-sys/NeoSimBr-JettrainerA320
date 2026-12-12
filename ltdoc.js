/* Luzes — glossário e manual NEOSIMBR (estrutura FCOM ATA 33) */
window.LT_DOC={
gloss:[
['STROBE','Três luzes brancas piscantes (pontas de asa e cauda); ON/AUTO/OFF.','Three white flashing lights (wingtips and tail); ON/AUTO/OFF.'],
['BEACON','Dois anticolisão vermelhos (em cima e embaixo da fuselagem).','Two red anti-collision lights (top and bottom of the fuselage).'],
['WING LT','Luzes de asa: iluminam bordo de ataque e entrada do motor para ver gelo.','Wing lights: illuminate the leading edge and engine intake to check for ice.'],
['NAV LT','Navegação: vermelha à esquerda, verde à direita, branca na cauda; dois conjuntos (1 e 2).','Navigation: red left, green right, white tail; two sets (1 and 2).'],
['LOGO LT','Iluminam o logotipo da cauda; com NAV & LOGO em 1 ou 2.','Illuminate the tail logo; with NAV & LOGO at 1 or 2.'],
['TAXI LT','Luz de táxi no trem do nariz.','Taxi light on the nose gear.'],
['TAKEOFF LT','Luz de decolagem no trem do nariz (NOSE em T.O).','Takeoff light on the nose gear (NOSE at T.O).'],
['RWY TURN OFF','Duas luzes laterais no trem do nariz para curvas e saída de pista.','Two side lights on the nose gear for turns and runway exits.'],
['LAND LT','Luzes de pouso embaixo das asas; retráteis no clássico: ON/OFF/RETRACT.','Landing lights under the wings; retractable on the classic: ON/OFF/RETRACT.'],
['LDG LT','Memo verde: luzes de pouso estendidas.','Green memo: landing lights extended.'],
['STROBE LT OFF','Memo verde: strobe em OFF em voo.','Green memo: strobe OFF in flight.'],
['DOME','Luzes de teto da cabine de comando; única luz só com bateria.','Cockpit ceiling lights; only light on battery only.'],
['ANN LT','Brilho das luzes de botão (BRT/DIM) e TEST de todas.','Annunciator brightness (BRT/DIM) and TEST of all.'],
['OVHD INTEG LT','Luz integrada do overhead.','Overhead integral lighting.'],
['INTEG LT','Luz integrada do painel principal e do pedestal.','Main panel and pedestal integral lighting.'],
['FLOOD LT','Luz de cima sobre o painel principal ou o pedestal.','Flood light over the main panel or pedestal.'],
['CONSOLE/FLOOR','Luz dos consoles laterais e do piso: BRT/DIM/OFF.','Side console and floor light: BRT/DIM/OFF.'],
['SEAT BELTS','Avisos de cinto e RETURN TO SEAT, com chime baixo; memo no E/WD.','Seat belt and RETURN TO SEAT signs, with low chime; E/WD memo.'],
['NO SMOKING','Avisos de não fumar e EXIT; em AUTO acendem com o trem embaixo.','No-smoking and EXIT signs; in AUTO on with gear down.'],
['EMER EXIT LT','Iluminação de emergência: ON/ARM/OFF; ARM é a normal em voo.','Emergency lighting: ON/ARM/OFF; ARM is normal in flight.'],
['FLOOR PATH','Trilha de luz no piso (faixas ou luzes nos bancos) até as saídas.','Floor path lighting (strips or seat lights) to the exits.'],
['EPSU','Baterias próprias das luzes de emergência.','Emergency lighting own batteries.'],
['LED','Luz de diodo: mais leve e durável; usada em aviões mais novos.','Diode light: lighter and longer-lasting; used on newer aircraft.']
],
manual:[
{n:'33-00-10',t:{pt:'Descrição geral',en:'General description'},b:{pt:'Iluminação da cabine de comando (painéis, geral e ambiente), luzes externas, avisos para os passageiros e iluminação de emergência. Comandos no overhead (EXT LT, INT LT, SIGNS), no painel principal e no pedestal.',en:'Cockpit lighting (panels, general and ambient), exterior lights, passenger signs and emergency lighting. Controls on the overhead (EXT LT, INT LT, SIGNS), main panel and pedestal.'}},
{n:'33-10-10',t:{pt:'Cabine de comando',en:'Cockpit'},b:{pt:'Dome é a única luz só com bateria; DIM recomendado na decolagem. ANN LT TEST acende tudo e mostra oitos nos LCD.',en:'Dome is the only light on battery only; DIM recommended for takeoff. ANN LT TEST lights everything and shows eights on LCDs.'},info:['dome-BRT','ann-TEST','k-ovhd','compass-ON']},
{n:'33-40-10',t:{pt:'Luzes externas',en:'Exterior lights'},b:{pt:'Táxi, decolagem e TURN OFF apagam sozinhas com o trem em cima. Strobe AUTO acende sem peso nas rodas. Luzes de pouso em ON estendem e acendem; RETRACT recolhe.',en:'Taxi, takeoff and TURN OFF go off automatically with gear up. AUTO strobe comes on with no weight on wheels. Landing lights in ON extend and light; RETRACT retracts.'},info:['strobe-AUTO','beacon-ON','wing-ON','nav-1','nose-TO','rwy-ON','landL-ON']},
{n:'33-20-10',t:{pt:'Avisos',en:'Signs'},b:{pt:'Com altitude de cabine excessiva, todos os avisos acendem sozinhos.',en:'With excessive cabin altitude, all signs come on automatically.'},info:['seat-ON','ewd']},
{n:'33-50-10',t:{pt:'Iluminação de emergência',en:'Emergency lighting'},b:{pt:'Rotas sobre a asa, luz dos escorregadeiros, EXIT, teto de emergência e trilha no piso. ARM: acende se a energia normal cair. OFF: luz OFF âmbar.',en:'Overwing routes, slide lights, EXIT, overhead emergency lights and floor path. ARM: on if normal power is lost. OFF: amber OFF light.'},info:['emer-ARM']},
{n:'33-60-10',t:{pt:'Uso típico por fase (NEOSIMBR — siga a política da empresa)',en:'Typical use by phase (NEOSIMBR — follow company policy)'},tbl:[['Fase / Phase','Luzes / Lights'],['Preparação','DOME, INTEG/FLOOD, STROBE AUTO, SEAT BELTS ON, NO SMOKING AUTO, EMER ARM, NAV 1'],['Push / partida','BEACON ON'],['Táxi','NOSE TAXI'],['Decolagem','STROBE ON, NOSE T.O, RWY TURN OFF ON, LAND ON'],['Após a decolagem / cruzeiro','LAND RETRACT (abaixo de FL100 conforme a empresa)'],['Após o pouso','STROBE AUTO, LAND RETRACT, NOSE TAXI']]}
]};
