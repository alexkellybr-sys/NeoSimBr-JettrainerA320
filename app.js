{
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const C=window.COURSE,B=C.blocks;
const KEY='neosimbr-v1';
const API=window.NEO_API||'https://script.google.com/macros/s/AKfycbwBTmedXNBG3piGRuWwrvaEiVK1ni9eyb60NkhwGxA0FQ99vL8FE1zj7bIKktTJ4cr7/exec';
let S={name:'',ok:{},bd:{},lang:'pt'};
try{const r=localStorage.getItem(KEY);if(r)S=Object.assign(S,JSON.parse(r))}catch(e){}
try{localStorage.removeItem('neosimbr-demo2');localStorage.removeItem('neosimbr-demo')}catch(e){}
const api=async(a,o={})=>{const r=await fetch(API,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(Object.assign({a,token:S.tok||''},o))});return r.json()};
let pushT=null,dirty=0,sent={};
const CFG_DEF={vendas:0,show:1,discPct:20,discN:6,pixPct:10,inst:10,cardFee:3.99,cardPct:5,freeInst:6,pixKey:'a320simbr@gmail.com',pixName:'NEOSIMBR',pixCity:'FORTALEZA',prices:{pk1:1490,pk2:5990,pk3:790,pk4:1390,pk5:490,pk6:390,pk7:590,pk8:9870,pk9:17400,pk10:490},discOn:{pk1:0,pk2:0,pk3:0,pk4:0,pk5:0,pk6:0,pk7:0,pk8:0,pk9:0,pk10:0}};
const CF=()=>{const c=S.cfg||CFG_DEF;c.prices=c.prices||{};c.discOn=c.discOn||{};Object.keys(CFG_DEF.prices).forEach(k=>{if(c.prices[k]==null)c.prices[k]=CFG_DEF.prices[k];if(c.discOn[k]==null)c.discOn[k]=CFG_DEF.discOn[k]});return c};
const brl=v=>'R$ '+Math.round(v).toLocaleString('pt-BR');
const brl2=v=>'R$ '+(+v).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
const emv=(id,v)=>id+String(v.length).padStart(2,'0')+v;
const crc16=s=>{let c=0xFFFF;for(let i=0;i<s.length;i++){c^=s.charCodeAt(i)<<8;for(let j=0;j<8;j++)c=(c&0x8000)?((c<<1)^0x1021)&0xFFFF:(c<<1)&0xFFFF}return c.toString(16).toUpperCase().padStart(4,'0')};
const noAcc=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Za-z0-9 .@_-]/g,'');
const pixCode=p=>{let s=emv('00','01')+emv('26',emv('00','br.gov.bcb.pix')+emv('01',p.key))+emv('52','0000')+emv('53','986')+emv('54',(+p.amount).toFixed(2))+emv('58','BR')+emv('59',noAcc(p.name).slice(0,25)||'NEOSIMBR')+emv('60',noAcc(p.city).slice(0,15)||'FORTALEZA')+emv('62',emv('05',String(p.txid||'***').replace(/[^A-Za-z0-9]/g,'').slice(0,25)||'***'))+'6304';return s+crc16(s)};
const loadQR=()=>window.qrcode?Promise.resolve(window.qrcode):new Promise((res,rej)=>{const sc=document.createElement('script');sc.src='vendor/qrcode.js';sc.onload=()=>res(window.qrcode);sc.onerror=rej;document.head.appendChild(sc)});
const payPanel=async(pay,nm)=>{const en=L==='en',code=pixCode(pay);window.__payTok=pay.payTok;
 $('#dbody').innerHTML=`<p class="ok" style="margin-top:0">${en?'Registration received!':'Cadastro recebido!'}</p>
 ${pay.cardOn&&pay.cardAmt?`<div class="card" style="margin:8px 0 14px;padding:14px"><h3 style="margin:0 0 4px">💳 ${en?'Pay by card':'Pague com cartão'}: <span style="color:var(--acc)">${brl2(pay.cardAmt)}</span></h3><p class="note" style="margin:0 0 8px">${en?`up to ${pay.freeInst}x interest-free · up to ${pay.inst}x with card interest · secure Mercado Pago page · access unlocked automatically`:`até ${pay.freeInst}x sem juros · até ${pay.inst}x com juros do cartão · página segura do Mercado Pago · acesso liberado automaticamente`}</p><button class="pri" id="cardgo" style="width:100%">${en?'Pay by card':'Pagar com cartão'}</button><p id="cardm" class="bad" aria-live="polite" style="margin:6px 0 0"></p></div><p class="note" style="margin:0 0 4px">${en?'Or, cheaper:':'Ou, mais barato:'}</p>`:''}
 <h3 style="margin:6px 0">${en?'Pay by Pix':'Pague com Pix'}: <span style="color:var(--acc)">${brl2(pay.amount)}</span></h3>
 <p style="margin:0 0 6px;color:var(--acc)"><b>${en?'Pay exactly this amount, cents included:':'Pague exatamente este valor, com os centavos:'}</b> ${en?'they identify your payment and your access is unlocked automatically within a few minutes.':'eles identificam o seu pagamento e o acesso é liberado automaticamente em poucos minutos.'}</p><p class="note" style="margin:0 0 8px">${esc(t(pay.pk)||'')}${pay.launch?` · ${en?'launch price':'preço de lançamento'} (−${pay.launch}%)`:''} · ${en?'Pix price':'preço no Pix'} · ID ${esc(pay.txid)}</p>
 <div style="display:flex;gap:16px;flex-wrap:wrap;align-items:flex-start"><div id="pixqr" style="background:#fff;padding:10px;border-radius:10px;line-height:0;min-width:200px;min-height:200px"></div>
 <div style="flex:1 1 240px"><p style="margin-top:0">${en?'1. Open your bank app → Pix → <b>Pay with QR code</b> (or <b>Pix copy and paste</b>).':'1. Abra o app do seu banco → Pix → <b>Pagar com QR Code</b> (ou <b>Pix copia e cola</b>).'}</p>
 <textarea readonly id="pixcc" style="width:100%;min-height:70px;font-size:12px">${esc(code)}</textarea><button id="pixcp" style="width:100%;margin-top:6px">${en?'Copy Pix code':'Copiar código Pix'}</button>
 <p class="note">${en?'Receiver':'Recebedor'}: <b>${esc(pay.name)}</b> · ${en?'Pix key':'chave Pix'}: ${esc(pay.key)}</p></div></div>
 <p style="margin-bottom:6px">${en?'2. Optional: if the access is not unlocked within 15 minutes, send the receipt (photo, screenshot or PDF):':'2. Opcional: se o acesso não for liberado em 15 minutos, envie o comprovante (foto, print ou PDF):'}</p>
 <input type="file" id="pixf" accept="image/*,application/pdf"><button class="pri" id="pixsend" style="width:100%;margin-top:10px">${en?'Send receipt':'Enviar comprovante'}</button><p id="pixm" class="note" aria-live="polite">${pay.proofAt?(en?'Receipt already sent on ':'Comprovante já enviado em ')+new Date(pay.proofAt).toLocaleString(en?'en-GB':'pt-BR')+'.':''}</p>
 <p class="note">${en?'3. NEOSIMBR checks the payment and unlocks your access. You get an e-mail and then sign in with your e-mail and password.':'3. A NEOSIMBR confere o pagamento e libera o seu acesso. Você recebe um e-mail e entra com o seu e-mail e a sua senha.'}</p>`;
 try{const Q=await loadQR();const q=Q(0,'M');q.addData(code);q.make();$('#pixqr').innerHTML=q.createSvgTag({cellSize:5,margin:2,scalable:true});const sv=$('#pixqr svg');if(sv){sv.style.width='200px';sv.style.height='200px'}}catch(e){$('#pixqr').textContent=en?'QR unavailable: use copy and paste.':'QR indisponível: use o copia e cola.'}
 $('#pixcp').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(code);$('#pixcp').textContent=en?'Copied!':'Copiado!'}catch(e){$('#pixcc').select()}});
 $('#pixsend').addEventListener('click',async()=>{const f=$('#pixf').files[0],m=$('#pixm');m.className='bad';if(!f){m.textContent=en?'Choose the receipt file first.':'Escolha primeiro o arquivo do comprovante.';return}
  if(f.size>5e6){m.textContent=en?'File too large (max. 5 MB).':'Arquivo grande demais (máx. 5 MB).';return}
  const b64=await new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(String(r.result).split(',')[1]);r.onerror=rej;r.readAsDataURL(f)});
  const mime=f.type||(/\.pdf$/i.test(f.name)?'application/pdf':'image/jpeg');
  $('#pixsend').disabled=true;m.className='note';m.textContent=en?'Sending…':'Enviando…';let r;try{r=await api('proof',{payTok:pay.payTok,data:b64,mime})}catch(e){r={ok:false,err:'net'}}$('#pixsend').disabled=false;
  if(r.ok){m.className='ok';m.textContent=en?'Receipt sent! We will confirm and unlock your access by e-mail.':'Comprovante enviado! Vamos conferir e liberar o seu acesso por e-mail.'}else{m.className='bad';m.textContent=r.err==='type'?(en?'Send a photo (JPG/PNG) or PDF.':'Envie foto (JPG/PNG) ou PDF.'):r.err==='expired'?(en?'This payment link expired. Sign in again to get a new one.':'Este pagamento expirou. Entre de novo para gerar outro.'):ta('netLogin')}})};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}if(S.tok&&S.sess){dirty++;clearTimeout(pushT);pushT=setTimeout(()=>push(),900)}};
let L=S.lang==='en'?'en':'pt';
S.users=S.users||null;S.prog=S.prog||{};
const cur=()=>(S.users||[]).find(u=>u.id===S.sess&&u.active)||null;
const PR=(uid)=>{const k=uid||(cur()?cur().id:'guest');return S.prog[k]=S.prog[k]||{ok:{},bd:{}}};
const curName=()=>cur()?cur().name:(S.name||'');
const x=o=>o?(o[L]??o.pt):'';

const T={
skip:['Pular','Skip'],nav1:['Início','Home'],nav2:['O curso','The course'],navv:['Vídeos','Videos'],nav3:['Pacotes','Packages'],nav4:['Agenda do simulador','Simulator schedule'],nav5:['Área do aluno','Student area'],
h1:['Treinamento A320 MCC no simulador JetTrainer','A320 MCC training in the JetTrainer simulator'],
hp:['Teoria online no seu ritmo e prática em dupla PF/PM no cockpit A320 do JetTrainer, intercaladas do começo ao fim.','Online theory at your own pace and PF/PM crew practice in the JetTrainer A320 cockpit, interleaved from start to finish.'],
cta1:['Quero me matricular','Enroll now'],cta2:['Ver o programa','See the syllabus'],
f1b:['3 blocos','3 blocks'],f1:['teoria online com material protegido','online theory with protected material'],
f2b:['20 h de simulador','20 h of simulator'],f2:['10 sessões de 2 h em dupla PF/PM, ligadas às aulas','10 crew sessions of 2 h, linked to the lessons'],
f3b:['Agenda','Schedule'],f3:['horários oferecidos à sua dupla','slots offered to your crew'],
howh:['Teoria e prática intercaladas','Theory and practice, interleaved'],
howp:['São 10 sessões de 2 h no simulador (20 h por dupla). Cada sessão abre quando a dupla termina as aulas daquele assunto, e a seguinte só abre depois que o instrutor assina a anterior.','There are 10 simulator sessions of 2 h (20 h per crew). Each one opens when the crew finishes the lessons on that subject, and the next opens only after the instructor signs the previous one.'],
ch:['Programa do curso A320 MCC','A320 MCC course syllabus'],cp:['Três blocos de teoria e o módulo de CRM e Fatores Humanos, com 10 sessões de 2 h no JetTrainer ligadas às aulas, e a avaliação final.','Three theory blocks and the CRM and Human Factors module, with 10 JetTrainer sessions of 2 h linked to the lessons, then the final assessment.'],
ph:['Pacotes','Packages'],pp:['Escolha como quer fazer o treinamento. Pagamento no Pix ou no cartão.','Choose how you want to train. Pay by Pix or card.'],pnote:['Faça o cadastro, pague com Pix pelo QR Code e envie o comprovante: a NEOSIMBR confere e libera o seu acesso por e-mail. Cartão: fale conosco pelo WhatsApp.','Register, pay by Pix with the QR code and send the receipt: NEOSIMBR checks it and unlocks your access by e-mail. Card: contact us on WhatsApp.'],
ah:['Agenda do simulador JetTrainer','JetTrainer simulator schedule'],
ap:['O instrutor marca só os horários livres. O sistema distribui entre as duplas fixas e oferece a cada uma a próxima prática liberada; a dupla confirma ou recusa.','The instructor only marks free slots. The system shares them among the fixed crews and offers each one its next unlocked practice; the crew confirms or declines.'],
tbd:['Visão da dupla','Crew view'],tbi:['Painel do instrutor','Instructor panel'],mepair:['Dupla','Crew'],
offh:['Horários oferecidos para a sua dupla','Slots offered to your crew'],confh:['Sessões confirmadas','Confirmed sessions'],
i1:['1. Seus horários livres','1. Your free slots'],i1p:['Toque para ligar ou desligar cada horário.','Tap to switch each slot on or off.'],
i2:['2. Duplas fixas','2. Fixed crews'],addp:['Adicionar dupla','Add crew'],pa:['Aluno 1 (começa como PF)','Student 1 (starts as PF)'],pb:['Aluno 2 (começa como PM)','Student 2 (starts as PM)'],
i3:['3. Regras da distribuição','3. Distribution rules'],per:['Sessões por prática','Sessions per practice'],alt:['Alternar PF/PM a cada sessão','Alternate PF/PM every session'],
rules:['Critérios: só oferece a sessão que a dupla já liberou na teoria e depois que a anterior foi assinada; prioridade para quem está mais atrasado; preferência de período; no máximo 1 sessão por dupla por dia; horário recusado não volta para a mesma dupla.','Rules: only offers a practice the crew has unlocked in theory; priority to the crew furthest behind; period preference; at most 1 session per crew per day; a declined slot is never offered to that crew again.'],
dist:['Distribuir horários automaticamente','Distribute slots automatically'],clr:['Limpar ofertas','Clear offers'],i4:['4. Escala gerada','4. Generated roster'],
agnote:['',''],
reset:['Reiniciar demonstração','Restart demo'],prog:['Progresso da teoria','Theory progress'],
stnote:['Perguntas escritas pela NEOSIMBR sobre os temas de cada capítulo. Conferir com a documentação atual antes do uso real.','Questions written by NEOSIMBR on each chapter topic. Check against current documentation before real use.'],
inst:['Instalar app','Install app'],foot:['Av. Manoel Mavignier, 5206 - Precabura, Eusébio - CE, CEP 61774-120 (próximo à divisa com Fortaleza / acesso ao Porto das Dunas)\nCNPJ 61.449.958/0001-59','Av. Manoel Mavignier, 5206 - Precabura, Eusébio - CE, Brazil, ZIP 61774-120 (near the Fortaleza border / access to Porto das Dunas)\nCNPJ (company ID) 61.449.958/0001-59'],footc:['Contato (WhatsApp):','Contact (WhatsApp):'],close:['Fechar','Close'],
hello:['Olá, ','Hello, '],student:['Área do aluno','Student area'],
lessons:['aulas','lessons'],quizzes:['quizzes','quizzes'],final:['Avaliação final','Final assessment'],
lesson:['Aula','Lesson'],doquiz:['Fazer quiz','Take quiz'],redo:['Refazer quiz','Retake quiz'],done:['Concluído','Completed'],
blockquiz:['Quiz do bloco','Block quiz'],locked:['Bloqueado — conclua o bloco anterior','Locked — finish the previous block'],
demofin:['Concluir bloco (demonstração)','Complete block (demo)'],unlocks:['Libera','Unlocks'],
pracOpen:['Liberada para agendar','Open for booking'],pracLocked:['Abre ao concluir o bloco','Opens when the block is completed'],
check:['Corrigir','Check'],pass:['Aprovado!','Passed!'],fail:['certas. Revise a aula e tente de novo.','correct. Review the lesson and try again.'],of:['de','of'],
reader:['Aqui entra o conteúdo do curso: vídeo em streaming protegido e páginas da apostila exibidas como imagem, sem download.','The course content goes here: protected streaming video and handout pages shown as images, no download.'],
wmnote:["Repare na marca d'água com o nome do aluno ao fundo, e tente selecionar este texto ou usar o botão direito.",'Notice the watermark with the student name in the background, and try selecting this text or right-clicking.'],
enroll:['Matrícula','Enrollment'],fn:['Nome completo','Full name'],fe:['E-mail','E-mail'],fc:['CPF','Tax ID (CPF)'],fw:['WhatsApp','WhatsApp'],fa:['Código ANAC (CANAC)','ANAC code (CANAC)'],
terms:['Li e aceito os termos de uso e a confidencialidade do material','I accept the terms of use and material confidentiality'],topay:['Enviar cadastro','Send registration'],
recv:['Cadastro recebido!','Registration received!'],payinfo:['A NEOSIMBR vai entrar em contato pelo WhatsApp ou e-mail. Assim que o pagamento for confirmado, sua Área do aluno é liberada e você entra com o e-mail e a senha que acabou de criar.','NEOSIMBR will contact you by WhatsApp or e-mail with the payment details. Once payment is confirmed, your Student area is unlocked and you sign in with the e-mail and password you just created.'],
goarea:['Entrar na área do aluno','Go to student area'],price:['Preço a definir · 6 primeiros matriculados: 20% de desconto nos avulsos','Price to be defined · first 6 enrolled: 20% off single items'],best:['Mais completo','Most complete'],pg1:['Cursos','Courses'],pg2:['Preparação para seleção','Airline selection prep'],pg3:['Simulador avulso','Single simulator sessions'],pg4:['Módulos','Modules'],start:['Ideal para começar','Best to start'],enrollb:['Matricular','Enroll'],
pk1:['Teórico online','Online theory'],pk2:['Curso completo MCC','Full MCC course'],pk3:['Horas de simulador','Simulator hours'],pk5:['Pacote NEO — A320neo / A321neo','NEO package — A320neo / A321neo'],pk6:['CRM e Fatores Humanos','CRM and Human Factors'],pk7:['Inglês técnico aeronáutico — preparatório ICAO / SDEA','Aviation English — ICAO / SDEA preparation'],pk8:['MCC-ELT A320 — 60 h de simulador','MCC-ELT A320 — 60 h of simulator'],pk9:['MCC-ELT A320 — dupla (2 alunos)','MCC-ELT A320 — crew of 2'],pk10:['Check simulado avulso (2 h)','Single mock check (2 h)'],
pk8i:[['60 h de simulador A320 em dupla PF/PM','O triplo de horas de um Jet Training tradicional','MCC, treinamento estilo linha aérea e preparação para seleção num curso só','Teoria online completa, CRM e inglês técnico incluídos','Avaliação e debriefing a cada sessão','Quem já fez o MCC paga só a diferença','Preço de lançamento para as primeiras turmas','O programa completo é liberado na sua área do aluno após a matrícula','Curso livre de capacitação: não é homologado pela ANAC e não dá habilitação de tipo'],['60 h of A320 simulator as a PF/PM crew','Three times the hours of a typical Jet Training course','MCC, airline-style training and selection preparation in one course','Full online theory, CRM and Aviation English included','Assessment and debriefing after every session','MCC graduates pay only the difference','Launch price for the first classes','The full syllabus opens in your student area after enrolment','Non-regulated training course: not ANAC-approved and does not grant a type rating']],
pk10i:[['1 sessão individual de 2 h no simulador A320','Um check simulado nas condições da seleção, para quem já está preparado','Debriefing com a análise do seu voo'],['1 individual 2-hour session in the A320 simulator','A mock check in selection conditions, for pilots who are already prepared','Debriefing with an analysis of your flight']],
pk7i:[['Fraseologia padrão ICAO: solo, decolagem, cruzeiro, chegada e pouso','Diálogos com o ATC falando no microfone','Emergências e inglês simples (plain English)','Simulado no estilo das provas de proficiência','1 sessão de 2 h no JetTrainer A320 com o instrutor fazendo o ATC só em inglês','Também incluído no Curso completo MCC','Preparatório: o nível é dado só pela ANAC (SDEA)'],['ICAO standard phraseology: ground, take-off, cruise, arrival and landing','Spoken ATC dialogues with your microphone','Emergencies and plain English','Proficiency-style mock test','1 two-hour session in the JetTrainer A320 with the instructor as ATC in English only','Also included in the Full MCC course','Preparatory: levels are granted only by ANAC (SDEA)']],pk6i:[['10 aulas interativas com casos reais (Kegworth, Air Canada 797 e outros)','Comunicação, liderança, consciência situacional e tomada de decisão','CRM com a tripulação de cabine (chamada JEFE01)','Também incluído no Teórico online e no Curso completo MCC'],['10 interactive lessons with real cases (Kegworth, Air Canada 797 and more)','Communication, leadership, situational awareness and decision making','CRM with the cabin crew (JEFE01 call)','Also included in Online theory and the Full MCC course']],
pk5i:[['Motor CFM LEAP-1A completo','Diferenças de cabine e sistemas A321neo','Comandos de voo e desempenho','Também incluído no Curso completo MCC'],['Full CFM LEAP-1A engine','A321neo cockpit and system differences','Flight controls and performance','Also included in the Full MCC course']],
pk1i:[['3 blocos de teoria','Quizzes e prova teórica','Acesso por tempo definido'],['3 theory blocks','Quizzes and theory exam','Time-limited access']],
pk2i:[['Teoria online completa','Módulo NEO (A321neo / LEAP-1A)','20 h no JetTrainer: 10 sessões de 2 h em dupla','Avaliação do instrutor','Certificado','Inglês técnico aeronáutico (preparatório ICAO / SDEA)'],['Full online theory','NEO module (A321neo / LEAP-1A)','20 h in the JetTrainer: 10 crew sessions of 2 h','Instructor assessment','Certificate','Aviation English (ICAO / SDEA preparation)']],
pk3i:[['Sessões avulsas no JetTrainer','Para quem já concluiu a teoria'],['Single JetTrainer sessions','For those who finished the theory']],
free:['livre','free'],offered:['Oferecido','Offered'],confirmed:['Confirmado','Confirmed'],confirm:['Confirmar','Confirm'],cant:['Não posso','Can\'t make it'],cancel:['Cancelar','Cancel'],
noslots:['Nenhuma sessão distribuída. Toque em "Distribuir horários automaticamente".','No sessions distributed. Tap "Distribute slots automatically".'],
nooffer:['Nenhum horário oferecido agora. Quando o instrutor liberar horários, eles aparecem aqui.','No slots offered right now. When the instructor frees slots, they show up here.'],
noconf:['Nenhuma sessão confirmada ainda.','No confirmed sessions yet.'],
needblock:['Conclua o bloco de teoria para liberar a próxima prática.','Complete the theory block to unlock the next practice.'],
sess:['sessão de 2 h','2 h session'],crew:['Dupla','Crew'],st1:['Aluno 1','Student 1'],st2:['Aluno 2','Student 2'],period:['Período','Period'],prog2:['Teoria / sessões','Theory / sessions'],remove:['Remover','Remove'],day:['Dia','Day'],
blocksdone:['blocos concluídos','blocks completed'],sessdone:['sessões feitas','sessions done'],nextp:['próxima','next'],allp:['todas as práticas agendadas','all practices booked'],
morning:['manhã','morning'],afternoon:['tarde','afternoon'],night:['noite','evening'],at:['às','at'],prac:['Prática','Practice'],
cbt:['CBT interativo','Interactive CBT'],neo:['NEOSIMBR interativo','NEOSIMBR interactive'],cbtold:['CBT original','Original CBT'],prev:['Anterior','Previous'],next:['Próximo','Next'],slide:['Slide','Slide'],cbtnote:['Amostra do CBT original (em inglês), só para teste. As animações viram passo a passo. Use as setas do teclado.','Sample of the original CBT (in English), for testing only. Animations become step-by-step slides. Use the arrow keys.'],
pk4:['Processo seletivo de companhias aéreas','Airline selection preparation'],pk4i:[['6 h individuais no simulador A320 + briefing online','Preparamos você para o check de simulador das seleções de companhias aéreas','Treino progressivo até um check simulado nas condições da seleção','Debriefing com a análise do seu voo em cada sessão','Instrutor com experiência preparando pilotos para seleções de companhias aéreas no Chile','O programa completo é liberado na sua área do aluno após a matrícula'],['6 individual hours in the A320 simulator + online briefing','We prepare you for the airline selection simulator check','Step-by-step training up to a mock check in selection conditions','Debriefing with an analysis of your flight after every session','Instructor with experience preparing pilots for airline selections in Chile','The full syllabus opens in your student area after enrolment']],
sp:[['Ligando os sistemas…','Alinhando o IRS…','Carregando o plano de voo…','Pronto para a partida'],['Powering up systems…','Aligning the IRS…','Loading the flight plan…','Ready for departure']],
stl:[['Verificando acesso…','Carregando seu progresso…','Sincronizando a agenda do simulador…','Bem-vindo a bordo'],['Checking access…','Loading your progress…','Syncing the simulator schedule…','Welcome aboard']]
};
const t=k=>{const v=T[k];return v?v[L==='en'?1:0]:k};

