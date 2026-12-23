// forge/hand/soft3d/mushroom.mjs — a fly agaric: a glossy red domed cap with white dots over a cream gilled underside and a plump cream stem.
const N = 'mushroom'
const f = n => { const r = Math.round(n * 100) / 100; return Object.is(r, -0) ? 0 : r }
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const INK = v('ink', '#1E2028')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': op }]
const F = (d, fill, op = 1, cls = 'wm-k') => ['path', { d, fill, ...(op < 1 ? { 'fill-opacity': op } : {}), class: cls }]
const S = (d, c, w, op = 1, cls = 'wm-k', cap = 'round') => ['path', { d, fill: 'none', stroke: c, 'stroke-width': f(w), ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': cap, 'stroke-linejoin': 'round', class: cls }]
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
// an ellipse turned by deg
const rell = (x, y, rx, ry, deg) => { const t = deg * Math.PI / 180, c = Math.cos(t) * rx, s = Math.sin(t) * rx
  return `M${f(x - c)} ${f(y - s)}A${f(rx)} ${f(ry)} ${deg} 1 0 ${f(x + c)} ${f(y + s)}A${f(rx)} ${f(ry)} ${deg} 1 0 ${f(x - c)} ${f(y - s)}Z` }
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
const rim = (d, op = 0.2, cls = 'wm-k') => S(d, INK, 0.35, op, cls)
const C1 = v('c1', '#E8392E'), C2 = v('c2', '#F7EBD6'), DOT = v('c3', '#FFFFFF')
const CAP = 'M2.2 12.2C2.2 6.4 6.4 2.4 12 2.4C17.6 2.4 21.8 6.4 21.8 12.2C21.8 13.6 20.8 14.4 19.4 14.4C17.2 13.6 14.8 13.3 12 13.3C9.2 13.3 6.8 13.6 4.6 14.4C3.2 14.4 2.2 13.6 2.2 12.2Z'
const STEM = 'M9.4 13H14.6C14.5 15.6 14.8 17.6 15.8 19.4C16.6 20.9 15.8 21.8 14.4 21.8H9.6C8.2 21.8 7.4 20.9 8.2 19.4C9.2 17.6 9.5 15.6 9.4 13Z'
export default function render() {
  return GR([
    ...ground(12, 22, 6.6),
    ...solid(STEM, C2, 'wm-k', 1), rim(STEM, 0.14),
    F('M4.6 14.2C6.6 15.6 9.2 16.1 12 16.1C14.8 16.1 17.4 15.6 19.4 14.2C17.4 12.8 6.6 12.8 4.6 14.2Z', C2), F('M4.6 14.2C6.6 15.6 9.2 16.1 12 16.1C14.8 16.1 17.4 15.6 19.4 14.2C17.4 12.8 6.6 12.8 4.6 14.2Z', SH, 0.17),
    ...solid(CAP, C1, 'wm-k', 0, 0.25, 0.35),
    ...[[12.4, 6.4, 2, 1.7, 0], [6.7, 8.8, 1.35, 1.6, 25], [17.6, 8.9, 1.25, 1.6, -28], [10.4, 10.9, 1.15, 0.95, 0], [14.7, 11.1, 0.9, 0.75, 0], [4.2, 12.3, 0.55, 0.75, 20], [19.9, 12.3, 0.5, 0.75, -20]].flatMap(([x, y, a, b, r]) => [F(rell(x + 0.12, y + 0.22, a, b, r), SH, 0.22), F(rell(x, y, a, b, r), DOT)]),
    shine('M4.6 7.4C5.6 5.6 7.2 4.4 9 3.8', 0.75, 0.65),
  ])
}
