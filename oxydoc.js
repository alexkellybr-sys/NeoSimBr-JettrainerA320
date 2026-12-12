/* Oxigênio — glossário e manual NEOSIMBR (estrutura FCOM ATA 35) */
window.OXY_DOC={
gloss:[
['CREW SUPPLY','Botão do painel OXYGEN que abre/fecha a válvula de oxigênio dos pilotos (OFF branco = fechada).','OXYGEN panel button that opens/closes the crew oxygen valve (white OFF = closed).'],
['MASK MAN ON','Botão com guarda: solta as máscaras dos passageiros manualmente. Em AUTO, caem acima de 14 000 ft de cabine.','Guarded button: drops the passenger masks manually. In AUTO, they drop above 14,000 ft cabin altitude.'],
['PASSENGER SYS ON','Luz branca: portas das máscaras de passageiros abertas.','White light: passenger mask doors open.'],
['HIGH ALT LANDING','Opcional: eleva o limite automático das máscaras para pousos em aeroportos altos.','Optional: raises the automatic mask threshold for landings at high airports.'],
['RELEASE LEVERS','Alavancas vermelhas da máscara: retirar e inflar o arnês.','Mask red grips: remove the mask and inflate the harness.'],
['BLINKER','Pisca-fluxo: amarelo quando o oxigênio flui.','Blinker flowmeter: yellow when oxygen flows.'],
['N / 100%','Seletor: N = mistura com ar da cabine; 100% = oxigênio puro.','Selector: N = mixed with cabin air; 100% = pure oxygen.'],
['EMERGENCY','Botão do regulador: pressão positiva (apertado = alguns segundos; girado = permanente).','Regulator knob: positive pressure (pressed = few seconds; turned = permanent).'],
['PRESS TO TEST AND RESET','Testa o fluxo; depois do uso, corta o fluxo e o microfone da máscara.','Tests the flow; after use, stops the flow and the mask microphone.'],
['OXY ON','Bandeira branca na caixa: portas abertas / máscara usada (até RESET).','White flag on the box: doors open / mask used (until RESET).'],
['DOOR/OXY','Página do ECAM com portas e o oxigênio dos pilotos.','ECAM page with doors and crew oxygen.'],
['REGUL LO PR','Âmbar no DOOR/OXY: pressão baixa depois do regulador — manutenção.','Amber on DOOR/OXY: low pressure after the regulator — maintenance.'],
['MEIA MOLDURA ÂMBAR','Pressão da garrafa abaixo de 1500 PSI: consultar a tabela de oxigênio mínimo.','Bottle pressure below 1500 PSI: check the minimum oxygen chart.'],
['MIN FLT CREW OXY','Tabela de pressão mínima de oxigênio para a tripulação no despacho.','Minimum crew oxygen pressure chart for dispatch.'],
['GERADOR QUÍMICO','Fonte do oxigênio dos passageiros; começa ao puxar a máscara (~13 min).','Passenger oxygen source; starts when the mask is pulled (~13 min).'],
['SMOKE HOOD','Capuz anti-fumaça portátil: pelo menos 20 minutos de proteção.','Portable smoke hood: at least 20 minutes of protection.'],
['CAB PR EXCESS CAB ALT','Warning: altitude da cabine acima de 9550 ft.','Warning: cabin altitude above 9550 ft.'],
['EMERGENCY DESCENT','Descida de emergência após despressurização.','Emergency descent after depressurization.'],
['OXYGEN MASKS ON','Callout após colocar as máscaras; segue "CREW COMMUNICATION ESTABLISHED".','Callout after donning the masks; followed by "CREW COMMUNICATION ESTABLISHED".']
],
manual:[
{n:'35-10-10',t:{pt:'Descrição geral',en:'General description'},b:{pt:'Três sistemas: fixo dos pilotos (garrafa de alta pressão, regulador e máscaras full face nos consoles), fixo dos passageiros (geradores químicos) e portátil (garrafas e smoke hoods).',en:'Three systems: fixed crew system (high pressure bottle, regulator and full face masks on the side consoles), fixed passenger system (chemical generators) and portable (bottles and smoke hoods).'}},
{n:'35-10-20',t:{pt:'Máscara dos pilotos',en:'Crew mask'},b:{pt:'Retirada pelas alavancas vermelhas (arnês inflável), colocada em menos de 5 s. Regulador com N/100% e EMERGENCY. Caixa com pisca-fluxo, bandeira OXY ON e PRESS TO TEST AND RESET.',en:'Removed with the red grips (inflatable harness), donned in less than 5 s. Regulator with N/100% and EMERGENCY. Box with blinker, OXY ON flag and PRESS TO TEST AND RESET.'},info:['m-grip']},
{n:'35-10-30',t:{pt:'Painel OXYGEN',en:'OXYGEN panel'},b:{pt:'CREW SUPPLY (válvula dos pilotos), MASK MAN ON (com guarda), PASSENGER SYS ON e HIGH ALT LANDING (opcional).',en:'CREW SUPPLY (crew valve), MASK MAN ON (guarded), PASSENGER SYS ON and HIGH ALT LANDING (optional).'},info:['o-crew','o-mask']},
{n:'35-10-40',t:{pt:'Indicações no ECAM',en:'ECAM indications'},b:{pt:'Página DOOR/OXY: OXY (verde ou âmbar), pressão da garrafa em PSI (meia moldura âmbar abaixo de 1500) e REGUL LO PR.',en:'DOOR/OXY page: OXY (green or amber), bottle pressure in PSI (amber half-frame below 1500) and REGUL LO PR.'},info:['dr-oxy']},
{n:'35-20-10',t:{pt:'Passageiros',en:'Passengers'},b:{pt:'Máscaras sobre os assentos, lavatórios, galleys e postos dos comissários. Caem acima de 14 000 ft de cabine (AUTO) ou por MASK MAN ON. Oxigênio por cerca de 13 minutos depois de puxar a máscara.',en:'Masks above the seats, lavatories, galleys and attendant stations. They drop above 14,000 ft cabin altitude (AUTO) or with MASK MAN ON. About 13 minutes of oxygen after pulling the mask.'}},
{n:'35-90-10',t:{pt:'Procedimentos',en:'Procedures'},tbl:[[{pt:'Fase',en:'Phase'},{pt:'Ação',en:'Action'}],[{pt:'Preparação',en:'Preparation'},{pt:'Máscaras guardadas, CREW SUPPLY ON, OXY verde, pressão conferida',en:'Masks stowed, CREW SUPPLY ON, green OXY, pressure checked'}],[{pt:'Teste',en:'Test'},{pt:'TEST (pisca-fluxo), TEST + EMERGENCY (fluxo contínuo), seletor 100%',en:'TEST (blinker), TEST + EMERGENCY (continuous flow), selector 100%'}],[{pt:'Despressurização',en:'Depressurization'},{pt:'Máscaras ON, comunicação, sinais ON, descida de emergência, PAX OXY MASKS MAN ON se cabine > 14 000 ft',en:'Masks ON, communication, signs ON, emergency descent, PAX OXY MASKS MAN ON if cabin > 14,000 ft'}],[{pt:'Fumaça',en:'Smoke'},{pt:'Máscara 100% + EMERGENCY (pressão positiva)',en:'Mask 100% + EMERGENCY (positive pressure)'}],[{pt:'Após o uso',en:'After use'},{pt:'Guardar e PRESS TO TEST AND RESET (apaga OXY ON)',en:'Stow and PRESS TO TEST AND RESET (clears OXY ON)'}]],info:['ewd']}
]};