/* progresso */
const qLessons=B[0].lessons.map((l,i)=>[l,i]).filter(([l])=>l.quiz);
const DAY=864e5,THEORY_DAYS=92,FREE_DAYS=183,DISC_N=6,DISC_PCT=20;
/* regras: 3 meses para a teoria; ao terminar a teoria, 6 meses de acesso grátis; os 6 primeiros matriculados têm 20% nos avulsos */
const ensureEnr=u=>{if(!u||u.role!=='aluno'||!u.enr||!u.active)return;let ch=0;
 const nb=blocksFor(u.id);if(nb!=null&&nb>=B.length&&!u.fin){u.fin=Date.now();ch=1}if(ch)save()};
const acc=u=>{if(!u||u.role!=='aluno')return{ok:true};ensureEnr(u);if(u.pend)return{ok:false,pend:true,until:Date.now()};let until=u.fin?u.fin+FREE_DAYS*DAY:(u.enr||Date.now())+THEORY_DAYS*DAY;if(u.ext&&u.ext>until)until=u.ext;return{ok:Date.now()<until,until,fin:!!u.fin}};
const fmtD=t=>new Date(t).toLocaleDateString(L==='en'?'en-GB':'pt-BR');
const accTxt=u=>{if(!u||u.role!=='aluno')return'';const a=acc(u);if(a.pend)return L==='en'?'Awaiting payment':'Aguardando pagamento';return a.ok?(a.fin?(L==='en'?'Free access until ':'Acesso grátis até ')+fmtD(a.until):(L==='en'?'Theory until ':'Teoria até ')+fmtD(a.until)):(L==='en'?'Access expired ':'Acesso expirado ')+fmtD(a.until)};
const pkOk=l=>{const u=cur();if(u&&u.role==='aluno'&&!acc(u).ok){alert(L==='en'?'Your access period has ended. Please contact NEOSIMBR.':'Seu período de acesso terminou. Fale com a NEOSIMBR.');return false}if(!l.pk)return true;if(!u)return false;if(u.role!=='aluno')return true;return l.pk.includes(u.pk)};
const sisPassed=()=>qLessons.filter(([,i])=>PR().ok['sis-'+i]).length;
const blockDone=bi=>!!PR().bd[B[bi].id]||(bi===0&&sisPassed()===qLessons.length);
const blocksDone=()=>{let n=0;for(let i=0;i<B.length;i++){if(blockDone(i))n++;else break}return n};
const ENT={pk1:{b:['sis','nor','abn','crm'],sim:0,mcdu:1},pk2:{all:1},pk3:{b:[],sim:1,mcdu:1},pk4:{b:[],sim:1,mcdu:1},pk5:{b:[],neo:1},pk6:{b:['crm']},pk7:{b:['ing']},pk8:{all:1},pk9:{all:1},pk10:{b:[],sim:1,mcdu:1}};
const ent=()=>{const u=cur();if(!u||u.role!=='aluno')return {all:1};return ENT[u.pk]||{b:[]}};
const blkOk=b=>{const E=ent();return !!(E.all||(E.b||[]).includes(b.id)||(E.neo&&b.lessons.some(l=>(l.pk||[]).includes('pk5'))))};
const simOk=()=>{const E=ent();return !!(E.all||E.sim)};
const pctTheory=()=>{const nb=Math.min(B.length,4);const ix=[...Array(nb).keys()].filter(i=>blkOk(B[i]));if(!ix.length)return 0;let t=0;ix.forEach(i=>{t+=i===0&&!blockDone(0)?sisPassed()/qLessons.length:blockDone(i)?1:0});return Math.round(t/ix.length*100)};
/* aulas concluídas (fluxo completo) e sessões no simulador */
window.NOR_DONE=k=>{const p=PR();p.fl=p.fl||{};if(!p.fl[k]){p.fl[k]=1;save();try{renderAll()}catch(e){}}};
const lessonDone=(bi,li)=>{if(bi===0)return !!PR().ok['sis-'+li]||blockDone(0);if(PR().bd[B[bi].id])return true;const k=B[bi].lessons[li]&&B[bi].lessons[li].neo;return !!(k&&(PR().fl||{})[k])};
const SCTX=()=>({L,B,lessonDone,blockDone,sheets:()=>(S.sheets=S.sheets||{})});
const mySigned=()=>{const sh=(S.sheets||{})[S.me]||{};const o={};Object.keys(sh).forEach(n=>{if(sh[n].signed)o[n]={avg:sh[n].avg}});return o};
const SSN=()=>window.SIM_SESS?window.SIM_SESS.list.length:10;

/* ND */
const drawND=()=>{const s=$('#ndsvg'),cx=260,cy=420,R=360;let g='';
 g+=`<path d="M${cx-R*Math.sin(.87)} ${cy-R*Math.cos(.87)} A${R} ${R} 0 0 1 ${cx+R*Math.sin(.87)} ${cy-R*Math.cos(.87)}" fill="none" stroke="#e7eef9" stroke-width="1.5"/>`;
 g+=`<path d="M${cx-148} ${cy-103} A180 180 0 0 1 ${cx+148} ${cy-103}" fill="none" stroke="#e7eef9" stroke-opacity=".45" stroke-dasharray="4 6"/>`;
 for(let a=-50;a<=50;a+=5){const r=Math.PI*a/180,l=a%10?8:16;
  g+=`<line x1="${cx+R*Math.sin(r)}" y1="${cy-R*Math.cos(r)}" x2="${cx+(R+l)*Math.sin(r)}" y2="${cy-(R+l)*Math.cos(r)}" stroke="#e7eef9" stroke-width="1.5"/>`;
  if(a%10===0&&Math.abs(a)<=30){const h=((360+a)%360)/10;g+=`<text x="${cx+(R+30)*Math.sin(r)}" y="${cy-(R+30)*Math.cos(r)+5}" fill="#e7eef9" font-size="15" text-anchor="middle" font-family="Saira">${h===0?'36':h}</text>`}}
 const W=[[232,352,'CAD',L==='en'?'enrollment':'matrícula'],[296,315,'SIS',L==='en'?'systems':'sistemas'],[226,278,'PR1',L==='en'?'practice 1':'prática 1'],[300,241,'NOR',L==='en'?'normal':'normais'],[222,204,'PR2',L==='en'?'practice 2':'prática 2'],[300,167,'ANO',L==='en'?'abnormal':'anormais'],[226,130,'PR3',L==='en'?'practice 3':'prática 3'],[300,93,'CHK',L==='en'?'final check':'check final']];
 g+=`<polyline points="260,384 ${W.map(w=>w[0]+','+w[1]).join(' ')}" fill="none" stroke="#2fd47a" stroke-width="2.5"/>`;
 W.forEach((w,i)=>{const pr=w[2].startsWith('PR'),last=i===W.length-1,c=last?'#e45bd6':pr?'#ffd21f':'#e7eef9',right=w[0]>260,ax=right?'start':'end',dx=right?14:-14;
  g+=`<path d="M${w[0]} ${w[1]-7}L${w[0]+7} ${w[1]}L${w[0]} ${w[1]+7}L${w[0]-7} ${w[1]}Z" fill="${pr?'#ffd21f33':'none'}" stroke="${c}" stroke-width="2"/>`;
  g+=`<text x="${w[0]+dx}" y="${w[1]-1}" fill="${c}" font-size="15" font-weight="600" font-family="Saira" text-anchor="${ax}">${w[2]}</text><text x="${w[0]+dx}" y="${w[1]+14}" fill="#9fb0c9" font-size="11.5" font-family="Inter" text-anchor="${ax}">${w[3]}</text>`});
 g+=`<text x="16" y="392" fill="#2fd47a" font-size="14" font-family="Saira">GS 250  TAS 260</text><text x="16" y="410" fill="#22c8ec" font-size="13" font-family="Saira">${L==='en'?'TRAINING PLAN':'PLANO DE FORMAÇÃO'}</text>`;
 g+=`<text x="504" y="392" fill="#e45bd6" font-size="14" font-family="Saira" text-anchor="end">CHK</text><text x="504" y="410" fill="#e7eef9" font-size="13" font-family="Saira" text-anchor="end">A320 MCC</text>`;
 g+=`<path d="M252 404 L260 384 L268 404 M246 396 H274 M255 412 H265" stroke="#ffb020" stroke-width="3" fill="none"/>`;
 g+=`<g><path d="M13 0 C12 -1.2 10 -1.8 7 -1.8 L3 -1.8 L-4 -13 L-7 -13 L-3 -1.8 L-8 -1.8 L-11 -6 L-13 -6 L-11.5 -1.2 L-13 0 L-11.5 1.2 L-13 6 L-11 6 L-8 1.8 L-3 1.8 L-7 13 L-4 13 L3 1.8 L7 1.8 C10 1.8 12 1.2 13 0 Z" fill="#ffd21f" stroke="#050b14" stroke-width="1" stroke-linejoin="round" transform="scale(1.25)"/><animateMotion dur="16s" repeatCount="indefinite" rotate="auto" calcMode="linear" keyPoints="0;1;1;0;0" keyTimes="0;.45;.5;.95;1" path="M260 384 L232 352 L296 315 L226 278 L300 241 L222 204 L300 167 L226 130 L300 93"/></g>`;
 s.innerHTML=g};

/* início + curso */
const renderInfo=()=>{
 $('#tl').innerHTML=B.map(b=>`<div class="blk"><div class="bh"><span class="code">${b.code}</span><div style="flex:1 1 220px"><h3>${x(b.name)}</h3><span class="note" style="margin:0">${x(b.desc)}</span></div><span class="tag">${b.lessons.length} ${t('lessons')}</span></div><div class="prac">✈ <b>${x(b.practice)}</b></div></div>`).join('')+`<div class="blk"><div class="bh"><span class="code">CHK</span><h3>${x(C.final)}</h3></div></div>`;
 $('#prog').innerHTML=B.map((b,bi)=>`<details class="bd"${bi===0?' open':''}><summary><span class="code">${b.code}</span><h3 style="flex:1 1 200px">${bi+1}. ${x(b.name)}</h3><span class="tag">${b.lessons.length} ${t('lessons')}</span></summary><div class="in"><p class="note" style="margin-top:0">${x(b.desc)}</p><div class="chips" style="padding:0">${b.lessons.map(l=>`<span class="chip">${l.ata?`<b style="color:var(--acc);font-size:.82em">ATA ${l.ata}</b> `:''}${x(l.n)}</span>`).join('')}</div></div><div class="prac">✈ <b>${x(b.practice)}</b></div></details>`).join('')+`<details class="bd"><summary><span class="code">CHK</span><h3>${x(C.final)}</h3></summary></details>`;
 const PK=[['pk8','pk8i','best','pg1'],['pk2','pk2i','start','pg1'],['pk1','pk1i','','pg1'],['pk4','pk4i','','pg2'],['pk10','pk10i','','pg2'],['pk3','pk3i','','pg3'],['pk5','pk5i','','pg4'],['pk6','pk6i','','pg4'],['pk7','pk7i','','pg4']];const c=CF(),en=L==='en';
 const prc=n=>{if(c.show&&!(c.prices[n]>0))return `<div class="price" style="font-size:20px">${en?'Price to be announced':'Valor a definir'}</div>`;if(!c.show)return `<div class="price" style="font-size:20px">${en?'Price on request':'Valor sob consulta'}</div><p class="note" style="margin:0">${en?'Contact us on WhatsApp.':'Fale conosco pelo WhatsApp.'}</p>`;const p=c.prices[n]||0,pix=p*(1-c.pixPct/100),left=S.left==null?c.discN:S.left,un=n==='pk3'?(en?' <small style="font-size:14px">per 2 h session (crew)</small>':' <small style="font-size:14px">por sessão de 2 h (dupla)</small>'):n==='pk8'?(en?' <small style="font-size:14px">per student</small>':' <small style="font-size:14px">por aluno</small>'):n==='pk4'?(en?' <small style="font-size:14px">6 h individual</small>':' <small style="font-size:14px">6 h individuais</small>'):'';
  const p9=c.prices.pk9||0,du=n==='pk8'&&p9>0?`<div class="price" style="font-size:22px;margin-top:6px">${brl(p9)} <small style="font-size:14px">${en?`per crew of 2 (${brl(p9/2)} each)`:`por dupla (${brl(p9/2)} cada)`}</small></div>`:'';
  return `<div class="price">${brl(p)}${un}</div>${du}<p class="note" style="margin:0">${brl(p*(1-(c.cardPct||0)/100))} ${en?'on card':'no cartão'}${c.cardPct?` (−${c.cardPct}%)`:''} · ${en?`${c.freeInst||6}x interest-free (up to ${c.inst}x)`:`${c.freeInst||6}x sem juros (até ${c.inst}x)`} · <b style="color:var(--acc)">${brl(pix)} ${en?'by Pix':'no Pix'}</b> (−${c.pixPct}%)</p>${c.discOn[n]&&c.discPct>0&&left>0?`<p class="note" style="margin:6px 0 0"><span class="tag" style="margin:0">${en?'Launch':'Lançamento'}</span> ${en?`first ${c.discN} enrolled: ${brl(p*(1-c.discPct/100))} (−${c.discPct}%) · ${left} left`:`${c.discN} primeiros matriculados: ${brl(p*(1-c.discPct/100))} (−${c.discPct}%) · restam ${left}`}</p>`:''}`};
 const VEN=!!c.vendas;const vb=$('#vbanner');if(vb)vb.innerHTML=VEN?'':`<div class="card" style="border-color:var(--acc);margin:0 0 16px"><h3 style="margin-top:0">✈ ${en?'Enrolment opens soon':'Inscrições em breve'}</h3><p style="margin:0 0 10px">${en?'We are finishing the JetTrainer simulator and the last reviews of the course. Enrolment and payment open soon. Meanwhile, try the free lesson and tell us what you think!':'Estamos terminando o simulador JetTrainer e as últimas revisões do curso. A matrícula e o pagamento abrem em breve. Enquanto isso, experimente a aula grátis e conte para nós o que achou!'}</p><button class="pri" data-trial="1">${en?'Try a free lesson':'Experimentar a aula grátis'}</button></div>`;
 $$('[data-i="cta1"]').forEach(b=>b.hidden=!VEN);
 $('#packs').innerHTML=PK.map(([n,i,hi,g],k)=>`<div class="card${hi?' hi':''}" data-g="${g}"><div class="pk-g">${t(g)}</div>${hi?`<span class="tag" style="margin:0 0 8px">${t(hi)}</span>`:''}<h3>${t(n)}</h3>${prc(n)}<ul>${t(i).map(v=>v.endsWith(':')?`<li style="list-style:none;margin-inline-start:-18px;font-weight:600">${v}</li>`:`<li>${v}</li>`).join('')}</ul>${VEN&&c.prices[n]>0?`<button class="${hi?'pri':''}" data-pk="${n}" style="width:100%">${t('enrollb')}${n==='pk8'?(en?' — 1 student':' — 1 aluno'):''}</button>${n==='pk8'&&c.prices.pk9>0?`<button class="pri" data-pk="pk9" style="width:100%;margin-top:6px">${t('enrollb')} ${en?'— crew of 2':'— dupla'}</button>`:''}`:`<button data-trial="1" data-trkeep="1" style="width:100%">${en?'Enrolment soon · free lesson':'Inscrições em breve · aula grátis'}</button>`}</div>`).join('');try{renderTrialBtn()}catch(e){};try{pkCarrossel(PK)}catch(e){}};
