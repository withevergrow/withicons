// forge/hand/soft3d/chart-treemap.mjs — a treemap as five raised soft tiles of different sizes and colours on a light tray, with even gaps between them so every boundary reads (the generated slab was one red block with stray lines).
const N = 'chart-treemap'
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
// Roles (forge/palettes/chart-treemap.json): tiles c1, c2, c3, c4 and accent; tray tint. The two small tiles wm-a (they pulse).
const C = { c1: v('c1', '#4C86E8'), c2: v('c2', '#F2B33D'), c3: v('c3', '#25A99B'), c4: v('c4', '#8A66DE'), accent: v('accent', '#E8584A'), tint: v('tint', '#EEF1F5') }
const T = [[3.4, 3.4, 12.4, 13.4, 'c1', 'wm-k'], [13.6, 3.4, 20.6, 10.6, 'c2', 'wm-k'], [3.4, 14.6, 12.4, 20.6, 'c3', 'wm-k'], [13.6, 11.8, 20.6, 15.8, 'c4', 'wm-a'], [13.6, 17, 20.6, 20.6, 'accent', 'wm-a']]

export default function render() {
  const n = [DEFS()]
  ground(n, 12, 22, 10.4, 1)
  // the tray
  n.push(P(rr(2, 2.6, 22, 22.2, 2.4), { fill: C.tint }), P(rr(2, 2.6, 22, 22.2, 2.4), { fill: SH, 'fill-opacity': 0.3 }))
  solid(n, rr(2, 2, 22, 21.8, 2.4), C.tint)
  n.push(P(rr(3, 3, 21, 21, 1.6), { fill: SH, 'fill-opacity': 0.12 }))
  // tiles: a dark foot, the lit face, a bevel highlight on the upper left
  for (const [x0, y0, x1, y1, r, cls] of T) {
    n.push(P(rr(x0, y0 + 0.5, x1, y1 + 0.5, 1), { fill: C[r] }, cls), P(rr(x0, y0 + 0.5, x1, y1 + 0.5, 1), { fill: SH, 'fill-opacity': 0.38 }, cls))
    solid(n, rr(x0, y0, x1, y1 - 0.1, 1), C[r], cls)
    n.push(S(`M${f(x0 + 0.5)} ${f(y1 - 1.2)}V${f(y0 + 1)}Q${f(x0 + 0.5)} ${f(y0 + 0.5)} ${f(x0 + 1)} ${f(y0 + 0.5)}H${f(x1 - 1.2)}`, SN, 0.45, 0.55, 'wm-shine'))
  }
  return n
}
