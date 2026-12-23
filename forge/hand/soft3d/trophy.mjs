// forge/hand/soft3d/trophy.mjs — a gold two-handled cup with an embossed star on a dark plinth, seen straight on and symmetrical. Roles: cup c1, plinth c4.
const N = 'trophy'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#6B4A08')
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
const star = (cx, cy, ro, ri) => 'M' + Array.from({ length: 10 }, (_, i) => { const a = Math.PI * (i / 5 - 0.5), r = i % 2 ? ri : ro; return `${f(cx + r * Math.cos(a))} ${f(cy + r * Math.sin(a))}` }).join('L') + 'Z'
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.58, 0.11]].map(([k, o]) => F(ell(cx, cy, rx * k, 1.2 * k), SH, o, 'wm-shadow'))
// a solid: thickness to the lower right (colour + shade), the face, its light g, a thin rim
const blk = (d, c, { dx = 0.45, dy = 0.7, g = 0, rim = 0.25, cls, n = 3 } = {}) => {
  const W = Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
  return [...(dx || dy ? [F(W, c, 1, cls), F(W, SH, 0.42, cls)] : []), F(d, c, 1, cls), F(d, u(g), 1, cls), ...(rim ? [S(d, SH, 0.35, rim, cls)] : [])]
}
// a round bar along a centre line: thickness, body, shaded underside, lit upper edge
const tube = (d, c, w, { cls, sh = 0.7 } = {}) => [S(mv(d, 0.3, 0.5), c, w, 1, cls), S(mv(d, 0.3, 0.5), SH, w, 0.45, cls), S(d, SH, w + 0.25, 0.35, cls), S(d, c, w, 1, cls),
  S(mv(d, w * 0.1, w * 0.14), SH, w * 0.62, 0.14, cls), S(mv(d, -w * 0.08, -w * 0.1), c, w * 0.6, 1, cls), S(mv(d, -w * 0.17, -w * 0.19), SN, w * 0.2, sh, 'wm-shine')]
// lights: 0 face from the upper left, 1 rounded, 2 cylinder across, 3 top to bottom
const GR = [
  ['linearGradient', { id: id(0), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.4), stop(0.42, SN, 0.02), stop(0.62, SH, 0), stop(1, SH, 0.26)]],
  ['radialGradient', { id: id(1), cx: 0.34, cy: 0.28, r: 0.85 }, [stop(0, SN, 0.55), stop(0.42, SN, 0.05), stop(0.7, SH, 0), stop(1, SH, 0.32)]],
  ['linearGradient', { id: id(2), x1: 0, y1: 0, x2: 1, y2: 0 }, [stop(0, SN, 0.12), stop(0.22, SN, 0.42), stop(0.5, SN, 0), stop(0.65, SH, 0), stop(1, SH, 0.36)]],
  ['linearGradient', { id: id(3), x1: 0, y1: 0, x2: 0.15, y2: 1 }, [stop(0, SN, 0.42), stop(0.35, SN, 0.04), stop(0.62, SH, 0), stop(1, SH, 0.3)]],
]
// keep only the lights the drawing uses
const fin = o => { const s = JSON.stringify(o); return [['defs', {}, GR.filter(g => s.includes(`#${g[1].id})`))], ...o] }
const GOLD = v('c1', '#F2B927'), BASE = v('c4', '#4A3428')
const CUP = 'M6.6 3.4L17.4 3.4C17.4 9.8 15.8 13.2 12 13.2C8.2 13.2 6.6 9.8 6.6 3.4Z'
const HAND = 'M7 5.1L4.6 5.1C3.4 5.1 2.9 6 3.1 7.2C3.5 9.4 5.2 10.6 8 10.6'
const STEM = 'M10.7 12.6L13.3 12.6C13.3 14.6 13.8 15.9 15.4 17L8.6 17C10.2 15.9 10.7 14.6 10.7 12.6Z'

export default function render() {
  return fin([
    ...ground(12.2, 21.7, 7.6),
    ...tube(HAND, GOLD, 1.5), ...tube(mx(HAND), GOLD, 1.5),
    ...blk(STEM, GOLD, { g: 2, dy: 0.3, dx: 0.3 }),
    ...blk(rr(6.6, 17.2, 10.8, 3.6, 0.9), BASE, { g: 3 }),
    F(rr(9.8, 18.2, 4.4, 1.6, 0.5), GOLD), F(rr(9.8, 18.2, 4.4, 1.6, 0.5), u(0)),
    ...blk(CUP, GOLD, { g: 2, dy: 0.4 }),
    ...blk(rr(5.8, 2.4, 12.4, 1.9, 0.95), GOLD, { g: 0, dx: 0.2, dy: 0.45 }),
    F(mv(star(12, 8.2, 2.5, 1.15), 0.2, 0.35), SH, 0.35), F(star(12, 8.2, 2.5, 1.15), SN, 0.85),
    S('M6.8 3L11.6 3', SN, 0.5, 0.9, 'wm-shine'), S('M8 6C8.2 8.2 8.7 9.8 9.4 10.9', SN, 0.7, 0.75, 'wm-shine'),
    S('M7.4 18.1L8.6 18.1', SN, 0.45, 0.5, 'wm-shine'),
  ])
}
