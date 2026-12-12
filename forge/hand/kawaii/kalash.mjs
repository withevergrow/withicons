// forge/hand/kawaii/kalash.mjs: a round lemon-brass kalash with a narrow neck and rim, a red kumkum band with white dots,
// four mint mango leaves fanned out of the mouth and a peach coconut on top; replaces the bowl-like pot with black leaves.
const POT = 'var(--with-kawaii-fill-3, #FFD23A)'
const LEAF = 'var(--with-kawaii-fill-4, #45D99A)'
const NUT = 'var(--with-kawaii-fill-2, #FF9A66)'
const BAND = 'var(--with-kawaii-accent, #FF5C6C)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const r2 = n => Math.round(n * 100) / 100
const disc = (x, y, r) => `M${r2(x - r)} ${y}a${r} ${r} 0 1 0 ${r2(2 * r)} 0a${r} ${r} 0 1 0 ${r2(-2 * r)} 0Z`

// pointed leaf from (x, y) at angle a (deg), length L, half-width w
const leaf = (x, y, a, L, w) => {
  const t = a * Math.PI / 180, ux = Math.cos(t), uy = Math.sin(t), nx = -uy * w, ny = ux * w
  const p = (k, s) => `${r2(x + ux * L * k + nx * s)} ${r2(y + uy * L * k + ny * s)}`
  return `M${x} ${y}C${p(0.3, 1.35)} ${p(0.75, 1)} ${p(1, 0)}C${p(0.75, -1)} ${p(0.3, -1.35)} ${x} ${y}Z`
}
const LEAVES = leaf(11, 9, -158, 8, 1.95) + leaf(11.5, 8.5, -122, 7.25, 1.85) + leaf(12.5, 8.5, -58, 7.25, 1.85) + leaf(13, 9, -22, 8, 1.95)
const BODY = 'M9.75 10.5C6.5 11.25 5 13.5 5 15.75C5 19.25 8 21.5 12 21.5C16 21.5 19 19.25 19 15.75C19 13.5 17.5 11.25 14.25 10.5Z'
const RIM = 'M8.5 8.75H15.5Q16.25 8.75 16.25 9.5V9.75Q16.25 10.5 15.5 10.5H8.5Q7.75 10.5 7.75 9.75V9.5Q7.75 8.75 8.5 8.75Z'
const NUTD = 'M12 1.5C14.25 2.75 15.25 4.75 15.25 6.25C15.25 7.9 13.75 9 12 9C10.25 9 8.75 7.9 8.75 6.25C8.75 4.75 9.75 2.75 12 1.5Z'
const BANDD = 'M5.25 14.25Q12 16 18.75 14.25L18.95 16.25Q12 18 5.05 16.25Z'

export default function render() {
  return [
    ['path', { d: LEAVES, fill: LEAF, 'fill-opacity': 0.9, 'stroke-width': 1.05, class: 'wm-a' }],
    ['path', { d: NUTD, fill: NUT, 'fill-opacity': 0.85, 'stroke-width': 1.2, class: 'wm-k' }],
    ['path', { d: BODY, fill: POT, 'fill-opacity': 0.8, stroke: 'none' }],
    ['path', { d: BANDD, fill: BAND, 'fill-opacity': 0.9, stroke: 'none' }],
    ['path', { d: disc(9, 15.6, 0.45) + disc(12, 16.05, 0.45) + disc(15, 15.6, 0.45), fill: SHINE, stroke: 'none' }],
    ['path', { d: 'M7 13.25Q7.75 12.25 9 11.75M10.5 4.75Q10.9 3.9 11.6 3.4', stroke: SHINE, 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: BODY, 'stroke-width': 1.5, class: 'wm-k' }],
    ['path', { d: RIM, fill: POT, 'fill-opacity': 0.95, 'stroke-width': 1.2, class: 'wm-k' }],
  ]
}
