// forge/hand/soft3d/trumpet.mjs — a gold brass trumpet in side view: a mouthpiece on the left, the lead pipe running into a wide flared bell on the right, a coiled loop of tubing underneath, and three valve casings with pearl finger buttons (the generated tube was flat teal with no bell).
const N = 'trumpet'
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
// Roles (forge/palettes/trumpet.json): brass c1, lit brass c2, dark brass c3, buttons c4. Buttons wm-a (they are played).
const C = { c1: v('c1', '#E3B23C'), c2: v('c2', '#F7E29C'), c3: v('c3', '#A6761D'), c4: v('c4', '#FFF5D1') }
// a brass tube: dark underside, body, lit upper edge
const tube = (n, d, w, cls = 'wm-k') => n.push(S(d, C.c3, w + 0.6, 0.9, cls), S(d, C.c1, w, 1, cls), S(d, C.c2, w * 0.3, 0.9, 'wm-shine'))

export default function render() {
  const n = [DEFS()]
  ground(n, 12, 20, 10, 1)
  // the coiled loop underneath
  tube(n, 'M7.6 10.6C4.8 10.6 4.2 16 7.4 16H15.2C17.8 16 17.8 12.8 15.2 12.8H14.4', 1.5)
  // lead pipe
  tube(n, 'M3.2 10H15.8', 1.6)
  // mouthpiece
  solid(n, 'M1.4 8.8Q2.2 8.8 2.4 9.4H4V10.6H2.4Q2.2 11.2 1.4 11.2Z', C.c3)
  // the bell
  const bell = 'M14.8 9C18 8.9 20.2 6.2 21.2 4.2Q22.8 4.2 22.8 10Q22.8 15.8 21.2 15.8C20.2 13.8 18 11.1 14.8 11Z'
  solid(n, bell, C.c1, 'wm-k', 0)
  n.push(S('M15.6 9.2C18.2 8.9 20.1 6.9 21 5.2', SN, 0.6, 0.7, 'wm-shine'))
  solid(n, ell(21.9, 10, 1, 5.7), C.c3, 'wm-k', 1)
  n.push(P(ell(22.05, 10, 0.6, 4.7), { fill: SH, 'fill-opacity': 0.35 }))
  // valve casings and buttons
  for (const x of [8.5, 10.9, 13.3]) {
    solid(n, rr(x - 0.9, 7.2, x + 0.9, 14.6, 0.7), C.c1)
    n.push(S(`M${f(x - 0.35)} 8V13.6`, SN, 0.4, 0.7, 'wm-shine'))
    n.push(P(rr(x - 0.9, 13.8, x + 0.9, 14.8, 0.4), { fill: C.c3 }))
    n.push(S(`M${x} 5.6V7.2`, C.c3, 0.6, 1, 'wm-a'))
    solid(n, rr(x - 1.05, 4.2, x + 1.05, 5.8, 0.7), C.c4, 'wm-a', 1)
  }
  return n
}
