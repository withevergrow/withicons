// forge/hand/soft3d/vacuum.mjs — an upright vacuum cleaner in side view: a wide floor head with a big rear wheel, a leaning body with a clear dust canister, a long tube up to a grip (the generated pile read as a chair or a crane).
const N = 'vacuum'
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
// Roles (forge/palettes/vacuum.json): body c1, tube c2, canister c3, floor head and grip c4, bumper accent. Canister wm-a.
const C = { c1: v('c1', '#8A66DE'), c2: v('c2', '#BFC7D2'), c3: v('c3', '#E0D2FA'), c4: v('c4', '#3A404C'), accent: v('accent', '#F2B33D') }

export default function render() {
  const n = [DEFS()]
  ground(n, 11, 21.3, 10, 1.1)
  // tube and grip
  n.push(S('M16.9 9.2L19.4 3.4', C.c2, 1.7), S('M16.9 9.2L19.4 3.4', SH, 1.7, 0.18), S('M17.1 8.2L19 3.8', SN, 0.4, 0.7, 'wm-shine'))
  solid(n, cap(17.6, 2.7, 21.2, 3.9, 1.15), C.c4)
  n.push(S('M18 2.2L20.6 3', SN, 0.4, 0.5, 'wm-shine'))
  // body
  solid(n, cap(13.6, 15.6, 16.8, 8.8, 3), C.c1, 'wm-k', 1)
  // clear canister on the front of the body
  solid(n, cap(12.7, 14.4, 14.8, 9.9, 1.55), C.c3, 'wm-a', 1)
  n.push(S('M12.6 13.2L14 10.1', SN, 0.5, 0.85, 'wm-shine'))
  n.push(P(ell(12.2, 15, 0.9, 0.5), { fill: SH, 'fill-opacity': 0.2 }, 'wm-a'))
  // floor head
  const head = 'M3.6 16.8H14.8Q17 16.8 17 19V19.3Q17 20.8 15.5 20.8H3.4Q2 20.8 2 19.4V18.4Q2 16.8 3.6 16.8Z'
  solid(n, head, C.c4)
  n.push(S('M3.6 17.8H13.8', SN, 0.5, 0.45, 'wm-shine'))
  solid(n, rr(2, 18.9, 13, 20.8, 0.9), C.accent)
  // rear wheel and pivot
  n.push(P(ell(15.6, 19.1, 2.2, 2.2), { fill: SH, 'fill-opacity': 0.35 }))
  solid(n, ell(15.4, 18.9, 2.1, 2.1), C.c4)
  solid(n, ell(15.4, 18.9, 0.9, 0.9), C.c2)
  return n
}
