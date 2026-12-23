// forge/hand/soft3d/ladybug.mjs — a red ladybug from above: a domed shell split down the middle with black dots, a dark head with white cheeks, antennae and legs.
const N = 'ladybug'
const f = n => { const r = Math.round(n * 100) / 100; return Object.is(r, -0) ? 0 : r }
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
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
// a rounded tube along a centre line: shaded underside, body, lit upper edge
const tube = (d, c, w, cls = 'wm-k', sh = 0.32) => [S(mv(d, w * 0.14, w * 0.2), c, w, 1, cls), S(mv(d, w * 0.14, w * 0.2), SH, w, sh, cls), S(d, c, w, 1, cls), S(mv(d, -w * 0.12, -w * 0.17), SN, w * 0.3, 0.42, cls)]
const shine = (d, w = 0.6, op = 0.65) => S(d, SN, w, op, 'wm-shine')
const C1 = v('c1', '#E93A30'), C2 = v('c2', '#30323C'), WHITE = v('c3', '#FFFFFF'), LEG = v('c4', '#4A4E5B')
const LEGS = ['M6.4 9.8L3.4 8', 'M5 14H1.9', 'M6.4 18L3.8 20.2']
export default function render() {
  return GR([
    ...ground(12, 22.2, 7),
    ...[...LEGS, 'M17.6 9.8L20.6 8', 'M19 14H22.1', 'M17.6 18L20.2 20.2'].flatMap(d => tube(d, LEG, 1.3)),
    ...tube('M10.6 4.6C10.2 3.2 9.4 2.4 8.2 2.2', LEG, 0.8), ...tube('M13.4 4.6C13.8 3.2 14.6 2.4 15.8 2.2', LEG, 0.8),
    F(ell(8.1, 2.2, 0.75) + ell(15.9, 2.2, 0.75), LEG),
    ...solid(ell(12, 6.6, 4.2, 3.3), C2), F(rell(9.4, 5.9, 0.75, 1.05, 25) + rell(14.6, 5.9, 0.75, 1.05, -25), WHITE),
    ...solid(ell(12, 14, 7.7, 7.5), C1),
    S('M12 6.8V21.2', C2, 0.7),
    F(rell(8.5, 10.6, 1.35, 1.5, 20) + rell(15.5, 10.6, 1.35, 1.5, -20) + ell(7.3, 15.3, 1.45) + ell(16.7, 15.3, 1.45) + rell(9.6, 18.7, 1.1, 1, 20) + rell(14.4, 18.7, 1.1, 1, -20), C2),
    shine('M5.9 12C6.4 10.2 7.3 8.9 8.7 8.1', 0.8, 0.7),
  ])
}
