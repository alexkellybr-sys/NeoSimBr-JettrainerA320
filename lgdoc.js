/* Trem de pouso e freios — glossário e manual NEOSIMBR (estrutura FCOM ATA 32) */
window.LG_DOC={
gloss:[
['MLG','Main Landing Gear: trem principal, duas rodas, recolhe para dentro.','Main Landing Gear: two wheels, retracts inboard.'],
['NLG','Nose Landing Gear: trem do nariz, duas rodas, recolhe para a frente.','Nose Landing Gear: two wheels, retracts forward.'],
['LGCIU','Landing Gear Control and Interface Unit: dois computadores que comandam o trem e dão as indicações (dois triângulos).','Landing Gear Control and Interface Unit: two computers that control the gear and give indications (two triangles).'],
['BSCU','Brake and Steering Control Unit: comanda freio normal, antiderrapante, autobrake e direção.','Brake and Steering Control Unit: controls normal braking, anti-skid, autobrake and steering.'],
['DOWNLOCK','Trava de trem embaixo, no braço lateral (side brace).','Gear down lock, on the side brace.'],
['UPLOCK','Trava de trem em cima, na estrutura da caixa do trem.','Gear up lock, on the wheel well structure.'],
['UNLK','Luz vermelha: trem não travado na posição da alavanca.','Red light: gear not locked in the lever position.'],
['L/G CTL','Mensagem na WHEEL: desacordo entre alavanca e trem.','WHEEL message: disagreement between lever and gear.'],
['GRAVITY GEAR EXTN','Manivela: puxar e 3 voltas no sentido horário; trem desce pelo peso, portas ficam abertas.','Handcrank: pull and 3 turns clockwise; gear drops by weight, doors stay open.'],
['NORMAL BRAKING','Freio pelo hidráulico verde, com antiderrapante e autobrake.','Braking by green hydraulics, with anti-skid and autobrake.'],
['ALTERNATE BRAKING','Freio pelo amarelo (ou acumulador); com ou sem antiderrapante.','Braking by yellow (or accumulator); with or without anti-skid.'],
['ACCUMULATOR','Acumulador do freio amarelo; faixa verde segura o PARK BRK por 12 h.','Yellow brake accumulator; green band holds PARK BRK for 12 h.'],
['PARK BRK','Freio de estacionamento pelo sistema alternado; com ele ON o pedal não freia.','Parking brake via the alternate system; with it ON the pedal does not brake.'],
['A/SKID','Antiderrapante: solta a roda que vai travar; traços REL verdes na WHEEL.','Anti-skid: releases a wheel about to lock; green REL dashes on WHEEL.'],
['AUTO BRK','Autobrake LO, MED ou MAX; disparado pelos ground spoilers.','Autobrake LO, MED or MAX; triggered by the ground spoilers.'],
['DECEL','Luz verde: desaceleração atingiu 80% da escolhida.','Green light: deceleration reached 80% of the selected one.'],
['BRK FAN','Ventiladores de freio; HOT âmbar acima de 300 °C.','Brake fans; amber HOT above 300 °C.'],
['TILLER','Volante de direção do nariz, um em cada console lateral; até 75°.','Nose wheel steering handwheel, one on each side console; up to 75°.'],
['RUDDER PEDAL DISC','Botão no volante que desconecta os pedais da roda do nariz.','Button on the handwheel that disconnects the pedals from the nose wheel.'],
['NWS','Nose Wheel Steering: direção do nariz pelo amarelo; pedais até 6°, zerando em 130 kt.','Nose Wheel Steering: by yellow; pedals up to 6°, zero at 130 kt.'],
['NW STRG DISC','Memo: pino de reboque instalado; âmbar com motor ligado.','Memo: towing pin installed; amber with an engine running.'],
['CARBON BRAKES','Freios de discos de carbono; pinos de desgaste conferidos com PARK BRK ON.','Carbon disc brakes; wear pins checked with PARK BRK ON.'],
['VLO / VLE','Velocidades de operar / com trem estendido (confira no FCOM).','Gear operating / extended speeds (check the FCOM).']
],
manual:[
{n:'32-00-10',t:{pt:'Descrição geral',en:'General description'},b:{pt:'Trem triciclo, recolhimento hidráulico (verde), dois LGCIU. Principal recolhe para dentro, nariz para a frente. Freios de carbono com A/SKID, AUTO BRK e ventiladores. Direção do nariz pelo amarelo, comandada pelo BSCU.',en:'Tricycle gear, hydraulic retraction (green), two LGCIUs. Main gear retracts inboard, nose forward. Carbon brakes with A/SKID, AUTO BRK and fans. Nose wheel steering by yellow, controlled by the BSCU.'},info:['lever','ind']},
{n:'32-30-10',t:{pt:'Extensão e recolhimento',en:'Extension and retraction'},b:{pt:'Sequência: portas abrem, trem destrava e se move, portas fecham. No recolhimento o principal freia as rodas. Extensão por gravidade: 3 voltas na manivela; portas ficam abertas.',en:'Sequence: doors open, gear unlocks and moves, doors close. On retraction the main gear brakes its wheels. Gravity extension: 3 turns of the handcrank; doors stay open.'},info:['grav','sd']},
{n:'32-40-10',t:{pt:'Freios',en:'Brakes'},tbl:[['Modo / Mode','Condição / Condition'],['NORMAL (verde)','A/SKID ON e pressão verde'],['ALTERNATE com A/SKID (amarelo)','sem verde, com BSCU'],['ALTERNATE sem A/SKID','A/SKID OFF ou falha: máx. 1000 PSI'],['PARK BRK','amarelo/acumulador; pedal não freia']]},
{n:'32-42-10',t:{pt:'Autobrake e antiderrapante',en:'Autobrake and anti-skid'},b:{pt:'LO: freia ~4 s após os spoilers; MED: ~2 s; MAX: imediato (decolagem). Desarma pelo botão ou pedal (um em LO/MED, dois em MAX). DECEL verde ≥ 80%.',en:'LO: brakes ~4 s after spoilers; MED: ~2 s; MAX: immediate (takeoff). Disarms by pushbutton or pedal (one in LO/MED, both in MAX). Green DECEL ≥ 80%.'},info:['ab-LO','askid','tri']},
{n:'32-47-10',t:{pt:'Temperatura dos freios',en:'Brake temperature'},b:{pt:'Arco verde > 100 °C; âmbar > 300 °C (BRAKES HOT). Manutenção: diferença > 150 °C no mesmo trem ou média > 200 °C entre trens.',en:'Green arc > 100 °C; amber > 300 °C (BRAKES HOT). Maintenance: difference > 150 °C on the same gear or average > 200 °C between gears.'},info:['fan']},
{n:'32-50-10',t:{pt:'Direção do nariz',en:'Nose wheel steering'},b:{pt:'Volantes até 75° (somam). Pedais até 6°, zero em 130 kt. Botão de desconexão no volante. Pino de reboque: NW STRG DISC.',en:'Handwheels up to 75° (added). Pedals up to 6°, zero at 130 kt. Disconnect button on the handwheel. Towing pin: NW STRG DISC.'},info:['til-L','pk']}
]};
