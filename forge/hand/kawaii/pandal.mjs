// forge/hand/kawaii/pandal.mjs: a festive pandal: a strawberry onion-dome top tier with a gold finial over a wide lemon
// canopy tier, a row of bunting pennants swinging beneath it, two peach pillars and a glowing diya in the middle on a
// base step; replaces the dark heavy tent.
const DOME = 'var(--with-kawaii-fill-1, #FF6FA5)'
const ROOF = 'var(--with-kawaii-fill-3, #FFD23A)'
const PILLAR = 'var(--with-kawaii-fill-2, #FF9A66)'
const FLAG = ['var(--with-kawaii-fill-4, #45D99A)', 'var(--with-kawaii-fill-5, #5AB4FF)', 'var(--with-kawaii-fill-6, #A98BFF)']
const FLAME = 'var(--with-kawaii-fill-3, #FFD23A)'
const LAMP = 'var(--with-kawaii-fill-2, #FF9A66)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const disc = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`

const TOP = 'M7 7.75C7 5.25 9.5 3.75 12 2.75C14.5 3.75 17 5.25 17 7.75Z'
const TIER = 'M2.5 11.25L5.5 7.75H18.5L21.5 11.25Z'
const PILLARS = 'M4.75 11.25H7.25V20.25H4.75ZM16.75 11.25H19.25V20.25H16.75Z'
const BASE = 'M3 20.25H21V21.5H3Z'
// three pennants hanging from the canopy edge between the pillars
const PENN = [[8.5, 0], [12, 1], [15.5, 2]].map(([x, i]) => [`M${x - 1.5} 11.25H${x + 1.5}L${x} 14Z`, i])
const DIYA = 'M9.5 17.75H14.5Q14 20.25 12 20.25Q10 20.25 9.5 17.75Z'
const FLAMED = 'M12 14C13 15.1 13.25 15.75 13.25 16.25C13.25 16.95 12.7 17.4 12 17.4C11.3 17.4 10.75 16.95 10.75 16.25C10.75 15.75 11 15.1 12 14Z'

export default function render() {
  return [
    ['path', { d: PILLARS, fill: PILLAR, 'fill-opacity': 0.75, 'stroke-width': 1.15, class: 'wm-k' }],
    ['path', { d: BASE, fill: PILLAR, 'fill-opacity': 0.5, 'stroke-width': 1.15, class: 'wm-k' }],
    ...PENN.map(([d, i]) => ['path', { d, fill: FLAG[i], 'fill-opacity': 0.9, 'stroke-width': 0.9, class: 'wm-a' }]),
    ['path', { d: TIER, fill: ROOF, 'fill-opacity': 0.85, stroke: 'none' }],
    ['path', { d: TOP, fill: DOME, 'fill-opacity': 0.75, stroke: 'none' }],
    ['path', { d: 'M9.25 6.5Q9.5 5.5 10.6 4.75M5 10.1L6 9', stroke: SHINE, 'stroke-width': 0.8, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: TIER + TOP + 'M12 2.75V1.5', 'stroke-width': 1.35, class: 'wm-k' }],
    ['path', { d: disc(12, 1.25, 0.75), fill: ROOF, 'stroke-width': 0.75, class: 'wm-k' }],
    ['path', { d: DIYA, fill: LAMP, 'fill-opacity': 0.9, 'stroke-width': 1.05, class: 'wm-k' }],
    ['path', { d: FLAMED, fill: FLAME, 'fill-opacity': 0.95, 'stroke-width': 0.85, class: 'wm-k' }],
  ]
}
