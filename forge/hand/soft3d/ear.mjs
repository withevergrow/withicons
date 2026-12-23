// forge/hand/soft3d/ear.mjs: a real skin-tone ear: curled helix rim, raised antihelix, shaded concha, tragus and a soft lobe.
const N = 'ear'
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
  const SKIN = v('c1', '#F2C29B'), DEEP = v('c4', '#B96F4E')
  const TR = 'M6.6 11.6C8 11.4 9.7 12.2 9.8 13.7C9.9 15.2 8.6 16 7.2 15.9Z'
  const E = 'M12.4 2.2C17.2 2.2 20 5.6 19.4 10C19 13.2 16.8 14.6 15.6 16.7C14.4 18.9 13.6 21.2 10.6 21.2C7.8 21.2 6.4 19.2 6.5 16.9C6.6 14.9 5.6 13.4 5.2 10.6C4.5 5.6 7.6 2.2 12.4 2.2Z'
  return done([GRADS(), ...ground(12, 22.1, 6, 0.8), ...solid(E, SKIN, { dx: 0.3 }),
    F('M7.6 10.6C6.9 7.2 9 4.8 12.3 4.8C15.6 4.8 17.4 7.1 16.9 9.9C16.5 12.3 14.7 13.4 13.6 15.4C12.8 16.9 12 17.7 10.8 17.2C9.4 16.6 9.6 15.2 9 13.9C8.5 12.8 7.9 12 7.6 10.6Z', DEEP, 0.55),
    S('M8.8 9.6C9 7.6 10.4 6.9 12.2 6.9C14.4 6.9 15.3 8.4 15 9.9C14.6 11.8 12.9 12.7 12 14.6', SKIN, 1.7), S('M9.1 8.9C9.5 7.5 10.7 6.7 12.2 6.7C13.4 6.7 14.3 7.2 14.7 8', SN, 0.5, 0.65, 'wm-shine'),
    F('M9 10.9C9.8 9.4 12.7 9 13 10.4C13.2 11.8 11.4 12.6 10.9 14.4C10.6 15.4 9.6 15.3 9.5 14.2C9.4 12.9 8.6 12 9 10.9Z', DEEP, 0.95),
    F(mv(TR, 0.35, 0.3), DEEP, 0.7), F(TR, SKIN), S('M7.7 12.6C8.4 12.5 8.9 12.9 9 13.6', SN, 0.45, 0.5, 'wm-shine'),
    S('M7 7.2C7.7 5 9.6 3.7 12 3.5', SN, 0.8, 0.7, 'wm-shine'), S('M8.4 18.6C8.9 19.4 9.7 19.8 10.6 19.7', SN, 0.6, 0.5, 'wm-shine')])
}
