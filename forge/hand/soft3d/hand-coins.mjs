// forge/hand/soft3d/hand-coins.mjs — an open hand seen from the side, palm up, fingers stretched to the right as four
// stacked rounded fingers and the thumb raised at the front, holding a stack of five gold coins on its palm. Replaces the
// fingerless green blob under dark unreadable coins. Roles: skin c1, finger creases c3, coin c2, coin edge c4, cuff tint.
// Motion: the hand wm-k, the coins wm-a (they lift a beat later).
const N = 'hand-coins'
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
const SK = v('c1', '#F2C29A'), SK2 = v('c3', '#C98A5A'), CUFF = v('tint', '#E4EAF3'), G = v('c2', '#F2C230'), G4 = v('c4', '#C8861A')
const RX = 4.9, RY = 1.65, HC = 1.2
function coin(cx, cy, cls, top) {
  const BAND = `M${q(cx - RX, cy)}V${f(cy + HC)}A${RX} ${RY} 0 0 0 ${q(cx + RX, cy + HC)}V${f(cy)}A${RX} ${RY} 0 0 1 ${q(cx - RX, cy)}Z`
  fillp(BAND, G, 1, cls); fillp(BAND, G4, 0.5, cls); fillp(BAND, url(2), 1, cls)
  const R = []
  for (let i = 1; i < 9; i++) { const t = Math.PI * i / 9, x = cx - RX * Math.cos(t), y = cy + RY * Math.sin(t); R.push(`M${q(x, y + 0.3)}V${f(y + HC - 0.25)}`) }
  ln(R.join(''), SH, 0.28, 0.22, cls)
  fillp(ell(cx, cy, RX, RY), G, 1, cls); fillp(ell(cx, cy, RX, RY), url(1), 1, cls)
  ln(ell(cx, cy, RX - 0.8, RY - 0.45), G4, 0.4, 0.7, cls)
  if (top) {
    const st = (x, y) => `M${q(x, y - 0.75)}L${q(x + 0.35, y - 0.18)}L${q(x + 1.4, y)}L${q(x + 0.35, y + 0.18)}L${q(x, y + 0.75)}L${q(x - 0.35, y + 0.18)}L${q(x - 1.4, y)}L${q(x - 0.35, y - 0.18)}Z`
    fillp(st(cx + 0.1, cy + 0.12), G4, 1, cls); fillp(st(cx, cy), SN, 0.7, cls)
    light(`M${q(cx - RX + 0.8, cy - 0.4)}C${q(cx - RX + 1.6, cy - RY + 0.4)} ${q(cx - 1.2, cy - RY + 0.2)} ${q(cx - 0.2, cy - RY + 0.15)}`, 0.5, 0.8)
  }
}
// a finger: a capsule from x0 to its rounded tip at x1, centre line y, radius r
const fing = (x0, x1, y, r) => `M${q(x0, y - r)}H${f(x1 - r)}A${r} ${r} 0 0 1 ${q(x1 - r, y + r)}H${f(x0)}Z`
export default function render() {
  out.length = 0
  ground(11.6, 21.3, 9.6)
  // fingers, far (lowest) first: each casts a crease onto the one below; the palm then covers their bases
  const F = [[19.2, 19.4, 0.85], [20.6, 18, 0.9], [21.4, 16.45, 0.95], [21.6, 14.85, 0.95]]
  for (const [x1, y, r] of F) {
    const d = fing(10.6, x1, y, r)
    fillp(mv(d, 0.15, 0.35), SK2, 0.9); fillp(d, SK); fillp(d, url(3))
  }
  light('M13.2 14.15H20.2', 0.5, 0.75)
  // the palm: a soft pad with a rounded heel, and the shirt cuff at the wrist
  const PALM = 'M2.2 14.6Q2.2 13.9 3 13.9H10.6C12.8 13.9 14.4 14.8 14.4 16.8C14.4 19.2 12.7 20.7 10.1 20.7H3Q2.2 20.7 2.2 19.9Z'
  blk(PALM, SK, { dx: 0.35, dy: 0.45 })
  blk(rr(0.7, 13.1, 2.6, 8.3, 0.9), CUFF, { dx: 0.3, dy: 0.4, g: 2 })
  // the coins on the palm (they float, so they are a part)
  coin(12.5, 12.2, 'wm-a'); coin(12.2, 11, 'wm-a'); coin(12.65, 9.8, 'wm-a'); coin(12.35, 8.6, 'wm-a'); coin(12.6, 7.4, 'wm-a', true)
  // the thumb, raised at the front of the palm, nearest to us
  const TH = 'M3.8 17.2C4 14.8 5.2 12.4 6.7 10.9C7.6 10 9.1 10.6 8.8 11.9C8.4 13.5 8.1 15.2 8 17.2Z'
  fillp(mv(TH, 0.3, 0.4), SK2, 0.7); fillp(TH, SK); fillp(TH, url(0))
  light('M5 13.9C5.5 12.7 6.1 11.8 6.8 11.2', 0.5, 0.75)
  fillp(ell(8.05, 11.5, 0.55, 0.45), SN, 0.45, 'wm-shine')
  return [defs(), ...out]
}
