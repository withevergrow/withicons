// forge/hand/kawaii/alpana.mjs: one clear alpana/kolam motif in colour: a six-petal strawberry lotus with pale mid-lines
// around a lemon heart, and a ring of six lavender dots set between the petal tips (replaces a noisy swirl cluster).
const PETAL = 'var(--with-kawaii-fill-1, #FF6FA5)'
const HEART = 'var(--with-kawaii-fill-3, #FFD23A)'
const DOT = 'var(--with-kawaii-fill-6, #A98BFF)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'

const CX = 12, CY = 12
const r2 = n => Math.round(n * 100) / 100
const P = (a, d, o) => {
  const t = a * Math.PI / 180, c = Math.cos(t), s = Math.sin(t)
  return `${r2(CX + d * c - o * s)} ${r2(CY + d * s + o * c)}`
}
const XY = (a, d) => { const t = a * Math.PI / 180; return [r2(CX + d * Math.cos(t)), r2(CY + d * Math.sin(t))] }
// rounded lotus petal: base on the heart, widest ~55% out, soft point at L
const petal = (a, L, w) =>
  `M${P(a, 2.2, 0)}C${P(a, 3.2, w * 1.1)} ${P(a, L * 0.78, w * 1.05)} ${P(a, L, 0)}C${P(a, L * 0.78, -w * 1.05)} ${P(a, 3.2, -w * 1.1)} ${P(a, 2.2, 0)}Z`
const disc = (x, y, r) => `M${r2(x - r)} ${y}a${r} ${r} 0 1 0 ${r2(2 * r)} 0a${r} ${r} 0 1 0 ${r2(-2 * r)} 0Z`

const PETALS = [-90, -30, 30, 90, 150, 210]
const DOTS = PETALS.map(a => a + 30)

export default function render() {
  const out = []
  const petals = PETALS.map(a => petal(a, 8.4, 2.35)).join('')
  out.push(['path', { d: petals, fill: PETAL, 'fill-opacity': 0.8, stroke: 'none' }])
  out.push(['path', { d: PETALS.map(a => `M${P(a, 4.4, 0)}L${P(a, 6.6, 0)}`).join(''), stroke: SHINE, 'stroke-width': 0.9, 'stroke-opacity': 0.9, class: 'wm-shine' }])
  out.push(['path', { d: petals, 'stroke-width': 1.05, class: 'wm-k' }])
  out.push(['path', { d: disc(12, 12, 2.2), fill: HEART, 'stroke-width': 1.05, class: 'wm-k' }])
  out.push(['path', { d: disc(12, 12, 0.7), fill: 'currentColor', stroke: 'none' }])
  out.push(['path', { d: DOTS.map(a => { const [x, y] = XY(a, 8.2); return disc(x, y, 1.3) }).join(''), fill: DOT, 'stroke-width': 0.9, class: 'wm-a' }])
  return out
}
