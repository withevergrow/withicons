// forge/hand/line/avatar-monster-fluffy.mjs — a fluffy monster: a soft scalloped fur outline, two eyes and an open
// smiling mouth with two little teeth, replacing the jagged zigzag body and fangs that turned black at 24px.
const f = n => Math.round(n * 100) / 100
function fur() {
  const N = 13, cx = 12, cy = 12.5, rx = 8.25, ry = 8.25, pts = []
  for (let i = 0; i < N; i++) {
    const t = -Math.PI / 2 + (i / N) * Math.PI * 2
    pts.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t)])
  }
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`
  for (let i = 1; i <= N; i++) {
    const [x, y] = pts[i % N]
    d += `A2.5 2.5 0 0 1 ${f(x)} ${f(y)}`
  }
  return d + 'Z'
}
export default function render() {
  return [
    ['path', { d: fur() }],
    ['path', { d: 'M9.5 9.25V10.75', class: 'wm-a' }],
    ['path', { d: 'M14.5 9.25V10.75', class: 'wm-a' }],
    ['path', { d: 'M8.5 13.5H15.5A3.5 3.5 0 0 1 8.5 13.5Z' }],
    ['path', { d: 'M10.5 13.5V14.75M13.5 13.5V14.75' }],
  ]
}
