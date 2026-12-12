// forge/hand/kawaii/rakhi.mjs: a rakhi bracelet seen flat: a centred lemon medallion with a scalloped rim and a strawberry
// flower jewel, and two thread tails curving out to left and right ending in little beads (replaces a tangled knot).
const MEDAL = 'var(--with-kawaii-fill-3, #FFD23A)'
const FLOWER = 'var(--with-kawaii-fill-1, #FF6FA5)'
const THREAD = 'var(--with-kawaii-fill-1, #FF6FA5)'
const BEAD = 'var(--with-kawaii-fill-6, #A98BFF)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'

const r2 = n => Math.round(n * 100) / 100
const disc = (x, y, r) => `M${r2(x - r)} ${r2(y)}a${r} ${r} 0 1 0 ${r2(2 * r)} 0a${r} ${r} 0 1 0 ${r2(-2 * r)} 0Z`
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
const RIM = scallop(12, 11.4, 5.3, 10, 0.62, -90)
const PETALS = [0, 72, 144, 216, 288].map(a => { const t = (a - 90) * Math.PI / 180; return disc(12 + 1.6 * Math.cos(t), 11.4 + 1.6 * Math.sin(t), 1.05) }).join('')
const TAILS = 'M6.7 12.2C5 13.6 3.4 13.4 2.4 11.8M17.3 12.2C19 13.6 20.6 13.4 21.6 11.8'
const TASSELS = 'M2.2 12.4L1.8 15.6M21.8 12.4L22.2 15.6'

export default function render() {
  return [
    ['path', { d: TAILS + TASSELS, 'stroke-width': 2.25, class: 'wm-k' }],
    ['path', { d: TAILS + TASSELS, stroke: THREAD, 'stroke-width': 1.1 }],
    ['path', { d: disc(2.3, 11.6, 1.2) + disc(21.7, 11.6, 1.2), fill: BEAD, 'stroke-width': 0.85, class: 'wm-k' }],
    ['path', { d: RIM, fill: MEDAL, 'fill-opacity': 0.8, 'stroke-width': 1.5, class: 'wm-k' }],
    ['path', { d: PETALS, fill: FLOWER, stroke: 'none' }],
    ['path', { d: disc(12, 11.4, 0.95), fill: SHINE, 'stroke-width': 0.7, class: 'wm-s' }],
    ['path', { d: 'M8.4 9.4Q8.9 8.2 10 7.6', stroke: SHINE, 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
  ]
}
