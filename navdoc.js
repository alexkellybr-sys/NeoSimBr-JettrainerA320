/* Navegação — glossário e manual NEOSIMBR (estrutura FCOM ATA 34) */
window.NAV_DOC={
gloss:[
['ADIRS','Air Data and Inertial Reference System: três ADIRU com dados de ar e inerciais.','Air Data and Inertial Reference System: three ADIRUs with air and inertial data.'],
['ADIRU','Unidade com uma parte ADR e uma IR independentes.','Unit with independent ADR and IR parts.'],
['ADR','Air Data Reference: velocidade, Mach, altitude, temperatura, AOA, overspeed.','Air Data Reference: speed, Mach, altitude, temperature, AOA, overspeed.'],
['IR','Inertial Reference (laser): atitude, proa, rota, posição, GS, vetor de trajetória.','Inertial Reference (laser): attitude, heading, track, position, GS, flight path vector.'],
['ALIGN','Alinhamento das IRS: ~10 min; posição pela página INIT do MCDU.','IRS alignment: ~10 min; position via the MCDU INIT page.'],
['ATT mode','IR em ATT: só atitude e proa (proa entrada no teclado do ADIRS).','IR in ATT: attitude and heading only (heading entered on the ADIRS keyboard).'],
['ON BAT','Luz âmbar: algum IR só na bateria (teste no início do alinhamento).','Amber light: an IR on battery only (test at alignment start).'],
['ATT HDG / AIR DATA','Chaves do SWITCHING que trocam ADIRU 1 ou 2 pela 3.','SWITCHING switches that replace ADIRU 1 or 2 with ADIRU 3.'],
['CHECK ATT','Mensagem âmbar nos PFD quando as atitudes discordam.','Amber PFD message when attitudes disagree.'],
['GPS PRIMARY','Navegação com GPS como fonte principal; dispensa checagem de precisão.','Navigation with GPS as primary source; no accuracy check needed.'],
['NAV ACCUR','Precisão de navegação HIGH/LOW; mensagens UPGRAD/DOWNGRAD.','Navigation accuracy HIGH/LOW; UPGRAD/DOWNGRAD messages.'],
['RAD NAV','Página do MCDU para ver e sintonizar VOR, ILS e ADF.','MCDU page to see and tune VOR, ILS and ADF.'],
['RMP','Radio Management Panel: sintonia de reserva com a tecla NAV.','Radio Management Panel: backup tuning with the NAV key.'],
['DDRMI','Indicador com dois ponteiros (VOR/ADF) e distâncias DME.','Indicator with two pointers (VOR/ADF) and DME distances.'],
['RA','Rádio altímetro: altura do trem ao solo, até 2500 ft no PFD.','Radio altimeter: wheel height above ground, up to 2500 ft on the PFD.'],
['GPWS','Alerta de proximidade do solo e configuração (sem visão à frente).','Ground proximity and configuration warning (no forward look).'],
['EGPWS','GPWS com base de terreno e visão à frente (TERRAIN AHEAD).','GPWS with terrain database and forward look (TERRAIN AHEAD).'],
['TERR STBY','Memo: funções avançadas suspensas por baixa precisão de navegação.','Memo: enhanced functions suspended for low navigation accuracy.'],
['TCAS','Sistema anticolisão: TA e RA; só vê tráfego com transponder.','Collision avoidance: TA and RA; only sees transponder traffic.'],
['ATC','Transponder (2 instalados); ADR 1 alimenta ATC 1, ADR 2 o ATC 2.','Transponder (2 installed); ADR 1 feeds ATC 1, ADR 2 feeds ATC 2.'],
['WXR','Radar meteorológico: WX, WX/TURB, MAP, TILT, GAIN.','Weather radar: WX, WX/TURB, MAP, TILT, GAIN.'],
['STD','Ajuste padrão 1013 hPa acima da altitude de transição.','Standard 1013 hPa setting above transition altitude.'],
['STBY INSTRUMENTS','Velocímetro, altímetro e horizonte standby; bússola no montante.','Standby airspeed, altimeter and horizon; compass on the post.']
],
manual:[
{n:'34-10-10',t:{pt:'ADIRS',en:'ADIRS'},b:{pt:'Três ADIRU (ADR + IR). ADIRU 1 → comandante, 2 → copiloto, 3 → reserva via SWITCHING. Alinhamento ~10 min; realinhamento rápido: IR em OFF menos de 5 s e de volta a NAV (~3 min).',en:'Three ADIRUs (ADR + IR). ADIRU 1 → Captain, 2 → F/O, 3 → standby via SWITCHING. Alignment ~10 min; fast realignment: IR OFF less than 5 s and back to NAV (~3 min).'},info:['ir1-NAV','adr1','onbat','data-PPOS','attHdg-NORM']},
{n:'34-20-10',t:{pt:'Instrumentos standby',en:'Standby instruments'},b:{pt:'Velocímetro, altímetro, horizonte (único elétrico, ~5 min sem energia) e bússola no montante do para-brisa.',en:'Airspeed, altimeter, horizon (only electrical one, ~5 min without power) and compass on the windshield post.'}},
{n:'34-30-10',t:{pt:'Rádio navegação',en:'Radio navigation'},b:{pt:'2 VOR, 2 DME, 2 ILS, 2 ADF. Sintonia automática pelo FMGC (menos ADF); manual pela RAD NAV; reserva pelo RMP (NAV). ND: VOR branco, ADF verde; M = manual, R = RMP.',en:'2 VOR, 2 DME, 2 ILS, 2 ADF. Auto-tuning by the FMGC (except ADF); manual via RAD NAV; backup via the RMP (NAV). ND: VOR white, ADF green; M = manual, R = RMP.'},info:['baro-std','rmpNav']},
{n:'34-40-10',t:{pt:'Rádio altímetros e GPWS',en:'Radio altimeters and GPWS'},b:{pt:'RA ativo da decolagem ao toque; call-outs automáticos. GPWS usa RA 1, ADIRS 1, ILS 1, FMGC 1 e LGCIU 1. Reaja aos alertas na hora.',en:'RA active from lift-off to touchdown; automatic call-outs. GPWS uses RA 1, ADIRS 1, ILS 1, FMGC 1 and LGCIU 1. React to alerts immediately.'},info:['sym-ra','gpws']},
{n:'34-50-10',t:{pt:'ATC, TCAS e radar',en:'ATC, TCAS and radar'},b:{pt:'Dois transponders; TCAS com TA/RA. Radar com WX, WX/TURB e MAP.',en:'Two transponders; TCAS with TA/RA. Radar with WX, WX/TURB and MAP.'},info:['xpdr-1','wxm-WX']},
{n:'34-60-10',t:{pt:'Alertas ECAM (resumo NEOSIMBR)',en:'ECAM alerts (NEOSIMBR summary)'},tbl:[['Alerta / Alert','Ações / Actions'],['NAV IR 2 FAULT (CHECK ATT)','comparar com o standby · ATT HDG F/O 3'],['NAV ADR 1 FAULT','AIR DATA CAPT 3 · ADR 1 OFF · (GPWS FAULT → GPWS SYS OFF)'],['NAV RA 1 FAULT','sem ação · sem CAT 3 · sem GPWS'],['NAV RA 1+2 FAULT','sem AP na aproximação · sem call-outs'],['FM/GC 1+2 FAULT','RMP em NAV · navegação por raw data'],['NAV TCAS FAULT','bandeiras TCAS no PFD/ND']]}
]};
