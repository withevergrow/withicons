// forge/hand/soft3d/hospital.mjs — a white hospital straight on: a tower between two lower wings, red roof caps, blue windows, a red sign with a white cross on the roof and a glass entrance. Roles: walls c1, red c2, windows c3.
const N = 'hospital'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#26384F')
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
// a glass pane set into a wall
const pane = (d, c, cls) => [F(mv(d, -0.12, -0.25), SH, 0.4, cls), F(d, c, 1, cls), F(d, u(1), 1, cls)]
// lights: 0 face from the upper left, 1 rounded, 2 cylinder across, 3 top to bottom
const GR = [
  ['linearGradient', { id: id(0), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.4), stop(0.42, SN, 0.02), stop(0.62, SH, 0), stop(1, SH, 0.26)]],
  ['radialGradient', { id: id(1), cx: 0.34, cy: 0.28, r: 0.85 }, [stop(0, SN, 0.55), stop(0.42, SN, 0.05), stop(0.7, SH, 0), stop(1, SH, 0.32)]],
  ['linearGradient', { id: id(2), x1: 0, y1: 0, x2: 1, y2: 0 }, [stop(0, SN, 0.12), stop(0.22, SN, 0.42), stop(0.5, SN, 0), stop(0.65, SH, 0), stop(1, SH, 0.36)]],
  ['linearGradient', { id: id(3), x1: 0, y1: 0, x2: 0.15, y2: 1 }, [stop(0, SN, 0.42), stop(0.35, SN, 0.04), stop(0.62, SH, 0), stop(1, SH, 0.3)]],
]
// keep only the lights the drawing uses
const fin = o => { const s = JSON.stringify(o); return [['defs', {}, GR.filter(g => s.includes(`#${g[1].id})`))], ...o] }
const WALL = v('c1', '#F1F4F8'), RED = v('c2', '#E5434A'), WIN = v('c3', '#74B4EA'), DOOR = v('c4', '#4B6A94')

export default function render() {
  return fin([
    ...ground(12, 21.8, 10.4),
    ...[2, 16].flatMap(x => [...blk(rr(x, 11.6, 6, 9.4, 0.7), WALL, { dx: 0.35, dy: 0.5 }), ...blk(rr(x - 0.4, 10.6, 6.8, 1.8, 0.7), RED, { dx: 0.15, dy: 0.35 })]),
    ...[3.4, 18.1].flatMap(x => [14, 17.4].flatMap(y => pane(rr(x, y, 2.5, 2, 0.4), WIN))),
    ...blk(rr(6.8, 6.8, 10.4, 14.2, 0.8), WALL, { dx: 0.4, dy: 0.5 }),
    ...blk(rr(6.2, 6, 11.6, 1.8, 0.8), RED, { dx: 0.2, dy: 0.4 }),
    ...[8.4, 13].flatMap(x => pane(rr(x, 12, 2.6, 2.3, 0.45), WIN)),
    F(rr(9.3, 15.9, 5.4, 5.1, 0.6), SH, 0.4), F(rr(9.7, 16.3, 4.6, 4.7, 0.4), DOOR), F(rr(9.7, 16.3, 4.6, 4.7, 0.4), u(0)), S('M12 16.5L12 20.7', SN, 0.4, 0.7), S('M10.5 19.2L11.3 17.2', SN, 0.4, 0.6, 'wm-shine'),
    F(mv(rr(8.3, 1.8, 7.4, 7.4, 1.7), 0.2, 0.9), SH, 0.3), ...blk(rr(8.3, 1.8, 7.4, 7.4, 1.7), RED, { dx: 0.3, dy: 0.45, g: 1 }),
    S('M12 3.6L12 7.4M10.1 5.5L13.9 5.5', SH, 2.3, 0.4), S('M12.14 3.86L12.14 7.66M10.24 5.76L14.04 5.76', SH, 1.6, 0.28), S('M12 3.6L12 7.4M10.1 5.5L13.9 5.5', SN, 1.6),
    S('M7 6.55L8 6.55', SN, 0.4, 0.8, 'wm-shine'), S('M2.6 11.15L5.8 11.15M18.6 11.15L21.4 11.15', SN, 0.4, 0.7, 'wm-shine'), S('M7.5 9L7.5 19.6', SN, 0.4, 0.9, 'wm-shine'),
  ])
}
