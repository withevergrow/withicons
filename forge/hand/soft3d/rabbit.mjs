// forge/hand/soft3d/rabbit.mjs — a white rabbit head with tall pink-lined ears, dark eyes, a pink nose, rosy cheeks and two front teeth.
const N = 'rabbit'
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
const rim = (d, op = 0.2, cls = 'wm-k') => S(d, INK, 0.35, op, cls)
// a friendly eye: a dark oval with one catch light
const eye = (x, y, r = 0.95, cls = 'wm-k') => [F(ell(x, y, r, r * 1.15), INK, 1, cls), F(ell(x + r * 0.28, y - r * 0.38, r * 0.34), SN, 1, cls)]
const C1 = v('c1', '#F3EFEA'), PINK = v('c2', '#F7A3B5'), WHITE = v('edge', '#FFFFFF')
const EAR = 'M10.9 11C7.6 9.6 5.1 4.2 6.5 2C7.9 0.1 11.6 3.6 11.9 10.4Z', LINE = 'M10.4 9C8.6 7.6 6.9 4.6 7.4 3.2C8 2 10.2 4.8 10.8 8.8Z'
const HEAD = 'M12 8.6C15.2 8.6 17.4 10.2 18.2 12.6C19.6 13.8 19.9 15.4 19.3 17.2C18.4 19.8 15.6 21 12 21C8.4 21 5.6 19.8 4.7 17.2C4.1 15.4 4.4 13.8 5.8 12.6C6.6 10.2 8.8 8.6 12 8.6Z'
export default function render() {
  return GR([
    ...ground(12, 21.8, 7),
    ...[EAR, mir(EAR)].flatMap(d => [...solid(d, C1), rim(d, 0.28)]), F(LINE + mir(LINE), PINK), F(LINE + mir(LINE), u(1), 0.6),
    ...solid(HEAD, C1), rim(HEAD, 0.28),
    F(ell(6.7, 16.4, 1.35, 0.95) + ell(17.3, 16.4, 1.35, 0.95), PINK, 0.6),
    ...eye(8.9, 13.6, 1.1), ...eye(15.1, 13.6, 1.1),
    F(rr(11, 18, 2, 1.7, 0.4), WHITE), rim(rr(11, 18, 2, 1.7, 0.4), 0.35), S('M12 18.2V19.5', INK, 0.25, 0.4),
    S('M12 16.6V17.4C11.6 18.5 10.3 18.6 9.6 17.8M12 17.4C12.4 18.5 13.7 18.6 14.4 17.8', INK, 0.45, 0.8),
    F('M11 15.3H13C13.5 15.3 13.7 15.8 13.4 16.1L12.4 17C12.2 17.2 11.8 17.2 11.6 17L10.6 16.1C10.3 15.8 10.5 15.3 11 15.3Z', PINK), F('M11 15.3H13C13.5 15.3 13.7 15.8 13.4 16.1L12.4 17C12.2 17.2 11.8 17.2 11.6 17L10.6 16.1C10.3 15.8 10.5 15.3 11 15.3Z', C1, 0.01),
  ])
}
