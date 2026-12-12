/* A320neo / A321neo — diferenças e motor CFM LEAP-1A — ESQUELETO NEOSIMBR (conteúdo a detalhar) */
window.NEO_NEO=(()=>{
let L='pt',root,mi=0,si=0;const T=(pt,en)=>({pt,en});const x=o=>typeof o==='string'?o:o?(o[L]??o.pt):'';
const TITLE=T('A320neo / A321neo · Motor LEAP-1A e diferenças — NEOSIMBR (em construção)','A320neo / A321neo · LEAP-1A engine and differences — NEOSIMBR (under construction)');
/* cada cena: t = texto (rascunho), todo = o que falta desenhar/simular */
const S=(pt,en,todo)=>({t:T(pt,en),todo});
const M=[
 {name:T('1. Visão geral neo','1. neo overview'),scenes:[
  S('A família neo (New Engine Option) mantém a mesma cabine e a mesma filosofia do A320 clássico. As mudanças principais estão nos motores, nas pontas de asa (sharklets) e em alguns sistemas.','The neo (New Engine Option) family keeps the same cockpit and philosophy as the classic A320. The main changes are the engines, the wingtips (sharklets) and some systems.','Ilustração clássico × neo lado a lado'),
  S('Dois motores possíveis: CFM LEAP-1A ou Pratt & Whitney PW1100G. Neste módulo estudamos o LEAP-1A, usado no A321neo do curso.','Two possible engines: CFM LEAP-1A or Pratt & Whitney PW1100G. In this module we study the LEAP-1A, used on the course A321neo.','Tabela LEAP × PW1100G (só nomes e conceitos)'),
  S('A321neo: fuselagem mais longa que o A320, mais passageiros, peso máximo maior e configurações de portas diferentes conforme a versão. Valores exatos: ver o FCOM do operador.','A321neo: longer fuselage than the A320, more passengers, higher max weight and different door layouts depending on the version. Exact values: see the operator FCOM.','Desenho de comparação de tamanho A320 × A321 e portas')]},
 {name:T('2. Motor LEAP-1A','2. LEAP-1A engine'),scenes:[
  S('LEAP-1A: turbofan de dois eixos (N1 e N2), fan grande com alta razão de diluição, controlado por FADEC.','LEAP-1A: two-spool turbofan (N1 and N2), large high-bypass fan, controlled by FADEC.','Corte do motor NEOSIMBR (como o V2500 do capítulo de motores)'),
  S('Parâmetro principal de potência: N1 (no V2500 era o EPR). O E/WD mostra N1 como indicador principal.','Primary thrust parameter: N1 (on the V2500 it was EPR). The E/WD shows N1 as the main indication.','E/WD neo com N1 principal — simulação'),
  S('Partida automática: sequência com motorização a seco quando o motor está quente (para resfriar o rotor antes da ignição). Tempos e limites: FCOM.','Automatic start: sequence with dry motoring when the engine is hot (to cool the rotor before ignition). Times and limits: FCOM.','Simulação da partida neo com motorização'),
  S('Indicações da página ENGINE neo, vibração, óleo e alertas específicos do LEAP.','neo ENGINE page indications, vibration, oil and LEAP-specific alerts.','Página ENGINE neo — simulação'),
  S('Falhas do motor neo: partida, fogo, falha em voo — mesmos princípios do capítulo de motores, com as diferenças do LEAP.','neo engine failures: start, fire, in-flight failure — same principles as the engine chapter, with LEAP differences.','Cenários anormais')]},
 {name:T('3. Diferenças de cabine e sistemas','3. Cockpit and system differences'),scenes:[
  S('Cabine de comando: mesmos painéis e lógica; mudam páginas do ECAM ligadas ao motor e alguns botões conforme a versão.','Cockpit: same panels and logic; engine-related ECAM pages and some buttons change depending on the version.','Comparar overhead/pedestal clássico × neo'),
  S('Sharklets: pontas de asa maiores que reduzem o arrasto e o consumo.','Sharklets: larger wingtips that reduce drag and fuel burn.','Ilustração'),
  S('Outros sistemas que podem mudar no neo/A321neo: luzes LED, cabine de passageiros, combustível e portas.','Other systems that may change on neo/A321neo: LED lights, passenger cabin, fuel and doors.','Lista a confirmar com a documentação')]},
 {name:T('4. Comandos de voo e desempenho A321neo','4. A321neo flight controls and performance'),scenes:[
  S('Comandos de voo: mesmo fly-by-wire e leis do A320; o A321 é mais longo, então atenção à rotação e ao risco de tail strike.','Flight controls: same fly-by-wire and laws as the A320; the A321 is longer, so watch rotation and tail strike risk.','Animação de rotação e ângulo de tail strike'),
  S('Flaps, velocidades e desempenho diferentes pelo peso maior. Valores: FCOM/QRH do operador.','Different flaps, speeds and performance due to higher weight. Values: operator FCOM/QRH.','Tabela a preencher')]},
 {name:T('5. Procedimentos neo','5. neo procedures'),scenes:[
  S('O que muda nos procedimentos normais: partida, táxi com um motor (se permitido pelo operador), aquecimento e corte do motor.','What changes in normal procedures: start, single-engine taxi (if allowed by the operator), warm-up and engine shutdown.','Fluxos e checklists neo'),
  S('Alertas ECAM específicos do neo.','neo-specific ECAM alerts.','Cenários ECAM')]},
 {name:T('6. Resumo e quiz','6. Summary and quiz'),scenes:[
  S('Resumo das diferenças A320 clássico × A321neo LEAP.','Summary of classic A320 × A321neo LEAP differences.','Resumo interativo + quiz')]}
];
const CSS=`<style>.nk .say{font-size:17px;margin:8px 0}.nk .todo{background:#3a2a05;border:1px dashed #ffb020;color:#ffd58a;padding:10px 12px;border-radius:8px;margin-top:10px;font-size:14px}.nk .wip{display:inline-block;background:#ffb020;color:#0a1c3a;font-weight:700;border-radius:6px;padding:2px 8px;font-size:12px}.nk .ewd{background:#050b14;border-radius:12px;margin-top:12px}</style>`;
const ewd=()=>{const G='#2fd47a',W='#e7eef9';let g='';[1,2].forEach(n=>{const cx=n===1?190:410;g+=`<circle cx="${cx}" cy="90" r="56" fill="none" stroke="${W}" stroke-width="2" stroke-dasharray="270 500" transform="rotate(160 ${cx} 90)"/><line x1="${cx}" y1="90" x2="${cx+50*Math.cos(2.9)}" y2="${90+50*Math.sin(2.9)}" stroke="${G}" stroke-width="3"/><text x="${cx+10}" y="120" fill="${G}" font-size="20" text-anchor="middle" font-family="Saira,Arial">19.5</text>`});
 return `<svg class="ewd" viewBox="0 0 600 180" style="width:100%;display:block" role="img" aria-label="E/WD neo"><text x="300" y="94" fill="${W}" font-size="15" text-anchor="middle" font-family="Saira,Arial">N1</text><text x="300" y="112" fill="#22c8ec" font-size="12" text-anchor="middle" font-family="Saira,Arial">%</text>${g}<text x="300" y="170" fill="#9fb0c9" font-size="11" text-anchor="middle" font-family="Saira,Arial">${L==='en'?'Draft: N1 as primary parameter (LEAP-1A)':'Rascunho: N1 como parâmetro principal (LEAP-1A)'}</text></svg>`};
const render=()=>{const m=M[mi],sc=m.scenes[si];
 root.innerHTML=CSS+`<div class="nk"><p><span class="wip">${L==='en'?'SKELETON — content in production':'ESQUELETO — conteúdo em produção'}</span></p><div class="seg" style="margin-bottom:12px">${M.map((mm,i)=>`<button data-m="${i}" aria-selected="${i===mi}">${x(mm.name)}</button>`).join('')}</div>
 <div class="row" style="justify-content:space-between"><b>${x(m.name)}</b><span class="st">${si+1}/${m.scenes.length}</span></div><p class="say">${x(sc.t)}</p>${mi===1&&si===1?ewd():''}<div class="todo">🛠 ${L==='en'?'To build':'A construir'}: ${sc.todo}</div>
 <div class="row" style="justify-content:space-between;margin-top:14px"><button data-n="-1" ${si?'':'disabled'}>‹ ${L==='en'?'Previous':'Anterior'}</button><button class="pri" data-n="1" ${si<m.scenes.length-1?'':'disabled'}>${L==='en'?'Next':'Próximo'} ›</button></div>
 <p class="note">${L==='en'?'NEOSIMBR draft. Always check the operator FCOM for values and procedures.':'Rascunho NEOSIMBR. Confira sempre valores e procedimentos no FCOM do operador.'}</p></div>`};
const open=(c,lang)=>{L=lang;root=c;mi=0;si=0;render();root.addEventListener('click',e=>{const m=e.target.closest('[data-m]'),n=e.target.closest('[data-n]');if(m){mi=+m.dataset.m;si=0;render()}if(n){si=Math.max(0,Math.min(M[mi].scenes.length-1,si+ +n.dataset.n));render()}})};
return {open,hush:()=>{},title:l=>TITLE[l==='en'?'en':'pt']};
})();
