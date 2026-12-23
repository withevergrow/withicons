// forge/hand/soft3d/triangle.mjs — a glossy purple rounded triangle tile, lit from the upper left; the same bevel, thickness and shine as square.mjs.
// Replaces the faceted pyramid. Roles: tile c1.
const N = 'triangle'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#2E1A66'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, u = n => `url(#${id(n)})`
const stop = (o, c, op) => ['stop', op == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': op }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const S = (d, stroke, w, op, cls) => P(d, { fill: 'none', stroke, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', ...(op == null ? {} : { 'stroke-opacity': op }) }, cls)
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x - rx, y)}Z`
// move an absolute path; wall() stacks moved copies into the solid's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQSHVA])([^MLCQSHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.45, dy = 0.55, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
// a polygon with its corners rounded by r
const poly = (pts, r) => pts.map((c, i) => { const p = pts[(i + pts.length - 1) % pts.length], n = pts[(i + 1) % pts.length]
  const to = t => { const l = Math.hypot(t[0] - c[0], t[1] - c[1]), k = Math.min(r, l / 2) / l; return q(c[0] + (t[0] - c[0]) * k, c[1] + (t[1] - c[1]) * k) }
  return `${i ? 'L' : 'M'}${to(p)}Q${q(...c)} ${to(n)}` }).join('') + 'Z'
const ground = (cx, cy, rx, ry = 1.3) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].map(([k, o]) => P(ell(cx, cy, rx * k, ry * k), { fill: SH, 'fill-opacity': o }, 'wm-shadow'))
// a solid: thickness wall (colour + shade), the face, its light
const solid = (d, c, cls = 'wm-k', g = 0, dx, dy, sh = 0.28) => [P(wall(d, dx, dy), { fill: c }, cls), P(wall(d, dx, dy), { fill: SH, 'fill-opacity': sh }, cls), P(d, { fill: c }, cls), P(d, { fill: u(g) }, cls)]
const C1 = v('c1', '#8A63E8')
export default function render() {
  const TILE = poly([[12, 0.9], [22.7, 20.6], [1.3, 20.6]], 4.6)
  return [['defs', {}, [
    ['radialGradient', { id: id(0), cx: 0.36, cy: 0.34, r: 0.9 }, [stop(0, SN, 0.48), stop(0.4, SN, 0.08), stop(0.66, SH, 0), stop(1, SH, 0.3)]],
    ['linearGradient', { id: id(1), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.75), stop(0.45, SN, 0.1), stop(0.6, SH, 0.05), stop(1, SH, 0.3)]]]],
    ...ground(12.1, 21.8, 9.4, 1.1), ...solid(TILE, C1, 'wm-k', 0, 0.45, 0.95, 0.42), S(TILE, u(1), 0.45),
    S('M6.9 13.6L10.4 7.2', SN, 0.95, 0.75, 'wm-shine')]
}
