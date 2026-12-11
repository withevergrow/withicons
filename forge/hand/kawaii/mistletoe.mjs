// forge/hand/kawaii/mistletoe.mjs: a hanging mistletoe sprig: a strawberry bow on top, a short stem, two oval mint leaves
// fanning down-left and down-right, and three white berries at the joint (replaces a sprig that read as a stick figure).
const LEAF = 'var(--with-kawaii-fill-4, #45D99A)'
const BOW = 'var(--with-kawaii-fill-1, #FF6FA5)'
const BERRY = 'var(--with-kawaii-shine, #FFFFFF)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const BLUSH = 'var(--with-kawaii-blush, #FF6F9C)'
const r2 = n => Math.round(n * 100) / 100
const disc = (x, y, r) => `M${r2(x - r)} ${r2(y)}a${r} ${r} 0 1 0 ${r2(2 * r)} 0a${r} ${r} 0 1 0 ${r2(-2 * r)} 0Z`
// oval leaf from base (bx, by) along angle ang, length L, half-width w
function leaf(bx, by, ang, L, w) {
  const t = ang * Math.PI / 180, ux = Math.cos(t), uy = Math.sin(t)
  const p = (s, o) => `${r2(bx + s * L * ux - o * uy)} ${r2(by + s * L * uy + o * ux)}`
  return {
    d: `M${p(0, 0)}C${p(0.12, w * 1.05)} ${p(0.8, w * 1.25)} ${p(1, 0)}C${p(0.8, -w * 1.25)} ${p(0.12, -w * 1.05)} ${p(0, 0)}Z`,
    vein: `M${p(0.25, 0)}L${p(0.72, 0)}`,
  }
}
const L1 = leaf(11.3, 10.8, 124, 10.4, 3.2)
const L2 = leaf(12.7, 10.8, 56, 10.4, 3.2)
const BOW_D = 'M12 4.8C10.2 2.2 6.6 2.4 7 4.8C7.4 6.8 10.4 6.2 12 4.8ZM12 4.8C13.8 2.2 17.4 2.4 17 4.8C16.6 6.8 13.6 6.2 12 4.8Z'
const BERRIES = disc(10.25, 11.3, 1.75) + disc(13.75, 11.3, 1.75) + disc(12, 14.1, 1.75)

export default function render() {
  return [
    ['path', { d: L1.d + L2.d, fill: LEAF, 'fill-opacity': 0.85, stroke: 'none' }],
    ['path', { d: L1.vein + L2.vein, stroke: SHINE, 'stroke-width': 0.9, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: L1.d + L2.d + 'M12 5.8V9.2', 'stroke-width': 1.35, class: 'wm-k' }],
    ['path', { d: BOW_D, fill: BOW, 'fill-opacity': 0.9, 'stroke-width': 1.2, class: 'wm-k' }],
    ['path', { d: BERRIES, fill: BERRY, 'stroke-width': 0.85, class: 'wm-s' }],
    ['path', { d: disc(9.8, 10.8, 0.5) + disc(13.3, 10.8, 0.5) + disc(11.55, 13.6, 0.5), fill: BLUSH, 'fill-opacity': 0.7, stroke: 'none', class: 'wm-s' }],
  ]
}
