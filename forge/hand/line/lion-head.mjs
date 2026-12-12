// forge/hand/line/lion-head.mjs — a lion head: a scalloped mane ring of twelve soft locks round a small round face with
// two eyes and a nose-and-mouth T, replacing the cramped open-mouthed face that read as a monster or an ape.
const f = n => Math.round(n * 100) / 100
function mane() {
  const N = 12, cx = 12, cy = 12, R = 8.25, pts = []
  for (let i = 0; i < N; i++) { const t = -Math.PI / 2 + (i / N) * Math.PI * 2; pts.push([cx + R * Math.cos(t), cy + R * Math.sin(t)]) }
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`
  for (let i = 1; i <= N; i++) { const [x, y] = pts[i % N]; d += `A2.25 2.25 0 0 1 ${f(x)} ${f(y)}` }
  return d + 'Z'
}
export default function render() {
  return [
    ['path', { d: mane() }],
    ['circle', { cx: 12, cy: 12.25, r: 4.75 }],
    ['path', { d: 'M10.25 11V11.5M13.75 11V11.5', class: 'wm-a' }],
    ['path', { d: 'M11 14H13M12 14V15.25' }],
  ]
}
