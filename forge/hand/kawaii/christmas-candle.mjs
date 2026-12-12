// forge/hand/kawaii/christmas-candle.mjs: a chunky strawberry candle with a sleepy-happy face and a lemon teardrop flame,
// a short wick, and a small mint holly sprig with two red berries at its foot; fewer, bolder parts than the generated one.
import { sparkleD } from '../../styles/_kawaii-face.mjs'
const WAX = 'var(--with-kawaii-fill-1, #FF6FA5)'
const FLAME = 'var(--with-kawaii-fill-3, #FFD23A)'
const CORE = 'var(--with-kawaii-fill-2, #FF9A66)'
const LEAF = 'var(--with-kawaii-fill-4, #45D99A)'
const BERRY = 'var(--with-kawaii-accent, #FF5C6C)'
const FACE = 'var(--with-kawaii-face, currentColor)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const SPARKLE = 'var(--with-kawaii-sparkle, #FFB627)'
const r2 = n => Math.round(n * 100) / 100
// pointed leaf from base (x, y) to tip (tx, ty), half-width w
const leaf = (x, y, tx, ty, w) => {
  const dx = tx - x, dy = ty - y, L = Math.hypot(dx, dy), nx = -dy / L * w, ny = dx / L * w
  const p = (t, s) => `${r2(x + dx * t + nx * s)} ${r2(y + dy * t + ny * s)}`
  return `M${x} ${y}C${p(0.25, 1.35)} ${p(0.75, 1.1)} ${tx} ${ty}C${p(0.75, -1.1)} ${p(0.25, -1.35)} ${x} ${y}Z`
}
const HOLLY = leaf(12, 19.75, 4.75, 17.75, 2.2) + leaf(12, 19.75, 19.25, 17.75, 2.2)
const VEIN = 'M10.25 19.25L7 18.6M13.75 19.25L17 18.6'
const disc = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`

const BODY = 'M8.25 20V11.25Q8.25 9.5 10 9.5H14Q15.75 9.5 15.75 11.25V20'
const DRIP = 'M8.25 12.25Q8.25 9.5 10 9.5H14Q15.75 9.5 15.75 11.25V12.5Q15 13.25 14.25 12.5V11.75Q13.5 11.25 12.75 11.75V13Q12 14 11.25 13V11.75Q10 11.5 9.5 12.25Q8.9 13 8.25 12.25Z'
const FLAMED = 'M12 2.25C13.75 4.25 14.25 5.5 14.25 6.25C14.25 7.5 13.25 8.25 12 8.25C10.75 8.25 9.75 7.5 9.75 6.25C9.75 5.5 10.25 4.25 12 2.25Z'
// holly leaves: soft three-lobed, pointing out left and right from the base centre

export default function render() {
  return [
    ['path', { d: BODY + 'Z', fill: WAX, 'fill-opacity': 0.72, stroke: 'none' }],
    ['path', { d: DRIP, fill: SHINE, 'fill-opacity': 0.85, stroke: 'none' }],
    ['path', { d: 'M9.6 14.5V17.5', stroke: SHINE, 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: BODY + 'M12 9.5V8.25', 'stroke-width': 1.5, class: 'wm-k' }],
    ['path', { d: disc(10.6, 14.75, 0.62) + disc(13.4, 14.75, 0.62), fill: FACE, stroke: 'none' }],
    ['path', { d: 'M11.4 15.75Q12 16.3 12.6 15.75', stroke: FACE, 'stroke-width': 0.6 }],
    ['path', { d: 'M9.4 16.1a.7 .42 0 1 0 1.4 0a.7 .42 0 1 0 -1.4 0ZM13.2 16.1a.7 .42 0 1 0 1.4 0a.7 .42 0 1 0 -1.4 0Z', fill: 'var(--with-kawaii-blush, #FF6F9C)', 'fill-opacity': 0.7, stroke: 'none' }],
    ['path', { d: FLAMED, fill: FLAME, 'fill-opacity': 0.95, 'stroke-width': 1.2, class: 'wm-a' }],
    ['path', { d: 'M12 4.75C12.75 5.6 13 6.1 13 6.5C13 7 12.55 7.3 12 7.3C11.45 7.3 11 7 11 6.5C11 6.1 11.25 5.6 12 4.75Z', fill: CORE, stroke: 'none', class: 'wm-a' }],
    ['path', { d: HOLLY, fill: LEAF, 'fill-opacity': 0.9, stroke: 'none' }],
    ['path', { d: VEIN, stroke: SHINE, 'stroke-width': 0.8, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: HOLLY, 'stroke-width': 1.05, class: 'wm-k' }],
    ['path', { d: disc(10.85, 18.6, 1.3) + disc(13.15, 18.6, 1.3), fill: BERRY, 'stroke-width': 1, class: 'wm-k' }],
    ['path', { d: disc(10.5, 18.2, 0.35) + disc(12.8, 18.2, 0.35), fill: SHINE, stroke: 'none', class: 'wm-shine' }],
    ['path', { d: sparkleD(18.25, 5, 1.5), fill: SPARKLE, stroke: 'none', class: 'wm-deco' }],
  ]
}
