// forge/hand/soft3d/crown.mjs — a gold crown seen straight on: three tall pointed prongs each topped with a gold ball,
// a ruby on the body, and a curved red velvet band with a blue centre gem and two gold studs. Replaces the generated
// pasty crown with flat points on a pale blue base. Roles: gold c1, balls + studs c2, band + ruby c3, centre gem c4.
// Motion: one body (wm-k), the gems twinkle as wm-deco.
const N = 'crown'
const f = n => +(+n).toFixed(2)
const v = (r, h) => `var(--with-soft3d-${r}, ${h})`
const id = n => `wg-soft3d-${N}-${n}`, url = n => `url(#${id(n)})`
const SH = v('shadow', '#1D2130'), SN = v('shine', '#FFFFFF')
const stop = (o, c, a) => ['stop', { offset: o, 'stop-color': c, 'stop-opacity': a }]
const P = (d, a, cls = 'wm-k') => ['path', { d, ...a, class: cls }]
const q = (x, y) => `${f(x)} ${f(y)}`
const ell = (x, y, rx, ry = rx) => `M${q(x - rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x + rx, y)}A${f(rx)} ${f(ry)} 0 1 0 ${q(x - rx, y)}Z`
const rr = (x, y, w, h, r) => `M${q(x + r, y)}H${f(x + w - r)}A${r} ${r} 0 0 1 ${q(x + w, y + r)}V${f(y + h - r)}A${r} ${r} 0 0 1 ${q(x + w - r, y + h)}H${f(x + r)}A${r} ${r} 0 0 1 ${q(x, y + h - r)}V${f(y + r)}A${r} ${r} 0 0 1 ${q(x + r, y)}Z`
// move an absolute path (M L H V C Q A Z) by dx, dy; wall() stacks moved copies into the solid's lower-right thickness
const mv = (d, dx, dy) => d.replace(/([MLCQHVA])([^MLCQHVAZ]*)/g, (m, c, s) => c + s.trim().split(/[\s,]+/).filter(Boolean).map(Number)
  .map((x, i) => c === 'H' ? x + dx : c === 'V' ? x + dy : c === 'A' ? (i % 7 === 5 ? x + dx : i % 7 === 6 ? x + dy : x) : x + (i % 2 ? dy : dx)).map(f).join(' '))
