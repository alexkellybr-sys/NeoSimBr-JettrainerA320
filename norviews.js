/* NEOSIMBR — vistas usadas nos Procedimentos normais (imagens próprias dos painéis + documentos de exemplo NEOSIMBR) */
window.NOR_VIEWS=(function(){
 const V={};
 const hlc=(H,id)=>` data-id="${id}" class="sym${H(id)?' hl':''}" style="cursor:pointer"`;
 /* ---------- documentos ---------- */
 V.brief={html:(s,H,L)=>{const en=L==='en';return `<div class="ndoc"><h4>NEOSIMBR · ${en?'BRIEFING PACKAGE':'PACOTE DE BRIEFING'} · NEO3320 SBGR–SBGL</h4>
 <div${hlc(H,'d-crew')}>CREW: CMT A. SILVA (PF) · FO B. LIMA (PM) · CC 4</div>
 <div${hlc(H,'d-sched')}>STD 1310Z · STA 1415Z · BLK 1:05 · TAXI OUT 15 MIN</div>
 <div${hlc(H,'d-pax')}>PAX 152 · ${en?'DANGEROUS GOODS: NIL':'ARTIGOS PERIGOSOS: NIL'} · ACFT PR-NEO A320-214</div>
 <br><div${hlc(H,'d-wx')}>METAR SBGR 061200Z 10008KT 9999 FEW030 SCT100 24/16 Q1018<br>TAF SBGR 061100Z 0612/0712 09010KT 9999 SCT030 TN18/0709Z TX27/0618Z<br>METAR SBGL 061200Z 16012KT 9999 SCT025 27/19 Q1015<br>TAF SBGL 061100Z 0612/0712 15012KT CAVOK PROB30 0618/0622 5000 TSRA BKN020 FEW035CB</div>
 <br><div${hlc(H,'d-notam')}>NOTAM SBGL: TWY K CLSD · ILS RWY 15 GP U/S 1300-1500Z<br>NOTAM SBGR: RWY 10R/28L CLSD FOR MAINT 0300-0700Z</div>
 <br><div${hlc(H,'d-turb')}>SIGWX: ${en?'MODERATE TURBULENCE FL240-FL320 OVER SERRA DO MAR':'TURBULÊNCIA MODERADA FL240-FL320 SOBRE A SERRA DO MAR'}</div>
 <div${hlc(H,'d-mel')}>TECH LOG: MEL 21-xx PACK 2 TEMP IND — ${en?'none open today':'nenhum item aberto hoje'}</div>
 <p style="font:11px Arial;color:#555;margin:8px 0 0">${en?'NEOSIMBR example for training — not real data.':'Exemplo NEOSIMBR para treinamento — dados fictícios.'}</p></div>`}};
 V.fuel={html:(s,H,L)=>{const en=L==='en';const r=(id,a,b)=>`<tr${hlc(H,id)}><td>${a}</td><td style="text-align:right">${b}</td></tr>`;return `<div class="ndoc"><h4>NEOSIMBR · ${en?'FUEL PLAN (kg)':'PLANO DE COMBUSTÍVEL (kg)'} · NEO3320</h4><table style="width:100%">
 ${r('f-trip','TRIP SBGR-SBGL (FL350)','2 950')}${r('f-cont',en?'CONTINGENCY (5% trip)':'CONTINGÊNCIA (5% do trip)','150')}${r('f-altn','ALTN SBRJ ('+(en?'diversion':'alternado')+')','1 050')}${r('f-fres','FINAL RESERVE (30 min)','1 100')}${r('f-min','MIN TAKEOFF FUEL','5 250')}${r('f-extra','EXTRA ('+(en?'TS at SBGL':'TS em SBGL')+')','600')}${r('f-taxi','TAXI','200')}${r('f-block','BLOCK FUEL','6 050')}</table>
 <p style="font:11px Arial;color:#555;margin:8px 0 0">${en?'Brazil: fuel planning follows ANAC RBAC 121 and the operator manual. Values are an example.':'No Brasil, o planejamento segue o RBAC 121 da ANAC e o manual do operador. Valores de exemplo.'}</p></div>`}};
 V.lsheet={html:(s,H,L)=>{const en=L==='en';const r=(id,a,b,c)=>`<tr${hlc(H,id)}><td>${a}</td><td style="text-align:right">${b}</td><td style="text-align:right;color:#666">${c||''}</td></tr>`;return `<div class="ndoc"><h4>LOADSHEET FINAL · EDNO 01 · NEO3320/06DEC · SBGR SBGL · PR-NEO</h4><div${hlc(H,'l-crew')}>CREW 2/4 · CONFIG Y180</div><table style="width:100%">
 ${r('l-dow','DOW','42 500')}${r('l-load',en?'TOTAL TRAFFIC LOAD':'CARGA PAGA TOTAL','14 210')}${r('l-zfw','ZFW','56 710','MAX 62 500')}${r('l-tof','TAKEOFF FUEL','5 850')}${r('l-tow','TOW','62 560','MAX 77 000')}${r('l-trip','TRIP FUEL','2 950')}${r('l-law','LAW','59 610','MAX 66 000')}${r('l-und','UNDERLOAD','4 840')}
 ${r('l-pax','PAX','152','M 78 / F 66 / C 6 / I 2')}${r('l-hold',en?'HOLDS (CPT 1/3/4/5)':'PORÕES (1/3/4/5)','1 980','820/610/480/70')}${r('l-mac','MACZFW / MACTOW','27.8 / 28.4 %')}${r('l-trim','STAB TRIM TO','UP 0.4')}</table>
 <div${hlc(H,'l-lmc')}>LMC: ${en?'last-minute changes — none':'alterações de última hora — nenhuma'}</div><div${hlc(H,'l-sign')}>${en?'PREPARED BY: LOAD CONTROL · RECEIVED BY CMT (signature)':'PREPARADO POR: LOAD CONTROL · RECEBIDO PELO CMT (assinatura)'}</div>
 <p style="font:11px Arial;color:#555;margin:8px 0 0">${en?'NEOSIMBR example layout — not real data.':'Modelo NEOSIMBR — dados fictícios.'}</p></div>`}};
 /* ---------- cabine (foto) ---------- */
 V.ck={img:'ck_full.jpg',w:1920,h:1080,cap:{pt:'Cabine de comando — onde ficam os itens',en:'Cockpit — where the items are'},items:[
  {id:'z-ovh',type:'zone',x:670,y:0,w:710,h:370,lab:'OVERHEAD'},{id:'z-mip',type:'zone',x:640,y:565,w:680,h:150,lab:{pt:'PAINEL PRINCIPAL',en:'MAIN PANEL'}},{id:'z-ped',type:'zone',x:840,y:715,w:300,h:365,lab:'PEDESTAL'},
  {id:'z-emer',type:'zone',x:0,y:700,w:330,h:380,lab:{pt:'EQUIP. EMERGÊNCIA (atrás dos assentos)',en:'EMERG EQUIPMENT (behind seats)'}},{id:'z-cb',type:'zone',x:1590,y:600,w:330,h:480,lab:{pt:'PAINÉIS DE DISJUNTORES (C/B)',en:'C/B PANELS'}}]};
 /* ---------- painéis (imagens próprias) ---------- */
 V.elec={img:'p_elec.jpg',w:1127,h:257,cap:'ELEC',items:[
  {id:'bat1',type:'pb',x:475,y:18,w:63,h:64,bot:'OFF',botWhen:false},{id:'bat2',type:'pb',x:537,y:18,w:63,h:64,bot:'OFF',botWhen:false},
  {id:'lcd1',type:'lcd',x:340,y:32,w:96,h:34,txt:s=>(s.batv||'25.8')+'V'},{id:'lcd2',type:'lcd',x:628,y:32,w:98,h:34,txt:s=>(s.batv||'25.8')+'V'},
  {id:'ext',type:'pb',x:670,y:174,w:68,h:66,top:'AVAIL',topOn:s=>s.gpu&&!s.ext,topCol:'#2bff6a',bot:'ON',botCol:'#4fc3ff'},
  {id:'apugen',type:'pb',x:393,y:174,w:68,h:66,bot:'OFF',botWhen:false}]};
 V.engm={img:'engm_bg.jpg',w:558,h:393,cap:{pt:'ENG — pedestal',en:'ENG — pedestal'},items:[
  {id:'m1',type:'sw',x:100,y:60,w:114,h:200,pos:['OFF','ON'],cx:155,cy:30},{id:'m2',type:'sw',x:350,y:60,w:114,h:200,pos:['OFF','ON'],cx:405,cy:30},
  {id:'emode',type:'sw',x:220,y:226,w:124,h:130,pos:['NORM','IGN','CRANK'],cx:282,cy:212}],
  extra:(s)=>`<image href="img/eml_1.png" x="100" y="${s.m1==='ON'?62:120}" width="114" height="146" pointer-events="none"/><image href="img/eml_2.png" x="350" y="${s.m2==='ON'?62:120}" width="114" height="146" pointer-events="none"/>`};
 V.gear={img:'p_gear.jpg',w:677,h:334,cap:'L/G',items:[{id:'lglev',type:'sw',x:490,y:10,w:180,h:315,pos:['DOWN','UP'],cx:580,cy:30},{id:'accu',type:'zone',x:52,y:72,w:254,h:84,lab:'LDG GEAR'}]};
 V.wiper={img:'p_wiper.jpg',w:674,h:187,cap:'WIPER',vb:'380 0 294 187',items:[{id:'wip',type:'sw',x:450,y:60,w:110,h:110,pos:['OFF','SLOW','FAST'],cx:505,cy:52}]};
 V.apufire={img:'p_fire.jpg',w:1125,h:186,cap:'FIRE — APU',vb:'440 0 250 186',items:[{id:'apufire',type:'zone',x:465,y:22,w:190,h:108},{id:'apufiretest',type:'zone',x:612,y:135,w:42,h:42,lab:'TEST'}],
  extra:s=>s.apuTest?`<rect x="470" y="28" width="180" height="96" rx="6" fill="#ff2a2a66"/><text x="560" y="88" fill="#ffd0d0" font-size="34" font-weight="800" text-anchor="middle" font-family="Saira,Arial">FIRE</text><rect x="458" y="142" width="48" height="18" fill="#101317"/><text x="482" y="156" fill="#fff" font-size="12" font-weight="800" text-anchor="middle" font-family="Saira,Arial">SQUIB</text><rect x="458" y="162" width="48" height="18" fill="#101317"/><text x="482" y="176" fill="#ffa21f" font-size="12" font-weight="800" text-anchor="middle" font-family="Saira,Arial">DISCH</text>`:''};
 V.apu={img:'p_apu.jpg',w:228,h:384,cap:'APU',items:[{id:'apum',type:'pb',x:76,y:92,w:108,h:84,bot:'ON',botCol:'#4fc3ff'},{id:'apus',type:'pb',x:76,y:234,w:108,h:86,top:'AVAIL',topOn:s=>s.apuAv,topCol:'#2bff6a',bot:'ON',botOn:s=>s.apus&&!s.apuAv,botCol:'#4fc3ff'}]};
 V.ped={img:'p_pedrear.jpg',w:427,h:296,cap:{pt:'Pedestal — SPEED BRAKE, FLAPS, PARK BRK',en:'Pedestal — SPEED BRAKE, FLAPS, PARK BRK'},items:[
  {id:'pk',type:'sw',x:195,y:140,w:75,h:80,pos:['ON','OFF'],cx:232,cy:132},{id:'flaps',type:'zone',x:285,y:0,w:115,h:95,lab:'FLAPS 0'},{id:'spdbrk',type:'zone',x:80,y:0,w:80,h:95,lab:'RET'}]};
 V.accu={img:'p_accu.jpg',w:446,h:447,cap:'BRAKES / ACCU PRESS',items:[{id:'accug',type:'zone',x:120,y:60,w:206,h:120,lab:'ACCU'},{id:'brkg',type:'zone',x:60,y:180,w:326,h:200,lab:'BRAKES'}]};
 V.ice={img:'p_ice.jpg',w:675,h:131,cap:'ANTI ICE · PROBE/WINDOW HEAT',items:[{id:'probe',type:'pb',x:556,y:36,w:68,h:68,bot:'ON',botCol:'#4fc3ff'}]};
 V.aircond={img:'p_aircond.jpg',w:1125,h:281,cap:'AIR COND',items:[{id:'apub',type:'pb',x:533,y:194,w:66,h:62,bot:'ON',botCol:'#4fc3ff'},{id:'acpanel',type:'zone',x:20,y:10,w:1085,h:260}]};
 V.vent={img:'p_vent.jpg',w:664,h:177,cap:'VENTILATION',items:[{id:'ventp',type:'zone',x:40,y:40,w:580,h:130}]};
 V.elecchk={img:'p_elec.jpg',w:1127,h:257,cap:'ELEC',items:[{id:'elecp',type:'zone',x:60,y:6,w:1000,h:245}]};
 V.ecp={img:'p_ecp.jpg',w:674,h:243,cap:'ECP',items:[{id:'rcl',type:'zone',x:360,y:186,w:52,h:34,lab:'RCL'},{id:'ecpdoor',type:'zone',x:293,y:136,w:50,h:34,lab:'DOOR'},{id:'ecphyd',type:'zone',x:427,y:92,w:50,h:34,lab:'HYD'},{id:'ecpeng',type:'zone',x:160,y:92,w:50,h:34,lab:'ENG'}]};
 V.oxy={img:'p_dooroxy.jpg',w:661,h:599,cap:'SD — DOOR/OXY',vb:'40 40 590 540',items:[{id:'oxyp',type:'zone',x:425,y:70,w:150,h:46,lab:'CKPT OXY ≥ …'}]};
 return V;
})();
