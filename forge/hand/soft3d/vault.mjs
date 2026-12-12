// forge/hand/soft3d/vault.mjs — a steel safe seen face on: a thick rounded body on two feet with hinges on the left, a
// raised door ringed with bolts, and a gold three-spoke handle wheel around a dark combination dial. Replaces the purple
// box whose dark X dial read as an error or close button. Roles: steel c1, gold wheel c2, dial + hinges c3, bolts c4.
// Motion: the body wm-k, the dial and wheel wm-a (ticks round 13 11).
const N = 'vault'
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
const C1 = v('c1', '#9AA1AB'), C2 = v('c2', '#D4AF37'), C3 = v('c3', '#4E5560'), C4 = v('c4', '#DADDE2')
const CX = 13, CY = 11
const pol = (r, deg) => [CX + r * Math.cos(deg * Math.PI / 180), CY + r * Math.sin(deg * Math.PI / 180)]
export default function render() {
  out.length = 0
  ground(12.6, 21.1, 9.4)
  // feet and hinges behind the body
  blk(rr(5.6, 18.4, 3.2, 2.3, 0.7), C3, { dx: 0.3, dy: 0.3, g: 3 }); blk(rr(17.4, 18.4, 3.2, 2.3, 0.7), C3, { dx: 0.3, dy: 0.3, g: 3 })
  blk(rr(2.5, 5.4, 2, 3, 0.7), C3, { dx: 0, dy: 0, g: 2 }); blk(rr(2.5, 13.6, 2, 3, 0.7), C3, { dx: 0, dy: 0, g: 2 })
  // the body and the raised door
  blk(rr(3.6, 2.8, 18.2, 16.4, 2.6), C1, { dx: 0.7, dy: 0.8 })
  light('M4.5 16.6V5.6Q4.5 3.7 6.4 3.7H19', 0.6, 0.8)
  const DOOR = rr(5.7, 4.9, 14.6, 12.2, 1.7)
  fillp(mv(DOOR, 0.45, 0.55), SH, 0.3)
  fillp(DOOR, C1); fillp(DOOR, url(0))
  dark('M6.4 4.95H18.6Q20.25 4.95 20.25 6.6V15.4', 0.45, 0.22)
  light('M6.1 16.1V6.6', 0.5, 0.55)
  // bolts round the door edge
  for (const [x, y] of [[7.3, 6.5], [18.7, 6.5], [7.3, 15.5], [18.7, 15.5], [7.1, 11], [18.9, 11]]) {
    fillp(ell(x + 0.15, y + 0.2, 0.55), SH, 0.35); fillp(ell(x, y, 0.55), C4); fillp(ell(x - 0.15, y - 0.15, 0.2), SN, 0.8, 'wm-shine')
  }
  // the handle wheel: three gold spokes with ball ends, then the dial
  for (const a of [-90, 30, 150]) {
    const [x, y] = pol(4.3, a)
    ln(`M${q(CX + 0.25, CY + 0.3)}L${q(x + 0.25, y + 0.3)}`, SH, 1.3, 0.3, 'wm-a')
    ln(`M${q(CX, CY)}L${q(x, y)}`, C2, 1.3, 1, 'wm-a')
    ball(x, y, 1.05, C2, 'wm-a')
  }
  fillp(ell(CX + 0.3, CY + 0.4, 2.8), SH, 0.3, 'wm-a')
  fillp(ell(CX, CY, 2.8), C3, 1, 'wm-a'); fillp(ell(CX, CY, 2.8), url(1), 1, 'wm-a')
  const ticks = []
  for (let i = 0; i < 12; i++) { const a = i * 30 - 90, [x0, y0] = pol(1.9, a), [x1, y1] = pol(i % 3 ? 2.3 : 2.5, a); ticks.push(`M${q(x0, y0)}L${q(x1, y1)}`) }
  ln(ticks.join(''), C4, 0.3, 0.9, 'wm-a')
  ball(CX, CY, 1.1, C2, 'wm-a')
  return [defs(), ...out]
}