/* pacotes em carrossel: setas com avião visto de cima e atalhos por grupo */
const AVIAO='<svg viewBox="0 0 64 64"><path fill="currentColor" d="M32 3c2.2 0 3.6 3 3.6 7v14.5l22.4 13v5.2l-22.4-6.6V48l6.2 4.6V57L32 54.4 22.2 57v-4.4l6.2-4.6V36.1L6 42.7v-5.2l22.4-13V10c0-4 1.4-7 3.6-7z"/></svg>';
const pkCarrossel=PK=>{const tr=$('#packs'),pv=$('#pk-prev'),nx=$('#pk-next'),pos=$('#pk-pos'),gr=$('#pk-grp');if(!tr||!pv)return;
 pv.innerHTML=AVIAO.replace('<svg','<svg class="pl-l"');nx.innerHTML=AVIAO.replace('<svg','<svg class="pl-r"');
 const cards=[...tr.children],passo=()=>{const c=cards[0];return c?c.getBoundingClientRect().width+18:320};
 const idx=()=>Math.round(tr.scrollLeft/passo());
 const upd=()=>{const i=idx(),max=tr.scrollWidth-tr.clientWidth-4;pv.disabled=tr.scrollLeft<=4;nx.disabled=tr.scrollLeft>=max;
  const vis=Math.max(1,Math.round(tr.clientWidth/passo())),fim=tr.scrollLeft>=max;
  const c=fim?cards[cards.length-1]:cards[Math.min(i,cards.length-1)];const a1=Math.min(i+1,cards.length),a2=Math.min(i+vis,cards.length);pos.textContent=`${a1===a2?a1:a1+'–'+a2} / ${cards.length}`;
  const g=tr._g||(c&&c.dataset.g);gr.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.g===g))};
 pv.onclick=()=>tr.scrollBy({left:-passo(),behavior:'smooth'});nx.onclick=()=>tr.scrollBy({left:passo(),behavior:'smooth'});
 const gs=[...new Set(PK.map(p=>p[3]))];gr.innerHTML=gs.map(g=>`<button data-g="${g}">${t(g)}</button>`).join('');
 gr.querySelectorAll('button').forEach(b=>b.onclick=()=>{const k=cards.findIndex(c=>c.dataset.g===b.dataset.g);if(k<0)return;tr._g=b.dataset.g;clearTimeout(tr._gt);tr._gt=setTimeout(()=>{tr._g=null},900);tr.scrollTo({left:k*passo(),behavior:'smooth'});upd()});
 /* arrastar com o mouse (no celular já arrasta com o dedo) */
 let ax=null,as=0,mov=0;tr.onpointerdown=e=>{if(e.pointerType!=='mouse'||e.target.closest('button,a,input,ul'))return;ax=e.clientX;as=tr.scrollLeft;mov=0;tr.classList.add('arr');tr.setPointerCapture(e.pointerId)};
 tr.onpointermove=e=>{if(ax==null)return;const d=e.clientX-ax;mov=Math.max(mov,Math.abs(d));tr.scrollLeft=as-d};
 tr.onpointerup=tr.onpointercancel=e=>{if(ax==null)return;ax=null;tr.classList.remove('arr');const k=Math.round(tr.scrollLeft/passo());tr.scrollTo({left:k*passo(),behavior:'smooth'})};
 tr.onscroll=()=>{clearTimeout(tr._t);tr._t=setTimeout(upd,60)};window.addEventListener('resize',upd);upd()};

/* dialog */
const dlg=$('#dlg');const openD=(ti,h)=>{$('#dt').textContent=ti;$('#dbody').innerHTML=h;$$('#dbody [data-wm]').forEach(el=>el.style.backgroundImage=el.dataset.wm==='light'?wm('%23ffffff','%23000000'):wm());try{dlg.showModal()}catch(e){dlg.setAttribute('open','')}};
window.NEO_OPEND=(t,h)=>openD(t,h);window.NEO_LANG=()=>L;
const closeD=()=>{try{dlg.close()}catch(e){dlg.removeAttribute('open')}};
$('#dx').addEventListener('click',closeD);

/* matrícula */
$('#packs').addEventListener('click',e=>{const b=e.target.closest('[data-pk]');if(!b||!CF().vendas||!(CF().prices[b.dataset.pk]>0))return;
 openD(t('enroll')+' — '+t(b.dataset.pk),`<form id="fm"><label for="fn">${t('fn')}</label><input id="fn" required autocomplete="name"><label for="fe">${t('fe')}</label><input id="fe" type="email" required><label for="fc">${t('fc')}</label><input id="fc" inputmode="numeric" required><label for="fw">${t('fw')}</label><input id="fw" inputmode="tel"><label for="fa">${t('fa')}</label><input id="fa"><label for="fp1">${L==='en'?'Create a password (min. 6)':'Crie uma senha (mín. 6)'}</label><input id="fp1" type="password" minlength="6" autocomplete="new-password" required><label for="fp2">${L==='en'?'Repeat the password':'Repita a senha'}</label><input id="fp2" type="password" minlength="6" autocomplete="new-password" required><label style="display:flex;gap:10px;align-items:center;font-weight:400"><input type="checkbox" required style="width:20px;min-height:20px"> ${t('terms')}</label><button class="pri" id="fmb" style="width:100%;margin-top:16px">${t('topay')}</button><p id="fmm" class="bad" aria-live="polite" style="min-height:1.4em;margin:8px 0 0"></p></form>`);
 const pk=b.dataset.pk;
 $('#fm').addEventListener('submit',async ev=>{ev.preventDefault();const m=$('#fmm');m.textContent='';
  if($('#fp1').value!==$('#fp2').value){m.textContent=L==='en'?'The passwords do not match.':'As senhas não são iguais.';return}
  $('#fmb').disabled=true;m.className='note';m.textContent=L==='en'?'Sending…':'Enviando…';
  let r;try{r=await api('register',{name:$('#fn').value.trim(),email:$('#fe').value.trim(),cpf:$('#fc').value.trim(),wa:$('#fw').value.trim(),canac:$('#fa').value.trim(),pw:$('#fp1').value,pk})}catch(e){r={ok:false,err:'net'}}
  $('#fmb').disabled=false;m.className='bad';
  if(!r.ok){m.textContent={dup:L==='en'?'This e-mail is already registered. Use Sign in.':'Este e-mail já está cadastrado. Use Entrar.',closed:L==='en'?'Enrolment opens soon. Meanwhile, try the free lesson.':'As inscrições abrem em breve. Enquanto isso, experimente a aula grátis.',pwshort:ta('pwShort'),email:L==='en'?'Invalid e-mail.':'E-mail inválido.'}[r.err]||(L==='en'?'Could not send now. Check your connection and try again.':'Não foi possível enviar agora. Confira a internet e tente de novo.');return}
  if(r.pay&&r.pay.amount>0&&r.pay.key){payPanel(r.pay);return}
  $('#dbody').innerHTML=`<p class="ok">${t('recv')}</p><p>${t('payinfo')}</p><button class="pri" id="goal" style="width:100%">OK</button>`;
  $('#goal').addEventListener('click',()=>{closeD();location.hash='inicio'})})});

/* visualizador CBT */
let cv=null;
const openCBT=l=>{cv={l,p:0,i:1};openD(t('cbt')+' — '+x(l.n),`<div class="seg" id="cbtp" style="margin-bottom:12px">${l.cbt.parts.map((p,k)=>`<button data-cp="${k}">${L==='en'?p[3]:p[2]}</button>`).join('')}</div><div class="reader" id="rd" style="padding:0;min-height:0;background:#000"><div id="cbimg" role="img" style="width:min(100%,calc(62vh*4/3));aspect-ratio:4/3;margin:0 auto;background-size:100% 1000%;background-repeat:no-repeat"></div><div class="wm" data-wm="light" style="opacity:.45"></div></div><div class="row" style="justify-content:space-between;margin-top:12px"><button id="cbprev">‹ ${t('prev')}</button><span class="st" id="cbn"></span><button class="pri" id="cbnext">${t('next')} ›</button></div><div class="bar" style="margin-top:10px;height:6px"><i id="cbbar"></i></div><p class="note">${t('cbtnote')}</p>`);
 dlg.style.maxWidth='min(980px,96vw)';
 const rd=$('#rd');rd.addEventListener('contextmenu',ev=>ev.preventDefault());rd.addEventListener('dragstart',ev=>ev.preventDefault());
 $('#cbprev').addEventListener('click',()=>stepCBT(-1));$('#cbnext').addEventListener('click',()=>stepCBT(1));
 $('#cbtp').addEventListener('click',e=>{const b=e.target.closest('[data-cp]');if(b){cv.p=+b.dataset.cp;cv.i=1;showCBT()}});
 showCBT()};
const strip=(p,i)=>`${cv.l.cbt.dir}/${p[0]}-${Math.floor((i-1)/10)}.jpg`;
const showCBT=()=>{const p=cv.l.cbt.parts[cv.p],n=p[1],el=$('#cbimg');el.style.backgroundImage=`url("${strip(p,cv.i)}")`;el.style.backgroundPosition=`0 ${((cv.i-1)%10)/9*100}%`;
 $('#cbn').textContent=`${t('slide')} ${cv.i} / ${n}`;$('#cbbar').style.width=(cv.i/n*100)+'%';
 $$('#cbtp [data-cp]').forEach(b=>b.setAttribute('aria-selected',+b.dataset.cp===cv.p));
 $('#cbprev').disabled=cv.i===1&&cv.p===0;
 if(cv.i<n){const im=new Image();im.src=strip(p,cv.i+1)}};
const stepCBT=d=>{const parts=cv.l.cbt.parts;cv.i+=d;
 if(cv.i>parts[cv.p][1]){if(cv.p<parts.length-1){cv.p++;cv.i=1}else cv.i=parts[cv.p][1]}
 if(cv.i<1){if(cv.p>0){cv.p--;cv.i=parts[cv.p][1]}else cv.i=1}showCBT()};
document.addEventListener('keydown',e=>{if(!cv||!dlg.open)return;if(e.key==='ArrowRight'){e.preventDefault();stepCBT(1)}if(e.key==='ArrowLeft'){e.preventDefault();stepCBT(-1)}});
$('#dmax').addEventListener('click',()=>{const on=!dlg.classList.contains('max');dlg.classList.toggle('max',on);try{localStorage.setItem('neoMax',on?'1':'0')}catch(e){}$('#dmaxl').textContent=on?(L==='en'?'Restore':'Restaurar'):(L==='en'?'Maximize':'Maximizar')});
dlg.addEventListener('close',()=>{if(window.__trialLesson){window.__trialLesson=0;if(S.trial&&!S.trial.op&&!S.trial.asked&&S.trial.exp>Date.now()){S.trial.asked=1;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}setTimeout(()=>{try{window.NEO_OPINION()}catch(e){}},300)}}cv=null;dlg.style.maxWidth='';dlg.classList.remove('max');$('#dmax').hidden=true;try{window.HYD_NEO.hush();window.AC_NEO&&window.AC_NEO.hush();window.VENT_NEO&&window.VENT_NEO.hush();window.PRESS_NEO&&window.PRESS_NEO.hush();window.PNEU_NEO&&window.PNEU_NEO.hush();window.APU_NEO&&window.APU_NEO.hush();window.ELEC_NEO&&window.ELEC_NEO.hush();window.FUEL_NEO&&window.FUEL_NEO.hush();window.FCTL_NEO&&window.FCTL_NEO.hush();window.AFS_NEO&&window.AFS_NEO.hush();window.ENG_NEO&&window.ENG_NEO.hush();window.FIRE_NEO&&window.FIRE_NEO.hush();window.ICE_NEO&&window.ICE_NEO.hush();window.LG_NEO&&window.LG_NEO.hush();window.LT_NEO&&window.LT_NEO.hush();window.NEO_NEO&&window.NEO_NEO.hush();window.NAV_NEO&&window.NAV_NEO.hush();window.EFIS_NEO&&window.EFIS_NEO.hush();window.ECAM_NEO&&window.ECAM_NEO.hush();window.COMM_NEO&&window.COMM_NEO.hush();window.OXY_NEO&&window.OXY_NEO.hush();window.DOOR_NEO&&window.DOOR_NEO.hush();window.REC_NEO&&window.REC_NEO.hush();window.CAB_NEO&&window.CAB_NEO.hush();window.INTRO_NEO&&window.INTRO_NEO.hush();window.CALLOUT_NEO&&window.CALLOUT_NEO.hush();try{window.speechSynthesis&&speechSynthesis.cancel()}catch(e){};window.MCDU_SIM&&window.MCDU_SIM.hush()}catch(e){}});

/* área do aluno */
const wm=(c='%230a1c3a',st='none')=>{const s=`${curName()||'Aluno demonstração'} · CPF ***.***.***-** · NEOSIMBR`;const svg=`<svg xmlns='http://www.w3.org/2000/svg' width='470' height='200'><text x='10' y='120' transform='rotate(-20 235 100)' font-family='Inter' font-size='15' font-weight='600' fill='${c}' stroke='${st}' stroke-width='.6'>${esc(s).replace(/#/g,'%23')}</text></svg>`;return `url("data:image/svg+xml;utf8,${svg}")`};
const renderAluno=()=>{const p=pctTheory(),bd=blocksDone();
 {const box=$('#stprog');if(box){const u=cur(),P=window.NEO_PROG||{},en=L==='en',li=v=>v.endsWith(':')?`<li style="list-style:none;margin-inline-start:-18px;font-weight:600">${v}</li>`:`<li>${v}</li>`;
  const ks=!u?[]:u.role==='aluno'?[u.pk==='pk9'?'pk8':u.pk].filter(k=>P[k]):Object.keys(P);
  box.innerHTML=ks.map(k=>`<details class="card" style="margin:0 0 20px"${u&&u.role==='aluno'?' open':''}><summary style="cursor:pointer"><b>📋 ${en?'Your detailed syllabus':'Seu programa detalhado'} — ${esc(t(k))}</b></summary><ul style="margin:12px 0 0">${P[k][en?1:0].map(li).join('')}</ul><p class="note" style="margin:10px 0 0">${en?'Content for enrolled students only. Please do not share.':'Conteúdo exclusivo para alunos matriculados. Não compartilhe.'}</p></details>`).join('')}}
 $('#hello').textContent=curName()?t('hello')+curName().split(' ')[0]:t('student');$('#pct').textContent=p+'%';$('#pbar').style.width=p+'%';
 {const mc=$('#mcdusim');const card=mc&&mc.closest('.card');if(card)card.hidden=!ent().all&&!ent().mcdu}
 $('#stblocks').innerHTML=B.map((b,bi)=>{const open=bi<=bd||!!b.free,done=blockDone(bi);
  if(!blkOk(b)){const so=simOk()&&window.SIM_SESS?window.SIM_SESS.blockHTML(bi,SCTX(),mySigned()):'';return `<details class="bd"${so?' open':''}><summary><span class="code">${b.code}</span><h3 style="flex:1 1 200px">${bi+1}. ${x(b.name)}</h3><span class="busy st">🔒 ${L==='en'?'Not in your package':'Não incluído no seu pacote'}</span></summary><div class="in"><p class="note" style="margin:0">${L==='en'?'This module is not part of your package.':'Este módulo não faz parte do seu pacote.'} <button data-trbuy="1" style="margin-left:6px">${L==='en'?'See packages':'Ver pacotes'}</button></p></div>${so}</details>`}
  const neoOnly=ent().neo&&!ent().all&&!(ent().b||[]).includes(b.id);
  let inner;
  if(bi===0)inner=b.lessons.map((l,i)=>{if(neoOnly&&!(l.pk||[]).includes('pk5'))return '';const ok=PR().ok['sis-'+i];return `<div class="les"><span>${l.ata?`<span class="pill" style="font-weight:700">ATA ${l.ata}</span> `:''}<b>${x(l.n)}</b>${l.neo?` <span class="pill p-ok">${t('neo')}</span>`:` <span class="pill">${L==='en'?'in production':'em produção'}</span>`}${l.quiz?`<br><span class="${ok?'ok':'busy'}" style="font-size:14px">${ok?t('done'):lessonPool(l).length+' '+(L==='en'?'questions':'perguntas')}</span>`:''}</span><span class="row">${l.neo?(pkOk(l)?`<button class="pri" data-neo="0-${i}">${t('neo')}</button>`:`<span class="pill">🔒 ${L==='en'?'MCC or NEO package':'Pacote MCC ou NEO'}</span>`):''}${l.cbt&&cur()&&cur().role==='admin'?`<button data-read="0-${i}">${t('cbtold')}</button>`:''}${l.quiz?`<button class="${ok?'':'pri'}" data-quiz="0-${i}">${ok?t('redo'):t('doquiz')}</button>`:''}</span></div>`}).join('')+(neoOnly?'':`<div class="les"><b>${t('blockquiz')} (${blockQN(bi)})</b><button class="${done?'':'pri'}" data-quiz="${bi}-q">${done?t('redo'):t('doquiz')}</button></div>`);
  else inner=b.lessons.map((l,i)=>neoOnly&&!(l.pk||[]).includes('pk5')?'':`<div class="les"><span><b>${x(l.n)}</b>${l.neo?` <span class="pill p-ok">${t('neo')}</span>`:` <span class="pill">${L==='en'?'in production':'em produção'}</span>`}</span><span class="row">${l.neo?((open||(cur()&&cur().role!=='aluno'))&&pkOk(l)?`<button class="pri" data-neo="${bi}-${i}">${t('neo')}</button>`:`<span class="pill">🔒</span>`):''}</span></div>`).join('')+(neoOnly?'':`<div class="les"><b>${t('blockquiz')} (${blockQN(bi)})</b><button class="${done?'':'pri'}" data-quiz="${bi}-q">${done?t('redo'):t('doquiz')}</button></div>`);
  const freeB=!!b.free;const open2=open||freeB;
  return `<details class="bd"${open2&&!done?' open':''}><summary><span class="code">${b.code}</span><h3 style="flex:1 1 200px">${bi+1}. ${x(b.name)}</h3><span class="${done?'ok':'busy'} st">${done?t('done'):open?'':t('locked')}</span></summary>${open2||(cur()&&cur().role!=='aluno')?`<div class="in">${inner}${!done?`<p style="margin:14px 0 0"><button data-demo="${bi}">${t('demofin')}</button></p>`:''}</div>`:''}${!simOk()?'':window.SIM_SESS&&!freeB?window.SIM_SESS.blockHTML(bi,SCTX(),mySigned()):`<div class="prac">✈ <b>${x(b.practice)}</b></div>`}</details>`}).join('');
};
$('#mcdusim')&&$('#mcdusim').addEventListener('click',()=>{const S_=window.MCDU_SIM;openD(S_.title(L),'<div id="neo"></div>');dlg.style.maxWidth='min(1180px,98vw)';let mx='1';try{mx=localStorage.getItem('neoMax')||'1'}catch(e){}dlg.classList.toggle('max',mx==='1');$('#dmax').hidden=false;$('#dmaxl').textContent=mx==='1'?(L==='en'?'Restore':'Restaurar'):(L==='en'?'Maximize':'Maximizar');S_.open($('#neo'),L);});
/* quiz do bloco: sorteia 3 perguntas de cada aula/capítulo (NOR_DATA, callouts, SYS_QZ + quiz do capítulo), em ordem aleatória */
function lessonPool(l){let p=[];if(/^ing\d+$/.test(l.neo||'')&&window.ING_NEO)return ING_NEO.qz(l.neo);if(/^esp\d+$/.test(l.neo||'')&&window.ESP_NEO)return ESP_NEO.qz(l.neo);if(/^(nor|ano|crm)\d+$/.test(l.neo||'')&&window.NOR_DATA&&NOR_DATA[l.neo])p=p.concat(NOR_DATA[l.neo].ex||[]);else if(l.neo==='callo'&&window.CALLOUT_NEO&&CALLOUT_NEO._qz)p=p.concat(CALLOUT_NEO._qz());else{p=p.concat(l.quiz||[]);if(window.SYS_QZ&&SYS_QZ[l.neo])p=p.concat(SYS_QZ[l.neo])}return p}
function lessonQ(l){const p=lessonPool(l).slice();for(let i=p.length-1;i>0;i--){const r=Math.floor(Math.random()*(i+1));[p[i],p[r]]=[p[r],p[i]]}return p.length?p:(l.quiz||[])}
function blockQN(bi){let n=0;B[bi].lessons.forEach(l=>{n+=Math.min(3,lessonPool(l).length)});return n||(B[bi].quiz||[]).length}
function blockQ(bi){const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const r=Math.floor(Math.random()*(i+1));[a[i],a[r]]=[a[r],a[i]]}return a};let out=[];
 B[bi].lessons.forEach(l=>{const pool=lessonPool(l);if(pool.length)out=out.concat(sh(pool).slice(0,3))});
 return out.length?sh(out):(B[bi].quiz||[])}
