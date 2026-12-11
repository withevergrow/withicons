// forge/hand/soft3d/iron.mjs — a steam iron in side view: a pointed metal soleplate, a rounded body with a temperature dial, a closed handle loop on top, and steam puffs rising from the nose (the generated block read as a car bumper).
const N = 'iron'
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
// Roles (forge/palettes/iron.json): body and handle c1, soleplate c2, steam c3, dial c4. Steam wm-a (it rises).
const C = { c1: v('c1', '#3D7DD8'), c2: v('c2', '#C9CDD3'), c3: v('c3', '#E6F0FF'), c4: v('c4', '#3A404C'), accent: v('accent', '#FF6A4D') }

export default function render() {
  const n = [DEFS()]
  ground(n, 12.4, 21, 10, 1)
  // handle loop
  solid(n, 'M9.4 11.4C10 7.6 11.2 4.6 14 4.6H19.2Q21.4 4.6 21.4 6.8V11.6H18.8V8.2Q18.8 7.2 17.8 7.2H14.4C13 7.2 12.3 8.6 11.9 11.4Z', C.c1)
  n.push(S('M11 9.6C11.4 7.4 12.3 5.6 14 5.5H18.8', SN, 0.5, 0.6, 'wm-shine'))
  // body
  const body = 'M2.2 17C3.6 12.8 7.6 10 13 10H19.8Q22 10 22 12.2V17Z'
  solid(n, body, C.c1, 'wm-k', 1)
  n.push(S('M5.4 13.4C7.2 11.9 9.6 11.1 12.6 11', SN, 0.6, 0.6, 'wm-shine'))
  // dial
  n.push(P(ell(16.6, 13.9, 1.85, 1.85), { fill: SH, 'fill-opacity': 0.3 }))
  solid(n, ell(16.4, 13.6, 1.7, 1.7), C.c4, 'wm-k', 1)
  n.push(S('M16.4 12.6V13.6', SN, 0.5, 0.9, 'wm-shine'))
  n.push(P(ell(19.8, 13.6, 0.5, 0.5), { fill: C.accent }, 'wm-s'))
  // soleplate
  solid(n, 'M1.8 16.6H22V18.2Q22 19.4 20.8 19.4H4.4Q2.4 19.4 1.8 16.6Z', C.c2)
  n.push(S('M3.4 17.4H21', SN, 0.4, 0.7, 'wm-shine'))
  // steam
  // steam: one soft cloud of overlapping puffs (rims first, so only the outline shows)
  const puffs = [[3.6, 8.4, 1.6], [5.6, 7.2, 1.7], [4.2, 5.8, 1.4], [6.4, 4.8, 1.1]]
  for (const [x, y, r] of puffs) n.push(P(ell(x, y, r, r), { fill: 'none', stroke: SH, 'stroke-opacity': 0.3, 'stroke-width': 1 }, 'wm-a'))
  for (const [x, y, r] of puffs) n.push(P(ell(x, y, r, r), { fill: C.c3 }, 'wm-a'))
  for (const [x, y, r] of puffs) n.push(P(ell(x, y, r, r), { fill: url(1) }, 'wm-a'))
  return n
}
