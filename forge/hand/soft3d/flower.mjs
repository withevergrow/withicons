// forge/hand/soft3d/flower.mjs — a five-petal pink bloom with a golden heart and small green leaves tucked behind; replaces the all-green flower.
const N = 'flower'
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
const C1 = v('c1', '#F7719E'), C2 = v('c2', '#FFC530'), C3 = v('c3', '#4CAF50')
const PETAL = 'M0 -0.6C-2.8 -1.8 -4.7 -5 -3.9 -7.4C-3.1 -9.9 3.1 -9.9 3.9 -7.4C4.7 -5 2.8 -1.8 0 -0.6Z'
const LEAF = 'M0 0C-3 -4 -2.4 -8 0 -10.6C2.4 -8 3 -4 0 0Z'
export default function render() {
  return GR([
    ...ground(12, 22.4, 6.4),
    ...[36, 180, 324].flatMap(a => solid(tf(LEAF, a, 12, 12), C3, 'wm-k', 1, 0.2, 0.3)),
    ...[144, 216, 72, 288, 0].flatMap(a => [...solid(tf(PETAL, a, 12, 12), C1, 'wm-k', 0, 0.3, 0.4), S(tf('M0 -4L0 -6.6', a, 12, 12), SH, 0.6, 0.13)]),
    F(ell(12.3, 12.5, 3.2), SH, 0.2, 'wm-a'),
    ...solid(ell(12, 12, 2.9), C2, 'wm-a', 0, 0.25, 0.35),
    F(ell(11, 11, 0.8, 0.6), SN, 0.75, 'wm-a'),
  ])
}
