// forge/hand/valentine/api.mjs — a pink plug with gold prongs (plate A) about to click into a chocolate socket, each on its
// cable, with little connection sparks: an API joining two systems; the generated one was a pill that read as a bone.
import { C, heartD } from '../../styles/_valentine-core.mjs'

const G = 'url(#wg-valentine-api-0)'
const LJ = { 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }
const rim = (d, cls = 'wm-k', w = 1.82) => ['path', { d, fill: 'none', stroke: C.c4, 'stroke-width': w, ...LJ, class: cls }]
const ink = (d, fill, cls = 'wm-k') => ['path', { d, fill, stroke: C.ink, 'stroke-width': 0.72, ...LJ, class: cls }]

const CABLES = 'M3.5 12H1.75M20.5 12H22.25'
const PLUG = 'M5.6 7.75H9.75V16.25H5.6A2 2 0 0 1 3.6 14.25V9.75A2 2 0 0 1 5.6 7.75Z'
const PRONGS = 'M9.75 9.3H12.6A0.6 0.6 0 0 1 12.6 10.5H9.75Z M9.75 13.5H12.6A0.6 0.6 0 0 1 12.6 14.7H9.75Z'
const SOCKET = 'M14.1 7.25H18.4A2 2 0 0 1 20.4 9.25V14.75A2 2 0 0 1 18.4 16.75H14.1Z'
const HOLES = 'M14.1 9.3H15.3V10.5H14.1Z M14.1 13.5H15.3V14.7H14.1Z'

export default function render() {
  return [
    ['defs', {}, [
      ['linearGradient', { id: 'wg-valentine-api-0', x1: 6, y1: 7.5, x2: 8, y2: 16.5, gradientUnits: 'userSpaceOnUse' }, [
        ['stop', { offset: 0, 'stop-color': C.c1 }],
        ['stop', { offset: 0.4, 'stop-color': C.c1 }],
        ['stop', { offset: 1, 'stop-color': C.c2 }],
      ]],
    ]],
    rim(CABLES, 'wm-k', 3.5), rim(PRONGS, 'wm-a'), rim(PLUG, 'wm-a'), rim(SOCKET),
    ['path', { d: heartD(20.6, 3.6, 1.15), fill: C.c2, stroke: C.ink, 'stroke-width': 0.45, 'stroke-linejoin': 'round', class: 'wm-deco' }],
    // cables
    ['path', { d: CABLES, fill: 'none', stroke: C.ink, 'stroke-width': 2.1, 'stroke-linecap': 'round', class: 'wm-k' }],
    ['path', { d: 'M3.5 12H2M20.5 12H22', fill: 'none', stroke: C.c3, 'stroke-width': 0.7, 'stroke-linecap': 'round', class: 'wm-k' }],
    // socket (chocolate) with its two openings
    ink(SOCKET, C.c3),
    ['path', { d: HOLES, fill: C.ink, class: 'wm-k' }],
    ['path', { d: 'M19.65 9.6V14.6C19.65 15.4 19.2 15.95 18.5 16', fill: 'none', stroke: C.ink, 'stroke-width': 0.7, 'stroke-linecap': 'round', 'stroke-opacity': 0.35, class: 'wm-shadow' }],
    ['path', { d: 'M15.9 8.4H18.2', fill: 'none', stroke: C.shine, 'stroke-width': 0.6, 'stroke-linecap': 'round', 'stroke-opacity': 0.6, class: 'wm-shine' }],
    // plug (plate A) with gold prongs
    ink(PRONGS, C.tint, 'wm-a'),
    ink(PLUG, G, 'wm-a'),
    ['path', { d: 'M9 8.5V15.5', fill: 'none', stroke: C.shadow, 'stroke-width': 0.8, 'stroke-linecap': 'round', 'stroke-opacity': 0.5, class: 'wm-shadow' }],
    ['path', { d: 'M4.75 13.2V10C4.75 9.4 5.1 9 5.7 8.9', fill: 'none', stroke: C.shine, 'stroke-width': 0.7, 'stroke-linecap': 'round', 'stroke-opacity': 0.9, class: 'wm-shine' }],
    // sparks across the gap
    ['path', { d: 'M13.35 4.2V5.7M11.4 5.2L12.1 6.2M15.3 5.2L14.6 6.2M13.35 18.3V19.8M11.4 18.8L12.1 17.8M15.3 18.8L14.6 17.8', fill: 'none', stroke: C.c2, 'stroke-width': 0.75, 'stroke-linecap': 'round', class: 'wm-deco' }],
  ]
}
