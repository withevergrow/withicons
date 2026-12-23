// forge/hand/soft3d/globe-lock.mjs — the family globe (blue ball, green meridian, white grid) with the family's brass padlock standing in front of its lower right corner. Roles: ball c1, meridian c2, lock accent. Motion: the padlock nods (wm-s) at 17.75 21.5.
const N = 'globe-lock'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#12315E')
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
const BALL = v('c1', '#4DA3E6'), MER = v('c2', '#4FB463'), BRASS = v('accent', '#F0B52E'), STEEL = v('edge', '#A9B3C2'), HOLE = v('ink', '#3A2A0C')
const B = ell(10.4, 10.4, 8.4), E = ell(10.4, 10.4, 3.7, 8.4)

export default function render() {
  return fin([
    ...ground(12, 21.8, 9.4),
    F(mv(B, 0.35, 0.6), BALL), F(mv(B, 0.35, 0.6), SH, 0.42),
    F(B, BALL), F(E, MER), S(E + 'M2.4 10.4L18.4 10.4M10.4 2.4L10.4 18.4', SN, 1, 0.92), F(B, u(1)), S(B, SH, 0.4, 0.35),
    S('M3.6 8.6A7.1 7.1 0 0 1 7.6 3.9', SN, 0.8, 0.85, 'wm-shine'),
    F(rr(12.6, 14.4, 10, 7.6, 2.2), SH, 0.25, 'wm-s'),
    S('M15.2 15L15.2 13.1A2.5 2.5 0 0 1 20.2 13.1L20.2 15', SH, 2.2, 0.3, 'wm-s'), S('M15.2 15L15.2 13.1A2.5 2.5 0 0 1 20.2 13.1L20.2 15', STEEL, 1.6, 1, 'wm-s'), S('M14.95 14.2L14.95 13A2.6 2.6 0 0 1 17.3 10.5', SN, 0.4, 0.8, 'wm-s'),
    ...blk(rr(13, 14.4, 9.4, 6.8, 1.7), BRASS, { dx: 0.3, dy: 0.5, cls: 'wm-s' }), S('M13.8 16.6L13.8 16A0.9 0.9 0 0 1 14.7 15.1L17.8 15.1', SN, 0.45, 0.85, 'wm-s'),
    F(ell(17.7, 17.2, 0.95), HOLE, 1, 'wm-s'), S('M17.7 17.4L17.7 19', HOLE, 0.95, 1, 'wm-s'),
  ])
}
