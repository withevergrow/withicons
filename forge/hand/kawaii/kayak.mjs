// forge/hand/kawaii/kayak.mjs: a long pointed peach kayak in top view with a dark cockpit oval and a smiling face on
// the bow deck, crossed by a diagonal double-bladed paddle with baby-blue blades (wm-a, it strokes).
const HULL = 'var(--with-kawaii-fill-2, #FF9A66)'
const BLADE = 'var(--with-kawaii-fill-5, #5AB4FF)'
const FACE = 'var(--with-kawaii-face, currentColor)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const BLUSH = 'var(--with-kawaii-blush, #FF6F9C)'
const r2 = n => Math.round(n * 100) / 100
const disc = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`
const ell = (x, y, rx, ry) => `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`
// blade: a rounded leaf along the paddle axis (unit a), centred at c
const blade = (cx, cy, ax, ay, L, W) => {
  const p = (u, v) => `${r2(cx + ax * u - ay * v)} ${r2(cy + ay * u + ax * v)}`
  return `M${p(-L, 0)}C${p(-L, -W)} ${p(L * 0.4, -W * 1.15)} ${p(L, 0)}C${p(L * 0.4, W * 1.15)} ${p(-L, W)} ${p(-L, 0)}Z`
}
const HULL_D = 'M1.5 13.5C6 8.6 18 8.6 22.5 13.5C18 18.4 6 18.4 1.5 13.5Z'
const COCK = ell(7.4, 13.5, 2.3, 1.5)
const K = Math.SQRT1_2
const BLADES = blade(18.7, 5.3, -K, K, 2.7, 1.5) + blade(5.3, 18.7, K, -K, 2.7, 1.5)

export default function render() {
  return [
    ['path', { d: HULL_D, fill: HULL, 'fill-opacity': 0.72, stroke: 'none' }],
    ['path', { d: COCK, fill: 'currentColor', 'fill-opacity': 0.85, stroke: 'none' }],
    ['path', { d: BLADES, fill: BLADE, 'fill-opacity': 0.72, stroke: 'none', class: 'wm-a' }],
    ['path', { d: ell(15.1, 14.5, 0.65, 0.4) + ell(19.7, 14.5, 0.6, 0.38), fill: BLUSH, 'fill-opacity': 0.7, stroke: 'none' }],
    ['path', { d: 'M10.4 10.6Q12.4 10.2 14.2 10.4', stroke: SHINE, 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: HULL_D, 'stroke-width': 1.5, class: 'wm-k' }],
    ['path', { d: COCK, 'stroke-width': 1.05, class: 'wm-k' }],
    ['path', { d: 'M7.2 16.8L16.8 7.2', 'stroke-width': 1.35, class: 'wm-a' }],
    ['path', { d: BLADES, 'stroke-width': 1.3, class: 'wm-a' }],
    ['path', { d: disc(16.2, 13.1, 0.62) + disc(18.6, 13.1, 0.62), fill: FACE, stroke: 'none' }],
    ['path', { d: 'M16.9 14.2Q17.4 14.7 17.9 14.2', stroke: FACE, 'stroke-width': 0.55 }],
  ]
}
