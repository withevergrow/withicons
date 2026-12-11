// forge/hand/soft3d/shoe.mjs — a sneaker in side view, toe to the right: a thick cushioned sole with a tread line, a padded upper with a dark collar opening, a toe cap, a stripe and a heel tab, and white laces crossing the instep (the generated wedge read as a slipper).
const N = 'shoe'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const id = n => `wg-soft3d-${N}-${n}`, url = n => `url(#${id(n)})`
const stop = (o, c, a) => ['stop', a == null ? { offset: o, 'stop-color': c } : { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const S = (d, c, w, o = 1, cls = 'wm-k', lc = 'round') => P(d, { fill: 'none', stroke: c, 'stroke-width': w, ...(o < 1 ? { 'stroke-opacity': o } : {}), 'stroke-linecap': lc, 'stroke-linejoin': 'round' }, cls)
const ell = (x, y, rx, ry) => `M${f(x - rx)} ${f(y)}a${f(rx)} ${f(ry)} 0 1 0 ${f(2 * rx)} 0a${f(rx)} ${f(ry)} 0 1 0 ${f(-2 * rx)} 0Z`
const rr = (x0, y0, x1, y1, r) => `M${f(x0 + r)} ${f(y0)}H${f(x1 - r)}a${f(r)} ${f(r)} 0 0 1 ${f(r)} ${f(r)}V${f(y1 - r)}a${f(r)} ${f(r)} 0 0 1 ${f(-r)} ${f(r)}H${f(x0 + r)}a${f(r)} ${f(r)} 0 0 1 ${f(-r)} ${f(-r)}V${f(y0 + r)}a${f(r)} ${f(r)} 0 0 1 ${f(r)} ${f(-r)}Z`
const EDGE = { fill: 'none', stroke: SH, 'stroke-opacity': 0.4, 'stroke-width': 0.5, 'stroke-linejoin': 'round' }
const DEFS = () => ['defs', {}, [
  ['linearGradient', { id: id(0), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.38), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
  ['radialGradient', { id: id(1), cx: 0.32, cy: 0.28, r: 0.9 }, [stop(0, SN, 0.5), stop(0.5, SN, 0), stop(1, SH, 0.24)]],
]]
// a lit piece: colour, the style's light gradient, a rim that holds it on white and on dark
const solid = (n, d, c, cls = 'wm-k', g = 0, edge = true) => { n.push(P(d, { fill: c }, cls), P(d, { fill: url(g) }, cls)); if (edge) n.push(P(d, EDGE, cls)) }
// three soft contact-shadow ellipses
const ground = (n, cx, cy, rx, ry) => [1, 0.78, 0.56].forEach((k, i) => n.push(P(ell(cx, cy, rx * k, ry * k), { fill: SH, 'fill-opacity': [0.06, 0.08, 0.12][i] }, 'wm-shadow')))
// a capsule from (x1,y1) to (x2,y2) with radius r
const cap = (x1, y1, x2, y2, r) => { const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), nx = -dy / L * r, ny = dx / L * r; return `M${f(x1 + nx)} ${f(y1 + ny)}L${f(x2 + nx)} ${f(y2 + ny)}A${r} ${r} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)}L${f(x1 - nx)} ${f(y1 - ny)}A${r} ${r} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)}Z` }
// Roles (forge/palettes/shoe.json): upper c1, stripe and heel tab c2, laces c3, sole and toe cap c4. Laces wm-a.
const C = { c1: v('c1', '#3D7EE0'), c2: v('c2', '#F2B33D'), c3: v('c3', '#FFFFFF'), c4: v('c4', '#EEF1F5') }

export default function render() {
  const n = [DEFS()]
  ground(n, 12, 20.9, 10.6, 1)
  // the upper
  const upper = 'M2.6 16.6V10Q2.6 8.2 4.4 8.3L8 8.8Q9 6.4 10.8 6.4Q12.2 6.5 12.6 7.6L16.6 10.8Q21.8 11.6 21.8 15.2V16.6Z'
  solid(n, upper, C.c1, 'wm-k', 1)
  // collar opening
  n.push(P('M3.6 8.7L8 9.2Q7.4 10.3 5.6 10.3Q4 10.3 3.6 8.7Z', { fill: SH, 'fill-opacity': 0.45 }))
  n.push(S('M3.5 10.6V15', SN, 0.6, 0.5, 'wm-shine'))
  // heel tab
  solid(n, 'M2.6 10.2Q2.6 8.4 4.2 8.4V13.6Q2.6 13.6 2.6 12.2Z', C.c2)
  // stripe along the side
  solid(n, 'M6.4 15.6L10.8 10.6L13 11.6L9.4 15.6Z', C.c2, 'wm-k', 0, false)
  // toe cap
  solid(n, 'M17.4 11Q21.8 11.6 21.8 15.2V16.6H17Q16.2 13.6 17.4 11Z', C.c4)
  // laces across the instep
  for (const [x, y] of [[12.3, 8.9], [13.6, 9.9], [14.9, 10.9]]) {
    const d = `M${f(x - 0.55)} ${f(y + 0.7)}L${f(x + 0.55)} ${f(y - 0.7)}`
    n.push(S(d, SH, 1.5, 0.3, 'wm-a'), S(d, C.c3, 0.9, 1, 'wm-a'))
  }
  // the sole
  solid(n, 'M1.8 16H22.2V18Q22.2 19.8 20.4 19.8H3.6Q1.8 19.8 1.8 18Z', C.c4)
  n.push(S('M2.8 18.1H21.2', SH, 0.5, 0.3), S('M2.8 16.9H21.2', SN, 0.5, 0.8, 'wm-shine'))
  return n
}
