/* Conteúdo do curso NEOSIMBR A320 MCC — estrutura baseada no índice do CD do curso.
   Perguntas escritas pela NEOSIMBR (não copiadas do material original). Conferir com a documentação atual antes do uso real. */
const Q=(pt,en,opts,a)=>({q:{pt,en},o:opts.map(([p,e])=>({pt:p,en:e})),a});
window.COURSE={
blocks:[
 {id:'sis',code:'SIS',name:{pt:'Sistemas do A320',en:'A320 Systems'},
  desc:{pt:'Os sistemas da aeronave, um capítulo por sistema, cada um com quiz.',en:'Aircraft systems, one chapter per system, each with a quiz.'},
  practice:{pt:'Prática 1 — Preparação de cabine e flows',en:'Practice 1 — Cockpit preparation and flows'},
  lessons:[
   {n:{pt:'Introdução e generalidades da aeronave',en:'Introduction and aircraft general'},neo:'intro'},
   {n:{pt:'Ar-condicionado',en:'Air conditioning'},neo:'ac',quiz:[
    Q('Para que serve o trim air?','What is trim air used for?',[['Regular a pressão de saída dos packs','Regulate pack outlet pressure'],['Ajustar a temperatura de cada zona adicionando ar quente','Fine-tune each zone temperature by adding hot air'],['Ajustar a temperatura adicionando ar frio','Fine-tune temperature by adding cold air']],1),
    Q('Quantos packs de ar-condicionado o A320 tem?','How many air conditioning packs does the A320 have?',[['1','1'],['2','2'],['3','3']],1)]},
   {n:{pt:'Ventilação',en:'Ventilation'},neo:'vent',quiz:[
    Q('A ventilação aviônica serve principalmente para:','Avionics ventilation is mainly used to:',[['Aquecer a cabine de passageiros','Heat the passenger cabin'],['Refrigerar os equipamentos aviônicos','Cool the avionics equipment'],['Pressurizar o porão de carga','Pressurize the cargo hold']],1),
    Q('Em configuração de fumaça, o ar extraído dos aviônicos vai para:','In smoke configuration, air extracted from the avionics goes:',[['De volta para a cabine','Back to the cabin'],['Fora do avião','Overboard'],['Para o porão de carga','To the cargo hold']],1)]},
   {n:{pt:'Pressurização',en:'Pressurization'},neo:'press',quiz:[
    Q('Quantos controladores de pressão de cabine existem?','How many cabin pressure controllers are there?',[['Um','One'],['Dois, um ativo e outro em reserva','Two, one active and one standby'],['Três, todos ativos','Three, all active']],1),
    Q('O botão DITCHING serve para:','The DITCHING pushbutton is used to:',[['Despressurizar rapidamente a cabine','Quickly depressurize the cabin'],['Fechar as válvulas abaixo da linha de flutuação','Close valves below the flotation line'],['Abrir a outflow valve totalmente','Fully open the outflow valve']],1)]},
   {n:{pt:'Pneumático',en:'Pneumatic'},neo:'pneu',quiz:[
    Q('Quais são as fontes de ar sangrado (bleed)?','What are the bleed air sources?',[['Só os motores','Engines only'],['Motores, APU e fonte externa em solo','Engines, APU and ground air supply'],['Só o APU','APU only']],1),
    Q('Com a crossbleed em AUTO, ela abre quando:','With crossbleed in AUTO, it opens when:',[['O APU fornece bleed','APU bleed is in use'],['Os dois motores estão ligados','Both engines are running'],['O avião está em cruzeiro','The aircraft is in cruise']],0)]},
   {n:{pt:'APU',en:'APU'},neo:'apu',quiz:[
    Q('O APU pode fornecer:','The APU can supply:',[['Só energia elétrica','Electrical power only'],['Energia elétrica e ar sangrado','Electrical power and bleed air'],['Só pressão hidráulica','Hydraulic pressure only']],1),
    Q('Depois que o APU MASTER é desligado com bleed em uso, o APU:','After the APU MASTER is switched off with bleed in use, the APU:',[['Para imediatamente','Stops immediately'],['Continua girando por um período de resfriamento','Keeps running for a cool-down period'],['Só para quando o motor é desligado','Stops only when an engine is shut down']],1)]},
   {n:{pt:'Elétrico',en:'Electrical'},neo:'elec',quiz:[
    Q('Para ler a tensão correta das baterias na preparação, as baterias devem estar:','To read correct battery voltage during preparation, the batteries must be:',[['Ligadas','ON'],['Desligadas','OFF'],['Em carga pela fonte externa','Charging from external power']],1),
    Q('Qual a ordem de prioridade dos geradores?','What is the generator priority order?',[['APU, fonte externa, motores','APU, external power, engines'],['Motores, fonte externa, APU','Engines, external power, APU'],['Fonte externa, motores, APU','External power, engines, APU']],1)]},
   {n:{pt:'Combustível',en:'Fuel'},neo:'fuel',quiz:[
    Q('Por que cada motor é alimentado normalmente pelo seu próprio lado?','Why is each engine normally fed from its own side?',[['Para baixar o centro de gravidade','To lower the center of gravity'],['Para que um problema não afete os dois motores','So one problem cannot affect both engines'],['Para gastar menos combustível','To burn less fuel']],1),
    Q('O combustível do tanque externo passa para o interno quando:','Outer tank fuel transfers to the inner tank when:',[['O avião decola','The aircraft takes off'],['O tanque interno atinge nível baixo','The inner tank reaches low level'],['O piloto aciona a crossfeed','The pilot opens the crossfeed']],1)]},
   {n:{pt:'Hidráulico',en:'Hydraulic'},neo:'hyd',quiz:[
    Q('Qual a pressão normal dos três sistemas hidráulicos?','What is the normal pressure of the three hydraulic systems?',[['1000 psi','1000 psi'],['2000 psi','2000 psi'],['3000 psi','3000 psi']],2),
    Q('Em emergência, a RAT pressuriza o sistema:','In an emergency, the RAT pressurizes the:',[['Verde','Green system'],['Azul','Blue system'],['Amarelo','Yellow system']],1),
    Q('A PTU transfere potência entre os sistemas:','The PTU transfers power between the:',[['Verde e amarelo, sem trocar fluido','Green and yellow, without fluid transfer'],['Azul e verde, trocando fluido','Blue and green, with fluid transfer'],['Azul e amarelo','Blue and yellow']],0)]},
   {n:{pt:'Comandos de voo',en:'Flight controls'},neo:'fctl',quiz:[
    Q('Na lei normal, o avião tem proteções de:','In normal law, the aircraft has protections for:',[['Só velocidade','Speed only'],['Atitude, carga, alto ângulo de ataque e alta velocidade','Attitude, load factor, high AoA and high speed'],['Nenhuma, só manual','None, manual only']],1),
    Q('Pressionar o botão de prioridade do sidestick por mais de 40 segundos:','Pressing the sidestick priority button for more than 40 seconds:',[['Desliga o piloto automático só','Only disconnects the autopilot'],['Trava a prioridade para esse sidestick','Latches priority to that sidestick'],['Reinicia os computadores','Resets the computers']],1)]},
   {n:{pt:'Piloto automático e FMS',en:'Autoflight and FMS'},neo:'afs',quiz:[
    Q('No FCU, empurrar o botão (push) normalmente seleciona:','On the FCU, pushing a knob normally selects:',[['Modo selecionado','Selected mode'],['Modo gerenciado','Managed mode'],['Desconexão do AP','AP disconnect']],1),
    Q('O FMA mostra:','The FMA shows:',[['Os modos ativos do AP, FD e A/THR','Active AP, FD and A/THR modes'],['O combustível a bordo','Fuel on board'],['A pressão de cabine','Cabin pressure']],0)]},
   {n:{pt:'Motores',en:'Power plant'},neo:'eng',quiz:[
    Q('Quem controla o motor em todas as fases?','What controls the engine in all phases?',[['O piloto diretamente por cabos','The pilot through cables'],['O FADEC','The FADEC'],['O ECAM','The ECAM']],1),
    Q('Com o autothrust ativo, as manetes ficam normalmente em:','With autothrust active, thrust levers normally sit at:',[['TOGA','TOGA'],['CL (climb)','CL (climb)'],['IDLE','IDLE']],1)]},
   {n:{pt:'Proteção contra fogo',en:'Fire protection'},neo:'fire',quiz:[
    Q('Qual área não tem sistema de extinção de fogo?','Which area has no fire extinguishing system?',[['Motores','Engines'],['APU','APU'],['Compartimento aviônico','Avionics compartment']],2),
    Q('O teste de fogo do APU e dos motores pode ser feito só com bateria?','Can the APU and engine fire test be done on battery power only?',[['Sim','Yes'],['Não','No']],0)]},
   {n:{pt:'Gelo e chuva',en:'Ice and rain'},neo:'ice',quiz:[
    Q('O anti-gelo dos motores usa:','Engine anti-ice uses:',[['Resistências elétricas','Electrical heating'],['Ar sangrado do próprio motor','Bleed air from that engine'],['Fluido químico','Chemical fluid']],1),
    Q('O aquecimento das sondas liga automaticamente quando:','Probe heating turns on automatically when:',[['Pelo menos um motor está funcionando','At least one engine is running'],['O avião decola','The aircraft takes off'],['A temperatura cai abaixo de zero','Temperature drops below zero']],0)]},
   {n:{pt:'Trem de pouso e freios',en:'Landing gear and brakes'},neo:'lg',quiz:[
    Q('Na extensão por gravidade, a manivela é girada:','For gravity extension, the crank is turned:',[['3 voltas no sentido horário','3 turns clockwise'],['3 voltas no sentido anti-horário','3 turns counterclockwise'],['Até travar, sem contar voltas','Until it stops, no turn count']],0),
    Q('O autobrake MAX é usado em:','Autobrake MAX is used for:',[['Pouso normal','Normal landing'],['Decolagem (para RTO)','Takeoff (for RTO)'],['Taxi','Taxi']],1)]},
   {n:{pt:'Luzes',en:'Lights'},neo:'lt',quiz:[
    Q('Com a luz de strobe em AUTO, ela acende quando:','With strobe in AUTO, it comes on when:',[['O motor dá partida','An engine starts'],['O trem principal não está comprimido (em voo)','Main gear is not compressed (airborne)'],['A porta é fechada','The door is closed']],1),
    Q('As luzes de emergência em ARM acendem sozinhas quando:','Emergency lights in ARM come on automatically when:',[['Há perda da alimentação elétrica normal','Normal electrical supply is lost'],['O avião pousa','The aircraft lands'],['A cabine é despressurizada','The cabin depressurizes']],0)]},
   {n:{pt:'Navegação',en:'Navigation'},neo:'nav',quiz:[
    Q('Quantas ADIRUs o A320 tem?','How many ADIRUs does the A320 have?',[['2','2'],['3','3'],['4','4']],1),
    Q('O alinhamento normal das IRs leva cerca de:','Normal IR alignment takes about:',[['1 minuto','1 minute'],['10 minutos','10 minutes'],['30 minutos','30 minutes']],1)]},
   {n:{pt:'Telas EFIS',en:'EFIS displays'},neo:'efis',quiz:[
    Q('Qual modo do ND mostra o plano de voo com o norte para cima?','Which ND mode shows the flight plan north-up?',[['ROSE NAV','ROSE NAV'],['ARC','ARC'],['PLAN','PLAN']],2),
    Q('O PFD mostra:','The PFD shows:',[['Atitude, velocidade, altitude e FMA','Attitude, speed, altitude and FMA'],['Só a página de motores','Engine page only'],['Mapa e rota','Map and route']],0)]},
   {n:{pt:'ECAM',en:'ECAM'},neo:'ecam',quiz:[
    Q('Um alerta em vermelho significa:','A red alert means:',[['Ação imediata necessária','Immediate action required'],['Só informação','Information only'],['Manutenção depois do voo','Maintenance after flight']],0),
    Q('Um alerta em âmbar significa:','An amber alert means:',[['Ação imediata','Immediate action'],['Atenção, sem ação imediata','Awareness, no immediate action'],['Sistema normal','System normal']],1)]},
   {n:{pt:'Comunicações',en:'Communications'},neo:'comm',quiz:[
    Q('O RMP (Radio Management Panel) serve para:','The RMP (Radio Management Panel) is used to:',[['Sintonizar os rádios VHF/HF','Tune VHF/HF radios'],['Controlar o volume da cabine','Control cabin volume'],['Ligar o transponder','Switch on the transponder']],0),
    Q('O ACP (Audio Control Panel) serve para:','The ACP (Audio Control Panel) is used to:',[['Escolher o que ouvir e por onde transmitir','Choose what to listen to and transmit on'],['Programar o FMS','Program the FMS'],['Testar as luzes','Test the lights']],0)]},
   {n:{pt:'Oxigênio',en:'Oxygen'},neo:'oxy',quiz:[
    Q('As máscaras de passageiros caem automaticamente quando a altitude de cabine passa de cerca de:','Passenger masks drop automatically when cabin altitude exceeds about:',[['8.000 ft','8,000 ft'],['14.000 ft','14,000 ft'],['25.000 ft','25,000 ft']],1),
    Q('O oxigênio dos passageiros vem de:','Passenger oxygen comes from:',[['Um cilindro grande','A large cylinder'],['Geradores químicos','Chemical generators'],['O sistema de bleed','The bleed system']],1)]},
   {n:{pt:'Portas',en:'Doors'},neo:'door',quiz:[
    Q('Com o escorregadeiro armado, abrir a porta por dentro:','With the slide armed, opening the door from inside:',[['Desarma o escorregadeiro','Disarms the slide'],['Infla o escorregadeiro','Deploys the slide'],['Não abre a porta','Does not open the door']],1),
    Q('Abrir a porta por fora, com o escorregadeiro armado:','Opening the door from outside with the slide armed:',[['Infla o escorregadeiro','Deploys the slide'],['Desarma o escorregadeiro automaticamente','Automatically disarms the slide'],['Dispara um alarme de fogo','Triggers a fire alarm']],1)]},
   {n:{pt:'Gravadores (CVR e FDR)',en:'Recorders (CVR and FDR)'},neo:'rec'},
   {n:{pt:'Apresentação da cabine',en:'Cabin presentation'},neo:'cab'},
   {n:{pt:'A320neo / A321neo — motor LEAP-1A e diferenças',en:'A320neo / A321neo — LEAP-1A engine and differences'},neo:'neo',pk:['pk2','pk5']}
  ]},
 {id:'nor',code:'NOR',name:{pt:'Procedimentos normais',en:'Normal procedures'},
  desc:{pt:'O voo completo em ordem, do despacho ao pouso, com a divisão PF/PM.',en:'The full flight in order, from dispatch to landing, with PF/PM task sharing.'},
  practice:{pt:'Prática 2 — Voo completo normal em dupla',en:'Practice 2 — Full normal flight as a crew'},
  lessons:[['Despacho','Dispatch'],['Loadsheet','Load sheet'],['Preliminar','Preliminary'],['Inspeção externa','Exterior inspection'],['Preparação de cabine','Cockpit preparation'],['Antes do pushback / partida','Before pushback / start'],['Após a partida','After start'],['Taxi e antes da decolagem','Taxi and before takeoff'],['Decolagem','Takeoff'],['Cruzeiro','Cruise'],['Descida','Descent'],['Aproximação ILS','ILS approach'],['Aproximação localizer','Localizer approach'],['Aproximação de não precisão','Non-precision approach'],['Aproximação circling','Circling approach'],['Aproximação visual','Visual approach'],['Arremetida','Go-around'],['Toque e arremetida','Touch and go'],['Pouso','Landing'],['Alto ângulo de ataque','High angle of attack'],['ACARS','ACARS'],['Callouts e checklist padrão Airbus','Airbus standard callouts and checklist']].map(([p,e],i)=>Object.assign({n:{pt:p,en:e}},i===21?{neo:'callo'}:(window.NOR_READY||[]).includes(i)?{neo:'nor'+i}:{})),
  quiz:[
   Q('Quem anuncia "Positive climb" após a decolagem?','Who calls "Positive climb" after takeoff?',[['PF','PF'],['PM','PM'],['A torre','The tower']],1),
   Q('Quem normalmente faz o briefing de decolagem?','Who normally gives the takeoff briefing?',[['PF','PF'],['PM','PM'],['Chefe de cabine','Cabin chief']],0),
   Q('Na arremetida, as manetes vão para:','For a go-around, thrust levers go to:',[['CL','CL'],['FLX/MCT','FLX/MCT'],['TOGA','TOGA']],2),
   Q('O loadsheet confirma principalmente:','The load sheet mainly confirms:',[['Peso e balanceamento','Weight and balance'],['A rota','The route'],['O tempo de voo','Flight time']],0)]},
 {id:'abn',code:'ANO',name:{pt:'Anormais e emergências',en:'Abnormal and emergency'},
  desc:{pt:'Falhas e emergências, com o trabalho em dupla e o uso do ECAM.',en:'Failures and emergencies, crew coordination and ECAM use.'},
  practice:{pt:'Prática 3 — Falhas e emergências no simulador',en:'Practice 3 — Failures and emergencies in the simulator'},
  lessons:[['Falha de ADR','ADR fault'],['Descida de emergência','Emergency descent'],['Configuração elétrica de emergência','Emergency electrical configuration'],['Porta — descida de emergência','Door — emergency descent'],['Falha de motor em V1 e subida','Engine failure at V1 and climb'],['Falha de motor na aproximação','Engine failure on approach'],['Falha de motor na arremetida','Engine failure on go-around'],['Falha de motor com dano','Engine failure with damage'],['Falha de motor em cruzeiro','Engine failure in cruise'],['Partida de motor — suplementar','Engine start — supplementary'],['Stall de motor','Engine stall'],['Falha dupla de motor','Dual engine failure'],['Falha FCU 1+2','FCU 1+2 fault'],['Flaps travados','Flaps locked'],['Slats travados','Slats locked'],['Flaps e slats travados','Flaps and slats locked'],['Falha FMGC 1+2','FMGC 1+2 fault'],['Hidráulico verde + azul','Hydraulic green + blue'],['Hidráulico verde + amarelo','Hydraulic green + yellow'],['Falha de IR','IR fault'],['Pressurização 1+2','Pressurization 1+2'],['Rádio altímetro 1+2','Radio altimeter 1+2'],['Fumaça e gases','Smoke and fumes'],['Velocidade não confiável','Unreliable speed'],['Decolagem rejeitada (RTO)','Rejected takeoff (RTO)'],['Windshear','Windshear'],['Evacuação de emergência','Emergency evacuation']].map(([p,e],i)=>Object.assign({n:{pt:p,en:e}},(window.ANO_READY||[]).includes(i)?{neo:'ano'+i}:{})),
  quiz:[
   Q('Diante de um alerta, a primeira prioridade é:','Facing an alert, the first priority is:',[['Ler o ECAM','Read the ECAM'],['Pilotar o avião','Fly the aircraft'],['Chamar o controle','Call ATC']],1),
   Q('Falha de motor depois da V1:','Engine failure after V1:',[['Abortar a decolagem','Reject the takeoff'],['Continuar a decolagem','Continue the takeoff'],['Reduzir a potência do outro motor','Reduce thrust on the other engine']],1),
   Q('Na descida de emergência, a primeira ação da tripulação é:','In an emergency descent, the crew first action is:',[['Colocar as máscaras de oxigênio','Put on oxygen masks'],['Chamar os comissários','Call the cabin crew'],['Ler o checklist','Read the checklist']],0),
   Q('Alerta de windshear na decolagem:','Windshear warning on takeoff:',[['TOGA e seguir o SRS','TOGA and follow SRS'],['Reduzir para CL','Reduce to CL'],['Recolher os flaps','Retract flaps']],0)]},
 {id:'crm',code:'CRM',free:true,name:{pt:'CRM e Fatores Humanos',en:'CRM and Human Factors'},
  desc:{pt:'As habilidades não técnicas que as companhias avaliam: erro e TEM, comunicação, consciência situacional, decisão, automação, liderança, fadiga e as competências ICAO. Pode ser feito em qualquer momento do curso.',en:'The non-technical skills airlines assess: error and TEM, communication, situation awareness, decision making, automation, leadership, fatigue and the ICAO competencies. Can be taken at any time in the course.'},
  practice:{pt:'O CRM é avaliado em todas as 10 sessões no simulador (competências ICAO)',en:'CRM is assessed in all 10 simulator sessions (ICAO competencies)'},
  lessons:[['Introdução: CRM, MCC e Fatores Humanos','Introduction: CRM, MCC and Human Factors'],['Erro humano e gerenciamento de ameaças e erros (TEM)','Human error and threat and error management (TEM)'],['Comunicação e assertividade','Communication and assertiveness'],['Consciência situacional e monitoramento','Situation awareness and monitoring'],['Tomada de decisão','Decision making'],['Automação e carga de trabalho','Automation and workload'],['Liderança, trabalho em equipe e cultura','Leadership, teamwork and culture'],['Fadiga, estresse, startle e aptidão para o voo','Fatigue, stress, startle and fitness to fly'],['Competências ICAO e como você será avaliado','ICAO competencies and how you will be assessed'],['CRM com a tripulação de cabine','CRM with the cabin crew']].map(([p,e],i)=>Object.assign({n:{pt:p,en:e}},(window.CRM_READY||[]).includes(i)?{neo:'crm'+i}:{})),
  quiz:[]},
 {id:'ing',code:'ICAO',free:true,name:{pt:'Inglês técnico aeronáutico (preparatório ICAO / SDEA)',en:'Aviation English (ICAO / SDEA preparation)'},
  desc:{pt:'Fraseologia padrão ICAO e inglês simples para pilotos, com diálogos com o ATC falando no microfone e simulado no estilo das provas de proficiência. Curso preparatório: o nível é concedido somente pela ANAC no SDEA. Pode ser feito em qualquer momento do curso.',en:'ICAO standard phraseology and plain English for pilots, with spoken ATC dialogues and a proficiency-style mock test. Preparatory course: the level is granted only by ANAC in the SDEA. Can be taken at any time.'},
  practice:{pt:'No JetTrainer: voo completo com o instrutor fazendo o ATC só em inglês',en:'In the JetTrainer: full flight with the instructor acting as ATC in English only'},
  lessons:[['Fundamentos: alfabeto, números e palavras-padrão','Basics: alphabet, numbers and standard words'],['Solo: autorização, pushback e táxi','Ground: clearance, pushback and taxi'],['Decolagem e saída','Take-off and departure'],['Cruzeiro, chegada e pouso','Cruise, arrival and landing'],['Emergências e situações fora do padrão','Emergencies and non-routine situations'],['Simulado de proficiência (estilo ICAO)','Proficiency mock test (ICAO style)']].map(([p,e],i)=>({n:{pt:p,en:e},neo:'ing'+(i+1),pk:['pk2','pk7','pk8','pk9']})),
  quiz:[]},
 {id:'esp',code:'OACI-ES',free:true,name:{pt:'Espanhol técnico aeronáutico (radiotelefonia)',en:'Aviation Spanish (radiotelephony)'},
  desc:{pt:'Fraseologia padrão OACI em espanhol e espanhol simples para pilotos que voam na América do Sul, com diálogos com o ATC falando no microfone e simulado oral. Curso preparatório. Pode ser feito em qualquer momento do curso.',en:'ICAO standard phraseology in Spanish and plain Spanish for pilots flying in South America, with spoken ATC dialogues and an oral mock test. Preparatory course. Can be taken at any time.'},
  practice:{pt:'No JetTrainer: voo com o instrutor fazendo o ATC em espanhol',en:'In the JetTrainer: flight with the instructor acting as ATC in Spanish'},
  lessons:[['Fundamentos: alfabeto, números e palavras-padrão','Basics: alphabet, numbers and standard words'],['Solo: autorização, pushback e táxi','Ground: clearance, pushback and taxi'],['Decolagem e saída','Take-off and departure'],['Cruzeiro, chegada e pouso','Cruise, arrival and landing'],['Emergências e situações fora do padrão','Emergencies and non-routine situations'],['Simulado oral em espanhol','Spanish oral mock test']].map(([p,e],i)=>({n:{pt:p,en:e},neo:'esp'+(i+1),pk:['pk2','pk8','pk9']})),
  quiz:[]}
],
final:{pt:'Avaliação final — prova teórica e check no JetTrainer',en:'Final assessment — theory exam and JetTrainer check'}
};

(()=>{const A=["05-12", "21", "21", "21", "36", "49", "24", "28", "29", "27", "22", "70-80", "26", "30", "32", "33", "34", "31", "31", "23", "35", "52", "31", "25", "NEO"];window.COURSE.blocks[0].lessons.forEach((l,i)=>{l.ata=A[i]})})();
