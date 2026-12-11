// forge/hand/kawaii/holly.mjs: a holly sprig in colour: two spiky mint leaves fanning down-left and down-right with pale
// midribs, and three strawberry berries clustered where they meet (replaces dark hatched leaves and black berries).
const LEAF = 'var(--with-kawaii-fill-4, #45D99A)'
const BERRY = 'var(--with-kawaii-fill-1, #FF6FA5)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'

const r2 = n => Math.round(n * 100) / 100
const disc = (x, y, r) => `M${r2(x - r)} ${r2(y)}a${r} ${r} 0 1 0 ${r2(2 * r)} 0a${r} ${r} 0 1 0 ${r2(-2 * r)} 0Z`
// leaf frame: base (bx, by), unit axis toward the tip, length L
function leaf(bx, by, ang, L, w) {
  const t = ang * Math.PI / 180, ux = Math.cos(t), uy = Math.sin(t)
  const p = (s, o) => `${r2(bx + s * L * ux - o * uy)} ${r2(by + s * L * uy + o * ux)}`
  const side = sg => {
    const o = v => sg * v * w
    return [`Q${p(0.08, o(0.75))} ${p(0.2, o(1))}`, `Q${p(0.34, o(0.62))} ${p(0.48, o(1.05))}`,
      `Q${p(0.62, o(0.6))} ${p(0.76, o(0.85))}`, `Q${p(0.86, o(0.38))} ${p(1, 0)}`]
  }
  const a = side(1)
  // second side: walk from the tip back to the base (reverse of the mirrored side)
  const b = `Q${p(0.86, -0.38 * w)} ${p(0.76, -0.85 * w)}Q${p(0.62, -0.6 * w)} ${p(0.48, -1.05 * w)}Q${p(0.34, -0.62 * w)} ${p(0.2, -w)}Q${p(0.08, -0.75 * w)} ${p(0, 0)}`
  return { d: `M${p(0, 0)}${a.join('')}${b}Z`, vein: `M${p(0.18, 0)}L${p(0.78, 0)}` }
}
const L1 = leaf(11, 11.6, 148, 10.2, 3.2)
const L2 = leaf(13, 11.6, 32, 10.2, 3.2)
const BERRIES = disc(9.9, 9.3, 2.05) + disc(14.1, 9.3, 2.05) + disc(12, 6, 2.05)

export default function render() {
  return [
    ['path', { d: L1.d + L2.d, fill: LEAF, 'fill-opacity': 0.85, stroke: 'none' }],
    ['path', { d: L1.vein + L2.vein, stroke: SHINE, 'stroke-width': 0.9, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: L1.d + L2.d, 'stroke-width': 1.35, class: 'wm-k' }],
    ['path', { d: BERRIES, fill: BERRY, 'stroke-width': 1.3, class: 'wm-a' }],
    ['path', { d: disc(9.3, 8.6, 0.5) + disc(13.5, 8.6, 0.5) + disc(11.4, 5.3, 0.5), fill: SHINE, stroke: 'none', class: 'wm-shine' }],
  ]
}
