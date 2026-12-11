// forge/hand/valentine/shankh.mjs — a conch shell lying on its side: pointed spire with whorl lines on the left, knobbed
// pink body, a cream flared lip with a rosy opening (plate A) and a gold mouthpiece; the generated one was an amorphous lump.
import { C, heartD } from '../../styles/_valentine-core.mjs'

const G = 'url(#wg-valentine-shankh-0)'
const LJ = { 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }
const rim = (d, cls = 'wm-k') => ['path', { d, fill: 'none', stroke: C.c4, 'stroke-width': 1.82, ...LJ, class: cls }]
const ink = (d, fill, cls = 'wm-k', w = 0.72) => ['path', { d, fill, stroke: C.ink, 'stroke-width': w, ...LJ, class: cls }]

// body: spire tip at the left, belly to the right, the canal drawn to a point at the lower right
const BODY = 'M2.6 11.4L6.6 8.6C8.4 6.6 11 5.4 13.8 5.4C16.8 5.4 19.4 6.8 20.4 9.2C21.2 11.2 21 14.2 21.4 18.8C18.6 19.8 15 20.2 11.8 19.4C9.4 18.8 7.6 16.6 6.5 13.9Z'
// knobs along the shoulder
const KNOBS = 'M9.6 6.9L9.9 4.9L11.4 6.1Z M12.6 5.6L13.4 3.7L14.5 5.5Z M15.8 5.7L17.1 4.1L17.6 6.3Z'
// the cream lip of the opening along the underside, with the deep red mouth inside it (plate A)
const LIP = 'M10.6 16.1C13.4 16.5 17 15.5 19.3 13C19.9 14.9 20.1 16.8 20.2 18.2C17.4 18.9 14.6 19 12.6 18.4C11.6 18.1 10.9 17.2 10.6 16.1Z'
const MOUTH = 'M12.3 17.1C14.7 17.2 17.3 16.3 19 15.1C19.2 16.1 19.3 16.9 19.3 17.5C17.1 18.1 14.7 18.1 12.3 17.1Z'
const CAP = 'M2.6 11.4L5.4 9.4L6.3 12.3Z'

export default function render() {
  return [
    ['defs', {}, [
      ['linearGradient', { id: 'wg-valentine-shankh-0', x1: 10, y1: 5, x2: 13, y2: 17.5, gradientUnits: 'userSpaceOnUse' }, [
        ['stop', { offset: 0, 'stop-color': C.c1 }],
        ['stop', { offset: 0.45, 'stop-color': C.c1 }],
        ['stop', { offset: 1, 'stop-color': C.c2 }],
      ]],
    ]],
    rim(KNOBS), rim(BODY),
    ['path', { d: heartD(4.2, 4.6, 1.2), fill: C.c2, stroke: C.ink, 'stroke-width': 0.45, 'stroke-linejoin': 'round', class: 'wm-deco' }],
    ink(KNOBS, C.c4),
    ink(BODY, G),
    // whorls of the spire and ribs across the body
    ['path', { d: 'M6.6 8.6C7.6 9.6 7.9 11.6 7.3 13.2M9.2 7.1C10.6 8.6 11 11.2 10.3 13.6', fill: 'none', stroke: C.ink, 'stroke-width': 0.6, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: 'M12.6 7.6C13.4 8.8 13.7 10.4 13.4 12M15.6 7.6C16.3 8.6 16.6 9.9 16.4 11.2', fill: 'none', stroke: C.shadow, 'stroke-width': 0.6, 'stroke-linecap': 'round', 'stroke-opacity': 0.55, class: 'wm-shadow' }],
    ['path', { d: 'M11.4 6.9C12.8 6.4 14.4 6.3 15.8 6.6', fill: 'none', stroke: C.shine, 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.9, class: 'wm-shine' }],
    // gold mouthpiece at the spire tip
    ink(CAP, C.tint, 'wm-k', 0.6),
    // lip and opening (plate A)
    ink(LIP, C.c4, 'wm-a'),
    ['path', { d: MOUTH, fill: C.c2, stroke: C.ink, 'stroke-width': 0.5, 'stroke-linejoin': 'round', class: 'wm-a' }],
  ]
}
