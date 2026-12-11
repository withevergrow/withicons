// forge/hand/kawaii/holi-splash.mjs: a round strawberry gulal burst with eight short rounded rays, a lemon bloom in the
// heart with a happy face, and three evenly placed colour dots (replaces scattered spikes with no clear subject).
const SPLASH = 'var(--with-kawaii-fill-1, #FF6FA5)'
const BLOOM = 'var(--with-kawaii-fill-3, #FFD23A)'
const FACE = 'var(--with-kawaii-face, currentColor)'
const BLUSH = 'var(--with-kawaii-blush, #FF6F9C)'
const DOTS = [['var(--with-kawaii-fill-5, #5AB4FF)', -45], ['var(--with-kawaii-fill-4, #45D99A)', 45], ['var(--with-kawaii-fill-6, #A98BFF)', 135]]

const CX = 12, CY = 12
const r2 = n => Math.round(n * 100) / 100
const P = (a, d, o = 0) => {
  const t = a * Math.PI / 180, c = Math.cos(t), s = Math.sin(t)
  return `${r2(CX + d * c - o * s)} ${r2(CY + d * s + o * c)}`
}
const disc = (x, y, r) => `M${r2(x - r)} ${r2(y)}a${r} ${r} 0 1 0 ${r2(2 * r)} 0a${r} ${r} 0 1 0 ${r2(-2 * r)} 0Z`
const ell = (x, y, rx, ry) => `M${r2(x - rx)} ${y}a${rx} ${ry} 0 1 0 ${r2(2 * rx)} 0a${rx} ${ry} 0 1 0 ${r2(-2 * rx)} 0Z`

// eight rays, each a capsule with a round cap, joined by soft valleys
function burst() {
  const RAYS = [], n = 8, w = 1.7, base = 5.4, tip = 7.6
  for (let i = 0; i < n; i++) RAYS.push(i * 45 - 67.5)
  let d = `M${P(RAYS[0], base, -w)}`
  RAYS.forEach((a, i) => {
    const tp = i % 2 ? tip - 0.9 : tip
    d += `L${P(a, tp, -w)}A${w} ${w} 0 0 1 ${P(a, tp, w)}L${P(a, base, w)}`
    const nx = RAYS[(i + 1) % n]
    d += `Q${P(a + 22.5, 4.9)} ${P(nx, base, -w)}`
  })
  return d + 'Z'
}
const BURST = burst()

export default function render() {
  const out = [
    ['path', { d: BURST, fill: SPLASH, 'fill-opacity': 0.72, stroke: 'none' }],
    ['path', { d: BURST, 'stroke-width': 1.8, class: 'wm-k' }],
    ['path', { d: disc(12, 12, 3.7), fill: BLOOM, 'stroke-width': 1.3, class: 'wm-a' }],
    ['path', { d: ell(9.75, 13.05, 0.65, 0.4) + ell(14.25, 13.05, 0.65, 0.4), fill: BLUSH, 'fill-opacity': 0.7, stroke: 'none' }],
    ['path', { d: disc(10.7, 11.6, 0.6) + disc(13.3, 11.6, 0.6), fill: FACE, stroke: 'none' }],
    ['path', { d: 'M11.3 12.9Q12 13.7 12.7 12.9', stroke: FACE, 'stroke-width': 0.6 }],
  ]
  for (const [c, a] of DOTS) {
    const t = a * Math.PI / 180
    out.push(['path', { d: disc(CX + 10.1 * Math.cos(t), CY + 10.1 * Math.sin(t), 1.3), fill: c, 'stroke-width': 0.9, class: 'wm-s' }])
  }
  return out
}
