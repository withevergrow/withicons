// forge/hand/line/rakhi.mjs — a rakhi: a big centred flower medallion (eight soft petals round a jewel) threaded on a
// level cord whose two ends hang down a little to a bead tassel each, symmetric, replacing the tiny skewed starburst on a diagonal
// cord.
const f = n => Math.round(n * 100) / 100
function flower() {
  const N = 8, cx = 12, cy = 12, R = 5, pts = []
  for (let i = 0; i < N; i++) {
    const t = -Math.PI / 2 + Math.PI / N + (i / N) * Math.PI * 2
    pts.push([cx + R * Math.cos(t), cy + R * Math.sin(t)])
  }
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`
  for (let i = 1; i <= N; i++) { const [x, y] = pts[i % N]; d += `A2 2 0 0 1 ${f(x)} ${f(y)}` }
  return d + 'Z'
}
export default function render() {
  return [
    ['path', { d: flower() }],
    ['circle', { cx: 12, cy: 12, r: 2, class: 'wm-s' }],
    ['path', { d: 'M5.5 12H4.5C3.25 12 2.5 12.75 2.5 14V15.5' }],
    ['path', { d: 'M18.5 12H19.5C20.75 12 21.5 12.75 21.5 14V15.5' }],
    ['circle', { cx: 2.5, cy: 17.75, r: 1.1, fill: 'currentColor', stroke: 'none' }],
    ['circle', { cx: 21.5, cy: 17.75, r: 1.1, fill: 'currentColor', stroke: 'none' }],
  ]
}
