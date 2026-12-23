// forge/hand/soft3d/brain.mjs — a plump pink brain seen from above: two mirrored hemispheres pressed together, with a few soft folds; the same brain as brain-cog. Role: brain c1. Motion: the folds glow (wm-a).
const N = 'brain'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#7A2450')
const SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`
const u = n => `url(#${id(n)})`
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const F = (d, c, op = 1, cls) => P(d, { fill: c, ...(op < 1 ? { 'fill-opacity': op } : {}) }, cls)
const S = (d, c, w, op = 1, cls) => P(d, { fill: 'none', stroke: c, 'stroke-width': f(w), ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}L${f(x + w - r)} ${f(y)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}L${f(x + w)} ${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}L${f(x + r)} ${f(y + h)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}L${f(x)} ${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
// run a point function over an absolute M L C Q A Z path (arcs keep their radii)
const map = (d, fn) => d.replace(/([MLCQA])([^MLCQAZ]*)/g, (m, c, s) => {
  const n = s.trim().split(/[\s,]+/).map(Number), o = [], k = c === 'A' ? 5 : 0
  for (let i = 0; i < n.length; i += k + 2) o.push(...n.slice(i, i + k), ...fn(n[i + k], n[i + k + 1]).map(f))
  return c + o.join(' ')
})
const mv = (d, dx, dy) => map(d, (x, y) => [x + dx, y + dy])
// mirror about x = 12
const mx = d => map(d, (x, y) => [24 - x, y]).replace(/A([\d.]+) ([\d.]+) 0 (\d) (\d)/g, (m, a, b, l, w) => `A${a} ${b} 0 ${l} ${1 - w}`)
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.58, 0.11]].map(([k, o]) => F(ell(cx, cy, rx * k, 1.2 * k), SH, o, 'wm-shadow'))
// a solid: thickness to the lower right (colour + shade), the face, its light g, a thin rim
const blk = (d, c, { dx = 0.45, dy = 0.7, g = 0, rim = 0.25, cls, n = 3 } = {}) => {
  const W = Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
  return [...(dx || dy ? [F(W, c, 1, cls), F(W, SH, 0.42, cls)] : []), F(d, c, 1, cls), F(d, u(g), 1, cls), ...(rim ? [S(d, SH, 0.35, rim, cls)] : [])]
}
// lights: 0 face from the upper left, 1 rounded, 2 cylinder across, 3 top to bottom
const GR = [
  ['linearGradient', { id: id(0), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.4), stop(0.42, SN, 0.02), stop(0.62, SH, 0), stop(1, SH, 0.26)]],
  ['radialGradient', { id: id(1), cx: 0.34, cy: 0.28, r: 0.85 }, [stop(0, SN, 0.55), stop(0.42, SN, 0.05), stop(0.7, SH, 0), stop(1, SH, 0.32)]],
  ['linearGradient', { id: id(2), x1: 0, y1: 0, x2: 1, y2: 0 }, [stop(0, SN, 0.12), stop(0.22, SN, 0.42), stop(0.5, SN, 0), stop(0.65, SH, 0), stop(1, SH, 0.36)]],
  ['linearGradient', { id: id(3), x1: 0, y1: 0, x2: 0.15, y2: 1 }, [stop(0, SN, 0.42), stop(0.35, SN, 0.04), stop(0.62, SH, 0), stop(1, SH, 0.3)]],
]
// keep only the lights the drawing uses
const fin = o => { const s = JSON.stringify(o); return [['defs', {}, GR.filter(g => s.includes(`#${g[1].id})`))], ...o] }
const PINK = v('c1', '#F28AB0')
const sc = d => map(d, (x, y) => [12 + (x - 11) * 1.13, 11.6 + (y - 10.6) * 1.13])
const L = sc('M10.9 3.6C9.1 2.6 6.6 3.3 5.8 4.8C3.9 5 2.6 6.7 2.9 8.6C1.7 9.7 1.7 12.1 3 13.1C2.8 15.1 4.4 16.9 6.4 16.9C7.3 18.2 9.6 18.4 10.9 17.3Z')
const FOLD = sc('M5.6 8.2C7.2 7.9 8.4 8.8 8.6 10.2M4.4 12.4C6 12.2 7.4 13 7.8 14.6M8.2 4.9C8.9 5.6 8.9 6.4 8.4 7M10.4 8.8C9.9 9.9 9.9 11 10.4 12')
const LIT = sc('M5.6 7.7C7.1 7.4 8.4 8.2 8.7 9.6M4.4 11.9C5.9 11.7 7.3 12.4 7.8 13.9')

export default function render() {
  return fin([
    ...ground(12, 21.7, 8.6),
    F(rr(10.9, 4.4, 2.2, 14.4, 1), PINK), F(rr(10.9, 4.4, 2.2, 14.4, 1), SH, 0.5),
    ...[L, mx(L)].flatMap(d => blk(d, PINK, { g: 1, dx: 0.3, dy: 0.7, rim: 0.2 })),
    ...[FOLD, mx(FOLD)].map(d => S(d, SH, 1, 0.42, 'wm-a')), ...[LIT, mx(LIT)].map(d => S(d, SN, 0.45, 0.5, 'wm-a')),
    S(sc('M4.3 7.2C4.4 6 5.4 5.3 6.5 5.4'), SN, 0.65, 0.75, 'wm-shine'), S(sc('M13 4.6C13.8 4.1 14.7 4.2 15.3 4.8'), SN, 0.5, 0.6, 'wm-shine'),
  ])
}
