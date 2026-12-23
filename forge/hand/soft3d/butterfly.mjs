// forge/hand/soft3d/butterfly.mjs — a monarch butterfly with open wings: orange panes with chocolate borders, veins and white edge dots, a slim body and curled antennae.
const N = 'butterfly'
const f = n => { const r = Math.round(n * 100) / 100; return Object.is(r, -0) ? 0 : r }
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': op }]
const F = (d, fill, op = 1, cls = 'wm-k') => ['path', { d, fill, ...(op < 1 ? { 'fill-opacity': op } : {}), class: cls }]
const S = (d, c, w, op = 1, cls = 'wm-k', cap = 'round') => ['path', { d, fill: 'none', stroke: c, 'stroke-width': f(w), ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': cap, 'stroke-linejoin': 'round', class: cls }]
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
// map every point of an M/L/C path; tf() turns by deg, scales, then moves
const each = (d, g) => d.replace(/([MLC])([^MLCZ]*)/g, (m, c, s) => { const a = s.trim().split(/[\s,]+/).map(Number), o = []
  for (let i = 0; i < a.length; i += 2) o.push(...g(a[i], a[i + 1]).map(f))
  return c + o.join(' ') })
const tf = (d, deg, x = 0, y = 0, s = 1) => { const t = deg * Math.PI / 180, c = Math.cos(t) * s, k = Math.sin(t) * s; return each(d, (a, b) => [x + a * c - b * k, y + a * k + b * c]) }
// mirror about the vertical axis x = 12
const mir = d => each(d, (a, b) => [24 - a, b])
// scale about a point
const sc = (d, s, cx, cy) => each(d, (a, b) => [cx + (a - cx) * s, cy + (b - cy) * s])
// move an absolute path; wall() stacks moved copies into the solid's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCHVA])([^MLCHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx, dy) => [1, 2, 3].map(i => mv(d, dx * i / 3, dy * i / 3)).join('')
const ground = (cx, cy, rx) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => F(ell(cx, cy, rx * k, 1.25 * k), SH, o, 'wm-shadow'))
// face light from the upper left (0), a diagonal tone (1)
const GR = n => { const s = JSON.stringify(n); return [['defs', {}, [
  ['radialGradient', { id: id(0), cx: 0.32, cy: 0.26, r: 0.9 }, [stop(0, SN, 0.55), stop(0.38, SN, 0.06), stop(0.68, SH, 0), stop(1, SH, 0.3)]],
  ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.34), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
].filter(g => s.includes(`#${g[1].id})`))], ...n] }
// a solid: thickness wall (colour + shade), the face, its light
const solid = (d, c, cls = 'wm-k', g = 0, dx = 0.35, dy = 0.5, sh = 0.28) => [F(wall(d, dx, dy), c, 1, cls), F(wall(d, dx, dy), SH, sh, cls), F(d, c, 1, cls), F(d, u(g), 1, cls)]
const shine = (d, w = 0.6, op = 0.65) => S(d, SN, w, op, 'wm-shine')
const C1 = v('c1', '#FF9526'), DOT = v('c3', '#FFF5E6'), DARK = v('c4', '#4E3123')
const UP = 'M12.2 11.4C12.8 7 15.8 2.8 19.2 2.6C21.9 2.5 22.7 5 22.3 7.7C21.8 11 18.8 13.4 15 13.4C13.4 13.4 12.1 13 12.2 11.4Z'
const LO = 'M12.2 12.2C14.6 12 18.8 12.6 20 15.4C21.1 18.2 19 21.2 16.3 20.7C13.8 20.2 12.3 16.8 12.2 12.2Z'
const PU = sc(UP, 0.76, 13.8, 10.6), PL = sc(LO, 0.72, 14, 13.8)
const both = d => d + mir(d)
export default function render() {
  return GR([
    ...ground(12, 22.3, 7),
    ...[LO, mir(LO), UP, mir(UP)].flatMap(d => solid(d, DARK, 'wm-k', 0, 0.3, 0.45)),
    ...[PL, mir(PL), PU, mir(PU)].flatMap(d => [F(d, C1), F(d, u(0))]),
    S(both('M13.8 10.8C15.4 9.4 17.4 7 19 4.4') + both('M14 11.4C16 11 18.4 10 20.2 8.4') + both('M13.8 13.8C15.4 15 17 16.8 17.6 18.8'), DARK, 0.6, 0.85),
    ...[[21.3, 5.4], [21.2, 7.4], [20.3, 9.4], [19.6, 17.4], [18.3, 19.3]].flatMap(([x, y]) => [F(ell(x, y, 0.42) + ell(24 - x, y, 0.42), DOT)]),
    S('M11.6 7.2C11.2 5.4 10.2 4 8.8 3.4M12.4 7.2C12.8 5.4 13.8 4 15.2 3.4', DARK, 0.6), F(ell(8.8, 3.4, 0.6) + ell(15.2, 3.4, 0.6), DARK),
    ...solid(ell(12, 13, 1.05, 5.2), DARK, 'wm-a', 0, 0.2, 0.3), ...solid(ell(12, 7.8, 1.35), DARK, 'wm-a', 0, 0.2, 0.3),
    S('M11.6 9.8V14.4', SN, 0.4, 0.5, 'wm-a'),
    shine('M4.8 6.2C4.8 5.2 5.2 4.7 5.8 4.7', 0.55, 0.7),
  ])
}
