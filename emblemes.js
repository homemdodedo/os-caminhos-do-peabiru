// ===== Emblèmes des sept peuples : dessins originaux inspirés de motifs archéologiques =====
{
const C = (x, y, r, f, s = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${s}/>`, R = (x, y, w, h, f, s = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${s}/>`, D = (d, f, s = '') => `<path d="${d}" fill="${f}" ${s}/>`, L = (d, c, w = 2, s = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" ${s}/>`;
const G2 = (t, s) => `<g transform="${t}">${s}</g>`, twin = s => s + G2('matrix(-1 0 0 1 100 0)', s);
const E = {
  // la figure aux bâtons de la Porte du Soleil : tête rayonnante, deux sceptres, socle à degrés
  tiwanaku: () => { const k = '#3d3028', p = '#efe2c4', rouge = '#a8372a'; let s = R(0, 0, 100, 100, '#b8a88c'); for (let i = 0; i < 15; i++) { const a = -Math.PI / 2 + (i - 7) * .3, x = 50 + Math.cos(a) * 26, y = 35 + Math.sin(a) * 24, u = 50 + Math.cos(a) * 13, v = 35 + Math.sin(a) * 13; if (y > 50) continue; s += L(`M${u} ${v}L${x} ${y}`, k, 2.2) + C(x, y, 2.9, i % 2 ? p : rouge, `stroke="${k}" stroke-width="1.3"`); }
    s += D('M12 92V84H24V78H36V72H64V78H76V84H88V92Z', rouge, `stroke="${k}" stroke-width="2"`) + L('M30 86H42V80H58V86H70', p, 2.2);
    s += twin(R(19, 38, 4.5, 38, p, `stroke="${k}" stroke-width="1.6"`) + D('M16 38L21.2 30L26.500 38Z', rouge, `stroke="${k}" stroke-width="1.5"`) + R(17.500, 72, 7.5, 5, rouge, `stroke="${k}" stroke-width="1.5"`) + D('M38 52H29V60H18V66H34V60H38Z', p, `stroke="${k}" stroke-width="1.7"`));
    s += D('M37 48H63V74H37Z', p, `stroke="${k}" stroke-width="2"`) + L('M41 53H59M41 69H59', rouge, 2.6) + L('M44 57V65H50V58H56V65', k, 2);
    return s + R(36, 22, 28, 27, p, `stroke="${k}" stroke-width="2.2" rx="2"`) + twin(C(43.500, 32, 3.4, k) + C(43.500, 32, 1.2, p) + L('M43.500 36V43', rouge, 2)) + L('M50 32V39H46.500M45 44.500H55', k, 2); },
  // tapisserie wari : œil divisé et grecque à degrés, couleurs alternées
  wari: () => { const k = '#2a1c18', cr = '#f0dfb8', or = '#d9a321', br = '#8e2f22', q = (x, y, w, s) => G2(`translate(${x} ${y})`, w + s);
    const oeil = (f, a, b) => R(0, 0, 50, 50, f) + D('M8 25A17 17 0 0 1 42 25A17 17 0 0 1 8 25Z', k) + D('M25 11A14 14 0 0 0 25 39Z', a) + D('M25 11A14 14 0 0 1 25 39Z', b) + L('M4 45H46', k, 2.5);
    const grec = (f, a) => R(0, 0, 50, 50, f) + D('M4 46V36H12V28H20V20H28V12H36V4H46V46Z', a) + L('M40 12V40H22V31H32V24', f, 4.5) ;
    return q(0, 0, '', oeil(or, cr, k)) + q(50, 0, '', grec(br, cr)) + q(0, 50, '', grec(k, or)) + q(50, 50, '', oeil(cr, br, or)) + L('M50 0V100M0 50H100', k, 2.5); },
  // frise d'adobe de Chan Chan : oiseau de mer, poissons, losanges du filet
  chimu: () => { const f = '#c9a26c', h = '#f1d9ab', o = '#8a6236'; let s = R(0, 0, 100, 100, f); const re = (d) => D(d, o, 'transform="translate(1.6 1.8)"') + D(d, h);
    for (let i = -1; i < 9; i++) for (const y of [10, 90]) { const x = i * 13 + 4; s += re(`M${x} ${y}L${x + 6} ${y - 7}L${x + 12} ${y}L${x + 6} ${y + 7}Z`) + D(`M${x + 3} ${y}L${x + 6} ${y - 3.500}L${x + 9} ${y}L${x + 6} ${y + 3.500}Z`, '#2f6f9c'); }
    s += re('M17 23H83V26H17Z') + re('M17 75H83V78H17Z');
    s += re('M23 58L29 46L45 41Q52 40 55 34Q57 28 63 28Q69 28 71 33L84 41L83 45L68 42Q67 52 58 57L45 59L46 64H53V67H41L39 60L30 59L21 66Z') + C(64, 34, 2.2, o) + L('M34 51L50 48M36 55L50 53', o, 1.8);
    const p = 'M0 5Q7 -1 14 4L19 0V10L14 6Q7 11 0 5Z'; for (const [x, y] of [[62, 57], [12, 32], [64, 66], [26, 29]]) s += G2(`translate(${x} ${y})`, re(p) + C(4, 4.500, 1.1, o)); return s; },
  // tunjo : figure votive en or, corps plat, traits en fil, bras repliés, pendentif de nez
  muisca: () => { const or = '#f0bd35', cl = '#ffe28a', k = '#8a5c10'; let s = R(0, 0, 100, 100, '#17593a'); s += `<g stroke="${k}" stroke-width="1.6">`; for (let i = -3; i <= 3; i++) s += G2(`rotate(${i * 15} 50 34)`, D('M48 20L46.500 7H53.500L52 20Z', i % 2 ? cl : or)); s += D('M50 95L31 47H69Z', or) + D('M34 19H66L63 46Q50 53 37 46Z', cl) + twin(C(33, 34, 4.500, or)) + `</g>`;
    return s + L('M36 23H64M37 26.500H63', k, 1.6) + twin(L('M40 33H47M40 36H47M40 33V36M47 33V36', k, 1.6) + L('M35 52L43 61L49 56L46 66', k, 2.6) + L('M35 52L43 61L49 56L46 66', cl, 1.1)) + L('M50 31V38', k, 2) + D('M43 39H57L54 44H46Z', or, `stroke="${k}" stroke-width="1.4"`) + L('M46 47H54', k, 1.6) + L('M42 72H58M44.500 78H55.500', k, 1.6) + C(50, 85, 2.6, '#2ecc80', `stroke="${k}" stroke-width="1.2"`); },
  // urne funéraire marajoara : visage aux grands yeux, spirales rouges et noires sur engobe clair
  marajoara: () => { const k = '#2c1a14', r = '#b23a1e', b = '#f3e3c3'; let s = R(0, 0, 100, 100, '#c8632b') + D('M24 10H76L73 18Q93 34 90 56Q86 82 66 92H34Q14 82 10 56Q7 34 27 18Z', b, `stroke="${k}" stroke-width="2.4"`) + R(24, 9, 52, 7, r, `stroke="${k}" stroke-width="2"`);
    s += twin(C(33, 39, 13, r, `stroke="${k}" stroke-width="2.2"`) + C(33, 39, 8.4, b, `stroke="${k}" stroke-width="2"`) + C(33, 39, 3.6, k) + L('M50 25Q40 20 28 23Q18 27 16 40', k, 2.6) + L('M44 83H27Q17 73 16 62H42V77H26V69H35', r, 3) + L('M13 57H46', k, 2.2));
    return s + D('M50 26V46L44 50H56L50 46', b, `stroke="${k}" stroke-width="2.6"`) + R(45, 54, 10, 4, r, `stroke="${k}" stroke-width="1.6" rx="2"`) + L('M50 62V88', k, 2.4) + L('M46 66H54M46 73H54M46 80H54', k, 2); },
  // muiraquitã : amulette de pierre verte en forme de grenouille
  tapajo: () => { const v = '#4fae7a', c = '#a5e6bd', k = '#123f2b'; let s = R(0, 0, 100, 100, '#4a2a5c'); for (let i = 0; i < 24; i++) s += G2(`rotate(${i * 15} 50 50)`, D('M48 8L50 3L52 8Z', '#e2b65a')); s += `<g stroke="${k}" stroke-width="2.2" stroke-linejoin="round">` + twin(D('M37 40Q22 36 21 50Q21 57 28 58L30 53Q27 48 38 50Z', v) + D('M40 62Q22 56 20 72Q20 84 38 86L39 81Q29 78 31 72Q34 69 42 75Z', v)) + D('M50 13Q66 14 65 31Q68 44 64 60Q61 81 50 84Q39 81 36 60Q32 44 35 31Q34 14 50 13Z', v) + twin(C(39, 24, 6, c)) + '</g>';
    return s + twin(C(39, 24, 2.6, k)) + L('M43 34Q50 38 57 34M37 40Q50 47 63 40', k, 2) + D('M44 50Q50 46 56 50Q59 64 50 74Q41 64 44 50Z', c, 'opacity=".75"') + L('M50 51V71', k, 1.8) + twin(L('M24 54L28 50M23 57L26 54M33 84L35 79M29 82L32 78', k, 1.4)); },
  // céramique polychrome tupi-guarani : bande rouge, fines lignes rouges et noires sur engobe blanc
  tupi: () => { const b = '#f6efdf', r = '#b5281c', k = '#2b1b17'; let s = R(0, 0, 100, 100, b); const q = L('M50 45V38H62V26H42V14', r, 2.6) + L('M55 45V42H66V22H46V14', k, 1.3) + L('M50 14V18H70V30M46 45V34H58V30H38V14', k, 1.3) + [[54, 34], [66, 26], [50, 22], [42, 34]].map(p => C(p[0], p[1], 1.2, r)).join('') + L('M72 20V34H80', r, 2) + C(75.500, 27, 1.3, k); for (let i = 0; i < 4; i++) s += G2(`rotate(${i * 90} 50 50)`, q);
    return s + C(50, 50, 6, r) + C(50, 50, 2.4, b) + C(50, 50, 40.500, 'none', `stroke="${r}" stroke-width="6.500"`) + C(50, 50, 35.500, 'none', `stroke="${k}" stroke-width="1.2"`); }
};
let n = 0; G.emblem = (civ, px = 84) => { const id = 'emb' + n++; return `<svg class="emb" viewBox="0 0 100 100" width="${px}" height="${px}" aria-hidden="true"><defs><clipPath id="${id}"><circle cx="50" cy="50" r="45"/></clipPath></defs><circle cx="50" cy="50" r="50" fill="#1a1410"/><circle cx="50" cy="50" r="48" fill="${G.CIVS[civ].color}"/><g clip-path="url(#${id})">${E[civ]()}</g><circle cx="50" cy="50" r="45" fill="none" stroke="#1a1410" stroke-width="1.5"/></svg>`; };
G.EMBLEMS = { tiwanaku: 'Figure aux bâtons de la Porte du Soleil', wari: 'Œil divisé et grecque à degrés des tuniques', chimu: 'Oiseau, poissons et filet des frises de Chan Chan', muisca: 'Tunjo, figurine d’offrande en or', marajoara: 'Visage et spirales des urnes funéraires', tapajo: 'Muiraquitã, amulette-grenouille de pierre verte', tupi: 'Lignes peintes de la céramique tupi-guarani' };
}
