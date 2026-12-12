/* EFIS — glossário e manual NEOSIMBR (estrutura FCOM ATA 31) */
window.EFIS_DOC={
gloss:[
['EFIS','Electronic Flight Instrument System: PFD e ND dos dois pilotos.','Electronic Flight Instrument System: PFD and ND of both pilots.'],
['PFD','Primary Flight Display: atitude, velocidade, altitude, V/S, proa e FMA.','Primary Flight Display: attitude, speed, altitude, V/S, heading and FMA.'],
['ND','Navigation Display: modos ROSE ILS/VOR/NAV, ARC e PLAN.','Navigation Display: ROSE ILS/VOR/NAV, ARC and PLAN modes.'],
['FMA','Flight Mode Annunciator: modos de A/THR, AP/FD e capacidade de aproximação.','Flight Mode Annunciator: A/THR, AP/FD modes and approach capability.'],
['FD','Flight Director: barras de arfagem e rolagem; os dois FD ligados ou desligados.','Flight Director: pitch and roll bars; both FDs on or both off.'],
['FPV','Flight Path Vector ("pássaro"): para onde o avião vai; não é diretor.','Flight Path Vector ("bird"): where the aircraft goes; not a director.'],
['SPEED TREND','Seta amarela: velocidade em 10 s.','Yellow arrow: speed in 10 s.'],
['MANAGED / SELECTED','Magenta = gerenciado pelo FMGS; azul = selecionado no FCU.','Magenta = managed by the FMGS; blue = selected on the FCU.'],
['V1 / V2','V1 azul ("1" na escala); V2 magenta (alvo na decolagem).','Blue V1 ("1" on the scale); magenta V2 (takeoff target).'],
['F / S','Velocidades mínimas para recolher flaps (F) e slats (S), em verde.','Minimum flap (F) and slat (S) retraction speeds, in green.'],
['GREEN DOT','Melhor razão sustentação/arrasto limpo (círculo verde).','Best clean lift/drag speed (green circle).'],
['VFE / VFE NEXT','Limite do flap atual (faixa vermelha/preta) e do próximo (âmbar, abaixo de 15 000 ft).','Current flap limit (red/black strip) and next flap limit (amber, below 15,000 ft).'],
['VMAX','VMO (350 kt) ou equivalente do MMO (M.82), faixa vermelha/preta.','VMO (350 kt) or MMO (M.82) equivalent, red/black strip.'],
['TRACK DIAMOND','Losango verde: rota real (mostra a deriva).','Green diamond: actual track (shows drift).'],
['LS','Botão que mostra as escalas de localizador e glide no PFD.','Pushbutton that shows localizer and glide scales on the PFD.'],
['BARO REF','Referência barométrica: QNH em hPa/inHg; puxar = STD.','Baro reference: QNH in hPa/inHg; pull = STD.'],
['CSTR / WPT / VOR.D / NDB / ARPT','Dados opcionais no ND (um por vez).','Optional ND data (one at a time).'],
['RANGE','Escala do ND, 10 a 320 NM.','ND range, 10 to 320 NM.'],
['PFD/ND XFR','Troca PFD e ND de tela; falha do PFD transfere sozinho.','Swaps PFD and ND screens; PFD failure transfers automatically.'],
['CHRONO','Cronômetro no ND: inicia, congela e zera.','Chronometer on the ND: start, freeze and reset.'],
['RA','Rádio altímetro digital no PFD abaixo de 2500 ft.','Digital radio altimeter on the PFD below 2500 ft.'],
['GROUND RIBBON','Faixa vermelha do solo na fita de altitude.','Red ground ribbon on the altitude tape.']
],
manual:[
{n:'31-60-10',t:{pt:'Descrição geral',en:'General description'},b:{pt:'Quatro telas (PFD1, ND1, ND2, PFD2), comandadas pelos painéis EFIS e pelo FCU (seletores de velocidade, proa e altitude). CHRONO no glareshield. Brilho e XFR nos painéis laterais.',en:'Four displays (PFD1, ND1, ND2, PFD2), controlled by the EFIS panels and FCU (speed, heading and altitude selectors). CHRONO on the glareshield. Brightness and XFR on the side panels.'},info:['pfdB','chr']},
{n:'31-60-20',t:{pt:'PFD',en:'PFD'},b:{pt:'Atitude com FD/FPV, fita de velocidade com marcas características, altitude com alvo e baro, V/S, proa com rota e curso ILS, FMA no alto e RA abaixo de 2500 ft.',en:'Attitude with FD/FPV, speed tape with characteristic marks, altitude with target and baro, V/S, heading with track and ILS course, FMA at the top and RA below 2500 ft.'},info:['pfd','fd','baro-std']},
{n:'31-60-30',t:{pt:'ND',en:'ND'},b:{pt:'GS/TAS/vento, próximo ponto, anéis de distância, plano de voo, ponteiros VOR (branco) e ADF (verde), dados opcionais. PLAN: norte verdadeiro em cima, sem auxílios brutos.',en:'GS/TAS/wind, next waypoint, range rings, flight plan, VOR (white) and ADF (green) pointers, optional data. PLAN: true north up, no raw navaids.'},info:['mode-ARC','opt-CSTR','s1-VOR']},
{n:'31-60-40',t:{pt:'Velocidades no PFD (perfil)',en:'Speeds on the PFD (profile)'},tbl:[['Fase / Phase','Marcas / Marks'],['Decolagem','V1 azul, V2 magenta, VFE do flap'],['Após decolar','alvo V2 (FD V2+10), F verde'],['Flaps 1','S verde, VFE 1'],['Limpo','Green Dot, VMAX'],['Descida gerenciada','faixa de velocidade magenta'],['Aproximação','VFE NEXT âmbar, VAPP']]},
{n:'31-60-50',t:{pt:'Operação normal',en:'Normal operation'},b:{pt:'Com AC: PFD e ND ligados pelo brilho; ADIRS dá os dados; QNH; modo/escala conforme a saída; PF com CSTR; FD ligados automaticamente ao energizar. No corte, apague as telas.',en:'With AC: PFD and ND on via brightness; ADIRS gives the data; QNH; mode/range per departure; PF with CSTR; FDs on automatically at power-up. At shutdown, switch the displays off.'}},
{n:'31-60-60',t:{pt:'Falhas e transferências',en:'Failures and transfers'},b:{pt:'Falha da tela do PFD: transfere sozinho para a tela do ND. Falha de seletor do ND: ROSE NAV 80 NM. Falha de DMC: EIS DMC no SWITCHING.',en:'PFD unit failure: transfers automatically to the ND unit. ND selector failure: ROSE NAV 80 NM. DMC failure: EIS DMC on SWITCHING.'}}
]};
