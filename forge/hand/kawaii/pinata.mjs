// forge/hand/kawaii/pinata.mjs: a donkey pinata hanging from its string: rounded body in three pastel fringe bands with
// zigzag paper ruffles, a raised head with tall ears and the kawaii face, four short legs and a tassel tail.
const PINK = 'var(--with-kawaii-fill-1, #FF6FA5)'
const LEMON = 'var(--with-kawaii-fill-3, #FFD23A)'
const SKY = 'var(--with-kawaii-fill-5, #5AB4FF)'
const MINT = 'var(--with-kawaii-fill-4, #45D99A)'
const FACE = 'var(--with-kawaii-face, currentColor)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const BLUSH = 'var(--with-kawaii-blush, #FF6F9C)'
const SPARK = 'var(--with-kawaii-sparkle, #FFB627)'
const disc = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`
const ell = (x, y, rx, ry) => `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`
const zig = (y) => { let d = `M3.5 ${y}`; for (let x = 3.5, k = 0; x < 17.4; x += 1.4, k++) d += `L${Math.round((x + 1.4) * 100) / 100} ${k % 2 ? y : y + 0.7}`; return d }

// body + neck + head as one contour (head top-right)
const SIL = 'M5.6 9.6H12.8V6.6Q12.8 4.4 15 4.4H19Q21.4 4.4 21.4 6.8Q21.4 9.2 19 9.2H17.5V14.6Q17.5 16.6 15.5 16.6H5.6Q3.5 16.6 3.5 14.6V11.6Q3.5 9.6 5.6 9.6Z'
const TOP = 'M3.5 12V11.6Q3.5 9.6 5.6 9.6H12.8V6.6Q12.8 4.4 15 4.4H19Q21.4 4.4 21.4 6.8Q21.4 9.2 19 9.2H17.5V12Z'
const MIDB = 'M3.5 12H17.5V14.2H3.5Z'
const BOT = 'M3.5 14.2V14.6Q3.5 16.6 5.6 16.6H15.5Q17.5 16.6 17.5 14.6V14.2Z'
const EARS = 'M13.3 4.8Q12.2 0.9 14.1 0.7Q15.9 0.7 15.6 4.4M16.6 4.4Q16.6 0.9 18.5 1Q20.1 1.4 18.6 4.4'
const LEGS = 'M5.6 17.4V20.2M8.9 17.4V20.2M12.1 17.4V20.2M15.4 17.4V20.2'

export default function render() {
  return [
    ['path', { d: TOP + EARS, fill: PINK, 'fill-opacity': 0.62, stroke: 'none' }],
    ['path', { d: MIDB, fill: LEMON, 'fill-opacity': 0.75, stroke: 'none' }],
    ['path', { d: BOT, fill: SKY, 'fill-opacity': 0.6, stroke: 'none' }],
    ['path', { d: ell(15.4, 7.9, 0.7, 0.42) + ell(20, 7.9, 0.6, 0.42), fill: BLUSH, 'fill-opacity': 0.65, stroke: 'none' }],
    ['path', { d: 'M5.2 11.1H7.6', stroke: SHINE, 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: zig(11.7) + zig(13.9), stroke: MINT, 'stroke-width': 1.1 }],
    ['path', { d: SIL + EARS + 'M3.5 11.2Q1.8 11.6 1.6 13.6', 'stroke-width': 1.9, class: 'wm-k' }],
    ['path', { d: LEGS, 'stroke-width': 2.4, class: 'wm-k' }],
    ['path', { d: 'M1 14.2L1.6 13.4L2.3 14.4', 'stroke-width': 1.2, class: 'wm-k' }],
    ['path', { d: 'M9 3V9.6', 'stroke-width': 1.3, class: 'wm-a' }],
    ['path', { d: disc(16.2, 6.6, 0.62) + disc(19, 6.6, 0.62), fill: FACE, stroke: 'none' }],
    ['path', { d: 'M17.1 7.8Q17.6 8.3 18.1 7.8', stroke: FACE, 'stroke-width': 0.6 }],
    ['path', { d: disc(16, 6.38, 0.22) + disc(18.8, 6.38, 0.22), fill: SHINE, stroke: 'none', class: 'wm-shine' }],
    ['path', { d: disc(9, 2.2, 0.8), 'stroke-width': 1.1, class: 'wm-a' }],
    ['path', { d: 'M3.6 2.3l.3 1 1 .3-1 .3-.3 1-.3-1-1-.3 1-.3Z', fill: SPARK, stroke: 'none', class: 'wm-deco' }],
  ]
}
