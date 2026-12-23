// forge/hand/soft3d/snail.mjs — a garden snail creeping right: a brown spiral shell on a soft tan body, two eye stalks and a smile; replaces the blue snail.
const N = 'snail'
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
// a rounded tube along a centre line: shaded underside, body, lit upper edge
const tube = (d, c, w, cls = 'wm-k', sh = 0.32) => [S(mv(d, w * 0.14, w * 0.2), c, w, 1, cls), S(mv(d, w * 0.14, w * 0.2), SH, w, sh, cls), S(d, c, w, 1, cls), S(mv(d, -w * 0.12, -w * 0.17), SN, w * 0.3, 0.42, cls)]
const shine = (d, w = 0.6, op = 0.65) => S(d, SN, w, op, 'wm-shine')
// a friendly eye: a dark oval with one catch light
const eye = (x, y, r = 0.95, cls = 'wm-k') => [F(ell(x, y, r, r * 1.15), INK, 1, cls), F(ell(x + r * 0.28, y - r * 0.38, r * 0.34), SN, 1, cls)]
const SHELL = v('c1', '#C98245'), C2 = v('c2', '#F0CD98'), C3 = v('c3', '#7F4A24'), PINK = v('accent', '#F2A08C')
const BODY = 'M1.9 19.8C4 18 6.4 17.6 9.4 17.6H14C15.6 17.6 16.4 16.8 16.4 15.2L16.5 12C16.6 10 17.8 8.9 19.3 8.9C21.1 8.9 22.2 10.2 22.1 12.2L21.9 16C21.7 19.2 19.8 21.2 16.6 21.2H2.9C1.7 21.2 1.2 20.4 1.9 19.8Z'
const COIL = 'M14.3 12.7A4.7 4.7 0 0 0 4.9 12.7A3.9 3.9 0 0 0 12.7 12.7A3 3 0 0 0 6.7 12.7A2.1 2.1 0 0 0 10.9 12.7A1.2 1.2 0 0 0 8.5 12.7'
export default function render() {
  return GR([
    ...ground(12, 22, 9.4),
    ...tube('M18.4 10.2L17.5 5.6', C2, 1.15), ...tube('M20.5 10.2L21.2 5.8', C2, 1.15),
    ...solid(BODY, C2),
    ...[[17.4, 4.8], [21.3, 5]].flatMap(([x, y]) => [...solid(ell(x, y, 1.35), C2, 'wm-k', 0, 0.15, 0.25), ...eye(x + 0.15, y, 0.75)]),
    S('M21 13.4C20.6 14.2 19.8 14.5 19 14.2', INK, 0.5, 0.75), F(ell(18.3, 12.6, 0.8, 0.6), PINK, 0.6),
    ...solid(ell(9, 12.4, 6.6), SHELL, 'wm-a'),
    S(COIL, C3, 1.05, 0.85, 'wm-a'),
    shine('M4.1 10.2C4.8 8.6 6.1 7.5 7.8 7', 0.8, 0.7),
  ])
}
