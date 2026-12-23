// forge/hand/soft3d/lamp.mjs — a lit table lamp straight on: a warm yellow tapered shade with a glowing inside, a turned brown stem and a round foot. Roles: shade c1, glow c3, stem c4.
const N = 'lamp'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#6B4A1A')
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
const SHADE = v('c1', '#FFCF5C'), GLOW = v('c3', '#FFE48A'), WOOD = v('c4', '#8A5A38')

export default function render() {
  return fin([
    ...ground(12, 21.8, 7),
    ...blk(rr(11, 12, 2, 7.4, 0.6), WOOD, { g: 2, dx: 0.2, dy: 0 }), ...blk(ell(12, 16.2, 1.9, 1.7), WOOD, { g: 1, dx: 0.15, dy: 0.3 }),
    ...blk('M6.8 20.9C6.8 19.2 9 18.4 12 18.4C15 18.4 17.2 19.2 17.2 20.9Z', WOOD, { g: 0, dx: 0.2, dy: 0.5 }), S('M8.4 19.9C9 19.4 10 19.1 11 19', SN, 0.45, 0.7, 'wm-shine'),
    F('M3.8 12A8.2 1.9 0 0 0 20.2 12L3.8 11.6Z', GLOW), S('M3.8 12A8.2 1.9 0 0 0 20.2 12', SH, 0.4, 0.3),
    F(ell(12, 12.6, 2.4, 0.8), SN, 0.9),
    ...blk('M8.9 2.6L15.1 2.6Q15.7 2.6 15.9 3.2L20.2 11.9A8.2 1.7 0 0 0 3.8 11.9L8.1 3.2Q8.3 2.6 8.9 2.6Z', SHADE, { g: 2, dx: 0, dy: 0 }),
    F('M8.9 2.6L15.1 2.6Q15.7 2.6 15.9 3.2L16.2 3.9L7.8 3.9L8.1 3.2Q8.3 2.6 8.9 2.6Z', SH, 0.16), S('M5.7 9.6L8.3 4.6', SN, 0.7, 0.8, 'wm-shine'),
  ])
}
