// forge/hand/soft3d/droplet-off.mjs — the whole glossy blue drop of droplet with the small red off button of bug-off on its lower right corner.
const N = 'droplet-off'
const f = n => { const r = Math.round(n * 100) / 100; return Object.is(r, -0) ? 0 : r }
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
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
const shine = (d, w = 0.6, op = 0.65) => S(d, SN, w, op, 'wm-shine')
// the "off" badge: a glossy red button with a white bar in front of the whole object (as on camera-off)
const badge = (cx, cy, r = 3.3) => { const RED = v('accent', '#E8392E'), bar = `M${f(cx - r * 0.5)} ${f(cy + r * 0.5)}L${f(cx + r * 0.5)} ${f(cy - r * 0.5)}`
  return [F(ell(cx + 0.45, cy + 0.85, r + 0.3), SH, 0.14, 'wm-s'), F(ell(cx + 0.25, cy + 0.5, r + 0.1), SH, 0.16, 'wm-s'), F(ell(cx, cy, r + 0.55), SN, 0.92, 'wm-s'),
    ...solid(ell(cx, cy, r), RED, 'wm-s', 0, 0.35, 0.65, 0.3), S(bar, SH, 1.35, 0.25, 'wm-s'), S(mv(bar, -0.05, -0.27), SN, 1.3, 1, 'wm-s'),
    shine(`M${f(cx - r * 0.62)} ${f(cy - r * 0.2)}A${f(r * 0.68)} ${f(r * 0.68)} 0 0 1 ${f(cx - r * 0.15)} ${f(cy - r * 0.66)}`, 0.45, 0.55)] }
const C1 = v('c1', '#3FA9F5'), C2 = v('c3', '#B9E4FF')
const DROP = 'M12.7 2.6C15 6 19.2 10 19.2 14.4A7.2 7.2 0 0 1 4.8 14.4C4.8 10 9 6 11.3 2.6C11.7 2.1 12.3 2.1 12.7 2.6Z'
export default function render() {
  return GR([
    ...ground(12.2, 21.9, 6.2),
    ...solid(DROP, C1),
    F('M17.6 13.4C17.8 17 15.4 19.8 12 20.2C9.6 20.4 7.6 19.4 6.6 17.8C11.6 19.2 15.6 17.6 17.6 13.4Z', C2, 0.55),
    shine('M7.3 13.6C7.6 11.2 9 9.2 10.4 7.2', 1.3, 0.85),
    F(ell(7.7, 16, 0.65), SN, 0.8, 'wm-shine'),
    ...badge(18, 17.8),
  ])
}
