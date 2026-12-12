// forge/hand/line/holi-splash.mjs — a Holi colour splash: one rounded burst (a round body throwing out four soft
// fingers of different lengths with round ends) and three round droplets flying off it, replacing the jagged
// starburst with stray specks that read as nothing at 24px.
const f = n => Math.round(n * 100) / 100
const CX = 11.25, CY = 12.25, R = 5
// fingers: [direction in degrees, length beyond the body, tip half-width]
const FINGERS = [[-95, 3.75, 1.7], [-25, 4, 1.8], [62, 3.5, 1.6], [168, 4, 1.8]]
const smooth = t => t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t)
function radius(t) {
  let r = R
  for (const [deg, len, hw] of FINGERS) {
    let d = Math.abs(t - deg * Math.PI / 180) % (Math.PI * 2); if (d > Math.PI) d = Math.PI * 2 - d
    const a1 = hw / (R + len) * 0.55, a2 = a1 + 0.45
    // round finger end: the plateau dips like a circular cap
    const cap = Math.sqrt(Math.max(0, 1 - (d / (a1 + 0.12)) ** 2))
    r = Math.max(r, R + len * (1 - smooth((d - a1) / (a2 - a1))) * (0.82 + 0.18 * cap))
  }
  return r
}
function burst() {
  const N = 96, pts = []
  for (let i = 0; i < N; i++) { const t = (i / N) * Math.PI * 2; const r = radius(t); pts.push([CX + r * Math.cos(t), CY + r * Math.sin(t)]) }
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`
  for (let i = 0; i < N; i++) {
    const p0 = pts[(i - 1 + N) % N], p1 = pts[i], p2 = pts[(i + 1) % N], p3 = pts[(i + 2) % N]
    d += `C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`
  }
  return d + 'Z'
}
const ring = (cx, cy, r) => `M${cx + r} ${cy}A${r} ${r} 0 1 1 ${cx - r} ${cy}A${r} ${r} 0 1 1 ${cx + r} ${cy}Z`
export default function render() {
  return [
    ['path', { d: burst(), class: 'wm-a' }],
    ['path', { d: ring(19.75, 3.75, 1.5), class: 'wm-s' }],
    ['path', { d: ring(20, 20, 1.25), class: 'wm-s' }],
    ['path', { d: ring(4.25, 20.5, 1.25), class: 'wm-s' }],
  ]
}