document.addEventListener('click',e=>{const sy=e.target.closest('[data-say]');if(sy){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(sy.dataset.say);u.lang=sy.dataset.lang||'en-US';speechSynthesis.speak(u)}catch(er){}}});
$('#stblocks').addEventListener('click',e=>{const pb=e.target.closest('[data-pre]');if(pb&&window.SIM_SESS){const i=+pb.dataset.pre;openD((L==='en'?'Pre-briefing — Session ':'Pré-briefing — Sessão ')+(i+1)+': '+SIM_SESS.title(i,L),SIM_SESS.preHTML(i,SCTX()));return}
 const r=e.target.closest('[data-read]'),q=e.target.closest('[data-quiz]'),d=e.target.closest('[data-demo]');
 const nb=e.target.closest('[data-neo]');if(nb){const[nbi,nli]=nb.dataset.neo.split('-').map(Number);if(!pkOk(B[nbi].lessons[nli]))return;const NM={ac:window.AC_NEO,vent:window.VENT_NEO,press:window.PRESS_NEO,pneu:window.PNEU_NEO,apu:window.APU_NEO,elec:window.ELEC_NEO,fuel:window.FUEL_NEO,fctl:window.FCTL_NEO,afs:window.AFS_NEO,eng:window.ENG_NEO,fire:window.FIRE_NEO,ice:window.ICE_NEO,lg:window.LG_NEO,lt:window.LT_NEO,neo:(window.NOR_NEO&&window.NOR_DATA&&window.NOR_DATA.neo1?window.NOR_NEO.for('neo1'):window.NEO_NEO),nav:window.NAV_NEO,efis:window.EFIS_NEO,ecam:window.ECAM_NEO,comm:window.COMM_NEO,oxy:window.OXY_NEO,door:window.DOOR_NEO,rec:window.REC_NEO,cab:window.CAB_NEO,intro:window.INTRO_NEO,callo:window.CALLOUT_NEO}[B[nbi].lessons[nli].neo]||(/^ing\d+$/.test(B[nbi].lessons[nli].neo||'')&&window.ING_NEO?window.ING_NEO.for(B[nbi].lessons[nli].neo):null)||(/^esp\d+$/.test(B[nbi].lessons[nli].neo||'')&&window.ESP_NEO?window.ESP_NEO.for(B[nbi].lessons[nli].neo):null)||(/^(nor|ano|crm)\d+$/.test(B[nbi].lessons[nli].neo||'')&&window.NOR_NEO?window.NOR_NEO.for(B[nbi].lessons[nli].neo):null)||window.HYD_NEO;window.__neo=NM;openD(NM.title(L),'<div id="neo"></div>');dlg.style.maxWidth='min(1180px,98vw)';let mx='1';try{mx=localStorage.getItem('neoMax')||'1'}catch(e){}dlg.classList.toggle('max',mx==='1');$('#dmax').hidden=false;$('#dmaxl').textContent=mx==='1'?(L==='en'?'Restore':'Restaurar'):(L==='en'?'Maximize':'Maximizar');NM.open($('#neo'),L);return}
 if(d){PR().bd[B[+d.dataset.demo].id]=1;save();renderAll();return}
 if(r){const[bi,li]=r.dataset.read.split('-').map(Number),l=B[bi].lessons[li];
  if(l.cbt){openCBT(l);return}
  openD(t('lesson')+' — '+x(l.n),`<div class="reader" id="rd"><div class="wm" data-wm="dark"></div><h3>${x(l.n)}</h3><p class="note">${x(B[bi].name)}</p><p>${t('reader')}</p><p class="note">${t('wmnote')}</p></div>`);
  $('#rd').addEventListener('contextmenu',ev=>ev.preventDefault());$('#rd').addEventListener('copy',ev=>ev.preventDefault())}
 if(q){const[bs,ls]=q.dataset.quiz.split('-'),bi=+bs,qs=ls==='q'?blockQ(bi):lessonQ(B[bi].lessons[+ls]),title=ls==='q'?t('blockquiz')+' — '+x(B[bi].name):x(B[bi].lessons[+ls].n);
  const ord=qs.map(qq=>{const o=qq.o.map((_,j)=>j);for(let i=o.length-1;i>0;i--){const r=Math.floor(Math.random()*(i+1));[o[i],o[r]]=[o[r],o[i]]}return o});
  openD('Quiz — '+title,`<p class="note" style="margin-top:0">${qs.length} ${L==='en'?'questions · pass mark 80% · explanation after checking':'perguntas · aprovação com 80% · explicação depois de corrigir'}</p><form id="qz">${qs.map((qq,k)=>`<fieldset class="q" id="qf${k}" style="border:0;padding:0"><legend style="font-weight:600;margin-bottom:6px">${k+1}. ${x(qq.q)}</legend>${ord[k].map(j=>`<label data-j="${j}"><input type="radio" name="q${k}" value="${j}" required> ${x(qq.o[j])}</label>`).join('')}<p class="qe note" hidden style="margin:4px 0 0"></p></fieldset>`).join('')}<button class="pri" style="width:100%">${t('check')}</button><p id="qr" aria-live="polite"></p></form>`);
  $('#qz').addEventListener('submit',ev=>{ev.preventDefault();const f=new FormData(ev.target);let hit=0;
   qs.forEach((qq,k)=>{const ch=+f.get('q'+k),ok=ch===qq.a;if(ok)hit++;const fs=$('#qf'+k);fs.querySelectorAll('label').forEach(lb=>{const j=+lb.dataset.j;lb.style.background=j===qq.a?'rgba(47,212,122,.18)':(j===ch?'rgba(255,77,77,.16)':'');lb.style.borderRadius='8px'});const e=fs.querySelector('.qe');e.hidden=false;e.innerHTML=`<b class="${ok?'ok':'bad'}">${ok?(L==='en'?'Correct.':'Certo.'):(L==='en'?'Wrong.':'Errado.')}</b> ${qq.e?x(qq.e):''}`});
   const pct=Math.round(hit/qs.length*100);
   if(pct>=80){if(ls==='q')PR().bd[B[bi].id]=1;else PR().ok['sis-'+ls]=1;save();renderAll();$('#qr').innerHTML=`<span class="ok">${t('pass')} ${hit}/${qs.length} (${pct}%)</span>`}
   else $('#qr').innerHTML=`<span class="bad">${hit} ${t('of')} ${qs.length} (${pct}%) — ${L==='en'?'80% needed. Review and try again.':'precisa de 80%. Revise e tente de novo.'}</span>`})}});
$('#reset').addEventListener('click',()=>{try{localStorage.removeItem(KEY);localStorage.removeItem('neosimbr-demo')}catch(e){}location.reload()});

/* agenda */
const TIMES=['08:00','10:00','14:00','16:00','19:00'];
const DN={pt:['dom','seg','ter','qua','qui','sex','sáb'],en:['Sun','Mon','Tue','Wed','Thu','Fri','Sat']};
const PER=['morning','afternoon','night'];
const per=tm=>tm<'12'?'morning':tm<'18'?'afternoon':'night';
const today=new Date();today.setHours(0,0,0,0);
const dayList=Array.from({length:14},(_,i)=>{const d=new Date(today);d.setDate(d.getDate()+i+1);return d});
const dkey=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const dshort=d=>L==='en'?`${DN.en[d.getDay()]} ${String(d.getMonth()+1).padStart(2,'0')}/${String(d.getDate()).padStart(2,'0')}`:`${DN.pt[d.getDay()]} ${String(d.getDate()).padStart(2,'0')}/${String(d.getMonth()+1).padStart(2,'0')}`;
const fmt=k=>{const[y,m,d]=k.split('|')[0].split('-');return `${dshort(new Date(+y,m-1,+d))} ${t('at')} ${k.split('|')[1]}`};
S.av=S.av||{};S.pairs=S.pairs||[];
S.asg=S.asg||{};S.per=S.per||2;if(S.alt===undefined)S.alt=true;S.me=S.me||(S.pairs[0]?S.pairs[0].id:0);
const pairBy=id=>S.pairs.find(p=>p.id===id);
const blkOf=p=>p.id===S.me?blocksDone():p.blk;
const mineK=p=>Object.keys(S.asg).filter(k=>S.asg[k].p===p.id).sort();
const nthOf=(p,k)=>p.done+mineK(p).indexOf(k);
const roles=(p,k)=>S.alt&&nthOf(p,k)%2?[p.b,p.a]:[p.a,p.b];
const pracOf=(p,k)=>Math.min(SSN(),nthOf(p,k)+1);
const unlN=p=>p.id===S.me&&window.SIM_SESS?SIM_SESS.unlocked(SCTX()):[0,2,5,9,10][Math.min(4,p.blk||0)];
const sessLab=(p,k)=>{const n=pracOf(p,k);return (L==='en'?'Session ':'Sessão ')+n+(window.SIM_SESS?' — '+SIM_SESS.title(n-1,L):'')};
const need=p=>Math.min(unlN(p),p.done+1)-p.done-mineK(p).length;
const distribute=()=>{Object.keys(S.asg).forEach(k=>{if(S.asg[k].st==='of')delete S.asg[k]});
 Object.keys(S.av).filter(k=>S.av[k]&&!S.asg[k]).sort().forEach(k=>{const day=k.split('|')[0],pd=per(k.split('|')[1]);
  const cand=S.pairs.map(p=>{const n=need(p);if(n<=0||p.dec.includes(k)||mineK(p).some(z=>z.startsWith(day)))return null;return {p,sc:(p.pref===pd?100:0)+n*10-p.done}}).filter(Boolean).sort((a,b)=>b.sc-a.sc);
  if(cand.length)S.asg[k]={p:cand[0].p.id,st:'of'}});save();renderAgenda()};
let tab='dupla';
/* horários que o Cessna 172 já ocupou (vêm do servidor); a sessão do A320 dura 2 h */
const c172De=k=>{const t=Date.parse(k.replace('|','T')+':00-03:00');return (S.c172||[]).find(z=>{const u=Date.parse(z.h+':00-03:00');return t<u+z.d*36e5&&u<t+72e5})};
const renderAgenda=()=>{try{applyRole()}catch(e){}
 $('#tb-dupla').setAttribute('aria-selected',tab==='dupla');$('#tb-inst').setAttribute('aria-selected',tab==='inst');$('#ag-dupla').hidden=tab!=='dupla';$('#ag-inst').hidden=tab!=='inst';
 $('#pp').innerHTML=PER.map(o=>`<option value="${o}">${t(o)}</option>`).join('');
 $('#avt').innerHTML=`<tr><th>${t('day')}</th>${TIMES.map(tm=>`<th>${tm}</th>`).join('')}</tr>`+dayList.map(d=>{const k=dkey(d);return `<tr><th style="text-align:start">${dshort(d)}</th>${TIMES.map(tm=>{const sk=k+'|'+tm,as=S.asg[sk],cz=!as&&!S.av[sk]&&c172De(sk);if(cz)return `<td><button disabled title="${L==='en'?'Booked on the Cessna 172 schedule':'Marcado na agenda do Cessna 172'}" style="background:#b3261e;border-color:#b3261e;color:#fff;opacity:1">C172</button></td>`;return `<td><button data-av="${sk}" aria-pressed="${!!S.av[sk]}" class="${as?'as':''}">${as?'D'+as.p:S.av[sk]?t('free'):'—'}</button></td>`}).join('')}</tr>`}).join('');
 $('#pairs').innerHTML=`<tr><th>${t('crew')}</th><th>${t('st1')}</th><th>${t('st2')}</th><th>${t('period')}</th><th>${t('prog2')}</th><th></th></tr>`+S.pairs.map(p=>`<tr><td><b>D${p.id}</b></td><td>${esc(p.a)}</td><td>${esc(p.b)}</td><td><select data-pref="${p.id}" style="min-height:36px">${PER.map(o=>`<option value="${o}"${o===p.pref?' selected':''}>${t(o)}</option>`).join('')}</select></td><td>${unlN(p)}/${SSN()} · ${p.done}/${SSN()}</td><td><button data-rmp="${p.id}" style="min-height:36px">${t('remove')}</button></td></tr>`).join('');
 $('#per').value=S.per;$('#alt').checked=S.alt;
 const ks=Object.keys(S.asg).sort();
 $('#esc').innerHTML=ks.length?ks.map(k=>{const a=S.asg[k],p=pairBy(a.p);if(!p)return '';const[pf,pm]=roles(p,k);return `<li><span><b>${fmt(k)}</b> — D${p.id} · ${sessLab(p,k)}<br><span class="note" style="margin:0">PF ${esc(pf)} · PM ${esc(pm)}</span></span><span class="pill ${a.st==='ok'?'p-ok':'p-of'}">${a.st==='ok'?t('confirmed'):t('offered')}</span></li>`}).join(''):`<li><span class="busy">${t('noslots')}</span></li>`;
 $('#me').innerHTML=S.pairs.map(p=>`<option value="${p.id}"${p.id===S.me?' selected':''}>D${p.id} — ${esc(p.a)} &amp; ${esc(p.b)}</option>`).join('');
 const p=pairBy(S.me);if(!p){$('#offers').innerHTML='';$('#confs').innerHTML='';renderSheet();return}
 $('#mestat').textContent=`${unlN(p)}/${SSN()} ${L==='en'?'sessions unlocked':'sessões liberadas'} · ${p.done}/${SSN()} ${t('sessdone')}`;
 const mk=mineK(p),line=(k,btn)=>{const[pf,pm]=roles(p,k);return `<li><span><b>${fmt(k)}</b> · ${sessLab(p,k)}<br><span class="note" style="margin:0">PF ${esc(pf)} · PM ${esc(pm)} · ${t('sess')}</span></span>${btn}</li>`};
 const of=mk.filter(k=>S.asg[k].st==='of'),ok=mk.filter(k=>S.asg[k].st==='ok');
 $('#offers').innerHTML=of.length?of.map(k=>line(k,`<span class="row"><button class="pri" data-ok="${k}">${t('confirm')}</button><button data-no="${k}">${t('cant')}</button></span>`)).join(''):`<li><span class="busy">${need(p)<=0&&unlN(p)<=p.done?t('needblock'):t('nooffer')}</span></li>`;
 $('#confs').innerHTML=ok.length?ok.map(k=>line(k,`<button data-no="${k}">${t('cancel')}</button>`)).join(''):`<li><span class="busy">${t('noconf')}</span></li>`;renderSheet()};
