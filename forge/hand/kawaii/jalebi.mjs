// forge/hand/kawaii/jalebi.mjs: a bold peach jalebi coil, an ink-cased orange spiral of almost two turns, sitting on a
// shallow baby-blue dish with glossy syrup glints; replaces the tiny thin spiral.
const PLATE = 'var(--with-kawaii-fill-5, #5AB4FF)'
const COIL = 'var(--with-kawaii-fill-2, #FF9A66)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const r2 = n => Math.round(n * 100) / 100

// Archimedean spiral through Catmull-Rom cubic pieces (24 samples per turn)
const CX = 12, CY = 10.25
function spiral(r0, r1, turns, start = -90) {
  const n = Math.round(turns * 24), pts = []
  for (let i = 0; i <= n; i++) {
    const t = i / n, a = (start + t * turns * 360) * Math.PI / 180, r = r0 + (r1 - r0) * t
    pts.push([CX + r * Math.cos(a), CY + r * Math.sin(a)])
  }
  let d = `M${r2(pts[0][0])} ${r2(pts[0][1])}`
  for (let i = 0; i < n; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(n, i + 2)]
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += `C${r2(c1[0])} ${r2(c1[1])} ${r2(c2[0])} ${r2(c2[1])} ${r2(p2[0])} ${r2(p2[1])}`
  }
  return d
}
const COILD = spiral(0.6, 7.2, 1.8)
const PLATED = 'M2.25 17.25H21.75Q20.75 21.25 12 21.25Q3.25 21.25 2.25 17.25Z'

export default function render() {
  return [
    ['path', { d: PLATED, fill: PLATE, 'fill-opacity': 0.6, stroke: 'none' }],
    ['path', { d: PLATED, 'stroke-width': 2, class: 'wm-k' }],
    ['path', { d: COILD, 'stroke-width': 4, class: 'wm-k' }],
    ['path', { d: COILD, stroke: COIL, 'stroke-width': 1.9, class: 'wm-a' }],
    ['path', { d: 'M8.6 5.85Q9.4 5.25 10.3 5.1M14.9 11.85Q15.3 11.05 15.25 10.25M5 19.1H7', stroke: SHINE, 'stroke-width': 0.7, 'stroke-opacity': 0.95, class: 'wm-shine' }],
  ]
}
