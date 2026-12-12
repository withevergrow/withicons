// forge/hand/line/plum-blossom.mjs — a five-petal plum blossom centred on a diagonal branch that runs from the lower left
// to a single closed bud at the upper right; replaces the flower crammed to one side with a stray leaf.
const f = n => Math.round(n * 100) / 100
function blossom(cx, cy, rn, rp, rot) {
  // five petals: arcs between notch points on radius rn, each bulging outward with radius rp
  const pts = []
  for (let i = 0; i < 5; i++) { const t = rot + (i / 5) * Math.PI * 2; pts.push([cx + rn * Math.cos(t), cy + rn * Math.sin(t)]) }
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`
  for (let i = 1; i <= 5; i++) { const [x, y] = pts[i % 5]; d += `A${rp} ${rp} 0 1 1 ${f(x)} ${f(y)}` }
  return d + 'Z'
}
export default function render() {
  return [
    ['path', { d: 'M3 21L9 15M16.75 7.25L18 6', class: 'wm-k' }],
    ['path', { d: 'M18 6C17.25 4.5 18.25 2.75 21.25 2.75C21.25 5.75 19.5 6.75 18 6Z', class: 'wm-k' }],
    ['path', { d: blossom(11.5, 12.5, 3.5, 2.75, Math.PI * 0.75) }],
    ['circle', { cx: 11.5, cy: 12.5, r: 1.1, fill: 'currentColor', stroke: 'none', class: 'wm-s' }],
  ]
}
