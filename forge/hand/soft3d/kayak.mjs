// forge/hand/soft3d/kayak.mjs — a sea kayak seen from above at a slant: a long pointed hull with a raised deck ridge, a dark cockpit inside a lit coaming ring, and a black double paddle with blue blades laid across it, casting a shadow on the deck (the generated paddle merged into the hull and the cockpit was missing).
const N = 'kayak'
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
// Roles (forge/palettes/kayak.json): hull c1, cockpit and paddle shaft c2, deck lines c3, blades c4. Paddle wm-a (it strokes).
const C = { c1: v('c1', '#F37736'), c2: v('c2', '#2A2E36'), c3: v('c3', '#FFD3B6'), c4: v('c4', '#2FA3C4'), tint: v('tint', '#A9D8F2') }

// a paddle blade: a rounded spoon from the shaft end (x, y) outward along the shaft direction (s = +1 down-right, -1 up-left)
const blade = (x, y, s) => {
  const ux = 0.78 * s, uy = 0.63 * s, px = -0.63, py = 0.78, L = 4.2, W = 1.35
  const p = (a, b) => `${f(x + ux * a + px * b)} ${f(y + uy * a + py * b)}`
  return `M${p(0, 0.5)}C${p(L * 0.4, W)} ${p(L, W)} ${p(L, 0)}C${p(L, -W)} ${p(L * 0.4, -W)} ${p(0, -0.5)}Z`
}

export default function render() {
  const n = [DEFS()]
  // water ripple and shadow under the hull
  n.push(P(ell(12, 16.8, 10.8, 1.9), { fill: C.tint, 'fill-opacity': 0.45 }, 'wm-shadow'))
  ground(n, 12, 16.8, 9.8, 1.3)
  // the hull: side band, then the deck
  const side = 'M1 13.2C5 16.4 19 16.4 23 13.2C19.6 16.2 15.6 17.4 12 17.4C8.4 17.4 4.4 16.2 1 13.2Z'
  n.push(P(side, { fill: C.c1 }), P(side, { fill: SH, 'fill-opacity': 0.35 }), P(side, EDGE))
  const deck = 'M1 13.2C4.6 10.4 8.4 9.6 12 9.6C15.6 9.6 19.4 10.4 23 13.2C19 15.9 15.6 16.4 12 16.4C8.4 16.4 5 15.9 1 13.2Z'
  solid(n, deck, C.c1, 'wm-k', 1)
  // deck ridge and bungee lines
  n.push(S('M2.6 13.1C5 12.3 6.8 12.1 8.2 12.1M15.8 12.1C17.2 12.1 19 12.3 21.4 13.1', C.c3, 0.5, 0.9))
  n.push(S('M4.6 11.3C7 10.5 9.4 10.3 12 10.3C14.6 10.3 17 10.5 19.4 11.3', SN, 0.5, 0.55, 'wm-shine'))
  // cockpit: lit coaming ring round a dark well
  solid(n, ell(12, 12.9, 3.4, 1.9), C.c2, 'wm-k', 1)
  n.push(P(ell(12, 13.05, 2.55, 1.25), { fill: SH, 'fill-opacity': 0.55 }))
  n.push(S('M9 12.2C9.6 11.5 10.7 11.2 12 11.2C13.3 11.2 14.3 11.4 15 11.9', SN, 0.4, 0.5, 'wm-shine'))
  // the paddle: shadow on the deck, then shaft and two blades
  n.push(S('M5.4 7.8L18.8 18.6', SH, 1.1, 0.22, 'wm-a'))
  n.push(S('M4.6 6.4L19.4 18.4', C.c2, 1.1, 1, 'wm-a'), S('M4.6 6L19.4 18', SN, 0.35, 0.35, 'wm-shine'))
  solid(n, blade(4.6, 6.4, -1), C.c4, 'wm-a', 1)
  solid(n, blade(19.4, 18.4, 1), C.c4, 'wm-a', 1)
  return n
}
