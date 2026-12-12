// forge/hand/kawaii/hockey.mjs: a chunky peach hockey stick (shaft from the top right down to a wide hooked blade with
// lavender tape) and a fat lavender puck with a smiling face (wm-a, it slides) on a short ice-shadow line.
import { parsePath, setD } from '../../kernel/geom.mjs'
import { roundStrokeSet, unionSets, intersectSets, normalize } from '../../kernel/bool.mjs'
const STICK = 'var(--with-kawaii-fill-2, #FF9A66)'
const TAPE = 'var(--with-kawaii-fill-6, #A98BFF)'
const PUCK = 'var(--with-kawaii-fill-6, #A98BFF)'
const FACE = 'var(--with-kawaii-face, currentColor)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const BLUSH = 'var(--with-kawaii-blush, #FF6F9C)'
const disc = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`
const ell = (x, y, rx, ry) => `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`

const BLADE = 'M3.6 16.4H9.4L11 19Q11.2 20.6 9.6 20.6H3.6Q1.8 20.6 1.8 18.5Q1.8 16.4 3.6 16.4Z'
const PUCK_TOP = ell(17.6, 15.6, 3.9, 1.6)
const PUCK_D = 'M13.7 15.6V18.4A3.9 1.6 0 0 0 21.5 18.4V15.6A3.9 1.6 0 0 1 13.7 15.6Z'

export default function render() {
  const shaft = roundStrokeSet(parsePath('M16.2 3.2L10.4 17.4')[0].pts, 3)
  const stick = unionSets([shaft, normalize(parsePath(BLADE)[0].pts)])
  const S = setD(stick, 0.03)
  const tape = setD(intersectSets(stick, normalize([[1, 16.3], [7.4, 16.3], [7.4, 21], [1, 21]])), 0.03)
  return [
    ['path', { d: S, fill: STICK, 'fill-opacity': 0.72, stroke: 'none' }],
    ['path', { d: tape, fill: TAPE, 'fill-opacity': 0.75, stroke: 'none' }],
    ['path', { d: 'M14.6 5.4L12.4 10.8', stroke: SHINE, 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: S, 'stroke-width': 1.5, class: 'wm-k' }],
    ['path', { d: 'M5 17.2V19.8', 'stroke-width': 0.85, class: 'wm-k' }],
    ['path', { d: 'M12.6 21.6H22.4', 'stroke-width': 1, 'stroke-opacity': 0.45, class: 'wm-shadow' }],
    ['path', { d: PUCK_D + PUCK_TOP, fill: PUCK, 'fill-opacity': 0.62, stroke: 'none', class: 'wm-a' }],
    ['path', { d: ell(15.2, 18.9, 0.6, 0.36) + ell(20, 18.9, 0.6, 0.36), fill: BLUSH, 'fill-opacity': 0.7, stroke: 'none', class: 'wm-a' }],
    ['path', { d: PUCK_D + PUCK_TOP, 'stroke-width': 1.35, class: 'wm-a' }],
    ['path', { d: disc(16.4, 18.1, 0.55) + disc(18.8, 18.1, 0.55), fill: FACE, stroke: 'none', class: 'wm-a' }],
    ['path', { d: 'M17.15 19.1Q17.6 19.55 18.05 19.1', stroke: FACE, 'stroke-width': 0.55, class: 'wm-a' }],
  ]
}
