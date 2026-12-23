// forge/hand/soft3d/bird.mjs — a small bluebird facing right: a round blue body, a cream breast, a darker folded wing, an orange beak and feet.
const N = 'bird'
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
const C1 = v('c1', '#4FA8EE'), C2 = v('c2', '#FF9A2E'), C3 = v('c3', '#FFF1DC'), C4 = v('c4', '#2B78C9')
const BODY = 'M19.3 8.2C19.3 14.2 15.8 18.6 10.6 18.6C7.4 18.6 5.2 17 4.2 14.6L1.9 9C1.5 8 2.3 7.2 3.3 7.6L7.4 10.2C8.8 9.4 10 8.9 11.3 8.5C11.4 5.5 13.1 3.4 15.4 3.4C17.8 3.4 19.3 5.4 19.3 8.2Z'
const WING = 'M4.6 12.4C7.6 10.4 11 9.9 14.2 10.8C14.6 14 12 16.4 8.8 16C6.6 15.7 5.2 14.4 4.6 12.4Z'
export default function render() {
  return GR([
    ...ground(11.4, 22.2, 6.6),
    ...['M9.6 18V21.2', 'M12.9 17.6V21.2'].flatMap(d => tube(d, C2, 1)), ...['M8.6 21.6H11.3', 'M11.9 21.6H14.6'].flatMap(d => tube(d, C2, 0.95)),
    ...solid('M18.6 5.9L21.9 7.4C22.4 7.7 22.4 8.2 21.9 8.4L18.6 9.4Z', C2, 'wm-k', 1, 0.2, 0.3),
    ...solid(BODY, C1),
    F('M19.1 9.8C18.4 14.8 15.2 18.2 10.6 18.2C9.4 18.2 8.3 18 7.4 17.5C12 17 15 13.8 15.6 9.8C16.4 8.8 18.4 8.8 19.1 9.8Z', C3), F('M19.1 9.8C18.4 14.8 15.2 18.2 10.6 18.2C9.4 18.2 8.3 18 7.4 17.5C12 17 15 13.8 15.6 9.8C16.4 8.8 18.4 8.8 19.1 9.8Z', u(1), 0.6),
    ...solid(WING, C4, 'wm-k', 0, 0.25, 0.4),
    S('M7.2 13.6C8.8 14 10.4 13.8 11.8 13', SN, 0.5, 0.4),
    ...eye(16.4, 7, 0.95),
    shine('M12.8 7C13 5.8 13.7 5 14.8 4.8', 0.7, 0.7),
  ])
}
