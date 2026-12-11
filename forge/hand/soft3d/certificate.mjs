// forge/hand/soft3d/certificate.mjs: a cream paper certificate between two rolled ends, with a title and text lines and a gold/red rosette seal with ribbon tails at the lower right.
const N = 'certificate'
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
const PAPER = v('c1', '#FFF6E2'), ROLL = v('c4', '#EED9B0'), GOLD = v('c2', '#F2B33D'), SEAL = v('c3', '#E0463F'), LINE = v('ink', '#B98E55')
const scallop = (cx, cy, r, amp, n) => 'M' + Array.from({ length: 72 }, (_, i) => {
  const t = i / 72 * Math.PI * 2, q = r + amp * Math.cos(n * t)
  return `${f(cx + q * Math.cos(t))} ${f(cy + q * Math.sin(t))}`
}).join('L') + 'Z'
export default function render() {
  return [['defs', {}, GR()], ...ground(12, 21.4, 9.4),
    // paper sheet between two rolled ends
    ...solid(rr(3.4, 4.6, 17.2, 12.8, 0.8), PAPER, 'wm-k', 1),
    ...solid(rr(2.2, 3.2, 19.6, 2.6, 1.3), ROLL),
    ...solid(rr(2.2, 16.2, 19.6, 2.6, 1.3), ROLL),
    S('M3.6 3.9H17', SN, 0.5, 0.7, 'wm-shine'), S('M3.6 16.9H11', SN, 0.5, 0.7, 'wm-shine'),
    // title and text lines
    S('M7 8.4H17', LINE, 1.3), S('M6 11.2H15', LINE, 0.75, 0.6), S('M6 13.6H12.6', LINE, 0.75, 0.6),
    // rosette seal with ribbon tails
    ...solid('M15.2 15.4L14 21.2L15.7 20.3L16.7 21.7L17.4 15.8Z', SEAL, 'wm-a', 0, 0),
    ...solid('M17.8 15.8L18.8 21.7L19.8 20.3L21.4 21.2L19.8 15.4Z', SEAL, 'wm-a', 0, 0),
    ...solid(scallop(17.5, 14, 3.4, 0.35, 12), GOLD, 'wm-a', 0, 0.18),
    ...solid(ell(17.5, 14, 2.15), SEAL, 'wm-a', 0, 0),
    S('M16.3 13.2C16.6 12.6 17.1 12.3 17.7 12.3', SN, 0.5, 0.85, 'wm-shine'),
    P('M5 6.4L5.35 7.25L6.2 7.6L5.35 7.95L5 8.8L4.65 7.95L3.8 7.6L4.65 7.25Z', { fill: GOLD }, 'wm-deco')]
}
