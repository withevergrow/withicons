// forge/hand/kawaii/snake.mjs: a chubby green snake slithering in a fat S wave (tail tapering at left) that rises into a
// big round head with the kawaii face, blush and a red forked tongue; a pale yellow belly stripe runs along the body.
import { parsePath, ribbon, setD, circle } from '../../kernel/geom.mjs'
import { solid, roundStrokeSet, unionSets, normalize } from '../../kernel/bool.mjs'
const BODY = 'var(--with-kawaii-fill-4, #45D99A)'
const BELLY = 'var(--with-kawaii-fill-3, #FFD23A)'
const TONGUE = 'var(--with-kawaii-fill-1, #FF5C6C)'
const FACE = 'var(--with-kawaii-face, currentColor)'
const SHINE = 'var(--with-kawaii-shine, #FFFFFF)'
const BLUSH = 'var(--with-kawaii-blush, #FF6F9C)'
const disc = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`
const ell = (x, y, rx, ry) => `M${x - rx} ${y}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`

// centreline from the neck (under the head) down through the S wave to the tail tip
const CL = 'M17.2 9.6C17.2 12.8 17.8 18.6 13.4 18.6C9.4 18.6 10.2 12 6.4 12C4 12 3 14.6 2.6 17.4'
const HX = 16.4, HY = 6.4, HR = 4.3, W = 5

export default function render() {
  const P = parsePath(CL)[0].pts
  const taper = (t, i, u) => u < 0.58 ? W : W - (W - 1) * Math.pow((u - 0.58) / 0.42, 1.2)
  const body = unionSets([solid(ribbon(P, taper)), normalize(circle(HX, HY, HR, 0.15))])
  const D = setD(body, 0.03)
  const S = P.slice(Math.round(P.length * 0.14), Math.round(P.length * 0.82))
  const stripe = setD(roundStrokeSet(S, 1), 0.03)
  return [
    ['path', { d: D, fill: BODY, 'fill-opacity': 0.7, stroke: 'none' }],
    ['path', { d: stripe, fill: BELLY, 'fill-opacity': 0.9, stroke: 'none' }],
    ['path', { d: ell(13.9, 8, 0.8, 0.5) + ell(18.9, 8, 0.8, 0.5), fill: BLUSH, 'fill-opacity': 0.65, stroke: 'none' }],
    ['path', { d: 'M13.2 4.2Q14 3 15.6 2.8', stroke: SHINE, 'stroke-width': 0.85, 'stroke-opacity': 0.9, class: 'wm-shine' }],
    ['path', { d: D, 'stroke-width': 1.8, class: 'wm-k' }],
    ['path', { d: disc(14.8, 6.4, 0.75) + disc(18, 6.4, 0.75), fill: FACE, stroke: 'none' }],
    ['path', { d: 'M16.4 8.4V9.6M16.4 9.6L15.9 10.2M16.4 9.6L16.9 10.2', stroke: TONGUE, 'stroke-width': 0.75 }],
    ['path', { d: 'M15.5 7.9Q16.4 8.8 17.3 7.9', stroke: FACE, 'stroke-width': 0.6 }],
    ['path', { d: disc(14.55, 6.15, 0.25) + disc(17.75, 6.15, 0.25), fill: SHINE, stroke: 'none', class: 'wm-shine' }],
  ]
}
