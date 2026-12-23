// forge/hand/soft3d/footprints.mjs: two staggered raised shoe prints, left and right sole with separate heels and pale tread bars, walking up.
const N = 'footprints'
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
// a soft solid: its thickness (a shaded copy dropped below), the face, the light, a thin contact rim
const solid = (d, c, { dx = 0, dy = 0.75, g = 0, cls = 'wm-k', rim = 0.28, dark = 0.34 } = {}) => [
  ...(dx || dy ? [F(mv(d, dx, dy), c, 1, cls), F(mv(d, dx, dy), SH, dark, cls)] : []),
  F(d, c, 1, cls), F(d, url(g), 1, cls),
  ...(rim ? [S(d, SH, 0.4, rim, cls)] : []),
]
export default function render() {
  const C = v('c1', '#6379A8'), T = v('c3', '#E3EAF6'), out = [GRADS()]
  for (const [x, y, t, m] of [[7.1, 13.9, -8, 1], [16.9, 8.9, 8, -1]]) {
    const a = t * Math.PI / 180, c = Math.cos(a), s = Math.sin(a)
    const tf = d => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, X, Y) => `${f(x + X * m * c - Y * s)} ${f(y + X * m * s + Y * c)}`)
    const SOLE = tf('M0.4 -6.6C2.6 -6.6 3.3 -4.4 3.1 -2.3C2.9 -0.3 2.1 0.5 2 1.8C2 2.3 1.7 2.5 1.2 2.5L-1.2 2.5C-1.7 2.5 -1.9 2.3 -2 1.8C-2.2 0.2 -3 -1 -2.9 -3C-2.7 -5.2 -1.5 -6.6 0.4 -6.6Z')
    const HEEL = tf('M-1.1 3.9L1.3 3.9C1.9 3.9 2.2 4.2 2.2 4.8C2.2 6.6 1.4 7.5 0.1 7.5C-1.2 7.5 -2 6.6 -2 4.8C-2 4.2 -1.7 3.9 -1.1 3.9Z')
    out.push(...solid(SOLE, C, { dy: 0.7 }), ...solid(HEEL, C, { dy: 0.7 }))
    out.push(S(tf('M-1.1 -4.2L1.6 -4.2M-1.5 -2.4L1.6 -2.4M-1.1 -0.6L1.3 -0.6M-0.7 5.5L0.9 5.5'), T, 0.9, 0.95))
  }
  return done(out)
}
