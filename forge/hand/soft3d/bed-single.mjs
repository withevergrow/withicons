// forge/hand/soft3d/bed-single.mjs — a single bed in side view: an arched oak headboard, one plump pillow, a thick mattress under a blue blanket with its top folded back, a wooden base on two legs (the generated drawing read as a cabinet).
const N = 'bed-single'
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
// Roles (forge/palettes/bed-single.json): frame c1, pillow and linen c2, blanket c3, base and legs c4. Pillow wm-a (it rises).
const C = { c1: v('c1', '#C9995A'), c2: v('c2', '#F4F1EA'), c3: v('c3', '#4C86E8'), c4: v('c4', '#8A6A44') }

export default function render() {
  const n = [DEFS()]
  ground(n, 12.2, 21.4, 10.4, 1.2)
  // legs
  solid(n, rr(5, 17.2, 7, 21.2, 0.8), C.c4)
  solid(n, rr(18.8, 17.2, 20.8, 21.2, 0.8), C.c4)
  // arched headboard
  const hb = 'M2.2 20.4V6.2C2.2 4.1 3.3 3 4.4 3C5.5 3 6.6 4.1 6.6 6.2V20.4Q6.6 21.2 5.8 21.2H3Q2.2 21.2 2.2 20.4Z'
  solid(n, hb, C.c1)
  n.push(S('M3.4 6.2V19.4', SN, 0.6, 0.55, 'wm-shine'))
  // base rail
  solid(n, rr(5.8, 14.6, 21.8, 18.4, 1.2), C.c4)
  n.push(S('M7 15.5H20.6', SN, 0.5, 0.4, 'wm-shine'))
  // mattress
  solid(n, rr(6.2, 10.4, 21.6, 15.4, 1.8), C.c2)
  n.push(S('M7.2 14.1H11', SH, 0.5, 0.25))
  // blanket: drapes over the foot end, top turned back near the pillow
  const bl = 'M11 10.2H19.8Q21.9 10.2 21.9 12.3V16.2Q21.9 17.2 20.9 17.2H12Q11 17.2 11 16.2Z'
  solid(n, bl, C.c3)
  n.push(S('M12.8 15.9H20.4', SH, 0.5, 0.22))
  n.push(S('M18 11.4Q20.4 11.4 20.6 13.4', SN, 0.5, 0.5, 'wm-shine'))
  // the fold: the blanket's top corner turned back, showing its light underside
  n.push(P('M11 13.6L14.8 10.2H12.2Q11 10.2 11 11.4Z', { fill: SH, 'fill-opacity': 0.25 }))
  solid(n, 'M11.4 10.2H15.4L11.4 13.9Z', C.c2)
  // pillow
  const pil = 'M7.4 7.2C8.8 6.8 10.6 6.8 12 7.3C12.9 7.6 13.1 8.7 12.9 9.6C12.7 10.5 12.4 11.2 11.6 11.3C10.2 11.5 8.6 11.5 7.4 11.2C6.6 11 6.4 10.1 6.5 9.1C6.6 8.1 6.8 7.4 7.4 7.2Z'
  n.push(P('M7.7 7.7C9.1 7.3 10.9 7.3 12.3 7.8C13.2 8.1 13.4 9.2 13.2 10.1C13 11 12.7 11.7 11.9 11.8C10.5 12 8.9 12 7.7 11.7Z', { fill: SH, 'fill-opacity': 0.22 }, 'wm-k'))
  solid(n, pil, C.c2, 'wm-a', 1)
  n.push(S('M8 8.1Q9.6 7.6 11.2 7.9', SN, 0.6, 0.85, 'wm-shine'))
  return n
}
