// forge/hand/soft3d/lamp-ceiling.mjs — a pendant ceiling lamp: a round canopy on the ceiling line, a cord, a glossy dome shade with a metal cap, a warm bulb under its rim and one soft pool of glow (the generated one had no mount or cord and a messy bulb cluster).
const N = 'lamp-ceiling'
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
// Roles (forge/palettes/lamp-ceiling.json): shade c1, glow and bulb c2, canopy, cap and cord c3, shade lining c4. Glow wm-a (it flickers).
const C = { c1: v('c1', '#25A99B'), c2: v('c2', '#FFD36B'), c3: v('c3', '#8F99A8'), c4: v('c4', '#F3E7D3') }

export default function render() {
  const g2 = ['radialGradient', { id: id(2), cx: 0.5, cy: 0.2, r: 0.75 }, [stop(0, C.c2, 0.95), stop(0.5, C.c2, 0.45), stop(1, C.c2, 0)]]
  const n = [DEFS()]
  n[0][2].push(g2)
  // the glow under the shade
  n.push(P('M4.2 15.4H19.8L22.6 22.4H1.4Z', { fill: url(2) }, 'wm-a'))
  // canopy on the ceiling
  solid(n, 'M8.6 3.6Q8.6 1.6 12 1.6Q15.4 1.6 15.4 3.6Z', C.c3)
  n.push(S('M7 1.4H17', C.c3, 0.6, 0.6))
  // cord
  n.push(S('M12 3.6V8', C.c3, 0.7), S('M12 3.6V8', SH, 0.7, 0.2))
  // cap
  solid(n, rr(10.4, 7.4, 13.6, 9.6, 0.8), C.c3)
  // bulb peeking under the rim
  solid(n, ell(12, 15.6, 2.3, 2.1), C.c2, 'wm-a', 1)
  // the dome shade
  const dome = 'M3.6 15.4C3.6 11.2 7.2 8.8 12 8.8C16.8 8.8 20.4 11.2 20.4 15.4Z'
  solid(n, dome, C.c1, 'wm-k', 1)
  n.push(S('M6 12.6C7 11 8.6 10.2 10.4 9.9', SN, 0.7, 0.75, 'wm-shine'))
  // the rim, with the lit lining showing beneath
  solid(n, 'M3.2 15.2H20.8Q21.2 15.2 21.2 15.6Q21.2 16.4 20.4 16.4H3.6Q2.8 16.4 2.8 15.6Q2.8 15.2 3.2 15.2Z', C.c4)
  return n
}
