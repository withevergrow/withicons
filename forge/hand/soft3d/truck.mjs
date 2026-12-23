// forge/hand/soft3d/truck.mjs — a delivery truck side-on: a tall cream cargo box with an orange stripe, a blue cab with one window, dark wheels with light hubs, built like taxi and ambulance. Roles: cab c1, stripe c2, box c4.
const N = 'truck'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1C2A4A')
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
const wheel = (x, y, r) => [F(ell(x, y - 0.1, r + 0.65), SH, 0.6), F(ell(x + 0.2, y + 0.25, r), TYRE), F(ell(x, y, r), TYRE), F(ell(x, y, r), u(1)), F(ell(x, y, r * 0.52), HUB), F(ell(x, y, r * 0.52), u(1)), F(ell(x, y, r * 0.17), TYRE)]
// lights: 0 face from the upper left, 1 rounded, 2 cylinder across, 3 top to bottom
const GR = [
  ['linearGradient', { id: id(0), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.4), stop(0.42, SN, 0.02), stop(0.62, SH, 0), stop(1, SH, 0.26)]],
  ['radialGradient', { id: id(1), cx: 0.34, cy: 0.28, r: 0.85 }, [stop(0, SN, 0.55), stop(0.42, SN, 0.05), stop(0.7, SH, 0), stop(1, SH, 0.32)]],
  ['linearGradient', { id: id(2), x1: 0, y1: 0, x2: 1, y2: 0 }, [stop(0, SN, 0.12), stop(0.22, SN, 0.42), stop(0.5, SN, 0), stop(0.65, SH, 0), stop(1, SH, 0.36)]],
  ['linearGradient', { id: id(3), x1: 0, y1: 0, x2: 0.15, y2: 1 }, [stop(0, SN, 0.42), stop(0.35, SN, 0.04), stop(0.62, SH, 0), stop(1, SH, 0.3)]],
]
// keep only the lights the drawing uses
const fin = o => { const s = JSON.stringify(o); return [['defs', {}, GR.filter(g => s.includes(`#${g[1].id})`))], ...o] }
const CAB = v('c1', '#3B7DDD'), STR = v('c2', '#F59A23'), BOX = v('c4', '#F3EDE1'), TYRE = v('ink', '#2B2F3A'), HUB = v('edge', '#E4E8EF'), GLASS = v('tint', '#BFE3F7')
const CABIN = 'M13 17.8L13 8L17.4 8C18.2 8 18.8 8.3 19.2 9L21.3 12.5C21.8 13.2 22 13.7 22 14.5L22 16.4A1.4 1.4 0 0 1 20.6 17.8Z'
const WIN = 'M15.6 9.5L17.3 9.5C17.7 9.5 18 9.7 18.2 10L19.8 12.8L15.6 12.8Z'

export default function render() {
  return fin([
    ...ground(12, 21.6, 10),
    ...blk(CABIN, CAB, { g: 3, dx: 0.3, dy: 0.4 }),
    ...pane(WIN, GLASS), S('M16.4 10.4L17.2 10.4', SN, 0.45, 0.9, 'wm-shine'), S('M15.6 14.4L16.7 14.4', SH, 0.55, 0.5),
    ...blk(rr(1.8, 4.2, 12.6, 13.4, 1.3), BOX, { g: 0, dx: 0.35, dy: 0.4 }),
    F('M1.8 11.4L14.4 11.4L14.4 13.6L1.8 13.6Z', STR), F('M1.8 13L14.4 13L14.4 13.6L1.8 13.6Z', SH, 0.18),
    S('M3.2 5L12.4 5', SN, 0.55, 0.95, 'wm-shine'), S('M14.4 6L14.4 16.8', SH, 0.4, 0.25),
    F(rr(1.6, 16.8, 20.8, 1.7, 0.8), SH), F(rr(1.6, 16.8, 20.8, 1.7, 0.8), SN, 0.16),
    F(ell(21.4, 15, 0.65), STR),
    ...wheel(6.4, 18.5, 2.4), ...wheel(17.6, 18.5, 2.4),
  ])
}
