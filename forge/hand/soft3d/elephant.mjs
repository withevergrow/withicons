// forge/hand/soft3d/elephant.mjs — a grey elephant in profile: a rounded body on sturdy legs, a big pink-lined ear, a curling trunk, a tusk and a kind eye.
const N = 'elephant'
const f = n => { const r = Math.round(n * 100) / 100; return Object.is(r, -0) ? 0 : r }
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const INK = v('ink', '#1E2028')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': op }]
const F = (d, fill, op = 1, cls = 'wm-k') => ['path', { d, fill, ...(op < 1 ? { 'fill-opacity': op } : {}), class: cls }]
const S = (d, c, w, op = 1, cls = 'wm-k', cap = 'round') => ['path', { d, fill: 'none', stroke: c, 'stroke-width': f(w), ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': cap, 'stroke-linejoin': 'round', class: cls }]
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
// map every point of an M/L/C path; tf() turns by deg, scales, then moves
const each = (d, g) => d.replace(/([MLC])([^MLCZ]*)/g, (m, c, s) => { const a = s.trim().split(/[\s,]+/).map(Number), o = []
  for (let i = 0; i < a.length; i += 2) o.push(...g(a[i], a[i + 1]).map(f))
  return c + o.join(' ') })
const tf = (d, deg, x = 0, y = 0, s = 1) => { const t = deg * Math.PI / 180, c = Math.cos(t) * s, k = Math.sin(t) * s; return each(d, (a, b) => [x + a * c - b * k, y + a * k + b * c]) }
// scale about a point
const sc = (d, s, cx, cy) => each(d, (a, b) => [cx + (a - cx) * s, cy + (b - cy) * s])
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
const C1 = v('c1', '#A3ADBA'), PINK = v('c2', '#F0B8C0'), IV = v('c3', '#FFF8E8')
const BODY = 'M2.4 12.4C2.4 8.4 5.6 5.8 9.8 5.8C13.8 5.8 16.4 8.4 16.4 12.2V19.9C16.4 20.6 16 21 15.3 21H12.3C11.6 21 11.2 20.6 11.2 19.9V17.4C9.8 17.8 8.2 17.8 6.8 17.4V19.9C6.8 20.6 6.4 21 5.7 21H3.5C2.8 21 2.4 20.6 2.4 19.9Z'
const HEAD = 'M11.9 9.4C11.9 5.8 14.2 3.6 17 3.6C20.4 3.6 22 6.6 22.1 10.2C22.2 12.6 21.8 14.2 21.7 16C21.7 17 22 17.5 22.6 17.8C23.3 18.2 23 19.3 22.2 19.3C20 19.5 18.8 18 18.9 15.8C18.9 14.6 18.6 14.1 17.6 14.1C14.2 14.1 11.9 12.6 11.9 9.4Z'
const EAR = 'M14.6 5.6C11.8 3.8 8 5 7.6 8.8C7.2 12.6 9.6 15.8 12.2 15.6C14.6 15.4 15.4 12.8 15.5 10.4C15.6 8.6 15.6 6.4 14.6 5.6Z'
export default function render() {
  return GR([
    ...ground(11.6, 21.8, 9.4),
    ...tube('M2.9 10.8C1.6 11.6 1.3 13 1.6 14.6', C1, 0.9),
    F(rr(6, 15, 3, 5.4, 0.9) + rr(14.4, 15, 3.2, 5.4, 0.9), C1), F(rr(6, 15, 3, 5.4, 0.9) + rr(14.4, 15, 3.2, 5.4, 0.9), SH, 0.38),
    ...solid(BODY, C1),
    F(ell(3.6, 20.4, 0.55, 0.4) + ell(5, 20.4, 0.55, 0.4) + ell(12.7, 20.4, 0.6, 0.4) + ell(14.3, 20.4, 0.6, 0.4), IV, 0.95),
    ...solid(HEAD, C1),
    S('M20.2 13.2H21.6M20 15H21.4', SH, 0.4, 0.28),
    ...solid('M16.8 12.8C16.9 14.8 18.2 16 20.1 15.8C19.3 15.1 18.9 14 18.9 12.6Z', IV, 'wm-k', 1, 0.15, 0.2),
    ...solid(EAR, C1, 'wm-k', 0, 0.35, 0.5, 0.34), F(sc(EAR, 0.7, 12.2, 10), PINK), F(sc(EAR, 0.7, 12.2, 10), u(1)),
    ...eye(18, 8.6, 0.9),
    shine('M4 11.4C4.4 9.4 5.6 8 7.4 7.4', 0.75, 0.6), shine('M16.4 5.2C17.2 4.8 18.2 4.9 19 5.5', 0.6, 0.6),
  ])
}
