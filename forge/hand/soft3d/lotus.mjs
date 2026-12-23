// forge/hand/soft3d/lotus.mjs — an open pink lotus in three layers of petals floating on a green lily pad; replaces the bloom on a loose blue bar.
const N = 'lotus'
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
const shine = (d, w = 0.6, op = 0.65) => S(d, SN, w, op, 'wm-shine')
const C1 = v('c1', '#F584AE'), C2 = v('c2', '#E95590'), PAD = v('c3', '#4CAF6A'), C4 = v('c4', '#FFC9DC')
const MID = 'M12 18.6C7.6 17.6 5 13.4 6 6.6C6.1 6 6.7 5.8 7.2 6.1C10.6 8.6 12.4 12.6 12 18.6Z'
const LOW = 'M12 19C7 19.4 3 16.8 1.6 12C1.4 11.4 1.9 10.9 2.5 11C7.4 11.6 10.8 14.4 12 19Z'
const TOP = 'M12 18.8C8.8 16.6 7.4 13.2 8.2 9.4C8.8 6.8 10.2 4.6 11.5 3.1C11.8 2.8 12.2 2.8 12.5 3.1C13.8 4.6 15.2 6.8 15.8 9.4C16.6 13.2 15.2 16.6 12 18.8Z'
export default function render() {
  return GR([
    ...ground(12, 21.8, 9),
    ...solid(ell(12, 19.1, 9.4, 2), PAD, 'wm-k', 1, 0.2, 0.55),
    F(ell(12, 19, 5.4, 1), SH, 0.2),
    ...solid(MID, C2, 'wm-k', 0, 0.25, 0.35), ...solid(mir(MID), C2, 'wm-k', 0, 0.25, 0.35),
    ...solid(TOP, C1, 'wm-k', 0, 0.25, 0.35),
    ...solid(LOW, C1, 'wm-a', 0, 0.25, 0.35), ...solid(mir(LOW), C1, 'wm-a', 0, 0.25, 0.35),
    S('M10.1 11.4C10.2 9.2 10.9 7.4 11.8 5.8', C4, 0.75, 0.95, 'wm-shine'),
    S('M7.2 8.4C7.2 10 7.4 11.2 7.9 12.4M4 12.9C5.4 13.3 6.7 14 7.8 15', C4, 0.6, 0.85, 'wm-shine'),
  ])
}
