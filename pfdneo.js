/* NEOSIMBR — PFD A320 próprio (mesmo desenho do PFD do simulador JetTrainer, pfd.py)
   Gera o Primary Flight Display em SVG (espaço 1000 x 1000) para todas as aulas do curso.
   Fonte B612 (fonte de cockpit, licença SIL OFL — fonts/OFL.txt). */
window.NEOPFD = (function () {
  const PRETO = '#000', BRANCO = '#fff', VERDE = '#00ff00', CIANO = '#00e6ff', MAGENTA = '#ff50ff',
    AMARELO = '#ffeb00', AMBAR = '#ff9600', VERMELHO = '#ff2828', CEU = '#4294f7', TERRA = '#904b21',
    FITA = '#76757a', CINZA = '#969696';
  const CX = 435, CY = 510, PX_GRAU = 11, VEL_X0 = 10, VEL_X1 = 150, VEL_Y0 = 240, VEL_Y1 = 780, PX_KT = 6.3,
    ALT_X0 = 742, ALT_X1 = 822, PX_FT = 0.48, VS_X0 = 922, VS_X1 = 985,
    HDG_X0 = 200, HDG_X1 = 670, HDG_Y0 = 922, HDG_Y1 = 995, PX_GRAU_HDG = 9.5;
  let uid = 0;

  // fonte B612 (carrega uma vez)
  (function () {
    if (document.getElementById('neopfd-fonte')) return;
    const st = document.createElement('style'); st.id = 'neopfd-fonte';
    st.textContent = "@font-face{font-family:'B612';src:url('fonts/B612-Regular.ttf') format('truetype');font-display:swap}" +
      "@font-face{font-family:'B612 Mono';src:url('fonts/B612Mono-Regular.ttf') format('truetype');font-display:swap}";
    (document.head || document.documentElement).appendChild(st);
  })();

  const n = v => Math.round(v * 10) / 10;
  const esc = t => String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const T = (t, x, y, cor, tam, anc, extra) => `<text x="${n(x)}" y="${n(y)}" fill="${cor}" font-size="${tam || 40}" text-anchor="${anc === 'l' ? 'start' : anc === 'r' ? 'end' : 'middle'}" dominant-baseline="central"${extra || ''}>${esc(t)}</text>`;
  const L = (x1, y1, x2, y2, cor, w) => `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" stroke="${cor}" stroke-width="${w || 3}"/>`;
  const R = (x0, y0, x1, y1, cor, w) => w ? `<rect x="${n(x0)}" y="${n(y0)}" width="${n(x1 - x0)}" height="${n(y1 - y0)}" fill="none" stroke="${cor}" stroke-width="${w}"/>` : `<rect x="${n(x0)}" y="${n(y0)}" width="${n(x1 - x0)}" height="${n(y1 - y0)}" fill="${cor}"/>`;
  const P = (pts, cor, w) => `<polygon points="${pts.map(p => n(p[0]) + ',' + n(p[1])).join(' ')}" ${w ? `fill="none" stroke="${cor}" stroke-width="${w}"` : `fill="${cor}"`}/>`;
  const C = (x, y, r, cor, w) => `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" ${w ? `fill="none" stroke="${cor}" stroke-width="${w}"` : `fill="${cor}"`}/>`;

  /* e: estado
     ias, tend, mach, pitch, bank, beta, betaAlvo (beta target azul, motor falhado), alt, vs, ra (null = sem RA), hdg, trk,
     baro ('STD' ou número), vmax, vls, vap (alfa prot), vmx (alfa max), v1, vfs:[letra,vel], gdot,
     vAlvo, vGer (magenta), altAlvo, altGer, solo (elevação p/ fita vermelha),
     fd (true = barras), fdP, fdR, fpv (graus) / drift, ls:{gs,loc,ident,freq,dme,crs}, npa:{vdev,ldev}, vdev,
     lei ('N' normal, 'X' sem proteção de inclinação, 'A' alternada, 'D' direta, 'M' backup), fma:[5 colunas texto, \n = linhas], fmaCor:[cores], arm:[5], caixa:[bool x5], flags:{SPD,ATT,ALT,HDG,VS} */
  function svg(e, op) {
    op = op || {};
    const id = 'np' + (++uid);
    let o = '';
    o += atitude(e, id);
    o += fitaVel(e, id);
    o += fitaAlt(e, id);
    o += escalaVS(e, id);
    o += fitaProa(e, id);
    o += ils(e);
    o += fma(e);
    o += rodape(e);
    if (op.semSvg) return `<g font-family="'B612',Arial,sans-serif">${o}</g>`;
    return `<svg viewBox="0 0 1000 1000" style="width:100%;display:block;background:#000;border-radius:10px" font-family="'B612',Arial,sans-serif">${o}</svg>`;
  }

  // ---------- FMA ----------
  function fma(e) {
    let o = '';
    [205, 415, 645, 845].forEach(x => o += L(x, 8, x, 135, CINZA, 3));
    const centros = [103, 310, 530, 745, 922];
    const f = e.fma || [], a = e.arm || [], cx = e.caixa || [], cor = e.fmaCor || [];
    for (let i = 0; i < 5; i++) {
      const lin = String(f[i] || '').split('\n').filter((t, j, arr) => t || j < arr.length - 1);
      lin.forEach((t, j) => {
        if (!t) return;
        const c = (cor[i] && cor[i][j]) || (i >= 3 ? BRANCO : VERDE);
        o += T(t, centros[i], 30 + j * 45, c, i === 4 ? 32 : 34);
      });
      if (a[i]) o += T(a[i], centros[i], 30 + Math.max(1, lin.length) * 45, CIANO, 34);
      if (cx[i] && lin.length && lin[0]) {
        const w = i === 0 ? 190 : i === 4 ? 145 : 190, h = lin.length > 1 ? 88 : 44;
        o += R(centros[i] - w / 2, 8, centros[i] + w / 2, 8 + h, BRANCO, 3);
      }
    }
    return o;
  }

  // ---------- atitude ----------
  function atitude(e, id) {
    const pitch = e.pitch || 0, bank = e.bank || 0;
    let o = `<clipPath id="${id}e"><circle cx="${CX}" cy="${CY}" r="300"/></clipPath><clipPath id="${id}r"><rect x="200" y="230" width="470" height="560"/></clipPath>`;
    o += `<g clip-path="url(#${id}r)"><g clip-path="url(#${id}e)"><g transform="rotate(${n(-bank)} ${CX} ${CY}) translate(0 ${n(pitch * PX_GRAU)})">`;
    if (e.flags && e.flags.ATT) {
      o += R(-2000, -2000, 3000, 3000, PRETO);
    } else {
      o += R(-3000 + CX, -3000 + CY, 3000 + CX, CY, CEU) + R(-3000 + CX, CY, 3000 + CX, 3000 + CY, TERRA);
      o += L(CX - 3000, CY, CX + 3000, CY, BRANCO, 3);
      for (let d = -30; d <= 30; d += 10) { const x = CX + d * PX_GRAU_HDG; o += L(x, CY, x, CY + 8, BRANCO, 2) }
      for (let t = -80; t <= 80; t++) {
        const g = t * 2.5; if (g === 0 || Math.abs(g - pitch) > 22) continue;
        const y = CY - g * PX_GRAU, w = g % 10 === 0 ? 72 : g % 5 === 0 ? 36 : 18;
        o += L(CX - w, y, CX + w, y, BRANCO, 3);
        if (g % 10 === 0) {
          const nn = Math.abs(g);
          o += T(nn, CX - w - 26, y, BRANCO, 36) + T(nn, CX + w + 26, y, BRANCO, 36);
        }
      }
      const lei = e.lei || 'N';
      [30, -15].forEach(g => {
        const y = CY - g * PX_GRAU;
        if (lei === 'N') [-1, 1].forEach(s => { o += L(CX + s * 105, y - 6, CX + s * 135, y - 6, VERDE, 4) + L(CX + s * 105, y + 6, CX + s * 135, y + 6, VERDE, 4) });
        else if (lei === 'A' || lei === 'D') [-1, 1].forEach(s => { o += T('×', CX + s * 120, y, AMBAR, 48) });
      });
    }
    o += `</g></g></g>`;
    o += escalaInclinacao(e);
    o += diretorVoo(e);
    o += simboloAviao();
    if (e.fpv != null) {
      const bx = CX + (e.drift || 0) * PX_GRAU_HDG, by = CY + (pitch - e.fpv) * PX_GRAU;
      o += `<g transform="rotate(${n(-bank)} ${n(bx)} ${n(by)})">` + C(bx, by, 14, VERDE, 4) + L(bx - 50, by, bx - 14, by, VERDE, 4) + L(bx + 14, by, bx + 50, by, VERDE, 4) + L(bx, by - 14, bx, by - 32, VERDE, 4) + `</g>`;
    }
    if (e.ra != null && e.ra < 2500) {
      const r = e.ra, v = r < 10 ? Math.max(0, Math.round(r)) : r < 50 ? Math.round(r / 5) * 5 : Math.round(r / 10) * 10;
      o += T(v, CX, 745, e.raAmbar ? AMBAR : VERDE, 46);
    }
    if (e.flags && e.flags.ATT) o += T('ATT', CX, 470, VERMELHO, 52);
    return o;
  }

  function escalaInclinacao(e) {
    const r = 245, bank = e.bank || 0;
    let o = '';
    [10, 20, 30, 45].forEach(ang => [-1, 1].forEach(s => {
      const a = (-90 + s * ang) * Math.PI / 180, comp = ang === 30 ? 24 : ang === 45 ? 26 : 16;
      o += L(CX + r * Math.cos(a), CY + r * Math.sin(a), CX + (r + comp) * Math.cos(a), CY + (r + comp) * Math.sin(a), BRANCO, 4);
    }));
    const lei = e.lei || 'N';
    if (lei === 'N' || lei === 'X') [-1, 1].forEach(s => [-6, 6].forEach(off => {
      const ax = (-90 + s * 67) * Math.PI / 180 + (off / 6) * Math.PI / 180;
      o += L(CX + (r - 6) * Math.cos(ax), CY + (r - 6) * Math.sin(ax), CX + (r + 12) * Math.cos(ax), CY + (r + 12) * Math.sin(ax), lei === 'N' ? VERDE : AMBAR, 3);
    }));
    else if (lei === 'A' || lei === 'D') [-1, 1].forEach(s => { const a = (-90 + s * 67) * Math.PI / 180; o += T('×', CX + (r + 4) * Math.cos(a), CY + (r + 4) * Math.sin(a), AMBAR, 44) });
    o += P([[CX - 18, CY - r - 38], [CX + 18, CY - r - 38], [CX, CY - r - 8]], AMARELO, 3);
    const cor = e.betaAlvo != null ? '#00e6ff' : (Math.abs(bank) > 33 ? AMBAR : AMARELO), b = Math.max(-20, Math.min(20, (e.betaAlvo != null ? e.betaAlvo : (e.beta || 0)) * 6));
    o += `<g transform="rotate(${n(-bank)} ${CX} ${CY})">` + P([[CX, CY - r + 4], [CX - 20, CY - r + 34], [CX + 20, CY - r + 34]], cor, 3) +
      P([[CX - 24 + b, CY - r + 40], [CX + 24 + b, CY - r + 40], [CX + 30 + b, CY - r + 52], [CX - 30 + b, CY - r + 52]], cor, 3) + `</g>`;
    return o;
  }

  function simboloAviao() {
    let o = '';
    [-1, 1].forEach(s => {
      const x0 = CX + s * 185, x1 = CX + s * 72, xi = x1 - s * 18;
      const pts = [[x0, CY - 9], [x1, CY - 9], [x1, CY + 38], [xi, CY + 38], [xi, CY + 9], [x0, CY + 9]];
      o += P(pts, PRETO) + P(pts, AMARELO, 3);
    });
    o += R(CX - 9, CY - 9, CX + 9, CY + 9, PRETO) + R(CX - 9, CY - 9, CX + 9, CY + 9, AMARELO, 3);
    o += R(VEL_X1 - 50, CY - 3, VEL_X1 + 40, CY + 3, AMARELO) + R(680, CY - 7, 718, CY + 7, AMARELO);
    return o;
  }

  function diretorVoo(e) {
    if (!e.fd) return '';
    const x = CX + Math.max(-150, Math.min(150, (e.fdR || 0) * 6)), y = CY + Math.max(-150, Math.min(150, -(e.fdP || 0) * PX_GRAU));
    return L(x, CY - 150, x, CY + 150, VERDE, 5) + L(CX - 150, y, CX + 150, y, VERDE, 5);
  }

  // ---------- velocidade ----------
  function fitaVel(e, id) {
    if (e.flags && e.flags.SPD) return R(VEL_X0, VEL_Y0, VEL_X1, VEL_Y1, VERMELHO, 3) + T('SPD', 80, CY, VERMELHO, 50);
    const ias = Math.max(e.ias || 0, 30), yv = v => CY - (v - ias) * PX_KT;
    let o = `<clipPath id="${id}v"><rect x="0" y="${VEL_Y0}" width="200" height="${VEL_Y1 - VEL_Y0}"/></clipPath>` + R(VEL_X0, VEL_Y0, VEL_X1, VEL_Y1, FITA) + `<g clip-path="url(#${id}v)">`;
    const baixo = Math.max(30, Math.floor(ias) - 50);
    for (let v = baixo - baixo % 10; v < ias + 50; v += 10) {
      if (v < 30) continue; const y = yv(v);
      o += L(VEL_X1 - 22, y, VEL_X1, y, BRANCO, 3);
      if (v % 20 === 0) o += T(v < 100 ? String(v).padStart(3, '0') : v, VEL_X0 + 52, y, BRANCO, 42);
    }
    if (e.vmax) {           // VMAX / VFE: faixa vermelha e preta
      let y = Math.min(yv(e.vmax), VEL_Y1), i = 0;
      while (y > VEL_Y0 - 18) { o += R(VEL_X1, y - 18, VEL_X1 + 16, y, i % 2 ? PRETO : VERMELHO); y -= 18; i++ }
    }
    const yap = e.vap ? yv(e.vap) : VEL_Y1 + 40;
    if (e.vls) { const y = yv(e.vls); if (y < VEL_Y1 + 40) o += L(VEL_X1 + 2, y, VEL_X1 + 16, y, AMBAR, 3) + L(VEL_X1 + 9, y, VEL_X1 + 9, Math.min(yap, VEL_Y1 + 40), AMBAR, 3) }
    if (e.vap) {
      let y = yap, i = 0; const lim = e.vmx ? yv(e.vmx) : VEL_Y1 + 40;
      while (y < Math.min(lim, VEL_Y1 + 20)) { o += R(VEL_X1, y, VEL_X1 + 16, Math.min(y + 16, lim), i % 2 ? PRETO : AMBAR); y += 16; i++ }
    }
    if (e.vmx) { const y = yv(e.vmx); if (y < VEL_Y1 + 40) o += R(VEL_X1, y, VEL_X1 + 16, VEL_Y1 + 40, VERMELHO) }
    if (e.vsw) {           // VSW (lei alternada/direta): faixa vermelha e preta para baixo
      let y = Math.max(yv(e.vsw), VEL_Y0 - 18), i = 0;
      while (y < VEL_Y1 + 18) { o += R(VEL_X1, y, VEL_X1 + 16, y + 18, i % 2 ? PRETO : VERMELHO); y += 18; i++ }
    }
    if (e.vmaxAmbar) { const y = yv(e.vmaxAmbar); o += L(VEL_X1 - 6, y, VEL_X1 + 20, y, AMBAR, 5) }
    if (e.vmaxVerde) { const y = yv(e.vmaxVerde); o += L(VEL_X1 - 6, y - 6, VEL_X1 + 20, y - 6, VERDE, 4) + L(VEL_X1 - 6, y + 6, VEL_X1 + 20, y + 6, VERDE, 4) }
    if (e.v1) { const y = yv(e.v1); o += T('1', VEL_X1 + 30, y, CIANO, 40) }
    if (e.vfs && e.vfs[1]) { const y = yv(e.vfs[1]); o += L(VEL_X1 - 6, y, VEL_X1 + 6, y, VERDE, 4) + T(e.vfs[0], VEL_X1 + 28, y, VERDE, 38) }
    if (e.gdot) { const y = yv(e.gdot); o += C(VEL_X1 + 14, y, 11, VERDE, 4) }
    const cor = e.vGer ? MAGENTA : CIANO;
    if (e.vAlvo) { const y = yv(e.vAlvo); if (y >= VEL_Y0 && y <= VEL_Y1) o += P([[VEL_X1 - 4, y], [VEL_X1 + 30, y - 18], [VEL_X1 + 30, y + 18]], cor, 3) }
    o += `</g>`;
    o += L(VEL_X0, VEL_Y0, VEL_X1 + 25, VEL_Y0, BRANCO, 3) + L(VEL_X0, VEL_Y1, VEL_X1 + 25, VEL_Y1, BRANCO, 3);
    if (e.vAlvo) { const y = yv(e.vAlvo); if (y < VEL_Y0) o += T(Math.round(e.vAlvo), 80, VEL_Y0 - 22, cor, 40); else if (y > VEL_Y1) o += T(Math.round(e.vAlvo), 80, VEL_Y1 + 24, cor, 40) }
    const tend = e.tend || 0;
    if (Math.abs(tend) > 2) {
      const yt = Math.max(VEL_Y0 + 6, Math.min(VEL_Y1 - 6, CY - tend * PX_KT)), xa = VEL_X1 - 6, d = tend > 0 ? 10 : -10;
      o += L(xa, CY, xa, yt, AMARELO, 3) + L(xa - 9, yt + d, xa, yt, AMARELO, 3) + L(xa + 9, yt + d, xa, yt, AMARELO, 3);
    }
    if (e.mach) { const m = typeof e.mach === 'number' ? '.' + String(Math.round(e.mach * 1000)).padStart(3, '0').slice(0, 3) : e.mach; o += T(m, 80, VEL_Y1 + 70, VERDE, 42) }
    return o;
  }

  // ---------- altitude ----------
  function fitaAlt(e, id) {
    if (e.flags && e.flags.ALT) return R(ALT_X0, VEL_Y0, ALT_X1, VEL_Y1, VERMELHO, 3) + T('ALT', 782, CY, VERMELHO, 50);
    const alt = e.alt || 0, ya = a => CY - (a - alt) * PX_FT;
    let o = `<clipPath id="${id}a"><rect x="${ALT_X0 - 30}" y="${VEL_Y0}" width="140" height="${VEL_Y1 - VEL_Y0}"/></clipPath>` + R(ALT_X0, VEL_Y0, ALT_X1, VEL_Y1, FITA) + `<g clip-path="url(#${id}a)">`;
    const a0 = Math.floor(alt) - 700;
    for (let a = a0 - ((a0 % 100) + 100) % 100; a < alt + 700; a += 100) {
      const y = ya(a);
      o += L(ALT_X1 - 18, y, ALT_X1, y, BRANCO, 3);
      if (a % 500 === 0) o += T(String(Math.abs(a) / 100).padStart(3, '0'), ALT_X0 + 4, y, BRANCO, 42, 'l') + L(ALT_X0 - 20, y, ALT_X0 - 6, y, BRANCO, 3);
    }
    if (e.solo != null) { const y = ya(e.solo); if (y < VEL_Y1) o += R(ALT_X0, Math.max(VEL_Y0, y), ALT_X1, VEL_Y1, '#d02020') }
    o += `</g>`;
    o += L(ALT_X0 - 20, VEL_Y0, ALT_X1 + 10, VEL_Y0, BRANCO, 3) + L(ALT_X0 - 20, VEL_Y1, ALT_X1 + 10, VEL_Y1, BRANCO, 3);
    if (e.altAlvo != null && e.altAlvo !== '') {
      const num = typeof e.altAlvo === 'number' ? e.altAlvo : parseFloat(String(e.altAlvo).replace(/^FL/i, '')) * (/^FL/i.test(String(e.altAlvo)) ? 100 : 1);
      const txt = typeof e.altAlvo === 'number' ? (e.baro === 'STD' ? 'FL' + String(Math.round(num / 100)).padStart(3, '0') : Math.round(num)) : e.altAlvo;
      const cor = e.altGer ? MAGENTA : CIANO, y = isNaN(num) ? -1e9 : ya(num);
      if (y < VEL_Y0 + 10) o += T(txt, 790, VEL_Y0 - 24, cor, 42);
      else if (y > VEL_Y1 - 10) o += T(txt, 790, VEL_Y1 + 26, cor, 42);
      else o += R(ALT_X0 + 2, y - 30, ALT_X1 - 2, y + 30, cor, 3);
    }
    // janela amarela com tambor
    o += R(ALT_X0 - 40, CY - 33, ALT_X1 + 2, CY + 33, PRETO) + R(ALT_X0 - 70, CY - 3, ALT_X0 - 40, CY + 3, AMARELO) + R(ALT_X1, CY - 52, ALT_X1 + 64, CY + 52, PRETO);
    o += `<path d="M${ALT_X0 - 40} ${CY - 33}H${ALT_X1}V${CY - 52}H${ALT_X1 + 64}V${CY + 52}H${ALT_X1}V${CY + 33}H${ALT_X0 - 40}" fill="none" stroke="${AMARELO}" stroke-width="3"/>`;
    const a = Math.max(0, alt), cent = Math.floor(a / 100), resto = a % 100, base = Math.floor(resto / 20) * 20, fr = (resto - base) / 20;
    o += T(cent, ALT_X1 - 6, CY, VERDE, 62, 'r');
    o += `<clipPath id="${id}t"><rect x="${ALT_X1 + 2}" y="${CY - 50}" width="60" height="100"/></clipPath><g clip-path="url(#${id}t)">`;
    for (let i = -2; i <= 2; i++) { const v = ((base + i * 20) % 100 + 100) % 100; o += T(String(v).padStart(2, '0'), ALT_X1 + 32, CY + (fr - i) * 34, VERDE, 40) }
    o += `</g>`;
    if (e.vdev != null) {   // V/DEV (descida gerenciada) ao lado da fita
      const y = CY + Math.max(-2.3, Math.min(2.3, e.vdev)) * 95;
      o += L(694, CY - 190, 706, CY - 190, BRANCO, 3) + L(694, CY + 190, 706, CY + 190, BRANCO, 3) + C(700, y, 12, MAGENTA, 4) + T('V/DEV', 700, VEL_Y0 - 30, MAGENTA, 24);
    }
    return o;
  }

  // ---------- V/S ----------
  function yvs(vs) {
    const a = Math.abs(vs); const d = a <= 1000 ? a / 1000 * 130 : a <= 2000 ? 130 + (a - 1000) / 1000 * 75 : 205 + Math.min(a - 2000, 4000) / 4000 * 95;
    return vs > 0 ? CY - d : CY + d;
  }
  function escalaVS(e, id) {
    if (e.flags && e.flags.VS) return T('V', 955, CY - 30, VERMELHO, 46) + T('/', 955, CY, VERMELHO, 46) + T('S', 955, CY + 30, VERMELHO, 46);
    let o = P([[VS_X0, 200], [VS_X0 + 40, 200], [VS_X1, 300], [VS_X1, 720], [VS_X0 + 40, 820], [VS_X0, 820]], FITA);
    [[6000, '6'], [2000, '2'], [1000, '1'], [-1000, '1'], [-2000, '2'], [-6000, '6']].forEach(([v, l]) => { const y = yvs(v); o += T(l, VS_X0 + 12, y, BRANCO, 36) + R(VS_X0 + 24, y - 3, VS_X0 + 34, y + 3, BRANCO) });
    [500, 1500, 4000, -500, -1500, -4000].forEach(v => { const y = yvs(v); o += L(VS_X0 + 22, y, VS_X0 + 34, y, BRANCO, 3) });
    o += R(VS_X0 + 12, CY - 4, VS_X0 + 40, CY + 4, AMARELO);
    const vs = e.vs || 0, y = yvs(vs), cor = Math.abs(vs) > 6000 || e.vsAmbar ? AMBAR : VERDE;
    o += `<clipPath id="${id}s"><rect x="${VS_X0}" y="190" width="200" height="640"/></clipPath><g clip-path="url(#${id}s)">` + L(VS_X0 + 6, y, 1060, CY, cor, 5) + `</g>`;
    if (Math.abs(vs) >= 200) { const yb = vs > 0 ? y - 28 : y + 28; o += R(VS_X0 + 2, yb - 20, VS_X0 + 56, yb + 20, PRETO) + T(String(Math.round(Math.abs(vs) / 100)).padStart(2, '0'), VS_X0 + 29, yb, cor, 38) }
    return o;
  }

  // ---------- proa ----------
  function fitaProa(e, id) {
    if (e.flags && e.flags.HDG) return R(HDG_X0, HDG_Y0, HDG_X1, HDG_Y1, VERMELHO, 3) + T('HDG', CX, (HDG_Y0 + HDG_Y1) / 2, VERMELHO, 50);
    const hdg = e.hdg || 0, xh = h => CX + (((h - hdg + 540) % 360) - 180) * PX_GRAU_HDG;
    let o = `<clipPath id="${id}h"><rect x="${HDG_X0}" y="${HDG_Y0 - 60}" width="${HDG_X1 - HDG_X0}" height="200"/></clipPath><g clip-path="url(#${id}h)">` + R(HDG_X0, HDG_Y0, HDG_X1, HDG_Y1, FITA);
    for (let h = Math.floor(hdg) - 30; h <= Math.floor(hdg) + 30; h++) {
      if (((h % 5) + 5) % 5) continue; const x = xh(h), hh = ((h % 360) + 360) % 360;
      o += L(x, HDG_Y0, x, HDG_Y0 + (hh % 10 === 0 ? 22 : 12), BRANCO, 3);
      if (hh % 10 === 0) { const nn = hh / 10; o += T(nn, x, HDG_Y0 + 48, BRANCO, nn % 3 === 0 ? 44 : 36) }
    }
    const xt = xh(e.trk != null ? e.trk : hdg);
    o += P([[xt, HDG_Y0 - 30], [xt + 12, HDG_Y0 - 12], [xt, HDG_Y0 + 6], [xt - 12, HDG_Y0 - 12]], VERDE, 3);
    if (e.ls && e.ls.crs != null) { const xc = xh(e.ls.crs); o += L(xc, HDG_Y0 - 10, xc, HDG_Y0 + 60, MAGENTA, 4) + L(xc - 16, HDG_Y0 + 42, xc + 16, HDG_Y0 + 42, MAGENTA, 4) }
    if (e.hdgSel != null) { const xs = xh(e.hdgSel); o += P([[xs, HDG_Y0], [xs - 12, HDG_Y0 - 20], [xs + 12, HDG_Y0 - 20]], CIANO, 3) }
    o += `</g>` + L(HDG_X0, HDG_Y0, HDG_X1, HDG_Y0, BRANCO, 3) + R(CX - 4, HDG_Y0 - 50, CX + 4, HDG_Y0 + 8, AMARELO);
    return o;
  }

  // ---------- ILS / NPA ----------
  function ils(e) {
    const s = e.ls, np = e.npa;
    if (!s && !np) return '';
    let o = '';
    [-2, -1, 1, 2].forEach(i => o += C(CX + i * 95, 828, 8, BRANCO, 3) + C(700, CY + i * 95, 8, BRANCO, 3));
    o += R(CX - 4, 805, CX + 4, 850, AMARELO) + R(688, CY - 4, 712, CY + 4, AMARELO);
    const cl = v => Math.max(-2.3, Math.min(2.3, v));
    if (s) {
      if (s.loc != null) { const x = CX + cl(s.loc) * 95; o += P([[x, 814], [x + 26, 828], [x, 842], [x - 26, 828]], MAGENTA, 3) }
      if (s.gs != null) { const y = CY + cl(s.gs) * 95; o += P([[700, y - 26], [714, y], [700, y + 26], [686, y]], MAGENTA, 3) }
      if (s.ident) o += T(s.ident, 10, 870, MAGENTA, 40, 'l');
      if (s.freq) o += T(s.freq, 10, 915, MAGENTA, 40, 'l');
      if (s.dme != null && s.dme !== '') { o += T(typeof s.dme === 'number' ? s.dme.toFixed(1) : s.dme, 10, 960, MAGENTA, 40, 'l') + T('NM', 120, 965, CIANO, 30, 'l') }
    }
    if (np) {
      if (np.ldev != null) { const x = CX + cl(np.ldev) * 95; o += R(x - 14, 818, x + 14, 838, MAGENTA, 4) }
      if (np.vdev != null) { const y = CY + cl(np.vdev) * 95; o += R(690, y - 14, 710, y + 14, MAGENTA, 4) }
      o += T('V/DEV', 700, VEL_Y0 - 30, MAGENTA, 24);
    }
    return o;
  }

  // ---------- rodapé ----------
  function rodape(e) {
    if (e.baro == null || e.baro === '') return '';
    if (e.baro === 'STD') return R(745, 840, 835, 890, AMARELO, 3) + T('STD', 790, 865, CIANO, 44);
    return T('QNH', 790, 865, BRANCO, 40, 'r') + T(e.baro, 815, 865, CIANO, 44, 'l');
  }

  // zonas clicáveis das aulas (espaço 1000 x 1000)
  const ZONAS = {
    fma0: [0, 0, 205, 140], fma1: [205, 0, 210, 140], fma2: [415, 0, 230, 140], fma3: [645, 0, 200, 140], fma4: [845, 0, 155, 140],
    spd: [0, 190, 195, 650], att: [200, 200, 470, 600], alt: [680, 150, 320, 720],
    gs: [670, 300, 60, 420], vdev: [670, 300, 60, 420], loc: [240, 800, 390, 60], ldev: [240, 800, 390, 60],
    hdg: [200, 900, 470, 100], ils: [0, 845, 200, 140]
  };
  return { svg, ZONAS, yvs };
})();
