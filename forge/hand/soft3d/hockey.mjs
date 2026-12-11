// forge/hand/soft3d/hockey.mjs — an ice hockey stick and puck: a long wooden shaft with black grip tape at the top, a wide angled blade wrapped in white tape at the bottom left, and a thick black puck sliding beside it (the generated stick had a tiny blade and read as a mop).
const N = 'hockey'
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
// Roles (forge/palettes/hockey.json): stick c1, puck and grip c2, blade tape c3, shaft edge c4. Puck wm-a (it slides away).
const C = { c1: v('c1', '#D9A866'), c2: v('c2', '#2A2E36'), c3: v('c3', '#F2F2F0'), c4: v('c4', '#8A5838') }

export default function render() {
  const n = [DEFS()]
  ground(n, 11.4, 21.3, 10, 1)
  // shaft
  const sh = cap(18.6, 2.6, 11, 15.6, 1.15)
  solid(n, sh, C.c1)
  n.push(S('M17.8 2.8L10.6 15.2', SN, 0.5, 0.6, 'wm-shine'))
  n.push(S('M19.2 3.6L11.9 16', C.c4, 0.4, 0.5))
  // grip tape at the top
  solid(n, cap(18.6, 2.6, 16.8, 5.7, 1.3), C.c2)
  n.push(S('M17.3 3.6L18.6 4.3M16.8 4.6L18.1 5.3', SN, 0.35, 0.35, 'wm-shine'))
  // the blade: wide, angled back along the ice
  const blade = 'M9.8 14.2L12.6 15.9Q13.2 16.3 12.9 17.1Q11.8 21 7.8 21H3.4Q1.6 21 1.6 19.2Q1.6 17.2 3.4 16.9L7 16.4Q8.8 16.1 9.8 14.2Z'
  solid(n, blade, C.c3)
  // tape seams across the blade, its wooden heel above
  n.push(S('M4.6 16.9L4.9 20.7M7 16.5L7.3 20.8M9.2 15.8L9.9 20.1', SH, 0.35, 0.2))
  solid(n, 'M9.8 14.2L12.6 15.9Q13.2 16.3 12.9 17.1L12.6 17.9L9.3 15.5Q9.6 14.9 9.8 14.2Z', C.c1)
  n.push(S('M2.8 18.2Q2.9 17.6 3.8 17.5L7.4 17', SN, 0.5, 0.7, 'wm-shine'))
  // the puck
  n.push(P(ell(18.6, 19.4, 3.2, 1.3), { fill: C.c2 }, 'wm-a'))
  solid(n, 'M15.4 17.6V19.4A3.2 1.3 0 0 0 21.8 19.4V17.6Z', C.c2, 'wm-a', 0, false)
  solid(n, ell(18.6, 17.6, 3.2, 1.3), C.c2, 'wm-a', 1, false)
  n.push(P('M15.4 17.6V19.4A3.2 1.3 0 0 0 21.8 19.4V17.6A3.2 1.3 0 0 0 15.4 17.6Z', EDGE, 'wm-a'))
  n.push(S('M16.4 17.1Q17.8 16.5 19.8 16.7', SN, 0.4, 0.55, 'wm-shine'))
  n.push(P(ell(18.6, 17.6, 3.05, 1.15), { fill: 'none', stroke: SN, 'stroke-opacity': 0.3, 'stroke-width': 0.35 }, 'wm-a'))
  return n
}
