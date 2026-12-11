// forge/hand/kawaii/sky-lantern.mjs: a floating paper sky lantern: a tapered peach body with a glowing lemon middle panel
// between two ribs with a sleepy face, an open base with a short wire holding a little flame, and a sparkle (replaces a dark caged lantern).
import { sparkleD } from '../../styles/_kawaii-face.mjs'
const PAPER = 'var(--with-kawaii-fill-2, #FF9A66)'
const GLOW = 'var(--with-kawaii-fill-3, #FFD23A)'
const FLAME = 'var(--with-kawaii-fill-3, #FFD23A)'
const HOT = 'var(--with-kawaii-accent, #FF5C9A)'
const FACE = 'var(--with-kawaii-face, currentColor)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const BLUSH = 'var(--with-kawaii-blush, #FF6F9C)'
const SPARKLE = 'var(--with-kawaii-sparkle, #FFB627)'
const ell = (x, y, rx, ry) => `M${Math.round((x - rx) * 100) / 100} ${y}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`

const BODY = 'M5 4.4C6.6 2.2 15.4 2.2 17 4.4C17.8 5.6 17.6 7 17.4 8.4L16.3 14.6Q16 16.2 14.4 16.2H7.6Q6 16.2 5.7 14.6L4.6 8.4C4.4 7 4.2 5.6 5 4.4Z'
const PANEL = 'M8.4 2.9Q11 2.5 13.6 2.9L13 16.2H9Z'
const RIBS = 'M8.4 2.9L9 16.2M13.6 2.9L13 16.2'
const FLAME_D = 'M11 17.6C12.4 18.9 12.7 20.1 12.1 21Q11 21.9 9.9 21C9.3 20.1 9.6 18.9 11 17.6Z'

export default function render() {
  return [
    ['path', { d: BODY, fill: PAPER, 'fill-opacity': 0.72, stroke: 'none' }],
    ['path', { d: PANEL, fill: GLOW, 'fill-opacity': 0.9, stroke: 'none' }],
    ['path', { d: 'M6.4 8.4L6.1 6.2Q6.1 5.2 6.9 4.6', stroke: SHINE, 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: RIBS, 'stroke-width': 1.1, class: 'wm-k' }],
    ['path', { d: BODY, 'stroke-width': 2.1, class: 'wm-k' }],
    ['path', { d: ell(9.9, 11.4, 0.5, 0.32) + ell(12.1, 11.4, 0.5, 0.32), fill: BLUSH, 'fill-opacity': 0.6, stroke: 'none' }],
    ['path', { d: 'M9.6 9.6Q10.1 10.2 10.6 9.6M11.4 9.6Q11.9 10.2 12.4 9.6', stroke: FACE, 'stroke-width': 0.6 }],
    ['path', { d: 'M10.6 11.3Q11 11.8 11.4 11.3', stroke: FACE, 'stroke-width': 0.55 }],
    ['path', { d: 'M8.4 16.2L11 18.2L13.6 16.2', 'stroke-width': 1.2, class: 'wm-a' }],
    ['path', { d: FLAME_D, fill: FLAME, 'stroke-width': 1.3, class: 'wm-a' }],
    ['path', { d: 'M11 19.4C11.6 20 11.6 20.5 11.3 20.8Q11 21 10.7 20.8C10.4 20.5 10.4 20 11 19.4Z', fill: HOT, stroke: 'none', class: 'wm-a' }],
    ['path', { d: sparkleD(19.8, 17.2, 1.9) + sparkleD(20.6, 10.2, 1.1), fill: SPARKLE, stroke: 'none', class: 'wm-deco' }],
  ]
}
