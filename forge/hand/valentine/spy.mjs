// forge/hand/valentine/spy.mjs — a little undercover sweetheart: pink fedora with a chocolate band and a lowered snap brim over a cream face with a slim plum domino mask, sideways-glancing eyes and a smirk; the generated one was a hat on two heavy brown lens discs.
import { C, heartD } from '../../styles/_valentine-core.mjs'

const halo = (d, cls = 'wm-k') => ['path', { d, fill: 'none', stroke: C.c4, 'stroke-width': 1.82, 'stroke-linejoin': 'round', class: cls }]
const body = (d, fill, cls = 'wm-k', w = 0.72) => ['path', { d, fill, stroke: C.ink, 'stroke-width': w, 'stroke-linejoin': 'round', class: cls }]
const shine = (d, cls = 'wm-shine') => ['path', { d, fill: 'none', stroke: C.shine, 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.9, class: cls }]
const shade = (d, o = 0.5) => ['path', { d, fill: C.shadow, 'fill-opacity': o, class: 'wm-shadow' }]
const lin = (id, x1, y1, x2, y2, a = C.c1, b = C.c2) => ['linearGradient', { id, x1, y1, x2, y2, gradientUnits: 'userSpaceOnUse' }, [
  ['stop', { offset: 0, 'stop-color': a }], ['stop', { offset: 0.4, 'stop-color': a }], ['stop', { offset: 1, 'stop-color': b }]]]

const G = 'url(#wg-valentine-spy-0)'
// fedora crown with a pinched front dent
const CROWN = 'M6.75 10.5L7.5 5.75C7.75 4.25 8.75 3.5 10 3.75L12 4.5L14 3.75C15.25 3.5 16.25 4.25 16.5 5.75L17.25 10.5Z'
const BAND = 'M7.15 8H16.85L17.25 10.5H6.75Z'
// lowered snap brim: wide, dipping at the front
const BRIM = 'M2 11C4.5 9.5 19.5 9.5 22 11C22.25 12 21.5 12.5 20.5 12.4C17 12 15 13.25 12 13.25C9 13.25 7 12 3.5 12.4C2.5 12.5 1.75 12 2 11Z'
// the face below the brim
const FACE = 'M7 11.5C7 17.5 9 21.25 12 21.25C15 21.25 17 17.5 17 11.5Z'
// slim domino mask bar across the eyes (plate A)
const MASK = 'M6 14C8 13.25 10.5 13.5 12 14.25C13.5 13.5 16 13.25 18 14C18.75 14.25 18.75 15.5 18 16C16.5 17 14 17 13 16C12.5 15.5 11.5 15.5 11 16C10 17 7.5 17 6 16C5.25 15.5 5.25 14.25 6 14Z'
const eye = cx => `M${cx - 1.25} 15C${cx - 0.6} 14.4 ${cx + 0.6} 14.4 ${cx + 1.25} 15C${cx + 0.6} 15.5 ${cx - 0.6} 15.5 ${cx - 1.25} 15Z`

export default function render() {
  return [
    ['defs', {}, [lin('wg-valentine-spy-0', 10, 3.5, 14, 13)]],
    halo(FACE),
    halo(CROWN),
    halo(BRIM),
    halo(MASK, 'wm-a'),
    ['path', { d: heartD(3.5, 5, 1.3, -12), fill: C.c2, stroke: C.ink, 'stroke-width': 0.45, 'stroke-linejoin': 'round', class: 'wm-deco' }],
    // face
    body(FACE, C.c4),
    shade('M7.1 12.5C9 13.4 15 13.4 16.9 12.5L16.85 13.4C15 14.2 9 14.2 7.15 13.4Z', 0.3),
    shade('M16.6 15.5C16.2 18.5 14.6 20.6 12.4 20.85C14.3 20 15.6 18 16.1 15.6Z', 0.3),
    ['ellipse', { cx: 8.9, cy: 18, rx: 0.75, ry: 0.45, fill: C.edge, 'fill-opacity': 0.85, class: 'wm-k' }],
    ['ellipse', { cx: 15.1, cy: 18, rx: 0.75, ry: 0.45, fill: C.edge, 'fill-opacity': 0.85, class: 'wm-k' }],
    ['path', { d: 'M10.75 18.75C11.75 19.5 12.9 19.35 13.6 18.4', fill: 'none', stroke: C.ink, 'stroke-width': 0.8, 'stroke-linecap': 'round', class: 'wm-k' }],
    // hat
    body(CROWN, G),
    body(BAND, C.c3, 'wm-k', 0.6),
    shade('M16.1 5.9L16.42 7.8H15.85L15.6 6.2C15.5 5.4 15.2 4.9 14.8 4.6C15.5 4.7 15.95 5.2 16.1 5.9Z', 0.45),
    shine('M8.4 7.75L8.75 5.85C8.9 5.1 9.3 4.7 9.9 4.75'),
    ['circle', { cx: 11.2, cy: 5.6, r: 0.4, fill: C.shine, 'fill-opacity': 0.9, class: 'wm-shine' }],
    body(BRIM, G),
    shade('M21.4 11.6C19 11.6 16 12.5 13.5 12.75C16 12.7 17.5 12.1 20.4 12.1C20.9 12.1 21.3 11.9 21.4 11.6Z', 0.5),
    // mask
    body(MASK, C.ink, 'wm-a', 0.72),
    ['path', { d: eye(8.75), fill: C.c4, class: 'wm-a' }],
    ['path', { d: eye(15.25), fill: C.c4, class: 'wm-a' }],
    ['circle', { cx: 9.4, cy: 15, r: 0.45, fill: C.ink, class: 'wm-a' }],
    ['circle', { cx: 15.9, cy: 15, r: 0.45, fill: C.ink, class: 'wm-a' }],
    shine('M6.4 14.8C6.75 14.5 7.15 14.35 7.6 14.25', 'wm-shine'),
  ]
}
