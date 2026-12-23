// forge/hand/soft3d/dog.mjs — a friendly golden dog head: brown floppy ears, a cream muzzle and blaze, dark eyes, a black nose and a pink tongue.
const N = 'dog'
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
const C1 = v('c1', '#E9AE5E'), C2 = v('c2', '#A8652F'), C3 = v('c3', '#FFF0D8'), NOSE = v('c4', '#2B211C'), PINK = v('accent', '#F2808C')
const HEAD = 'M12 3.4C16.2 3.4 18.4 6 18.4 9.8L18.6 14C18.6 18 15.8 20.8 12 20.8C8.2 20.8 5.4 18 5.4 14L5.6 9.8C5.6 6 7.8 3.4 12 3.4Z'
const EAR = 'M8.4 4.4C6 2.9 2.7 4 2 7.6C1.4 10.8 1.6 14.2 3 15.8C4.3 17.2 6.1 16.2 6.7 13.8C7.4 11 7.4 7.6 8.4 4.4Z'
export default function render() {
  return GR([
    ...ground(12, 21.7, 7.6),
    ...solid(HEAD, C1),
    F('M12 3.9C13 6.2 13.2 9.2 14.4 12.2H9.6C10.8 9.2 11 6.2 12 3.9Z', C3),
    F(ell(12, 15.7, 4.5, 3.7), C3), F(ell(12, 15.7, 4.5, 3.7), u(1), 0.5),
    ...solid(EAR, C2), ...solid(mir(EAR), C2),
    F('M10.8 16.6H13.2V18.2C13.2 19.8 10.8 19.8 10.8 18.2Z', PINK), S('M12 17V18.2', SH, 0.3, 0.35),
    S('M12 14.4V15.7C11.6 17 9.8 17.1 9 16M12 15.7C12.4 17 14.2 17.1 15 16', NOSE, 0.5),
    ...eye(8.9, 10.9, 1, 'wm-a'), ...eye(15.1, 10.9, 1, 'wm-a'),
    F('M10.2 13.3C10.2 12.4 11 12.2 12 12.2C13 12.2 13.8 12.4 13.8 13.3C13.8 14.3 12.8 15 12 15C11.2 15 10.2 14.3 10.2 13.3Z', NOSE, 1, 'wm-a'), F(ell(11.4, 12.9, 0.5, 0.28), SN, 0.7, 'wm-a'),
    shine('M3.4 9C3.5 7.4 4.2 6.2 5.4 5.8', 0.7, 0.6), shine('M8.6 6.6C9.1 5.6 9.7 5.1 10.4 4.8', 0.6, 0.6),
  ])
}
