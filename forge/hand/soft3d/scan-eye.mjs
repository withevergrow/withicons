// forge/hand/soft3d/scan-eye.mjs: four raised violet scan corners framing a whole white eye with a glossy blue iris.
const N = 'scan-eye'
const f = n => { const r = Math.round(n * 100) / 100; return Object.is(r, -0) ? 0 : r }
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130')
const SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`
const url = n => `url(#${id(n)})`
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const F = (d, c, o = 1, cls = 'wm-k') => P(d, o < 1 ? { fill: c, 'fill-opacity': o } : { fill: c }, cls)
const S = (d, c, w, o = 1, cls = 'wm-k') => P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(o < 1 ? { 'stroke-opacity': o } : {}), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, cls)
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
// move absolute path data
const mv = (d, dx, dy) => d.replace(/([MLHVCSQTAZ])([^MLHVCSQTAZ]*)/g, (m, c, a) => {
  const n = (a.match(/-?\d*\.?\d+/g) || []).map(Number)
  return c + n.map((x, i) => f(c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx))).join(' ')
})
// 0 the soft dome light (upper left), 1 the diagonal face light
const GRADS = () => ['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.95 }, [stop(0, SN, 0.58), stop(0.4, SN, 0.06), stop(0.7, SH, 0), stop(1, SH, 0.28)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.36), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
]]
// keep only the gradients the drawing uses
const done = n => { const s = JSON.stringify(n.slice(1)); n[0][2] = n[0][2].filter(g => s.includes(`#${g[1].id})`)); return n }
const ground = (cx, cy, rx, ry = 1) => [[1, 0.06], [0.78, 0.08], [0.56, 0.11]].map(([k, o]) => F(ell(cx, cy, rx * k, ry * k), SH, o, 'wm-shadow'))
// a soft solid: its thickness (a shaded copy dropped below), the face, the light, a thin contact rim
const solid = (d, c, { dx = 0, dy = 0.75, g = 0, cls = 'wm-k', rim = 0.28, dark = 0.34 } = {}) => [
  ...(dx || dy ? [F(mv(d, dx, dy), c, 1, cls), F(mv(d, dx, dy), SH, dark, cls)] : []),
  F(d, c, 1, cls), F(d, url(g), 1, cls),
  ...(rim ? [S(d, SH, 0.4, rim, cls)] : []),
]
export default function render() {
  const K = (x, y, a, b) => `M${x} ${f(y + b * 4.2)}V${f(y + b * 1.6)}Q${x} ${y} ${f(x + a * 1.6)} ${y}H${f(x + a * 4.2)}`
  const ks = [K(3.2, 3.2, 1, 1), K(20.8, 3.2, -1, 1), K(3.2, 19.8, 1, -1), K(20.8, 19.8, -1, -1)].join(''), C = v('c1', '#8A66DE'), IRIS = v('accent', '#3D8BF0')
  const E = 'M4.9 11.9C4.6 11.6 4.6 11.4 4.9 11.1C6.9 8.4 9.3 6.8 12 6.8C14.7 6.8 17.1 8.4 19.1 11.1C19.4 11.4 19.4 11.6 19.1 11.9C17.1 14.6 14.7 16.2 12 16.2C9.3 16.2 6.9 14.6 4.9 11.9Z'
  return done([GRADS(), ...ground(12, 22.3, 8.4, 0.8),
    S(mv(ks, 0, 0.7), C, 2.3), S(mv(ks, 0, 0.7), SH, 2.3, 0.32), S(ks, C, 2.3), S(ks, SN, 0.7, 0.45, 'wm-shine'),
    ...solid(E, v('c4', '#F4F6FB'), { dy: 0.65, cls: 'wm-a', rim: 0.35 }),
    ...solid(ell(12, 11.5, 3.7), IRIS, { dy: 0, cls: 'wm-a', rim: 0.35 }), F(ell(12, 11.5, 1.75), v('ink', '#232838'), 1, 'wm-a'), F(ell(10.8, 10.1, 0.85), SN, 0.95, 'wm-a')])
}
