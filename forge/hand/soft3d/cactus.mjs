// forge/hand/soft3d/cactus.mjs — a green saguaro with two raised arms, pale ribs and a pink bloom, standing in a sand mound; replaces the red cactus.
const N = 'cactus'
const f = n => { const r = Math.round(n * 100) / 100; return Object.is(r, -0) ? 0 : r }
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': op }]
const F = (d, fill, op = 1, cls = 'wm-k') => ['path', { d, fill, ...(op < 1 ? { 'fill-opacity': op } : {}), class: cls }]
const S = (d, c, w, op = 1, cls = 'wm-k', cap = 'round') => ['path', { d, fill: 'none', stroke: c, 'stroke-width': f(w), ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': cap, 'stroke-linejoin': 'round', class: cls }]
const ell = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + rx)} ${f(y)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x - rx)} ${f(y)}Z`
const rr = (x, y, w, h, r) => `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${f(x + r)} ${f(y)}Z`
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
const C1 = v('c1', '#4FA857'), C2 = v('c2', '#A5DB95'), SAND = v('c3', '#EBC78F'), PINK = v('accent', '#FF6F91')
const LA = 'M11 16.6H6.6A3.4 3.4 0 0 1 3.2 13.2V9.7A1.75 1.75 0 0 1 6.7 9.7V12.4A0.7 0.7 0 0 0 7.4 13.1H11Z'
const RA = 'M13 14.8H17.4A3.4 3.4 0 0 0 20.8 11.4V7.7A1.75 1.75 0 0 0 17.3 7.7V10.6A0.7 0.7 0 0 1 16.6 11.3H13Z'
const TRUNK = rr(9.2, 3.4, 5.6, 17.6, 2.8)
export default function render() {
  return GR([
    ...ground(12, 22, 8.6),
    ...solid(LA, C1, 'wm-k', 1), ...solid(RA, C1, 'wm-k', 1), ...solid(TRUNK, C1),
    S('M11 7.4V18.6M13 7.4V18.6', C2, 0.5, 0.75), S('M4.9 10V12.8M19 8V11', C2, 0.5, 0.75),
    ...solid('M4 21.4C5.4 19.4 8.4 18.6 12 18.6C15.6 18.6 18.6 19.4 20 21.4C20.3 21.9 20 22.2 19.5 22.2H4.5C4 22.2 3.7 21.9 4 21.4Z', SAND, 'wm-a', 1, 0.2, 0.3),
    ...[[-1.5, 0], [1.5, 0], [0, -1.1]].flatMap(([x, y]) => solid(ell(12 + x, 3.3 + y, 1.25), PINK, 'wm-k', 0, 0.15, 0.2)), F(ell(12, 3.4, 0.7), SAND),
    shine('M10.2 8.6V6.4C10.2 5.8 10.4 5.4 10.7 5', 0.6, 0.55),
  ])
}
