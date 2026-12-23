// forge/hand/soft3d/droplets.mjs — two glossy blue water drops, a big one and a lighter small one, same light and highlights as droplet.
const N = 'droplets'
const f = n => { const r = Math.round(n * 100) / 100; return Object.is(r, -0) ? 0 : r }
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': op }]
const F = (d, fill, op = 1, cls = 'wm-k') => ['path', { d, fill, ...(op < 1 ? { 'fill-opacity': op } : {}), class: cls }]
const S = (d, c, w, op = 1, cls = 'wm-k', cap = 'round') => ['path', { d, fill: 'none', stroke: c, 'stroke-width': f(w), ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': cap, 'stroke-linejoin': 'round', class: cls }]
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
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
const C1 = v('c1', '#3FA9F5'), C2 = v('c2', '#B9E4FF'), C3 = v('c3', '#6CC5FA')
const BIG = 'M9.7 6C11.6 8.8 15 12 15 15.6A5.9 5.9 0 0 1 3.2 15.6C3.2 12 6.6 8.8 8.5 6C8.8 5.5 9.4 5.5 9.7 6Z'
const SMALL = 'M18 2.8C19.2 4.6 21.4 6.6 21.4 8.9A3.75 3.75 0 0 1 13.9 8.9C13.9 6.6 16.1 4.6 17.3 2.8C17.5 2.5 17.8 2.5 18 2.8Z'
export default function render() {
  return GR([
    ...ground(9.4, 21.9, 5.4),
    ...solid(SMALL, C3, 'wm-a', 0, 0.3, 0.4),
    F('M20.4 8.6C20.4 10.4 19.2 11.7 17.4 11.8C16.4 11.8 15.6 11.4 15.1 10.7C17.4 11.2 19.4 10.4 20.4 8.6Z', C2, 0.65, 'wm-a'),
    S('M15.4 8.4C15.6 7.2 16.2 6.4 16.9 5.4', SN, 0.8, 0.85, 'wm-a'),
    ...solid(BIG, C1),
    F('M13.7 14.8C13.8 17.8 11.9 20 9.1 20.3C7.2 20.4 5.6 19.6 4.7 18.3C8.8 19.5 12 18.2 13.7 14.8Z', C2, 0.55),
    shine('M5.3 14.8C5.6 12.8 6.7 11.2 7.9 9.6', 1.1, 0.85),
    F(ell(5.7, 17, 0.5), SN, 0.8, 'wm-shine'),
  ])
}
