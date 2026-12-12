// forge/hand/line/peacock-feather.mjs — a peacock feather on a diagonal quill: a teardrop vane with a concentric eye
// (ring and solid pupil) and short barbs along the bare quill; replaces the spiral blob that read as a pin.
const f = n => Math.round(n * 100) / 100
const B = [4, 20.5], E = [Math.SQRT1_2, -Math.SQRT1_2], N = [Math.SQRT1_2, Math.SQRT1_2]
const P = (u, v) => [B[0] + E[0] * u + N[0] * v, B[1] + E[1] * u + N[1] * v]
const pt = p => `${f(p[0])} ${f(p[1])}`
function smooth(pts) {
  // closed Catmull-Rom spline through pts as cubic beziers
  const n = pts.length
  let d = `M${pt(pts[0])}`
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n]
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += `C${pt(c1)} ${pt(c2)} ${pt(p2)}`
  }
  return d + 'Z'
}
function vane(u0, H, W) {
  const pts = []
  for (let i = 0; i < 24; i++) {
    const t = (i / 24) * Math.PI * 2
    pts.push(P(u0 + H * (1 - Math.cos(t)) / 2, W * Math.sin(t) * Math.pow(Math.sin(t / 2), 0.9)))
  }
  return smooth(pts)
}
export default function render() {
  const eye = P(17.25, 0)
  const barb = (u, s) => `M${pt(P(u, 0))}L${pt(P(u + 1.75, s * 2.25))}`
  return [
    ['path', { d: vane(7.75, 14.5, 6.25) }],
    ['path', { d: `M${pt(P(0, 0))}L${pt(P(7.75, 0))}` }],
    ['path', { d: [barb(2.5, 1), barb(2.5, -1), barb(5, 1), barb(5, -1)].join('') }],
    ['circle', { cx: f(eye[0]), cy: f(eye[1]), r: 2.75, class: 'wm-a' }],
    ['circle', { cx: f(eye[0]), cy: f(eye[1]), r: 1, fill: 'currentColor', stroke: 'none', class: 'wm-a' }],
  ]
}
