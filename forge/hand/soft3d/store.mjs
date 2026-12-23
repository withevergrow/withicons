// forge/hand/soft3d/store.mjs — a little shop straight on: a red and cream scalloped awning over a cream front with a brown door and a big blue window. Roles: awning c1, walls c2, door c3. Motion: the door swells (wm-a).
const N = 'store'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#4A2414')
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
const RED = v('c1', '#E5483F'), WALL = v('c2', '#F7EBD8'), DOOR = v('c3', '#8A5A38'), GLASS = v('accent', '#8CC7F0'), KNOB = v('c4', '#F7C548')
const stripe = i => { const a = 4.6 + 2.96 * i, b = 2.4 + 3.84 * i; return `M${f(a)} 3.2L${f(a + 2.96)} 3.2L${f(b + 3.84)} 8.6A1.92 1.92 0 0 1 ${f(b)} 8.6Z` }

export default function render() {
  return fin([
    ...ground(12, 21.7, 9.8),
    ...blk(rr(4, 6, 16, 15, 0.9), WALL, { dx: 0.45, dy: 0.5 }),
    F('M4 8L20 8L20 12L4 12Z', SH, 0.22),
    F(rr(5.9, 12.4, 4.7, 8.6, 0.7), SH, 0.45, 'wm-a'), F(rr(6.3, 12.8, 3.9, 8.2, 0.5), DOOR, 1, 'wm-a'), F(rr(6.3, 12.8, 3.9, 8.2, 0.5), u(0), 1, 'wm-a'),
    F(rr(7.1, 13.7, 2.3, 2.8, 0.4), GLASS, 1, 'wm-a'), F(ell(9.4, 17.9, 0.45), KNOB, 1, 'wm-a'),
    F(rr(12, 12.4, 6.4, 5.4, 0.7), SH, 0.45), F(rr(12.4, 12.8, 5.6, 4.6, 0.5), GLASS), F(rr(12.4, 12.8, 5.6, 4.6, 0.5), u(1)),
    S('M13.4 15.6L15.2 13.7M14.6 16.2L16.8 13.9', SN, 0.5, 0.75, 'wm-shine'), ...blk(rr(11.6, 17.6, 7.2, 1.1, 0.4), DOOR, { dx: 0.1, dy: 0.25 }),
    ...[0, 1, 2, 3, 4].flatMap(i => [F(mv(stripe(i), 0.25, 0.65), i % 2 ? WALL : RED), F(mv(stripe(i), 0.25, 0.65), SH, 0.42)]),
    ...[0, 1, 2, 3, 4].flatMap(i => [F(stripe(i), i % 2 ? WALL : RED), F(stripe(i), u(3))]),
    ...blk(rr(4, 2.4, 16, 1.5, 0.7), RED, { dx: 0.15, dy: 0.3 }), S('M5 2.95L12.4 2.95', SN, 0.45, 0.85, 'wm-shine'),
  ])
}
