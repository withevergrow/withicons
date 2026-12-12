// forge/hand/kawaii/spider-web.mjs: an open spider web, six radials and three sagging rings over a pale lavender tint,
// hung from a top thread, with one tiny baby-blue spider (face, blush, six legs) resting on it; replaces the dark net disc.
const TINT = 'var(--with-kawaii-fill-6, #A98BFF)'
const SPIDER = 'var(--with-kawaii-fill-5, #5AB4FF)'
const FACE = 'var(--with-kawaii-face, currentColor)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const BLUSH = 'var(--with-kawaii-blush, #FF6F9C)'
const r2 = n => Math.round(n * 100) / 100
const disc = (x, y, r) => `M${r2(x - r)} ${y}a${r} ${r} 0 1 0 ${r2(2 * r)} 0a${r} ${r} 0 1 0 ${r2(-2 * r)} 0Z`

const CX = 11.25, CY = 12.25, R = 9.25
const ANG = [-90, -30, 30, 90, 150, 210]
const pt = (a, r) => { const t = a * Math.PI / 180; return [r2(CX + r * Math.cos(t)), r2(CY + r * Math.sin(t))] }
const ring = (r, sag = 0.8) => {
  let d = ''
  ANG.forEach((a, i) => {
    const p = pt(a, r), q = pt(ANG[(i + 1) % 6], r), c = pt(a + 30, r * sag)
    d += (i ? '' : `M${p[0]} ${p[1]}`) + `Q${c[0]} ${c[1]} ${q[0]} ${q[1]}`
  })
  return d + 'Z'
}
const RADIALS = ANG.map(a => { const p = pt(a, R); return `M${CX} ${CY}L${p[0]} ${p[1]}` }).join('')

// spider sitting lower right
const SX = 18.25, SY = 18.5
const LEGS = 'M16.35 17.35Q15.35 16.65 15.15 15.65M16.15 18.65H14.65M16.45 19.85Q15.55 20.45 15.35 21.35' +
  'M20.15 17.35Q21.15 16.65 21.35 15.65M20.35 18.65H21.85M20.05 19.85Q20.95 20.45 21.15 21.35'

export default function render() {
  return [
    ['path', { d: ring(R), fill: TINT, 'fill-opacity': 0.22, stroke: 'none' }],
    ['path', { d: RADIALS + ring(3.75, 0.84) + ring(6.6, 0.84), 'stroke-width': 0.75, class: 'wm-k' }],
    ['path', { d: ring(R) + `M${CX} 0.75V3`, 'stroke-width': 1.3, class: 'wm-k' }],
    ['path', { d: LEGS, 'stroke-width': 0.85, class: 'wm-a' }],
    ['path', { d: disc(SX, SY, 2.3), fill: SPIDER, 'fill-opacity': 0.9, 'stroke-width': 1.05, class: 'wm-a' }],
    ['path', { d: disc(17.55, 18.35, 0.42) + disc(18.95, 18.35, 0.42), fill: FACE, stroke: 'none', class: 'wm-a' }],
    ['path', { d: 'M16.95 19.25a.45 .28 0 1 0 .9 0a.45 .28 0 1 0 -.9 0ZM18.65 19.25a.45 .28 0 1 0 .9 0a.45 .28 0 1 0 -.9 0Z', fill: BLUSH, 'fill-opacity': 0.7, stroke: 'none', class: 'wm-a' }],
    ['path', { d: 'M17.05 17.65Q17.35 17.05 17.95 16.9', stroke: SHINE, 'stroke-width': 0.6, 'stroke-opacity': 0.9, class: 'wm-shine' }],
  ]
}