const wall = (d, dx = 0.6, dy = 0.7, n = 3) => Array.from({ length: n }, (_, i) => mv(d, dx * (i + 1) / n, dy * (i + 1) / n)).join('')
const out = []
// an extruded solid: its wall (colour + shade), the face, the face light (gradient g, -1 for none)
function blk(d, col, o = {}) {
  const { dx = 0.6, dy = 0.7, n = 3, g = 0, cls = 'wm-k', ws = 0.32, rule } = o
  const ex = rule ? { 'fill-rule': rule } : {}
  if (dx || dy) { const W = wall(d, dx, dy, n); out.push(P(W, { fill: col, ...ex }, cls), P(W, { fill: SH, 'fill-opacity': ws, ...ex }, cls)) }
  out.push(P(d, { fill: col, ...ex }, cls))
  if (g >= 0) out.push(P(d, { fill: url(g), ...ex }, cls))
}
const ln = (d, col, w, op = 1, cls = 'wm-k', cap = 'round') => out.push(P(d, { fill: 'none', stroke: col, 'stroke-width': w, ...(op < 1 ? { 'stroke-opacity': op } : {}), 'stroke-linecap': cap, 'stroke-linejoin': 'round' }, cls))
const light = (d, w = 0.55, op = 0.7, cls = 'wm-shine') => ln(d, SN, w, op, cls)
const dark = (d, w = 0.55, op = 0.25, cls = 'wm-k') => ln(d, SH, w, op, cls)
const fillp = (d, col, op = 1, cls = 'wm-k', rule) => out.push(P(d, { fill: col, ...(op < 1 ? { 'fill-opacity': op } : {}), ...(rule ? { 'fill-rule': rule } : {}) }, cls))
const ground = (x, y, rx, ry = 1.3) => [[1, 0.06], [0.8, 0.08], [0.6, 0.11]].forEach(([k, o]) => fillp(ell(x, y, rx * k, ry * k), SH, o, 'wm-shadow'))
// a ball: cast shade, body, round light, a specular
function ball(x, y, r, col, cls = 'wm-k', spec = true) {
  fillp(ell(x + r * 0.12, y + r * 0.18, r), SH, 0.22, cls)
  fillp(ell(x, y, r), col, 1, cls); fillp(ell(x, y, r), url(1), 1, cls)
  if (spec) fillp(ell(x - r * 0.38, y - r * 0.42, r * 0.24, r * 0.17), SN, 0.75, 'wm-shine')
}
// shared light: 0 diagonal face light, 1 round (ball) light, 2 cylinder (left to right), 3 top to bottom
const defs = () => { const used = JSON.stringify(out); return ['defs', {}, [
  ['linearGradient', { id: id(0), x1: 0, y1: 0, x2: 1, y2: 1 }, [stop(0, SN, 0.42), stop(0.42, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.24)]],
  ['radialGradient', { id: id(1), cx: 0.34, cy: 0.28, r: 0.8 }, [stop(0, SN, 0.6), stop(0.42, SN, 0.04), stop(0.75, SH, 0.06), stop(1, SH, 0.34)]],
  ['linearGradient', { id: id(2), x1: 0, y1: 0, x2: 1, y2: 0 }, [stop(0, SH, 0.06), stop(0.2, SN, 0.45), stop(0.45, SN, 0), stop(0.62, SH, 0), stop(1, SH, 0.32)]],
  ['linearGradient', { id: id(3), x1: 0, y1: 0, x2: 0, y2: 1 }, [stop(0, SN, 0.45), stop(0.5, SN, 0), stop(1, SH, 0.22)]],
].filter(g => used.includes(`#${g[1].id})`))] }
const C1 = v('c1', '#F5B700'), C2 = v('c2', '#FFD54A'), C3 = v('c3', '#C8102E'), C4 = v('c4', '#1E4FBF')
const BODY = 'M4.6 18.2L3.5 8.6Q3.45 7.9 4 8.3L7.4 11.4Q8 11.9 8.4 11.2L11.5 5.7Q12 4.9 12.5 5.7L15.6 11.2Q16 11.9 16.6 11.4L20 8.3Q20.55 7.9 20.5 8.6L19.4 18.2Q12 19.8 4.6 18.2Z'
const BAND = 'M4.25 15Q12 16.7 19.75 15L19.4 18.2Q12 19.8 4.6 18.2Z'
export default function render() {
  out.length = 0
  ground(12.3, 20.9, 9)
  blk(BODY, C1, { dx: 0.55, dy: 0.65 })
  // inner facets: a darker valley on each side of the centre prong, lit left edges
  fillp('M8.4 11.2L11.5 5.7Q12 4.9 12 6.2V15.6Q9.4 15.5 7.6 15.2Z', SH, 0.08)
  fillp('M15.6 11.2L12.5 5.7Q12 4.9 12 6.2V15.6Q14.6 15.5 16.4 15.2Z', SH, 0.16)
  light('M4.15 9.3L4.75 14.4', 0.6, 0.8)
  light('M11.35 6.6L9.1 10.6', 0.5, 0.7)
  dark('M19.85 9.4L19.35 14.6', 0.5, 0.3)
  // the ruby on the body
  fillp('M12 9.6L13.1 11L12 12.6L10.9 11Z', SH, 0.25, 'wm-deco')
  fillp('M12 9.3L12.95 10.7L12 12.2L11.05 10.7Z', C3, 1, 'wm-deco')
  fillp('M12 9.3L12.95 10.7L12 12.2L11.05 10.7Z', url(0), 1, 'wm-deco')
  // the velvet band and its gems
  blk(BAND, C3, { dx: 0.35, dy: 0.45, g: 3 })
  light('M5 15.45Q8.4 16.3 11.6 16.45', 0.5, 0.55)
  fillp(ell(12.25, 17.45, 1.55, 1.25), SH, 0.3, 'wm-deco')
  fillp(ell(12, 17.2, 1.55, 1.25), C4, 1, 'wm-deco'); fillp(ell(12, 17.2, 1.55, 1.25), url(1), 1, 'wm-deco')
  ball(7.6, 16.7, 0.9, C2, 'wm-deco'); ball(16.4, 16.7, 0.9, C2, 'wm-deco')
  // the balls on the prong tips
  ball(3.75, 7.25, 1.4, C2); ball(12, 4, 1.5, C2); ball(20.25, 7.25, 1.4, C2)
  return [defs(), ...out]
}
