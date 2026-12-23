// forge/hand/soft3d/square-split-horizontal.mjs: a puffy coral rounded square cut into left and right halves by a clear gap with a slim divider rod through it and white chevrons pushing the halves apart (the generated one read as a pill pair).
const N = 'square-split-horizontal'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF'), INK = v('ink', '#2B2F3A')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, op = 1, cls = 'wm-k', extra = {}) => P(d, { fill: 'none', stroke, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...extra }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
// shift an absolute path (for the rounded wall under each solid)
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.35, dy = 0.65, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, f(rx * k), f(1.2 * k)), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// pillow light from the upper left (0) and a screen glass (1); only the ones asked for
const GR = (glass) => [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.25, r: 0.95 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.07), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 0.6, y2: 1 }, [stop(0, SN, 0.45), stop(0.5, SN, 0.08), stop(1, SH, 0.18)]],
].slice(0, glass ? 2 : 1)
// a pillowy solid: rounded wall below, the face, its light, a faint rim
const solid = (d, c, cls = 'wm-k', g = 0, rim = 0.16) => [P(wall(d), { fill: c }, cls), P(wall(d), { fill: SH, 'fill-opacity': 0.3 }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls),
  ...(rim ? [P(d, { fill: 'none', stroke: INK, 'stroke-width': 0.35, 'stroke-opacity': rim, 'stroke-linejoin': 'round' }, cls)] : [])]
// a puffy tube along a centre line: wall, body, light
const tube = (d, c, w, cls = 'wm-k', extra = {}) => [S(mv(d, 0.3, 0.55), c, w, 1, cls, extra), S(mv(d, 0.3, 0.55), SH, w, 0.3, cls, extra), S(d, c, w, 1, cls, extra), S(d, u(0), w, 1, cls, extra)]
// an inset face (screen, lens): a darker lip on top, then the face
const inset = (d, c, g = 1, cls = 'wm-k') => [P(mv(d, -0.15, -0.3), { fill: SH, 'fill-opacity': 0.35 }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls)]
// a polygon with rounded corners (absolute L/Q only, so walls can shift it)
const rpoly = (pts, r) => pts.map((p, i) => {
  const a = pts[(i + pts.length - 1) % pts.length], b = pts[(i + 1) % pts.length]
  const k = (q, t) => { const dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy); return [f(p[0] + dx / L * t), f(p[1] + dy / L * t)] }
  const s = k(a, r), e = k(b, r)
  return `${i ? 'L' : 'M'}${s[0]} ${s[1]}Q${p[0]} ${p[1]} ${e[0]} ${e[1]}`
}).join('') + 'Z'
export default function render() {
  const C = v('c1', '#EF5B4C'), ROD = v('c3', '#5A6274')
  const L = 'M5.3 3H9.7A0.8 0.8 0 0 1 10.5 3.8V20.2A0.8 0.8 0 0 1 9.7 21H5.3A2.8 2.8 0 0 1 2.5 18.2V5.8A2.8 2.8 0 0 1 5.3 3Z'
  const R = 'M14.3 3H18.7A2.8 2.8 0 0 1 21.5 5.8V18.2A2.8 2.8 0 0 1 18.7 21H14.3A0.8 0.8 0 0 1 13.5 20.2V3.8A0.8 0.8 0 0 1 14.3 3Z'
  return [['defs', {}, GR()], ...ground(12, 22, 9.5),
    ...solid(L, C, 'wm-k', 0, 0.16), ...solid(R, C, 'wm-k', 0, 0.16),
    ...tube('M12 1.75V22.25', ROD, 1.2, 'wm-a'),
    S('M7.95 10.05L5.65 12.45l2.3 2.4', SH, 1.3, 0.22),
    S('M7.7 9.6L5.4 12l2.3 2.4', SN, 1.3),
    S('M16.55 10.05L18.85 12.45l-2.3 2.4', SH, 1.3, 0.22),
    S('M16.3 9.6L18.6 12l-2.3 2.4', SN, 1.3),
    S('M3.9 6.6C3.9 5.2 4.5 4.4 5.8 4.3', SN, 0.7, 0.75, 'wm-shine')]
}
