// forge/hand/soft3d/palm-tree.mjs — a palm on a sand island: arching green fronds, two coconuts and a curved, ringed brown trunk; replaces the all-green one.
const N = 'palm-tree'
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
const C1 = v('c1', '#36A852'), C2 = v('c2', '#5CC56A'), BARK = v('c3', '#9A6238'), SAND = v('c4', '#F2D49A')
const FROND = 'M0 0.6C1 -3.6 7.4 -4.9 9.8 1.6C10.1 2.4 9.4 2.9 8.7 2.4C6.2 0.8 3.2 0.6 0 0.6Z'
const VEIN = 'M1.6 -0.6C4 -1.9 6.8 -1.2 8.6 1.2'
export default function render() {
  return GR([
    ...ground(12, 22, 9),
    ...solid('M2.9 20.6C4.6 18.6 7.8 17.7 12 17.7C16.2 17.7 19.4 18.6 21.1 20.6C21.6 21.3 21.2 21.9 20.4 21.9H3.6C2.8 21.9 2.4 21.3 2.9 20.6Z', SAND, 'wm-a', 1, 0.2, 0.3),
    F(ell(10.8, 19.3, 3, 0.6), SH, 0.2, 'wm-a'),
    ...solid('M11 7.4H13.2C13.8 11.6 13.4 15.6 12.4 19.3H8.9C10.7 15.4 11.4 11.6 11 7.4Z', BARK, 'wm-k', 1, 0.3, 0.3),
    S('M11.9 10.9L13.1 11.1M11.6 13.1L12.9 13.4M11.1 15.3L12.5 15.7M10.3 17.3L11.9 17.8', SH, 0.5, 0.3),
    ...solid(tf('M0 1C-2.6 -1 -2.8 -4.2 0 -6.2C2.8 -4.2 2.6 -1 0 1Z', 0, 12, 7.6), C1, 'wm-k', 0, 0.2, 0.3),
    ...[36, -14].flatMap((a, i) => [0, 1].flatMap(k => { const g = d => k ? tf(d, a, 12.1, 7.4) : mir(tf(d, a, 12.1, 7.4)); return [...solid(g(FROND), i ? C2 : C1, 'wm-k', 0, 0.25, 0.4), S(g(VEIN), i ? C1 : C2, 0.55, 0.75)] })),
    ...solid(ell(10.9, 8.9, 1.35), BARK, 'wm-k', 0, 0.2, 0.3), ...solid(ell(13.4, 9.1, 1.35), BARK, 'wm-k', 0, 0.2, 0.3),
  ])
}
