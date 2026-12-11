// forge/hand/line/alpana.mjs — an alpana medallion: a solid centre dot, six open teardrop petal loops radiating from it
// and six small dots between the petal tips, replacing the knotted ring of seven spirals that merged into a cog at 24px.
const f = n => Math.round(n * 100) / 100
const rot = (a, x, y) => [f(12 + x * Math.cos(a) - y * Math.sin(a)), f(12 + x * Math.sin(a) + y * Math.cos(a))]
function petal(a) {
  const P = (x, y) => rot(a, x, y).join(' ')
  return `M${P(4.75, 0)}C${P(4.75, -2)} ${P(7.75, -2.25)} ${P(10, 0)}C${P(7.75, 2.25)} ${P(4.75, 2)} ${P(4.75, 0)}Z`
}
export default function render() {
  const out = []
  for (let i = 0; i < 6; i++) out.push(['path', { d: petal(-Math.PI / 2 + i * Math.PI / 3) }])
  out.push(['circle', { cx: 12, cy: 12, r: 1.75, fill: 'currentColor', stroke: 'none', class: 'wm-a' }])
  for (let i = 0; i < 6; i++) {
    const [cx, cy] = rot(-Math.PI / 2 + Math.PI / 6 + i * Math.PI / 3, 9, 0)
    out.push(['circle', { cx, cy, r: 0.9, fill: 'currentColor', stroke: 'none', class: 'wm-a' }])
  }
  return out
}
