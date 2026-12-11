// forge/hand/kawaii/regex.mjs: the .* of a regular expression set together on a lavender sticker plate: a fat ink dot
// beside a chunky six-armed asterisk, with a small twinkle; replaces the sparse floating asterisk and speck.
import { sparkleD } from '../../styles/_kawaii-face.mjs'
const PLATE = 'var(--with-kawaii-fill-6, #A98BFF)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const SPARKLE = 'var(--with-kawaii-sparkle, #FFB627)'
const BOX = 'M6 4.5H18A3.5 3.5 0 0 1 21.5 8V16A3.5 3.5 0 0 1 18 19.5H6A3.5 3.5 0 0 1 2.5 16V8A3.5 3.5 0 0 1 6 4.5Z'
const disc = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`
// asterisk centre and arm length
const AX = 14.25, AY = 11.25, L = 3.6
const r2 = n => Math.round(n * 100) / 100
const STAR = [90, 30, 150].map(a => {
  const t = a * Math.PI / 180, dx = r2(L * Math.cos(t)), dy = r2(L * Math.sin(t))
  return `M${r2(AX - dx)} ${r2(AY - dy)}L${r2(AX + dx)} ${r2(AY + dy)}`
}).join('')

export default function render() {
  return [
    ['path', { d: BOX, fill: PLATE, 'fill-opacity': 0.5, stroke: 'none' }],
    ['path', { d: 'M5 7.6Q5.2 6.9 6 6.85', stroke: SHINE, 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: BOX, 'stroke-width': 1.7, class: 'wm-k' }],
    ['path', { d: STAR, 'stroke-width': 1.8, class: 'wm-k' }],
    ['path', { d: disc(7.75, 14.25, 1.55), fill: 'currentColor', stroke: 'none', class: 'wm-a' }],
    ['path', { d: sparkleD(20.6, 3.2, 1.5), fill: SPARKLE, stroke: 'none', class: 'wm-deco' }],
  ]
}
