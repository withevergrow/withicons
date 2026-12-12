// forge/hand/kawaii/toran.mjs: a door-hanging toran: a rope bar with knotted ends and five hangings alternating mint mango
// leaves and orange marigolds, each marigold trailing a small pink tassel; replaces the three thin plain leaves.
const LEAF = 'var(--with-kawaii-fill-4, #45D99A)'
const BLOOM = 'var(--with-kawaii-fill-2, #FF9A66)'
const HEART = 'var(--with-kawaii-fill-3, #FFD23A)'
const TASSEL = 'var(--with-kawaii-accent, #FF5C9A)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const r2 = n => Math.round(n * 100) / 100
const disc = (x, y, r) => `M${r2(x - r)} ${y}a${r} ${r} 0 1 0 ${r2(2 * r)} 0a${r} ${r} 0 1 0 ${r2(-2 * r)} 0Z`

// hanging mango leaf: top (x, y), length L, half-width w
const leaf = (x, y, L, w) =>
  `M${x} ${y}C${r2(x + w * 1.35)} ${r2(y + L * 0.3)} ${r2(x + w)} ${r2(y + L * 0.75)} ${x} ${r2(y + L)}C${r2(x - w)} ${r2(y + L * 0.75)} ${r2(x - w * 1.35)} ${r2(y + L * 0.3)} ${x} ${y}Z`
// marigold: scalloped disc of 8 petals
const bloom = (cx, cy, r) => {
  let d = ''
  for (let i = 0; i < 8; i++) {
    const a0 = i * 45 * Math.PI / 180, a1 = (i + 1) * 45 * Math.PI / 180, am = (a0 + a1) / 2
    const p0 = [cx + r * 0.82 * Math.cos(a0), cy + r * 0.82 * Math.sin(a0)]
    const p1 = [cx + r * 0.82 * Math.cos(a1), cy + r * 0.82 * Math.sin(a1)]
    const c = [cx + r * 1.22 * Math.cos(am), cy + r * 1.22 * Math.sin(am)]
    d += (i ? '' : `M${r2(p0[0])} ${r2(p0[1])}`) + `Q${r2(c[0])} ${r2(c[1])} ${r2(p1[0])} ${r2(p1[1])}`
  }
  return d + 'Z'
}

const LEAVES = leaf(4.25, 5.75, 12.5, 2.05) + leaf(12, 5.75, 15, 2.2) + leaf(19.75, 5.75, 12.5, 2.05)
const BLOOMS = bloom(8.1, 8, 2.55) + bloom(15.9, 8, 2.55)
const TASS = 'M8.1 10.5V14M15.9 10.5V14'
const TDROP = 'M8.1 13.5C9.1 14.75 9.25 15.6 9.25 16.25Q9.25 17.5 8.1 17.5Q6.95 17.5 6.95 16.25C6.95 15.6 7.1 14.75 8.1 13.5Z' +
  'M15.9 13.5C16.9 14.75 17.05 15.6 17.05 16.25Q17.05 17.5 15.9 17.5Q14.75 17.5 14.75 16.25C14.75 15.6 14.9 14.75 15.9 13.5Z'

export default function render() {
  return [
    ['path', { d: LEAVES, fill: LEAF, 'fill-opacity': 0.85, 'stroke-width': 1.05, class: 'wm-a' }],
    ['path', { d: 'M4.25 10.5V14.5M12 11V17M19.75 10.5V14.5', stroke: SHINE, 'stroke-width': 0.75, 'stroke-opacity': 0.85, class: 'wm-shine' }],
    ['path', { d: TASS, 'stroke-width': 0.85, class: 'wm-a' }],
    ['path', { d: TDROP, fill: TASSEL, 'fill-opacity': 0.9, 'stroke-width': 0.85, class: 'wm-a' }],
    ['path', { d: BLOOMS, fill: BLOOM, 'fill-opacity': 0.9, 'stroke-width': 1.05, class: 'wm-a' }],
    ['path', { d: disc(8.1, 8, 0.95) + disc(15.9, 8, 0.95), fill: HEART, stroke: 'none', class: 'wm-a' }],
    ['path', { d: 'M2.5 5H21.5', 'stroke-width': 1.65, class: 'wm-k' }],
    ['path', { d: disc(2.25, 5, 1.2) + disc(21.75, 5, 1.2), fill: HEART, 'stroke-width': 0.9, class: 'wm-k' }],
  ]
}
