// forge/hand/solid/rakhi.mjs — solid rakhi: a round eight-petal medallion with a centre jewel set in a clear ring, tied on two short threads that run straight out of its side petals.
const r = n => Math.round(n * 100) / 100
const ring = (cx, cy, rr) => `M${r(cx - rr)} ${cy}A${rr} ${rr} 0 1 0 ${r(cx + rr)} ${cy}A${rr} ${rr} 0 1 0 ${r(cx - rr)} ${cy}Z`
function flower(cx, cy, R, rl, n) {
  const step = 2 * Math.PI / n, half = R * Math.sin(step / 2)
  const vr = R * Math.cos(step / 2) + Math.sqrt(rl * rl - half * half)
  const pts = []
  for (let i = 0; i < n; i++) { const a = step / 2 + i * step; pts.push([cx + vr * Math.cos(a), cy + vr * Math.sin(a)]) }
  let d = `M${r(pts[n - 1][0])} ${r(pts[n - 1][1])}`
  for (const p of pts) d += `A${rl} ${rl} 0 0 1 ${r(p[0])} ${r(p[1])}`
  return d + 'Z'
}
export default function render() {
  return [
    ['path', { d: 'M6 12H2.5M18 12H21.5', fill: 'none', stroke: 'currentColor', 'stroke-width': 2, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: flower(12, 12, 4.75, 2.1, 8) + ring(12, 12, 3.4), 'fill-rule': 'evenodd', class: 'wm-k' }],
    ['circle', { cx: 12, cy: 12, r: 2.15, class: 'wm-s' }],
  ]
}
