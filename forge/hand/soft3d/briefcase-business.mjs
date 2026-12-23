// forge/hand/soft3d/briefcase-business.mjs — a slim brown leather work case straight on: a dark handle, a strap across the middle and one gold clasp. Roles: leather c1, clasp c2, strap and handle c3.
const N = 'briefcase-business'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#3A1E0C')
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
const LEA = v('c1', '#A4632F'), GOLD = v('c2', '#F2BC35'), DARK = v('c3', '#6E3D1B')

export default function render() {
  return fin([
    ...ground(12.2, 21.8, 9.8),
    ...tube('M8.6 7.6L8.6 5.4A1.8 1.8 0 0 1 10.4 3.6L13.6 3.6A1.8 1.8 0 0 1 15.4 5.4L15.4 7.6', DARK, 1.8),
    ...blk(rr(2.4, 7, 19.2, 13.6, 2.4), LEA, { dx: 0.4, dy: 0.7 }),
    F('M2.4 11.8L21.6 11.8L21.6 14.2L2.4 14.2Z', DARK), F('M2.4 14.2L21.6 14.2L21.6 14.7L2.4 14.7Z', SH, 0.3), S('M2.8 12.2L21.2 12.2', SN, 0.3, 0.35),
    S('M4.2 7.95L13.6 7.95', SN, 0.6, 0.7, 'wm-shine'), S('M4.6 19.6L19.4 19.6', SH, 0.45, 0.3),
    ...blk(rr(9.5, 10.6, 5, 4.8, 1.2), GOLD, { dx: 0.2, dy: 0.45, g: 1, cls: 'wm-s' }), S('M12 12.3L12 13.6', SH, 1, 0.75, 'wm-s'),
  ])
}
