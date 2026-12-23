// forge/hand/soft3d/car.mjs — a small red car side-on, the same build as taxi: low body, rounded cabin with two windows, two dark wheels with light hubs. Role: body c1.
const N = 'car'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#4A1210')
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
const BODY = v('c1', '#E5483F'), TYRE = v('ink', '#2B2F3A'), HUB = v('c3', '#E4E8EF'), GLASS = v('c4', '#B5DDF4'), LAMP = v('accent', '#FFD65A')
const SIL = 'M4 18.2L20 18.2A1.8 1.8 0 0 0 21.8 16.4L21.8 14.2C21.8 12.6 20.9 11.8 19.4 11.5L17.4 11.1L14.7 7.1C14.2 6.3 13.6 6 12.6 6L8.2 6C7.2 6 6.6 6.3 6.2 7.2L4.6 11C3 11.3 2.2 12.4 2.2 14L2.2 16.4A1.8 1.8 0 0 0 4 18.2Z'

export default function render() {
  return fin([
    ...ground(12, 21.6, 9.8),
    ...blk(SIL, BODY, { g: 3, dx: 0.2, dy: 0.4 }),
    ...pane('M8.4 7.4L10.2 7.4L10.2 11L6.3 11L7.5 7.9Q7.7 7.4 8.4 7.4Z', GLASS), ...pane('M11.4 7.4L12.6 7.4Q13.2 7.4 13.5 7.9L15.6 11L11.4 11Z', GLASS),
    S('M8.4 8.4L7.6 10.1', SN, 0.5, 0.9, 'wm-shine'), S('M12.4 8.4L13.4 10.1', SN, 0.5, 0.7, 'wm-shine'),
    S('M10.8 11.8L10.8 16.8', SH, 0.4, 0.35), S('M12 13.7L13.2 13.7', SH, 0.6, 0.45), S('M3.8 12.6L19.4 12.6', SN, 0.5, 0.6, 'wm-shine'),
    S('M8 6.6L12.4 6.6', SN, 0.45, 0.7, 'wm-shine'),
    F(rr(20, 13.2, 1.8, 1.5, 0.7), LAMP), F(rr(20, 13.2, 1.8, 1.5, 0.7), u(1)), F(rr(2.2, 13.2, 1.1, 1.8, 0.5), SH, 0.55),
    S('M10.4 17.6L13.6 17.6', SH, 0.6, 0.3),
    ...wheel(6.8, 18.4, 2.5), ...wheel(17.2, 18.4, 2.5),
  ])
}
