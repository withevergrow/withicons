// forge/hand/soft3d/toaster.mjs — a rounded chrome toaster from the front: two dark slots on its top with two golden slices of toast popping up, a red lever on the side, a browning dial and stubby feet (the generated box read as a toolbox).
const N = 'toaster'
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
// Roles (forge/palettes/toaster.json): body c1, toast c2, slots, dial and feet c3, lit chrome c4, lever accent. Toast wm-a (it pops).
const C = { c1: v('c1', '#C9CED6'), c2: v('c2', '#D9903F'), c3: v('c3', '#2B2F36'), c4: v('c4', '#F2F4F7'), accent: v('accent', '#E5483F') }
// a slice of toast standing in a slot: rounded crown on top, straight sides
const toast = (x0, x1, top, bot) => { const w = x1 - x0, k = w * 0.12; return `M${f(x0)} ${f(bot)}V${f(top + 1.7)}C${f(x0 - k)} ${f(top + 0.5)} ${f(x0 + k)} ${f(top)} ${f(x0 + w / 2)} ${f(top)}C${f(x1 - k)} ${f(top)} ${f(x1 + k)} ${f(top + 0.5)} ${f(x1)} ${f(top + 1.7)}V${f(bot)}Z` }

export default function render() {
  const n = [DEFS()]
  ground(n, 12, 21.2, 10.2, 1.1)
  // feet
  for (const x of [5, 17]) n.push(P(rr(x, 18.8, x + 2, 21, 0.7), { fill: C.c3 }))
  // lever on the right side
  solid(n, rr(19.6, 12.2, 22.6, 13.8, 0.8), C.accent)
  // body
  const body = rr(2.4, 8.4, 20.6, 20, 3.4)
  solid(n, body, C.c1, 'wm-k', 0)
  // chrome reflections
  n.push(S('M4 11.6V16.8', C.c4, 1, 0.8, 'wm-shine'), S('M5.6 11V12.8', C.c4, 0.6, 0.6, 'wm-shine'))
  n.push(S('M19.4 11.8V16.6', SH, 0.6, 0.18))
  n.push(S('M4.6 9.6H18.4', SN, 0.5, 0.7, 'wm-shine'))
  // slots
  for (const x of [5.6, 12.2]) n.push(P(rr(x, 9.6, x + 5.2, 11.2, 0.7), { fill: C.c3 }))
  // toast popping up, the slot's front lip over its foot
  for (const x of [6.1, 12.7]) {
    const t = toast(x, x + 4.2, x < 10 ? 3.4 : 4.2, 10.6)
    n.push(P(t, { fill: C.c2 }, 'wm-a'), P(t, { fill: url(0) }, 'wm-a'), P(t, { fill: 'none', stroke: SH, 'stroke-opacity': 0.45, 'stroke-width': 0.55, 'stroke-linejoin': 'round' }, 'wm-a'))
    n.push(P(toast(x + 0.75, x + 3.45, (x < 10 ? 3.4 : 4.2) + 0.8, 10.6), { fill: SN, 'fill-opacity': 0.42 }, 'wm-a'))
  }
  for (const x of [5.6, 12.2]) n.push(P(rr(x - 0.2, 10.4, x + 5.4, 11.4, 0.5), { fill: C.c1 }), P(rr(x - 0.2, 10.4, x + 5.4, 11.4, 0.5), { fill: SH, 'fill-opacity': 0.12 }))
  // browning dial
  n.push(P(ell(16.4, 15.8, 1.75, 1.75), { fill: SH, 'fill-opacity': 0.25 }))
  solid(n, ell(16.2, 15.6, 1.6, 1.6), C.c3, 'wm-k', 1)
  n.push(S('M16.2 14.6V15.6', C.c4, 0.5, 0.9, 'wm-shine'))
  return n
}