let FS={p:0,n:1};
const renderSheet=()=>{const el=$('#ficha');if(!el||!window.SIM_SESS)return;{const u=cur();if(!u||u.role==='aluno'){el.innerHTML='';const pl=$('#planos');if(pl)pl.innerHTML='';return}}if(!pairBy(FS.p)&&S.pairs[0]){FS.p=S.pairs[0].id;FS.n=Math.min(SSN(),S.pairs[0].done+1)}const ST=window.SKILL_TEST,pp=pairBy(FS.p)||S.pairs[0];el.innerHTML=(ST?`<p style="margin:0 0 10px"><button type="button" data-stguide="1">📘 ${L==='en'?'A320 Skill Test — examiner guide':'Skill Test A320 — guia do examinador'}</button></p>`:'')+SIM_SESS.sheetHTML(SCTX(),S.pairs,FS)+(ST&&pp&&FS.n===SSN()?ST.sheetHTML(L,pp,curSheet().st):'');const pl=$('#planos');if(pl)pl.innerHTML=window.LESSON_PLANS?LESSON_PLANS.html(SCTX()):`<p class="note">${L==='en'?'Loading…':'Carregando…'}</p>`};
document.addEventListener('click',e=>{const g=e.target.closest('[data-stguide]'),pr=e.target.closest('[data-stprint]');if(!g&&!pr||!window.SKILL_TEST)return;{const u=cur();if(!u||u.role==='aluno')return}
 if(pr){if(!SKILL_TEST.printGuide(L))alert(L==='en'?'Allow pop-ups to print.':'Permita pop-ups para imprimir.');return}
 openD(L==='en'?'A320 Skill Test — examiner guide':'Skill Test A320 — guia do examinador',SKILL_TEST.guideHTML(L)+`<p><button type="button" data-stprint="1">🖨 ${L==='en'?'Print guide':'Imprimir guia'}</button></p>`);dlg.style.maxWidth='min(980px,98vw)'});
const curSheet=()=>{S.sheets=S.sheets||{};const a=S.sheets[FS.p]=S.sheets[FS.p]||{};return a[FS.n]=a[FS.n]||{fx:{},g:{a:{},b:{}},nt:''}};
window.NEO_DBG={SCTX:()=>SCTX(),PR:()=>PR(),S:()=>S,save:()=>save(),distribute:()=>distribute(),pairBy:i=>pairBy(i),mineK:p=>mineK(p),sessLab:(p,k)=>sessLab(p,k),renderSheet:()=>renderSheet(),curSheet:()=>curSheet(),mySigned:()=>mySigned(),setFS:v=>{FS=v},renderAll:()=>renderAll()};
document.addEventListener('change',e=>{if(!e.target.closest('#ficha'))return;const t_=e.target;
 if(t_.id==='fh-p'){FS.p=+t_.value;const p=pairBy(FS.p);FS.n=Math.min(SSN(),(p?p.done:0)+1);renderSheet();return}
 if(t_.id==='fh-n'){FS.n=+t_.value;renderSheet();return}
 const sh=curSheet();if(t_.dataset.st){const[w,c]=t_.dataset.st.split('|');sh.st=sh.st||{a:{},b:{}};sh.st[w]=sh.st[w]||{};if(t_.value)sh.st[w][c]=t_.value;else delete sh.st[w][c];save();renderSheet();return}if(t_.dataset.stprof!=null){sh.st=sh.st||{a:{},b:{}};sh.st.prof=t_.value;save();return}if(t_.dataset.fx!=null){sh.fx[t_.dataset.fx]=t_.checked}if(t_.dataset.gr){const[w,k]=t_.dataset.gr.split('|');sh.g[w][k]=t_.value}if(t_.id==='fh-nt')sh.nt=t_.value;save()});
document.addEventListener('click',e=>{if(!e.target.closest('#fh-sign'))return;const sh=curSheet();const nt=$('#fh-nt');if(nt)sh.nt=nt.value;const wasS=sh.signed;sh.signed=true;sh.date=new Date().toLocaleDateString(L==='en'?'en-GB':'pt-BR');sh.avg=SIM_SESS.avgOf(sh.g);sh.by=cur()?cur().name:'';const p=pairBy(FS.p);if(p&&!wasS){const nd=Object.keys(S.sheets[FS.p]).filter(n=>S.sheets[FS.p][n].signed).length;p.done=Math.max(p.done,nd);const kk=mineK(p).find(k=>S.asg[k].st==='ok');if(kk)delete S.asg[kk]}save();renderAgenda();try{renderAluno()}catch(er){}});
$('#tb-dupla').addEventListener('click',()=>{tab='dupla';renderAgenda()});
$('#tb-inst').addEventListener('click',()=>{const u=cur();if(!u||u.role==='aluno')return;tab='inst';renderAgenda()});
$('#me').addEventListener('change',e=>{S.me=+e.target.value;save();renderAgenda()});
$('#per').addEventListener('change',e=>{S.per=Math.max(1,+e.target.value||1);save();renderAgenda()});
$('#alt').addEventListener('change',e=>{S.alt=e.target.checked;save();renderAgenda()});
$('#dist').addEventListener('click',distribute);
$('#clr').addEventListener('click',()=>{Object.keys(S.asg).forEach(k=>{if(S.asg[k].st==='of')delete S.asg[k]});save();renderAgenda()});
$('#addp').addEventListener('submit',e=>{e.preventDefault();const id=Math.max(0,...S.pairs.map(p=>p.id))+1;S.pairs.push({id,a:$('#pa').value.trim(),b:$('#pb').value.trim(),pref:$('#pp').value,blk:0,done:0,dec:[]});e.target.reset();save();renderAgenda()});
document.addEventListener('change',e=>{const sp=e.target.closest('[data-pref]');if(sp){pairBy(+sp.dataset.pref).pref=sp.value;save()}});
document.addEventListener('click',e=>{const av=e.target.closest('[data-av]'),rp=e.target.closest('[data-rmp]'),okb=e.target.closest('[data-ok]'),no=e.target.closest('[data-no]'),go=e.target.closest('[data-go]'),lg=e.target.closest('[data-lang]');
 if(av){const k=av.dataset.av;if(S.av[k]){delete S.av[k];delete S.asg[k]}else S.av[k]=1;save();renderAgenda()}
 if(rp){const id=+rp.dataset.rmp;S.pairs=S.pairs.filter(p=>p.id!==id);Object.keys(S.asg).forEach(k=>{if(S.asg[k].p===id)delete S.asg[k]});if(S.me===id)S.me=S.pairs[0]?.id||0;save();renderAgenda()}
 if(okb){S.asg[okb.dataset.ok].st='ok';save();renderAgenda()}
 if(no){const k=no.dataset.no,a=S.asg[k],p=pairBy(a.p);p.dec.push(k);delete S.asg[k];distribute()}
 if(go)location.hash=go.dataset.go;
 if(lg){L=lg.dataset.lang;S.lang=L;save();applyLang()}});

/* idioma */
const applyLang=()=>{document.documentElement.lang=L==='en'?'en':'pt-BR';
 $$('[data-i]').forEach(el=>el.textContent=t(el.dataset.i));$$('[data-ip]').forEach(el=>el.placeholder=t(el.dataset.ip));
 $$('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===L));renderAll()};
const renderAll=()=>{drawND();renderInfo();renderAluno();renderAgenda();try{renderTrialBtn()}catch(e){}try{renderWho();renderAdmin();if(location.hash==='#entrar')renderGate()}catch(e){}};

/* carregamento */
const runLoad=(id,steps,ms)=>{const ov=$('#'+id),pre=id.slice(0,2),tx=$('#'+pre+'-t'),p=$('#'+pre+'-p'),b=$('#'+pre+'-b');
 ov.hidden=false;ov.classList.remove('out');let t0=null,end=false;
 const fin=()=>{if(end)return;end=true;b.style.width='100%';p.textContent='100%';setTimeout(()=>{ov.classList.add('out');setTimeout(()=>{ov.hidden=true},600)},250)};
 const tick=ts=>{if(end)return;t0??=ts;const k=Math.min(1,(ts-t0)/ms),v=Math.round(k*100);b.style.width=v+'%';p.textContent=v+'%';tx.textContent=steps.at(Math.min(steps.length-1,Math.floor(k*steps.length)));k<1?requestAnimationFrame(tick):fin()};
 requestAnimationFrame(tick);return fin};
applyLang();
const skipSplash=runLoad('splash',t('sp'),3200);
$('#skip').addEventListener('click',skipSplash);
let alunoLoaded=false;

/* ===== login, perfis e administrador (protótipo: dados só neste navegador) ===== */
const TA={login:['Entrar','Sign in'],logout:['Sair','Sign out'],email:['E-mail','E-mail'],pass:['Senha','Password'],forgot:['Esqueci minha senha','Forgot my password'],
 forgotMsg:['Fale com a NEOSIMBR pelo WhatsApp ou e-mail: o administrador cria uma nova senha para você.','Contact NEOSIMBR by WhatsApp or e-mail: the administrator will set a new password for you.'],
 badLogin:['E-mail ou senha incorretos.','Wrong e-mail or password.'],pendLogin:['Seu cadastro está aguardando a confirmação do pagamento. Assim que for confirmado, o acesso é liberado.','Your registration is awaiting payment confirmation. Access is unlocked once it is confirmed.'],offLogin:['Este usuário está desativado. Fale com a NEOSIMBR.','This user is deactivated. Contact NEOSIMBR.'],netLogin:['Sem conexão com o servidor. Confira a internet e tente de novo.','Cannot reach the server. Check your connection and try again.'],gateT:['Entre para continuar','Sign in to continue'],
 gateP:['A Área do aluno e a Agenda do simulador são só para alunos e instrutores cadastrados.','The Student area and Simulator schedule are for registered students and instructors only.'],
 demoAcc:['Contas de demonstração','Demo accounts'],noPerm:['Seu perfil não tem acesso a esta página.','Your profile has no access to this page.'],
 r_aluno:['Aluno','Student'],r_instr:['Instrutor','Instructor'],r_admin:['Administrador','Administrator'],
 admT:['Painel do Administrador','Administrator panel'],admP:['Cadastre alunos e instrutores, forme as duplas PF/PM e defina o pacote de cada aluno.','Register students and instructors, form PF/PM crews and set each student package.'],
 admNote:['Os dados ficam na planilha NEOSIMBR do Google Drive do administrador; as senhas ficam guardadas com criptografia (hash). Quem se cadastra aparece como "Aguardando pagamento": use Liberar depois de confirmar o pagamento.','Data lives in the administrator\'s NEOSIMBR Google Sheet; passwords are stored hashed. New sign-ups show as "Awaiting payment": use Unlock once payment is confirmed.'],
 newU:['Novo usuário','New user'],exp:['Exportar Excel','Export Excel'],imp:['Importar Excel / CSV','Import Excel / CSV'],copyT:['Copiar planilha','Copy sheet'],
 copied:['Copiado! Cole no Excel (Ctrl+V).','Copied! Paste into Excel (Ctrl+V).'],search:['Buscar nome ou e-mail…','Search name or e-mail…'],all:['Todos','All'],
 name:['Nome','Name'],role:['Perfil','Profile'],pkg:['Pacote','Package'],pair:['Dupla','Crew'],seat:['Assento inicial','Starting seat'],prog:['Progresso','Progress'],status:['Status','Status'],
 active:['Ativo','Active'],inactive:['Desativado','Deactivated'],edit:['Editar','Edit'],del:['Excluir','Delete'],resetpw:['Nova senha','New password'],toggle:['Ativar/Desativar','Activate/Deactivate'],
 save:['Salvar','Save'],none:['—','—'],newPair:['Nova dupla','New crew'],pwHint:['Deixe em branco para manter a senha atual.','Leave blank to keep the current password.'],
 dupEmail:['Já existe um usuário com esse e-mail.','A user with this e-mail already exists.'],seatTaken:['Esse assento da dupla já está ocupado.','That crew seat is already taken.'],
 pwShort:['A senha precisa ter pelo menos 6 caracteres.','Password needs at least 6 characters.'],confirmDel:['Excluir este usuário? Clique de novo para confirmar.','Delete this user? Click again to confirm.'],
 impDone:['Importação concluída','Import complete'],impNew:['novos','new'],impUpd:['atualizados','updated'],impPw:['Senhas temporárias criadas (copie e envie a cada aluno):','Temporary passwords created (copy and send to each student):'],
 stA:['Alunos ativos','Active students'],stI:['Instrutores','Instructors'],stD:['Duplas','Crews'],hello2:['Olá','Hello'],
 saveFail:['O navegador não permitiu salvar o arquivo. Use "Copiar planilha".','The browser did not allow saving the file. Use "Copy sheet".'],
 xlsxLoad:['Carregando leitor de planilhas…','Loading spreadsheet reader…'],tpl:['Colunas: Nome, Email, Perfil (aluno/instrutor/admin), Pacote, Dupla, Assento (PF/PM), Ativo (sim/não), Senha (opcional).','Columns: Name, Email, Profile (student/instructor/admin), Package, Crew, Seat (PF/PM), Active (yes/no), Password (optional).']};
const ta=k=>TA[k]?TA[k][L==='en'?1:0]:k;
const PKS=['pk1','pk2','pk3','pk4','pk5','pk6','pk7','pk8','pk9','pk10'];
const sha=async s=>{try{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode('neosimbr:'+s));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}catch(e){return 'p:'+s}};
const genPw=()=>Array.from(crypto.getRandomValues(new Uint8Array(6)),n=>'abcdefghjkmnpqrstuvwxyz23456789'[n%31]).join('');
/* servidor: estado, gravação e atualização */
const applyState=st=>{if(!st)return;setTimeout(()=>{try{loadPack()}catch(e){}},0);S.users=st.users||[];S.prog=st.prog||{};const ag=st.agenda||{};S.pairs=ag.pairs||[];S.av=ag.av||{};S.asg=ag.asg||{};S.per=ag.per||2;S.alt=ag.alt!==false;S.sheets=st.sheets||{};S.c172=st.c172||[];S.enrN=st.enrN||0;if(st.cfg)S.cfg=st.cfg;if(st.left!=null)S.left=st.left;S.sess=st.me;S._del=[];
 const u=cur();if(u&&u.role==='aluno'&&u.pair)S.me=u.pair;else if(!pairBy(S.me))S.me=S.pairs[0]?S.pairs[0].id:0;
 sent=snap();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const part=()=>{const u=cur();if(!u)return{};const P={agenda:{pairs:S.pairs,av:S.av,asg:S.asg,per:S.per,alt:S.alt}};
 if(u.role==='aluno'){P.prog={[u.id]:S.prog[u.id]||{ok:{},bd:{}}};P.users=[{id:u.id,fin:u.fin||null}]}
 else{P.sheets=S.sheets||{};if(S.prog[u.id])P.prog={[u.id]:S.prog[u.id]};if(u.role==='admin'){P.users=(S.users||[]).map(x=>({id:x.id,name:x.name,email:x.email,role:x.role,pk:x.pk,pair:x.pair,seat:x.seat,active:x.active,ext:x.ext||null,fin:x.fin||null,_pw:x._pw,_new:x._new}));P.del=S._del||[];P.cfg=S.cfg||CFG_DEF}}
 return P};
const snap=()=>{const P=part(),o={};Object.keys(P).forEach(k=>o[k]=JSON.stringify(P[k]));return o};
let pushing=null;
const push=async()=>{if(pushing){await pushing.catch(()=>{});}const P=part(),now=snap(),patch={};Object.keys(P).forEach(k=>{if(now[k]!==sent[k])patch[k]=P[k]});if(!Object.keys(patch).length){dirty=0;return}
 const d0=dirty;setSync('…');
 pushing=(async()=>{const r=await api('save',{patch});if(!r.ok){if(r.err==='auth')return dropSess();throw new Error(r.err)}
  (S.users||[]).forEach(x=>{delete x._pw;delete x._new});S._del=[];
  if(dirty===d0){dirty=0;applyState(r.state);refreshViews()}else Object.keys(patch).forEach(k=>sent[k]=now[k]);setSync('')})();
 try{await pushing}catch(e){setSync('!');clearTimeout(pushT);pushT=setTimeout(()=>push(),8000)}finally{pushing=null}};
const setSync=v=>{const e=$('#syncst');if(e){e.textContent=v==='!'?(L==='en'?'offline – retrying':'sem conexão – tentando de novo'):v==='…'?(L==='en'?'saving…':'salvando…'):'';e.style.color=v==='!'?'#ffb4a8':''}};
const busyInput=()=>{const a=document.activeElement;return a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)};
const refreshViews=()=>{if(busyInput()||(dlg&&dlg.open))return;try{syncPairs();renderWho();renderAll();applyRole()}catch(e){}};
const dropSess=()=>{S.tok=null;S.pk=null;S.sess=null;S.users=[];S.prog={};S.pairs=[];S.av={};S.asg={};S.sheets={};sent={};try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}renderWho();renderAll();route()};
const pull=async()=>{if(!S.tok||dirty||pushing)return;try{const r=await api('state');if(r.ok){if(!dirty){applyState(r.state);refreshViews()}}else if(r.err==='auth')dropSess()}catch(e){}};
setInterval(()=>{if(document.visibilityState==='visible')pull()},45000);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')pull()});
const seedUsers=async()=>{S.users=S.users||[];api('pub').then(r=>{if(r&&r.ok){S.cfg=r.cfg;S.left=r.left;try{renderInfo()}catch(e){}}}).catch(()=>{});if(S.tok){try{const r=await api('state');if(r.ok)applyState(r.state);else if(r.err==='auth')dropSess()}catch(e){}}};
const syncPairs=()=>{const us=(S.users||[]).filter(u=>u.role==='aluno'&&u.pair&&u.active);const ids=[...new Set(us.map(u=>u.pair))];
 ids.forEach(id=>{let p=pairBy(id);if(!p){p={id,a:'',b:'',pref:'morning',blk:0,done:0,dec:[]};S.pairs.push(p)}const A=us.find(u=>u.pair===id&&u.seat==='a'),Bb=us.find(u=>u.pair===id&&u.seat==='b');p.a=A?A.name:'—';p.b=Bb?Bb.name:'—';p.uids=[A&&A.id,Bb&&Bb.id].filter(Boolean);const bl=p.uids.map(id=>blocksFor(id)).filter(v=>v!=null);if(bl.length)p.blk=Math.min(...bl)});
 S.pairs.sort((a,b)=>a.id-b.id)};
function blocksFor(uid){const pr=S.prog[uid];if(!pr)return null;let n=0;for(let i=0;i<B.length;i++){const d=!!pr.bd[B[i].id]||(i===0&&qLessons.every(([,j])=>pr.ok['sis-'+j]));if(d)n++;else break}return n}
function pctFor(uid){const pr=S.prog[uid];if(!pr)return 0;const s=qLessons.filter(([,j])=>pr.ok['sis-'+j]).length;const b0=pr.bd.sis||s===qLessons.length;return Math.round(((b0?1:s/qLessons.length)+(pr.bd.nor?1:0)+(pr.bd.abn?1:0))/3*100)}
/* login */
const renderWho=()=>{const u=cur();$('#who').innerHTML=u?`<span class="whoc"><b>${esc(u.name.split(' ')[0])}</b> <small>${ta('r_'+u.role)}${u.role==='aluno'?' · '+accTxt(u):''}</small></span><button id="mypw" class="whob" title="${L==='en'?'Change password':'Trocar senha'}" aria-label="${L==='en'?'Change password':'Trocar senha'}">🔑</button><button id="lo" class="whob">${ta('logout')}</button><small id="syncst" style="color:#9fb4d8;margin-left:6px"></small>`:`<button id="li" class="whob pri">${ta('login')}</button>`;
 $$('[data-adm]').forEach(e=>e.hidden=!(u&&u.role==='admin'))};
