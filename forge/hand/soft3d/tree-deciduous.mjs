// forge/hand/soft3d/tree-deciduous.mjs — a full round leafy tree: a billowing green crown with lit tufts on a sturdy brown trunk; replaces the orange cloud.
const N = 'tree-deciduous'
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
const C1 = v('c1', '#5DB548'), BARK = v('c2', '#8A5838'), C3 = v('c3', '#A5DC72')
const CROWN = ell(7.2, 11.2, 4.7) + ell(16.8, 11.2, 4.7) + ell(12, 6.9, 5.2) + ell(12, 12, 4.6)
export default function render() {
  return GR([
    ...ground(12, 21.9, 6.6),
    ...solid('M10.4 13H13.6C13.5 16 13.8 18.6 15.2 21C15.4 21.5 15.1 21.9 14.6 21.9H9.4C8.9 21.9 8.6 21.5 8.8 21C10.2 18.6 10.5 16 10.4 13Z', BARK, 'wm-a', 1),
    F('M10.4 13H13.6C13.5 14.8 13.6 16.4 14 18C12.6 17.8 11.2 17.2 10.3 16.4C10.4 15.4 10.4 14.4 10.4 13Z', SH, 0.25, 'wm-a'),
    ...solid(CROWN, C1),
    S('M10.2 14.6C11.6 15.4 13.4 15.3 14.8 14.2M15.4 9.6C16.4 9.2 17.6 9.4 18.6 10.2M4.8 12.4C5.4 13.6 6.6 14.2 8 14', SH, 0.6, 0.2),
    S('M9.6 10.6C10.6 9.7 12.2 9.6 13.4 10.4M14.9 5.6C15.4 6.2 15.6 7 15.6 7.8', C3, 0.75, 0.9),
    shine('M8.4 5.9C9 4.4 10.4 3.4 12 3.2', 0.85, 0.75), shine('M3.9 10.4C4.2 9.4 4.8 8.7 5.6 8.4', 0.7, 0.6),
  ])
}
