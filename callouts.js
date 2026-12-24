/* NEOSIMBR — Callouts e checklists padrão Airbus (A320) com treino por voz (microfone).
   Texto próprio NEOSIMBR baseado no estudo do FCOM/SOP Airbus. Frases e limites podem variar conforme o operador. */
window.CALLOUT_NEO=(function(){
 let DEMO=false,L='pt',root=null,mode='T',tab=0,run=null,ckI=0,ckSel=0,quizI=0,quizA=null,useMic=true,role='PM',scnK='to';
 const x=o=>o==null?'':typeof o==='string'?o:(o[L]||o.pt);
 const S=(pt,en)=>({pt,en});
 const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const Y='#ffd21f';
 /* ---------- voz ---------- */
 const say=(s,cb)=>{let d=false;const f=()=>{if(d)return;d=true;cb&&cb()};setTimeout(f,900+75*String(s).length);try{const sy=window.speechSynthesis;if(!sy){f();return}sy.cancel();const u=new SpeechSynthesisUtterance(s);u.lang='en-US';u.rate=1.02;u.onend=f;u.onerror=f;sy.speak(u)}catch(e){f()}};
 const sayPT=s=>{try{const sy=window.speechSynthesis;sy.cancel();const u=new SpeechSynthesisUtterance(s);u.lang=L==='en'?'en-US':'pt-BR';sy.speak(u)}catch(e){}};
 const hush=()=>{try{window.speechSynthesis&&speechSynthesis.cancel()}catch(e){}};
 const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 let rec=null;
 const stopRec=()=>{if(rec){try{rec.onend=null;rec.onresult=null;rec.abort()}catch(e){}rec=null}};
 /* normalização: números em palavras para comparar */
 const NUM={'0':'zero','1':'one','2':'two','3':'three','4':'four','5':'five','70':'seventy','80':'eighty','100':'one hundred','1000':'one thousand','54':'fifty four','10':'ten'};
 const norm=t=>{let s=String(t).toLowerCase().replace(/[\/\-_.,!?]/g,' ').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
  s=s.replace(/\bv ?1\b|\bvee one\b|\bv one\b|\bwe one\b|\bb one\b|\bv want\b/g,'vone');
  s=s.split(' ').map(w=>NUM[w]||w).join(' ');s=s.replace(/\bhundreds?\b/g,'hundred').replace(/stabilized/g,'stabilised').replace(/\bgo around\b|\bgoaround\b/g,'go around').replace(/\btake off\b|\btakeoff\b/g,'takeoff').replace(/\bflap\b/g,'flaps');return ' '+s+' '};
 const match=(heard,acc)=>{const h=norm(heard);return acc.some(alt=>alt.every(k=>h.includes(norm(k).trim())))};
 /* ---------- dados ---------- */
 const CK=[
  ['COCKPIT PREP',[['GEAR PINS & COVERS','REMOVED',[['removed']]],['FUEL QUANTITY','___ KG',null],['SEAT BELTS','ON',[['on']]],['ADIRS','NAV',[['nav']]],['BARO REF','___ (BOTH)',null]]],
  ['BEFORE START',[['PARKING BRAKE','___',null],['T.O SPEEDS & THRUST','___ (BOTH)',null],['WINDOWS / DOORS','CLOSED (BOTH)',[['closed']]],['BEACON','ON',[['on']]]]],
  ['AFTER START',[['ANTI ICE','___',null],['ECAM STATUS','CHECKED',[['checked']]],['PITCH TRIM','___',null],['RUDDER TRIM','NEUTRAL',[['neutral']]]]],
  ['TAXI',[['FLIGHT CONTROLS','CHECKED (BOTH)',[['checked']]],['FLAP SETTING','CONF ___ (BOTH)',null],['RADAR & PRED W/S','ON & AUTO',[['on','auto']]],['ENG MODE SEL','___',null],['ECAM MEMO','T.O NO BLUE',[['no blue']]],['— LINE-UP —','',0],['TCAS','TA OR TA/RA',[['ta']]],['PACK 1 & 2','___',null]]],
  ['AFTER T.O / CLIMB',[['LDG GEAR','UP',[['up']]],['FLAPS','RETRACTED',[['retracted']]],['PACKS','ON',[['on']]],['— AT TRANSITION —','',0],['BARO REF','___ (BOTH)',null]]],
  ['APPROACH',[['BRIEFING','CONFIRMED',[['confirmed']]],['ECAM STATUS','CHECKED',[['checked']]],['SEAT BELTS','ON',[['on']]],['BARO REF','___ (BOTH)',null],['MINIMUM','___',null],['AUTO BRAKE','___',null],['ENG MODE SEL','___',null]]],
  ['LANDING',[['CABIN CREW','ADVISED',[['advised']]],['A/THR','SPEED / OFF',[['speed'],['off']]],['AUTO BRAKE','___',null],['ECAM MEMO','LDG NO BLUE',[['no blue']]]]],
  ['AFTER LANDING',[['RADAR & PRED W/S','OFF',[['off']]]]],
  ['PARKING',[['APU BLEED','ON',[['on']]],['ENGINES','OFF',[['off']]],['SEAT BELTS','OFF',[['off']]],['EXT LT','___',null],['FUEL PUMPS','OFF',[['off']]],['PARK BRK & CHOCKS','___',null]]],
  ['SECURING THE AIRCRAFT',[['OXYGEN','OFF',[['off']]],['EMER EXIT LT','OFF',[['off']]],['EFBs','OFF',[['off']]],['BATTERIES','OFF',[['off']]]]]];
 /* tabelas de estudo: [momento PT, momento EN, PF, PM] */
 const TB=[
  [S('Partida e táxi','Start and taxi'),[[S('Partida','Start'),'STARTING ENGINE 2 (then ENGINE 1)',S('monitora N2, EGT, FF','monitors N2, EGT, FF')],[S('Fim do pushback (CMT → solo)','End of pushback (CPT → ground)'),'CLEAR TO DISCONNECT',''],[S('Checklists','Checklists'),'BEFORE START / AFTER START / TAXI CHECKLIST',S('lê o checklist','reads the checklist')],[S('Comandos de voo (página F/CTL)','Flight controls (F/CTL page)'),S('move stick e leme','moves stick and rudder'),'FULL UP, FULL DOWN, NEUTRAL · FULL LEFT, FULL RIGHT, NEUTRAL']]],
  [S('Decolagem','Takeoff'),[[S('Manetes ~50 % N1 → FLEX/TOGA','Levers ~50% N1 → FLEX/TOGA'),'TAKE OFF',''],[S('Leitura do FMA','FMA reading'),'MAN FLEX 54, SRS, RWY, A/THR BLUE','CHECKED'],[S('Antes de 80 kt','Before 80 kt'),'','THRUST SET (FLEX SET / TOGA SET)'],['100 kt','CHECKED','ONE HUNDRED KNOTS'],['V1',S('mão sai das manetes','hand off thrust levers'),'V1 ('+'auto'+')'],['VR',S('rotação ~3°/s','rotation ~3°/s'),'ROTATE'],[S('Razão positiva','Positive climb'),'GEAR UP','POSITIVE CLIMB … GEAR UP'],[S('Depois do trem','After gear'),'',S('desarma ground spoilers','disarms ground spoilers')],[S('AP acima de 100 ft','AP above 100 ft'),'AP 1 ON','CHECKED'],[S('Redução de tração (LVR CLB pisca)','Thrust reduction (LVR CLB flashes)'),'CLIMB · THR CLB, CLB, NAV','CHECKED'],[S('Velocidade F','F speed'),'FLAPS 1','SPEED CHECKED, FLAPS 1'],[S('Velocidade S','S speed'),'FLAPS 0','SPEED CHECKED, FLAPS 0'],['Flaps 0','AFTER TAKE OFF CHECKLIST',S('lê o checklist','reads the checklist')],[S('Altitude de transição','Transition altitude'),'STANDARD SET','STANDARD SET, PASSING FL___, CROSSCHECKED'],[S('1000 ft antes do nível','1000 ft before level'),'','ONE THOUSAND TO GO']]],
  [S('Aproximação ILS e pouso','ILS approach and landing'),[[S('Ativar aproximação','Activate approach'),'ACTIVATE APPROACH PHASE','CHECKED'],[S('APPR armado','APPR armed'),'APPR · LOC BLUE, G/S BLUE','CHECKED'],[S('Capturas','Captures'),'LOC STAR … LOC · G/S STAR … G/S','CHECKED'],['Flaps','FLAPS 1 … FLAPS 2','SPEED CHECKED, FLAPS 1 / 2'],[S('Trem','Gear'),'GEAR DOWN','GEAR DOWN · SPOILERS ARMED'],['Flaps','FLAPS 3 … FLAPS FULL','SPEED CHECKED, FLAPS 3 / FULL'],['Checklist','LANDING CHECKLIST',S('lê (LDG NO BLUE)','reads (LDG NO BLUE)')],['1000 ft','STABILISED','ONE THOUSAND'],['~350 ft','LAND GREEN','CHECKED'],[S('100 ft acima do mínimo','100 ft above minimum'),'','ONE HUNDRED ABOVE (auto)'],[S('Mínimo','Minimum'),'LANDING / CONTINUE · ou GO AROUND, FLAPS','MINIMUM (auto)'],[S('Arredondamento','Flare'),S('"RETARD" automático em 20 ft','auto "RETARD" at 20 ft'),''],[S('Toque','Touchdown'),'','SPOILERS · REVERSE GREEN · DECEL'],['70 kt',S('reversores em idle','reversers idle'),'SEVENTY KNOTS']]],
  [S('Arremetida','Go-around'),[[S('Decisão','Decision'),'GO AROUND, FLAPS',S('recolhe um estágio de flap','retracts flaps one step')],['FMA','MAN TOGA, SRS, GA TRK, A/THR BLUE','CHECKED'],[S('Razão positiva','Positive climb'),'GEAR UP','POSITIVE CLIMB … GEAR UP'],[S('Depois','Then'),S('igual à decolagem (CL, flaps no F e no S)','as takeoff (CL, flaps at F and S)'),'']]],
  [S('Desvios (PM)','Deviations (PM)'),[[S('Velocidade < Vapp −5 ou > +10 kt','Speed < Vapp −5 or > +10 kt'),'','SPEED'],[S('Razão > 1000 ft/min (final)','Sink rate > 1000 ft/min (final)'),'','SINK RATE'],[S('Inclinação > 7° (final)','Bank > 7° (final)'),'','BANK'],[S('Arfagem fora dos limites','Pitch out of limits'),'','PITCH'],['LOC > ¼ dot / G/S > 1 dot','','LOC / GLIDE SLOPE'],[S('Curso > ½ dot VOR ou 5° NDB','Course > ½ dot VOR or 5° NDB'),'','COURSE'],[S('Desvio vertical (não precisão)','Vertical deviation (non-precision)'),'','x DOT HIGH / LOW']]]];
 /* cenários de voz: linha do tempo. who: PF, PM ou AUTO. acc: alternativas de palavras-chave */
 const P=(o)=>o;
 const SCN={
  to:{name:S('Decolagem SBGR 10L (CONF 2, FLEX 54)','Takeoff SBGR 10L (CONF 2, FLEX 54)'),elev:2460,v1:142,F:163,S:212,st:{ias:0,alt:2460,vs:0,pitch:0,hdg:95,fma:['','','','',''],arm:['','','','',''],athr:'',gear:'DN',flaps:'2',ap:'',tgt:149},ev:[
   {who:'PF',say:'Take off',acc:[['takeoff']],st:{ias:6}},
   {who:'PF',say:'MAN FLEX 54, SRS, RWY, A/THR blue',acc:[['flex','srs'],['flex','runway'],['toga','srs']],st:{ias:24,fma:['MAN\nFLX 54','SRS','RWY','',''],arm:['','CLB','NAV','',''],athr:'blue'}},
   {who:'PM',say:'Checked',acc:[['checked']]},
   {who:'PM',say:'Thrust set',acc:[['set']],st:{ias:65}},
   {who:'PM',say:'One hundred knots',acc:[['hundred']],st:{ias:100}},
   {who:'PF',say:'Checked',acc:[['checked']]},
   {who:'PM',say:'V1',acc:[['vone'],['v1']],st:{ias:142}},
   {who:'PM',say:'Rotate',acc:[['rotate']],st:{ias:145,pitch:6}},
   {who:'PM',say:'Positive climb',acc:[['positive']],st:{ias:152,alt:2560,vs:1800,pitch:15}},
   {who:'PF',say:'Gear up',acc:[['gear','up']]},
   {who:'PM',say:'Gear up',acc:[['gear','up']],st:{gear:'UP',alt:2700}},
   {who:'PF',say:'AP one on',acc:[['ap','one'],['autopilot'],['ap one']],st:{alt:2900,ap:'AP1'}},
   {who:'PM',say:'Checked',acc:[['checked']]},
   {who:'PF',say:'Climb. THR CLB, CLB, NAV',acc:[['climb']],st:{alt:3960,ias:158,pitch:12,fma:['THR CLB','CLB','NAV','',''],arm:['','','','',''],athr:'white',tgt:250}},
   {who:'PM',say:'Checked',acc:[['checked']]},
   {who:'PF',say:'Flaps one',acc:[['flaps','one']],st:{ias:163,alt:4300,pitch:10}},
   {who:'PM',say:'Speed checked, flaps one',acc:[['flaps','one']],st:{flaps:'1+F'}},
   {who:'PF',say:'Flaps zero',acc:[['flaps','zero']],st:{ias:212,alt:4800}},
   {who:'PM',say:'Speed checked, flaps zero',acc:[['flaps','zero']],st:{flaps:'0'}},
   {who:'PF',say:'After take off checklist',acc:[['checklist']],st:{ias:250,alt:5200,pitch:8}}]},
  ils:{name:S('Aproximação ILS e pouso SBGL 15','ILS approach and landing SBGL 15'),elev:0,F:150,S:190,st:{ias:220,alt:4000,vs:0,pitch:2,hdg:150,fma:['SPEED','ALT','HDG','CAT 1\nDA 200',''],arm:['','','','',''],athr:'white',gear:'UP',flaps:'0',ap:'AP1',tgt:220},ev:[
   {who:'PF',say:'Activate approach phase',acc:[['approach']],st:{tgt:205}},
   {who:'PM',say:'Checked',acc:[['checked']],st:{ias:205}},
   {who:'PF',say:'Flaps one',acc:[['flaps','one']],st:{ias:200}},
   {who:'PM',say:'Speed checked, flaps one',acc:[['flaps','one']],st:{flaps:'1',tgt:190}},
   {who:'PF',say:'APPR. LOC blue, G/S blue',acc:[['loc'],['glide'],['approach']],st:{ias:192,arm:['','G/S','LOC','','']}},
   {who:'PM',say:'Checked',acc:[['checked']]},
   {who:'PF',say:'LOC star',acc:[['loc']],st:{fma:['SPEED','ALT','LOC*','CAT 1\nDA 200',''],arm:['','G/S','','','']}},
   {who:'PM',say:'Checked',acc:[['checked']]},
   {who:'PF',say:'Flaps two',acc:[['flaps','two'],['flaps','to']],st:{ias:185,fma:['SPEED','ALT','LOC','CAT 1\nDA 200','']}},
   {who:'PM',say:'Speed checked, flaps two',acc:[['flaps','two'],['flaps','to']],st:{flaps:'2',tgt:150}},
   {who:'PF',say:'G/S star',acc:[['glide'],['g s'],['gs'],['star']],st:{ias:165,fma:['SPEED','G/S*','LOC','CAT 1\nDA 200',''],arm:['','','','',''],vs:-500,alt:3500,pitch:1}},
   {who:'PM',say:'Checked',acc:[['checked']]},
   {who:'PF',say:'Gear down',acc:[['gear','down']]},
   {who:'PM',say:'Gear down. Spoilers armed',acc:[['gear','down'],['spoilers']],st:{gear:'DN',fma:['SPEED','G/S','LOC','CAT 1\nDA 200',''],vs:-750,alt:3000,ias:155}},
   {who:'PF',say:'Flaps three',acc:[['flaps','three']],st:{ias:152}},
   {who:'PM',say:'Speed checked, flaps three',acc:[['flaps','three']],st:{flaps:'3',ias:148}},
   {who:'PF',say:'Flaps full',acc:[['flaps','full']],st:{ias:145}},
   {who:'PM',say:'Speed checked, flaps full',acc:[['flaps','full']],st:{flaps:'FULL',tgt:131,ias:131,pitch:2}},
   {who:'PF',say:'Landing checklist',acc:[['checklist']],st:{alt:1600}},
   {who:'PM',say:'One thousand',acc:[['thousand']],st:{alt:1000}},
   {who:'PF',say:'Stabilised',acc:[['stabilised'],['stable'],['continue']]},
   {who:'PF',say:'LAND green',acc:[['land']],st:{alt:370,fma:['SPEED','LAND','','CAT 1\nDA 200','']}},
   {who:'PM',say:'Checked',acc:[['checked']]},
   {who:'AUTO',say:'One hundred above',st:{alt:300}},
   {who:'AUTO',say:'Minimum',st:{alt:200}},
   {who:'PF',say:'Landing',acc:[['landing']]},
   {who:'AUTO',say:'Fifty. Forty. Thirty. Twenty. Retard. Retard.',st:{alt:20,vs:-200,pitch:4,ias:128}},
   {who:'PM',say:'Spoilers',acc:[['spoilers']],st:{alt:0,vs:0,ias:118,pitch:0}},
   {who:'PM',say:'Reverse green',acc:[['reverse']]},
   {who:'PM',say:'Decel',acc:[['decel'],['the cell'],['deesel']],st:{ias:100}},
   {who:'PM',say:'Seventy knots',acc:[['seventy']],st:{ias:70}}]},
  ga:{name:S('Arremetida no mínimo','Go-around at minimum'),elev:0,F:150,S:190,st:{ias:131,alt:230,vs:-700,pitch:2,hdg:150,fma:['SPEED','G/S','LOC','CAT 1\nDA 200',''],arm:['','','','',''],athr:'white',gear:'DN',flaps:'FULL',ap:'AP1',tgt:131},ev:[
   {who:'AUTO',say:'Minimum',st:{alt:200}},
   {who:'PF',say:'Go around, flaps',acc:[['go around']],st:{fma:['MAN\nTOGA','SRS','GA TRK','',''],arm:['','CLB','NAV','',''],athr:'blue',pitch:15,vs:600,flaps:'3',alt:230,tgt:140,ias:140}},
   {who:'PM',say:'Checked',acc:[['checked']]},
   {who:'PM',say:'Positive climb',acc:[['positive']],st:{vs:1500,alt:400}},
   {who:'PF',say:'Gear up',acc:[['gear','up']]},
   {who:'PM',say:'Gear up',acc:[['gear','up']],st:{gear:'UP',alt:700}},
   {who:'PF',say:'Climb. THR CLB, CLB, NAV',acc:[['climb']],st:{alt:1500,ias:146,pitch:12,fma:['THR CLB','CLB','NAV','',''],arm:['','','','',''],athr:'white',tgt:250}},
   {who:'PM',say:'Checked',acc:[['checked']]},
   {who:'PF',say:'Flaps one',acc:[['flaps','one']],st:{ias:150,alt:1800}},
   {who:'PM',say:'Speed checked, flaps one',acc:[['flaps','one']],st:{flaps:'1+F'}},
   {who:'PF',say:'Flaps zero',acc:[['flaps','zero']],st:{ias:190,alt:2300}},
   {who:'PM',say:'Speed checked, flaps zero',acc:[['flaps','zero']],st:{flaps:'0',ias:210,alt:2600}}]}};
 const QZ=[
  ['Quem anuncia o FMA "MAN FLEX, SRS, RWY, A/THR BLUE"?','Who announces the FMA "MAN FLEX, SRS, RWY, A/THR BLUE"?',['O PF','PF'],['O PM','PM'],['O comandante sempre','Always the captain'],'Mudanças do FMA: o PF anuncia, o PM confere.','FMA changes: PF announces, PM checks.'],
  ['Qual o callout do PM antes de 80 kt?','PM callout before 80 kt?',['THRUST SET','THRUST SET'],['CHECKED','CHECKED'],['TAKE OFF','TAKE OFF'],'O PM confere a potência e anuncia THRUST SET (FLEX/TOGA SET).','PM checks thrust and announces THRUST SET.'],
  ['Depois de "POSITIVE CLIMB", o PF ordena:','After "POSITIVE CLIMB", the PF orders:',['GEAR UP','GEAR UP'],['FLAPS 1','FLAPS 1'],['AP ON','AP ON'],'O PM recolhe e confirma "GEAR UP".','PM retracts and confirms "GEAR UP".'],
  ['O que o PM diz antes de mover a alavanca dos flaps?','What does the PM say before moving the flap lever?',['SPEED CHECKED','SPEED CHECKED'],['CHECKED','CHECKED'],['FLAPS NOW','FLAPS NOW'],'Confere F (para flaps 1) ou S (para flaps 0).','Checks F (flaps 1) or S (flaps 0).'],
  ['RWY no FMA na decolagem indica:','RWY in the takeoff FMA means:',['Guiagem lateral pelo localizer da pista','Lateral guidance by runway localizer'],['Pista seca','Dry runway'],['Pista livre','Runway clear'],'Aparece se o LOC da pista estiver sintonizado.','Appears if the runway LOC is tuned.'],
  ['No mínimo, sem referências visuais:','At minimum without visual references:',['GO AROUND, FLAPS','GO AROUND, FLAPS'],['CONTINUE','CONTINUE'],['LANDING','LANDING'],'Manetes em TOGA, PM recolhe um estágio.','Levers TOGA, PM retracts one step.'],
  ['Inclinação maior que 7° na final: callout do PM?','Bank above 7° on final: PM callout?',['BANK','BANK'],['PITCH','PITCH'],['SPEED','SPEED'],'Limite típico da final.','Typical final limit.'],
  ['Razão de descida acima de 1000 ft/min na final:','Sink rate above 1000 ft/min on final:',['SINK RATE','SINK RATE'],['SPEED','SPEED'],['GLIDE SLOPE','GLIDE SLOPE'],'Callout de desvio do PM.','PM deviation callout.'],
  ['No toque, se os spoilers não abrirem:','At touchdown, if spoilers do not extend:',['NO SPOILERS','NO SPOILERS'],['SPOILERS','SPOILERS'],['DECEL','DECEL'],'O PM anuncia a ausência.','PM announces the absence.'],
  ['Resposta do checklist TAXI para "ECAM MEMO":','TAXI checklist answer for "ECAM MEMO":',['T.O NO BLUE','T.O NO BLUE'],['CHECKED','CHECKED'],['LDG NO BLUE','LDG NO BLUE'],'Nenhuma linha azul no T.O MEMO.','No blue line in T.O MEMO.'],
  ['Item do checklist LANDING:','LANDING checklist item:',['ECAM MEMO — LDG NO BLUE','ECAM MEMO — LDG NO BLUE'],['BEACON — ON','BEACON — ON'],['ADIRS — NAV','ADIRS — NAV'],'LDG GEAR DN, SIGNS ON, CABIN READY, SPLRS ARM, FLAPS.','LDG GEAR DN, SIGNS ON, CABIN READY, SPLRS ARM, FLAPS.'],
  ['Na redução de tração (LVR CLB piscando), o PF:','At thrust reduction (LVR CLB flashing), the PF:',['Manetes em CL e anuncia o FMA','Levers to CL and announces FMA'],['Recolhe os flaps','Retracts flaps'],['Desliga o A/THR','Disconnects A/THR'],'FMA: THR CLB, CLB, NAV.','FMA: THR CLB, CLB, NAV.']];
 /* ---------- PFD do treino (estilo A320) ---------- */
 const VFE={'0':999,'1':230,'1+F':215,'2':200,'3':185,'FULL':177};
 const FPOS={'0':[0,0],'1':[1,0],'1+F':[1,1],'2':[2,2],'3':[2,3],'FULL':[3,4]};
 const GR='#2bff6a',CY='#22c8ec',MG='#ff3df0',TP='#3b4149';
 /* zona antiga [id,x,y,w,h] (espaço 640x560) -> mesma zona no PFD novo, já no formato que as aulas dividem por 6.4 e 5.6 */
 const ZN=z=>{const [id,x,y,w,h]=z,kk=id.replace(/^.*-/,''),H=1000+120*1000/640,K=1000/640;let r=window.NEOPFD.ZONAS[kk];if(!r){if(kk==='flap'||kk==='lg')r=[x*K,1000+(y-440)*K,w*K,h*K];else r=[x*K,y*K,w*K,h*K]}return [id,r[0]/1000*640,r[1]/H*560,r[2]/1000*640,r[3]/H*560]};
 const dispFrom=s=>({ias:s.ias,alt:s.alt,pitch:s.pitch||0,vs:s.vs||0});
 function pfd(s,d,tr,sc,ft){const now=Date.now(),elev=sc.elev||0,fm=s.fma||[],ar=s.arm||[];
  /* PFD NEOSIMBR (mesmo desenho do PFD do simulador JetTrainer — pfdneo.js) */
  const ra=d.alt-elev,vfe=VFE[s.flaps]||999;
  const lvr=/^(MAN|LVR)/.test(fm[0]||'');
  const e={ias:d.ias,alt:d.alt,pitch:d.pitch||0,bank:s.bank||0,vs:d.vs||0,hdg:s.hdg||0,trk:s.trk,tend:tr||0,
   fma:[fm[0]||'',fm[1]||'',fm[2]||'',fm[3]||'',[s.ap||'','1 FD 2',s.athr?'A/THR':''].join('\n')],
   fmaCor:[lvr?['#fff','#fff','#fff']:null,null,null,null,['#fff','#fff',s.athr==='blue'?'#00e6ff':'#fff']],
   arm:[ar[0]||'',ar[1]||'',ar[2]||'',ar[3]||'',''],
   caixa:[0,1,2,3].map(i=>!!(ft&&ft[i]&&now-ft[i]<10000&&fm[i])).concat([false]),
   fd:!!(fm[1]&&s.fpv==null),fpv:s.fpv,drift:s.drift,
   ra:ra<2500?ra:null,raAmbar:ra<=200&&s.gear==='DN'&&sc.elev===0,
   solo:elev>-9000?elev:null,
   vmax:vfe<999?vfe:350,vls:s.vls,vap:s.vap,vmx:s.vmx,
   v1:(sc.v1&&ra<10&&d.ias<sc.v1+1)?sc.v1:null,gdot:s.gdot,vAlvo:s.tgt,vGer:!s.tgtSel,
   mach:s.mach,baro:s.baro,altAlvo:s.altT,vdev:s.npa?null:s.vdev,hdgSel:s.hdgSel,betaAlvo:s.beta?({off1:-3,off2:3,on:0}[s.beta]||0):null};
  const fsx=(s.flaps==='1'||s.flaps==='1+F')?['S',sc.S]:(s.flaps==='2'||s.flaps==='3')?['F',sc.F]:null;
  if(fsx&&ra>20&&fsx[1])e.vfs=fsx;
  if(s.ls){if(s.npa)e.npa={vdev:s.vdev2,ldev:s.ldev};e.ls={gs:s.npa?null:s.gsd,loc:s.npa?null:s.locd,ident:s.ident,dme:s.dme,crs:s.crs,freq:s.freq}}
  let st='';
  /* faixa ECAM: flaps e trem */
  const [sp,fp2]=FPOS[s.flaps]||[0,0],rx=300,ry=484;
  st+=`<line x1="0" x2="640" y1="440" y2="440" stroke="#333"/><text x="${rx}" y="462" fill="#fff" font-size="15" text-anchor="middle">FLAP</text><text x="${rx-118}" y="500" fill="#fff" font-size="15">S</text><text x="${rx+122}" y="500" fill="#fff" font-size="15">F</text>`;
  const spt=i=>[rx-34-i*24,ry+6+i*9],fpt=i=>[rx+34+i*20,ry+6+i*8];
  for(let i=1;i<4;i++){const p=spt(i);st+=`<circle cx="${p[0]}" cy="${p[1]}" r="3" fill="${CY}"/>`}for(let i=1;i<5;i++){const p=fpt(i);st+=`<circle cx="${p[0]}" cy="${p[1]}" r="3" fill="${CY}"/>`}
  st+=`<path d="M${rx-30} ${ry} h60 l-8 10 h-44 z" fill="#ddd"/>`;
  const a=spt(sp),b=fpt(fp2);st+=`<line x1="${rx-30}" y1="${ry+4}" x2="${sp?a[0]:rx-42}" y2="${sp?a[1]:ry+4}" stroke="${GR}" stroke-width="7"/><line x1="${rx+30}" y1="${ry+4}" x2="${fp2?b[0]:rx+42}" y2="${fp2?b[1]:ry+4}" stroke="${GR}" stroke-width="7"/>`;
  if(s.flaps!=='0')st+=`<text x="${rx}" y="540" fill="${GR}" font-size="24" text-anchor="middle">${s.flaps}</text>`;
  st+=`<text x="560" y="462" fill="#fff" font-size="15" text-anchor="middle">L/G</text>`;
  [520,560,600].forEach(x=>{st+=s.gear==='DN'?`<path d="M${x-13} ${484} h26 l-13 22 z" fill="${GR}"/>`:`<path d="M${x-13} ${484} h26 l-13 22 z" fill="none" stroke="#555" stroke-width="2"/>`});
  st+=`<text x="560" y="535" fill="${s.gear==='DN'?GR:'#fff'}" font-size="17" text-anchor="middle">${s.gear==='DN'?'DOWN':'UP'}</text>`;
  st+=`<text x="70" y="470" fill="#9fb0c9" font-size="14" text-anchor="middle">IAS</text><text x="70" y="500" fill="#fff" font-size="22" text-anchor="middle">${Math.round(d.ias)}</text><text x="70" y="520" fill="#9fb0c9" font-size="12" text-anchor="middle">kt</text>`;
  const k=1000/640;
  return `<svg viewBox="0 0 1000 ${1000+120*k}" style="width:100%;display:block;background:#000;border-radius:12px" font-family="'B612',Arial,sans-serif">${window.NEOPFD.svg(e,{semSvg:1})}<g transform="translate(0 1000) scale(${k}) translate(0 -440)" font-family="'Courier New',monospace" font-weight="700">${st}</g></svg>`}
 /* ---------- render ---------- */
 const T={tb:['Tabelas de callouts','Callout tables'],ck:['Checklist normal','Normal checklist'],vz:['Treino com microfone','Microphone practice'],qz:['Quiz','Quiz'],gl:['Glossário','Glossary'],
  note:['Callouts e checklist padrão Airbus estudados pela NEOSIMBR. As frases e limites podem variar conforme o operador: vale o SOP da sua empresa/escola.','Airbus standard callouts and checklist studied by NEOSIMBR. Wording and limits may vary by operator: your company/school SOP applies.']};
 const t=k=>T[k][L==='en'?1:0];
 function render(){if(!root)return;const b=(k,l)=>`<button data-cm="${k}" class="${mode===k?'on':''}">${l}</button>`;
  let h=DEMO?`<div class="seg" style="margin-bottom:10px;flex-wrap:wrap">${b('V',t('vz'))}<button data-lock="1" style="opacity:.55">🔒 ${t('tb')} · ${t('ck')} · ${t('qz')}</button></div>`:`<div class="seg" style="margin-bottom:10px;flex-wrap:wrap">${b('T',t('tb'))}${b('C',t('ck'))}${b('V',t('vz'))}${b('Q',t('qz'))}${b('G',t('gl'))}</div>`;
  if(mode==='T'){h+=`<div class="seg" style="margin-bottom:8px;flex-wrap:wrap">${TB.map((g,i)=>`<button data-tb="${i}" class="${tab===i?'on':''}">${x(g[0])}</button>`).join('')}</div><table class="tbl"><thead><tr><th>${L==='en'?'When':'Momento'}</th><th>PF</th><th>PM</th></tr></thead><tbody>${TB[tab][1].map(r=>`<tr><td>${x(r[0])}</td><td>${cell(r[1])}</td><td>${cell(r[2])}</td></tr>`).join('')}</tbody></table><p class="note">🔊 ${L==='en'?'Tap a callout to hear it.':'Toque num callout para ouvir.'} ${L==='en'?'Rule: every FMA change is announced by the PF and checked by the PM.':'Regra: toda mudança do FMA é anunciada pelo PF e conferida pelo PM.'}</p>`}
  else if(mode==='C'){const g=CK[ckSel];h+=`<div class="seg" style="margin-bottom:8px;flex-wrap:wrap">${CK.map((c,i)=>`<button data-ck="${i}" class="${ckSel===i?'on':''}">${c[0]}</button>`).join('')}</div>
   <div class="ndoc" style="max-width:640px"><h4>${g[0]}</h4>${g[1].map((it,i)=>it[2]===0?`<div style="text-align:center;color:#666;padding:4px">${it[0]}</div>`:`<div style="display:flex;justify-content:space-between;gap:10px;padding:5px 4px;border-bottom:1px dotted #bbb;${i===ckI?'background:#ffd21f66;outline:2px solid #ffd21f':''}"><span>${it[0]}</span><b>${i<ckI?it[1]:'· · · · ·'}</b></div>`).join('')}</div>
   <div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap"><button class="pri" data-ckgo="1">${ckI>=g[1].length?(L==='en'?'Again':'Refazer'):(L==='en'?'▶ PM reads — you answer':'▶ O PM lê — você responde')}</button><button data-ckshow="1">${L==='en'?'Show answer':'Mostrar resposta'}</button>${micTog()}</div><p id="cm-msg" class="note"></p>`}
  else if(mode==='V'){const sc=SCN[scnK];h+=`<div class="row" style="gap:8px;flex-wrap:wrap;margin-bottom:8px;justify-content:center">${Object.entries(SCN).filter(([k])=>!DEMO||k==='to').map(([k,v])=>`<button data-scn="${k}" class="${scnK===k?'on':''}">${x(v.name)}</button>`).join('')}${DEMO?Object.entries(SCN).filter(([k])=>k!=='to').map(([k,v])=>`<button data-lock="1" style="opacity:.55">🔒 ${x(v.name)}</button>`).join(''):''}</div>
   <div class="row" style="gap:8px;flex-wrap:wrap;align-items:center;justify-content:center"><span>${L==='en'?'Your role:':'Seu papel:'}</span><button data-role="PF" class="${role==='PF'?'on':''}">PF</button><button data-role="PM" class="${role==='PM'?'on':''}">PM</button>${micTog()}<button class="pri" data-vgo="1">${run&&run.on?(L==='en'?'■ Stop':'■ Parar'):(L==='en'?'▶ Start':'▶ Começar')}</button></div>
   ${!SR?`<p class="note" style="color:#ffb547;text-align:center">${L==='en'?'This browser has no speech recognition: use Chrome or Edge on a computer, or practise with the answer buttons.':'Este navegador não reconhece voz: use Chrome ou Edge no computador, ou pratique com os botões de resposta.'}</p>`:''}
   <div style="max-width:720px;margin:10px auto 0"><div id="cm-turn" class="card" style="padding:10px 14px;min-height:78px;margin-bottom:8px;text-align:center">${run?'':`<span class="note">${L==='en'?'Press Start. The other pilot and the automatic callouts are spoken; when it is your turn, say your callout.':'Aperte Começar. O outro piloto e os callouts automáticos são falados; na sua vez, fale o seu callout.'}</span>`}</div><div id="cm-pfd">${pfdNow()}</div><details id="cm-det" style="margin-top:8px"><summary>${L==='en'?'Log':'Registro'}</summary><div id="cm-log" style="max-height:260px;overflow:auto;font-size:14px"></div></details></div>`}
  else if(mode==='Q'){const q=QZ[quizI],ord=[0,1,2];h+=`<p><b>Quiz ${quizI+1}/${QZ.length}</b></p><p style="font-size:18px">${x(S(q[0],q[1]))}</p><div style="display:grid;gap:8px">${ord.map(i=>{const o=q[2+i];return `<button data-qa="${i}" style="text-align:left;${quizA!=null&&i===0?'outline:3px solid #7CFC9A':''}${quizA===i&&i!==0?';outline:3px solid #ff6b6b':''}">${esc(L==='en'?o[1]:o[0])}</button>`}).join('')}</div><p class="note">${quizA==null?'':(quizA===0?'<span class="ok">✔</span> ':'<span class="bad">✘</span> ')+(L==='en'?q[6]:q[5])}</p><div class="row" style="justify-content:space-between"><button data-qn="-1" ${quizI===0?'disabled':''}>‹</button><button class="pri" data-qn="1" ${quizI===QZ.length-1?'disabled':''}>›</button></div>`}
  else{h+=`<table class="tbl"><tbody>${[['PF','Piloto que voa','Pilot flying'],['PM','Piloto que monitora','Pilot monitoring'],['FMA','Anunciador de modos de voo','Flight mode annunciator'],['SRS','Sistema de referência de velocidade (subida inicial)','Speed reference system'],['RWY','Guiagem lateral pelo localizer na decolagem','Runway (LOC) lateral guidance'],['A/THR BLUE','Autothrust armado','Autothrust armed'],['THRUST SET','Potência de decolagem estabelecida','Takeoff thrust set'],['V1','Velocidade de decisão','Decision speed'],['VR','Velocidade de rotação','Rotation speed'],['F / S speed','Velocidades mínimas para recolher flaps 1 / 0','Minimum speeds to retract to flaps 1 / 0'],['LVR CLB','Leve as manetes para CL','Move levers to CL'],['GA TRK','Modo lateral da arremetida','Go-around track mode'],['STABILISED','Aproximação estabilizada','Stabilised approach'],['RETARD','Reduza as manetes para idle','Retard thrust levers'],['DECEL','Desaceleração do freio automático confirmada','Autobrake deceleration confirmed']].map(g=>`<tr><td><b>${g[0]}</b></td><td>${g[1]}</td><td>${g[2]}</td></tr>`).join('')}</tbody></table>`}
  h+=`<p class="note" style="margin-top:14px">${t('note')}</p>`;
  if(DEMO)h+=demoCTA();
  root.innerHTML=h;if(mode==='V'&&run)drawRun()}
 const cell=v=>{const s=x(v);if(!s)return '—';const spk=/^[A-Z0-9 ,.\/'…()·*+\-]+$/.test(s.replace(/[À-ſ]/g,'é'))&&s.length<70;return spk?`<span data-sp="${esc(s)}" style="cursor:pointer;font-weight:700;color:#ffd21f">🔊 ${esc(s)}</span>`:esc(s)};
 const micTog=()=>SR?`<label class="row" style="gap:6px;font-size:14px"><input type="checkbox" id="cm-mic" ${useMic?'checked':''} style="width:18px;min-height:18px"> 🎤 ${L==='en'?'Microphone':'Microfone'}</label>`:'';
 /* ---------- escuta ---------- */
 function listen(acc,ok,fail,timeout,choices){const box=root.querySelector('#cm-turn')||root.querySelector('#cm-msg');let done=false,heard='';const fin=(good)=>{if(done)return;done=true;clearTimeout(tm);stopRec();good?ok(heard):fail(heard)};
  const tm=setTimeout(()=>fin(false),timeout||7000);
  if(useMic&&SR){try{rec=new SR();rec.lang='en-US';rec.interimResults=true;rec.maxAlternatives=3;rec.continuous=true;rec.onresult=e=>{for(let i=e.resultIndex;i<e.results.length;i++){for(let a=0;a<e.results[i].length;a++){heard=e.results[i][a].transcript;const hb=root.querySelector('#cm-heard');if(hb)hb.textContent='“'+heard+'”';if(!acc||match(heard,acc)){fin(true);return}}}};rec.onend=()=>{if(!done&&rec){try{rec.start()}catch(e){}}};rec.onerror=ev=>{if(ev.error==='not-allowed'){useMic=false;const hb=root.querySelector('#cm-heard');if(hb)hb.textContent=L==='en'?'Microphone blocked — use the buttons.':'Microfone bloqueado — use os botões.'}};rec.start()}catch(e){}}
  return {fin,choose:i=>fin(i===0)}}
 /* ---------- treino com voz ---------- */
 const pfdNow=()=>{const sc=SCN[scnK];return run?pfd(run.st,run.d,run.tr||0,sc,run.ft):pfd(sc.st,dispFrom(sc.st),0,sc,{})};
 function drawRun(){const p=root.querySelector('#cm-pfd');if(p)p.innerHTML=pfdNow();const lg=root.querySelector('#cm-log');if(lg){lg.innerHTML=run.log.map(l=>`<div style="padding:2px 0;color:${l[1]}">${l[0]}</div>`).join('');lg.scrollTop=1e6}}
 function tick(){if(!run)return;const dt=0.05,d=run.d,t=run.st,sc=SCN[scnK];const mv=(c,g,r)=>Math.abs(g-c)<=r*dt?g:c+Math.sign(g-c)*r*dt;
  const gnd=d.alt-(sc.elev||0)<5;d.ias=mv(d.ias,t.ias,t.ias<d.ias?(gnd?6:2.5):(gnd?4.5:2.5));d.alt=mv(d.alt,t.alt,90);d.pitch=mv(d.pitch,t.pitch||0,3);d.vs=mv(d.vs,t.vs||0,1500);
  const now=Date.now();run.h.push([now,d.ias]);while(run.h.length&&now-run.h[0][0]>1000)run.h.shift();const h0=run.h[0];const el=(now-h0[0])/1000;run.tr=el>0.3?(d.ias-h0[1])/el*10:0;
  const p=root&&root.querySelector('#cm-pfd');if(p)p.innerHTML=pfdNow()}
 function waitConv(cb){const t0=Date.now();const chk=()=>{if(!run||!run.on)return;const d=run.d,t=run.st;if((Math.abs(d.ias-t.ias)<0.6&&Math.abs(d.alt-t.alt)<8)||Date.now()-t0>16000)cb();else setTimeout(chk,100)};chk()}
 function vStart(){stopRun();const sc=SCN[scnK];run={on:true,i:0,st:JSON.parse(JSON.stringify(sc.st)),log:[],hit:0,miss:0,tot:sc.ev.filter(e=>e.who===role).length,ft:{},h:[],tr:0};run.d=dispFrom(run.st);run.iv=setInterval(tick,50);render();setTimeout(step,700)}
 function stopRun(){if(run){run.on=false;clearInterval(run.iv);run.cur&&run.cur.fin&&run.cur.fin(false)}stopRec();hush()}
 function step(){if(!run||!run.on||mode!=='V')return;const sc=SCN[scnK],e=sc.ev[run.i];const turn=root.querySelector('#cm-turn');if(!turn)return;
  if(!e){run.on=false;const pct=run.tot?Math.round(run.hit/run.tot*100):0;setTimeout(()=>run&&clearInterval(run.iv),4000);turn.innerHTML=`<h3 style="margin:0">${L==='en'?'Done':'Fim'} — ${run.hit}/${run.tot} (${pct}%)</h3><p class="note">${run.miss?(L==='en'?'Review the red callouts in the log.':'Revise os callouts em vermelho no registro.'):(L==='en'?'Perfect!':'Perfeito!')}</p>`;const dt=root.querySelector('#cm-det');if(dt)dt.open=true;drawRun();return}
  if(e.st){const old=(run.st.fma||[]).slice();Object.assign(run.st,e.st);if(e.st.fma)e.st.fma.forEach((v,i)=>{if(v&&v!==old[i])run.ft[i]=Date.now()})}
  drawRun();
  waitConv(()=>{if(!run||!run.on||mode!=='V')return;
  const next=()=>{run.i++;setTimeout(step,500)};
  const big=(who,txt,c)=>`<div style="font-size:14px;color:#9fb0c9;letter-spacing:1px">${who}</div><div style="font-size:26px;font-weight:800;color:${c||'#fff'}">“${esc(txt)}”</div>`;
  if(e.who!==role){turn.innerHTML=big(e.who==='AUTO'?'🔈 AUTO CALLOUT':e.who,e.say);run.log.push([`${e.who}: ${esc(e.say)}`,'#9fb0c9']);(window.NEO_VOZ_PAPEL=e.who,say(e.say,next));return}
  const wrong=sc.ev.filter(o=>o.who&&o.say!==e.say&&o.acc).map(o=>o.say);const opts=[e.say].concat([...new Set(wrong)].sort(()=>Math.random()-0.5).slice(0,2));const ord=[0,1,2].sort(()=>Math.random()-0.5);
  turn.innerHTML=`<div style="font-size:16px;color:${Y};font-weight:800">${L==='en'?'YOUR CALLOUT':'SEU CALLOUT'} (${role}) ${useMic&&SR?'🎤':''}</div><div id="cm-heard" class="note" style="min-height:22px;margin:4px 0"></div><div class="row" style="gap:6px;flex-wrap:wrap;justify-content:center">${ord.filter(i=>opts[i]).map(i=>`<button data-ch="${i}">${esc(opts[i])}</button>`).join('')}</div>`;
  run.cur=listen(e.acc,()=>{run.hit++;run.log.push([`✔ ${role}: ${esc(e.say)}`,'#7CFC9A']);turn.innerHTML=big(role+' ✔',e.say,'#7CFC9A');next()},(h)=>{if(!run||!run.on)return;run.miss++;run.log.push([`✘ ${role}: ${esc(e.say)}${h?` (${L==='en'?'heard':'ouvi'}: “${esc(h)}”)`:''}`,'#ff6b6b']);turn.innerHTML=big(role+' ✘ '+(L==='en'?'correct callout':'callout correto'),e.say,'#ff6b6b');(window.NEO_VOZ_PAPEL=e.who,say(e.say,next))},8000);run.cur.opts=opts})}
 /* ---------- checklist ---------- */
 function ckRun(){if(mode!=='C')return;const g=CK[ckSel][1];if(ckI>=g.length){ckI=0;render();return}const it=g[ckI];if(it[2]===0){ckI++;ckRun();return}render();const msg=root.querySelector('#cm-msg');
  msg.innerHTML=`<b>PM:</b> "${esc(it[0])}" — <b style="color:${Y}">${L==='en'?'your answer':'sua resposta'}</b> ${useMic&&SR?'🎤':''} <span id="cm-heard"></span> <button data-cks="1">${L==='en'?'I answered':'Respondi'}</button>`;
  say(it[0].replace('&','and').replace('/',' '),()=>{const c=listen(it[2]||null,(h)=>{if(mode!=='C')return;msg.innerHTML=`<span class="ok">✔ ${esc(it[1])}</span>`;ckI++;setTimeout(ckRun,700)},()=>{if(mode!=='C')return;msg.innerHTML=`<span class="bad">${L==='en'?'Expected':'Esperado'}: ${esc(it[1])}</span>`;ckI++;setTimeout(ckRun,1500)},7000);ck.cur=c})}
 const ck={cur:null};
 function onClick(e){const g=k=>e.target.closest('['+k+']');let el;
  if(g('data-buy')){stopRun();hush();window.NEO_TRIAL_BUY&&window.NEO_TRIAL_BUY();return}if(g('data-lock')){const m=root.querySelector('.ndemo-msg');return}if(DEMO&&g('data-cm')&&g('data-cm').dataset.cm!=='V')return;
  if(el=g('data-cm')){stopRun();ck.cur&&ck.cur.fin&&ck.cur.fin(false);mode=el.dataset.cm;render();return}
  if(el=g('data-tb')){tab=+el.dataset.tb;render();return}
  if(el=g('data-sp')){say(el.dataset.sp.replace(/[…·]/g,','));return}
  if(el=g('data-ck')){ckSel=+el.dataset.ck;ckI=0;render();return}
  if(el=g('data-ckgo')){ckRun();return}
  if(el=g('data-cks')){ck.cur&&ck.cur.fin(true);return}
  if(el=g('data-ckshow')){const it=CK[ckSel][1][ckI];if(it)sayPT(it[0]+'. '+it[1]);const m=root.querySelector('#cm-msg');if(m&&it)m.innerHTML=`${esc(it[0])} — <b>${esc(it[1])}</b>`;return}
  if(el=g('data-scn')){stopRun();run=null;scnK=el.dataset.scn;render();return}
  if(el=g('data-role')){stopRun();run=null;role=el.dataset.role;render();return}
  if(el=g('data-vgo')){if(run&&run.on){stopRun();render()}else vStart();return}
  if(el=g('data-ch')){if(run&&run.cur)run.cur.choose(+el.dataset.ch);return}
  if(el=g('data-qa')){quizA=+el.dataset.qa;render();return}
  if(el=g('data-qn')){quizI+=+el.dataset.qn;quizA=null;render();return}}
 const demoCTA=()=>`<div class="card" style="margin-top:14px;border:2px solid ${Y}"><h3 style="margin:0 0 6px;color:${Y}">${L==='en'?'Free part: takeoff only':'Parte grátis: só a decolagem'}</h3><p style="margin:0 0 10px">${L==='en'?'The approach, the go-around, the callout tables, the checklist and the quiz are in the full course.':'A aproximação, a arremetida, as tabelas de callouts, o checklist e o quiz estão no curso completo.'}</p><button class="pri" data-buy="1">${L==='en'?'See packages and enroll':'Ver pacotes e me matricular'}</button></div>`;
 function open(c,lang,opt){DEMO=!!(opt&&opt.demo);L=lang;root=c;mode=DEMO?'V':'T';scnK='to';tab=0;run=null;root.addEventListener('click',onClick);root.addEventListener('change',e=>{if(e.target.id==='cm-mic')useMic=e.target.checked});render()}
 return {open,hush:()=>{stopRun();ck.cur&&ck.cur.fin&&ck.cur.fin(false)},title:l=>l==='en'?'Airbus standard callouts and checklist — NEOSIMBR':'Callouts e checklist padrão Airbus — NEOSIMBR',_match:match,_qz:()=>QZ.map(q=>({q:{pt:q[0],en:q[1]},o:[q[2],q[3],q[4]].map(o=>({pt:o[0],en:o[1]})),a:0,e:{pt:q[5],en:q[6]}})),_pfd:(a,b,c,d,e)=>pfd(a,b,c,d,e),_zn:ZN,_scn:SCN};
})();
