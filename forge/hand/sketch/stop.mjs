// forge/hand/sketch/stop.mjs: a pencilled rounded stop square (corners cross and overshoot) shaded with even
// hachure, lighter than a solid slab so it sits beside square and circle-stop.
const R = v => Math.round(v * 100) / 100
const HATCH = { 'stroke-width': 0.8, 'stroke-opacity': 0.5 }
function hatch(x0, y0, x1, y1, pitch, inset) {
  // -38deg hachure clipped to the box [x0+inset, x1-inset] x [y0+inset, y1-inset]
  const ax = x0 + inset, bx = x1 - inset, ay = y0 + inset, by = y1 - inset
  const k = Math.tan(38 * Math.PI / 180)
  let d = ''
  for (let c = ax + ay + pitch * 0.6; c < bx + by; c += pitch) {
    // line y = c - x scaled: param by x, y = ay + (c - (ax + ay)) ... use slope -k: y = yb - k (x - xb)
    const pts = []
    // y = by - k*(x - (c - by)) passing through (c - by, by) on bottom edge
    const xb = c - by
    const yAt = x => by - k * (x - xb)
    const xAt = y => xb + (by - y) / k
    let xs = Math.max(ax, xb), ys = yAt(xs)
    if (ys > by) { ys = by; xs = xAt(by) }
    let xe = Math.min(bx, xAt(ay)), ye = yAt(xe)
    if (xs >= xe - 0.8) continue
    d += `M${R(xs)} ${R(ys)}L${R(xe)} ${R(ye)}`
  }
  return d
}
export default function render() {
  return [
    ['path', { d: hatch(5, 5, 19, 19, 2.5, 1.6), ...HATCH, class: 'wm-k' }],
    ['path', { d: 'M6.2 5.2Q12 4.85 17.3 5.05Q18.85 5.15 18.9 6.7Q19.05 12 18.85 17.3Q18.8 18.85 17.2 18.9Q12 19.1 6.75 18.85Q5.15 18.8 5.1 17.25Q4.95 12 5.15 6.7Q5.25 5.35 7 5.05', class: 'wm-k' }],
  ]
}