let gateTarget='aluno';
const renderGate=()=>{$('#gate').innerHTML=`<div class="card" style="max-width:460px"><h2 style="margin-bottom:6px">${ta('gateT')}</h2><p class="note" style="margin-top:0">${ta('gateP')}</p>
 <form id="lf"><label for="le" style="font-weight:600;display:block;margin:10px 0 4px">${ta('email')}</label><input id="le" type="email" autocomplete="username" required>
 <label for="lp" style="font-weight:600;display:block;margin:10px 0 4px">${ta('pass')}</label><input id="lp" type="password" autocomplete="current-password" required>
 <button class="pri" style="width:100%;margin-top:16px">${ta('login')}</button><p id="lmsg" class="bad" aria-live="polite" style="min-height:1.4em;margin:8px 0 0"></p></form>
 <button id="fg" style="border:0;background:none;padding:0;min-height:36px;text-decoration:underline;color:var(--acc)">${ta('forgot')}</button><p id="fgm" class="note"></p></div>`;
 $('#lf').addEventListener('submit',async e=>{e.preventDefault();const em=$('#le').value.trim().toLowerCase(),pw=$('#lp').value,m=$('#lmsg'),bt=$('#lf button');
  bt.disabled=true;m.className='note';m.textContent=L==='en'?'Signing in…':'Entrando…';let r;try{r=await api('login',{email:em,pw})}catch(er){r={ok:false,err:'net'}}bt.disabled=false;m.className='bad';
  if(!r.ok){m.textContent=ta({pending:'pendLogin',off:'offLogin',net:'netLogin',server:'netLogin'}[r.err]||'badLogin');
   if(r.err==='pending'&&r.pay&&r.pay.key){m.insertAdjacentHTML('beforeend',`<br><button type="button" class="pri" id="paynow" style="width:100%;margin-top:10px">${L==='en'?'Pay by Pix / send receipt':'Pagar com Pix / enviar comprovante'}</button>`);$('#paynow').addEventListener('click',()=>{openD(L==='en'?'Payment':'Pagamento','<div></div>');payPanel(r.pay)})}return}
  S.tok=r.token;applyState(r.state);const u=cur();m.textContent='';if(u&&u.role==='aluno'&&u.pair)S.me=u.pair;syncPairs();renderWho();renderAll();location.hash=gateTarget==='admin'&&u.role!=='admin'?'aluno':gateTarget;route()});
 $('#fg').addEventListener('click',()=>{const pre=$('#le').value.trim();$('#fgm').innerHTML=`<form id="fgf" style="margin-top:8px"><label for="fge" style="font-weight:600;display:block;margin:6px 0 4px">${L==='en'?'Your registered e-mail':'Seu e-mail cadastrado'}</label><input id="fge" type="email" required value="${esc(pre)}"><button class="pri" style="width:100%;margin-top:10px">${L==='en'?'Send me a link':'Enviar link por e-mail'}</button><p id="fgr" class="note" aria-live="polite"></p></form>`;
  $('#fgf').addEventListener('submit',async ev=>{ev.preventDefault();const r_=$('#fgr'),bt=$('#fgf button');bt.disabled=true;r_.className='note';r_.textContent=L==='en'?'Sending…':'Enviando…';
   let r;try{r=await api('forgot',{email:$('#fge').value.trim(),url:location.origin+location.pathname})}catch(er){r={ok:false}}bt.disabled=false;
   if(r.ok){r_.className='ok';r_.textContent=L==='en'?'If this e-mail is registered, a link to set a new password was sent to it. It is valid for 1 hour (check spam too).':'Se este e-mail estiver cadastrado, enviamos para ele um link para criar uma nova senha. O link vale por 1 hora (confira também o spam).'}else{r_.className='bad';r_.textContent=ta('netLogin')}})})};
const resetFlow=rt=>{history.replaceState(null,'',location.pathname+'#inicio');route();openD(L==='en'?'Set a new password':'Criar nova senha',`<form id="rsf"><label for="rs1">${L==='en'?'New password (min. 6)':'Nova senha (mín. 6)'}</label><input id="rs1" type="password" minlength="6" autocomplete="new-password" required><label for="rs2">${L==='en'?'Repeat the new password':'Repita a nova senha'}</label><input id="rs2" type="password" minlength="6" autocomplete="new-password" required><button class="pri" style="width:100%;margin-top:16px">${ta('save')}</button><p id="rsm" class="bad" aria-live="polite" style="min-height:1.4em"></p></form>`);
 $('#rsf').addEventListener('submit',async e=>{e.preventDefault();const m=$('#rsm');if($('#rs1').value!==$('#rs2').value){m.textContent=L==='en'?'The passwords do not match.':'As senhas não são iguais.';return}
  m.className='note';m.textContent=L==='en'?'Saving…':'Salvando…';let r;try{r=await api('reset',{rt,pw:$('#rs1').value})}catch(er){r={ok:false,err:'net'}}m.className='bad';
  if(r.ok){$('#dbody').innerHTML=`<p class="ok">${L==='en'?'Password changed. Sign in with the new password.':'Senha trocada! Entre com a nova senha.'}</p><button class="pri" id="rsok" style="width:100%">OK</button>`;$('#rsok').addEventListener('click',()=>{closeD();gateTarget='aluno';history.replaceState(null,'',location.pathname+'#aluno');route()})}
  else m.textContent=r.err==='expired'?(L==='en'?'This link has expired or was already used. Ask for a new one under "Forgot my password".':'Este link expirou ou já foi usado. Peça outro em "Esqueci minha senha".'):r.err==='pwshort'?ta('pwShort'):ta('netLogin')})};
document.addEventListener('click',e=>{if(e.target.closest('#li')){gateTarget='aluno';location.hash='entrar'}if(e.target.closest('#lo')){const tk=S.tok;api('logout',{token:tk}).catch(()=>{});dropSess();location.hash='inicio'}if(e.target.closest('#mypw'))pwForm()});
const pwForm=()=>{openD(L==='en'?'Change my password':'Trocar minha senha',`<form id="pwf"><label for="pw0">${L==='en'?'Current password':'Senha atual'}</label><input id="pw0" type="password" autocomplete="current-password" required><label for="pw1">${L==='en'?'New password (min. 6)':'Nova senha (mín. 6)'}</label><input id="pw1" type="password" minlength="6" autocomplete="new-password" required><label for="pw2">${L==='en'?'Repeat the new password':'Repita a nova senha'}</label><input id="pw2" type="password" minlength="6" autocomplete="new-password" required><button class="pri" style="width:100%;margin-top:16px">${ta('save')}</button><p id="pwm" class="bad" aria-live="polite" style="min-height:1.4em"></p></form>`);
 $('#pwf').addEventListener('submit',async e=>{e.preventDefault();const m=$('#pwm');if($('#pw1').value!==$('#pw2').value){m.textContent=L==='en'?'The passwords do not match.':'As senhas não são iguais.';return}
  let r;try{r=await api('mypw',{old:$('#pw0').value,pw:$('#pw1').value})}catch(er){r={ok:false,err:'net'}}
  if(r.ok){$('#dbody').innerHTML=`<p class="ok">${L==='en'?'Password changed.':'Senha trocada.'}</p>`}else m.textContent=r.err==='bad'?(L==='en'?'Current password is wrong.':'A senha atual está errada.'):r.err==='pwshort'?ta('pwShort'):ta('netLogin')})};
/* painel admin */
let aq='',arole='',delArm=null;
const roleSel=v=>['aluno','instr','admin'].map(r=>`<option value="${r}"${r===v?' selected':''}>${ta('r_'+r)}</option>`).join('');
/* conteúdo protegido do curso: as aulas chegam cifradas (pack.bin) e só abrem com a chave que o servidor entrega a alunos, instrutores e admin ativos */
let packP=null;
const loadPack=()=>{if(window.__packOK||!window.NEO_PACK)return Promise.resolve(true);if(packP)return packP;if(!S.tok)return Promise.resolve(false);
 packP=(async()=>{let k=S.pk;if(!k){const r=await api('pack');if(!r||!r.ok)throw new Error('pack');k=r.key;S.pk=k;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
  const buf=new Uint8Array(await (await fetch(window.NEO_PACK)).arrayBuffer());
  const key=await crypto.subtle.importKey('raw',Uint8Array.from(atob(k),c=>c.charCodeAt(0)),'AES-GCM',false,['decrypt']);window.NEO_VOZ_KEY=key;
  let pt;try{pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:buf.slice(0,12)},key,buf.slice(12))}catch(e){S.pk=null;throw e}
  const txt=await new Response(new Blob([pt]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
  for(const [n,code] of JSON.parse(txt)){await new Promise(res=>{const u=URL.createObjectURL(new Blob([code+'\n//# sourceURL='+n],{type:'text/javascript'}));const sc=document.createElement('script');sc.src=u;sc.onload=sc.onerror=()=>{URL.revokeObjectURL(u);res()};document.head.appendChild(sc)})}
  window.__packOK=1;try{renderAll()}catch(e){}return true})().catch(e=>{packP=null;return false});
 return packP};
window.NEO_LOADPACK=loadPack;
/* clique numa aula antes de o conteúdo chegar: espera carregar e repete o clique */
document.addEventListener('click',e=>{if(window.__packOK||!window.NEO_PACK||!S.tok||!cur())return;const t=e.target.closest('[data-neo],#mcdusim,[data-pre],[data-qz],[data-bq],[data-quiz]');if(!t||t.closest('#dbody'))return;
 e.preventDefault();e.stopImmediatePropagation();const en=L==='en';openD(en?'Loading the course…':'Carregando o curso…',`<p>${en?'Opening the course content. One moment…':'Abrindo o conteúdo do curso. Um instante…'}</p>`);
 loadPack().then(ok=>{closeD();if(ok)setTimeout(()=>t.click(),50);else openD(en?'Course':'Curso',`<p class="bad">${en?'Could not open the course content. Check your connection and try again.':'Não foi possível abrir o conteúdo do curso. Confira a internet e tente de novo.'}</p>`)})},true);
/* admin: chave geral de matrícula/pagamento */
let vArm=0;
const renderVendas=()=>{const box=$('#admvendas');if(!box)return;const en=L==='en',on=!!CF().vendas;
 box.innerHTML=`<div class="card" style="margin:16px 0 22px;border:2px solid ${on?'#1ec95a':'var(--acc)'}"><div class="row" style="gap:16px;align-items:center;flex-wrap:wrap">
 <div style="flex:1 1 320px"><div class="note" style="margin:0">${en?'Enrolment and payment on the site':'Matrícula e pagamento no site'}</div>
 <b style="font-size:1.5em;color:${on?'#1ec95a':'var(--acc)'}">${on?(en?'● OPEN — students can enrol and pay':'● ABERTOS — alunos podem se matricular e pagar'):(en?'● ENROLMENT SOON — free lesson only':'● INSCRIÇÕES EM BREVE — só aula grátis')}</b>
 <p class="note" style="margin:6px 0 0">${on?(en?'Pix and card are working on the Packages page.':'Pix e cartão estão funcionando na página Pacotes.'):(en?'Nobody can register or pay. Visitors see "Enrolment soon" and the free lesson.':'Ninguém consegue se cadastrar nem pagar. O visitante vê "Inscrições em breve" e a aula grátis.')}</p></div>
 <button class="${on?'':'pri'}" id="vdbtn" style="min-width:260px;font-size:1.05em">${vArm?(en?'Click again to confirm':'Clique de novo para confirmar'):on?(en?'Close: back to "Enrolment soon"':'Fechar: voltar para "Inscrições em breve"'):(en?'Open enrolment and payments':'Liberar matrícula e pagamentos')}</button></div>
 <p id="vdmsg" class="ok" aria-live="polite" style="margin:8px 0 0"></p></div>`;
 $('#vdbtn').onclick=()=>{if(!vArm){vArm=1;renderVendas();setTimeout(()=>{if(vArm){vArm=0;renderVendas()}},6000);return}
  vArm=0;const c=JSON.parse(JSON.stringify(CF()));c.vendas=on?0:1;S.cfg=c;if(cfgEdit)cfgEdit.vendas=c.vendas;save();try{renderInfo()}catch(e){}try{renderCfg()}catch(e){}renderVendas();
  $('#vdmsg').textContent=c.vendas?(en?'Done: enrolment and payments are OPEN on the site.':'Pronto: matrícula e pagamentos LIBERADOS no site.'):(en?'Done: the site is back to "Enrolment soon".':'Pronto: o site voltou para "Inscrições em breve".')}};
/* admin: interessados da aula grátis + opiniões */
let LEADS=null,leadsMsg='';
const renderLeads=()=>{const box=$('#admleads');if(!box||box.dataset.on&&!LEADS&&!leadsMsg)return;const en=L==='en';box.dataset.on=1;
 const dt=v=>v?(typeof v==='number'?new Date(v).toLocaleString(en?'en-GB':'pt-BR',{day:'2-digit',month:'2-digit',year:'2-digit',hour:'2-digit',minute:'2-digit'}):esc(v)):'—';
 const Ls=LEADS||[],op=Ls.filter(l=>l.nota),med=op.length?(op.reduce((a,l)=>a+l.nota,0)/op.length).toFixed(1):'—',fz=k=>Ls.filter(l=>l.faria===k).length;
 box.innerHTML=`<details class="card" style="margin-top:22px" open><summary style="cursor:pointer"><h3 style="display:inline">${en?'Free lesson: who tested and what they think':'Aula grátis: quem testou e o que acharam'}</h3></summary>
 <div class="row" style="gap:10px;align-items:center;margin:12px 0;flex-wrap:wrap"><button class="pri" id="ldgo">${LEADS?(en?'Refresh':'Atualizar'):(en?'Load list':'Carregar lista')}</button><span class="note" style="margin:0" aria-live="polite">${leadsMsg}</span></div>
 ${LEADS?`<div class="grid3" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr));margin-bottom:12px">
  <div class="card"><div class="note" style="margin:0">${en?'Sign-ups':'Cadastros'}</div><b style="font-size:1.6em">${Ls.length}</b></div>
  <div class="card"><div class="note" style="margin:0">${en?'Opened the lesson':'Abriram a aula'}</div><b style="font-size:1.6em">${Ls.filter(l=>l.acessos>0).length}</b></div>
  <div class="card"><div class="note" style="margin:0">${en?'Opinions · average':'Opiniões · média'}</div><b style="font-size:1.6em">${op.length} · ${med}★</b></div>
  <div class="card"><div class="note" style="margin:0">${en?'Would take the course':'Fariam o curso'}</div><b style="font-size:1.2em">${en?'yes':'sim'} ${fz('sim')} · ${en?'maybe':'talvez'} ${fz('talvez')} · ${en?'no':'não'} ${fz('não')}</b></div></div>
 <div class="scroll"><table class="tb"><thead><tr><th>${en?'Date':'Data'}</th><th>${en?'Name':'Nome'}</th><th>${en?'Contact':'Contato'}</th><th>${en?'Accesses':'Acessos'}</th><th>${en?'Opened':'Abriu'}</th><th>${en?'Rating':'Nota'}</th><th>${en?'Would enrol':'Faria'}</th><th>${en?'Opinion':'Opinião'}</th></tr></thead><tbody>
 ${Ls.length?Ls.map(l=>`<tr><td>${dt(l.data)}</td><td><b>${esc(l.nome)}</b></td><td>${esc(l.email)}${l.wa?`<br><a href="https://wa.me/${esc(l.wa.replace(/\D/g,'').replace(/^(?!55)/,'55'))}" target="_blank" rel="noopener">${esc(l.wa)}</a>`:''}${l.optin==='sim'?`<br><span class="tag" style="margin:2px 0 0">${en?'accepts offers':'aceita ofertas'}</span>`:''}</td><td>${l.acessos}${l.ult?`<br><span class="note" style="margin:0">${dt(l.ult)}</span>`:''}</td><td>${esc(l.abriu)||'—'}</td><td>${l.nota?`<b style="color:var(--acc)">${'★'.repeat(l.nota)}</b>`:'—'}</td><td>${esc(l.faria)||'—'}</td><td style="max-width:340px;white-space:pre-wrap">${esc(l.opiniao)||'—'}</td></tr>`).join(''):`<tr><td colspan="8" class="note">${en?'Nobody yet.':'Ninguém ainda.'}</td></tr>`}</tbody></table></div>`:''}
 <p class="note">${en?'The same data is in the "Interessados" tab of the NEOSIMBR spreadsheet; you also get an e-mail for each new sign-up and each opinion.':'Os mesmos dados ficam na aba "Interessados" da planilha NEOSIMBR; você também recebe um e-mail a cada novo cadastro e a cada opinião.'}</p></details>`;
 $('#ldgo').onclick=async()=>{leadsMsg=en?'Loading…':'Carregando…';renderLeads();let r;try{r=await api('leads')}catch(e){r={ok:false}}
  if(r.ok){LEADS=r.leads;leadsMsg=''}else leadsMsg=r.err==='action'?(en?'Update the server (Code.gs) to see this list.':'Atualize o servidor (Code.gs) para ver esta lista.'):ta('netLogin');renderLeads()}};
const renderAdmin=()=>{const U=S.users||[],u=cur();if(!u||u.role!=='admin')return;try{renderLeads()}catch(e){}try{renderVendas()}catch(e){}syncPairs();if(!busyInput()||!document.activeElement.closest('#admcfg'))renderCfg();
 [['admh','admT'],['admp','admP'],['admnew','newU'],['admexp','exp'],['admimpl','imp'],['admcopy','copyT'],['admtpl','tpl'],['admnote','admNote']].forEach(([i,k])=>$('#'+i).textContent=ta(k));$('#admq').placeholder=ta('search');
 const list=U.filter(x=>(!arole||x.role===arole)&&(!aq||(x.name+' '+x.email+' '+(x.wa||'')).toLowerCase().includes(aq))).sort((a,b)=>(b.pend||0)-(a.pend||0)||(b.created||0)-(a.created||0));
 $('#admstats').innerHTML=[[L==='en'?'Awaiting payment':'Aguardando pagamento',U.filter(x=>x.pend).length],[ta('stA'),U.filter(x=>x.role==='aluno'&&x.active).length],[ta('stI'),U.filter(x=>x.role==='instr'&&x.active).length],[ta('stD'),S.pairs.filter(p=>p.uids&&p.uids.length).length]].map(([k,v])=>`<div class="card" style="padding:14px 18px"><span class="note" style="margin:0">${k}</span><div style="font:700 28px Saira,sans-serif">${v}</div></div>`).join('');
 $('#admrole').innerHTML=`<option value="">${ta('all')}</option>`+roleSel(arole);
 $('#admtb').innerHTML=`<thead><tr><th>${ta('name')}</th><th>${ta('email')}</th><th>${ta('role')}</th><th>${ta('pkg')}</th><th>${ta('pair')}</th><th>${ta('prog')}</th><th>${L==='en'?'Access':'Acesso'}</th><th>${ta('status')}</th><th></th></tr></thead><tbody>`+list.map(x=>`<tr><td><b>${esc(x.name)}</b></td><td>${esc(x.email)}${x.wa?`<br><small>WhatsApp ${esc(x.wa)}</small>`:''}${x.cpf?`<br><small>CPF ${esc(x.cpf)}</small>`:''}${x.canac?`<br><small>CANAC ${esc(x.canac)}</small>`:''}${x.pend&&x.quote?`<br><small style="color:var(--acc)">Pix ${brl2(x.quote)} · ID ${esc(x.txid||'')}</small><br><small>${x.proofAt?'✅ '+(L==='en'?'receipt sent ':'comprovante enviado ')+new Date(x.proofAt).toLocaleString('pt-BR'):(L==='en'?'⏳ no receipt yet':'⏳ sem comprovante ainda')}</small>`:''}</td><td>${ta('r_'+x.role)}</td><td>${x.pk?esc(t(x.pk)):'—'}</td><td>${x.pair?`D${x.pair} · ${x.seat==='a'?'PF':'PM'}`:'—'}</td><td>${x.role==='aluno'?pctFor(x.id)+'%':'—'}</td><td>${x.role==='aluno'?`<small>${accTxt(x)}${x.disc?` · <b style="color:var(--acc)">#${x.enrNo} −${x.disc}% avulsos</b>`:''}</small>`:'—'}</td><td><span class="pill ${x.active?'p-ok':'p-of'}"${x.pend?' style="background:#ffd54a;color:#0a1c3a"':''}>${x.active?ta('active'):x.pend?(L==='en'?'Awaiting payment':'Aguardando pagamento'):ta('inactive')}</span></td><td><span class="row" style="gap:6px;flex-wrap:nowrap"><button data-ue="${x.id}" class="sm">${ta('edit')}</button><button data-ut="${x.id}" class="sm${x.pend?' pri':''}">${x.pend?(L==='en'?'Unlock':'Liberar'):ta('toggle')}</button><button data-ud="${x.id}" class="sm"${x.id===u.id?' disabled':''}>${delArm===x.id?'✓ '+ta('del'):ta('del')}</button></span></td></tr>`).join('')+'</tbody>'};
