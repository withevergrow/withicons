// forge/hand/soft3d/fish.mjs — a goldfish facing right: a plump orange body, amber tail and fins, a big friendly eye, a smile and a few scales.
const N = 'fish'
const f = n => { const r = Math.round(n * 100) / 100; return Object.is(r, -0) ? 0 : r }
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const INK = v('ink', '#1E2028')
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
const rim = (d, op = 0.2, cls = 'wm-k') => S(d, INK, 0.35, op, cls)
// a friendly eye: a dark oval with one catch light
const eye = (x, y, r = 0.95, cls = 'wm-k') => [F(ell(x, y, r, r * 1.15), INK, 1, cls), F(ell(x + r * 0.28, y - r * 0.38, r * 0.34), SN, 1, cls)]
const C1 = v('c1', '#FB8B24'), C2 = v('c2', '#FFC04D'), C3 = v('c3', '#FFE6BF'), C4 = v('c4', '#D2600F'), WHITE = v('edge', '#FFFFFF')
const BODY = 'M6.4 12C8.6 7.9 11.9 5.8 15.2 5.8C19.2 5.8 21.8 8.8 22.1 12C21.8 15.2 19.2 18.2 15.2 18.2C11.9 18.2 8.6 16.1 6.4 12Z'
const TAIL = 'M8.4 12C7 10.2 4.9 7.6 3 6.9C1.9 6.5 1.3 7.4 1.6 8.5C2.1 10.2 2.9 11.2 2.9 12C2.9 12.8 2.1 13.8 1.6 15.5C1.3 16.6 1.9 17.5 3 17.1C4.9 16.4 7 13.8 8.4 12Z'
export default function render() {
  return GR([
    ...ground(12, 21.8, 7.6),
    ...solid(TAIL, C2, 'wm-k', 0, 0.25, 0.4),
    S('M3.2 9C4.2 9.9 5.2 10.8 6.2 11.5M3.2 15C4.2 14.1 5.2 13.2 6.2 12.5', C4, 0.45, 0.5),
    ...solid('M10.2 8.4C10.8 5 13.4 2.9 16.6 3C17.1 3 17.3 3.4 17.2 3.8C17 5 17.3 6 18 7.2Z', C2, 'wm-k', 0, 0.25, 0.3),
    ...solid('M11.6 16.6C11.8 18.8 13.2 20.4 15.3 20.6C15.7 20.6 15.9 20.3 15.9 19.9C15.8 19 16.1 18.2 16.6 17.2Z', C2, 'wm-k', 0, 0.25, 0.3),
    ...solid(BODY, C1),
    F('M9 15.2C11 16.4 13 16.8 15.2 16.8C18 16.8 20.4 15.6 21.6 13.8C20.8 16.2 18.4 17.8 15.2 17.8C12.9 17.8 10.7 16.8 9 15.2Z', C3, 0.75),
    S('M15.4 8C14.3 10.6 14.3 13.4 15.4 16', C4, 0.55, 0.7), S('M11.8 9.4C11.3 10 11.3 10.8 11.8 11.3M9.6 10.9C9.1 11.5 9.1 12.3 9.6 12.8', C4, 0.5, 0.55),
    ...solid('M13.8 12.6C12 12 10.2 12.9 9.6 14.7C11.4 15.9 13.4 15.4 14.2 14Z', C2, 'wm-k', 0, 0.2, 0.3),
    F(ell(18.1, 10.6, 1.65), WHITE), rim(ell(18.1, 10.6, 1.65), 0.25), ...eye(18.4, 10.7, 0.95),
    S('M20.8 14C20.3 14.7 19.5 15 18.6 14.8', INK, 0.5, 0.75),
    shine('M10.4 8.8C11.7 7.7 13.1 7.1 14.6 7', 0.75, 0.7),
  ])
}
