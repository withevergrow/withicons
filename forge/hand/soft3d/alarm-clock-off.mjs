// forge/hand/soft3d/alarm-clock-off.mjs: a whole red twin-bell alarm clock with a cream face and hands, silenced by a small glossy red 'off' button at the lower right.
const N = 'alarm-clock-off'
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
// the "off" badge: a glossy red button with a white bar, sitting in front of the whole object with a soft contact shadow
const RED = v('accent', '#E8392E')
const badge = (cx, cy, r = 3.3) => [
  P(ell(cx + 0.45, cy + 0.85, r + 0.3), { fill: SH, 'fill-opacity': 0.14 }, 'wm-s'),
  P(ell(cx + 0.25, cy + 0.5, r + 0.1), { fill: SH, 'fill-opacity': 0.16 }, 'wm-s'),
  P(ell(cx, cy, r + 0.55), { fill: SN, 'fill-opacity': 0.92 }, 'wm-s'),
  ...solid(ell(cx, cy, r), RED, 'wm-s', 0, 0),
  S(`M${f(cx - r * 0.5)} ${f(cy + r * 0.5)}L${f(cx + r * 0.5)} ${f(cy - r * 0.5)}`, SH, 1.35, 0.25, 'wm-s'),
  S(`M${f(cx - r * 0.52)} ${f(cy + r * 0.42)}L${f(cx + r * 0.48)} ${f(cy - r * 0.58)}`, SN, 1.3, 1, 'wm-s'),
  S(`M${f(cx - r * 0.62)} ${f(cy - r * 0.2)}A${f(r * 0.68)} ${f(r * 0.68)} 0 0 1 ${f(cx - r * 0.15)} ${f(cy - r * 0.66)}`, SN, 0.45, 0.55, 'wm-shine'),
]
const RED2 = v('c1', '#F0574A'), FACE = v('c4', '#FFF8EE'), HAND = v('c3', '#3A3F50'), BELLC = v('c2', '#F5B83D')
export default function render() {
  const cx = 11, cy = 12.6
  return [['defs', {}, GR()], ...ground(11.5, 21.6, 8),
    ...tube('M6.4 17.6L4.8 20', HAND, 1.5), ...tube('M15.6 17.6L17.2 20', HAND, 1.5),
    ...tube('M6.6 4.6L5.6 3.6', HAND, 1.2), ...tube('M15.4 4.6L16.4 3.6', HAND, 1.2),
    ...solid('M2.4 7.6A4.1 4.1 0 0 1 8.2 2.6Z', BELLC),
    ...solid('M19.6 7.6A4.1 4.1 0 0 0 13.8 2.6Z', BELLC),
    ...solid(ell(cx, cy, 7.6), RED2),
    P(ell(cx + 0.2, cy + 0.35, 5.8), { fill: SH, 'fill-opacity': 0.18 }),
    P(ell(cx, cy, 5.7), { fill: FACE }), P(ell(cx, cy, 5.7), { fill: u(1) }),
    ...[0, 90, 180, 270].map(a => { const t = a * Math.PI / 180; return P(ell(f(cx + 4.4 * Math.sin(t)), f(cy - 4.4 * Math.cos(t)), 0.45), { fill: HAND, 'fill-opacity': 0.45 }) }),
    S(`M${cx} ${cy}V${f(cy - 3.6)}`, HAND, 1.1, 1), S(`M${cx} ${cy}L${f(cx - 2.4)} ${f(cy + 1)}`, HAND, 1.1),
    P(ell(cx, cy, 0.8), { fill: RED2 }),
    S('M5.4 9.3C6.2 7.4 7.8 6 9.8 5.5', SN, 0.8, 0.75, 'wm-shine'),
    ...badge(17.8, 17.8)]
}
