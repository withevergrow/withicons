// forge/hand/kawaii/avatar-monster-fluffy.mjs: a round lavender fluffball with seven soft fur scallops, two big shiny
// kawaii eyes, pink blush and a small smile with one white tooth (replaces a lumpy outline that swallowed the face).
const FUR = 'var(--with-kawaii-fill-6, #A98BFF)'
const FACE = 'var(--with-kawaii-face, currentColor)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const BLUSH = 'var(--with-kawaii-blush, #FF6F9C)'

const r2 = n => Math.round(n * 100) / 100
const disc = (x, y, r) => `M${r2(x - r)} ${y}a${r} ${r} 0 1 0 ${r2(2 * r)} 0a${r} ${r} 0 1 0 ${r2(-2 * r)} 0Z`
const ell = (x, y, rx, ry) => `M${r2(x - rx)} ${y}a${rx} ${ry} 0 1 0 ${r2(2 * rx)} 0a${rx} ${ry} 0 1 0 ${r2(-2 * rx)} 0Z`

// scalloped ring: n outward arcs between points on a circle, starting at angle a0 (deg)
function scallop(cx, cy, R, n, k, a0) {
  const pts = []
  for (let i = 0; i < n; i++) {
    const t = (a0 + i * 360 / n) * Math.PI / 180
    pts.push([r2(cx + R * Math.cos(t)), r2(cy + R * Math.sin(t))])
  }
  const chord = 2 * R * Math.sin(Math.PI / n), ar = r2(chord * k)
  let d = `M${pts[0][0]} ${pts[0][1]}`
  for (let i = 1; i <= n; i++) { const p = pts[i % n]; d += `A${ar} ${ar} 0 0 1 ${p[0]} ${p[1]}` }
  return d + 'Z'
}

const BODY = scallop(12, 12.6, 7.6, 8, 0.54, 90)

export default function render() {
  return [
    ['path', { d: BODY, fill: FUR, 'fill-opacity': 0.72, stroke: 'none' }],
    ['path', { d: 'M6.4 9.6Q7.2 7.4 9.4 6.6', stroke: SHINE, 'stroke-width': 0.9, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: BODY, 'stroke-width': 2.2, class: 'wm-k' }],
    ['path', { d: ell(7.7, 14.6, 1.05, 0.62) + ell(16.3, 14.6, 1.05, 0.62), fill: BLUSH, 'fill-opacity': 0.55, stroke: 'none' }],
    ['path', { d: disc(9.4, 11.6, 1.35) + disc(14.6, 11.6, 1.35), fill: FACE, stroke: 'none', class: 'wm-a' }],
    ['path', { d: disc(9, 11.1, 0.45) + disc(14.2, 11.1, 0.45), fill: SHINE, stroke: 'none', class: 'wm-shine' }],
    ['path', { d: 'M12.6 15.05L12.15 16.1L11.7 15.05Z', fill: SHINE, stroke: SHINE, 'stroke-width': 0.5 }],
    ['path', { d: 'M10.3 14.6Q12 16.6 13.7 14.6', stroke: FACE, 'stroke-width': 0.75 }],
  ]
}
