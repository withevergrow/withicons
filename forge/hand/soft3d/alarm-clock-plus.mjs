// forge/hand/soft3d/alarm-clock-plus.mjs: a whole red alarm clock with golden bells (cream face, hands showing) with a small glossy blue plus chip tucked in the lower-right corner, clear of the face.
const N = 'alarm-clock-plus'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF'), INK = v('ink', '#2B2F3A')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, op = 1, cls = 'wm-k', cap = 'round') => P(d, { fill: 'none', stroke, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': cap, 'stroke-linejoin': 'round' }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
// move an absolute path (for the rounded wall under each solid)
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.35, dy = 0.65, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, f(rx * k), f(1.25 * k)), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// pillow light from the upper left (0) and a soft diagonal tone (1)
const GR = () => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.25, r: 0.95 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.07), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
]
// a pillowy solid: rounded wall below, the face, its light, a faint rim
const solid = (d, c, cls = 'wm-k', g = 0, rim = 0.14) => [P(wall(d), { fill: c }, cls), P(wall(d), { fill: SH, 'fill-opacity': 0.3 }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls),
  ...(rim ? [P(d, { fill: 'none', stroke: INK, 'stroke-width': 0.35, 'stroke-opacity': rim, 'stroke-linejoin': 'round' }, cls)] : [])]
// a puffy tube along a centre line: wall, body, light
const tube = (d, c, w, cls = 'wm-k') => [S(mv(d, 0.3, 0.6), c, w, 1, cls), S(mv(d, 0.3, 0.6), SH, w, 0.3, cls), S(d, c, w, 1, cls), S(d, u(0), w, 1, cls)]
// a status chip (check or plus): white rim, glossy solid, a white glyph with a soft drop
const chip = (cx, cy, r, c, glyph) => [
  P(ell(cx + 0.45, cy + 0.85, r + 0.3), { fill: SH, 'fill-opacity': 0.14 }, 'wm-s'),
  P(ell(cx, cy, r + 0.55), { fill: SN, 'fill-opacity': 0.92 }, 'wm-s'),
  ...solid(ell(cx, cy, r), c, 'wm-s', 0, 0),
  S(glyph(0.25, 0.4), SH, 1.35, 0.25, 'wm-s'), S(glyph(0, 0), SN, 1.3, 1, 'wm-s'),
  S(`M${f(cx - r * 0.62)} ${f(cy - r * 0.2)}A${f(r * 0.68)} ${f(r * 0.68)} 0 0 1 ${f(cx - r * 0.15)} ${f(cy - r * 0.66)}`, SN, 0.45, 0.55, 'wm-shine'),
]
const RED2 = v('c1', '#F0574A'), FACE = v('c3', '#FFF8EE'), HAND = v('ink', '#3A3F50'), BELLC = v('c2', '#F5B83D'), OK = v('accent', '#3F7FE6')
export default function render() {
  const cx = 10.6, cy = 11.6
  return [['defs', {}, GR()], ...ground(11.5, 21.6, 8),
    ...tube('M6 16.8L4.4 19.4', HAND, 1.5), ...tube('M15.2 16.8L16.8 19.4', HAND, 1.5),
    ...tube('M6.2 3.6L5.2 2.6', HAND, 1.2), ...tube('M15 3.6L16 2.6', HAND, 1.2),
    ...solid('M2 6.6A4.1 4.1 0 0 1 7.8 1.6Z', BELLC),
    ...solid('M19.2 6.6A4.1 4.1 0 0 0 13.4 1.6Z', BELLC),
    ...solid(ell(cx, cy, 7.4), RED2),
    P(ell(cx + 0.2, cy + 0.35, 5.6), { fill: SH, 'fill-opacity': 0.18 }),
    P(ell(cx, cy, 5.5), { fill: FACE }), P(ell(cx, cy, 5.5), { fill: u(1) }),
    ...[0, 90, 180, 270].map(a => { const t = a * Math.PI / 180; return P(ell(f(cx + 4.3 * Math.sin(t)), f(cy - 4.3 * Math.cos(t)), 0.45), { fill: HAND, 'fill-opacity': 0.4 }) }),
    S(`M${cx} ${cy}V${f(cy - 3.5)}`, HAND, 1.1), S(`M${cx} ${cy}L${f(cx + 2.4)} ${f(cy + 1)}`, HAND, 1.1),
    P(ell(cx, cy, 0.8), { fill: RED2 }),
    S('M5 8.3C5.8 6.4 7.4 5 9.4 4.5', SN, 0.8, 0.75, 'wm-shine'),
    ...chip(18.6, 18.6, 2.9, OK, (ox, oy) => `M${f(18.6 + ox)} ${f(17.1 + oy)}V${f(20.1 + oy)}M${f(17.1 + ox)} ${f(18.6 + oy)}H${f(20.1 + ox)}`)]
}
