// forge/hand/soft3d/bug-off.mjs — the whole green beetle of bug with a small glossy red off button on its lower right corner.
const N = 'bug-off'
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
// the "off" badge: a glossy red button with a white bar in front of the whole object (as on camera-off)
const badge = (cx, cy, r = 3.3) => { const RED = v('accent', '#E8392E'), bar = `M${f(cx - r * 0.5)} ${f(cy + r * 0.5)}L${f(cx + r * 0.5)} ${f(cy - r * 0.5)}`
  return [F(ell(cx + 0.45, cy + 0.85, r + 0.3), SH, 0.14, 'wm-s'), F(ell(cx + 0.25, cy + 0.5, r + 0.1), SH, 0.16, 'wm-s'), F(ell(cx, cy, r + 0.55), SN, 0.92, 'wm-s'),
    ...solid(ell(cx, cy, r), RED, 'wm-s', 0, 0.35, 0.65, 0.3), S(bar, SH, 1.35, 0.25, 'wm-s'), S(mv(bar, -0.05, -0.27), SN, 1.3, 1, 'wm-s'),
    shine(`M${f(cx - r * 0.62)} ${f(cy - r * 0.2)}A${f(r * 0.68)} ${f(r * 0.68)} 0 0 1 ${f(cx - r * 0.15)} ${f(cy - r * 0.66)}`, 0.45, 0.55)] }
const C1 = v('c1', '#62B441'), C2 = v('c2', '#3B7D2C'), LEG = v('c4', '#4F5666')
const LEGS = ['M7.6 11.4L4.6 10.2L3.2 7.6', 'M6.6 14.8L2.6 15.2', 'M7.6 18L4.9 19.2L4 21.4']
const WING = 'M11.8 9.6C8.4 9.4 6.3 11.2 6.2 14.6C6.1 18.4 8.4 21.2 11.4 21.4C11.7 21.4 11.8 21.2 11.8 21Z'
export default function render() {
  return GR([
    ...ground(12, 22.3, 7.4),
    ...LEGS.flatMap(d => [d, mir(d)]).flatMap(d => tube(d, LEG, 1.25)),
    ...tube('M10.8 4.6C10.4 3.2 9.4 2.3 8 2.1', LEG, 0.8, 'wm-a'), ...tube('M13.2 4.6C13.6 3.2 14.6 2.3 16 2.1', LEG, 0.8, 'wm-a'),
    F(ell(7.9, 2.1, 0.75) + ell(16.1, 2.1, 0.75), LEG, 1, 'wm-a'),
    ...solid(ell(12, 5.9, 2.7, 2.2), LEG), F(ell(10.6, 5.2, 0.55) + ell(13.4, 5.2, 0.55), SN),
    ...solid(ell(12, 14.9, 5.9, 6.5), C2),
    ...solid(WING, C1, 'wm-k', 0, 0.2, 0.3), ...solid(mir(WING), C1, 'wm-k', 0, 0.2, 0.3),
    ...solid('M7.2 10.4C6.6 8 8.8 6.4 12 6.4C15.2 6.4 17.4 8 16.8 10.4C16.7 10.9 16.3 11.1 15.8 11C13.4 10.4 10.6 10.4 8.2 11C7.7 11.1 7.3 10.9 7.2 10.4Z', C2, 'wm-k', 0, 0.2, 0.35),
    shine('M7.7 15C7.8 13.6 8.4 12.6 9.4 12', 0.75, 0.7), shine('M8.8 8.7C9.5 8 10.4 7.7 11.4 7.6', 0.6, 0.55),
    ...badge(18, 17.8),
  ])
}
