// forge/hand/soft3d/cat.mjs — a friendly ginger cat head: upright ears with pink linings, tabby stripes, a cream muzzle, dark eyes, a pink nose and whiskers.
const N = 'cat'
const f = n => { const r = Math.round(n * 100) / 100; return Object.is(r, -0) ? 0 : r }
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const INK = v('ink', '#1E2028')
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
const shine = (d, w = 0.6, op = 0.65) => S(d, SN, w, op, 'wm-shine')
// a friendly eye: a dark oval with one catch light
const eye = (x, y, r = 0.95, cls = 'wm-k') => [F(ell(x, y, r, r * 1.15), INK, 1, cls), F(ell(x + r * 0.28, y - r * 0.38, r * 0.34), SN, 1, cls)]
const C1 = v('c1', '#F0954A'), C2 = v('c2', '#C9632A'), C3 = v('c3', '#FFF0DC'), PINK = v('c4', '#F58FA4')
const HEAD = 'M12 20.8C6.6 20.8 2.9 18 2.9 13.4C2.9 11.6 3.3 10.1 3.9 8.8L3.6 4C3.6 2.9 4.6 2.4 5.5 3L9.4 5.9C10.2 5.7 11.1 5.6 12 5.6C12.9 5.6 13.8 5.7 14.6 5.9L18.5 3C19.4 2.4 20.4 2.9 20.4 4L20.1 8.8C20.7 10.1 21.1 11.6 21.1 13.4C21.1 18 17.4 20.8 12 20.8Z'
const INNER = 'M5 5C5 4.7 5.2 4.6 5.5 4.8L8 6.7C6.8 7.2 5.9 7.9 5.2 8.8Z'
export default function render() {
  return GR([
    ...ground(12, 21.7, 7.8),
    ...solid(HEAD, C1),
    F(INNER + mir(INNER), PINK), F(INNER + mir(INNER), SH, 0.1),
    S('M12 6.6V9.4M9.6 7.2L10.1 9M14.4 7.2L13.9 9', C2, 0.95), S('M3.7 11.8L5.7 12.4M20.3 11.8L18.3 12.4', C2, 0.85),
    F(ell(10.1, 16.7, 2.6, 2.1) + ell(13.9, 16.7, 2.6, 2.1) + ell(12, 18, 2.4, 1.7), C3),
    S('M6.9 16.2L1.9 15.3M7 17.3L2.4 18.2M17.1 16.2L22.1 15.3M17 17.3L21.6 18.2', INK, 0.32, 0.5),
    S('M12 15.6V16.4C11.6 17.6 10.2 17.7 9.5 16.8M12 16.4C12.4 17.6 13.8 17.7 14.5 16.8', INK, 0.45, 0.85),
    ...eye(8.1, 12.6, 1.15, 'wm-a'), ...eye(15.9, 12.6, 1.15, 'wm-a'),
    F('M10.9 14.2H13.1C13.6 14.2 13.8 14.7 13.5 15L12.4 16C12.2 16.2 11.8 16.2 11.6 16L10.5 15C10.2 14.7 10.4 14.2 10.9 14.2Z', PINK, 1, 'wm-a'),
    shine('M4.6 11.6C5.2 9.8 6.4 8.5 8 7.8', 0.7, 0.6),
  ])
}
