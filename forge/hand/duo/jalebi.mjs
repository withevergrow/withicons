// forge/hand/duo/jalebi.mjs: a jalebi: one thick coiled tube of fried batter (two walls, tinted) spiralling one and a half turns with open gaps, so it reads as the sweet, not a line swirl or a snail.
const TONE = { fill: 'var(--with-duo, currentColor)', 'fill-opacity': '0.2', stroke: 'none' }
const r2 = v => Math.round(v * 100) / 100
// centreline: half-turn arcs on alternating centres (radius grows by D each half turn); walls offset by H
const D = 2.75, H = 1.1, R0 = 2, N = 3, CX = 12, CY = 13
function coil() {
  const arcs = []
  let c = CX, r = R0, side = -1 // start on the left of centre c, first arc goes over the top to the right
  for (let k = 0; k < N; k++) {
    const from = c + side * r, top = k % 2 === 0
    arcs.push({ c, r, side, top })
    // end point is c - side * r; next centre shifts so the next arc of radius r + D starts there
    const end = c - side * r
    r += D
    side = -side
    c = end - side * r
  }
  return arcs
}
const A = coil()
const pt = (a, h, startSide) => `${r2(a.c + startSide * (a.r + h))} ${r2(CY)}`
function wall(h) { // forward along the coil, offset h (+ outer, - inner)
  let d = ''
  A.forEach((a, i) => {
    const R = r2(a.r + h)
    if (i === 0) d += `M${pt(a, h, a.side)}`
    d += ` A${R} ${R} 0 0 1 ${pt(a, h, -a.side)}`
  })
  return d
}
function wallBack(h) {
  let d = ''
  A.slice().reverse().forEach(a => { const R = r2(a.r + h); d += ` A${R} ${R} 0 0 0 ${pt(a, h, a.side)}` })
  return d
}
const last = A[A.length - 1], first = A[0]
const TUBE = `${wall(H)} A${H} ${H} 0 0 1 ${pt(last, -H, -last.side)}${wallBack(-H)} A${H} ${H} 0 0 1 ${pt(first, H, first.side)} Z`
export default function render() {
  return [
    ['path', { d: TUBE, ...TONE, class: 'wm-k' }],
    ['path', { d: TUBE, class: 'wm-k' }],
  ]
}
