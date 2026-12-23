// forge/hand/soft3d/ant.mjs — a friendly red-brown ant in profile: three round body segments, an eye and a smile, elbowed antennae and six bent legs.
const N = 'ant'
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
const C1 = v('c1', '#C4523A'), C2 = v('c2', '#8E3426')
export default function render() {
  return GR([
    ...ground(12, 21.8, 9),
    ...['M10.6 14L8.8 16.4L7 20.8', 'M12.6 14.6L13 17.2L11.4 20.8', 'M14 14L17 16.2L18.6 20.8'].flatMap(d => tube(mv(d, 1.1, -0.3), C2, 1.1, 'wm-k', 0.5)),
    ...solid(ell(6, 11.6, 4.7, 3.9), C1),
    S('M4 8.4C3 10.4 3 13 4 14.9M7.4 8.2C6.6 10.4 6.6 13 7.4 15', SH, 0.55, 0.22),
    ...['M10.6 14L8 16.4L5.6 21', 'M12.4 14.6L12.2 17.4L10.4 21', 'M14 14L16.2 16.8L17 21'].flatMap(d => tube(d, C2, 1.25)),
    ...solid(ell(12.3, 12.8, 2.9, 2.3), C1),
    ...tube('M17 6.8L16.4 3.6L18.2 2.2', C2, 0.95, 'wm-a'), ...tube('M19.4 6.8L20.6 4L22.2 3.6', C2, 0.95, 'wm-a'),
    ...solid(ell(18.1, 9.6, 3.7, 3.4), C1),
    ...eye(19.2, 8.9, 0.95),
    S('M20.9 11.2C20.4 11.9 19.6 12.2 18.7 12', INK, 0.5, 0.8),
    shine('M2.9 10.6C3.3 9.6 4 8.9 5 8.6', 0.75, 0.7), shine('M15.7 8.6C16 7.8 16.6 7.3 17.4 7.1', 0.6, 0.7),
  ])
}
