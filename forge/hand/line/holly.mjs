// forge/hand/line/holly.mjs — a holly sprig: two clean outlined leaves with spiky scalloped edges fanning down from one
// joint and three open berries above it, replacing the hatched leaves that collapsed into a dark smear.
const f = n => Math.round(n * 100) / 100
function leaf(bx, by, tx, ty, w) {
  const L = Math.hypot(tx - bx, ty - by), ux = (tx - bx) / L, uy = (ty - by) / L, vx = -uy, vy = ux
  const P = (u, v) => [bx + ux * u + vx * v, by + uy * u + vy * v]
  const side = s => [[0.28, 0.8], [0.55, 1], [0.8, 0.72]].map(([t, k]) => P(t * L, s * w * k))
  const pts = [P(0, 0), ...side(1), P(L, 0), ...side(-1).reverse(), P(0, 0)]
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2
    // pull the control point toward the midrib so each edge between two spikes is a concave scallop
    const ax = (bx + ux * ((mx - bx) * ux + (my - by) * uy)), ay = (by + uy * ((mx - bx) * ux + (my - by) * uy))
    const k = 0.42, cx = mx + (ax - mx) * k, cy = my + (ay - my) * k
    d += `Q${f(cx)} ${f(cy)} ${f(b[0])} ${f(b[1])}`
  }
  return d + 'Z'
}
const ring = (cx, cy, r) => `M${cx + r} ${cy}A${r} ${r} 0 1 1 ${cx - r} ${cy}A${r} ${r} 0 1 1 ${cx + r} ${cy}Z`
export default function render() {
  return [
    ['path', { d: leaf(11, 13, 2.25, 21, 3.5), class: 'wm-k' }],
    ['path', { d: leaf(13, 13, 21.75, 21, 3.5), class: 'wm-k' }],
    ['path', { d: ring(12, 3.75, 1.75), class: 'wm-a' }],
    ['path', { d: ring(8.5, 8.5, 1.75), class: 'wm-a' }],
    ['path', { d: ring(15.5, 8.5, 1.75), class: 'wm-a' }],
  ]
}
