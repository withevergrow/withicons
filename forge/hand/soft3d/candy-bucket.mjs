// forge/hand/soft3d/candy-bucket.mjs: a cute lobed jack-o-lantern candy pail with a curved green handle, a wrapped sweet, a candy ball and a pink lollipop peeking over the rim.
const N = 'candy-bucket'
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
const ORANGE = v('c1', '#F7892A'), DEEP = v('c3', '#D9661C'), FACE = v('c4', '#5A2A1E'), GREEN = v('tint', '#5DBE6A')
const YEL = v('accent', '#FFD23F'), PINK = v('c2', '#F25C9A')
// a wrapped sweet: round middle with two twisted ends
const sweet = (x, y, c) => [
  ...solid(`M${f(x - 1.2)} ${f(y)}L${f(x - 2.7)} ${f(y - 1)}L${f(x - 2.7)} ${f(y + 1)}Z`, c, 'wm-k', 0, 0),
  ...solid(`M${f(x + 1.2)} ${f(y)}L${f(x + 2.7)} ${f(y - 1)}L${f(x + 2.7)} ${f(y + 1)}Z`, c, 'wm-k', 0, 0),
  ...solid(ell(x, y, 1.55, 1.3), c, 'wm-k', 0, 0),
  S(`M${f(x - 0.7)} ${f(y - 0.5)}L${f(x - 0.1)} ${f(y - 0.85)}`, SN, 0.45, 0.85, 'wm-shine')]
export default function render() {
  return [['defs', {}, GR()], ...ground(12, 21.7, 8.8),
    // curved green handle behind the pail
    ...tube('M6.6 10.8C5.6 1.8 18.4 1.8 17.4 10.8', GREEN, 1.15),
    // lollipop and sweets in the opening
    ...tube('M14.2 10.4L16.2 5.6', v('edge', '#F4EEE6'), 0.8),
    ...solid(ell(16.6, 4.4, 2.1), PINK, 'wm-k', 0, 0),
    S('M16.6 4.4m-1 0a1 1 0 1 1 1 1', SN, 0.55, 0.9, 'wm-k'),
    // pumpkin pail: two side lobes, the front lobe, the rim and its dark opening
    ...solid(ell(7.6, 15.6, 5, 5.4), DEEP),
    ...solid(ell(16.4, 15.6, 5, 5.4), DEEP),
    ...solid(ell(12, 15.4, 6, 5.9), ORANGE),
    P(ell(12, 10.6, 6, 1.7), { fill: DEEP }),
    P(ell(12, 10.4, 5, 1.2), { fill: FACE }),
    ...sweet(9.6, 9.6, YEL),
    P(ell(13, 9.9, 1.25), { fill: GREEN }), P(ell(13, 9.9, 1.25), { fill: u(0) }),
    S('M7 10.9C8.4 11.9 15.6 11.9 17 10.9', ORANGE, 0.9),
    // jack-o-lantern face
    P('M8.6 15.2L9.9 12.9L11.1 15.2Z', { fill: FACE }), P('M12.9 15.2L14.1 12.9L15.4 15.2Z', { fill: FACE }),
    P('M8.2 16.4C9.4 19.4 14.6 19.4 15.8 16.4C14.9 16.9 14.1 17.1 13.4 17.1L12.9 17.9L12.2 17.2H11.8L11.1 17.9L10.6 17.1C9.9 17.1 9.1 16.9 8.2 16.4Z', { fill: FACE }),
    S('M7.9 12.6C8.4 11.9 9.1 11.6 9.9 11.6', SN, 0.6, 0, 'wm-shine'),
    S('M3.6 14.2C3.7 12.7 4.5 11.6 5.6 11.1', SN, 0.6, 0.55, 'wm-shine'),
    S('M8.4 13.4C7.9 14.1 7.7 14.8 7.6 15.4', SN, 0.6, 0, 'wm-shine')]
}