/* aula grátis (teste com e-mail) */
const trialOk=()=>S.trial&&S.trial.exp>Date.now();
window.NEO_TRIAL_BUY=()=>{try{closeD()}catch(e){}location.hash='pacotes'};
const trialForm=()=>{const en=L==='en';openD(en?'Free lesson':'Aula grátis',`<p style="margin-top:0">${en?'Try part of the course for free: the <b>Takeoff</b> lesson (parts 1 and 2) and the <b>callout training with microphone</b>. We send the access link to your e-mail.':'Experimente parte do curso de graça: a aula de <b>Decolagem</b> (partes 1 e 2) e o <b>treino de callouts com microfone</b>. Enviamos o link de acesso para o seu e-mail.'}</p>
 <form id="trf"><label for="trn">${t('fn')}</label><input id="trn" required autocomplete="name"><label for="tre">${t('fe')}</label><input id="tre" type="email" required autocomplete="email"><label for="trw">${t('fw')} (${en?'optional':'opcional'})</label><input id="trw" inputmode="tel">
 <label style="display:flex;gap:10px;align-items:center;font-weight:400;margin-top:10px"><input type="checkbox" id="tro" style="width:20px;min-height:20px"> ${en?'I want to receive NEOSIMBR news and offers by e-mail and WhatsApp':'Quero receber novidades e ofertas da NEOSIMBR por e-mail e WhatsApp'}</label>
 <button class="pri" id="trb" style="width:100%;margin-top:14px">${en?'Send me the access link':'Quero o link de acesso'}</button><p id="trm" class="note" aria-live="polite"></p></form>`);
 $('#trf').addEventListener('submit',async e=>{e.preventDefault();const m=$('#trm');$('#trb').disabled=true;m.className='note';m.textContent=en?'Sending…':'Enviando…';
  let r;try{r=await api('trial',{name:$('#trn').value.trim(),email:$('#tre').value.trim(),wa:$('#trw').value.trim(),optin:$('#tro').checked,url:location.origin+location.pathname})}catch(er){r={ok:false,err:'net'}}$('#trb').disabled=false;
  if(r.ok){$('#dbody').innerHTML=`<p class="ok" style="margin-top:0">${en?'Done! We sent the access link to':'Pronto! Enviamos o link de acesso para'} <b>${esc($('#tre')?$('#tre').value:'')}</b>.</p><p>${en?'Open the e-mail "NEOSIMBR — your free A320 lesson" and tap the button. Check the spam folder too. The link is valid for 7 days.':'Abra o e-mail "NEOSIMBR — sua aula grátis do A320" e toque no botão. Confira também a pasta de spam. O link vale por 7 dias.'}</p>`}
  else{m.className='bad';m.textContent=r.err==='email'?(en?'Invalid e-mail.':'E-mail inválido.'):r.err==='name'?(en?'Type your name.':'Digite o seu nome.'):ta('netLogin')}})};
const opinionForm=()=>{const en=L==='en';let nota=0,faria='';
 openD(en?'Your opinion — NEOSIMBR':'Sua opinião — NEOSIMBR',`<p style="margin-top:0">${en?'The course is still being finished. Your opinion helps us make it better — it takes 30 seconds.':'O curso ainda está em fase final. A sua opinião nos ajuda a deixá-lo melhor — leva 30 segundos.'}</p>
 <form id="opf"><p style="margin:8px 0 4px;font-weight:600">${en?'What did you think of the free lesson?':'O que achou da aula grátis?'}</p>
 <div id="opn" style="display:flex;gap:6px;font-size:34px;line-height:1">${[1,2,3,4,5].map(i=>`<button type="button" data-op="${i}" aria-label="${i}" style="font-size:30px;padding:4px 10px;min-width:52px">☆</button>`).join('')}</div>
 <p style="margin:14px 0 4px;font-weight:600">${en?'Would you take the full course?':'Você faria o curso completo?'}</p>
 <div id="opz" style="display:flex;gap:8px;flex-wrap:wrap">${[['sim',en?'Yes':'Sim'],['talvez',en?'Maybe':'Talvez'],['não',en?'No':'Não']].map(([v,l])=>`<button type="button" data-oz="${v}">${l}</button>`).join('')}</div>
 <label for="opt" style="display:block;margin-top:14px">${en?'What did you like? What should we improve? (optional)':'O que gostou? O que podemos melhorar? (opcional)'}</label><textarea id="opt" rows="4" maxlength="1500" style="width:100%"></textarea>
 <button class="pri" id="opb" style="width:100%;margin-top:14px">${en?'Send my opinion':'Enviar minha opinião'}</button><p id="opm" class="note" aria-live="polite"></p></form>`);
 const paint=()=>{$$('#opn [data-op]').forEach(b=>{const on=+b.dataset.op<=nota;b.textContent=on?'★':'☆';b.style.color=on?'var(--acc)':''});$$('#opz [data-oz]').forEach(b=>b.className=b.dataset.oz===faria?'pri':'')};
 $('#opf').addEventListener('click',e=>{const a=e.target.closest('[data-op]'),z=e.target.closest('[data-oz]');if(a)nota=+a.dataset.op;if(z)faria=z.dataset.oz;paint()});
 $('#opf').addEventListener('submit',async e=>{e.preventDefault();const m=$('#opm');if(!nota){m.className='bad';m.textContent=en?'Choose from 1 to 5 stars.':'Escolha de 1 a 5 estrelas.';return}
  $('#opb').disabled=true;m.className='note';m.textContent=en?'Sending…':'Enviando…';let r;try{r=await api('opinion',{tt:S.trial.tok,nota,faria,txt:$('#opt').value})}catch(er){r={ok:false}}
  if(r.ok){S.trial.op=1;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}$('#dbody').innerHTML=`<p class="ok" style="margin-top:0">${en?'Thank you! Your opinion was sent to the NEOSIMBR team.':'Obrigado! Sua opinião foi enviada para a equipe NEOSIMBR.'}</p><p class="note">${en?'We will let you know when enrolment opens.':'Vamos avisar você quando as inscrições abrirem.'}</p>`}
  else{$('#opb').disabled=false;m.className='bad';m.textContent=r.err==='expired'?(en?'Your free access has expired.':'Seu acesso grátis expirou.'):ta('netLogin')}})};
window.NEO_OPINION=opinionForm;
const trialHub=()=>{const en=L==='en',nm=S.trial&&S.trial.name?S.trial.name.split(' ')[0]:'';openD(en?'Free lesson — NEOSIMBR':'Aula grátis — NEOSIMBR',`<p style="margin-top:0">${nm?(en?'Welcome, ':'Bem-vindo, ')+'<b>'+esc(nm)+'</b>! ':''}${en?'Your free access is valid until':'Seu acesso grátis vale até'} <b>${fmtD(S.trial.exp)}</b>.</p>
 <div class="grid3" style="grid-template-columns:repeat(auto-fit,minmax(240px,1fr))"><div class="card"><h3 style="margin-top:0">✈ ${en?'Takeoff':'Decolagem'}</h3><p class="note">${en?'Parts 1 and 2: takeoff roll, FMA, thrust levers, rotation and initial climb, with PF/PM callouts.':'Partes 1 e 2: corrida de decolagem, FMA, manetes, rotação e subida inicial, com os callouts do PF e do PM.'}</p><button class="pri" data-trgo="nor" style="width:100%">${en?'Open':'Abrir'}</button></div>
 <div class="card"><h3 style="margin-top:0">🎙 ${en?'Callouts with microphone':'Callouts com microfone'}</h3><p class="note">${en?'Takeoff scenario: the program flies, you answer the callouts out loud as PF or PM.':'Cenário de decolagem: o programa voa e você responde os callouts falando, como PF ou PM.'}</p><button class="pri" data-trgo="cal" style="width:100%">${en?'Open':'Abrir'}</button></div></div>
 <p class="note">${en?'Liked it? The full course has all systems, normal and abnormal procedures, CRM and 20 h in the JetTrainer.':'Gostou? O curso completo tem todos os sistemas, procedimentos normais e anormais, CRM e 20 h no JetTrainer.'} <button data-trbuy="1" style="margin-left:6px">${en?'See packages':'Ver pacotes'}</button></p>
 <div class="card" style="border-color:var(--acc)"><h3 style="margin-top:0">⭐ ${S.trial&&S.trial.op?(en?'Thanks for your opinion!':'Obrigado pela sua opinião!'):(en?'What did you think?':'O que achou?')}</h3><p class="note" style="margin:0 0 10px">${en?'The course is in its final phase and your opinion helps a lot.':'O curso está em fase final e a sua opinião ajuda muito.'}</p><button class="${S.trial&&S.trial.op?'':'pri'}" data-opinion="1">${S.trial&&S.trial.op?(en?'Send another opinion':'Enviar outra opinião'):(en?'Give my opinion':'Dar minha opinião')}</button></div>`)};
const trialOpen=k=>{const en=L==='en';let NM;try{if(S.trial&&S.trial.tok)api('trialUse',{tt:S.trial.tok,item:k==='nor'?'decolagem':'callouts'}).catch(()=>{})}catch(e){}window.__trialLesson=1;
 if(k==='nor'){const D8=window.NOR_DATA&&NOR_DATA.nor8;if(!D8||!window.NOR_NEO)return;NOR_DATA.nor8demo=Object.assign({},D8,{demo:1,M:D8.M.slice(0,2),locked:D8.M.slice(2).map(m=>m.name),title:{pt:'Decolagem — aula grátis NEOSIMBR',en:'Takeoff — NEOSIMBR free lesson'}});NM=NOR_NEO.for('nor8demo')}
 else NM={title:l=>l==='en'?'Callouts with microphone — free lesson':'Callouts com microfone — aula grátis',open:(c,l)=>CALLOUT_NEO.open(c,l,{demo:1}),hush:()=>CALLOUT_NEO.hush()};
 window.__neo=NM;openD(NM.title(L),'<div id="neo"></div>');dlg.style.maxWidth='min(1180px,98vw)';dlg.classList.add('max');$('#dmax').hidden=false;$('#dmaxl').textContent=en?'Restore':'Restaurar';NM.open($('#neo'),L)};
document.addEventListener('click',e=>{if(e.target.closest('[data-opinion]')&&trialOk())opinionForm();if(e.target.closest('[data-trial]')){trialOk()?trialHub():trialForm()}const g=e.target.closest('[data-trgo]');if(g)trialOpen(g.dataset.trgo);if(e.target.closest('[data-trbuy]'))window.NEO_TRIAL_BUY()});
const trialLink=async tt=>{history.replaceState(null,'',location.pathname+'#inicio');let r;try{r=await api('trialCheck',{tt})}catch(e){r={ok:false,err:'net'}}
 if(r.ok){S.trial={tok:tt,exp:r.exp,name:r.name};try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}renderTrialBtn();trialHub()}
 else{const en=L==='en';openD(en?'Free lesson':'Aula grátis',`<p class="bad">${r.err==='expired'?(en?'This link has expired. Ask for a new one:':'Este link expirou. Peça um novo:'):ta('netLogin')}</p><button class="pri" data-trial="1" style="width:100%">${en?'Free lesson':'Aula grátis'}</button>`)}};
const renderTrialBtn=()=>{$$('[data-trial]').forEach(b=>{if(b.closest('#dbody')||b.hasAttribute('data-trkeep'))return;b.textContent=trialOk()?(L==='en'?'▶ Continue free lesson':'▶ Continuar aula grátis'):(L==='en'?'Try a free lesson':'Experimente grátis')})};
/* preços, descontos e simulação de receita */
let simQ=null,simPix=60,cfgEdit=null,cfgMsg='';
const renderCfg=()=>{const box=$('#admcfg');if(!box)return;const en=L==='en';cfgEdit=cfgEdit||JSON.parse(JSON.stringify(CF()));const c=cfgEdit;simQ=simQ||{pk1:10,pk2:12,pk3:8,pk4:6,pk5:4,pk6:5,pk7:6,pk8:4,pk9:2,pk10:6};
 const row=k=>`<tr><td><b>${esc(t(k))}</b></td><td><input type="number" min="0" step="10" data-cp="${k}" value="${c.prices[k]}" style="width:110px"></td><td style="text-align:center"><input type="checkbox" data-cd="${k}"${c.discOn[k]?' checked':''} style="width:20px;min-height:20px"></td><td><input type="number" min="0" step="1" data-sq="${k}" value="${simQ[k]||0}" style="width:80px"></td><td data-so="${k}"></td><td data-sr="${k}" style="text-align:right"></td></tr>`;
 box.innerHTML=`<details class="card" style="margin-top:22px" open><summary style="cursor:pointer"><h3 style="display:inline">${en?'Prices, discounts and revenue simulation':'Preços, descontos e simulação de receita'}</h3></summary>
 <div class="row" style="gap:14px;flex-wrap:wrap;margin:14px 0">
 <label>${en?'Launch discount (%)':'Desconto de lançamento (%)'}<br><input type="number" id="cf-dp" min="0" max="90" value="${c.discPct}" style="width:110px"></label>
 <label>${en?'For the first … enrolled':'Para os primeiros … matriculados'}<br><input type="number" id="cf-dn" min="0" value="${c.discN}" style="width:110px"></label>
 <label>${en?'Pix discount (%)':'Desconto no Pix (%)'}<br><input type="number" id="cf-px" min="0" max="50" value="${c.pixPct}" style="width:110px"></label>
 <label>${en?'Max. card installments':'Parcelas no cartão (máx.)'}<br><input type="number" id="cf-in" min="1" max="18" value="${c.inst}" style="width:110px"></label>
 <label>${en?'Card discount (%)':'Desconto no cartão (%)'}<br><input type="number" id="cf-cd" min="0" max="50" step="0.5" value="${c.cardPct||0}" style="width:110px"></label>
 <label>${en?'Interest-free installments (we pay)':'Parcelas sem juros (pagamos nós)'}<br><input type="number" id="cf-fi" min="1" max="18" value="${c.freeInst||6}" style="width:110px"></label>
 <label>${en?'Card fee (%)':'Taxa do cartão (%)'}<br><input type="number" id="cf-cf" min="0" max="30" step="0.01" value="${c.cardFee}" style="width:110px"></label>
 <label>${en?'Pix key':'Chave Pix'}<br><input id="cf-pk" value="${esc(c.pixKey||'')}" style="width:240px"></label>
 <label>${en?'Receiver name (Pix)':'Nome do recebedor (Pix)'}<br><input id="cf-pn" maxlength="25" value="${esc(c.pixName||'')}" style="width:200px"></label>
 <label>${en?'City (Pix)':'Cidade (Pix)'}<br><input id="cf-pc" maxlength="15" value="${esc(c.pixCity||'')}" style="width:150px"></label>
 <label style="display:flex;gap:8px;align-items:center;margin-top:18px;font-weight:700;color:var(--acc)"><input type="checkbox" id="cf-vd"${c.vendas?' checked':''} style="width:20px;min-height:20px"> ${en?'Enrolment and payment OPEN (off = "Enrolment soon", free lesson only)':'Matrícula e pagamento ABERTOS (desligado = "Inscrições em breve", só aula grátis)'}</label>
 <label style="display:flex;gap:8px;align-items:center;margin-top:18px"><input type="checkbox" id="cf-sh"${c.show?' checked':''} style="width:20px;min-height:20px"> ${en?'Show prices on the site':'Mostrar preços no site'}</label></div>
 <div class="scroll"><table class="tb"><thead><tr><th>${en?'Package':'Pacote'}</th><th>${en?'Price (R$)':'Preço (R$)'}</th><th>${en?'Launch discount?':'Tem desconto?'}</th><th>${en?'Students (simulation)':'Alunos (simulação)'}</th><th>${en?'With discount':'Com desconto'}</th><th style="text-align:right">${en?'Revenue':'Receita'}</th></tr></thead><tbody>${PKS.map(row).join('')}</tbody></table></div>
 <div class="row" style="gap:14px;align-items:end;margin:12px 0;flex-wrap:wrap"><label>${en?'Share paid by Pix (%)':'Parte paga no Pix (%)'}<br><input type="number" id="cf-sp" min="0" max="100" value="${simPix}" style="width:110px"></label><div id="cf-tot" style="flex:1 1 320px"></div></div>
 <div class="row" style="gap:10px;align-items:center"><button class="pri" id="cf-save">${en?'Save prices and discount on the site':'Salvar preços e desconto no site'}</button><button id="cf-reset">${en?'Undo changes':'Desfazer mudanças'}</button><span id="cf-msg" class="ok" aria-live="polite">${cfgMsg}</span></div>
 <p class="note">${en?'The simulation is only a calculation: it changes nothing until you press Save. A new launch discount applies to students unlocked from now on; students already unlocked keep theirs.':'A simulação é só uma conta: nada muda no site até você clicar em Salvar. O novo desconto de lançamento vale para os alunos liberados daqui em diante; quem já foi liberado mantém o desconto que tinha.'} ${en?'Already used launch spots':'Vagas de lançamento já usadas'}: <b>${S.enrN||0}</b>.</p></details>`;
 calcSim()};
