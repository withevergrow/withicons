// forge/hand/soft3d/lightbulb.mjs — a glowing yellow glass bulb with an orange filament loop and a grey screw base. Roles: glass c1, filament c3, base c4. Motion: the filament flickers (wm-a).
const N = 'lightbulb'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#7A4A08')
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
const GLASS = v('c1', '#FFD23F'), WIRE = v('c3', '#E8740C'), MET = v('c4', '#98A2B3')
const BULB = 'M12 2.2C7.9 2.2 4.8 5.2 4.8 9.1C4.8 11.7 6.2 13 7.5 14.3C8.4 15.2 8.7 15.8 8.8 16.8L15.2 16.8C15.3 15.8 15.6 15.2 16.5 14.3C17.8 13 19.2 11.7 19.2 9.1C19.2 5.2 16.1 2.2 12 2.2Z'

export default function render() {
  return fin([
    ...ground(12, 21.8, 6.2),
    ...blk(rr(10.2, 19.4, 3.6, 2, 0.9), MET, { g: 2, dx: 0.2, dy: 0.2 }), F(rr(10.2, 19.4, 3.6, 2, 0.9), SH, 0.35),
    ...blk(rr(8.7, 16.2, 6.6, 3.9, 0.9), MET, { g: 2, dx: 0.2, dy: 0.3 }),
    S('M9 17.9L15 17.5M9 19.2L15 18.8', SH, 0.45, 0.45),
    ...blk(BULB, GLASS, { g: 1, rim: 0.18, dx: 0.35, dy: 0.35 }),
    F(ell(12, 9.4, 4.4, 4.6), SN, 0.22),
    S('M10.6 16.2L10.1 11.4A1.1 1.1 0 1 1 12 10.6A1.1 1.1 0 1 1 13.9 11.4L13.4 16.2', WIRE, 0.85, 1, 'wm-a'),
    S('M6.7 8.4A5.2 5.2 0 0 1 10.2 4.2', SN, 0.95, 0.9, 'wm-shine'), F(ell(6.9, 10.4, 0.5), SN, 0.8, 'wm-shine'),
  ])
}
