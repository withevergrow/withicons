// forge/hand/soft3d/blinds.mjs — a window with venetian blinds half drawn: a head rail, seven evenly spaced lit slats, a bottom bar, sky glass below, and the pull cord hanging clear of the slats on the right (the generated stack had no frame and its cord crossed the slats).
const N = 'blinds'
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
// Roles (forge/palettes/blinds.json): slats c1, rail, frame and bottom bar c2, glass tint, cord c4, cord pull accent. Slats wm-a (they rise and fall).
const C = { c1: v('c1', '#EEF1F5'), c2: v('c2', '#8F99A8'), c4: v('c4', '#5A6270'), tint: v('tint', '#A9D8F2'), accent: v('accent', '#F2B33D') }

export default function render() {
  const n = [DEFS()]
  ground(n, 11.6, 21.6, 9.4, 1.1)
  // window frame and glass
  solid(n, rr(2.6, 4, 18.6, 21, 1.6), C.c2)
  n.push(P(rr(4.2, 5, 17, 19.4, 0.8), { fill: SH, 'fill-opacity': 0.3 }))
  solid(n, rr(4.4, 5.3, 16.8, 19.4, 0.7), C.tint, 'wm-k', 0, false)
  n.push(S('M6 18.2L8.4 15.8M8.6 18.2L11 15.8', SN, 0.6, 0.7, 'wm-shine'))
  // slats
  for (let i = 0; i < 6; i++) {
    const y = 6.1 + i * 1.6
    n.push(P(rr(3.6, y + 0.55, 17.6, y + 1.45, 0.45), { fill: SH, 'fill-opacity': 0.22 }, 'wm-a'))
    solid(n, rr(3.6, y, 17.6, y + 1.2, 0.5), C.c1, 'wm-a')
  }
  // bottom bar
  n.push(P(rr(3.2, 16.1, 18, 17.7, 0.7), { fill: SH, 'fill-opacity': 0.25 }, 'wm-a'))
  solid(n, rr(3.2, 15.6, 18, 17.2, 0.7), C.c2, 'wm-a')
  n.push(S('M4.2 16.1H17', SN, 0.4, 0.5, 'wm-shine'))
  // head rail
  solid(n, rr(2, 2.6, 21.2, 6, 1.2), C.c2)
  n.push(S('M3.2 3.4H20', SN, 0.6, 0.6, 'wm-shine'))
  n.push(S('M3 5.4H20.2', SH, 0.4, 0.25))
  // cord on the right, clear of the slats
  n.push(S('M20.2 5.8V15', C.c4, 0.7))
  solid(n, 'M20.2 14.6C21.2 14.6 21.6 15.6 21.6 17.2Q21.6 18.4 20.2 18.4Q18.8 18.4 18.8 17.2C18.8 15.6 19.2 14.6 20.2 14.6Z', C.accent, 'wm-k', 1)
  return n
}
