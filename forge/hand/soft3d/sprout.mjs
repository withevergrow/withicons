// forge/hand/soft3d/sprout.mjs — a seedling: two plump green leaves with pale midribs on a short stem, rising from a mound of brown soil.
const N = 'sprout'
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
// a rounded tube along a centre line: shaded underside, body, lit upper edge
const tube = (d, c, w, cls = 'wm-k', sh = 0.32) => [S(mv(d, w * 0.14, w * 0.2), c, w, 1, cls), S(mv(d, w * 0.14, w * 0.2), SH, w, sh, cls), S(d, c, w, 1, cls), S(mv(d, -w * 0.12, -w * 0.17), SN, w * 0.3, 0.42, cls)]
const shine = (d, w = 0.6, op = 0.65) => S(d, SN, w, op, 'wm-shine')
const C1 = v('c1', '#5DBB4E'), C2 = v('c2', '#3B8C3A'), SOIL = v('c3', '#8A5838'), RIB = v('c4', '#CDEFB0')
const LEAF = 'M12 13.8C6.4 14.4 2.5 11.2 1.8 5.4C1.7 4.6 2.2 4.1 3 4.1C8.6 4.4 12 8 12 13.8Z'
export default function render() {
  return GR([
    ...ground(12, 21.9, 8.4),
    ...tube('M12 13C12.3 15.4 12.2 17.4 11.8 19.6', C2, 1.7),
    ...solid(LEAF, C1), ...solid(mir(LEAF), C1),
    F('M12 13.8C6.4 14.4 2.5 11.2 1.8 5.4C1.75 5 1.85 4.7 2.05 4.45C5.2 7.4 8.4 10.4 12 13.8Z', C2, 0.35), F('M12 13.8C17.6 14.4 21.5 11.2 22.2 5.4C22.25 5 22.15 4.7 21.95 4.45C18.8 7.4 15.6 10.4 12 13.8Z', C2, 0.35),
    S('M11.4 13.2C8.8 10.8 6.6 8.6 4.6 6.7M12.6 13.2C15.2 10.8 17.4 8.6 19.4 6.7', RIB, 0.7, 0.95),
    shine('M5 5.4C6.8 5.9 8.3 6.8 9.4 8.1', 0.7, 0.65),
    ...solid('M3.9 20.6C5.2 18.4 8.2 17.4 12 17.4C15.8 17.4 18.8 18.4 20.1 20.6C20.5 21.4 20.1 21.9 19.3 21.9H4.7C3.9 21.9 3.5 21.4 3.9 20.6Z', SOIL, 'wm-a', 0, 0.2, 0.3),
    F(ell(8.6, 20.2, 0.55, 0.4) + ell(14.8, 19.6, 0.6, 0.4) + ell(12, 20.8, 0.45, 0.32), SH, 0.28, 'wm-a'),
  ])
}