const calcSim=()=>{const c=cfgEdit,en=L==='en';let slots=Math.max(0,c.discN-(S.enrN||0)),G=0,D=0,P=0,F=0,N=0,tot=0;const sh=simPix/100;
 PKS.forEach(k=>{const p=+c.prices[k]||0,q=+simQ[k]||0,d=c.discOn[k]?Math.min(q,slots):0;slots-=d;const g=p*q,ds=d*p*c.discPct/100,af=g-ds,px=af*sh*c.pixPct/100,cd=af*(1-sh)*(c.cardPct||0)/100,fe=(af*(1-sh)-cd)*c.cardFee/100,nt=af-px-cd-fe;P+=cd;G+=g;D+=ds;P+=px;F+=fe;N+=nt;tot+=q;
  const so=$(`[data-so="${k}"]`),sr=$(`[data-sr="${k}"]`);if(so)so.textContent=d?`${d} × ${brl(p*(1-c.discPct/100))}`:'—';if(sr)sr.textContent=brl(nt)});
 $('#cf-tot').innerHTML=`<table class="tb"><tbody><tr><td>${en?'Gross (list prices)':'Bruto (preço cheio)'} · ${tot} ${en?'sales':'vendas'}</td><td style="text-align:right">${brl(G)}</td></tr><tr><td>− ${en?'Launch discount':'Desconto de lançamento'} (${c.discPct}%)</td><td style="text-align:right">${brl(D)}</td></tr><tr><td>− ${en?'Pix and card discounts':'Descontos Pix e cartão'} (Pix ${c.pixPct}% ${en?'on':'em'} ${simPix}% · ${en?'card':'cartão'} ${c.cardPct||0}%)</td><td style="text-align:right">${brl(P)}</td></tr><tr><td>− ${en?'Card fee':'Taxa do cartão'} (${c.cardFee}% ${en?'on':'em'} ${100-simPix}%)</td><td style="text-align:right">${brl(F)}</td></tr><tr><td><b>${en?'Net revenue':'Receita líquida'}</b></td><td style="text-align:right"><b style="color:var(--acc);font-size:1.2em">${brl(N)}</b></td></tr></tbody></table>`};
document.addEventListener('input',e=>{const t_=e.target;if(!t_.closest||!t_.closest('#admcfg'))return;const c=cfgEdit;if(!c)return;
 if(t_.dataset.cp)c.prices[t_.dataset.cp]=+t_.value||0;if(t_.dataset.sq)simQ[t_.dataset.sq]=+t_.value||0;
 const m={'cf-dp':'discPct','cf-dn':'discN','cf-px':'pixPct','cf-in':'inst','cf-cf':'cardFee','cf-cd':'cardPct','cf-fi':'freeInst'};if(m[t_.id])c[m[t_.id]]=+t_.value||0;const ms={'cf-pk':'pixKey','cf-pn':'pixName','cf-pc':'pixCity'};if(ms[t_.id])c[ms[t_.id]]=t_.value;if(t_.id==='cf-sp')simPix=Math.max(0,Math.min(100,+t_.value||0));calcSim()});
document.addEventListener('change',e=>{const t_=e.target;if(!t_.closest||!t_.closest('#admcfg')||!cfgEdit)return;if(t_.dataset.cd){cfgEdit.discOn[t_.dataset.cd]=t_.checked?1:0;calcSim()}if(t_.id==='cf-sh')cfgEdit.show=t_.checked?1:0;if(t_.id==='cf-vd')cfgEdit.vendas=t_.checked?1:0});
document.addEventListener('click',async e=>{const cg=e.target.closest('#cardgo');if(!cg||!window.__payTok)return;const m=$('#cardm');cg.disabled=true;m.textContent=L==='en'?'Opening Mercado Pago…':'Abrindo o Mercado Pago…';m.className='note';try{const r=await api('card',{payTok:window.__payTok});if(r&&r.ok&&r.url){location.href=r.url;return}m.className='bad';m.textContent=(L==='en'?'Card payment unavailable right now. Please use Pix.':'Pagamento com cartão indisponível agora. Use o Pix.')+(r&&r.msg?' ('+r.msg+')':'')}catch(er){m.className='bad';m.textContent=L==='en'?'No connection.':'Sem conexão.'}cg.disabled=false});
document.addEventListener('click',e=>{if(e.target.closest('#cf-save')){S.cfg=JSON.parse(JSON.stringify(cfgEdit));S.left=Math.max(0,S.cfg.discN-(S.enrN||0));cfgMsg=L==='en'?'Saved. The Packages page already shows the new values.':'Salvo! A página Pacotes já mostra os novos valores.';save();$('#cf-msg').textContent=cfgMsg;setTimeout(()=>{cfgMsg=''},15000);try{renderInfo()}catch(er){}}
 if(e.target.closest('#cf-reset')){cfgEdit=null;renderCfg()}});
const userForm=x=>{const isNew=!x;x=x||{name:'',email:'',role:'aluno',pk:'pk2',pair:null,seat:'a',active:1};const pairs=[...new Set((S.users||[]).filter(u=>u.pair).map(u=>u.pair))].sort((a,b)=>a-b);
 openD(isNew?ta('newU'):ta('edit')+' — '+x.name,`<form id="uf"><label>${ta('name')}</label><input id="un" required value="${esc(x.name)}"><label>${ta('email')}</label><input id="uem" type="email" required value="${esc(x.email)}">
 <label>${ta('role')}</label><select id="ur">${roleSel(x.role)}</select><div id="ualu"><label>${ta('pkg')}</label><select id="upk"><option value="">—</option>${PKS.map(k=>`<option value="${k}"${k===x.pk?' selected':''}>${esc(t(k))}</option>`).join('')}</select>
 <label>${ta('pair')}</label><select id="upa"><option value="">—</option>${pairs.map(p=>`<option value="${p}"${p===x.pair?' selected':''}>D${p}</option>`).join('')}<option value="new">+ ${ta('newPair')}</option></select>
 <label>${L==='en'?'Extend access until (optional)':'Estender acesso até (opcional)'}</label><input id="uext" type="date" value="${x.ext?new Date(x.ext).toISOString().slice(0,10):''}"><label>${ta('seat')}</label><select id="use"><option value="a"${x.seat!=='b'?' selected':''}>PF (${t('st1')})</option><option value="b"${x.seat==='b'?' selected':''}>PM (${t('st2')})</option></select></div>
 <label>${isNew?ta('pass'):ta('resetpw')}</label><input id="upw" type="text" autocomplete="new-password" ${isNew?'required':''} value="${isNew?genPw():''}">${isNew?'':`<p class="note" style="margin:4px 0 0">${ta('pwHint')}</p>`}
 <button class="pri" style="width:100%;margin-top:16px">${ta('save')}</button><p id="umsg" class="bad" aria-live="polite"></p></form>`);
 const tg=()=>{$('#ualu').hidden=$('#ur').value!=='aluno'};tg();$('#ur').addEventListener('change',tg);
 $('#uf').addEventListener('submit',async e=>{e.preventDefault();const U=S.users,em=$('#uem').value.trim().toLowerCase(),pw=$('#upw').value;
  if(U.some(u=>u.email.toLowerCase()===em&&u!==x&&(isNew||u.id!==x.id))){$('#umsg').textContent=ta('dupEmail');return}
  if(pw&&pw.length<6){$('#umsg').textContent=ta('pwShort');return}
  const role=$('#ur').value;let pair=null,seat=null,pk=null;
  if(role==='aluno'){pk=$('#upk').value||null;seat=$('#use').value;const pv=$('#upa').value;pair=pv==='new'?Math.max(0,...S.pairs.map(p=>p.id),...U.map(u=>u.pair||0))+1:pv?+pv:null;
   if(pair&&U.some(u=>u.pair===pair&&u.seat===seat&&u.role==='aluno'&&u.active&&(isNew||u.id!==x.id))){$('#umsg').textContent=ta('seatTaken');return}}
  const rec=isNew?{id:Math.max(0,...U.map(u=>u.id))+1,active:1,_new:1}:U.find(u=>u.id===x.id);
  Object.assign(rec,{name:$('#un').value.trim(),email:em,role,pk,pair,seat});{const ev=$('#uext')&&$('#uext').value;rec.ext=ev?new Date(ev+'T23:59:59').getTime():null}if(role==='aluno')ensureEnr(rec);if(pw)rec._pw=pw;if(isNew)U.push(rec);
  syncPairs();save();closeD();renderAdmin();renderAgenda();renderWho()})};
const toRows=()=>(S.users||[]).map(u=>({Nome:u.name,Email:u.email,Perfil:{aluno:'aluno',instr:'instrutor',admin:'admin'}[u.role],Pacote:u.pk?t(u.pk):'',Dupla:u.pair?'D'+u.pair:'',Assento:u.pair?(u.seat==='a'?'PF':'PM'):'',Ativo:u.active?'sim':'não',Progresso:u.role==='aluno'?pctFor(u.id)+'%':''}));
const loadXLSX=()=>window.XLSX?Promise.resolve(window.XLSX):new Promise((res,rej)=>{const s=document.createElement('script');s.src='vendor/xlsx.full.min.js';s.onload=()=>res(window.XLSX);s.onerror=rej;document.head.appendChild(s)});
const admMsg=(h,cls='note')=>{$('#admmsg').className=cls;$('#admmsg').innerHTML=h};
const exportX=async()=>{try{const X=await loadXLSX();const ws=X.utils.json_to_sheet(toRows());ws['!cols']=[{wch:24},{wch:28},{wch:11},{wch:30},{wch:7},{wch:8},{wch:7},{wch:10}];const wb=X.utils.book_new();X.utils.book_append_sheet(wb,ws,'Usuarios');
  const data=new Uint8Array(X.write(wb,{bookType:'xlsx',type:'array'}));const blob=new Blob([data],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});let dl=null;try{dl=window.claude&&await window.claude.use('downloads')}catch(e){}if(dl){await dl.save({filename:'NEOSIMBR_usuarios.xlsx',data:blob})}else{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='NEOSIMBR_usuarios.xlsx';document.body.appendChild(a);a.click();a.remove()}}catch(e){admMsg(ta('saveFail'),'bad')}};
const copyX=async()=>{const R=toRows(),H=Object.keys(R[0]||{Nome:''});const tsv=[H.join('\t'),...R.map(r=>H.map(h=>String(r[h]).replace(/\t|\n/g,' ')).join('\t'))].join('\n');try{await navigator.clipboard.writeText(tsv);admMsg(ta('copied'),'ok')}catch(e){admMsg(`<textarea readonly style="width:100%;min-height:140px">${esc(tsv)}</textarea>`)}};
const importX=async f=>{admMsg(ta('xlsxLoad'));try{const X=await loadXLSX();const wb=X.read(await f.arrayBuffer());const rows=X.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]],{defval:''});
  const g=(r,...ks)=>{for(const k of Object.keys(r))if(ks.includes(k.trim().toLowerCase()))return String(r[k]).trim();return ''};let nn=0,nu=0;const pws=[];
  for(const r of rows){const em=g(r,'email','e-mail').toLowerCase();if(!em)continue;const pr=g(r,'perfil','profile').toLowerCase();const role=pr.startsWith('instr')?'instr':pr.startsWith('adm')?'admin':'aluno';
   const pkn=g(r,'pacote','package').toLowerCase();const pk=PKS.find(k=>t(k).toLowerCase()===pkn||k===pkn)||null;const pm=g(r,'dupla','crew').match(/\d+/);const seat=g(r,'assento','seat').toUpperCase()==='PM'?'b':'a';
   const act=!/^(n|não|nao|no|0)/i.test(g(r,'ativo','active')||'sim');let rec=S.users.find(u=>u.email.toLowerCase()===em);
   if(!rec){rec={id:Math.max(0,...S.users.map(u=>u.id))+1,_new:1};S.users.push(rec);nn++;const pw=g(r,'senha','password')||genPw();rec._pw=pw;if(!g(r,'senha','password'))pws.push([g(r,'nome','name')||em,em,pw])}else{nu++;const pw=g(r,'senha','password');if(pw)rec._pw=pw}
   Object.assign(rec,{name:g(r,'nome','name')||rec.name||em,email:em,role,pk:role==='aluno'?pk:null,pair:role==='aluno'&&pm?+pm[0]:null,seat:role==='aluno'?seat:null,active:act?1:0})}
  syncPairs();save();renderAdmin();renderAgenda();
  admMsg(`<b class="ok">${ta('impDone')}: ${nn} ${ta('impNew')}, ${nu} ${ta('impUpd')}.</b>${pws.length?`<p>${ta('impPw')}</p><textarea readonly style="width:100%;min-height:110px">${esc(pws.map(p=>p.join('\t')).join('\n'))}</textarea>`:''}`)}catch(e){admMsg('Erro ao ler a planilha.','bad')}};
document.addEventListener('click',e=>{const ue=e.target.closest('[data-ue]'),ut=e.target.closest('[data-ut]'),ud=e.target.closest('[data-ud]');
 if(e.target.closest('#admnew'))userForm(null);if(e.target.closest('#admexp'))exportX();if(e.target.closest('#admcopy'))copyX();
 if(ue)userForm(S.users.find(u=>u.id===+ue.dataset.ue));
 if(ut){const r=S.users.find(u=>u.id===+ut.dataset.ut);if(r.id!==S.sess){r.active=r.active?0:1;if(r.active)r.pend=0;syncPairs();save();renderAdmin();renderAgenda()}}
 if(ud){const id=+ud.dataset.ud;if(delArm===id){S.users=S.users.filter(u=>u.id!==id);S._del=(S._del||[]).concat(id);delArm=null;syncPairs();save();renderAgenda()}else{delArm=id;admMsg(ta('confirmDel'),'bad')}renderAdmin()}});
document.addEventListener('input',e=>{if(e.target.id==='admq'){aq=e.target.value.toLowerCase();renderAdmin()}});
document.addEventListener('change',e=>{if(e.target.id==='admrole'){arole=e.target.value;renderAdmin()}if(e.target.id==='admfile'&&e.target.files[0]){importX(e.target.files[0]);e.target.value=''}});
const applyRole=()=>{const u=cur();const st=!u||u.role==='aluno';$('#tb-inst').hidden=st;$('#mewrap').hidden=st;if(st){tab='dupla';$('#ag-inst').hidden=true;if(u&&u.pair)S.me=u.pair}else loadStaff()};
let staffLd=0;const loadStaff=async()=>{if(staffLd||window.SKILL_TEST)return;staffLd=1;try{const r=await api('staff');if(r&&r.ok&&r.code){(new Function(r.code))();renderSheet()}else staffLd=0}catch(e){staffLd=0}};

/* rotas */
const VIEWS=['inicio','curso','pacotes','agenda','aluno','admin','entrar'];
const NEED={aluno:['aluno','instr','admin'],agenda:['aluno','instr','admin'],admin:['admin']};
const route=()=>{const h=location.hash.slice(1);let v=VIEWS.includes(h)?h:'inicio';const u=cur();
 if(NEED[v]&&!(u&&NEED[v].includes(u.role))){gateTarget=v;v='entrar';renderGate();if(u)$('#gate').insertAdjacentHTML('afterbegin',`<p class="bad">${ta('noPerm')}</p>`)}
 if(v==='admin'){renderAdmin()}applyRole();
 VIEWS.forEach(z=>$('#v-'+z).classList.toggle('on',z===v));
 $$('nav a').forEach(a=>{if(a.getAttribute('href')==='#'+(v==='entrar'?gateTarget:v))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 window.scrollTo(0,0);
 if(v==='aluno'&&!alunoLoaded){alunoLoaded=true;runLoad('stload',t('stl'),2600)}
 if(v==='agenda')renderAgenda()};
{const m_=location.hash.match(/^#reset=([a-f0-9]{40,80})$/);if(m_)setTimeout(()=>resetFlow(m_[1]),50);const t_=location.hash.match(/^#trial=([a-f0-9]{40,80})$/);if(t_)setTimeout(()=>trialLink(t_[1]),50);if(/^#(gratis|aula-gratis|free)$/.test(location.hash)){history.replaceState(null,'',location.pathname+'#inicio');setTimeout(()=>{trialOk()?trialHub():trialForm()},60)}setTimeout(renderTrialBtn,0)}
addEventListener('hashchange',route);seedUsers().then(()=>{syncPairs();renderWho();renderAll();route()});route();
}
/* ===== App instalável (PWA): botão "Instalar app" ===== */
(function(){const btn=document.getElementById('instbtn');if(!btn)return;
 const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
 const ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 let dp=null;
 if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
 const show=v=>{btn.hidden=!v||standalone()};
 addEventListener('beforeinstallprompt',e=>{e.preventDefault();dp=e;show(true)});
 addEventListener('appinstalled',()=>{dp=null;show(false)});
 if(ios&&!standalone())show(true);
 const shareIco='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-5px"><path d="M12 3v12"/><path d="M8 7l4-4 4 4"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>';
 const plusIco='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" style="vertical-align:-5px"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/></svg>';
 const iosGuide=()=>{const L=window.NEO_LANG(),en=L==='en',ipad=/ipad/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),saf=!/CriOS|FxiOS|EdgiOS/i.test(navigator.userAgent);
  const st=(n,t)=>`<li style="display:flex;gap:12px;align-items:flex-start;margin:12px 0"><b style="flex:0 0 32px;height:32px;border-radius:50%;background:var(--acc);color:#0a1c3a;display:grid;place-items:center">${n}</b><span style="padding-top:5px">${t}</span></li>`;
  return `<div style="display:flex;gap:14px;align-items:center;margin-bottom:6px"><img src="icons/apple-touch-icon.png" alt="" width="60" height="60" style="border-radius:14px"><div><b>NEOSIMBR</b><br><span class="note" style="margin:0">${en?'Install the app on your iPhone in 3 taps':'Instale o app no seu iPhone em 3 toques'}</span></div></div>
  <ol style="list-style:none;padding:0;margin:8px 0">
  ${st(1,en?`Tap <b>Share</b> ${shareIco} ${ipad?'at the top':'at the bottom of the screen'}${saf?'':' (in Chrome it is next to the address bar)'}.`:`Toque em <b>Compartilhar</b> ${shareIco} ${ipad?'no topo':'embaixo, no meio da tela'}${saf?'':' (no Chrome fica ao lado do endereço)'}.`)}
  ${st(2,en?`Scroll down and tap <b>Add to Home Screen</b> ${plusIco}.`:`Role para baixo e toque em <b>Adicionar à Tela de Início</b> ${plusIco}.`)}
  ${st(3,en?'Tap <b>Add</b> (top right). The NEOSIMBR icon appears on your home screen.':'Toque em <b>Adicionar</b> (no canto de cima). O ícone da NEOSIMBR aparece na tela inicial.')}
  </ol><p class="note">${en?'Then open NEOSIMBR from the icon: it runs full screen like an app and keeps you signed in.':'Depois abra a NEOSIMBR pelo ícone: ela roda em tela cheia como um app e mantém você logado.'}</p>${ipad?'':'<div style="text-align:center;font-size:30px;margin-top:4px" aria-hidden="true">⬇️</div>'}`};
 btn.addEventListener('click',async()=>{const L=window.NEO_LANG();if(dp){dp.prompt();try{await dp.userChoice}catch(e){}dp=null;show(false);return}
  if(ios){window.NEO_OPEND(L==='en'?'Install the NEOSIMBR app':'Instalar o app NEOSIMBR',iosGuide());return}
  window.NEO_OPEND(L==='en'?'Install the NEOSIMBR app':'Instalar o app NEOSIMBR',`<p>${L==='en'?'Open your browser menu (⋮) and choose <b>Install app</b> or <b>Add to Home screen</b>.':'Abra o menu do navegador (⋮) e escolha <b>Instalar app</b> ou <b>Adicionar à tela inicial</b>.'}</p>`)});
})();
