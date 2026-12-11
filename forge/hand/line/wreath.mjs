// forge/hand/line/wreath.mjs — a Christmas wreath: a ring of pointed leaves laid round a circle, alternating in and out
// so they braid, a bow at the bottom and three berries on top, replacing the scalloped ring that read as a gear.
const f = n => Math.round(n * 100) / 100
// a pointed leaf centred on radius R at angle deg, lying along the ring (tilted 25° off the tangent)
function leaf(deg, R, tilt) {
  const t = deg * Math.PI / 180, c = [12 + R * Math.cos(t), 10.25 + R * Math.sin(t)]
  const g = t + Math.PI / 2 + tilt
  const ux = Math.cos(g), uy = Math.sin(g), L = 2.5, W = 1.2
  const a = [c[0] - ux * L, c[1] - uy * L], b = [c[0] + ux * L, c[1] + uy * L]
  const p = [c[0] - uy * W * 2, c[1] + ux * W * 2], q = [c[0] + uy * W * 2, c[1] - ux * W * 2]
  return `M${f(a[0])} ${f(a[1])}Q${f(p[0])} ${f(p[1])} ${f(b[0])} ${f(b[1])}Q${f(q[0])} ${f(q[1])} ${f(a[0])} ${f(a[1])}Z`
}
export default function render() {
  const d = [[130, 6.25, -0.45], [168, 7.25, 0.45], [206, 6.25, -0.45], [244, 7.25, 0.45], [282, 6.25, -0.45],
    [320, 7.25, 0.45], [358, 6.25, -0.45], [36, 7.25, 0.45]].map(([a, r, k]) => leaf(a, r, k)).join('')
  return [
    ['path', { d, class: 'wm-k' }],
    ['path', { d: 'M12 18C10 15.75 6.75 15.75 6.75 18C6.75 20.25 10 20.25 12 18C14 15.75 17.25 15.75 17.25 18C17.25 20.25 14 20.25 12 18ZM11.25 19L10 21.75M12.75 19L14 21.75', class: 'wm-a' }],
  ]
}
